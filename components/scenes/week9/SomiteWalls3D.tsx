'use client';
import { orbit, poseStage, type StageSpec } from '@/components/scenes/week14/common';
import type { V3 } from '@/lib/three-d/math';
import type { At3 } from '@/components/kit/three/Stage3D';
import { LOOK_V2 } from '@/lib/three-d/scene';
import { seg } from '@/lib/sim/anim';
import { somiteModel9, wallPath9, W0, type WallPose9, type WallOptions9 } from './wall-model';

const C9={muscle:'#ffdf77',rib:'#ffa687',derm:'#ffacb7'};
const scl='esklerotoma',neural='hodi-neurala',noto='notokorda',bound='somitaren-alboko-muga';
const outer='aurre-alboko-muskulu-zelulak',inner='muskulu-zelula-atze-erdialdekoak';
const cam=(yaw:number,pitch:number,d:number,x:number,y:number)=>orbit(yaw,pitch,d,[x,y,0],[0,0]);

function ribInset(p:WallPose9){
  const show=seg(p.ribs,0,.53);
  return <g transform="translate(701 361)" opacity={show}>
    <rect width="275" height="203" rx="14" fill="#17151b" stroke="#755447"/>
    <text x="15" y="25" fill="#ffd7b1" fontWeight={650} fontSize="16">Saihetsaren bi atalak</text>
    <path d="M66 70Q63 43 90 44Q115 44 112 70L99 80H79Z" fill="#ecd6b6" stroke="#a38970" strokeWidth="2"/>
    <ellipse cx="89" cy="61" rx="10" ry="9" fill="#532f4a"/>
    <g data-part="saihets-hezurra">
      {[-1,1].map(side=><path key={side} d="M103 61C149 51 174 106 133 145" transform={side<0?'translate(178 0)scale(-1 1)':undefined} stroke="#ffe0ad" fill="none" strokeLinecap="round" strokeWidth="11"/>)}
    </g>
    <g data-part="saihets-kartilagoa">
      <path d="M45 145Q59 159 84 164M133 145Q119 159 94 164" stroke="#ceadff" strokeLinecap="round" strokeWidth="11" fill="none"/>
    </g>
    <g data-part="esternoia"><rect x="76" y="154" width="26" height="22" rx="6" fill="#f3cda4" stroke="#7b4a32" strokeWidth="2"/></g>
    {([['saihets-hezurra','Saihets hezurra',142,78,59,'#ffe0ad'],['saihets-kartilagoa','Saihets kartilagoa',129,147,122,'#ceadff'],['esternoia','Esternoia',90,164,179,'#f3cda4']] as const).map(([id,name,x,y,ty,shade])=>
      <g key={id} data-label={id}>
        <path d={`M${x} ${y}L162 ${ty}H172`} stroke={shade} strokeWidth="1.6" fill="none"/>
        <circle cx={x} cy={y} r="3.1" fill="#312331" stroke={shade} strokeWidth="1.3"/>
        <text x="176" y={ty+2} fill={shade} fontWeight={600} fontSize="14.8">
          {name.split(' ').map((word,i)=><tspan key={word} x="176" dy={i*16}>{word}</tspan>)}
        </text>
      </g>)}
  </g>;
}
function guidance(t:number,at:At3,p:WallPose9,pts:Record<string,V3>){
  function trail(kind:'muscle'|'rib'|'ventral'|'medial',k:number,shade:string,alpha:number){
    if(alpha<.005)return null;
    const project=(u:number)=>{
      const [x,y,z]=wallPath9(kind,u);
      return at([-x,y,z+.064]);
    };
    const track=Array.from({length:26},(_,j)=>project(k*j/25));
    const o=project(0),d=at(pts['trace-'+kind]);
    const end=kind==='muscle'&&t<.52?project(k):d;
    if(o.z<=0||end.z<=0)return null;
    const path=track.map(({x,y},j)=>(j?'L':'M')+x+' '+y).join(' ');
    return <g opacity={alpha}>
      <path d={path} fill="none" stroke="#2e1923" strokeWidth="5.6" strokeLinecap="round"/>
      <path d={path} fill="none" stroke={shade} strokeWidth="2.6" strokeDasharray="5 3.2" strokeLinecap="round"/>
      <circle cx={o.x} cy={o.y} r="5.3" stroke={shade} strokeWidth="2" fill="#381e28"/>
      <circle cx={end.x} cy={end.y} r="10.8" stroke="#301823" strokeWidth="4" fill="none"/>
      <circle cx={end.x} cy={end.y} r="10.8" stroke={shade} strokeWidth="2.3" fill="none"/>
      {kind==='muscle'&&t<.52&&<circle cx={end.x} cy={end.y} r="5" fill={shade}/>}
    </g>;
  }
  const muscle=seg(t,.446,.483)*(1-seg(t,.513,.52));
  const cross=seg(t,.77,.814);
  const reach=seg(t,.648,.676)*(1-.68*seg(t,.775,.815));
  const ribs=seg(t,.332,.358)*(1-seg(t,.49,.52));
  const band=seg(t,.527,.567)*(1-seg(t,.64,.667));
  return <g pointerEvents="none">
    {trail('rib',p.ribs,C9.rib,ribs)}
    {trail('muscle',t<.52?p.preview:p.side,C9.muscle,Math.max(muscle,cross))}
    {trail('medial',p.myo,C9.muscle,reach)}
    {trail('ventral',p.myo,C9.muscle,reach)}
    {t>=.32&&t<.44&&ribInset(p)}
    {band>.01&&<g opacity={band} transform="translate(266 491)">
      <rect width="468" height="72" rx="13" fill="#19151b" stroke="#765052"/>
      <text x="234" y="25" fontSize="16.5" textAnchor="middle" fill="#ffdad5" fontWeight="650">Atzeko pareta · Dermomiotoma</text>
      <path d="M234 32V38H95V44M234 38H315V44" fill="none" stroke="#db9f8c" strokeWidth="1.8"/>
      <text x="95" y="62" textAnchor="middle" fontSize="16" fill={C9.derm}>Dermatoma</text>
      <text x="315" y="62" textAnchor="middle" fontSize="16" fill={C9.muscle}>Muskulu-zelulen aitzindariak</text>
    </g>}
    {cross>.01 && <g transform="translate(178 505)" opacity={cross}>
      <rect width="644" height="61" rx="12" fill="#13141a" stroke="#856050"/>
      <text x="322" y="24" fontSize="15.7" fill={C9.rib} textAnchor="middle">Esklerotomako zelulak → saihets kartilagoak</text>
      <text x="322" y="47" fontSize="15.2" fill={C9.muscle} textAnchor="middle">Aurre-alboko aitzindariak → gorputz-paretako eta gorputz-adarretako muskulu gehienak</text>
    </g>}
  </g>;
}
const spec:StageSpec<WallPose9,WallOptions9>={
  S:[0,.10,.20,.32,.44,.52,.64,.76],pose:W0,opts:{},caption:'Dortsala goian · bentrala behean',
  left:[128,450],right:[132,342],look:{...LOOK_V2,ao:.48,aoReach:.024,refineStill:true},
  axes:null,fit:false,strictAnchors:true,over:guidance,
  steps:[
    {cam:cam(-14,12,3.98,0,.11),names:['somitak',neural,noto],note:'Bilatu bi somitak hodi neuralaren albo banatan.'},
    {cam:cam(-6,4,3.08,-.41,.295),glide:.042,to:{identify:1},
      names:[{id:'somitaren-atzeko-pareta',text:'Atzeko pareta',sub:'dortsala'},{id:'somitaren-erdialdeko-pareta',text:'Erdialdeko pareta',sub:'mediala'},{id:'somitaren-aurreko-pareta',text:'Aurreko pareta'}],
      note:'Kokatu hiru paretak. Zein dago hodi neuraletik hurbilen?'},
    {cam:cam(3,4,3.56,0,.195),to:{axial:1},glide:.046,names:[{id:scl,from:.14,sub:'erdialderantz'},neural,noto,{id:'ornoak',text:'Ornoen jatorria',from:.57,small:true}],
      note:'Ikusi esklerotomako zelulek nola inguratzen dituzten hodi neurala eta notokorda.'},
    {cam:cam(-5,5,3.92,-.412,.123),glide:.045,to:{ribs:1},
      names:[{id:scl,text:'Esklerotoma',sub:'zelula batzuk albora'},{id:bound,from:.13},'paretako-orria'],
      note:'Jarraitu muga berdea zeharkatu duten zelulei. Horietatik saihets kartilagoak sortuko dira.'},
    {cam:cam(-5,7,3.48,-.58,.125),to:{preview:1},names:[bound,{id:outer,text:'Aurre-alboko aitzindariak'},scl],
      note:'Muga bera zeharkatzen dute beste zelula batzuek ere. Begiratu ibilbide horiari.'},
    {cam:cam(-4,3,2.82,-.509,.295),glide:.05,to:{derm:1},names:[{id:'dermatoma',from:.09},{id:inner,text:'Atze-erdialdeko zelulak'},{id:outer,text:'Aurre-alboko zelulak'}],
      note:'Kokatu muskulu-zelulen aitzindariak atzeko paretaren bi ertzetan.'},
    {cam:cam(2,0,2.62,-.49,.355),glide:.047,to:{myo:1},names:[{id:'miotoma',from:.18,sub:'dermatomaren alde bentralean'},'dermatoma',{id:inner,text:'Atze-erdialdetik',until:.6},{id:outer,text:'Aurre-albotik'}],
      note:'Bi ertzetatik abiatu eta dermatomaren alde bentralean elkartzen dira.'},
    {cam:cam(-4,6,3.93,-.478,.124),glide:.065,to:{side:1},run:[.09,.77],
      names:[{id:outer,text:'Aurre-alboko aitzindariak'},bound,'paretako-orria','miotoma'],
      note:'Alderatu bi bideak. Zein zelula geratzen dira miotoman eta zeinek gurutzatzen dute muga?'},
  ],
};
export const SomiteWalls3D=poseStage(spec,p=>somiteModel9(p),false,'somita-9');
