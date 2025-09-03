import React, { useEffect, useState } from 'react'
import { assets } from '../assets/assets'

const Navbar = () => {
  const [showMobileMenu, setMobileMenu] = useState(false)
  useEffect(()=>{
    if(showMobileMenu){
      document.body.style.overflow = 'hidden'
    }else{
      document.body.style.overflow = 'auto'
    }
    return ()=>{
      document.body.style.overflow = 'auto'
    }
  },[showMobileMenu])

  return (
    <div className='absolute top-0 left-0 w-full z-10'>
      {/* Desktop and Header */}
      <div className='container mx-auto flex justify-between items-center py-4 px-6 md:px-20 lg:px-32 bg-transparent'>
        <img src={assets.logo} alt="Logo" />

        {/* Desktop Menu */}
        <ul className='hidden md:flex gap-7 text-white'>
          <a href="#Header" className='cursor-pointer hover:text-gray-400'>Home</a>
          <a href="#About" className='cursor-pointer hover:text-gray-400'>About</a>
          <a href="#Projects" className='cursor-pointer hover:text-gray-400'>Projects</a>
          <a href="#Testimonials" className='cursor-pointer hover:text-gray-400'>Testimonials</a>
        </ul>

        {/* Desktop Button */}
        <button className='hidden md:block bg-white px-8 py-2 rounded-full'>SignUp</button>

        {/* Mobile Menu Icon */}
        <img 
          src={assets.menu_icon} 
          className='md:hidden w-7 cursor-pointer' 
          alt="Menu" 
          onClick={() => setMobileMenu(true)} 
        />
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`md:hidden fixed top-0 right-0 h-full w-full bg-white z-20 transition-transform duration-300 ${showMobileMenu ? 'translate-x-0' : 'translate-x-full'}`}>
        {/* Close Icon */}
        <div className='flex justify-end p-6'>
          <img 
            className='w-6 cursor-pointer' 
            src={assets.cross_icon} 
            alt="Close" 
            onClick={() => setMobileMenu(false)} 
          />
        </div>

        {/* Mobile Navigation Links */}
        <ul className='flex flex-col items-center gap-5 mt-10 text-lg font-medium'>
          <a onClick={() => setMobileMenu(false)} href="#Header" className='px-4 py-2 rounded-full'>Home</a>
          <a onClick={() => setMobileMenu(false)} href="#About" className='px-4 py-2 rounded-full'>About</a>
          <a onClick={() => setMobileMenu(false)} href="#Projects" className='px-4 py-2 rounded-full'>Projects</a>
          <a onClick={() => setMobileMenu(false)} href="#Testimonials" className='px-4 py-2 rounded-full'>Testimonials</a>
        </ul>
      </div>
    </div>
  )
}

export default Navbar
