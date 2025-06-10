 import React from 'react';

function Child(props) {
  return (
    <div>
      <h3>Child Component</h3>
      <p>Received prop: {props.childName}</p>
    </div>
  );
}

export default Child;
