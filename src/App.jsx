import React from "react";

import "./App.css";
import { useState } from "react";

function App() {
  const [count,setcount]=useState(10)
  return (
    <>
      <section className="min-h-screen  flex  flex-col gap-2 items-center justify-center bg-purple-500 ">
        <div className="flex bg-white p-5 rounded-lg  flex-col items-center justify-center ">
          <p className="flex items-center justify-center text-3xl ">Counter</p>
          <p className="flex items-center justify-center text-2xl">{count}</p>
        </div>

        <div className="flex items-center gap-2 justify-center">
<button className="p-2 rounded-lg bg-white " onClick={()=>setcount(count+1)}>Add 1</button>
<button className="p-2 rounded-lg bg-white " onClick={()=>setcount(count-1)}>Minus 1</button>

        </div>
      </section>
    </>
  );
}

export default App;
