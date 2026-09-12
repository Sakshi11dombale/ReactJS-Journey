import React from 'react'
import NavBar from './NavBar'
import FontSec from './FontSec'

const Section1 = () => {
  return (
    <div className='h-screen w-full'>
      <NavBar/>
     
      <img src="https://media.istockphoto.com/id/1490571644/photo/digitally-generated-image-of-a-living-room-with-a-wooden-floor.webp?a=1&b=1&s=612x612&w=0&k=20&c=g_BFyMojhUI4khVaed_x2OlEd-eJWl28VUP1UttErtg="
      className='h-full w-full object-fit-cover'></img>

     <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2">

  <h1 className="text-black text-6xl font-bold tracking-widest">
    Design Your <br />
    Dream Living Space
  </h1>

  <h3 className="mt-6 text-black text-2xl font-serif tracking-smallest">
    Stylish furniture and decor to elevate your home
  </h3>

  <button className="mt-6 bg-orange-400 text-white px-8 py-3 rounded-lg">
    Explore Now
  </button>

</div>
       
    </div>
  )
}

export default Section1