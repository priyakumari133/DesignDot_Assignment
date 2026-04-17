import Image from "next/image";

const servicesData = [
  {
    title: "Pre-market Entry",
    description: "Pre-market entry means trading securities before regular market hours to react to overnight news, with lower liquidity and wider spreads."
  },
  {
    title: "Market Entry",
    description: "Research demand, assess competition, choose mode, localize offering, comply regulations, price strategically, partner locally, iterate learning."
  },
  {
    title: "Operations",
    description: "Planning, organizing, and managing processes to efficiently produce goods or services, ensuring quality, cost-effectiveness, and customer satisfaction."
  },
  {
    title: "Growth & Expansion",
    description: "Increasing business size, market reach, revenue, and resources to achieve long-term sustainability and competitive advantage."
  }
];

const cards = [
  { 
    title: "Pre-Market", 
    subtitle: "Evaluating Supply Chain Readiness Before Committing Capital in Emerging Markets",
    image: "/images/insight1.jpg" 
  },
  { 
    title: "Operations", 
    subtitle: "Streamlining Operations",
    image: "/images/insight2.jpg" 
  },
  { 
    title: "Growth & Expansion", 
    subtitle: "Scaling for Success",
    image: "/images/insight3.jpg" 
  }
];

export default function Insights() {
  return (
    <section className="w-[1920px] h-[627px] px-0 py-0 bg-white">
      <div className="flex flex-col md:flex-row items-stretch gap-0 h-full">
        
        {/* Left - INSPIRATION & INSIGHTS Box */}
        <div className="w-[224px] h-[218px] relative overflow-hidden bg-[#EEEEEE] rounded-[20px] flex flex-col justify-center items-center p-6">
          <div className="text-center">
            <p className="text-gray-800 text-lg font-bold uppercase tracking-wider mb-2">INSPIRATION</p>
            <p className="text-gray-900 text-2xl font-bold uppercase tracking-wider leading-tight">&</p>
            <p className="text-gray-900 text-sm font-bold uppercase tracking-wider mt-1">INSIGHTS</p>
          </div>
        </div>

        {/* Center - Services List */}
        <div className="w-full md:w-1/2 px-6 sm:px-8 md:px-10 lg:px-16 py-8 md:py-12 lg:py-16 flex flex-col justify-center space-y-6 md:space-y-8 bg-gray-50">
          {servicesData.map((service, index) => (
            <div key={index} className="flex flex-col">
              <h3 className="w-[140px] h-[24px] text-[16px] font-semibold font-poppins text-[#00338D] mb-3 uppercase tracking-wider flex items-center">
                {service.title}
              </h3>
              <p className="text-sm md:text-base text-gray-700 leading-7 mb-4">
                {service.description}
              </p>
              <div className="h-1 bg-blue-600 w-full"></div>
            </div>
          ))}
        </div>

        {/* Right - Cards Grid */}
        <div className="w-full md:w-1/4 p-4 md:p-6 lg:p-8">
          <div className="grid grid-cols-1 gap-4 md:gap-6 h-full">
            {/* Large Pre-Market Card */}
            <div className="relative h-72 md:h-80 lg:h-96 overflow-hidden group cursor-pointer rounded-lg">
              <Image
                src={cards[0].image}
                width={300}
                height={400}
                alt={cards[0].title}
                className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/40 to-black/70"></div>
              {/* Text Overlay */}
              <div className="absolute inset-0 flex flex-col justify-end p-6">
                <h4 className="text-white text-lg md:text-xl lg:text-2xl font-bold mb-2">{cards[0].title}</h4>
                <p className="text-white text-xs md:text-sm leading-5">{cards[0].subtitle}</p>
              </div>
            </div>

            {/* Two Vertical Cards */}
            <div className="grid grid-cols-2 gap-4 md:gap-6">
              {cards.slice(1).map((card, index) => (
                <div key={index} className="relative h-56 md:h-64 lg:h-80 overflow-hidden group cursor-pointer rounded-lg">
                  <Image
                    src={card.image}
                    width={150}
                    height={320}
                    alt={card.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/50 to-black/80"></div>
                  {/* Text Overlay - Vertical */}
                  <div className="absolute inset-0 flex flex-col justify-end items-center p-4 md:p-5">
                    <p className="text-white text-center text-xs md:text-sm font-bold uppercase tracking-wider mb-2">
                      {card.title}
                    </p>
                    <p className="text-white text-center text-[10px] md:text-xs leading-4">
                      {card.subtitle}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}