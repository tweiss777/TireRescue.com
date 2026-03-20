import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Services } from "./components/Services";
import { ServiceArea } from "./components/ServiceArea";
import { About } from "./components/About";
import { FAQ } from "./components/FAQ";
import { Footer } from "./components/Footer";
import {useRef} from "react";

export default function App() {
    const servicesRef = useRef<HTMLElement>(null);
    const serviceAreaRef = useRef<HTMLElement>(null);
    const aboutRef = useRef<HTMLElement>(null);
    function handleScrollToAbout(){
        aboutRef.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        })
    }

    function handleScrollToServiceArea(){
        serviceAreaRef.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        })
    }

    function handleScrollToServices(){
        servicesRef.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        })
    }
  return (
    <div className="min-h-screen">
      <Header
        handleScrollToServiceArea={handleScrollToServiceArea}
        handleScrollToAbout={handleScrollToAbout}
        handleScrollToServices={handleScrollToServices}
      />
      <Hero invokeScrollToService={handleScrollToServices} />
      <Services ref={servicesRef}/>
      <ServiceArea ref={serviceAreaRef}/>
      <About ref={aboutRef} />
      <FAQ />
      <Footer />
    </div>
  );
}