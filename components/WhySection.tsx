import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Globe, Lock, TrendingUp } from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: "Instant Authority",
    description: "Short, pronounceable, and strictly relevant. 'Code', 'App', and 'AI' are the three most valuable keywords in tech today.",
    color: "text-yellow-400"
  },
  {
    icon: Globe,
    title: "Global Recognition",
    description: "A .com extension is the gold standard. It signals trust, longevity, and enterprise-grade capability to investors and users.",
    color: "text-accent-blue"
  },
  {
    icon: TrendingUp,
    title: "SEO Dominance",
    description: "Naturally rank for high-value search terms related to AI development, coding assistants, and app generation.",
    color: "text-emerald-400"
  },
  {
    icon: Lock,
    title: "Asset Security",
    description: "Digital real estate is a finite resource. Securing this exact match domain prevents competitors from claiming your identity.",
    color: "text-accent-purple"
  }
];

const WhySection: React.FC = () => {
  return (
    <section className="relative w-full py-32 px-6">
      <div className="max-w-7xl mx-auto">
        
        <div className="mb-20">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-display font-bold text-white mb-6"
          >
            Why <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-purple to-accent-blue">codeappai.com</span>?
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: 100 }}
            viewport={{ once: true }}
            className="h-1 bg-gradient-to-r from-accent-purple to-transparent"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group p-8 rounded-2xl bg-white/[0.02] border border-glass-border hover:bg-white/[0.05] transition-all duration-300 hover:border-accent-purple/30"
            >
              <div className={`mb-6 p-3 w-fit rounded-xl bg-white/5 ${feature.color} border border-white/10 group-hover:scale-110 transition-transform`}>
                <feature.icon className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-accent-purple transition-colors">
                {feature.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default WhySection;