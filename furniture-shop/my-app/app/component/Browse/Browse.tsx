import React from 'react'

export default function Browse() {
    return (
        <div className='browse px-[100] my-[50]'>
            <div className='title mb-[60]'>
                <h2 className=' text-[32px]  font-bold  text-center  text-[#333333] '>Browse The Range</h2>
                <p className=' text-[20px]  text-[#666666]  font-normal text-center '>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
            </div>
            <div className='rooms grid  sm:grid-cols-1  md:grid-cols-2  lg:grid-cols-3 justify-center align-middle gap-4'>
                <div className='room'>
                    <img src="images/homepage/dining.png" alt="dining" className=' object-fill' />
                    <h5 className=' text-center  mt-[30]'>Dining</h5>
                </div>
                <div className='room'>
                    <img src="images/homepage/living.png" alt="living" />
                    <h5 className=' text-center mt-[30]'>Living</h5>
                </div>
                <div className='room'>
                    <img src="images/homepage/bedroom.png" alt="bedroom" />
                    <h5 className=' text-center mt-[30]'>Bedroom</h5>
                </div>
            </div>
        </div>
    )
}
