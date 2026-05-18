import React from 'react'

const FailedTask = ({data}) => {
  return (
    <div className=''>
      <div className='bg-blue-600 min-h-[340px] w-[330px] flex flex-col justify-between shrink-0 rounded-2xl'>
        <div>
          <div className='flex justify-between items-center p-5'>
          <h2 className='bg-red-600 font-semibold px-5 py-2 text-sm rounded-xl'>{data.category}</h2>
          <h3 className='text-sm font-semibold'>{data.taskDate}</h3>
        </div>
        <h2 className='text-xl font-bold px-5 underline'>{data.taskTitle}</h2>
        <p className=' mt-4 px-5 text-xl font-extralight'>{data.taskDescription}</p>
        </div>
        <div className='flex mb-5'>
        <button className='w-full bg-red-500 rounded-2xl text-sm p-1 m-2'>
        Failed
      </button>
      </div>
      </div>
    </div>
  )
}

export default FailedTask
