import { Link } from "react-router-dom";
import { Mail, Github, Linkedin, Twitter, Instagram, Heart, ExternalLink, Cpu, Binary, Zap, Code2, BookOpen, Gamepad2 } from "lucide-react";
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="relative bg-slate-950 border-t border-slate-800 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8882_1px,transparent_1px),linear-gradient(to_bottom,#8882_1px,transparent_1px)] bg-[size:32px_32px] opacity-10" />
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-teal-500/10 rounded-full blur-[100px]" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-slate-500/10 rounded-full blur-[100px]" />
      
      <div className="relative container mx-auto px-4 py-16">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-1 space-y-6">
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="relative">
                <Cpu className="h-8 w-8 text-teal-500 group-hover:scale-110 transition-transform" />
                <Binary className="h-4 w-4 text-teal-400 absolute -top-1 -right-1 animate-pulse" />
              </div>
              <span className="text-2xl font-black tracking-tight text-teal-400">
                CodeLens
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              Transform abstract algorithms into living visualizations. 
              Learn, explore, and master computer science fundamentals through interactive experiences.
            </p>
            <div className="flex space-x-3">
              <a 
                href="https://github.com/Anuj1718" 
                target="_blank" 
                className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:bg-teal-500/20 hover:text-teal-400 transition-all"
              >
                <Github className="h-5 w-5" />
              </a>
              <a 
                href="https://www.linkedin.com/in/danuj1718/" 
                target="_blank" 
                className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:bg-teal-500/20 hover:text-teal-400 transition-all"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a 
                href="https://x.com/anujbtw" 
                target="_blank" 
                className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white transition-all"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a 
                href="https://www.instagram.com/an_xjj" 
                target="_blank" 
                className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:bg-teal-500/20 hover:text-teal-400 transition-all"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-white mb-6 flex items-center gap-2">
              <Zap className="h-4 w-4 text-teal-400" />
              Quick Links
            </h3>
            <ul className="space-y-3">
              <li>
                <Link 
                  to="/race" 
                  className="text-slate-400 hover:text-teal-400 transition-colors flex items-center gap-2 text-sm group"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-500 group-hover:scale-150 transition-transform" />
                  Algo Battle
                </Link>
              </li>
              <li>
                <Link 
                  to="/playground" 
                  className="text-slate-400 hover:text-teal-400 transition-colors flex items-center gap-2 text-sm group"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-500 group-hover:scale-150 transition-transform" />
                  Playground
                </Link>
              </li>
              <li>
                <Link 
                  to="/learn" 
                  className="text-slate-400 hover:text-teal-400 transition-colors flex items-center gap-2 text-sm group"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-500 group-hover:scale-150 transition-transform" />
                  Learning Path
                </Link>
              </li>
              <li>
                <Link 
                  to="/about" 
                  className="text-slate-400 hover:text-teal-400 transition-colors flex items-center gap-2 text-sm group"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-500 group-hover:scale-150 transition-transform" />
                  About
                </Link>
              </li>
            </ul>
          </div>

          {/* Algorithms */}
          <div>
            <h3 className="font-bold text-white mb-6 flex items-center gap-2">
              <Code2 className="h-4 w-4 text-teal-400" />
              Algorithms
            </h3>
            <ul className="space-y-3">
              <li>
                <Link 
                  to="/algorithms/sorting" 
                  className="text-slate-400 hover:text-teal-400 transition-colors text-sm"
                >
                  Sorting Algorithms
                </Link>
              </li>
              <li>
                <Link 
                  to="/algorithms/searching" 
                  className="text-slate-400 hover:text-teal-400 transition-colors text-sm"
                >
                  Searching Algorithms
                </Link>
              </li>
              <li>
                <span className="text-slate-500 text-sm">Graph Algorithms</span>
                <span className="ml-2 text-xs text-teal-400">soon</span>
              </li>
              <li>
                <span className="text-slate-500 text-sm">Dynamic Programming</span>
                <span className="ml-2 text-xs text-teal-400">soon</span>
              </li>
            </ul>
          </div>

          {/* Data Structures & Contact */}
          <div>
            <h3 className="font-bold text-white mb-6 flex items-center gap-2">
              <Gamepad2 className="h-4 w-4 text-teal-400" />
              Data Structures
            </h3>
            <ul className="space-y-3 mb-8">
              <li>
                <Link 
                  to="/data-structures/arrays" 
                  className="text-slate-400 hover:text-teal-400 transition-colors text-sm"
                >
                  Arrays & Linked Lists
                </Link>
              </li>
              <li>
                <Link 
                  to="/data-structures/stacks" 
                  className="text-slate-400 hover:text-teal-400 transition-colors text-sm"
                >
                  Stacks & Queues
                </Link>
              </li>
              <li>
                <Link 
                  to="/data-structures/trees" 
                  className="text-slate-400 hover:text-teal-400 transition-colors text-sm"
                >
                  Trees & Graphs
                </Link>
              </li>
              <li>
                <Link 
                  to="/data-structures/hash-tables" 
                  className="text-slate-400 hover:text-teal-400 transition-colors text-sm"
                >
                  Hash Tables & Heaps
                </Link>
              </li>
            </ul>
            
            <Dialog>
              <DialogTrigger asChild>
                <button className="inline-flex items-center gap-2 text-sm bg-teal-500 text-white px-4 py-2 rounded-lg hover:bg-teal-600 transition-all shadow-lg shadow-teal-500/25 hover:shadow-teal-500/40">
                  <Mail className="h-4 w-4" />
                  Contact Developer
                </button>
              </DialogTrigger>
              <DialogContent className="max-w-sm p-6 bg-slate-900 border-slate-800 shadow-2xl rounded-2xl">
                <DialogHeader>
                  <DialogTitle className="text-lg font-bold text-white flex items-center gap-2">
                    <div className="relative">
                      <Cpu className="h-5 w-5 text-teal-500" />
                    </div>
                    Connect with Me
                  </DialogTitle>
                  <DialogDescription className="text-sm text-slate-400">
                    Hi! I'm <strong className="text-teal-400">Anuj Dhole</strong>, creator of CodeLens. Let's connect!
                  </DialogDescription>
                </DialogHeader>

                <div className="flex flex-col space-y-2 mt-4">
                  <a 
                    href="mailto:anujdhole17@gmail.com" 
                    className="flex items-center space-x-3 p-3 rounded-lg bg-slate-800 hover:bg-teal-500/20 transition-all group"
                  >
                    <Mail className="h-5 w-5 text-teal-400" />
                    <span className="text-sm text-slate-300 group-hover:text-white">anujdhole17@gmail.com</span>
                  </a>
                  <a 
                    href="https://github.com/Anuj1718" 
                    target="_blank" 
                    className="flex items-center space-x-3 p-3 rounded-lg bg-slate-800 hover:bg-slate-700 transition-all group"
                  >
                    <Github className="h-5 w-5 text-slate-400" />
                    <span className="text-sm text-slate-300 group-hover:text-white">GitHub</span>
                  </a>
                  <a 
                    href="https://www.linkedin.com/in/danuj1718/" 
                    target="_blank" 
                    className="flex items-center space-x-3 p-3 rounded-lg bg-slate-800 hover:bg-teal-500/20 transition-all group"
                  >
                    <Linkedin className="h-5 w-5 text-teal-400" />
                    <span className="text-sm text-slate-300 group-hover:text-white">LinkedIn</span>
                  </a>
                  <a 
                    href="https://x.com/anujbtw" 
                    target="_blank" 
                    className="flex items-center space-x-3 p-3 rounded-lg bg-slate-800 hover:bg-slate-700 transition-all group"
                  >
                    <Twitter className="h-5 w-5 text-slate-400" />
                    <span className="text-sm text-slate-300 group-hover:text-white">Twitter / X</span>
                  </a>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-slate-500">
              © {currentYear} CodeLens. All rights reserved.
            </p>
            <p className="text-sm text-slate-500 flex items-center gap-2">
              Built with <Heart className="h-4 w-4 text-teal-500 fill-teal-500 animate-pulse" /> by 
              <a 
                href="https://github.com/Anuj1718" 
                target="_blank" 
                className="text-teal-400 hover:text-teal-300 font-medium transition-colors"
              >
                Anuj Dhole
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
