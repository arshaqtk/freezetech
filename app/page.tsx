import Hero from "./components/Hero";
import ScientificPerformance from "./components/ScientificPerformance";
import Technology from "./components/Technology";
import Products from "./components/Products";

export default function Home() {
  return (
    <main className="relative flex flex-col bg-[#06070a] text-white">
      <Hero />
      <ScientificPerformance />
      <Technology />
      <Products />
    </main>
  );
}
