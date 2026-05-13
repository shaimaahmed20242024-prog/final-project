"use client"
import React, { useState } from "react";
import { Product } from "../Products/types";
import ProductCard from "../ProductCard/ProductCard";



interface PaginationProps {
  products: Product[];
  onPageChange: (page: number) => void; //  دالة تستدعى عند تغيير الصفحة لما اختار صفحه جديده من الارقام المعروضه تحت
  resultsPerPage: number;   //  عدد المنتجات في الصفحة بيدخلها المستخدم في  مربع نص
  totalResults: number;     //  العدد الكلي للمنتجات عن طريق proucts.length
  viewMode: "grid" | "list";
}

export default function Pagination({ products, onPageChange, resultsPerPage, totalResults ,viewMode}: PaginationProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages =
    resultsPerPage > 0 ? Math.ceil(totalResults / resultsPerPage) : 1;



  const startIndex = (currentPage - 1) * resultsPerPage;
  const endIndex = startIndex + resultsPerPage;
  const visibleProducts = Array.isArray(products) ? products.slice(startIndex, endIndex) : [];


  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    onPageChange(page);
  };

  return (
    <>
     <div
        className={
          viewMode === "grid"
            ? "grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 duration-300 px-20"
            : "flex flex-col gap-4 px-20"
        }
      >
        {visibleProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      {/* < div className="grid sm:grid-cols-1  md:grid-cols-2  lg:grid-cols-3 xl:grid-cols-4 gap-4 duration-300 px-20 }" >
        {
          visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
      </div> */}
      <div className="flex flex-col items-center gap-4 mt-6">
        {/* أزرار الصفحات */}
        <div className="flex gap-2">
          <button
            disabled={currentPage === 1} hidden={currentPage === 1}
            onClick={() => handlePageChange(currentPage - 1)}
            className="px-4 py-2 bg-[#F9F1E7]  rounded disabled:opacity-50"
          >
            previous
          </button>
          {/* عرض ازرار بارقام الصفحات */}
          

           {totalPages > 1 &&Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i + 1}
              onClick={() => handlePageChange(i + 1)}
              className={`px-4 py-2 rounded ${currentPage === i + 1 ? "bg-[#B88E2F] text-white" : "bg-[#F9F1E7]"
                }`}
            >
              {i + 1}
            </button>
          ))}
          
          <button
            disabled={currentPage === totalPages} hidden={currentPage === totalPages}
            onClick={() => handlePageChange(currentPage + 1)}
            className="px-4 py-2 bg-[#F9F1E7] rounded "
          >
            next
          </button>
        </div>
      </div>

    </>

  );
}
