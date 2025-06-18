import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css' 
import Child from './Child'; 

function App() {
  const [counter, setCounter] = useState(0); 
  
  const incrementCounter = () => {
    setCounter(counter + 1); 
  }

  return (
    <> 
       <h1>Parent Component</h1> 
       <p>Counter: {counter}</p> {/* display current counter value */  }
       <Child counter={counter} onIncrement={incrementCounter} />
    </>
  )
}

export default App
