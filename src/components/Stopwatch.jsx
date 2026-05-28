import {useState, useEffect } from "react";
import ControlButtons from "./ControlButtons";
import TimeDisplay from "./TimeDisplay";
import LapList from "./LapList";
import "../css/Stopwatch.css";
export default function Stopwatch(){
    const [status, setStatus] = useState("idle");
    const[elapsedTime,setElapsedTime]=useState(0)
    const [laps, setLaps] = useState([]);
    //const timeRef = useRef(null);
    
    const handleReset = ()=>{
        setStatus("idle");
        setElapsedTime(0);
        setLaps([]);
    }

    const handleLap = ()=>{
        if(status!=="running") return;
        setLaps(prev=>[...prev, elapsedTime]);
    }
    return(
        <div className="stopwatch-container">
        <TimeDisplay status={status} elapsedTime={elapsedTime} />
        <ControlButtons status={status} onStatusChange={setStatus} elapsedTime={elapsedTime} onElapsedTimeChange={setElapsedTime} onStatusReset={handleReset} onLap={handleLap} />
        {(status === "running" || status === "paused") && <LapList laps={laps} />}
        </div>
    )
}