"use client"

import { useState } from "react"
import { Link } from "react-router-dom"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { 
  GraduationCap, BookOpen, Trophy, Star, ChevronRight, 
  CheckCircle2, Circle, Lock, Zap, BarChart3, Search, 
  Box, Layers, TreePine, GitGraph, Hash, Grid3X3,
  ArrowRight, Clock, Target
} from "lucide-react"

export default function LearnPage() {
  const [completedLessons, setCompletedLessons] = useState([
    "intro-arrays", "intro-sorting"
  ])

  const learningPaths = [
    {
      id: "fundamentals",
      title: "DSA Fundamentals",
      description: "Start here! Learn the basics of data structures and algorithms",
      icon: <BookOpen className="h-6 w-6" />,
      color: "orange",
      duration: "2-3 hours",
      lessons: [
        { id: "intro-arrays", title: "Introduction to Arrays", duration: "15 min", type: "lesson" },
        { id: "array-operations", title: "Array Operations", duration: "20 min", type: "lesson" },
        { id: "intro-sorting", title: "Why Sorting Matters", duration: "10 min", type: "lesson" },
        { id: "quiz-basics", title: "Quiz: Basics", duration: "5 min", type: "quiz" },
      ],
      link: "/data-structures/arrays"
    },
    {
      id: "sorting-mastery",
      title: "Sorting Algorithms",
      description: "Master all major sorting techniques from bubble to quick sort",
      icon: <BarChart3 className="h-6 w-6" />,
      color: "rose",
      duration: "3-4 hours",
      lessons: [
        { id: "bubble-sort", title: "Bubble Sort", duration: "20 min", type: "lesson" },
        { id: "selection-sort", title: "Selection Sort", duration: "20 min", type: "lesson" },
        { id: "insertion-sort", title: "Insertion Sort", duration: "20 min", type: "lesson" },
        { id: "merge-sort", title: "Merge Sort (Divide & Conquer)", duration: "30 min", type: "lesson" },
        { id: "quick-sort", title: "Quick Sort", duration: "30 min", type: "lesson" },
        { id: "sorting-comparison", title: "Comparing All Sorts", duration: "15 min", type: "practice" },
      ],
      link: "/algorithms/sorting"
    },
    {
      id: "searching",
      title: "Searching Algorithms",
      description: "Learn efficient ways to find elements in data",
      icon: <Search className="h-6 w-6" />,
      color: "pink",
      duration: "1-2 hours",
      lessons: [
        { id: "linear-search", title: "Linear Search", duration: "15 min", type: "lesson" },
        { id: "binary-search", title: "Binary Search", duration: "25 min", type: "lesson" },
        { id: "search-practice", title: "Search Practice", duration: "15 min", type: "practice" },
      ],
      link: "/algorithms/searching"
    },
    {
      id: "stacks-queues",
      title: "Stacks & Queues",
      description: "Understand LIFO and FIFO data structures",
      icon: <Layers className="h-6 w-6" />,
      color: "amber",
      duration: "2 hours",
      lessons: [
        { id: "stack-intro", title: "What is a Stack?", duration: "15 min", type: "lesson" },
        { id: "stack-operations", title: "Push, Pop, Peek", duration: "20 min", type: "lesson" },
        { id: "queue-intro", title: "What is a Queue?", duration: "15 min", type: "lesson" },
        { id: "queue-operations", title: "Enqueue & Dequeue", duration: "20 min", type: "lesson" },
      ],
      link: "/data-structures/stacks"
    },
    {
      id: "trees",
      title: "Trees & BST",
      description: "Explore hierarchical data structures and tree traversals",
      icon: <TreePine className="h-6 w-6" />,
      color: "orange",
      duration: "3 hours",
      lessons: [
        { id: "tree-intro", title: "Tree Fundamentals", duration: "20 min", type: "lesson" },
        { id: "bst-intro", title: "Binary Search Trees", duration: "25 min", type: "lesson" },
        { id: "tree-traversal", title: "Tree Traversals", duration: "30 min", type: "lesson" },
        { id: "tree-practice", title: "BST Practice", duration: "20 min", type: "practice" },
      ],
      link: "/data-structures/trees"
    },
    {
      id: "graphs",
      title: "Graphs & Traversals",
      description: "Master graph representations and BFS/DFS",
      icon: <GitGraph className="h-6 w-6" />,
      color: "rose",
      duration: "3-4 hours",
      lessons: [
        { id: "graph-intro", title: "Graph Basics", duration: "20 min", type: "lesson" },
        { id: "graph-rep", title: "Adjacency List vs Matrix", duration: "20 min", type: "lesson" },
        { id: "bfs", title: "Breadth-First Search", duration: "30 min", type: "lesson" },
        { id: "dfs", title: "Depth-First Search", duration: "30 min", type: "lesson" },
      ],
      link: "/data-structures/graphs"
    },
  ]

  const getProgressForPath = (path) => {
    const completed = path.lessons.filter(l => completedLessons.includes(l.id)).length
    return Math.round((completed / path.lessons.length) * 100)
  }

  const colorClasses = {
    orange: { bg: "bg-teal-100 dark:bg-teal-900/30", text: "text-teal-600 dark:text-teal-400", badge: "bg-teal-500" },
    rose: { bg: "bg-slate-100 dark:bg-slate-900/30", text: "text-slate-600 dark:text-slate-400", badge: "bg-slate-500" },
    pink: { bg: "bg-teal-100 dark:bg-teal-900/30", text: "text-teal-600 dark:text-teal-400", badge: "bg-teal-500" },
    amber: { bg: "bg-slate-100 dark:bg-slate-900/30", text: "text-slate-600 dark:text-slate-400", badge: "bg-slate-500" },
    green: { bg: "bg-teal-100 dark:bg-teal-900/30", text: "text-teal-600 dark:text-teal-400", badge: "bg-teal-500" },
    blue: { bg: "bg-teal-100 dark:bg-teal-900/30", text: "text-teal-600 dark:text-teal-400", badge: "bg-teal-500" },
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-950 dark:to-black py-8 mt-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <GraduationCap className="h-4 w-4" />
            Learning Paths
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Your DSA Journey
          </h1>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg">
            Follow structured learning paths to master data structures and algorithms. 
            Track your progress and build a strong foundation.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <Card className="border-slate-200 dark:border-slate-800 text-center">
            <CardContent className="pt-6">
              <Trophy className="h-8 w-8 text-teal-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-slate-900 dark:text-white">{completedLessons.length}</div>
              <div className="text-sm text-slate-500">Lessons Completed</div>
            </CardContent>
          </Card>
          <Card className="border-slate-200 dark:border-slate-800 text-center">
            <CardContent className="pt-6">
              <Target className="h-8 w-8 text-teal-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-slate-900 dark:text-white">6</div>
              <div className="text-sm text-slate-500">Learning Paths</div>
            </CardContent>
          </Card>
          <Card className="border-slate-200 dark:border-slate-800 text-center">
            <CardContent className="pt-6">
              <Star className="h-8 w-8 text-teal-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-slate-900 dark:text-white">0</div>
              <div className="text-sm text-slate-500">Badges Earned</div>
            </CardContent>
          </Card>
          <Card className="border-slate-200 dark:border-slate-800 text-center">
            <CardContent className="pt-6">
              <Zap className="h-8 w-8 text-teal-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-slate-900 dark:text-white">0</div>
              <div className="text-sm text-slate-500">Day Streak</div>
            </CardContent>
          </Card>
        </div>

        {/* Learning Paths Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {learningPaths.map((path) => {
            const progress = getProgressForPath(path)
            const colors = colorClasses[path.color]
            
            return (
              <Card 
                key={path.id} 
                className="border-slate-200 dark:border-slate-800 hover:shadow-xl hover:shadow-teal-500/10 transition-all duration-300 overflow-hidden group"
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className={`p-3 rounded-xl ${colors.bg} ${colors.text}`}>
                      {path.icon}
                    </div>
                    <div className="flex items-center gap-1 text-xs text-slate-500">
                      <Clock className="h-3 w-3" />
                      {path.duration}
                    </div>
                  </div>
                  <CardTitle className="text-lg text-slate-900 dark:text-white mt-3">
                    {path.title}
                  </CardTitle>
                  <CardDescription>{path.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Progress */}
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-500">Progress</span>
                      <span className={colors.text}>{progress}%</span>
                    </div>
                    <Progress value={progress} className="h-2" />
                  </div>
                  
                  {/* Lessons Preview */}
                  <div className="space-y-2">
                    {path.lessons.slice(0, 3).map((lesson, idx) => {
                      const isCompleted = completedLessons.includes(lesson.id)
                      return (
                        <div 
                          key={lesson.id}
                          className="flex items-center gap-2 text-sm"
                        >
                          {isCompleted ? (
                            <CheckCircle2 className="h-4 w-4 text-green-500 flex-shrink-0" />
                          ) : (
                            <Circle className="h-4 w-4 text-slate-300 dark:text-slate-600 flex-shrink-0" />
                          )}
                          <span className={isCompleted ? "text-slate-400 line-through" : "text-slate-600 dark:text-slate-400"}>
                            {lesson.title}
                          </span>
                          {lesson.type === "quiz" && (
                            <Badge variant="outline" className="text-xs">Quiz</Badge>
                          )}
                          {lesson.type === "practice" && (
                            <Badge variant="outline" className="text-xs">Practice</Badge>
                          )}
                        </div>
                      )
                    })}
                    {path.lessons.length > 3 && (
                      <div className="text-xs text-slate-400">
                        +{path.lessons.length - 3} more lessons
                      </div>
                    )}
                  </div>
                  
                  {/* Action Button */}
                  <Link to={path.link}>
                    <Button 
                      className={`w-full ${colors.badge} hover:opacity-90 text-white group-hover:translate-x-0`}
                    >
                      {progress > 0 ? "Continue Learning" : "Start Path"}
                      <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Recommended Section */}
        <Card className="mt-12 border-slate-200 dark:border-slate-800 bg-gradient-to-r from-teal-50 to-slate-50 dark:from-teal-900/20 dark:to-slate-900/20">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <Badge className="bg-teal-500 mb-4">Recommended for You</Badge>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                  Continue with Sorting Algorithms
                </h3>
                <p className="text-slate-600 dark:text-slate-400 max-w-md">
                  Based on your progress, we recommend diving into sorting next. 
                  Master bubble, selection, and quick sort with interactive visualizations.
                </p>
              </div>
              <Link to="/algorithms/sorting">
                <Button size="lg" className="bg-teal-500 hover:bg-teal-600">
                  Start Now
                  <ChevronRight className="h-5 w-5 ml-1" />
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
