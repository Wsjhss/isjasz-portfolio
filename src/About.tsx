import './css/About.css'
import PFP from './assets/placeholder_pfp.png'
import r6s from './assets/r6s.webp';
import acbf from './assets/acbf.webp';
import bbox from './assets/bb_idle.webp';

import {skills, experiences, career_interests, side_quests, game_collection, links, radial_graph} from './data/about.ts'
import {Sparkles, LineSquiggle, PencilRuler, LandPlot, FolderHeart, Gamepad2, Link, BadgeQuestionMark} from 'lucide-react';
import {PointHeader, Divider} from './assets/icon+assets.tsx';
import Footer from './Footer.tsx';
import FullChart from './assets/radial_graph.tsx';

const placeholder = "https://camo.githubusercontent.com/0fa9ae25ae6e11c95f7cb6371d2bd81b655be26c7d74e2d00efa758937a08bfd/68747470733a2f2f692e696d6775722e636f6d2f593964734a77372e676966";
const credits = [
    'My biggest inspiration — sharyap.com <3',
    "My friends' portfolio websites",
    'Comic style border by Michael Picker on CodePen',
    'Sound effects from TODO PLACEHOLDER',
  ];

function RadarChart(){
  const listItems = radial_graph.map((item) => (
    <div className='row' style={{width:"100%", justifyContent:"space-between", textTransform: "uppercase" }}>
      <h3>{item.name.charAt(0)} - {item.name}</h3>
      <h3>&emsp;&emsp;{item.stat}</h3>
    </div>
  ))
  return(
    <>
    <div className='row chart-wrapper comic-border2'>
      <FullChart />
      <div className='column' style={{alignItems:"flex-start"}}>{listItems}</div>
    </div>
    <p style={{textAlign:"center", width:"100%"}}>
      ↑ This was made entirely from scratch with SVG elements in TypeScript. ↑ <br></br>
      No it serves absolutely no purpose, but it was a very fun challenge!
    </p>
    </>
  )
}

function LinkList(){
  const listItems = links.map((item) =>(
      <a key={item.id} className='invis-link' href={item.url} target="_blank">
        <div className='column about-icons' >
          <item.icon />
          <h4>{item.title}</h4>
        </div>
      </a>
    ))

  return (
    <div className='about-links'>
      {listItems}
    </div>
  )
}

function GameCollection(){
  const listItems = game_collection.map((item) =>(
      <div key={item.name} className='column img-wrapper' >
        <img 
          className='cover-img comic-border1'
          src={item.override ?? `https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${item.app_id}/header.jpg`}
          style={{borderWidth:"0"}}
          loading= "lazy"
          alt={item.name}
        ></img>
      </div>
    ))
  return (
    <div className='column'>
      <h2 style={{textAlign:"center"}}>Game Collection <Gamepad2 className='inline'/></h2>
      {listItems}
    </div>
  )
}

function SideQuests(){
  const listItems = side_quests.map((item, index) =>(
          index=== 0 ? <span key={item}>{item}</span>
            : <span key={item}> ✦ {item}</span>
    ))
  return (
    <div className='star-wrapper shadow'>
      <svg width="0" height="0" fill="currentColor">
        <defs>
          <clipPath id="starClip" clipPathUnits="objectBoundingBox">
            <path d="M256 38.013c-22.458 0-66.472 110.3-84.64 123.502-18.17 13.2-136.674 20.975-143.614 42.334-6.94 21.358 84.362 97.303 91.302 118.662 6.94 21.36-22.286 136.465-4.116 149.665 18.17 13.2 118.61-50.164 141.068-50.164 22.458 0 122.9 63.365 141.068 50.164 18.17-13.2-11.056-128.306-4.116-149.665 6.94-21.36 98.242-97.304 91.302-118.663-6.94-21.36-125.444-29.134-143.613-42.335-18.168-13.2-62.182-123.502-84.64-123.502z"
              transform="scale(0.001953125)"
              stroke-linejoin="round"
              stroke-linecap="square" />
          </clipPath>
        </defs>
      </svg>
      <div className='star-text hov-downy'>
        <h2> Likes <FolderHeart className='inline'/> </h2>
        <div>{listItems}</div>
      </div>
    </div>
  )
}

