import getAllCat from '@/api/AllCat';
import React from 'react';
import CatSwiper from '../CatSwiper/CatSwiper';

export default async function CatSider() {
  const data = await getAllCat();

  return (
    <>
      <CatSwiper data={data.data} />
    </>
  );
}
