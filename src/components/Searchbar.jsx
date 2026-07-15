import React from 'react'
import searchIcon from '../assets/search.svg'
const Searchbar = ({note,search,setSearch,mode}) => {

  

  return (
    <div className={`flex justify-between p-2 ${mode ? "bg-zinc-800" : "bg-yellow-50"} text-white shadow rounded-4xl mt-2 mb-2`}>
        <h1 className='bg-cyan-500 rounded-4xl shadow-lg px-4 items-center flex'>{`Notes ${note.length>0?`: ${note.length}` :""} `}</h1>
        <div className={`shadow-lg rounded-4xl  flex  items-center ${mode ? "bg-zinc-600 text-white" : "bg-white text-black"}`}> <img src={searchIcon} alt="Search" className={`h-4 px-2 ${mode ? "filter invert" : ""}`} />
            <input type="text" value={search} className="mr-3 "  onChange={(e)=>{setSearch(e.target.value)}} />
        </div>
    </div>
  )
}

export default Searchbar
