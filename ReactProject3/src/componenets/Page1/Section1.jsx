import React from 'react'
import Navbar from '../navbar/Navbar'
import LeftSide from './LeftSide'

const Section1 = () => {
  return (
    <div className='bg-black h-screen'>
         <Navbar/>
        <img src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5E0-2W3Q7Y3qWSuHlghlxoiDAyc1XDfGDBLR0PXO39A&s=10'
        className='h-full w-full object-fit-cover '></img>
       <LeftSide/>
    </div>
  )
}

export default Section1