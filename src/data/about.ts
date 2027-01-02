import {
    SiItchdotio,
    SiArtstation,
    SiYoutube,
    SiTumblr,
    SiBluesky,
} from 'react-icons/si';

import {MdEmail} from 'react-icons/md';
import {FaTwitter} from "react-icons/fa";
import { RiInstagramFill } from "react-icons/ri";

import {VGenIcon, InprntIcon} from '../assets/icon+assets.tsx'

export const skills = [
    {   id: 0,
        name: 'Programming',
        tags: ['Python', 'Java', 'C#', 'C++', 'Blueprint', 'C', 'React', 'JavaScript/TypeScript', 'HTML/CSS', 'SQL', 'Bash', 'Gherkin']
    },
    {   id: 1,
        name: 'Game & Design',
        tags: ['Unity', 'Unreal engine', 'Godot', 'Blender', 'FreeCAD', 'Blockbench', 'Figma', 'Photoshop', 'GLSL and OpenGL with Python']
    },
    {   id: 2,
        name: 'Data Science & Engineering',
        tags: ['Databricks', 'Snowflake', 'Jupyter', 'TensorFlow', 'Keras', 'scikit-learn', 'MLflow', 'PySpark']
    },
    {   id: 3,
        name: 'Dev Tools',
        tags: ['Git', 'GitHub', 'GitLab', 'VS Code', 'IntelliJ', 'Eclipse', 'Confluence']
    },
]

export const experiences = [
    {   id: 0,
        title: "Bachelor of Engineering in Software Engineering Co-op",
        time: "Aug 2024 - Apr 2028",
        desc:"Graduating April 2028!",
    },
    {   id: 1,
        title: "Front-End Developer Intern @ Ubisoft",
        time: "Winter 2027",
        desc:"Ubisoft's official website, ubisoft.com",
    },
    {   id: 2,
        title: "Data Science Intern @ Ubisoft",
        time: "Summer 2026",
        desc:"Rainbow Six Siege in-game store recommender & Assassin’s Creed DLC purchases predictor",
    },
]

export const career_interests = ['Game Development', 'Technical Art', 'Front-End Development', 'UI/UX', 'Graphic Design', 'Data Science', 'Data Visualization', 'Illustration']
export const side_quests = ['Games!', 'Boba', 'Drawing', 'Making Comics', 'Musicals', 'Ping Pong', 'Skateboarding']
export const game_collection = [
    {name: 'Hades', app_id:'1145360'},
    {name: 'Hades II', app_id:'1145350', override:"https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1145350/91ac334a2c137d08968ccc0bc474a02579602100/header.jpg"},
    {name: 'Spiritfarer', app_id:'972660'},
    {name: 'In Stars and Time', app_id:'1677310'},
    {name: 'Potion Craft', app_id:'1210320'},
    {name: 'Disco Elysium', app_id:'632470'},
]

export const links = [
    {   id: 0,
        title: "Email",
        url: 'mailto:isjasz.art@gmail.com',
        icon: MdEmail
    },
    {   id: 3,
        title: "VGen",
        url: 'https://vgen.co/isjasz',
        icon: VGenIcon
    },
    {   id: 4,
        title: "INPRNT",
        url: 'https://www.inprnt.com/gallery/isjasz/',
        icon: InprntIcon
    },
    {   id: 1,
        title: "Itch.io",
        url: 'https://isjasz.itch.io/',
        icon: SiItchdotio
    },
    {   id: 2,
        title: "ArtStation",
        url: 'https://www.artstation.com/isjasz',
        icon: SiArtstation
    },
    {   id: 5,
        title: "Twitter",
        url: 'https://x.com/isjaszzz',
        icon: FaTwitter
    },
    {   id: 6,
        title: "YouTube",
        url: 'https://www.youtube.com/channel/UCg9OmJ9i1qej6KmzJ6YgdNw',
        icon: SiYoutube
    },
    {   id: 7,
        title: "Instagram",
        url: 'https://www.instagram.com/isjasz_/',
        icon: RiInstagramFill
    },
    {   id: 8,
        title: "Tumblr",
        url: 'https://www.tumblr.com/blog/isjasz',
        icon: SiTumblr
    },
    {   id: 9,
        title: "Bluesky",
        url: 'https://bsky.app/profile/isjasz.bsky.social',
        icon: SiBluesky
    },
]

export const radial_graph = [
    {   name: 'Commitment to the Bit',
        stat: 5
    },
    {   name: 'Bubble Tea',
        stat: 6
    },
    {   name: 'Whimsy',
        stat: 4
    },
    {   name: 'Time',
        stat: 1
    },
    {   name: 'Spice Tolerance',
        stat: 3
    },
]