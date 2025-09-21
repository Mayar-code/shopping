'use client'
import React from 'react'
import slider1 from '../../../public/images/slider-image-1.jpeg'
import slider2 from '../../../public/images/slider-image-2.jpeg'
import slider3 from '../../../public/images/slider-image-3.jpeg'
import banner1 from '../../../public/images/slider-image-1.jpeg'
import banner2 from '../../../public/images/grocery-banner-2.jpeg'
import Image from 'next/image'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css/bundle';
import { Autoplay } from 'swiper/modules'
export default function MainSlider() {
 
 return <>
    
    <div className='w-[80%] mx-auto p-4 flex'>
        <div className='w-2/3'>

          <Swiper
      spaceBetween={0}
      slidesPerView={1}
      modules={[Autoplay]}
      autoplay={{ delay : 2000 }}
    >
      <SwiperSlide><Image alt='' src={slider1} className='w-full object-cover h-[400px]'/></SwiperSlide>
      <SwiperSlide><Image alt='' src={banner1} className='w-full object-cover h-[400px]'/></SwiperSlide>
      <SwiperSlide><Image alt='' src={banner2} className='w-full object-cover h-[400px]'/></SwiperSlide>
    
    </Swiper>

        
        </div>
        <div className='w-1/3'>
        <Image alt='' src={slider2} className='w-full object-cover h-[200px]'/>
        <Image alt='' src={slider3} className='w-full object-cover h-[200px]'/>
        </div>
        


    </div>

  </>
}
