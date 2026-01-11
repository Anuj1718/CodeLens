"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { TreePine, Plus, Search, Trash2, Play, RotateCcw, ArrowDown, ArrowLeft, ArrowRight, Info } from "lucide-react"

class TreeNode {
  constructor(value) {
    this.value = value
    this.left = null
    this.right = null
    this.x = 0
    this.y = 0
    this.highlighted = false
    this.visited = false
  }
}

export default function TreesPage() {
  const [root, setRoot] = useState(null)
  const [inputValue, setInputValue] = useState("")
  const [searchValue, setSearchValue] = useState("")
  const [traversalOrder, setTraversalOrder] = useState([])
  const [traversalType, setTraversalType] = useState("inorder")
  const [isAnimating, setIsAnimating] = useState(false)
  const [currentStep, setCurrentStep] = useState(-1)
  const [message, setMessage] = useState("")
  const canvasRef = useRef(null)

  // Initialize with some values
  useEffect(() => {
    const initialValues = [50, 30, 70, 20, 40, 60, 80]
    let newRoot = null
    initialValues.forEach(val => {
      newRoot = insertNode(newRoot, val)
    })
    setRoot(newRoot)
  }, [])

  const insertNode = (node, value) => {
    if (!node) return new TreeNode(value)
    if (value < node.value) {
      node.left = insertNode(node.left, value)
    } else if (value > node.value) {
      node.right = insertNode(node.right, value)
    }
    return node
  }

  const handleInsert = () => {
    const value = parseInt(inputValue)
    if (isNaN(value)) {
      setMessage("Please enter a valid number")
      return
    }
    setRoot(prev => insertNode(prev ? {...copyTree(prev)} : null, value))
    setMessage(`Inserted ${value}`)
    setInputValue("")
  }

  const copyTree = (node) => {
    if (!node) return null
    const newNode = new TreeNode(node.value)
    newNode.left = copyTree(node.left)
    newNode.right = copyTree(node.right)
    return newNode
  }

  const inorderTraversal = (node, result = []) => {
    if (node) {
      inorderTraversal(node.left, result)
      result.push(node.value)
      inorderTraversal(node.right, result)
    }
    return result
  }

  const preorderTraversal = (node, result = []) => {
    if (node) {
      result.push(node.value)
      preorderTraversal(node.left, result)
      preorderTraversal(node.right, result)
    }
    return result
  }

  const postorderTraversal = (node, result = []) => {
    if (node) {
      postorderTraversal(node.left, result)
      postorderTraversal(node.right, result)
      result.push(node.value)
    }
    return result
  }

  const levelOrderTraversal = (root) => {
    if (!root) return []
    const result = []
    const queue = [root]
    while (queue.length > 0) {
      const node = queue.shift()
      result.push(node.value)
      if (node.left) queue.push(node.left)
      if (node.right) queue.push(node.right)
    }
    return result
  }

  const runTraversal = async () => {
    if (!root || isAnimating) return
    setIsAnimating(true)
    let order = []
    
    switch (traversalType) {
      case "inorder": order = inorderTraversal(root); break
      case "preorder": order = preorderTraversal(root); break
      case "postorder": order = postorderTraversal(root); break
      case "levelorder": order = levelOrderTraversal(root); break
    }
    
    setTraversalOrder(order)
    
    for (let i = 0; i < order.length; i++) {
      setCurrentStep(i)
      await new Promise(resolve => setTimeout(resolve, 500))
    }
    
    setIsAnimating(false)
    setMessage(`${traversalType.charAt(0).toUpperCase() + traversalType.slice(1)} traversal complete: [${order.join(", ")}]`)
  }

  const handleSearch = () => {
    const value = parseInt(searchValue)
    if (isNaN(value)) return
    
    const found = searchTree(root, value)
    setMessage(found ? `Found ${value} in the tree!` : `${value} not found in the tree`)
  }

  const searchTree = (node, value) => {
    if (!node) return false
    if (node.value === value) return true
    return value < node.value ? searchTree(node.left, value) : searchTree(node.right, value)
  }

  const resetTree = () => {
    const initialValues = [50, 30, 70, 20, 40, 60, 80]
    let newRoot = null
    initialValues.forEach(val => {
      newRoot = insertNode(newRoot, val)
    })
    setRoot(newRoot)
    setTraversalOrder([])
    setCurrentStep(-1)
    setMessage("")
  }

  // Calculate node positions for rendering
  const calculatePositions = (node, x, y, level, positions = []) => {
    if (!node) return positions
    const spacing = 200 / (level + 1)
    positions.push({ value: node.value, x, y, level })
    calculatePositions(node.left, x - spacing, y + 60, level + 1, positions)
    calculatePositions(node.right, x + spacing, y + 60, level + 1, positions)
    return positions
  }

  const nodePositions = root ? calculatePositions(root, 300, 40, 1) : []

  // Calculate edges for rendering
  const calculateEdges = (node, x, y, level, edges = []) => {
    if (!node) return edges
    const spacing = 200 / (level + 1)
    if (node.left) {
      edges.push({ x1: x, y1: y, x2: x - spacing, y2: y + 60 })
      calculateEdges(node.left, x - spacing, y + 60, level + 1, edges)
    }
    if (node.right) {
      edges.push({ x1: x, y1: y, x2: x + spacing, y2: y + 60 })
      calculateEdges(node.right, x + spacing, y + 60, level + 1, edges)
    }
    return edges
  }

  const edges = root ? calculateEdges(root, 300, 40, 1) : []

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-950 dark:to-black py-8 mt-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <TreePine className="h-4 w-4" />
            Binary Search Tree
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-2">
            Binary Trees Visualizer
          </h1>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Explore BST operations and traversal algorithms with interactive visualizations
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Controls */}
          <div className="space-y-6">
            {/* Insert Card */}
            <Card className="border-slate-200 dark:border-slate-800">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Plus className="h-5 w-5 text-teal-500" />
                  Insert Node
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex gap-2">
                  <Input
                    type="number"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Enter value"
                    className="flex-1"
                  />
                  <Button onClick={handleInsert} className="bg-teal-500 hover:bg-teal-600">
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Search Card */}
            <Card className="border-slate-200 dark:border-slate-800">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Search className="h-5 w-5 text-teal-500" />
                  Search Node
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex gap-2">
                  <Input
                    type="number"
                    value={searchValue}
                    onChange={(e) => setSearchValue(e.target.value)}
                    placeholder="Search value"
                    className="flex-1"
                  />
                  <Button onClick={handleSearch} variant="outline">
                    <Search className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Traversal Card */}
            <Card className="border-slate-200 dark:border-slate-800">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Play className="h-5 w-5 text-teal-500" />
                  Tree Traversal
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Tabs value={traversalType} onValueChange={setTraversalType}>
                  <TabsList className="grid grid-cols-2 gap-1 h-auto">
                    <TabsTrigger value="inorder" className="text-xs py-2">In-Order</TabsTrigger>
                    <TabsTrigger value="preorder" className="text-xs py-2">Pre-Order</TabsTrigger>
                    <TabsTrigger value="postorder" className="text-xs py-2">Post-Order</TabsTrigger>
                    <TabsTrigger value="levelorder" className="text-xs py-2">Level-Order</TabsTrigger>
                  </TabsList>
                </Tabs>
                <Button 
                  onClick={runTraversal} 
                  disabled={isAnimating}
                  className="w-full bg-teal-500 hover:bg-teal-600"
                >
                  <Play className="h-4 w-4 mr-2" />
                  {isAnimating ? "Running..." : "Run Traversal"}
                </Button>
              </CardContent>
            </Card>

            {/* Reset Button */}
            <Button onClick={resetTree} variant="outline" className="w-full">
              <RotateCcw className="h-4 w-4 mr-2" />
              Reset Tree
            </Button>

            {/* Message Display */}
            {message && (
              <div className="p-4 rounded-lg bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300 flex items-center gap-2">
                <Info className="h-4 w-4" />
                {message}
              </div>
            )}

            {/* Traversal Result */}
            {traversalOrder.length > 0 && (
              <Card className="border-teal-200 dark:border-teal-800">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Traversal Result</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {traversalOrder.map((val, idx) => (
                      <Badge 
                        key={idx}
                        className={`${idx === currentStep ? 'bg-teal-500 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'}`}
                      >
                        {val}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Tree Visualization */}
          <div className="lg:col-span-2">
            <Card className="border-slate-200 dark:border-slate-800 h-full">
              <CardHeader>
                <CardTitle>Tree Visualization</CardTitle>
                <CardDescription>Binary Search Tree structure</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="relative bg-slate-50 dark:bg-slate-900 rounded-lg p-4 min-h-[400px] overflow-auto">
                  <svg width="600" height="400" className="mx-auto">
                    {/* Draw edges */}
                    {edges.map((edge, idx) => (
                      <line
                        key={idx}
                        x1={edge.x1}
                        y1={edge.y1 + 20}
                        x2={edge.x2}
                        y2={edge.y2}
                        stroke="currentColor"
                        className="text-slate-300 dark:text-slate-600"
                        strokeWidth="2"
                      />
                    ))}
                    
                    {/* Draw nodes */}
                    {nodePositions.map((node, idx) => (
                      <g key={idx}>
                        <circle
                          cx={node.x}
                          cy={node.y + 20}
                          r="22"
                          className={`${
                            traversalOrder[currentStep] === node.value
                              ? 'fill-teal-500 stroke-teal-600'
                              : traversalOrder.slice(0, currentStep + 1).includes(node.value)
                                ? 'fill-slate-400 stroke-slate-500'
                                : 'fill-white dark:fill-slate-800 stroke-teal-400'
                          } stroke-2 transition-all duration-300`}
                        />
                        <text
                          x={node.x}
                          y={node.y + 25}
                          textAnchor="middle"
                          className={`text-sm font-bold ${
                            traversalOrder[currentStep] === node.value || traversalOrder.slice(0, currentStep + 1).includes(node.value)
                              ? 'fill-white'
                              : 'fill-slate-700 dark:fill-slate-300'
                          }`}
                        >
                          {node.value}
                        </text>
                      </g>
                    ))}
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
              <CardTitle className="text-lg">Time Complexity</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">Search</span>
                <Badge variant="outline">O(log n) avg / O(n) worst</Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">Insert</span>
                <Badge variant="outline">O(log n) avg / O(n) worst</Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">Delete</span>
                <Badge variant="outline">O(log n) avg / O(n) worst</Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">Traversal</span>
                <Badge variant="outline">O(n)</Badge>
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200 dark:border-slate-800">
            <CardHeader>
              <CardTitle className="text-lg">Traversal Types</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <p><strong className="text-teal-500">In-Order:</strong> Left → Root → Right (sorted order)</p>
              <p><strong className="text-slate-500">Pre-Order:</strong> Root → Left → Right (copy tree)</p>
              <p><strong className="text-teal-500">Post-Order:</strong> Left → Right → Root (delete tree)</p>
              <p><strong className="text-slate-500">Level-Order:</strong> BFS traversal by levels</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
