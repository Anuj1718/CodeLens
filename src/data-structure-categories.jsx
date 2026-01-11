import {Link} from 'react-router'
import { Badge } from "@/components/ui/badge"
import {
  ArrowRight,
  Box,
  Database,
  Layers,
  ListTree,
  GitGraph,
  Hash,
  Grid3X3,
  TreePine,
  Sparkles,
  Zap,
  Binary
} from "lucide-react"
import { useState } from 'react'

export default function DataStructureCategories() {
  const [activeCard, setActiveCard] = useState(null);
  
  const categories = [
    {
      title: "Arrays",
      description: "Sequential memory blocks with O(1) random access",
      icon: <Box className="h-6 w-6" />,
      link: "/data-structures/arrays",
      status: "implemented",
      gradient: "from-teal-500 to-teal-600",
      operations: ["Access", "Insert", "Delete", "Search"],
      visual: "📊"
    },
    {
      title: "Stacks",
      description: "LIFO principle - Last In, First Out",
      icon: <Layers className="h-6 w-6" />,
      link: "/data-structures/stacks",
      status: "implemented",
      gradient: "from-slate-500 to-slate-600",
      operations: ["Push", "Pop", "Peek", "isEmpty"],
      visual: "📚"
    },
    {
      title: "Queues",
      description: "FIFO principle - First In, First Out",
      icon: <Database className="h-6 w-6" />,
      link: "/data-structures/queues",
      status: "implemented",
      gradient: "from-teal-500 to-slate-500",
      operations: ["Enqueue", "Dequeue", "Front", "Rear"],
      visual: "🚶‍♂️"
    },
    {
      title: "Linked Lists",
      description: "Nodes connected via pointers and references",
      icon: <ListTree className="h-6 w-6" />,
      link: "/data-structures/linked-lists",
      status: "implemented",
      gradient: "from-slate-500 to-teal-500",
      operations: ["Insert", "Delete", "Traverse", "Reverse"],
      visual: "🔗"
    },
    {
      title: "Binary Trees",
      description: "Hierarchical structure with at most 2 children",
      icon: <TreePine className="h-6 w-6" />,
      link: "/data-structures/trees",
      status: "implemented",
      gradient: "from-teal-500 to-teal-600",
      operations: ["Insert", "Search", "Traversals", "Delete"],
      visual: "🌳"
    },
    {
      title: "Graphs",
      description: "Networks of vertices connected by edges",
      icon: <GitGraph className="h-6 w-6" />,
      link: "/data-structures/graphs",
      status: "implemented",
      gradient: "from-slate-500 to-slate-600",
      operations: ["Add Vertex", "Add Edge", "BFS", "DFS"],
      visual: "🕸️"
    },
    {
      title: "Hash Tables",
      description: "Key-value pairs with constant-time lookups",
      icon: <Hash className="h-6 w-6" />,
      link: "/data-structures/hash-tables",
      status: "implemented",
      gradient: "from-teal-500 to-slate-500",
      operations: ["Insert", "Search", "Delete", "Collision"],
      visual: "#️⃣"
    },
    {
      title: "Heaps",
      description: "Complete binary tree with heap property",
      icon: <Grid3X3 className="h-6 w-6" />,
      link: "/data-structures/heaps",
      status: "implemented",
      gradient: "from-slate-500 to-teal-500",
      operations: ["Insert", "Extract", "Heapify", "Peek"],
      visual: "⛰️"
    },
  ]

  return (
    <div className="py-20 bg-white dark:bg-black">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Binary className="h-4 w-4" />
            Data Structures
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-4">
            Build Your
            <span className="text-teal-500"> Foundation</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg">
            Master the building blocks of efficient algorithms. 
            Visualize operations and understand memory layouts in real-time.
          </p>
        </div>

        {/* Data Structures Grid - Hexagonal Inspired */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {categories.map((category, index) => (
            <div
              key={index}
              className="group relative"
              onMouseEnter={() => setActiveCard(index)}
              onMouseLeave={() => setActiveCard(null)}
            >
              <div className={`
                relative rounded-2xl p-6 transition-all duration-500 cursor-pointer
                border-2 h-full flex flex-col
                ${activeCard === index 
                  ? `border-transparent bg-gradient-to-br ${category.gradient} text-white shadow-2xl scale-[1.03]`
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-teal-300 dark:hover:border-teal-700'
                }
              `}>
                {/* Emoji Visual */}
                <div className="text-4xl mb-4 transform group-hover:scale-125 transition-transform duration-300">
                  {category.visual}
                </div>
                
                {/* Icon & Status */}
                <div className="flex items-center justify-between mb-3">
                  <div className={`p-2 rounded-lg transition-colors ${
                    activeCard === index 
                      ? 'bg-white/20' 
                      : `bg-gradient-to-br ${category.gradient} text-white`
                  }`}>
                    {category.icon}
                  </div>
                  {category.status === "implemented" ? (
                    <Badge className={`${
                      activeCard === index 
                        ? 'bg-white/20 text-white border-white/30' 
                        : 'bg-teal-500 text-white border-0'
                    }`}>
                      <Zap className="h-3 w-3 mr-1" />
                      Live
                    </Badge>
                  ) : (
                    <Badge variant="outline" className={`${
                      activeCard === index 
                        ? 'border-white/30 text-white/80' 
                        : 'border-slate-300 dark:border-slate-700 text-slate-500'
                    }`}>
                      Soon
                    </Badge>
                  )}
                </div>
                
                {/* Title */}
                <h3 className={`text-lg font-bold mb-2 ${
                  activeCard === index ? 'text-white' : 'text-slate-900 dark:text-white'
                }`}>
                  {category.title}
                </h3>
                
                {/* Description */}
                <p className={`text-sm mb-4 flex-1 ${
                  activeCard === index ? 'text-white/80' : 'text-slate-600 dark:text-slate-400'
                }`}>
                  {category.description}
                </p>
                
                {/* Operations */}
                <div className="flex flex-wrap gap-1 mb-4">
                  {category.operations.slice(0, 3).map((op, i) => (
                    <span
                      key={i}
                      className={`text-xs px-2 py-0.5 rounded-full ${
                        activeCard === index 
                          ? 'bg-white/20 text-white' 
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {op}
                    </span>
                  ))}
                </div>
                
                {/* Link */}
                {category.status === "implemented" ? (
                  <Link
                    to={category.link}
                    className={`inline-flex items-center gap-1 text-sm font-medium transition-all ${
                      activeCard === index 
                        ? 'text-white hover:gap-2' 
                        : 'text-teal-600 dark:text-teal-400 hover:gap-2'
                    }`}
                  >
                    Explore
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                ) : (
                  <span className={`text-sm ${
                    activeCard === index ? 'text-white/60' : 'text-slate-400'
                  }`}>
                    Coming Soon
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
        
        {/* Interactive Learning Banner */}
        <div className="mt-16 relative overflow-hidden rounded-2xl bg-gradient-to-r from-teal-600 via-teal-500 to-slate-600 p-8 md:p-12">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#fff2_1px,transparent_1px),linear-gradient(to_bottom,#fff2_1px,transparent_1px)] bg-[size:20px_20px]" />
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                Ready to Master DSA?
              </h3>
              <p className="text-white/80 max-w-md">
                Jump into our interactive playground and start experimenting with data structures in real-time.
              </p>
            </div>
            <Link
              to="/playground"
              className="inline-flex items-center gap-2 bg-white text-teal-600 px-6 py-3 rounded-xl font-bold hover:bg-white/90 transition-all shadow-xl hover:shadow-2xl hover:scale-105"
            >
              <Sparkles className="h-5 w-5" />
              Open Playground
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
