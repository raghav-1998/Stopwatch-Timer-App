import { useState } from "react";
import ControlTimeButtons from "./ControlTimeButtons";
import TimeInput from "./TimeInput";
import TimeDisplay from "./TimeDisplay";
import ProgressRing from "./ProgressRing";
import "../css/Timer.css";

export default function Timer(){
    const [inputTime, setInputTime] = useState({ hours: "", minutes: "", seconds: "" });
    const [status, setStatus] = useState("idle");
    const [totalMs,   setTotalMs]   = useState(0);   // fixed reference for ring %
    const [remaining, setRemaining] = useState(0);   // counts down

    const isSetup   = status === "idle";
    const isDone    = status === "done";

    const handleStart=()=>{
        const { hours, minutes, seconds } = inputTime;
        console.log("Input time:", { hours, minutes, seconds });
        //console.table({parsedHours: parseInt(hours), parsedMinutes: parseInt(minutes), parsedSeconds: parseInt(seconds) });
        const hr=parseInt(hours) || 0;
        const min=parseInt(minutes) || 0;
        const sec=parseInt(seconds) || 0;
        const ms = (hr * 3600 + min * 60 + sec) * 1000;
        console.log("Starting timer for", ms, "ms");
        if (ms === 0) return;          // nothing entered — do nothing
        setTotalMs(ms);
        setRemaining(ms);
        console.log(remaining)
        setStatus("running");
    }

    const handleRestart=()=>{
        setRemaining(totalMs);
        setStatus("running");
    }

    const handleReset=()=>{
        setStatus("idle");
        setRemaining(0);
        setTotalMs(0);
        setInputTime({ hours: "", minutes: "", seconds: "" });
    }
    return(
        <div className="card">
        {/* <TimeInput/> */}
            {isSetup && (
                <TimeInput
                hours={inputTime.hours}
                minutes={inputTime.minutes}
                seconds={inputTime.seconds}
                onInputChange={setInputTime}
                />
            )}

            {!isSetup && (
                <>
                {/* Progress ring wraps TimeDisplay */}
                <div className="ringWrap">
                    <ProgressRing remaining={remaining} total={totalMs} status={status} />
                    {/* TimeDisplay floated in the center of the ring */}
                    <div className="displayOverlay">
                        <TimeDisplay elapsedTime={remaining} status={status} />
                    </div>
                </div>
                </>
            )}

            {isDone && (
                <div className="doneBanner">
                ⏰ Time's up!
                </div>
            )}
            <ControlTimeButtons inputTime={inputTime} status={status} onStatusChange={setStatus} onStart={handleStart} onRemainingChange={setRemaining} onRestart={handleRestart} onReset={handleReset} />
        </div>
        
    )
}