import '../css/TimeInput.css';
import { useState } from "react";

export default function TimeInput({ hours, minutes, seconds, onInputChange }){
    // const [inputHours, setInputHours] = useState("");
    // const [inputMinutes, setInputMinutes] = useState("");
    // const [inputSeconds, setInputSeconds] = useState("");
    const[errorHours, setErrorHours] = useState("");
    const[errorMinutes, setErrorMinutes] = useState("");
    const[errorSeconds, setErrorSeconds] = useState("");

    const presetMap = {
        "1 min":  { hours: 0, minutes: 1, seconds: 0 },
        "5 min":  { hours: 0, minutes: 5, seconds: 0 },
        "10 min": { hours: 0, minutes: 10, seconds: 0 },
        "25 min": { hours: 0, minutes: 25, seconds: 0 },
        "1 hr":   { hours: 1, minutes: 0, seconds: 0 },
    };

    const handlePresetClick = (presetKey) => {
        const preset = presetMap[presetKey];
        onInputChange({
            hours: preset.hours,
            minutes: preset.minutes,
            seconds: preset.seconds,
        });
    };
    
    const handleHoursChange = (e) => {
        onInputChange({hours, minutes, seconds , hours: e.target.value ||0});
        if(e.target.value < 0 || e.target.value > 99){
            setErrorHours("Hours must be between 0 and 99");
            return;
        }
        setErrorHours("");
    }

    const handleMinutesChange = (e) => {
        onInputChange({hours, minutes, seconds , minutes: e.target.value || 0 });
        if(e.target.value < 0 || e.target.value > 59){
            setErrorMinutes("Minutes must be between 0 and 59");
            return;
        }
        setErrorMinutes("");
    }

    const handleSecondsChange = (e) => {
        onInputChange({hours, minutes, seconds , seconds: e.target.value || 0 });
        if(e.target.value < 0 || e.target.value > 59){
            setErrorSeconds("Seconds must be between 0 and 59");
            return;
        }
        setErrorSeconds("");
    }

    return(
        <section className="set-duration">
            <div className="set-duration__heading">
                <h3 className="set-duration__title">Set Duration</h3>
                <p className="set-duration__subtitle">Pick the hours, minutes, and seconds for your session.</p>
            </div>

            <div className="set-duration__inputs">
                <label className="sd-field">
                    <span className="sd-label">Hours</span>
                    <input className="sd-input" 
                    type="number" 
                    min="0" 
                    max="99" 
                    step="1" 
                    name="hours" 
                    placeholder="0"
                    value={hours}
                    onChange={handleHoursChange} />
                    {errorHours && <span className="error">{errorHours}</span>}
                </label>

                <label className="sd-field">
                <span className="sd-label">Minutes</span>
                <input className="sd-input" 
                type="number" 
                min="0" 
                max="59" 
                step="1" 
                name="minutes" 
                placeholder="0"
                value={minutes}
                onChange={handleMinutesChange} />
                {errorMinutes && <span className="error">{errorMinutes}</span>}
                </label>

                <label className="sd-field">
                <span className="sd-label">Seconds</span>
                <input className="sd-input" 
                type="number" 
                min="0" 
                max="59" 
                step="1" 
                name="seconds" 
                placeholder="0"
                value={seconds}
                onChange={handleSecondsChange} />
                {errorSeconds && <span className="error">{errorSeconds}</span>}
                </label>
            </div>

            <div className="set-duration__presets" aria-label="Quick presets">
                <span className="sd-label">Presets</span>
                <button type="button" className="pill" onClick={() => handlePresetClick("1 min")}>1 min</button>
                <button type="button" className="pill" onClick={() => handlePresetClick("5 min")}>5 min</button>
                <button type="button" className="pill" onClick={() => handlePresetClick("10 min")}>10 min</button>
                <button type="button" className="pill" onClick={() => handlePresetClick("25 min")}>25 min</button>
                <button type="button" className="pill" onClick={() => handlePresetClick("1 hr")}>1 hr</button>
            </div>
        </section>
    )
}