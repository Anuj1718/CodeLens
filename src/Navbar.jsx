import { Link, useLocation } from "react-router";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Menu, X, ChevronDown, Zap, BarChart3, Search, Network, GitBranch, Info, Sun, Moon, Box, Layers, Database, ListTree, Cpu, Binary, Hash, TreePine, GitGraph, Grid3X3, Gamepad2, BookOpen, GraduationCap } from "lucide-react";
import { Toaster, toast } from "sonner";
import { ThemeProvider } from "./context/theme";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "dark");
  const location = useLocation();
  
  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };
  
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const showComingSoonToast = () => {
    toast.success("Coming Soon!", {
      icon: <Info className="h-5 w-5 text-teal-500" />,
      duration: 2500,
      style: {
        borderRadius: "12px",
        border: "1px solid rgba(20, 184, 166, 0.5)",
        background: "white",
        boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
        padding: "12px",
        fontWeight: "500",
      },
    });
  };

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
  };

  useEffect(() => {
    document.documentElement.classList.remove("dark", "light");
    document.documentElement.classList.add(theme);
  }, [theme]);

  return (
    <>
      <ThemeProvider value={{ themeMode: theme, darkTheme: () => setTheme("dark"), lightTheme: () => setTheme("light") }}>
        <Toaster position="top-center" richColors closeButton />

        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 dark:bg-slate-950/95 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="max-w-screen-xl mx-auto px-4">
            <div className="flex items-center justify-between h-16">
              {/* Logo */}
              <div className="flex items-center">
                <Link to="/" className="flex items-center space-x-2 group">
                  <div className="relative">
                    <Cpu className="h-8 w-8 text-teal-500 group-hover:scale-110 transition-transform" />
                    <Binary className="h-4 w-4 text-teal-400 absolute -top-1 -right-1 animate-pulse" />
                  </div>
                  <span className="text-2xl font-black tracking-tight text-slate-800 dark:text-white">
                    CodeLens
                  </span>
                </Link>
              </div>

              {/* Desktop Navigation */}
              <div className="hidden md:flex items-center space-x-4">
                <Link
                  to="/race"
                  className="text-slate-700 dark:text-white hover:text-teal-600 dark:hover:text-teal-400 px-3 py-2 rounded-md text-sm font-medium flex items-center"
                >
                  <Zap className="h-4 w-4 mr-1 text-teal-500" />
                  Algo Battle
                </Link>

                <Link
                  to="/playground"
                  className="text-slate-700 dark:text-white hover:text-teal-600 dark:hover:text-teal-400 px-3 py-2 rounded-md text-sm font-medium flex items-center"
                >
                  <Gamepad2 className="h-4 w-4 mr-1 text-teal-500" />
                  Playground
                </Link>

                <Link
                  to="/learn"
                  className="text-slate-700 dark:text-white hover:text-teal-600 dark:hover:text-teal-400 px-3 py-2 rounded-md text-sm font-medium flex items-center"
                >
                  <GraduationCap className="h-4 w-4 mr-1 text-teal-500" />
                  Learn
                </Link>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="text-slate-700 dark:text-white flex items-center hover:text-teal-600 dark:hover:text-teal-400">
                      Algorithms
                      <ChevronDown className="h-4 w-4 ml-1" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg shadow-md">
                    <DropdownMenuItem>
                      <Link to="/algorithms/sorting" className="flex items-center w-full">
                        <BarChart3 className="h-4 w-4 mr-2 text-teal-500" />
                        Sorting
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Link to="/algorithms/searching" className="flex items-center w-full">
                        <Search className="h-4 w-4 mr-2 text-teal-500" />
                        Searching
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={showComingSoonToast}>
                      <span className="flex items-center w-full cursor-pointer">
                        <Network className="h-4 w-4 mr-2 text-slate-400" />
                        Graph
                      </span>
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={showComingSoonToast}>
                      <span className="flex items-center w-full cursor-pointer">
                        <GitBranch className="h-4 w-4 mr-2 text-slate-400" />
                        Dynamic Programming
                      </span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      className="text-slate-700 dark:text-white hover:text-teal-600 dark:hover:text-teal-400 px-3 py-2 rounded-md text-sm font-medium flex items-center"
                    >
                      Data Structures
                      <ChevronDown className="h-4 w-4 ml-1" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700">
                    <DropdownMenuItem className="text-slate-700 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800 focus:bg-slate-100 dark:focus:bg-slate-800 cursor-pointer">
                      <Link to="/data-structures/arrays" className="flex items-center w-full">
                        <Box className="h-4 w-4 mr-2 text-teal-500" />
                        Arrays
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-slate-700 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800 focus:bg-slate-100 dark:focus:bg-slate-800 cursor-pointer">
                      <Link to="/data-structures/stacks" className="flex items-center w-full">
                        <Layers className="h-4 w-4 mr-2 text-teal-500" />
                        Stacks
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-slate-700 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800 focus:bg-slate-100 dark:focus:bg-slate-800 cursor-pointer">
                      <Link to="/data-structures/queues" className="flex items-center w-full">
                        <Database className="h-4 w-4 mr-2 text-teal-500" />
                        Queues
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-slate-700 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800 focus:bg-slate-100 dark:focus:bg-slate-800 cursor-pointer">
                      <Link to="/data-structures/linked-lists" className="flex items-center w-full">
                        <ListTree className="h-4 w-4 mr-2 text-teal-500" />
                        Linked Lists
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-slate-700 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800 focus:bg-slate-100 dark:focus:bg-slate-800 cursor-pointer">
                      <Link to="/data-structures/trees" className="flex items-center w-full">
                        <TreePine className="h-4 w-4 mr-2 text-teal-500" />
                        Trees
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-slate-700 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800 focus:bg-slate-100 dark:focus:bg-slate-800 cursor-pointer">
                      <Link to="/data-structures/graphs" className="flex items-center w-full">
                        <GitGraph className="h-4 w-4 mr-2 text-teal-500" />
                        Graphs
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-slate-700 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800 focus:bg-slate-100 dark:focus:bg-slate-800 cursor-pointer">
                      <Link to="/data-structures/hash-tables" className="flex items-center w-full">
                        <Hash className="h-4 w-4 mr-2 text-teal-500" />
                        Hash Tables
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-slate-700 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800 focus:bg-slate-100 dark:focus:bg-slate-800 cursor-pointer">
                      <Link to="/data-structures/heaps" className="flex items-center w-full">
                        <Grid3X3 className="h-4 w-4 mr-2 text-teal-500" />
                        Heaps
                      </Link>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>

                <Link
                  to="/about"
                  className="text-slate-700 dark:text-white hover:text-teal-600 dark:hover:text-teal-400 px-3 py-2 rounded-md text-sm font-medium"
                >
                  About
                </Link>

                <Button
                  variant="outline"
                  size="icon"
                  onClick={toggleTheme}
                  className="ml-2 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800 hover:border-teal-300"
                >
                  {theme === "dark" ? <Sun className="h-[1.2rem] w-[1.2rem]" /> : <Moon className="h-[1.2rem] w-[1.2rem]" />}
                  <span className="sr-only">Toggle theme</span>
                </Button>
              </div>

              {/* Mobile Menu Button */}
              <div className="md:hidden flex items-center">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={toggleTheme}
                  className="border-slate-200 mr-2 dark:border-slate-700 text-slate-700 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  {theme === "dark" ? <Sun className="h-[1.2rem] w-[1.2rem]" /> : <Moon className="h-[1.2rem] w-[1.2rem]" />}
                  <span className="sr-only">Toggle theme</span>
                </Button>
                <button
                  onClick={toggleMenu}
                  className="text-slate-700 dark:text-white hover:text-teal-600 dark:hover:text-teal-400 focus:outline-none"
                >
                  {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Menu */}
          {isOpen && (
            <div className="md:hidden bg-white dark:bg-slate-900 shadow-lg border-t border-slate-200 dark:border-slate-800">
              <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                <Link
                  to="/race"
                  className="text-slate-700 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800 block px-3 py-2 rounded-md text-base font-medium"
                  onClick={() => setIsOpen(false)}
                >
                  <div className="flex items-center">
                    <Zap className="h-5 w-5 mr-2 text-teal-500" />
                    Algo Battle
                  </div>
                </Link>

                <Link
                  to="/playground"
                  className="text-slate-700 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800 block px-3 py-2 rounded-md text-base font-medium"
                  onClick={() => setIsOpen(false)}
                >
                  <div className="flex items-center">
                    <Gamepad2 className="h-5 w-5 mr-2 text-teal-500" />
                    Playground
                  </div>
                </Link>

                <Link
                  to="/learn"
                  className="text-slate-700 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800 block px-3 py-2 rounded-md text-base font-medium"
                  onClick={() => setIsOpen(false)}
                >
                  <div className="flex items-center">
                    <GraduationCap className="h-5 w-5 mr-2 text-teal-500" />
                    Learn
                  </div>
                </Link>

                {/* Algorithms Section - Mobile */}
                <div className="text-slate-700 dark:text-white px-3 py-2 font-medium">
                  <div className="flex items-center mb-2">
                    <BarChart3 className="h-5 w-5 mr-2 text-teal-500" />
                    Algorithms
                  </div>
                  <div className="pl-7 space-y-1">
                    <Link
                      to="/algorithms/sorting"
                      className="text-slate-700 flex items-center dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800 px-3 py-2 rounded-md text-sm"
                      onClick={() => setIsOpen(false)}
                    >
                      <BarChart3 className="h-4 w-4 mr-2 text-teal-500" />
                      Sorting
                    </Link>
                    <Link
                      to="/algorithms/searching"
                      className="text-slate-700 flex items-center dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800 px-3 py-2 rounded-md text-sm"
                      onClick={() => setIsOpen(false)}
                    >
                      <Search className="h-4 w-4 mr-2 text-teal-500" />
                      Searching
                    </Link>
                    <Link
                      to="/"
                      className="text-slate-700 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center px-3 py-2 rounded-md text-sm"
                      onClick={() => showComingSoonToast()}
                    >
                      <Network className="h-4 w-4 mr-2 text-teal-500" />
                      Graph
                    </Link>
                    <Link
                      to="/"
                      className="text-slate-700 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center px-3 py-2 rounded-md text-sm"
                      onClick={() => showComingSoonToast()}
                    >
                      <GitBranch className="h-4 w-4 mr-2 text-slate-500" />
                      Dynamic Programming
                    </Link>
                  </div>
                </div>

                {/* Data Structures Section - Mobile */}
                <div className="text-slate-700 dark:text-white px-3 py-2 font-medium">
                  <div className="flex items-center mb-2">
                    <Database className="h-5 w-5 mr-2 text-teal-500" />
                    Data Structures
                  </div>
                  <div className="pl-7 space-y-1">
                    <Link
                      to="/data-structures/arrays"
                      className="text-slate-700 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center px-3 py-2 rounded-md text-sm"
                      onClick={() => setIsOpen(false)}
                    >
                      <Box className="h-4 w-4 mr-2 text-teal-500" />
                      Arrays
                    </Link>
                    <Link
                      to="/data-structures/stacks"
                      className="text-slate-700 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center px-3 py-2 rounded-md text-sm"
                      onClick={() => setIsOpen(false)}
                    >
                      <Layers className="h-4 w-4 mr-2 text-teal-500" />
                      Stacks
                    </Link>
                    <Link
                      to="/data-structures/queues"
                      className="text-slate-700 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center px-3 py-2 rounded-md text-sm"
                      onClick={() => setIsOpen(false)}
                    >
                      <Database className="h-4 w-4 mr-2 text-teal-500" />
                      Queues
                    </Link>
                    <Link
                      to="/data-structures/linked-lists"
                      className="text-slate-700 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center px-3 py-2 rounded-md text-sm"
                      onClick={() => setIsOpen(false)}
                    >
                      <ListTree className="h-4 w-4 mr-2 text-slate-500" />
                      Linked Lists
                    </Link>
                    <Link
                      to="/data-structures/trees"
                      className="text-slate-700 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center px-3 py-2 rounded-md text-sm"
                      onClick={() => setIsOpen(false)}
                    >
                      <TreePine className="h-4 w-4 mr-2 text-teal-500" />
                      Trees
                    </Link>
                    <Link
                      to="/data-structures/graphs"
                      className="text-slate-700 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center px-3 py-2 rounded-md text-sm"
                      onClick={() => setIsOpen(false)}
                    >
                      <GitGraph className="h-4 w-4 mr-2 text-teal-500" />
                      Graphs
                    </Link>
                    <Link
                      to="/data-structures/hash-tables"
                      className="text-slate-700 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center px-3 py-2 rounded-md text-sm"
                      onClick={() => setIsOpen(false)}
                    >
                      <Hash className="h-4 w-4 mr-2 text-teal-500" />
                      Hash Tables
                    </Link>
                    <Link
                      to="/data-structures/heaps"
                      className="text-slate-700 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center px-3 py-2 rounded-md text-sm"
                      onClick={() => setIsOpen(false)}
                    >
                      <Grid3X3 className="h-4 w-4 mr-2 text-teal-500" />
                      Heaps
                    </Link>
                  </div>
                </div>

                <Link
                  to="/about"
                  className="text-slate-700 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800 block px-3 py-2 rounded-md text-base font-medium"
                  onClick={() => setIsOpen(false)}
                >
                  About
                </Link>
              </div>
            </div>
          )}
        </nav>
      </ThemeProvider>
    </>
  );
}
