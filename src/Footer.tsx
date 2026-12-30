import { useState } from 'react'
import './css/Home.css'
import {MdEmail} from 'react-icons/md';
import { FaTwitter, FaInstagram } from "react-icons/fa";


export default function Footer() {
  return (
    <footer>
      <div className='row'>
        <a href="mailto:isjasz.art@gmail.com" className='circular-button' aria-label="Email">
            <MdEmail/>
        </a>
        <a href="https://x.com/isjaszzz" className='circular-button' aria-label="Twitter">
            <FaTwitter/>
        </a>
        <a href="https://instagram.com/isjasz_" className='circular-button' aria-label="Instagram">
            <FaInstagram/>
        </a>
      </div>
      &copy; 2026 isjasz
    </footer>
  );
}