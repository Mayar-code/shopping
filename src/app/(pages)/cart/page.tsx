"use client"

import { authOptions } from '@/auth'
import getUserCart from '@/CartActions/GetUserCart'
import getMyToken from '@/utilities/getMyToken'
import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'
import React, { useContext, useEffect, useState } from 'react'
import Products from '../products/page'
import RemoveCartItem from '@/CartActions/removeCartItem'
import { toast } from 'sonner'
import UpdateCart from '@/CartActions/updateCart'
import { Button } from '@/components/ui/button'
import ClearCart from '@/CartActions/clearCart'
import { CartContext } from '@/context/CartContext'
import Link from 'next/link'



export default function Cart() {
 
  const [cartId, setCartId] = useState('')
  const [total, setTotal] = useState('')
  const {nomOfCartItem , setNomOfCartItem} = useContext(CartContext)
  const [isLoading, setIsLoading] = useState(true)
  const [products, setProducts] = useState([])
  const [removeDisable, setRemoveDisable] = useState(false)
  const [updateDisable, setUpdateDisable] = useState(false)
  const [updateLoading, setUpdateLoading] = useState(false)
  const [currentId, setCurrentId] = useState('')


  async function deleteItem(id : string) {
    setUpdateDisable(true)
    setRemoveDisable(true)

    let res = await RemoveCartItem(id)
    console.log(res)
   if (res.status === 'success') {
    setProducts(res.data.products)
    toast.success("Product Deleted Succefully 🎉" , {
      position : 'top-center' ,
      duration : 3000});
      let sum = 0
      res.data.products.forEach((product) => {
        sum += product.count
      })
      getLoggedUserCart()
      setNomOfCartItem(sum)
      setRemoveDisable(false)
      setUpdateDisable(false)
   }
    
   else{
    toast.error("Cant Delete This Product Now ❌" , {
      position : 'top-center' ,
      duration : 3000});
      setRemoveDisable(false)
      setUpdateDisable(false)
   }
  }

 async  function getLoggedUserCart(){

try{
   let res = await  getUserCart() 
if (res.status==='success') {
  setCartId(res.cartId)   // بدل res.data.cartId
  setTotal(res.data.totalCartPrice )
  setProducts(res.data.products)
  setIsLoading(false)
}

}catch(err){
console.log(err)
setIsLoading(false)
}
 
}

 async  function clear(){
   let res = await ClearCart()
   if (res.status==='success') {
    //getLoggedUserCart()
    setProducts([])
 }
 }


 async  function updateProduct(id : string , count: string , sign :string){
  setCurrentId(id)
  setRemoveDisable(true)
  setUpdateLoading(true)
  setUpdateDisable(true)
 let res = await UpdateCart(id , count)
 console.log(res)

  if (res.status === 'success') {
    setProducts(res.data.products)
    toast.success(" Updated Succefully 🎉" , {
      position : 'top-center' ,
      duration : 3000});

       if (sign === "+") {
        setNomOfCartItem(nomOfCartItem + 1)
       }else if(sign === "-"){

        setNomOfCartItem(nomOfCartItem - 1)
       }
        getLoggedUserCart()
        setUpdateLoading(false)
        setUpdateDisable(false)
        setRemoveDisable(false)

   }
    
   else{
    toast.error("Cant Update Right Now ❌" , {
      position : 'top-center' ,
      duration : 3000});
      setUpdateLoading(false)
      setUpdateDisable(false)
   }

}



useEffect (()=> {
  getLoggedUserCart()
}, [])

if (isLoading) {
  return   <h1 className='text-center text-2xl text-red-600 my-10'> Loading... </h1> 
}
  
 




return <>
   {products.length > 0 ? <div className='w-2/3 mx-auto  p-10'>
    
<div className='flex  justify-end '>
      <Button onClick={()=>clear()} className=' cursor-pointer bg-cyan-900 text-cyan-100 mb-6 hover:bg-cyan-100 hover:text-cyan-900 '>
         Clear Cart Items </Button>
    
</div>
   <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
  <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
    <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
      <tr>
        <th scope="col" className="px-16 py-3">
          Image
        </th>
        <th scope="col" className="px-6 py-3">
          Product
        </th>
        <th scope="col" className="px-6 py-3">
          Qty
        </th>
        <th scope="col" className="px-6 py-3">
          Price
        </th>
        <th scope="col" className="px-6 py-3">
          Action
        </th>
      </tr>
    </thead>
    <tbody>
    {products.map((product) =>   <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
  <td className="p-4">
    <img
      src={product.product.imageCover}
      className="w-16 md:w-32 max-w-full max-h-full"
      alt={product.product.title}
    />
  </td>
  <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
    {product.product.title}
  </td>
  <td className="px-6 py-4">
    <div className="flex items-center">


      <button
      disabled={updateDisable}
        onClick={()=> updateProduct( product.product.id , product.count - 1 , "-")}
        className=" 
         disabled:bg-slate-600 disabled:text-white inline-flex items-center justify-center p-1 me-3 text-sm font-medium h-6 w-6 
        text-gray-500 bg-white border border-gray-300 rounded-full hover:bg-gray-100 
        focus:outline-none dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 
        dark:hover:bg-gray-700 dark:hover:border-gray-600"
        type="button"
      >
        <svg
          className="w-3 h-3"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 18 2"
        >
          <path
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M1 1h16"
          />
        </svg>
      </button>
    
      {product.product.id === currentId ? <>
      {updateLoading ? <i className='fas fa-spinner fa-spin'></i> : <input
        type="number"
        defaultValue={product.count}
        min={1}
        className="bg-gray-50 w-14 border border-gray-300 text-gray-900 text-sm rounded-lg 
        focus:ring-blue-500 focus:border-blue-500 block px-2.5 py-1
        dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
      />}
      </> :  <input
        type="number"
        defaultValue={product.count}
        min={1}
        className="bg-gray-50 w-14 border border-gray-300 text-gray-900 text-sm rounded-lg 
        focus:ring-blue-500 focus:border-blue-500 block px-2.5 py-1
        dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
      />}

      <button
      disabled={updateDisable}
       onClick={()=> updateProduct( product.product.id , product.count + 1 , "+")}
        className=" disabled:bg-slate-600 disabled:text-white  inline-flex items-center justify-center h-6 w-6 p-1 ms-3 text-sm font-medium 
        text-gray-500 bg-white border border-gray-300 rounded-full hover:bg-gray-100 
        focus:outline-none dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 
        dark:hover:bg-gray-700 dark:hover:border-gray-600"
        type="button"
      >
        <svg
          className="w-3 h-3"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 18 18"
        >
          <path
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 1v16M1 9h16"
          />
        </svg>
      </button>

    </div>
  </td>
  <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
    {product.price * product.count} EGP
  </td>
  <td className="px-6 py-4">
    <button 
    disabled={removeDisable}
    onClick={() => deleteItem(product.product.id)}
     className="cursor-pointer font-medium text-red-600 dark:text-red-500 disabled:bg-slate-500 disabled:text-white disabled:rounded-2xl disabled:p-2 hover:underline">
      Remove
    </button>
  </td>
</tr>

 )}
    </tbody>
  </table>
</div>
 <div>
   <h1 className='  text-cyan-900 my-6 '>
         Total Price : {total} EGP </h1>

   <Link href={`/checkout/${cartId}`}>
    <Button className=' cursor-pointer bg-cyan-900 text-cyan-100 mb-6 hover:bg-cyan-100 hover:text-cyan-900 '>
         Checkout </Button>  
   </Link>   
 </div>

</div>
 : (
  <h1 className='text-center text-2xl text-red-600 my-10'>Cart Is Empty</h1>
  ) }




  </>
}
