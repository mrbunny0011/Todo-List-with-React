import React from 'react'

function Button({add , text}) {
  return (
    <button onClick={add} className='border-black border-2 px-5 rounded-2xl cursor-pointer m-1 text-black bg-white'>{text}</button>
  )
}

export default Button