import { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router";

export default function UserListApi() {
  const [apiData, setApiData] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const url = "http://localhost:3000/users";

  useEffect(() => {
    setLoading(true);
    getApiData();
  }, [])

  const getApiData = async () => {
    let response = await fetch(url);
    response = await response.json();
    console.log(response);
    setApiData(response);
    setLoading(false);
  }

  const deleteUser = async (id) => {
    let response = await fetch(url+'/'+id, {
        method: "delete",
    });
      response = await response.json();
      if(response){
        alert("User deleted successfully");
        getApiData();
      }
    };
  
    const editUser=(id)=> {
      navigate('/edit/'+id);
    }
  return (
    <div>

      <ul className="user-list-head User-list">
        <li>Name</li>
        <li>Email</li>
        <li>Age</li>
        <li>Actions</li>
      </ul>

      {
        !loading ?
          apiData.map((user) => (
            <ul className="User-list">
              <li>{user.name}</li>
              <li>{user.email}</li>
              <li>{user.age}</li>
              <li><button onClick={() => deleteUser(user.id)}>Delete</button>
                  <button onClick={() => editUser(user.id)}>Edit</button>
              </li>
            </ul>



          ))
          : (<h2>Loading...</h2>)
      }




    </div>
  )
}