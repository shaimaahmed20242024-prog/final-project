import Link from 'next/link'
import React from 'react'

export default function () {
    return (
        <>
            <div className='flex flex-col  px-25 border-t-2 border-t-[#CCCCCC]'>
                <div className='grid sm:grid-cols-1  md:grid-cols-2  lg:grid-cols-3 xl:grid-cols-4 gap-25 py-15 '>
                    <div className='flex flex-col'>
                        <span className='text-[24px] text-[#000000] font-bold '>Funiro.</span>
                        <div className='details'>
                            <p className='text-[16px] text-[#9F9F9F] font-normal '>400 University Drive Suite 200 Coral Gables,
                            </p>
                            <span className=' text-[#CCCCCC] '>FL 33134 USA</span>
                        </div>
                    </div>
                    <div className='links text-[#9F9F9F] flex flex-col gap-10'>
                        <div className='title'>
                            <h4>Links</h4>
                        </div>
                        <div className=' flex flex-col text-[#000000] text-[16px] font-medium gap-8 '>
                            <Link href="/">Home</Link>
                            <Link href="/shop">Shop</Link>
                            <Link href="/about">About</Link>
                            <Link href="/contact">Contact</Link>
                        </div>
                    </div>
                    <div className='help text-[#9F9F9F] flex flex-col gap-10'>
                        <div className='title'>
                            <h4>Help</h4>
                        </div>
                        <div className=' flex flex-col text-[#000000] text-[16px] font-medium gap-8'>
                            <Link href="/paymentOptions">Payment Options</Link>
                            <Link href="/returns">Returns</Link>
                            <Link href="/privacyPolicies">Privacy Policies</Link>
                        </div>
                    </div>

                    <div>
                        <div className='title text-[#9F9F9F] flex flex-col gap-10'>
                            <h4>Newsletter</h4>
                            <form action="" className=' flex gap-3'>
                                <input type="text" placeholder='Enter Your Email Address'
                                    className=' border-b-2 border-b-black' />
                                <button className='border-b-2 border-b-black text-[14px] font-medium text-[#000000]'>SUBSCRIBE</button>
                            </form>
                        </div>
                    </div>
                </div>
                <div className='copyRight pt-15 border-t-2 border-t-[#9F9F9F]'>
                    <p>2023 furino. All rights reverved</p>
                </div>
            </div>
        </>

    )
}
