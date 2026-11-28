import Hero from "./components/sections/Hero";
import ScientificPerformance from "./components/sections/ScientificPerformance";
import Technology from "./components/sections/Technology";
import Products from "./components/sections/Products";
import Performance from "./components/sections/Performance";
import RootedAndPartnerships from "./components/sections/RootedAndPartnerships";
import BusinessPartnerships from "./components/sections/BusinessPartnerships";

export default function Home() {
  return (
    <main className="relative flex flex-col overflow-x-clip bg-[#06070a] text-white">
      <Hero />
      <ScientificPerformance />
      <Technology />
      <Products />
      <Performance />
      <RootedAndPartnerships />
      <BusinessPartnerships />
    </main>
  );
}
