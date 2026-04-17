import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import HotTopics from "@/components/HotTopics";
import AboutFirm from "@/components/AboutFirm";
import Insights from "@/components/Insights";
//import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <HotTopics />
      <AboutFirm />
      <Insights />
      {/* <Footer /> */}
    </main>
  );
}