import { ExternalLink, Github, Code2, Zap, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useInView } from "react-intersection-observer";

const Portfolio = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const projects = [
    {
      title: "OrderByUs",
      description: "A React-based application developed to reduce student waiting times for takeouts. Features real-time order tracking, user authentication, and seamless payment integration.",
      technologies: ["React", "Node.js", "PostgreSQL", "Vercel"],
      link: "https://orderbbyus.vercel.app/home",
      github: "#",
      icon: "🍔",
      features: [
        { icon: Zap, text: "Real-time tracking" },
        { icon: Users, text: "User authentication" },
        { icon: Code2, text: "Payment integration" }
      ],
      stats: {
        users: "500+",
        uptime: "99.9%",
        orders: "2K+"
      }
    }
  ];

  return (
    <section ref={ref} id="portfolio" className="relative py-20 bg-gradient-to-b from-background via-primary/5 to-background overflow-hidden">
      {/* Animated background with multiple layers */}
      <div className="absolute inset-0 -z-10">
        {/* Primary gradient orbs */}
        <div className="absolute top-20 right-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 left-1/4 w-[400px] h-[400px] bg-accent/10 rounded-full blur-3xl animate-float-slow"></div>
        
        {/* Secondary accent orbs */}
        <div className="absolute top-1/2 left-10 w-[300px] h-[300px] bg-primary/5 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute bottom-1/3 right-10 w-[350px] h-[350px] bg-accent/5 rounded-full blur-2xl animate-pulse" style={{ animationDelay: "1s" }}></div>
        
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(56,189,248,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(56,189,248,0.05)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]"></div>
      </div>

      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className={`text-center mb-20 transition-all duration-1000 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="inline-block mb-4">
              <span className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold border border-primary/20">
                My Work
              </span>
            </div>
            <h2 className="text-5xl md:text-6xl font-bold mb-6">
              Featured <span className="text-gradient">Projects</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Showcasing innovative solutions that blend creativity with technical excellence
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-primary via-accent to-primary mx-auto rounded-full mt-6 animate-gradient"></div>
          </div>

          {/* Project Cards */}
          <div className="space-y-12">
            {projects.map((project, index) => (
              <Card
                key={project.title}
                className={`border-2 border-primary/20 hover:border-primary/40 transition-all duration-1000 overflow-hidden group bg-background/40 backdrop-blur-xl relative ${
                  inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
                }`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                {/* Animated border gradient */}
                <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/20 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 animate-shimmer"></div>
                
                {/* Glow effect on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-[radial-gradient(circle_at_50%_50%,rgba(56,189,248,0.15),transparent_70%)]"></div>

                <CardContent className="p-0 relative">
                  <div className="grid md:grid-cols-5 gap-0">
                    {/* Left side - Project Icon & Stats */}
                    <div className="md:col-span-2 bg-gradient-to-br from-primary/20 via-primary/10 to-accent/20 p-12 relative overflow-hidden flex flex-col justify-between">
                      {/* Animated background elements */}
                      <div className="absolute top-0 right-0 w-40 h-40 bg-primary/20 rounded-full blur-3xl animate-float"></div>
                      <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent/20 rounded-full blur-3xl animate-float-slow"></div>
                      
                      {/* Icon Section */}
                      <div className="text-center relative z-10 mb-8">
                        <div className="w-32 h-32 bg-gradient-to-br from-primary/30 to-accent/30 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-700 shadow-2xl backdrop-blur-sm border border-primary/20">
                          <span className="text-6xl">{project.icon}</span>
                        </div>
                        <h3 className="text-3xl font-bold text-gradient mb-2">{project.title}</h3>
                        <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                          <span>Live Project</span>
                        </div>
                      </div>

                      {/* Stats Section */}
                      <div className="grid grid-cols-3 gap-4 relative z-10">
                        <div className="text-center p-3 bg-background/50 backdrop-blur-sm rounded-xl border border-primary/10">
                          <div className="text-2xl font-bold text-gradient">{project.stats.users}</div>
                          <div className="text-xs text-muted-foreground mt-1">Users</div>
                        </div>
                        <div className="text-center p-3 bg-background/50 backdrop-blur-sm rounded-xl border border-primary/10">
                          <div className="text-2xl font-bold text-gradient">{project.stats.uptime}</div>
                          <div className="text-xs text-muted-foreground mt-1">Uptime</div>
                        </div>
                        <div className="text-center p-3 bg-background/50 backdrop-blur-sm rounded-xl border border-primary/10">
                          <div className="text-2xl font-bold text-gradient">{project.stats.orders}</div>
                          <div className="text-xs text-muted-foreground mt-1">Orders</div>
                        </div>
                      </div>
                    </div>

                    {/* Right side - Project Details */}
                    <div className="md:col-span-3 p-10 relative bg-background/20 backdrop-blur-sm">
                      {/* Description */}
                      <p className="text-muted-foreground mb-8 leading-relaxed text-lg">
                        {project.description}
                      </p>

                      {/* Features */}
                      <div className="mb-8">
                        <h4 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                          <div className="w-1 h-4 bg-gradient-to-b from-primary to-accent rounded-full"></div>
                          KEY FEATURES
                        </h4>
                        <div className="grid gap-3">
                          {project.features.map((feature, idx) => {
                            const Icon = feature.icon;
                            return (
                              <div
                                key={idx}
                                className="flex items-center gap-3 p-3 bg-primary/5 rounded-lg border border-primary/10 hover:border-primary/30 transition-all duration-300 group/feature"
                              >
                                <div className="p-2 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg group-hover/feature:scale-110 transition-transform duration-300">
                                  <Icon className="w-4 h-4 text-primary" />
                                </div>
                                <span className="text-sm font-medium">{feature.text}</span>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Technologies */}
                      <div className="mb-8">
                        <h4 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                          <div className="w-1 h-4 bg-gradient-to-b from-primary to-accent rounded-full"></div>
                          TECH STACK
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-4 py-2 bg-gradient-to-r from-primary/10 to-accent/10 text-foreground rounded-full text-sm font-medium border border-primary/30 hover:border-primary/50 hover:scale-105 hover:shadow-[0_0_20px_rgba(56,189,248,0.4)] transition-all duration-300"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-4">
                        <Button
                          variant="default"
                          className="bg-gradient-to-r from-primary to-accent hover:shadow-[0_0_30px_rgba(56,189,248,0.6)] hover:scale-105 transition-all duration-300 group/btn border-0"
                          onClick={() => window.open(project.link, '_blank')}
                        >
                          <ExternalLink className="w-4 h-4 mr-2 group-hover/btn:rotate-12 transition-transform" />
                          View Live Demo
                          <div className="ml-2 opacity-0 group-hover/btn:opacity-100 transition-opacity">→</div>
                        </Button>
                        <Button
                          variant="outline"
                          className="border-2 border-primary/30 hover:border-primary/50 hover:bg-primary/10 hover:scale-105 transition-all duration-300 backdrop-blur-sm"
                          onClick={() => window.open(project.github, '_blank')}
                        >
                          <Github className="w-4 h-4 mr-2" />
                          Source Code
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16 animate-fade-in" style={{ animationDelay: "0.4s" }}>
            <p className="text-muted-foreground mb-6">
              Want to see more? Check out my other projects on GitHub
            </p>
            <Button
              variant="outline"
              size="lg"
              className="border-2 border-primary/30 hover:border-primary/50 hover:bg-primary/10 transition-all duration-300 group"
              onClick={() => window.open("https://github.com", '_blank')}
            >
              <Github className="w-5 h-5 mr-2" />
              View All Projects
              <span className="ml-2 group-hover:translate-x-1 transition-transform duration-300">→</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
