import React from 'react'

const Card = (props) => {
  return (
    <div className='w-[300px] h-[300px] flex  flex-col mt-[20px] rounded-[10px] overflow-hidden' >
      <img className='w-[auto] h-[200px] ' src={props.src} alt="" />
      <h1 className='m-10px'>{props.name}</h1>
      <p className='text-gray-400'>{props.title}</p>
    </div>
  )
}

export default Card
