import React from 'react'
import pinIcon from '../assets/pin.svg'
import unPinIcon from '../assets/unpin.svg'
import deleteIcon from '../assets/delete.svg'



const NoteCard = ({handlePin,handleDelete,handleEdit,items,index,key,mode}) => {
  return (
    <div>
      <li className={`${mode ? "bg-zinc-800" : "bg-white"} shadow-lg rounded-lg mb-2 mr-[5%] ml-[5%] p-3 `} id={index}>
               <span className="">
               <div className="flex justify-between">
               <h1 className=" ">
               {items.notehead}</h1>
               
               <button className="h-6 w-6 rounded-full bg-amber-50 flex items-center justify-center" 
                onClick={()=>{handlePin(items.id)}}><img src={items.pinned?pinIcon:unPinIcon} alt="Pin" className="w-4 h-4" /></button></div>
               <p>{items.text}</p>
               <div className="mt-2 flex  justify-between p-1">
                <div className="flex gap-2">
               <button className=""
                onClick={()=>{handleDelete(items.id)}}><svg viewBox="0 0 15 17.5" height="17.5" width="15" xmlns="http://www.w3.org/2000/svg" class="icon">
                <path transform="translate(-2.5 -1.25)" d="M15,18.75H5A1.251,1.251,0,0,1,3.75,17.5V5H2.5V3.75h15V5H16.25V17.5A1.251,1.251,0,0,1,15,18.75ZM5,5V17.5H15V5Zm7.5,10H11.25V7.5H12.5V15ZM8.75,15H7.5V7.5H8.75V15ZM12.5,2.5h-5V1.25h5V2.5Z" id="Fill"></path>
                </svg></button>
      
                <button className="border rounded-4xl w-20 bg-zinc-800 text-white"
                onClick={()=>{handleEdit(items.id)}}>Edit</button>          
                </div>
                <p className="text-sm text-gray-500">{items.time}</p>
                </div>
                </span></li>
    </div>
  )
}

export default NoteCard
