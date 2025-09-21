"use client"
import getUserCart from "@/CartActions/GetUserCart"
import getMyToken from "@/utilities/getMyToken"
import { createContext, useEffect, useState } from "react"


export const CartContext = createContext()

export default  function CartContextProvider({children})
{
    const [nomOfCartItem, setNomOfCartItem] = useState(0)
    
     async function UserCart(){
      try{
          let res = await getUserCart()
          console.log(res)
          if (res.status === 'success') {
            console.log(res.data.products)

            let sum = 0
            res.data.products.forEach((product)=> {
                sum += product.count
            })
         setNomOfCartItem(sum)
          }
      }catch(err){
         console.log('Not Logged In')
      }

    }

    useEffect(() => {
      UserCart()
    }, [])
    

    return <CartContext.Provider value={{ nomOfCartItem , setNomOfCartItem }}>
        {children}
    </CartContext.Provider>
}