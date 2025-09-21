
import { ProductType } from '@/Types/productType'
import React from 'react'

export default async function ProductDetails({params} : {params : {id : string}}) {

    let {id} = await params
    console.log(id)
    
    let response =await fetch(`https://ecommerce.routemisr.com/api/v1/products/${id}`)
    let {data}  = await response.json()
   
    console.log(data)
   
    return (
    <div>ProductDetails</div>
  )
}
