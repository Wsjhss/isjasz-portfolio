import './css/About.css'
import PFP from './assets/placeholder_pfp.png'

function PointHeader({text}: {text:string}){
  return(
    <div className="point-header">{text}</div>
  )
}

export default function About() {
  return (
    <div className='margining about-wrapper'>
      <div className='into-card'>
        <h1>Jasmine / @isjasz(zz)</h1>
        Canadian-Taiwanese illustrator and developer
        <br></br><br></br>
        <img src={PFP} className="circular pfp"></img>
      </div>

      Currently studying in Software Engineering (COOP) and the art mentor of my university's Game Development club, I love HOLY YAPPPP
      <PointHeader text={"TOOLS"}/>
    </div>
  );
}