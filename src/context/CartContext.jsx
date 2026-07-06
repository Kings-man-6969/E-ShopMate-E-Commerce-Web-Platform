import { createContext, useContext, useReducer, useEffect } from 'react';

const CartContext = createContext(null);

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existing = state.items.find(
        i => i.id === action.payload.id && i.selectedColor === action.payload.selectedColor
      );
      if (existing) {
        return {
          ...state,
          items: state.items.map(i =>
            i.id === action.payload.id && i.selectedColor === action.payload.selectedColor
              ? { ...i, quantity: i.quantity + (action.payload.quantity || 1) }
              : i
          ),
        };
      }
      return { ...state, items: [...state.items, { ...action.payload, quantity: action.payload.quantity || 1 }] };
    }
    case 'REMOVE_ITEM':
      return { ...state, items: state.items.filter(i => !(i.id === action.payload.id && i.selectedColor === action.payload.selectedColor)) };
    case 'UPDATE_QUANTITY':
      if (action.payload.quantity <= 0) {
        return { ...state, items: state.items.filter(i => !(i.id === action.payload.id && i.selectedColor === action.payload.selectedColor)) };
      }
      return {
        ...state,
        items: state.items.map(i =>
          i.id === action.payload.id && i.selectedColor === action.payload.selectedColor
            ? { ...i, quantity: action.payload.quantity }
            : i
        ),
      };
    case 'CLEAR_CART':
      return { ...state, items: [] };
    case 'TOGGLE_DRAWER':
      return { ...state, isOpen: !state.isOpen };
    case 'OPEN_DRAWER':
      return { ...state, isOpen: true };
    case 'CLOSE_DRAWER':
      return { ...state, isOpen: false };
    case 'APPLY_COUPON':
      return { ...state, coupon: action.payload };
    case 'REMOVE_COUPON':
      return { ...state, coupon: null };
    default:
      return state;
  }
};

const initialState = {
  items: [],
  isOpen: false,
  coupon: null,
};

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState, (init) => {
    try {
      const saved = localStorage.getItem('eshopmate_cart');
      return saved ? { ...init, items: JSON.parse(saved) } : init;
    } catch {
      return init;
    }
  });

  useEffect(() => {
    localStorage.setItem('eshopmate_cart', JSON.stringify(state.items));
  }, [state.items]);

  const addItem = (product, selectedColor = null) =>
    dispatch({ type: 'ADD_ITEM', payload: { ...product, selectedColor } });

  const removeItem = (id, selectedColor = null) =>
    dispatch({ type: 'REMOVE_ITEM', payload: { id, selectedColor } });

  const updateQuantity = (id, quantity, selectedColor = null) =>
    dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantity, selectedColor } });

  const clearCart = () => dispatch({ type: 'CLEAR_CART' });

  const toggleDrawer = () => dispatch({ type: 'TOGGLE_DRAWER' });
  const openDrawer  = () => dispatch({ type: 'OPEN_DRAWER' });
  const closeDrawer = () => dispatch({ type: 'CLOSE_DRAWER' });

  const applyCoupon = (coupon) => dispatch({ type: 'APPLY_COUPON', payload: coupon });
  const removeCoupon = () => dispatch({ type: 'REMOVE_COUPON' });

  const subtotal = state.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const itemCount = state.items.reduce((sum, i) => sum + i.quantity, 0);
  const discount  = state.coupon ? subtotal * state.coupon.rate : 0;
  const total     = subtotal - discount;

  return (
    <CartContext.Provider value={{
      ...state, addItem, removeItem, updateQuantity, clearCart,
      toggleDrawer, openDrawer, closeDrawer,
      applyCoupon, removeCoupon,
      subtotal, itemCount, discount, total,
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
};
