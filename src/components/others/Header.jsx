import React from 'react'
import { setLocalStorage } from '../../utils/LocalStorage'

const Header = (props) => {

const logOutUser =()=>{
  localStorage.setItem('loggedInUser','')
  props.changeUser("")
}

  return (
    <div className='flex justify-between items-end p-6 bg-gray-900'>
        <h2 className='text-2xl font-medium'>Helloo, <br /> <span className='text-3xl font-bold'>username 👋</span></h2>
        <button onClick={logOutUser} className='bg-red-500 rounded-3xl text-white px-6 hover:bg-red-800 text-lg py-3'>LogOut</button>
    </div>
  )
}

export default Header
