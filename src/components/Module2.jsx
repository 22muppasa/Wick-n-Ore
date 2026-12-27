import burger from "../assets/image1.jpg";
import dinner from "../assets/image2.jpg";
import { links } from "./links";
import "./Module2.css";

export default function Dining() {
  return (
    <section className="dining" aria-labelledby="table">
      <h2 id="table">For the table</h2>
      <div className="photos">
        <a href={links.menu}>
          <img loading="lazy" width="500" height="334" src={burger} alt="Cheeseburger with pickles and fries" />
          <span>Lunch &amp; dinner <span aria-hidden="true">↗</span></span>
        </a>
        <a href={links.drinks}>
          <img loading="lazy" width="512" height="410" src={dinner} alt="Beer and a shared table of mains and sides" />
          <span>From the bar <span aria-hidden="true">↗</span></span>
        </a>
      </div>
    </section>
  );
}
