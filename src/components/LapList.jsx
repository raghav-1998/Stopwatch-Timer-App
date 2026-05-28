import '../css/LapList.css';
import { useEffect, useRef } from 'react';
export default function LapList({ laps }){
    const listRef=useRef(null);

    useEffect(()=>{
        if(listRef.current){
            listRef.current.scrollTop = listRef.current.scrollHeight;
        }
    }, [laps])
    const formatTime = (elapsed)=>{
        const ms = elapsed % 1000;
        const totalSeconds = Math.floor(elapsed / 1000);
        const seconds = totalSeconds % 60;
        const minutes = Math.floor(totalSeconds / 60) % 60;
        const hours = Math.floor(totalSeconds / 3600);
        const pad = num => String(num).padStart(2, "0");
        const lapLabel = `${pad(hours)}:${pad(minutes)}:${pad(seconds)}.${String(ms).padStart(3,"0")}`;

        return lapLabel;
    }


    return(
        <section className="lap-list">
            <div className="lap-list__header">
                <span>Lap</span>
                <span>Time</span>
                <span>Diff</span>
            </div>
            <div className="lap-list__body" ref={listRef}>
                {laps.length === 0 ? (
                    <div className="lap-list__empty">No laps recorded</div>
                ) : (
                    laps.map((lap, index) =>{
                        const diff=index === 0 ? lap : lap - laps[index - 1];
                        return(
                            <div key={index} className="lap-list__row">
                                <span className="lap-list__index">Lap {index + 1}</span>
                                <span className="lap-list__time">{formatTime(lap)}</span>
                                <span className="lap-list__diff">{formatTime(diff)}</span>
                            </div>
                    )})
                )}
            </div>
        </section>
    )
}