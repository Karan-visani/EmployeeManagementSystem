import React, { useState } from 'react'

const Login = (props) => {

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

function submitHandler (e){
e.preventDefault()
props.handleLogin(email,password)
setEmail("")
setPassword("")
}

  return (
  <div className='h-screen w-screen bg-black text-white'>

    <div className='w-full bg-gray-900 py-5 my-4 text-center rounded-3xl border-b border-blue-800'>
      <h1 className='text-4xl font-bold text-blue-300'>
        Employee Management System
      </h1>
    </div>

    <div className='flex justify-center items-center h-[85vh]'>
      <div className='border-2 border-blue-800 rounded-xl p-20 bg-gray-900'>

        <form
          onSubmit={(e) => {
            submitHandler(e)
          }}
          className='flex flex-col items-center justify-center'
        >

          <h3 className='text-4xl font-bold text-blue-200 underline'>
            Login Page
          </h3>

          <input
            value={email}
            onChange={(e) => {
              setEmail(e.target.value)
            }}
            className='border-2 border-blue-500 bg-transparent text-2xl px-5 py-3 mt-7 outline-none placeholder:text-gray-400 rounded-full'
            type="email"
            placeholder='Enter your Email'
            required
          />

          <input
            value={password}
            onChange={(e) => {
              setPassword(e.target.value)
            }}
            className='border-2 border-blue-500 bg-transparent text-2xl px-5 py-3 mt-4 outline-none placeholder:text-gray-400 rounded-full'
            type="password"
            placeholder='Enter Password'
            required
          />

          <button
            className='bg-blue-800 text-2xl px-8 py-2 border-4 border-blue-500 mt-4 rounded-full hover:bg-blue-700'
            type="submit"
          >
            Log-In
          </button>

        </form>

      </div>
    </div>

  </div>
)
}

export default Login
