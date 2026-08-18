import HeroImage from "../assets/Hero.jpg"
import { Search } from "lucide-react"
import "./Hero.css"

function HeroSection() {
  return (
    <section className="hero">
      <div className="overlay">
        <div className="hero-content">
          <h1>Explore the world</h1>
          <p>Find your next adventure</p>
          <div className="search-bar">
            <input 
              type="text" 
              placeholder="Search for places, countries..." 
              className="search-input"
            />
            <button className="search-btn" >
              <Search className="icu" />
              Search
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection