import { Routes, Route } from 'react-router-dom'
import './App.css'
import Home from './components/pages/Home.jsx'
import Favorites from './components/pages/favorites.jsx'
import Navbar from './components/navbar.jsx'

function App() {
  return (
    <div className="min-h-screen bg-gray-900">
      <Navbar />
      <main className="flex flex-col flex-1 px-8 py-6 max-w-7xl mx-auto w-full">
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/favorites' element={<Favorites />} />
        </Routes>
      </main>
    </div>
  ) 
}

export default App
