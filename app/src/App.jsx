import { useState } from 'react'
import './css/App.css'
import Navbar from "./components/Navbar";

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      {/* Navbar at the top */}
      <Navbar />

      {/* Sections that navbar links will scroll to */}
      <section id="home" className="h-screen flex items-center justify-center bg-gray-100">
        <h1 className="text-4xl font-bold">Welcome to Jessica's Portfolio</h1>
      </section>

      <section id="about" className="h-screen flex items-center justify-center bg-gray-200">
        <h2 className="text-3xl font-semibold">About Me</h2>
      </section>

      <section id="projects" className="h-screen flex items-center justify-center bg-gray-300">
        <h2 className="text-3xl font-semibold">Projects</h2>
      </section>

      <section id="contact" className="h-screen flex items-center justify-center bg-gray-400">
        <h2 className="text-3xl font-semibold">Contact</h2>
      </section>
    </div>
  )
}

export default App
