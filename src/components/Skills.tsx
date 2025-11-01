import { Code2, Database, Cloud, GitBranch, Workflow, FileText } from "lucide-react";
import { useInView } from "react-intersection-observer";


const SkillCard = ({ children, delay = "0s" }: { children: React.ReactNode; delay?: string }) => {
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
const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend",
      icon: Code2,
      skills: ["Angular", "React", "Next.js", "HTML/CSS", "JavaScript", "TypeScript"]
    },
    {
      title: "Backend",
      icon: Database,
      skills: ["Node.js", "Java", "Python", "MySQL", "PostgreSQL"]
    },
    {
      title: "Cloud & DevOps",
      icon: Cloud,
      skills: ["GCP", "Azure", "Jenkins"]
    },
    {
      title: "Version Control",
      icon: GitBranch,
      skills: ["Git", "GitHub"]
    },
    {
      title: "Methodologies",
      icon: Workflow,
      skills: ["Agile", "Scrum"]
    },
    {
      title: "Tools & Documentation",
      icon: FileText,
      skills: ["Jira", "Confluence", "Technical Writing"]
    }
  ];

  return (
    <section id="skills" className="relative py-20 bg-background overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-1/4 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-40 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "2s" }}></div>
      </div>

      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Technical <span className="text-gradient">Skills</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((category, index) => {
              const Icon = category.icon;
              return (
                <SkillCard key={category.title} delay={`${index * 0.1}s`}>
                  <div className="group p-6 bg-gradient-to-br from-background via-background to-secondary/30 rounded-2xl border-2 border-primary/20 hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_40px_rgba(56,189,248,0.3)] animate-fade-in hover:scale-[1.03] relative overflow-hidden">
                  {/* Shine effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                  
                  <div className="relative">
                    <div className="flex items-center gap-3 mb-5">
                      <div className="p-3 bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      <h3 className="font-bold text-lg group-hover:text-primary transition-colors">{category.title}</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1.5 bg-primary/10 text-foreground rounded-full text-sm border border-primary/30 hover:bg-primary/20 hover:border-primary/50 hover:scale-105 transition-all duration-200 cursor-default"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                  </div>
                </SkillCard>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
