'use client'
import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css/bundle';
import { Autoplay } from 'swiper/modules'
import Image from 'next/image';
import { CatType } from '@/Types/CatType';

export default function CatSwiper({data} : {data : CatType[]}) { 

    

  return<>
    
   <div className='w-[80%] mx-auto p-4'>
    <h1 className='font-bold my-3 text-cyan-900 text-2xl'> Populer Categories </h1>
       <Swiper
      spaceBetween={0}
      slidesPerView={4}
      modules={[Autoplay]}
      autoplay={{ delay : 2000 }}
    >
        {data.map((category : CatType) => (
            <SwiperSlide key={category._id}>
            <img alt='' src={category.image} className='w-full object-cover h-[150px]'/>
            <p className='text-center text-1.5xl font-bold mt-3 text-cyan-900'>{category.name}</p>
            </SwiperSlide> ))}
      
    </Swiper>

   </div>

  </>
}
