import Footer from "./components/Footer";
import Hero from "./components/Hero";
import HowItWorks from "./components/HowItWorks";
import Navbar from "./components/Nabvar";
import RecentDonationRequests from "./components/RecentDonationRequests";
import SearchBlood from "./components/SearchBlood";
import UrgentBlood from "./components/UrgentBlood";
import WhyDonateBlood from "./components/WhyDonateBlood";

export default function HomePage() {
  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-white">
      <Navbar></Navbar>

      <main className="w-full bg-white">
        <Hero></Hero>
        <SearchBlood></SearchBlood>
        <RecentDonationRequests></RecentDonationRequests>
        <HowItWorks></HowItWorks>
        <WhyDonateBlood></WhyDonateBlood>
        <UrgentBlood></UrgentBlood>
        <Footer></Footer>
      </main>
    </div>
  );
}
