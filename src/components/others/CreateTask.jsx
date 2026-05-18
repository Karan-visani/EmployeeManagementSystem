import React, { useContext, useState } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const CreateTask = () => {

  const [userData,setUserData] = useContext(AuthContext)


  const [taskTitle, setTaskTitle] = useState('')
  const [taskDate, setTaskDate] = useState('')
  const [assignTo, setAssignTo] = useState('')
  const [category, setCategory] = useState('')
  const [taskDescription, setTaskDescription] = useState('')

  const [newTask, setNewTask] = useState({})



  const submitHandler=(e)=>{
    e.preventDefault()
    
    setNewTask({taskTitle,taskDescription,taskDate,category,active:false,newTask:true,failed:false,completed:false})
    const data = userData

    data.forEach(function (elem){
      if(assignTo == elem.firstName){
        elem.tasks.push(newTask)
        elem.taskNumber.newTask = elem.taskNumber.newTask + 1
      }
    })
    setUserData(data)
    console.log(data);


    setTaskTitle("")
    setTaskDate("")
    setAssignTo("")
    setCategory("")
    setTaskDescription("")
  }

  return (
    <div>
      <div className='px-6 py-6 w-full'>
        <form onSubmit={(e)=>{
          submitHandler(e)
        }} className='flex justify-between p-7 bg-mist-800 rounded-2xl'>
            <div className='w-1/3'>
              <div className=''>
                <h3>Task Title</h3>
            <input
             value={taskTitle}
              onChange={(e)=>{
                setTaskTitle(e.target.value)
            }}
             type="text" className='w-full border-2 border-white p-1' name="tasktitle" id="tasktitle"  placeholder='Make a UI design'/>
            </div>
            <div>
                <h3 className='mt-4'>Date</h3>
            <input
            value={taskDate}
              onChange={(e)=>{
                setTaskDate(e.target.value)
            }}
            type="date" name="date" id="date" className='w-full border-2 border-white p-1'/>
            </div>
           <div> <h3 className='mt-4'>Assign To</h3>
            <input
            value={assignTo}
              onChange={(e)=>{
                setAssignTo(e.target.value)
            }}
            type="text" name="assignto" id="assignto" placeholder='Employee Name' className='w-full border-2 border-white p-1'/>
            </div>
           <div>
            <h3 className='mt-4'>Category</h3>
            <input
            value={category}
              onChange={(e)=>{
                setCategory(e.target.value)
            }}
            type="text" name="category" id="category" placeholder='Design,Development,etc' className='w-full border-2 border-white p-1'/>

           </div>
            </div>


            <div className='w-1/3'>
              <div>
                <h3 className='mt-4'>Description</h3>
            <textarea
            value={taskDescription}
              onChange={(e)=>{
                setTaskDescription(e.target.value)
            }}
            placeholder='Detailed description of task(Max 500 words)' className='w-full border-2 border-white p-1' cols={50} rows={8}/>
            </div>
            
            <button className='mt-4 w-full py-3 bg-emerald-950 rounded-xl hover:bg-emerald-900' type='submit'>Create Task</button>
            </div>
        </form>
      </div>
    </div>
  )
}

export default CreateTask
