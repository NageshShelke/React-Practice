import React from "react";
import { useState } from "react";

const Chipinput = () => {
  const [chips, setChips] = useState([]);
  const [inputText, setInputText] = useState("");

  const handlekey = (e) =>{
    if(e.key === "Enter" && inputText !==""){
        setChips((prev) => [...prev, inputText]);
        setInputText("")
    }
  }
  
  const handledelete = (index) =>{
    setChips((prev) => prev.filter((_, i) => i !== index));
  }

  return (
    <div className="flex justify-center items-start mt-40 min-h-screen">
      <div className="flex flex-col gap-2 items-center">
        <input type="text" className="border w-sm p-1 rounded-md" 
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => handlekey(e)}
        />
        <div className="flex gap-2">
          {chips.map((chip,index) => {
            return (
              <p className="bg-gray-200 px-3 py-1 rounded-full" key={chip}>
                {chip} <span className="text-red-500 ml-3 cursor-pointer" onClick={()=> handledelete(index)}>X</span>
              </p>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Chipinput;
