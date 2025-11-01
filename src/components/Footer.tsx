const Footer = () => {
  return (
    <footer className="relative py-12 bg-gradient-to-t from-secondary/30 to-background border-t border-primary/20 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-32 bg-primary/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <div className="flex justify-center gap-2 text-2xl mb-4">
            <span className="animate-pulse">✨</span>
            <h3 className="font-bold text-gradient">Shaista Zeb</h3>
            <span className="animate-pulse">✨</span>
          </div>
          
          <p className="text-muted-foreground max-w-md mx-auto">
            Full-Stack Web Developer passionate about creating beautiful, functional, and user-friendly experiences.
          </p>

          <div className="h-px w-32 mx-auto bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>

          <div className="space-y-2">
            <p className="text-muted-foreground text-sm">
              © {new Date().getFullYear()} Shaista Zeb. All rights reserved.
            </p>
            <p className="text-sm text-muted-foreground">
              Crafted with <span className="text-primary animate-pulse inline-block hover:scale-125 transition-transform">❤️</span> using React, TypeScript & Tailwind CSS
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
