"use client";

import { motion } from "framer-motion";
import { Shield, Download, Zap, Code2, RefreshCw, Server } from "lucide-react";

const valueProps = [
  {
    icon: Shield,
    title: "Your data stays yours",
    description:
      "Every training run and inference request inside your network. No frontier provider sees your documents. Full data sovereignty.",
  },
  {
    icon: Download,
    title: "Models you own",
    description:
      "Download the weights. Run them on your infrastructure. No vendor lock-in, no API dependency, no surprise pricing changes.",
  },
  {
    icon: Zap,
    title: "Better than frontier",
    description:
      "A 7B model trained on your data outperforms GPT-4 on your task. Specialization beats generalization. Every time.",
  },
  {
    icon: Code2,
    title: "OpenAI compatible",
    description:
      "One URL swap. Your existing code, SDKs, and integrations work unchanged. No new APIs to learn.",
  },
  {
    icon: RefreshCw,
    title: "Continuous improvement",
    description:
      "Production feedback feeds training. Your model gets more accurate every week without manual intervention.",
  },
  {
    icon: Server,
    title: "Built on Fibre",
    description:
      "Managed infrastructure with 99.9% uptime. Or self-host on your own compute. Your choice.",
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

export function WhySmallest() {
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
            Why Smallest
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-4 max-w-5xl mx-auto"
        >
          {valueProps.map((prop) => (
            <motion.div
              key={prop.title}
              variants={cardVariants}
              className="group relative p-6 border border-edge rounded-md bg-transparent transition-all duration-300 hover:border-edge-hover overflow-hidden"
            >
              <div className="absolute -top-12 -left-12 w-24 h-24 bg-accent-500/0 rounded-full blur-2xl transition-all duration-500 group-hover:bg-accent-500/15" />
              <div className="relative z-10 flex gap-4">
                <prop.icon className="w-6 h-6 text-fg-muted flex-shrink-0 mt-0.5 transition-colors duration-300 group-hover:text-accent-500" />
                <div>
                  <h3 className="text-lg font-semibold mb-2 text-fg">
                    {prop.title}
                  </h3>
                  <p className="text-base text-fg-muted leading-relaxed">
                    {prop.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
