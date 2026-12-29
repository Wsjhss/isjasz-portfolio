import { useState } from 'react'

const placeholder = "https://camo.githubusercontent.com/0fa9ae25ae6e11c95f7cb6371d2bd81b655be26c7d74e2d00efa758937a08bfd/68747470733a2f2f692e696d6775722e636f6d2f593964734a77372e676966";

export default function App() {
  return (
    <>
      <div className="full-grid">
        <div>
          <h1>
            Hi! I'm Jasmine <img src={placeholder} className='inline'/>
          </h1>
          <h2>illustrator, animator, and developer</h2>
          <p><button>Email</button> <img src={placeholder} className='inline'/></p>
        </div>
        <div className="grid-container">
          <div className='item' style={{ gridArea: 'box-1' }}><h2>ABOUT</h2></div>
          <div className='item' style={{ gridArea: 'box-2' }}><h2>PROJECTS</h2></div>
          <div className='item' style={{ gridArea: 'box-3' }}><h2>ART</h2></div>
          <div className='item' style={{ gridArea: 'box-4' }}><h2>VGEN</h2></div>
          <div className='item' style={{ gridArea: 'box-5' }}><h2>HEARTFALL</h2></div>
        </div>
      </div>
      <footer>&copy; 2026 isjasz</footer>
    </>
  );
}