
"use client"
import { useState } from 'react'
import Pagination from '../component/Pagenation/Pagination'
import Features from '../component/Features/Features'
import Filter from '../component/Filter/Filter'



export default function shop() {
  
  const [currentPage, setCurrentPage] = useState(1);
  const resultsPerPage = 16;


  // حساب بداية ونهاية الصفحة
  const startIndex = (currentPage - 1) * resultsPerPage;
  const endIndex = startIndex + resultsPerPage;

  // المنتجات اللي هتتعرض في الصفحة الحالية
  // const filteredProducts = products.slice(startIndex, endIndex);

  const [productclass, setProductClass] = useState("all")
  // const [maxprice, setMaxPrice] = useState(0)

  return (
    <>
      <div className='main-content'>
        <Filter />
        <Pagination />
        <Features />
      </div>
    </>
  )
}
