import React, { useState } from 'react';
import Navbar from '../../Components/Navbar';
import '../../styles/modernUI.css';

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const banners = [
    { alt: '1', src: '' },
    { alt: '2', src: '' },
    { alt: '3', src: '' },
    { alt: '4', src: '' }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % banners.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-gray-900">
      <Navbar />
      {/* Carousel */}
      <div className="relative w-full h-64 md:h-80 lg:h-96 overflow-hidden fade-in">
        <div
          className="carousel-container flex h-full"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {banners.map((banner, index) => (
            <img
              key={index}
              src={banner.src}
              alt={banner.alt}
              className="w-full h-full object-cover flex-shrink-0"
            />
          ))}
        </div>
        <button
          onClick={prevSlide}
          className="absolute left-2 md:left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 text-gray-800 p-2 md:p-3 rounded-full hover:bg-opacity-100 hover:scale-110 transition-all duration-300 shadow-lg"
        >
          &#10094;
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-2 md:right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 text-gray-800 p-2 md:p-3 rounded-full hover:bg-opacity-100 hover:scale-110 transition-all duration-300 shadow-lg"
        >
          &#10095;
        </button>
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {banners.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentSlide ? 'bg-emerald-500 scale-125' : 'bg-gray-400 hover:bg-gray-300'}`}
            ></button>
          ))}
        </div>
      </div>
      <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 fade-in">
        <div className="mb-8 text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white bg-gradient-to-r from-emerald-500 to-emerald-400 bg-clip-text text-transparent">Welcome to Your LMS Dashboard</h1>
          <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">Track your learning progress and explore new courses with our modern, intuitive platform.</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <div className="bg-gray-800 hover-scale overflow-hidden shadow-lg rounded-xl p-6 glass-effect">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-md">
                  <span className="text-white text-lg font-bold">📚</span>
                </div>
              </div>
              <div className="ml-6">
                <dl>
                  <dt className="text-sm font-medium text-gray-400 uppercase tracking-wide">Enrolled Courses</dt>
                  <dd className="text-3xl font-bold text-white">12</dd>
                </dl>
              </div>
            </div>
          </div>

          <div className="bg-gray-800 hover-scale overflow-hidden shadow-lg rounded-xl p-6 glass-effect">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-md">
                  <span className="text-white text-lg font-bold">✅</span>
                </div>
              </div>
              <div className="ml-6">
                <dl>
                  <dt className="text-sm font-medium text-gray-400 uppercase tracking-wide">Completed Courses</dt>
                  <dd className="text-3xl font-bold text-white">8</dd>
                </dl>
              </div>
            </div>
          </div>

          <div className="bg-white hover-scale overflow-hidden shadow-lg rounded-xl p-6 glass-effect sm:col-span-2 lg:col-span-1">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-md">
                  <span className="text-white text-lg font-bold">📈</span>
                </div>
              </div>
              <div className="ml-6">
                <dl>
                  <dt className="text-sm font-medium text-gray-400 uppercase tracking-wide">Overall Progress</dt>
                  <dd className="text-3xl font-bold text-white">67%</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Courses */}
        <div className="bg-gray-800 hover-scale shadow-xl rounded-xl mb-8 glass-effect">
          <div className="px-6 py-8 sm:px-8">
            <h3 className="text-2xl font-bold text-white mb-6">Recent Courses</h3>
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-6 border border-gray-700 rounded-xl hover:shadow-md transition-shadow duration-300">
                <div className="mb-4 sm:mb-0">
                  <h4 className="text-lg font-semibold text-white">Introduction to React</h4>
                  <p className="text-sm text-gray-400 mt-1">Progress: 80%</p>
                </div>
                <div className="w-full sm:w-32 bg-gray-700 rounded-full h-3">
                  <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 h-3 rounded-full transition-all duration-500" style={{ width: '80%' }}></div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-6 border border-gray-700 rounded-xl hover:shadow-md transition-shadow duration-300">
                <div className="mb-4 sm:mb-0">
                  <h4 className="text-lg font-semibold text-white">Advanced JavaScript</h4>
                  <p className="text-sm text-gray-400 mt-1">Progress: 45%</p>
                </div>
                <div className="w-full sm:w-32 bg-gray-700 rounded-full h-3">
                  <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 h-3 rounded-full transition-all duration-500" style={{ width: '45%' }}></div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-6 border border-gray-700 rounded-xl hover:shadow-md transition-shadow duration-300">
                <div className="mb-4 sm:mb-0">
                  <h4 className="text-lg font-semibold text-white">CSS Fundamentals</h4>
                  <p className="text-sm text-gray-400 mt-1">Progress: 100%</p>
                </div>
                <div className="w-full sm:w-32 bg-gray-700 rounded-full h-3">
                  <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 h-3 rounded-full transition-all duration-500" style={{ width: '100%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Featured Courses */}
        <div className="bg-gray-800 hover-scale shadow-xl rounded-xl glass-effect">
          <div className="px-6 py-8 sm:px-8">
            <h3 className="text-2xl font-bold text-white mb-6">Featured Courses</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              <div className="hover-scale border border-gray-700 rounded-xl p-6 hover:shadow-lg transition-all duration-300 bg-gradient-to-br from-gray-800 to-gray-900">
                <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center mb-4 shadow-md">
                  <span className="text-white text-2xl">⚛️</span>
                </div>
                <h4 className="text-xl font-semibold text-white mb-2">Node.js Backend Development</h4>
                <p className="text-gray-300 mb-4 leading-relaxed">Learn to build scalable backend applications with Node.js and modern web technologies.</p>
                <button className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 text-white py-3 px-6 rounded-lg font-medium hover:from-emerald-600 hover:to-emerald-700 transition-all duration-300 transform hover:scale-105 shadow-md">
                  Enroll Now
                </button>
              </div>
              <div className="hover-scale border border-gray-700 rounded-xl p-6 hover:shadow-lg transition-all duration-300 bg-gradient-to-br from-gray-800 to-gray-900">
                <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center mb-4 shadow-md">
                  <span className="text-white text-2xl">🐍</span>
                </div>
                <h4 className="text-xl font-semibold text-white mb-2">Python for Data Science</h4>
                <p className="text-gray-300 mb-4 leading-relaxed">Master Python and data analysis techniques to become a data science expert.</p>
                <button className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 text-white py-3 px-6 rounded-lg font-medium hover:from-emerald-600 hover:to-emerald-700 transition-all duration-300 transform hover:scale-105 shadow-md">
                  Enroll Now
                </button>
              </div>
              <div className="hover-scale border border-gray-700 rounded-xl p-6 hover:shadow-lg transition-all duration-300 bg-gradient-to-br from-gray-800 to-gray-900">
                <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center mb-4 shadow-md">
                  <span className="text-white text-2xl">🎨</span>
                </div>
                <h4 className="text-xl font-semibold text-white mb-2">UI/UX Design Principles</h4>
                <p className="text-gray-300 mb-4 leading-relaxed">Create beautiful and user-friendly interfaces with modern design principles.</p>
                <button className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 text-white py-3 px-6 rounded-lg font-medium hover:from-emerald-600 hover:to-emerald-700 transition-all duration-300 transform hover:scale-105 shadow-md">
                  Enroll Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;