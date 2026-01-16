import { useState } from 'react'
import './App.css'

function App() {

  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [tasks, setTasks] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();
    
    const copyTasks = [...tasks];
    copyTasks.push({title, details});
    setTasks(copyTasks);//Replace copy to original.

    console.log(tasks);
    setTitle("");
    setDetails("");
  }

  const deleteNote = (index) => {
    const copyTasks = [...tasks];
    
    copyTasks.splice(index, 1);
    setTasks(copyTasks);
    
  }

  return (
    <div className='h-screen lg:flex bg-black  text-white '>
      <form onSubmit={(e)=>{
        submitHandler(e);
      }} className='flex lg:w-1/2 items-start gap-4 flex-col p-10'>

         {/* PEHLA INPUT HEADING KA HAI */}
          <input 
           type="text" 
           placeholder='Enter Notes Heading'
           className='px-5 py-2 w-full  border-2 font-medium rounded outline-none'
           value={title}
           onChange={(e)=>{
            setTitle(e.target.value);
           }} />

          {/* DETAILED VALID INPUT*/}
          <textarea
           type="text"
           placeholder='Enter Details'
           className='px-5 py-2 w-full h-32 flex flex-row items-start font-medium  border-2 rounded outline-none'
           value={details}
           onChange={(e)=>{
            setDetails(e.target.value);
           }} />

          <button className='bg-white text-black active:bg-sky-500  w-full px-5 py-2 font-medium rounded outline-none'>Add Notes</button>
        
      </form>
      <div className='lg:border-l-2 lg:w-1/2 p-10'>
        <h1 className='text-3xl font-bold'>Recent Notes</h1>
        <div className='flex flex-wrap gap-2 items-start justify-start mt-5 h-full overflow-auto'>
          {tasks.map(function(elem, index){
            return (
              <div key={index} className="flex justify-between flex-col items-start relative h-52 pb-4 bg-cover w-40 rounded-xl text-black px-6 py-8
             bg-[url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSf3bUzcfjXEgpNynCGXAL2naN49al7QDepIQ&s')]">
                <div>
                <h3 className=' leading-tight text-xl font-bold mb-2'>{elem.title}</h3>
                <p className='mt-4 leading-tight font-medium text-blue-300'>{elem.details}</p>
                </div>
                <button onClick={()=>{
                  deleteNote(index);
                }} className='w-full cursor-pointer active:scale-95 bg-red-500 py-1 text-xs rounded font-bold text-white '>Delete</button>
              </div>
            )
          })}
          
        </div>
      </div>
    </div>
  )
}

export default App
 