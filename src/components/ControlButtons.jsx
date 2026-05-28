import { useEffect } from 'react';
import '../css/ControlButtons.css';
export default function ControlButtons({status, onStatusChange, elapsedTime, onElapsedTimeChange, onStatusReset,onLap}) {
    let timer;
    useEffect(
        ()=>{
            if(status === "running"){
                timer = setInterval(()=>{
                    onElapsedTimeChange(prev=>prev+10)
                },10)
            }else{
                clearInterval(timer)
            }
            return ()=> clearInterval(timer);
        },[status]
    )
    return(
        <div className="control-buttons">
            <button className="btn btn-secondary" onClick={onLap}>
                <span className="btn-icon">🏁</span>
                Lap
            </button>
        {
            status=== "idle" && (
                <button className="btn btn-primary" onClick={()=>onStatusChange("running")}>
                    <span className="btn-icon">▶</span>
                    Start
                </button>
            )
        }
        {
            status === "running" && (
                <button className="btn btn-primary" onClick={()=>onStatusChange("paused")}>
                    <span className="btn-icon">⏸</span>
                    Pause
                </button>
            )
        }
        {
            status === "paused" && (
                <button className="btn btn-primary" onClick={()=>onStatusChange("running")}>
                    <span className="btn-icon">▶</span>
                    Resume
                </button>
            )
        }
            <button className="btn btn-outline-danger" onClick={onStatusReset}>
                <span className="btn-icon">⟲</span>
                Reset
            </button>
        </div>
    )
}