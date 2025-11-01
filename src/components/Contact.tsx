import { useState } from "react";
import { Mail, Phone, MapPin, Linkedin, Github, Clock } from "lucide-react";
import { useInView } from "react-intersection-observer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
// import { useToast } from "@/hooks/use-toast";
import { Card, CardContent } from "@/components/ui/card";
import emailjs from "@emailjs/browser";
import { toast } from "sonner";

const Contact = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  // const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);
    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID!,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID!,
        {
          name: formData.name,
          email: formData.email,
          message: formData.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY!
      );

      toast.success("Message sent successfully!", {
        description: "Thanks for reaching out — I’ll get back to you soon 💜",
        duration: 4000,
      });

      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("Email send failed:", error);
      toast.error("Failed to send message 😔", {
        description: "Please try again later or email directly.",
        duration: 4000,
      });
    } finally {
      setIsSending(false);
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "shaista@example.com",
      link: "mailto:shaista@example.com"
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+44 123 456 7890",
      link: "tel:+441234567890"
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Wolverhampton, UK",
      link: "#"
    },
    {
      icon: Clock,
      label: "Work Timings",
      value: "Mon-Fri, 9AM-6PM GMT",
      link: "#"
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "Connect with me",
      link: "https://linkedin.com"
    },
    {
      icon: Github,
      label: "GitHub",
      value: "View my projects",
      link: "https://github.com"
    }
  ];

  return (
    <section
      ref={ref}
      id="contact"
      className="relative py-20 bg-gradient-to-b from-background via-secondary/20 to-background overflow-hidden"
    >
      {/* Enhanced Background decoration */}
      <div className="absolute inset-0 -z-10">
        {/* Animated gradient orbs */}
        <div className="absolute top-1/3 left-10 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-accent/10 rounded-full blur-3xl animate-float-slow"></div>
        <div className="absolute top-20 right-1/3 w-[400px] h-[400px] bg-primary/5 rounded-full blur-2xl animate-pulse"></div>
        
        {/* Radial gradients */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(56,189,248,0.1),transparent_50%),radial-gradient(circle_at_30%_70%,rgba(34,211,238,0.08),transparent_50%)]"></div>
        
        {/* Dot pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(56,189,248,0.2)_1px,transparent_1px)] bg-[size:30px_30px] [mask-image:radial-gradient(ellipse_70%_50%_at_50%_50%,black,transparent)]"></div>
      </div>

      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className={`text-center mb-16 transition-all duration-1000 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Get In <span className="text-gradient">Touch</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"></div>
            <p className="text-lg text-muted-foreground mt-6 max-w-2xl mx-auto">
              I'm always open to discussing new projects, creative ideas, or
              opportunities to be part of your visions.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-4">
              {contactInfo.map((info, index) => {
                const Icon = info.icon;
                return (
                  <Card
                    key={info.label}
                    className={`border-2 border-primary/20 hover:border-primary/50 transition-all duration-700 hover:shadow-[0_0_30px_rgba(56,189,248,0.2)] group hover:scale-[1.02] bg-background/50 backdrop-blur-sm ${
                      inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'
                    }`}
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    <CardContent className="p-4">
                      <a
                        href={info.link}
                        className="flex items-center gap-4 group"
                        target={
                          info.link.startsWith("http") ? "_blank" : undefined
                        }
                        rel={
                          info.link.startsWith("http")
                            ? "noopener noreferrer"
                            : undefined
                        }
                      >
                        <div className="p-3 bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                          <Icon className="w-5 h-5 text-primary" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm text-muted-foreground mb-1">
                            {info.label}
                          </p>
                          <p className="font-medium group-hover:text-primary transition-colors">
                            {info.value}
                          </p>
                        </div>
                      </a>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            <Card
              className={`border-2 border-primary/20 hover:border-primary/50 transition-all duration-1000 bg-background/50 backdrop-blur-sm shadow-lg ${
                inView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'
              }`}
              style={{ transitionDelay: "300ms" }}
            >
              <CardContent className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-semibold mb-2 text-foreground"
                    >
                      Name
                    </label>
                    <Input
                      id="name"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      required
                      className="border-2 border-primary/20 focus:border-primary/50 bg-background/50 backdrop-blur-sm transition-all duration-300"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-semibold mb-2 text-foreground"
                    >
                      Email
                    </label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your.email@example.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      required
                      className="border-2 border-primary/20 focus:border-primary/50 bg-background/50 backdrop-blur-sm transition-all duration-300"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-semibold mb-2 text-foreground"
                    >
                      Message
                    </label>
                    <Textarea
                      id="message"
                      placeholder="Your message..."
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      required
                      rows={5}
                      className="border-2 border-primary/20 focus:border-primary/50 bg-background/50 backdrop-blur-sm transition-all duration-300"
                    />
                  </div>
                  <Button
                    type="submit"
                    disabled={isSending}
                    className="w-full bg-primary hover:bg-primary/90 hover:scale-[1.02] transition-all duration-300 shadow-lg hover:shadow-xl group"
                    size="lg"
                  >
                    {isSending ? "Sending..." : "Send Message"}
                    <span className="ml-2 group-hover:translate-x-1 transition-transform duration-300">
                      →
                    </span>
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
