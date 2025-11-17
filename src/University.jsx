import { NavLink, Outlet } from "react-router";

export default function University() {
  return <div className="university" style={{textAlign:'center'}}>
    <h1>University Page</h1>
    <NavLink className="link" to="students">Students</NavLink>
    <NavLink className="link" to="department">Department</NavLink>
    <NavLink className="link" to="details">Details</NavLink>
    <Outlet />
  </div>;
}
