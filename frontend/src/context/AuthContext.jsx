import React, { createContext, useContext, useReducer, useEffect } from 'react';

// Initial state
const initialState = {
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: true, // Set to true initially to prevent premature redirects
  error: null
};

// Action types
const AUTH_ACTIONS = {
  LOGIN_START: 'LOGIN_START',
  LOGIN_SUCCESS: 'LOGIN_SUCCESS',
  LOGIN_FAILURE: 'LOGIN_FAILURE',
  LOGOUT: 'LOGOUT',
  CLEAR_ERROR: 'CLEAR_ERROR',
  SET_LOADING: 'SET_LOADING'
};

// Reducer function
const authReducer = (state, action) => {
  switch (action.type) {
    case AUTH_ACTIONS.LOGIN_START:
      return { ...state, isLoading: true, error: null };

    case AUTH_ACTIONS.LOGIN_SUCCESS:
      return {
        ...state,
        isLoading: false,
        isAuthenticated: true,
        user: action.payload.user,
        token: action.payload.token,
        error: null
      };

    case AUTH_ACTIONS.LOGIN_FAILURE:
      return {
        ...state,
        isLoading: false,
        isAuthenticated: false,
        user: null,
        token: null,
        error: action.payload
      };

    case AUTH_ACTIONS.LOGOUT:
      return {
        ...state,
        isAuthenticated: false,
        user: null,
        token: null,
        error: null
      };

    case AUTH_ACTIONS.CLEAR_ERROR:
      return { ...state, error: null };

    case AUTH_ACTIONS.SET_LOADING:
      return { ...state, isLoading: action.payload };

    default:
      return state;
  }
};

// Create context
const AuthContext = createContext();

// Provider component
export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Restore session from localStorage on page refresh
  useEffect(() => {
    const token = localStorage.getItem('token');
    const managementToken = localStorage.getItem('managementToken');
    const user = localStorage.getItem('user');
    const managementData = localStorage.getItem('managementData');

    let hasRestoredSession = false;

    if (token && user) {
      try {
        const userData = JSON.parse(user);
        dispatch({
          type: AUTH_ACTIONS.LOGIN_SUCCESS,
          payload: {
            user: { ...userData, role: 'commuter' },
            token: token
          }
        });
        hasRestoredSession = true;
      } catch (e) {
        // Corrupted data - clear it
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      }
    } else if (managementToken && managementData) {
      try {
        const userData = JSON.parse(managementData);
        dispatch({
          type: AUTH_ACTIONS.LOGIN_SUCCESS,
          payload: {
            user: { ...userData, role: 'management' },
            token: managementToken
          }
        });
        hasRestoredSession = true;
      } catch (e) {
        // Corrupted data - clear it
        localStorage.removeItem('managementToken');
        localStorage.removeItem('managementData');
      }
    }

    // Stop initialization loading phase if no session was restored!
    if (!hasRestoredSession) {
      dispatch({ type: AUTH_ACTIONS.SET_LOADING, payload: false });
    }
  }, []);

  const value = {
    ...state,

    login: (userData) => {
      dispatch({ type: AUTH_ACTIONS.LOGIN_START });

      // Normalize role to exactly 'commuter' or 'management'
      // regardless of what string LoginPage passes as userData.type
      const isCommuter = String(userData.type).toLowerCase().includes('commuter');
      const normalizedRole = isCommuter ? 'commuter' : 'management';

      // Persist to localStorage
      if (isCommuter) {
        localStorage.setItem('token', userData.token);
        localStorage.setItem('user', JSON.stringify({ ...userData.user, role: 'commuter' }));
      } else {
        localStorage.setItem('managementToken', userData.token);
        localStorage.setItem('managementData', JSON.stringify({ ...userData.user, role: 'management' }));
      }

      // Dispatch with normalized role — this is the key fix
      dispatch({
        type: AUTH_ACTIONS.LOGIN_SUCCESS,
        payload: {
          user: { ...userData.user, role: normalizedRole },
          token: userData.token
        }
      });
    },

    logout: () => {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      localStorage.removeItem('managementToken');
      localStorage.removeItem('managementData');
      dispatch({ type: AUTH_ACTIONS.LOGOUT });
    },

    clearError: () => {
      dispatch({ type: AUTH_ACTIONS.CLEAR_ERROR });
    },

    setLoading: (loading) => {
      dispatch({ type: AUTH_ACTIONS.SET_LOADING, payload: loading });
    }
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export { AuthContext, AUTH_ACTIONS };