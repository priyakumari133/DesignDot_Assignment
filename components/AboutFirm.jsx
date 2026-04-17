"use client";

import Image from "next/image";

const stats = [
  { number: "250+", label: "Professional Staff Members Globally" },
  { number: "1000+", label: "Clients in the HLS Global Network" },
  { number: "35+", label: "Years of Experience Connecting Japan and the World" },
  { number: "15+", label: "Countries Covered With Our Alliance Network" },
];

export default function AboutFirm() {
  return (
    <section className="px-4 sm:px-6 md:px-12 lg:px-16 py-16 md:py-24">
      {/* Main Container */}
      <div className="rounded-lg overflow-hidden">
        <div className="flex flex-col md:flex-row items-stretch gap-0 min-h-[500px] md:min-h-[600px] bg-white">
          
          {/* Left Column - ABOUT FIRM Box with Map Background */}
          <div className="w-[224px] h-[218px] bg-[#EEEEEE] rounded-[20px] p-6 md:p-8 flex flex-col justify-center items-center relative overflow-hidden">
            {/* Map Background Image */}
            <div className="absolute inset-0">
              <Image
                src="/images/map.png"
                width={300}
                height={600}
                alt="Map background"
                className="w-full h-full object-cover"
              />
              {/* Overlay for text readability */}
              <div className="absolute inset-0 bg-gradient-to-b from-gray-900/40 via-gray-900/50 to-gray-900/60"></div>
            </div>
            
            {/* Text Content */}
            <div className="text-center relative z-10">
              <p className="text-white text-2xl md:text-2xl font-bold uppercase tracking-wider mb-2">ABOUT</p>
              <p className="text-white text-4xl md:text-3xl font-bold uppercase tracking-wider">FIRM</p>
            </div>
          </div>

          {/* Middle Column - Content Section */}
          <div className="w-full md:w-3/5 px-6 sm:px-8 md:px-10 lg:px-16 py-8 md:py-12 lg:py-16 flex flex-col justify-center space-y-6 md:space-y-8">
            <div>
              <h3 className="w-[399px] h-[46px] text-[24px] font-normal font-poppins leading-[100%] text-justify text-[#333333] mb-6 flex items-center">
                HLS Global Group
              </h3>
              
              <p className="w-[567px] h-[253px] text-[16px] font-normal font-poppins leading-[100%] text-justify text-[#333333] mb-8">
                is an international accounting and business advisory firm with a focus on providing superior services in the areas of accounting, tax, audit, advisory, and consulting. Founded in 1990, we pride ourselves in delivering the highest levels of quality and customer service while remaining cost-effective. We have grown to more than 250 professionals serving clients in the United States, Japan, Mexico, India, Germany, and UAE. While catering to the business requirements of Japanese subsidiaries operating in the United States, Mexico, India, Germany, and UAE, we also provide comprehensive solutions to non-Japanese multinational companies operating in Japan.
              </p>
            </div>

            {/* Stats Grid - 2x2 */}
            <div className="grid grid-cols-2 gap-6 md:gap-8">
              {stats.map((item, index) => (
                <div key={index} className="border-b-4 border-blue-600 pb-4">
                  <p className="w-[98px] h-[51px] text-[36px] font-semibold font-poppins leading-[100%] text-gray-900 mb-2 flex items-center">
                    {item.number}
                  </p>
                  <p className="text-xs md:text-sm text-gray-700 font-medium leading-5">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Building Image with Rounded Corners */}
          <div className="w-full md:w-200% relative overflow-hidden p-4 md:p-6">
            <div className="relative h-80% rounded-2xl overflow-hidden shadow-lg">
              <Image
                src="/images/building.jpg"
                width={400}
                height={600}
                alt="Office building"
                className="w-full h-full object-cover"
              />
              
              {/* WE ARE LOCATED Badge */}
              <div className="absolute top-4 md:top-6 right-4 md:right-6 z-20">
                <div className="bg-orange-500 text-white px-4 md:px-5 py-2 md:py-2.5 rounded-full text-xs md:text-sm font-bold uppercase tracking-wider flex items-center gap-2 shadow-lg hover:bg-orange-600 transition">
                  <span className="hidden sm:inline">WE ARE LOCATED</span>
                  <span>INDIA</span>
                  <svg className="w-4 h-4 md:w-5 md:h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M7 10l5 5 5-5z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
