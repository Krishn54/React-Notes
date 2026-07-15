import React,{useState} from 'react'
import Navbar from './components/Navbar'
import Noteform from './components/Noteform'
import Searchbar from './components/Searchbar'
import NoteCard from './components/NoteCard'


const App=()=>{
  const[notehead,setNotehead]=useState("")
  const[text,setText]=useState("")
  const [note, setNote] = useState(() => {
  const storedNotes = localStorage.getItem("note");
  return storedNotes ? JSON.parse(storedNotes) : [];
});

React.useEffect(() => {
  localStorage.setItem("note", JSON.stringify(note));
}, [note]);

  const [mode,setMode]=useState(false)
  const [editIndex,setEditIndex]=useState(null)
  const[search,setSearch]=useState("") 


  const pinnedNotes=note.filter(notes=>notes.pinned)
  const otherNotes=note.filter(notes=>!notes.pinned)
  const handleEdit=(id)=>{
    const noteToEdit=note.find((n)=>n.id===id);
    if(noteToEdit){
      setNotehead(noteToEdit.notehead);
      setText(noteToEdit.text);
      setEditIndex(id);
    }
  }
  const getCurrentTime=()=>{
    return new Date().toLocaleString('en-US', { day:"2-digit", month:"short", year:"numeric", hour:"2-digit", minute:"2-digit" });
  }
  const handleAdd=()=>{
    if(editIndex===null)
           {setNote(prev=>([...prev,{id:crypto.randomUUID(),notehead:notehead.trim(),text:text.trim(),pinned:false,time:getCurrentTime()}]));}
    else{
      setNote(prev=>prev.map((items)=>items.id===editIndex?({...items,notehead:notehead.trim(),text:text.trim(),time:getCurrentTime()}):items));
      setEditIndex(null);
    }
    setNotehead("");
    setText("");
  }
  const handleDelete=(id)=>{
    setNote(prev=>prev.filter((items)=>items.id!==id));
          if(editIndex==id){setEditIndex(null);setNotehead("");setText("")}
  }
 
  const handlePin=(id)=>{
    setNote(prev=>prev.map((items)=>items.id===id?({...items,pinned:!items.pinned}):items));
  }
 
  const searchNotes=()=>{
    if(search.trim()===""){return []}
    const filteredNotes=note
    .map((items,index)=>({items,index}))
    .filter(({items})=>items.notehead.toLowerCase().includes(search.toLowerCase()) || items.text.toLowerCase().includes(search.toLowerCase()));
    return filteredNotes.map(({items,index})=>(<NoteCard mode={mode} handlePin={handlePin} handleDelete={handleDelete} handleEdit={handleEdit} items={items} index={index} key={items.id}/>));
  }
  const searchResults=searchNotes();
  
  return (
         <div className={`min-h-screen   ${mode?"bg-zinc-900 text-white":"bg-gray-100 text-black"}`}>
          <Navbar mode={mode} setMode={setMode}/> 
          <Noteform mode={mode} notehead={notehead} setNotehead={setNotehead} text={text} setText={setText} handleAdd={handleAdd} editIndex={editIndex}/>
          <Searchbar note={note} search={search} setSearch={setSearch} mode={mode}/>
         
        <div className="">{search.trim()!=="" && <h1 className='bg-cyan-300 p-2 justify-center rounded-4xl shadow-lg items-center flex mt-2 mb-2'>{`Search Results ${searchResults.length>0?`: ${searchResults.length}` :""} `}</h1>}
        
        {search.trim()!=="" ? <ul>{searchResults}</ul>:
        <>
        {pinnedNotes.length > 0 && <h1 className="px-4 py-2">Pinned Notes :</h1>}
        <ul>{pinnedNotes.map((items,index)=>
        {return <NoteCard mode={mode} handlePin={handlePin} handleDelete={handleDelete} handleEdit={handleEdit} items={items} index={index} key={items.id}/>})}</ul>
        {otherNotes.length > 0 && <h1 className="px-4 py-2">Unpinned Notes :</h1>}
        <ul>{otherNotes.map((items,index)=>
        {return <NoteCard mode={mode} handlePin={handlePin} handleDelete={handleDelete} handleEdit={handleEdit} items={items} index={index} key={items.id}/>})}</ul>
        </>}
        </div>
       </div>


  )
}
export default App