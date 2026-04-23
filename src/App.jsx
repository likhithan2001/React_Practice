// import Button from "./Button";
// import Home from "./Components/Home";
// import About from "./Components/About";
// import Contact from "./Components/Contact";
// import Greeting from "./Components/Greeting";
// import Homeclass from "./Components/Homeclass";
// import Count from "./Components/Count";
import {Routes, Route} from "react-router-dom";
import Home from "./Components/Home";
import About from "./Components/About";
import Contact from "./Components/Contact";
import Navbar from "./Components/Navbar";


export default function App() {
  // let name = "Likhitha";
  // let age = 23;
  return (
    <div>
      {/* <h1>Welcome to Kodnest</h1>
      <h3>{name} , Welcome to React and ur age is {age}</h3>
      <Greeting fname={name} age={age}/>
      <Homeclass fname={name}/> */}
      {/* <Greeting />
      <Count /> */}
      <Navbar />
      <Routes>
        <Route path="/home" element = {<Home/>}></Route>
        <Route path="/about" element = {<About/>}></Route>
        <Route path="/contact" element = {<Contact/>}></Route>
      </Routes>
    </div>
  )
}