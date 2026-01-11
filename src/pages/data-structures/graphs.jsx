"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { GitGraph, Plus, Play, RotateCcw, Info, Circle, ArrowRight } from "lucide-react"

export default function GraphsPage() {
  const [nodes, setNodes] = useState([
    { id: 0, label: "A", x: 150, y: 80 },
    { id: 1, label: "B", x: 80, y: 180 },
    { id: 2, label: "C", x: 220, y: 180 },
    { id: 3, label: "D", x: 50, y: 280 },
    { id: 4, label: "E", x: 150, y: 280 },
    { id: 5, label: "F", x: 250, y: 280 },
  ])
  
  const [edges, setEdges] = useState([
    { from: 0, to: 1 },
    { from: 0, to: 2 },
    { from: 1, to: 3 },
    { from: 1, to: 4 },
    { from: 2, to: 4 },
    { from: 2, to: 5 },
  ])
  
  const [visitedNodes, setVisitedNodes] = useState([])
  const [currentNode, setCurrentNode] = useState(null)
  const [traversalOrder, setTraversalOrder] = useState([])
  const [isAnimating, setIsAnimating] = useState(false)
  const [startNode, setStartNode] = useState("0")
  const [message, setMessage] = useState("")
  const [newEdgeFrom, setNewEdgeFrom] = useState("")
  const [newEdgeTo, setNewEdgeTo] = useState("")

  // Build adjacency list
  const getAdjacencyList = () => {
    const adj = {}
    nodes.forEach(node => {
      adj[node.id] = []
    })
    edges.forEach(edge => {
      adj[edge.from].push(edge.to)
      adj[edge.to].push(edge.from) // Undirected graph
    })
    return adj
  }

  const bfs = async () => {
    if (isAnimating) return
    setIsAnimating(true)
    setVisitedNodes([])
    setTraversalOrder([])
    
    const adj = getAdjacencyList()
    const start = parseInt(startNode)
    const visited = new Set()
    const queue = [start]
    const order = []
    
    while (queue.length > 0) {
      const node = queue.shift()
      if (visited.has(node)) continue
      
      visited.add(node)
      order.push(node)
      setCurrentNode(node)
      setVisitedNodes([...visited])
      setTraversalOrder([...order])
      
      await new Promise(resolve => setTimeout(resolve, 800))
      
      for (const neighbor of adj[node]) {
        if (!visited.has(neighbor)) {
          queue.push(neighbor)
        }
      }
    }
    
    setCurrentNode(null)
    setIsAnimating(false)
    setMessage(`BFS Complete: ${order.map(id => nodes.find(n => n.id === id)?.label).join(" → ")}`)
  }

  const dfs = async () => {
    if (isAnimating) return
    setIsAnimating(true)
    setVisitedNodes([])
    setTraversalOrder([])
    
    const adj = getAdjacencyList()
    const start = parseInt(startNode)
    const visited = new Set()
    const order = []
    
    const dfsHelper = async (node) => {
      if (visited.has(node)) return
      
      visited.add(node)
      order.push(node)
      setCurrentNode(node)
      setVisitedNodes([...visited])
      setTraversalOrder([...order])
      
      await new Promise(resolve => setTimeout(resolve, 800))
      
      for (const neighbor of adj[node]) {
        await dfsHelper(neighbor)
      }
    }
    
    await dfsHelper(start)
    
    setCurrentNode(null)
    setIsAnimating(false)
    setMessage(`DFS Complete: ${order.map(id => nodes.find(n => n.id === id)?.label).join(" → ")}`)
  }

  const addEdge = () => {
    const from = parseInt(newEdgeFrom)
    const to = parseInt(newEdgeTo)
    
    if (isNaN(from) || isNaN(to) || from === to) {
      setMessage("Invalid edge")
      return
    }
    
    if (!nodes.find(n => n.id === from) || !nodes.find(n => n.id === to)) {
      setMessage("Node not found")
      return
    }
    
    const edgeExists = edges.some(e => 
      (e.from === from && e.to === to) || (e.from === to && e.to === from)
    )
    
    if (edgeExists) {
      setMessage("Edge already exists")
      return
    }
    
    setEdges([...edges, { from, to }])
    setNewEdgeFrom("")
    setNewEdgeTo("")
    setMessage(`Added edge ${nodes.find(n => n.id === from)?.label} — ${nodes.find(n => n.id === to)?.label}`)
  }

  const reset = () => {
    setVisitedNodes([])
    setCurrentNode(null)
    setTraversalOrder([])
    setMessage("")
    setNodes([
      { id: 0, label: "A", x: 150, y: 80 },
      { id: 1, label: "B", x: 80, y: 180 },
      { id: 2, label: "C", x: 220, y: 180 },
      { id: 3, label: "D", x: 50, y: 280 },
      { id: 4, label: "E", x: 150, y: 280 },
      { id: 5, label: "F", x: 250, y: 280 },
    ])
    setEdges([
      { from: 0, to: 1 },
      { from: 0, to: 2 },
      { from: 1, to: 3 },
      { from: 1, to: 4 },
      { from: 2, to: 4 },
      { from: 2, to: 5 },
    ])
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-950 dark:to-black py-8 mt-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <GitGraph className="h-4 w-4" />
            Graph Data Structure
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-2">
            Graph Visualizer
          </h1>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Explore graph traversal algorithms: BFS and DFS with step-by-step visualization
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Controls */}
          <div className="space-y-6">
            {/* Start Node Selection */}
            <Card className="border-slate-200 dark:border-slate-800">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Circle className="h-5 w-5 text-teal-500" />
                  Start Node
                </CardTitle>
              </CardHeader>
              <CardContent>
                <select
                  value={startNode}
                  onChange={(e) => setStartNode(e.target.value)}
                  className="w-full p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800"
                >
                  {nodes.map(node => (
                    <option key={node.id} value={node.id}>
                      Node {node.label} (id: {node.id})
                    </option>
                  ))}
                </select>
              </CardContent>
            </Card>

            {/* Traversal Algorithms */}
            <Card className="border-slate-200 dark:border-slate-800">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Play className="h-5 w-5 text-teal-500" />
                  Traversal
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button 
                  onClick={bfs} 
                  disabled={isAnimating}
                  className="w-full bg-teal-500 hover:bg-teal-600"
                >
                  <Play className="h-4 w-4 mr-2" />
                  {isAnimating ? "Running..." : "Run BFS"}
                </Button>
                <Button 
                  onClick={dfs} 
                  disabled={isAnimating}
                  className="w-full bg-slate-500 hover:bg-slate-600"
                >
                  <Play className="h-4 w-4 mr-2" />
                  {isAnimating ? "Running..." : "Run DFS"}
                </Button>
              </CardContent>
            </Card>

            {/* Add Edge */}
            <Card className="border-slate-200 dark:border-slate-800">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Plus className="h-5 w-5 text-green-500" />
                  Add Edge
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex gap-2 items-center">
                  <Input
                    type="number"
                    value={newEdgeFrom}
                    onChange={(e) => setNewEdgeFrom(e.target.value)}
                    placeholder="From ID"
                    className="flex-1"
                    min="0"
                    max="5"
                  />
                  <ArrowRight className="h-4 w-4 text-slate-400" />
                  <Input
                    type="number"
                    value={newEdgeTo}
                    onChange={(e) => setNewEdgeTo(e.target.value)}
                    placeholder="To ID"
                    className="flex-1"
                    min="0"
                    max="5"
                  />
                </div>
                <Button onClick={addEdge} className="w-full" variant="outline">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Edge
                </Button>
              </CardContent>
            </Card>

            {/* Reset Button */}
            <Button onClick={reset} variant="outline" className="w-full">
              <RotateCcw className="h-4 w-4 mr-2" />
              Reset Graph
            </Button>

            {/* Message Display */}
            {message && (
              <div className="p-4 rounded-lg bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300 flex items-center gap-2">
                <Info className="h-4 w-4 flex-shrink-0" />
                <span className="text-sm">{message}</span>
              </div>
            )}

            {/* Traversal Result */}
            {traversalOrder.length > 0 && (
              <Card className="border-teal-200 dark:border-teal-800">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Visit Order</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {traversalOrder.map((nodeId, idx) => (
                      <Badge 
                        key={idx}
                        className={`${
                          currentNode === nodeId 
                            ? 'bg-teal-500 text-white' 
                            : 'bg-slate-500 text-white'
                        }`}
                      >
                        {nodes.find(n => n.id === nodeId)?.label}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Graph Visualization */}
          <div className="lg:col-span-2">
            <Card className="border-slate-200 dark:border-slate-800 h-full">
              <CardHeader>
                <CardTitle>Graph Visualization</CardTitle>
                <CardDescription>Undirected graph with {nodes.length} nodes and {edges.length} edges</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="relative bg-slate-50 dark:bg-slate-900 rounded-lg p-4 min-h-[400px]">
                  <svg width="100%" height="400" viewBox="0 0 300 350">
                    {/* Draw edges */}
                    {edges.map((edge, idx) => {
                      const fromNode = nodes.find(n => n.id === edge.from)
                      const toNode = nodes.find(n => n.id === edge.to)
                      if (!fromNode || !toNode) return null
                      
                      const isVisited = visitedNodes.includes(edge.from) && visitedNodes.includes(edge.to)
                      
                      return (
                        <line
                          key={idx}
                          x1={fromNode.x}
                          y1={fromNode.y}
                          x2={toNode.x}
                          y2={toNode.y}
                          stroke={isVisited ? "#22c55e" : "#94a3b8"}
                          strokeWidth={isVisited ? "3" : "2"}
                          className="transition-all duration-300"
                        />
                      )
                    })}
                    
                    {/* Draw nodes */}
                    {nodes.map((node) => {
                      const isVisited = visitedNodes.includes(node.id)
                      const isCurrent = currentNode === node.id
                      
                      return (
                        <g key={node.id}>
                          <circle
                            cx={node.x}
                            cy={node.y}
                            r="28"
                            className={`transition-all duration-300 ${
                              isCurrent 
                                ? 'fill-teal-500 stroke-teal-600' 
                                : isVisited 
                                  ? 'fill-slate-500 stroke-slate-600'
                                  : 'fill-white dark:fill-slate-800 stroke-teal-400'
                            } stroke-2`}
                          />
                          <text
                            x={node.x}
                            y={node.y + 1}
                            textAnchor="middle"
                            dominantBaseline="middle"
                            className={`text-lg font-bold ${
                              isCurrent || isVisited ? 'fill-white' : 'fill-slate-700 dark:fill-slate-300'
                            }`}
                          >
                            {node.label}
                          </text>
                          <text
                            x={node.x}
                            y={node.y + 40}
                            textAnchor="middle"
                            className="text-xs fill-slate-400"
                          >
                            id: {node.id}
                          </text>
                        </g>
                      )
                    })}
                  </svg>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Info Section */}
        <div className="mt-8 grid md:grid-cols-2 gap-6">
          <Card className="border-slate-200 dark:border-slate-800">
            <CardHeader>
              <CardTitle className="text-lg">BFS vs DFS</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <div>
                <h4 className="font-bold text-teal-500 mb-1">Breadth-First Search (BFS)</h4>
                <p className="text-slate-600 dark:text-slate-400">
                  Explores all neighbors at current depth before moving to next level. Uses a Queue (FIFO).
                  Best for finding shortest path in unweighted graphs.
                </p>
              </div>
              <div>
                <h4 className="font-bold text-slate-500 mb-1">Depth-First Search (DFS)</h4>
                <p className="text-slate-600 dark:text-slate-400">
                  Explores as far as possible along each branch before backtracking. Uses a Stack (LIFO) or recursion.
                  Best for topological sorting, cycle detection, and pathfinding in mazes.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200 dark:border-slate-800">
            <CardHeader>
              <CardTitle className="text-lg">Time & Space Complexity</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">BFS Time</span>
                <Badge variant="outline">O(V + E)</Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">DFS Time</span>
                <Badge variant="outline">O(V + E)</Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">BFS Space</span>
                <Badge variant="outline">O(V)</Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">DFS Space</span>
                <Badge variant="outline">O(V)</Badge>
              </div>
              <p className="text-xs text-slate-500 mt-2">V = Vertices, E = Edges</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
