"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "50x", label: "cheaper", description: "Than frontier API calls for the same task" },
  { value: "1,000", label: "examples", description: "Is enough to start. Not millions." },
  { value: "$500", label: "total", description: "To train a model that classifies 70,000 tickets" },
  { value: "98%", label: "accuracy", description: "From a 7B model on 5,000 examples" },
  { value: "200 KB", label: "adapter", description: "Adapter size. Runs anywhere." },
  { value: "Zero", label: "exposure", description: "Your data never leaves your environment" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export function TheMath() {
  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-fg">
            The math
          </h2>
          <p className="text-lg text-fg-muted max-w-xl mx-auto">
            We build you a model that outperforms frontier APIs at a fraction of the cost. And you own it.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-4 max-w-5xl mx-auto"
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={cardVariants}
              className="group relative p-6 border border-edge rounded-md bg-transparent transition-all duration-300 hover:border-edge-hover overflow-hidden"
            >
              <div className="absolute -top-12 -left-12 w-24 h-24 bg-accent-500/0 rounded-full blur-2xl transition-all duration-500 group-hover:bg-accent-500/15" />
              <div className="relative z-10">
                <div className="mb-2">
                  <span className="text-3xl font-extrabold text-fg">{stat.value}</span>
                  <span className="ml-2 text-lg font-semibold text-accent-500">{stat.label}</span>
                </div>
                <p className="text-base text-fg-muted leading-relaxed">
                  {stat.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
