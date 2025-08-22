import { useState } from "react";
import { motion } from "framer-motion";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white">
      {/* Navbar */}
      <header className="bg-black/30 backdrop-blur-md shadow-md fixed top-0 w-full z-10">
        <nav className="container mx-auto flex justify-between items-center py-4 px-6">
          <h1 className="text-2xl font-bold">⚡ MySite</h1>
          <ul className="flex gap-6 text-lg font-medium">
            <li className="hover:text-yellow-300 cursor-pointer">Home</li>
            <li className="hover:text-yellow-300 cursor-pointer">About</li>
            <li className="hover:text-yellow-300 cursor-pointer">Contact</li>
          </ul>
        </nav>
      </header>

      {/* Body */}
      <main className="flex-1 flex flex-col items-center justify-center text-center px-6 pt-20">
        <motion.h2
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl font-extrabold mb-6"
        >
          🚀 Welcome to My Page
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-lg max-w-xl mb-6"
        >
          This is a simple React + Tailwind page with animations using Framer
          Motion. The navbar stays on top, and you also get a footer below.
        </motion.p>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setCount(count + 1)}
          className="px-6 py-3 rounded-full bg-yellow-400 text-black font-semibold shadow-lg hover:bg-yellow-300 transition"
        >
          Clicked {count} times
        </motion.button>
      </main>

      {/* Footer */}
      <footer className="bg-black/40 backdrop-blur-md text-center py-4">
        <p className="text-sm">
          © {new Date().getFullYear()} MySite | Made with ❤️ using React + Tailwind
        </p>
      </footer>
    </div>
  );
}

export default App;
