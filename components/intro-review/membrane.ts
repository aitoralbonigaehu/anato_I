import { camera } from './optics';

// Backlit, rippling film behind the specimen. Work in the projector's coordinates
// so the caustic stays with the camera through the move into the interactive view.
export const membrane = `
precision highp float;
uniform vec3 viewBox;
uniform float time,formation,yaw;
out vec4 pixel;

float gleam(float d, float width) {
  float k=d/width;
  return 1./(1.+k*k);
}
void main() {
  float radius=viewBox.z*mix(7.7,4.76,formation);
  vec2 p=(gl_FragCoord.xy-viewBox.xy)/radius;
  float r=length(p);
  if(r>2.25) discard;
  vec2 n=p/max(.0001,r);
  float phase=time*.28+yaw*.65;
  float wave=sin(5.*n.y+3.*n.x+phase)+.42*cos(9.*n.x-4.*n.y-phase);
  float d=r-1.+.022*wave;
  float caustic=d+.046+.022*sin(7.*n.x+6.*n.y-phase)+.007*cos(19.*n.y+phase);
  float lip=max(.002,1.3/radius);
  vec2 lamp=vec2(cos(phase),sin(phase));
  float light=dot(n,lamp);
  float warm=clamp(.5+.68*dot(n,vec2(.78,.63)),0.,1.);
  vec3 dye=mix(vec3(.12,.66,.82),vec3(1.,.43,.16),warm);
  float glint=pow(abs(light),12.);
  float bands=.5+.5*cos(wave*5.+sin(12.*n.x+phase)+time*.35);
  float spill=gleam(d,.24)*(.11+.18*glint)+.065*gleam(r,.86);
  float haze=gleam(d,.07)*(.06+.13*bands)+gleam(caustic,.02)*.12;
  float edge=gleam(d,lip)*(.22+.35*bands)+gleam(caustic,lip)*(.04+.15*bands);
  float lightwell=gleam(d,.013)*glint+.35*gleam(caustic,.006)*glint;
  vec3 col=dye*(spill+haze+edge)+mix(dye,vec3(1.),.55)*lightwell;
  float fade=(.65+.35*formation)*(1.-smoothstep(1.55,2.25,r));
  pixel=vec4(col*fade,clamp((spill+haze+edge+lightwell)*fade,0.,1.));
}`;

// Two comets draw the volume in space. Each thread follows its own inclined
// orbit. Perspective stretches the near particles into a fly-through. Split
// the orbit at the focal plane so the specimen occludes the far side.
export const orbitVertex = `
precision highp float;
${camera}
uniform float time,energy,front,pixelRatio;
out vec4 ink;
float hash(float v) { return fract(sin(v*81.3)*4378.39); }
void main() {
  float id=float(gl_VertexID);
  float side=mod(id,2.)*2.-1.;
  float lane=mod(floor(id*.5),14.)/13.-.5;
  float trail=floor(id/28.)/540.;
  float seed=hash(id);
  float turn=time*1.12+smoothstep(4.,7.6,time)*2.3+smoothstep(14.,17.9,time)*3.;
  float a=turn-trail*3.2+lane*.22;
  float spread=.08+trail*(.17+.55*seed);
  float radius=4.46+lane*.52+spread*(seed-.5)+.2*sin(3.*a+lane);
  float pitch=.39+.46*sin(turn*.36)+lane*.31;
  vec3 v=side*radius*vec3(cos(a)*cos(pitch),sin(a),cos(a)*sin(pitch));
  float bank=.85*sin(time*.64)+.25;
  v.yz=mat2(cos(bank),sin(bank),-sin(bank),cos(bank))*v.yz;
  float z=-dot(v,forward());
  if((z>=0.)!=(front>.5)){gl_Position=vec4(3.,3.,0.,1.);gl_PointSize=1.;return;}
  float dive=smoothstep(4.1,5.9,time)*(1.-smoothstep(6.,7.5,time));
  float lens=1./max(.17,1.-z*(.048+.135*dive));
  vec2 pt=projectAt(centre+v*lens);
  gl_Position=vec4(pt/resolution*2.-1.,0.,1.);
  float head=exp(-trail*16.);
  float flare=step(.994,seed)*(.5+head);
  gl_PointSize=clamp(pixelRatio*lens*(1.+seed+head*2.7+flare*10.),1.,48.);
  vec3 tint=side>0.?vec3(1.,.47,.14):vec3(.17,.8,1.);
  float alpha=energy*(1.-trail)*(.065+.12*seed+.24*head+flare*.5)*min(lens,1.3);
  ink=vec4(mix(tint,vec3(1.,.96,.89),head*.45)*alpha,alpha);
}`;

export const orbitFragment = `
precision highp float;
in vec4 ink;
out vec4 pixel;
void main(){
  vec2 p=gl_PointCoord*2.-1.;
  pixel=ink*exp(-dot(p,p)*3.8);
}`;
