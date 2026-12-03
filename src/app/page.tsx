import { About } from "@/components/about";
import { Banner } from "@/components/banner";
import { Features } from "@/components/features";
import { FunFacts } from "@/components/funfacts";
import { Testimonials } from "@/components/testimonials";
import { Workspace } from "@/components/workspace";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col bg-white">
      <section className="w-full bg-white px-2 py-2 sm:px-3 sm:py-3">
        <div className="relative mx-auto w-full max-w-[1900px] overflow-hidden rounded-[20px] bg-white">
          <Banner />
          <About />
          <Features />
          <FunFacts />
          <Workspace limit={6} />
        </div>
      </section>
      <Testimonials />
    </main>
  );
}
