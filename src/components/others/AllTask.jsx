import React, { useContext } from 'react'
import AuthProvider, { AuthContext } from '../../context/AuthProvider'

const AllTask = () => {
  const [userData,setUserData] = useContext(AuthContext)
  return (
    <div id='alltask' className='bg-mist-800 p-2 mx-3 rounded-2xl mb-7'>
      <div className='bg-emerald-900 rounded-xl flex justify-between  p-3 m-2 mt-4'>
        <h3 className='w-1/6'>Employee Name</h3>
        <h3 className='w-1/6'>New Task</h3>
        <h3 className='w-1/6'>Active Task</h3>
        <h3 className='w-1/6'>Completed</h3>
        <h3 className='w-1/6'>Failed</h3>
      </div>
      <div>
      {userData.map(function(elem,idx){
      
       return <div key={idx} className=' rounded-xl flex justify-between p-3 m-2 mt-4'>
        <h3 className='w-1/6 text-lg font-medium '>{elem.firstName}</h3>
        <h3 className='w-1/6 text-lg font-medium text-blue-400'>{elem.taskNumber.newTask}</h3>
        <h3 className='w-1/6 text-lg font-medium text-yellow-400'>{elem.taskNumber.active}</h3>
        <h3 className='w-1/6 text-lg font-medium text-green-400'>{elem.taskNumber.completed}</h3>
        <h3 className='w-1/6 text-lg font-medium text-red-600'>{elem.taskNumber.failed}</h3>
      </div>
      })}
      </div>
      

    </div>
  )
}

export default AllTask
