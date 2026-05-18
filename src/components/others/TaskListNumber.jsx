import React from 'react'

const TaskListNumber = ({data}) => {
  return (
    <div className='flex justify-center gap-5 w-screen mt-5 p-10'>
        <div className='bg-green-700 w-[45%] px-10 py-8 rounded-3xl '>
            <h2 className='text-3xl font-bold'>{data.taskNumber.newTask}</h2>
            <h3 className='text-xl'>New Task</h3>
        </div>

        <div className='bg-blue-700 w-[45%] px-10 py-8 rounded-3xl '>
            <h2 className='text-3xl font-bold'>{data.taskNumber.completed}</h2>
            <h3 className='text-xl'>Completed</h3>
        </div>

        <div className='bg-yellow-600 w-[45%] px-10 py-8 rounded-3xl '>
            <h2 className='text-3xl font-bold'>{data.taskNumber.active}</h2>
            <h3 className='text-xl'>Accepted</h3>
        </div>

        <div className='bg-violet-800 w-[45%] px-10 py-8 rounded-3xl '>
            <h2 className='text-3xl font-bold'>{data.taskNumber.failed}</h2>
            <h3 className='text-xl'>Failed</h3>
        </div>
    </div>
  )
}

export default TaskListNumber
