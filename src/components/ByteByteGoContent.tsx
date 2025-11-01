import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

const ByteByteGoContent = () => {
  const projects = [
    {
      title: "Dragon Jump Game",
      description: "An engaging browser-based game featuring smooth animations, progressive difficulty levels, and score tracking. Built with vanilla JavaScript and CSS animations.",
      tags: ["JavaScript", "CSS Animations", "Game Development"],
      link: "/games/dragon-jump",
    },
    {
      title: "Puzzle Master",
      description: "Interactive tile-sliding puzzle game with hint system, move counter, and timer. Features smooth transitions and responsive design.",
      tags: ["TypeScript", "React", "Interactive UI"],
      link: "/games/puzzle-master",
    },
    {
      title: "Portfolio Website",
      description: "Modern, responsive portfolio showcasing projects and skills. Features dark mode, smooth scrolling, and interactive components.",
      tags: ["React", "Tailwind CSS", "TypeScript"],
      link: "/",
    },
  ];

  const skills = [
    { category: "Frontend", items: ["React", "TypeScript", "Tailwind CSS", "Next.js"] },
    { category: "Backend", items: ["Node.js", "Express", "PostgreSQL", "REST APIs"] },
    { category: "Tools", items: ["Git", "VS Code", "Figma", "Postman"] },
  ];

  return (
    <div className="space-y-16">
      {/* Projects Section */}
      <section id="projects" className="scroll-mt-24">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Featured Projects</h2>
        <div className="space-y-8">
          {projects.map((project, index) => (
            <Card key={index} className="p-6 hover:shadow-lg transition-all duration-300 border-gray-200 bg-white">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{project.title}</h3>
                  <p className="text-gray-600 leading-relaxed mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, tagIndex) => (
                      <Badge key={tagIndex} variant="secondary" className="bg-gray-100 text-gray-700 border-0">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="border-gray-300 text-gray-700 hover:bg-gray-50">
                    <ExternalLink className="h-4 w-4 mr-1" />
                    View
                  </Button>
                  <Button variant="ghost" size="sm" className="text-gray-700 hover:bg-gray-50">
                    <Github className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="scroll-mt-24">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Technical Skills</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {skills.map((skillGroup, index) => (
            <Card key={index} className="p-6 border-gray-200 bg-white hover:shadow-md transition-shadow">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">{skillGroup.category}</h3>
              <ul className="space-y-2">
                {skillGroup.items.map((skill, skillIndex) => (
                  <li key={skillIndex} className="text-gray-600 flex items-center">
                    <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-3"></span>
                    {skill}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="scroll-mt-24">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">About Me</h2>
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 leading-relaxed mb-4">
            I'm a passionate full-stack developer with expertise in building modern web applications. 
            My focus is on creating elegant, performant solutions that provide excellent user experiences.
          </p>
          <p className="text-gray-600 leading-relaxed mb-4">
            With a strong foundation in both frontend and backend technologies, I bring ideas to life 
            through clean code, thoughtful design, and attention to detail.
          </p>
          <p className="text-gray-600 leading-relaxed">
            When I'm not coding, I enjoy exploring new technologies, contributing to open-source projects, 
            and sharing knowledge with the developer community.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="scroll-mt-24">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">Get In Touch</h2>
        <Card className="p-8 border-gray-200 bg-gray-50">
          <p className="text-gray-600 leading-relaxed mb-6">
            I'm always interested in hearing about new projects and opportunities. 
            Whether you have a question or just want to say hi, feel free to reach out!
          </p>
          <div className="flex flex-wrap gap-4">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              Send Message
            </Button>
            <Button variant="outline" className="border-gray-300 text-gray-700 hover:bg-white">
              Schedule Call
            </Button>
          </div>
        </Card>
      </section>
    </div>
  );
};

export default ByteByteGoContent;
