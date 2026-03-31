import React from 'react';
import Child from './Child';
import './App.css';

function App() {
  const message = "welcome to the world!";
  const user = { name: "John", age: 30 };

  return (
    <div>
      <h1>Parent to Child Example</h1>
      <Child message={message} user={user} />
    </div>
  );
}

export default App;