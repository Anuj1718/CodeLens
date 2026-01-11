import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Trophy, Swords, BarChart3, Zap, Code2, Rocket, Users, Target, Github, Linkedin, Twitter, Instagram, Mail, Heart, CheckCircle2, Clock } from "lucide-react";

const About = () => {
  return (
    <section className="max-w-4xl mx-auto px-6 py-16">
      {/* Header Section */}
      <Card className="bg-gradient-to-r from-teal-500 via-emerald-500 to-teal-600 shadow-xl text-white overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent" />
        <CardHeader className="relative">
          <div className="flex items-center justify-center gap-3 mb-2">
            <Trophy className="h-10 w-10" />
            <CardTitle className="text-4xl font-bold text-center">
              About CodeLens
            </CardTitle>
          </div>
        </CardHeader>
        <CardContent className="relative">
          <p className="text-lg text-center leading-relaxed">
            CodeLens is a modern, interactive platform designed to transform how you learn 
            Data Structures and Algorithms. Watch algorithms compete head-to-head, visualize 
            complex operations in real-time, and master DSA through hands-on experience.
          </p>
        </CardContent>
      </Card>

      <Separator className="my-10" />

      {/* What Makes Us Different */}
      <div className="mb-10">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
          <Zap className="h-6 w-6 text-teal-500" />
          What Makes CodeLens Different
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card className="shadow-md border-l-4 border-teal-500 hover:shadow-lg transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-start gap-3">
                <Swords className="h-6 w-6 text-teal-500 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-slate-900 dark:text-white">Code Arena</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Race algorithms against each other and see performance differences in real-time</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="shadow-md border-l-4 border-emerald-500 hover:shadow-lg transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-start gap-3">
                <BarChart3 className="h-6 w-6 text-teal-500 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-slate-900 dark:text-white">Visual Learning</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Step-by-step animations that make complex algorithms easy to understand</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="shadow-md border-l-4 border-teal-500 hover:shadow-lg transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-start gap-3">
                <Code2 className="h-6 w-6 text-teal-500 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-slate-900 dark:text-white">Interactive Controls</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Play, pause, adjust speed, and control every aspect of the visualization</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="shadow-md border-l-4 border-teal-500 hover:shadow-lg transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-start gap-3">
                <Target className="h-6 w-6 text-teal-500 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-slate-900 dark:text-white">Complexity Analysis</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Understand Big-O notation with practical visual comparisons</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Features Section */}
      <Card className="shadow-md mb-10">
        <CardHeader>
          <CardTitle className="text-2xl text-teal-600 dark:text-teal-400 flex items-center gap-2">
            <CheckCircle2 className="h-6 w-6" />
            Implemented Features
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3 text-slate-700 dark:text-slate-300">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-teal-500" />
              Sorting algorithms: Bubble, Selection, Insertion, Merge, Quick Sort
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-teal-500" />
              Searching algorithms: Linear Search, Binary Search
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-teal-500" />
              Data Structures: Arrays, Stacks, Queues, Linked Lists
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-teal-500" />
              Code Arena: Race multiple algorithms side-by-side
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-teal-500" />
              Dark mode support with smooth transitions
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-teal-500" />
              Responsive design for all devices
            </li>
          </ul>
        </CardContent>
      </Card>

      {/* Roadmap */}
      <Card className="shadow-md border-l-4 border-teal-500 mb-10">
        <CardHeader>
          <CardTitle className="text-xl text-teal-600 dark:text-teal-400 flex items-center gap-2">
            <Rocket className="h-5 w-5" />
            Roadmap & Future Features
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-slate-700 dark:text-slate-300">
            <li className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-slate-400" />
              Graph algorithms: BFS, DFS, Dijkstra's, Prim's
            </li>
            <li className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-slate-400" />
              Dynamic Programming visualizations
            </li>
            <li className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-slate-400" />
              Tree structures: Binary Trees, AVL, Red-Black Trees
            </li>
            <li className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-slate-400" />
              Hash table visualization with collision handling
            </li>
            <li className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-slate-400" />
              Custom input for user-defined arrays
            </li>
            <li className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-slate-400" />
              Challenge mode with puzzles
            </li>
          </ul>
        </CardContent>
      </Card>

      <Separator className="my-10" />

      {/* Developer Info */}
      <Card className="shadow-lg bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-900">
        <CardHeader>
          <CardTitle className="text-2xl text-slate-900 dark:text-white flex items-center justify-center gap-2">
            <Users className="h-6 w-6 text-teal-500" />
            Meet the Developer
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center">
          <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-r from-teal-500 to-emerald-500 flex items-center justify-center text-white text-3xl font-bold shadow-lg">
            AD
          </div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Anuj Dhole</h3>
          <p className="text-sm text-teal-600 dark:text-teal-400 mb-4">Software Engineer & DSA Enthusiast</p>
          <p className="text-slate-600 dark:text-slate-300 max-w-md mx-auto mb-6 leading-relaxed">
            I'm passionate about making complex concepts accessible through visual learning. 
            AlgoArena is my way of helping fellow developers master algorithms in an engaging, 
            interactive way. When I'm not coding, you'll find me exploring new technologies 
            and contributing to open-source projects.
          </p>

          <div className="flex justify-center gap-3">
            <Button variant="outline" size="icon" asChild className="hover:bg-teal-50 hover:border-teal-300 dark:hover:bg-slate-800">
              <a href="https://github.com/Anuj1718" target="_blank">
                <Github className="h-5 w-5" />
              </a>
            </Button>
            <Button variant="outline" size="icon" asChild className="hover:bg-teal-50 hover:border-teal-300 dark:hover:bg-slate-800">
              <a href="https://www.linkedin.com/in/danuj1718/" target="_blank">
                <Linkedin className="h-5 w-5 text-blue-600" />
              </a>
            </Button>
            <Button variant="outline" size="icon" asChild className="hover:bg-teal-50 hover:border-teal-300 dark:hover:bg-slate-800">
              <a href="https://x.com/anujbtw" target="_blank">
                <Twitter className="h-5 w-5" />
              </a>
            </Button>
            <Button variant="outline" size="icon" asChild className="hover:bg-teal-50 hover:border-teal-300 dark:hover:bg-slate-800">
              <a href="https://www.instagram.com/an_xjj" target="_blank">
                <Instagram className="h-5 w-5 text-teal-500" />
              </a>
            </Button>
            <Button variant="outline" size="icon" asChild className="hover:bg-teal-50 hover:border-teal-300 dark:hover:bg-slate-800">
              <a href="mailto:anujdhole17@gmail.com">
                <Mail className="h-5 w-5 text-teal-600" />
              </a>
            </Button>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
export default About;