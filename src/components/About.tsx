import { GraduationCap, Briefcase } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useInView } from "react-intersection-observer";


const CardItem = ({ children, delay = "0s" }: { children: React.ReactNode; delay?: string }) => {
  const { ref, inView } = useInView({ triggerOnce: false, threshold: 0.2 });

  return (
    <div
      ref={ref}
      style={{ animationDelay: delay }}
      className={`transition-all duration-700 ${inView ? 'animate-pop-in' : 'opacity-0'}`}
    >
      {children}
    </div>
  );
};

const About = () => {
  const { ref, inView } = useInView({ triggerOnce: false, threshold: 0.1 });
  return (
    <section id="about" ref={ref} className={`relative py-20 bg-gradient-to-b from-background via-secondary/20 to-background overflow-hidden transition-all duration-700 ${inView ? 'animate-fade-in' : ''}`}
    >   {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-40 right-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-accent/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className={`text-center mb-16 ${inView ? 'animate-slide-left' : ''}`}>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              About <span className="text-gradient">Me</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"></div>
          </div>

          <div className="space-y-8">
            <div className={`relative ${inView ? 'animate-slide-left delay-100' : ''}`}>
              <div className="absolute -left-4 top-0 w-1 h-full bg-gradient-to-b from-primary to-accent rounded-full opacity-30"></div>
              <p className="text-lg text-muted-foreground leading-relaxed pl-6">
                Dedicated Full-Stack Web Developer with a Bachelor's degree in Computer Science (2023, RGUKT, India), 
                currently pursuing an MRes in Cybersecurity at the University of Wolverhampton. Experienced in Angular, 
                React, Node.js, Java, Python, HTML, CSS, JS, Next.js, MySQL, PostgreSQL, GCP, Azure, Jenkins, Agile 
                methodologies, Jira, Confluence, and technical documentation.
              </p>
            </div>
            
            <div className={`relative ${inView ? 'animate-slide-left delay-200' : ''}`}>
              <div className="absolute -left-4 top-0 w-1 h-full bg-gradient-to-b from-accent to-primary rounded-full opacity-30"></div>
              <p className="text-lg text-muted-foreground leading-relaxed pl-6">
                Passionate about creating visually appealing, user-friendly interfaces and solving complex problems. 
                Beyond coding, I enjoy painting 🎨, badminton 🏸, writing ✍️, and exploring new cafes ☕.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 pt-8">
              <CardItem delay="0s">
              <Card className={`border-2 border-primary/20 hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(56,189,248,0.2)] group hover:scale-[1.02] bg-background/50 backdrop-blur-sm ${inView ? 'animate-pop-in delay-300' : ''}`}>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl group-hover:scale-110 transition-transform duration-300">
                      <GraduationCap className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-xl mb-4 group-hover:text-primary transition-colors">Education</h3>
                      <div className="space-y-4">
                        <div className="relative pl-4 before:absolute before:left-0 before:top-2 before:w-2 before:h-2 before:rounded-full before:bg-primary">
                          <p className="font-semibold">MRes in Cybersecurity</p>
                          <p className="text-sm text-muted-foreground">University of Wolverhampton (Current)</p>
                        </div>
                        <div className="relative pl-4 before:absolute before:left-0 before:top-2 before:w-2 before:h-2 before:rounded-full before:bg-accent">
                          <p className="font-semibold">BTech Computer Science</p>
                          <p className="text-sm text-muted-foreground">RGUKT, India (2023, Distinction)</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
              </CardItem>

<CardItem delay="0.2s">
              <Card className={`border-2 border-primary/20 hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(56,189,248,0.2)] group hover:scale-[1.02] bg-background/50 backdrop-blur-sm ${inView ? 'animate-pop-in delay-400' : ''}`}>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl group-hover:scale-110 transition-transform duration-300">
                      <Briefcase className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-xl mb-4 group-hover:text-primary transition-colors">Experience</h3>
                      <div className="space-y-4">
                        <div className="relative pl-4 before:absolute before:left-0 before:top-2 before:w-2 before:h-2 before:rounded-full before:bg-primary">
                          <p className="font-semibold">Full-Stack Web Developer</p>
                          <p className="text-sm text-muted-foreground">TECHATCORE LTD (Jan 2024 - Present)</p>
                        </div>
                        <div className="relative pl-4 before:absolute before:left-0 before:top-2 before:w-2 before:h-2 before:rounded-full before:bg-accent">
                          <p className="font-semibold">Software Intern</p>
                          <p className="text-sm text-muted-foreground">TECHATCORE LTD (Oct 2023 - Jan 2024)</p>
                        </div>
                        <div className="relative pl-4 before:absolute before:left-0 before:top-2 before:w-2 before:h-2 before:rounded-full before:bg-primary/60">
                          <p className="font-semibold">Project Intern</p>
                          <p className="text-sm text-muted-foreground">IIITH, India</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
              </CardItem>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
