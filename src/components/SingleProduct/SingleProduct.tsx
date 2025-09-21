

import React from 'react'

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import Image from 'next/image'
import { ShoppingCartIcon, Star, StarHalf, StarIcon, StarsIcon } from 'lucide-react'
import { Button } from '../ui/button'
import Link from 'next/link'
import { ProductType } from '@/Types/productType'
import addToCart from '@/CartActions/addToCart'
import AddToCart from '@/CartActions/addToCart'
import AddBtn from '../AddBtn/AddBtn'
import { id } from 'zod/v4/locales'


export default function SingleProduct({product} : {product : ProductType}) {
  return <>
    
   <div className='w-full md:w-1/2 lg:w-1/3  xl:w-1/5 p-3'  > 
   <div>
      

  <Card >
<Link href={`/products/'${product.id}`}>    
  <CardHeader>
    <CardTitle>
        <img src={product.imageCover} alt="" />
    </CardTitle>
    <CardDescription className='text-cyan-900 font-extrabold text-xl'>
       <span> {product.category.name}</span>
    </CardDescription >
    <CardDescription className='text-cyan-900 font-bold text-0.5xl line-clamp-1'>
       <span> {product.title}</span>
    </CardDescription >
    <CardDescription className='flex items-center ' >
        
        <p className='text-cyan-900 font-medium ' >{product.brand.name}</p>
    </CardDescription>
    
    
  </CardHeader>
  
  <CardFooter>
    <div className='flex justify-between items-center w-full'>

    <div>
        
         <span className='text-cyan-900 font-medium '> { product.price} EGP</span> 
    </div>
    <span className=' flex text-cyan-900  font-medium '  >  { product.ratingsAverage} <StarIcon className='text-yellow-400 size-4 m-1'/> </span>

    </div>
    

  </CardFooter>
  </Link>
  <CardFooter>
  
    <AddBtn id={product.id} />

  </CardFooter>
 
 </Card>
 


   </div>

    </div>

  </>
}
