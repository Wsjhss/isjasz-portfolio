import { useState } from 'react'
import { useLocation } from 'react-router';
import Home from './Home.tsx';
import About from './About.tsx';
import Projects from './Projects.tsx';
import Art from './Art.tsx';

import {Menu, Sun, Volume2, Duck} from 'lucide-react';
import "./css/Overlay.css"

export default function Overlay() {
    const location = useLocation();
    const pageTitles: Record<string,string> = {
        "/": "H O M E",
        "/projects": "P R O J E C T S",
        "/art": "A R T",
        "/about": "A B O U T",
    }
    const title= pageTitles[location.pathname] ?? " ";
  
    return (
    <div className='row navbar'>
        <button className='circular-button' aria-label="Toggle menu">
            <Menu/>
        </button>
        <p>{title}</p>
        <button className='circular-button' aria-label="Toggle light/dark mode">
            <Sun/>
        </button>
        <button className='circular-button' aria-label="Toggle sound">
            <Volume2/>
        </button>
        <button className='circular-button' aria-label="Toggle sound">
            <Duck/>
        </button>
    </div>
);
}