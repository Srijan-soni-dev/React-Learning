import { useContext } from "react"
import { UserContext } from "./ContextData";

export default function Subject() {
    const subject = useContext(UserContext);
    return(
        <div style={{background:"lightcoral", padding:10}}>
            <h1>Subject is : {subject}</h1>
        </div>
    )
}