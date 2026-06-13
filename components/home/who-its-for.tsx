"use client";

import { motion } from "framer-motion";
import { Code2, Building2, FileStack } from "lucide-react";

const personas = [
  {
    icon: Code2,
    title: "For engineering teams replacing frontier APIs",
    body: "Your classification, extraction, and routing tasks don't need 400 billion parameters. They need a model trained on your data that costs 50x less and runs 5x faster.",
    detail:
      "Plug Smallest into your existing pipelines through an OpenAI-compatible API. No new SDKs. No infrastructure changes. Swap one URL and your costs drop overnight.",
    quote: "Stop paying for general intelligence. Start owning specialized behavior.",
    color: "text-emerald-500",
  },
  {
    icon: Building2,
    title: "For enterprise teams in regulated industries",
    body: "Insurance claims processing, contract extraction, KYC document verification, medical record analysis. Your data can't leave your network and your accuracy requirements are non-negotiable.",
    detail:
      "Every training run and inference request stays inside your environment. Deploy in your VPC, on your cloud account, or on dedicated infrastructure. You own the weights, the data, and the endpoint.",
    quote: "Enterprise AI without the compliance headache.",
    color: "text-blue-500",
  },
  {
    icon: FileStack,
    title: "For operations teams processing documents at scale",
    body: "Thousands of invoices, claims, applications, or filings - every day. Manual review doesn't scale. Frontier APIs are expensive and leak your data. Rule-based systems break when formats change.",
    detail:
      "A Smallest model trained on your actual documents handles the volume, learns your edge cases, and improves from your corrections automatically.",
    quote: "From document pile to structured data, without the overhead.",
    color: "text-violet-500",
  },
];

export function WhoItsFor() {
  return (
    <section className="py-24 border-t border-edge/50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-fg">
            Built for teams that need AI to work for them
          </h2>
          <p className="text-lg text-fg-muted max-w-xl mx-auto">
            Engineering leaders, ops teams, and domain experts. Smallest speaks your language.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {personas.map((persona, index) => (
            <motion.div
              key={persona.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group border border-edge rounded-md overflow-hidden bg-surface/30 hover:border-edge-hover transition-colors flex flex-col"
            >
              <div className="p-6 flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <persona.icon className={`w-5 h-5 ${persona.color}`} />
                  <h3 className="text-base font-semibold text-fg">
                    {persona.title}
                  </h3>
                </div>
                <p className="text-base text-fg-secondary leading-relaxed mb-3">
                  {persona.body}
                </p>
                {persona.detail && (
                  <p className="text-base text-fg-tertiary leading-relaxed">
                    {persona.detail}
                  </p>
                )}
              </div>
              <div className="border-t border-edge bg-surface/50 px-6 py-4">
                <p className="text-sm text-fg-tertiary italic">
                  &ldquo;{persona.quote}&rdquo;
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
