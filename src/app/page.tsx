import Hero from "./components/Hero";
import HowItWorks from "./components/HowItWorks";
import Navbar from "./components/Nabvar";
import SearchBlood from "./components/SearchBlood";
import WhyDonateBlood from "./components/WhyDonateBlood";

export default function HomePage() {
  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-white">
      <Navbar></Navbar>

      <main className="w-full bg-white">
        <Hero></Hero>
        <SearchBlood></SearchBlood>
        <HowItWorks></HowItWorks>
        <WhyDonateBlood></WhyDonateBlood>
      </main>
    </div>
  );
}
