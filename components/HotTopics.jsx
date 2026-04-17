const topics = [
  "Parliament introduces Income Tax Bill to Reshape India's Direct Tax Landscape",
  "Indian Export Earnings at Risk as U.S. Tariffs Double to 50%",
  "India Eases Select BIS Norms While Tightening Overall Standards Enforcement",
  "India Modernizes Maritime Law with Carriage of Goods by Sea Bill, 2025"
];

export default function HotTopics() {
  return (
    <section className="px-0 py-12 md:py-16 bg-white">
      <div className="flex flex-col md:flex-row gap-8 md:gap-0 items-start md:items-stretch">
        {/* Hot Topics Label */}
        <div className="px-4 sm:px-6 md:px-0 md:w-1/5">
          <div className="w-[206px] h-[49px] px-5 py-3 rounded-[6px] bg-[#FF7300] text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center">
            Hot Topics
          </div>
        </div>

        {/* Topics Slider */}
        <div className="flex-1 px-4 sm:px-6 md:px-0">
          <div className="flex gap-0 overflow-x-auto md:overflow-x-visible scroll-smooth items-stretch">
            {topics.map((topic, index) => (
              <div key={index} className="flex items-stretch gap-0">
                {/* Topic Card */}
                <div className="min-w-full md:min-w-0 md:flex-1 border-b-2 border-gray-300 pb-6 md:pb-0 md:pr-8 md:border-b-0 md:border-r-2">
                  <p className="text-xs md:text-sm text-gray-700 leading-6 font-medium mb-4 md:mb-0">
                    {topic}
                  </p>
                </div>

                {/* Right Arrow Separator */}
                {index < topics.length - 1 && (
                  <div className="hidden md:flex items-center justify-center px-6 flex-shrink-0">
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                )}

                {/* Mobile Arrow */}
                {index < topics.length - 1 && (
                  <div className="md:hidden flex items-center justify-center px-3 flex-shrink-0">
                    <svg className="w-4 h-4 text-gray-400 rotate-90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}