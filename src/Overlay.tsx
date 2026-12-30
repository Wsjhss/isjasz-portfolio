import { useState } from 'react'
import { useLocation, Link } from 'react-router';

import {Menu, Sun, Volume2, Duck} from 'lucide-react';
import "./css/Overlay.css"

export default function Overlay() {
    const location = useLocation();
    const pageTitles: Record<string,string> = {
        "/": "HOME",
        "/projects": "PROJECTS",
        "/art": "ART",
        "/about": "ABOUT",
    }
    const title= pageTitles[location.pathname] ?? " ";

    const [isActive, setIsActive]= useState(false);
  
    return (
    <div className='row navbar'>
        <div className={`menu-wrapper ${isActive ? 'expanded':''}`}>
            <button onClick= {() => setIsActive(!isActive)} className='circular button' aria-label="Toggle menu">
                    <Menu/>
            </button>
            <div className={`row expandedbar ${isActive ? 'expanded':''}`}>
                <Link className="invis-link" to="/">Home</Link>
                <Link className="invis-link" to="/about">About</Link>
                <Link className="invis-link" to="/projects">Projects</Link>
                <Link className="invis-link" to="/art">Art</Link>
            </div>
        </div>
        <p>{title}</p>
        <button className='circular button' aria-label="Toggle light/dark mode">
            <Sun/>
        </button>
        <button className='circular button' aria-label="Toggle sound">
            <Volume2/>
        </button>
        <button className='circular button' aria-label="Toggle sound">
            <Duck/>
        </button>
    </div>
);
}