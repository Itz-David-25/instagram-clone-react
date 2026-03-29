
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import ViweStory from './ViewStory.jsx'
import Profile from './Profile.jsx'

const router = createBrowserRouter(
  [
  {
    path: '/',
    element: <App />
  },
  {
    path: 'story/:id/:tot',
    element: <ViweStory />
  },
  {
    path: '/profile',
    element: <Profile />
  }
]
)

createRoot(document.getElementById('root')).render(
 
    <RouterProvider router={router} />
 
)

//<i className="bi bi-instagram"></i>