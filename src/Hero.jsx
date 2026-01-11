import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Zap, Sparkles, Play, Code2, Brain, Target, Layers, Cpu, TerminalSquare, Trophy, Rocket } from "lucide-react";
import { useState, useEffect } from "react";

export default function Hero() {
  const [activeBar, setActiveBar] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveBar(prev => (prev + 1) % 12);
    }, 200);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = () => {
    const target = document.getElementById("algorithms");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const barHeights = [35, 65, 45, 85, 55, 40, 75, 50, 90, 60, 70, 80];

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Animated Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8882_1px,transparent_1px),linear-gradient(to_bottom,#8882_1px,transparent_1px)] bg-[size:24px_24px] opacity-20" />
      
      {/* Animated Gradient Orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-teal-500/20 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal-500/10 rounded-full blur-[120px] animate-pulse" style={{animationDelay: '700ms'}} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-slate-500/10 rounded-full blur-[150px]" />
        <div className="absolute top-40 right-1/4 w-48 h-48 bg-teal-500/10 rounded-full blur-[80px] animate-bounce" style={{animationDuration: '4s'}} />
      </div>
      
      {/* Floating Code Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-32 left-[10%] text-teal-400/20 font-mono text-xs" style={{animation: 'float 6s ease-in-out infinite'}}>
          {'{ algorithm: "quickSort" }'}
        </div>
        <div className="absolute top-48 right-[15%] text-slate-400/20 font-mono text-xs" style={{animation: 'float 6s ease-in-out infinite', animationDelay: '0.3s'}}>
          O(n log n)
        </div>
        <div className="absolute bottom-32 left-[20%] text-teal-400/20 font-mono text-xs" style={{animation: 'float 6s ease-in-out infinite', animationDelay: '0.5s'}}>
          {'stack.push(node)'}
        </div>
        <div className="absolute bottom-48 right-[25%] text-slate-400/20 font-mono text-xs" style={{animation: 'float 6s ease-in-out infinite', animationDelay: '0.7s'}}>
          {'while (left <= right)'}
        </div>
      </div>
      
      <div className="container mx-auto px-4 py-24 md:py-32 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Left Content */}
          <div className="flex-1 text-center lg:text-left">
            {/* Animated Badge */}
            <div className="inline-flex items-center gap-2 rounded-full bg-teal-500/10 border border-teal-500/30 px-4 py-2 text-sm font-medium text-teal-300 mb-8 backdrop-blur-sm hover:scale-105 transition-transform cursor-default">
              <div className="relative">
                <Cpu className="h-4 w-4" />
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-teal-400 rounded-full animate-ping" />
              </div>
              Interactive Algorithm Laboratory
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white mb-8 tracking-tight leading-[1.1]">
              See Your
              <span className="block text-teal-400"> 
                Code Think
              </span>
              <span className="block text-slate-300 text-4xl md:text-5xl lg:text-6xl mt-2">
                In Real-Time
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-400 max-w-xl mb-10 leading-relaxed">
              <strong className="text-teal-400">CodeLens</strong> transforms abstract algorithms into 
              living visualizations. Watch sorting battles, dissect data structures, 
              and level up your CS fundamentals through interactive exploration.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                size="lg"
                className="bg-teal-500 hover:bg-teal-600 text-white shadow-xl shadow-teal-500/25 hover:shadow-teal-500/40 transition-all text-base px-8 py-6 group"
              >
                <Link to="/race" className="flex items-center gap-2">
                  <Zap className="h-5 w-5 group-hover:animate-pulse" />
                  Start Algo Battle
                  <Rocket className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-slate-600 text-slate-300 bg-slate-800/50
                  hover:bg-slate-700 hover:border-slate-500 backdrop-blur-sm px-8 py-6"
              >
                <div onClick={scrollToSection} className="flex items-center gap-2 cursor-pointer">
                  <Code2 className="h-5 w-5" />
                  Explore Visualizations
                  <ArrowRight className="h-4 w-4" />
                </div>
              </Button>
            </div>
            
            {/* Feature Pills */}
            <div className="flex flex-wrap gap-3 mt-10 justify-center lg:justify-start">
              <div className="flex items-center gap-2 bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-full px-4 py-2">
                <Brain className="h-4 w-4 text-teal-400" />
                <span className="text-sm text-slate-300">15+ Algorithms</span>
              </div>
              <div className="flex items-center gap-2 bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-full px-4 py-2">
                <Layers className="h-4 w-4 text-teal-400" />
                <span className="text-sm text-slate-300">8 Data Structures</span>
              </div>
              <div className="flex items-center gap-2 bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-full px-4 py-2">
                <Trophy className="h-4 w-4 text-teal-400" />
                <span className="text-sm text-slate-300">Battle Mode</span>
              </div>
              <div className="flex items-center gap-2 bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-full px-4 py-2">
                <Target className="h-4 w-4 text-teal-400" />
                <span className="text-sm text-slate-300">Interactive Learning</span>
              </div>
            </div>
          </div>
          
          {/* Right Visual - Interactive Demo */}
          <div className="flex-1 relative w-full max-w-lg">
            {/* Main Visualization Card */}
            <div className="relative bg-slate-900/80 backdrop-blur-xl rounded-2xl border border-slate-700/50 shadow-2xl shadow-teal-500/5 overflow-hidden">
              {/* Terminal Header */}
              <div className="flex items-center gap-2 px-4 py-3 bg-slate-800/80 border-b border-slate-700/50">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-400 cursor-pointer" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500 hover:bg-yellow-400 cursor-pointer" />
                  <div className="w-3 h-3 rounded-full bg-green-500 hover:bg-green-400 cursor-pointer" />
                </div>
                <div className="flex-1 flex justify-center">
                  <span className="text-xs text-slate-500 font-mono flex items-center gap-2">
                    <TerminalSquare className="h-3 w-3" />
                    sorting_visualizer.js
                  </span>
                </div>
              </div>
              
              {/* Visualization Area */}
              <div className="p-6">
                {/* Sorting Bars Animation */}
                <div className="flex items-end justify-center gap-1.5 h-44 mb-6 bg-slate-800/50 rounded-lg p-4">
                  {barHeights.map((height, i) => (
                    <div
                      key={i}
                      className={`flex-1 rounded-t-sm transition-all duration-300 ${
                        i === activeBar 
                          ? 'bg-teal-400 shadow-lg shadow-teal-500/50' 
                          : i < activeBar 
                            ? 'bg-teal-600'
                            : 'bg-slate-600'
                      }`}
                      style={{ 
                        height: `${height}%`,
                        transform: i === activeBar ? 'scale(1.1)' : 'scale(1)'
                      }}
                    />
                  ))}
                </div>
                
                {/* Code Preview */}
                <div className="bg-slate-800/70 rounded-lg p-4 font-mono text-xs overflow-hidden">
                  <pre className="text-slate-300 whitespace-pre-wrap">
                    <span className="text-teal-400">function</span>{" "}
                    <span className="text-slate-200">binarySearch</span>
                    <span className="text-slate-400">(</span>
                    <span className="text-teal-300">arr, target</span>
                    <span className="text-slate-400">)</span>
                    <span className="animate-pulse text-teal-400">|</span>
                  </pre>
                </div>
                
                {/* Stats Bar */}
                <div className="flex justify-between items-center mt-4 text-xs">
                  <div className="flex items-center gap-4">
                    <span className="text-slate-400">Comparisons: <span className="text-teal-400 font-bold">24</span></span>
                    <span className="text-slate-400">Swaps: <span className="text-teal-400 font-bold">12</span></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Play className="h-4 w-4 text-green-400" />
                    <span className="text-green-400">Running</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Floating Elements */}
            <div className="absolute -top-6 -right-6 bg-teal-500 text-white px-4 py-2 rounded-xl text-sm font-bold shadow-xl animate-bounce" style={{animationDuration: '2s'}}>
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4" />
                Live Demo
              </div>
            </div>
            
            <div className="absolute -bottom-4 -left-4 bg-slate-800 border border-slate-700 text-slate-300 px-4 py-2 rounded-xl text-xs font-mono shadow-xl">
              <span className="text-teal-400">Time:</span> O(n log n)
            </div>
            
            {/* Binary decoration */}
            <div className="absolute -right-8 top-1/2 transform -translate-y-1/2 text-teal-500/10 font-mono text-xs space-y-1">
              <div>01001</div>
              <div>10110</div>
              <div>11001</div>
              <div>00101</div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 120L48 105C96 90 192 60 288 45C384 30 480 30 576 37.5C672 45 768 60 864 67.5C960 75 1056 75 1152 67.5C1248 60 1344 45 1392 37.5L1440 30V120H1392C1344 120 1248 120 1152 120C1056 120 960 120 864 120C768 120 672 120 576 120C480 120 384 120 288 120C192 120 96 120 48 120H0Z" 
            className="fill-slate-50 dark:fill-slate-950"/>
        </svg>
      </div>
      
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
      `}</style>
    </div>
  );
}
