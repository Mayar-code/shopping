"use client"

import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import React from 'react'
import { useForm } from 'react-hook-form'
import { Button } from "@/components/ui/button"
import Link from 'next/link'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from "sonner"
import { useParams, useRouter } from 'next/navigation'
import { signIn} from 'next-auth/react'
import { checkoutSchemaType, checkoutSchema } from '@/Schema/checkout.Schema'
import OnlinePay from '@/checkoutActions/onlineCheckout'


export default function Checkout() {

  const { id } = useParams<{ id: string }>()
  console.log("Cart Id:", id)


  let router =useRouter()

  const form = useForm<checkoutSchemaType>({
    defaultValues : {
      details:'',
      phone:'',
      city : '',
    }, 

    resolver : zodResolver(checkoutSchema)
  })

  async function handelCheckout(values : checkoutSchemaType ){
   console.log(values)

  let response = await OnlinePay( id , '' , values );
   console.log(response);
if (response.status ==='success') {
    toast.success('Operation Done Succefully ❤️' , { position: 'top-center', duration : 3000});
    window.location.href = response.session.url
  } else {
  toast.error(response?.error , { position: 'top-center', duration : 3000});
}



  }
 



 return <>
  
  <div className="mx-auto w-1/2 p-10">
  <h1 className='pb-6 text-center text-cyan-900 text-3xl'> Checkout </h1>
  <Form {...form }>
  <form onSubmit={form.handleSubmit(handelCheckout)}>

  <FormField
    control={form.control}
    name="details"
    render={({field}) => (
      <FormItem className='pt-4'>
        <FormLabel className='text-cyan-900 font-bold'>Details :</FormLabel>   
        <FormControl>
          <Input type='text' {...field}  className='border-cyan-900 border-2 '/>
        </FormControl>
        <FormDescription />
        <FormMessage />
      </FormItem>
    )}
  />

  <FormField
    control={form.control}
    name="phone"
    render={({field}) => (
      <FormItem className='pt-4'>
        <FormLabel className='text-cyan-900 font-bold'>Phone :</FormLabel>   
        <FormControl>
          <Input type='tel' {...field}  className='border-cyan-900 border-2 '/>
        </FormControl>
        <FormDescription />
        <FormMessage />
      </FormItem>
    )}
  />
  <FormField
    control={form.control}
    name="city"
    render={({field}) => (
      <FormItem className='pt-4'>
        <FormLabel className='text-cyan-900 font-bold'>city :</FormLabel>   
        <FormControl>
          <Input type='text' {...field}  className='border-cyan-900 border-2 '/>
        </FormControl>
        <FormDescription />
        <FormMessage />
      </FormItem>
    )}
  />

  <Button  className=' mt-5 cursor-pointer bg-cyan-900 text-cyan-100 hover:bg-cyan-100 hover:text-cyan-900 '> Pay Now </Button> 
  </form>
</Form>
  </div>

  </>
  }
