import { Suspense,lazy, use, useEffect, useReducer, useRef, useState } from "react"
import { useActionState } from 'react';
import styled from "styled-components";
import User from "./User"
import Skills from "./Skills";
import Clock from "./clock";
import { useFormStatus } from "react-dom";
import College from "./College";
import { UserContext } from "./ContextData";
import useToggle from "./useToggle";
import { NavLink, Route, Routes } from "react-router";
import Home from "./Home";
import About from "./About";
import Login from "./Login";
import NavBar from "./Navbar";
import University from "./University";
import Students from "./Students";
import Department from "./Department";
import Details from "./Details";
import PageNotFound from "./PageNotFound";
import UserList from "./UserList";
import UserDetail from "./UserDetail";
import "./App.css"
import UserListApi from "./UserListApi";
import UserAdd from "./UserAdd";
import UserEdit from "./UserEdit";
const LazyLoading =lazy(() => import ("./LazyLoading"));

const emptyData = {
  name: "",
  password: "",
  email: "",
  city: "",
  address: ""
};
const reducer = (data, action) => {
  return{...data,[action.type]:action.val}
  
}

function App() {
const [load,setLoad]= useState (false);




const[state,dispatch]= useReducer(reducer,emptyData)
// console.log(state);
      



  const [formName, setFormName] = useState('');
  const [formNameErr, setFormNameErr] = useState();

  const [formPass, setFormpass] = useState('');
  const [formPassErr, setFormPassErr] = useState();

  const handleName = (event) => {
    console.log(event.target.value);
    if (event.target.value.length > 5) {
      setFormNameErr("Please enter valid user name. only 5 character allowed");
    } else {
      setFormNameErr()
    }
  }

  const handlePassword = (event) => {
    let regex = /^[A-Z0-9]+$/i
    if (regex.test(event.target.value)) {
      setFormPassErr()

    } else {
      setFormPassErr("Please enter valid password. only numbers & alphabets allowed");
    }
  }




  const [usersData, setUsersData] = useState([]);


  useEffect(() => {
    getUserData();
  }, [])

  async function getUserData() {
    const url = "https://dummyjson.com/users";
    let response = await fetch(url);
    response = await response.json();
    // console.log(response.users);
    setUsersData(response.users);
  }

  console.log(usersData);



  const [value, toggleValue] = useToggle(true);



  const [subject, setSubject] = useState("Math");



  const previewSubmit = async (previousData, formData) => {

    let name = formData.get('name');
    let password = formData.get('password');

    await new Promise(res => setTimeout(res, 2000));

    // console.log("previewSubmit Called", name, password);
    if (name && password) {
      return { message: "Form Submitted Successfully", name, password }
    } else {
      return { message: "Form Submission Failed", name, password }
    }
  }
  const [data, action, pending] = useActionState(previewSubmit, undefined)



  const handleSubmit = async () => {
    await new Promise(res => setTimeout(res, 2000));
    console.log("Form Submitted");
  }

  function CustomerForm() {
    const { pending } = useFormStatus();
    return (
      <div>

        <input type="text" placeholder="Enter Name " />
        <br />
        <br />
        <input type="password" placeholder="Enter Password" />
        <br />
        <br />
        <button disabled={pending}>{pending ? "Submitting..." : "Submit"}</button>

      </div>
    )
  }



  const inputRef = useRef(null);

  const inputUpdate = () => {
    inputRef.current.value = 1000;
    inputRef.current.focus();
  }





  const Heading = styled.h1`
  color: Black;
  background-color: White;
  border: 2px solid black;
  padding: 10px;
  text-align: center;
 `;





  const [count, setCount] = useState(0);
  const [datas, setDatas] = useState(0);
  function callOnce() {
    console.log("Function Called");
  }

  useEffect(() => {
    callOnce();
  }, [])


  const userNames = ['Radhe', 'Shyam', 'Hanumaan'];

  const userData = [
    {
      name: 'Radhe',
      age: '18',
      Email: "radhe@gmail.com",
      id: 1
    },
    {
      name: 'Shyam',
      age: '52',
      Email: "shyam@gmail.com",
      id: 2
    },
    {
      name: 'Hanumaan',
      age: '35',
      Email: "hanumaan@gmail.com",
      id: 3
    },
  ]
  // function operation(a,b,op){
  //    if (op=="+"){
  //       return a+b;
  //    }else if (op=="-"){
  //       return a-b;
  //    }else{
  //       return a*b;
  //    }
  // }



  // function callBack(){
  //    alert("Function Called")
  // }

  // const fruit = (name) => {
  //     alert(name);
  // }



  // const [fruit, setFruit] = useState("Apple");
  // const handleFruit=()=>{
  //   setFruit("Banana");
  // }



  const [display, setDisplay] = useState(false)



  // let userObject = {
  //   name : "Srijan Soni",
  //   age : "18",
  //   email : "srijan.soni27@gmail.com",
  // }


  // const [val, setVal] = useState ("Srijan Soni")



  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");




  const [gender, setGender] = useState("female")

  const [color, setColor] = useState('red')

  const [cardStyle, setCardStyle] = useState(
    {
      border: "1px solid #cccccc3b",
      width: "200px",
      boxShadow: "1px 2px 3px 0px #cccccc57",
      margin: "10px",
    }
  );


  const updateTheme = (bgColor, textColor) => {
    setCardStyle({ ...cardStyle, backgroundColor: bgColor, color: textColor })
  }


  const [grid, setGrid] = useState(true);

  const handleForm = (event) => {
    event.preventDefault();
    const user = document.getElementById("user").value;
    const pass = document.getElementById("pass").value;
    console.log("User Name : ", user);
    console.log("User Password : ", pass);
  }





  const [users, setUsers] = useState([]);
  const [user, setUser] = useState("");
  const handleAddUser = () => {
    setUsers([...users, user]);
    setUser("");
  }

  return (
    <div>
      {/* <h1>{operation(50,20,"")}</h1> */}
      {/* <button onClick={callBack}>Click Me</button>
<button onClick={()=>fruit ("Banana")}>Banana</button>
<button onClick={()=>fruit("Apple")}>Apple</button> */}


      {/* <h1>{fruit}</h1>
<button onClick={handleFruit}>Change Fruit Name</button> */}




      {
        display ? <h1>Srijan Soni</h1> : null
      }
      {/* <User user = {userObject}/> */}


      {/* <input type="text" value = {val} onChange={(event)=>setVal(event.target.value)} placeholder="Enter Name " />
   <h1>{val}</h1>
   <button onClick={()=>setVal("")}>Clear Value</button> */}




      <form action="" method="get">
        <input type="text" placeholder="Enter Name " />
        <br />
        <br />
        <input type="password" placeholder="Enter Password" />
        <br />
        <br />
        <input type="text" placeholder="Enter Email" />
        <br />
        <br />
        <button>Submit</button>
      </form>


      <Skills />


      <h3>Select Gender</h3>
      <input type="radio" onChange={(event) => setGender(event.target.value)} name="gender" value={"male"} id="male" />
      <label htmlFor="male">Male</label>
      <input type="radio" onChange={(event) => setGender(event.target.value)} name="gender" value={"female"} id="female" />
      <label htmlFor="female">Female</label>
      <h2>Selected Gender : {gender} </h2>




      <table border="1">
        <thead>
          <tr>
            <td>id</td>
            <td>Name</td>
            <td>Email</td>
            <td>Age</td>

          </tr>


        </thead>
        <tbody>
          {
            userData.map((user) => (
              <tr>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.Email}</td>
                <td>{user.age}</td>

              </tr>
            ))
          }
        </tbody>
      </table>
      <Clock color={color} />
      <select onChange={(event) => setColor(event.target.value)}>
        <option value="red">Red</option>
        <option value="blue">Blue</option>
        <option value="green">Green</option>
      </select>

      <br />

      <button onClick={() => (setCount(count + 1))}>Counter {count}</button>
      <button onClick={() => (setDatas(datas + 1))}>Data {datas}</button>


      <h1>Inline style in ReactJS</h1>
      <button onClick={() => updateTheme('Gray', 'Green')}>Gray Theme</button>
      <button onClick={() => updateTheme('White', 'Black')} >Default Theme</button>
      <button onClick={() => setGrid(!grid)}> Toggle Grid</button>
      <div style={{ display: grid ? 'flex' : 'block', flexWrap: 'wrap' }}>
        <div style={cardStyle}>
          <img style={{ width: '200px' }} src="https://www.w3schools.com/howto/img_avatar.png" alt="" />
          <div style={{ padding: '5px' }}>
            <h4>Srijan Soni</h4>
            <p>Software developer</p>
          </div>
        </div>
        <div style={cardStyle}>
          <img style={{ width: '200px' }} src="https://www.w3schools.com/howto/img_avatar.png" alt="" />
          <div style={{ padding: '5px' }}>
            <h4>Srijan Soni</h4>
            <p>Software developer</p>
          </div>
        </div>
        <div style={cardStyle}>
          <img style={{ width: '200px' }} src="https://www.w3schools.com/howto/img_avatar.png" alt="" />
          <div style={{ padding: '5px' }}>
            <h4>Srijan Soni</h4>
            <p>Software developer</p>
          </div>
        </div>
        <div style={cardStyle}>
          <img style={{ width: '200px' }} src="https://www.w3schools.com/howto/img_avatar.png" alt="" />
          <div style={{ padding: '5px' }}>
            <h4>Srijan Soni</h4>
            <p>Software developer</p>
          </div>
        </div>
        <div style={cardStyle}>
          <img style={{ width: '200px' }} src="https://www.w3schools.com/howto/img_avatar.png" alt="" />
          <div style={{ padding: '5px' }}>
            <h4>Srijan Soni</h4>
            <p>Software developer</p>
          </div>
        </div>
        <div style={cardStyle}>
          <img style={{ width: '200px' }} src="https://www.w3schools.com/howto/img_avatar.png" alt="" />
          <div style={{ padding: '5px' }}>
            <h4>Srijan Soni</h4>
            <p>Software developer</p>
          </div>
        </div>
        <div style={cardStyle}>
          <img style={{ width: '200px' }} src="https://www.w3schools.com/howto/img_avatar.png" alt="" />
          <div style={{ padding: '5px' }}>
            <h4>Srijan Soni</h4>
            <p>Software developer</p>
          </div>
        </div>
        <div style={cardStyle}>
          <img style={{ width: '200px' }} src="https://www.w3schools.com/howto/img_avatar.png" alt="" />
          <div style={{ padding: '5px' }}>
            <h4>Srijan Soni</h4>
            <p>Software developer</p>
          </div>
        </div>
        <div style={cardStyle}>
          <img style={{ width: '200px' }} src="https://www.w3schools.com/howto/img_avatar.png" alt="" />
          <div style={{ padding: '5px' }}>
            <h4>Srijan Soni</h4>
            <p>Software developer</p>
          </div>
        </div>
        <div style={cardStyle}>
          <img style={{ width: '200px' }} src="https://www.w3schools.com/howto/img_avatar.png" alt="" />
          <div style={{ padding: '5px' }}>
            <h4>Srijan Soni</h4>
            <p>Software developer</p>
          </div>
        </div>


      </div>

      <Heading> Srijan soni</Heading>

      <form action="" method="post" onSubmit={handleForm}>
        <input type="text" id="user" placeholder="Enter User Name" />
        <br /><br />
        <input type="password" id="pass" placeholder="Enter User Passsword" />
        <br /><br />
        <button>Submit </button>
      </form>

      <h1>Forward Ref</h1>
      <input type="text" ref={inputRef} />
      <button onClick={inputUpdate}>Update Input</button>

      <h1>useFormStatus Hook</h1>
      <form action={handleSubmit}>
        <CustomerForm />
      </form>


      <h2>Total User : {users.length}</h2>
      <h2>Last User : {users[users.length - 1]}</h2>
      <h2>Unique User : {new Set(users).size}</h2>
      <input type="text" onChange={(event) => setUser(event.target.value)} placeholder="Add New User" />
      <button onClick={handleAddUser}>Add User</button>
      {
        users.map((item, index) => (
          <h4 key={index}>{item}</h4>
        ))
      }

      <h1>useActionState Hook</h1>


      <form action={action}>
        <input type="text" placeholder="Enter Name" name="name" />
        <br />
        <br />
        <input type="password" placeholder="Enter Password" name="password" />
        <br />
        <br />
        <button disabled={pending}>Submit </button>
        <br />
        <br />

      </form>


      {
        data?.error && <span style={{ color: 'red' }}>{data?.error}</span>
      }
      {
        data?.message && <span style={{ color: 'green' }}>{data?.message}</span>
      }

      <h3>Name : {data?.name}</h3>
      <h3>Password : {data?.password}</h3>


      <div style={{ background: "yellow", padding: 10 }}>
        <UserContext.Provider value={subject}>
          <select onChange={(event) => setSubject(event.target.value)}>
            <option value="">Select Subject</option>
            <option value="Math">Math</option>
            <option value="Science">Science</option>
            <option value="English">English</option>
          </select>
          <h1>Context API</h1>
          <College />
        </UserContext.Provider>
      </div>

      <button onClick={toggleValue}>Toggle Heading</button>
      <button onClick={() => toggleValue(true)} >Show Heading</button>
      <button onClick={() => toggleValue(false)}>Hide Heading</button>
      {
        value ? <h1>Custom Heading</h1> : null
      }



      <NavBar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/users/List?" element={<UserList />} />

        <Route path="/users/:id/name?" element={<UserDetail />} />
        <Route path="/university" element={<University />}>
          <Route path="students" element={<Students />} />
          <Route path="department" element={<Department />} />
          <Route path="details" element={<Details />} />
        </Route>
        <Route path="/*" element={<PageNotFound />} />
      </Routes>


      <h1>Fetch Data From API</h1>
      <ul className="User-list user-list-head">
        <li>First Name</li>
        <li>Last Name</li>
        <li>Age</li>
      </ul>
      {
        usersData && usersData.map((user) => (

          <ul className="User-list">
            <li>{user.firstName}</li>
            <li>{user.lastName}</li>
            <li>{user.age}</li>
          </ul>
        ))
      }

      <ul className="nav-list">
        <li>
          <NavLink to="/">List</NavLink>
        </li>
        <li>
          <NavLink to="/add">Add User</NavLink></li>
      </ul>
      <h1>Integrate JSON Server With Api with Loader</h1>

      <Routes>
        <Route path="/" element={<UserListApi />} />
        <Route path="/add" element={<UserAdd />} />
        <Route path="/edit/:id" element={<UserEdit />} />
      </Routes>
      <input type="text" className={formNameErr ? 'error' : ''} onChange={handleName} placeholder="Enter Name" />
      <span>{formNameErr && formNameErr}</span>
      <br /><br />
      <input type="text" className={formPassErr ? 'error' : ''} placeholder="Enter Password" onChange={handlePassword} />
      <span>{formPassErr && formPassErr}</span>
      <br /><br />
      <button disabled={formPassErr || formNameErr}>Login</button>


      <h1>Use Reducer</h1>
      <input type="text" onChange={(event)=>dispatch({val:event.target.value,type:'name'})} placeholder="Enter Name" />
      <br /><br />
      <input type="text" onChange={(event)=>dispatch({val:event.target.value,type:'password'})}  placeholder="Enter Password" />
       <br /><br />
      <input type="text" onChange={(event)=>dispatch({val:event.target.value,type:'email'})}  placeholder="Enter Email" />
       <br /><br />
      <input type="text"  onChange={(event)=>dispatch({val:event.target.value,type:'city'})}  placeholder="Enter City" />
       <br /><br />
      <input type="text" onChange={(event)=>dispatch({val:event.target.value,type:'address'})}  placeholder="Enter Address" />
       <br /><br />
      <button>Add Details</button>

      <ul>
        <li>Name: {state.name}</li>
        <li>Password: {state.password}</li>
        <li>Email: {state.email}</li>
        <li>City: {state.city}</li>
        <li>Address: {state.address}</li>
      </ul>


      {
        load? <Suspense fallback={<h3>Loading</h3>}> <LazyLoading/> </Suspense>:null
      }
      <button onClick={()=>setLoad(true)}>Load user</button>

    </div>


  );
}




export default App