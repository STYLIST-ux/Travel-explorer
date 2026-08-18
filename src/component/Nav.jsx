import { useState } from "react"
import { Plane } from "lucide-react"
import profileImage from "../assets/profile.png"
import "./Nav.css"


function Nav() {
  const [ activeLink, setActiveLink ] = useState("Home")
  const [ isOpen , setIsOpen] = useState(false)

  function handleClick(item) {
    setActiveLink(item)
    setIsOpen(false)
  }

  function toggle() {
    setIsOpen(!isOpen)
  }
    
  return (
    <header>
      <div className="navLogo">
        <Plane 
          className="navIcon"
        />
        <h2>Travel Explorer</h2>
      </div>
      <nav>
        <ul className={isOpen ? "open" : ""}>
          {["Home","Destinations","Favorites"].map((item) => (
            <li key={item}>
              <a 
                href="#"
                className = {activeLink === item ? "active" : ""}
                onClick={(e) => {
                  e.preventDefault()
                  handleClick(item)
                }}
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
        <div className={`hamburger ${isOpen ? "open" : ""}`} onClick={toggle}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </header>
  )
}

export default Nav