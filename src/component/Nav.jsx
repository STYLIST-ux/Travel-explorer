import { Plane } from "lucide-react"
import profileImage from "../assets/profile.png"


function Nav() {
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
          <li>
            <a href="#" target="_blank">Home</a>
          </li>
          <li>
            <a href="#" target="_blank">Destinations</a>
          </li>
          <li>
            <a href="#" target="_blank">Favorites</a>
          </li>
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