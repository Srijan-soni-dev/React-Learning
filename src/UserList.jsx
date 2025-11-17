import { Link } from "react-router";


    export default function UserList() {
        const userData=[
            {id:1, name:"Alice"},
            {id:2, name:"Bob"},
            {id:3, name:"Charlie"},
            {id:4, name:"Alice"},
            {id:5, name:"Bob"},
            {id:6, name:"Lucifer"},
        ];
        return(
        <div style={{marginLeft:'20px'}}>
            <h1>User List Page</h1>
            {
                userData.map((item)=>(
                    <div key={item.id}>
                        <h4>{<Link to={"/users/"+ item.id}>{item.name}</Link>}</h4>
                    </div>
                ))
            }
        </div>
    )
}