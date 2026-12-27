import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Background from "../assets/background.png";
import { links } from "./links";
import "./Module1.css";

export default function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 900], [0, 125]);
  const reduced = useReducedMotion();
  return (
    <section className="hero" aria-labelledby="restaurant">
      <motion.img src={Background} alt="" className="room" style={{ y: reduced ? 0 : y }} />
      <div className="intro">
        <p className="location">Vernon Hills, Illinois</p>
        <h1 id="restaurant">Wick ’n Ore <em>Kitchen &amp; Tap</em></h1>
        <p>Gather around the table for burgers, sandwiches and a drink from the tap.</p>
        <div className="actions">
          <a className="button" href={links.menu}>View menu</a>
          <a className="button outline" href={links.carryout}>Order carryout</a>
        </div>
      </div>
    </section>
  );
}
