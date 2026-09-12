import React from 'react'

const Cards = (props) => {
  return (
    <div className='max-w-sm rounded-4xl h-90 w-70 overflow-hidden shadow-lg bg-white shrink-0'>
        <img src={props.img}
         className='w-full h-60'></img>

         <div class="px-6 pt-6">

    <div class="font-bold text-xl mb-2 text-black"><p>{props.head}</p></div>
    <p class="text-gray-700 text-base">
       {props.desc}
    </p>
  </div>
        </div>
  )
}

export default Cards