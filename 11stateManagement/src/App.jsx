import React, { useState } from 'react';

function Counter() {
    const [count, setCount] = useState(0); // State management

    // Event handling
    const increment = () => setCount(count + 1);

    return (
        <div style={{marginTop:"80px"}}>
            <h2>Count: {count}</h2>
            <button onClick={increment}>Increment</button>
        </div>
    );
}
export default Counter;