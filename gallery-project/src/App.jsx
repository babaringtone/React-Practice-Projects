import { useEffect, useState } from 'react'
import './App.css'
import axios from 'axios'
import Card from './Components/Card.jsx'

function App() {
  const [userData, setuserData] = useState([]);
  const [index, setIndex] = useState(1);

  const getData = async () => {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=15`);
    setuserData(response.data);
  };

  useEffect(() => {
    getData();
  }, [index]);


  let printuserdata = <h3 className=' text-grey-400 text-xs absolute font-semibold top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 '>Loading...</h3>;

  if (userData.length > 0) {
    printuserdata = userData.map(function(elem,idx) {
      return <div key={idx}>
        <Card elem={elem} />
            </div>
    })
  }
  return (
    <div className='bg-black h-screen p-4 overflow-hidden text-white'>
      <button className='bg-green-500 mb-3 active:scale-95 px-5 py-4 rounded text-white ' >Get data</button>
      <div className='flex flex-wrap h-[80%] gap-4'>{printuserdata}</div>
      <div className='flex justify-center gap-6 items-center p-4'>
        <button style={{opacity: index === 1 ? 0.6:1}} className='bg-amber-400 text-sm cursor-pointer active:scale-95 rounded px-4 py-2 font-semibold 'onClick={()=>{
          if(index>1){
            setIndex(index-1)
            setuserData([])
          }
        }}>Prev</button>
        <h4>Page {index }</h4>
        <button className='bg-amber-400 text-sm cursor-pointer active:scale-95 rounded px-4 py-2 font-semibold 'onClick={()=>{
          setIndex(index+1)
          setuserData([])
        }}>Next</button>
      </div>
    </div>
  )
}

export default App
