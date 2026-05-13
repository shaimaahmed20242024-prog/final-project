"use client"
import { createContext, ReactNode, useContext, useEffect, useState } from 'react';


interface QuantityContextType {
    quantity: number;
    addQuantity: (value: number) => void;
    setQuantity: React.Dispatch<React.SetStateAction<number>>;
}
const QuantityContext = createContext<QuantityContextType | undefined>(undefined);

export function QuantityProvider({ children }: { children: ReactNode }) {
    const [quantity, setQuantity] = useState(1)
    useEffect(() => {
        const savedQuantity = localStorage.getItem("quantity");
        if (savedQuantity) {
            setQuantity(JSON.parse(savedQuantity));
        }
    }, []);
//      useEffect(() => {
//     localStorage.setItem("quantity", JSON.stringify(quantity));
//   }, [quantity]);
    const addQuantity = (value: number) => {
        const newQuantity = quantity + value; // تزود الكمية
        setQuantity(newQuantity > 0 ? newQuantity : 1); // ما تنزلش أقل من 1
        localStorage.setItem("quantity", JSON.stringify(newQuantity))
    }
    return (
        <QuantityContext.Provider value={{ quantity, addQuantity, setQuantity }}>
            {children}
        </QuantityContext.Provider>
    )
}
export const useQuantity = () => {
    const context = useContext(QuantityContext);
    if (!context) throw new Error("useQuantity must be used within QuantityProvider");
    return context;
};
