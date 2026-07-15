import React from 'react'

function Navbar({ mode, setMode }) {
  return (
    <div className={`flex justify-between text-cyan-500 ${mode ? "bg-zinc-800" : "bg-yellow-50"} px-3 py-2 shadow-lg`}>
      <h1 className="font-semibold">Notes</h1>
      <button 
        onClick={() => setMode(prev => !prev)} 
        aria-label="Toggle dark mode"
      >
        {mode ? (
          <i className="ri-sun-line text-amber-300 text-xl"></i>   
        ) : (
          <i className="ri-moon-line text-black text-xl"></i>  
        )}
      </button>
    </div>
  );
}
  export default Navbar