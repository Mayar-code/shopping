'use server'

import getMyToken from "@/utilities/getMyToken"

export default async function AddToCart(id: string) {
  try {
    const token = await getMyToken();

    if (!token) {
      throw new Error('To add to cart you need to be logged in');
    }

    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/cart`, {
      method: "POST",
      headers: {
        token,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ productId: id }),
    });

    const result = await res.json();
    return result;

  } catch (err: unknown) {
    if (err instanceof Error) return err.message;
    return 'An unknown error occurred';
  }
}
