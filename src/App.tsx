import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import Board from './TicTacToe.tsx'

const user = {
  name: 'My goat',
  imageUrl: 'https://github.com/Wsjhss/picx-images-hosting/raw/master/he_tiny.8okaycxfux.gif',
  imageSize: 90,
};

function MyButton() {
  return (
    <button className="button-test">
      mmmmmmm button
    </button>
  );
}

export default function App() {
  return (
    <>
    <div>
      <h1>My App #myapp</h1>
      <MyButton />

      <br></br><br></br>

      <p>{user.name} --&gt;
      <img
        className="avatar"
        src={user.imageUrl}
        alt={'Profile picture of ' + user.name}
        style={{
          width: user.imageSize,
          height: user.imageSize
        }}
      /></p>
    </div>
    {/* tic tac toe i guess */}
    <Board />
    </>
  );
}