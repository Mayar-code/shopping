
import * as z from "zod"

export const loginSchema = z.object({
  email : z.email().nonempty('Required'),
  password : z.string()
  .nonempty('Required').min( 6, 'Minimum Length Is 6 Characters').max( 20, 'Maximum Length Is 20 Characters') ,
})


type loginSchemaType = z.infer< typeof loginSchema >