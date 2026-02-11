import { Code, User, Briefcase } from "lucide-react";
import { cn } from "../lib/utilis";

export const AboutMe = () => {
  return (
    <section id="about" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          About<span className="text-primary"> Me</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-left">
            <h3 className="text-2xl font-semibold">Passionate Web Developer</h3>
            <p className="text-muted-foreground">
              I'm passionate about creating elegant solutions to complex problems,
              and I'm constantly learning new technologies and techniques to stay
              at the forefront of the ever-evolving web landscape.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              {/* Fixed typo: changed 'cosimc-button' to 'cosmic-button' for primary color */}
              <a href="#contact" className="cosmic-button inline-block text-center">
                Get in touch
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {/* Card 1 */}
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4 text-left">
                <div className="p-3 rounded-full bg-primary/10">
                  <Code className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">Web Development</h4>
                  <p className="text-sm text-muted-foreground">Creating responsive website and web application with modern frameworks</p>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4 text-left">
                <div className="p-3 rounded-full bg-primary/10">
                  <User className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">UI/Ux Design</h4>
                  <p className="text-sm text-muted-foreground">Designing intuitive user interfaces and seamless user experiences</p>
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4 text-left">
                <div className="p-3 rounded-full bg-primary/10">
                  <Briefcase className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">Project Management</h4>
                  <p className="text-sm text-muted-foreground">Leading projects from conception to completion with agile methodologies.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};