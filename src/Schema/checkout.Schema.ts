

import * as z from "zod"

export const checkoutSchema = z.object({
  details : z.string().nonempty('Required'),
  phone : z.string().nonempty('Required') ,
  city : z.string().nonempty('Required')
})


type checkoutSchemaType = z.infer< typeof checkoutSchema >