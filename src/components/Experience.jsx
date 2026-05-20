import React from "react";
import { motion } from "framer-motion";

const Experience = () => {
  return (
    <section
      id="experience"
      className="relative w-full min-h-screen bg-black text-white overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute inset-0">
        <div className="absolute top-[10%] left-[-10%] w-[500px] h-[500px] bg-purple-500/20 blur-[140px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-fuchsia-500/20 blur-[160px]" />
      </div>

      {/* Grid Overlay */}
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:60px_60px]" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-24">

        {/* ================= HEADER ================= */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <h2 className="text-4xl md:text-5xl font-bold">
            Experience &{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-fuchsia-500">
              Education
            </span>
          </h2>
          <p className="mt-4 text-white/60 max-w-2xl mx-auto">
            What I worked on, what went wrong, and how I made it work.
          </p>
        </motion.div>

        {/* ================= EDUCATION ================= */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-28"
        >
          <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-8 md:p-10">
            <p className="text-sm text-purple-400 font-medium mb-3 uppercase tracking-wider">
              Education
            </p>

            <h3 className="text-2xl font-semibold">
              Bachelor of Engineering — Electronics & Computer Science
            </h3>

            <p className="text-white/70 mt-2">
              Father Agnel College of Engineering, Bandra
              <span className="block text-sm text-white/50">
                Mumbai University
              </span>
            </p>

            <div className="flex flex-wrap gap-6 mt-6 text-sm text-white/60">
              <span>Expected Graduation: 2027</span>
              <span>
                CGPI: <span className="text-white font-medium">9.38 / 10</span>
              </span>
            </div>
          </div>
        </motion.div>

        {/* ================= EXPERIENCE ================= */}
        <div className="space-y-20">

          {/* Hirenotch */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-8 md:p-10"
          >
            <div className="flex flex-wrap justify-between gap-4 mb-6">
              <div>
                <h3 className="text-2xl font-semibold">
                  Web Developer & Design Intern
                </h3>
                <p className="text-white/70">
                  Hirenotch Consultancy Services Ltd
                </p>
              </div>
              <p className="text-sm text-white/50">
                May 2025 – June 2025
              </p>
            </div>

            <ul className="space-y-3 text-white/70 text-sm">
              <li>• Built and deployed a full client-facing website end-to-end</li>
              <li>• Took ownership of UI, responsiveness, and production readiness</li>
              <li>• Worked directly with stakeholders for feedback and iteration</li>
            </ul>

            <div className="mt-8 grid md:grid-cols-2 gap-6 text-sm text-white/70">
              <div>
                <p className="text-purple-400 font-medium mb-2">
                  Problem Faced
                </p>
                <p>
                  Tight deadlines, unclear initial requirements, and frequent
                  feedback changes mid-development.
                </p>
              </div>
              <div>
                <p className="text-purple-400 font-medium mb-2">
                  How I Solved It
                </p>
                <p>
                  Broke the project into weekly deliverables, clarified
                  expectations through quick demos, and iterated fast without
                  breaking existing functionality.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Social Media */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-8 md:p-10"
          >
            <div className="flex justify-between mb-6">
              <h3 className="text-2xl font-semibold">
                Social Media Manager & Content Writer
              </h3>
              <p className="text-sm text-white/50">
                Jan 2024 – Mar 2024
              </p>
            </div>

            <ul className="space-y-3 text-white/70 text-sm">
              <li>• Planned and executed content strategies</li>
              <li>• Wrote blogs, captions, and campaign content</li>
              <li>• Analyzed engagement trends</li>
            </ul>

            <div className="mt-8 grid md:grid-cols-2 gap-6 text-sm text-white/70">
              <div>
                <p className="text-purple-400 font-medium mb-2">
                  Problem Faced
                </p>
                <p>
                  Low engagement despite regular posting and inconsistent brand
                  voice.
                </p>
              </div>
              <div>
                <p className="text-purple-400 font-medium mb-2">
                  How I Solved It
                </p>
                <p>
                  Shifted focus to audience-centric content, optimized posting
                  times, and aligned tone across all platforms.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Content Writing */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-8 md:p-10"
          >
            <div className="flex justify-between mb-6">
              <h3 className="text-2xl font-semibold">
                Content Writer — Marketing Team
              </h3>
              <p className="text-sm text-white/50">
                Jun 2022 – Aug 2022
              </p>
            </div>

            <ul className="space-y-3 text-white/70 text-sm">
              <li>• Wrote articles, ad copy, and long-form content</li>
              <li>• Coordinated with design and marketing teams</li>
            </ul>

            <div className="mt-8 grid md:grid-cols-2 gap-6 text-sm text-white/70">
              <div>
                <p className="text-purple-400 font-medium mb-2">
                  Problem Faced
                </p>
                <p>
                  Dense topics that were hard to make engaging for readers.
                </p>
              </div>
              <div>
                <p className="text-purple-400 font-medium mb-2">
                  How I Solved It
                </p>
                <p>
                  Simplified language, used real examples, and structured
                  content for skimmability.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ================= NON-TECH EXPERIENCE ================= */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-36 mb-32"
        >
          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold">
              Beyond{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-fuchsia-500">
                Code
              </span>
            </h2>
            <p className="mt-4 text-white/60">
              The skills that don’t show up in GitHub commits — but matter.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Debating",
                desc: "Improved structured thinking, articulation, and defending ideas under pressure.",
              },
              {
                title: "Anchoring & Hosting",
                desc: "Built stage confidence, clarity in communication, and audience engagement.",
              },
              {
                title: "Project Cell / College Activities",
                desc: "Worked in teams, handled responsibility, and delivered under real constraints.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="rounded-xl border border-white/10 bg-white/5 p-8 text-center"
              >
                <h3 className="text-lg font-semibold mb-3">
                  {item.title}
                </h3>
                <p className="text-white/70 text-sm">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Experience;
