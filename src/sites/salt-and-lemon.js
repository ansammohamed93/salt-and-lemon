import { Color, Group, LatheGeometry, ShaderMaterial, Vector2 } from 'three';
import { definePalette } from '../hero/palette.js';
import { drawing, ellipse, sample, tau } from '../hero/draw.js';

const light = definePalette({
  line: '#ffffff', lineDim: '#f2f7f5', face: '#071719', faceRim: '#24515b',
  warm: '#e6bc37', warmHot: '#fff89d', water: '#78d9ef',
  skyBase: '#87adbf', skyBand: '#e2f8fa', glow: '#b7e3f2', glowDir: [-.85,.1,.22], glowPower: .39,
  groundNear: '#789eaf', groundFar: '#b7d4df', groundLightSide: .40,
  shadowColor: [.08,.22,.27], shadowAlpha: .55, gridColor: '#fff', gridOpacity: 0,
  clear: '#d5eff6', exposure: 1.02, bloom: { strength:.39, radius:.26, threshold:.74 }, grade:{vignette:.045,grain:.004},
});
const dark = definePalette({
  ...light, line: '#ffffff', lineDim: '#f6eee0', face: '#041012', faceRim: '#20404a',
  skyBase: '#102b3e', skyBand: '#224c61', glow: '#55b7cd', glowPower: .49,
  groundNear: '#153443', groundFar: '#1b3b4b', shadowColor:[.008,.025,.035], shadowAlpha:.4,
  clear: '#122c3c', exposure:1.05, bloom:{strength:.41,radius:.25,threshold:.71}, grade:{vignette:.12,grain:.006},
});
function lemon(p) {
  const d = drawing();
  const fruit = new Group();
  d.root.add(fruit);
  fruit.position.set(0,6.2,0);
  fruit.rotation.set(-.25,-.53,-.41);
  const X = 8.2, Y = 5.95;
  const outer = (r, a, z) => {
    const wobble = 1 + .021*Math.cos(a*2) + .013 * Math.sin(a*3+.2) + .011*Math.cos(a*5);
    return [r * X * wobble * Math.cos(a), r * Y * wobble * Math.sin(a),z];
  };
  const ring = (r,z,a=0,b=tau) => sample(140,t=>outer(r,a+(b-a)*t,z));
  const bodyProfile = [[0,-7.35],[.10,-7.11],[.22,-6.78],[.37,-6.20],[.50,-5.50],[.66,-4.61],[.79,-3.40],[.88,-2.05],[.97,-.51],[1,.18],[1,.31],[0,.31]];
  const section = new LatheGeometry(bodyProfile.map(([r,z])=>new Vector2(r*X,z)),110);
  section.rotateX(Math.PI/2);
  const pos = section.attributes.position;
  for (let i=0;i<pos.count;i++) {
    const xx=pos.getX(i), yy=pos.getY(i), z=pos.getZ(i), a=Math.atan2(yy,xx);
    const [x,y] = outer(Math.hypot(xx,yy)/X,a,z);
    pos.setXYZ(i,x,y,z);
  }
  section.computeVertexNormals();
  d.face(fruit,section,{from:.06,to:.34,base:p.face,rim:p.faceRim});
  d.polygon(fruit,ring(.995,.36),.36,{from:.13,to:.40,base:p.face,rim:p.faceRim,order:3});
  d.polygon(fruit,ring(.925,.40),.40,{from:.29,to:.54,base:p.faceRim,rim:p.faceRim,order:4,opacity:.56});
  d.polygon(fruit,ring(.855,.43),.43,{from:.31,to:.57,base:p.face,rim:p.faceRim,order:5,opacity:.97});
  d.stroke(fruit,ring(1,.43,2.9,2.9+tau),{from:.02,to:.29,color:p.line,opacity:1});
  d.stroke(fruit,ring(.931,.45,2.9,2.9+tau),{from:.14,to:.40,color:p.lineDim,opacity:.82});
  d.stroke(fruit,ring(.856,.51,2.9,2.9+tau),{from:.27,to:.52,color:p.warmHot,opacity:.72});
  for (let i=0;i<17;i++) {
    const a=i*tau/17;
    const points=bodyProfile.slice(1,10).map(([r,z])=>outer(r*1.007,a,z));
    d.stroke(fruit,points,{from:.11+i*.007,to:.57+i*.008,color:i%4===1?p.lineDim:p.water,opacity:i%4===1?.70:.22,head:.28});
  }
  [4,6,8].forEach((i,j)=>{
    const [r,z] = bodyProfile[i];
    d.stroke(fruit,ring(r*1.009,z),{from:.22+j*.06,to:.50+j*.06,color:p.water,opacity:.28,head:.28});
  });
  const pulp = [];
  for (let i=0;i<9;i++) {
    const a=i*tau/9 + Math.sin(i*2.2)*.039;
    const b=(i+1)*tau/9 + Math.sin((i+1)*2.2)*.039;
    const edge = [];
    const shape = (q,r,z) => outer(r, q + .022*Math.sin(r*4.5+i),z);
    for (const point of sample(12,t=>shape(a+.044,.105+.707*t,.53))) edge.push(point);
    for (const point of sample(19,t=>shape(a+.044+(b-a-.088)*t,.812+.017*Math.sin(t*Math.PI),.53))) edge.push(point);
    for (const point of sample(12,t=>shape(b-.044,.812-.707*t,.53))) edge.push(point);
    for (const point of sample(7,t=>shape(b-.044-(b-a-.088)*t,.105,.53))) edge.push(point);
    const panel = d.polygon(fruit,edge,.49,{from:.30+i*.022,to:.46+i*.023,base:p.face,rim:p.faceRim,order:6,opacity:1});
    const original = panel.material;
    panel.material = new ShaderMaterial({
      uniforms:{ uColor:{value:new Color('#ffa332')}, uReveal:original.uniforms.uOpacity, uLight:{value:0}, uPhase:{value:i} },
      vertexShader:`varying vec2 vP; void main(){vP=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader:`uniform vec3 uColor;uniform float uReveal;uniform float uLight;uniform float uPhase; varying vec2 vP;
        void main(){
          vec2 q=vP/vec2(8.2,5.95);float r=length(q);
          float a=atan(q.y,q.x);
          float fleck=fract(sin(dot(floor(vP*85.),vec2(12.99,78.23)))*43758.54);
          float fibre=.5+.5*sin(240.*a+sin(r*17.)*3.8+cos(r*22.+a*11.)*3.+uPhase*.2);
          float pool=exp(-pow((r-.47-.08*sin(uPhase*2.2))/.22,2.));
          float hotspot=clamp(.5+.5*cos(a-1.62),0.,1.);
          float amber=uLight*pool*(.025+.95*pow(hotspot,2.5))*(.78+.22*fibre)*(.88+.12*fleck);
          gl_FragColor=vec4(vec3(.005,.011,.012)+uColor*amber,uReveal);
        }`,
      transparent:true,depthWrite:true,polygonOffset:true,polygonOffsetFactor:2,polygonOffsetUnits:5,
    });
    pulp.push(panel.material);
    original.dispose();
    d.stroke(fruit,edge,{from:.31+i*.025,to:.48+i*.022,color:p.line,opacity:1});
    for (let j=0;j<15;j++) {
      const salt=(v)=>.5+.5*Math.sin(v*13.173 + i*17.17 + j*9.33);
      const q=a+(b-a)*(.17+.65*salt(1.13));
      const start=.19+.45*salt(2.73);
      const len=Math.min(.076+.17*salt(3.5),.77-start);
      const sway=(salt(8.21)-.5)*.11;
      d.stroke(fruit,sample(11,t=>shape(q+sway*t+.025*Math.sin(t*Math.PI+i*.2),start+len*t,.548)),{
        from:.45+i*.031+j*.006,to:.71+i*.018+j*.007,color:p.lineDim,opacity:.19+.40*salt(5.17),head:.28});
    }
  }
  d.stroke(fruit,ellipse(.76,.58,.56),{from:.34,to:.53,color:p.line,opacity:.95});
  return {
    root:d.root, setBuild:d.setBuild, setPower(v) { for (const m of pulp) m.uniforms.uLight.value=.58+v*.55; },
    setIdle(t) { fruit.position.y=6.2+Math.sin(t*.68)*.15; fruit.rotation.y=-.53+Math.sin(t*.46)*.048; },
  };
}
export const site = {
  id:'salt-and-lemon',palette:light,createObject:lemon,introTo:.69,introSeconds:2.5,
  wideRadiusLtr:1.08,wideTargetXLtr:.7,narrowRadius:1.0,narrowRadiusLtr:1.04,narrowTargetY:-2,narrowTargetYLtr:-1.6,
  shots:[
    {p:0,r:30,elev:.21,az:.17,tx:.4,ty:7.0},
    {p:.47,r:31.5,elev:.32,az:.58,tx:.4,ty:7.2},
    {p:1,r:29.6,elev:.15,az:-.16,tx:.05,ty:7.0},
  ],
};
export const darkSite = {...site,palette:dark};
