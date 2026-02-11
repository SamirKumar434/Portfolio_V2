import { cn } from "../lib/utilis";
import { useState } from "react";
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaServer, FaCode, FaGithub, FaTerminal } from "react-icons/fa";
import { SiTypescript, SiTailwindcss, SiMongodb, SiRedis, SiMongoose, SiPostman, SiNetlify } from "react-icons/si";
import { IoIosInfinite } from "react-icons/io";

const skills = [
  { name: "HTML", level: 95, category: "frontend" },
  { name: "CSS", level: 90, category: "frontend" },
  { name: "JavaScript", level: 90, category: "frontend" },
  { name: "TypeScript", level: 85, category: "frontend" },
  { name: "React", level: 90, category: "frontend" },
  { name: "Tailwind CSS", level: 90, category: "frontend" },
  { name: "Node", level: 80, category: "backend" },
  { name: "Express", level: 75, category: "backend" },
  { name: "MongoDB", level: 70, category: "backend" },
  { name: "Redis", level: 65, category: "backend" },
  { name: "WebSocket", level: 60, category: "backend" },
  { name: "Mongoose", level: 75, category: "backend" },
  { name: "Git/GitHub", level: 90, category: "tools" },
  { name: "Postman", level: 85, category: "tools" },
  { name: "Netlify", level: 80, category: "tools" },
];

export const SkillsSection = () => {
  const [activeTab, setActiveTab] = useState("all");
  const categories = ["all", "frontend", "backend", "tools"];

  const getSkillConfig = (skill) => {
    switch (skill.toUpperCase()) {
      case "HTML": return { icon: FaHtml5, color: "text-orange-500", bg: "bg-orange-500/10" };
      case "CSS": return { icon: FaCss3Alt, color: "text-blue-500", bg: "bg-blue-500/10" };
      case "JAVASCRIPT": return { icon: FaJs, color: "text-yellow-400", bg: "bg-yellow-400/10" };
      case "TYPESCRIPT": return { icon: SiTypescript, color: "text-blue-600", bg: "bg-blue-600/10" };
      case "REACT": return { icon: FaReact, color: "text-cyan-400", bg: "bg-cyan-400/10" };
      case "TAILWIND CSS": return { icon: SiTailwindcss, color: "text-sky-500", bg: "bg-sky-500/10" };
      case "NODE": return { icon: FaNodeJs, color: "text-green-500", bg: "bg-green-500/10" };
      case "EXPRESS": return { icon: FaServer, color: "text-white", bg: "bg-white/10" };
      case "MONGODB": return { icon: SiMongodb, color: "text-green-600", bg: "bg-green-600/10" };
      case "REDIS": return { icon: SiRedis, color: "text-red-600", bg: "bg-red-600/10" };
      case "WEBSOCKET": return { icon: IoIosInfinite, color: "text-teal-400", bg: "bg-teal-400/10" };
      case "MONGOOSE": return { icon: SiMongoose, color: "text-green-400", bg: "bg-green-400/10" };
      case "GIT/GITHUB": return { icon: FaGithub, color: "text-white", bg: "bg-white/10" };
      case "POSTMAN": return { icon: SiPostman, color: "text-orange-600", bg: "bg-orange-600/10" };
      case "NETLIFY": return { icon: SiNetlify, color: "text-teal-500", bg: "bg-teal-500/10" };
      default: return { icon: FaTerminal, color: "text-gray-300", bg: "bg-gray-700/50" };
    }
  };

  const skillGroups = [
    { id: "frontend", title: "Frontend Development" },
    { id: "backend", title: "Backend & Database" },
    { id: "tools", title: "Dev Tools & Design" }
  ];

  return (
    <section id="skills" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-4xl font-extrabold mb-12 text-center">
          Technical <span className="text-primary">Skills</span>
        </h2>

        {/* Tab Bar - Glow and Shadows Removed */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "px-6 py-2 rounded-full transition-all duration-300 capitalize text-sm font-medium border",
                activeTab === tab
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-gray-800/40 border-white/10 text-muted-foreground hover:border-primary/50"
              )}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activeTab === "all" ? (
            skillGroups.map((group) => (
              <div key={group.id} className="bg-gray-900/40 backdrop-blur-sm p-6 rounded-2xl border border-white/10 transition-colors duration-300">
                <h3 className="text-xl font-bold mb-6 text-primary border-b border-white/5 pb-2">
                  {group.title}
                </h3>
                <div className="space-y-4 text-left">
                  {skills
                    .filter(s => s.category === group.id)
                    .map((skill, i) => {
                      const config = getSkillConfig(skill.name);
                      return (
                        <div key={i} className="space-y-2">
                          <div className="flex justify-between items-center text-xs font-medium">
                            <span className="flex items-center gap-2 text-gray-300">
                              <config.icon className={cn("w-4 h-4", config.color)} />
                              {skill.name}
                            </span>
                            <span className="text-muted-foreground">{skill.level}%</span>
                          </div>
                          <div className="h-1.5 w-full bg-gray-800 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-primary transition-all duration-1000"
                              style={{ width: `${skill.level}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                </div>
              </div>
            ))
          ) : (
            skills
              .filter(skill => skill.category === activeTab)
              .map((skill, index) => {
                const config = getSkillConfig(skill.name);
                return (
                  <div key={index} className="bg-gray-900/40 backdrop-blur-sm p-6 rounded-xl border border-white/10 flex flex-col items-center text-center space-y-4">
                    <div className={cn("p-4 rounded-full", config.bg)}>
                      <config.icon className={cn("w-8 h-8", config.color)} />
                    </div>
                    <div className="w-full space-y-2">
                      <div className="flex justify-between items-center px-1">
                        <span className="font-semibold text-gray-200">{skill.name}</span>
                        <span className="text-xs text-primary">{skill.level}%</span>
                      </div>
                      <div className="h-2 w-full bg-gray-800 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-primary transition-all duration-700"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })
          )}
        </div>
      </div>
    </section>
  );
};