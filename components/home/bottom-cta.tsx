"use client";

import { motion } from "framer-motion";

export function BottomCTA() {
  return (
    <section className="py-24 border-t border-edge/50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-fg">
            Tell us what your model should do.
          </h2>

          <p className="text-lg text-fg-muted">
            One conversation. We&apos;ll assess your use case, estimate the accuracy improvement, and calculate the cost savings.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
