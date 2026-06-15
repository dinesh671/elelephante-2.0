import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter,RouterProvider } from 'react-router'
import './index.css'
import App from './App.tsx'
import Home from './Pages/Home.tsx'
import Shop from './Pages/Shop.tsx'
import About from './Pages/About.tsx'
import Contact from './Pages/Contact.tsx'



const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {index: true, element: <Home />},
      {path: "shop", element: <Shop/> },
      {path: "about", element: <About/>},
      {path: "story", element: <About/>},
      {path: "contact", element: <Contact/>},
      {path: "*", element: <div>404 Not Found</div>}
    ],
  },
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
    {/* <App /> */}
  </StrictMode>,
)
