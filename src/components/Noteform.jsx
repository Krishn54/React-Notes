import React ,{useState} from 'react'

const Noteform = ({notehead,setNotehead,text,setText,handleAdd,editIndex,mode}) => {
  return (
    
      <div className={`mr-[10%] ml-[10%] mt-2 shadow-md rounded-4xl ${mode ? "bg-zinc-800" : "bg-olive-50"}`}>
          <div className="p-4 flex flex-col ">
            <div className="flex gap-1 ">
           <input type="text" value={notehead} className={`shadow-lg rounded-4xl w-full p-3 ${mode ? "bg-zinc-700 text-white" : "bg-white text-black"}`}
            placeholder="Enter heading here"  
            onChange={(e)=>{setNotehead(e.target.value)}}/>
            <button disabled={notehead.trim()=="" || text.trim()==""}
           className =" rounded-4xl shadow-md bg-red-600 w-15 text-white"
           onClick={()=>{handleAdd()}}>
           {editIndex===null?"Add":"Upd."}
           </button>
           </div>
           <textarea className={`bg-white shadow-lg mt-2 p-3 h-40 rounded-4xl  ${mode ? "bg-zinc-700 text-white" : "bg-white text-black"}`} 
           type="text" placeholder="Enter notes here" 
           value={text} onChange={(e)=>{setText(e.target.value)}} />
          </div>
         </div>
    
  )
}

export default Noteform
