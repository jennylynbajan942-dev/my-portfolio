import Image from "next/image";
import styles from "./page.module.css";

import Hero from "./components/Hero";
import About from "./components/About";
import Project from "./components/Project";
import Contact from "./components/Contact";
import "@fortawesome/fontawesome-free/css/all.min.css";

export default function Home() {
  return (
    <>
    <Hero />
    <About />
    <Project />
    <Contact />
    </>
  );
}
