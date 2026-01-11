import { StrictMode } from 'react'
import { RouterProvider } from "react-router";
import { createRoot } from 'react-dom/client'
import './index.css'
import Layout from './Layout.jsx'
import Home from './pages/Home.jsx';
import Searching from './pages/Searching.jsx';
import {
  createBrowserRouter
} from "react-router";

import About from './pages/About.jsx';
import {
  ArraysPage,
  StacksPage,
  QueuesPage,
  LinkedListsPage,
  TreesPage,
  GraphsPage,
  HashTablesPage,
  HeapsPage
} from './pages/data-structures';
import Sorting from './pages/Sorting.jsx';
import Race from './pages/race/Race.jsx';
import Playground from './pages/Playground.jsx';
import Learn from './pages/Learn.jsx';
// const router = createBrowserRouter(
//   createRoutesFromElements(
//     <Route path='/' element={<Layout/>}>
//       <Route path='' element={<Home/>}/>
//       <Route path='race' element={<Race/>}/>
//       <Route path='algorithms/searching' element={<Searching/>}/>
//       <Route path='algorithms/sorting' element={<Sorting/>}/>
//       <Route path='about' element={<About/>}/>
//     </Route>
//   )
// )


let router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { path: "", element: <Home /> },
      { path: "about", element: <About /> },
      { path: "algorithms/searching", element: <Searching /> },
      { path: "algorithms/sorting", element: <Sorting /> },
      { path: "race", element: <Race /> },
      { path: "playground", element: <Playground /> },
      { path: "learn", element: <Learn /> },
      { path: "data-structures/arrays", element: <ArraysPage /> },
      { path: "data-structures/queues", element: <QueuesPage /> },
      { path: "data-structures/stacks", element: <StacksPage /> },
      { path: "data-structures/linked-lists", element: <LinkedListsPage /> },
      { path: "data-structures/trees", element: <TreesPage /> },
      { path: "data-structures/graphs", element: <GraphsPage /> },
      { path: "data-structures/hash-tables", element: <HashTablesPage /> },
      { path: "data-structures/heaps", element: <HeapsPage /> }
    ],
  },
]);
createRoot(document.getElementById('root')).render(

  <StrictMode>


<RouterProvider router={router} />


  </StrictMode>,

)
