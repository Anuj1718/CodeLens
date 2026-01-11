import AlgorithmRace from "./algorithm-race"
import { Swords } from "lucide-react"

export default function race() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-teal-50/20 to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 py-8 mt-10">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-center gap-3 mb-8">
          <Swords className="h-8 w-8 text-teal-500" />
          <h1 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-teal-600 via-teal-500 to-slate-600">
            Code Arena
          </h1>
        </div>
        <p className="text-center text-slate-600 dark:text-slate-400 mb-8 max-w-2xl mx-auto">
          Watch algorithms compete head-to-head! Select different sorting algorithms and see which one finishes first.
        </p>
        <AlgorithmRace />
      </div>
    </div>
  )
}

