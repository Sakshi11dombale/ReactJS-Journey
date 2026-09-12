import React from 'react'

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md">
  <div className="max-w-7xl mx-auto px-6 py-4 flex items-center h-30">

    {/* Logo */}
    <div className="text-2xl font-bold text-black-600 text-black">
      VELVETIQUE<br>
      </br>
      <h3 className='pl-8 font-mono tracking-widest'>BEUTY</h3>
    </div>

    {/* All Nav Items on Right */}
    <div className="ml-auto flex items-center gap-8">

      <a href="#" className="text-gray-700 hover:text-indigo-600">
        HOME
      </a>

      <a href="#" className="text-gray-700 hover:text-indigo-600">
        SHOP
      </a>

      <a href="#" className="text-gray-700 hover:text-indigo-600">
        COLLECTIONS
      </a>
      
      <a href="#" className="text-gray-700 hover:text-indigo-600">
        ABOUT US
      </a>

      <a href="#" className="text-gray-700 hover:text-indigo-600">
        BLOG
      </a>
      <a href="#" className="text-gray-700 hover:text-indigo-600">
        CONTACT
      </a>

        <img src='https://cdn-icons-png.flaticon.com/128/5636/5636698.png' 
        className='h-8 w-8' ></img>

        <img src='https://cdn-icons-png.flaticon.com/128/456/456283.png'
        className='h-6 w-6'></img>
        
        <img src='https://cdn-icons-png.flaticon.com/128/4308/4308487.png'
        className='h-6 ww-8'></img>
      

    </div>

  </div>
</nav>
    
  )
}

export default Navbar