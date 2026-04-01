import {Header} from "../components/Header";
import {Footer} from "../components/Footer";
import {Outlet} from "react-router";
import { useEffect } from 'react'
import { useLocation } from "react-router";

export default function App() {
    const location = useLocation()
   useEffect(() => {
        const { hash } = location
        const id = hash.replace('#', '');
        const element = document.getElementById(id);
        if(element){
            setTimeout(() => {
                element.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                })
            },100)
        }
   },[location])
    return (
            <div className="min-h-screen">
                <Header/>
                <Outlet/>
                <Footer/>
            </div>
    );
}