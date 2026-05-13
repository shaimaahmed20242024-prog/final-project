"use client"
import Swal from 'sweetalert2'
import { useState } from 'react'
import { useProduct } from '../Context/productContext';

interface FilterSideBarProps {
    onResultChange: (count: number) => void;
    onFilter: (filtered: any[]) => void
    onClose: () => void
    isOpen: boolean;
}

export default function FilterSideBar({ onResultChange, onFilter, onClose, isOpen }: FilterSideBarProps) {
    const [minprice, setMinPrice] = useState(0)
    const [maxprice, setMaxPrice] = useState(Infinity)
    const [productclass, setProductClass] = useState("")
    const { products, setProducts } = useProduct();
    const [error, setError] = useState<string>("")


    const filteredProducts = products.filter((product) => {
        
        const classMatch =
            product.tags?.some((tag) =>
                tag.toLowerCase().includes(productclass.toLowerCase())
            ) ||
            product.title.toLowerCase().includes(productclass.toLowerCase());

        const priceMatch = product.price >= minprice && product.price <= maxprice
        const result = classMatch && priceMatch
        return result
    })
    const totalresult = products.length
    const applyFilter = () => {
        if (minprice === null || maxprice === null) {
            Swal.fire({
                title: 'error!',
                text: "please Enter all data❌",
                icon: 'error',
                confirmButtonText: 'ok'
            });
            return;
        }

        if (minprice > maxprice) {
            Swal.fire({
                title: "warring!",
                text: "max must be mor than min ❌",
                icon: "warning",
                confirmButtonText: "موافق"
            });
            return;
        }
        onFilter(filteredProducts);
        onResultChange(filteredProducts.length);
        onClose();
    }

    return (
        <>
            <div className={`filterSidebar fixed top-0 left-0 w-64 h-full bg-[#F9F1E7]  shadow-lg p-4
             transform transition-transform duration-300 z-50 backdrop-blur-md
                  ${isOpen ? "translate-x-0" : "-translate-x-full"}`}>
                <h2 className="text-lg font-bold mb-4">Filter</h2>
                {/* مثال خيارات */}
                <div className="mb-2">
                    <label >Minimum Price:</label>
                    <input type="number"
                        onChange={(e) => setMinPrice(Number(e.target.value))} className='bg-white'
                        placeholder='enter min price' />
                </div>
                <div className="mb-2">
                    <label >Maximaum Price:</label>
                    <input type="number"
                        onChange={(e) => setMaxPrice(Number(e.target.value))}
                        placeholder="Enter price" className='bg-white' />
                </div>

                <div className="mb-2">
                    <label>Class:</label>
                    <input type='text' onChange={(e) => setProductClass(e.target.value)}
                        placeholder="Enter class name" className='bg-white' />

                </div>
                <div className='filterButtons flex gap-3'>
                    <button
                        onClick={applyFilter}
                        className="mt-4 bg-[#B88E2F] text-white px-3 py-1 rounded"
                    >
                        Apply
                    </button>
                    {/* زر إغلاق */}
                    <button
                        onClick={onClose}
                        className="mt-4 bg-[#B88E2F] text-white px-3 py-1 rounded"
                    >
                        close
                    </button>
                </div>

            </div>
            {/* <ProductCard productProps={filteredProducts} /> */}
        </>
    )
}
