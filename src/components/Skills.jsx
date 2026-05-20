import React from "react";
import { motion } from "framer-motion";
import { SkillHover } from "./SkillHover";

import AURA from "../assets/aura.png";
import Nirikshan from "../assets/nirikshan.png";
import Raahi from "../assets/raahi.png";
import Hunar from "../assets/hunar.png";
import ESPChat from "../assets/espchat.png";
import Hygenie from "../assets/hygenie.png";

const skillSections = [
  {
    title: "Programming Languages",
    items: ["Java", "Python", "JavaScript", "React"],
  },
  {
    title: "Frameworks & Technologies",
    items: ["Spring Boot", "Flask", "TensorFlow", "Node.js"],
  },
  {
    title: "Web Development",
    items: ["HTML5", "CSS3", "React.js", "RESTful APIs"],
  },
  {
    title: "Databases",
    items: ["MySQL", "PostgreSQL"],
  },
  {
    title: "Tools & Platforms",
    items: ["Git", "VS Code", "IntelliJ IDEA", "Postman", "Docker"],
  },
  {
    title: "Concepts",
    items: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "System Design",
      "Machine Learning",
      "API Integration",
    ],
  },
  {
    title: "Design Tools",
    items: ["Figma", "Adobe Photoshop", "Canva"],
  },
  {
    title: "Certifications",
    items: [
      "NPTEL – Python for Data Science",
      "ISRO – Geodata Processing using Python & ML",
      "Google – Generative AI Program",
      "AWS – Cloud Computing Fundamentals",
    ],
  },
];

const projects = [
  {
    title: "AURA",
    description:
      "AI-driven hedge fund simulator using sentiment and price data to backtest trading strategies.",
    link: "https://aura-frontend-n3vv.onrender.com/",
    image: AURA,
  },
  {
    title: "Nirikshan",
    description:
      "Risk forecasting platform for POWERGRID to prevent delays and cost overruns.",
    link: "https://nirikshan-gamma.vercel.app/",
    image: Nirikshan,
  },
  {
    title: "Raahi",
    description:
      "AR-based heritage exploration app with immersive 3D reconstructions.",
    link: "https://ar-deploy-vite.vercel.app/",
    image: Raahi,
  },
  {
    title: "Hunar",
    description:
      "Digital platform reconnecting people with India’s disappearing craft heritage.",
    link: "https://hunarprj.netlify.app/",
    image: Hunar,
  },
  {
    title: "ESPChat",
    description:
      "Offline, secure, real-time messaging using ESP microcontrollers.",
    link: "",
    image: ESPChat,
  },
  {
    title: "Hygenie",
    description:
      "IoT-based hygiene monitoring system with real-time sanitation alerts.",
    link: "",
    image: Hygenie,
  },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="relative w-full text-white overflow-hidden bg-gradient-to-b from-black via-[#0b0614] to-black"
    >
      {/* Glow */}
      <div className="absolute inset-0">
        <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[900px] h-[900px] bg-purple-600/25 blur-[220px]" />
        <div className="absolute bottom-[-25%] right-[-10%] w-[600px] h-[600px] bg-fuchsia-500/20 blur-[200px]" />
      </div>

      {/* Grid */}
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-28">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-24"
        >
          <h2 className="text-4xl md:text-5xl font-bold">
            Skills &{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-fuchsia-500">
              Projects
            </span>
          </h2>
          <p className="mt-6 text-white/70 text-lg">
            Tools I trust. Systems I design. Products that ship.
          </p>
        </motion.div>

        {/* === SKILLS GRID (SAME LINE FLOW) === */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mb-36">
          {skillSections.map((section, idx) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.04 }}
              className="bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur-md hover:border-purple-500/40 transition"
            >
              <h3 className="text-sm font-semibold mb-4 text-purple-300 uppercase tracking-wide">
                {section.title}
              </h3>

              <SkillHover items={section.items} compact />
            </motion.div>
          ))}
        </div>

        {/* === PROJECTS === */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-3xl font-semibold mb-14">
            Selected Projects
          </h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {projects.map((project, idx) => (
              <motion.a
                key={project.title}
                href={project.link || "#"}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="group relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md overflow-hidden hover:border-purple-500/40 transition"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                </div>

                <div className="p-8">
                  <h4 className="text-xl font-semibold mb-3">
                    {project.title}
                  </h4>
                  <p className="text-white/70 text-sm leading-relaxed mb-6">
                    {project.description}
                  </p>
                  <span className="text-sm font-medium text-purple-400 group-hover:text-fuchsia-400 transition">
                    View Project →
                  </span>
                </div>

                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition pointer-events-none">
                  <div className="absolute -inset-1 bg-purple-500/20 blur-2xl" />
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
