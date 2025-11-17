import{Link} from "react-router"
import './header.css'
export default function NavBar() {

    return<div className="Header">
        
           <div>
<Link className="link">Logo</Link>
           </div>

           <div>
            <ul>
                <li><Link className="link" to="/">Home</Link></li>
                <li><Link className="link" to="/about">About</Link></li>
                <li><Link className="link" to="/login">Login</Link></li>
                <li><Link className="link" to="/university">University</Link></li>
                <li><Link className="link" to="/users">Users</Link></li>
                <li><Link className="link" to="/users/list">List</Link></li>
            </ul>
           </div>
        </div>
    
 }     

{/* <Link to="/"><h1>Home</h1></Link> */}
            // <Link to="/about"><h1>About</h1></Link>
            // <Link to="/login"><h1>Login</h1></Link>

   