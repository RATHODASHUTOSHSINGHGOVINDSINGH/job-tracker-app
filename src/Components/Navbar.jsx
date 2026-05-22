import React, { useState } from 'react';

const Navbar = () => {
  const [menutoggle, setMenutoggle] = useState(false);

  const toggleMenu = () => setMenutoggle(!menutoggle);

  return (
    <header className='bg-amber-500 text-white sticky top-0 z-50'>
      <div className='flex justify-between items-center gap-4 p-4'>
        <h1 className='text-lg font-bold'>JOB Tracker</h1>

        {/* Desktop Nav */}
        <nav className='hidden md:flex'>
          <ul className='flex space-x-4'>
            <li><a href="#">Dashboard</a></li>
            <li><a href="#">Login</a></li>
          </ul>
        </nav>

        {/* Mobile toggle */}
        <button
          className='md:hidden text-2xl font-bold'
          onClick={toggleMenu}
          aria-label="Toggle menu"
          aria-expanded={menutoggle}
        >
          {menutoggle ? '×' : '☰'}
        </button>
      </div>

      {/* Mobile Menu */}
      <nav className={`md:hidden flex flex-col justify-center items-center space-y-2 overflow-hidden transition-max-height duration-300 ${menutoggle ? 'max-h-40' : 'max-h-0'}`}>
        <a href="#">Dashboard</a>
        <a href="#">Login</a>
      </nav>
    </header>
  );
};

export default Navbar;