"use client"
import ProductCard from '../ProductCard/ProductCard'
import { useProduct } from '../Context/productContext';
export default function Products() {
  const { products, setProducts } = useProduct();
  return (
    <div className='products p-20'>
      <h1 className='text-[40px] text-center font-bold '>Our Products</h1>
      <div className='grid sm:grid-cols-1  md:grid-cols-2  lg:grid-cols-3 xl:grid-cols-4 gap-4 '>
        {products.map((Product) => (
          <ProductCard key={Product.id} product={Product} />
        ))}
      
      </div>
    </div>
  )
}
