import { radial_graph } from "../data/about";

const N = 5; 
const angle_step = (2*Math.PI)/N;  
const start_angle = -(Math.PI)/2;
const chart_opacity = "0.7";

interface Point { x: number; y: number; }

function get_point(r: number, theta:number, cx:number, cy:number){
  return({x:(r*Math.cos(theta))+cx, y:(r*Math.sin(theta))+cy});
}

function get_custom_chart(cx:number, cy:number){
  const full_r = 50;
  const poly_strings : string[] = [];
  const points : Point[] = [];

  for(let i=0; i<N; i++){
    const theta = i*angle_step + start_angle;
    const r = (radial_graph[i].stat / 5) * full_r;
    const point = get_point(r,theta,cx,cy);
    points.push(point);
    poly_strings.push(`${point.x},${point.y}`);
  }
  const final_string = poly_strings.join(" ");
  
  const hover_points = points.map((item,index)=>(
    <circle
      key={index}
      className="chart-points"
      cx={item.x}
      cy={item.y}
      r="0.15em"
      fill="var(--stick2)"
    />
  ))

  return(
    <g>
      <polygon
        className="chart-stats" 
        points={final_string} 
        fill="var(--accent)" 
        // stroke= "var(--stick2)"
        fillOpacity={chart_opacity}
      />
      {hover_points}
    </g>
  ) ;
}

function get_polygon_points(r: number, cx:number, cy:number){
  const points : Point[] = [];
  for(let i=0; i<N; i++){
    const theta = i*angle_step + start_angle;
    points.push(get_point(r,theta,cx,cy));
  }
  return points;
}

function make_chart_bg(cx:number, cy:number){
  const strings: string[]= [];
  const r_step = 10;
  let outer_points : Point[] = [];

  for(let i=0; i<N; i++){
    const points = get_polygon_points(r_step*(i+1), cx, cy);
    if (i===4){outer_points= points;}; //get most outer points for lines
    let string_i : string[] = [];
    for(let j=0;j<N;j++){
      string_i.push(`${points[j].x},${points[j].y}`);
    }
    strings.push(string_i.join(" "));
  }
  const lines = outer_points.map((item) => (
    <line x1={cx} y1={cy} x2={item.x} y2={item.y} stroke="var(--text)" strokeWidth="0.5%"/>
  ))

  const text_points: Point[]= [];
  for (let i=0;i<N;i++){
    const theta = i*angle_step + start_angle;
    text_points.push(get_point(65, theta, cx, cy))
  }
  const texts = text_points.map((item, index) => (
    <text 
    x={item.x} y={item.y} 
    fill="var(--text)"
    textAnchor="middle"
    dominantBaseline="middle"
    fontSize="0.9em"
    transform='translate(0 2)'
    >{radial_graph[index].name.charAt(0)}</text>
  ))

  const polygons = strings.map((item, index) => {
    if (index===4) {
      return <polygon points={item} fill="none" stroke="var(--text)" strokeWidth="1.5%"/>
    }
    else {
      return <polygon points={item} fill="none" stroke="var(--text)" strokeWidth="0.5%"/>
    }
})
  return [polygons, lines, texts];
}

export default function FullChart(){
  // its so freaking over
  const size = 150;
  const [polygons, lines, texts] = make_chart_bg(size/2, size/2);
  const my_chart = get_custom_chart(size/2, size/2);
  
  return(
      <svg
          width="300"
          height="300"
          viewBox={`0 0 ${size} ${size}`}
      >
        {polygons}
        {lines}
        {texts}
        {my_chart}
      </svg>
  )
}