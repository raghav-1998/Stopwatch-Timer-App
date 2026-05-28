import { useState } from 'react';
import '../css/TabBar.css';
export default function TabBar({onTabChange,activeTab}){
    return(
        <div className='tabbar'>
            <button className={`tabbar__button ${activeTab === "stopwatch" ? "active" : ""}`} onClick={()=>onTabChange("stopwatch")}>
                Stopwatch
            </button>
            <button className={`tabbar__button ${activeTab === "timer" ? "active" : ""}`} onClick={()=>onTabChange("timer")}>
                Timer
            </button>
        </div>
    )
}