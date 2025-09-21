import getMyToken from "@/utilities/getMyToken";

export default async function getUserCart() {
    const token = await getMyToken();

    if (!token) {
        throw new Error('To see your cart items you need to be logged in');
    }

    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/cart`, {
        method: "GET",
        headers: {
            token,
            "Content-Type": "application/json",
        },
    });

    const result = await res.json();
    return result;
}
``
