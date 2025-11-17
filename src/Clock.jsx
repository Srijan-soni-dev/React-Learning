import { useEffect, useState } from "react"

const Clock=({color})=>{
    const [time,setTime] = useState(0);

    useEffect(()=>{
        setInterval(()=>{
            setTime(new Date().toLocaleTimeString());
        }, 1000) 
    }, [])
    return(
        <div>
            <h1>Digital Clock</h1>
             <h2
             style={{color:color, backgroundColor:"black", width:"150px", padding :"10px", borderRadius:"5px"}}
             >{time}</h2>
            </div>
    )
}

export default Clock
