import AllProducts from "@/components/AllProducts/AllProducts";
import CatSider from "@/components/CatSlider/CatSider";
import MainSlider from "@/components/MainSlider/MainSlider";
import Image from "next/image";

export default function Home() {
  return <>

   <div className="">
     <MainSlider/>
     <CatSider/>
     <AllProducts/>

    </div> 
   
  </>
}
