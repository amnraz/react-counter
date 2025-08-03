import React from 'react';
import Counter from './component/counter'; // adjust path if needed

const App = () => {
  return (
    <div>
      <h1>🧮 React Counter</h1>
      <Counter initialValue={3} />
    </div>
  );
};

export default App;
