import '../css/ControlTimeButtons.css';
import { useEffect } from "react";
export default function ControlTimeButtons({inputTime,status,onStatusChange,onStart,onRemainingChange,onRestart,onReset}){
    const handleStart=()=>{
        onStart();
    }

    
    let timer;
    useEffect(() => {
    if (status === "running") {
      timer= setInterval(() => {
        onRemainingChange(prev => {
          if (prev <= 10) {
            // Time's up — clear interval and flip to done
            clearInterval(timer);
            onStatusChange("done");
            return 0;
          }
          return prev - 10;
        });
      }, 10);
    } else {
      clearInterval(timer);
    }
 
    return () => clearInterval(timer);
  }, [status]);
    return(
        <div className="control-buttons">
        {
            status === "idle" && (
                <button className="btn btn-primary" onClick={handleStart} disabled={inputTime?.hours === "" && inputTime?.minutes === "" && inputTime?.seconds === ""}>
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

        {
            status === "done" && (
                <button className="btn btn-primary" onClick={onRestart}>
                    <span className="btn-icon">▶</span>
                    Restart
                </button>
            )
        }

            <button className="btn btn-outline-danger" onClick={onReset}>
                <span className="btn-icon">⟲</span>
                Reset
            </button>
        </div>
    )
}