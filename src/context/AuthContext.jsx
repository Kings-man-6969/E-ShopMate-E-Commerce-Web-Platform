import { createContext, useContext, useReducer } from 'react';

const AuthContext = createContext(null);

const authReducer = (state, action) => {
  switch (action.type) {
    case 'LOGIN':
      return { ...state, user: action.payload, isAuthenticated: true };
    case 'LOGOUT':
      return { ...state, user: null, isAuthenticated: false };
    case 'UPDATE_WISHLIST':
      return { ...state, wishlist: action.payload };
    default:
      return state;
  }
};

const initialState = {
  user: null,
  isAuthenticated: false,
  wishlist: [],
};

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  const login = (credentials) => {
    // Simulated auth — in real app this calls REST API
    const user = {
      id: 1,
      name: credentials.name || 'Alex Rivera',
      email: credentials.email,
      avatar: credentials.email.charAt(0).toUpperCase(),
      joinDate: new Date().toISOString(),
    };
    dispatch({ type: 'LOGIN', payload: user });
    return user;
  };

  const logout = () => dispatch({ type: 'LOGOUT' });

  const toggleWishlist = (productId) => {
    const newList = state.wishlist.includes(productId)
      ? state.wishlist.filter(id => id !== productId)
      : [...state.wishlist, productId];
    dispatch({ type: 'UPDATE_WISHLIST', payload: newList });
  };

  const isWishlisted = (productId) => state.wishlist.includes(productId);

  return (
    <AuthContext.Provider value={{ ...state, login, logout, toggleWishlist, isWishlisted }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
