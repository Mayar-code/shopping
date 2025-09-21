import { Message } from './../../node_modules/react-hook-form/dist/types/errors.d';

import * as z from "zod"

export const registerSchema = z.object({
  name : z.string().nonempty('Reguired').min( 2, 'Minimum Length Is 2 Characters').max( 20, 'Maximum Length Is 20 Characters') ,
  email : z.email().nonempty('Required'),
  password : z.string()
  .nonempty('Required').min( 6, 'Minimum Length Is 6 Characters').max( 20, 'Maximum Length Is 20 Characters') ,
  rePassword: z.string()
  .nonempty('Required') ,
  phone: z.string().nonempty('Required')
})
.refine((object) => object.password === object.rePassword , {
  path:['rePassword'] ,
  message : 'Password and Confirm Password not match !!'
} )

type registerSchemaType = z.infer< typeof registerSchema >