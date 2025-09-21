import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */

    images: {
      remotePatterns:[
        {
          protocol: 'https' ,
          hostname:'ecommerce.routemisr.com' ,
          pathname: '/Route-Academy/*/**'
        }
]  },

 eslint: {
    ignoreDuringBuilds: true, // تجاهل تحذيرات ESLint أثناء build
  },

};

export default nextConfig;
