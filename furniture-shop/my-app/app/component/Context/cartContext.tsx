"use client"
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react'

import Navbar from '../Navbar/Navbar';
import { Product } from '../Products/types';

interface CartContextType {
    cart: any[];
    addToCart: (product: Product) => void;
    removeFromCart: (id: number)=>void ;
    // isInCatr:(status:boolean)=>void
}
const CartContext = createContext<CartContextType | undefined>(undefined);
// const isInCart = cart.some((item) => item.id === product.id);
export function CartProvider({ children }: { children: ReactNode }) {
    useEffect(() => {
        const savedCart = localStorage.getItem("cart")
        if (savedCart) {
            setCart(JSON.parse(savedCart))
            console.log("shaima", savedCart)
        }
    }, [])
    const [cart, setCart] = useState<any[]>([]);
    const addToCart = (product: Product) => {
       
        const newCart = [...cart, product];
        setCart(newCart)
        localStorage.setItem("cart", JSON.stringify(newCart))
    }
    const removeFromCart = (id: number) =>  {
        const newcart = cart.filter((item) => item.id !== id)
        setCart(newcart)
        localStorage.setItem("cart", JSON.stringify(newcart))

    }


    return (
        <CartContext.Provider value={{ cart, addToCart, removeFromCart }}>
            {children}
        </CartContext.Provider>
    )
}
export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) throw new Error("useCart must be used within CartProvider");
    return context;
};
