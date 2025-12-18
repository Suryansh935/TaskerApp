import React, { useState } from 'react';
import Logo from "./Assets/Logo.png";
import TaskFill from "./Assets/taskFill.png";
import folder from "./Assets/folderFill.svg";
import arrow from "./Assets/arrow.svg";
import add from "./Assets/add.svg";
import settings from "./Assets/settingsFill.svg"

const Sidebar = () => {
  const [showCategories, setShowCategories] = useState(true);
  const [categories, setCategories] = useState([]);
  const [newCategory, setNewCategory] = useState("");
  const [isAdding, setIsAdding] = useState(false);
  const [activeItem, setActiveItem] = useState("Tasks"); // Default to Tasks


  // Logic to handle adding the category
  const handleAddCategory = () => {
    if (!newCategory.trim()) {
      setIsAdding(false);
      return;
    }

    const colors = [
      "bg-red-400",
      "bg-yellow-400",
      "bg-blue-400",
      "bg-green-400",
      "bg-purple-400",
    ];

    setCategories((prev) => [
      ...prev,
      {
        id: Date.now(),
        name: newCategory,
        colors: colors[Math.floor(Math.random() * colors.length)],
      },
    ]);

    setNewCategory(""); // Reset input
    setIsAdding(false); // Hide input field
  };

  return (
    <aside className="w-[230px] min-h-screen bg-[#F9F9F9] px-6 py-8 shadow-sm">
      {/* Logo */}
      <div className="flex justify-center">
        <img src={Logo} alt="logo" className="w-12 h-12" />
      </div>

      <nav className="space-y-2 mt-16 ml-1">
        {/* Tasks Link */}
        <div onClick={()=>setActiveItem("Tasks")} className={`flex items-center gap-3 px-4 py-3 rounded-lg text-black cursor-pointer transition-colors ${
          activeItem==="Tasks"
          ?"bg-[#F0EBFA] text-[#9171E4]"
          :"text-gray-500 hover:bg-gray-100"
        }`} >
          <img src={TaskFill} alt="tasks" className={`w-5 h-5 ${activeItem === "Tasks" ? "" : "opacity-60"}`} />
          <span className="font-medium">Tasks</span>
        </div>

        {/* Categories Header Toggle */}
        <div 
          className="flex items-center justify-between text-gray-600  rounded-lg cursor-pointer px-4 py-3" 
          onClick={() => setShowCategories(prev => !prev)}
        >
          <div className="flex items-center gap-3">
            <img src={folder} alt="categories" className="w-5 h-5" />
            <span className="font-medium">Categories</span>
          </div>
          <img 
            src={arrow} 
            alt="toggle" 
            className={`w-4 h-4 transition-transform duration-200 ${showCategories ? "rotate-180" : "rotate-0"}`} 
          />
        </div>

        {/* Category List Content */}
        {showCategories && (
          <div className="ml-8 mt-2 space-y-2 text-sm">
            {categories.length === 0 && !isAdding && (
              <p className="text-black text-xs">No Categories</p>
            )}

            {/* Rendered Categories */}
            {categories.map((cat) => (
              <div key={cat.id} onClick={()=>setActiveItem()} className= {`flex items-center gap-2 py-1 ${
                activeItem===cat.name
                ? "bg-[#F0EBFA] text-black"
                   :"text-gray-500 hover:bg-gray-100"
              }`}>
                <span className={`w-[10px] h-[10px] rounded-[3px] shrink-0 ${cat.colors}`}></span>
                <span className="text-[#747474] text-[13px] font-medium group-hover:text-black transition-colors">{cat.name}</span>
              </div>
            ))}

            {/* Toggleable Input Field */}
            {isAdding ? (
              <div className="mt-1 px-2 ">
                <input
                  autoFocus
                  type="text"
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAddCategory()}
                  placeholder="Category name..."
                  onBlur={() => !newCategory && setIsAdding(false)}
                  className="w-full px-2 py-1 rounded text-black text-xs outline-none"
                />
                <button 
                  onClick={handleAddCategory} 
                  className="text-xs text-black font-bold"
                >
                  Add
                </button>
              </div>
            ) : (
              /* The Plus Button */
              <button 
                onClick={(e) => {
                  e.stopPropagation(); // Prevents collapsing the menu when clicking plus
                  setIsAdding(true);
                }} 
                className="mt-2 flex items-center gap-2 text-black transition-colors"
              >
                <img src={add} className="h-3 w-3" alt="add" />
                <span className="text-xs font-medium">Add Category</span>
              </button>
            )}
          </div>
        )}
        <div onClick={() => setActiveItem("Settings")}  className={`flex items-center gap-3 px-4 py-2 rounded-lg cursor-pointer transition-colors ${activeItem === "Settings" 
      ? "bg-[#F0EBFA] text-black"
          :"text-gray-500 hover:bg-gray-100"
  }`}
>
  <img src={settings} alt="settings" className="w-5 h-5 opacity-60" />
  <span className="font-medium text-sm">Settings</span>
</div>
      </nav>
    </aside>
  );
};

export default Sidebar;