function CareerInterests(){
  const listItems = career_interests.map((carint, index) =>(
          index=== 0 ? <span key={carint}>{carint}</span>
            : <span key={carint}> • {carint}</span>
    ))
  return (
    <div className='sticky-wrapper shadow'>
      <svg width="0" height="0" fill="currentColor">
        <defs>
          <clipPath id="stickyClip" clipPathUnits="objectBoundingBox">
            <path d="M 0 0 Q 0 0.69, 0.03 0.96 0.03 0.96, 1 0.96 Q 0.96 0.69, 0.96 0 0.96 0, 0 0"
              stroke-linejoin="round"
              stroke-linecap="square" />
          </clipPath>
        </defs>
      </svg>
      <div className='sticky-text hov-downy'>
        <h2> Interests <LandPlot className='inline'/> </h2>
        {listItems}
      </div>
    </div>
  )
}

function Credits(){
  const listItems = credits.map(item => <li>{item}</li>);
  return <ul>{listItems}</ul>;
}

function ExperienceList(){
  const listItems = experiences.map((entry) =>
    <div key={entry.id} className='entry hov-downy'>
      <div className="entry-box" style={{gridArea:"box-1"}}>ROLE <h3>{entry.title}</h3></div>
      <div className="entry-box" style={{gridArea:"box-2"}}>TIME <h4>{entry.time}</h4></div>
      <div className="entry-box" style={{gridArea:"box-3"}}>PRODUCTION <br></br><span>{entry.desc}</span></div>
    </div>
  )
  return (
    <div className='exp-grid'>
      <div className='column' style={{gap:"2em"}}>{listItems}</div>
      <div className="column images">
        <img src={r6s} loading="lazy" className='comic-border1 shadow'></img>
        <img src={acbf} loading="lazy" className='comic-border2 shadow'></img>
      </div>
    </div>
  )
}

function SkillList(){
  const listItems = skills.map((category) =>
    <div key={category.id} className='comic-border1 column skill-box'>
      <p className='comic-border1 category'>{category.name}</p>
        <div className='tag-border comic-border1'>
          <div className='tag-container'>
          {category.tags.map((tag) =>(
            <p className="tag comic-border2 hov-downy" key={tag}>{tag}</p>
          ))}
          </div>
        </div>
    </div>
  )
  return <div className='skills-wrapper'>{listItems}</div>;
}

export default function About() {
  return (
    <div>
    <div className='margining about-wrapper'>
        <img style={{ gridArea: 'box-1' }} 
          src={PFP} 
          className="pfp comic-border2 shadow">
        </img>
        <div style={{ gridArea: 'box-2' }} className='about-box'>
          <div className='nameplate shadow'>
            <span><h1>Jasmine / @isjasz(zz) <img src={placeholder} className='inline'/></h1>
            Canadian-Taiwanese illustrator and developer</span>
          </div>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Soluta quidem quam consequatur repudiandae modi eum deleniti expedita, ipsum ducimus, ipsam voluptatem ullam, natus aliquid non quis porro odio earum facere!
            Amet quaquaerat repellendus facilis.
          </p>
          <Divider />

          <PointHeader text="ROADMAP" icon={LineSquiggle} />
          <ExperienceList/>

          <PointHeader text="TOOLS" icon={PencilRuler} />
          <SkillList/>

          <PointHeader text="LINKS" icon={Link} />
          <LinkList/>

          <PointHeader text="STATS" icon={BadgeQuestionMark} /> 
          <RadarChart/>

          <PointHeader text="CREDITS" icon={Sparkles} /> 
          Assets and inspirations for this website! 
          <div className='credits'>
            <Credits /><img src={bbox} loading="lazy"></img>
          </div>

        </div>

        <div className= "about-box" style={{ gridArea: 'box-3' }}>
          <CareerInterests/>
          <SideQuests />
          <GameCollection/>
        </div>
    </div>
      <Footer />
    </div>
  );
}