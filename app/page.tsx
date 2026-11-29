import { Nav, Hero, Services, Process, Projects, Faq, FinalCta, Footer } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Services />
        <Process />
        <Projects />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
