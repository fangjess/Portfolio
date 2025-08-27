import React from "react";

export default function Navbar() {
    return (
      <nav className="fixed top-0 inset-x-0 z-50 bg-white/90 backdrop-blur shadow">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="#title" className="flex items-center gap-2">
            {/*logo goes here*/}
            <span className="font-bold text-blue-600">Jessica Fang</span>
          </a>
  
          <ul className="flex items-center gap-8 text-gray-700 font-medium">
            <li><a href="#about" className="hover:text-blue-600">About Me</a></li>
            <li><a href="#projects" className="hover:text-blue-600">Projects</a></li>
            <li><a href="#contact" className="hover:text-blue-600">Contact</a></li>
          </ul>
  
        </div>
      </nav>
    );
  }
  
