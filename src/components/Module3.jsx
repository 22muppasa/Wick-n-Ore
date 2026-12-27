import { links } from "./links";
import "./Module3.css";

export default function Visit() {
  return (
    <footer id="visit" tabIndex="-1">
      <div className="visit">
        <div>
          <h2>Visit us</h2>
          <address>1260 S. Milwaukee Ave., Suite 500<br />Vernon Hills, IL 60061</address>
          <a href={links.location}>Hours and directions</a>
        </div>
        <div>
          <h2>Reservations</h2>
          <p>Call the restaurant to ask about a table.</p>
          <a href={links.call}>(847) 247-1973</a>
        </div>
      </div>
      <div className="credit">
        <span>Independent design concept by <a href="https://22muppasa.github.io/smportfolio/#wick">Sashank Muppaneni</a></span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
