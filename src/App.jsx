import { X } from "lucide-react";
import { useState } from 'react';
import './App.css'
import { useEffect } from "react";

function App() {
  const [title, setTitle]=useState('');

  const [details, setdetails] = useState('');

  const [task, setTask] = useState(() =>{
    const savedNotes = sessionStorage.getItem("notes");
    return savedNotes ? JSON.parse(savedNotes):[];
  });

  useEffect(() =>{
    sessionStorage.setItem("notes", JSON.stringify(task));
  },[task])


  const submitHandler = (e) =>{
    e.preventDefault();
    const copyTask = [...task];
    copyTask.push({title, details})
    setTask(copyTask)
    setTitle('');
    setdetails('');

  }


  const deleteNote =(idx)=>{
     const copyTask = [...task];
     copyTask.splice(idx,1);
     setTask(copyTask)

  }

  
  return (
    <div className='h-screen  bg-black text-white '>
      <form className='flex p-10 justify-between items-start ' onSubmit={(e) =>{
        submitHandler(e);
      }}>
       <div className='flex  gap-4 w-1/2 items-start flex-col'>
         <h1 className='font-bold text-xl'>Add Notes</h1>

         <input type="text" 
        placeholder='Enter Notes Heading'
        className='px-5 w-full py-2 border-2 rounded '
        value={title}
        onChange={(e) =>{
          setTitle(e.target.value)
        }
        }
         />
        <textarea  type="text" className='px-5 w-full py-2 h-32 flex items-start flex-row border-2 rounded ' placeholder='Write details'
        value={details}
        onChange={(e)=>{
          setdetails(e.target.value);
        }}
        />

        <button className=' bg-white w-full active:bg-gray-200  text-black px-5 py-2 rounded'>Add Note</button>
       </div>
       <img className='h-60' src="https://cdn-icons-png.flaticon.com/512/4021/4021693.png" alt="" />
      </form>
      <div className=' gap-5 p-10'>
        <h1 className='text-xl font-bold'>Your Notes</h1>
          <div className="notes-container flex flex-wrap items-start content-start gap-5 mt-5 max-h-[35vh] overflow-y-auto">           {task.map(function(elem, idx){
           return <div key={idx} className="relative h-40 w-40 bg-cover bg-[url('./assets/note_image.png')]  rounded-2xl text-black p-4 bg-white break-words shrink-0">
            <button onClick={()=>{
              deleteNote(idx);
            }} className="active:scale-95 absolute top-0.5 right-1 bg-red-500 text-xs p-1 rounded-full"><X size={16} strokeWidth={2.75}/></button>
            <h3 className='leading-tight text-xl font-bold'>{elem.title}</h3>
            <p className='mt-2 leading-tight font-xs'>{elem.details}</p>
           </div>
             })}
        </div>
      </div>
    </div>
  )
}

export default App
