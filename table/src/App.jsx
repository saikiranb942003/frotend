import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  
  const students = [
    ["sai","kiran", 10,10,8.8,"123456","sai@gmail.com"], 
    ["kumar","karan",9,9,9,"123456", "kumar@gmail.com"], 
    ["madhan","karan",8,8,8,"123456", "madhan@gmail.com"], 
    ["avinash","karan",7,7,7,"123456", "avinash@gmail.com"],
    
  ]; 

  const headings = ["First Name", "Last Name", "SSC", "HSE", "Degree", "Phone no", "Email"]; 

  return (
    <>
    <table>
      <thead>
        <tr>
          {headings.map((head,index) => (
            <th key={index}>{head}</th> 

          ))}
        </tr>
      </thead>

      <tbody>
        {students.map((student,index) => (
          <tr key={index}>
            {student.map((value,index) => 
            <td key={index}>{value}</td>)}
          </tr>
        ))}
      </tbody> 
    </table> 
    </>
  )
}

export default App
//

