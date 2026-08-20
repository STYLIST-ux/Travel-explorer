import { ArrowRight } from "lucide-react";
import "./planBanner.css";

function PlanBanner() {
  return (
    <section className="plan-banner">
      <div className="plan-content">
        <h2>Plan Your Next Trip</h2>
        <p>
          Save your favorite places and start planning your adventure.
        </p>
        <a href="#" className="btn">
          View Favorites
          <ArrowRight size={18} />
        </a>
      </div>
    </section>
  );
}

export default PlanBanner;