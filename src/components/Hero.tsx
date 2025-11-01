import { Button } from "@/components/ui/button";
import profileImage from "@/assets/shaista-profile.png";
import { useInView } from 'react-intersection-observer';

const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };
  const { ref, inView } = useInView({ triggerOnce: false, threshold: 0.1 });

  return (
    <section
      ref={ref}
      id="home"
      className={`relative min-h-screen flex items-center pt-20 pb-12 overflow-hidden transition-all duration-700 ${
        inView ? "animate-slide-left" : ""
      }`}
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-glow"></div>
        <div
          className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-glow"
          style={{ animationDelay: "1s" }}
        ></div>
        <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-primary/5 rounded-full blur-2xl animate-float"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div
            className={`space-y-8 ${
              inView ? "animate-slide-left delay-100" : ""
            }`}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 backdrop-blur-sm border border-primary/20">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
              </span>
              <span className="text-sm font-medium text-foreground">
                Available for opportunities
              </span>
            </div>

            <div className="space-y-4">
              <p className="text-lg text-muted-foreground font-medium">
                Hey, I'm Shaista 👋
              </p>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.1] tracking-tight">
                <span className="text-gradient">Full-Stack</span>
                <br />
                <span className="text-foreground">Web Developer</span>
              </h1>
            </div>

            <p className="text-xl text-muted-foreground max-w-lg leading-relaxed">
              Lifelong Learner & Creative Problem-Solver crafting beautiful,
              user-friendly web experiences with modern technologies.
            </p>

            <div className="flex flex-wrap gap-4 pt-6">
              <Button
                size="lg"
                onClick={() => scrollToSection("contact")}
                className={`bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 ${
                  inView ? "animate-pop-in delay-400" : ""
                }`}
              >
                Get In Touch
                <span className="ml-2 group-hover:translate-x-1 transition-transform duration-300">
                  →
                </span>
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => scrollToSection("portfolio")}
                className="border-2 border-primary/20 hover:border-primary/40 hover:bg-primary/5 backdrop-blur-sm hover:scale-105 transition-all duration-300"
              >
                Browse Projects
              </Button>
            </div>

            {/* Stats or Quick Info */}
            <div className="flex flex-wrap gap-8 pt-8 border-t border-border/50">
              <div>
                <div className="text-3xl font-bold text-primary">2+</div>
                <div className="text-sm text-muted-foreground">
                  Years Experience
                </div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary">10+</div>
                <div className="text-sm text-muted-foreground">
                  Technologies
                </div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary">5+</div>
                <div className="text-sm text-muted-foreground">Projects</div>
              </div>
            </div>
          </div>

          <div
            className={`flex justify-center ${
              inView ? "animate-slide-right delay-500" : ""
            }`}
            style={{ animationDelay: "0.2s" }}
          >
            <div className="relative animate-float">
              {/* Glow Effects */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-primary rounded-full blur-3xl opacity-20 animate-pulse"></div>
              <div className="absolute -inset-4 bg-gradient-to-r from-primary to-accent rounded-full blur-2xl opacity-10"></div>

              {/* Decorative Rings */}
              <div
                className="absolute inset-0 rounded-full border border-primary/20 animate-pulse"
                style={{ animationDuration: "3s" }}
              ></div>
              <div
                className="absolute -inset-4 rounded-full border border-primary/10 animate-pulse"
                style={{ animationDuration: "4s", animationDelay: "0.5s" }}
              ></div>

              {/* Profile Image Container */}
              <div className="relative w-80 h-80 md:w-96 md:h-96 rounded-full border-4 border-primary/30 p-2 bg-background/50 backdrop-blur-sm shadow-[0_0_60px_rgba(56,189,248,0.4)]">
                <div className="w-full h-full rounded-full overflow-hidden ring-2 ring-primary/20 ring-offset-4 ring-offset-background">
                  <img
                    src={profileImage}
                    alt="Shaista Zeb - Full-Stack Web Developer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Floating Badges */}
              <div
                className="absolute -top-4 -right-4 bg-background/80 backdrop-blur-md rounded-2xl px-4 py-2 shadow-lg border border-primary/20 animate-float"
                style={{
                  animationDelay: "0.5s",
                  animationDuration: "4s",
                  animationName: "comeIn",
                }}
              >
                <div className="text-sm font-semibold text-primary">React</div>
              </div>
              <div
                className="absolute -bottom-4 -left-4 bg-background/80 backdrop-blur-md rounded-2xl px-4 py-2 shadow-lg border border-primary/20 animate-float"
                style={{
                  animationDelay: "1s",
                  animationDuration: "5s",
                  animationName: "comeIn",
                }}
              >
                <div className="text-sm font-semibold text-primary">
                  Node.js
                </div>
              </div>
              <div
                className="absolute -top-4 -left-4 bg-background/80 backdrop-blur-md rounded-2xl px-4 py-2 shadow-lg border border-primary/20 animate-float"
                style={{
                  animationDelay: "1.5s",
                  animationDuration: "4s",
                  animationName: "comeIn",
                }}
              >
                <div className="text-sm font-semibold text-primary">Python</div>
              </div>
              <div
                className="absolute -bottom-4 -right-8 bg-background/80 backdrop-blur-md rounded-2xl px-4 py-2 shadow-lg border border-primary/20 animate-float"
                style={{
                  animationDelay: "2s",
                  animationDuration: "5s",
                  animationName: "comeIn",
                }}
              >
                <div className="text-sm font-semibold text-primary">Java</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
