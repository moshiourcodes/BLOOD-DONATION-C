import Hero from "./components/Hero";
import Navbar from "./components/Nabvar";

export default function HomePage() {
  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-white">
      <Navbar></Navbar>

      <main className="w-full bg-white">
        <Hero></Hero>
      </main>
    </div>
  );
}
