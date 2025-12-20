import { useState } from "react";
import Sidebar from "./Components/Sidebar";
import Dashboard from "./Components/Dashboard";

function App() {
  const [categories, setCategories] = useState([]);

  return (
    <div className="flex min-h-screen">
      <Sidebar
        categories={categories}
        setCategories={setCategories}
      />
      <Dashboard
        categories={categories}
      />
    </div>
  );
}

export default App;
