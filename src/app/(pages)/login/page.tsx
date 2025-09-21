"use client"

import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import React from 'react'
import { useForm } from 'react-hook-form'
import { Button } from "@/components/ui/button"
import Link from 'next/link'
import { zodResolver } from '@hookform/resolvers/zod'
import axios from 'axios'
import { toast } from "sonner"
import { useRouter } from 'next/navigation'
import { loginSchema , loginSchemaType} from '@/Schema/login.Schema'
import { signIn} from 'next-auth/react'


export default function Login() {

  let router =useRouter()

  const form = useForm({
    defaultValues : {
      email:'',
      password:'',
    }, 

    resolver : zodResolver(loginSchema)
  })

  async function handelLogin(values : loginSchemaType){
   console.log(values)

  let response = await signIn('credentials', {
   email: values.email,
   password: values.password,
   redirect: false
});
console.log(response);
if (response?.ok) {
    toast.success('Succefully LoggedIn ❤️' , { position: 'top-center', duration : 3000});
    window.location.href = '/'
  } else {
  toast.error(response?.error , { position: 'top-center', duration : 3000});
}


}

return<>
  
  <div className="mx-auto w-1/2 p-10">
  <h1 className='pb-6 text-center text-cyan-900 text-3xl'> Login </h1>
  <Form {...form }>
  <form onSubmit={form.handleSubmit(handelLogin)}>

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

  <Button  className=' mt-5 cursor-pointer bg-cyan-900 text-cyan-100 hover:bg-cyan-100 hover:text-cyan-900 '> Login </Button> 
  </form>
</Form>
  </div>

  </>
  }
