import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import apiService from '../services/api.js';

const AuthContext = createContext(null);

// ============================================================
// PERMISSION MATRIX
// ============================================================
// Maps actions to the roles that are allowed to perform them.
// Used by the `hasPermission` helper to enable/disable UI elements.
// ============================================================
const PERMISSION_MATRIX = {
  // Billing
  'billing:create':   ['superAdmin', 'admin', 'billingStaff'],
  'billing:edit':     ['superAdmin', 'admin', 'billingStaff'],
  'billing:delete':   ['superAdmin', 'admin'],
  'billing:view':     ['superAdmin', 'admin', 'billingStaff', 'viewer'],

  // Quotations
  'quotation:create': ['superAdmin', 'admin', 'billingStaff'],
  'quotation:edit':   ['superAdmin', 'admin', 'billingStaff'],
  'quotation:delete': ['superAdmin', 'admin'],
  'quotation:view':   ['superAdmin', 'admin', 'billingStaff', 'viewer'],

  // Expenses
  'expense:create':   ['superAdmin', 'admin', 'billingStaff'],
  'expense:delete':   ['superAdmin', 'admin'],
  'expense:view':     ['superAdmin', 'admin', 'billingStaff', 'viewer'],

  // Events
  'event:create':     ['superAdmin', 'admin', 'billingStaff'],
  'event:edit':       ['superAdmin', 'admin', 'billingStaff'],
  'event:delete':     ['superAdmin', 'admin'],
  'event:view':       ['superAdmin', 'admin', 'billingStaff', 'viewer'],

  // Company
  'company:edit':     ['superAdmin'],
  'company:view':     ['superAdmin', 'admin', 'billingStaff', 'viewer'],

  // Financial Years
  'financialYear:manage': ['superAdmin', 'admin'],

  // User/Staff Management
  'staff:manage':     ['superAdmin', 'admin'],

  // PDF/Reports
  'pdf:download':     ['superAdmin', 'admin', 'billingStaff', 'viewer'],
  'pdf:bulk':         ['superAdmin', 'admin', 'billingStaff'],
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      try {
        const userData = await apiService.getMe();
        setUser(userData);
        setIsAuthenticated(true);
      } catch (error) {
        // ONLY log out if explicitly unauthorized (401)
        // If it's a 429 (Rate Limit) or 500, we should TRY to stay logged in or show an error
        if (error.status === 401) {
          setIsAuthenticated(false);
          setUser(null);
        } else {
          console.error('Auth verification failed temporarily:', error.message);
          // Don't change isAuthenticated status on temporary failures
        }
      } finally {
        setLoading(false);
      }
    };

    initAuth();
  }, []);

  const login = async (credentials) => {
    try {
      const userData = await apiService.login(credentials);
      setUser(userData.user);
      setIsAuthenticated(true);
      return userData.user;
    } catch (error) {
      throw error;
    }
  };

  const signup = async (userData) => {
    try {
      const newUser = await apiService.signup(userData);
      setUser(newUser.user);
      setIsAuthenticated(true);
      return newUser.user;
    } catch (error) {
      throw error;
    }
  };

  const logout = useCallback(() => {
    setUser(null);
    setIsAuthenticated(false);
    apiService.removeToken();
  }, []);

  /**
   * Check if the current user has permission for a specific action.
   * Uses the PERMISSION_MATRIX defined above.
   *
   * @param {string} action - Permission key (e.g., 'billing:create', 'company:edit')
   * @returns {boolean}
   *
   * @example
   * const { hasPermission } = useAuth();
   * if (hasPermission('billing:delete')) { showDeleteButton(); }
   */
  const hasPermission = useCallback((action) => {
    if (!user?.role) return false;
    const allowedRoles = PERMISSION_MATRIX[action];
    if (!allowedRoles) return false;
    return allowedRoles.includes(user.role);
  }, [user?.role]);

  /**
   * Check if the current user has any of the specified roles.
   *
   * @param {...string} roles - Roles to check
   * @returns {boolean}
   *
   * @example
   * const { hasRole } = useAuth();
   * if (hasRole('superAdmin', 'admin')) { showAdminPanel(); }
   */
  const hasRole = useCallback((...roles) => {
    if (!user?.role) return false;
    return roles.includes(user.role);
  }, [user?.role]);

  // 30 minutes of inactivity auto-logout tracking
  useEffect(() => {
    let timeoutId;

    const resetTimer = () => {
      if (timeoutId) clearTimeout(timeoutId);

      // Set timeout for 30 minutes (30 * 60 * 1000 ms)
      timeoutId = setTimeout(() => {
        logout();
      }, 30 * 60 * 1000);
    };

    if (isAuthenticated) {
      // Add event listeners for user activity
      window.addEventListener('mousemove', resetTimer);
      window.addEventListener('mousedown', resetTimer);
      window.addEventListener('keydown', resetTimer);
      window.addEventListener('scroll', resetTimer);
      window.addEventListener('touchstart', resetTimer);

      resetTimer(); // Initialize timer
    }

    return () => {
      if (timeoutId) clearTimeout(timeoutId);
      window.removeEventListener('mousemove', resetTimer);
      window.removeEventListener('mousedown', resetTimer);
      window.removeEventListener('keydown', resetTimer);
      window.removeEventListener('scroll', resetTimer);
      window.removeEventListener('touchstart', resetTimer);
    };
  }, [isAuthenticated, logout]);

  const value = useMemo(() => ({
    user,
    isAuthenticated,
    loading,
    login,
    signup,
    logout,
    hasPermission,
    hasRole,
  }), [user, isAuthenticated, loading, login, signup, logout, hasPermission, hasRole]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
