import SingleProductComponent from '@/app/component/SingleProductComponent/SingleProductComponent'
import React from 'react'

export default  async function page({params}:{params:{id:string}}) {
    const {id}=await params
   console.log(id) 
  return (
   <>
   <SingleProductComponent id={id}/>
   </>
  )
}
