import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Module1";
import Dining from "./components/Module2";
import Visit from "./components/Module3";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#main">Skip to content</a>
      <Navbar />
      <main id="main">
        <Hero />
        <Dining />
      </main>
      <Visit />
    </MotionConfig>
  );
}
