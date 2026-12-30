import { useState } from 'react'
import { Link } from 'react-router';
import Footer from './Footer.tsx'
import './css/Home.css'

const placeholder = "https://camo.githubusercontent.com/0fa9ae25ae6e11c95f7cb6371d2bd81b655be26c7d74e2d00efa758937a08bfd/68747470733a2f2f692e696d6775722e636f6d2f593964734a77372e676966";

export default function Home() {
  return (
    <div className='home-wrapper'>
      <div className="full-grid">
        <div>
          <h1>
            Hi! I'm Jasmine <img src={placeholder} className='inline'/>
          </h1>
          illustrator, web and game developer <br></br>
          sometimes I 3D model and animate too <img src={placeholder} className='inline'/>
          <br></br><br></br>
          <p><button>Email</button> <img src={placeholder} className='inline'/></p>
        </div>
        <div className="grid-container">
          <Link className="invis-link" to="/about" style={{ gridArea: 'box-1' }}><h2>ABOUT</h2></Link>
          <Link className="invis-link" to="/projects" style={{ gridArea: 'box-2' }}><h2>PROJECTS</h2></Link>
          <Link className="invis-link" to="/art"style={{ gridArea: 'box-3' }}><h2>ART</h2></Link>
          <a className="invis-link" target="_blank" href="https://vgen.co/isjasz"style={{ gridArea: 'box-4' }}><h2>VGEN</h2>(external)</a>
          <a className="invis-link" target="_blank" href="https://store.steampowered.com/app/5257930/Heartfall_A_Tale_in_Three_Lives/" style={{ gridArea: 'box-5' }}><h2>HEARTFALL</h2>(external)</a>
        </div>
      </div>
      <Footer />
    </div>
  );
}