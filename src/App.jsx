import React from 'react'
import Intro from './Intro/Intro'
import Content from './Content/Content'

const App = () => {
  return (
    <div className='w-100% h-100% p-[30px] m-0 flex flex-col items-center bg-blue-900  justify-center'>
      <Intro/>
      <Content/>
      
    </div>
  )
}

export default App
