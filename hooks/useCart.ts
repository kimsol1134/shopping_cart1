'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { CartItemType } from '@/types';
import { DUMMY_CART_ITEMS, SHIPPING_FEE, FREE_SHIPPING_THRESHOLD } from '@/constants';

const CART_STORAGE_KEY = 'cart';

export function useCart() {
  const [cartItems, setCartItems] = useState<CartItemType[]>([]);
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedCart = localStorage.getItem(CART_STORAGE_KEY);
      if (savedCart) {
        try {
          const parsedCart = JSON.parse(savedCart);
          setCartItems(parsedCart);
        } catch (error) {
          console.error('Failed to parse cart data from localStorage:', error);
          setCartItems(DUMMY_CART_ITEMS);
          localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(DUMMY_CART_ITEMS));
        }
      } else {
        setCartItems(DUMMY_CART_ITEMS);
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(DUMMY_CART_ITEMS));
      }
    }
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined' && cartItems.length > 0) {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    }
  }, [cartItems]);

  const toggleItem = useCallback((id: number) => {
    setSelectedIds(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  }, []);

  const toggleAll = useCallback(() => {
    if (selectedIds.size === cartItems.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(cartItems.map(item => item.id)));
    }
  }, [selectedIds.size, cartItems]);

  const updateQuantity = useCallback((id: number, quantity: number) => {
    if (quantity < 1) return;
    
    setCartItems(prev => prev.map(item => 
      item.id === id ? { ...item, quantity } : item
    ));
  }, []);

  const deleteItem = useCallback((id: number) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
    setSelectedIds(prev => {
      const newSet = new Set(prev);
      newSet.delete(id);
      return newSet;
    });
  }, []);

  const deleteSelected = useCallback(() => {
    if (selectedIds.size === 0) return;
    
    setCartItems(prev => prev.filter(item => !selectedIds.has(item.id)));
    setSelectedIds(new Set());
  }, [selectedIds]);

  const selectedItems = useMemo(() => 
    cartItems.filter(item => selectedIds.has(item.id)),
    [cartItems, selectedIds]
  );

  const subtotal = useMemo(() => 
    selectedItems.reduce((sum, item) => sum + (item.price * item.quantity), 0),
    [selectedItems]
  );

  const shippingFee = useMemo(() => 
    subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : SHIPPING_FEE,
    [subtotal]
  );

  const total = useMemo(() => subtotal + shippingFee, [subtotal, shippingFee]);

  const isAllSelected = useMemo(() => 
    cartItems.length > 0 && selectedIds.size === cartItems.length,
    [cartItems.length, selectedIds.size]
  );

  return {
    cartItems,
    selectedIds,
    selectedItems,
    subtotal,
    shippingFee,
    total,
    isAllSelected,
    toggleItem,
    toggleAll,
    updateQuantity,
    deleteItem,
    deleteSelected,
  };
}