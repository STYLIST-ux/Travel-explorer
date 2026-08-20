import destinationData from "../Data/Destination.js"
import { useState } from "react"
import { ArrowRight, Heart, MapPinPen , Star} from "lucide-react"
import "./Destination.css"

function Destinations() {

  const [ destination , setDestination] = useState(destinationData)
  
  if(!destination || destination.length === 0) {
    return <p>Not found</p>
  }

  function toggleFavorite(id) {
    setDestination((prev) => 
      prev.map((item) => (
        item.id === id ? { ...item, favorite: !item.favorite } : item
      ))
    )
  }
  
  return (
    <main>
      <div className="destination-top">
        <h2>Popular Destination</h2>
        <a href="#">
          View all
          <ArrowRight size="15"/>
        </a>
      </div>
      <section className="destinations-grid">
        {destination.map((items) => (
          <div className="card" key={items.id}>
            <div className="img-sec">
              <div className="img-wrap">
                <img 
                  src={items.image}
                  alt = {`${items.name} image`}
                />
              </div>
              <Heart 
                onClick={() => toggleFavorite(items.id)}
                fill="currentColor"
                className={`heart-icon ${items.favorite ? "active" : ""}`} 
                size={30}
              />
            </div>
            <div className="content">
              <h3>{`${items.name}, ${items.country}`}</h3>
              <div className="sub-cont">
                <div className="continent">
                  <MapPinPen size={20}/>
                  <p>{items.continent}</p>
                </div>
                <div className="rating">
                  <Star size={20} />
                  <p>{items.rating}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}

export default Destinations