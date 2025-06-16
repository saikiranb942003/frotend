import {useState} from 'react' ;
import reactLogo from './assets/react.svg'; 
import viteLogo from '/vite.svg'; 
import './App.css'; 

function App() {
  const [count, setCount] = useState(0); 

  const array1 = ["milk", "water", "juice", "Tea"]; 
  const array2 = ["sai", "hemanth", "madhu", "santhosh", "sekhar", "samiksha"]; 
  const array3 = ["milk", "water", "juice", "Tea"]; 
  const array4 = ["milk", "water", "juice", "Tea"];


  return (
    <> 
    <h2>Unordered List Example </h2> <hr></hr>
    <ul>
      {
        array1.map((value,index) => (
          <li key={index}>{value}</li>
        ))
      }  
    </ul>  
      
      <h2>This is example of Ordered List</h2> <hr></hr>
      <ol>
        {
          array2.map((value,index) => (
            <li key={index}>{value}</li>
          ))
        }
      </ol>
     

    <h2>Unordered List with Square Bullets</h2> <hr></hr> 
    <ul style={{listStyleType: "square"}}> 
    
        {array3.map((value,index) => (
          <li key={index}>{value}</li>
        ))}
    </ul> 

    <h2>Ordered List with Letters</h2> <hr></hr>     
    <ol style={{listStyleType: "upper-alpha"}}>
      {array4.map((value,index) => (
        <li key={index}>{value}</li>
      ))}
    </ol>

    </>
  ); 
} 

export default App;


