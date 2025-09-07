import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
// import EntryPage from './Pages/EntryPage/EntryPage.tsx'

// const router = createBrowserRouter([
//   {path:'/', element:<App/>},
//   {path:'/entrypage', element:<EntryPage/>},
//   {path:'/dashboard', element: <Dashboard/>},
//   {path:'*', element: <NotFoundPage/>},
//   {path:'/dashboard/:id', element: <DashboardItems/>}
// ]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
