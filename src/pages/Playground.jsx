"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Gamepad2, Play, RotateCcw, Code2, Zap, Clock, BarChart3, Sparkles, Copy, Check } from "lucide-react"
import { toast } from "sonner"

export default function PlaygroundPage() {
  const [inputArray, setInputArray] = useState("[5, 2, 8, 1, 9, 3, 7, 4, 6]")
  const [result, setResult] = useState("")
  const [executionTime, setExecutionTime] = useState(null)
  const [operations, setOperations] = useState(0)
  const [activeAlgorithm, setActiveAlgorithm] = useState("bubbleSort")
  const [copied, setCopied] = useState(false)

  const algorithms = {
    bubbleSort: {
      name: "Bubble Sort",
      complexity: "O(n²)",
      code: `function bubbleSort(arr) {
  const n = arr.length;
  let swaps = 0;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swaps++;
      }
    }
  }
  return { sorted: arr, swaps };
}`,
      run: (arr) => {
        let swaps = 0
        const n = arr.length
        for (let i = 0; i < n - 1; i++) {
          for (let j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
              [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]]
              swaps++
            }
          }
        }
        return { sorted: arr, operations: swaps }
      }
    },
    quickSort: {
      name: "Quick Sort",
      complexity: "O(n log n)",
      code: `function quickSort(arr, low = 0, high = arr.length - 1, ops = {count: 0}) {
  if (low < high) {
    const pi = partition(arr, low, high, ops);
    quickSort(arr, low, pi - 1, ops);
    quickSort(arr, pi + 1, high, ops);
  }
  return { sorted: arr, operations: ops.count };
}

function partition(arr, low, high, ops) {
  const pivot = arr[high];
  let i = low - 1;
  for (let j = low; j < high; j++) {
    ops.count++;
    if (arr[j] < pivot) {
      i++;
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  }
  [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
  return i + 1;
}`,
      run: (arr) => {
        let ops = { count: 0 }
        const partition = (arr, low, high) => {
          const pivot = arr[high]
          let i = low - 1
          for (let j = low; j < high; j++) {
            ops.count++
            if (arr[j] < pivot) {
              i++;
              [arr[i], arr[j]] = [arr[j], arr[i]]
            }
          }
          [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]]
          return i + 1
        }
        const quickSort = (arr, low, high) => {
          if (low < high) {
            const pi = partition(arr, low, high)
            quickSort(arr, low, pi - 1)
            quickSort(arr, pi + 1, high)
          }
        }
        quickSort(arr, 0, arr.length - 1)
        return { sorted: arr, operations: ops.count }
      }
    },
    mergeSort: {
      name: "Merge Sort",
      complexity: "O(n log n)",
      code: `function mergeSort(arr, ops = {count: 0}) {
  if (arr.length <= 1) return arr;
  
  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid), ops);
  const right = mergeSort(arr.slice(mid), ops);
  
  return merge(left, right, ops);
}

function merge(left, right, ops) {
  const result = [];
  while (left.length && right.length) {
    ops.count++;
    result.push(left[0] < right[0] ? left.shift() : right.shift());
  }
  return [...result, ...left, ...right];
}`,
      run: (arr) => {
        let ops = { count: 0 }
        const merge = (left, right) => {
          const result = []
          while (left.length && right.length) {
            ops.count++
            result.push(left[0] < right[0] ? left.shift() : right.shift())
          }
          return [...result, ...left, ...right]
        }
        const mergeSort = (arr) => {
          if (arr.length <= 1) return arr
          const mid = Math.floor(arr.length / 2)
          const left = mergeSort(arr.slice(0, mid))
          const right = mergeSort(arr.slice(mid))
          return merge(left, right)
        }
        const sorted = mergeSort([...arr])
        return { sorted, operations: ops.count }
      }
    },
    binarySearch: {
      name: "Binary Search",
      complexity: "O(log n)",
      code: `function binarySearch(arr, target) {
  arr.sort((a, b) => a - b); // Must be sorted
  let left = 0, right = arr.length - 1;
  let comparisons = 0;
  
  while (left <= right) {
    comparisons++;
    const mid = Math.floor((left + right) / 2);
    if (arr[mid] === target) return { found: mid, comparisons };
    if (arr[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return { found: -1, comparisons };
}`,
      run: (arr, target = arr[Math.floor(arr.length / 2)]) => {
        arr.sort((a, b) => a - b)
        let left = 0, right = arr.length - 1
        let comparisons = 0
        while (left <= right) {
          comparisons++
          const mid = Math.floor((left + right) / 2)
          if (arr[mid] === target) return { sorted: arr, operations: comparisons, found: mid, target }
          if (arr[mid] < target) left = mid + 1
          else right = mid - 1
        }
        return { sorted: arr, operations: comparisons, found: -1, target }
      }
    }
  }

  const runAlgorithm = () => {
    try {
      const arr = JSON.parse(inputArray)
      if (!Array.isArray(arr) || !arr.every(x => typeof x === 'number')) {
        toast.error("Please enter a valid array of numbers")
        return
      }

      const startTime = performance.now()
      const res = algorithms[activeAlgorithm].run([...arr])
      const endTime = performance.now()

      setExecutionTime((endTime - startTime).toFixed(3))
      setOperations(res.operations)
      
      if (activeAlgorithm === 'binarySearch') {
        setResult(`Sorted: [${res.sorted.join(", ")}]\nSearching for: ${res.target}\nFound at index: ${res.found === -1 ? "Not found" : res.found}`)
      } else {
        setResult(`[${res.sorted.join(", ")}]`)
      }
      
      toast.success("Algorithm executed successfully!")
    } catch (e) {
      toast.error("Invalid input format. Use: [1, 2, 3]")
    }
  }

  const generateRandom = () => {
    const size = Math.floor(Math.random() * 10) + 5
    const arr = Array.from({ length: size }, () => Math.floor(Math.random() * 100))
    setInputArray(JSON.stringify(arr))
    setResult("")
    setExecutionTime(null)
  }

  const copyCode = () => {
    navigator.clipboard.writeText(algorithms[activeAlgorithm].code)
    setCopied(true)
    toast.success("Code copied to clipboard!")
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-950 dark:to-black py-8 mt-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Gamepad2 className="h-4 w-4" />
            Algorithm Playground
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-2">
            Code Playground
          </h1>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Test algorithms with your own data, see the code, and measure performance
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Left Side - Input & Controls */}
          <div className="space-y-6">
            {/* Algorithm Selection */}
            <Card className="border-slate-200 dark:border-slate-800">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Zap className="h-5 w-5 text-teal-500" />
                  Select Algorithm
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-2">
                  {Object.entries(algorithms).map(([key, algo]) => (
                    <Button
                      key={key}
                      variant={activeAlgorithm === key ? "default" : "outline"}
                      className={`justify-start ${
                        activeAlgorithm === key 
                          ? "bg-teal-500 hover:bg-teal-600" 
                          : ""
                      }`}
                      onClick={() => {
                        setActiveAlgorithm(key)
                        setResult("")
                        setExecutionTime(null)
                      }}
                    >
                      <span className="truncate">{algo.name}</span>
                      <Badge variant="secondary" className="ml-auto text-xs">
                        {algo.complexity}
                      </Badge>
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Input Array */}
            <Card className="border-slate-200 dark:border-slate-800">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-teal-500" />
                  Input Data
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Textarea
                  value={inputArray}
                  onChange={(e) => setInputArray(e.target.value)}
                  placeholder="Enter array: [1, 2, 3, 4, 5]"
                  className="font-mono"
                  rows={3}
                />
                <div className="flex gap-2">
                  <Button onClick={runAlgorithm} className="flex-1 bg-teal-500 hover:bg-teal-600">
                    <Play className="h-4 w-4 mr-2" />
                    Run Algorithm
                  </Button>
                  <Button onClick={generateRandom} variant="outline">
                    <Sparkles className="h-4 w-4 mr-2" />
                    Random
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Results */}
            {result && (
              <Card className="border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-900/20">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg text-green-700 dark:text-green-300">Result</CardTitle>
                </CardHeader>
                <CardContent>
                  <pre className="font-mono text-sm bg-white dark:bg-slate-800 p-4 rounded-lg overflow-x-auto whitespace-pre-wrap">
                    {result}
                  </pre>
                  <div className="flex gap-4 mt-4">
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="h-4 w-4 text-teal-500" />
                      <span className="text-slate-600 dark:text-slate-400">Time:</span>
                      <Badge variant="outline">{executionTime}ms</Badge>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Zap className="h-4 w-4 text-teal-500" />
                      <span className="text-slate-600 dark:text-slate-400">Operations:</span>
                      <Badge variant="outline">{operations}</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Right Side - Code View */}
          <Card className="border-slate-200 dark:border-slate-800 h-fit">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Code2 className="h-5 w-5 text-teal-500" />
                  {algorithms[activeAlgorithm].name} Code
                </CardTitle>
                <Button variant="ghost" size="sm" onClick={copyCode}>
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                </Button>
              </div>
              <CardDescription>
                Time Complexity: <Badge className="bg-teal-500">{algorithms[activeAlgorithm].complexity}</Badge>
              </CardDescription>
            </CardHeader>
            <CardContent>
              <pre className="font-mono text-sm bg-slate-900 text-slate-100 p-4 rounded-lg overflow-x-auto">
                <code>{algorithms[activeAlgorithm].code}</code>
              </pre>
            </CardContent>
          </Card>
        </div>

        {/* Tips Section */}
        <Card className="mt-8 border-slate-200 dark:border-slate-800">
          <CardHeader>
            <CardTitle className="text-lg">💡 Pro Tips</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4 text-sm">
              <div className="p-4 bg-teal-50 dark:bg-teal-900/20 rounded-lg">
                <h4 className="font-bold text-teal-700 dark:text-teal-300 mb-2">Understanding Complexity</h4>
                <p className="text-slate-600 dark:text-slate-400">
                  O(n²) means the algorithm's time grows quadratically. Try larger arrays to see the difference!
                </p>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-slate-900/20 rounded-lg">
                <h4 className="font-bold text-slate-700 dark:text-slate-300 mb-2">Test Edge Cases</h4>
                <p className="text-slate-600 dark:text-slate-400">
                  Try empty arrays [], single elements [1], or already sorted arrays to see behavior.
                </p>
              </div>
              <div className="p-4 bg-teal-50 dark:bg-teal-900/20 rounded-lg">
                <h4 className="font-bold text-teal-700 dark:text-teal-300 mb-2">Compare Performance</h4>
                <p className="text-slate-600 dark:text-slate-400">
                  Run the same input through different algorithms and compare execution time!
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
