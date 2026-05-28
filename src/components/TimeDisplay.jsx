import '../css/TimeDisplay.css';
export default function TimeDisplay({status,elapsedTime}){
    //const status = "Stopped"
  //const statusVariant = "idle"// "idle" | "running" | "paused"
  // const time = "00:00:00"
  // const ms = "000"
//   const fullTime = "00:00:00:000"
  const ms = String(elapsedTime % 1000).padStart(3,"0");
  const totalSeconds = Math.floor(elapsedTime / 1000);
  const seconds = String(totalSeconds % 60).padStart(2,"0");  
  const totalMinutes = Math.floor(totalSeconds / 60);
  const minutes = String(totalMinutes % 60).padStart(2,"0");
  const hours = String(Math.floor(totalMinutes / 60)).padStart(2,"0");
  const time = `${hours}:${minutes}:${seconds}`;
  console.table({elapsedTime,ms,totalSeconds,seconds,totalMinutes,minutes,hours})
  return (
    <div className="time-display">
      <div className="time-display__status">
        <span className={`status-dot status-dot--${status}`} />
        <span className="status-text">{status}</span>
      </div>

      <div className="time-display__primary">
        <span className="time-big">{time}</span>
        <span className="time-ms">{ms}</span>
      </div>

      <div className="time-display__secondary">
        HH:MM:SS:MS
      </div>
    </div>
  )
}