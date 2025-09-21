"use client"

import React, { useContext } from 'react'
import { Button } from '../ui/button'
import AddToCart from '@/CartActions/addToCart'
import { ShoppingCartIcon } from 'lucide-react'
import { ProductType } from '@/Types/productType'
import { toast } from 'sonner'
import { CartContext } from '@/context/CartContext'

export default function AddBtn({id} : {id : string}) {

  const {nomOfCartItem , setNomOfCartItem} = useContext(CartContext)

   async function CheckAddProd(id  : string ){

        let res = await AddToCart(id)
        console.log(res)
        if (res.status==='success') {
         toast.success('   Product Added Succefully 🎉' , {
            position :'top-center' ,
            duration : 3000 
        })
       setNomOfCartItem(nomOfCartItem + 1)
      }
        else{
         toast.error(res.message , {
            position :'top-center' ,
            duration : 3000 
        })
        }

    }


  return<>
  
  <Button onClick={() => CheckAddProd(id)} className='cursor-pointer size-min bg-cyan-900 text-cyan-100 border hover:bg-cyan-100 hover:text-cyan-900 hover: border-cyan-900'>
        Add To Cart <ShoppingCartIcon/> </Button>
   
  </>
}
