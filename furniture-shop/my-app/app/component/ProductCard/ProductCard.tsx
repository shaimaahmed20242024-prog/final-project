"use client"
import Link from 'next/link';
import { useCart } from '../Context/cartContext';

import { Product } from '../Products/types';
interface ProductCardProps {
    product: Product;
}
export default function ProductCard({ product }: ProductCardProps) {
    if (!product || !product.id) return null;
    const { cart, addToCart, removeFromCart } = useCart();
    const discount = product.discountPercentage ?? 0;
    const finalPrice = (product.price - (product.price * discount) / 100).toFixed(2);
    const isInCart = cart.some((item) => item.id === product.id);

    return (
        <>
            <div key={product.id} className='card relative group flex flex-col items-center text-center hover:bg-indigo-50 transition-colors duration-300 '>
                <Link href={`/products/${product.id}`}>{product.images && product.images.length > 0 ? (
                    <img src={product.images[0]} alt={product.title ?? "dont found"} />
                ) : (
                    <span>لا توجد صورة</span>
                )}
                </Link>
                <span className='sale absolute bg-pink-300 w-20 h-20  font-medium text-[16px] text-[#FFFFFF] rounded-full flex items-center justify-center top-2.5 right-2.5
             text-center'>-{product.discountPercentage}%
                </span>
                <div className='cardData  p-5'>
                    <h4 className='name font-semibold text-[24px] text-[#3A3A3A]' >{product.brand}</h4>
                    <p className='description text-[#898989] font-medium text-[16px]'>{product.title}</p>
                    <div className='price flex gap-4 text-[#3A3A3A] font-semibold text-[20px]'>
                        <p className='aftersale'>
                            {finalPrice}

                            {/* {(product.price - (product.price * product.discountPercentage / 100)).toFixed(2)} */}
                        </p>
                        <p className='pricebeforesale line-through text-[#B0B0B0] font-normal text-[16px]'>{product.price}</p>
                    </div>
                </div>
                {isInCart ? (
                    <button
                        onClick={() => removeFromCart(product.id)}
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                    opacity-0 group-hover:opacity-100 transition-opacity duration-200 
                     bg-emerald-600 text-white px-4 py-2 rounded shadow-md z-10"
                    >
                        Remove from Cart
                    </button>
                ) : (
                    <button onClick={() => addToCart(product)} className=" absolute top-1/2 left-1/2  -translate-x-1/2 -translate-y-1/2
                               opacity-0 group-hover:opacity-100 transition-opacity duration-200 
                               bg-indigo-500 text-white px-4 py-2 rounded shadow-md z-10">
                        Add to cart
                    </button>
                )}
            </div>


        </>
    )
}
