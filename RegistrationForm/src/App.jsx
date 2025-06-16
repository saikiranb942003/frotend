import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
   const gender = ['Male', 'Female', 'Others']; 
   const languages = ['English', 'Telugu', 'Hindi'];
   const status = ['Student', 'Working', 'unemployed']; 
   const labels = [
    {label:"First Name", id:"fname"},
    {label:"Last Name", id:"lname"},
    {label:"Password", id:"password"}              
   ]

  return (
    <>
     <form>
      <h2>Registration Form</h2> 
      
      {
        labels.map((data,index) => (
           
           <> 
           <label>{data.label}</label> 
           <input type="text" name={data.id}></input> 
           </>
         
        ))
      }
     
     
     </form>
    </>
  )
}

export default App
