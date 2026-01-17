import React, { useState } from "react";
import { useSearchParams} from "react-router-dom";
import {useDispatch} from 'react-redux'
import { addToPastes, updateToPastes } from "../redux/pasteSlice";

const Home = () => {
  const [title, setTitle] = useState("");
  const [value,setValue]=useState("")
  const [searchParams,setSearchParams]=useSearchParams()
  const pasteId=searchParams.get("pasteId")
  const dispatch=useDispatch()

  function createPaste(){
    const paste={
      title:title,
      content:value,
      _id:pasteId ||
      Date.now().toString(36),
      createdAt:new Date().toISOString()
    }
    if(pasteId){
      //update
      dispatch(updateToPastes(paste))


    }
    else{
      // create
      dispatch(addToPastes(paste))

    }
    // after creation or updation
    setTitle('')
    setValue('')
    setSearchParams({})

  }


  return (
    <div className="flex flex-col items-center">
      <div className="flex flex-row place-content-between">
        <input
          className="p-2 rounded-2xl mt-2 bg-white text-black"
          type="text"
          placeholder="enter title here"
          value={title}
          required
          onChange={(e) => setTitle(e.target.value)}
        />
        <button className="bg-blue-500 ml-2 rounded-xl pt-1 pb-1 pl-2 pr-2 mt-2 hover:bg-blue-600"
        onClick={createPaste}>
          {
            pasteId?"Update Paste":"Create Paste"
          }
        </button>
      </div>
      <div className="mt-10">
        <textarea className="bg-white rounded-xl min-w-[80vw] h-[70vh] p-4 text-black" placeholder="enter content here"
        value={value}
        onChange={(e)=>setValue(e.target.value)} 
        rows={20}
        required>

        </textarea>
      </div>
    </div>
  );
};

export default Home;
