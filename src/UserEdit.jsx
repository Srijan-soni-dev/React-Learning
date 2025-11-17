import { useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import { useState } from "react";

function UserEdit() {
    const { id } = useParams();
    const [name, setName] = useState("");
    const [age, setAge] = useState("");
    const [email, setEmail] = useState("");
    const url = "http://localhost:3000/users/" + id;
    const navigate = useNavigate();

    useEffect(() => {
        getUserData();
    }, []);
    const getUserData = async () => {
        let response = await fetch(url);
        response = await response.json();
        console.log(response);

        setName(response.name);
        setEmail(response.email);
        setAge(response.age);

    }


    const updateUser = async () => {
        console.log(name, age, email);
        let response = await fetch(url, {
            method: "Put",
            body: JSON.stringify({ name, age, email })
        });
        response = await response.json();
        console.log(response);
        if (response) {
            alert("User updated successfully");
            navigate("/");
        }
    }
    return (
        <div style={{ textAlign: 'center' }}>
            <h1>Edit User Details</h1>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter Name" />
            <br />
            <br />
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter Email" />
            <br />
            <br />
            <input type="text" value={age} onChange={(e) => setAge(e.target.value)} placeholder="Enter Age" />
            <br />
            <br />
            <button onClick={updateUser}>Update</button>
        </div>
    );
}
export default UserEdit;