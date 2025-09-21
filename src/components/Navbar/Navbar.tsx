'use client'

import React, { useContext } from 'react'
import { Badge } from "@/components/ui/badge"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
} from "@/components/ui/navigation-menu"
import Link from 'next/link'

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Heart, ShoppingBasket, ShoppingBasketIcon, ShoppingCartIcon, User2Icon } from 'lucide-react'
import { signOut, useSession } from "next-auth/react"
import { CartContext } from '@/context/CartContext'

export default function Navbar() {
    const {nomOfCartItem} = useContext(CartContext)
    const { data: session, status } = useSession()
    console.log(session)
    console.log(status)

     function logout(){
       signOut({callbackUrl : '/login'})
     }

  return <>
  
  <nav className='bg-cyan-900 text-cyan-100'>

  <div className="container mx-auto px-10 py-3">
    <div className="flex justify-between items-center">
     <Link className='flex justify-between items-center gap-1' href="/"><ShoppingBasket/> <h1>Shopping</h1></Link>
    <NavigationMenu>
  <NavigationMenuList >
    <NavigationMenuItem >
      <NavigationMenuLink asChild >
        <Link href="/">Home</Link>
      </NavigationMenuLink>
    </NavigationMenuItem>
    <NavigationMenuItem >
      {session && 
      <NavigationMenuLink asChild >
        <Link href="/cart">Cart</Link>
      </NavigationMenuLink>
      }
    </NavigationMenuItem>
    <NavigationMenuItem >
      <NavigationMenuLink asChild >
        <Link href="/products">Products</Link>
      </NavigationMenuLink>
    </NavigationMenuItem>
    <NavigationMenuItem>
      <NavigationMenuLink asChild>
        <Link href="/categories">Categories</Link>
      </NavigationMenuLink>
    </NavigationMenuItem>
    <NavigationMenuItem>
      <NavigationMenuLink asChild>
        <Link href="/brands">Brands</Link>
      </NavigationMenuLink>
    </NavigationMenuItem>
  </NavigationMenuList>
</NavigationMenu>
<div className="flex items-center justify-between ">

<DropdownMenu>
  <DropdownMenuTrigger  > <User2Icon className='size-5 cursor-pointer' /> </DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuLabel>My Account</DropdownMenuLabel>
    <DropdownMenuSeparator />
    {!session? <>
    
    <Link href={"/login"}> <DropdownMenuItem className='cursor-pointer'>Login</DropdownMenuItem></Link>
    <Link href={"/register"}><DropdownMenuItem  className='cursor-pointer'>Register</DropdownMenuItem></Link>
    </> :
    <>
    <Link href={"/profile"}><DropdownMenuItem className='cursor-pointer' >Profile</DropdownMenuItem></Link>
    <DropdownMenuItem className='cursor-pointer' onClick={logout} > Logout </DropdownMenuItem>
    </>
     }
    
    
    
   
  </DropdownMenuContent>
</DropdownMenu>

 {session && <>
  
  <div  className='relative p-3'>

     <Link href={"/cart"}><ShoppingCartIcon  className='size-5 cursor-pointer'/></Link>
   
          {nomOfCartItem > 0 && <Badge className="size-3.5 rounded-full p-1 absolute top-1 end-1 bg-cyan-600 text-cyan-100 "> 
            <span> {nomOfCartItem} </span>
            </Badge>}
        
</div>

<div  className=''>

  <Heart className='size-5 cursor-pointer ms-1'/>
   
</div>

</>}
</div>



    </div>
  </div>

  </nav>
  
  </>
}
