import React from 'react';

const Navbar = () => {
  return (
    <nav className="bg-slate-900 text-white shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <h1 className="text-xl font-bold bg-gradient-to-r from-emerald-500 to-emerald-400 bg-clip-text text-transparent">LMS Dashboard</h1>
            </div>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <a href="#" className="hover:text-emerald-400 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300 relative group">
              Home
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-emerald-500 transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#" className="hover:text-emerald-400 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300 relative group">
              Courses
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-emerald-500 transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#" className="hover:text-emerald-400 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300 relative group">
              My Learning
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-emerald-500 transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#" className="hover:text-emerald-400 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300 relative group">
              Profile
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-emerald-500 transition-all duration-300 group-hover:w-full"></span>
            </a>
          </div>
          <div className="md:hidden flex items-center">
            <button className="text-white hover:text-emerald-400 focus:outline-none focus:text-emerald-400">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;