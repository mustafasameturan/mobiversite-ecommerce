'use client';

import { createContext, useContext, useReducer, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { addToWishlist, removeFromWishlist, getUserWishlists } from '@/app/(protected)/wishlist/actions';
import toast from 'react-hot-toast';

const WishlistContext = createContext();

const wishlistReducer = (state, action) => {
  switch (action.type) {
    case 'SET_LOADING':
      return {
        ...state,
        loading: action.payload
      };
    
    case 'SET_WISHLISTS':
      return {
        ...state,
        items: action.payload,
        loading: false
      };
    
    case 'ADD_ITEM':
      return {
        ...state,
        items: [action.payload, ...state.items]
      };
    
    case 'REMOVE_ITEM':
      return {
        ...state,
        items: state.items.filter(item => item.productId !== action.payload.productId)
      };
    
    case 'CLEAR_WISHLIST':
      return {
        ...state,
        items: []
      };
    
    default:
      return state;
  }
};

const initialState = {
  items: [],
  loading: true
};

export function WishlistProvider({ children }) {
  const [state, dispatch] = useReducer(wishlistReducer, initialState);
  const { user, isAuthenticated } = useAuth();
  const router = useRouter();

  // Load user's wishlist when user changes
  useEffect(() => {
    if (isAuthenticated && user?.id) {
      loadWishlist();
    } else {
      dispatch({ type: 'CLEAR_WISHLIST' });
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  }, [isAuthenticated, user?.id]);

  const loadWishlist = async () => {
    if (!user?.id) return;

    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const result = await getUserWishlists(user.id);
      
      if (result.success) {
        dispatch({ type: 'SET_WISHLISTS', payload: result.wishlists });
      } else {
        dispatch({ type: 'SET_WISHLISTS', payload: [] });
      }
    } catch (error) {
      dispatch({ type: 'SET_WISHLISTS', payload: [] });
    }
  };

  const addItemToWishlist = async (product) => {
    // Check if user is authenticated
    if (!isAuthenticated) {
      toast.error('Please login to add items to wishlist');
      router.push('/auth/login');
      return { success: false, error: 'Not authenticated' };
    }

    try {
      const result = await addToWishlist(product.id);
      
      if (result.success) {
        // Add to local state
        const newWishlistItem = {
          ...result.wishlist,
          product
        };
        dispatch({ type: 'ADD_ITEM', payload: newWishlistItem });
        
        toast.success(`${product.title} added to wishlist`, {
          icon: '❤️',
          duration: 2500
        });
        
        return { success: true };
      } else {
        if (result.error === 'Product already in wishlist') {
          toast.error('Product is already in your wishlist');
        } else {
          toast.error(result.error || 'Failed to add to wishlist');
        }
        return { success: false, error: result.error };
      }
    } catch (error) {
      toast.error('Failed to add to wishlist');
      return { success: false, error: error.message };
    }
  };

  const removeItemFromWishlist = async (product) => {
    if (!isAuthenticated || !user?.id) {
      return { success: false, error: 'Not authenticated' };
    }

    try {
      const result = await removeFromWishlist(user.id, product.id);
      
      if (result.success) {
        // Remove from local state
        dispatch({ type: 'REMOVE_ITEM', payload: { productId: product.id } });
        
        toast.success(`${product.title} removed from wishlist`, {
          icon: '💔',
          duration: 2500
        });
        
        return { success: true };
      } else {
        toast.error(result.error || 'Failed to remove from wishlist');
        return { success: false, error: result.error };
      }
    } catch (error) {
      toast.error('Failed to remove from wishlist');
      return { success: false, error: error.message };
    }
  };

  const toggleWishlist = async (product) => {
    const isInWishlist = isProductInWishlist(product.id);
    
    if (isInWishlist) {
      return await removeItemFromWishlist(product);
    } else {
      return await addItemToWishlist(product);
    }
  };

  const isProductInWishlist = (productId) => {
    return state.items.some(item => item.productId === parseInt(productId));
  };

  const getWishlistCount = () => {
    return state.items.length;
  };

  const getWishlistProducts = () => {
    return state.items.map(item => item.product).filter(Boolean);
  };

  const value = {
    items: state.items,
    loading: state.loading,
    addItemToWishlist,
    removeItemFromWishlist,
    toggleWishlist,
    isProductInWishlist,
    getWishlistCount,
    getWishlistProducts,
    refreshWishlist: loadWishlist
  };

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) {
    return null;
  }
  return context;
}
