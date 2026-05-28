import { useState } from "react"
import TabBar from "./components/TabBar.jsx"
import Stopwatch from "./components/Stopwatch.jsx"
import Timer from "./components/Timer.jsx"

function App() {
  const [activeTab, setActiveTab]=useState("stopwatch")
  const handleActiveTab=function(tabVal){
    setActiveTab(tabVal)
  }
  return(
    <>
      <TabBar onTabChange={handleActiveTab} activeTab={activeTab}/>
      <div className="app-content">
        {activeTab==="stopwatch"?<Stopwatch/>:<Timer/>}
      </div>
    </>
  )
}

export default App
