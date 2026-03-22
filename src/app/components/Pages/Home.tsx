import {Hero} from "@/app/components/Hero";
import {Services} from "@/app/components/Services";
import {ServiceArea} from "@/app/components/ServiceArea";
import {About} from "@/app/components/About";
import {FAQ} from "@/app/components/FAQ";

export default function Home(){
    return (
        <div className="min-h-screen">
            <Hero />
            <Services />
            <ServiceArea/>
            <About />
            <FAQ />
        </div>
    );
}