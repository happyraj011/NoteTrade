"use client";
import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

interface CartItem {
  itemCode: string;
  qty: number;
  price: number;
  boardName: string;
  className: string;
  subjectName: string;
  image: string;
  type:string
}

interface CartContextType {
  cart: { [key: string]: CartItem };
  addToCart: (itemCode: string, qty: number, price: number, boardName: string, className: string, subjectName: string, image: string,type:string) => void;
  removeFromCart: (itemCode: string, qty: number) => void;
  clearCart: () => void;
  subTotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<{ [key: string]: CartItem }>({});
  const [subTotal, setSubTotal] = useState(0);
  // undefined = not known yet, null = logged out, string = logged-in user
  const [userId, setUserId] = useState<string | null | undefined>(undefined);
  const pathname = usePathname();
  const resolvedOnce = useRef(false);
  const pendingClear = useRef(false);
  const cartRef = useRef<{ [key: string]: CartItem }>({});
  cartRef.current = cart;

  // Work out who is logged in (re-checked on navigation so login/logout is noticed)
  useEffect(() => {
    let cancelled = false;
    fetch('/api/user')
      .then((r) => r.json())
      .then((d) => { if (!cancelled) setUserId(d?.data?._id ?? null); })
      .catch(() => { /* keep previous value on network errors */ });
    return () => { cancelled = true; };
  }, [pathname]);

  // Load this user's cart and remove carts left by other users / the old shared key
  useEffect(() => {
    if (userId === undefined) return; // wait until we know who is logged in
    const mine = userId ? `cart_${userId}` : null;
    Object.keys(localStorage).forEach((k) => {
      if ((k === 'cart' || k.startsWith('cart_')) && k !== mine) localStorage.removeItem(k);
    });
    let loaded: { [key: string]: CartItem } = {};
    if (mine) {
      try { loaded = JSON.parse(localStorage.getItem(mine) || '{}'); } catch { loaded = {}; }
      if (pendingClear.current) { loaded = {}; localStorage.removeItem(mine); }
    }
    pendingClear.current = false;
    // Keep items added before the first user check finished; never carry them to a different user
    const firstResolve = !resolvedOnce.current;
    resolvedOnce.current = true;
    const merged = { ...loaded };
    if (firstResolve) {
      Object.keys(cartRef.current).forEach((k) => {
        const p = cartRef.current[k];
        merged[k] = k in merged ? { ...merged[k], qty: Math.max(merged[k].qty, p.qty) } : p;
      });
      if (mine) localStorage.setItem(mine, JSON.stringify(merged));
    }
    setCart(merged);
    calculateSubTotal(merged);
  }, [userId]);

  const saveCart = (myCart: { [key: string]: CartItem }) => {
    if (typeof userId === 'string') localStorage.setItem(`cart_${userId}`, JSON.stringify(myCart));
    calculateSubTotal(myCart);
  };

  const calculateSubTotal = (myCart: { [key: string]: CartItem }) => {
    let subt = 0;
    let keys = Object.keys(myCart);
    for (let i = 0; i < keys.length; i++) {
      subt += myCart[keys[i]].price * myCart[keys[i]].qty;
    }
    setSubTotal(subt);
  };

  const addToCart = (itemCode: string, qty: number, price: number, boardName: string, className: string, subjectName: string, image: string,type:string) => {
    let newCart = { ...cart };
    if (itemCode in newCart) {
      newCart[itemCode] = { ...newCart[itemCode], qty: newCart[itemCode].qty + qty };
    } else {
      newCart[itemCode] = { itemCode, qty, price, boardName, className, subjectName, image,type };
    }
    setCart(newCart);
    saveCart(newCart);
  };

  const removeFromCart = (itemCode: string, qty: number) => {
    let newCart = { ...cart };
    if (itemCode in newCart) {
      newCart[itemCode] = { ...newCart[itemCode], qty: newCart[itemCode].qty - qty };
      if (newCart[itemCode].qty <= 0) {
        delete newCart[itemCode];
      }
      setCart(newCart);
      saveCart(newCart);
    }
  };

  const clearCart = () => {
    if (userId === undefined) pendingClear.current = true; // user not known yet: clear as soon as it is
    setCart({});
    saveCart({});
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart, subTotal }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
