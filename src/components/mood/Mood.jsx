import "./Mood.css"
import { useState } from "react"

function Mood(){
    const[moods, setMoods] = useState({
        currentMood : "😶 Netural",
        happy: "Happy 😁",
        sad: "Sad 😢",
        angry: "Angry 😡"
    })
    return (
        <div id="mood">
            <p>{moods.currentMood}</p>
            <button id="happy" onClick={()=>{
                setMoods({...moods, currentMood : moods.happy})
            }}>Happy 😁</button>
            <button id="sad" onClick={()=>{
                setMoods({...moods, currentMood : moods.sad})
            }}>Sad 😢</button>
            <button id="angry" onClick={()=>{
                setMoods({...moods, currentMood : moods.angry})
            }}>Angry 😡</button>
        </div>
    )
}

export default Mood;