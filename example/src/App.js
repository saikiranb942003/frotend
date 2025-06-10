import React, { useState } from 'react';
import Child from './Child';

function App() {
  const [name, setName] = useState('Kiran');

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
