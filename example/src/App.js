import React, { useState } from 'react';
import Child from './Child';
// react is needed to create components 
// useState is a react hook that lets us create and manage state in functional components 

function App() { // defines app component which is a functionaal component 
  const [name, setName] = useState('Kiran');
  // declares a state variable called name and a function setName to update it 
  const changeName = () => {
    setName('Ravi');
  };

  return (
    <div>
      <h2>Parent Component</h2>
      <p>State: {name}</p>
      <button onClick={changeName}>Change Name</button>
      <Child childName={name} />
     
    </div>
  );
}

export default App;
