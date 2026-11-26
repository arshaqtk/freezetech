import Hero from "./components/Hero";
import ScientificPerformance from "./components/ScientificPerformance";

export default function Home() {
  return (
    <main className="relative flex flex-col bg-[#06070a] text-white">
      <Hero />
      <ScientificPerformance />
    </main>
  );
}
