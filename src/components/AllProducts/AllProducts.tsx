import getProducts from '@/api/products.api';
import React from 'react';
import SingleProduct from '../SingleProduct/SingleProduct';
import { ProductType } from '@/Types/productType';

export default async function AllProducts() {
  const data = await getProducts();

  return (
    <>
      <div className='container w-[80%] mx-auto flex flex-wrap my-12'>
        {data.data.map((currentProduct: ProductType) => (
          <SingleProduct key={currentProduct.id} product={currentProduct} />
        ))}
      </div>
    </>
  );
}
