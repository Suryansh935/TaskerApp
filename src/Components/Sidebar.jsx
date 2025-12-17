import React from 'react'
import Logo from "./Assets/Logo.png";
import Task from "./Assets/task.png"
import TaskFill from "./Assets/taskFill.png";
import folder from "./Assets/folder.svg";
import setting from "./Assets/settings.svg";
import settingFill from "./Assets/settingsFill.svg";
import arrow from "./Assets/arrow.svg";
import { useState } from "react";

const Sidebar = () => {
    const[showCategories,setShowCategories]=useState(true);
    const[categories,setCategories]=useState([]);
    const[newCategory,setNewCategory]=useState("");
    const addCategory=()=>{
      if(!newCategory.trim()) return;
      const colors=[
      "bg-red-400",
      "bg-yellow-400",
      "bg-blue-400",
      "bg-green-400",
      "bg-purple-400",
      ]
      setCategories((prev)=>[
          ...prev,{
                id:Date.now(),
                name:newCategory,
                colors:colors[Math.floor(Math.random() * colors.length)]
          }
      ]);
       setNewCategory("");
    }
  return (
     <aside className="w-[230px] min-h-screen bg-white px-6 py-8 shadow-sm">
      
   {/*Logo*/}
     <div className="flex justify-center ">
        <img src={Logo} alt="logo" className="w-12 h-12" />
      </div>
      {/*Menu*/}
      
      <nav className="space-y-2 mt-16 ml-1 ">
        <div className="flex items-center gap-3 px-4 py-3 rounded-lg bg-[#E5D0FF] text-black cursor-pointer">
                   <img src={TaskFill} alt="tasks" className="w-5 h-5" />
          <span className="font-medium ">Tasks</span>
        
        </div>
        {/*Categories*/}
        <div className="flex items-center gap-3 text-black" onClick={()=>setShowCategories(prev => !prev)}>{/*Toggle*/}
          {/*Header*/}
          <div className="flex items-center justify-between cursor-pointer">
          <div className="flex items-center gap-3 px-4 py-3 rounded-lg bg-[#E5D0FF] text-black cursor-pointer">
            <img src={folder} className="w-5 h-5"/>
            <span className='font-medium'>categories</span>
          </div>
          <div className="flex items-center px-4 py-4 rounded-lg bg-[#E5D0FF] text-black cursor-pointer">
          <img src={arrow} alt="toggle" className={`w-4 h-4 bg-[#E5D0FF] transition-transform duration-200 ${showCategories?"rotate-180":"rotate-0"}"}` }/>
          </div>
        </div>
        {/*Category List*/}
        {showCategories &&(
          <div className=""></div>
        )}

        </div>

      </nav>
    </aside>
  )
}

export default Sidebar
