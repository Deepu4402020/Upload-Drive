import React from 'react'
import { useNavigate } from 'react-router-dom'
import cloudImage from '../assets/2779585.jpg'

const HomeLayout = () => {
  const onclick = () => {
    const token = localStorage.getItem("access_token");

    if (!token) {
      navigate('/login');
    } else {
      navigate('/filemanager')
    }
  }
  const navigate = useNavigate();
  
  return (
    <div className='min-h-screen gradient-primary relative overflow-hidden'>
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-72 h-72 bg-accent-primary rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
        <div className="absolute top-0 right-0 w-72 h-72 bg-accent-secondary rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-2000"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-4000"></div>
      </div>

      {/* Main Content */}
      <div className='relative z-10 p-8'>
        {/* Header */}
        <div className='text-center mb-16 fade-in'>
          <h1 className='text-6xl font-bold text-gradient mb-4 tracking-tight'>
            Welcome to <span className='text-accent-primary'>GD</span> Drive
          </h1>
          <p className='text-xl text-text-secondary max-w-2xl mx-auto'>
            Your secure cloud storage solution with advanced file management capabilities
          </p>
        </div>

        {/* Main Content Area */}
        <div className='max-w-7xl mx-auto'>
          <div className='grid lg:grid-cols-2 gap-12 items-center'>
            
            {/* Left Side - Cloud Storage Card */}
            <div className='fade-in animation-delay-300'>
              <div 
                onClick={onclick}
                className='card hover-lift cursor-pointer group relative overflow-hidden'
              >
                <div className='absolute inset-0 gradient-accent opacity-0 group-hover:opacity-10 transition-opacity duration-300'></div>
                <div className='relative z-10'>
                  <div className='flex items-center justify-center mb-6'>
                    <div className='w-16 h-16 bg-accent-primary rounded-full flex items-center justify-center'>
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                      </svg>
                    </div>
                  </div>
                  <h2 className='text-3xl font-bold text-center mb-4 text-text-primary'>
                    Cloud Storage
                  </h2>
                  <p className='text-text-secondary text-center mb-6'>
                    Access your files from anywhere, anytime. Secure, fast, and reliable.
                  </p>
                  <div className='text-center'>
                    <span className='inline-flex items-center px-4 py-2 bg-accent-primary text-white rounded-lg font-medium group-hover:bg-blue-600 transition-colors duration-200'>
                      Get Started
                      <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - Cloud Image */}
            <div className='fade-in animation-delay-500'>
              <div className='relative'>
                <div className='absolute inset-0 bg-gradient-to-r from-accent-primary/20 to-accent-secondary/20 rounded-3xl blur-3xl'></div>
                <img 
                  onClick={onclick}
                  src={cloudImage}
                  alt="Cloud Storage"
                  className="relative w-full h-auto max-w-lg mx-auto object-contain drop-shadow-2xl hover-lift cursor-pointer rounded-2xl" 
                />
              </div>
            </div>
          </div>

          {/* Quote Section */}
          <div className='mt-20 text-center fade-in animation-delay-700'>
            <div className='glass rounded-2xl p-8 max-w-4xl mx-auto'>
              <blockquote className='text-2xl font-medium text-text-primary mb-4'>
                "The cloud is your digital backpack — always with you, never heavy."
              </blockquote>
              <p className='text-text-secondary'>
                Experience the future of file management
              </p>
            </div>
          </div>

          {/* Features Grid */}
          <div className='mt-20 grid md:grid-cols-3 gap-8 fade-in animation-delay-1000'>
            <div className='card text-center hover-lift'>
              <div className='w-12 h-12 bg-accent-secondary rounded-full flex items-center justify-center mx-auto mb-4'>
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className='text-xl font-semibold mb-2 text-text-primary'>Secure Storage</h3>
              <p className='text-text-secondary'>Your files are encrypted and protected with enterprise-grade security.</p>
            </div>

            <div className='card text-center hover-lift'>
              <div className='w-12 h-12 bg-accent-primary rounded-full flex items-center justify-center mx-auto mb-4'>
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className='text-xl font-semibold mb-2 text-text-primary'>Lightning Fast</h3>
              <p className='text-text-secondary'>Upload and download files at incredible speeds with our optimized infrastructure.</p>
            </div>

            <div className='card text-center hover-lift'>
              <div className='w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4'>
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className='text-xl font-semibold mb-2 text-text-primary'>Easy to Use</h3>
              <p className='text-text-secondary'>Intuitive interface designed for seamless file management experience.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HomeLayout