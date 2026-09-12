import React from 'react'
import Cards from './Cards'

const Section2 = (props) => {
  return (
    <div >
     
      
    
    <div className='bg-yellow-100 h-screen w-full text-white p-20 pt-50 flex gap-10 overflow-x-auto no-scrollbar'>
      
      
      {props.rooms.map(function(elem){
        return <Cards img={elem.img} head={elem.head} desc={elem.description}/>
      })}
    </div>
    </div>
  )
}

export default Section2