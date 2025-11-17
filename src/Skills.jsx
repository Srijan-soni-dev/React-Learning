import { useState } from "react"

function Skills(){
  const [skills,setSkills]=useState([]);
  const handleSkills =(event)=>{
     console.log(event.target.value, event.target.checked);
     if(event.target.checked){
      setSkills([...skills,event.target.value])
     }else{
      setSkills([...skills.filter((item)=>item!=event.target.value)])
     }
     
  }
    return(
        <div>
           <h1>Select Your Skill</h1>
             <input onChange={handleSkills} type="checkbox" id ="php" value="php"/>
             <label htmlFor="php">PHP</label>
             <br />
              <br />

             <input onChange={handleSkills} type="checkbox" id ="java" value="java"/>
             <label htmlFor="java">JAVA</label>
              <br />
               <br />

             <input onChange={handleSkills} type="checkbox" id ="javaScript" value="javaScript"/>
             <label htmlFor="javaScript">Java Script</label>
              <br />
               <br />

             <input onChange={handleSkills} type="checkbox" id ="react" value="react"/>
             <label htmlFor="react">React</label>

             <h1>{skills.toString()}</h1>
        </div>
    )
}

export default Skills