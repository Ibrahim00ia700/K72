import { Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import Agence from "./pages/Agence"
import Project from "./pages/Project"
import Navbar from "./components/common/Navbar"
import NavDiv from "./components/common/NavDiv"
import FullScreenNav from "./components/common/FullScreenNav"



const App = () => {
   

  return (
    
   


   
    <div className="overflow-x-hidden">    
      
          <NavDiv/>
        <Navbar/>
        <Routes>
          <Route path="/" element={ <Home/> }/>
          <Route path="/agence" element={ <Agence/> }/>
          <Route path="/project" element={ <Project/> }/>
        </Routes>
    </div>
    
  )
}



export default App