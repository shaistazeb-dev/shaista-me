import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

interface DefaultLayoutProps {
  children: React.ReactNode;
}

const DefaultLayout = ({ children }: DefaultLayoutProps) => {
  return (
    <div className="min-h-screen bg-background transition-all duration-500">
      <Navigation />
      {children}
      <Footer />
    </div>
  );
};

export default DefaultLayout;
