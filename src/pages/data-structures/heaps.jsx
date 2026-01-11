"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Grid3X3, Plus, ArrowUp, ArrowDown, RotateCcw, Info, Eye, Trash2 } from "lucide-react"

export default function HeapsPage() {
  const [heap, setHeap] = useState([50, 30, 40, 15, 20, 35, 25])
  const [heapType, setHeapType] = useState("max") // max or min
  const [inputValue, setInputValue] = useState("")
  const [highlightedIndices, setHighlightedIndices] = useState([])
  const [message, setMessage] = useState("")
  const [isAnimating, setIsAnimating] = useState(false)

  // Heapify the array when heap type changes
  useEffect(() => {
    buildHeap()
  }, [heapType])

  const getParentIndex = (i) => Math.floor((i - 1) / 2)
  const getLeftChildIndex = (i) => 2 * i + 1
  const getRightChildIndex = (i) => 2 * i + 2

  const compare = (a, b) => {
    return heapType === "max" ? a > b : a < b
  }

  const buildHeap = () => {
    const newHeap = [...heap]
    for (let i = Math.floor(newHeap.length / 2) - 1; i >= 0; i--) {
      heapifyDown(newHeap, i)
    }
    setHeap(newHeap)
  }

  const heapifyDown = (arr, index) => {
    const left = getLeftChildIndex(index)
    const right = getRightChildIndex(index)
    let extreme = index

    if (left < arr.length && compare(arr[left], arr[extreme])) {
      extreme = left
    }
    if (right < arr.length && compare(arr[right], arr[extreme])) {
      extreme = right
    }

    if (extreme !== index) {
      [arr[index], arr[extreme]] = [arr[extreme], arr[index]]
      heapifyDown(arr, extreme)
    }
  }

  const heapifyUp = (arr, index) => {
    while (index > 0) {
      const parent = getParentIndex(index)
      if (compare(arr[index], arr[parent])) {
        [arr[index], arr[parent]] = [arr[parent], arr[index]]
        index = parent
      } else {
        break
      }
    }
  }

  const insert = async () => {
    if (isAnimating) return
    const value = parseInt(inputValue)
    if (isNaN(value)) {
      setMessage("Please enter a valid number")
      return
    }

    setIsAnimating(true)
    const newHeap = [...heap, value]
    setHeap(newHeap)
    setHighlightedIndices([newHeap.length - 1])
    setMessage(`Inserting ${value}...`)

    await new Promise(resolve => setTimeout(resolve, 500))

    // Animate heapify up
    let index = newHeap.length - 1
    while (index > 0) {
      const parent = getParentIndex(index)
      setHighlightedIndices([index, parent])
      await new Promise(resolve => setTimeout(resolve, 500))

      if (compare(newHeap[index], newHeap[parent])) {
        [newHeap[index], newHeap[parent]] = [newHeap[parent], newHeap[index]]
        setHeap([...newHeap])
        index = parent
      } else {
        break
      }
    }

    setHighlightedIndices([])
    setMessage(`Inserted ${value} - Heap property restored!`)
    setInputValue("")
    setIsAnimating(false)
  }

  const extractRoot = async () => {
    if (isAnimating || heap.length === 0) return

    setIsAnimating(true)
    const newHeap = [...heap]
    const extracted = newHeap[0]
    setHighlightedIndices([0])
    setMessage(`Extracting ${heapType === "max" ? "maximum" : "minimum"}: ${extracted}`)

    await new Promise(resolve => setTimeout(resolve, 500))

    // Move last element to root
    newHeap[0] = newHeap[newHeap.length - 1]
    newHeap.pop()

    if (newHeap.length > 0) {
      setHeap([...newHeap])

      // Animate heapify down
      let index = 0
      while (true) {
        const left = getLeftChildIndex(index)
        const right = getRightChildIndex(index)
        let extreme = index

        if (left < newHeap.length) {
          setHighlightedIndices([index, left, right < newHeap.length ? right : null].filter(x => x !== null))
          await new Promise(resolve => setTimeout(resolve, 500))
        }

        if (left < newHeap.length && compare(newHeap[left], newHeap[extreme])) {
          extreme = left
        }
        if (right < newHeap.length && compare(newHeap[right], newHeap[extreme])) {
          extreme = right
        }

        if (extreme !== index) {
          [newHeap[index], newHeap[extreme]] = [newHeap[extreme], newHeap[index]]
          setHeap([...newHeap])
          index = extreme
        } else {
          break
        }
      }
    } else {
      setHeap([])
    }

    setHighlightedIndices([])
    setMessage(`Extracted ${extracted} - Heap property restored!`)
    setIsAnimating(false)
  }

  const peek = () => {
    if (heap.length === 0) {
      setMessage("Heap is empty!")
      return
    }
    setHighlightedIndices([0])
    setMessage(`${heapType === "max" ? "Maximum" : "Minimum"} element: ${heap[0]}`)
    setTimeout(() => setHighlightedIndices([]), 1500)
  }

  const reset = () => {
    const newHeap = [50, 30, 40, 15, 20, 35, 25]
    setHeap(newHeap)
    setHighlightedIndices([])
    setMessage("")
    // Rebuild heap with current type
    setTimeout(buildHeap, 100)
  }

  // Calculate tree positions for visualization
  const getTreeLayout = () => {
    const positions = []
    const levels = Math.ceil(Math.log2(heap.length + 1))
    
    heap.forEach((value, index) => {
      const level = Math.floor(Math.log2(index + 1))
      const posInLevel = index - (Math.pow(2, level) - 1)
      const totalInLevel = Math.pow(2, level)
      const spacing = 500 / (totalInLevel + 1)
      
      positions.push({
        value,
        index,
        x: spacing * (posInLevel + 1),
        y: 50 + level * 70,
        level
      })
    })
    
    return positions
  }

  const positions = getTreeLayout()

  // Get edges for tree visualization
  const getEdges = () => {
    const edges = []
    heap.forEach((_, index) => {
      if (index > 0) {
        const parentIndex = getParentIndex(index)
        edges.push({ from: parentIndex, to: index })
      }
    })
    return edges
  }

  const edges = getEdges()

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-950 dark:to-black py-8 mt-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Grid3X3 className="h-4 w-4" />
            Heap Data Structure
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-2">
            Binary Heap Visualizer
          </h1>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Explore Min-Heap and Max-Heap operations with interactive visualizations
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Controls */}
          <div className="space-y-6">
            {/* Heap Type Toggle */}
            <Card className="border-slate-200 dark:border-slate-800">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Heap Type</CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs value={heapType} onValueChange={setHeapType}>
                  <TabsList className="grid grid-cols-2">
                    <TabsTrigger value="max" className="flex items-center gap-1">
                      <ArrowUp className="h-4 w-4" />
                      Max Heap
                    </TabsTrigger>
                    <TabsTrigger value="min" className="flex items-center gap-1">
                      <ArrowDown className="h-4 w-4" />
                      Min Heap
                    </TabsTrigger>
                  </TabsList>
                </Tabs>
              </CardContent>
            </Card>

            {/* Insert Card */}
            <Card className="border-slate-200 dark:border-slate-800">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Plus className="h-5 w-5 text-green-500" />
                  Insert Element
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
                    disabled={isAnimating}
                  />
                  <Button 
                    onClick={insert} 
                    className="bg-green-500 hover:bg-green-600"
                    disabled={isAnimating}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Operations Card */}
            <Card className="border-slate-200 dark:border-slate-800">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Operations</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button 
                  onClick={extractRoot} 
                  className="w-full bg-teal-500 hover:bg-teal-600"
                  disabled={isAnimating || heap.length === 0}
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Extract {heapType === "max" ? "Max" : "Min"}
                </Button>
                <Button 
                  onClick={peek} 
                  className="w-full bg-slate-500 hover:bg-slate-600"
                  disabled={heap.length === 0}
                >
                  <Eye className="h-4 w-4 mr-2" />
                  Peek {heapType === "max" ? "Max" : "Min"}
                </Button>
              </CardContent>
            </Card>

            {/* Reset Button */}
            <Button onClick={reset} variant="outline" className="w-full">
              <RotateCcw className="h-4 w-4 mr-2" />
              Reset Heap
            </Button>

            {/* Message Display */}
            {message && (
              <div className="p-4 rounded-lg bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300 flex items-center gap-2">
                <Info className="h-4 w-4 flex-shrink-0" />
                <span className="text-sm">{message}</span>
              </div>
            )}

            {/* Array Representation */}
            <Card className="border-slate-200 dark:border-slate-800">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Array Representation</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-1">
                  {heap.map((val, idx) => (
                    <div
                      key={idx}
                      className={`w-10 h-10 rounded-lg flex items-center justify-center text-sm font-bold transition-all ${
                        highlightedIndices.includes(idx)
                          ? "bg-teal-500 text-white ring-2 ring-teal-400"
                          : "bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300"
                      }`}
                    >
                      {val}
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-1 mt-1">
                  {heap.map((_, idx) => (
                    <div key={idx} className="w-10 text-center text-xs text-slate-400">
                      [{idx}]
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Heap Visualization */}
          <div className="lg:col-span-2">
            <Card className="border-slate-200 dark:border-slate-800 h-full">
              <CardHeader>
                <CardTitle>{heapType === "max" ? "Max" : "Min"} Heap Tree</CardTitle>
                <CardDescription>
                  {heapType === "max" 
                    ? "Parent nodes are always greater than children" 
                    : "Parent nodes are always smaller than children"
                  }
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="relative bg-slate-50 dark:bg-slate-900 rounded-lg p-4 min-h-[400px] overflow-auto">
                  <svg width="100%" height="350" viewBox="0 0 500 350">
                    {/* Draw edges */}
                    {edges.map((edge, idx) => {
                      const from = positions[edge.from]
                      const to = positions[edge.to]
                      if (!from || !to) return null
                      
                      const isHighlighted = highlightedIndices.includes(edge.from) && highlightedIndices.includes(edge.to)
                      
                      return (
                        <line
                          key={idx}
                          x1={from.x}
                          y1={from.y + 20}
                          x2={to.x}
                          y2={to.y}
                          stroke={isHighlighted ? "#8b5cf6" : "#94a3b8"}
                          strokeWidth={isHighlighted ? "3" : "2"}
                          className="transition-all duration-300"
                        />
                      )
                    })}
                    
                    {/* Draw nodes */}
                    {positions.map((node) => {
                      const isHighlighted = highlightedIndices.includes(node.index)
                      const isRoot = node.index === 0
                      
                      return (
                        <g key={node.index}>
                          <circle
                            cx={node.x}
                            cy={node.y + 20}
                            r="24"
                            className={`transition-all duration-300 stroke-2 ${
                              isHighlighted
                                ? "fill-teal-500 stroke-teal-600"
                                : isRoot
                                  ? heapType === "max"
                                    ? "fill-slate-500 stroke-slate-600"
                                    : "fill-teal-500 stroke-teal-600"
                                  : "fill-white dark:fill-slate-800 stroke-slate-400"
                            }`}
                          />
                          <text
                            x={node.x}
                            y={node.y + 25}
                            textAnchor="middle"
                            className={`text-sm font-bold ${
                              isHighlighted || isRoot ? "fill-white" : "fill-slate-700 dark:fill-slate-300"
                            }`}
                          >
                            {node.value}
                          </text>
                          <text
                            x={node.x}
                            y={node.y + 55}
                            textAnchor="middle"
                            className="text-xs fill-slate-400"
                          >
                            i={node.index}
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
              <CardTitle className="text-lg">Parent-Child Formulas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 font-mono text-sm">
              <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded">
                Parent(i) = floor((i - 1) / 2)
              </div>
              <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded">
                LeftChild(i) = 2 * i + 1
              </div>
              <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded">
                RightChild(i) = 2 * i + 2
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200 dark:border-slate-800">
            <CardHeader>
              <CardTitle className="text-lg">Time Complexity</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">Insert</span>
                <Badge className="bg-green-500">O(log n)</Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">Extract Max/Min</span>
                <Badge className="bg-green-500">O(log n)</Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">Peek Max/Min</span>
                <Badge className="bg-green-500">O(1)</Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">Build Heap</span>
                <Badge variant="outline">O(n)</Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
