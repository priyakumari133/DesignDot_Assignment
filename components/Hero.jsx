"use client";

import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative bg-[#0A3D91] text-white overflow-hidden mx-0">
      {/* Orange Left Border */}
      <div className="absolute left-0 top-0 bottom-0 w-2 md:w-4 bg-orange-500 z-10"></div>

      <div className="grid grid-cols-1 md:grid-cols-2 items-stretch gap-0 min-h-[500px] md:min-h-[600px] lg:min-h-[700px]">
        
        {/* Left Text Section - Dark Blue Background */}
        <div className="p-6 sm:p-8 md:p-12 lg:p-16 space-y-4 sm:space-y-6 md:space-y-8 flex flex-col justify-between relative z-5">
          {/* Top Content */}
          <div className="space-y-4 sm:space-y-6 md:space-y-8">
            <p className="text-xs font-semibold tracking-widest uppercase text-blue-200">
              Accountants and Global Business Advisors
            </p>

            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              EMPOWERED <br className="hidden sm:block" /> WORKPLACES
            </h1>

            <p className="text-blue-100 max-w-md leading-relaxed text-sm sm:text-base">
              by fostering inclusivity, encouraging growth, promoting collaboration, valuing diversity, supporting innovation, and building trust for shared success.
            </p>

            <button className="bg-orange-500 hover:bg-orange-600 px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-bold transition duration-300 shadow-lg hover:shadow-xl w-fit flex items-center gap-3 text-sm sm:text-base group">
              <span>LET&apos;S CONNECT</span>
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
          </div>

          {/* Bottom Text */}
          <div className="pt-4 md:pt-8">
            <p className="text-xs md:text-sm font-semibold tracking-widest uppercase text-blue-100">
              Accounting, Taxation &amp; Business Advisory Between India, Japan, and the World
            </p>
          </div>
        </div>

        {/* Right Image Section */}
        <div className="relative h-full overflow-hidden">
          <Image
            src="/images/office.png"
            width={800}
            height={700}
            alt="Modern office workspace"
            className="w-full h-full object-cover"
            priority
          />
          
          {/* Overlay gradient at bottom right */}
          <div className="absolute bottom-0 right-0 bg-gradient-to-tl from-blue-900/60 to-transparent w-1/3 h-1/3"></div>

          {/* Bottom Right: Avatar Group + Stats */}
          <div className="absolute bottom-6 md:bottom-8 right-6 md:right-8 flex items-center gap-3">
            {/* Avatar Group */}
            {/* <div className="flex -space-x-3">
              <div className="w-10 md:w-12 h-10 md:h-12 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 border-2 border-white flex items-center justify-center text-white text-xs font-bold">
                JP
              </div>
              <div className="w-10 md:w-12 h-10 md:h-12 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 border-2 border-white flex items-center justify-center text-white text-xs font-bold">
                US
              </div>
              <div className="w-10 md:w-12 h-10 md:h-12 rounded-full bg-orange-500 border-2 border-white flex items-center justify-center text-white text-xs font-bold">
                MORE
              </div>
            </div> */}
            
            {/* Stats */}
            {/* <div className="ml-2">
              <p className="text-white text-lg md:text-2xl font-bold">250+</p>
              <p className="text-blue-100 text-xs md:text-sm font-semibold leading-tight">People Working<br />With us</p>
            </div>  */}
          </div>
        </div>
      </div>

      {/* Group 81 Image - Bottom Right Corner */}
      <div className="absolute bottom-6 md:bottom-8 lg:bottom-16 right-4 md:right-6 lg:right-14 hidden lg:block cursor-pointer group hover:opacity-90 transition-all duration-300 transform hover:scale-105" onClick={() => console.log('Group 81 clicked')}>
        <Image
          src="/images/Group 81.png"
          width={350}
          height={350}
          alt="Decorative element"
          className="w-auto h-auto"
        />
      </div>
    </section>
  );
}
