"use client"

import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import React from 'react'
import { useForm } from 'react-hook-form'
import { Button } from "@/components/ui/button"
import Link from 'next/link'
import { registerSchema, registerSchemaType  } from '@/Schema/register.Schema'
import { zodResolver } from '@hookform/resolvers/zod'
import axios from 'axios'
import { toast } from "sonner"
import { useRouter } from 'next/navigation'

export default function Register() {

  let router =useRouter()

  const form = useForm({
    defaultValues : {
      name:'' ,
      email:'',
      password:'',
      rePassword:'',
      phone:''
    }, 

    resolver : zodResolver(registerSchema)
  })

  async function handelRegister(values : registerSchemaType){
   console.log(values)
  try{
    let res = await axios.post(`https://ecommerce.routemisr.com/api/v1/auth/signup` , values )
   if (res.data.message === 'success')    {
    toast.success('Successfuly Registered' , {position : 'top-center' , duration: 5000})
    router.push('/login')
   }
  
  }
   catch(err){
    toast.error(err.response.data.message , {position : 'top-center' , duration: 5000})
   }
}

return<>
  
  <div className="mx-auto w-1/2 p-10">
  <h1 className='pb-6 text-center text-cyan-900 text-3xl'> Register </h1>
  <Form {...form }>
  <form onSubmit={form.handleSubmit(handelRegister)}>

   <FormField
    control={form.control}
    name="name"
    render={({field}) => (
      <FormItem>
        <FormLabel className='text-cyan-900 font-bold'>Name :</FormLabel>   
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
    name="email"
    render={({field}) => (
      <FormItem className='pt-4'>
        <FormLabel className='text-cyan-900 font-bold'>Email :</FormLabel>   
        <FormControl>
          <Input type='email' {...field}  className='border-cyan-900 border-2 '/>
        </FormControl>
        <FormDescription />
        <FormMessage />
      </FormItem>
    )}
  />
  <FormField
    control={form.control}
    name="password"
    render={({field}) => (
      <FormItem className='pt-4'>
        <FormLabel className='text-cyan-900 font-bold'>Password :</FormLabel>   
        <FormControl>
          <Input type='password' {...field}  className='border-cyan-900 border-2 '/>
        </FormControl>
        <FormDescription />
        <FormMessage />
      </FormItem>
    )}
  />
  <FormField
    control={form.control}
    name="rePassword"
    render={({field}) => (
      <FormItem className='pt-4'>
        <FormLabel className='text-cyan-900 font-bold'>Confirm Password :</FormLabel>   
        <FormControl>
          <Input type='password' {...field}  className='border-cyan-900 border-2 '/>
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
      <FormItem className='py-4'>
        <FormLabel className='text-cyan-900 font-bold'>Phone :</FormLabel>   
        <FormControl>
          <Input type='tel' {...field}  className='border-cyan-900 border-2 '/>
        </FormControl>
        <FormDescription />
        <FormMessage />
      </FormItem>
    )}
  />
  <Button  className='  bg-cyan-900 text-cyan-100 hover:bg-cyan-100 hover:text-cyan-900 '> Register </Button> 
  </form>
</Form>
  </div>

  </>
}
