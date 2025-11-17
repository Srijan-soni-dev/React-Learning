import { Link, useParams } from "react-router"

export default function UserList() {
  
const paramsDate = useParams();

    return (
        <div>
            <h1>User List Page</h1>
            <h3>User ID: {paramsDate.id}</h3>
            <h4><Link to="/users">Back</Link></h4>
        </div>
    )
}