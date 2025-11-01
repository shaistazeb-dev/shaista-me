import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import Contact from "@/components/Contact";
import { useTheme } from "@/contexts/ThemeContext";
import ByteByteGoLayout from "@/components/layouts/ByteByteGoLayout";
import DefaultLayout from "@/components/layouts/DefaultLayout";
import ByteByteGoContent from "@/components/ByteByteGoContent";

const Index = () => {
  const { layout } = useTheme();

  if (layout === 'bytebytego') {
    return (
      <ByteByteGoLayout>
        <ByteByteGoContent />
      </ByteByteGoLayout>
    );
  }

  return (
    <DefaultLayout>
      <Hero />
      <About />
      <Skills />
      <Services />
      <Portfolio />
      <Contact />
    </DefaultLayout>
  );
};

export default Index;
