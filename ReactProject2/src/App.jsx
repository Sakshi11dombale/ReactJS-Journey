import React from 'react'
import Section1 from './components/page1/section1'
import Section2 from './components/page2/section2'
import FontSec from './components/page1/FontSec'
import Section3 from './components/page3/Section3'


const App = () => {
  const rooms = [
      {img:'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzR8fGhvbWUlMjBkZWNvcnxlbnwwfHwwfHx8MA%3D%3D',
        head:'Bed Room',
        description:' Lorem ipsum dolor sit amet consectetur adipisicing.',
      },
      {img:'https://images.unsplash.com/photo-1616593918824-4fef16054381?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzN8fGhvbWUlMjBkZWNvcnxlbnwwfHwwfHx8MA%3D%3D',
        head:'Study Room',
        description:'Lorem ipsum dolor sit amet consectetur adipisicing.'
      },
      {img:'https://images.unsplash.com/photo-1615874694520-474822394e73?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGhvbWUlMjBkZWNvcnxlbnwwfHwwfHx8MA%3D%3D',
        head:'Sitting Room',
        description:'Lorem ipsum dolor sit amet consectetur adipisicing.'
      },
      {img:'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8aG9tZSUyMGRlY29yfGVufDB8fDB8fHww',
        head:"Living Room",
        description:'Lorem ipsum dolor sit amet consectetur adipisicing.'
      },
      {img:'https://plus.unsplash.com/premium_photo-1681113076872-c74b8926e70c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGludGVyaW9yJTIwZGVzaWdufGVufDB8fDB8fHww',
        head:"Chair Theme",
        description:'Lorem ipsum dolor sit amet consectetur adipisicing.'
      }
    ]
  return (
    <div>
     <Section1/>
     <Section2 rooms={rooms}/>
     <Section3/>
    </div>
  )
}

export default App