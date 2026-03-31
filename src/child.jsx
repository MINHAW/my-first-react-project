import React from 'react';

function Child(props) {
  return (
    <div>
      <h2>Child Component</h2>
      <p>{props.message}</p>
      <p>Name: {props.user.name}</p>
      <p>Age: {props.user.age}</p>
    </div>
  );
}

export default Child;