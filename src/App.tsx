import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router';
import Home from './Home.tsx';
import About from './About.tsx';
import Projects from './Projects.tsx';
import Art from './Art.tsx';

const placeholder = "https://camo.githubusercontent.com/0fa9ae25ae6e11c95f7cb6371d2bd81b655be26c7d74e2d00efa758937a08bfd/68747470733a2f2f692e696d6775722e636f6d2f593964734a77372e676966";

export default function App() {
  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/projects' element={<Projects/>}/>
        <Route path='/art' element={<Art/>}/>
      </Routes>
    </BrowserRouter>
    </>
  );
}