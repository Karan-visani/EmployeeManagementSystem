import Login from './components/Auth/Login'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import { useContext, useEffect, useState } from 'react'
import { AuthContext } from './context/AuthProvider'

const App = () => {
const [user, setUser] = useState(null)
const [loggedInUserData, setLoggedInUserData] = useState(null)
const [userData,SetUserData] = useContext(AuthContext)

useEffect(() => {
const loggedInUser = localStorage.getItem("loggedInUser")
 
  if(loggedInUser){
    const userData = JSON.parse(loggedInUser)
    setUser(userData.role)
    setLoggedInUserData(userData.data)
  }


}, [])


const handleLogin = (email,password)=>{
  if(email == 'admin@company.com' && password == 'admin123'){
    setUser("admin")
    localStorage.setItem('loggedInUser',JSON.stringify({role:'admin'}))
  }else if(userData){
    const employee = userData.find((e)=>email == e.email && password == e.password)
    if(employee){
      setUser("employee")
      setLoggedInUserData(employee)
      localStorage.setItem('loggedInUser',JSON.stringify({role:'employee',data:employee}))
    }
  }else{
    alert("Invalid Credentials")
  }
}


  return (
    <div className='bg-black text-white h-screen w-screen'>
      {!user ? <Login handleLogin = {handleLogin}/> : ""}
      {user == "admin" ?<AdminDashboard changeUser={setUser}/> : (user == 'employee' ? <EmployeeDashboard changeUser={setUser} data={loggedInUserData} /> : null)}
    </div>
  )
}

export default App
