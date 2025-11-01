import { useState } from "react";
import { Share2, Github, Linkedin, Mail, LayoutGrid } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/contexts/ThemeContext";

interface ByteByteGoLayoutProps {
  children: React.ReactNode;
}

const ByteByteGoLayout = ({ children }: ByteByteGoLayoutProps) => {
  const { toggleLayout } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);

  const categories = [
    "Full Stack Developer",
    "React & TypeScript",
    "UI/UX Design",
    "Web Development"
  ];

  return (
    <div className="min-h-screen bg-white transition-all duration-500">
      {/* Simple Top Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-sm' : 'bg-white'
      } border-b border-gray-100`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-16">
            {/* Logo/Name */}
            <div className="flex items-center">
              <h1 className="text-xl font-bold text-gray-900">
                Shaista<span className="text-blue-600">Zeb</span>
              </h1>
            </div>

            {/* Navigation Links */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#projects" className="text-gray-600 hover:text-blue-600 transition-colors text-sm font-medium">
                Projects
              </a>
              <a href="#about" className="text-gray-600 hover:text-blue-600 transition-colors text-sm font-medium">
                About
              </a>
              <a href="#skills" className="text-gray-600 hover:text-blue-600 transition-colors text-sm font-medium">
                Skills
              </a>
              <a href="#contact" className="text-gray-600 hover:text-blue-600 transition-colors text-sm font-medium">
                Contact
              </a>
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleLayout}
                className="text-gray-600 hover:text-blue-600 transition-all"
              >
                <LayoutGrid className="h-4 w-4 mr-2" />
                Switch Layout
              </Button>
            </div>

            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleLayout}
              className="md:hidden text-gray-600"
            >
              <LayoutGrid className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </nav>

      {/* Content Area */}
      <main className="pt-16">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 py-16">
          {/* Categories/Tags */}
          <div className="flex flex-wrap gap-2 mb-8 animate-fade-in">
            {categories.map((category, index) => (
              <span
                key={index}
                className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100"
              >
                {category}
              </span>
            ))}
          </div>

          {/* Hero Title */}
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight animate-fade-in">
            Portfolio & Projects
          </h1>

          {/* Subtitle/Description */}
          <p className="text-lg text-gray-600 mb-8 leading-relaxed animate-fade-in">
            Explore my work in full-stack development, UI/UX design, and modern web applications. 
            Specialized in creating beautiful, performant, and user-friendly digital experiences.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4 mb-16 animate-fade-in">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              <Mail className="h-4 w-4 mr-2" />
              Contact Me
            </Button>
            <Button variant="outline" className="border-gray-300 text-gray-700 hover:bg-gray-50">
              <Share2 className="h-4 w-4 mr-2" />
              Share
            </Button>
            <Button variant="ghost" className="text-gray-700 hover:bg-gray-50">
              <Github className="h-4 w-4 mr-2" />
              GitHub
            </Button>
            <Button variant="ghost" className="text-gray-700 hover:bg-gray-50">
              <Linkedin className="h-4 w-4 mr-2" />
              LinkedIn
            </Button>
          </div>

          {/* Main Content */}
          <div className="prose prose-lg max-w-none">
            <div className="border-t border-gray-200 pt-12">
              {children}
            </div>
          </div>
        </div>
      </main>

      {/* Clean Footer */}
      <footer className="border-t border-gray-100 mt-24">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Shaista Zeb</h3>
              <p className="text-sm text-gray-600">Full Stack Developer & Designer</p>
            </div>
            <div className="flex gap-6">
              <a href="#contact" className="text-gray-600 hover:text-blue-600 transition-colors text-sm">
                Contact
              </a>
              <a href="#projects" className="text-gray-600 hover:text-blue-600 transition-colors text-sm">
                Projects
              </a>
              <a href="#about" className="text-gray-600 hover:text-blue-600 transition-colors text-sm">
                About
              </a>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-100 text-center text-sm text-gray-500">
            © {new Date().getFullYear()} Shaista Zeb. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ByteByteGoLayout;
