import { useState } from "react";

import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div className="header"></div>
      <div className="bg-amber-400">
        <button
          onClick={() => setCount((count) => count + 1)}
          className="bg-amber-400"
        >
          count is {count}
        </button>
      </div>
    </>
  );
}

export default App;
