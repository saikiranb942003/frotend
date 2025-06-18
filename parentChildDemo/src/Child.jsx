import React from 'react'; 

function Child({counter, onIncrement}) {
    return (
        <> 
              <h2>Child Component</h2> 
              <p>Counter in Child: {counter}</p> 
              <button onClick={onIncrement}>Increment Counter</button>
        </>
    )
} 

export default Child; 


