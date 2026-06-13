"use client";

import { motion } from "framer-motion";
import { Cpu, Rocket, RefreshCw } from "lucide-react";

const capabilities = [
  {
    icon: Cpu,
    title: "Train",
    description:
      "Give us your data - labeled examples, production traces, or documents. We select the right base model, generate synthetic training data where gaps exist, fine-tune on your task, and evaluate against a holdout set. As few as 1,000 examples. Training costs under $500.",
  },
  {
    icon: Rocket,
    title: "Deploy",
    description:
      "Your model ships as an OpenAI-compatible API. Swap one URL in your existing code, keep everything else. 99.9% uptime on managed infrastructure, or download the weights and run anywhere.",
  },
  {
    icon: RefreshCw,
    title: "Improve",
    description:
      "We instrument your production traffic. Every request, every correction flows back into training. Your model retrains on fresh data and gets more accurate every cycle. The longer you use Smallest, the better it gets.",
  },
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

export function Features() {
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
            What Smallest Does
          </h2>
          <p className="text-lg text-fg-muted max-w-xl mx-auto">
            Three steps. One platform. Your model.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-4 max-w-5xl mx-auto"
        >
          {capabilities.map((cap) => (
            <motion.div
              key={cap.title}
              variants={cardVariants}
              className="group relative p-6 border border-edge rounded-md bg-transparent transition-all duration-300 hover:border-edge-hover overflow-hidden"
            >
              <div className="absolute -top-12 -left-12 w-24 h-24 bg-accent-500/0 rounded-full blur-2xl transition-all duration-500 group-hover:bg-accent-500/15" />
              <div className="relative z-10">
                <cap.icon className="w-6 h-6 text-fg-muted mb-4 transition-colors duration-300 group-hover:text-accent-500" />
                <h3 className="text-lg font-semibold mb-2 text-fg">
                  {cap.title}
                </h3>
                <p className="text-base text-fg-muted leading-relaxed">
                  {cap.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
