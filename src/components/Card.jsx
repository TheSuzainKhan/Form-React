import React from 'react'

const Card = (props) => {
  return (
    <div>
      <div className=' flex flex-col items-center gap-2  w-60 bg-[#242323] mx-5 my-2 rounded-2xl flex justify-start py-5'>
            <img className='h-20 w-20 rounded-full object-center object-cover' src={props.elem.imageURL} alt="" />
            <h1 className='text-2xl font-semibold' >{props.elem.name}</h1>
            <h3 className='text-lg font-medium text-blue-400'>{props.elem.role}</h3>
            <p className='text-sm font-light'>{props.elem.desc}</p>

            <button onClick={()=> {
              props.removeHandler(props.idx)
            }} className='bg-red-600 px-2 py-1 rounded text-sm font-medium active:scale-95 cursor-pointer'>Remove</button>

          </div>
    </div>
  )
}

export default Card
