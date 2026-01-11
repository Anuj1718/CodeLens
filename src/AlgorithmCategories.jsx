import {Link} from 'react-router-dom'
import { Badge } from "@/components/ui/badge"
import { ArrowRight, BarChart3, GitBranch, Network, Search, Sigma, Workflow, Sparkles, Clock, Cpu } from "lucide-react"
import { useState } from 'react'

export default function AlgorithmCategories() {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  
  const categories = [
    {
      title: "Sorting Algorithms",
      subtitle: "Order from Chaos",
      description: "Watch arrays transform from disorder to perfect sequence",
      icon: <BarChart3 className="h-8 w-8" />,
      link: "/algorithms/sorting",
      algorithms: ["Bubble Sort", "Selection Sort", "Insertion Sort", "Merge Sort", "Quick Sort"],
      status: "implemented",
      gradient: "from-teal-500 to-teal-600",
      bgGradient: "from-teal-500/10 to-slate-500/10",
      complexity: "O(n²) - O(n log n)",
      featured: true
    },
    {
      title: "Searching Algorithms",
      subtitle: "Find the Needle",
      description: "Discover efficient strategies to locate any element",
      icon: <Search className="h-8 w-8" />,
      link: "/algorithms/searching",
      algorithms: ["Linear Search", "Binary Search", "Jump Search"],
      status: "implemented",
      gradient: "from-slate-500 to-teal-500",
      bgGradient: "from-slate-500/10 to-teal-500/10",
      complexity: "O(n) - O(log n)",
      featured: true
    },
    {
      title: "Graph Algorithms",
      subtitle: "Navigate Networks",
      description: "Traverse and explore connected data structures",
      icon: <Network className="h-8 w-8" />,
      link: "/algorithms/graph",
      algorithms: ["BFS", "DFS", "Dijkstra's", "Prim's", "Kruskal's"],
      status: "coming-soon",
      gradient: "from-slate-500 to-slate-600",
      bgGradient: "from-slate-500/10 to-slate-600/10",
      complexity: "O(V + E)"
    },
    {
      title: "Dynamic Programming",
      subtitle: "Optimize Everything",
      description: "Break complex problems into simpler subproblems",
      icon: <GitBranch className="h-8 w-8" />,
      link: "/algorithms/dp",
      algorithms: ["Fibonacci", "Knapsack", "LCS", "LIS", "Coin Change"],
      status: "coming-soon",
      gradient: "from-slate-500 to-slate-600",
      bgGradient: "from-slate-500/10 to-slate-600/10",
      complexity: "Polynomial"
    },
    {
      title: "Greedy Algorithms",
      subtitle: "Best Local Choice",
      description: "Make optimal decisions at each step",
      icon: <Workflow className="h-8 w-8" />,
      link: "/algorithms/greedy",
      algorithms: ["Activity Selection", "Huffman Coding", "Fractional Knapsack"],
      status: "coming-soon",
      gradient: "from-slate-500 to-slate-600",
      bgGradient: "from-slate-500/10 to-slate-600/10",
      complexity: "O(n log n)"
    },
    {
      title: "Mathematical Algorithms",
      subtitle: "Number Crunching",
      description: "Explore fundamental computational mathematics",
      icon: <Sigma className="h-8 w-8" />,
      link: "/algorithms/math",
      algorithms: ["GCD", "Sieve of Eratosthenes", "Prime Factorization", "Modular Exponentiation"],
      status: "coming-soon",
      gradient: "from-teal-500 to-teal-600",
      bgGradient: "from-teal-500/10 to-slate-500/10",
      complexity: "O(√n) - O(n)"
    },
  ]

  return (
    <div id="algorithms" className="py-20 bg-slate-50 dark:bg-slate-950">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Cpu className="h-4 w-4" />
            Algorithm Collection
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-4">
            Visualize
            <span className="text-teal-500"> Every Step</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg">
            Watch algorithms come alive with step-by-step visualizations. 
            Understand the logic behind each comparison, swap, and decision.
          </p>
        </div>

        {/* Algorithms Grid - Bento Box Style */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, index) => (
            <div
              key={index}
              className={`group relative rounded-2xl border transition-all duration-500 overflow-hidden
                ${category.featured ? 'lg:col-span-1' : ''}
                ${hoveredIndex === index 
                  ? 'border-transparent shadow-2xl shadow-teal-500/20 scale-[1.02]' 
                  : 'border-slate-200 dark:border-slate-800 hover:border-teal-300 dark:hover:border-teal-700'
                }
              `}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Background Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${category.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              {/* Card Content */}
              <div className="relative bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm p-6 h-full flex flex-col">
                {/* Header */}
                <div className="flex justify-between items-start mb-4">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${category.gradient} text-white shadow-lg`}>
                    {category.icon}
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    {category.status === "implemented" ? (
                      <Badge className="bg-teal-500 text-white border-0">
                        <Sparkles className="h-3 w-3 mr-1" />
                        Live
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="border-slate-300 dark:border-slate-700 text-slate-500">
                        Coming Soon
                      </Badge>
                    )}
                    <div className="flex items-center gap-1 text-xs text-slate-500">
                      <Clock className="h-3 w-3" />
                      {category.complexity}
                    </div>
                  </div>
                </div>
                
                {/* Title & Description */}
                <div className="mb-4">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">
                    {category.subtitle}
                  </p>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                    {category.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm">
                    {category.description}
                  </p>
                </div>
                
                {/* Algorithms Tags */}
                <div className="flex-1">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {category.algorithms.slice(0, 4).map((algo, i) => (
                      <span
                        key={i}
                        className="text-xs px-2 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-medium"
                      >
                        {algo}
                      </span>
                    ))}
                    {category.algorithms.length > 4 && (
                      <span className="text-xs px-2 py-1 rounded-md bg-teal-100 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400 font-medium">
                        +{category.algorithms.length - 4} more
                      </span>
                    )}
                  </div>
                </div>
                
                {/* Action Button */}
                {category.status === "implemented" ? (
                  <Link
                    to={category.link}
                    className={`inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-medium transition-all
                      bg-gradient-to-r ${category.gradient} text-white
                      hover:shadow-lg hover:shadow-teal-500/25 group-hover:scale-[1.02]`}
                  >
                    Start Visualizing
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                ) : (
                  <div className="py-3 px-4 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 text-center font-medium">
                    Coming Soon
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

