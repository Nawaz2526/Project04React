import React from 'react'
import { useState } from 'react'
const App = () => {
  const [Head, setHead] = useState('')
  const [Details, setDetails] = useState('')
  const [Submits, setSubmits] = useState([])
 
  
  function Submit(e){
 e.preventDefault()
 setSubmits(prev=>[...prev,{Head,Details}])
//  const newInfo = [...Submits]
//  newInfo.push({Head,Details})
//  setSubmits(newInfo)
 setHead('')
 setDetails('')
 console.log(Submits)
  
  }
  
  function Delete(idx){
  setSubmits(prev=>prev.filter((item,i)=>i!==idx))
 }
  
  return (
    <div className='   flex w-full h-screen bg-black text-white'>
      <form onSubmit={(e)=>{Submit(e)}}  className=' p-10  flex w-1/2 flex-col gap-5' action="">
        <h1 className='font-bold text-3xl'>Write Note</h1>
        <input onChange={(e)=>
          {setHead(e.target.value)}
        }  value={Head} className='border-2 outline-none  h-10  px-5 py-7 text-2xl' type="text" placeholder='Enter Notes Heading' />
        <textarea  onChange={(even)=>{ setDetails(even.target.value)}} value={Details} className=' outline-none border-2 py-2 px-4 h-32 text-2xl ' name="" id="" placeholder='Write Detail Here'></textarea>
        <button  className='active:scale-95 bg-white text-black font-bold rounded py-2 text-2xl'>Add Note</button>
      </form>
      <div className='lg:border-l-2 gap-2 flex flex-wrap h-full p-10 w-1/2 '>
      {
        Submits.map((elem,idx)=>{ return <div key={idx} className='bg-[url(https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png)] h-53  rounded-2xl flex flex-col justify-between p-4 bg-cover w-40 '>
          <div><h1 className='text-black font-bold'>{elem.Head}</h1>
          <p className='text-gray-500 font-medium'>{elem.Details}</p>
          </div>
          <button onClick={()=>{Delete(idx)}} className='bg-red-500 rounded font-bold'>Delete</button>
         </div>}) 
      }
        
      </div>
    </div>
  )
}

export default App