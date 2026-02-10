import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, Activity, Code, Cpu, Database, Share2 } from 'lucide-react';

const Mockup: React.FC = () => {
  return (
    <section className="relative w-full py-20 px-4 md:px-8 flex justify-center perspective-[2000px]">
      <motion.div
        initial={{ rotateX: 20, opacity: 0, y: 100 }}
        whileInView={{ rotateX: 10, opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="relative max-w-6xl w-full bg-[#0a0a0a] border border-glass-border rounded-2xl shadow-2xl overflow-hidden group"
        style={{
          boxShadow: '0 0 100px -20px rgba(147, 51, 234, 0.15)'
        }}
      >
        {/* Mockup Header */}
        <div className="h-12 border-b border-glass-border bg-black/50 backdrop-blur-xl flex items-center justify-between px-6">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50"></div>
            <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50"></div>
          </div>
          <div className="flex items-center gap-2 px-4 py-1 rounded-full bg-white/5 border border-white/5 text-xs text-gray-400 font-mono">
             <span className="text-accent-blue">https://</span>codeappai.com
          </div>
          <div className="w-16"></div>
        </div>

        {/* Mockup Body Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[600px] bg-black/40">
          
          {/* Sidebar */}
          <div className="hidden lg:flex lg:col-span-2 border-r border-glass-border flex-col p-4 gap-6">
            <div className="flex items-center gap-3 text-white font-bold tracking-tight">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-purple to-accent-blue flex items-center justify-center">
                <Cpu className="w-5 h-5 text-white" />
              </div>
              CodeAppAI
            </div>
            <div className="flex flex-col gap-2 mt-4">
              {['Dashboard', 'Deployments', 'Analytics', 'Settings'].map((item, i) => (
                <div key={item} className={`p-2 rounded-lg text-sm font-medium cursor-pointer transition-colors ${i === 0 ? 'bg-white/10 text-white' : 'text-gray-500 hover:text-gray-300'}`}>
                  {item}
                </div>
              ))}
            </div>
            
            <div className="mt-auto p-4 rounded-xl bg-gradient-to-br from-gray-900 to-black border border-glass-border">
              <div className="text-xs text-gray-400 mb-2">Usage</div>
              <div className="w-full h-1 bg-gray-800 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: "75%" }}
                  transition={{ duration: 2, delay: 0.5 }}
                  className="h-full bg-accent-purple"
                />
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="col-span-1 lg:col-span-7 p-8">
             <div className="mb-8 flex justify-between items-end">
                <div>
                   <h2 className="text-2xl font-semibold text-white mb-1">Project Overview</h2>
                   <p className="text-sm text-gray-500">Real-time inference statistics</p>
                </div>
                <div className="flex gap-2">
                   <button className="px-3 py-1.5 rounded-md bg-accent-purple/20 text-accent-purple text-xs font-medium border border-accent-purple/30">Live</button>
                   <button className="px-3 py-1.5 rounded-md bg-white/5 text-gray-400 text-xs font-medium border border-white/10">24h</button>
                </div>
             </div>

             {/* Chart Area Visualization */}
             <div className="h-64 w-full bg-gradient-to-b from-white/5 to-transparent rounded-xl border border-glass-border relative overflow-hidden flex items-end px-4 pb-0 gap-2">
                {[40, 65, 45, 80, 55, 90, 70, 85, 60, 75, 50, 95].map((h, i) => (
                   <motion.div
                      key={i}
                      initial={{ height: 0 }}
                      whileInView={{ height: `${h}%` }}
                      transition={{ duration: 1, delay: i * 0.05 }}
                      className="flex-1 bg-accent-blue/20 border-t border-x border-accent-blue/30 rounded-t-sm hover:bg-accent-blue/40 transition-colors"
                   />
                ))}
                {/* Scanline effect */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-blue/5 to-transparent h-[10px] w-full animate-scan" style={{ animationDuration: '3s', animationIterationCount: 'infinite', animationName: 'scan' }}></div>
             </div>

             <div className="grid grid-cols-2 gap-4 mt-6">
                <div className="p-4 rounded-xl border border-glass-border bg-white/5">
                   <div className="flex items-center gap-2 text-gray-400 text-xs mb-2">
                      <Terminal className="w-4 h-4" />
                      Active Threads
                   </div>
                   <div className="text-2xl font-mono text-white">4,291</div>
                </div>
                <div className="p-4 rounded-xl border border-glass-border bg-white/5">
                   <div className="flex items-center gap-2 text-gray-400 text-xs mb-2">
                      <Activity className="w-4 h-4" />
                      Response Time
                   </div>
                   <div className="text-2xl font-mono text-white">12ms</div>
                </div>
             </div>
          </div>

          {/* Right Panel */}
          <div className="hidden lg:flex lg:col-span-3 border-l border-glass-border flex-col p-6 bg-black/20">
             <h3 className="text-sm font-semibold text-gray-400 mb-4 uppercase tracking-wider">Recent Activity</h3>
             <div className="flex flex-col gap-4">
                {[
                   { icon: Code, text: "deployed new model", time: "2m ago", color: "text-accent-blue" },
                   { icon: Database, text: "database backup", time: "15m ago", color: "text-emerald-400" },
                   { icon: Share2, text: "API key generated", time: "1h ago", color: "text-orange-400" }
                ].map((item, i) => (
                   <div key={i} className="flex gap-3 items-start group/item">
                      <div className={`mt-1 p-1.5 rounded-md bg-white/5 ${item.color}`}>
                         <item.icon className="w-3.5 h-3.5" />
                      </div>
                      <div>
                         <div className="text-sm text-gray-300 group-hover/item:text-white transition-colors">{item.text}</div>
                         <div className="text-xs text-gray-600">{item.time}</div>
                      </div>
                   </div>
                ))}
             </div>

             <div className="mt-auto p-4 rounded-xl bg-accent-purple/10 border border-accent-purple/20">
                <div className="text-accent-purple font-semibold text-sm mb-1">Pro Plan</div>
                <div className="text-xs text-accent-purple/70">Unlimited access enabled via codeappai.com</div>
             </div>
          </div>

        </div>
      </motion.div>
    </section>
  );
};

export default Mockup;