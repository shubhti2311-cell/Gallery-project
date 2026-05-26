import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import axios from 'axios'

function App() {
  const[Data,setData]=useState([])
  const [index,setIndex]=useState(1)
 const getData= async () => {
    const response = await axios.get(`http://picsum.photos/v2/list?page=${index}&limit=12`)
    console.log(response.data);
    
    setData(response.data)
 ;
    
  }
  let printData= <p className='text-amber-50 text-5xl font-stretch-200% font-mono text-gray-500 justify-center text-center flex-row '>loading......</p>
  if (Data.length>0) {
     printData=Data.map((elem,idx)=>{
      return <a href={elem.url}>
        <div key={idx}>
        <img src={elem.download_url} alt="" className='h-60 w-60 object-cover' />
        <h1 className='text-white font-semibold font-stretch-50% gap-2 px-2'>{elem.author}</h1>
      </div>
      </a>
    })
  }
  useEffect(function(){
    getData()
  },[index])
  return (
    <div className='bg-black h-screen w-screen overflow-auto'>

<div className='flex flex-wrap gap-10 object-fill'>{printData}</div>
<div className='flex flex-row justify-center align-middle gap-20 my-5'>
  <button  onClick={()=>{
    if(index>1){
      setIndex(index-1)
    }
  }} className='bg-amber-900 text-gray-100 h-20 w-50 text-4xl p-5 cursor-pointer active:scale-95 text-center'>Previous</button>
<button  onClick={()=>{
    setIndex(index +1)
  }}  className='bg-amber-900 text-gray-100 h-20 w-50 text-4xl p-5 cursor-pointer active:scale-95 text-center '>Next</button>
</div>
    </div>
  )
}

export default App
