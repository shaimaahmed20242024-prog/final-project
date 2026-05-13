"use client"
import React, { useEffect, useState } from 'react'
import { useCart } from '../Context/cartContext';
import { Product } from '../Products/types';
import { useQuantity } from '../Context/quantityContext';

export default function SingleProductComponent({ id }: { id: string }) {
    const { cart, addToCart, removeFromCart } = useCart();
    const [product, setProduct] = useState<Product | null>(null);
    const { quantity, addQuantity ,setQuantity } = useQuantity()
    const isInCart = cart.some((item) => item.id === product?.id);

    useEffect(() => {

        const fetchProduct = async () => {
            try {
                const res = await fetch(`https://dummyjson.com/products/${id}`)
                const data = await res.json()
                console.log(data)
                setProduct(data)
            }
            catch (err) {
                console.error(err)
            }
        }
        fetchProduct()
    }, [id])
    if (!product) return <p>Loading...</p>;
    const halfstar = ((product.rating) % 1)
    const reviews = Math.ceil(product.rating)
    return (
        <>

            <div className='lg:flex sm:flex-wrap px-25 py-15  gap-12'>
                <div className='productImages flex gap-7 '>
                    <div className='smallImages h-70 '>
                        {product?.images?.map((img: string, i: number) => (
                            <img
                                key={i}
                                src={img}
                                alt={`${product.title}  ${i + 1}`}
                                className=" object-fill rounded-4xl  w-50  "
                            />
                        ))}
                    </div>
                    <div className='largeImage '>
                        <div>
                            {product.images && product.images.length > 0 ? (
                                <img src={product.images[0]} alt={product.title} />
                            ) : (
                                <p>there is no image</p>
                            )}

                        </div>
                    </div>
                </div>
                <div className='details flex flex-col gap-3'>
                    <h2 className='font-normal text-[42px] text-[#000000]'>{product.title}</h2>
                    <p className='font-medium text-[24px] text-[#9F9F9F]'> RS. {product.price}</p>
                    <div className='reviews flex gap-4'>
                        <div className='stars flex '>
                            {Array.from({ length: Math.floor(product.rating) }).map((_, i) => (
                                <svg key={i} width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M9 0L12 6L18 6.75L13.88 11.37L15 18L9 15L3 18L4.13 11.37L0 6.75L6 6L9 0Z" fill="#FFC700" />
                                </svg>
                            ))}
                            {(halfstar > .5) && (
                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M7.1563 7.0125L0.800049 7.9375L5.40005 12.4188L4.31255 18.75L10 15.7625V1.25L7.1563 7.0125Z" fill="#FFC700" />
                                </svg>
                            )}

                        </div>
                        <svg width="2" height="25" viewBox="0 0 2 37" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <line x1="1" x2="1" y2="37" stroke="#9F9F9F" strokeWidth="2" />
                        </svg>

                        <span className='font-normal text-[13px] text-[#9F9F9F]' >{reviews}  Customer Review</span>
                    </div>
                    <p className='font-regular text-[13px] text-[#000000]'>{product.description}</p>
                    <div className='buttons flex gap-2'>
                        <div className='px-5 py-3 border-2 border-[#9F9F9F]  rounded-2xl font-normal text[20px]'>
                            <button onClick={() => setQuantity(quantity > 1 ? quantity - 1 : 1)}>-</button>
                            <span>{quantity}</span>
                            <button onClick={() => addQuantity(1)}>+</button>
                        </div>
                        {isInCart ? (
                            <button
                                onClick={() => removeFromCart(product.id)}
                                className='px-5 py-3 border-2 border-[#9F9F9F] rounded-2xl font-normal text[20px]'
                            >
                                Remove from Cart
                            </button>
                        ) : (
                            <button onClick={() => addToCart(product)}
                                className='px-5 py-3 border-2 border-[#9F9F9F] rounded-2xl font-normal text[20px]' >
                                Add to cart
                            </button>
                        )}
                    </div>

                </div>
            </div >

        </>
    )
}
