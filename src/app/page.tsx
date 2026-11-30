import { About } from "@/components/about";
import { Banner } from "@/components/banner";
import { Features } from "@/components/features";
import { FunFacts } from "@/components/funfacts";
import { Navbar } from "@/components/navbar";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col bg-white">
      
      <Banner />
      <About />
      <Features />
      <FunFacts />
    </main>
  );
}
