"use client"
import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { Product } from '../Products/types';

interface ProductContextType {
    products: Product[];
    setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
}
const ProductContext = createContext<ProductContextType | undefined>(undefined);

export function ProductProvider({ children }: { children: ReactNode }) {
    const [products, setProducts] = useState<Product[]>([]);
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await fetch("https://dummyjson.com/products/category/furniture")
                const data = await res.json()
                console.log(data.products)
                setProducts(data.products || [])
            }
            catch (err) {
                console.error(err)
            }
        }
        fetchProducts()
    }, [])

    return (
        <ProductContext.Provider value={{ products, setProducts }}>
            {children}
        </ProductContext.Provider>
    )
}
export const useProduct = () => {
    const context = useContext(ProductContext);
    if (!context) throw new Error("useProduct must be used within productProvider");
    return context;
};
