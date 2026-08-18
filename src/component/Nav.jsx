import { useState } from "react"
import { Plane } from "lucide-react"
import profileImage from "../assets/profile.png"
import "./Nav.css"


function Nav() {
  const [ activeLink, setActiveLink ] = useState("Home")
    
  return (
    <header>
      <div className="navLogo">
        <Plane 
          className="navIcon"
        />
        <h2>Travel Explorer</h2>
      </div>
      <nav>
        <ul>
          {["Home","Destinations","Favorites"].map((item) => (
            <li key={item}>
              <a 
                href="#"
                className = {activeLink === item ? "active" : ""}
                onClick={() => setActiveLink(item)}
              >
                {item}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="rig">
        <div className="account">
          <img 
            src={profileImage} 
            alt="Profile" 
            width = "40"
          />
        </div>
        <div className="hamburger">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </header>
  )
}

export default Nav