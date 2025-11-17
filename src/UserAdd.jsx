import { useState } from "react";
function UserAdd() {
    const[name,setName]=useState("");
    const[age,setAge]=useState("");
    const[email,setEmail]=useState("");

    const createUser = async () => {
        console.log(name, age, email);
        const url = "http://localhost:3000/users";
        let response = await fetch(url, {
            method: "POST",
            body: JSON.stringify({name,age,email}),
            
        });
        response = await response.json();
        if(response){
            alert("User added successfully");
        }
    }
    return(
        <div>
            <h2>Add New User</h2>
            <input type="text" onChange={(event)=>setName(event.target.value)} placeholder="Enter user name" />
            <br /> <br />
            <input type="text" onChange={(event)=>setAge(event.target.value)} placeholder="Enter Age" />
            <br /> <br />
            <input type="email" onChange={(event)=>setEmail(event.target.value)} placeholder="Enter email" />
            <br /> <br />
            <button  onClick={createUser}>Add User</button>
        </div>
    )
}
export default UserAdd;