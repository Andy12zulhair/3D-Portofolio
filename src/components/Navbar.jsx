import React from 'react';

const Navbar = () => {
  return (
    <header className="fixed top-4 left-0 right-0 z-[100] flex justify-center py-4 px-4 lg:px-0">
      <nav className="flex justify-between items-center bg-zinc-900/50 backdrop-blur-lg border border-white/10 rounded-full px-5 py-3 lg:px-8 lg:py-4 w-full max-w-5xl shadow-lg shadow-purple-500/10">
        <a href="/" className="text-white text-lg font-bold cursor-pointer hover:text-gray-300 transition-colors">
          Andi Zulhair
        </a>

        <div className="flex flex-1 justify-center gap-8 max-md:hidden">
          {['Work', 'Skills', 'Experience', 'Projects'].map((nav) => (
            <a key={nav} href={`#${nav.toLowerCase()}`} className="text-sm font-medium cursor-pointer text-gray-400 hover:text-white transition-all">
              {nav}
            </a>
          ))}
        </div>

        <div className="flex items-baseline gap-7 max-sm:justify-end max-sm:flex-1">
          <a
            href="https://wa.me/6282152173510"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2 rounded-full bg-white text-black text-sm font-semibold hover:bg-gray-200 transition-all shadow-md shadow-white/10"
          >
            Contact me
          </a>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
