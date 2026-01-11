"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Hash, Plus, Search, Trash2, RotateCcw, Info, AlertCircle } from "lucide-react"

export default function HashTablesPage() {
  const TABLE_SIZE = 10
  const [hashTable, setHashTable] = useState(() => {
    const table = Array(TABLE_SIZE).fill(null).map(() => [])
    // Initialize with some values
    const initial = [
      { key: "apple", value: 5 },
      { key: "banana", value: 3 },
      { key: "cherry", value: 8 },
      { key: "date", value: 2 },
    ]
    initial.forEach(item => {
      const index = hashFunction(item.key)
      table[index].push(item)
    })
    return table
  })
  
  const [newKey, setNewKey] = useState("")
  const [newValue, setNewValue] = useState("")
  const [searchKey, setSearchKey] = useState("")
  const [highlightedIndex, setHighlightedIndex] = useState(null)
  const [highlightedItem, setHighlightedItem] = useState(null)
  const [message, setMessage] = useState("")
  const [operation, setOperation] = useState("")

  function hashFunction(key) {
    let hash = 0
    for (let i = 0; i < key.length; i++) {
      hash = (hash + key.charCodeAt(i) * (i + 1)) % TABLE_SIZE
    }
    return hash
  }

  const insert = async () => {
    if (!newKey.trim() || !newValue.trim()) {
      setMessage("Please enter both key and value")
      return
    }
    
    const index = hashFunction(newKey)
    setHighlightedIndex(index)
    setOperation("insert")
    
    // Check if key already exists
    const newTable = [...hashTable]
    const existingIndex = newTable[index].findIndex(item => item.key === newKey)
    
    await new Promise(resolve => setTimeout(resolve, 500))
    
    if (existingIndex !== -1) {
      newTable[index][existingIndex].value = newValue
      setMessage(`Updated "${newKey}" with value "${newValue}" at index ${index}`)
    } else {
      newTable[index] = [...newTable[index], { key: newKey, value: newValue }]
      const hasCollision = newTable[index].length > 1
      setMessage(
        hasCollision 
          ? `Inserted "${newKey}" at index ${index} (Collision handled with chaining!)`
          : `Inserted "${newKey}" at index ${index}`
      )
    }
    
    setHashTable(newTable)
    setHighlightedItem({ key: newKey, value: newValue })
    setNewKey("")
    setNewValue("")
    
    setTimeout(() => {
      setHighlightedIndex(null)
      setHighlightedItem(null)
      setOperation("")
    }, 2000)
  }

  const search = async () => {
    if (!searchKey.trim()) {
      setMessage("Please enter a key to search")
      return
    }
    
    const index = hashFunction(searchKey)
    setHighlightedIndex(index)
    setOperation("search")
    
    await new Promise(resolve => setTimeout(resolve, 500))
    
    const found = hashTable[index].find(item => item.key === searchKey)
    
    if (found) {
      setHighlightedItem(found)
      setMessage(`Found "${searchKey}" = "${found.value}" at index ${index}`)
    } else {
      setMessage(`Key "${searchKey}" not found`)
    }
    
    setSearchKey("")
    
    setTimeout(() => {
      setHighlightedIndex(null)
      setHighlightedItem(null)
      setOperation("")
    }, 2000)
  }

  const remove = (key, index) => {
    const newTable = [...hashTable]
    newTable[index] = newTable[index].filter(item => item.key !== key)
    setHashTable(newTable)
    setMessage(`Removed "${key}" from index ${index}`)
  }

  const reset = () => {
    const table = Array(TABLE_SIZE).fill(null).map(() => [])
    const initial = [
      { key: "apple", value: 5 },
      { key: "banana", value: 3 },
      { key: "cherry", value: 8 },
      { key: "date", value: 2 },
    ]
    initial.forEach(item => {
      const idx = hashFunction(item.key)
      table[idx].push(item)
    })
    setHashTable(table)
    setHighlightedIndex(null)
    setHighlightedItem(null)
    setMessage("")
    setOperation("")
  }

  // Calculate stats
  const totalItems = hashTable.reduce((sum, bucket) => sum + bucket.length, 0)
  const usedSlots = hashTable.filter(bucket => bucket.length > 0).length
  const collisions = hashTable.filter(bucket => bucket.length > 1).length
  const loadFactor = (totalItems / TABLE_SIZE).toFixed(2)

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-950 dark:to-black py-8 mt-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Hash className="h-4 w-4" />
            Hash Table
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-2">
            Hash Table Visualizer
          </h1>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Explore hashing, collision handling with chaining, and O(1) average operations
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Controls */}
          <div className="space-y-6">
            {/* Insert Card */}
            <Card className="border-slate-200 dark:border-slate-800">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Plus className="h-5 w-5 text-green-500" />
                  Insert Key-Value
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Input
                  value={newKey}
                  onChange={(e) => setNewKey(e.target.value)}
                  placeholder="Key (string)"
                />
                <Input
                  value={newValue}
                  onChange={(e) => setNewValue(e.target.value)}
                  placeholder="Value"
                />
                <Button onClick={insert} className="w-full bg-green-500 hover:bg-green-600">
                  <Plus className="h-4 w-4 mr-2" />
                  Insert
                </Button>
              </CardContent>
            </Card>

            {/* Search Card */}
            <Card className="border-slate-200 dark:border-slate-800">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Search className="h-5 w-5 text-teal-500" />
                  Search Key
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Input
                  value={searchKey}
                  onChange={(e) => setSearchKey(e.target.value)}
                  placeholder="Enter key to search"
                />
                <Button onClick={search} className="w-full bg-teal-500 hover:bg-teal-600">
                  <Search className="h-4 w-4 mr-2" />
                  Search
                </Button>
              </CardContent>
            </Card>

            {/* Stats Card */}
            <Card className="border-slate-200 dark:border-slate-800">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Statistics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600 dark:text-slate-400">Table Size</span>
                  <Badge variant="outline">{TABLE_SIZE}</Badge>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600 dark:text-slate-400">Total Items</span>
                  <Badge variant="outline">{totalItems}</Badge>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600 dark:text-slate-400">Used Slots</span>
                  <Badge variant="outline">{usedSlots} / {TABLE_SIZE}</Badge>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600 dark:text-slate-400">Collisions</span>
                  <Badge className={collisions > 0 ? "bg-teal-500" : "bg-slate-500"}>
                    {collisions}
                  </Badge>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600 dark:text-slate-400">Load Factor</span>
                  <Badge variant="outline">{loadFactor}</Badge>
                </div>
              </CardContent>
            </Card>

            {/* Reset Button */}
            <Button onClick={reset} variant="outline" className="w-full">
              <RotateCcw className="h-4 w-4 mr-2" />
              Reset Table
            </Button>

            {/* Message Display */}
            {message && (
              <div className={`p-4 rounded-lg flex items-start gap-2 ${
                message.includes("not found") 
                  ? "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300"
                  : message.includes("Collision")
                    ? "bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300"
                    : "bg-slate-100 dark:bg-slate-900/30 text-slate-700 dark:text-slate-300"
              }`}>
                {message.includes("not found") ? (
                  <AlertCircle className="h-4 w-4 flex-shrink-0 mt-0.5" />
                ) : (
                  <Info className="h-4 w-4 flex-shrink-0 mt-0.5" />
                )}
                <span className="text-sm">{message}</span>
              </div>
            )}
          </div>

          {/* Hash Table Visualization */}
          <div className="lg:col-span-2">
            <Card className="border-slate-200 dark:border-slate-800 h-full">
              <CardHeader>
                <CardTitle>Hash Table Buckets</CardTitle>
                <CardDescription>Using chaining for collision resolution</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {hashTable.map((bucket, index) => (
                    <div
                      key={index}
                      className={`flex items-center gap-2 p-3 rounded-lg transition-all duration-300 ${
                        highlightedIndex === index
                          ? operation === "insert"
                            ? "bg-green-100 dark:bg-green-900/30 ring-2 ring-green-500"
                            : "bg-teal-100 dark:bg-teal-900/30 ring-2 ring-teal-500"
                          : "bg-slate-50 dark:bg-slate-800/50"
                      }`}
                    >
                      {/* Index */}
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold text-sm ${
                        highlightedIndex === index
                          ? "bg-teal-500 text-white"
                          : "bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300"
                      }`}>
                        {index}
                      </div>

                      {/* Arrow */}
                      <div className="text-slate-400">→</div>

                      {/* Bucket Contents */}
                      <div className="flex-1 flex flex-wrap gap-2">
                        {bucket.length === 0 ? (
                          <span className="text-slate-400 text-sm italic">empty</span>
                        ) : (
                          bucket.map((item, itemIndex) => (
                            <div
                              key={itemIndex}
                              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm transition-all ${
                                highlightedItem?.key === item.key
                                  ? "bg-teal-500 text-white ring-2 ring-teal-400"
                                  : "bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600"
                              }`}
                            >
                              <span className="font-medium">{item.key}</span>
                              <span className="text-slate-400">:</span>
                              <span>{item.value}</span>
                              <button
                                onClick={() => remove(item.key, index)}
                                className="ml-1 p-1 rounded hover:bg-red-100 dark:hover:bg-red-900/30 text-red-500"
                              >
                                <Trash2 className="h-3 w-3" />
                              </button>
                            </div>
                          ))
                        )}
                        {bucket.length > 1 && (
                          <Badge className="bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-300 text-xs">
                            Chained
                          </Badge>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Info Section */}
        <div className="mt-8 grid md:grid-cols-2 gap-6">
          <Card className="border-slate-200 dark:border-slate-800">
            <CardHeader>
              <CardTitle className="text-lg">Hash Function</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-slate-600 dark:text-slate-400">
                This visualizer uses a simple polynomial rolling hash:
              </p>
              <code className="block p-3 bg-slate-100 dark:bg-slate-800 rounded-lg text-sm font-mono">
                hash = Σ(char_code × position) % table_size
              </code>
              <p className="text-xs text-slate-500">
                Different hash functions have different collision rates. 
                A good hash function distributes keys uniformly across buckets.
              </p>
            </CardContent>
          </Card>

          <Card className="border-slate-200 dark:border-slate-800">
            <CardHeader>
              <CardTitle className="text-lg">Time Complexity</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">Insert (avg)</span>
                <Badge className="bg-green-500">O(1)</Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">Search (avg)</span>
                <Badge className="bg-green-500">O(1)</Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">Delete (avg)</span>
                <Badge className="bg-green-500">O(1)</Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">Worst case (all)</span>
                <Badge variant="outline">O(n)</Badge>
              </div>
              <p className="text-xs text-slate-500 mt-2">
                Worst case occurs when all keys hash to the same bucket.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
