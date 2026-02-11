import { Github, ExternalLink, Layers } from "lucide-react";
import { cn } from "../lib/utilis";

const projects = [
  {
    id: 1,
    title: "AlgoNest",
    description:
      "A comprehensive platform for developers to host, share, and collaborate on algorithm implementations. Features a structured repository system and community-driven performance benchmarks.",
    image: "/images/Screenshot (189).png", 
    Tags: ["MERN Stack", "Redux", "Express"],
    demoUrl: "https://algonest-dev.netlify.app",
    githubUrl: "https://github.com/SamirKumar434/AlgoNest",
  },
  {
    id: 2,
    title: "Swiggy Clone",
    description:
      "A full-stack food delivery application featuring real-time restaurant browsing, cart management, and a mock checkout flow. Built to master system design and complex user workflows.",
    image: "/images/Screenshot (135).png", 
    Tags: ["HTML", "React", "Redux", "Tailwind"],
    demoUrl: "https://swiggy-frontened-reactjs.vercel.app/",
    githubUrl: "https://github.com/SamirKumar434/Swiggy_Clone",
  },
  {
    id: 3,
    title: "AlgoFlick",
    description:
      "DSA visualizer that demonstrates algorithms like Sorting, Searching, Stack, Queue, etc., all in real-time with interactive animations. This project emphasizes frontend logic and state management.",
    image: "/images/Screenshot (233).png",
    Tags: ["React", "Tailwind", "JS", "HTML"],
    demoUrl: "https://algoflickv2.netlify.app/",
    githubUrl: "https://github.com/SamirKumar434/AlgoFlickv2",
  },
];

export const ProjectSections = () => {
  return (
    <section id="projects" className="py-24 px-4 md:px-24 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Featured<span className="text-primary"> Projects</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Here are some of my recent projects. Each project was carefully
          crafted with attention to detail, performance, and user experience.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, key) => (
            <div
              key={key}
              className="group bg-card rounded-xl overflow-hidden border border-border/50 shadow-xs card-hover flex flex-col h-full"
            >
              {/* Project Image Container */}
              <div className="relative h-48 bg-secondary/30 flex items-center justify-center overflow-hidden">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
                  />
                ) : (
                  <Layers className="w-12 h-12 text-primary/40 group-hover:scale-110 transition-transform duration-500" />
                )}
              </div>

              {/* Project Content */}
              <div className="p-6 flex flex-col flex-grow">
                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.Tags.map((tag, i) => (
                    <span
                      key={i}
                      className="text-[10px] uppercase tracking-wider font-bold px-2 py-1 bg-primary/10 text-primary rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                
                {/* FIXED: Removed line-clamp-3 to show the full text */}
                <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                  {project.description}
                </p>

                {/* Project Links - Bottom Aligned */}
                <div className="flex items-center gap-4 mt-auto pt-4 border-t border-border/50">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors"
                    aria-label="GitHub Repository"
                  >
                    <Github size={20} />
                  </a>
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-1 text-sm font-medium"
                  >
                    Live Demo <ExternalLink size={18} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};