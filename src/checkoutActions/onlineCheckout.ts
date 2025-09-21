'use server'

import { checkoutSchema, checkoutSchemaType } from '@/Schema/checkout.Schema';


import getMyToken from "@/utilities/getMyToken"
import { error } from "console"

export default async function OnlinePay
    (cartId : string ,
     url = process.env.NEXT_URL ,
      formValues : checkoutSchemaType ){

    const token = await getMyToken()

    if(!token) throw new Error('Login First') ;
     
    let res = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=${url}`,{

      method :"POST" ,
      headers:{
        token : token , 
          "Content-Type" : "application/json"
        },
        body : JSON.stringify({ shippingAddress : formValues  })
      

    })
 const data = await res.json();
  console.log("Checkout API response:", data);

  return data; 
}