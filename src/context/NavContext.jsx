import { createContext, useEffect, useState } from "react"
import { useLocation } from "react-router-dom";


export  const NavBarContext=createContext();

export const NavColorContext=createContext();


 const NavContext = (props) => {

    const [NavCome, setNavCome] = useState(false);
     
    const [NavColor, setNavColor] = useState('white');
    

    
    
    
    const locate= useLocation().pathname;
    
   
   useEffect(() => {
     if(locate== '/agence' || locate== '/project' ){
      setNavColor('black');
    } else {
      setNavColor('white');
    }
     
   }, [locate])
 
  return (
    <div>
        <NavBarContext.Provider value={[NavCome,setNavCome]}>
          <NavColorContext.Provider value={[NavColor,setNavColor]}>
               {props.children}

          </NavColorContext.Provider>

        </NavBarContext.Provider>
    </div>
  )
}

export default NavContext