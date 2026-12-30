import { BrowserRouter, Routes, Route } from 'react-router';
import Home from './Home.tsx';
import About from './About.tsx';
import Projects from './Projects.tsx';
import Art from './Art.tsx';
import Overlay from './Overlay.tsx';

export default function App() {
  return (
    <>
    <BrowserRouter>
      <Overlay />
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