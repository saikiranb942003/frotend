 import React, { useState } from 'react';
import Child from './Child';

function App() {
  const [name, setName] = useState('Kiran'); // state

  const changeName = () => {
    setName('Ravi'); // updates state
  };

  return (
    <div>
      <h2>Parent Component</h2>
      <p>State: {name}</p>
      <button onClick={changeName}>Change Name</button>

      {/* Passing state to child as a prop */}
      <Child childName={name} />
    </div>
  );
}

export default App;
