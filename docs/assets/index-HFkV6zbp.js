(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();function e(e){let t=e>>>0;return function(){t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}}var t=(e,t,n)=>t+(n-t)*e(),n=(e,t)=>t[Math.floor(e()*t.length)],r=[{id:`falke`,name:`Falke 250`,price:0,topSpeed:50,accel:7,handling:1,durability:100,color:0xd8342c,accent:0xf2f2f2,cls:`Einsteiger`},{id:`viper`,name:`Viper 400`,price:2500,topSpeed:56,accel:7.8,handling:1.06,durability:110,color:2792776,accent:1118481,cls:`Einsteiger`},{id:`nomad`,name:`Nomad 600`,price:6e3,topSpeed:61,accel:8.6,handling:1,durability:135,color:2777801,accent:0xffffff,cls:`Sport`},{id:`blitz`,name:`Blitz 750`,price:12e3,topSpeed:67,accel:9.5,handling:1.12,durability:120,color:0xf2b705,accent:1118481,cls:`Sport`},{id:`titan`,name:`Titan 1000`,price:22e3,topSpeed:73,accel:10.4,handling:1.02,durability:155,color:9117649,accent:0xffd23f,cls:`Superbike`},{id:`phantom`,name:`Phantom R`,price:4e4,topSpeed:80,accel:11.5,handling:1.15,durability:145,color:1776415,accent:0xff4d2e,cls:`Superbike`}],i=e=>r.find(t=>t.id===e)||r[0],a=[{id:`gruenland`,name:`Grünland-Tour`,theme:`meadow`,seed:1101,curviness:1,hilliness:1,rails:.3,waterSide:0,desc:`Sanfte Hügel, Weiden und Dörfer.`},{id:`kueste`,name:`Küstenstraße`,theme:`coast`,seed:2207,curviness:1.2,hilliness:.6,rails:.5,waterSide:-1,desc:`Meer, Klippen und enge Kurven.`},{id:`canyon`,name:`Roter Canyon`,theme:`desert`,seed:3313,curviness:.8,hilliness:1.4,rails:.2,waterSide:0,desc:`Lange Geraden durch die Wüste.`},{id:`waldpass`,name:`Waldpass`,theme:`forest`,seed:4421,curviness:1.35,hilliness:1.6,rails:.6,waterSide:0,desc:`Steile Bergstraße zwischen Tannen.`},{id:`abendroute`,name:`Abendroute`,theme:`dusk`,seed:5531,curviness:1.1,hilliness:1,rails:.25,waterSide:0,desc:`Felder im Sonnenuntergang.`},{id:`stadtring`,name:`Stadtring`,theme:`city`,seed:6607,curviness:.95,hilliness:.35,rails:.45,waterSide:0,desc:`Hochhäuser, Laternen und harte Ecken.`},{id:`schneepass`,name:`Schneepass`,theme:`snow`,seed:7717,curviness:1.3,hilliness:1.7,rails:.75,waterSide:0,grip:.88,desc:`Verschneite Serpentinen – rutschig!`},{id:`autobahn`,name:`Autobahn`,theme:`autobahn`,seed:8803,curviness:.55,hilliness:.45,rails:1,waterSide:0,traffic:2.2,desc:`Vollgas zwischen Lastern und Pendlern.`}],o=e=>a.find(t=>t.id===e)||a[0],s=e=>3200+700*(Math.min(Math.max(e,1),5)-1),c=[{name:`Kralle`,color:0xe63946,skill:.75,aggression:.9,weapon:.6,style:`thief`},{name:`Rocco`,color:0xffb703,skill:.65,aggression:.7,weapon:.4,style:`brawler`},{name:`Mara`,color:9358054,skill:.85,aggression:.35,weapon:.1,style:`runner`},{name:`Dusty`,color:0xbc6c25,skill:.55,aggression:.6,weapon:.3,style:`kicker`},{name:`Vex`,color:7473591,skill:.9,aggression:.55,weapon:.3,style:`blocker`},{name:`Bruno`,color:6986062,skill:.5,aggression:.95,weapon:.8,style:`brawler`},{name:`Lena`,color:0xff70a6,skill:.8,aggression:.45,weapon:.2,style:`runner`},{name:`Tank`,color:4804695,skill:.45,aggression:1,weapon:.9,style:`rammer`},{name:`Silva`,color:0xadb5bd,skill:.7,aggression:.5,weapon:.2,style:`blocker`},{name:`Jojo`,color:448160,skill:.6,aggression:.4,weapon:.1,style:`runner`},{name:`Grizzly`,color:5779214,skill:.62,aggression:.85,weapon:.7,style:`rammer`},{name:`Nico`,color:46296,skill:.72,aggression:.6,weapon:.3,style:`kicker`},{name:`Raven`,color:2172201,skill:.88,aggression:.7,weapon:.5,style:`thief`},{name:`Sputnik`,color:0xf77f00,skill:.58,aggression:.5,weapon:.2,style:`brawler`}],l=40,u=2.4;function d(e,t){let n=[],r=3;return e.forEach((i,a)=>{let o=a===e.length-1;if(!(a>0&&!i.curve&&i.len>=140&&Math.abs(i.hill)/(i.len-80)<.045)||!(o||r>1&&t()<.7)){n.push(i);return}r--;let s=i.len-80,c=o?40:s/2;n.push({len:c,curve:0,hill:i.hill*c/s}),n.push({len:l,curve:0,hill:u},{len:l,curve:0,hill:-2.4}),n.push({len:s-c,curve:0,hill:i.hill*(s-c)/s})}),n}var f=1.25;function p(n,r){let i=e(n.seed*31+r*977),a=s(r),o=[{len:160,curve:0,hill:0}],c=160,l=0,u=0;for(;c<a-260-120;){let e=a-260-c,s,d=0,p=0;if(i()<.38)s=t(i,90,260);else{s=t(i,140,420);let e=t(i,.0025,.0105)*n.curviness*(r>=3?1.12:1),a=i()<.5?-1:1;l>.6?a=-1:l<-.6&&(a=1),d=e*a}if(s=Math.min(s,e),d){let e=Math.max(.15,f-l*Math.sign(d)),t=Math.abs(d)*s*.82;t>e&&(d*=e/t)}i()<.65&&(p=t(i,-1,1)*n.hilliness*s*.07,u+p>70&&(p=-Math.abs(p)),u+p<-30&&(p=Math.abs(p))),o.push({len:s,curve:d,hill:p}),l+=d*s*.82,u+=p,c+=s}return o.push({len:a-c,curve:0,hill:0}),d(o,e(n.seed*17+r*311))}var m={clear:{id:`clear`,name:`Sonne`,icon:`☀️`,grip:1},rain:{id:`rain`,name:`Regen`,icon:`🌧️`,grip:.8,wet:!0},fog:{id:`fog`,name:`Nebel`,icon:`🌫️`,grip:.95},night:{id:`night`,name:`Nacht`,icon:`🌙`,grip:1,night:!0},storm:{id:`storm`,name:`Gewitter`,icon:`⛈️`,grip:.76,wet:!0,night:!0,lightning:!0}},h=Object.keys(m),g=e=>m[e]||m.clear;function _(t,n,r=1,i=1){if(t&&t!==`random`&&m[t])return t;let a=e((r^7857313)>>>0),o=n?.theme,s={clear:52,rain:14,fog:9,night:17,storm:4+Math.min(6,i)};o===`forest`&&(s.fog+=18,s.rain+=6),o===`desert`&&(s.rain=3,s.storm=2,s.fog=2,s.night+=8),o===`dusk`&&(s.night+=14),o===`coast`&&(s.fog+=6,s.rain+=4),o===`snow`&&(s.fog+=10,s.rain=0,s.storm=0,s.night+=4),o===`city`&&(s.night+=20,s.rain+=6);let c=0;for(let e in s)c+=s[e];let l=a()*c;for(let e in s)if((l-=s[e])<0)return e;return`clear`}var v=e=>e*e*(3-2*e),y=(e,t,n)=>v(Math.min(1,Math.max(0,(n-e)/(t-e))));function b({segments:e,halfWidth:t=7.5,step:n=2}={}){let r=e.reduce((e,t)=>e+t.len,0),i=Math.ceil(r/n)+1,a=new Float64Array(i),o=new Float64Array(i),s=new Float64Array(i),c=new Float64Array(i),l=new Float64Array(i),u=new Float64Array(i),d=0,f=0,p=0,m=new Float64Array(i);for(let t=0;t<i;t++){let i=Math.min(t*n,r);for(;d<e.length-1&&i>f+e[d].len;)p+=e[d].hill||0,f+=e[d].len,d++;let a=e[d],o=a.len>0?(i-f)/a.len:0,s=y(0,.18,o)*(1-y(.82,1,o));l[t]=(a.curve||0)*s,m[t]=p+(a.hill||0)*v(Math.min(1,Math.max(0,o)))}let h=0,g=0,_=0;for(let e=0;e<i;e++){if(e>0){let t=Math.min(e*n,r)-Math.min((e-1)*n,r),i=h+l[e-1]*t*.5;g+=Math.sin(i)*t,_-=Math.cos(i)*t,h+=(l[e-1]+l[e])*.5*t}a[e]=g,s[e]=_,o[e]=m[e],c[e]=h}for(let e=0;e<i;e++){let t=Math.max(0,e-1),r=Math.min(i-1,e+1);u[e]=Math.atan2(o[r]-o[t],(r-t)*n||1)}let b={x:0,y:0,z:0,heading:0,pitch:0,curve:0};function x(e,t=b){let d=Math.min(Math.max(e,0),r)/n,f=Math.min(Math.floor(d),i-2),p=d-f;return t.x=a[f]+(a[f+1]-a[f])*p,t.y=o[f]+(o[f+1]-o[f])*p,t.z=s[f]+(s[f+1]-s[f])*p,t.heading=c[f]+(c[f+1]-c[f])*p,t.pitch=u[f]+(u[f+1]-u[f])*p,t.curve=l[f]+(l[f+1]-l[f])*p,t}let S={x:0,y:0,z:0,heading:0,pitch:0,curve:0};return{length:r,halfWidth:t,step:n,count:i,segments:e,sample:x,toWorld:function(e,t,n={}){return x(e,S),n.x=S.x+Math.cos(S.heading)*t,n.y=S.y,n.z=S.z+Math.sin(S.heading)*t,n},heightAt:e=>x(e,S).y}}var x=2.8,S=2.2,C=.4,w={none:{name:`Faust`,reach:2.4,damage:[9,14],cooldown:.5,heavy:!1},club:{name:`Knüppel`,reach:2.9,damage:[18,26],cooldown:.62,heavy:!1},chain:{name:`Kette`,reach:3.2,damage:[16,23],cooldown:.6,heavy:!1},bat:{name:`Baseballschläger`,reach:3.1,damage:[21,30],cooldown:.7,heavy:!0},pipe:{name:`Eisenrohr`,reach:3,damage:[24,33],cooldown:.78,heavy:!0},crowbar:{name:`Brecheisen`,reach:2.8,damage:[22,31],cooldown:.72,heavy:!0},baton:{name:`Schlagstock`,reach:2.8,damage:[17,24],cooldown:.58,heavy:!1}},T=[`club`,`chain`,`bat`,`pipe`,`crowbar`],E=Object.fromEntries(Object.entries(w).map(([e,t])=>[e,t.name])),D={club:`🏏`,chain:`⛓`,bat:`⚾`,pipe:`🔧`,crowbar:`🪝`,baton:`🚔`},O={reach:2,damage:[5,9],push:6.5,balanceLoss:.18,cooldown:1},k={hit:.16,ko:.45,kick:.12,pickup:.5},A=(e,t)=>{e.nitro=Math.min(1,(e.nitro||0)+t)},j=e=>w[e.weapon]||w.none,M=e=>j(e).cooldown,N=e=>!!(e.isPlayer||e.human),P={ds:3.6,extra:.9,min:.3};function F(e,t,n,r=N(e)){let i=j(e).reach+(r?P.extra:0),a=r?P.ds:2.2,o=r?P.min:.5,s=null,c=1/0;for(let r of n){if(r===e||r.state!==`ride`||r.safeT>0)continue;let n=Math.abs(r.s-e.s);if(n>=a)continue;let l=(r.x-e.x)*t;if(l<o||l>i)continue;let u=n+Math.abs(l-1.3);u<c&&(c=u,s=r)}return s}function I(e,t,n){let r=F(e,t,n);if(r)return{target:r,side:t};if(!N(e))return null;let i=F(e,-t,n);return i?{target:i,side:-t}:null}function L(e,t,n,r=Math.random,i={}){let a=I(e,t,n);if(!a)return null;let o=a.target;if(t=a.side,!N(e)&&N(o)&&r()<(i.dodge||0))return{target:o,miss:!0,side:t};let[s,c]=j(e).damage,l=o.punchT>0&&!!o.weapon,u=Math.round((s+(c-s)*r())*(e.isPlayer?1.3:1));o.health=Math.max(0,o.health-u),o.lastHitT=0,o.hitFlash=.3,o.vx+=t*2.6,o.wobble=Math.min(1,o.wobble+.6);let d=!1,f=null,p=!1,m=!1;o.health<=0&&(d=!0,te(o,`knockout`,t),e.knockouts++);let h=l&&(N(e)||!N(o))&&(N(e)||!e.weapon);return o.weapon&&(d||h&&r()<.45)?(f=o.weapon,e.weapon=o.weapon,o.weapon=null):o.weapon&&!e.weapon&&N(e)&&o.stolenFrom===e.id?m=!0:e.style===`thief`&&!e.hasStolen&&!e.weapon&&N(o)&&o.weapon&&r()<C&&(p=e.hasStolen=!0,e.stolenFrom=o.id),(p||m)&&(f=e.weapon=o.weapon,o.weapon=null),o.stolenFrom!==void 0&&!o.weapon&&(o.stolenFrom=void 0),A(e,d?k.ko:k.hit),{target:o,damage:u,knockedOut:d,weaponTaken:f,weapon:e.weapon,side:t,stolen:p,recovered:m}}function ee(e,t,n,r=N(e)){let i=O.reach+(r?.7:0),a=r?3:2,o=null,s=1/0;for(let r of n){if(r===e||r.state!==`ride`||r.safeT>0)continue;let n=Math.abs(r.s-e.s);if(n>=a)continue;let c=(r.x-e.x)*t;if(c<.3||c>i)continue;let l=n+Math.abs(c-1.1);l<s&&(s=l,o=r)}return o}function R(e,t,n,r=Math.random,i={}){let a=ee(e,t,n);if(!a&&N(e)&&(a=ee(e,-t,n))&&(t=-t),!a)return null;if(!N(e)&&N(a)&&r()<(i.dodge||0))return{target:a,miss:!0,side:t,kick:!0};let[o,s]=O.damage,c=Math.round(o+(s-o)*r());a.health=Math.max(0,a.health-c),a.lastHitT=0,a.hitFlash=.25,a.vx+=t*O.push,a.wobble=Math.min(1,a.wobble+.9);let l=!1;return a.health<=0?(l=!0,e.knockouts++,te(a,`knockout`,t)):a.speed>15&&r()<O.balanceLoss&&te(a,`kick`,t),A(e,l?k.ko:k.kick),{target:a,damage:c,knockedOut:l,weaponTaken:null,weapon:null,kick:!0,crashed:a.state===`crash`,side:t}}function te(e,t,n=0){e.state!==`crash`&&(e.state=`crash`,e.crashT=0,e.crashCause=t,e.crashSide=n||(e.vx>=0?1:-1),e.crashSpeed=e.speed,e.crashX=e.x,e.punchT=0,e.punchSide=0,e.punchWind=0,e.kickT=0,e.kickSide=0,e.kickWind=0,e.boost=!1,e.slide=0,e.draft=0,e.safeT=0)}function ne(e,t,n){return e.state===`crash`&&(e.crashT+=n,e.air=Math.max(0,(e.air||0)-5*n),e.y=null,e.speed=Math.max(0,e.speed-20*n),e.s+=e.speed*n,e.x+=e.crashSide*Math.min(e.speed,8)*.25*n,e.lean=Math.min(1.5,e.lean+n*4),e.crashT>=2.8&&(e.state=e.finished?`finished`:`ride`,e.speed=0,e.vx=0,e.lean=0,e.x=Math.max(-(t.halfWidth-1),Math.min(t.halfWidth-1,e.x)),e.bikeDamage=Math.min(100,e.bikeDamage+(e.crashCause===`car`?18:12)),e.health=Math.max(e.health,70),e.air=0,e.safeT=S,!0))}var re=.12,ie=.38,ae=.16,oe=.46,se=.42,ce=.025,le=1.22,ue=.5,de=23,fe=.35,pe=.09,me=2.2,he=9.81,ge=.12,_e=[0,.16,.31,.47,.63,.8];function ve({id:e,name:t,bike:n,s:r=0,x:i=0,isPlayer:a=!1,color:o=0xffffff,ai:s=null}){return{id:e,name:t,bike:n,s:r,x:i,isPlayer:a,color:o,ai:s,speed:0,vx:0,lean:0,yaw:0,health:100,maxHealth:100,lastHitT:99,state:`ride`,crashT:0,crashCause:null,weapon:null,punchT:0,punchSide:0,punchCooldown:0,punchWind:0,punchReady:!1,kickT:0,kickSide:0,kickCooldown:0,kickWind:0,kickReady:!1,nitro:.5,boost:!1,grip:1,bikeDamage:0,offroad:!1,finished:!1,finishTime:0,place:0,knockouts:0,throttle:0,brake:0,steer:0,gear:1,rpm:0,hitFlash:0,wobble:0,slide:0,draft:0,safeT:0,cornerHelp:1,style:null,air:0,airT:0,landed:null,y:null,vy:0}}function ye(e){return e.bike.topSpeed*(1-Math.min(100,e.bikeDamage)*.0015)*(e.speedFactor||1)*(e.boost?le:1)*(1+pe*(e.draft||0))*(e.tune?1+e.tune.engine*.04:1)}function z(e,t){let n=Math.abs(t);if(n<1e-5)return 1/0;let r=e.tune?e.tune.tyres:0;return Math.sqrt(de*(e.cornerHelp||1)*e.bike.handling*(e.grip??1)*(1+r*.05)/n)}var be={speed:1/0,corner:1/0,dir:0,dist:0};function xe(e,t,n,r=1){be.speed=be.corner=1/0,be.dir=0,be.dist=0;let i=Math.min(420,e.speed*e.speed/(2*n)+12);for(let a=0;a<=i;a+=8){let i=t.sample(e.s+a,Ce).curve,o=z(e,i)*r;if(o===1/0)continue;let s=Math.sqrt(o*o+2*n*a);s<be.speed&&(be.speed=s,be.corner=o,be.dir=Math.sign(i),be.dist=a)}return be}function Se(e,t){let n=Math.max(0,Math.min(1,e/t)),r=1;for(let e=1;e<_e.length;e++)n>=_e[e]&&(r=e+1);return r}function B(e,t){let n=Math.max(0,Math.min(1,e/t)),r=Se(e,t),i=_e[r-1],a=r<6?_e[r]:1,o=(n-i)/Math.max(1e-6,a-i);return Math.max(0,Math.min(1,.3+.7*o))}var Ce={x:0,y:0,z:0,heading:0,pitch:0,curve:0};function we(e,t,n,r){if(e.throttle=t.throttle,e.brake=t.brake,e.steer=t.steer,e.punchReady=!1,e.punchStarted=!1,e.kickReady=!1,e.kickStarted=!1,e.lastHitT+=r,e.hitFlash=Math.max(0,e.hitFlash-r),e.safeT=Math.max(0,e.safeT-r),e.landed=null,e.state!==`ride`&&e.state!==`finished`)return;n.sample(e.s,Ce),e.boost=!!t.nitro&&e.nitro>.02&&e.state===`ride`&&!e.offroad,e.boost?e.nitro=Math.max(0,e.nitro-se*r):e.state===`ride`&&(e.nitro=Math.min(1,e.nitro+ce*r));let i=ye(e),a=e.tune||{engine:0,brakes:0,tyres:0},o=(e.grip??1)*(1+a.tyres*.04),s=e.air>ge,c=n.halfWidth+1;e.offroad=Math.abs(e.x)>c;let l=0,u=e.speed/i;if(t.throttle>0&&!s&&(l+=e.bike.accel*(1+a.engine*.05)*t.throttle*Math.max(0,1-u*u*u*u)*(u<.12?1.25:1)),e.boost&&!s&&(l+=+e.bike.accel),s||(l+=me*e.draft*t.throttle),l-=.3+e.speed*.008,s||(l-=he*Math.sin(Ce.pitch)*.55),l-=5*e.slide,t.brake>0&&!s&&(l-=14*t.brake*(1+a.brakes*.08)*Math.min(1,.55+o*.45)),e.speed=e.speed-i>0?Math.max(i,e.speed+Math.min(l,-9)*r):Math.min(i,e.speed+l*r),e.offroad){let t=.45*i;e.speed>t&&(e.speed=Math.max(t,e.speed-16*r)),e.wobble=Math.min(1,e.wobble+r*3)}else e.wobble=Math.max(0,e.wobble-r*2);e.speed=Math.max(0,e.speed);let d=(2.6+e.speed*.085)*e.bike.handling*(1+a.tyres*.03)*Math.min(1,e.speed/6)*(.7+.3*Math.min(1,o)),f=t.steer*d,p=7,m=(e.speed/z(e,Ce.curve))**2;e.slide=s?0:Math.max(0,Math.min(1,(m-1)/fe)),f*Ce.curve>0&&(f*=1-.9*e.slide),s&&(f*=.2,p=.8),e.vx+=(f-e.vx)*Math.min(1,p*r*Math.min(1,o)),e.vx-=Ce.curve*e.speed*e.speed*ue*r,e.x+=e.vx*r;let h=n.halfWidth+9;e.x>h&&(e.x=h,e.vx=Math.min(0,e.vx)),e.x<-h&&(e.x=-h,e.vx=Math.max(0,e.vx)),e.s+=e.speed*r,Te(e,n,r);let g=Math.atan2(e.speed*e.speed*Ce.curve,9.81)+e.vx*.045;e.lean+=(Math.max(-.75,Math.min(.75,g))-e.lean)*Math.min(1,6*r),e.yaw=Math.atan2(e.vx,Math.max(4,e.speed)),e.gear=Se(e.speed,i),e.rpm=B(e.speed,i),e.lastHitT>3&&e.health<e.maxHealth&&(e.health=Math.min(e.maxHealth,e.health+2.5*r)),e.punchCooldown=Math.max(0,e.punchCooldown-r),e.punchT>0?(e.punchT=Math.max(0,e.punchT-r),e.punchWind>0&&(e.punchWind-=r,e.punchWind<=0&&(e.punchReady=!0)),e.punchT===0&&(e.punchSide=0)):t.punch&&e.punchCooldown<=0&&e.state===`ride`&&e.kickT<=0&&(e.punchSide=t.punch>0?1:-1,e.punchT=ie,e.punchWind=re,e.punchStarted=!0,e.punchCooldown=M(e),e.safeT=0),e.kickCooldown=Math.max(0,e.kickCooldown-r),e.kickT>0?(e.kickT=Math.max(0,e.kickT-r),e.kickWind>0&&(e.kickWind-=r,e.kickWind<=0&&(e.kickReady=!0)),e.kickT===0&&(e.kickSide=0)):t.kick&&e.kickCooldown<=0&&e.state===`ride`&&e.punchT<=0&&(e.kickSide=t.kick>0?1:-1,e.kickT=oe,e.kickWind=ae,e.kickStarted=!0,e.kickCooldown=O.cooldown,e.safeT=0,e.speed*=.99)}function Te(e,t,n){t.sample(e.s,Ce);let r=e.speed*Math.sin(Ce.pitch);(e.y===null||Math.abs(e.s-e.airS)>e.speed*n*2+1)&&(e.y=Ce.y,e.vy=r,e.air=0,e.airT=0),e.airS=e.s;let i=he+30*Math.max(0,e.air-.6);e.y+=e.vy*n-.5*i*n*n,e.vy-=i*n,e.air=e.y-Ce.y,e.air>1e-4?e.airT+=n:(e.airT>.2&&(e.landed={airT:e.airT,impact:Math.max(0,r-e.vy)},e.wobble=Math.min(1,e.wobble+e.landed.impact*.08)),e.y=Ce.y,e.vy=r,e.air=0,e.airT=0)}var Ee={oncoming:[-5.6,-1.9],same:[1.9,5.6]},et=[{kind:`car`,len:4.4,width:1.85,w:6},{kind:`hatch`,len:3.9,width:1.75,w:4},{kind:`van`,len:5.2,width:2,w:2},{kind:`pickup`,len:5.4,width:2,w:2},{kind:`truck`,len:9.5,width:2.5,w:1}],tt=[0xc0392b,3049182,0xf1c40f,0xecf0f1,2962486,2600544,9323693,0xe67e22,9807270,7151951,1980313],nt=160,rt=900;function it(e){let t=et.reduce((e,t)=>e+t.w,0),n=e()*t;for(let e of et)if((n-=e.w)<=0)return e;return et[0]}var at=class{constructor(e,{density:t=8,trackLength:n=5e3}={}){this.rng=e,this.density=t,this.trackLength=n,this.cars=[],this.nextId=1}spawn(e,r){let i=this.rng,a=it(i),o=n(i,r>0?Ee.same:Ee.oncoming),s=a.kind===`truck`?17:21,c={id:this.nextId++,s:e,x:o,lane:o,dir:r,kind:a.kind,len:a.len,width:a.width,speed:t(i,s,s+7),baseSpeed:0,color:n(i,tt),honkT:0,brakeT:0};return c.baseSpeed=c.speed,this.cars.push(c),c}fill(e){let t=Array.isArray(e)?e:[e];for(let e of t)this.fillAround(e,t)}fillAround(e,n){let r=Math.round(this.density*1060/1e3),i=()=>this.cars.filter(t=>t.s>e-nt&&t.s<e+rt+100).length,a=0;for(;i()<r&&a++<100;){let r=this.rng()<.5?1:-1,i=t(this.rng,e+120,e+rt);n.length>1&&n.some(t=>t!==e&&Math.abs(i-t)<120)||i>this.trackLength-30||i<30||this.cars.some(e=>Math.abs(e.s-i)<22)||this.spawn(i,r)}}update(e,t){let n=Array.isArray(t)?t:[t];for(let t of this.cars){let n=t.baseSpeed;if(!t.parked){for(let e of this.cars){if(e===t||(e.parked?Math.abs(e.x-t.x)>e.width/2+t.width/2:e.lane!==t.lane))continue;let r=(e.s-t.s)*t.dir-(e.parked?e.len/2+t.len/2:0);r>0&&r<30&&(n=Math.min(n,e.parked?r<8?0:6:e.speed*(r<14?.85:1)))}t.brakeT>0&&(t.brakeT-=e,n=Math.min(n,6)),t.braking=n<t.speed-.3,t.speed+=Math.max(-8*e,Math.min(3*e,n-t.speed)),t.s+=t.dir*t.speed*e,t.honkT=Math.max(0,t.honkT-e)}}this.cars=this.cars.filter(e=>e.s>0&&e.s<this.trackLength&&n.some(t=>e.s>t-nt&&e.s<t+rt+100)),this.fill(n)}},ot=.5,st={x:0,y:0,z:0,heading:0,pitch:0,curve:0},ct=[...Ee.oncoming,...Ee.same];function lt(e,t){return{skill:e.skill,aggression:e.aggression,laneX:ct[2+Math.floor(t()*2)]+(t()-.5),laneTimer:2+t()*6,punchDelay:0,kickDelay:1,cop:!!e.cop,grudge:null}}function ut(e,t,n,r){for(let i of e.traffic?e.traffic.cars:[]){if(Math.abs(i.x-n)>i.width/2+1.1)continue;let e=i.s-t.s,a=i.dir>0?t.speed-i.speed:t.speed+i.speed;if(e>-i.len&&e<Math.max(12,a*r))return!0}return!1}function dt(e,t){let n=null,r=1/0;for(let i of t.riders){if(!(i.isPlayer||i.human)||i===e||i.finished)continue;let t=Math.abs(i.s-e.s);t<r&&(r=t,n=i)}return n}function ft(e,t,n){let r=e.ai,i=e.style,a=i===`runner`?.08:i===`kicker`?.06:i===`blocker`?.6:1,o=i===`runner`?.05:i===`kicker`?3.5:1,s=t.rng,c=t.track,l=t.player;c.sample(e.s+e.speed*.4,st);let u=e.bike.topSpeed*(1-Math.min(100,e.bikeDamage)*.0015),d=.84+.14*r.skill+.015*(t.level-1);if(!r.cop&&l&&!l.finished){let t=e.s-l.s;t>220?d*=.92:t<-160&&(d*=1.07)}r.cop&&(d=1.03*(l?Math.max(1,l.bike.topSpeed/e.bike.topSpeed):1)),e.speedFactor=Math.min(1.12,d);let f=u*e.speedFactor*(1+.05*(e.draft||0)),p=xe(e,c,6,.9+.07*r.skill).speed;r.laneTimer-=n,r.laneTimer<=0&&(r.laneTimer=3+s()*6,r.laneX=ct[Math.floor(s()*4)]*.9+(s()-.5)*1.2);let m=r.laneX;for(let n of t.pickups||[]){let t=n.s-e.s;if(!(n.takenT>0||t<4||t>45)&&(n.kind===`nitro`&&e.nitro<.5||n.kind!==`nitro`&&!e.weapon)){m=n.x;break}}let h=dt(e,t),g=!1,_=!1;if(h&&h.state===`ride`){let n=h.s-e.s;(i===`runner`||i===`thief`&&e.stolenFrom!==void 0)&&Math.abs(n)<16&&(g=!0,m=h.x>(e.x>h.x?2.2:-.5)?-1.9:5.6,f*=1.04),i===`blocker`&&n<-3&&n>-24&&(t.time+e.id*2.3)%9<5&&(_=!0,m=Math.max(-5.6,Math.min(5.6,h.x)),f=Math.min(f,h.speed+2))}let v=(t.roadblocks||[]).find(t=>t.s-e.s>-5&&t.s-e.s<170);if(v&&(m=v.gap,v.s-e.s<90&&(f=Math.min(f,u*.7))),ut(t,e,m,2.2)){let n=m,i=1/0;for(let r of v?[...ct,v.gap]:ct){let a=(ut(t,e,r,2.2)?100:0)+Math.abs(r-e.x)*.3+(r<0?.8:0);a<i&&(i=a,n=r)}m=n,r.laneX=n,i>=100&&(f*=.6)}let y=0,b=!1;r.punchDelay-=n,r.ramWait=Math.max(0,(r.ramWait||0)-n);let x=r.cop?h:g?null:pt(e,t,r.grudge||0);if(x&&x.state===`ride`){let t=x.s-e.s,o=x.x-e.x,c=r.cop?1:x.isPlayer&&r.grudge?Math.min(1,Math.max(r.aggression,.55)+r.grudge*.1):r.aggression;if(r.engageT=(r.engageT||0)-n,r.engageT<=0&&(r.engageT=1+s(),r.engaged=s()<c*.9),Math.abs(t)<14&&r.engaged&&!_){b=!0;let n=o>=0?1:-1;m=x.x-n*1.35,i===`rammer`&&r.ramWait<=0&&(m=x.x+n*.6),i===`kicker`&&(m=x.x-(x.x>=0?1:-1)*1.2),f=Math.max(f*(x.isPlayer||x.human?.58:.9),x.speed+t*.8),f=Math.min(f,u*e.speedFactor)}r.cop&&t>0&&(f=u*e.speedFactor);for(let t of[-1,1])F(e,t,[x])&&r.punchDelay<=0&&s()<c*a*n*3.2&&(y=t,r.punchDelay=.7+(1-c)*1.2)}if(!y&&!g&&r.punchDelay<=0&&r.aggression>.3)for(let i of[-1,1])F(e,i,t.riders)&&s()<r.aggression*a*n*1.8&&(y=i,r.punchDelay=.9);let S=0;if(r.kickDelay-=n,r.kickDelay<=0&&e.punchT<=0&&!r.cop)for(let a of[-1,1]){let c=ee(e,a,t.riders),l=c?Math.abs(c.x)>t.track.halfWidth-2||c.x<-1:!1;if(c&&s()<r.aggression*o*n*(l?4:1.4)){S=a,r.kickDelay=i===`kicker`?.9+s()*1.2:1.4+s()*2;break}}let C=!1;if(r.cop&&h&&!h.finished&&(h.state===`crash`||h.speed<15)&&Math.abs(h.s-e.s)<90){let t=h.s-e.s;C=!0,m=h.x+(e.x>=h.x?1.8:-1.8),f=t>3?Math.min(f,h.speed+Math.sqrt(14*(t-3))):h.speed*.8}f=Math.min(f,p);let w=Math.abs(st.curve)<.004,T=!r.cop&&w&&e.speed<p-4&&e.nitro>(g?.1:.35)&&!e.finished&&(r.boosting||s()<n*(g?1.5:.25*r.skill));r.boosting=T&&e.nitro>.05;let E=Math.max(.5,(2.6+e.speed*.085)*e.bike.handling*Math.min(1,e.speed/6));c.sample(e.s,st);let D=Math.max(-5,Math.min(5,(m-e.x)*1.4)),O=Math.max(-1,Math.min(1,(D+st.curve*e.speed*e.speed*ot/7)/E));return e.finished&&(f=Math.max(0,30*(1-(e.s-t.finishS)/200)),y=0),{throttle:e.speed<f?1:.1,brake:C&&e.speed>f+1?1:e.speed>p+.5?.75:e.speed>f+(b?1.5:4)?.6:e.finished&&e.speed>f?.4:0,steer:O,punch:y,kick:S,nitro:T}}function pt(e,t,n=0){let r=null,i=12+n*4;for(let a of t.riders){if(a===e||a.state!==`ride`)continue;let t=Math.abs(a.s-e.s)+Math.abs(a.x-e.x)*.5-(a.isPlayer?3+n*4:0);t<i&&(i=t,r=a)}return r}var mt=.005;function ht(t,{rails:n=.3,waterSide:r=0}={},i=1){let a=e(i),o=Math.floor(t.length/4),s={"-1":new Uint8Array(o+1),1:new Uint8Array(o+1)},c=[],l=-1e9;for(let e=0;e<=o;e++){let n=e*4,r=t.sample(n).curve;if(Math.abs(r)>mt){let t=r>0?-1:1;for(let n=Math.max(0,e-6);n<=Math.min(o,e+6);n++)s[t][n]=1}let i=t.sample(n+60).curve;if(Math.abs(i)>mt*.8&&Math.abs(r)<mt*.5&&n-l>150&&n>40){let e=i>0?1:-1;c.push({s:n+20,side:-e,dir:e}),c.push({s:n+45,side:-e,dir:e}),l=n}}if(n>0){let e=10;for(;e<o;)if(a()<n*.12){let t=a()<.5?-1:1,n=20+Math.floor(a()*50);for(let r=e;r<Math.min(o,e+n);r++)s[t][r]=1;e+=n+10}else e+=10}r&&s[r].fill(1,8);for(let e of[`-1`,`1`])s[e].fill(0,0,10);let u=[];for(let e of[-1,1]){let n=-1;for(let r=0;r<=o+1;r++){let i=r<=o?s[e][r]:0;i&&n<0&&(n=r),!i&&n>=0&&(u.push({s0:n*4,s1:Math.min(t.length,r*4),side:e}),n=-1)}}return{step:4,on:s,segments:u,signs:c}}function gt(e,t,n){let r=Math.round(t/e.step),i=e.on[n>0?`1`:`-1`];return r>=0&&r<i.length&&i[r]===1}function _t(e,t,n,r=1){let i=[];for(let a=260+n()*200;a<t-220;a+=230+n()*260){let t=(n()<.5?-1:1)*(e.halfWidth*(.45+n()*.4)),o=n()<.5?`nitro`:yt(n,r);i.push({i:i.length,s:a,x:t,kind:o,takenT:0})}return i}var vt=25;function yt(e,t){let n={club:3,chain:3,bat:2+t*.3,pipe:.6+t*.5,crowbar:.6+t*.5},r=e()*T.reduce((e,t)=>e+n[t],0);for(let e of T)if((r-=n[e])<=0)return e;return`club`}var bt=[-5.2,-1.8,1.8,5.2],xt=7,St=14,Ct=60,wt=[3.4,3,2.5,2.1,1.8],Tt={min:2,max:17,lat:1.2,build:.7,fade:1.4},Et={gap:1,oncoming:.16,same:.07,minClosing:12},en={push:5,damage:6,wait:2.6},tn=1.3,nn=class{constructor(t,{level:n=1,bike:i=r[0],bikeDamage:a=0,seed:o=Date.now()%1e5,segments:s,traffic:l=!0,police:u=!0,playerName:d=`Du`,weather:f=`random`,tune:m=null,paint:h=null,nemesis:v=null}={}){this.trackDef=t,this.weather=_(f,t,o,n),this.grip=g(this.weather).grip*(t.grip||1),this.level=n,this.rng=e(o);let y=s||p(t,n);this.finishS=y.reduce((e,t)=>e+t.len,0),this.track=b({segments:[...y,{len:320,curve:0,hill:0}]}),this.roadside=ht(this.track,t,t.seed||1),this.time=0,this.countdown=3.5,this.lastCount=4,this.events=[],this.result=null,this.police=[],this.policeEnabled=u&&n>=2,this.copTimer=25+this.rng()*20,this.copSeq=0;let x=this.rng,S=[...c].sort(()=>x()-.5).slice(0,7);if(v&&!S.some(e=>e.name===v.name)){let e=c.find(e=>e.name===v.name);e&&(S=[e,...S.slice(0,6)])}this.riders=[],this.arrest=0;let C=0;for(let e=0;e<2;e++)for(let t=0;t<4;t++){let o=30-e*9-t%2*2,s=bt[t];if(e===1&&t===2){this.player=ve({id:0,name:d,bike:i,s:o,x:s,isPlayer:!0,color:0xf5f5f5}),this.player.bikeDamage=a,m&&(this.player.tune={...m}),h!=null&&(this.player.paint=h),this.player.weapon=`club`,this.riders.push(this.player);continue}let c=S[C++],l=Math.max(0,Math.min(r.length-1,n-2+Math.floor(x()*3))),u=ve({id:C,name:c.name,bike:r[l],s:o,x:s,color:c.color});u.ai=lt({...c,skill:Math.min(1,c.skill*(.85+n*.05))},x),v&&c.name===v.name&&(u.ai.grudge=v.grudge,u.nemesis=!0,u.weapon||(u.weapon=yt(x,n+1))),x()<Math.min(.95,.12+.14*(n-1)+c.weapon*.4)&&(u.weapon=yt(x,n)),u.style=c.style,u.style===`thief`&&(u.weapon=null),this.riders.push(u)}this.cornerHelp=[1.15,1.07][n-1]||1;for(let e of this.riders)e.grip=this.grip,e.cornerHelp=this.cornerHelp;this.traffic=l?new at(x,{density:(5+n*1.6)*(t.traffic||1),trackLength:this.finishS}):null,this.traffic&&this.traffic.update(0,this.player.s),this.net=null,this.outbox=[],this.hold=!1,this.pickups=_t(this.track,this.finishS,e((o^24301)>>>0),n),this.roadblocks=[],this.blockTimer=40+this.rng()*30}byId(e){return this.riders.find(t=>t.id===e)||this.police.find(t=>t.id===e)||null}makeHuman(e,{name:t,bike:n,color:r}){let i=this.byId(e);return i.ai=null,i.weapon=`club`,i.human=!0,i.style=null,i.name=t,i.bike=n,i.color=r,i}setLocal(e){for(let t of this.riders)t.isPlayer=t.id===e;this.player=this.byId(e),this.player.puppet=!1}setPuppet(e,t=!0){e.puppet=t,t&&(e.ai=null)}netUpdate(e,t,n=!1){if(e.net={s:t.s,x:t.x,speed:t.speed,air:t.air||0,age:0},(Math.abs(t.s-e.s)>25||!e.netInit)&&(e.s=t.s,e.x=t.x,e.netInit=!0),e.speed=t.speed,e.vx=t.vx??e.vx,e.lean=t.lean??e.lean,e.yaw=t.yaw??e.yaw,!(e.netLockT>0&&!n)){if(t.state!==void 0){let n=e.state;e.state=t.state,t.state===`crash`&&(e.crashT=t.crashT,e.crashSide=t.crashSide,e.crashSpeed=t.crashSpeed,n!==`crash`&&this.net===`client`&&this.emit(`crash`,{rider:e,cause:`net`}))}t.health!==void 0&&(e.health=t.health),t.safeT!==void 0&&(e.safeT=t.safeT),t.weapon!==void 0&&(e.weapon=t.weapon),t.bikeDamage!==void 0&&(e.bikeDamage=t.bikeDamage),t.knockouts!==void 0&&(e.knockouts=t.knockouts),t.finished!==void 0&&t.finished&&!e.finished&&(e.finished=!0,e.finishTime=t.finishTime,e.place=t.place||e.place),t.hitFlash&&(e.hitFlash=Math.max(e.hitFlash,t.hitFlash)),t.punchT>0&&e.punchT<=0&&t.punchSide&&(e.punchT=t.punchT,e.punchSide=t.punchSide,e.punchStarted=!0,e.punchWind=0),t.kickT>0&&e.kickT<=0&&t.kickSide&&this.net===`client`&&(e.kickT=t.kickT,e.kickSide=t.kickSide,e.kickStarted=!0,e.kickWind=0),t.boost!==void 0&&(e.boost=!!t.boost),t.nitro!==void 0&&(e.nitro=t.nitro)}}netPunch(e,t){e.state!==`ride`||e.punchT>0||(e.punchT=ie,e.punchWind=re,e.punchSide=t,e.punchStarted=!0)}stepPuppet(e,t){if(e.punchReady=!1,e.lastHitT+=t,e.hitFlash=Math.max(0,e.hitFlash-t),e.wobble=Math.max(0,e.wobble-t*1.5),e.netLockT=Math.max(0,(e.netLockT||0)-t),e.safeT=Math.max(0,e.safeT-t),e.air+=((e.net?e.net.air:0)-e.air)*Math.min(1,14*t),e.state===`crash`&&(e.crashT+=t),e.s+=e.speed*t,e.net){e.net.age+=t;let n=e.net.s+e.net.speed*Math.min(e.net.age,.5);e.s+=(n-e.s)*Math.min(1,6*t),e.x+=(e.net.x-e.x)*Math.min(1,10*t)}e.punchT>0&&(e.punchT=Math.max(0,e.punchT-t),e.punchWind>0&&(e.punchWind-=t,e.punchWind<=0&&(e.punchReady=!0)),e.punchT===0&&(e.punchSide=0)),e.kickReady=!1,e.kickT>0&&(e.kickT=Math.max(0,e.kickT-t),e.kickWind>0&&(e.kickWind-=t,e.kickWind<=0&&(e.kickReady=!0)),e.kickT===0&&(e.kickSide=0))}focusS(){return this.net?this.riders.filter(e=>e.human||e.isPlayer).map(e=>e.s):this.player.s}snapshot(){let e=e=>Math.round(e*100)/100,t=t=>({id:t.id,s:e(t.s),x:e(t.x),speed:e(t.speed),vx:e(t.vx),lean:e(t.lean),yaw:e(t.yaw),state:t.state,crashT:e(t.crashT),crashSide:t.crashSide||0,crashSpeed:e(t.crashSpeed||0),punchT:e(t.punchT),punchSide:t.punchSide,kickT:e(t.kickT),kickSide:t.kickSide,boost:+!!t.boost,nitro:e(t.nitro),weapon:t.weapon,health:Math.round(t.health),air:e(t.air),safeT:e(t.safeT),finished:t.finished,finishTime:e(t.finishTime),place:t.place,hitFlash:e(t.hitFlash),knockouts:t.knockouts});return{t:`snap`,time:e(this.time),countdown:e(this.countdown),riders:this.riders.map(t),cops:this.police.map(t),cars:this.traffic?this.traffic.cars.map(t=>({id:t.id,kind:t.kind,color:t.color,s:e(t.s),x:e(t.x),dir:t.dir,speed:e(t.speed),len:t.len,width:t.width,yaw:t.yaw,parked:+!!t.parked,braking:+!!t.braking})):[],pk:this.pickups.filter(e=>e.takenT>0).map(e=>e.i),rb:this.roadblocks.map(t=>({s:e(t.s),gap:e(t.gap)}))}}applySnapshot(e){e.countdown>0&&this.countdown>0&&Math.abs(e.countdown-this.countdown)>.15&&(this.countdown=e.countdown);for(let t of e.riders){let e=this.byId(t.id);e&&(e===this.player?t.place&&(e.place=t.place):this.netUpdate(e,t,!0))}let t=new Set;for(let n of e.cops){t.add(n.id);let e=this.police.find(e=>e.id===n.id);e||(e=ve({id:n.id,name:`Polizei`,bike:r[Math.min(r.length-1,this.level)],s:n.s,x:n.x,color:1916047}),e.isCop=!0,e.weapon=`baton`,e.puppet=!0,e.grip=this.grip,this.police.push(e),Math.abs(n.s-this.player.s)<300&&this.emit(`cop`,{rider:e})),this.netUpdate(e,n,!0)}if(this.police=this.police.filter(e=>t.has(e.id)),this.traffic){let t=new Map(this.traffic.cars.map(e=>[e.id,e]));this.traffic.cars=e.cars.map(e=>{let n=t.get(e.id);return n?(n.netS=e.s,n.netAge=0,n.speed=e.speed,n.x=e.x,n.braking=e.braking,n):{...e,lane:e.x,baseSpeed:e.speed,honkT:0,brakeT:0,netS:e.s,netAge:0}})}if(e.pk){let t=new Set(e.pk);for(let e of this.pickups)t.has(e.i)?e.takenT=Math.max(e.takenT,1):e.takenT>0&&e.takenT<23&&(e.takenT=0)}e.rb&&(this.roadblocks=e.rb)}localState(){let e=this.player,t=e=>Math.round(e*100)/100;return{t:`st`,s:t(e.s),x:t(e.x),speed:t(e.speed),vx:t(e.vx),lean:t(e.lean),yaw:t(e.yaw),state:e.state,crashT:t(e.crashT),crashSide:e.crashSide||0,crashSpeed:t(e.crashSpeed||0),kickT:t(e.kickT),kickSide:e.kickSide,boost:+!!e.boost,nitro:t(e.nitro),air:t(e.air),safeT:t(e.safeT),health:Math.round(e.health),weapon:e.weapon,bikeDamage:Math.round(e.bikeDamage),knockouts:e.knockouts,finished:e.finished,finishTime:t(e.finishTime),place:e.place,hitFlash:t(e.hitFlash)}}applyNetHit(e){let t=this.byId(e.a),n=this.byId(e.b);t&&n&&(n===this.player?(n.health=e.ko?0:Math.max(1,n.health-e.dmg),n.lastHitT=0,n.hitFlash=.3,n.vx+=e.side*(e.kick?6.5:2.6),n.wobble=Math.min(1,n.wobble+(e.kick?.9:.6)),e.ko?te(n,`knockout`,e.side):e.fall&&(te(n,`kick`,e.side),this.emit(`crash`,{rider:n,cause:`kick`})),e.taken&&(n.weapon=null)):n.hitFlash=.3,e.ram?this.emit(`ram`,{attacker:t,target:n}):(t===this.player&&(e.ko&&t.knockouts++,e.taken&&(t.weapon=e.taken),t.nitro=Math.min(1,t.nitro+(e.ko?k.ko:e.kick?k.kick:k.hit))),this.emit(`hit`,{attacker:t,target:n,damage:e.dmg,knockedOut:e.ko,weaponTaken:e.taken||null,weapon:e.kick?null:e.taken||t.weapon,kick:!!e.kick,stolen:e.st===1,recovered:e.st===2})))}emit(e,t={}){this.events.push({type:e,...t})}drainEvents(){let e=this.events;return this.events=[],e}spawnCop(e){let t=r[Math.min(r.length-1,this.level)],n=ve({id:100+this.copSeq++,name:`Polizei`,bike:t,s:e,x:-1.8,color:1916047});return n.ai=lt({skill:.9,aggression:1,cop:!0},this.rng),n.isCop=!0,n.grip=this.grip,n.cornerHelp=this.cornerHelp,n.tune={engine:0,brakes:6,tyres:0},n.weapon=`baton`,n.speed=this.player.speed,this.police.push(n),this.emit(`cop`,{rider:n}),n}standings(){return[...this.riders].sort((e,t)=>e.finished&&t.finished?e.finishTime-t.finishTime:e.finished?-1:t.finished?1:t.s-e.s)}placeOf(e){return this.standings().indexOf(e)+1}playerAutopilot(){let e=this.player,t=e.finished?Math.max(0,18*(1-(e.s-this.finishS)/220)):18;return{throttle:e.speed<t?.6:0,brake:e.speed>t+3?.5:0,steer:Math.max(-1,Math.min(1,(3.5-e.x)*.3)),punch:0}}endRace(e){if(this.result)return;let t=this.player;this.result={place:e.place??this.placeOf(t),time:this.time,busted:!1,fine:0,wrecked:!1,bikeDamage:Math.round(t.bikeDamage),knockouts:t.knockouts,...e},this.emit(`result`,{result:this.result})}step(e,t){if(this.hold)return;if(this.countdown>0){this.countdown-=e;let t=Math.ceil(this.countdown);t<this.lastCount&&t>=0&&(this.lastCount=t,this.emit(`count`,{n:t})),this.countdown<=0&&this.emit(`go`);return}this.time+=e;let n=this.track,r=this.police.length?[...this.riders,...this.police]:this.riders;for(let i of r)if(i.puppet)this.stepPuppet(i,e),i.punchStarted&&(i.punchStarted=!1,this.emit(`swing`,{rider:i,side:i.punchSide})),i.punchReady&&this.net===`host`&&this.resolveHit(i,r),i.kickStarted&&(i.kickStarted=!1,this.emit(`kickSwing`,{rider:i,side:i.kickSide})),i.kickReady&&this.net===`host`&&this.resolveKickHit(i,r);else if(i.state===`crash`)ne(i,n,e)&&i.isPlayer&&this.emit(`remount`,{rider:i});else{let a;a=i.isPlayer?this.result?this.playerAutopilot():t:ft(i,this,e),this.updateDraft(i,r,e),we(i,a,n,e),i.punchStarted&&(this.emit(`swing`,{rider:i,side:i.punchSide}),this.net===`client`&&i.isPlayer&&this.outbox.push({t:`punch`,side:i.punchSide})),i.punchReady&&this.net!==`client`&&this.resolveHit(i,r),i.kickStarted&&(this.emit(`kickSwing`,{rider:i,side:i.kickSide}),this.net===`client`&&i.isPlayer&&this.outbox.push({t:`kick`,side:i.kickSide})),i.kickReady&&this.net!==`client`&&this.resolveKickHit(i,r),i.landed&&i.landed.airT>.3&&this.emit(`land`,{rider:i,...i.landed}),i.state===`ride`&&this.collectPickups(i);let o=i.x>0?1:-1,s=n.halfWidth+tn;Math.abs(i.x)>s&&gt(this.roadside,i.s,o)&&(Math.abs(i.vx)>2.5||i.speed>30&&Math.abs(i.vx)>1.2?(i.x=o*(s-.1),te(i,`rail`,-o),i.speed*=.5,this.emit(`crash`,{rider:i,cause:`rail`})):(i.x=o*s,i.vx=-o*.5,i.speed*=.985,i.isPlayer&&this.emit(`scrape`,{rider:i}))),Math.abs(i.x)>n.halfWidth+xt&&i.speed>12&&(te(i,`obstacle`),this.emit(`crash`,{rider:i,cause:`obstacle`}))}for(let t of this.pickups)t.takenT>0&&(t.takenT=Math.max(0,t.takenT-e));this.collideRiders(r),this.traffic&&(this.net===`client`?this.stepNetCars(e):this.traffic.update(e,this.focusS()),this.collideTraffic(r)),this.net===`client`?this.updateSiren():this.updatePolice(e);for(let e of this.riders)this.net===`client`&&e.puppet||!e.finished&&e.s>=this.finishS&&(e.finished=!0,e.finishTime=this.time,e.place=this.riders.filter(e=>e.finished).length,e.state===`ride`&&(e.state=`finished`),this.emit(`finish`,{rider:e,place:e.place}),e.isPlayer&&this.endRace({place:e.place}));let i=this.player;this.result||this.updateArrest(e),!this.result&&i.bikeDamage>=100&&i.state!==`crash`&&(this.endRace({wrecked:!0,place:this.riders.length}),this.emit(`wrecked`,{rider:i}))}updateArrest(e){let t=this.player,n=(t.state===`crash`||t.state===`ride`&&t.speed<15)&&this.police.some(e=>e.state===`ride`&&Math.abs(e.s-t.s)<(e.speed<22?Ct:St)),r=this.arrest;n?this.arrest+=e/(x+wt[Math.min(4,this.level-1)]):t.state!==`crash`&&(this.arrest=Math.max(0,this.arrest-e/2.5)),n&&r===0&&this.emit(`arrest`,{rider:t}),r>0&&this.arrest===0&&this.emit(`escaped`,{rider:t}),this.arrest>=1&&(this.arrest=1,this.endRace({busted:!0,fine:400*this.level+Math.round(this.rng()*200),place:this.riders.length}),this.emit(`busted`,{rider:t}))}updateDraft(e,t,n){let r=t=>{let n=t.s-e.s;return n>Tt.min&&n<Tt.max&&Math.abs(t.x-e.x)<Tt.lat&&t.speed>15};e.draft=e.state===`ride`&&e.speed>22&&!e.offroad&&(t.some(t=>t!==e&&t.state!==`crash`&&r(t))||this.traffic&&this.traffic.cars.some(e=>e.dir>0&&!e.parked&&r(e)))?Math.min(1,e.draft+n/Tt.build):Math.max(0,e.draft-n/Tt.fade)}tryRam(e,t,n){if(e.style!==`rammer`||!e.ai||e.ai.ramWait>0||e.vx*Math.sign(n)<.8||t.safeT>0)return;let r=Math.sign(n)||1;e.ai.ramWait=en.wait,t.health=Math.max(1,t.health-en.damage),t.lastHitT=0,t.hitFlash=.25,t.vx+=r*en.push,t.wobble=Math.min(1,t.wobble+.8),e.vx=-r*1.5,this.emit(`ram`,{attacker:e,target:t}),this.net===`host`&&t.puppet&&(t.netLockT=.6,this.outbox.push({t:`hit`,a:e.id,b:t.id,dmg:en.damage,side:r,ko:!1,taken:null,kick:!0,fall:!1,ram:!0}))}resolveKickHit(e,t){let n=R(e,e.kickSide,t,this.rng,{dodge:this.dodge});n&&(n.miss?this.emit(`miss`,{attacker:e,target:n.target}):(e.kickSide=n.side,this.emit(`hit`,{attacker:e,...n}),n.crashed&&this.emit(`crash`,{rider:n.target,cause:`kick`}),this.net===`host`&&(n.target.puppet&&(n.target.netLockT=.6),this.outbox.push({t:`hit`,a:e.id,b:n.target.id,dmg:n.damage,side:e.kickSide,ko:n.knockedOut,taken:null,kick:!0,fall:n.crashed&&!n.knockedOut}))))}collectPickups(e){for(let t of this.pickups)if(!(t.takenT>0||Math.abs(t.s-e.s)>1.8||Math.abs(t.x-e.x)>1.1)){if(t.kind===`nitro`){if(e.nitro>.95)continue;e.nitro=Math.min(1,e.nitro+k.pickup)}else{if(e.weapon===t.kind)continue;e.weapon=t.kind}t.takenT=vt,this.emit(`pickup`,{rider:e,kind:t.kind}),this.net===`client`&&e.isPlayer&&this.outbox.push({t:`pick`,i:t.i})}}netPick(e){let t=this.pickups[e];t&&(t.takenT=vt)}netKick(e,t){e.state!==`ride`||e.kickT>0||e.punchT>0||(e.kickT=oe,e.kickWind=ae,e.kickSide=t,e.kickStarted=!0)}get dodge(){return Math.max(.12,.35-.05*(this.level-1))}resolveHit(e,t){let n=L(e,e.punchSide,t,this.rng,{dodge:this.dodge});n&&(n.miss?this.emit(`miss`,{attacker:e,target:n.target}):(e.punchSide=n.side,this.emit(`hit`,{attacker:e,...n}),this.net===`host`&&(n.target.puppet&&(n.target.netLockT=.6),e.puppet&&n.weaponTaken&&(e.netLockT=.6),this.outbox.push({t:`hit`,a:e.id,b:n.target.id,dmg:n.damage,side:e.punchSide,ko:n.knockedOut,taken:n.weaponTaken||null,st:n.stolen?1:n.recovered?2:0}))))}stepNetCars(e){for(let t of this.traffic.cars){if(t.s+=t.dir*t.speed*e,t.netS!==void 0){t.netAge+=e;let n=t.netS+t.dir*t.speed*Math.min(t.netAge,.5);t.s+=(n-t.s)*Math.min(1,5*e)}t.honkT=Math.max(0,(t.honkT||0)-e),t.brakeT>0&&(t.brakeT-=e)}}updateSiren(){let e=this.player,t=this.police.some(t=>Math.abs(t.s-e.s)<140&&t.state!==`crash`);t!==this.sirenOn&&(this.sirenOn=t,this.emit(`siren`,{on:t}))}collideRiders(e){for(let t=0;t<e.length;t++){let n=e[t];if(n.state!==`crash`)for(let r=t+1;r<e.length;r++){let t=e[r];if(t.state===`crash`)continue;let i=t.s-n.s,a=t.x-n.x;if(!(n.safeT>0||t.safeT>0)&&Math.abs(i)<1.9&&Math.abs(a)<.85){this.net!==`client`&&(this.tryRam(n,t,a),this.tryRam(t,n,-a));let e=(.85-Math.abs(a))*.5*(a>=0?1:-1);n.puppet||(n.x-=e,n.vx-=e*4),t.puppet||(t.x+=e,t.vx+=e*4),i>0?n.speed*=.985:t.speed*=.985,(n.isPlayer||t.isPlayer)&&this.emit(`bump`,{a:n,b:t})}}}}collideTraffic(e){for(let t of this.traffic.cars)for(let n of e){if(n.state===`crash`||n.puppet)continue;let e=Math.abs(n.s-t.s),r=Math.abs(n.x-t.x);if(n.isPlayer&&this.checkNearMiss(n,t,r),e<t.len/2+.9&&r<t.width/2+.35){if(n.safeT>0){n.safeT=Math.max(n.safeT,.15);continue}te(n,`car`,n.x>=t.x?1:-1),t.dir>0?n.speed=Math.min(n.speed,t.speed):n.speed*=.2,t.brakeT=1.5,this.emit(`crash`,{rider:n,cause:`car`,car:t})}else n.isPlayer&&t.honkT<=0&&e<35&&r<t.width/2+1.2&&t.s-n.s>0&&(t.honkT=4,this.emit(`horn`,{car:t}))}}checkNearMiss(e,t,n){let r=t.s-e.s,i=t.len/2+1;if(r>i){t.nearGap=1/0;return}if(t.nearGap===void 0)return;if(r>-i){t.nearGap=Math.min(t.nearGap,n-t.width/2-.35);return}let a=t.nearGap;t.nearGap=void 0;let o=e.speed-t.dir*t.speed;if(t.parked||e.state!==`ride`||e.safeT>0||a>Et.gap||o<Et.minClosing)return;let s=t.dir<0;e.nitro=Math.min(1,e.nitro+(s?Et.oncoming:Et.same)),this.emit(`nearMiss`,{rider:e,car:t,oncoming:s})}updatePolice(e){let t=this.player;if(!this.policeEnabled)return;if(!this.result){this.copTimer-=e;let n=Math.min(3,this.level-1);this.copTimer<=0&&this.police.length<n&&t.state===`ride`&&t.s>300&&t.s<this.finishS-400&&(this.copTimer=30+this.rng()*30,this.spawnCop(t.s-90))}this.level>=3&&this.traffic&&!this.result&&(this.blockTimer-=e,this.blockTimer<=0&&t.state===`ride`&&t.s>500&&t.s<this.finishS-900&&(this.blockTimer=55+this.rng()*40,this.spawnRoadblock(t.s+620))),this.roadblocks=this.roadblocks.filter(e=>e.s>t.s-200),this.police=this.police.filter(e=>e.s>t.s-260&&e.s<this.finishS);let n=this.police.some(e=>Math.abs(e.s-t.s)<140&&e.state!==`crash`);n!==this.sirenOn&&(this.sirenOn=n,this.emit(`siren`,{on:n}))}spawnRoadblock(e){let t=this.track.halfWidth,n=3.4,r=(this.rng()*2-1)*(t-2.6),i=4.4;this.traffic.cars=this.traffic.cars.filter(t=>t.parked||Math.abs(t.s-e)>90);let a=(n,r)=>{for(let a=n+r*i/2;Math.abs(a-r*i/2)<t+1.5;a+=r*4.550000000000001){let t=this.traffic.cars.length;this.traffic.cars.push({id:this.traffic.nextId++,s:e+t%2*.6,x:a,lane:a,dir:1,kind:`police`,color:0xf2f4f7,len:1.85,width:i,speed:0,baseSpeed:0,honkT:9,brakeT:0,parked:!0,yaw:(t%2?1:-1)*Math.PI/2})}};a(r-n/2,-1),a(r+n/2,1),this.roadblocks.push({s:e,gap:r}),this.emit(`roadblock`,{s:e,gap:r})}playerTopSpeed(){return ye(this.player)}},rn=`road-rage-save`,an=1;function on(){return{version:an,money:750,level:1,bikeId:r[0].id,bikeDamage:0,results:{},tune:{engine:0,brakes:0,tyres:0},paint:null,best:{},rivals:{},champion:!1,stats:{races:0,wins:0,knockouts:0,busted:0},settings:{sound:!0,music:!0,view:`chase`,quality:`auto`,touchLayout:`buttons`,autoGas:!0,vibration:!0}}}function sn(e){return e&&typeof e==`object`&&e.version===an&&Number.isFinite(e.money)&&Number.isInteger(e.level)&&e.level>=1&&e.level<=5&&typeof e.bikeId==`string`&&Number.isFinite(e.bikeDamage)&&e.results&&typeof e.results==`object`}var cn=[0,1e3,650,400];function ln(e,t){let n=cn[e]||0;return Math.round(n*(1+.6*(t-1)))}function un(e){let t=i(e.bikeId);return Math.round(e.bikeDamage*(6+t.price*.0025))}function dn(e){let t=un(e);return e.money=Math.max(0,e.money-t),e.bikeDamage=0,t}function fn(e,{trackId:t,place:n,bikeDamage:r=0,busted:i=!1,fine:o=0,knockouts:s=0}){let c={prize:0,fine:0,repair:0,wrecked:!1,levelUp:!1,champion:!1,qualified:!1};if(e.stats.races++,e.stats.knockouts+=s,e.bikeDamage=Math.min(100,Math.max(0,r)),i)c.fine=Math.min(e.money,o),e.money-=c.fine,e.stats.busted++;else{var l,u;c.prize=ln(n,e.level),e.money+=c.prize,n===1&&e.stats.wins++;let r=(l=e.results)[u=e.level]||(l[u]={});n<=3&&(c.qualified=!0),(!r[t]||n<r[t])&&(r[t]=n)}return e.bikeDamage>=100&&(c.wrecked=!0,c.repair=dn(e)),!i&&function(e){let t=e.results[e.level]||{};return a.filter(e=>t[e.id]&&t[e.id]<=3).length>=5}(e)&&(e.level<5?(e.level++,c.levelUp=!0):e.champion||(e.champion=!0,c.champion=!0)),c}function pn(e){return Math.round(i(e.bikeId).price*.5)}function mn(e,t){let n=r.find(e=>e.id===t);if(!n)return{ok:!1,reason:`Unbekanntes Motorrad`};if(n.id===e.bikeId)return{ok:!1,reason:`Fährst du schon`};let i=Math.max(0,n.price-pn(e));return e.money<i?{ok:!1,reason:`Nicht genug Geld`}:(e.money-=i,e.bikeId=n.id,e.bikeDamage=0,e.tune={engine:0,brakes:0,tyres:0},e.paint=null,{ok:!0,cost:i})}var hn={engine:{name:`Motor`,desc:`+4 % Topspeed, +5 % Beschleunigung je Stufe`,costs:[900,2200,4800]},brakes:{name:`Bremsen`,desc:`+8 % Bremskraft je Stufe`,costs:[500,1200,2600]},tyres:{name:`Reifen`,desc:`+4 % Grip je Stufe (Kurven, Regen, Schnee)`,costs:[600,1400,3e3]}},gn=[null,0xd8342c,2777801,2792776,0xf2b705,9117649,1776415,0xf2f2f2,0xff6a13,3524312];function _n(e,t){let n=(e.tune||{})[t]||0;return hn[t].costs[n]??null}function vn(e,t){if(!hn[t])return{ok:!1};e.tune||(e.tune={engine:0,brakes:0,tyres:0});let n=_n(e,t);return n==null?{ok:!1,reason:`Schon voll getunt`}:e.money<n?{ok:!1,reason:`Nicht genug Geld`}:(e.money-=n,e.tune[t]++,{ok:!0,cost:n})}var yn=2,bn=(e,t)=>`${e}:${t}:v${yn}`;function xn(e,{kos:t=[],koedBy:n=[],met:r=[]}){e.rivals||(e.rivals={});let i=t=>{var n;return(n=e.rivals)[t]||(n[t]={grudge:0,theirKOs:0,yourKOs:0,met:0})};for(let e of r)i(e).met++;for(let e of t){let t=i(e);t.yourKOs++,t.grudge=Math.min(5,t.grudge+1)}for(let e of n){let t=i(e);t.theirKOs++,t.grudge=Math.max(0,t.grudge-.5)}for(let i of Object.keys(e.rivals))!t.includes(i)&&!n.includes(i)&&r.includes(i)&&(e.rivals[i].grudge=Math.max(0,e.rivals[i].grudge-.1))}function Sn(e){let t=null;for(let[n,r]of Object.entries(e.rivals||{}))r.grudge>=1&&(!t||r.grudge>t.grudge)&&(t={name:n,...r});return t}var Cn,wn,Tn,En,er,tr,nr,rr,ir,ar=1e3,or=1001,sr=1002,cr=1003,lr=1004,ur=1005,dr=1006,fr=1007,pr=1008,mr=1009,hr=1010,gr=1011,_r=1012,vr=1013,yr=1014,br=1015,xr=1016,Sr=1017,Cr=1018,wr=1020,Tr=35902,Er=35899,ei=1021,ti=1022,ni=1023,ri=1026,ii=1027,ai=1028,oi=1029,si=1030,ci=1031,li=1033,ui=33776,di=33777,fi=33778,pi=33779,mi=35840,hi=35841,gi=35842,_i=35843,vi=36196,yi=37492,bi=37496,xi=37488,Si=37489,Ci=37490,wi=37491,Ti=37808,Ei=37809,ea=37810,ta=37811,na=37812,ra=37813,ia=37814,aa=37815,oa=37816,sa=37817,ca=37818,la=37819,ua=37820,da=37821,fa=36492,pa=36494,ma=36495,ha=36283,ga=36284,_a=36285,va=36286,ya=2300,ba=2301,xa=2302,Sa=2303,Ca=2400,wa=2401,Ta=2402,Ea=3200,eo=`srgb`,to=`srgb-linear`,no=`linear`,ro=`srgb`,io=7680,ao=35044,oo=35048,so=2e3;function co(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function lo(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function uo(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function fo(){let e=uo(`canvas`);return e.style.display=`block`,e}var po={};function mo(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function ho(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function V(...e){e=ho(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function go(...e){e=ho(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function _o(...e){let t=e.join(` `);t in po||(po[t]=!0,V(...e))}function vo(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var yo={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},bo=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},xo=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),So=Math.PI/180,Co=180/Math.PI;function wo(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(xo[e&255]+xo[e>>8&255]+xo[e>>16&255]+xo[e>>24&255]+`-`+xo[t&255]+xo[t>>8&255]+`-`+xo[t>>16&15|64]+xo[t>>24&255]+`-`+xo[n&63|128]+xo[n>>8&255]+`-`+xo[n>>16&255]+xo[n>>24&255]+xo[r&255]+xo[r>>8&255]+xo[r>>16&255]+xo[r>>24&255]).toLowerCase()}function To(e,t,n){return Math.max(t,Math.min(n,e))}function Eo(e,t){return(e%t+t)%t}function es(e,t,n){return(1-n)*e+n*t}function ts(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function ns(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function rs(e,t){if(t.constructor===Float32Array)return e;let n=ns(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function is(e,t){if(t.constructor===Float32Array)return e;let n=ns(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}nr=Symbol.iterator;var H=class{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=To(this.x,e.x,t.x),this.y=To(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=To(this.x,e,t),this.y=To(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(To(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(To(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[nr](){yield this.x,yield this.y}};Cn=H,Cn.prototype.isVector2=!0;var as=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:V(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(To(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};rr=Symbol.iterator;var U=class{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ss.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ss.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=To(this.x,e.x,t.x),this.y=To(this.y,e.y,t.y),this.z=To(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=To(this.x,e,t),this.y=To(this.y,e,t),this.z=To(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(To(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return os.copy(this).projectOnVector(e),this.sub(os)}reflect(e){return this.sub(os.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(To(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[rr](){yield this.x,yield this.y,yield this.z}};wn=U,wn.prototype.isVector3=!0;var os=new U,ss=new as,cs=class{constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return _o(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(ls.makeScale(e,t)),this}rotate(e){return _o(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(ls.makeRotation(-e)),this}translate(e,t){return _o(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(ls.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Tn=cs,Tn.prototype.isMatrix3=!0;var ls=new cs,us=new cs().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ds=new cs().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),fs=function(){let e={enabled:!0,workingColorSpace:to,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=ps(e.r),e.g=ps(e.g),e.b=ps(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ms(e.r),e.g=ms(e.g),e.b=ms(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?no:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[to]:{primaries:t,whitePoint:r,transfer:no,toXYZ:us,fromXYZ:ds,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:eo},outputColorSpaceConfig:{drawingBufferColorSpace:eo}},[eo]:{primaries:t,whitePoint:r,transfer:ro,toXYZ:us,fromXYZ:ds,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:eo}}}),e}();function ps(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ms(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var hs,gs=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{hs===void 0&&(hs=uo(`canvas`)),hs.width=e.width,hs.height=e.height;let t=hs.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=hs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=uo(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=ps(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(ps(t[e]/255)*255):t[e]=ps(t[e]);return{data:t,width:e.width,height:e.height}}return V(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},_s=0,vs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_s++}),this.uuid=wo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ys(r[t].image)):e.push(ys(r[t]))}else e=ys(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ys(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?gs.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(V(`Texture: Unable to serialize Texture.`),{})}var bs=0,xs=new U,Ss=class e extends bo{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=or,i=or,a=dr,o=pr,s=ni,c=mr,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bs++}),this.uuid=wo(),this.name=``,this.source=new vs(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new H(0,0),this.repeat=new H(1,1),this.center=new H(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new cs,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xs).x}get height(){return this.source.getSize(xs).y}get depth(){return this.source.getSize(xs).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){V(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ar:e.x-=Math.floor(e.x);break;case or:e.x=e.x<0?0:1;break;case sr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ar:e.y-=Math.floor(e.y);break;case or:e.y=e.y<0?0:1;break;case sr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ss.DEFAULT_IMAGE=null,Ss.DEFAULT_MAPPING=300,Ss.DEFAULT_ANISOTROPY=1,ir=Symbol.iterator;var Cs=class{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=To(this.x,e.x,t.x),this.y=To(this.y,e.y,t.y),this.z=To(this.z,e.z,t.z),this.w=To(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=To(this.x,e,t),this.y=To(this.y,e,t),this.z=To(this.z,e,t),this.w=To(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(To(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[ir](){yield this.x,yield this.y,yield this.z,yield this.w}};En=Cs,En.prototype.isVector4=!0;var ws=class extends bo{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dr,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Cs(0,0,e,t),this.scissorTest=!1,this.viewport=new Cs(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Ss({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:dr,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new vs(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Ts=class extends ws{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Es=class extends Ss{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=cr,this.minFilter=cr,this.wrapR=or,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ec=class extends Ss{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=cr,this.minFilter=cr,this.wrapR=or,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},tc=class e{constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/nc.setFromMatrixColumn(e,0).length(),i=1/nc.setFromMatrixColumn(e,1).length(),a=1/nc.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ic,e,ac)}lookAt(e,t,n){let r=this.elements;return cc.subVectors(e,t),cc.lengthSq()===0&&(cc.z=1),cc.normalize(),oc.crossVectors(n,cc),oc.lengthSq()===0&&(Math.abs(n.z)===1?cc.x+=1e-4:cc.z+=1e-4,cc.normalize(),oc.crossVectors(n,cc)),oc.normalize(),sc.crossVectors(cc,oc),r[0]=oc.x,r[4]=sc.x,r[8]=cc.x,r[1]=oc.y,r[5]=sc.y,r[9]=cc.y,r[2]=oc.z,r[6]=sc.z,r[10]=cc.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=nc.set(r[0],r[1],r[2]).length(),o=nc.set(r[4],r[5],r[6]).length(),s=nc.set(r[8],r[9],r[10]).length();i<0&&(a=-a),rc.copy(this);let c=1/a,l=1/o,u=1/s;return rc.elements[0]*=c,rc.elements[1]*=c,rc.elements[2]*=c,rc.elements[4]*=l,rc.elements[5]*=l,rc.elements[6]*=l,rc.elements[8]*=u,rc.elements[9]*=u,rc.elements[10]*=u,t.setFromRotationMatrix(rc),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=so,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=so,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};er=tc,er.prototype.isMatrix4=!0;var nc=new U,rc=new tc,ic=new U(0,0,0),ac=new U(1,1,1),oc=new U,sc=new U,cc=new U,lc=new tc,uc=new as,dc=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(To(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-To(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(To(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-To(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(To(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-To(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:V(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return lc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return uc.setFromEuler(this),this.setFromQuaternion(uc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};dc.DEFAULT_ORDER=`XYZ`;var fc=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},pc=0,mc=new U,hc=new as,gc=new tc,_c=new U,vc=new U,yc=new U,bc=new as,xc=new U(1,0,0),Sc=new U(0,1,0),Cc=new U(0,0,1),wc={type:`added`},Tc={type:`removed`},Ec={type:`childadded`,child:null},el={type:`childremoved`,child:null},tl=class e extends bo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pc++}),this.uuid=wo(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new dc,r=new as,i=new U(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new tc},normalMatrix:{value:new cs}}),this.matrix=new tc,this.matrixWorld=new tc,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hc.setFromAxisAngle(e,t),this.quaternion.multiply(hc),this}rotateOnWorldAxis(e,t){return hc.setFromAxisAngle(e,t),this.quaternion.premultiply(hc),this}rotateX(e){return this.rotateOnAxis(xc,e)}rotateY(e){return this.rotateOnAxis(Sc,e)}rotateZ(e){return this.rotateOnAxis(Cc,e)}translateOnAxis(e,t){return mc.copy(e).applyQuaternion(this.quaternion),this.position.add(mc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xc,e)}translateY(e){return this.translateOnAxis(Sc,e)}translateZ(e){return this.translateOnAxis(Cc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gc.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?_c.copy(e):_c.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),vc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gc.lookAt(vc,_c,this.up):gc.lookAt(_c,vc,this.up),this.quaternion.setFromRotationMatrix(gc),r&&(gc.extractRotation(r.matrixWorld),hc.setFromRotationMatrix(gc),this.quaternion.premultiply(hc.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(go(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wc),Ec.child=e,this.dispatchEvent(Ec),Ec.child=null):go(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Tc),el.child=e,this.dispatchEvent(el),el.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gc.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gc.multiply(e.parent.matrixWorld)),e.applyMatrix4(gc),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wc),Ec.child=e,this.dispatchEvent(Ec),Ec.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vc,e,yc),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vc,bc,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};tl.DEFAULT_UP=new U(0,1,0),tl.DEFAULT_MATRIX_AUTO_UPDATE=!0,tl.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var nl=class extends tl{constructor(){super(),this.isGroup=!0,this.type=`Group`}},rl={type:`move`},il=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nl,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nl,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nl,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(rl)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new nl;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},al={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ol={h:0,s:0,l:0},sl={h:0,s:0,l:0};function cl(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var W=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=eo){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,fs.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=fs.workingColorSpace){return this.r=e,this.g=t,this.b=n,fs.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=fs.workingColorSpace){if(e=Eo(e,1),t=To(t,0,1),n=To(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=cl(i,r,e+1/3),this.g=cl(i,r,e),this.b=cl(i,r,e-1/3)}return fs.colorSpaceToWorking(this,r),this}setStyle(e,t=eo){function n(t){t!==void 0&&parseFloat(t)<1&&V(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:V(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);V(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=eo){let n=al[e.toLowerCase()];return n===void 0?V(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ps(e.r),this.g=ps(e.g),this.b=ps(e.b),this}copyLinearToSRGB(e){return this.r=ms(e.r),this.g=ms(e.g),this.b=ms(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=eo){return fs.workingToColorSpace(ll.copy(this),e),Math.round(To(ll.r*255,0,255))*65536+Math.round(To(ll.g*255,0,255))*256+Math.round(To(ll.b*255,0,255))}getHexString(e=eo){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=fs.workingColorSpace){fs.workingToColorSpace(ll.copy(this),t);let n=ll.r,r=ll.g,i=ll.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=fs.workingColorSpace){return fs.workingToColorSpace(ll.copy(this),t),e.r=ll.r,e.g=ll.g,e.b=ll.b,e}getStyle(e=eo){fs.workingToColorSpace(ll.copy(this),e);let t=ll.r,n=ll.g,r=ll.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ol),this.setHSL(ol.h+e,ol.s+t,ol.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ol),e.getHSL(sl);let n=es(ol.h,sl.h,t),r=es(ol.s,sl.s,t),i=es(ol.l,sl.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ll=new W;W.NAMES=al;var ul=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new W(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},dl=class extends tl{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dc,this.environmentIntensity=1,this.environmentRotation=new dc,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},fl=new U,pl=new U,ml=new U,hl=new U,gl=new U,_l=new U,vl=new U,yl=new U,bl=new U,xl=new U,Sl=new Cs,Cl=new Cs,wl=new Cs,Tl=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),fl.subVectors(e,t),r.cross(fl);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){fl.subVectors(r,t),pl.subVectors(n,t),ml.subVectors(e,t);let a=fl.dot(fl),o=fl.dot(pl),s=fl.dot(ml),c=pl.dot(pl),l=pl.dot(ml),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,hl)!==null&&hl.x>=0&&hl.y>=0&&hl.x+hl.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,hl)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,hl.x),s.addScaledVector(a,hl.y),s.addScaledVector(o,hl.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Sl.setScalar(0),Cl.setScalar(0),wl.setScalar(0),Sl.fromBufferAttribute(e,t),Cl.fromBufferAttribute(e,n),wl.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Sl,i.x),a.addScaledVector(Cl,i.y),a.addScaledVector(wl,i.z),a}static isFrontFacing(e,t,n,r){return fl.subVectors(n,t),pl.subVectors(e,t),fl.cross(pl).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fl.subVectors(this.c,this.b),pl.subVectors(this.a,this.b),fl.cross(pl).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;gl.subVectors(r,n),_l.subVectors(i,n),yl.subVectors(e,n);let s=gl.dot(yl),c=_l.dot(yl);if(s<=0&&c<=0)return t.copy(n);bl.subVectors(e,r);let l=gl.dot(bl),u=_l.dot(bl);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(gl,a);xl.subVectors(e,i);let f=gl.dot(xl),p=_l.dot(xl);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(_l,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return vl.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(vl,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(gl,a).addScaledVector(_l,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},El=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(tu.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(tu.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=tu.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,tu):tu.fromBufferAttribute(r,t),tu.applyMatrix4(e.matrixWorld),this.expandByPoint(tu);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),nu.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),nu.copy(e.boundingBox)),nu.applyMatrix4(e.matrixWorld),this.union(nu)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,tu),tu.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(lu),uu.subVectors(this.max,lu),ru.subVectors(e.a,lu),iu.subVectors(e.b,lu),au.subVectors(e.c,lu),ou.subVectors(iu,ru),su.subVectors(au,iu),cu.subVectors(ru,au);let t=[0,-ou.z,ou.y,0,-su.z,su.y,0,-cu.z,cu.y,ou.z,0,-ou.x,su.z,0,-su.x,cu.z,0,-cu.x,-ou.y,ou.x,0,-su.y,su.x,0,-cu.y,cu.x,0];return!pu(t,ru,iu,au,uu)||(t=[1,0,0,0,1,0,0,0,1],!pu(t,ru,iu,au,uu))?!1:(du.crossVectors(ou,su),t=[du.x,du.y,du.z],pu(t,ru,iu,au,uu))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,tu).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(tu).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(eu[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),eu[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),eu[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),eu[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),eu[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),eu[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),eu[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),eu[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(eu)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},eu=[new U,new U,new U,new U,new U,new U,new U,new U],tu=new U,nu=new El,ru=new U,iu=new U,au=new U,ou=new U,su=new U,cu=new U,lu=new U,uu=new U,du=new U,fu=new U;function pu(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){fu.fromArray(e,a);let o=i.x*Math.abs(fu.x)+i.y*Math.abs(fu.y)+i.z*Math.abs(fu.z),s=t.dot(fu),c=n.dot(fu),l=r.dot(fu);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var mu=new U,hu=new H,gu=0,_u=class extends bo{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gu++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ao,this.updateRanges=[],this.gpuType=br,this.version=0,this._normalizationScale=e===void 0?void 0:ns(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)hu.fromBufferAttribute(this,t),hu.applyMatrix3(e),this.setXY(t,hu.x,hu.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)mu.fromBufferAttribute(this,t),mu.applyMatrix3(e),this.setXYZ(t,mu.x,mu.y,mu.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)mu.fromBufferAttribute(this,t),mu.applyMatrix4(e),this.setXYZ(t,mu.x,mu.y,mu.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mu.fromBufferAttribute(this,t),mu.applyNormalMatrix(e),this.setXYZ(t,mu.x,mu.y,mu.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mu.fromBufferAttribute(this,t),mu.transformDirection(e),this.setXYZ(t,mu.x,mu.y,mu.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?rs(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?is(e,this.array):Math.round(e*t)}},vu=class extends _u{constructor(e,t,n){super(new Uint16Array(e),t,n)}},yu=class extends _u{constructor(e,t,n){super(new Uint32Array(e),t,n)}},G=class extends _u{constructor(e,t,n){super(new Float32Array(e),t,n)}},bu=new El,xu=new U,Su=new U,Cu=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?bu.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xu.subVectors(e,this.center);let t=xu.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(xu,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Su.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xu.copy(e.center).add(Su)),this.expandByPoint(xu.copy(e.center).sub(Su))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},wu=0,Tu=new tc,Eu=new tl,ed=new U,td=new El,nd=new El,rd=new U,id=class e extends bo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wu++}),this.uuid=wo(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(co(e)?yu:vu)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new cs().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Tu.makeRotationFromQuaternion(e),this.applyMatrix4(Tu),this}rotateX(e){return Tu.makeRotationX(e),this.applyMatrix4(Tu),this}rotateY(e){return Tu.makeRotationY(e),this.applyMatrix4(Tu),this}rotateZ(e){return Tu.makeRotationZ(e),this.applyMatrix4(Tu),this}translate(e,t,n){return Tu.makeTranslation(e,t,n),this.applyMatrix4(Tu),this}scale(e,t,n){return Tu.makeScale(e,t,n),this.applyMatrix4(Tu),this}lookAt(e){return Eu.lookAt(e),Eu.updateMatrix(),this.applyMatrix4(Eu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ed).negate(),this.translate(ed.x,ed.y,ed.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new G(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&V(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new El);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)go(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];td.setFromBufferAttribute(n),this.morphTargetsRelative?(rd.addVectors(this.boundingBox.min,td.min),this.boundingBox.expandByPoint(rd),rd.addVectors(this.boundingBox.max,td.max),this.boundingBox.expandByPoint(rd)):(this.boundingBox.expandByPoint(td.min),this.boundingBox.expandByPoint(td.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&go(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cu);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)go(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new U,1/0);else if(e){let n=this.boundingSphere.center;if(td.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];nd.setFromBufferAttribute(n),this.morphTargetsRelative?(rd.addVectors(td.min,nd.min),td.expandByPoint(rd),rd.addVectors(td.max,nd.max),td.expandByPoint(rd)):(td.expandByPoint(nd.min),td.expandByPoint(nd.max))}td.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)rd.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(rd));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)rd.fromBufferAttribute(a,t),o&&(ed.fromBufferAttribute(e,t),rd.add(ed)),r=Math.max(r,n.distanceToSquared(rd))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&go(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){go(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new _u(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new U,s[e]=new U;let l=new U,u=new U,d=new U,f=new H,p=new H,m=new H,h=new U,g=new U;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new U,b=new U,x=new U,S=new U;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new _u(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)rd.fromBufferAttribute(e,t),rd.normalize(),e.setXYZ(t,rd.x,rd.y,rd.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new _u(a,r,i)}if(this.index===null)return V(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},ad=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=ao,this.updateRanges=[],this.version=0,this.uuid=wo()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=od(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=od(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function od(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=wo()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var sd=new U,cd=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:ns(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)sd.fromBufferAttribute(this,t),sd.applyMatrix4(e),this.setXYZ(t,sd.x,sd.y,sd.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sd.fromBufferAttribute(this,t),sd.applyNormalMatrix(e),this.setXYZ(t,sd.x,sd.y,sd.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sd.fromBufferAttribute(this,t),sd.transformDirection(e),this.setXYZ(t,sd.x,sd.y,sd.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){mo(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new _u(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){mo(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?rs(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?is(e,this.data.array):Math.round(e*t)}},ld=new U,ud=new U,dd=new cs,fd=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ld.subVectors(n,t).cross(ud.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ld),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||dd.getNormalMatrix(e),r=this.coplanarPoint(ld).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},pd=0,md=class extends bo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=wo(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new W(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=io,this.stencilZFail=io,this.stencilZPass=io,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){V(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new W().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new fd().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new H().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new H().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},hd=class extends md{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new W(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},gd,_d=new U,vd=new U,yd=new U,bd=new H,xd=new H,Sd=new tc,Cd=new U,wd=new U,Td=new U,Ed=new H,ef=new H,tf=new H,nf=class extends tl{constructor(e=new hd){if(super(),this.isSprite=!0,this.type=`Sprite`,gd===void 0){gd=new id;let e=new ad(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);gd.setIndex([0,1,2,0,2,3]),gd.setAttribute(`position`,new cd(e,3,0,!1)),gd.setAttribute(`uv`,new cd(e,2,3,!1))}this.geometry=gd,this.material=e,this.center=new H(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&go(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),vd.setFromMatrixScale(this.matrixWorld),Sd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),yd.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&vd.multiplyScalar(-yd.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;rf(Cd.set(-.5,-.5,0),yd,a,vd,r,i),rf(wd.set(.5,-.5,0),yd,a,vd,r,i),rf(Td.set(.5,.5,0),yd,a,vd,r,i),Ed.set(0,0),ef.set(1,0),tf.set(1,1);let o=e.ray.intersectTriangle(Cd,wd,Td,!1,_d);if(o===null&&(rf(wd.set(-.5,.5,0),yd,a,vd,r,i),ef.set(0,1),(o=e.ray.intersectTriangle(Cd,Td,wd,!1,_d))===null))return;let s=e.ray.origin.distanceTo(_d);s<e.near||s>e.far||t.push({distance:s,point:_d.clone(),uv:Tl.getInterpolation(_d,Cd,wd,Td,Ed,ef,tf,new H),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function rf(e,t,n,r,i,a){bd.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?xd.copy(bd):(xd.x=a*bd.x-i*bd.y,xd.y=i*bd.x+a*bd.y),e.copy(t),e.x+=xd.x,e.y+=xd.y,e.applyMatrix4(Sd)}var af=new U,of=new U,sf=new U,cf=new U,lf=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,af)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=af.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(af.copy(this.origin).addScaledVector(this.direction,t),af.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){of.copy(e).add(t).multiplyScalar(.5),sf.copy(t).sub(e).normalize(),cf.copy(this.origin).sub(of);let i=e.distanceTo(t)*.5,a=-this.direction.dot(sf),o=cf.dot(this.direction),s=-cf.dot(sf),c=cf.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(of).addScaledVector(sf,d),f}intersectSphere(e,t){if(e.radius<0)return null;af.subVectors(e.center,this.origin);let n=af.dot(this.direction),r=af.dot(af)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,af)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,I=1/w,L=T-P*D,ee=E-F*D,R=O-P*A,te=k-F*A,ne=j-P*N,re=M-F*N,ie=ne*te-re*R,ae=L*re-ee*ne,oe=R*ee-te*L;if(r){if(ie<0||ae<0||oe<0)return null}else if((ie<0||ae<0||oe<0)&&(ie>0||ae>0||oe>0))return null;let se=ie+ae+oe;if(se===0)return null;let ce=I*(ie*D+ae*A+oe*N);return(se>0?ce<0:ce>0)?null:this.at(ce/se,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},uf=class extends md{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new W(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dc,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},df=new tc,ff=new lf,pf=new Cu,mf=new U,hf=new U,gf=new U,_f=new U,vf=new U,yf=new U,bf=new U,xf=new U,K=class extends tl{constructor(e=new id,t=new uf){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){yf.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(vf.fromBufferAttribute(s,e),a?yf.addScaledVector(vf,r):yf.addScaledVector(vf.sub(t),r))}t.add(yf)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pf.copy(n.boundingSphere),pf.applyMatrix4(i),ff.copy(e.ray).recast(e.near),pf.containsPoint(ff.origin)===!1&&(ff.intersectSphere(pf,mf)===null||ff.origin.distanceToSquared(mf)>(e.far-e.near)**2)||(df.copy(i).invert(),ff.copy(e.ray).applyMatrix4(df),(n.boundingBox===null||ff.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ff)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=Cf(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=Cf(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=Cf(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=Cf(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Sf(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;xf.copy(s),xf.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(xf);return c<n.near||c>n.far?null:{distance:c,point:xf.clone(),object:e}}function Cf(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,hf),e.getVertexPosition(c,gf),e.getVertexPosition(l,_f);let u=Sf(e,t,n,r,hf,gf,_f,bf);if(u){let e=new U;Tl.getBarycoord(bf,hf,gf,_f,e),i&&(u.uv=Tl.getInterpolatedAttribute(i,s,c,l,e,new H)),a&&(u.uv1=Tl.getInterpolatedAttribute(a,s,c,l,e,new H)),o&&(u.normal=Tl.getInterpolatedAttribute(o,s,c,l,e,new U),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new U,materialIndex:0};Tl.getNormal(hf,gf,_f,t.normal),u.face=t,u.barycoord=e}return u}var wf=class extends Ss{constructor(e=null,t=1,n=1,r,i,a,o,s,c=cr,l=cr,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Tf=class extends _u{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ef=new tc,ep=new tc,tp=[],np=new El,rp=new tc,ip=new K,ap=new Cu,op=class extends K{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Tf(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,rp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new El),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ef),np.copy(e.boundingBox).applyMatrix4(Ef),this.boundingBox.union(np)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cu),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ef),ap.copy(e.boundingSphere).applyMatrix4(Ef),this.boundingSphere.union(ap)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ip.geometry=this.geometry,ip.material=this.material,ip.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ap.copy(this.boundingSphere),ap.applyMatrix4(n),e.ray.intersectsSphere(ap)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Ef),ep.multiplyMatrices(n,Ef),ip.matrixWorld=ep,ip.raycast(e,tp);for(let e=0,n=tp.length;e<n;e++){let n=tp[e];n.instanceId=i,n.object=this,t.push(n)}tp.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Tf(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new wf(new Float32Array(r*this.count),r,this.count,ai,br));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},sp=new Cu,cp=new H(.5,.5),lp=new U,up=class{constructor(e=new fd,t=new fd,n=new fd,r=new fd,i=new fd,a=new fd){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=so,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),sp.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),sp.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(sp)}intersectsSprite(e){return sp.center.set(0,0,0),sp.radius=.7071067811865476+cp.distanceTo(e.center),sp.applyMatrix4(e.matrixWorld),this.intersectsSphere(sp)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(lp.x=r.normal.x>0?e.max.x:e.min.x,lp.y=r.normal.y>0?e.max.y:e.min.y,lp.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(lp)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},dp=new tc,fp=class e{constructor(){this.coordinateSystem=so,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];dp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new up),n[e].setFromProjectionMatrix(dp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new up),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},pp=class extends md{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new W(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},mp=new U,hp=new U,gp=new tc,_p=new lf,vp=new Cu,yp=new U,bp=new U,xp=class extends tl{constructor(e=new id,t=new pp){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)mp.fromBufferAttribute(t,e-1),hp.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=mp.distanceTo(hp);e.setAttribute(`lineDistance`,new G(n,1))}else V(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vp.copy(n.boundingSphere),vp.applyMatrix4(r),vp.radius+=i,e.ray.intersectsSphere(vp)===!1)return;gp.copy(r).invert(),_p.copy(e.ray).applyMatrix4(gp);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=Sp(this,e,_p,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=Sp(this,e,_p,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=Sp(this,e,_p,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=Sp(this,e,_p,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Sp(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(mp.fromBufferAttribute(s,i),hp.fromBufferAttribute(s,a),n.distanceSqToSegment(mp,hp,yp,bp)>r)return;yp.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(yp);if(!(c<t.near||c>t.far))return{distance:c,point:bp.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Cp=new U,wp=new U,Tp=class extends xp{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)Cp.fromBufferAttribute(t,e),wp.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+Cp.distanceTo(wp);e.setAttribute(`lineDistance`,new G(n,1))}else V(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},Ep=class extends md{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new W(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},em=new tc,tm=new lf,nm=new Cu,rm=new U,im=class extends tl{constructor(e=new id,t=new Ep){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),nm.copy(n.boundingSphere),nm.applyMatrix4(r),nm.radius+=i,e.ray.intersectsSphere(nm)===!1)return;em.copy(r).invert(),tm.copy(e.ray).applyMatrix4(em);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);rm.fromBufferAttribute(l,n),am(rm,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)rm.fromBufferAttribute(l,a),am(rm,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function am(e,t,n,r,i,a,o){let s=tm.distanceSqToPoint(e);if(s<n){let n=new U;tm.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var om=class extends Ss{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},sm=class extends Ss{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},cm=class extends Ss{constructor(e,t,n=yr,r,i,a,o=cr,s=cr,c,l=ri,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new vs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},lm=class extends cm{constructor(e,t=yr,n=301,r,i,a=cr,o=cr,s,c=ri){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},um=class extends Ss{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},dm=class e extends id{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new G(c,3)),this.setAttribute(`normal`,new G(l,3)),this.setAttribute(`uv`,new G(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},fm=class e extends id{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new U,g=new U;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=.5/r:_===p&&(C=-.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new G(o,3)),this.setAttribute(`normal`,new G(s,3)),this.setAttribute(`uv`,new G(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},pm=class e extends id{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new U,l=new H;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new G(a,3)),this.setAttribute(`normal`,new G(o,3)),this.setAttribute(`uv`,new G(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},mm=class e extends id{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new U,_=new U,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new G(u,3)),this.setAttribute(`normal`,new G(d,3)),this.setAttribute(`uv`,new G(f,2));function _(n){let i=p,a=new H,m=new U,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},hm=class e extends mm{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},gm=class e extends id{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new U,r=new U,i=new U;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new U;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new U;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new G(i,3)),this.setAttribute(`normal`,new G(i.slice(),3)),this.setAttribute(`uv`,new G(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new U,t=new U,n=new U,r=new U,o=new H,s=new H,c=new H;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},_m=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){V(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new H:new U);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,r=[],i=[],a=[],o=new U,s=new tc;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new U)}i[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(To(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(To(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},vm=class extends _m{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new H){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ym=class extends vm{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function bm(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var xm=new U,Sm=new U,Cm=new bm,wm=new bm,Tm=new bm,Em=class extends _m{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new U){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(Sm.subVectors(r[0],r[1]).add(r[0]),c=Sm);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(xm.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=xm),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Cm.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),wm.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),Tm.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(Cm.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),wm.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),Tm.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(Cm.calc(s),wm.calc(s),Tm.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function eh(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function th(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function nh(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var rh=class extends _m{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(nh(e,r.x,i.x,a.x,o.x),nh(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ih=class extends _m{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(nh(e,r.x,i.x,a.x,o.x),nh(e,r.y,i.y,a.y,o.y),nh(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ah=class extends _m{constructor(e=new H,t=new H){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},oh=class extends _m{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sh=class extends _m{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(th(e,r.x,i.x,a.x),th(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ch=class extends _m{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(th(e,r.x,i.x,a.x),th(e,r.y,i.y,a.y),th(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lh=Object.freeze({__proto__:null,ArcCurve:ym,CatmullRomCurve3:Em,CubicBezierCurve:rh,CubicBezierCurve3:ih,EllipseCurve:vm,LineCurve:ah,LineCurve3:oh,QuadraticBezierCurve:sh,QuadraticBezierCurve3:ch,SplineCurve:class extends _m{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new H){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(eh(o,s.x,c.x,l.x,u.x),eh(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this}}}),uh=class e extends gm{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},dh=class e extends id{constructor(e=[new H(0,-.5),new H(.5,0),new H(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=To(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new U,d=new H,f=new U,p=new U,m=new U,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new G(a,3)),this.setAttribute(`uv`,new G(o,2)),this.setAttribute(`normal`,new G(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},fh=class e extends id{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new G(p,3)),this.setAttribute(`normal`,new G(m,3)),this.setAttribute(`uv`,new G(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},ph=class e extends id{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new U,p=new H;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new G(s,3)),this.setAttribute(`normal`,new G(c,3)),this.setAttribute(`uv`,new G(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},mh=class e extends id{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new U,d=new U,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new G(p,3)),this.setAttribute(`normal`,new G(m,3)),this.setAttribute(`uv`,new G(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},hh=class e extends id{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new U,f=new U,p=new U;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new G(c,3)),this.setAttribute(`normal`,new G(l,3)),this.setAttribute(`uv`,new G(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},gh=class e extends id{constructor(e=new ch(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,s=new U,c=new H,l=new U,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),h()})(),this.setIndex(p),this.setAttribute(`position`,new G(u,3)),this.setAttribute(`normal`,new G(d,3)),this.setAttribute(`uv`,new G(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function h(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new lh[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function _h(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(yh(i))i.isRenderTargetTexture?(V(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(yh(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function vh(e){let t={};for(let n=0;n<e.length;n++){let r=_h(e[n]);for(let e in r)t[e]=r[e]}return t}function yh(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function bh(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function xh(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fs.workingColorSpace}var Sh={clone:_h,merge:vh},Ch=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Th=class extends md{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ch,this.fragmentShader=wh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_h(e.uniforms),this.uniformsGroups=bh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new W().setHex(r.value);break;case`v2`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Cs().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new cs().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new tc().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Eh=class extends Th{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},eg=class extends md{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new W(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dc,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},tg=class extends eg{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new H(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return To(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new W(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new W(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new W(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return _o(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){_o(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},ng=class extends md{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new W(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dc,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},rg=class extends md{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Ea,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ig=class extends md{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ag(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function og(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var sg=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},cg=class extends sg{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ca,endingEnd:Ca}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case wa:i=e,o=2*t-n;break;case Ta:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case wa:a=e,s=2*n-t;break;case Ta:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},lg=class extends sg{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ug=class extends sg{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},dg=class extends sg{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=mg(n,t,g,y,r);i[p]=fg(x,o,_,b,m)}return i}};function fg(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function pg(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function mg(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=fg(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=pg(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var hg=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ag(t,this.TimeBufferType),this.values=ag(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ag(e.times,Array),values:ag(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),og(e.settings)&&(n.settings={inTangents:ag(e.settings.inTangents,Array),outTangents:ag(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ug(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new lg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new cg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new dg(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ya:t=this.InterpolantFactoryMethodDiscrete;break;case ba:t=this.InterpolantFactoryMethodLinear;break;case xa:t=this.InterpolantFactoryMethodSmooth;break;case Sa:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return V(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ya;case this.InterpolantFactoryMethodLinear:return ba;case this.InterpolantFactoryMethodSmooth:return xa;case this.InterpolantFactoryMethodBezier:return Sa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;og(this.settings)&&(gg(this.settings.inTangents,e),gg(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;og(this.settings)&&(_g(this.settings.inTangents,e),_g(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(go(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(go(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){go(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){go(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&lo(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){go(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===xa,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,og(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function gg(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function _g(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}hg.prototype.ValueTypeName=``,hg.prototype.TimeBufferType=Float32Array,hg.prototype.ValueBufferType=Float32Array,hg.prototype.DefaultInterpolation=ba;var vg=class extends hg{constructor(e,t,n){super(e,t,n)}};vg.prototype.ValueTypeName=`bool`,vg.prototype.ValueBufferType=Array,vg.prototype.DefaultInterpolation=ya,vg.prototype.InterpolantFactoryMethodLinear=void 0,vg.prototype.InterpolantFactoryMethodSmooth=void 0;var yg=class extends hg{constructor(e,t,n,r){super(e,t,n,r)}};yg.prototype.ValueTypeName=`color`;var bg=class extends hg{constructor(e,t,n,r){super(e,t,n,r)}};bg.prototype.ValueTypeName=`number`;var xg=class extends sg{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)as.slerpFlat(i,0,a,c-o,a,c,s);return i}},Sg=class extends hg{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new xg(this.times,this.values,this.getValueSize(),e)}};Sg.prototype.ValueTypeName=`quaternion`,Sg.prototype.InterpolantFactoryMethodSmooth=void 0;var Cg=class extends hg{constructor(e,t,n){super(e,t,n)}};Cg.prototype.ValueTypeName=`string`,Cg.prototype.ValueBufferType=Array,Cg.prototype.DefaultInterpolation=ya,Cg.prototype.InterpolantFactoryMethodLinear=void 0,Cg.prototype.InterpolantFactoryMethodSmooth=void 0;var wg=class extends hg{constructor(e,t,n,r){super(e,t,n,r)}};wg.prototype.ValueTypeName=`vector`;var Tg=class extends tl{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new W(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Eg=class extends Tg{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(tl.DEFAULT_UP),this.updateMatrix(),this.groundColor=new W(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},e_=new tc,t_=new U,n_=new U,r_=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new H(512,512),this.mapType=mr,this.map=null,this.mapPass=null,this.matrix=new tc,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new up,this._frameExtents=new H(1,1),this._viewportCount=1,this._viewports=[new Cs(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;t_.setFromMatrixPosition(e.matrixWorld),t.position.copy(t_),n_.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(n_),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){e_.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(e_,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(e_)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},i_=new U,a_=new as,o_=new U,s_=class extends tl{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new tc,this.projectionMatrix=new tc,this.projectionMatrixInverse=new tc,this.coordinateSystem=so,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(i_,a_,o_),o_.x===1&&o_.y===1&&o_.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(i_,a_,o_.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(i_,a_,o_),o_.x===1&&o_.y===1&&o_.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(i_,a_,o_.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},c_=new U,l_=new H,u_=new H,d_=class extends s_{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Co*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(So*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Co*2*Math.atan(Math.tan(So*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){c_.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(c_.x,c_.y).multiplyScalar(-e/c_.z),c_.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(c_.x,c_.y).multiplyScalar(-e/c_.z)}getViewSize(e,t){return this.getViewBounds(e,l_,u_),t.subVectors(u_,l_)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(So*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},f_=class extends r_{constructor(){super(new d_(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Co*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},p_=class extends Tg{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(tl.DEFAULT_UP),this.updateMatrix(),this.target=new tl,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new f_}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},m_=class extends r_{constructor(){super(new d_(90,1,.5,500)),this.isPointLightShadow=!0}},h_=class extends Tg{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new m_}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},g_=class extends s_{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},__=class extends r_{constructor(){super(new g_(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},v_=class extends Tg{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(tl.DEFAULT_UP),this.updateMatrix(),this.target=new tl,this.shadow=new __}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},y_=-90,b_=1,x_=class extends tl{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new d_(y_,b_,e,t);r.layers=this.layers,this.add(r);let i=new d_(y_,b_,e,t);i.layers=this.layers,this.add(i);let a=new d_(y_,b_,e,t);a.layers=this.layers,this.add(a);let o=new d_(y_,b_,e,t);o.layers=this.layers,this.add(o);let s=new d_(y_,b_,e,t);s.layers=this.layers,this.add(s);let c=new d_(y_,b_,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},S_=class extends d_{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},C_=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=w_.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function w_(){this._document.hidden===!1&&this.reset()}var T_=RegExp(`[\\[\\]\\.:\\/]`,`g`),E_=`[^\\[\\]\\.:\\/]`,e1=`((?:WC+[\\/:])*)`.replace(`WC`,E_),t1=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,E_),n1=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,E_),r1=RegExp(`^`+e1+`([^\\[\\]:\\/]+)?`+t1+n1+`$`),i1=[`material`,`materials`,`bones`,`map`],a1=class{constructor(e,t,n){let r=n||o1.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},o1=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(T_,``)}static parseTrackName(e){let t=r1.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);i1.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){V(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){go(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){go(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){go(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){go(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){go(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){go(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){go(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){go(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){go(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){go(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};o1.Composite=a1,o1.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},o1.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},o1.prototype.GetterByBindingType=[o1.prototype._getValue_direct,o1.prototype._getValue_array,o1.prototype._getValue_arrayElement,o1.prototype._getValue_toArray],o1.prototype.SetterByBindingTypeAndVersioning=[[o1.prototype._setValue_direct,o1.prototype._setValue_direct_setNeedsUpdate,o1.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[o1.prototype._setValue_array,o1.prototype._setValue_array_setNeedsUpdate,o1.prototype._setValue_array_setMatrixWorldNeedsUpdate],[o1.prototype._setValue_arrayElement,o1.prototype._setValue_arrayElement_setNeedsUpdate,o1.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[o1.prototype._setValue_fromArray,o1.prototype._setValue_fromArray_setNeedsUpdate,o1.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],tr=class{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},tr.prototype.isMatrix2=!0;function s1(e,t,n,r){let i=c1(r);switch(n){case ei:return e*t;case ai:case oi:return e*t/i.components*i.byteLength;case si:case ci:return e*t*2/i.components*i.byteLength;case ti:return e*t*3/i.components*i.byteLength;case ni:case li:return e*t*4/i.components*i.byteLength;case ui:case di:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case fi:case pi:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case hi:case _i:return Math.max(e,16)*Math.max(t,8)/4;case mi:case gi:return Math.max(e,8)*Math.max(t,8)/2;case vi:case yi:case xi:case Si:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case bi:case Ci:case wi:case Ti:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ei:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ea:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ta:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case na:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ra:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ia:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case aa:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case oa:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case sa:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ca:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case la:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ua:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case da:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case fa:case pa:case ma:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ha:case ga:return Math.ceil(e/4)*Math.ceil(t/4)*8;case _a:case va:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function c1(e){switch(e){case mr:case hr:return{byteLength:1,components:1};case _r:case gr:case xr:return{byteLength:2,components:1};case Sr:case Cr:return{byteLength:2,components:4};case yr:case vr:case br:return{byteLength:4,components:1};case Tr:case Er:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?V(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function l1(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function u1(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var d1={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},q={common:{diffuse:{value:new W(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new cs},alphaMap:{value:null},alphaMapTransform:{value:new cs},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new cs}},envmap:{envMap:{value:null},envMapRotation:{value:new cs},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new cs}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new cs}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new cs},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new cs},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new cs},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new cs}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new cs}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new cs}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new W(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new W(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new cs},alphaTest:{value:0},uvTransform:{value:new cs}},sprite:{diffuse:{value:new W(0xffffff)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new cs},alphaMap:{value:null},alphaMapTransform:{value:new cs},alphaTest:{value:0}}},f1={basic:{uniforms:vh([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:d1.meshbasic_vert,fragmentShader:d1.meshbasic_frag},lambert:{uniforms:vh([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new W(0)},envMapIntensity:{value:1}}]),vertexShader:d1.meshlambert_vert,fragmentShader:d1.meshlambert_frag},phong:{uniforms:vh([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new W(0)},specular:{value:new W(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:d1.meshphong_vert,fragmentShader:d1.meshphong_frag},standard:{uniforms:vh([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new W(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:d1.meshphysical_vert,fragmentShader:d1.meshphysical_frag},toon:{uniforms:vh([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new W(0)}}]),vertexShader:d1.meshtoon_vert,fragmentShader:d1.meshtoon_frag},matcap:{uniforms:vh([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:d1.meshmatcap_vert,fragmentShader:d1.meshmatcap_frag},points:{uniforms:vh([q.points,q.fog]),vertexShader:d1.points_vert,fragmentShader:d1.points_frag},dashed:{uniforms:vh([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:d1.linedashed_vert,fragmentShader:d1.linedashed_frag},depth:{uniforms:vh([q.common,q.displacementmap]),vertexShader:d1.depth_vert,fragmentShader:d1.depth_frag},normal:{uniforms:vh([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:d1.meshnormal_vert,fragmentShader:d1.meshnormal_frag},sprite:{uniforms:vh([q.sprite,q.fog]),vertexShader:d1.sprite_vert,fragmentShader:d1.sprite_frag},background:{uniforms:{uvTransform:{value:new cs},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:d1.background_vert,fragmentShader:d1.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new cs}},vertexShader:d1.backgroundCube_vert,fragmentShader:d1.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:d1.cube_vert,fragmentShader:d1.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:d1.equirect_vert,fragmentShader:d1.equirect_frag},distance:{uniforms:vh([q.common,q.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:d1.distance_vert,fragmentShader:d1.distance_frag},shadow:{uniforms:vh([q.lights,q.fog,{color:{value:new W(0)},opacity:{value:1}}]),vertexShader:d1.shadow_vert,fragmentShader:d1.shadow_frag}};f1.physical={uniforms:vh([f1.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new cs},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new cs},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new cs},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new cs},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new cs},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new cs},sheen:{value:0},sheenColor:{value:new W(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new cs},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new cs},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new cs},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new cs},attenuationDistance:{value:0},attenuationColor:{value:new W(0)},specularColor:{value:new W(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new cs},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new cs},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new cs}}]),vertexShader:d1.meshphysical_vert,fragmentShader:d1.meshphysical_frag};var p1={r:0,b:0,g:0},m1=new tc,h1=new cs;h1.set(-1,0,0,0,1,0,0,0,1);function g1(e,t,n,r,i,a){let o=new W(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(p1,xh(e)),n.buffers.color.setClear(p1.r,p1.g,p1.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new K(new dm(1,1,1),new Th({name:`BackgroundCubeMaterial`,uniforms:_h(f1.backgroundCube.uniforms),vertexShader:f1.backgroundCube.vertexShader,fragmentShader:f1.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(m1.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(h1),l.material.toneMapped=fs.getTransfer(i.colorSpace)!==ro,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new K(new fh(2,2),new Th({name:`BackgroundMaterial`,uniforms:_h(f1.background.uniforms),vertexShader:f1.background.vertexShader,fragmentShader:f1.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=fs.getTransfer(i.colorSpace)!==ro,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function _1(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function v1(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function y1(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(V(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&V(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&V(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function b1(e){let t=this,n=null,r=0,i=!1,a=!1,o=new fd,s=new cs,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var x1=class extends Ts{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new om(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new dm(5,5,5),i=new Th({name:`CubemapFromEquirect`,uniforms:_h(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new K(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=dr),new x_(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},S1=256,C1=3,w1=20,T1=256,E1=16,e0=3,t0=new U,n0=new W,r0=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new x_(1,10,null),this._boxMesh=new K(new dm(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=t0}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(n0));let h=new x_(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=u0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=l0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(S1,ts(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?S1:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=i0(e,!1,!1),n=Math.log2(e)-C1;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=i0(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=u0()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=l0()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=o0(),this._integrationMaterial=s0());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/E1);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-e0)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(T1*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=c0());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function i0(e,t,n){return new x1(e,{minFilter:pr,generateMipmaps:t,type:xr,colorSpace:to,depthBuffer:n})}function a0(e,t,n){return new Th({name:e,uniforms:t,vertexShader:d1.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function o0(){return a0(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${T1}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function s0(){return a0(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:E1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function c0(){return a0(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${w1}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function l0(){return a0(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function u0(){return a0(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function d0(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new x1(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new r0(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new r0(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function f0(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&_o(`WebGLRenderer: `+e+` extension not supported.`),t}}}function p0(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?yu:vu)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function m0(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function h0(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:go(`WebGLInfo: Unknown draw mode:`,r)}}}}function g0(e,t,n){let r=new WeakMap,i=new Cs;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Es(h,p,m,u);g.type=br,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new H(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function _0(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var v0={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function y0(e,t,n,r,i,a){let o=new Ts(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new id;u.setAttribute(`position`,new G([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new G([0,2,0,0,2,0],2));let d=new Eh({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new K(u,d),p=new g_(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new Ts(t,n,{type:xr,depthBuffer:!1,stencilBuffer:!1}),c=new Ts(t,n,{type:xr,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new cm(t,n),a===!0&&(l.format=ii,l.type=wr)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},fs.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=v0[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var b0=new Ss,x0=new cm(1,1),S0=new lm(1),C0=new Es,w0=new ec,T0=new om,E0=[],ev=[],tv=new Float32Array(16),nv=new Float32Array(9),rv=new Float32Array(4);function iv(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=E0[i];if(a===void 0&&(a=new Float32Array(i),E0[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function av(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function ov(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function sv(e,t){let n=ev[t];n===void 0&&(n=new Int32Array(t),ev[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function cv(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function lv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(av(n,t))return;e.uniform2fv(this.addr,t),ov(n,t)}}function uv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(av(n,t))return;e.uniform3fv(this.addr,t),ov(n,t)}}function dv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(av(n,t))return;e.uniform4fv(this.addr,t),ov(n,t)}}function fv(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(av(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ov(n,t)}else{if(av(n,r))return;rv.set(r),e.uniformMatrix2fv(this.addr,!1,rv),ov(n,r)}}function pv(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(av(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ov(n,t)}else{if(av(n,r))return;nv.set(r),e.uniformMatrix3fv(this.addr,!1,nv),ov(n,r)}}function mv(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(av(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ov(n,t)}else{if(av(n,r))return;tv.set(r),e.uniformMatrix4fv(this.addr,!1,tv),ov(n,r)}}function hv(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function gv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(av(n,t))return;e.uniform2iv(this.addr,t),ov(n,t)}}function _v(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(av(n,t))return;e.uniform3iv(this.addr,t),ov(n,t)}}function vv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(av(n,t))return;e.uniform4iv(this.addr,t),ov(n,t)}}function yv(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function bv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(av(n,t))return;e.uniform2uiv(this.addr,t),ov(n,t)}}function xv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(av(n,t))return;e.uniform3uiv(this.addr,t),ov(n,t)}}function Sv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(av(n,t))return;e.uniform4uiv(this.addr,t),ov(n,t)}}function Cv(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function wv(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?Cv(x0):b0,n.setTexture2D(t||a,i)}function Tv(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||w0,i)}function Ev(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?Cv(S0):T0,n.setTextureCube(t||a,i)}function ey(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||C0,i)}function ty(e){switch(e){case 5126:return cv;case 35664:return lv;case 35665:return uv;case 35666:return dv;case 35674:return fv;case 35675:return pv;case 35676:return mv;case 5124:case 35670:return hv;case 35667:case 35671:return gv;case 35668:case 35672:return _v;case 35669:case 35673:return vv;case 5125:return yv;case 36294:return bv;case 36295:return xv;case 36296:return Sv;case 35678:case 36198:case 36298:case 36306:case 35682:return wv;case 35679:case 36299:case 36307:return Tv;case 35680:case 36300:case 36308:case 36293:return Ev;case 36289:case 36303:case 36311:case 36292:return ey}}function ny(e,t){e.uniform1fv(this.addr,t)}function ry(e,t){let n=iv(t,this.size,2);e.uniform2fv(this.addr,n)}function iy(e,t){let n=iv(t,this.size,3);e.uniform3fv(this.addr,n)}function ay(e,t){let n=iv(t,this.size,4);e.uniform4fv(this.addr,n)}function oy(e,t){let n=iv(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function sy(e,t){let n=iv(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function cy(e,t){let n=iv(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function ly(e,t){e.uniform1iv(this.addr,t)}function uy(e,t){e.uniform2iv(this.addr,t)}function dy(e,t){e.uniform3iv(this.addr,t)}function fy(e,t){e.uniform4iv(this.addr,t)}function py(e,t){e.uniform1uiv(this.addr,t)}function my(e,t){e.uniform2uiv(this.addr,t)}function hy(e,t){e.uniform3uiv(this.addr,t)}function gy(e,t){e.uniform4uiv(this.addr,t)}function _y(e,t,n){let r=this.cache,i=t.length,a=sv(n,i),o;av(r,a)||(e.uniform1iv(this.addr,a),ov(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?Cv(x0):b0;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function vy(e,t,n){let r=this.cache,i=t.length,a=sv(n,i);av(r,a)||(e.uniform1iv(this.addr,a),ov(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||w0,a[e])}function yy(e,t,n){let r=this.cache,i=t.length,a=sv(n,i),o;av(r,a)||(e.uniform1iv(this.addr,a),ov(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?Cv(S0):T0;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function by(e,t,n){let r=this.cache,i=t.length,a=sv(n,i);av(r,a)||(e.uniform1iv(this.addr,a),ov(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||C0,a[e])}function xy(e){switch(e){case 5126:return ny;case 35664:return ry;case 35665:return iy;case 35666:return ay;case 35674:return oy;case 35675:return sy;case 35676:return cy;case 5124:case 35670:return ly;case 35667:case 35671:return uy;case 35668:case 35672:return dy;case 35669:case 35673:return fy;case 5125:return py;case 36294:return my;case 36295:return hy;case 36296:return gy;case 35678:case 36198:case 36298:case 36306:case 35682:return _y;case 35679:case 36299:case 36307:return vy;case 35680:case 36300:case 36308:case 36293:return yy;case 36289:case 36303:case 36311:case 36292:return by}}var Sy=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ty(t.type)}},Cy=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=xy(t.type)}},wy=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Ty=/(\w+)(\])?(\[|\.)?/g;function Ey(e,t){e.seq.push(t),e.map[t.id]=t}function e2(e,t,n){let r=e.name,i=r.length;for(Ty.lastIndex=0;;){let a=Ty.exec(r),o=Ty.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Ey(n,l===void 0?new Sy(s,e,t):new Cy(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new wy(s),Ey(n,e)),n=e}}}var t2=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);e2(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function n2(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var r2=37297,i2=0;function a2(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var o2=new cs;function s2(e){fs._getMatrix(o2,fs.workingColorSpace,e);let t=`mat3( ${o2.elements.map(e=>e.toFixed(4))} )`;switch(fs.getTransfer(e)){case no:return[t,`LinearTransferOETF`];case ro:return[t,`sRGBTransferOETF`];default:return V(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function c2(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+a2(e.getShaderSource(t),r)}return i}var l2={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},u2=new U;function d2(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function f2(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function p2(e){return e!==``}function m2(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function h2(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var g2=/^[ \t]*#include +<([\w\d./]+)>/gm;function _2(e){return e.replace(g2,v2)}function v2(e,t){let n=d1[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return _2(n)}var y2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function b2(e){return e.replace(y2,x2)}function x2(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function S2(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var C2={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},w2={302:`ENVMAP_MODE_REFRACTION`},T2={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function E2(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return C2[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:w2[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:T2[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(p2).join(`
`),p=d2(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(p2).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(p2).join(`
`)).length>0&&(g+=`
`)):(h=[S2(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(p2).join(`
`),g=[S2(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:d1.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=l2[t];return n===void 0?(V(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,d1.colorspace_pars_fragment,function(e,t){let n=s2(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(fs.getLuminanceCoefficients(u2),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${u2.x.toFixed(4)}, ${u2.y.toFixed(4)}, ${u2.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(p2).join(`
`)),o=_2(o),o=m2(o,n),o=h2(o,n),s=_2(s),s=m2(s,n),s=h2(s,n),o=b2(o),s=b2(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=n2(i,i.VERTEX_SHADER,v),x=n2(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=c2(i,b,`vertex`),n=c2(i,x,`fragment`);go(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):V(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new t2(i,m),w=f2(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,r2)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=i2++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var e4=0,t4=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new n4(e),t.set(e,n)),n}},n4=class{constructor(e){this.id=e4++,this.code=e,this.usedTimes=0}};function r4(e,t,n,r,i,a){let o=new fc,s=new t4,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&V(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=f1[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,F=!!i.map,I=!!i.matcap,L=!!x,ee=L&&x.isPMREMTexture===!0,R=!!i.aoMap,te=!!i.lightMap,ne=!!i.bumpMap&&i.wireframe===!1,re=!!i.normalMap,ie=!!i.displacementMap,ae=!!i.emissiveMap,oe=!!i.metalnessMap,se=!!i.roughnessMap,ce=i.anisotropy>0,le=i.clearcoat>0,ue=i.diffuseRoughness>0,de=i.dispersion>0,fe=i.retroreflectivity>0,pe=i.iridescence>0,me=i.sheen>0,he=i.transmission>0,ge=ce&&!!i.anisotropyMap,_e=le&&!!i.clearcoatMap,ve=le&&!!i.clearcoatNormalMap,ye=le&&!!i.clearcoatRoughnessMap,z=ue&&!!i.diffuseRoughnessMap,be=pe&&!!i.iridescenceMap,xe=pe&&!!i.iridescenceThicknessMap,Se=me&&!!i.sheenColorMap,B=me&&!!i.sheenRoughnessMap,Ce=!!i.specularMap,we=!!i.specularColorMap,Te=!!i.specularIntensityMap,Ee=he&&!!i.transmissionMap,et=he&&!!i.thicknessMap,tt=!!i.gradientMap,nt=!!i.alphaMap,rt=i.alphaTest>0,it=!!i.alphaHash,at=!!i.extensions,ot=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ot=e.toneMapping);let st=ee?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ct={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:fs.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:F,matcap:I,envMap:L,envMapMode:L&&x.mapping,envMapPMREM:ee,envMapMaxLod:ee?st.length-1:null,envMapSize:ee?st[0].width:null,aoMap:R,lightMap:te,bumpMap:ne,normalMap:re,displacementMap:ie,emissiveMap:ae,normalMapObjectSpace:re&&i.normalMapType===1,normalMapTangentSpace:re&&i.normalMapType===0,packedNormalMap:re&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:oe,roughnessMap:se,anisotropy:ce,anisotropyMap:ge,clearcoat:le,clearcoatMap:_e,clearcoatNormalMap:ve,clearcoatRoughnessMap:ye,diffuseRoughness:ue,diffuseRoughnessMap:z,dispersion:de,retroreflection:fe,iridescence:pe,iridescenceMap:be,iridescenceThicknessMap:xe,sheen:me,sheenColorMap:Se,sheenRoughnessMap:B,specularMap:Ce,specularColorMap:we,specularIntensityMap:Te,transmission:he,transmissionMap:Ee,thicknessMap:et,gradientMap:tt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:nt,alphaTest:rt,alphaHash:it,combine:i.combine,mapUv:F&&p(i.map.channel),aoMapUv:R&&p(i.aoMap.channel),lightMapUv:te&&p(i.lightMap.channel),bumpMapUv:ne&&p(i.bumpMap.channel),normalMapUv:re&&p(i.normalMap.channel),displacementMapUv:ie&&p(i.displacementMap.channel),emissiveMapUv:ae&&p(i.emissiveMap.channel),metalnessMapUv:oe&&p(i.metalnessMap.channel),roughnessMapUv:se&&p(i.roughnessMap.channel),anisotropyMapUv:ge&&p(i.anisotropyMap.channel),clearcoatMapUv:_e&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ve&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:z&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:be&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:B&&p(i.sheenRoughnessMap.channel),specularMapUv:Ce&&p(i.specularMap.channel),specularColorMapUv:we&&p(i.specularColorMap.channel),specularIntensityMapUv:Te&&p(i.specularIntensityMap.channel),transmissionMapUv:Ee&&p(i.transmissionMap.channel),thicknessMapUv:et&&p(i.thicknessMap.channel),alphaMapUv:nt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(re||ce),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(F||nt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&re===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ot,decodeVideoTexture:F&&i.map.isVideoTexture===!0&&fs.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ae&&i.emissiveMap.isVideoTexture===!0&&fs.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:at&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(at&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ct.vertexUv1s=c.has(1),ct.vertexUv2s=c.has(2),ct.vertexUv3s=c.has(3),c.clear(),ct},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(m(n,t),h(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=f1[t];n=Sh.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new E2(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function i4(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function a4(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function o4(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function s4(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||a4),r.length>1&&r.sort(t||o4),i.length>1&&i.sort(t||o4)}}}function c4(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new s4,e.set(t,[i])):n>=r.length?(i=new s4,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function l4(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new U,color:new W};break;case`SpotLight`:n={position:new U,direction:new U,color:new W,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new W,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new W,groundColor:new W};break;case`RectAreaLight`:n={color:new W,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}function u4(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var d4=0;function f4(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function p4(e){let t=new l4,n=u4(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new U);let i=new U,a=new tc,o=new tc;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(f4);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=q.LTC_FLOAT_1,r.rectAreaLTC2=q.LTC_FLOAT_2):(r.rectAreaLTC1=q.LTC_HALF_1,r.rectAreaLTC2=q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=d4++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function m4(e){let t=new p4(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function h4(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new m4(e),t.set(n,[a])):r>=i.length?(a=new m4(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var g4=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_4=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,v4=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],y4=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],b4=new tc,x4=new U,S4=new U;function C4(e,t,n){let r=new up,i=new H,a=new H,o=new Cs,s=new rg,c=new ig,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new Th({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H},radius:{value:4}},vertexShader:g4,fragmentShader:_4}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new id;m.setAttribute(`position`,new _u(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new K(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(V(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){V(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){V(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new Ts(i.x,i.y,{format:si,type:xr,minFilter:dr,magFilter:dr,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new cm(i.x,i.y,br),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=ri,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=cr,d.map.depthTexture.magFilter=cr}else l.isPointLight?(d.map=new x1(i.x),d.map.depthTexture=new lm(i.x,yr)):(d.map=new Ts(i.x,i.y),d.map.depthTexture=new cm(i.x,i.y,yr)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=ri,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=dr,d.map.depthTexture.magFilter=dr):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=cr,d.map.depthTexture.magFilter=cr);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),x4.setFromMatrixPosition(l.matrixWorld),e.position.copy(x4),S4.copy(e.position),S4.add(v4[t]),e.up.copy(y4[t]),e.lookAt(S4),e.updateMatrixWorld(),n.makeTranslation(-x4.x,-x4.y,-x4.z),b4.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(b4,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new Ts(i.x,i.y,{format:si,type:xr}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function w4(e,t){let n=new function(){let t=!1,n=new Cs,r=null,i=new Cs(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ne(e.DEPTH_TEST):re(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=yo[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ne(e.STENCIL_TEST):re(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},F=e.getParameter(e.SCISSOR_BOX),I=e.getParameter(e.VIEWPORT),L=new Cs().fromArray(F),ee=new Cs().fromArray(I);function R(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let te={};te[e.TEXTURE_2D]=R(e.TEXTURE_2D,e.TEXTURE_2D,1),te[e.TEXTURE_CUBE_MAP]=R(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[e.TEXTURE_2D_ARRAY]=R(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),te[e.TEXTURE_3D]=R(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ne(e.DEPTH_TEST),r.setFunc(3),se(!1),ce(1),ne(e.CULL_FACE),oe(0);function ne(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function re(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ie={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ie[103]=e.MIN,ie[104]=e.MAX;let ae={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function oe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(re(e.BLEND),p=!1);else if(p===!1&&(ne(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:go(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:go(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:go(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:go(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a=a||n,o=o||r,s=s||i,(n!==h||a!==v)&&(e.blendEquationSeparate(ie[n],ie[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ae[r],ae[i],ae[o],ae[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function se(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ce(t){t===0?re(e.CULL_FACE):(ne(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function le(t,n,i){t?(ne(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):re(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ne,disable:re,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:oe,setMaterial:function(t,a){t.side===2?re(e.CULL_FACE):ne(e.CULL_FACE);let o=t.side===1;a&&(o=!o),se(o),t.blending===1&&t.transparent===!1?oe(0):oe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),le(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ne(e.SAMPLE_ALPHA_TO_COVERAGE):re(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:se,setCullFace:ce,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:le,setScissorTest:function(t){t?ne(e.SCISSOR_TEST):re(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||te[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){go(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){go(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){go(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){go(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){go(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){go(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){go(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){go(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){go(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){go(`WebGLState:`,e)}},scissor:function(t){L.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),L.copy(t))},viewport:function(t){ee.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ee.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,L.set(0,0,e.canvas.width,e.canvas.height),ee.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function T4(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new H,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):uo(`canvas`)}function v(e,t,n){let r=1,i=ge(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),V(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&V(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];V(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||V(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?no:fs.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,V(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),N(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function N(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let P=0;function F(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function I(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)V(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)V(`WebGLRenderer: Texture marked for update but image is incomplete`);else{oe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function L(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?se(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ee={[ar]:e.REPEAT,[or]:e.CLAMP_TO_EDGE,[sr]:e.MIRRORED_REPEAT},R={[cr]:e.NEAREST,[lr]:e.NEAREST_MIPMAP_NEAREST,[ur]:e.NEAREST_MIPMAP_LINEAR,[dr]:e.LINEAR,[fr]:e.LINEAR_MIPMAP_NEAREST,[pr]:e.LINEAR_MIPMAP_LINEAR},te={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ne(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&V(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ee[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ee[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ee[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,R[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,R[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,te[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function re(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=F(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ie(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ae(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ie(n.start,r.width,4),c=ie(t.start,r.width,4);n.start<=i+1&&a===c&&ie(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function oe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=re(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=fs.getPrimaries(fs.workingColorSpace),r=o.colorSpace===``?null:fs.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=he(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);ne(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===ii,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&ae(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=s1(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=s1(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=ge(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=ge(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function se(t,o,s){if(o.image.length!==6)return;let c=re(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=fs.getPrimaries(fs.workingColorSpace),r=o.colorSpace===``?null:fs.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=he(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(ne(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===ii,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=ge(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ce(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),me(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,pe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function le(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;me(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,pe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);me(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pe(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,pe(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ue(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?L(i.depthTexture,0):I(i.depthTexture,0);let u=c.__webglTexture,d=pe(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)me(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)me(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function de(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ue(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ue(i.__webglFramebuffer[0],t,0):ue(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),le(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),le(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let fe=[];function pe(e){return Math.min(i.maxSamples,e.samples)}function me(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function he(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(fs.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&V(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):go(`WebGLTextures: Unsupported texture color space:`,n)),t}function ge(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=P;return e>=i.maxTextures&&V(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=I,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?oe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?oe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=L,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ce(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&de(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&me(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=pe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),le(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ne(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ce(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ce(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ne(c,a),ce(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ne(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ce(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ce(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&de(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(me(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(fe.length=0,fe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&fe.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,fe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=me,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function E4(e,t){return{convert:function(n,r=``){let i,a=fs.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var e3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,t3=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,n3=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new um(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Th({vertexShader:e3,fragmentShader:t3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new K(new fh(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},r3=class extends bo{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new n3,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new H,C=null,w=null,T=new d_;T.viewport=new Cs;let E=new d_;E.viewport=new Cs;let D=[T,E],O=new S_,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new il,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new il,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new il,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,L.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?ii:ri,a=_.stencil?wr:yr);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Ts(d.textureWidth,d.textureHeight,{format:ni,type:mr,depthTexture:new cm(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Ts(f.framebufferWidth,f.framebufferHeight,{format:ni,type:mr,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),L.setContext(r),L.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;P(O,i);for(let e=0;e<a.length;e++)P(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),F(e,O,i)};function F(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Co*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let I=null,L=new l1;L.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new d_,o.layers.enable(n),o.viewport=new Cs,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new um,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}I&&I(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){I=e},this.dispose=function(){}}},i3=new tc,a3=new cs;a3.set(-1,0,0,0,1,0,0,0,1);function o3(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(i3.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(a3),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,xh(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function s3(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?V(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):V(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var c3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),l3=null;function u3(){return l3===null&&(l3=new wf(c3,16,16,si,xr),l3.name=`DFG_LUT`,l3.minFilter=dr,l3.magFilter=dr,l3.wrapS=or,l3.wrapT=or,l3.generateMipmaps=!1,l3.needsUpdate=!0),l3}var d3=class{constructor(e={}){let{canvas:t=fo(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=mr}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([li,ci,oi]),g=new Set([mr,yr,_r,wr,Sr,Cr]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=eo;let j=0,M=0,N=null,P=-1,F=null,I=new Cs,L=new Cs,ee=null,R=new W(0),te=0,ne=t.width,re=t.height,ie=1,ae=null,oe=null,se=new Cs(0,0,ne,re),ce=new Cs(0,0,ne,re),le=!1,ue=new up,de=new fp,fe=!1,pe=!1,me=new tc,he=new U,ge=new Cs,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ve=!1;function ye(){return N===null?ie:1}let z=n;function be(e,n){return t.getContext(e,n)}let xe,Se,B,Ce,we,Te,Ee,et,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt,mt,ht;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,vt,!1),t.addEventListener(`webglcontextrestored`,yt,!1),t.addEventListener(`webglcontextcreationerror`,bt,!1),z===null){let t=`webgl2`;if((z=be(t,e))===null)throw be(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}gt()}catch(e){throw t.removeEventListener(`webglcontextlost`,vt,!1),t.removeEventListener(`webglcontextrestored`,yt,!1),t.removeEventListener(`webglcontextcreationerror`,bt,!1),go(`WebGLRenderer: `+e.message),e}function gt(){xe=new f0(z),xe.init(),pt=new E4(z,xe),Se=new y1(z,xe,e,pt),B=new w4(z,xe),Se.reversedDepthBuffer&&d&&B.buffers.depth.setReversed(!0),O=z.createFramebuffer(),k=z.createFramebuffer(),A=z.createFramebuffer(),Ce=new h0(z),we=new i4,Te=new T4(z,xe,B,we,Se,pt,Ce),Ee=new d0(T),et=new u1(z),mt=new _1(z,et),tt=new p0(z,et,Ce,mt),nt=new _0(z,tt,et,mt,Ce),ut=new g0(z,Se,Te),st=new b1(we),rt=new r4(T,Ee,xe,Se,mt,st),it=new o3(T,we),at=new c4,ot=new h4(xe),lt=new g1(T,Ee,B,nt,p,s),ct=new C4(T,nt,Se),ht=new s3(z,Ce,Se,B),dt=new v1(z,xe,Ce),ft=new m0(z,xe,Ce),Ce.programs=rt.programs,T.capabilities=Se,T.extensions=xe,T.properties=we,T.renderLists=at,T.shadowMap=ct,T.state=B,T.info=Ce}m!==1009&&(w=new y0(m,t.width,t.height,o,r,i));let _t=new r3(T,z);this.xr=_t,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let e=xe.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=xe.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(e){e!==void 0&&(ie=e,this.setSize(ne,re,!1))},this.getSize=function(e){return e.set(ne,re)},this.setSize=function(e,n,r=!0){_t.isPresenting?V(`WebGLRenderer: Can't change size while VR device is presenting.`):(ne=e,re=n,t.width=Math.floor(e*ie),t.height=Math.floor(n*ie),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ne*ie,re*ie).floor()},this.setDrawingBufferSize=function(e,n,r){ne=e,re=n,ie=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)go(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){V(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(I)},this.getViewport=function(e){return e.copy(se)},this.setViewport=function(e,t,n,r){e.isVector4?se.set(e.x,e.y,e.z,e.w):se.set(e,t,n,r),B.viewport(I.copy(se).multiplyScalar(ye()).round())},this.getScissor=function(e){return e.copy(ce)},this.setScissor=function(e,t,n,r){e.isVector4?ce.set(e.x,e.y,e.z,e.w):ce.set(e,t,n,r),B.scissor(L.copy(ce).multiplyScalar(ye()).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(e){B.setScissorTest(le=e)},this.setOpaqueSort=function(e){ae=e},this.setTransparentSort=function(e){oe=e},this.getClearColor=function(e){return e.copy(lt.getClearColor())},this.setClearColor=function(){lt.setClearColor(...arguments)},this.getClearAlpha=function(){return lt.getClearAlpha()},this.setClearAlpha=function(){lt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=lt.getClearColor(),r=lt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,z.clearBufferuiv(z.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,z.clearBufferiv(z.COLOR,0,v))}else r|=z.COLOR_BUFFER_BIT}t&&(r|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&z.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,vt,!1),t.removeEventListener(`webglcontextrestored`,yt,!1),t.removeEventListener(`webglcontextcreationerror`,bt,!1),lt.dispose(),at.dispose(),ot.dispose(),Te.dispose(),we.dispose(),Ee.dispose(),nt.dispose(),tt.dispose(),mt.dispose(),ht.dispose(),rt.dispose(),_t.dispose(),_t.removeEventListener(`sessionstart`,wt),_t.removeEventListener(`sessionend`,Tt),Et.stop()};function vt(e){e.preventDefault(),mo(`WebGLRenderer: Context Lost.`),E=!0}function yt(){mo(`WebGLRenderer: Context Restored.`),E=!1;let e=Ce.autoReset,t=ct.enabled,n=ct.autoUpdate,r=ct.needsUpdate,i=ct.type;gt(),Ce.autoReset=e,ct.enabled=t,ct.autoUpdate=n,ct.needsUpdate=r,ct.type=i}function bt(e){go(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function xt(e){let t=e.target;t.removeEventListener(`dispose`,xt),function(e){(function(e){let t=we.get(e).programs;t!==void 0&&(t.forEach(function(e){rt.releaseProgram(e)}),e.isShaderMaterial&&rt.releaseShaderCache(e))})(e),we.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=_e);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=dn(e,t,n,r,i);B.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=tt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;mt.setup(i,r,s,n,c);let h,g=dt;if(c!==null&&(h=et.get(c),(g=ft).setIndex(h)),i.isMesh)r.wireframe===!0?(B.setLineWidth(r.wireframeLinewidth*ye()),g.setMode(z.LINES)):g.setMode(z.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),B.setLineWidth(e*ye()),i.isLineSegments?g.setMode(z.LINES):i.isLineLoop?g.setMode(z.LINE_LOOP):g.setMode(z.LINE_STRIP)}else i.isPoints?g.setMode(z.POINTS):i.isSprite&&g.setMode(z.TRIANGLES);if(i.isBatchedMesh){if(xe.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?et.get(c).bytesPerElement:1,o=we.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(z,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function St(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),fe===!0&&st.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,sn(e,t,r),e.side=0,e.needsUpdate=!0,sn(e,t,r),e.side=2):sn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=ot.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),pe=this.localClippingEnabled,(fe=st.init(this.clippingPlanes,pe))===!0&&st.setGlobalState(this.clippingPlanes,t),D!==null&&ct.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];St(o,n,t,e),r.add(o)}else St(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=we.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}xe.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let Ct=null;function wt(){Et.stop()}function Tt(){Et.start()}let Et=new l1;Et.setAnimationLoop(function(e){Ct&&Ct(e)}),typeof self<`u`&&Et.setContext(self),this.setAnimationLoop=function(e){Ct=e,_t.setAnimationLoop(e),e===null?Et.stop():Et.start()},_t.addEventListener(`sessionstart`,wt),_t.addEventListener(`sessionend`,Tt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){go(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=_t.enabled===!0&&_t.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(t),t=_t.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=ot.get(e,C.length),x.init(t),x.state.textureUnits=Te.getTextureUnits(),C.push(x),me.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?de.setFromArrayCamera(t):ue.setFromProjectionMatrix(me,so,t.reversedDepth),pe=this.localClippingEnabled,fe=st.init(this.clippingPlanes,pe),b=at.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,_t.enabled===!0&&_t.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&en(e,t,-1/0,T.sortObjects)}en(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ae,oe),(ve=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1)&&lt.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),fe===!0&&st.beginShadows();let i=x.state.shadowsArray;if(ct.render(i,e,t),fe===!0&&st.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)nn(n,r,e,i[t]);ve&&lt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];tn(b,e,n,n.viewport)}}else r.length>0&&nn(n,r,e,t),ve&&lt.render(e),tn(b,e,t)}N!==null&&M===0&&(Te.updateMultisampleRenderTarget(N),Te.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),mt.resetDefaultState(),P=-1,F=null,C.pop(),C.length>0?(x=C[C.length-1],Te.setTextureUnits(x.state.textureUnits),fe===!0&&st.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function en(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?de:ue;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ge.setFromMatrixPosition(e.matrixWorld).applyMatrix4(me);let i=nt.update(e),a=e.material;a.visible&&b.push(e,i,a,n,ge.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?de:ue;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=nt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ge.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ge.copy(e.boundingSphere.center)),ge.applyMatrix4(e.matrixWorld).applyMatrix4(me)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,ge.z,s,t)}}else a.visible&&b.push(e,i,a,n,ge.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)en(i[e],t,n,r)}function tn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),fe===!0&&st.setGlobalState(T.clippingPlanes,n),r&&B.viewport(I.copy(r)),i.length>0&&rn(i,t,n),a.length>0&&rn(a,t,n),o.length>0&&rn(o,t,n),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function nn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=xe.has(`EXT_color_buffer_half_float`)||xe.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new Ts(1,1,{generateMipmaps:!0,type:e?xr:mr,minFilter:pr,samples:Math.max(4,Se.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fs.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||I;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(R),(te=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),ve&&lt.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),fe===!0&&st.setGlobalState(T.clippingPlanes,r),rn(e,n,r),Te.updateMultisampleRenderTarget(a),Te.updateRenderTargetMipmap(a),xe.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,an(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Te.updateMultisampleRenderTarget(a),Te.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(R,te),d!==void 0&&(r.viewport=d),T.toneMapping=u}function rn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&an(o,t,n,s,l,c)}}function an(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function on(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function sn(e,t,n){t.isScene!==!0&&(t=_e);let r=we.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=rt.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=rt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ee.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,xt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return un(e,s),d}else s.uniforms=rt.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=rt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=st.uniform),un(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=on(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function cn(e,t,n,r,i){let a=we.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=sn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function ln(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=t2.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function un(e,t){let n=we.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function dn(e,t,n,r,i){t.isScene!==!0&&(t=_e),Te.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:fs.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ee.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=we.get(r),b=x.state.lights;if(fe===!0&&(pe===!0||e!==F)){let t=e===F&&r.id===P;st.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==st.numPlanes||v.numIntersection!==st.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===on(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?cn(r,t,i,s,h):sn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(B.useProgram(w.program)&&(k=O=E=!0),r.id!==P&&(P=r.id,O=!0),E||F!==e){B.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(z,`projectionMatrix`,e.projectionMatrix),A.setValue(z,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(z,he.setFromMatrixPosition(e.matrixWorld)),Se.logarithmicDepthBuffer&&A.setValue(z,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(z,`isOrthographic`,e.isOrthographicCamera===!0),F!==e&&(F=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(z,`sunShadowMap`,b.state.sunShadowMap,Te),b.state.directionalShadowMap.length>0&&A.setValue(z,`directionalShadowMap`,b.state.directionalShadowMap,Te),b.state.spotShadowMap.length>0&&A.setValue(z,`spotShadowMap`,b.state.spotShadowMap,Te),b.state.pointShadowMap.length>0&&A.setValue(z,`pointShadowMap`,b.state.pointShadowMap,Te)),i.isSkinnedMesh){A.setOptional(z,i,`bindMatrix`),A.setOptional(z,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(z,`boneTexture`,e.boneTexture,Te))}i.isBatchedMesh&&(A.setOptional(z,i,`batchingTexture`),A.setValue(z,`batchingTexture`,i._matricesTexture,Te),A.setOptional(z,i,`batchingIdTexture`),A.setValue(z,`batchingIdTexture`,i._indirectTexture,Te),A.setOptional(z,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(z,`batchingColorTexture`,i._colorsTexture,Te));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&ut.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(z,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=u3()),O){if(A.setValue(z,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&fn(j,k),a&&r.fog===!0&&it.refreshFogUniforms(j,a),it.refreshMaterialUniforms(j,r,ie,re,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}t2.upload(z,ln(v),j,Te)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(t2.upload(z,ln(v),j,Te),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(z,`center`,i.center),A.setValue(z,`modelViewMatrix`,i.modelViewMatrix),A.setValue(z,`normalMatrix`,i.normalMatrix),A.setValue(z,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ht.update(n,w),ht.bind(n,w)}}return w}function fn(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=we.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),we.get(e.texture).__webglTexture=t,we.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=we.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=we.get(e);if(o.__useDefaultFramebuffer!==void 0){B.bindFramebuffer(z.FRAMEBUFFER,o.__webglFramebuffer),I.copy(e.viewport),L.copy(e.scissor),ee=e.scissorTest,B.viewport(I),B.scissor(L),B.setScissorTest(ee),P=-1;return}if(o.__webglFramebuffer===void 0)Te.setupRenderTarget(e);else if(o.__hasExternalTextures)Te.rebindTextures(e,we.get(e.texture).__webglTexture,we.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&we.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Te.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=we.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Te.useMultisampledRTT(e)===!1?we.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,I.copy(e.viewport),L.copy(e.scissor),ee=e.scissorTest}else I.copy(se).multiplyScalar(ie).floor(),L.copy(ce).multiplyScalar(ie).floor(),ee=le;if(n!==0&&(r=O),B.bindFramebuffer(z.FRAMEBUFFER,r)&&B.drawBuffers(e,r),B.viewport(I),B.scissor(L),B.setScissorTest(ee),i){let r=we.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=we.get(e.textures[t]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=we.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,t.__webglTexture,n)}P=-1};function pn(e){let t=we.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Se.textureFormatReadable(e.format),t.__typeReadable=Se.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){go(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=we.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){B.bindFramebuffer(z.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s);let u=pn(o);if(u.__formatReadable===!1){go(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){go(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&z.readPixels(t,n,r,i,pt.convert(c),pt.convert(l),a)}finally{let e=N===null?null:we.get(N).__webglFramebuffer;B.bindFramebuffer(z.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=we.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){B.bindFramebuffer(z.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s);let d=pn(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,f),z.bufferData(z.PIXEL_PACK_BUFFER,a.byteLength,z.STREAM_READ),z.readPixels(t,n,r,i,pt.convert(l),pt.convert(u),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let p=N===null?null:we.get(N).__webglFramebuffer;B.bindFramebuffer(z.FRAMEBUFFER,p);let m=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await vo(z,m,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,f),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,a),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(f),z.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Te.setTexture2D(e,0),z.copyTexSubImage2D(z.TEXTURE_2D,n,0,0,o,s,i,a),B.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=pt.convert(t.format),_=pt.convert(t.type),v;t.isData3DTexture?(Te.setTexture3D(t,0),v=z.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Te.setTexture2DArray(t,0),v=z.TEXTURE_2D_ARRAY):(Te.setTexture2D(t,0),v=z.TEXTURE_2D),B.activeTexture(z.TEXTURE0),B.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,t.flipY),B.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),B.pixelStorei(z.UNPACK_ALIGNMENT,t.unpackAlignment);let y=B.getParameter(z.UNPACK_ROW_LENGTH),b=B.getParameter(z.UNPACK_IMAGE_HEIGHT),x=B.getParameter(z.UNPACK_SKIP_PIXELS),S=B.getParameter(z.UNPACK_SKIP_ROWS),C=B.getParameter(z.UNPACK_SKIP_IMAGES);B.pixelStorei(z.UNPACK_ROW_LENGTH,h.width),B.pixelStorei(z.UNPACK_IMAGE_HEIGHT,h.height),B.pixelStorei(z.UNPACK_SKIP_PIXELS,l),B.pixelStorei(z.UNPACK_SKIP_ROWS,u),B.pixelStorei(z.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=we.get(e),r=we.get(t),h=we.get(n.__renderTarget),g=we.get(r.__renderTarget);B.bindFramebuffer(z.READ_FRAMEBUFFER,h.__webglFramebuffer),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,we.get(e).__webglTexture,i,d+n),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,we.get(t).__webglTexture,a,m+n)),z.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,z.DEPTH_BUFFER_BIT,z.NEAREST);B.bindFramebuffer(z.READ_FRAMEBUFFER,null),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||we.has(e)){let n=we.get(e),r=we.get(t);B.bindFramebuffer(z.READ_FRAMEBUFFER,k),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,n.__webglTexture,i),T?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,r.__webglTexture,a),i===0?T?z.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):z.copyTexSubImage2D(v,a,f,p,l,u,o,s):z.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,z.COLOR_BUFFER_BIT,z.NEAREST);B.bindFramebuffer(z.READ_FRAMEBUFFER,null),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?z.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h);B.pixelStorei(z.UNPACK_ROW_LENGTH,y),B.pixelStorei(z.UNPACK_IMAGE_HEIGHT,b),B.pixelStorei(z.UNPACK_SKIP_PIXELS,x),B.pixelStorei(z.UNPACK_SKIP_ROWS,S),B.pixelStorei(z.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&z.generateMipmap(v),B.unbindTexture()},this.initRenderTarget=function(e){we.get(e).__webglFramebuffer===void 0&&Te.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Te.setTextureCube(e,0):e.isData3DTexture?Te.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Te.setTexture2DArray(e,0):Te.setTexture2D(e,0),B.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,B.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return so}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=fs._getDrawingBufferColorSpace(e),t.unpackColorSpace=fs._getUnpackColorSpace()}};function f3(e,t,n){let r=e*374761393+t*668265263+n*0x7fffffff|0;return(((r=Math.imul(r^r>>>13,0x4bf19f61))^r>>>16)>>>0)/4294967296}var p3=e=>e*e*(3-2*e);function m3(e,t,n=0){let r=Math.floor(e),i=Math.floor(t),a=e-r,o=t-i,s=p3(a),c=p3(o),l=f3(r,i,n),u=f3(r+1,i,n),d=f3(r,i+1,n),f=f3(r+1,i+1,n);return l+(u-l)*s+(d-l)*c+(l-u-d+f)*s*c}function h3(e,t,n=0,r=4){let i=0,a=.5,o=1,s=0;for(let c=0;c<r;c++)i+=a*m3(e*o,t*o,n+c*17),s+=a,a*=.5,o*=2.02;return i/s}function g3(e,t){let n=new U(...e.sun.dir).normalize(),r=new Th({side:1,depthWrite:!1,fog:!1,uniforms:{top:{value:new W(e.skyTop)},horizon:{value:new W(e.skyHorizon)},haze:{value:new W(e.fog)},sunColor:{value:new W(e.sun.color)},sunDir:{value:n},cloudAmount:{value:e.clouds},sunSize:{value:e.sunDisk},time:{value:0},stars:{value:e.stars||0},moon:{value:e.moon||0},cloudTint:{value:new W(e.cloudTint??0xfcfbf8)},flash:{value:0}},defines:{OCTAVES:t===`high`?6:t===`medium`?4:3,CLOUD_LIGHT:t===`low`?0:1},vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        gl_Position = p.xyww;
      }`,fragmentShader:`
      uniform vec3 top, horizon, haze, sunColor, sunDir;
      uniform float cloudAmount, time, sunSize, stars, moon, flash;
      uniform vec3 cloudTint;
      float hash3(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
      varying vec3 vDir;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
      }
      float fbm(vec2 p) {
        float v = 0.0, a = 0.5;
        for (int i = 0; i < OCTAVES; i++) { v += a * noise(p); p = p * 2.03 + vec2(1.7, 9.2); a *= 0.5; }
        return v;
      }
      float clouds(vec2 uv) {
        vec2 w = vec2(fbm(uv * 0.5 + 3.0), fbm(uv * 0.5 + 7.0));
        float n = fbm(uv + w * 0.9);
        return smoothstep(1.0 - cloudAmount * 0.72, 1.0 - cloudAmount * 0.3, n);
      }
      void main() {
        vec3 d = normalize(vDir);
        float h = max(d.y, 0.0);
        float sd = max(dot(d, sunDir), 0.0);
        // sky gradient: deep zenith, bright horizon that turns into the haze (= fog colour)
        vec3 col = mix(horizon, top, pow(h, 0.45));
        col = mix(col, top * 0.85, smoothstep(0.5, 1.0, h) * 0.35);
        // horizon brightens towards the sun (forward scattering)
        float az = max(dot(normalize(vec3(d.x, 0.0, d.z) + 1e-4), normalize(vec3(sunDir.x, 0.0, sunDir.z) + 1e-4)), 0.0);
        col += sunColor * pow(az, 4.0) * (1.0 - h) * 0.18;
        col = mix(haze, col, smoothstep(-0.02, 0.12, d.y));
        // sun: halo + disc
        col += sunColor * (pow(sd, 6.0) * 0.18 + pow(sd, 90.0) * 0.6 + pow(sd, 900.0) * 1.2) * sunSize;
        col += vec3(6.0, 5.6, 5.0) * smoothstep(0.99955, 0.99975, sd) * min(sunSize, 1.0);
        // night: stars (round points in direction cells, twinkling) and a moon with a soft halo
        float starVis = 1.0;
        if (stars > 0.0 && d.y > 0.0) {
          vec3 cp = d * 260.0;
          vec3 cell = floor(cp);
          float hs = hash3(cell);
          if (hs > 0.985) {
            vec3 c0 = cell + 0.5 + (vec3(hash3(cell + 1.3), hash3(cell + 2.7), hash3(cell + 5.1)) - 0.5) * 0.6;
            float dd = length(cp - c0);
            float tw = 0.65 + 0.35 * sin(time * (1.5 + hs * 4.0) + hs * 40.0);
            float b = smoothstep(0.32, 0.0, dd) * (hs - 0.985) / 0.015 * tw;
            col += mix(vec3(0.75, 0.82, 1.0), vec3(1.0, 0.92, 0.8), hash3(cell + 9.0)) * b * 2.4 * stars * smoothstep(0.0, 0.25, d.y);
          }
          // faint milky band
          float band = exp(-pow(dot(d, normalize(vec3(0.3, 0.6, 0.74))) * 4.0, 2.0));
          col += vec3(0.05, 0.06, 0.09) * band * stars * (0.6 + 0.4 * noise(d.xz * 30.0 / (d.y + 0.2)));
        }
        if (moon > 0.0) {
          float md = dot(d, sunDir);
          col += vec3(0.25, 0.32, 0.5) * pow(max(md, 0.0), 40.0) * 0.35 * moon;
          float disc = smoothstep(0.99935, 0.9996, md);
          // craters: a little noise on the disc
          vec3 tang = normalize(cross(sunDir, vec3(0.0, 1.0, 0.0)));
          vec2 mp = vec2(dot(d - sunDir, tang), dot(d - sunDir, cross(tang, sunDir))) * 900.0;
          float mare = 0.78 + 0.22 * noise(mp * 0.9 + 3.0);
          col = mix(col, vec3(2.3, 2.35, 2.5) * mare, disc * moon);
        }
        // clouds on a virtual dome
        if (d.y > 0.0) {
          vec2 uv = d.xz / (d.y + 0.1) * 1.3 + vec2(time * 0.006, time * 0.003);
          float c = clouds(uv);
          if (c > 0.001) {
            #if CLOUD_LIGHT == 1
              // light marching one step towards the sun → darker cloud bellies, bright rims
              float cs = clouds(uv + sunDir.xz * 0.12);
              float lit = clamp(1.0 - (cs - c) * 2.2, 0.35, 1.15);
            #else
              float lit = 0.9;
            #endif
            vec3 cloudCol = mix(horizon * 0.72 + cloudTint * 0.08, cloudTint, lit * 0.75);
            cloudCol += sunColor * pow(sd, 5.0) * 0.55 * (1.2 - c);
            float fade = smoothstep(0.0, 0.22, d.y);
            col = mix(col, mix(haze, cloudCol, fade * 0.85 + 0.15), c * fade * 0.95);
          }
          // overcast (rain, storm): the closed cloud deck gets structure — dark rolling bellies, brighter gaps
          // and fast low scud — instead of a flat grey sheet
          float over = smoothstep(0.85, 1.12, cloudAmount);
          if (over > 0.0) {
            vec2 ou = uv * 0.55 + vec2(time * 0.012, time * 0.004);
            float b = fbm(ou + vec2(fbm(ou * 0.7 + 4.0), fbm(ou * 0.7 + 8.0)) * 1.3);
            float scud = fbm(uv * 2.6 + vec2(time * 0.05, 2.0));
            float shade = mix(0.55, 1.18, smoothstep(0.25, 0.8, b));
            shade *= mix(1.0, 0.82, smoothstep(0.5, 0.75, scud));
            float fade2 = smoothstep(0.0, 0.3, d.y);
            col = mix(col, col * shade, over * fade2);
          }
        }
        col += vec3(0.75, 0.8, 1.0) * flash * (0.35 + 0.65 * smoothstep(-0.05, 0.4, d.y));
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),i=new K(new mh(4e3,48,24),r);return i.renderOrder=-10,i.frustumCulled=!1,{mesh:i,material:r,sunDir:n}}var _3=`
  float mHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float mNoise(vec2 p) {
    vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mHash(i), mHash(i + vec2(1.0, 0.0)), f.x), mix(mHash(i + vec2(0.0, 1.0)), mHash(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float mFbm(vec2 p) {
    float a = 0.5, s = 0.0;
    for (int k = 0; k < 4; k++) { float n = mNoise(p); s += a * (1.0 - abs(n * 2.0 - 1.0)); p = p * 2.07 + vec2(13.1, 7.7); a *= 0.5; }
    return s;
  }`;function v3(t,n=1,r=`high`){let i=new nl,a=e(n),o=r===`low`?160:400,s=[{r:2700,depth:500,h:t.mesas?240:520,color:t.mountains[0],haze:.42,rows:r===`low`?7:12},{r:1950,depth:380,h:t.mesas?170:300,color:t.mountains[1],haze:.17,rows:r===`low`?7:11}];if(r!==`low`&&!t.city){let e=new W(t.far).lerp(new W(t.mountains[1]),.35).getHex();s.push({r:1350,depth:320,h:t.mesas?90:120,color:e,haze:.2,rows:9,foot:!0})}for(let e of s){let r=e.rows,s=[],c=[],l=[],u=new W(e.color),d=a()*1e3;for(let i=0;i<=o;i++){let a=i/o*Math.PI*2;for(let i=0;i<r;i++){let o=i/(r-1),l=e.r+o*e.depth,f=Math.sin(a)*l,p=Math.cos(a)*l,m=h3(f*.0016+d,p*.0016,n,5),h=1-Math.abs(m*2-1);h*=h;let g=e.h*(.15+.95*h*(.55+.45*h3(f*5e-4,p*5e-4+d,n+3,2)));e.foot&&(g=e.h*(.2+.8*h3(f*.003+d,p*.003,n+9,3)));let _=Math.sin(o*Math.PI)**.6;t.mesas&&(g=Math.min(g,e.h*.55)*(m>.45?1:.35)),g=-40+(g+40)*_,s.push(f,g,p);let v=u.clone().multiplyScalar(.85+h3(f*.01,p*.01,n+5,2)*.3);c.push(v.r,v.g,v.b)}if(i<o)for(let e=0;e<r-1;e++){let t=i*r+e,n=t+r;l.push(t,t+1,n,t+1,n+1,n)}}let f=new id;f.setAttribute(`position`,new G(s,3)),f.setAttribute(`color`,new G(c,3)),f.setIndex(l),f.computeVertexNormals();let p=new ng({vertexColors:!0,fog:!1,side:2}),m=new W(t.fog).lerp(new W(t.skyTop),t.night||t.fogDense?0:.18),h=!t.mesas&&!t.snow&&!t.night,g=t.mesas?`desert`:h?`green`:`plain`,_=t.night?.9:t.mesas?.78:t.snow?.8:.62;p.onBeforeCompile=n=>{n.uniforms.hazeColor={value:m},n.uniforms.hazeAmt={value:t.fogDense?.96:e.haze},n.uniforms.snowCol={value:new W(t.night?3818584:0xf2f5fa)},n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vLP;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vLP = position;`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 hazeColor;
uniform float hazeAmt;
uniform vec3 snowCol;
varying vec3 vLP;
`+_3).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
          {
            vec2 mp = vLP.xz * ${e.foot?`0.02`:`0.009`};
            float e = 0.06;
            float b0 = mFbm(mp), bx = mFbm(mp + vec2(e, 0.0)), bz = mFbm(mp + vec2(0.0, e));
            vec3 wn = inverseTransformDirection(normal, viewMatrix);
            float slope0 = 1.0 - abs(wn.y);
            wn = normalize(wn - vec3(bx - b0, 0.0, bz - b0) * ${e.foot?`4.0`:`7.0`} * (0.4 + slope0));
            normal = normalize((viewMatrix * vec4(wn, 0.0)).xyz);
            float slope = 1.0 - abs(wn.y);
            float hN = vLP.y / ${e.h.toFixed(1)};
            ${g===`green`?`
            float veg = (1.0 - smoothstep(0.18, 0.5, slope)) * (1.0 - smoothstep(${e.foot?`0.9, 1.3`:`0.3, 0.6`}, hN + (b0 - 0.5) * 0.3));
            diffuseColor.rgb *= mix(vec3(1.0), vec3(0.72, 0.9, 0.66), veg * ${e.foot?`0.9`:`0.6`});`:``}
            ${g===`desert`?`
            diffuseColor.rgb *= 0.88 + 0.16 * sin(vLP.y * 0.16 + b0 * 4.0) + 0.06 * sin(vLP.y * 0.53);`:``}
            diffuseColor.rgb *= mix(1.0, 0.74, smoothstep(0.35, 0.75, slope)) * (0.86 + 0.28 * b0) * ${_.toFixed(2)};
            ${t.snowCaps&&!e.foot?`
            float sn = smoothstep(0.5, 0.62, hN + (b0 - 0.5) * 0.35) * (1.0 - smoothstep(0.42, 0.68, slope));
            diffuseColor.rgb = mix(diffuseColor.rgb, snowCol, sn);`:``}
          }`).replace(`#include <tonemapping_fragment>`,`
          float hz = clamp(hazeAmt + (1.0 - smoothstep(-40.0, ${(e.h*.6).toFixed(1)}, vLP.y)) * 0.25, 0.0, 0.95);
          gl_FragColor.rgb = mix(gl_FragColor.rgb, hazeColor, hz);
          #include <tonemapping_fragment>`)},p.customProgramCacheKey=()=>`mountain2|`+(t.fogDense?`fd`:``)+e.haze+g+_+(t.snowCaps?`s`:``)+(e.foot?`f`:``);let v=new K(f,p);v.frustumCulled=!1,v.renderOrder=-5,i.add(v)}return i}function y3(t,n,r){let i=e(r),a=new Float32Array(n*n);for(let e=0;e<a.length;e++)a[e]=i();let o=new Float32Array(t*t),s=n/t;for(let e=0;e<t;e++){let r=e*s,i=Math.floor(r),c=r-i,l=c*c*(3-2*c),u=i%n*n,d=(i+1)%n*n;for(let r=0;r<t;r++){let i=r*s,c=Math.floor(i),f=i-c,p=f*f*(3-2*f),m=c%n,h=(c+1)%n,g=a[u+m],_=a[u+h],v=a[d+m],y=a[d+h];o[e*t+r]=g+(_-g)*p+(v-g)*l+(g-_-v+y)*p*l}}return o}function b3(e,t,n,r,i=.5){let a=new Float32Array(e*e),o=1,s=0,c=t;for(let t=0;t<n&&c<=e;t++){let n=y3(e,c,r+t*101);for(let e=0;e<a.length;e++)a[e]+=n[e]*o;s+=o,o*=i,c*=2}for(let e=0;e<a.length;e++)a[e]/=s;return a}function x3(e,t,n,r){let i=b3(e,t,n,r);for(let e=0;e<i.length;e++)i[e]=1-Math.abs(i[e]*2-1);return i}function S3(e,t,n=t,r=2){let i=new Uint8ClampedArray(t*n*4);for(let a=0;a<n;a++){let o=(a-1+n)%n*t,s=(a+1)%n*t,c=a*t;for(let n=0;n<t;n++){let a=(n-1+t)%t,l=(e[c+(n+1)%t]-e[c+a])*r,u=(e[s+n]-e[o+n])*r,d=Math.hypot(l,u,1),f=(c+n)*4;i[f]=(-l/d*.5+.5)*255,i[f+1]=(u/d*.5+.5)*255,i[f+2]=(1/d*.5+.5)*255,i[f+3]=255}}return i}function C3(e,t,n=1){let r=new Float32Array(e.length),i=new Float32Array(e.length),a=n*2+1;for(let i=0;i<t;i++)for(let o=0;o<t;o++){let s=0;for(let r=-n;r<=n;r++)s+=e[i*t+(o+r+t)%t];r[i*t+o]=s/a}for(let e=0;e<t;e++)for(let o=0;o<t;o++){let s=0;for(let i=-n;i<=n;i++)s+=r[(e+i+t)%t*t+o];i[e*t+o]=s/a}return i}function w3(t,n){let r=e(n),i=new Float32Array(t*t);for(let e=0;e<i.length;e++)i[e]=r();return i}function T3(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,[n,n.getContext(`2d`)]}function E3(e,t,{repeat:n=!0,srgb:r=!0}={}){let i=new sm(e);return n&&(i.wrapS=ar,i.wrapT=ar),i.anisotropy=t?Math.min(8,t.capabilities.getMaxAnisotropy()):4,r&&(i.colorSpace=eo),i.generateMipmaps=!0,i.minFilter=pr,i}function e6(e,t,n,r,i,a,o=2){for(let s=0;s<r;s++){e.fillStyle=a[Math.floor(i()*a.length)];let r=.5+i()*o;e.fillRect(i()*t,i()*n,r,r)}}var t6=new Map,n6=(e,t)=>{if(!t6.has(e)){let n=t();r6(n),t6.set(e,n)}return t6.get(e)};function r6(e){e&&e.isTexture?e.userData.shared=!0:e&&typeof e==`object`&&Object.values(e).forEach(e=>e&&e.isTexture&&(e.userData.shared=!0))}function i6(e,t,n){let[r,i]=T3(e,t),a=i.createImageData(e,t);return n(a.data),i.putImageData(a,0,0),[r,i]}var a6=e=>{let t=typeof e==`number`?e:parseInt(String(e).slice(1),16);return[t>>16&255,t>>8&255,t&255]},o6=e=>e<0?0:e>1?1:e,s6=(e,t,n)=>{let r=o6((n-e)/(t-e));return r*r*(3-2*r)};function c6(e,t=7.5,n=1024,r=`yellow`){return n6(`asphalt`+t+`:`+n+r,()=>{let i=C3(w3(n,11),n,1),a=w3(n,12),o=b3(n,4,6,13),s=b3(n,2,4,14),c=x3(n,6,5,15),l=b3(n,16,4,16),u=n/(t*2),d=n/12,f=new Float32Array(n*n),p=new Float32Array(n*n),m=(e,t,n)=>o6((n/2-Math.abs(e-t))*u+.5),[h]=i6(n,n,e=>{for(let h=0;h<n;h++){let g=h/d;for(let d=0;d<n;d++){let _=h*n+d,v=d/u-t,y=((v+7.5)%3.75+3.75)%3.75-1.875,b=Math.exp(-((Math.abs(y)-.62)**2)/.05),x=Math.exp(-(y**2)/.04)*.6,S=+(a[_]>.992),C=.3+(i[_]-.5)*.3+(o[_]-.5)*.09+b*.035-x*.035+S*.16,w=s6(.68,.72,s[_]);C*=1-w*.28;let T=c[_]>.975&&o[_]>.58&&w<.5?(c[_]-.975)/.025:0;C-=T*.09;let E=C,D=C,O=C*1.035,k=0,A=0,j=t-.32;k=Math.max(m(v,-j,.15),m(v,j,.15));let M=Math.max(m(v,-.13,.11),m(v,.13,.11)),N=+(g%12>1.2&&g%12<4.2);k=Math.max(k,Math.max(m(v,-t/2,.13),m(v,t/2,.13))*N),r===`white`?k=Math.max(k,M):A=M;let P=s6(.25,.55,l[_]*.7+i[_]*.5)*(.75+.25*o[_]);k*=P,A*=P,E=E*(1-k)+.86*k,D=D*(1-k)+.86*k,O=O*(1-k)+.84*k,E=E*(1-A)+.88*A,D=D*(1-A)+.66*A,O=O*(1-A)+.12*A;let F=_*4;e[F]=E*255,e[F+1]=D*255,e[F+2]=O*255,e[F+3]=255,f[_]=i[_]*.9+S*.8-T*1.5+Math.max(k,A)*.6-w*.2,p[_]=.93-b*.12-Math.max(k,A)*.25-w*.04+(a[_]-.5)*.06}}}),g=E3(h,e),_=S3(f,n,n,1.6),[v]=i6(n,n,e=>e.set(_)),y=E3(v,e,{srgb:!1}),[b]=i6(n,n,e=>{for(let t=0;t<n*n;t++){let n=o6(p[t])*255;e[t*4]=n,e[t*4+1]=n,e[t*4+2]=n,e[t*4+3]=255}});return{map:g,normalMap:y,roughnessMap:E3(b,e,{srgb:!1})}})}function l6(e,t,n,r){return n6(t,()=>{let t=new Float32Array(n*n),[i]=i6(n,n,e=>r(e,t)),a=S3(t,n,n,r.strength||2.5),[o]=i6(n,n,e=>e.set(a));return{map:E3(i,e),normalMap:E3(o,e,{srgb:!1})}})}function u6(e,t){let n=!!t.mesas,r=t.grass.map(a6);return l6(e,`grass`+t.grass.join(),512,(e,t)=>{let i=b3(512,16,4,21),a=C3(w3(512,22),512,1),o=w3(512,23),s=b3(512,4,4,24),c=b3(512,8,3,25);for(let l=0;l<262144;l++){let u,d,f,p;if(n){let e=Math.floor(l/512);l%512;let t=Math.sin((e+s[l]*60)*.25)*.5+.5,n=s[l]*.6+o[l]*.4,i=r[0],a=r[1],c=o6(n);u=i[0]+(a[0]-i[0])*c,d=i[1]+(a[1]-i[1])*c,f=i[2]+(a[2]-i[2])*c;let m=.88+t*.08+(o[l]-.5)*.12+(o[l]>.985?-.25:0);u*=m,d*=m,f*=m,p=t*.5+o[l]*.4}else{let e=o6(i[l]*1.3-.15),t=r[2],n=r[0],s=r[1],m=e<.5?e*2:(e-.5)*2,h=e<.5?t:n,g=e<.5?n:s;u=h[0]+(g[0]-h[0])*m,d=h[1]+(g[1]-h[1])*m,f=h[2]+(g[2]-h[2])*m;let _=a[l],v=.62+_*.75+(o[l]-.5)*.25;u*=v,d*=v,f*=v;let y=s6(.62,.8,c[l])*.45;u+=(200-u)*y*.5,d+=(180-d)*y*.35,f+=(90-f)*y*.3;let b=s6(.32,.22,i[l]+(_-.5)*.25)*.8;u+=(82-u)*b,d+=(66-d)*b,f+=(44-f)*b,p=_*.8+i[l]*.6-b*.4}e[l*4]=u,e[l*4+1]=d,e[l*4+2]=f,e[l*4+3]=255,t[l]=p}})}function d6(e,t){let n=a6(t.verge);return l6(e,`dirt`+t.verge,512,(e,t)=>{let r=b3(512,8,5,31),i=C3(w3(512,32),512,2),a=w3(512,33);for(let o=0;o<262144;o++){let s=s6(.56,.6,i[o]),c=.7+r[o]*.45+(a[o]-.5)*.18+s*.22;e[o*4]=n[0]*c,e[o*4+1]=n[1]*c,e[o*4+2]=n[2]*c*.97,e[o*4+3]=255,t[o]=r[o]*.6+s*.9+a[o]*.15}})}function f6(e,t){let n=t.mesas?[168,96,62]:t.id===`coast`?[150,140,125]:[128,124,116];return l6(e,`rock`+n.join(),512,(e,r)=>{let i=b3(512,4,6,41),a=x3(512,8,5,42),o=w3(512,43),s=b3(512,2,3,44);for(let c=0;c<262144;c++){let l=Math.floor(c/512),u=t.mesas?Math.sin(l*.09+s[c]*8)*.12:0,d=a[c]>.93?(a[c]-.93)*6:0,f=.55+i[c]*.6+u+(o[c]-.5)*.14-d;e[c*4]=n[0]*f,e[c*4+1]=n[1]*f,e[c*4+2]=n[2]*f,e[c*4+3]=255,r[c]=i[c]*1.2+a[c]*.5-d*2+o[c]*.1}})}function p6(e,t=`oak`){let n=t===`palm`?[138,112,82]:t===`pine`?[96,66,48]:t===`birch`?[210,205,195]:[92,74,58];return l6(e,`bark`+t,256,(e,r)=>{let i=b3(256,8,5,51),a=w3(256,52);for(let o=0;o<256;o++)for(let s=0;s<256;s++){let c=o*256+s,l=i[Math.floor(o/8)*8%256*256+s]*.7+i[c]*.3,u=t===`palm`?(Math.sin(o*.4)*.5+.5)*.25:0,d=.55+l*.7+(a[c]-.5)*.15-u;e[c*4]=n[0]*d,e[c*4+1]=n[1]*d,e[c*4+2]=n[2]*d,e[c*4+3]=255,r[c]=l-u}})}function m6(t,n=`broad`){return n6(`foliage`+n,()=>{let r=n===`grass`?256:512,[i,a]=T3(r,n===`grass`?128:r),o=e(61+n.length),s=i.height;if(n===`broad`||n===`dry`){let e=n===`dry`,t=a.createRadialGradient(r/2,r/2,0,r/2,r/2,r*.3);t.addColorStop(0,e?`rgba(70,64,40,1)`:`rgba(22,40,14,1)`),t.addColorStop(.8,e?`rgba(70,64,40,0.8)`:`rgba(22,40,14,0.85)`),t.addColorStop(1,`rgba(0,0,0,0)`),a.fillStyle=t,a.fillRect(0,0,r,r),a.strokeStyle=`#3a2c1e`,a.lineWidth=3;for(let e=0;e<6;e++){a.beginPath(),a.moveTo(r/2,r*.92);let e=-Math.PI/2+(o()-.5)*2.4;a.quadraticCurveTo(r/2+Math.cos(e)*r*.15,r*.7,r/2+Math.cos(e)*r*.38,r/2+Math.sin(e)*r*.38),a.stroke()}let i=e?2200:3200,s=Array.from({length:7},(e,t)=>{let n=t/7*Math.PI*2+o(),i=t===0?0:r*(.16+o()*.1);return[r/2+Math.cos(n)*i,r/2+Math.sin(n)*i,r*(.13+o()*.08)]});for(let t=0;t<i;t++){let[n,i,c]=s[t%s.length],l=o()**.6*c,u=o()*Math.PI*2,d=n+Math.cos(u)*l,f=i+Math.sin(u)*l;if(Math.hypot(d-r/2,f-r/2)>r*.48)continue;let p=Math.hypot(d-r/2,f-r/2)/(r*.47),m=(e?26:13)+(1-f/r)*16+o()*12+p*7;a.save(),a.translate(d,f),a.rotate(o()*Math.PI*2);let h=(e?5:7)+o()*6;a.fillStyle=e?`hsl(${50+o()*25}, ${22+o()*15}%, ${m}%)`:`hsl(${88+o()*26}, ${38+o()*22}%, ${m}%)`,a.beginPath(),a.ellipse(0,0,h,h*.48,0,0,Math.PI*2),a.fill(),a.restore()}}else if(n===`needle`)for(let e=0;e<6;e++){let t=r*(.14+e*.14),n=r*.04,i=r*(.96-Math.abs(e-2.5)*.07),s=e=>t+22*e*e-34*e*(1-e);a.fillStyle=`rgba(14,30,14,0.95)`,a.beginPath(),a.moveTo(n,s(0)-4);for(let e=0;e<=1.001;e+=.1)a.lineTo(n+(i-n)*e,s(e)-26*(1-e*.7));for(let e=1;e>=-.001;e-=.1)a.lineTo(n+(i-n)*e,s(e)+26*(1-e*.7));a.fill();for(let t=0;t<700;t++){let t=o(),r=n+(i-n)*t,c=s(t),l=(o()<.5?-1:1)*(.6+o()*.8),u=(16+o()*22)*(1-t*.5);a.strokeStyle=`hsl(${105+o()*30}, ${32+o()*22}%, ${12+o()*18+(1-e/6)*8}%)`,a.lineWidth=2.5+o()*1.5,a.beginPath(),a.moveTo(r,c),a.lineTo(r+u*.55,c+Math.sin(l)*u),a.stroke()}}else if(n===`palm`){a.strokeStyle=`#6a6a3a`,a.lineWidth=6,a.beginPath(),a.moveTo(r*.02,r/2),a.quadraticCurveTo(r/2,r*.42,r*.98,r*.55),a.stroke();for(let e=0;e<74;e++){let t=e/74,n=r*.04+t*r*.92,i=r/2-Math.sin(t*Math.PI)*r*.06+t*r*.05,s=r*.45*Math.sin(Math.min(1,t*1.3+.12)*Math.PI)+12;for(let e of[-1,1]){if(o()<.06)continue;let t=24+o()*16,r=n+s*(.5+o()*.12),c=i+e*s*(.86+o()*.1),l=n+s*.3,u=i+e*s*.42,d=4.5+o()*2.5,f=a.createLinearGradient(n,i,r,c);f.addColorStop(0,`hsl(${78+o()*18}, ${46+o()*14}%, ${t-6}%)`),f.addColorStop(1,`hsl(${70+o()*22}, ${44+o()*16}%, ${t+8}%)`),a.fillStyle=f,a.beginPath(),a.moveTo(n-d*.6,i),a.quadraticCurveTo(l-d*.5,u,r,c),a.quadraticCurveTo(l+d*.9,u+e*-d*.3,n+d*.6,i),a.closePath(),a.fill()}}a.strokeStyle=`#7a7444`,a.lineWidth=5,a.beginPath(),a.moveTo(r*.02,r/2),a.quadraticCurveTo(r/2,r*.42,r*.98,r*.55),a.stroke()}else if(n===`grass`)for(let e=0;e<150;e++){let e=(o()+o()+o())/3-.5,t=r/2+e*(r-40),n=s*(.18+Math.cos(e*Math.PI)**.7*(.45+o()*.36)),i=e*120+(o()-.5)*36,c=a.createLinearGradient(0,s,0,s-n),l=24+o()*18;c.addColorStop(0,`hsl(${80+o()*15}, 38%, ${l*.7}%)`),c.addColorStop(1,`hsl(${66+o()*26}, ${40+o()*22}%, ${l+14}%)`),a.fillStyle=c;let u=1.5+o()*2.2;a.beginPath(),a.moveTo(t-u,s),a.quadraticCurveTo(t+i*.3,s-n*.6,t+i,s-n),a.quadraticCurveTo(t+i*.3+u*.3,s-n*.6,t+u,s),a.fill()}let c=E3(i,t,{repeat:!1});return c.premultiplyAlpha=!1,c.mipmaps=h6(i,.4),c.generateMipmaps=!1,c})}function h6(e,t){let n=t*255,r=(e,t)=>{let r=0;for(let i=3;i<e.length;i+=4)e[i]*t>n&&r++;return r/(e.length/4)},i=r(e.getContext(`2d`).getImageData(0,0,e.width,e.height).data,1),a=[e],o=e,s=e.width,c=e.height;for(;s>1||c>1;){s=Math.max(1,s>>1),c=Math.max(1,c>>1);let[e,t]=T3(s,c);t.drawImage(o,0,0,s,c);let n=t.getImageData(0,0,s,c),l=.25,u=6;for(let e=0;e<14;e++){let e=(l+u)/2;r(n.data,e)<i?l=e:u=e}let[d,f]=T3(s,c),p=n.data,m=f.createImageData(s,c);for(let e=0;e<p.length;e+=4)m.data[e]=p[e],m.data[e+1]=p[e+1],m.data[e+2]=p[e+2],m.data[e+3]=Math.min(255,p[e+3]*u);f.putImageData(m,0,0),a.push(d),o=e}return a}var g6={front:[[28,102,46,42],[182,102,46,42],[28,23,46,38],[105,23,46,38],[182,23,46,38]],side:[[288,102,46,42],[370,102,46,42],[288,23,46,38],[370,23,46,38]],door:[110,109,36,67]};function _6(e,t=0,n=!1){return n6(`housewall`+t+(n?`-lit`:``),()=>{let r=[...g6.front,...g6.side],[i,a,o,s]=[0,...g6.door];if(n){let[t,n]=T3(512,192);n.fillStyle=`#000`,n.fillRect(0,0,512,192),r.forEach(([e,t,r,i],a)=>{let o=n.createRadialGradient(e+r/2,t+i*.6,3,e+r/2,t+i/2,r*.8);o.addColorStop(0,a%3?`#ffe2a0`:`#fff0c8`),o.addColorStop(1,a%2?`#c8701e`:`#d08a3a`),n.fillStyle=o,n.fillRect(e,t,r,i),n.fillStyle=`rgba(120,40,10,0.55)`,n.fillRect(e,t,r*.2,i),n.fillRect(e+r*.8,t,r*.2,i),n.fillStyle=`#000`,n.fillRect(e+r/2-1.5,t,3,i),n.fillRect(e,t+i*.4,r,3)});let i=n.createRadialGradient(a+s/2,o-8,1,a+s/2,o-8,22);return i.addColorStop(0,`#fff4d0`),i.addColorStop(.3,`rgba(255,200,120,0.6)`),i.addColorStop(1,`rgba(0,0,0,0)`),n.fillStyle=i,n.fillRect(a-10,o-30,s+20,44),E3(t,e)}let c=b3(256,8,4,71+t),[l,u]=i6(512,192,e=>{for(let t=0;t<192;t++)for(let n=0;n<512;n++){let r=t*512+n,i=228+(c[t%256*256+n%256]-.5)*30;e[r*4]=i,e[r*4+1]=i*.97,e[r*4+2]=i*.92,e[r*4+3]=255}});if(u.fillStyle=`rgba(90,85,78,0.55)`,u.fillRect(0,160,448,32),u.fillStyle=`rgba(0,0,0,0.12)`,u.fillRect(0,0,448,6),t===1){u.fillStyle=`#4a3020`,u.fillRect(0,84,448,7),u.fillRect(0,0,448,5);for(let e of[0,18,82,97,159,174,238,256,278,340,362,424,441])u.fillRect(e,0,7,88);u.fillRect(0,64,448,5),u.lineWidth=6,u.strokeStyle=`#4a3020`;for(let[e,t]of[[22,80],[100,156],[178,236],[282,338],[366,422]])u.beginPath(),u.moveTo(e,84),u.lineTo(e+(t-e)*.5,64),u.lineTo(t,84),u.stroke()}for(let[e,n,i,a]of r){u.fillStyle=`#ece7dc`,u.fillRect(e-4,n-4,i+8,a+8);let r=u.createLinearGradient(e,n,e+i,n+a);if(r.addColorStop(0,`#6a7e92`),r.addColorStop(.5,`#1f2a36`),r.addColorStop(1,`#3a4a5c`),u.fillStyle=r,u.fillRect(e,n,i,a),u.fillStyle=`#f4f1ea`,u.fillRect(e+i/2-1.5,n,3,a),u.fillRect(e,n+a*.4,i,3),u.fillStyle=`rgba(230,225,215,1)`,u.fillRect(e-6,n+a+3,i+12,4),t===0)for(let t of[e-17,e+i+5]){u.fillStyle=`#3f5a3a`,u.fillRect(t,n-2,12,a+4),u.fillStyle=`rgba(0,0,0,0.25)`;for(let e=0;e<a;e+=5)u.fillRect(t+1,n+e,10,1.5)}(e*7+n)%3==0&&(u.fillStyle=`rgba(240,235,225,0.75)`,u.fillRect(e+2,n+2,i*.3,a-4))}u.fillStyle=`#e8e2d6`,u.fillRect(a-5,o-5,s+10,72);let d=u.createLinearGradient(a,0,a+s,0);return d.addColorStop(0,`#5a3a24`),d.addColorStop(1,`#3e2716`),u.fillStyle=d,u.fillRect(a,o,s,67),u.fillStyle=`rgba(0,0,0,0.25)`,u.fillRect(a+5,o+6,s-10,24),u.fillRect(a+5,o+36,s-10,24),u.fillStyle=`#8fb0c8`,u.fillRect(a+10,o+9,s-20,14),u.fillStyle=`#d4b060`,u.fillRect(a+s-8,o+36,3,5),u.fillStyle=`#6e6a64`,u.fillRect(a-8,174,s+16,5),u.fillStyle=`#5a5650`,u.fillRect(a-10,o-10,s+20,5),E3(l,e)})}function v6(e){return n6(`roof`,()=>{let t=b3(256,8,3,81),[n]=i6(256,256,e=>{for(let n=0;n<256;n++)for(let r=0;r<256;r++){let i=n*256+r,a=Math.floor(n/16)%2?12:0,o=(r+a)%24,s=n%16,c=(o<2?.55:1)*(s>13?.5:1-s*.012),l=(.75+t[i]*.4)*c;e[i*4]=255*l,e[i*4+1]=255*l,e[i*4+2]=255*l,e[i*4+3]=255}});return E3(n,e)})}function y6(e){return n6(`water`,()=>{let t=b3(256,8,5,91),n=b3(256,16,3,92);for(let e=0;e<t.length;e++)t[e]=t[e]*.7+n[e]*.3;let r=S3(t,256,256,6),[i]=i6(256,256,e=>e.set(r));return E3(i,e,{srgb:!1})})}function b6(t){return n6(`paving`,()=>{let n=102.4,r=e(4242),[i,a]=T3(512,512);a.fillStyle=`#5c5c58`,a.fillRect(0,0,512,512);for(let e=0;e<5;e++)for(let t=0;t<5;t++){let i=128+Math.floor(r()*24),o=Math.floor(r()*6)-2;a.fillStyle=`rgb(${i+o},${i},${i-4-o})`,a.fillRect(t*n+2,e*n+2,98.4,98.4);let s=a.createLinearGradient(t*n,e*n,(t+1)*n,(e+1)*n);s.addColorStop(0,`rgba(255,255,255,0.06)`),s.addColorStop(1,`rgba(0,0,0,0.08)`),a.fillStyle=s,a.fillRect(t*n+2,e*n+2,98.4,98.4)}e6(a,512,512,9e3,r,[`rgba(60,60,58,0.35)`,`rgba(220,220,214,0.25)`,`rgba(100,96,90,0.3)`],1.6);for(let e=0;e<18;e++){let t=r()*512,n=r()*512,i=3+r()*(e<3?40:7),o=a.createRadialGradient(t,n,0,t,n,i);o.addColorStop(0,`rgba(40,38,34,${e<3?.12:.35})`),o.addColorStop(1,`rgba(40,38,34,0)`),a.fillStyle=o,a.fillRect(t-i,n-i,i*2,i*2)}return E3(i,t)})}function x6(e){return n6(`wornPaint`,()=>{let t=b3(256,32,4,909),[n]=i6(256,256,e=>{for(let n=0;n<65536;n++){let r=n%256/256*4%1,i=Math.exp(-(((r-.28)/.09)**2))+Math.exp(-(((r-.72)/.09)**2)),a=t[n]-i*.14>.3?255:0,o=225+Math.floor(t[n]*30);e[n*4]=o,e[n*4+1]=o,e[n*4+2]=o-4,e[n*4+3]=a}});return E3(n,e)})}function S6(e){return n6(`crossingSign`,()=>{let[t,n]=T3(128,128);n.fillStyle=`#f4f4f0`,n.fillRect(0,0,128,128),n.fillStyle=`#1d55b0`,n.fillRect(5,5,118,118),n.fillStyle=`#f4f4f0`,n.beginPath(),n.moveTo(64,14),n.lineTo(114,110),n.lineTo(14,110),n.closePath(),n.fill(),n.fillStyle=`#1a1a1a`;for(let e=0;e<4;e++)n.fillRect(30+e*18,98,10,6);return n.beginPath(),n.arc(66,44,6,0,Math.PI*2),n.fill(),n.lineWidth=6,n.lineCap=`round`,n.strokeStyle=`#1a1a1a`,n.beginPath(),n.moveTo(64,54),n.lineTo(61,76),n.moveTo(61,76),n.lineTo(51,92),n.moveTo(61,76),n.lineTo(72,84),n.lineTo(74,94),n.moveTo(64,58),n.lineTo(52,68),n.moveTo(64,58),n.lineTo(74,66),n.stroke(),E3(t,e,{repeat:!1})})}function C6(e,t,n=`#c81d25`){let[r,i]=T3(1024,160);i.fillStyle=n,i.fillRect(0,0,1024,160);for(let e=0;e<1024;e+=32)i.fillStyle=e/32%2?`#111`:`#fafafa`,i.fillRect(e,0,32,18),i.fillStyle=e/32%2?`#fafafa`:`#111`,i.fillRect(e,142,32,18);return i.fillStyle=`#fff`,i.font=`italic 900 92px "Arial Black", Impact, sans-serif`,i.textAlign=`center`,i.textBaseline=`middle`,i.shadowColor=`rgba(0,0,0,0.5)`,i.shadowBlur=8,i.shadowOffsetY=4,i.fillText(t,512,84),E3(r,e,{repeat:!1})}function w6(e,t){let[n,r]=T3(128,128);r.fillStyle=`#f7c815`,r.fillRect(0,0,128,128),r.strokeStyle=`#111`,r.lineWidth=8,r.strokeRect(6,6,116,116),r.fillStyle=`#111`,r.beginPath();for(let e=0;e<2;e++){let n=e*34-17;t>0?(r.moveTo(40+n,26),r.lineTo(78+n,64),r.lineTo(40+n,102),r.lineTo(56+n,102),r.lineTo(94+n,64),r.lineTo(56+n,26)):(r.moveTo(88-n,26),r.lineTo(50-n,64),r.lineTo(88-n,102),r.lineTo(72-n,102),r.lineTo(34-n,64),r.lineTo(72-n,26))}return r.fill(),E3(n,e,{repeat:!1})}function T6(e,t){return e===0?[[10,12,t-20,t-26]]:e===1?[[t*.22,t*.14,t*.56,t*.66]]:e===2?[[2,2,t-4,t-4]]:[[0,t*.3,t,t*.42]]}function E6(t,n=!1,r=0){return n6(`facade`+r+(n?`-lit`:``),()=>{let[i,a]=T3(512,512),o=e((n?909:707)+r*31),s=[`#b9b6ae`,`#8c4a37`,`#2c3a44`,`#d8ccb4`][r];if(a.fillStyle=n?`#000`:s,a.fillRect(0,0,512,512),!n){let e=b3(512,8,4,77+r),t=a.getImageData(0,0,512,512);for(let n=0;n<262144;n++){let i=(e[n]-.5)*(r===2?14:34);if(r===1){let e=n%512,t=n/512|0,r=t/8|0,a=(e+r%2*8)%16;t%8==0||a===0?i+=38:i+=((r*7+((e+r%2*8)/16|0)*13)%9-4)*4}t.data[n*4]+=i,t.data[n*4+1]+=i,t.data[n*4+2]+=i}a.putImageData(t,0,0)}for(let e=0;e<8;e++){n||(r===0&&(a.fillStyle=`rgba(0,0,0,0.18)`,a.fillRect(0,e*64+64-6,512,6)),r===1&&(a.fillStyle=`rgba(235,225,205,0.85)`,a.fillRect(0,e*64+64-4,512,4)),r===3&&(a.fillStyle=`rgba(120,110,95,0.35)`,a.fillRect(0,e*64+17.92,512,2),a.fillRect(0,e*64+46.72,512,2)));for(let t=0;t<8;t++)for(let[i,s,c,l]of T6(r,64)){let u=t*64+i,d=e*64+s;if(n){if(o()<(r===2?.26:.38)){let e=o();a.fillStyle=r===2?e<.6?`#b8c8e0`:`#e0c090`:e<.7?`rgb(255,${200+Math.floor(o()*40)},${120+Math.floor(o()*50)})`:e<.9?`#dfe8ff`:`#9fd0ff`,a.globalAlpha=.55+o()*.45,a.fillRect(u,d,c,l),a.globalAlpha=1,o()<.5&&(a.fillStyle=`rgba(0,0,0,0.45)`,a.fillRect(u+c*(.2+o()*.5),d,3,l))}continue}let f=40+Math.floor(o()*40);if(r===2){let n=a.createLinearGradient(0,e*64,0,e*64+64);n.addColorStop(0,`rgb(${70+f*.4},${110+f*.5},${130+f*.5})`),n.addColorStop(1,`rgb(${30+f*.3},${50+f*.3},${62+f*.3})`),a.fillStyle=n,a.fillRect(u,d,c,l),a.fillStyle=`rgba(200,210,215,0.9)`,a.fillRect(t*64,e*64,2,64),a.fillRect(t*64,e*64,64,2);continue}let p=a.createLinearGradient(u,d,u+c,d+l);p.addColorStop(0,`rgb(${f+50},${f+70},${f+90})`),p.addColorStop(.55,`rgb(${f},${f+10},${f+22})`),p.addColorStop(1,`rgb(${f+25},${f+35},${f+50})`);let m=r===1?`#efe8dc`:r===3?`#4a4c50`:`#d8d4cc`;if(a.fillStyle=m,a.fillRect(u-3,d-3,c+6,l+6),a.fillStyle=p,a.fillRect(u,d,c,l),a.fillStyle=m,r===1)a.fillRect(u,d+l*.5-1.5,c,3),a.fillRect(u+c/2-1,d,2,l),a.fillStyle=`rgba(230,220,200,0.95)`,a.fillRect(u-5,d+l+2,c+10,4);else if(r===3)for(let e=1;e<3;e++)a.fillRect(u+c*e/3-1,d,2,l);else a.fillRect(u+c/2-1.5,d,3,l);o()<.3&&(a.fillStyle=`rgba(${200+o()*50},${150+o()*60},${100+o()*80},0.7)`,a.fillRect(u+2,d+2,c/2-4,l-4))}}return E3(i,t,{srgb:!0})})}var eb=[[`CAFÉ`,`#2d6a4f`],[`PIZZA`,`#c0392b`],[`MARKT`,`#1f5fa8`],[`BÄCKEREI`,`#a0522d`],[`KIOSK`,`#7d3c98`],[`MODE`,`#222222`],[`BAR`,`#b8860b`],[`APOTHEKE`,`#1e8449`],[`BUCHLADEN`,`#5d4037`],[`DÖNER`,`#d35400`],[`FRISEUR`,`#8e2c5a`],[`BLUMEN`,`#3f7f3a`],[`OPTIKER`,`#2c4f7c`],[`EISCAFÉ`,`#d4a017`]];function tb(t,n=!1,r=0){return n6(`shops`+r+(n?`-lit`:``),()=>{let[i,a]=T3(512,128),o=e(4242+r*1013),s=e(777),c=eb.map((e,t)=>t);for(let e=c.length-1;e>0;e--){let t=Math.floor(s()*(e+1));[c[e],c[t]]=[c[t],c[e]]}a.fillStyle=n?`#000`:`#5a5650`,a.fillRect(0,0,512,128);for(let e=0;e<4;e++){let t=e*128,[i,s]=eb[c[(e+r*4)%c.length]];if(!n){a.fillStyle=`#7a756d`,a.fillRect(t,0,3,128),a.fillStyle=s,a.fillRect(t+6,8,116,24);let e=a.createLinearGradient(0,40,0,120);e.addColorStop(0,`#5a6a78`),e.addColorStop(.5,`#2a3138`),e.addColorStop(1,`#41505c`),a.fillStyle=e,a.fillRect(t+8,40,84,80);for(let e=0;e<3;e++){let n=68+e*18;a.fillStyle=`rgba(20,22,24,0.6)`,a.fillRect(t+10,n+8,80,2);for(let e=0;e<6;e++)a.fillStyle=`hsla(${Math.floor(o()*360)},28%,${30+o()*25}%,0.85)`,a.fillRect(t+12+o()*70,n+8-(3+o()*5),3+o()*5,3+o()*5)}a.fillStyle=`rgba(255,255,255,0.18)`,a.beginPath(),a.moveTo(t+14,40),a.lineTo(t+34,40),a.lineTo(t+14,80),a.fill(),a.fillStyle=`#26221e`,a.fillRect(t+128-32,46,22,74),a.fillStyle=`#c9c2b4`,a.fillRect(t+128-14,84,2,6)}else if(a.fillStyle=s,a.globalAlpha=.9,a.fillRect(t+6,8,116,24),a.globalAlpha=1,o()<.8){let e=a.createLinearGradient(0,40,0,120);e.addColorStop(0,`rgba(255,225,170,0.55)`),e.addColorStop(1,`rgba(255,210,150,0.25)`),a.fillStyle=e,a.fillRect(t+8,40,84,80),a.fillStyle=`#000`;for(let e=0;e<3;e++){let n=68+e*18;a.fillRect(t+10,n+8,80,2);for(let e=0;e<5;e++)a.fillRect(t+12+o()*70,n+3,3+o()*5,5)}}a.fillStyle=n?`#fff6e0`:`#f4f1ea`,a.font=`bold 17px sans-serif`,a.textAlign=`center`,a.textBaseline=`middle`,a.fillText(i,t+64,21,108)}return E3(i,t,{srgb:!0})})}function nb(e,t){let[n,r]=T3(512,256);return r.fillStyle=`#1d4fa8`,r.fillRect(0,0,512,256),r.strokeStyle=`#fff`,r.lineWidth=8,r.strokeRect(10,10,492,236),r.fillStyle=`#fff`,r.textBaseline=`middle`,r.font=`bold 54px Arial, sans-serif`,t.forEach(([e,t],n)=>{let i=74+n*96;r.textAlign=`left`,r.fillText(e,34,i),r.textAlign=`right`,r.fillText(t,478,i)}),r.beginPath(),r.moveTo(256,236),r.lineTo(256,210),r.stroke(),E3(n,e,{repeat:!1})}var rb=2.2,ib=[0,1.5,3.5,6,10,16,25,38,56,80,115,160,220,300,420],ab=64,ob=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function sb(e,t,n,r=`high`){let i=e.count,a=r===`low`?3:2,o=new Float32Array(i),s=new Float32Array(i),c=new Float32Array(i),l=new Float32Array(i),u={};for(let t=0;t<i;t++){let n=e.sample(t*e.step,u).curve;c[t]=Math.max(0,n),l[t]=Math.max(0,-n)}for(let e=0;e<i;e++){let t=0,n=0;for(let r=Math.max(0,e-50);r<=Math.min(i-1,e+50);r++)c[r]>t&&(t=c[r]),l[r]>n&&(n=l[r]);o[e]=t>0?.8/t:1e9,s[e]=n>0?.8/n:1e9}let d=1/0;for(let t=0;t<i;t++)d=Math.min(d,e.sample(t*e.step,u).y);let f=t.water?{side:t.water.side,level:d-9,color:t.water.color}:null,p=e.halfWidth,m=1/0,h=1/0,g=-1/0,_=-1/0,v=[];for(let t=0;t<=e.length;t+=4)e.sample(t,u),v.push(u.x,u.z,u.y),m=Math.min(m,u.x),g=Math.max(g,u.x),h=Math.min(h,u.z),_=Math.max(_,u.z);m-=166,h-=166;let y=Math.ceil((g+160+6-m)/6)+1,b=Math.ceil((_+160+6-h)/6)+1,x=new Float32Array(y*b).fill(160),S=new Float32Array(y*b),C=new Float32Array(y*b);for(let e=0;e<v.length;e+=3){let t=v[e],n=v[e+1],r=v[e+2],i=Math.round((t-m)/6),a=Math.round((n-h)/6);for(let e=Math.max(0,a-27);e<=Math.min(b-1,a+27);e++){let a=h+e*6-n;for(let n=Math.max(0,i-27);n<=Math.min(y-1,i+27);n++){let i=m+n*6-t,o=Math.sqrt(i*i+a*a);if(o>=160)continue;let s=e*y+n;o<x[s]&&(x[s]=o);let c=o/25,l=1/(1+c*c*c*c);S[s]+=l,C[s]+=l*r}}}let w=(e,t,n)=>{let r=Math.min(y-1.001,Math.max(0,(e-m)/6)),i=Math.min(b-1.001,Math.max(0,(t-h)/6)),a=Math.floor(r),o=Math.floor(i),s=r-a,c=i-o,l=o*y+a,u=e=>(e[l]*(1-s)+e[l+1]*s)*(1-c)+(e[l+y]*(1-s)+e[l+y+1]*s)*c;n.d=u(x);let d=u(S);return n.w=d,n.y=d>1e-4?u(C)/d:NaN,n};function T(e,t){let n=t>0?o[Math.min(i-1,Math.max(0,e))]:s[Math.min(i-1,Math.max(0,e))];return Math.sign(t)*Math.min(Math.abs(t),n)}let E={},D={};function O(r,i){let a=e.sample(r,u).y,o=Math.abs(i)-(p+rb);if(o<=0)return a-.08-Math.max(0,Math.abs(i)-p)*.05;e.toWorld(r,i,E),w(E.x,E.z,D);let s=Math.min(o,D.d-(p+rb)),c=Number.isFinite(D.y)?a+(D.y-a)*ob(12,90,o):a,l=-.75*Math.exp(-((s-2.4)**2)/2.5),d=h3(E.x*t.hillScale,E.z*t.hillScale,n,4),m=h3(E.x*.02,E.z*.02,n+9,2),h=c-.2+l+((d-.28)*t.hills+(m-.5)*2.5)*ob(5,110,s)+ob(0,6,s)*.4;return s<=0&&(h-=1.2),f&&Math.sign(i)===f.side&&(h+=(f.level+.9-h)*ob(6,30,o),h+=(f.level-7-h)*ob(38,70,o)),h}function k(e){let t=Math.floor(e/ab)*ab,n=Math.min(i-1,t+ab),r=t+Math.floor((e-t)/a)*a;r=Math.min(r,n);let o=Math.min(r+a,n);return[r,o]}let A=Array(i*2);function j(t,n){let r=t*2+ +(n>0),i=A[r];if(!i){let a=Math.min(t*e.step,e.length),o=new Float32Array(ib.length),s=new Float32Array(ib.length);for(let e=0;e<ib.length;e++)o[e]=Math.abs(T(t,n*(p+rb+ib[e]))),s[e]=O(a,n*o[e]);i=A[r]={L:o,H:s}}return i}function M(e,t){let{L:n}=e;if(t<=n[0])return[0,0];for(let e=1;e<ib.length;e++)if(t<=n[e]){let r=n[e]-n[e-1];return[e-1,r<.001?1:(t-n[e-1])/r]}return[ib.length-2,1]}return{height:function(t,n){if(Math.abs(n)<=p+2.2)return O(t,n);let r=Math.min(i-1,Math.max(0,t/e.step)),[a,o]=k(r),s=n<0?-1:1,c=Math.abs(n),l=j(a,s),u=j(o,s),[d,f]=M(l,c),[m,h]=M(u,c),g=o===a?0:Math.min(1,Math.max(0,(r-a)/(o-a)));if(d!==m){let e=l.H[d]+(l.H[d+1]-l.H[d])*f;return e+(u.H[m]+(u.H[m+1]-u.H[m])*h-e)*g}let _=f+(h-f)*g,v=l.H[d],y=l.H[d+1],b=u.H[d],x=u.H[d+1];return s>0?g+_<=1?v+g*(b-v)+_*(y-v):x+(1-g)*(y-x)+(1-_)*(b-x):g>=_?v+g*(b-v)+_*(x-b):v+_*(y-v)+g*(x-y)},rawHeight:O,column:j,clampLateral:T,water:f,minY:d,seed:n,tStep:a}}function cb(e,t,n,r,i){let a=new nl,o=c6(r,e.halfWidth,i===`high`?1024:512,t.mesas||t.id===`coast`?`yellow`:`white`),s=u6(r,t),c=d6(r,t),l=f6(r,t),u=new eg({map:o.map,normalMap:o.normalMap,roughnessMap:o.roughnessMap,normalScale:new H(.9,.9),roughness:1,metalness:0,vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});t.wet&&pb(u,t.wet,t.night);let d=new eg({map:c.map,normalMap:c.normalMap,roughness:.95,vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});t.snow&&(fb(u,`road`),fb(d,`verge`));let f=db(s,c,l,i,t,n.water),p=e.halfWidth,m=e.count,h={},g={},_=t.grass.map(e=>new W(e)),v=new W(t.far),y=_.reduce((e,t)=>e.add(t),new W(0,0,0)).multiplyScalar(1/_.length),b=new W(1/Math.max(.05,y.r),1/Math.max(.05,y.g),1/Math.max(.05,y.b)),x=n.tStep;for(let t=0;t<m-1;t+=ab){let r=Math.min(m-1,t+ab),o=[],s=[],c=[],l=[],y=[],S=[],C=[],w=[],T=[-p-rb,-p,p,p+rb];for(let n=t;n<=r;n++){let i=Math.min(n*e.step,e.length);e.sample(i,h);for(let t=0;t<4;t++){let n=T[t];e.toWorld(i,n,g);let r=t===0||t===3?h.y-.12:h.y;if(t===1||t===2){o.push(g.x,r,g.z),s.push(t===1?0:1,i/12);let e=.9+h3(i*.011,t*3.1,404,3)*.2;l.push(e,e,e)}y.push(g.x,r-.01,g.z),S.push(n/3,i/3);let a=t===0||t===3?.78:1;w.push(a,a,a)}if(n<r){let e=(n-t)*2,r=(n-t)*4;c.push(e,e+1,e+2,e+1,e+3,e+2),C.push(r,r+1,r+4,r+1,r+5,r+4,r+2,r+3,r+6,r+3,r+7,r+6)}}let E=new id;E.setAttribute(`position`,new G(o,3)),E.setAttribute(`uv`,new G(s,2)),E.setAttribute(`color`,new G(l,3)),E.setIndex(c),E.computeVertexNormals();let D=new K(E,u);D.receiveShadow=!0,a.add(D);let O=new id;O.setAttribute(`position`,new G(y,3)),O.setAttribute(`uv`,new G(S,2)),O.setAttribute(`color`,new G(w,3)),O.setIndex(C),O.computeVertexNormals();let k=new K(O,d);k.receiveShadow=!0,a.add(k);let A=[],j=[],M=[],N=[],P=[],F=0;for(let i of[-1,1]){let a=F,o=[];for(let a=t;a<=r+x-1;a+=x){let t=Math.min(a,r);o.push(t);let s=Math.min(t*e.step,e.length);for(let r of ib){let a=n.clampLateral(t,i*(p+rb+r));e.toWorld(s,a,g);let o=n.column(t,i).H[ib.indexOf(r)];A.push(g.x,o,g.z),M.push(g.x/4,g.z/4);let c=h3(g.x*.012,g.z*.012,n.seed+3,3),l=_[Math.min(_.length-1,Math.floor(c*_.length*1.2))].clone(),u=Math.abs(a)-p-rb,d=l.clone().multiply(b),f=ob(120,420,u)*.6;d.lerp(v.clone().multiply(b),f);let m=.9+h3(g.x*.06,g.z*.06,77,2)*.2;j.push(d.r*m,d.g*m,d.b*m);let h=ob(.66,.78,h3(g.x*.03,g.z*.03,n.seed+11,3));P.push(0,Math.max(u<1.6?.85:u<3.5?.35:0,h*.8),ob(14,26,u),f),F++}}let s=ib.length;for(let e=0;e<o.length-1;e++)for(let t=0;t<s-1;t++){let n=a+e*s+t,r=n+s;i>0?N.push(n,n+1,r,n+1,r+1,r):N.push(n+1,n,r+1,n,r,r+1)}}let I=new id;I.setAttribute(`position`,new G(A,3)),I.setAttribute(`color`,new G(j,3)),I.setAttribute(`uv`,new G(M,2)),I.setAttribute(`splat`,new G(P,4)),I.setIndex(N),I.computeVertexNormals();let L=I.attributes.normal,ee=I.attributes.splat;for(let e=0;e<L.count;e++)ee.setX(e,ob(.86,.62,Math.abs(L.getY(e))));let R=new K(I,f);R.receiveShadow=i!==`low`,a.add(R)}let S=new K(new pm(3e3,48),new ng({color:v.clone().multiplyScalar(.9)}));S.rotation.x=-Math.PI/2,S.position.y=n.minY-12,S.frustumCulled=!1,a.add(S);let C=null,w=0;if(n.water){let e=y6(r),i=new eg({color:new W(n.water.color).multiplyScalar(.55),roughness:.12,metalness:0,normalMap:e,normalScale:new H(.3,.3),envMapIntensity:.25});e.repeat.set(160,160),lb(i,t),C=new K(new pm(3200,64),i),C.rotation.x=-Math.PI/2,C.position.y=n.water.level,C.frustumCulled=!1,a.add(C),S.position.y=n.water.level-30}return{group:a,ground:S,water:C,roadMat:u,update(e,t){C&&(w+=e,C.material.normalMap.offset.set(t.x/6400*160+w*.01,-t.z/6400*160+w*.006),C.material.userData.uT.value=w)}}}function lb(e,t){let n={value:0};e.userData.uT=n;let r=new U(...t.sun?t.sun.dir:[.3,.7,-.6]).normalize(),i=t.night?.25:t.wet||t.fogDense?.15:1;e.onBeforeCompile=e=>{e.uniforms.uT=n,e.uniforms.uSkyTop={value:new W(t.skyTop)},e.uniforms.uHorizon={value:new W(t.skyHorizon)},e.uniforms.uSunDir={value:r},e.uniforms.uSunCol={value:new W(t.sun?t.sun.color:0xffffff).multiplyScalar(i)},e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uT;
uniform vec3 uSkyTop, uHorizon, uSunDir, uSunCol;`).replace(`vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;`,`
        vec3 nA = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
        vec3 nB = texture2D( normalMap, vNormalMapUv * 0.31 + vec2( uT * 0.0031, -uT * 0.0047 ) ).xyz * 2.0 - 1.0;
        vec3 nC = texture2D( normalMap, vNormalMapUv * 2.7 + vec2( -uT * 0.019, uT * 0.011 ) ).xyz * 2.0 - 1.0;
        // calmer far away: the fine layer fades with distance, which also hides aliasing
        float wFar = smoothstep( 60.0, 600.0, length( vViewPosition ) );
        vec3 mapN = vec3( nA.xy * 0.8 + nB.xy * 1.2 + nC.xy * 0.6 * ( 1.0 - wFar ), 1.0 );
        mapN.xy *= 1.0 - wFar * 0.3;`).replace(`#include <opaque_fragment>`,`#include <opaque_fragment>
        {
          vec3 V = normalize( vViewPosition );
          float fr = 0.03 + 0.6 * pow( 1.0 - saturate( dot( normal, V ) ), 4.0 );
          vec3 refl = reflect( -V, normal );
          vec3 rw = ( vec4( refl, 0.0 ) * viewMatrix ).xyz;
          vec3 skyC = mix( uHorizon, uSkyTop, 0.45 + 0.55 * pow( saturate( rw.y ), 0.5 ) );
          gl_FragColor.rgb = mix( gl_FragColor.rgb, skyC, fr );
          vec3 sunV = normalize( ( viewMatrix * vec4( uSunDir, 0.0 ) ).xyz );
          float g = pow( saturate( dot( refl, sunV ) ), 900.0 ) * 9.0 + pow( saturate( dot( refl, sunV ) ), 60.0 ) * 0.35;
          gl_FragColor.rgb += uSunCol * g;
        }`).replace(`#include <fog_fragment>`,d1.fog_fragment.replace(`fogColor, fogFactor )`,`fogColor, fogFactor * 0.75 )`))},e.customProgramCacheKey=()=>`sea`}var ub=[0xc9b14a,9071160,7313976,0xb8a050,5143082,0xa07c46];function db(e,t,n,r,i={},a=null){let o=new eg({map:e.map,normalMap:r===`low`?null:e.normalMap,normalScale:new H(.8,.8),roughness:1,metalness:0,vertexColors:!0}),s=i.snow?.3:i.id===`desert`?.55:i.id===`city`?.6:1;return o.onBeforeCompile=e=>{e.uniforms.dirtMap={value:t.map},e.uniforms.rockMap={value:n.map},e.uniforms.fieldCols={value:ub.map(e=>new W(e))},e.uniforms.cropAmt={value:i.crops||0},e.uniforms.macroAmt={value:s},e.uniforms.wetAmt={value:+!!i.wet},e.uniforms.waterLvl={value:a?a.level:-1e6},e.uniforms.farCol={value:new W(i.far||6320208)},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 splat;
varying vec4 vSplat;
varying vec3 vWP;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vSplat = splat;
vWP = (modelMatrix * vec4(transformed, 1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        uniform sampler2D dirtMap;
        uniform sampler2D rockMap;
        uniform vec3 fieldCols[6];
        uniform float cropAmt;
        uniform float macroAmt;
        uniform vec3 farCol;
        uniform float wetAmt;
        uniform float waterLvl;
        varying vec4 vSplat;
        varying vec3 vWP;
        float tHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float tNoise(vec2 p) {
          vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(tHash(i), tHash(i + vec2(1.0, 0.0)), f.x), mix(tHash(i + vec2(0.0, 1.0)), tHash(i + vec2(1.0, 1.0)), f.x), f.y);
        }`).replace(`#include <map_fragment>`,`
        vec2 wp = vWP.xz;
        vec3 gA = texture2D(map, vMapUv).rgb;
        vec3 gB = texture2D(map, vMapUv * 0.29 + vec2(0.37, 0.11)).rgb;
        vec3 grassC = mix(gA, gB, 0.45) * vColor.rgb;
        // dry and lush zones at two scales, plus a fine mottling
        float m1 = tNoise(wp * 0.011) * 0.62 + tNoise(wp * 0.047 + 5.3) * 0.38;
        float m2 = tNoise(wp * 0.19 + 17.0);
        vec3 macroT = mix(vec3(0.8, 0.95, 0.78), vec3(1.16, 1.07, 0.78), smoothstep(0.32, 0.74, m1));
        macroT *= 0.9 + 0.2 * m2;
        grassC *= mix(vec3(1.0), macroT, macroAmt * (1.0 - vSplat.w));
        // crop fields: cells in world space, each with its own crop and furrow direction
        if (cropAmt > 0.0 && vSplat.z > 0.01) {
          vec2 cs = vec2(70.0, 55.0);
          vec2 cell = floor(wp / cs), inC = wp / cs - cell;
          float h = tHash(cell + 3.1);
          if (h < cropAmt) {
            int k = int(mod(floor(h * 97.0), 6.0));
            vec3 fc = fieldCols[k];
            float along = tHash(cell + 9.7) > 0.5 ? wp.x : wp.y;
            float rows = 0.5 + 0.5 * sin(along * 3.93);
            rows = mix(rows, 0.5, clamp(fwidth(along) * 0.9, 0.0, 1.0));
            fc *= 0.8 + 0.3 * rows;
            fc *= 0.88 + 0.24 * tNoise(wp * 0.08 + h * 40.0);
            fc *= 0.85 + 0.3 * dot(gA, vec3(0.3, 0.59, 0.11)) / max(0.05, dot(mix(gA, gB, 0.5), vec3(0.3, 0.59, 0.11)));
            float e = min(min(inC.x, 1.0 - inC.x) * cs.x, min(inC.y, 1.0 - inC.y) * cs.y);
            fc = mix(fc, farCol, vSplat.w);
            grassC = mix(grassC, fc, vSplat.z * smoothstep(1.2, 2.6, e));
          }
        }
        vec3 dirtC = texture2D(dirtMap, vMapUv * 1.3).rgb;
        vec3 rockC = texture2D(rockMap, vMapUv * 0.6).rgb;
        vec3 groundC = mix(grassC, dirtC, clamp(vSplat.y, 0.0, 1.0));
        groundC = mix(groundC, rockC, clamp(vSplat.x, 0.0, 1.0));
        diffuseColor.rgb *= groundC;
        // soaked ground: darker, a little less saturated
        float wl = dot(diffuseColor.rgb, vec3(0.3, 0.55, 0.15));
        diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(wl), diffuseColor.rgb, 0.85) * 0.7, wetAmt);
        // beach along the waterline: dry sand, a dark wet band where the waves reach, ripples of drift
        if (waterLvl > -1e5) {
          float hw = vWP.y - waterLvl + (tNoise(vWP.xz * 0.08) - 0.5) * 1.6;
          float beach = 1.0 - smoothstep(2.2, 3.6, hw);
          float grain = 0.88 + 0.24 * tNoise(vWP.xz * 1.7) + 0.06 * sin(vWP.x * 1.3 + vWP.z * 0.7 + tNoise(vWP.xz * 0.3) * 6.0);
          vec3 sand = vec3(0.84, 0.76, 0.58) * grain;
          sand = mix(sand, vec3(0.5, 0.45, 0.36) * grain, 1.0 - smoothstep(0.1, 0.9, hw));
          sand = mix(sand, vec3(0.92, 0.93, 0.9), smoothstep(0.05, 0.0, abs(hw - 0.12)) * 0.6);   // foam line
          diffuseColor.rgb = mix(diffuseColor.rgb, sand, beach);
        }`).replace(`#include <color_fragment>`,``)},o.customProgramCacheKey=()=>`terrain-splat2|`+s+`|`+(i.crops||0),o}function fb(e,t){e.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vSnowPos;`).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
vSnowPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        varying vec3 vSnowPos;
        float sHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float sNoise(vec2 p) {
          vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(mix(sHash(i), sHash(i + vec2(1, 0)), u.x), mix(sHash(i + vec2(0, 1)), sHash(i + vec2(1, 1)), u.x), u.y);
        }`).replace(`#include <map_fragment>`,`#include <map_fragment>
        float sn = sNoise(vSnowPos.xz * 0.35) * 0.55 + sNoise(vSnowPos.xz * 1.7 + 3.0) * 0.3 + sNoise(vSnowPos.xz * 6.0) * 0.15;
        ${t===`road`?`
        float u = vMapUv.x;
        float edge = max(smoothstep(0.1, 0.0, u), smoothstep(0.9, 1.0, u));
        float mid = 1.0 - smoothstep(0.0, 0.07, abs(u - 0.5));
        float between = 1.0 - smoothstep(0.0, 0.05, abs(abs(u - 0.5) - 0.25));
        float cover = clamp(edge * smoothstep(0.25, 0.55, sn + edge * 0.3) + (mid * 0.35 + between * 0.45) * smoothstep(0.45, 0.75, sn), 0.0, 1.0);`:`
        float cover = smoothstep(0.3, 0.6, sn) * 0.92;`}
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.9, 0.93, 0.98), cover);`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
        roughnessFactor = mix(roughnessFactor, 0.75, cover);`)},e.customProgramCacheKey=()=>`snow-`+t}function pb(e,t,n){e.color.multiplyScalar(n?.55:.62),e.roughness=.42,e.envMapIntensity=n?2.2:1.6,e.onBeforeCompile=e=>{e.uniforms.wetness={value:t},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vWetPos;`).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
vWetPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        uniform float wetness;
        varying vec3 vWetPos;
        float wHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float wNoise(vec2 p) {
          vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(mix(wHash(i), wHash(i + vec2(1, 0)), u.x), mix(wHash(i + vec2(0, 1)), wHash(i + vec2(1, 1)), u.x), u.y);
        }
        float puddle() {
          vec2 q = vWetPos.xz * 0.11;
          float n = wNoise(q) * 0.6 + wNoise(q * 2.7 + 4.0) * 0.3 + wNoise(q * 7.1 + 9.0) * 0.1;
          return smoothstep(0.56, 0.66, n) * wetness;
        }`).replace(`#include <map_fragment>`,`#include <map_fragment>
        float pud = puddle();
        diffuseColor.rgb *= mix(1.0, 0.55, pud);`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
        roughnessFactor = mix(roughnessFactor, 0.03, pud);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        normal = normalize(mix(normal, normalize(vNormal), pud * 0.9));`)},e.customProgramCacheKey=()=>`wet-road`}function mb(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new id;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=hb(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=hb(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function hb(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new _u(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var gb={value:0};function _b(e,t,n,r,i=7,a=null){let o=new U(...e),s=new U(...t),c=[],l=a?4:1;for(let e=0;e<=l;e++){let t=e/l,n=o.clone().lerp(s,t);a&&n.add(new U(...a).multiplyScalar(Math.sin(t*Math.PI)*.5+t*t*.5)),c.push(n)}let u=new Em(c),d=new gh(u,l*2,1,i,!1),f=d.attributes.position,p=d.attributes.uv,m=o.distanceTo(s),h=i+1;for(let e=0;e<f.count;e++){let t=Math.floor(e/h)/(l*2),i=u.getPoint(t),a=n+(r-n)*t;f.setXYZ(e,i.x+(f.getX(e)-i.x)*a,i.y+(f.getY(e)-i.y)*a,i.z+(f.getZ(e)-i.z)*a),p.setXY(e,p.getY(e)*Math.max(1,Math.round(n*6)),t*m/2)}return d.computeVertexNormals(),d}function vb(e,t,n,r,i,a={}){let o=[],s=[],c=[],l=[],u=[],d=new U(...t),f=new U(...n),p=new U(0,1,0);for(let t=0;t<r;t++){let t;do t=new U(e()*2-1,e()*2-1,e()*2-1);while(t.lengthSq()>1||t.lengthSq()<.01);let n=.45+.55*e()**.4;t.normalize().multiplyScalar(n);let r=new U(t.x*f.x,t.y*f.y,t.z*f.z).add(d),m=t.clone().normalize().clone().lerp(new U(e()-.5,e()-.5,e()-.5).normalize(),.55).normalize(),h=new U().crossVectors(m,Math.abs(m.y)>.9?new U(1,0,0):p).normalize(),g=new U().crossVectors(m,h).normalize(),_=e()*Math.PI*2,v=h.clone().multiplyScalar(Math.cos(_)).add(g.clone().multiplyScalar(Math.sin(_))),y=new U().crossVectors(m,v),b=i*(.75+e()*.5)/2,x=o.length/3;for(let[e,t]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let n=r.clone().addScaledVector(v,e*b).addScaledVector(y,t*b);o.push(n.x,n.y,n.z);let i=n.clone().sub(d);i.set(i.x/f.x,i.y/f.y+.15,i.z/f.z);let u=Math.min(1.2,i.length()),m=i.normalize().lerp(p,.2).normalize();s.push(m.x,m.y,m.z),c.push(e*.5+.5,t*.5+.5);let h=Math.max(.25,Math.min(1,.2+u*.75+i.y*.12))*(a.ao||1);l.push(h,h,h)}u.push(x,x+1,x+2,x,x+2,x+3)}return yb(o,s,c,l,u)}function yb(e,t,n,r,i){let a=new id;return a.setAttribute(`position`,new G(e,3)),a.setAttribute(`normal`,new G(t,3)),a.setAttribute(`uv`,new G(n,2)),a.setAttribute(`color`,new G(r,3)),a.setIndex(i),a}function bb(e,t,n,r,i=!0){let a=[],o=[],s=[],c=[],l=[],u=(e,t,n,r,i,u,d=!1)=>{let f=new U(Math.cos(n),0,Math.sin(n)),p=new U(-f.z,0,f.x),m=(t*.95+.8)*i,h=new U(0,e+.25,0).addScaledVector(f,-.15),g=h.clone().addScaledVector(f,t*.5).add(new U(0,r*t*.25,0)),_=h.clone().addScaledVector(f,t).add(new U(0,r*t,0)),v=f.clone().multiplyScalar(.55).add(new U(0,.8,0)).normalize(),y=a.length/3;if(d){for(let[e,t,n]of[[h,m*.22,0],[_,m*.45,1]])for(let r of[-1,1]){let i=e.clone().addScaledVector(p,r*t);a.push(i.x,i.y,i.z),o.push(v.x,v.y,v.z),s.push(n,r<0?.02:.98),c.push(u,u,u)}l.push(y,y+1,y+3,y,y+3,y+2);return}let b=[[h,m*.22,0,u*.7],[g,m*.5,.5,u*.9],[_,m*.42,1,u]];for(let[e,t,n,r]of b)for(let i of[-1,1]){let l=e.clone().addScaledVector(p,i*t);a.push(l.x,l.y,l.z),o.push(v.x,v.y,v.z),s.push(n,i<0?.02:.98),c.push(r,r,r)}l.push(y,y+1,y+3,y,y+3,y+2,y+2,y+3,y+5,y+2,y+5,y+4)};for(let a=0;a<r;a++){let o=a/r,s=t*(.14+o*.8),c=n*(1-o)**.95+.4,l=Math.max(5,Math.round(10-o*5)),d=.5+.5*o;for(let t=0;t<l;t++)u(s,c,t/l*Math.PI*2+e()*.6+a*.7,-.38-e()*.25,1,d+.08);let f=s+t*.4/r,p=c*.82;if(i)for(let t=0;t<l-2;t++)u(f,p,(t+.5)/(l-2)*Math.PI*2+e()*.5+a*.7,-.3-e()*.25,.9,d,!0)}let d=yb(a,o,s,c,l);return i?mb([d,vb(e,[0,t*.36,0],[n*.36,t*.26,n*.36],Math.round(r*1.2),1.4,{ao:.5})]):d}function xb(e,t,n){let r=[],i=[],a=[],o=[],s=[];for(let c=0;c<n;c++){let l=c%3==0,u=c/n*Math.PI*2+e()*.5,d=new U(Math.cos(u),0,Math.sin(u)),f=new U(-d.z,0,d.x),p=(l?4:5.8)+e()*1.4,m=l?2.4+e()*.8:.9+e()*.6,h=l?1.8:5.2+e()*1.6,g=r.length/3,_=(e()-.5)*.5;for(let e=0;e<=7;e++){let n=e/7,c=new U(...t).addScaledVector(d,n*p*(l?.8:1)).add(new U(0,m*Math.sin(n*Math.PI*.55)-n*n*h,0)),u=(n<.12?n/.12*.4:1.2*Math.sin(Math.min(1,(n-.12)/.88*1.1+.15)*Math.PI)+.08)*(l?.8:1),v=new U(0,1,0).addScaledVector(d,.25).normalize(),y=.45+n*.2;for(let e of[-1,1]){let t=c.clone().addScaledVector(f,e*u*Math.cos(_*n)).add(new U(0,-u*y+e*u*Math.sin(_*n)*.6,0));r.push(t.x,t.y,t.z),i.push(v.x,v.y,v.z),a.push(n,e<0?0:1);let s=l?1:.75+n*.2;o.push(s,s,s)}if(e<7){let t=g+e*2;s.push(t,t+1,t+3,t,t+3,t+2)}}}return yb(r,i,a,o,s)}function Sb(e,t,n,r=12,i=44,a=22){let o=new Em(e.map(e=>new U(...e))),s=o.computeFrenetFrames(a,!1),c=[],l=[],u=[],d=[],f=new U,p=new U;for(let e=0;e<=a;e++){let d=e/a;o.getPointAt(d,f);let m=s.normals[e],h=s.binormals[e],g=t+(n-t)*d;d>.8&&(g*=Math.max(0,1-((d-.8)/.2)**2)**.42);for(let e=0;e<=i;e++){let t=e/i*Math.PI*2,n=Math.cos(t*r),a=g*(1+.075*Math.sign(n)*Math.abs(n)**.6);p.copy(m).multiplyScalar(Math.cos(t)).addScaledVector(h,Math.sin(t)),c.push(f.x+p.x*a,f.y+p.y*a,f.z+p.z*a);let o=.72+.33*(n*.5+.5)+(d>.9?.08:0);l.push(o,o,o*.95),u.push(e/i,d)}}for(let e=0;e<a;e++)for(let t=0;t<i;t++){let n=e*(i+1)+t,r=n+i+1;d.push(n,r,n+1,r,r+1,n+1)}let m=new id;return m.setAttribute(`position`,new G(c,3)),m.setAttribute(`color`,new G(l,3)),m.setAttribute(`uv`,new G(u,2)),m.setIndex(d),m.computeVertexNormals(),m.toNonIndexed()}function Cb(){return mb([Sb([[0,-.3,0],[.02,1.8,0],[-.03,3.8,0],[0,5.6,0]],.42,.37,14,48,34),Sb([[.2,1.9,0],[.8,2,0],[1.2,2.45,0],[1.3,3.4,0],[1.28,4.15,0]],.27,.25),Sb([[-.2,2.8,.05],[-.75,2.9,.1],[-1.05,3.35,.12],[-1.1,4.45,.1]],.25,.23),Sb([[.03,3.6,.2],[.1,3.7,.65],[.13,4.05,.88],[.13,4.7,.9]],.2,.19,10,36,16)])}function wb(e=1){let t=new uh(1,3),n=t.attributes.position,r=t.attributes.uv;for(let t=0;t<n.count;t++){let i=n.getX(t),a=n.getY(t),o=n.getZ(t),s=.75+h3(i*1.3+e,o*1.3+a*.7,e,4)*.55;n.setXYZ(t,i*s*1.25,Math.max(-.25,a*s*.8),o*s),r.setXY(t,(Math.atan2(o,i)/Math.PI+1)*1.5,a*1.2)}return t.computeVertexNormals(),t.translate(0,.35,0),t}function Tb(e,t,n){return e.onBeforeCompile=e=>{e.uniforms.uWind=gb,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uWind;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        #ifdef USE_INSTANCING
          vec3 iw = (instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
        #else
          vec3 iw = vec3(0.0);
        #endif
        float sway = sin(uWind * 1.7 + iw.x * 0.11 + iw.z * 0.07) * 0.6 + sin(uWind * 3.1 + iw.z * 0.23 + position.y) * 0.4;
        transformed.xz += vec2(sway, sway * 0.6) * ${t.toFixed(3)} * max(0.0, position.y - 0.5);`),e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_begin>`,d1.normal_fragment_begin.replace(`normal *= faceDirection;`,``))},e.customProgramCacheKey=()=>n,e}function Eb(e,t=.85){let n=e.onBeforeCompile,r=e.customProgramCacheKey;return e.onBeforeCompile=(e,r)=>{n&&n(e,r),e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
      {
        vec3 wn = inverseTransformDirection(normal, viewMatrix);
        #ifdef USE_MAP
          vec2 sp = floor(vMapUv * 7.0);
        #else
          vec2 sp = vec2(0.0);
        #endif
        float h = fract(sin(dot(sp, vec2(12.9898, 78.233))) * 43758.5453);
        float patchy = smoothstep(0.25, 0.75, h);
        float cover = smoothstep(0.5, 0.95, abs(wn.y)) * patchy * ${t.toFixed(2)};
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.86, 0.9, 0.97), cover);
      }`)},e.customProgramCacheKey=()=>(r?r.call(e):``)+`|snow`+t,e}var e8=new Map;function t8(t,n,r,i=!1){let a=t+r+(i?`snow`:``);if(e8.has(a))return e8.get(a);let o=e(t.length*31+7),s=[],c=(e,t)=>Tb(new ng({map:m6(n,e),color:0xb0b0b0,alphaTest:.4,alphaToCoverage:r!==`low`,side:2,vertexColors:!0}),t===`grass`?.12:.025,`leaf`+t),l=e=>{let t=p6(n,e);return new eg({map:t.map,normalMap:t.normalMap,roughness:.95})},u=r===`low`?.55:r===`medium`?.75:1;switch(t){case`oak`:{let e=[_b([0,-.3,0],[.1,4.2,0],.38,.2,9)];for(let t=0;t<5;t++){let n=t/5*Math.PI*2+o();e.push(_b([.05,2.6+t*.3,0],[Math.cos(n)*2.2,4.6+o()*1.2,Math.sin(n)*2.2],.16,.05,6,[0,.6,0]))}s.push({geometry:mb(e),material:l(`oak`)});let t=[[0,5.6,0,2.6,2.2],[1.7,5,.6,1.8,1.5],[-1.5,5.2,-.9,1.9,1.6],[.4,4.8,-1.8,1.7,1.4],[-.6,4.7,1.7,1.7,1.4],[.2,6.9,.3,1.7,1.2]],n=Math.round(270*u);s.push({geometry:mb(t.map(([e,t,r,i,a],s)=>vb(o,[e,t,r],[i,a,i],Math.round(n*(s===0?.3:.14)),1.25))),material:c(`broad`,`oak`),tint:!0});break}case`poplar`:{let e=[_b([0,-.3,0],[0,12.5,0],.3,.06,8)];for(let t=0;t<7;t++){let n=t*2.4,r=2.2+t*1.25;e.push(_b([0,r,0],[Math.cos(n)*.9,r+2.6,Math.sin(n)*.9],.08,.03,5))}s.push({geometry:mb(e),material:l(`oak`)}),s.push({geometry:mb([vb(o,[0,7.4,0],[1.55,5.4,1.55],Math.round(200*u),1.15),vb(o,[0,7,0],[.9,4.6,.9],Math.round(60*u),1.3,{ao:.7})]),material:c(`broad`,`poplar`),tint:!0});break}case`pine`:case`fir`:{let e=t===`fir`?11:13;s.push({geometry:_b([0,-.3,0],[0,e*.9,0],.24,.035,7),material:l(`pine`)}),s.push({geometry:bb(o,e,t===`fir`?3.4:2.9,Math.round((t===`fir`?15:12)*(r===`low`?.6:r===`medium`?.8:1)),r===`high`),material:c(`needle`,t),tint:!0});break}case`palm`:{s.push({geometry:_b([0,-.3,0],[.9,8.2,0],.26,.19,8,[.6,0,0]),material:l(`palm`)}),s.push({geometry:xb(o,[1,8.3,0],r===`low`?14:24),material:c(`palm`,`palm`),tint:!0});let e=[];for(let t=0;t<5;t++){let n=t*1.3;e.push(new mh(.17,7,5).translate(1+Math.cos(n)*.24,7.95-t%2*.15,Math.sin(n)*.24))}e.push(new mm(.2,.25,.7,8).translate(.97,8.05,0)),s.push({geometry:mb(e),material:new eg({color:5982762,roughness:.8})});break}case`bush`:s.push({geometry:vb(o,[0,.9,0],[1.6,1,1.6],Math.round(40*u),1.2),material:c(`broad`,`bush`),tint:!0});break;case`shrub`:s.push({geometry:vb(o,[0,.6,0],[1.1,.6,1.1],Math.round(24*u),1),material:c(`dry`,`shrub`),tint:!0});break;case`cactus`:s.push({geometry:Cb(),material:new eg({color:6259778,roughness:.75,vertexColors:!0}),tint:!0});break;default:{let e=r8(n);s.push({geometry:wb(3),material:new eg({map:e.map,normalMap:e.normalMap,roughness:.92}),tint:!0})}}for(let e of s)e.geometry.userData.shared=!0,i&&Eb(e.material,t===`rock`?.75:.7);return e8.set(a,s),s}var n8=null,r8=e=>f6(e,n8||{id:`meadow`}),i8=100;function a8(t,n,r,i,a,o){if(i===`low`||r.city)return null;let s=new nl,c=e(n.seed*13+1),l=[],u=[],d=[],f=[];for(let e=0;e<3;e++){let t=e/3*Math.PI,n=Math.cos(t)*.4,r=Math.sin(t)*.4,i=l.length/3;l.push(-n,0,-r,n,0,r,n,.42,r,-n,.42,-r);for(let e=0;e<4;e++)u.push(0,1,0);d.push(0,0,1,0,1,1,0,1),f.push(i,i+1,i+2,i,i+2,i+3)}let p=new id;p.setAttribute(`position`,new G(l,3)),p.setAttribute(`normal`,new G(u,3)),p.setAttribute(`uv`,new G(d,2)),p.setIndex(f);let m=new ng({map:m6(null,`grass`),alphaTest:.4,alphaToCoverage:!0,side:2}),h=i===`high`?150:95;m.onBeforeCompile=e=>{e.uniforms.uWind=gb,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uWind;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        vec3 iw = (modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
        float fade = 1.0 - smoothstep(${(h*.6).toFixed(1)}, ${h.toFixed(1)}, distance(iw, cameraPosition));
        transformed *= fade;
        float sway = sin(uWind * 2.3 + iw.x * 0.35 + iw.z * 0.25) * 0.09 + sin(uWind * 4.1 + iw.z * 0.6) * 0.04;
        transformed.x += sway * uv.y; transformed.z += sway * 0.5 * uv.y;`)},m.customProgramCacheKey=()=>`grass`+h;let g=!!r.mesas,_=!!r.snow,v=r.tufts||(g?[0xb89a5a,0xa08850,0xc8ab6a]:_?[8022600,9074772,6970948]:r.grass),y=(i===`high`?24:11)*(g?.2:_?.12:1),b=[],x=new tc,S=new as,C=new dc,w=new U,T=new U,E={},D=new W;for(let e=0;e<t.length;e+=i8){let r=[],i=Math.round(i8*y);for(let s=0;s<i;s++){let i=e+c()*i8,s=c()<.5?-1:1;if(n.water&&s===n.water.side&&c()<.7)continue;let l=o*.6+c()**2.6*18,u=n.clampLateral(Math.round(i/t.step),s*(a+l));Math.abs(u)<a+.9||r.push({s:i,lat:u})}if(!r.length)continue;let l=new op(p,m,r.length);r.forEach((e,r)=>{t.toWorld(e.s,e.lat,E),T.set(E.x,n.height(e.s,e.lat)-.04,E.z),C.set(0,c()*Math.PI,0),S.setFromEuler(C);let i=.7+c()*.8;w.set(i,i*(.7+c()*.7),i),x.compose(T,S,w),l.setMatrixAt(r,x),D.set(v[Math.floor(c()*v.length)]).multiplyScalar(1.9+c()*.5),l.setColorAt(r,D)}),l.computeBoundingSphere(),l.receiveShadow=!0,l.userData.s=e+i8/2,b.push(l),s.add(l)}p.userData.shared=!1;let O=h+i8;return{group:s,update(e){for(let t of b)t.visible=Math.abs(t.userData.s-e)<O}}}var o8=512,s8=[0xa8482a,0xc46a3c,9650207,0xd38a52,0xb65a32,9058846,0xcf7d45];function c8(e,t){let n=Array.from({length:22},()=>.7+e()*.45);n=n.map((e,t)=>(e*2+n[(t+1)%22]+n[(t+22-1)%22])/4);let r=t?.9:.62,i=[[-.06,1.75,.12],[.06,1.38,.1],[.15,1.08,.05],[.17,1,.03],[.38,.98,.04],[.41,.9,.02],[.44,.88,.03],[.66,.86-(1-r)*.25,.04],[.69,.78-(1-r)*.3,.02],[.72,.76-(1-r)*.35,.03],[.96,r*.82,.04],[1,r*.8,.02]].map(([t,r,i])=>n.map((n,a)=>{let o=a/22*Math.PI*2,s=n*r*(1+(e()-.5)*i*2);return[Math.cos(o)*s,t+(e()-.5)*.012,Math.sin(o)*s]})),a=[],o=[],s=[],c=new W,l=(t,n)=>{if(t<.16)return c.setHex(0xc9946a).multiplyScalar(.9+e()*.15),c;let r=Math.floor(t*16+Math.sin(n*.7)*.6);return c.setHex(s8[(r%s8.length+s8.length)%s8.length]).multiplyScalar(.88+e()*.2),c},u=new U,d=new U,f=new U;for(let e=0;e<i.length-1;e++){let t=i[e],n=i[e+1];for(let e=0;e<22;e++){let r=(e+1)%22;u.set(n[r][0]-t[e][0],n[r][1]-t[e][1],n[r][2]-t[e][2]),d.set(n[e][0]-t[r][0],n[e][1]-t[r][1],n[e][2]-t[r][2]),f.crossVectors(d,u).normalize();let i=l((t[e][1]+n[r][1])/2,e);for(let c of[t[e],n[e],n[r],t[e],n[r],t[r]])a.push(...c),o.push(i.r,i.g,i.b),s.push(f.x,f.y,f.z)}}let p=i[i.length-1],m=[0,p.reduce((e,t)=>e+t[1],0)/22+.005,0];for(let e=0;e<22;e++){let t=(e+1)%22,n=c.setHex(0xb8693c);for(let r of[m,p[t],p[e]])a.push(...r),o.push(n.r,n.g,n.b),s.push(0,1,0)}let h=new id;return h.setAttribute(`position`,new G(a,3)),h.setAttribute(`color`,new G(o,3)),h.setAttribute(`normal`,new G(s,3)),h}function l8(e,t,n,r,i,a){let o=[c8(i,!0),c8(i,!1),c8(i,!0)],s=new eg({vertexColors:!0,roughness:.95,metalness:0}),c=[],l={},u={};for(let e=0;e<=t.length;e+=15)t.sample(e,l),c.push(l.x,l.z);let d=(e,t)=>{let n=1/0;for(let r=0;r<c.length;r+=2){let i=c[r]-e,a=c[r+1]-t;n=Math.min(n,i*i+a*a)}return Math.sqrt(n)},f=[[],[],[]],p=r===`low`?320:200;for(let e=60;e<t.length;e+=p*(.7+i()*.6)){let r=(i()<.5?-1:1)*(150+i()*220),a=(Math.abs(r)-150)/220,o=22+i()*30+a*25,s=30+i()*40+a*55;if(t.toWorld(e,r,u),d(u.x,u.z)<o*1.75+45||f.some(e=>e.some(e=>Math.hypot(e.x-u.x,e.z-u.z)<(e.R+o)*1.5)))continue;let c=n.height(e,r)-2;f[Math.floor(i()*3)].push({x:u.x,y:c,z:u.z,R:o,H:s,rot:i()*Math.PI*2})}let m=new tc,h=new as,g=new U,_=new U,v=new U(0,1,0);f.forEach((t,n)=>{if(!t.length)return;let i=new op(o[n],s,t.length);t.forEach((e,t)=>{m.compose(_.set(e.x,e.y,e.z),h.setFromAxisAngle(v,e.rot),g.set(e.R,e.H,e.R)),i.setMatrixAt(t,m)}),i.computeBoundingSphere(),i.receiveShadow=r===`high`,e.add(i)})}function u8(e,t,n){let r=new U(...e),i=new U(...t).clone().sub(r),a=i.length();i.normalize();let o=new U().crossVectors(i,Math.abs(i.y)>.9?new U(0,0,1):new U(0,1,0)).normalize(),s=new U().crossVectors(i,o).normalize(),c=new U(0,1,0),l=(e,t,n)=>{let r=t.clone().sub(e);return new mm(n,n,r.length(),6,1,!0).applyQuaternion(new as().setFromUnitVectors(c,r.normalize())).translate((e.x+t.x)/2,(e.y+t.y)/2,(e.z+t.z)/2)},u=n/2,d=[[u,u],[-u,u],[-u,-u],[u,-u]],f=(e,t)=>r.clone().addScaledVector(i,e).addScaledVector(o,t[0]).addScaledVector(s,t[1]),p=d.map(e=>l(f(0,e),f(a,e),.035)),m=Math.max(1,Math.round(a/n));for(let e=0;e<4;e++){let t=d[e],n=d[(e+1)%4];for(let e=0;e<m;e++){let r=e/m*a,i=(e+1)/m*a;p.push(e%2?l(f(r,t),f(i,n),.016):l(f(r,n),f(i,t),.016))}}return p}function d8(e,t){let n=e.index?e.toNonIndexed():e,r=new W(t),i=n.attributes.position.count,a=new Float32Array(i*3);for(let e=0;e<i;e++)a[e*3]=r.r,a[e*3+1]=r.g,a[e*3+2]=r.b;return n.setAttribute(`color`,new _u(a,3)),n.attributes.uv&&n.deleteAttribute(`uv`),n}var f8=(e,t,n,r,i=1,a=1,o=1,s=0,c=0)=>(e.scale(i,a,o),s&&e.rotateX(s),c&&e.rotateZ(c),e.translate(t,n,r),e);function p8(){let e=new dm(8,6,6).translate(0,2.5,0),t=e.attributes.uv;for(let e=0;e<6;e++)for(let n=0;n<4;n++){let r=e*4+n,i=t.getX(r),a=t.getY(r);e<2?t.setXY(r,(8+i*6)/16,a):e<4?t.setXY(r,.9375,.5):t.setXY(r,i*8/16,a)}let n=5.5,r=new id,i=[],a=[];for(let e of[3,-3]){let t=e>0?[[-4,n],[4,n],[0,8.5]]:[[4,n],[-4,n],[0,8.5]];for(let[r,o]of t)i.push(r,o,e),a.push((14.5+r/8)/16,.5+(o-n)/18)}r.setAttribute(`position`,new G(i,3)),r.setAttribute(`uv`,new G(a,2)),r.computeVertexNormals();let o=mb([e.toNonIndexed(),r]),s=Math.atan2(3,4),c=Math.hypot(3,4)+.55,l=e=>{let t=new dm(c,.16,6.8),n=t.attributes.uv;for(let e=0;e<n.count;e++)n.setXY(e,n.getX(e)*c/3,n.getY(e)*6.8/3);return t.translate(-e*c/2,0,0).rotateZ(e*s).translate(0,8.6,0),t.toNonIndexed()},u=new mm(.16,.16,6.8,8).rotateX(Math.PI/2).translate(0,8.62,0).toNonIndexed(),d=new dm(.7,2.2,.7).translate(2,7.9,1).toNonIndexed(),f=new dm(.9,.12,.9).translate(2,9.05,1).toNonIndexed();return{body:o,roof:mb([l(1),l(-1),u,d,f])}}function m8(r,i,a,o,s,c,l=r.length){let u=new nl,d=e(a.seed*7+3),f=r.halfWidth,p=i.treeDensity*(c===`low`?.45:c===`medium`?.75:1),m=c===`high`,h={},g={};Math.ceil(r.length/o8);let _=c===`high`;n8=i,e8.forEach((e,t)=>{t.startsWith(`rock`)&&e8.delete(t)});let v=[...new Set(i.trees)],y=Object.fromEntries(v.map(e=>[e,t8(e,s,c,!!i.snowTrees)])),b={},x=(e,t,n,r,i,a,o=!1)=>{let s=Math.floor(t/o8),c=e+`:`+s+(o?`:ns`:``);(b[c]||(b[c]={kind:e,items:[],noShadow:o})).items.push({s:t,lat:n,scale:r,rot:i,tint:a})};for(let e=20;e<r.length;e+=6/p)for(let o of[-1,1]){if(a.water&&o===a.water.side&&d()>.15)continue;let s=h3(e*.01,o*10,a.seed+5,2);if(d()>s*1.6)continue;let c=d()<.5?t(d,8.5,30):t(d,30,160),l=a.clampLateral(Math.round(e/r.step),o*(f+rb+c));Math.abs(l)<f+8||x(n(d,i.trees),e+t(d,-2,2),l,t(d,.75,1.35),d()*Math.PI*2,t(d,.85,1.15))}if((i.id===`forest`||i.id===`snow`)&&c===`high`){let e=i.trees.filter(e=>e===`pine`||e===`fir`);for(let i=20;i<r.length;i+=7/p)for(let o of[-1,1]){if(h3(i*.006,o*7+3,a.seed+11,2)<.42||d()>.75)continue;let s=10+d()**.9*42,c=a.clampLateral(Math.round(i/r.step),o*(f+rb+s));Math.abs(c)<f+9||x(n(d,e),i+t(d,-1.5,1.5),c,t(d,.8,1.4),d()*Math.PI*2,t(d,.8,1.1),!0)}}i.rocks>0&&!v.includes(`rock`)&&(y.rock=t8(`rock`,s,c,!!i.snowTrees));for(let e=30;e<r.length;e+=40){if(d()>i.rocks)continue;let n=d()<.5?-1:1,o=a.clampLateral(Math.round(e/r.step),n*(f+rb+t(d,7,60)));Math.abs(o)<f+8||x(`rock`,e,o,t(d,.6,2.2),d()*6,t(d,.8,1.1))}let S=new tc,C=new as,w=new dc,T=new U,E=new U,D=new W;for(let e in b){let{kind:t,items:n,noShadow:i}=b[e];for(let e of y[t]){let o=new op(e.geometry,e.material,n.length);n.forEach((n,i)=>{r.toWorld(n.s,n.lat,h);let s=a.height(n.s,n.lat);w.set(0,n.rot,0),C.setFromEuler(w),T.setScalar(n.scale),E.set(h.x,s-.15,h.z),t===`rock`&&T.set(n.scale,n.scale*(.6+n.rot%1*.5),n.scale*(.8+n.rot*7%1*.4)),S.compose(E,C,T),o.setMatrixAt(i,S),e.tint&&o.setColorAt(i,D.setRGB(n.tint*(.92+n.rot*3%1*.1),n.tint,n.tint*(.9+n.rot*5%1*.15)))}),o.computeBoundingSphere(),o.castShadow=_&&!i,o.receiveShadow=t===`rock`,u.add(o)}}if(i.houses>0){let{body:e,roof:o}=p8(),c=[0,1].map(e=>new eg({map:_6(s,e),roughness:.9})),l=i.night?[0,1].map(e=>new eg({map:_6(s,e),roughness:.9,emissiveMap:_6(s,0,!0),emissive:0xffffff,emissiveIntensity:1.4})):null,p=new eg({map:v6(s),roughness:.8,flatShading:!0}),_=[];for(let e=120;e<r.length-100;e+=t(d,90,260)){if(d()>i.houses)continue;let n=a.water&&d()<.85?-a.water.side:d()<.5?-1:1,o=d()<.3?3:1;for(let i=0;i<o;i++){let o=e+i*16,s=a.clampLateral(Math.round(o/r.step),n*(f+rb+t(d,14,45)));Math.abs(s)<f+12||_.push({s:o,lat:s,side:n})}}if(_.length){_.forEach(e=>{e.lit=!!l&&d()<.75,e.variant=+(d()<.35)});let i=new op(o,p,_.length),s=[0xf2e8d5,0xe8d8b8,0xf5f5f0,0xd9c7a7,0xc9d6df,0xf0d8c8],f=[0xa33a2a,8010282,4868690,9062954],v=new Map;_.forEach((e,o)=>{r.toWorld(e.s,e.lat,h),r.sample(e.s,g);let u=a.height(e.s,e.lat);w.set(0,-g.heading+(e.side>0?Math.PI/2:-Math.PI/2),0),C.setFromEuler(w),T.set(t(d,.85,1.15),t(d,.92,1.1),t(d,.85,1.1)),E.set(h.x,u,h.z);let p=new tc().compose(E,C,T);i.setMatrixAt(o,p),i.setColorAt(o,D.set(n(d,f)));let m=e.variant+(e.lit?`l`:`d`);v.has(m)||v.set(m,{mat:(e.lit?l:c)[e.variant],list:[]}),v.get(m).list.push({m:p,c:e.variant?n(d,[0xf5f2ea,0xf0e8d8]):n(d,s)})});let y=[i];for(let{mat:t,list:n}of v.values()){let r=new op(e,t,n.length);n.forEach((e,t)=>{r.setMatrixAt(t,e.m),r.setColorAt(t,D.set(e.c))}),y.push(r)}for(let e of y)e&&(e.computeBoundingSphere(),e.castShadow=m,e.receiveShadow=!0,u.add(e))}}let O=new eg({color:0xc9ced6,metalness:.75,roughness:.35,side:2}),k=new dm(.12,.9,.12);k.translate(0,.45,0);let A=[];for(let e of o.segments){let t=[],n=[],i=e.side*(f+1.4),a=0;for(let o=e.s0;o<=e.s1;o+=2){r.toWorld(o,i,h);let s=r.sample(o,g).y;if(t.push(h.x,s+.82,h.z,h.x-Math.cos(g.heading)*e.side*.08,s+.66,h.z-Math.sin(g.heading)*e.side*.08,h.x,s+.5,h.z),a>0){let e=(a-1)*3,t=a*3;n.push(e,t,e+1,e+1,t,t+1,e+1,t+1,e+2,e+2,t+1,t+2)}Math.round(o)%4==0&&A.push({x:h.x,y:s,z:h.z}),a++}if(a<2)continue;let o=new id;o.setAttribute(`position`,new G(t,3)),o.setIndex(n),o.computeVertexNormals();let s=new K(o,O);s.castShadow=m,u.add(s)}if(A.length){let e=new op(k,new ng({color:9080726}),A.length);A.forEach((t,n)=>{S.makeTranslation(t.x,t.y,t.z),e.setMatrixAt(n,S)}),e.computeBoundingSphere(),u.add(e)}let j=[],M=new ng({color:8018490}),N=[],P=[];for(let e=60;e<r.length-40;){let n=t(d,60,220);if(d()<i.fences){let t=d()<.5?-1:1;if(!(a.water&&t===a.water.side)){let i=t*(f+rb+4.5),o=[],s=[],c=0;for(let t=e;t<Math.min(r.length,e+n);t+=3){let e=a.clampLateral(Math.round(t/r.step),i);r.toWorld(t,e,h);let n=a.height(t,e);if(N.push({x:h.x,y:n,z:h.z}),o.push(h.x,n+1.05,h.z,h.x,n+.95,h.z,h.x,n+.6,h.z,h.x,n+.5,h.z),c>0){let e=(c-1)*4,t=c*4;s.push(e,t,e+1,e+1,t,t+1,e+2,t+2,e+3,e+3,t+2,t+3)}c++}if(c>1){let e=new id;e.setAttribute(`position`,new G(o,3)),e.setIndex(s),e.computeVertexNormals(),P.push(e)}}}e+=n+t(d,40,200)}if(P.length){let e=new K(mb(P),new ng({color:9071176,side:2}));u.add(e)}for(let e=50;e<r.length;e+=50)for(let t of[-1,1]){let n=t*(f+.9);r.toWorld(e,n,h),j.push({x:h.x,y:r.sample(e,g).y,z:h.z,side:t})}let F=mb([d8(f8(new dm(.12,1,.12),0,.5,0),0xf5f5f5),d8(f8(new dm(.13,.2,.13),0,.85,0),1118481)]);if([...N.map(e=>({...e,fence:!0})),...j].length){let e=new op(new mm(.07,.08,1.2,5).translate(0,.6,0),M,N.length||1);N.forEach((t,n)=>{S.makeTranslation(t.x,t.y,t.z),e.setMatrixAt(n,S)}),e.count=N.length,e.computeBoundingSphere();let t=new op(F,new ng({vertexColors:!0}),j.length);j.forEach((e,n)=>{S.makeTranslation(e.x,e.y,e.z),t.setMatrixAt(n,S)}),t.computeBoundingSphere(),u.add(e,t)}if(i.poles>0){let e=d()<.5?-1:1,t=mb([d8(f8(new mm(.12,.16,8,6),0,4,0),5915954),d8(f8(new dm(1.6,.12,.12),0,7.4,0),5915954)]),n=[],o=[],s=null;for(let t=40;t<r.length;t+=45){if(h3(t*.004,3,a.seed,2)>i.poles+.25){s=null;continue}let c=a.clampLateral(Math.round(t/r.step),e*(f+rb+7));r.toWorld(t,c,h);let l=a.height(t,c);r.sample(t,g),n.push({x:h.x,y:l,z:h.z,h:g.heading});let u=[-.7,.7].map(e=>({x:h.x+Math.cos(g.heading)*e,y:l+7.5,z:h.z+Math.sin(g.heading)*e}));if(s)for(let e=0;e<2;e++){let t=s[e],n=u[e];for(let e=0;e<6;e++){let r=e/6,i=(e+1)/6,a=e=>-Math.sin(e*Math.PI)*.8;o.push(t.x+(n.x-t.x)*r,t.y+(n.y-t.y)*r+a(r),t.z+(n.z-t.z)*r,t.x+(n.x-t.x)*i,t.y+(n.y-t.y)*i+a(i),t.z+(n.z-t.z)*i)}}s=u}if(n.length){let e=new op(t,new ng({vertexColors:!0}),n.length);n.forEach((t,n)=>{w.set(0,-t.h,0),C.setFromEuler(w),S.compose(E.set(t.x,t.y,t.z),C,T.setScalar(1)),e.setMatrixAt(n,S)}),e.computeBoundingSphere(),e.castShadow=m,u.add(e);let r=new id;r.setAttribute(`position`,new G(o,3)),u.add(new Tp(r,new pp({color:2236962,transparent:!0,opacity:.6})))}}let I={1:new uf({map:w6(s,1)}),"-1":new uf({map:w6(s,-1)})},L=new mm(.05,.05,1.6,6);L.translate(0,.8,0);let ee=new fh(1.1,1.1);ee.translate(0,2,0);let R=new ng({color:0x999999});for(let e of o.signs){let t=e.side*(f+2.4);r.toWorld(e.s,t,h),r.sample(e.s,g);let n=new nl;n.position.set(h.x,g.y,h.z),n.rotation.y=-g.heading;let i=new K(ee,I[String(e.dir)]);i.rotation.y=0,n.add(new K(L,R),i),u.add(n)}let te=(e,t,n)=>{r.sample(e,g);let i=new nl,a=r.toWorld(e,0,{});i.position.set(a.x,g.y,a.z),i.rotation.y=-g.heading;let o=new eg({color:3159100,metalness:.6,roughness:.4}),c=f+1.2,l=[];for(let e of[-1,1])l.push(...u8([e*c,.25,0],[e*c,7.6,0],.5)),l.push(new dm(1.1,.25,1.1).translate(e*c,.125,0));l.push(...u8([-c-.25,7.85,0],[c+.25,7.85,0],.5));let d=new K(mb(l),new eg({color:0xc9ced6,metalness:.85,roughness:.32}));d.castShadow=!0,i.add(d);let p=new K(new dm(f*2+1.2,1.6,.12),[o,o,o,o,new uf({map:C6(s,t,n)}),new uf({map:C6(s,t,n)})]);p.position.set(0,6.6,0),p.castShadow=!0,i.add(p),u.add(i)};if(i.mesas&&l8(u,r,a,c,d,l),i.city&&h8(u,r,a,i,s,c,d,l),i.gantries){let e=[[`Nordhafen`,`12`],[`Altstadt`,`5`],[`Flughafen`,`21`],[`Bergheim`,`34`],[`Südring`,`8`],[`Messe`,`3`],[`Kesseltal`,`46`],[`Weststadt`,`9`]],t=new eg({color:9080984,metalness:.7,roughness:.4}),n=0;for(let i=420;i<l-200;i+=700+d()*300){r.sample(i,g);let a=new nl,o=r.toWorld(i,0,{});a.position.set(o.x,g.y,o.z),a.rotation.y=-g.heading;for(let e of[-1,1]){let n=new K(new dm(.35,7.4,.35),t);n.position.set(e*(f+1.6),3.7,0),a.add(n)}let c=new K(new dm(f*2+3.6,.3,.3),t);c.position.set(0,7.2,0),a.add(c);let l=nb(s,[e[n%e.length],e[(n+3)%e.length]]);n++;let d=new uf({map:l}),p=new eg({color:0x9aa0a8,metalness:.5,roughness:.5}),h=new K(new dm(6.4,3.2,.12),[p,p,p,p,d,p]);h.position.set(f*.45,6,.2),h.castShadow=m,a.add(h),u.add(a)}}te(34,`ROAD RAGE`,`#c81d25`),te(l,`ZIEL`,`#1d5fc8`);let ne=a8(r,a,i,c,f,rb);return ne&&u.add(ne.group),{group:u,update(e){ne&&ne.update(e)}}}function h8(t,n,r,i,a,o,s,c){let l=n.halfWidth,u=[];for(let e of[12,18,24])for(let t of[12,21,30,42])u.push({w:e,h:t,d:14});u.push({w:18,h:60,d:16,tower:!0},{w:24,h:57,d:18,tower:!0});let d=(e,t,n,r,i=24,a=[.01,.99])=>{let o=new dm(e,t,n).translate(0,r+t/2,0),s=o.attributes.uv,c=[[n,t],[n,t],[0,0],[0,0],[e,t],[e,t]];for(let e=0;e<6;e++)for(let t=0;t<4;t++){let n=e*4+t,[r,o]=c[e];r?s.setXY(n,s.getX(n)*r/24,s.getY(n)*o/i):s.setXY(n,a[0],a[1])}return o},f=u.map(({w:e,h:t,d:n})=>d(e,t,n,-2)),p=u.map(({w:e,d:t})=>d(e+.3,6,t+.3,-1,6)),m=(e,t)=>{let n=new W(t),r=e.attributes.position.count,i=new Float32Array(r*3);for(let e=0;e<r;e++)n.toArray(i,e*3);return e.setAttribute(`color`,new _u(i,3)),e.index?e.toNonIndexed():e},h=u.map(({w:e,d:t})=>{let n=[],r=Math.round(e/6);for(let i=0;i<r;i++)for(let a of[-1,1]){let o=-e/2+(i+.5)*(e/r)-.6;(i*7+(a>0?3:0)+e)%3!=0&&(n.push(m(new dm(e/r-2.2,.06,1.5).rotateX(a*.38).translate(o,3.05,a*(t/2+.15+.68)),0xffffff)),n.push(m(new dm(e/r-2.2,.32,.04).translate(o,2.66,a*(t/2+.15+1.38)),0xdddddd)))}return n.length?mb(n):null}),g=u.map(({w:t,h:n,d:r,tower:i},a)=>{let o=n-2,s=[],c=9407880,l=5592922;s.push(m(new dm(t,.9,.3).translate(0,o+.45,r/2-.15),c),m(new dm(t,.9,.3).translate(0,o+.45,-r/2+.15),c)),s.push(m(new dm(.3,.9,r).translate(t/2-.15,o+.45,0),c),m(new dm(.3,.9,r).translate(-t/2+.15,o+.45,0),c));let u=e(a*97+5);for(let e=0;e<2+Math.floor(u()*3);e++)s.push(m(new dm(1.6,1.1,2.2).translate((u()-.5)*(t-4),o+.55,(u()-.5)*(r-4)),0xb7b9bb));if(i)s.push(m(new dm(t*.55,3.5,r*.55).translate(0,o+1.75,0),l)),s.push(m(new mm(.12,.2,9,6).translate(t*.15,o+3.5+4.5,0),0xc8c8c8));else if(u()<.5){s.push(m(new mm(1.3,1.3,2.6,12).translate(t*.22,o+2.6,-r*.15),8018490));for(let[e,n]of[[-.8,-.8],[.8,-.8],[-.8,.8],[.8,.8]])s.push(m(new dm(.12,1.3,.12).translate(t*.22+e,o+.65,-r*.15+n),l))}return mb(s)}),_=!!i.night,v=Array.from({length:4},(e,t)=>new eg({map:E6(a,!1,t),roughness:t===2?.18:.78,metalness:t===2?.55:.04,emissiveMap:_?E6(a,!0,t):null,emissive:_?0xffffff:0,emissiveIntensity:_?1.05:0})),y=Array.from({length:3},(e,t)=>new eg({map:tb(a,!1,t),roughness:.6,metalness:.05,emissiveMap:_?tb(a,!0,t):null,emissive:_?0xffffff:0,emissiveIntensity:_?.85:0})),b=new eg({vertexColors:!0,roughness:.8,metalness:.1}),x=u.map(()=>[]),S={},C={};for(let e of[-1,1]){let t=60+s()*30;for(;t<c+150;){let i=s()<.1?u.length-1-Math.floor(s()*2):Math.floor(s()*(u.length-2)),{w:a,d:o}=u[i],c=e*(l+rb+5+o/2+s()*5),d=r.clampLateral(Math.round(t/n.step),c),f=u[i].h,p=u[i].tower?s()<.75?2:3:f>=42&&s()<.4?2:[0,0,1,1,1,3,3,2][Math.floor(s()*8)];Math.abs(d-c)<.5&&!(t>10&&t<60)&&x[i].push({s:t+a/2,lat:c,side:e,style:p}),t+=a+3+s()*9}}let w=[[0xffffff,0xe6dccb,0xd4dbe2,0xf0e2d2,0xc9c4bd,0xe0e6ea],[0xffffff,0xe8d8d0,0xd8c8c0,0xf2e6dc],[0xffffff,0xdde8f0,0xe8f0ea,0xd0d8e8],[0xffffff,0xf0e8d8,0xe0e4e8,0xf4dcc8]],T=[0xc0392b,2060106,2056104,0xe0a020,8207512,3815994,0xd35400,2914939];new tc;let E=new as,D=new dc,O=new U(1,1,1),k=new U,A=new W,j=(e,n,r,i)=>{let a=new op(e,n,r.length);return r.forEach((e,t)=>{a.setMatrixAt(t,e.m),i&&a.setColorAt(t,A.set(i(e)))}),a.computeBoundingSphere(),a.castShadow=o===`high`,a.receiveShadow=!0,t.add(a),a};x.forEach((e,t)=>{if(e.length){for(let t of e)n.toWorld(t.s,t.lat,S),n.sample(t.s,C),k.set(S.x,r.height(t.s,t.lat),S.z),D.set(0,-C.heading+(t.side>0?Math.PI:0),0),E.setFromEuler(D),t.m=new tc().compose(k,E,O),t.tint=w[t.style][Math.floor(s()*w[t.style].length)],t.awning=T[Math.floor(s()*T.length)],t.shops=Math.floor(s()*3);for(let n=0;n<4;n++){let r=e.filter(e=>e.style===n);r.length&&j(f[t],v[n],r,e=>e.tint)}for(let n=0;n<3;n++){let r=e.filter(e=>e.shops===n);r.length&&j(p[t],y[n],r)}h[t]&&(j(h[t],b,e,e=>e.awning).castShadow=!1),o!==`low`&&(j(g[t],b,e,()=>0xffffff).castShadow=!1)}}),g8(t,n,r,a,c)}function g8(e,t,n,r,i){let a=t.halfWidth,o=.13,s=a+.2,c=.3,l=a+rb+6.5,u=[s+c,s+c+1.6,a+rb+1.5,a+rb+4,l],d={p:[],uv:[],i:[]},f={p:[],uv:[],i:[]},p={},m=Math.min(t.length,i+200);for(let e of[-1,1]){let r=d.p.length/3,i=f.p.length/3,a=0;for(let r=0;r<=m;r+=3,a++){let i=Math.round(r/t.step),a=t.heightAt(r);for(let[n,i]of[[s,a-.02],[s,a+o],[s+c,a+o]])t.toWorld(r,e*n,p),f.p.push(p.x,i,p.z),f.uv.push(n,r);for(let s of u){let c=Math.abs(n.clampLateral(i,e*s));t.toWorld(r,e*c,p);let l=Math.max(a,n.height(r,e*c))+o;d.p.push(p.x,s===u[0]?a+o:l,p.z),d.uv.push(c/2,r/2)}}let l=(t,n,r)=>{for(let i=0;i<a-1;i++)for(let a=0;a<r-1;a++){let o=n+i*r+a,s=o+r;e>0?t.i.push(o,s,o+1,o+1,s,s+1):t.i.push(o,o+1,s,o+1,s+1,s)}};l(f,i,3),l(d,r,u.length)}let h=(t,n)=>{let r=new id;r.setAttribute(`position`,new G(t.p,3)),r.setAttribute(`uv`,new G(t.uv,2)),r.setIndex(t.i),r.computeVertexNormals();let i=new K(r,n);return i.receiveShadow=!0,i.frustumCulled=!1,e.add(i),i},g=[],_=[],v=[],y={},b=[];for(let e=180;e<m-60;e+=260+e*7919%140){b.push({s:e-.6,side:1},{s:e+4.6,side:-1});for(let n=-a+.35;n+.5<=a-.3;n+=1){let r=g.length/3;for(let i=0;i<=4;i++){let o=e+i;t.sample(o,y);for(let e of[n,n+.5])t.toWorld(o,e,p),g.push(p.x,y.y+.012,p.z),_.push((e+a)/4,o/4);if(i<4){let e=r+i*2;v.push(e,e+2,e+1,e+1,e+2,e+3)}}}}if(g.length){let t=new id;t.setAttribute(`position`,new G(g,3)),t.setAttribute(`uv`,new G(_,2)),t.setIndex(v),t.computeVertexNormals();let n=new K(t,new eg({color:0xdcdad2,map:x6(r),alphaTest:.5,roughness:.55,side:2,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}));n.receiveShadow=!0,n.frustumCulled=!1,e.add(n)}if(b.length){let n=new mm(.04,.04,2.6,8).translate(0,1.3,0),i=new fh(.62,.62).translate(0,2.35,.05),s=new fh(.62,.62).rotateY(Math.PI).translate(0,2.35,.045),c=new op(n,new eg({color:0x9aa0a6,metalness:.6,roughness:.45}),b.length),l=new op(i,new eg({map:S6(r),roughness:.5}),b.length),u=new op(s,new eg({color:9080466,metalness:.5,roughness:.5}),b.length),d=new tc,f=new as,m=new dc,h=new U(1,1,1),g=new U;b.forEach((e,n)=>{let r=e.side*(a+.75);t.toWorld(e.s,r,p),t.sample(e.s,y),g.set(p.x,y.y+o,p.z),m.set(0,-y.heading+(e.side>0?0:Math.PI),0),f.setFromEuler(m),d.compose(g,f,h),c.setMatrixAt(n,d),l.setMatrixAt(n,d),u.setMatrixAt(n,d)});for(let t of[c,l,u])t.castShadow=!0,t.frustumCulled=!1,e.add(t)}h(d,new eg({map:b6(r),roughness:.85,metalness:0,side:2,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})),h(f,new eg({color:0xb4b2ac,roughness:.7,metalness:0,side:2}))}var _8=new U;function v8(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;_8.copy(t),_8[r]=0,_8.normalize();let l=.5*o/(o+s),u=1-_8.angleTo(e)/c;return Math.sign(_8[n])===1?u*l:s/(o+s)+l+l*(1-u)}var y8=class e extends dm{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new U,c=new U,l=new U(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new U,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=v8(m,c,`z`,`y`,i,n),f[a+1]=1-v8(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-v8(m,c,`z`,`y`,i,n),f[a+1]=1-v8(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-v8(m,c,`x`,`z`,i,e),f[a+1]=v8(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-v8(m,c,`x`,`z`,i,e),f[a+1]=1-v8(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-v8(m,c,`x`,`y`,i,e),f[a+1]=1-v8(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=v8(m,c,`x`,`y`,i,e),f[a+1]=1-v8(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};function b8(e,{segments:t=24,steps:n=4,capStart:r=!0,capEnd:i=!0}={}){let a=S8(e,n),o=t+1,s=[],c=[],l=[],u=0,d=[0];for(let e=1;e<a.length;e++)u+=Math.abs(a[e].z-a[e-1].z),d.push(u);for(let e=0;e<a.length;e++){let n=a[e];for(let r=0;r<=t;r++){let[i,a]=x8(r/t*Math.PI*2,n);s.push(i,a,n.z),c.push(r/t,u?d[e]/u:0)}}for(let e=0;e<a.length-1;e++)for(let n=0;n<t;n++){let t=e*o+n,r=t+o;l.push(t,t+1,r,t+1,r+1,r)}let f=[];r&&f.push([0,1]),i&&f.push([a.length-1,-1]);for(let[e,n]of f){let r=a[e],i=s.length/3;s.push(r.cx||0,r.cy||0,r.z),c.push(.5,e===0?0:1);for(let r=0;r<t;r++){let t=e*o+r;n>0?l.push(i,t+1,t):l.push(i,t,t+1)}}let p=new id;return p.setAttribute(`position`,new G(s,3)),p.setAttribute(`uv`,new G(c,2)),p.setIndex(l),p.computeVertexNormals(),C8(p,a.length,o),p}function x8(e,t){let n=t.n||2.5,r=Math.cos(e),i=Math.sin(e),a=Math.sign(r)*Math.abs(r)**(2/n)*t.w+(t.cx||0),o=i>=0?t.top:t.bot;return[a,Math.sign(i)*Math.abs(i)**(2/n)*o+(t.cy||0)]}function S8(e,t){if(e.length<2||t<=1)return e.map(e=>({...e}));let n=[`z`,`w`,`top`,`bot`,`cy`,`cx`,`n`],r=(e,t)=>e[t]==null?t===`n`?2.5:0:e[t],i=[];for(let a=0;a<e.length-1;a++){let o=e[Math.max(0,a-1)],s=e[a],c=e[a+1],l=e[Math.min(e.length-1,a+2)];for(let e=0;e<t;e++){let a=e/t,u=a*a,d=u*a,f={};for(let e of n){let t=r(o,e),n=r(s,e),i=r(c,e),p=r(l,e);f[e]=.5*(2*n+(-t+i)*a+(2*t-5*n+4*i-p)*u+(-t+3*n-3*i+p)*d)}f.w=Math.max(.001,f.w),f.top=Math.max(.001,f.top),f.bot=Math.max(.001,f.bot),i.push(f)}}return i.push({...e[e.length-1]}),i}function C8(e,t,n){let r=e.attributes.normal,i=new U,a=new U;for(let e=0;e<t;e++){let t=e*n,o=t+n-1;i.fromBufferAttribute(r,t),a.fromBufferAttribute(r,o),i.add(a).normalize(),r.setXYZ(t,i.x,i.y,i.z),r.setXYZ(o,i.x,i.y,i.z)}}function w8(e,t=24){return new dh(e.map(([e,t])=>new H(e,t)),t)}var T8=.31,E8=-.7,ex=.72;function tx(e){let t=e.index?e.toNonIndexed():e;for(let e of Object.keys(t.attributes))[`position`,`normal`,`uv`].includes(e)||t.deleteAttribute(e);return t.attributes.uv||t.setAttribute(`uv`,new G(new Float32Array(t.attributes.position.count*2),2)),t}function J(e,t){let n=tx(e),r=new W(t),i=n.attributes.position.count,a=new Float32Array(i*3);for(let e=0;e<i;e++)a[e*3]=r.r,a[e*3+1]=r.g,a[e*3+2]=r.b;return n.setAttribute(`color`,new _u(a,3)),n}function nx(e,t){let n=tx(e),r=n.attributes.position,i=r.count,a=new Float32Array(i*3),o=new W;for(let e=0;e<i;e++)o.set(t(r.getX(e),r.getY(e),r.getZ(e))),a[e*3]=o.r,a[e*3+1]=o.g,a[e*3+2]=o.b;return n.setAttribute(`color`,new _u(a,3)),n}var rx=(e,t,n,r)=>(e.translate(t,n,r),e),ix=new U(0,1,0);function ax(e,t,n,r=n,i=12){let a=new U(...e),o=new U(...t),s=a.distanceTo(o),c=new mm(r,n,s,i,1);return c.translate(0,s/2,0),c.applyQuaternion(new as().setFromUnitVectors(ix,o.clone().sub(a).normalize())),c.translate(a.x,a.y,a.z),c}function ox(e,t,n,r=12){let i=new U(...e),a=new U(...t),o=i.distanceTo(a),s=new fm(n,o,6,r);return s.translate(0,o/2,0),s.applyQuaternion(new as().setFromUnitVectors(ix,a.clone().sub(i).normalize())),s.translate(i.x,i.y,i.z),s}function sx(e,t,n,r){let i=new U(...e),a=new U(...t),o=new dm(n,r,i.distanceTo(a)),s=a.clone().sub(i).normalize();o.applyQuaternion(new as().setFromUnitVectors(new U(0,0,1),s));let c=i.clone().add(a).multiplyScalar(.5);return o.translate(c.x,c.y,c.z),o}function cx(e,t,n=8){return new gh(new Em(e.map(e=>new U(...e))),16,t,n,!1)}var lx=new U(1,0,0);function ux(e,t,n,r,{seg:i=14,side:a=1,flat:o=1}={}){let s=new U(...e),c=new U(...t).clone().sub(s),l=c.length();c.normalize();let u=lx.clone().sub(c.clone().multiplyScalar(lx.dot(c)));u.lengthSq()<1e-6&&(u=new U(0,0,1)),u.normalize();let d=new U().crossVectors(c,u).normalize(),f=[],p=[],m=[],h=[],g=new W,_=i+1;n.forEach(([e,t],v)=>{let y=s.clone().addScaledVector(c,e*l);for(let n=0;n<=i;n++){let s=n/i*Math.PI*2,c=Math.cos(s),l=Math.sin(s),h=y.clone().addScaledVector(u,c*t*o).addScaledVector(d,l*t);f.push(h.x,h.y,h.z),p.push(n/i,e),g.set(r(e,c*a,l)),m.push(g.r,g.g,g.b)}if(v<n.length-1)for(let e=0;e<i;e++){let t=v*_+e;h.push(t,t+1,t+_,t+1,t+_+1,t+_)}});let v=new id;return v.setAttribute(`position`,new G(f,3)),v.setAttribute(`uv`,new G(p,2)),v.setAttribute(`color`,new G(m,3)),v.setIndex(h),v.computeVertexNormals(),v.toNonIndexed()}var dx={thigh:[[-.1,0],[-.08,.05],[-.02,.078],[.15,.088],[.45,.082],[.8,.066],[1,.06],[1.07,.04],[1.1,0]],shin:[[-.1,0],[-.08,.045],[0,.062],[.2,.068],[.45,.06],[.8,.047],[1,.045],[1.04,0]],upper:[[-.14,0],[-.1,.05],[0,.066],[.3,.064],[.75,.055],[1,.05],[1.08,0]],fore:[[-.08,0],[-.05,.045],[.05,.054],[.3,.056],[.75,.045],[1,.041],[1.03,0]],boot:[[-.06,0],[-.03,.05],[.1,.058],[.55,.055],[.85,.045],[1,.03],[1.04,0]]},fx=(e,t,n,r,i,a,o)=>rx(new y8(e,t,n,2,r),i,a,o),px=(e,t,n,r,i,a,o=16,s=12)=>rx(new mh(1,o,s).scale(e,t,n),r,i,a),mx={};function hx(e=`sport`){if(mx[e])return mx[e];let t=e===`naked`,n=e===`super`,r=t?gx():b8([{z:-1.12,cy:.755,w:.025,top:.02,bot:.025,n:2},{z:-1.04,cy:.765,w:.085,top:.055,bot:.085,n:2.8},{z:-.92,cy:.785,w:.155,top:.11,bot:.15,n:3.4},{z:-.76,cy:.805,w:.215,top:.16,bot:.22,n:3.8},{z:-.62,cy:.81,w:.24,top:.18,bot:.27,n:3.8},{z:-.5,cy:.8,w:.245,top:.2,bot:.3,n:3.6},{z:-.36,cy:.84,w:.235,top:.2,bot:.22,n:3.4},{z:-.2,cy:.9,w:.205,top:.17,bot:.1,n:3},{z:-.02,cy:.91,w:.175,top:.14,bot:.06,n:2.9},{z:.12,cy:.93,w:.14,top:.07,bot:.07,n:2.8},{z:.34,cy:.97,w:.12,top:.06,bot:.1,n:3},{z:.62,cy:1.01,w:.1,top:.065,bot:.075,n:3.2},{z:.86,cy:1.06,w:.06,top:.045,bot:.04,n:3},{z:.99,cy:1.09,w:.02,top:.02,bot:.02,n:2.4}],{segments:36,steps:5}),i=b8([{z:0,cy:.99,w:.1,top:.02,bot:.03},{z:.1,cy:.995,w:.14,top:.045,bot:.04},{z:.3,cy:1.01,w:.125,top:.04,bot:.04},{z:.42,cy:1.05,w:.09,top:.04,bot:.03},{z:.54,cy:1.06,w:.06,top:.03,bot:.02}],{segments:20,steps:3}),a=t?null:b8([{z:-.96,cy:.875,w:.1,top:.015,bot:.012,n:3},{z:-.82,cy:.95,w:.15,top:.05,bot:.012,n:3},{z:-.68,cy:1.03,w:.165,top:.06,bot:.015,n:3},{z:-.58,cy:1.05,w:.15,top:.02,bot:.015,n:3}],{segments:20,steps:3}),o=0xb8bec6,s=2763824,c=0x9aa3ad,l=1118740,u=mb([...[-1,1].map(e=>J(ax([e*.085,.64,-.635],[e*.085,.99,-.53],.027),0xc9a24a)),...[-1,1].map(e=>J(ax([e*.085,T8,E8],[e*.085,.66,-.628],.036,.034),l)),J(fx(.24,.04,.09,.015,0,.99,-.54),o),...t?_x(o,l):[-1,1].map(e=>J(ax([e*.09,.96,-.5],[e*.31,.93,-.44],.014),o)),J(ax([-.04,.42,.25],[.04,.42,.25],.05),s),...[-1,1].map(e=>{let t=new y8(.04,.1,.5,2,.02);return t.scale(1,1,1).rotateX(Math.atan2(.10999999999999999,.47)),J(rx(t,e*.105,.365,.485),o)}),J(ax([-.13,T8,ex],[.13,T8,ex],.022),o),J(ax([-.13,T8,E8],[.13,T8,E8],.02),o),J(ax([0,.86,-.6],[0,1,-.56],.045),o),...[-1,1].flatMap(e=>[J(sx([e*.07,.95,-.56],[e*.165,.84,-.22],.045,.14),o),J(sx([e*.165,.84,-.22],[e*.15,.6,.18],.045,.15),o),J(sx([e*.15,.6,.18],[e*.13,.42,.26],.045,.12),o),J(ax([e*.15,.42,.25],[e*.17,.42,.25],.04,.04,14),s)]),...[-1,1].flatMap(e=>[J(ax([e*.15,.82,-.12],[e*.08,.94,.72],.014),o),J(ax([e*.14,.6,.16],[e*.08,.92,.6],.012),o)]),J(fx(.19,.16,.36,.03,0,.8,.34),1710879),J(sx([0,.42,-.42],[0,.78,-.48],.32,.05),1842722),...Array.from({length:7},(e,t)=>J(sx([-.15+t*.05,.43,-.45],[-.15+t*.05,.77,-.51],.006,.01),4869717)),...[-.09,-.03,.03,.09].map((e,t)=>J(cx([[e,.62,-.28],[e*1.1,.48,-.37],[e*.6,.26,-.3],[.02+t*.01,.18,-.08]],.02),c)),J(fx(.3,.3,.42,.05,0,.42,-.06),s),J(fx(.33,.12,.22,.03,0,.62,-.16),3816770),J(ax([.15,.4,-.02],[.18,.4,-.02],.11,.1,24),5922662),J(ax([-.15,.42,.02],[-.175,.42,.02],.085,.08,22),5922662),J(fx(.26,.08,.3,.03,0,.22,-.04),2763824),...[0,1,2,3].map(e=>J(fx(.34,.012,.2,.004,0,.5+e*.025,-.16),4869717)),J(ax([0,.3,-.2],[.13,.26,.2],.035),c),J(ax([.13,.26,.2],[.17,.52,.6],.04),c),J(w8([[0,0],[.065,.01],[.07,.05],[.07,.36],[.055,.4],[.04,.41],[0,.41]],18).applyQuaternion(new as().setFromUnitVectors(ix,new U(.05,.52,.85).normalize())).translate(.17,.5,.56),9278620),J(ax([.165,.71,.88],[.168,.716,.895],.042),l),...[-1,1].map(e=>J(ax([e*.07,T8,E8],[e*.074,T8,E8],.16,.16,28),0xa8adb4)),J(ax([-.075,T8,ex],[-.079,T8,ex],.11,.11,24),0xa8adb4),...[-1,1].map(e=>J(fx(.035,.11,.06,.012,e*.095,.41000000000000003,-.61),0xd0392b)),J(fx(.03,.06,.08,.01,-.095,.33999999999999997,.62),0xd0392b),J(fx(.012,.05,.52,.01,-.11,.33,.46),3815994),J(ax([-.115,.4,.2],[-.105,.4,.2],.05,.05,16),5592405),...[-1,1].map(e=>J(ax([e*.12,.47,.16],[e*.2,.47,.17],.012),o)),...t?[]:[-1,1].map(e=>J(ax([e*.2,.93,-.74],[e*.27,1,-.72],.008),l)),J(fx(.1,.2,.012,.004,0,.88,.93),l)]),d=mb([...[-1,1].map(e=>J(t?px(.05,.035,.02,e*.36,1.2,-.5):px(.055,.03,.04,e*.29,1.01,-.72),1381914)),...[-1,1].map(e=>J(t?ax([e*.29,1.03,-.47],[e*.36,1.03,-.46],.019):ax([e*.27,.93,-.44],[e*.33,.93,-.43],.019),1118481)),J(t?new mm(.345,.345,.13,18,1,!0,1.1,1.6).rotateZ(Math.PI/2).translate(0,T8,E8):fx(.2,.04,.32,.02,0,.64,-.72),1381914),J(fx(.13,.05,.28,.02,0,.73,.82),1381914),J(fx(.11,.07,.008,.003,0,.84,.938),0xf2f2f2),...n?[-1,1].flatMap(e=>[0,1].map(t=>{let n=new y8(.14,.012,.11,1,.005);return n.rotateZ(e*(.16+t*.08)).rotateY(e*.12),J(rx(n,e*(.27+t*.005),.83+t*.055,-.74+t*.03),1711136)})):[],...n?[-1,1].map(e=>J(fx(.012,.075,.13,.004,e*.335,.86,-.72),1711136)):[],J(t?fx(.13,.07,.05,.015,0,1.03,-.62):rx(new mm(.035,.035,.02,14).rotateX(Math.PI/2),0,.98,-.62),1776411)]),f=r.attributes.position,p=(e,t)=>{let n=0;for(let r=0;r<f.count;r++)Math.abs(f.getX(r)-e)<.025&&Math.abs(f.getY(r)-t)<.025&&(n=Math.min(n,f.getZ(r)));return n},m=mb(t?[J(w8([[0,0],[.09,0],[.095,.03],[.085,.1],[.05,.13],[0,.14]],20).rotateX(Math.PI/2).translate(0,.9,-.835),0x9aa0a8),...[-1,1].map(e=>J(ax([e*.085,.86,-.66],[e*.1,.9,-.72],.012),2763824))]:[-1,1].map(e=>{let t=p(e*.08,.79);return J(px(.06,.03,.03,e*.08,.79,t+.018,16,10),855828)})),h=mb(t?[J(px(.082,.082,.014,0,.9,-.835,20,8),0xfff6e6),J(px(.05,.018,.012,0,1.075,.985,14,8),0xff1608)]:[...[-1,1].map(e=>{let t=p(e*.08,.79);return J(px(.028,.016,.02,e*.08,.79,t+.006,12,8),0xfff6e6)}),...[-1,1].map(e=>{let t=p(e*.035,.75),n=p(e*.13,.78);return J(sx([e*.035,.752,t-.002],[e*.13,.775,n-.002],.01,.008),0xdff0ff)}),J(px(.055,.018,.012,0,1.075,.985,14,8),0xff1608)]),g=e=>tx(new hh(.255,.055,14,48).scale(1,1,e).rotateY(Math.PI/2)),_=e=>mb([J(new hh(.21,.012,8,40).rotateY(Math.PI/2),e),J(new hh(.198,.008,6,40).rotateY(Math.PI/2).translate(.03,0,0),e),J(new hh(.198,.008,6,40).rotateY(Math.PI/2).translate(-.03,0,0),e),...Array.from({length:10},(t,n)=>{let r=n/10*Math.PI*2+(n%2?.12:-.12),i=.05,a=.2;return J(ax([0,Math.sin(r-(n%2?.25:-.25))*i,Math.cos(r-(n%2?.25:-.25))*i],[0,Math.sin(r)*a,Math.cos(r)*a],.011,.008,6),e)}),J(ax([-.06,0,0],[.06,0,0],.045,.045,14),0x9aa0a8)]),v=new pm(.75,20).rotateX(-Math.PI/2).scale(.55,1,1.35),y={body:r,seat:i,screen:a,metal:u,plastic:mb([d,m]),lights:h,tyreF:g(1.1),tyreR:g(1.45),rim:_,rims:new Map,blob:v};for(let e of Object.values(y))e&&e.isBufferGeometry&&(e.userData.shared=!0);return mx[e]=y,y}function gx(){return b8([{z:-.56,cy:.93,w:.05,top:.03,bot:.04,n:2.4},{z:-.5,cy:.94,w:.13,top:.08,bot:.09,n:3},{z:-.38,cy:.95,w:.2,top:.13,bot:.12,n:3.4},{z:-.22,cy:.95,w:.215,top:.15,bot:.12,n:3.4},{z:-.06,cy:.93,w:.19,top:.12,bot:.1,n:3.2},{z:.08,cy:.92,w:.15,top:.06,bot:.1,n:3},{z:.3,cy:.95,w:.13,top:.05,bot:.11,n:3},{z:.6,cy:1,w:.1,top:.06,bot:.07,n:3.2},{z:.86,cy:1.05,w:.06,top:.045,bot:.04,n:3},{z:.99,cy:1.08,w:.02,top:.02,bot:.02,n:2.4}],{segments:36,steps:5})}function _x(e,t){return[...[-1,1].map(e=>J(ax([e*.05,.99,-.54],[e*.05,1.04,-.52],.018),t)),J(cx([[-.33,1.03,-.47],[-.18,1.05,-.52],[.18,1.05,-.52],[.33,1.03,-.47]],.012),e),...[-1,1].map(e=>J(ax([e*.31,1.035,-.48],[e*.36,1.19,-.5],.007),t))]}var vx=null,yx=null;function bx(){if(!vx){vx=mb([new pm(.248,28).rotateY(Math.PI/2).translate(.04,0,0),new pm(.248,28).rotateY(-Math.PI/2).translate(-.04,0,0)]),vx.userData.shared=!0;let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,`rgba(200,204,210,1)`),n.addColorStop(.16,`rgba(160,164,170,1)`),n.addColorStop(.2,`rgba(255,255,255,0.55)`),n.addColorStop(.72,`rgba(255,255,255,0.42)`),n.addColorStop(.8,`rgba(255,255,255,0.95)`),n.addColorStop(1,`rgba(255,255,255,1)`),t.fillStyle=n,t.fillRect(0,0,128,128);for(let e=14;e<58;e+=3)t.strokeStyle=`rgba(0,0,0,${.04+e%7*.012})`,t.lineWidth=1,t.beginPath(),t.arc(64,64,e,0,Math.PI*2),t.stroke();yx=new sm(e),yx.colorSpace=eo,yx.userData.shared=!0}return{geo:vx,tex:yx}}function xx(e){let t=hx(`sport`);if(!t.rims.has(e)){let n=t.rim(e);n.userData.shared=!0,t.rims.set(e,n)}return t.rims.get(e)}var Sx=new Map,Cx=new fh(.17,.125);Cx.userData.shared=!0;var wx=new Map;function Tx(e){if(wx.has(e))return wx.get(e);let t=document.createElement(`canvas`);t.width=128,t.height=96;let n=t.getContext(`2d`);n.fillStyle=`#f4f4f0`,n.beginPath(),n.roundRect(4,4,120,88,14),n.fill(),n.strokeStyle=`#1a1a1a`,n.lineWidth=3,n.stroke(),n.fillStyle=`#141414`,n.font=`bold 66px Inter, Arial, sans-serif`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(String(e),64,52);let r=new sm(t);r.colorSpace=eo,r.anisotropy=4;let i=new eg({map:r,transparent:!0,alphaTest:.5,roughness:.6,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});return i.userData.shared=!0,wx.set(e,i),i}function Ex(e,t,n,r){let i=[e,t,n,r].join(`|`);if(Sx.has(i))return Sx.get(i);let a=document.createElement(`canvas`);a.width=512,a.height=256;let o=a.getContext(`2d`),s=e=>`#`+new W(e).getHexString();o.fillStyle=s(r?0xf4f4f4:e),o.fillRect(0,0,512,256),o.fillStyle=`rgba(0,0,0,0.85)`,o.fillRect(348.16,0,71.68,256),o.fillStyle=s(r?1916047:t);let c=e=>{o.beginPath(),o.moveTo(e*512,12.8),o.lineTo((e+.05)*512,12.8),o.lineTo((e+.02)*512,192),o.lineTo((e-.03)*512,192),o.fill()};if(c(.06),c(.42),o.fillRect(120.32,0,15.36,256),o.fillStyle=`rgba(255,255,255,0.85)`,o.fillRect(116.736,0,3.072,256),o.fillRect(136.192,0,3.072,256),r)for(let e=0;e<8;e++)o.fillStyle=e%2?`#1d3c8f`:`#c8e000`,o.fillRect(460.8,256*(.12+e*.05),30.72,12.8),o.fillRect(276.48,256*(.12+e*.05),30.72,12.8);let l=(e,t)=>{o.save(),o.translate(e*512,84.48),t&&o.scale(-1,1),o.rotate(Math.PI/2*(t?-1:1)),o.fillStyle=`#fafafa`,o.beginPath(),o.ellipse(0,0,24,30,0,0,Math.PI*2),o.fill(),o.fillStyle=`#111`,o.font=`italic 900 34px Arial, sans-serif`,o.textAlign=`center`,o.textBaseline=`middle`,o.fillText(r?`P`:String(n),0,2),o.restore()};l(.94,!1),l(.56,!0);let u=new sm(a);return u.colorSpace=eo,u.anisotropy=4,Sx.set(i,u),u.userData.shared=!0,u}var e5=null;function t5(){if(e5)return e5;let e=new Float32Array(16384),t=n5(77),n=Array.from({length:260},()=>[t()*128,t()*128,2+t()*2.5]);for(let[t,r,i]of n){let n=Math.ceil(i+1);for(let a=-n;a<=n;a++)for(let o=-n;o<=n;o++){let n=((Math.round(t)+o)%128+128)%128,s=((Math.round(r)+a)%128+128)%128,c=Math.hypot(Math.round(t)+o-t,Math.round(r)+a-r)/i;c<1&&(e[s*128+n]=Math.max(e[s*128+n],Math.sqrt(1-c*c)))}}for(let n=0;n<6;n++){let r=t()*128,i=.8+t();for(let t=0;t<128;t++)for(let a=-3;a<=3;a++){let o=((Math.round(r+Math.sin(t*.05+n)*4)+a)%128+128)%128;e[t*128+o]-=Math.exp(-(a*a)/(i*i))*.6}}let r=new Uint8Array(65536);for(let t=0;t<128;t++)for(let n=0;n<128;n++){let i=e[t*128+(n+1)%128]-e[t*128+(n+128-1)%128],a=e[(t+1)%128*128+n]-e[(t+128-1)%128*128+n],o=new U(-i*1.5,-a*1.5,1).normalize(),s=(t*128+n)*4;r[s]=(o.x*.5+.5)*255,r[s+1]=(o.y*.5+.5)*255,r[s+2]=(o.z*.5+.5)*255,r[s+3]=255}return e5=new wf(r,128,128),e5.wrapS=e5.wrapT=ar,e5.repeat.set(6,6),e5.generateMipmaps=!0,e5.minFilter=pr,e5.magFilter=dr,e5.needsUpdate=!0,e5.userData.shared=!0,e5}function n5(e){return()=>{e|=0,e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296}}var r5=[...Array(8)].map(()=>new U),i5=new tc;function a5(e,t,n,r,i,a){let[o,s,c,l,u,d,f]=r5;o.subVectors(t,e);let p=o.length();p<1e-5?o.set(0,-1,0):o.divideScalar(p),p=Math.min(r+i-.001,Math.max(Math.abs(r-i)+.001,p));let m=Math.min(1,Math.max(-1,(r*r+p*p-i*i)/(2*r*p))),h=Math.sqrt(1-m*m);s.copy(n).addScaledVector(o,-n.dot(o)),s.lengthSq()<1e-8&&s.set(0,0,1).addScaledVector(o,-o.z),s.normalize(),c.copy(o).multiplyScalar(m).addScaledVector(s,h),l.copy(o).multiplyScalar(p).addScaledVector(c,-r).normalize(),d.copy(c).negate(),f.copy(l).addScaledVector(c,-l.dot(c)),f.lengthSq()<1e-8?f.copy(s).negate():f.normalize(),u.crossVectors(d,f),a.setFromRotationMatrix(i5.makeBasis(u,d,f));let g=Math.min(1,Math.max(-1,(r*r+i*i-p*p)/(2*r*i)));return Math.PI-Math.acos(g)}var o5=[0,1,.25],s5=[0,1.36,-.27],c5=[.2,1.3,-.18],l5={thigh:.46,shin:.45},u5={upper:.3,fore:.32},d5=1.5,f5=[.3,.945,-.445],p5=[.19,.585,.255];function m5(e,t,n,r=0xd8342c,i=0){let a=new W(e),o=a.clone().multiplyScalar(.35),s=a.r+a.g+a.b>2.4,c=n?0xc8e000:s?r:0xf2f2f2,l=n?1778752:a.clone().lerp(new W(1381914),.55).getHex(),u=b8([{z:-.02,w:.15,top:.1,bot:.1,n:2.6},{z:.1,w:.14,top:.1,bot:.11,n:2.8},{z:.22,w:.16,top:.11,bot:.125,n:3},{z:.34,w:.195,top:.115,bot:.13,n:3.2},{z:.44,w:.21,top:.095,bot:.115,n:3},{z:.5,w:.17,top:.075,bot:.085,n:2.6},{z:.54,w:.09,top:.05,bot:.05,n:2.2}],{segments:48,steps:9}),d=new U(0,1,.25),f=new U(0,1.33,-.17);u.applyQuaternion(new as().setFromUnitVectors(new U(0,0,1),f.clone().sub(d).normalize())),u.translate(d.x,d.y,d.z);let p=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},m=new W(e),h=new W(c),g=new W,_=nx(u,(e,t,n)=>{let r=p(.115,.15,Math.abs(e))*p(1.3,1.24,t),i=p(.03,.015,Math.abs(e))*p(1.1,1.14,t)*p(-.22,-.18,n);return g.copy(m).lerp(h,Math.max(r,i)),g.lerp(o,p(1.11,1.08,t)*p(.1,.14,n)).getHex()}),v=nx(px(.095,.05,.2,0,1.3,-.04,20,12),t=>Math.abs(t)<.022?c:n?1916047:e),y=o5,b=s5,x={},S=n?1118481:0xe8e8e8,C=(e,t,n)=>(r,i)=>i>.97?t:i<-.6?n:e,w=new W(l).multiplyScalar(.6).getHex();for(let e of[-1,1])x[e]={thigh:mb([ux([0,0,0],[0,-l5.thigh,0],dx.thigh,C(l,c,w),{side:e}),J(fx(.035,.1,.05,.014,e*.058,-l5.thigh+.02,-.035),c)]),shin:mb([ux([0,0,0],[0,-l5.shin+.16,0],dx.shin.map(([e,t])=>[e,+t]),C(l,c,w),{side:e}),ux([0,-l5.shin+.2,0],[0,-l5.shin-.02,0],dx.boot.map(([e,t])=>[e,t*1.12]),e=>e<.3?1447448:S,{side:e})]),foot:ux([0,-.015,.075],[0,-.05,-.165],dx.boot,(e,t,n)=>n>.6?1184274:e>.72?1447448:S,{side:e})};let T=J(px(.158,.112,.15,0,1.02,.25,24,14),l).translate(-y[0],-y[1],-y[2]),E=mb([_,v,J(ox([0,1.33,-.24],[0,1.4,-.31],.055),o.getHex())]).translate(-y[0],-y[1],-y[2]),D=new W(t),O=n?1916047:new W(e).getHex(),k=mb([nx(px(.148,.152,.178,0,1.475,-.345,44,30),(e,t,r)=>{let a=r+.345,o=t-1.475;if(a<-.07&&o>-.075&&o<.07&&Math.abs(e)<.13)return 723984;if(o<-.11)return 1381914;if(n||i===0){if(Math.abs(o-.02-a*.35)<.025&&a>-.05||Math.abs(e)<.028&&o>.02)return O}else if(i===1){if(Math.abs(Math.abs(e)-.045)<.016&&o>-.02)return O;if(Math.abs(Math.abs(e)-.045)<.026&&o>-.02)return 0xf2f2f2}else if(i===2){if(o+a*.6>.035)return O;if(o+a*.6>.015)return 0xf2f2f2}else{let t=Math.atan2(e,a)*6,n=o;if(n>-.02&&Math.sin(t+n*40)>.55&&a>-.02)return O}return D.getHex()}),J(px(.12,.075,.11,0,1.385,-.43,20,12),D.clone().multiplyScalar(.85).getHex()),J(fx(.06,.012,.03,.005,0,1.36,-.53),2763824),J(fx(.12,.03,.08,.012,0,1.615,-.25),n?0xffffff:1381914)]).translate(-b[0],-b[1],-b[2]),A=new mh(1,24,10,Math.PI*1.5-.95,1.9,1.2,.62).scale(.153,.157,.183).translate(0,1.475,-.345).translate(-b[0],-b[1],-b[2]),j=new W(e).multiplyScalar(.55).getHex(),M=mb([nx(px(.074,.07,.078,0,.005,0,20,14),(t,n)=>n>.052?c:e),ux([0,0,0],[0,-.29,0],dx.upper,C(e,c,j)),J(px(.056,.036,.056,0,-.29,.016),c)]),N=1315860;return{body:E,hips:T,legs:x,head:k,visor:A,upper:M,fore:mb([ux([0,0,0],[0,-.26,0],dx.fore,t=>t>.72?N:e),J(px(.05,.062,.046,0,-.315,-.01),N),J(fx(.07,.03,.035,.01,0,-.3,-.035),3816770),J(ox([.02,-.3,-.02],[.03,-.36,-.05],.016),N)])}}var h5={club:()=>J(w8([[0,.05],[.028,.04],[.03,-.1],[.05,-.6],[.052,-.7],[0,-.72]],12),8014629),bat:()=>J(w8([[0,.06],[.026,.06],[.03,.04],[.018,0],[.02,-.3],[.036,-.6],[.04,-.8],[.03,-.84],[0,-.845]],16),0xd2b07a),pipe:()=>mb([J(ax([0,.05,0],[0,-.72,0],.024,.024,12),9080984),J(ax([0,-.72,0],[0,-.8,0],.034,.034,12),6975608)]),crowbar:()=>mb([J(ax([0,.05,0],[0,-.62,0],.014,.014,8),2763310),J(new hh(.06,.014,6,12,Math.PI).rotateY(Math.PI/2).translate(0,-.62,-.06),2763310),J(ax([0,.05,0],[0,0,0],.016,.016,8),0xb02020)]),chain:()=>mb(Array.from({length:11},(e,t)=>J(rx(new hh(.032,.01,5,10).rotateY(t%2*Math.PI/2),0,-t*.066,0),0xc8ccd2))),baton:()=>mb([J(ax([0,.06,0],[0,-.55,0],.017,.017,10),1118481),J(ax([0,-.08,0],[0,-.08,-.12],.014,.014,8),1118481)])},g5=null;function _5(){if(!g5){g5={};for(let[e,t]of Object.entries(h5)){let n=t();n.userData.shared=!0,g5[e]=n}}return g5}var v5=null;function y5(){if(v5)return v5;let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,2,32,32,32);return n.addColorStop(0,`rgba(0,0,0,0.6)`),n.addColorStop(1,`rgba(0,0,0,0)`),t.fillStyle=n,t.fillRect(0,0,64,64),v5=new sm(e),v5.userData.shared=!0,v5}var b5=null;function x5(e){if(b5&&b5.quality===e)return b5;let t=e!==`low`;b5={quality:e,metal:new eg({vertexColors:!0,metalness:.75,roughness:.32}),plastic:new eg({vertexColors:!0,metalness:0,roughness:.45}),tyre:new eg({color:1579034,metalness:0,roughness:.82}),rim:new eg({vertexColors:!0,metalness:.7,roughness:.3}),seat:new eg({color:1315862,roughness:.75}),glass:t?new tg({color:3819090,metalness:.1,roughness:.04,transparent:!0,opacity:.55,clearcoat:1}):new eg({color:3819090,roughness:.1,transparent:!0,opacity:.6}),lights:new uf({vertexColors:!0,toneMapped:!1,color:new W(2.2,2.2,2.2)}),weapon:new eg({vertexColors:!0,roughness:.5,metalness:.35}),rider:t?new tg({vertexColors:!0,roughness:.55,metalness:0,clearcoat:.35,clearcoatRoughness:.35,normalMap:t5(),normalScale:new H(.22,.22)}):new eg({vertexColors:!0,roughness:.48,metalness:.08}),helmet:t?new tg({vertexColors:!0,roughness:.3,metalness:.1,clearcoat:1,clearcoatRoughness:.08}):new eg({vertexColors:!0,roughness:.25,metalness:.15}),blob:new uf({map:y5(),transparent:!0,depthWrite:!1}),visor:t?new tg({color:1382172,metalness:.85,roughness:.06,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.6}):new eg({color:1711138,metalness:.8,roughness:.12})};for(let e of Object.values(b5))e&&e.isMaterial&&(e.userData.shared=!0);return b5}function S5({color:e,accent:t=0xffffff,riderColor:n,helmetColor:r,quality:i=`high`,isCop:a=!1,number:o=7,kind:s=`sport`}){let c=hx(s),l=s===`naked`,u=l?[.31,1.035,-.48]:f5,d=x5(i),f=new nl,p=new nl;f.add(p);let m=Ex(e,t,o,a),h=i===`low`?new eg({map:m,metalness:.3,roughness:.3}):new tg({map:m,metalness:.25,roughness:.32,clearcoat:1,clearcoatRoughness:.06}),g=new nl,_=[new K(c.body,h),new K(c.seat,d.seat),new K(c.metal,d.metal),new K(c.plastic,d.plastic),new K(c.lights,d.lights)];c.screen&&_.push(new K(c.screen,d.glass)),g.add(..._);let v=a?2763824:new W(t).getHex()===0xffffff?1710620:t,y=new nl,b=new nl;y.add(new K(c.tyreF,d.tyre),new K(xx(v),d.rim)),b.add(new K(c.tyreR,d.tyre),new K(xx(v),d.rim));let S=null;if(i!==`low`){let e=bx();S=new eg({map:e.tex,color:v,metalness:.4,roughness:.45,transparent:!0,opacity:0,depthWrite:!1,side:2});for(let t of[y,b]){let n=new K(e.geo,S);n.renderOrder=1,t.add(n)}}y.position.set(0,T8,E8),b.position.set(0,T8,ex),g.add(y,b),p.add(g);let C=new U(.05,.52,.85).normalize(),w=new as().setFromUnitVectors(new U(0,1,0),C),T=new nl;for(let[e,t,n]of[[.065,.62,[.3,.55,1.7]],[.035,.38,[1.5,1.6,1.9]]]){let r=new K(new hm(e,t,12,1,!0).translate(0,t/2,0),new uf({color:new W(...n),transparent:!0,opacity:.8,blending:2,depthWrite:!1,toneMapped:!1,side:2}));T.add(r)}T.quaternion.copy(w),T.position.set(.19,.71,.91),T.visible=!1,g.add(T);let E=null;a&&(E=[2117887,0xff2030].map((e,t)=>{let n=new K(new mh(.035,10,8),new uf({color:new W(e).multiplyScalar(1.8),toneMapped:!1}));return n.position.set(t?.11:-.11,.9,-.96),g.add(n),n}));let D=m5(n,r,a,e,o%4),O=new nl,k=new nl;k.position.set(...o5),O.add(k),k.add(new K(D.hips,d.rider));let A={},j={},M={};for(let e of[-1,1]){let t=new nl;t.position.set(e*.13,0,-.01),t.add(new K(D.legs[e].thigh,d.rider));let n=new nl;n.position.set(0,-l5.thigh,0),n.add(new K(D.legs[e].shin,d.rider));let r=new nl;r.position.set(0,-l5.shin,0),r.add(new K(D.legs[e].foot,d.rider)),n.add(r),t.add(n),k.add(t),A[e]=t,j[e]=n,M[e]=r}let N=new nl;if(k.add(N),N.add(new K(D.body,d.rider)),!a&&o&&i!==`low`){let e=new K(Cx,Tx(o));e.position.set(0,.222,-.064),e.rotation.x=-.904,N.add(e)}let P=new nl;P.position.set(s5[0]-o5[0],s5[1]-o5[1],s5[2]-o5[2]),P.add(new K(D.head,d.helmet),new K(D.visor,d.visor)),P.scale.setScalar(.92),N.add(P);let F={};for(let e of[-1,1]){let t=new nl;t.position.set(e*c5[0]-o5[0],c5[1]-o5[1],c5[2]-o5[2]);let n=new K(D.upper,d.rider),r=new nl;r.position.set(0,-u5.upper,0);let i=new K(D.fore,d.rider);r.add(i),t.add(n,r),N.add(t);let a=new nl;a.position.set(0,-u5.fore,0),r.add(a),F[e]={shoulder:t,elbow:r,hand:a}}p.add(O);let I=_5(),L={};for(let e of Object.keys(I)){L[e]={};for(let t of[-1,1]){let n=new K(I[e],d.weapon);n.rotation.x=.4,n.visible=!1,F[t].hand.add(n),L[e][t]=n}}let ee=new K(c.blob,d.blob);ee.position.y=.03,ee.renderOrder=1,f.add(ee),f.traverse(e=>{e.isMesh&&e!==ee&&e.material!==d.lights&&(e.castShadow=!0)});let R={wheelRot:0,t:0,prevSpeed:0,accel:0,headYaw:0,hang:0,crash:null,footDown:1,sprZ:0,sprV:0,sprX:0,sprXV:0,air:0,pit:0,pitV:0},te=(e,t=0)=>{let n=F[e];n.shoulder.rotation.set(1.25+t*.25,0,e*.28),n.elbow.rotation.set(-1-t*.35,0,0)};te(-1),te(1);let ne=(e,t,n,r)=>e+(t-e)*Math.min(1,n*r),re=e=>{let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)},ie=new as,ae=new as,oe=new as,se=new as,ce=new as,le=new as().setFromAxisAngle(new U(1,0,0),-.12),ue=new U(1,0,0),de=new U,fe=new U,pe=new U,me=new U,he=new U,ge=new U,_e=new U,ve=new U,ye=new U,z=new U;function be(e){let t=e.crashSide||1,n=Math.max(4,e.crashSpeed||10);f.add(O),R.crash={side:t,ox:0,oy:o5[1]-.16,oz:0,vx:t*(1.2+Math.random()*1.6),vy:1.6+Math.min(3.2,n*.07),vz:-Math.min(7,n*.18),pitch:0,roll:0,yaw:0,vPitch:-(4+Math.random()*4),vRoll:t*(3+Math.random()*5),vYaw:(Math.random()-.5)*3,bikeSpin:t*(.6+Math.random()*.9),grounded:!1}}function xe(e,t){let n=R.crash,r=e.crashT,i=x-.75,a=Math.min(1,r*3.2);if(p.rotation.z=-n.side*1.42*a*a,p.rotation.y=n.bikeSpin*(1-Math.exp(-r*2.2)),p.position.y=.16*a,r<i){let r=e.speed>0?20:0;if(n.vy-=9.81*t,n.vz-=r*t*.3,n.ox+=n.vx*t,n.oy+=n.vy*t,n.oz+=n.vz*t,n.oy<=0&&(n.oy=0,n.vy<-1.6?(n.vy=-n.vy*.32,n.vPitch*=.6,n.vRoll*=.75):(n.vy=0,n.grounded=!0)),n.oy===0){let e=Math.hypot(n.vx,n.vz);if(e>.01){let r=Math.max(0,e-6.5*t)/e;n.vx*=r,n.vz*=r}n.vPitch*=Math.exp(-t*5),n.vYaw*=Math.exp(-t*2.5),n.vRoll*=Math.exp(-t*(e>2?.9:4))}if(n.pitch+=n.vPitch*t,n.roll+=n.vRoll*t,n.yaw+=n.vYaw*t,n.grounded){let e=Math.round((n.pitch+Math.PI/2)/Math.PI)*Math.PI-Math.PI/2;n.pitch=ne(n.pitch,e,4,t)}n.oz<-9&&(n.oz=-9,n.vz=Math.max(0,n.vz)),O.position.set(n.ox,n.oy+.16-o5[1],n.oz),k.rotation.set(n.pitch,n.yaw,n.roll,`YXZ`);let i=n.oy>.05?1:.25;for(let e of[-1,1]){let t=F[e],n=Math.sin(R.t*13+e)*i;t.shoulder.rotation.set(2.4+n*.6,0,e*(1.1+n*.4)),t.elbow.rotation.set(-.35-Math.abs(n)*.4,0,0),A[e].rotation.set(.9+Math.sin(R.t*11+e*2)*.35*i,0,e*(.35+.15*i)),j[e].rotation.set(-.5-Math.max(0,Math.sin(R.t*9+e))*.7*i,0,0),M[e].rotation.set(.2,0,0)}N.rotation.set(.2,0,0),P.rotation.set(.3,0,0),n.lastPos=O.position.clone(),n.lastRot=k.rotation.clone()}else{let e=Math.min(1,(r-i)/.75),t=e*e*(3-2*e),a=n.lastPos||O.position,o=n.lastRot||k.rotation;O.position.set(a.x*(1-t),a.y*(1-t)+Math.abs(Math.sin(e*Math.PI*3))*.06*(1-t),a.z*(1-t)),e>.98&&O.position.set(0,0,0);let s=Math.min(1,e*2.5);k.rotation.set(o.x*(1-s),o.y*(1-t),0,`YXZ`),p.rotation.z*=1-t,p.rotation.y*=1-t,p.position.y*=1-t;let c=1-re((e-.62)/.38);N.rotation.set(.85*c,0,0),P.rotation.set(-.68*c,0,0);for(let n of[-1,1]){te(n);let r=Math.sin(e*Math.PI*6+n*1.6),i=F[n];i.shoulder.rotation.set(1.25+(.05+r*.35-1.25)*c,0,n*(.28-.18*c)),i.elbow.rotation.set(-1+.7*c,0,0),A[n].rotation.set(-r*.45*(1-t),0,0),j[n].rotation.set(-Math.max(0,-Math.cos(e*Math.PI*6+n*1.6))*.8*(1-t),0,0),M[n].rotation.set(0,0,0)}}}return{root:f,update:function(e,t,{cockpit:n=!1,look:r=null}={}){R.t+=t,R.wheelRot-=e.speed*t/T8,y.rotation.x=b.rotation.x=R.wheelRot,S&&(S.opacity=Math.min(.88,Math.max(0,(Math.abs(e.speed)-3)/14)),S.visible=S.opacity>.01),f.rotation.order=`YXZ`,t>0&&(R.accel=ne(R.accel,(e.speed-R.prevSpeed)/t,6,t),R.prevSpeed=e.speed);for(let t of[-1,1]){let n=e.weapon||(e.isCop?`baton`:null),r=e.punchSide||1;for(let e of Object.keys(L))L[e][t].visible=e===n&&t===r}if(e.state===`crash`){R.crash||be(e),xe(e,t),O.visible=!n;return}R.crash&&(p.add(O),O.position.set(0,0,0),k.rotation.set(0,0,0),p.rotation.y=0,p.position.y=0,R.crash=null);let i=e.wobble?Math.sin(R.t*30)*.03*e.wobble:0;if(p.rotation.z=-e.lean+i,R.air>.1&&!(e.air>.02)&&(R.pitV-=Math.min(1.1,.35+R.air*.5)),R.air=e.air||0,t>0&&t<.1){let e=R.air>.12?.05:Math.max(-.04,Math.min(.022,R.accel*.0026));R.pitV+=(90*(e-R.pit)-11*R.pitV)*t,R.pit+=R.pitV*t}p.rotation.x=R.pit,y.rotation.y=-e.lean*.15;let a=Math.max(-1,Math.min(1,e.lean/.75));R.hang=ne(R.hang,a,5,t);let o=R.hang,s=Math.sign(o)||1,c=Math.abs(o),d=Math.min(1,e.speed/70),m=Math.max(0,Math.min(1,-R.accel/14)),h=Math.max(0,d*1.2-.25)*(1-m)*(1-c*.6);O.position.set(o*.085,-c*.025,0),k.rotation.set(0,-o*.12,-o*.16);let g=Math.sin(R.t*(5+d*9))*.006*(.3+d);k.position.set(o5[0],o5[1]+g,o5[2]),R.footDown=ne(R.footDown,+(e.speed<1.5),e.speed<1.5?3:6,t);let _=R.footDown,v=(l?.3-h*.08:-h*.2)+m*.16+_*.12,x=0,C=-o*.11+_*.04;if(t>0&&t<.1){R.sprV+=(70*(o-R.sprZ)-10*R.sprV)*t,R.sprZ+=R.sprV*t;let e=Math.max(-1,Math.min(1,R.accel/12));R.sprXV+=(55*(e-R.sprX)-9*R.sprXV)*t,R.sprX+=R.sprXV*t}if(C+=(o-R.sprZ)*.35,v+=R.sprX*.05,e.kickT>0&&e.kickSide){let t=1-e.kickT/.46;C+=-e.kickSide*Math.sin(Math.min(1,t/.6)*Math.PI)*.16}e.hitFlash>0&&(C+=Math.sin(e.hitFlash*30)*.12,v+=e.hitFlash*.25);let w=e.punchSide&&e.punchT>0,D=w?1-e.punchT/.38:0,I=e.weapon===`bat`||e.weapon===`pipe`||e.weapon===`crowbar`;if(w){let t=D<.3?Math.sin(D/.3*Math.PI/2)*.35:D<.55?.35-Math.sin((D-.3)/.25*Math.PI/2)*.85:-.5*(1-re((D-.55)/.45));x+=-e.punchSide*t*(I?.9:.75),C+=e.punchSide*t*.16,v+=-Math.abs(t)*.08,k.rotation.y+=-e.punchSide*t*.18,p.rotation.z+=-e.punchSide*t*.035}if(N.rotation.set(v,x,C),!n){let t=k.quaternion;ie.copy(t).multiply(N.quaternion);for(let n of[-1,1]){let r=F[n];if(de.copy(r.shoulder.position).applyQuaternion(ie).add(k.position),pe.set(n*u[0],u[1],u[2]).sub(O.position),z.copy(pe),me.set(n*(.75-(n===s?c*.35:-c*.2)),-.55,.35),w&&e.punchSide===n){if(he.copy(de).add(ye.set(n*.1,I?.3:.12,I?.22:.16)),ge.copy(de).add(ye.set(n*.6,I?.02:-.04,I?-.2:-.1)),D<.3){let e=Math.sin(D/.3*Math.PI/2);pe.lerp(he,e),me.lerp(ye.set(n*.5,.7,.5),e)}else if(D<.55){let e=(D-.3)/.25,t=e*e;pe.copy(he).lerp(ge,t),me.set(n*.5,.7,.5).lerp(ye.set(0,-.4,1),t)}else{let e=re((D-.55)/.45);pe.copy(ge).lerp(z,e),me.set(0,-.4,1).lerp(ye.set(n*.75,-.55,.35),e)}}let i=a5(de,pe,me.normalize(),u5.upper,u5.fore,ae);r.shoulder.quaternion.copy(oe.copy(ie).invert()).multiply(ae),r.elbow.rotation.set(-i,0,0),fe.copy(A[n].position).applyQuaternion(t).add(k.position),pe.set(n*p5[0],p5[1],p5[2]).sub(O.position);let a=n===s?c:0;if(me.set(n*(.25+a*1.4),.1,-1),n===-1&&_>.01&&(pe.lerp(ye.set(-.4,.075,.12).sub(O.position),_),me.lerp(ye.set(-.7,.2,-1),_)),e.kickT>0&&e.kickSide===n){let t=1-e.kickT/.46;if(_e.set(n*.14,.24,-.2).add(pe),ve.set(n*.78,.1,-.02).add(pe),t<.35)pe.lerp(_e,Math.sin(t/.35*Math.PI/2));else if(t<.6){let e=(t-.35)/.25;pe.copy(_e).lerp(ve,e*e)}else pe.lerp(ve,1-re((t-.6)/.4));me.set(+n,.5,-.6)}let o=a5(fe,pe,me.normalize(),l5.thigh,l5.shin,ae);A[n].quaternion.copy(oe.copy(t).invert()).multiply(ae),j[n].rotation.set(-o,0,0),se.copy(ae).multiply(ce.setFromAxisAngle(ue,-o)),M[n].quaternion.copy(se.invert()).multiply(le)}}{let t=0;if(w){if(D<.3)t=Math.sin(D/.3*Math.PI/2);else if(D<.55){let e=(D-.3)/.25;t=1-e*e*1.25}else t=-.25*(1-re((D-.55)/.45))}let n=e.punchSide||1;for(let e in L)L[e][n].rotation.x=.4+t*d5*(I?1:.7)}let ee=-o*.45;if(e.punchT>0&&e.punchSide?ee=-e.punchSide*.9:r!=null&&(ee=r),R.headYaw=ne(R.headYaw,Math.max(-1.2,Math.min(1.2,ee)),7,t),P.rotation.set(-h*.15+m*.1-v*.6,R.headYaw-x,-C*.6+e.lean*.35,`YXZ`),T.visible=!!e.boost,e.boost){let e=.75+Math.random()*.5;T.scale.set(1+Math.random()*.2,e,1+Math.random()*.2)}if(O.visible=!n,E){let e=Math.floor(R.t*6)%2;E[0].visible=e===0,E[1].visible=e===1}},dispose:function(){D.body.dispose(),D.hips.dispose(),D.head.dispose(),D.visor.dispose();for(let e of[-1,1])for(let t of[`thigh`,`shin`,`foot`])D.legs[e][t].dispose();for(let e of[-1,1])F[e].shoulder.traverse(e=>{e.isMesh&&!e.geometry.userData.shared&&e.geometry.dispose()});h.dispose(),S&&S.dispose(),T.traverse(e=>{e.isMesh&&(e.geometry.dispose(),e.material.dispose())}),E&&E.forEach(e=>{e.geometry.dispose(),e.material.dispose()})},rider:O,bike:g,kind:s,headPos:l?[0,.9,-.86]:[0,.79,-1.07]}}function C5(e){let t=e.index?e.toNonIndexed():e;for(let e of Object.keys(t.attributes))[`position`,`normal`,`uv`].includes(e)||t.deleteAttribute(e);return t.attributes.uv||t.setAttribute(`uv`,new G(new Float32Array(t.attributes.position.count*2),2)),t}function w5(e,t){let n=C5(e),r=n.attributes.position,i=r.count,a=new Float32Array(i*3),o=new W;for(let e=0;e<i;e++)o.set(t(r.getX(e),r.getY(e),r.getZ(e))),a[e*3]=o.r,a[e*3+1]=o.g,a[e*3+2]=o.b;return n.setAttribute(`color`,new _u(a,3)),n}var Y=(e,t)=>w5(e,()=>t),T5=(e,t,n,r)=>(e.translate(t,n,r),e),E5=(e,t,n,r,i,a,o)=>T5(new y8(e,t,n,2,r),i,a,o),e7=791580,t7=1710878,n7=2763566;function r7(e,t,n,r,i,a){let o=Y(new hh(e-t*.42,t*.45,10,28).scale(1,1,1.1).rotateY(Math.PI/2),1447446),s=Y(w8([[0,0],[e*.6,0],[e*.64,-.02],[e*.62,-t*.4],[0,-t*.42]],20).rotateZ(-a*Math.PI/2).translate(a*t*.3,0,0),0xb5bac2),c=Y(new mm(e*.15,e*.15,.02,10).rotateZ(Math.PI/2).translate(a*(t*.3+.01),0,0),5922404),l=[];for(let n=0;n<5;n++){let r=n/5*Math.PI*2;l.push(Y(new dm(.012,e*1.05,.05).rotateX(r).translate(a*(t*.3+.006),0,0),0x9aa0a8))}return mb([o,s,c,...l]).translate(n,r,i)}function i7({L:e,W:t,H:n,belt:r,roof:i,hoodZ:a,roofZ0:o,roofZ1:s,tailZ:c,wheelR:l,wheelZ:u,color:d,hatch:f=!1}){let p=e/2,m=t/2,h=w5(b8([{z:-p,cy:.62,w:m*.86,top:.08,bot:.22,n:3.2},{z:-p+.08,cy:.62,w:m*.97,top:.16,bot:.3,n:4},{z:-p+.5,cy:.64,w:m,top:r-.64-.04,bot:.34,n:4.5},{z:a,cy:.64,w:m,top:r-.64,bot:.34,n:4.5},{z:c,cy:.64,w:m,top:r-.64+.01,bot:.34,n:4.5},{z:p-.12,cy:.64,w:m*.97,top:r-.66,bot:.32,n:4},{z:p,cy:.64,w:m*.88,top:r-.72,bot:.24,n:3.2}],{segments:36,steps:4}),(e,t)=>t<.42?t7:d),g=m*.9,_=(r+i)/2,v=(i-r)/2,y=f?p-.06:c,b=[{z:a,cy:r+.01,w:g*.98,top:.012,bot:.012,n:5},{z:a+(o-a)*.5,cy:r+v*.55,w:g*.95,top:v*.55,bot:v*.55,n:5},{z:o,cy:_,w:g*.88,top:v,bot:v,n:5},{z:s,cy:_,w:g*.88,top:v,bot:v,n:5}];f?b.push({z:y-.08,cy:_-.02,w:g*.88,top:v*.95,bot:v*.95,n:5},{z:y,cy:_-.05,w:g*.86,top:v*.8,bot:v*.9,n:5}):b.push({z:s+(c-s)*.55,cy:r+v*.5,w:g*.93,top:v*.5,bot:v*.5,n:5},{z:c,cy:r+.01,w:g*.97,top:.012,bot:.012,n:5});let x=e=>Math.abs(e-a-.06)<.07||Math.abs(e-(o+s)/2+.05)<.05||Math.abs(e-(f?y-.12:s+.12))<.1,S=[h,w5(b8(b,{segments:36,steps:4}),(e,t,n)=>t>i-.05?d:t<r+.035?t7:Math.abs(e)>g*.6&&x(n)?d:e7)];for(let e of u)for(let t of[-1,1])S.push(Y(new pm(l+.07,20,0,Math.PI).rotateY(t*Math.PI/2).translate(t*(m+.005),l+.02,e),657930));return mb(S)}function a7(e,t,n,{truckFront:r=!1}={}){let i=e/2,a=t/2,o=[],s=[];o.push(Y(E5(t*.96,.18,.14,.05,0,.36,-i+.04),n7),Y(E5(t*.96,.18,.14,.05,0,.38,i-.04),n7)),r||o.push(Y(E5(t*.42,.12,.03,.02,0,n-.03,-i-.005),1118481)),o.push(Y(E5(.36,.09,.02,.01,0,.5,i+.03),0xf0f0e8));let c=[];for(let e of[-1,1])s.push(Y(E5(.3,.09,.04,.025,e*(a-.24),n,+-i),0xfff4dc)),c.push(Y(E5(.28,.1,.04,.025,e*(a-.22),n+.02,i+0),0xff1608));return{misc:mb(o),lights:mb(s),tails:mb(c)}}var o7=new Map;function s7(e,t,n){let r=e+`:`+t+`:`+n;if(!o7.has(r)){let i=new pm(e*.62,24).rotateY(n*Math.PI/2).translate(n*(t*.3+.015),0,0);i.userData.shared=!0,o7.set(r,i)}return o7.get(r)}var c7=new Map;function l7(e,t,n){let r=e+`:`+t+`:`+n;if(!c7.has(r)){let i=r7(e,t,0,0,0,n);i.userData.shared=!0,c7.set(r,i)}return c7.get(r)}var u7=new Map;function d7(e,t){let n=e+`:`+t;if(u7.has(n))return u7.get(n);let r,i=null,a=null,o=[],s=(e,t,n,r,i,a)=>{o.push({r:e,w:t,x:n,y:r,z:i,sx:a})};if(e===`car`||e===`hatch`||e===`police`){let n=e!==`hatch`,o=n?4.4:3.9,c=n?1.82:1.74,l=.32,u=n?[-1.38,1.38]:[-1.22,1.2];if(r=i7({L:o,W:c,belt:.92,roof:n?1.42:1.46,hoodZ:n?-.95:-.7,roofZ0:n?-.3:-.05,roofZ1:n?.75:1.4,tailZ:n?1.42:1.9,wheelR:l,wheelZ:u,color:t,hatch:!n}),e===`police`){let e=r.attributes.color,n=r.attributes.position,s=new W(1916047),l=new W(t);for(let t=0;t<n.count;t++){let r=n.getY(t),i=n.getX(t);Math.abs(e.getX(t)-l.r)<.02&&Math.abs(e.getY(t)-l.g)<.02&&Math.abs(i)>c/2-.14&&r>.6&&r<.8&&e.setXYZ(t,s.r,s.g,s.b)}i=Y(E5(1.1,.1,.26,.03,0,1.47,.1),2237222),a=a7(o,c,.72),a.bar=[Y(E5(.5,.09,.22,.03,-.27,1.55,.1),2117887),Y(E5(.5,.09,.22,.03,.27,1.55,.1),0xff2030)]}u.forEach(e=>[-1,1].forEach(t=>s(l,.22,t*(c/2-.11),l,e,t))),a||(a=a7(o,c,.72));let d=[],f=n?[-.35,.55]:[-.1];for(let e of[-1,1]){let r=n?-.95:-.7;d.push(Y(E5(.16,.1,.09,.03,e*(c/2+.06),.98,r+.22),t)),d.push(Y(E5(.012,.075,.07,.01,e*(c/2+.105),.98,r+.27),4212816)),d.push(Y(E5(.06,.03,.05,.01,e*(c/2+.02),.95,r+.2),t7));for(let t of f)d.push(Y(E5(.02,.028,.13,.01,e*(c/2+.004),.83,t),0x9aa0a8));d.push(Y(E5(.02,.045,o*.56,.015,e*(c/2+.002),.56,n?0:.1),t7)),d.push(Y(E5(.012,.014,n?1.95:2.1,.006,e*(c/2*.9+.004),.935,n?.22:.45),0xb8bec6))}d.push(Y(E5(.36,.09,.02,.01,0,.42,-o/2-.05),0xf0f0e8));for(let e of[-1,1])d.push(Y(new pm(.045,12).translate(e*(c/2-.25),.4,-o/2-.035).rotateY(0),0xdfe6ee));i=mb(i?[i,...d]:d)}else if(e===`pickup`){let e=5.4,n=1.98,o=.38,c=[-1.7,1.55];r=i7({L:e,W:n,belt:1.12,roof:1.78,hoodZ:-1.1,roofZ0:-.55,roofZ1:.25,tailZ:.38,wheelR:o,wheelZ:c,color:t,hatch:!1}),i=mb([Y(E5(1.8,.06,2,.02,0,1.05,1.55),1842206),Y(E5(.06,.4,.06,.02,0,1.3,.43),t7)]),c.forEach(e=>[-1,1].forEach(t=>s(o,.26,t*(n/2-.12),o,e,t))),a=a7(e,n,.86)}else if(e===`van`){let e=5.2,n=.36,o=e/2,c=[-1.65,1.65];r=mb([w5(b8([{z:-2.6,cy:.85,w:.88,top:.2,bot:.42,n:3.5},{z:-2.45,cy:.9,w:.98,top:.32,bot:.5,n:4.5},{z:-1.85,cy:1.2,w:1,top:.95,bot:.8,n:5.5},{z:2.5,cy:1.2,w:1,top:1,bot:.8,n:5.5},{z:o,cy:1.2,w:.94,top:.94,bot:.76,n:5}],{segments:40,steps:5}),(e,n,r)=>n<.5?t7:r<-2.6+.95&&n>1.15&&n<2&&Math.abs(e)<.86||r>-2.05&&r<-1.25&&n>1.3&&n<1.95&&Math.abs(e)>.8||r>-1&&r<2.1&&n>1.4&&n<1.85&&Math.abs(e)>.9?e7:t),...c.flatMap(e=>[-1,1].map(t=>Y(new pm(.43,20,0,Math.PI).rotateY(t*Math.PI/2).translate(t*1.005,.38,e),657930)))]);let l=[];for(let e of[-1,1])l.push(Y(E5(.025,.6,.72,.04,+e,1.63,-2.6+.97),e7)),l.push(Y(E5(.025,.44,1.2,.04,+e,1.63,-2.6+2.25),e7)),l.push(Y(E5(.025,.44,.9,.04,+e,1.63,1.6),e7)),l.push(Y(E5(.02,1.3,.02,.008,e*1.004,1.15,-2.6+1.4),1052948)),l.push(Y(E5(.02,1.3,.02,.008,e*1.004,1.15,-.98+1.1),1052948)),l.push(Y(E5(.03,.03,.18,.01,e*1.01,1.12,-1.35),2763566)),l.push(Y(E5(.04,.24,.14,.03,e*1.1,1.65,-2.05),1710878)),l.push(Y(E5(.12,.03,.03,.01,e*1.03,1.6,-2.02),1710878)),l.push(Y(E5(.025,.07,o*1.6,.02,e*1.003,.66,0),t7));l.push(Y(E5(1.5,.55,.025,.04,0,1.6,2.605),e7)),l.push(Y(E5(.02,1.35,.03,.008,0,1.15,2.612),1052948)),i=mb(l),c.forEach(e=>[-1,1].forEach(t=>s(n,.24,t*.88,n,e,t))),a=a7(e,2,.85)}else{let e=9.5,n=2.5,o=.5,c=[-3.55,2.15,3.45];r=mb([w5(b8([{z:-4.75,cy:1.55,w:1.15,top:1.35,bot:.95,n:6},{z:-4.63,cy:1.6,w:1.24,top:1.45,bot:1,n:7},{z:-2.65,cy:1.6,w:1.24,top:1.45,bot:1,n:7},{z:-2.55,cy:1.6,w:1.2,top:1.35,bot:.95,n:6}],{segments:40,steps:4}),(e,n,r)=>n<.85?t7:n>1.75&&n<2.65&&(r<-4.55||Math.abs(e)>1.1&&r<-3.65)?e7:t),w5(new y8(n,2.9,7,2,.05).translate(0,2.25,1.2),(e,t)=>t<.9?t7:0xe9e9e4),Y(new dm(2.3,.3,e).translate(0,.62,0),2236962)]);let l=[];for(let e=-1.9;e<4.5;e+=.62)for(let t of[-1,1])l.push(Y(E5(.03,2.75,.06,.01,t*1.262,2.25,e),0xcfd0cc));for(let e of[-1,1])l.push(Y(E5(.035,.32,6.8,.02,e*1.27,2.9,1.2),t)),l.push(Y(E5(.03,.05,6.8,.015,e*1.28,2.68,1.2),2763566)),l.push(Y(E5(.05,.08,2.6,.02,e*(n/2-.08),.62,.3),0x9aa0a8)),l.push(Y(E5(.05,.08,2.6,.02,e*(n/2-.08),.42,.3),0x9aa0a8)),l.push(Y(new mm(.28,.28,1.1,16).rotateX(Math.PI/2).translate(e*(n/2-.3),.75,-2.2),0xb8bec6)),l.push(Y(new mm(.07,.07,1.4,10).translate(e*(n/2-.12),3,-2.5),0xa8adb4)),l.push(Y(E5(.05,.42,.2,.03,e*1.45,2.35,-4.5),1710878)),l.push(Y(E5(.22,.04,.04,.015,e*1.33,2.5,-4.5),1710878)),l.push(Y(E5(.03,.55,.035,.01,e*.62,2,4.72),0x9aa0a8));l.push(Y(E5(.03,2.7,.03,.01,0,2.25,4.712),9079944)),l.push(Y(E5(2.3,.12,.1,.03,0,.55,4.75),0xc8c9c4)),l.push(Y(E5(1.5,.75,.04,.05,0,1.25,-4.76),1710878));for(let e=0;e<5;e++)l.push(Y(E5(1.42,.03,.03,.01,0,.97+e*.14,-4.785),0xb8bec6));l.push(Y(E5(2.05,.85,.03,.06,0,2.2,-4.762),e7)),l.push(Y(E5(2.2,.12,.25,.04,0,2.72,-4.73),t)),l.push(Y(E5(2.4,.3,.2,.05,0,.62,-4.79),2763566)),i=mb(l),c.forEach(e=>[-1,1].forEach(t=>s(o,.32,t*(n/2-.16),o,e,t))),a=a7(e,n,.95,{truckFront:!0})}let c=mb([a.misc,...i?[i]:[]]),l={body:r,misc:c,light:a.lights,tail:a.tails,wheels:o.map(e=>({...e,geo:l7(e.r,e.w,e.sx)})),bar:a.bar||null};for(let e of[r,c,a.lights,a.tails,...a.bar||[]])e.userData.shared=!0;return u7.set(n,l),l}var f7=null;function p7(){if(!f7){f7={paint:new tg({vertexColors:!0,metalness:.35,roughness:.32,clearcoat:1,clearcoatRoughness:.08}),misc:new eg({vertexColors:!0,metalness:.35,roughness:.5,side:2}),wheel:new eg({vertexColors:!0,metalness:.4,roughness:.55}),glow:new uf({vertexColors:!0,toneMapped:!1,color:new W(2,2,2)}),tail:new uf({vertexColors:!0,toneMapped:!1,color:new W(.9,.9,.9)}),blur:new eg({color:9343898,metalness:.5,roughness:.4,transparent:!0,opacity:.72,depthWrite:!1}),brake:new uf({vertexColors:!0,toneMapped:!1,color:new W(4.5,4.5,4.5)}),barA:new uf({vertexColors:!0,toneMapped:!1,color:new W(4,4,4)}),barB:new uf({vertexColors:!0,toneMapped:!1,color:new W(.25,.25,.25)})};let e=e=>{let t=`(vColor.b > vColor.r * 2.0 && max(vColor.r, max(vColor.g, vColor.b)) < 0.03)`;e.fragmentShader=e.fragmentShader.replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
 if ${t} roughnessFactor = 0.04;`).replace(`#include <lights_fragment_maps>`,`#include <lights_fragment_maps>
 if ${t} { radiance *= 4.5; }`)};f7.paint.onBeforeCompile=e,f7.paint.customProgramCacheKey=()=>`carpaint-glass`,f7.misc.onBeforeCompile=e,f7.misc.customProgramCacheKey=()=>`carmisc-glass`;for(let e of Object.values(f7))e.userData.shared=!0}return f7}function m7(e,t){let n=d7(e,t),r=p7(),i=new nl,a=new K(n.body,r.paint),o=new K(n.misc,r.misc),s=new K(n.light,r.glow),c=new K(n.tail,r.tail);a.castShadow=o.castShadow=!0,i.add(a,o,s,c);let l=n.wheels.map(e=>{let t=new K(e.geo,r.wheel);return t.position.set(e.x,e.y,e.z),t.castShadow=!0,t.add(new K(s7(e.r,e.w,e.sx),r.blur)),i.add(t),{m:t,r:e.r}});n.bar&&i.add(new K(n.bar[0],r.barA),new K(n.bar[1],r.barB));let u=0;return i.userData.lights={head:s,tail:c},i.userData.update=(e,t,n)=>{u-=t*e/l[0].r;for(let e of l)e.m.rotation.x=u;c.material=n?r.brake:r.tail},i}var h7={meadow:{skyTop:3108816,skyHorizon:0xbfdcf5,fog:0xc4dbee,fogNear:120,fogFar:1100,sun:{color:0xfff1d6,intensity:3,dir:[-.45,.75,-.5]},hemi:[0xcfe6ff,6060602,1.1],grass:[5603118,6983480,4549926],far:6258501,verge:9273187,hills:40,hillScale:1/260,mountains:[8229800,0x9fb2c4],clouds:.55,trees:[`oak`,`oak`,`poplar`,`bush`],treeDensity:1,houses:.6,fences:.5,rails:.35,poles:.5,rocks:.1,crops:.35,water:null,sunDisk:1,grade:{saturation:1.02,contrast:1.08}},coast:{skyTop:1860808,skyHorizon:0xcfe7f7,fog:0xd2e6f2,fogNear:150,fogFar:1300,sun:{color:0xfff4e0,intensity:3.2,dir:[.5,.7,-.45]},hemi:[0xd6ecff,7309904,1.15],grass:[7311170,8822864,6126648],tufts:[0xa89a50,0xb4a458,9866310,0xbca660],far:8032864,verge:0xcbb98d,hills:55,hillScale:1/220,mountains:[7637148,7769968],clouds:.35,trees:[`palm`,`pine`,`bush`],treeDensity:.7,houses:.45,fences:.2,rails:.75,poles:.3,rocks:.35,crops:0,water:{side:-1,color:1728390,level:-14},sunDisk:1,grade:{saturation:1.05,contrast:1.06}},desert:{skyTop:4030422,skyHorizon:0xf3dcc0,fog:0xecd6b8,fogNear:160,fogFar:1500,sun:{color:0xffe2b8,intensity:3.4,dir:[.35,.8,-.4]},hemi:[0xffe9cc,0xa86a3c,1.1],grass:[0xc98a52,0xd9a066,0xb87444],far:0xc78c5a,verge:0xd8b07a,hills:70,hillScale:1/300,mountains:[0xb0643c,0xd08a5c],clouds:.15,trees:[`cactus`,`cactus`,`shrub`,`rock`],treeDensity:.45,houses:.15,fences:.15,rails:.25,poles:.4,rocks:.8,crops:0,water:null,sunDisk:1,mesas:!0,grade:{saturation:1,contrast:1.1,gain:[1.04,1,.95]}},forest:{skyTop:3829944,skyHorizon:0xc8d8e4,fog:0xb4c7d3,fogNear:90,fogFar:900,sun:{color:0xfff0dc,intensity:2.7,dir:[-.3,.8,-.55]},hemi:[0xc4d8ea,4020780,1],grass:[4549418,5601842,3693090],far:4153396,verge:8022610,hills:95,hillScale:.005,mountains:[6124425,8361126],clouds:.6,trees:[`pine`,`pine`,`fir`,`oak`],treeDensity:1.7,houses:.25,fences:.15,rails:.7,poles:.3,rocks:.4,crops:0,water:null,sunDisk:1,snowCaps:!0,grade:{saturation:.98,contrast:1.1,lift:[0,.012,.025]}},dusk:{skyTop:2439800,skyHorizon:0xff9a52,fog:0xd98b62,fogNear:110,fogFar:1e3,sun:{color:0xffb070,intensity:2.4,dir:[.1,.22,-1]},hemi:[0xffc6a0,4866096,.9],grass:[7766062,9408314,6450216],far:8352836,verge:9072208,hills:35,hillScale:1/280,mountains:[6965866,0x9a5e6a],clouds:.5,trees:[`oak`,`poplar`,`bush`],treeDensity:.8,houses:.6,fences:.6,rails:.3,poles:.7,rocks:.1,crops:.6,water:null,sunDisk:1.4,lights:!0,grade:{saturation:1.08,contrast:1.08,gain:[1.05,.98,.92],bloom:.45}},city:{skyTop:3434680,skyHorizon:0xc9d5df,fog:0xbcc6cf,fogNear:90,fogFar:900,sun:{color:0xfff0dc,intensity:2.8,dir:[.4,.62,-.55]},hemi:[0xd0dcea,5266e3,1.05],grass:[5929530,6718527,5073970],far:6055504,verge:9145222,hills:12,hillScale:1/300,mountains:[8688806,0xa2b0c0],clouds:.45,trees:[`poplar`,`bush`,`oak`],treeDensity:.35,houses:.15,fences:.1,rails:.4,poles:.2,rocks:0,crops:0,water:null,sunDisk:1,city:!0,lights:!0,grade:{saturation:1,contrast:1.1,gain:[1,1,1.02]}},snow:{skyTop:4882376,skyHorizon:0xdce8f2,fog:0xd8e2ea,fogNear:110,fogFar:1e3,sun:{color:0xfff6ea,intensity:2.6,dir:[-.5,.45,-.6]},hemi:[0xe6f0ff,9082534,1.25],grass:[0xe9eef4,0xdde5ee,0xf3f6fa],far:0xd5dee8,verge:0xb9bcbf,hills:110,hillScale:1/190,mountains:[0xb9c8d8,0xdfe8f0],clouds:.5,trees:[`fir`,`fir`,`pine`],treeDensity:1.2,houses:.12,fences:.1,rails:.8,poles:.3,rocks:.3,crops:0,water:null,sunDisk:1,snowCaps:!0,snow:!0,snowTrees:!0,exposure:.92,grade:{saturation:.95,contrast:1.08,gain:[.97,1,1.04],lift:[0,.008,.02]}},autobahn:{skyTop:2910928,skyHorizon:0xc4dcf2,fog:0xc8dbea,fogNear:160,fogFar:1400,sun:{color:0xfff1d6,intensity:3.1,dir:[.3,.7,-.6]},hemi:[0xcfe6ff,6257216,1.1],grass:[6523444,7771966,5536300],far:6982220,verge:9407100,hills:25,hillScale:1/320,mountains:[8229800,0x9fb2c4],clouds:.4,trees:[`poplar`,`oak`,`bush`],treeDensity:.6,houses:.12,fences:.3,rails:1,poles:.4,rocks:0,crops:.5,water:null,sunDisk:1,gantries:!0,grade:{saturation:1.04,contrast:1.08}}};for(let[e,t]of Object.entries(h7))t.id=e;var g7=e=>h7[e]||h7.meadow,_7=(e,t,n)=>{let r=e>>16&255,i=e>>8&255,a=e&255,o=t>>16&255,s=t>>8&255,c=t&255;return Math.round(r+(o-r)*n)<<16|Math.round(i+(s-i)*n)<<8|Math.round(a+(c-a)*n)};function v7(e,t){let n={...e,sun:{...e.sun},grade:{...e.grade||{}},weather:t};if(n.stars=0,n.moon=0,n.cloudTint=0xfcfbf8,n.wet=0,n.night=!1,n.snowfall=e.snow?.6:0,e.snow&&(t===`rain`||t===`storm`)&&(n.skyTop=8359065,n.skyHorizon=0xc9d1d8,n.fog=0xc5ccd3,n.fogNear=15,n.fogFar=320,n.clouds=1.15,n.sunDisk=0,n.cloudTint=0xd5dbe0,n.sun.intensity=e.sun.intensity*.4,n.snowfall=1.6,t===`rain`))return n;if(e.snow||t!==`rain`&&t!==`storm`||(n.skyTop=5595243,n.skyHorizon=0x9aa3ab,n.fog=9279391,n.fogNear=30,n.fogFar=560,n.clouds=1.15,n.sunDisk=0,n.cloudTint=0xa9b0b7,n.sun.intensity=e.sun.intensity*.32,n.sun.color=0xdfe6ee,n.hemi=[0xb8c4cf,_7(e.hemi[1],3357235,.5),1.2],n.mountains=e.mountains.map(e=>_7(e,9279391,.55)),n.grade={...n.grade,saturation:.82,contrast:1.06,gain:[.97,1,1.03],bloom:.25},n.exposure=1.05,n.wet=1),t===`fog`&&(n.skyTop=_7(e.skyTop,0xc8d0d6,.7),n.skyHorizon=0xd4dade,n.fog=0xc4ccd1,n.fogNear=4,n.fogFar=230,n.clouds=.9,n.sunDisk=.35,n.cloudTint=0xe6e9ec,n.sun.intensity=e.sun.intensity*.5,n.hemi=[0xdfe6ea,_7(e.hemi[1],6975590,.4),1.35],n.grade={...n.grade,saturation:.86,contrast:1.02,bloom:.35},n.fogDense=!0),t===`night`||t===`storm`){let r=t===`storm`;n.night=!0,n.skyTop=r?329483:132625,n.skyHorizon=r?1448738:924723,n.fog=r?724756:660516,n.fogNear=r?20:40,n.fogFar=r?380:620,n.clouds=r?1.1:.3,n.cloudTint=r?1843496:2503242,n.sunDisk=0,n.stars=+!r,n.moon=+!r,n.sun={color:9414876,intensity:r?.12:.42,dir:[-.35,.62,-.7]},n.hemi=[r?3160138:3821434,724240,r?.4:.5],n.mountains=e.mountains.map(e=>_7(e,725536,.82)),n.far=_7(e.far,329740,.75),n.grade={...n.grade,saturation:.9,contrast:1.12,gain:[.95,.99,1.08],lift:[0,.004,.014],bloom:.75},n.exposure=1.18,n.lights=!0}return n}function y7(e,t,n=!1){let r=t===`high`?1400:t===`medium`?800:400,i=new Float32Array(r*4*3),a=new Float32Array(r*4*4),o=new Uint32Array(r*6);for(let e=0;e<r;e++){let t=e*4;o.set([t,t+1,t+2,t+1,t+3,t+2],e*6)}let s=new id;s.setAttribute(`position`,new _u(i,3).setUsage(oo)),s.setAttribute(`color`,new _u(a,4).setUsage(oo)),s.setIndex(new _u(o,1));let c=new uf({vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),l=new K(s,c);l.frustumCulled=!1,l.renderOrder=1;let u=0,d=new Map,f={},p=n?.05:.02;function m(t,n,r,i){let a=e.heightAt(t)+.02;return e.toWorld(t,n-r,f),i.l=[f.x,a,f.z],e.toWorld(t,n+r,f),i.r=[f.x,a,f.z],i}function h(e,t,n){let o=u;u=(u+1)%r;let c=o*12;i.set(e.l,c),i.set(e.r,c+3),i.set(t.l,c+6),i.set(t.r,c+9);let l=o*16;for(let e=0;e<4;e++)a.set([p,p,p,n],l+e*4);s.attributes.position.addUpdateRange(c,12),s.attributes.color.addUpdateRange(l,16),g=!0}let g=!1;return{mesh:l,update(e,t){g=!1,s.attributes.position.clearUpdateRanges(),s.attributes.color.clearUpdateRanges();for(let r of[...e.riders,...e.police]){if(Math.abs(r.s-t)>150||r.air>.12){d.delete(r);continue}let e=r.state===`crash`&&r.speed>3,i=r.state===`ride`&&r.brake>.75&&r.speed>14&&!r.offroad,a=r.state===`ride`&&(Math.abs(r.vx)>4.5||r.slide>.2)&&r.speed>18&&!r.offroad;if(!e&&!i&&!a){d.delete(r);continue}let o=e?.28:.07,s=n?.25:e?.55:i?.45:.35,c=d.get(r);if(!c){d.set(r,m(r.s,r.x,o,{s:r.s}));continue}if(r.s-c.s<.5)continue;let l=m(r.s,r.x,o,{s:r.s});r.s-c.s<8&&h(c,l,s),d.set(r,l)}g&&(s.attributes.position.needsUpdate=!0,s.attributes.color.needsUpdate=!0)},dispose(){s.dispose(),c.dispose()}}}function b7(e,t,n,r,i=8){let a=new U(...e),o=new U(...t),s=a.distanceTo(o),c=new mm(r,n,s,i,1,!0).translate(0,s/2,0);c.applyQuaternion(new as().setFromUnitVectors(new U(0,1,0),o.clone().sub(a).normalize())),c.translate(a.x,a.y,a.z);let l=new mh(r,i,5).translate(o.x,o.y,o.z);return mb([c.toNonIndexed(),l.toNonIndexed()])}var x7=(e,t)=>(e.setAttribute(`arm`,new _u(new Float32Array(e.attributes.position.count).fill(t),1)),e),S7=(e,t)=>{let n=new W(t),r=e.attributes.position.count,i=new Float32Array(r*3);for(let e=0;e<r;e++)n.toArray(i,e*3);return e.setAttribute(`color`,new _u(i,3)),e.index?e.toNonIndexed():e};function C7(e,t=!1){let n=[x7(new dh([[0,.9],[.155,.9],[.165,.98],[.145,1.08],[.17,1.24],[.195,1.38],[.17,1.45],[.07,1.5],[0,1.5]].map(([e,t])=>new H(e,t)),12).scale(t?1.12:1,1,t?.72:.62).toNonIndexed(),0)],r=[];for(let t of[-1,1]){let i=[t*.2,1.4,0],a,o;e?(a=[t*.36,1.66,.02],o=[t*.42,1.94,.04]):(a=[t*.24,1.13,.06],o=[t*.1,1.04,.24]);let s=e?t:t*2;n.push(x7(b7(i,a,.058,.05),s)),r.push(x7(S7(b7(a,o,.045,.038),0xd9a47e),s)),r.push(x7(S7(new mh(.045,8,6).scale(.8,1.2,.6).translate(o[0]*1.03,o[1]+(e?.05:0),o[2]+(e?0:.03)),0xd9a47e),s))}let i=mb(n),a=[];a.push(x7(S7(b7([0,1.47,0],[0,1.56,.01],.055,.05),0xd9a47e),0)),a.push(x7(S7(new mh(.105,12,10).scale(.9,1.12,1).translate(0,1.66,.01),0xd9a47e),0)),t?(a.push(x7(S7(new mh(.118,12,6,0,Math.PI*2,0,Math.PI*.52).scale(.95,1.15,1.05).translate(0,1.685,-.005),e?0xb8262e:3030098),0)),a.push(x7(S7(new mh(.035,8,6).translate(0,1.825,0),0xf2f2f2),0)),a.push(x7(S7(new hh(.07,.035,6,12).rotateX(Math.PI/2).translate(0,1.49,.005),e?2777e3:0xd8a020),0)),a.push(x7(S7(new dm(.07,.22,.03).translate(.04,1.36,.1),e?2777e3:0xd8a020),0))):a.push(x7(S7(new mh(.11,12,6,0,Math.PI*2,0,Math.PI*.5).scale(.92,1.1,1.05).translate(0,1.68,-.005),3811870),0)),a.push(x7(S7(new hm(.018,.04,5).rotateX(Math.PI/2).translate(0,1.65,.11),0xc8906c),0));for(let e of[-1,1])a.push(x7(S7(b7([e*.085,.95,0],[e*.09,.5,.01],.075,.058),2766160),0)),a.push(x7(S7(b7([e*.09,.5,.01],[e*.095,.08,0],.056,.045),2766160),0)),a.push(x7(S7(new dm(.1,.08,.26).translate(e*.095,.04,.05),1842206),0));let o=mb([...a,...r]);for(let e of[i,o])e.deleteAttribute(`uv`),e.computeVertexNormals();return{shirt:i,rest:o}}var w7={uT:{value:0}};function T7(e){let t=new ng(e===`rest`?{vertexColors:!0}:{});return t.onBeforeCompile=e=>{e.uniforms.uT=w7.uT,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
        uniform float uT;
        attribute float arm;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        float ph = float(gl_InstanceID) * 1.731;
        float hype = 0.5 + 0.5 * sin(uT * 0.7 + ph * 0.3);
        if (abs(arm) > 1.5) {
          // clapping: forearms swing in and out a little in front of the chest
          float sd = sign(arm);
          transformed.x -= sd * (0.5 + 0.5 * sin(uT * 11.0 + ph)) * 0.06 * hype * smoothstep(1.3, 1.0, transformed.y);
        } else if (abs(arm) > 0.5) {
          // wave: rotate the raised arm about the shoulder
          vec2 sh = vec2(arm * 0.2, 1.4);
          float a = arm * (sin(uT * 9.0 + ph) * 0.45 - 0.1) * hype;
          vec2 d = transformed.xy - sh;
          transformed.xy = sh + vec2(d.x * cos(a) - d.y * sin(a), d.x * sin(a) + d.y * cos(a));
        }
        transformed.y += max(0.0, sin(uT * 7.0 + ph)) * 0.16 * hype;`)},t.customProgramCacheKey=()=>`crowd-`+e,t}function E7(t,n,r,i,a=1,o=!1,s=!1){let c=new nl,l=[C7(!0,s),C7(!1,s)],u=T7(`shirt`),d=T7(`rest`),f=e(a^23532),p=t.halfWidth,m=i===`high`?1:i===`medium`?.6:.3,h=[[6,70,.9,[-1,1]],[r-70,r+25,1.1,[-1,1]]];for(let e=600;e<r-300;e+=700+f()*900)h.push([e,e+30+f()*30,.6,[f()<.5?-1:1]]);let g=[0xd23b3b,3108816,0xf2c230,3122778,0xf2f2f2,1908002,0xff7a2a,9060288,3524312],_=new tc,v=new as,y=new dc,b=new U,x=new U,S=new W,C={},w={},T=[];for(let[e,r,a,s]of h){let h=[];for(let i of s){let o=Math.round((r-e)*a*m);for(let a=0;a<o;a++){let a=e+f()*(r-e);if(a<0||a>t.length-5)continue;let o=3.2+f()*f()*6,s=n.clampLateral(Math.round(a/t.step),i*(p+o));Math.abs(s)<p+2.6||h.push({s:a,lat:s,side:i})}}if(h.length){for(let e of h)e.kind=f()<.55?0:1;for(let a=0;a<2;a++){let s=h.filter(e=>e.kind===a);if(!s.length)continue;let p=new op(l[a].shirt,u,s.length),m=new op(l[a].rest,d,s.length);s.forEach((e,r)=>{t.toWorld(e.s,e.lat,C),t.sample(e.s,w),x.set(C.x,n.height(e.s,e.lat)-.03,C.z),y.set(0,-w.heading+(e.side>0?-Math.PI/2:Math.PI/2)+(f()-.5)*.8,0),v.setFromEuler(y);let i=.88+f()*.22;b.set(i*(.9+f()*.25),i,i),_.compose(x,v,b),p.setMatrixAt(r,_),m.setMatrixAt(r,_),p.setColorAt(r,S.set(g[Math.floor(f()*g.length)]).multiplyScalar(o?.6:1));let a=f();m.setColorAt(r,a<.2?S.setRGB(.62,.5,.42):a<.35?S.setRGB(.8,.72,.66):S.setScalar(.85+f()*.3))});for(let t of[p,m])t.computeBoundingSphere(),t.castShadow=i===`high`,t.userData.s=(e+r)/2;c.add(p,m),T.push(p,m)}}}return{group:c,update(e,t){w7.uT.value+=e;for(let e of T)e.visible=Math.abs(e.userData.s-t)<380}}}var e9={uT:{value:0}};function t9(t=22,n=3){let r=e(n^45525),i=[],a=[],o=(e,t,n,r,o,s)=>{i.push(...e,...t,...n),a.push(r,o,s)};for(let e of[-1,1])o([0,0,-.12],[0,0,.12],[e*.55,0,.08],0,0,e),o([0,0,-.12],[e*.55,0,.08],[e*.28,0,-.02],0,e,e*.5);o([0,.02,-.2],[-.04,0,.18],[.04,0,.18],0,0,0);let s=new id;s.setAttribute(`position`,new G(i,3)),s.setAttribute(`wing`,new G(a,1)),s.computeVertexNormals();let c=new uf({color:2303531,side:2,fog:!0});c.onBeforeCompile=e=>{e.uniforms.uT=e9.uT,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uT;
attribute float wing;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        float ph = float(gl_InstanceID) * 2.17;
        // flap in bursts, glide in between
        float burst = smoothstep(-0.2, 0.4, sin(uT * 0.7 + ph));
        float beat = sin(uT * 11.0 + ph) * 0.9 * burst + 0.12;
        transformed.y += abs(wing) * beat * 0.5 * (abs(wing) > 0.75 ? 1.0 : 0.55);`)},c.customProgramCacheKey=()=>`birds`;let l=new op(s,c,t);l.frustumCulled=!1;let u=[0,1].map(()=>({c:new U,v:new U,placed:!1})),d=Array.from({length:t},(e,t)=>({f:t%2,o:new U((r()-.5)*16,(r()-.5)*5,(r()-.5)*16),w:r()*6})),f=new tc,p=new as,m=new dc,h=new U,g=new U(1.9,1.9,1.9),_=new U;return{mesh:l,update(e,t){e9.uT.value+=e;let n=e9.uT.value;t.getWorldDirection(_),_.y=0,_.normalize(),u.forEach((n,i)=>{let a=n.c.distanceTo(t.position),o=h.copy(n.c).sub(t.position).dot(_);if(!n.placed||a>320||o<-40){let e=i?1:-1;n.c.copy(t.position).addScaledVector(_,90+r()*90);let a=25+r()*50;n.c.x+=-_.z*e*a,n.c.z+=_.x*e*a,n.c.y=t.position.y+16+r()*18,n.v.set(-_.z*-e,0,_.x*-e).multiplyScalar(7+r()*4).addScaledVector(_,2),n.placed=!0}n.c.addScaledVector(n.v,e)}),d.forEach((e,t)=>{let r=u[e.f];h.copy(r.c).add(e.o),h.x+=Math.sin(n*.5+e.w)*2.5,h.y+=Math.sin(n*.8+e.w*1.7)*1.2,h.z+=Math.cos(n*.45+e.w)*2.5,m.set(Math.sin(n*.8+e.w)*.15,Math.atan2(-r.v.x,-r.v.z),Math.sin(n*.6+e.w)*.25,`YXZ`),p.setFromEuler(m),f.compose(h,p,g),l.setMatrixAt(t,f)}),l.instanceMatrix.needsUpdate=!0}}}function n9(t,n,r=4,i=9){let a=e(i^31518),o=[],s=new U(0,1,0);for(let e=0;e<70;e++){let e=new U(a()-.5,a()-.5,a()-.5).normalize().multiplyScalar(.25+a()*.2),t=new U(a()-.5,a()-.5,a()-.5).normalize().multiplyScalar(.3+a()*.22),n=t.clone().sub(e),r=n.length();o.push(new mm(.008,.012,r,3,1,!0).applyQuaternion(new as().setFromUnitVectors(s,n.normalize())).translate((e.x+t.x)/2,(e.y+t.y)/2,(e.z+t.z)/2))}let c=mb(o),l=new eg({color:0x9a7a4a,roughness:1}),u=new nl,d={},f={},p=Array.from({length:r},()=>{let e=new K(c,l);e.castShadow=!0,e.scale.setScalar(.9+a()*.8);let t=new nl;return t.add(e),u.add(t),{m:e,holder:t,s:0,lat:0,v:0,y:0,vy:0,live:!1,delay:a()*4}}),m=(e,n)=>{let r=a()<.5?-1:1;e.s=n+110+a()*120,e.lat=-r*(t.halfWidth+5+a()*8),e.v=r*(4+a()*3.5),e.y=0,e.vy=0,e.live=!0};return{group:u,update(e,r){for(let i of p){if(!i.live){i.delay-=e,i.holder.visible=!1,i.delay<=0&&m(i,r);continue}i.lat+=i.v*e,i.s+=Math.sin(i.lat*.3)*.6*e,i.vy-=9.8*e,i.y+=i.vy*e,i.y<=0&&(i.y=0,i.vy=a()<.35?1.5+a()*2.5:0);let o=.45*i.m.scale.x,s=Math.abs(i.lat)<=t.halfWidth+1?t.heightAt(i.s):n.height(i.s,i.lat);t.toWorld(i.s,i.lat,d),t.sample(i.s,f),i.holder.position.set(d.x,s+o+i.y,d.z),i.holder.rotation.y=-f.heading,i.m.rotation.z-=i.v/o*e,i.m.rotation.x+=.4*e,i.holder.visible=!0,(i.s<r-20||Math.abs(i.lat)>t.halfWidth+30)&&(i.live=!1,i.delay=1+a()*5)}}}}var r9={};function i9(e=`dot`){if(e===`disc`)return i9(`dot`);if(r9[e])return r9[e];let t=document.createElement(`canvas`);t.width=t.height=128;let n=t.getContext(`2d`);if(e===`dot`||e===`disc`){let e=n.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,`rgba(255,255,255,1)`),e.addColorStop(.12,`rgba(255,255,255,0.75)`),e.addColorStop(.35,`rgba(255,255,255,0.18)`),e.addColorStop(1,`rgba(255,255,255,0)`),n.fillStyle=e,n.fillRect(0,0,128,128)}else if(e===`pool`){let e=n.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,`rgba(255,255,255,0.85)`),e.addColorStop(.45,`rgba(255,255,255,0.32)`),e.addColorStop(1,`rgba(255,255,255,0)`),n.fillStyle=e,n.fillRect(0,0,128,128)}else if(e===`beam`){let e=n.createImageData(128,128);for(let t=0;t<128;t++){let n=1-t/127;for(let r=0;r<128;r++){let i=(r-63.5)/63.5,a=.12+n*.88,o=Math.max(0,1-(Math.abs(i)/a)**2),s=Math.sin(Math.min(1,n*1.25)*Math.PI*.5)**.6*(1-n)**1.4,c=Math.min(1,o*s*1.6),l=(t*128+r)*4;e.data[l]=e.data[l+1]=e.data[l+2]=255,e.data[l+3]=Math.round(c*255)}}n.putImageData(e,0,0)}let r=new sm(t);return r.colorSpace=eo,r.userData.shared=!0,r9[e]=r,r}var a9=new Map;function o9(e,t=1,n=`dot`,r=!0){let i=`${e}|${t}|${n}|${r}`;if(a9.has(i))return a9.get(i);let a={map:i9(n),color:new W(e).multiplyScalar(t),transparent:!0,depthWrite:!1,depthTest:r,blending:2,toneMapped:!1},o=n===`dot`?new hd(a):n===`disc`?new uf({...a,side:0}):new uf({...a,side:2,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4});return o.userData.shared=!0,a9.set(i,o),o}function s9(t,n=!1,r=!1){let i=Math.round((t===`high`?9e3:t===`medium`?5e3:2200)*(n?1.3:1)),a=new Float32Array(i*2*3),o=new Float32Array(i*2),s=e(99);for(let e=0;e<i;e++){let t=s(),n=s(),r=s();for(let i=0;i<2;i++)a.set([t,n,r],(e*2+i)*3),o[e*2+i]=i}let c=new id;c.setAttribute(`position`,new _u(a,3)),c.setAttribute(`end`,new _u(o,1));let l=new Th({transparent:!0,depthWrite:!1,fog:!1,uniforms:{time:{value:0},cam:{value:new U},camVel:{value:new U},box:{value:new U(36,20,36)},fall:{value:n?13:11},wind:{value:new U(1.2,0,.6)},color:{value:new W(r?7174796:0xc4ccd6)},opacity:{value:r?.42:.34},flash:{value:0}},vertexShader:`
      attribute float end;
      uniform float time, fall;
      uniform vec3 cam, camVel, box, wind;
      varying float vA;
      void main() {
        vec3 sd = position;
        float sp = fall * (0.85 + fract(sd.x * 13.7) * 0.3);
        vec3 p = sd * box + wind * time - vec3(0.0, sp * time, 0.0);
        vec3 rel = mod(p - cam + box * 0.5, box) - box * 0.5;
        rel.y += 3.0;   // more rain in front of / below the eye than far above
        vec3 v = vec3(wind.x, -sp, wind.z) - camVel;
        float vl = length(v);
        vec3 wp = cam + rel + (v / vl) * min(2.4, 0.03 * vl + 0.25) * end;
        vec4 mv = viewMatrix * vec4(wp, 1.0);
        gl_Position = projectionMatrix * mv;
        float d = length(rel);
        vA = smoothstep(box.x * 0.5, box.x * 0.2, d) * smoothstep(0.4, 1.6, -mv.z) * mix(1.0, 0.25, end);
      }`,fragmentShader:`
      uniform vec3 color;
      uniform float opacity, flash;
      varying float vA;
      void main() {
        gl_FragColor = vec4(color * (1.0 + flash * 2.5), opacity * vA);
        #include <colorspace_fragment>
      }`}),u=new Tp(c,l);u.frustumCulled=!1,u.renderOrder=5;let d=new U,f=!0;return{mesh:u,update(e,t,n=0){let r=l.uniforms;if(r.time.value+=e,!f&&e>0){let n=t.position.clone().sub(d).divideScalar(e);n.length()<200&&r.camVel.value.lerp(n,Math.min(1,e*8))}f=!1,d.copy(t.position),r.cam.value.copy(t.position),r.flash.value=n},dispose(){c.dispose(),l.dispose()}}}function c9(t,n){let r=n===`high`?260:n===`medium`?150:70,i=new Float32Array(r*3),a=new Float32Array(r),o=new id;o.setAttribute(`position`,new _u(i,3)),o.setAttribute(`life`,new _u(a,1));let s=new Th({transparent:!0,depthWrite:!1,fog:!0,uniforms:Sh.merge([q.fog,{scale:{value:300},color:{value:new W(0xdfe6ee)}}]),vertexShader:`
      attribute float life;
      uniform float scale;
      varying float vL;
      #include <fog_pars_vertex>
      void main() {
        vL = life;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = scale * (0.05 + (1.0 - life) * 0.11) / -mvPosition.z;
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }`,fragmentShader:`
      uniform vec3 color;
      varying float vL;
      #include <fog_pars_fragment>
      void main() {
        vec2 c = gl_PointCoord - 0.5;
        c.y *= 2.2;   // squashed ring = lying on the road
        float r = length(c);
        float ring = smoothstep(0.5, 0.36, r) * smoothstep(0.18, 0.34, r);
        if (ring < 0.01) discard;
        gl_FragColor = vec4(color, ring * vL * 0.5);
        #include <fog_fragment>
      }`}),c=new im(o,s);c.frustumCulled=!1;let l=e(7),u={},d=Array.from({length:r},()=>({t:l(),max:.18+l()*.2}));return{mesh:c,update(e,n,c){s.uniforms.scale.value=c*.9;for(let o=0;o<r;o++){let r=d[o];if(r.t-=e,r.t<=0){r.max=.18+l()*.2,r.t=r.max;let e=n-4+l()*38,a=(l()*2-1)*(t.halfWidth+1.2);t.toWorld(e,a,u),i[o*3]=u.x,i[o*3+1]=t.heightAt(e)+.04,i[o*3+2]=u.z}a[o]=Math.max(0,r.t/r.max)}o.attributes.position.needsUpdate=!0,o.attributes.life.needsUpdate=!0},dispose(){o.dispose(),s.dispose()}}}function l9(t,n,r,i=1,a=null,o=!1,s=!0){let c=new nl,l=e(i^6715),u=t.halfWidth,d=[],f=40,p=1;for(;f<n+200;){let e=o||Math.sin(f/900+i)>.2;d.push({s:f,side:p,x:p*(u+.9)}),f+=o?15+l()*3:e?34+l()*8:62+l()*26,p=e?-p:l()<.75?p:-p}let m={},h={},g=new mm(.07,.1,7.2,8).translate(0,3.6,0),_=new dm(1.7,.09,.12).translate(-.8,7.1,0),v=new dm(.62,.12,.28).translate(-1.45,7,0),y=new fh(.5,.2).rotateX(Math.PI/2).translate(-1.45,6.93,0),b=new eg({color:5922662,metalness:.6,roughness:.5}),x=s?new uf({color:new W(0xffd9a0).multiplyScalar(5),toneMapped:!1,side:2}):new eg({color:0xd8d4c8,roughness:.3,metalness:.1,side:2}),S=d.length,C=new op(g,b,S),w=new op(_,b,S),T=new op(v,b,S),E=new op(y,x,S),D=new uf({map:i9(`pool`),color:new W(0xffc887).multiplyScalar(.8),transparent:!0,depthWrite:!1,blending:2,toneMapped:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),O=[],k=[],A=[],j=(e,n)=>(Math.abs(n)<=u+.3||!a?t.heightAt(e):a.height(e,n))+.06,M=new tc,N=new as,P=new dc,F=new U(1,1,1),I=new U,L=[];d.forEach((e,n)=>{t.toWorld(e.s,e.x,m),t.sample(e.s,h);let r=t.heightAt(e.s);P.set(0,-h.heading+(e.side>0?0:Math.PI),0),N.setFromEuler(P),I.set(m.x,r,m.z),M.compose(I,N,F),C.setMatrixAt(n,M),w.setMatrixAt(n,M),T.setMatrixAt(n,M),E.setMatrixAt(n,M);let i=e.x-e.side*1.45,a=O.length/3;for(let n=0;n<=8;n++)for(let r=0;r<=8;r++){let a=(r/8-.5)*13,o=(n/8-.5)*15;t.toWorld(e.s+o,i+a,m),O.push(m.x,j(e.s+o,i+a),m.z),k.push(r/8,n/8)}for(let e=0;e<8;e++)for(let t=0;t<8;t++){let n=a+e*9+t;A.push(n,n+8+1,n+1,n+1,n+8+1,n+8+2)}t.toWorld(e.s,i,m),e.wx=m.x,e.wy=r+6.85,e.wz=m.z,L.push(m.x,r+6.88,m.z)});let ee=new id;ee.setAttribute(`position`,new G(O,3)),ee.setAttribute(`uv`,new G(k,2)),ee.setIndex(A);let R=new K(ee,D);for(let e of[C,w,T])e.castShadow=!s&&r===`high`,e.receiveShadow=!1;c.add(C,w,T,E);for(let e of[C,w,T,E])e.frustumCulled=!1;if(!s)return{group:c,lamps:d,update(){}};c.add(R);let te=new id;te.setAttribute(`position`,new G(L,3));let ne=new im(te,new Ep({map:i9(`dot`),color:new W(0xffc887).multiplyScalar(1.6),size:4.2,sizeAttenuation:!0,transparent:!0,depthWrite:!1,blending:2,toneMapped:!1}));ne.frustumCulled=!1,c.add(ne);for(let e of[C,w,T,E,R])e.frustumCulled=!1;let re=r===`high`?4:r===`medium`?2:0,ie=[];for(let e=0;e<re;e++){let e=new h_(0xffc887,0,26,1.6);c.add(e),ie.push(e)}let ae=0;return{group:c,lamps:d,update(e){if(ie.length){for(;ae<d.length-1&&d[ae+1].s<e-8;)ae++;for(;ae>0&&d[ae].s>e-8;)ae--;for(let e=0;e<ie.length;e++){let t=d[ae+e],n=ie[e];t?(n.position.set(t.wx,t.wy-.3,t.wz),n.intensity=60):n.intensity=0}}}}}var u9={front:new fh(1,1).rotateY(Math.PI),back:new fh(1,1)};u9.front.userData.shared=u9.back.userData.shared=!0;function d9(e,{head:t=[],tail:n=[],beam:r=null,headSize:i=.9,tailSize:a=.55,headStrength:o=2.2}){let s=[];for(let[n,r,a]of t){let t=new K(u9.front,o9(0xfff1d8,o,`disc`));t.position.set(n,r,a),t.scale.setScalar(i),e.add(t),s.push(t)}for(let[t,r,i]of n){let n=new K(u9.back,o9(0xff2a14,1.6,`disc`));n.position.set(t,r,i),n.scale.setScalar(a),e.add(n),s.push(n)}if(r){let[t,n,i,a]=r,o=new K(new fh(i,n).rotateX(-Math.PI/2).translate(0,.05,t-n/2),o9(0xfff0d0,a,`beam`)),c=o.geometry.attributes.uv;for(let e=0;e<c.count;e++)c.setY(e,1-c.getY(e));e.add(o),s.push(o)}return s}function f9(e){let t=4+Math.random()*6,n=0,r=[];return{update(i){if((n+=i)>t){n=0,t=7+Math.random()*12;let i=.6+Math.random()*.4;r=[{at:0,v:i},{at:.12,v:i*.4},{at:.22,v:i}],e&&e(i)}let a=0;for(let e of r){let t=n-e.at;t>=0&&t<.45&&(a=Math.max(a,e.v*Math.exp(-t*9)))}return a}}}function p9(t,n=1,r=!1){let i=Math.round((t===`high`?6e3:t===`medium`?3500:1600)*n),a=new Float32Array(i*3),o=e(31);for(let e=0;e<i*3;e++)a[e]=o();let s=new id;s.setAttribute(`position`,new _u(a,3));let c=new Th({transparent:!0,depthWrite:!1,fog:!1,uniforms:{time:{value:0},cam:{value:new U},box:{value:new U(40,22,40)},wind:{value:new U(1.6*n,0,.8*n)},scale:{value:600},color:{value:new W(r?8425640:0xffffff)},opacity:{value:r?.55:.85}},vertexShader:`
      uniform float time, scale;
      uniform vec3 cam, box, wind;
      varying float vA;
      void main() {
        vec3 sd = position;
        float fall = 1.2 + fract(sd.x * 17.3) * 0.9;
        vec3 p = sd * box + wind * time - vec3(0.0, fall * time, 0.0);
        p.x += sin(time * 1.3 + sd.y * 40.0) * 0.6;
        p.z += cos(time * 1.1 + sd.z * 40.0) * 0.6;
        vec3 rel = mod(p - cam + box * 0.5, box) - box * 0.5;
        rel.y += 3.0;
        vec4 mv = viewMatrix * vec4(cam + rel, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = scale * (0.035 + fract(sd.z * 9.1) * 0.03) / max(0.5, -mv.z);
        vA = smoothstep(box.x * 0.5, box.x * 0.2, length(rel)) * smoothstep(0.3, 1.2, -mv.z);
      }`,fragmentShader:`
      uniform vec3 color;
      uniform float opacity;
      varying float vA;
      void main() {
        float r = length(gl_PointCoord - 0.5);
        float a = smoothstep(0.5, 0.15, r);
        gl_FragColor = vec4(color, a * opacity * vA);
        #include <colorspace_fragment>
      }`}),l=new im(s,c);return l.frustumCulled=!1,l.renderOrder=5,{mesh:l,update(e,t,n){c.uniforms.time.value+=e,c.uniforms.cam.value.copy(t.position),c.uniforms.scale.value=n*.9},dispose(){s.dispose(),c.dispose()}}}var m9={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},h9=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},g9=new g_(-1,1,1,-1,0,1),_9=new class extends id{constructor(){super(),this.setAttribute(`position`,new G([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new G([0,2,0,0,2,0],2))}},v9=class{constructor(e){this._mesh=new K(_9,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,g9)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},y9=class extends h9{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Th?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Sh.clone(e.uniforms),this.material=new Th({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new v9(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},b9=class extends h9{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},x9=class extends h9{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},S9=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new H);this._width=n.width,this._height=n.height,t=new Ts(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:xr}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new y9(m9),this.copyPass.material.blending=0,this.timer=new C_}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}b9!==void 0&&(r instanceof b9?n=!0:r instanceof x9&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new H);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},C9=class extends h9{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new W}render(e,t,n){let r=e.autoClear,i,a;e.autoClear=!1,this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},w9={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new W(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},T9=class e extends h9{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new H(256,256):new H(e.x,e.y),this.clearColor=new W(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ts(i,a,{type:xr,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new Ts(i,a,{type:xr,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new Ts(i,a,{type:xr,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=w9;this.highPassUniforms=Sh.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Th({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new H(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Sh.clone(m9.uniforms),this.blendMaterial=new Th({uniforms:this.copyUniforms,vertexShader:m9.vertexShader,fragmentShader:m9.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new W,this._oldClearAlpha=1,this._basic=new uf,this._fsQuad=new v9(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new H(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new Th({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new H(.5,.5)},direction:{value:new H(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Th({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};T9.BlurDirectionX=new H(1,0),T9.BlurDirectionY=new H(0,1);var E9={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},eS=class extends h9{constructor(){super(),this.isOutputPass=!0,this.uniforms=Sh.clone(E9.uniforms),this.material=new Eh({name:E9.name,uniforms:this.uniforms,vertexShader:E9.vertexShader,fragmentShader:E9.fragmentShader}),this._fsQuad=new v9(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},fs.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},tS={name:`GradeShader`,uniforms:{tDiffuse:{value:null},speed:{value:0},time:{value:0},vignette:{value:.32},contrast:{value:1.06},saturation:{value:1.08},lift:{value:new U(.01,.012,.02)},gain:{value:new U(1.02,1,.97)},flash:{value:0},sunPos:{value:new H(.5,.5)},sunVis:{value:0},sunTint:{value:new U(1,.92,.75)},aspect:{value:1.6},heat:{value:0},horizon:{value:.6}},vertexShader:`
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float speed, time, vignette, contrast, saturation, flash, sunVis, aspect, heat, horizon;
    uniform vec2 sunPos;
    uniform vec3 lift, gain, sunTint;
    varying vec2 vUv;
    void main() {
      vec2 dir = vUv - 0.5;
      float dist = length(dir * vec2(1.0, 0.8));
      vec2 uv0 = vUv;
      if (heat > 0.001) {
        // heat shimmer: a thin wobbling band just below the horizon (hot tarmac in the distance)
        float band = smoothstep(0.075, 0.0, abs(vUv.y - horizon + 0.025)) * heat;
        uv0.x += sin(vUv.y * 520.0 + time * 9.0) * 0.0011 * band + sin(vUv.y * 190.0 - time * 5.0 + vUv.x * 30.0) * 0.0007 * band;
        uv0.y += sin(vUv.x * 260.0 + time * 7.0) * 0.0006 * band;
      }
      vec3 c = texture2D(tDiffuse, uv0).rgb;
      #if TAPS > 0
        float amt = speed * smoothstep(0.22, 0.7, dist) * 0.045;
        if (amt > 0.0005) {
          for (int i = 1; i <= TAPS; i++) c += texture2D(tDiffuse, vUv - dir * amt * float(i) / float(TAPS)).rgb;
          c /= float(TAPS + 1);
        }
      #endif
      #if SHAFTS > 0
        if (sunVis > 0.001) {
          // occlusion: how bright the sky is right at the sun (trees, hills and riders block it)
          float occ = 0.0;
          for (int k = 0; k < 5; k++) {
            vec2 o = vec2(float(k % 3) - 1.0, float(k / 3) - 0.5) * 0.012;
            occ += smoothstep(0.72, 0.95, dot(texture2D(tDiffuse, sunPos + o).rgb, vec3(0.333)));
          }
          float vis = sunVis * occ / 5.0;
          if (vis > 0.001) {
            // light shafts: march towards the sun and gather the bright sky between the occluders
            vec2 step = (sunPos - vUv) / float(SHAFTS) * 0.85;
            vec2 sp = vUv;
            float acc = 0.0, w = 1.0;
            for (int i = 0; i < SHAFTS; i++) {
              sp += step;
              vec3 sc = texture2D(tDiffuse, sp).rgb;
              acc += smoothstep(0.78, 0.98, dot(sc, vec3(0.333))) * w;
              w *= 0.94;
            }
            vec2 toSun = (vUv - sunPos) * vec2(aspect, 1.0);
            float fall = exp(-dot(toSun, toSun) * 2.2);
            c += sunTint * acc / float(SHAFTS) * 0.32 * fall * vis;
            // lens ghosts along the line through the screen centre
            vec2 axis = vec2(0.5) - sunPos;
            for (int g = 0; g < 4; g++) {
              float f = g == 0 ? 0.55 : g == 1 ? 1.15 : g == 2 ? 1.5 : 1.9;
              float rad = g == 0 ? 0.035 : g == 1 ? 0.06 : g == 2 ? 0.022 : 0.09;
              vec2 gp = sunPos + axis * f;
              float dd = length((vUv - gp) * vec2(aspect, 1.0));
              vec3 gc = g == 0 ? vec3(0.5, 0.9, 0.6) : g == 1 ? vec3(0.9, 0.6, 0.4) : g == 2 ? vec3(0.6, 0.7, 1.0) : vec3(0.7, 0.55, 0.9);
              c += gc * (smoothstep(rad, rad * 0.6, dd) * 0.035 + smoothstep(rad * 1.2, rad, dd) * smoothstep(rad * 0.8, rad, dd) * 0.03) * vis;
            }
            // veiling glare: the whole image washes slightly when looking into the sun
            float centre = 1.0 - smoothstep(0.0, 0.7, length((sunPos - 0.5) * vec2(aspect, 1.0)));
            c = mix(c, sunTint, 0.06 * vis * centre);
          }
        }
      #endif
      float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
      c = mix(vec3(l), c, saturation);
      c = (c - 0.5) * contrast + 0.5;
      c = c * gain + lift * (1.0 - c);
      c *= 1.0 - vignette * smoothstep(0.3, 0.85, dist);
      c = mix(c, vec3(0.75, 0.05, 0.02), flash * smoothstep(0.2, 0.8, dist));
      float n = fract(sin(dot(vUv * 1000.0 + time, vec2(12.9898, 78.233))) * 43758.5453);
      c += (n - 0.5) * 0.014;
      gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
    }`};function nS(e,t,n,r,i={}){if(r===`low`)return null;try{let i=e.getDrawingBufferSize(new H),a=e.extensions,o=a.has(`EXT_color_buffer_float`)||a.has(`EXT_color_buffer_half_float`),s=new Ts(i.x,i.y,{type:o?xr:mr,samples:4}),c=new S9(e,s),l=new C9(t,n);c.addPass(l);let u=null;if(o){if(u=new T9(new H(i.x,i.y),r===`high`?.32:.26,.5,.92),r!==`high`){let e=u.setSize.bind(u);u.setSize=(t,n)=>e(Math.max(64,t/2),Math.max(64,n/2)),u.setSize(i.x,i.y)}c.addPass(u)}c.addPass(new eS);let d=new y9({...tS,defines:{TAPS:r===`high`?6:3,SHAFTS:r===`high`?24:12}});c.addPass(d);let f=d.uniforms;return{composer:c,setScene(e,t){l.scene=e,l.camera=t},setGrade(e){(e={contrast:1.06,saturation:1.08,vignette:.32,lift:[.01,.012,.02],gain:[1.02,1,.97],bloom:.32,...e}).contrast!=null&&(f.contrast.value=e.contrast),e.saturation!=null&&(f.saturation.value=e.saturation),e.vignette!=null&&(f.vignette.value=e.vignette),e.lift&&f.lift.value.set(...e.lift),e.gain&&f.gain.value.set(...e.gain),e.bloom!=null&&u&&(u.strength=e.bloom*(r===`high`?1:.8))},setHeat(e,t){f.heat.value=e,f.horizon.value=t},setSun(e,t,n,r){f.sunPos.value.set(e,t),f.sunVis.value=n,r&&f.sunTint.value.set(r.r,r.g,r.b)},update(e,t,n){f.time.value=(f.time.value+e)%100,f.speed.value=t,f.flash.value=n},setSize(e,t,n){c.setPixelRatio(n),c.setSize(e,t),f.aspect.value=e/Math.max(1,t)},render(e){c.render(e)},dispose(){c.dispose(),s.dispose()}}}catch(e){return console.warn(`post-processing disabled:`,e&&e.message),null}}var rS=420;function iS(e,t){let n=t.quality,r=new d3({canvas:e,antialias:!1,powerPreference:`high-performance`,stencil:!1});r.outputColorSpace=eo,r.toneMapping=4,r.toneMappingExposure=1,r.shadowMap.enabled=n!==`low`,r.shadowMap.type=1;let i=n===`high`?2:n===`medium`?1.6:1,a=1,o=new d_(64,16/9,.1,5e3),s=null,c=null,l=null,u=null;function d(){let t=e.clientWidth||window.innerWidth,n=e.clientHeight||window.innerHeight;r.setPixelRatio(Math.min(window.devicePixelRatio||1,i)*a),r.setSize(t,n,!1),l&&l.setSize(t,n,r.getPixelRatio()),o.aspect=t/n,o.userData.baseFov=o.aspect<1?80:62,o.updateProjectionMatrix()}let f=null;function p(e){e.traverse(e=>{e.geometry&&!e.geometry.userData.shared&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(e=>{if(!e.userData.shared){for(let t of[`map`,`normalMap`,`roughnessMap`,`alphaMap`])e[t]&&!e[t].userData.shared&&e[t].dispose();e.dispose()}})}),e.userData.envRT&&e.userData.envRT.dispose()}function m(){s&&(p(s),s=null,c=null)}let h=0,g=()=>new Promise(e=>{let t=!1,n=()=>{t||(t=!0,e())};requestAnimationFrame(()=>setTimeout(n,0)),setTimeout(n,120)});function _(e,t=!1){let n=v(e);return t&&(d9(n.bike,{head:[n.headPos],tail:[[0,1.075,1]],headSize:.75,tailSize:.42}),e.isPlayer||d9(n.root,{beam:[-1,16,6,.32]})),n}function v(e){let t=e.isPlayer?0xffd23f:new W(e.color).offsetHSL(.08,0,.12).getHex();return S5({color:e.isPlayer&&e.paint!=null?e.paint:e.isPlayer||e.isCop?e.bike.color:new W(e.color).offsetHSL(0,0,-.05).getHex(),accent:e.isPlayer?e.bike.accent:0xf2f2f2,riderColor:e.isCop?1916047:e.color,helmetColor:e.isCop?0xf4f4f4:t,quality:n,isCop:!!e.isCop,number:e.id%99||1,kind:e.isCop?`sport`:e.bike&&e.bike.cls===`Einsteiger`||!e.isPlayer&&!e.human&&e.id%3==1?`naked`:e.bike&&e.bike.cls===`Superbike`?`super`:`sport`})}let y={},b={},x=e=>e.state===`ride`&&e.safeT>0&&e.safeT*7%1<.38;function S(e,t,n,r,i=0,a=0){t.toWorld(n,r,y),t.sample(n,b),e.position.set(y.x,b.y+a,y.z),e.rotation.order=`YXZ`,e.rotation.set(b.pitch,-b.heading-i,0)}function C(e,t){let n=null,r=64,i=t=>{if(t===e||t.state===`crash`)return;let i=t.s-e.s,a=t.x-e.x,o=i*i+a*a*4;o<r&&i>-6&&(r=o,n=Math.atan2(-a,Math.max(.3,i)))};for(let e of t.riders)i(e);for(let e of t.police)i(e);return n===null?null:n-(e.yaw||0)}let w=new U,T=new U,E=new U,D=new U,O=[`tv`,`heli`,`low`,`tv`,`chase`,`side`],k=new U;function A(e,t,n){let r=c.rc||(c.rc={kind:`tv`,t:0,dur:0,n:0,anchorS:0,side:1,h:2,fov:50,pos:new U,init:!1});r.t+=t;let i=n.halfWidth,a=r.kind===`tv`&&e.s>r.anchorS+10;(c.rcCut||r.t>r.dur||a)&&(c.rcCut=!1,r.n++,r.kind=O[(r.n*7+Math.floor(Math.random()*2))%O.length],r.t=0,r.dur=2.2+Math.random()*1.4,r.side=Math.random()<.5?-1:1,r.anchorS=e.s+Math.max(8,e.speed*1.1)+Math.random()*10,r.h=1.4+Math.random()*2.6,r.init=!1),n.toWorld(e.s,e.x,y);let o=n.sample(e.s,b).y+(e.air||0);if(E.set(y.x,o+.9,y.z),r.kind===`tv`){n.toWorld(r.anchorS,r.side*(i+5.5),y),k.set(y.x,n.heightAt(r.anchorS)+r.h,y.z);let e=k.distanceTo(E);r.fov+=(Math.max(14,Math.min(60,900/Math.max(6,e)))-r.fov)*Math.min(1,t*4)}else r.kind===`heli`?(n.toWorld(e.s-11,e.x+r.side*7,y),k.set(y.x,o+8,y.z),r.fov=48):r.kind===`low`?(n.toWorld(e.s+4.2,e.x+r.side*1.4,y),k.set(y.x,n.heightAt(e.s+4.2)+.42,y.z),E.y-=.25,r.fov=62):r.kind===`side`?(n.toWorld(e.s+1.5,e.x+r.side*4.2,y),k.set(y.x,o+1.1,y.z),r.fov=58):(n.toWorld(e.s-5.5,e.x*.9,y),k.set(y.x,o+2.1,y.z),n.toWorld(e.s+10,e.x,y),E.set(y.x,n.sample(e.s+10,b).y+1,y.z),r.fov=64);!r.init||r.kind===`tv`?(r.pos.copy(k),r.init=!0):r.pos.lerp(k,Math.min(1,t*8)),T.copy(r.pos)}function j(e){let{head:t,tail:n}=e.userData.lights;t.geometry.computeBoundingBox(),n.geometry.computeBoundingBox();let r=t.geometry.boundingBox,i=n.geometry.boundingBox,a=(r.min.y+r.max.y)/2,o=(i.min.y+i.max.y)/2,s=r.max.x-.14,c=i.max.x-.13;d9(e,{head:[[-s,a,r.min.z-.05],[s,a,r.min.z-.05]],headSize:.7,headStrength:1.6,beam:[r.min.z,26,9,.45]});let l=d9(e,{tail:[[-c,o,i.max.z+.05],[c,o,i.max.z+.05]],tailSize:.7});e.userData.tailGlows=l}function M(e,t,n,r){let{b:i,g:a,r:o}=c.ghost,s=a.d.length/4,l=Math.max(0,e.time*a.hz),u=Math.min(s-1,Math.floor(l)),d=Math.min(s-1,u+1),f=l-Math.floor(l),p=e=>a.d[u*4+e]+(a.d[d*4+e]-a.d[u*4+e])*f;o.s=e.countdown>0?a.d[0]:p(0),o.x=p(1),o.lean=p(2),o.speed=e.countdown>0?0:p(3);let m=u>=s-1;i.root.visible=!m&&Math.abs(o.s-n.s)<250&&!(Math.abs(o.s-n.s)<2.5&&Math.abs(o.x-n.x)<.8),i.root.visible&&(S(i.root,r,o.s,o.x,0),i.update(o,t,{}))}let N=new U;function P(e,t,n){let i=c.fx;if(i.flash=i.lightning?i.lightning.update(e):0,i.rain&&i.rain.update(e,o,i.flash),i.snow&&i.snow.update(e,o,r.domElement.height),i.splashes&&i.splashes.update(e,t.s,r.domElement.height),i.lamps&&i.lamps.update(t.s),i.spot){let e=c.bikes.get(t)||c.cops.get(t);e&&t.state!==`crash`?(e.bike.updateWorldMatrix(!0,!1),i.spot.position.copy(N.set(0,.95,-.9).applyMatrix4(e.bike.matrixWorld)),i.spot.target.position.copy(N.set(0,0,-26).applyMatrix4(e.root.matrixWorld)),i.spot.intensity=260):i.spot.intensity=0}c.sky.material.uniforms.flash.value=i.flash,c.hemi.intensity=i.theme.hemi[2]*(1+i.flash*6)}let F=16,I=0,L=new U,ee=new W,R=new Map;return{renderer:r,camera:o,setRace:async function(e,t=()=>{}){let i=++h,a=async(e,n)=>{if(t(e,n),await g(),i!==h)throw Error(`superseded`)};f&&(p(f),f=null),m(),await a(.04,`Himmel`);let v=v7(g7(e.trackDef.theme),e.weather||`clear`),y=new dl;f=y,y.fog=new ul(v.fog,v.fogNear,v.fogFar),y.background=new W(v.fog);let b=g3(v,n),x=new r0(r),S=new dl,C=g3(v,`low`);S.add(C.mesh);let w=new K(new pm(3e3,16).rotateX(-Math.PI/2),new uf({color:v.far}));w.position.y=-20,S.add(w);let T=x.fromScene(S,.02);y.environment=T.texture,y.userData.envRT=T,y.environmentIntensity=.55,x.dispose(),y.add(b.mesh);let E=v3(v,e.trackDef.seed,n);y.add(E);let D=new Eg(v.hemi[0],v.hemi[1],v.hemi[2]);y.add(D);let O=new v_(v.sun.color,v.sun.intensity);O.castShadow=n!==`low`;let k=n===`high`?2048:1024;O.shadow.mapSize.set(k,k);let A=O.shadow.camera;A.left=-38,A.right=38,A.top=38,A.bottom=-38,A.near=1,A.far=500,O.shadow.bias=-5e-4,O.shadow.normalBias=.04,y.add(O,O.target);let j=e.trackDef.seed;await a(.14,`Gelände`);let M=sb(e.track,v,j,n);await a(.26,`Asphalt`);let N=cb(e.track,v,M,r,n);y.add(N.group),await a(.5,`Bäume & Häuser`);let P=m8(e.track,v,M,e.roadside,r,n,e.finishS);if(y.add(P.group),v.night){let e=new Map;P.group.traverse(t=>{if(!t.isMesh)return;let n=t=>!t||!t.isMeshBasicMaterial||!t.map||t.toneMapped===!1?t:(e.has(t)||e.set(t,new eg({map:t.map,roughness:.35,metalness:.2,side:t.side,envMapIntensity:.2})),e.get(t));t.material=Array.isArray(t.material)?t.material.map(n):n(t.material)})}let F={skid:y7(e.track,n,!!v.wet),crowd:E7(e.track,M,e.finishS,n,j,v.night,!!v.snow)};y.add(F.skid.mesh,F.crowd.group),v.mesas&&!v.wet&&(F.weeds=n9(e.track,M,n===`low`?2:4,j),y.add(F.weeds.group)),v.night||v.wet||v.fogDense||v.snowfall||n===`low`||(F.birds=t9(n===`high`?22:12,j),y.add(F.birds.mesh));let I={rain:null,splashes:null,lamps:null,spot:null,lightning:null,flash:0,theme:v};v.wet&&(I.rain=s9(n,e.weather===`storm`,v.night),I.splashes=c9(e.track,n),y.add(I.rain.mesh,I.splashes.mesh)),v.snowfall&&(I.snow=p9(n,v.snowfall,v.night),y.add(I.snow.mesh)),v.night?(I.lamps=l9(e.track,e.finishS,n,j,M,!!v.city),y.add(I.lamps.group),I.spot=new p_(0xfff1dc,260,110,.42,.55,1.25),y.add(I.spot,I.spot.target)):v.city&&(I.lamps=l9(e.track,e.finishS,n,j,M,!0,!1),y.add(I.lamps.group)),e.weather===`storm`&&(I.lightning=f9(e=>{u&&u(e)})),await a(.74,`Motorräder`);let L=new Map;for(let t of e.riders)L.set(t,_(t,v.night));let ee={race:e,pickups:aS(y,e),theme:v,sky:b,mountains:E,sun:O,hemi:D,road:N,terrain:M,scenery:P,bikes:L,cars:new Map,cops:new Map,envRT:T,camState:null,particles:oS(y,v),shake:0,fx:I,details:F};y.add(...[...L.values()].map(e=>e.root)),await a(.84,`Shader`);try{await r.compileAsync(y,o)}catch{}if(i!==h)throw Error(`superseded`);f=null,s=y,c=ee,l?l.setScene(y,o):l=nS(r,y,o,n),l&&l.setGrade(v.grade||{}),r.toneMappingExposure=v.exposure||1,d(),t(1,`Los`)},sync:function(e,t,n=`chase`,r=null){if(!c||c.race!==e)return;let i=e.track,a=r||e.player;c.player=a;let l=n===`cockpit`;for(let n of e.riders){let r=c.bikes.get(n),o=Math.abs(n.s-a.s)<rS;r.root.visible=o&&!x(n),o&&(S(r.root,i,n.s,n.x,n.state===`crash`?0:n.yaw,n.air),r.update(n,t,{cockpit:l&&n.isPlayer,look:C(n,e)}))}let u=new Set;for(let n of e.police){u.add(n);let r=c.cops.get(n);r||(r=_(n,c.theme.night),c.cops.set(n,r),s.add(r.root)),S(r.root,i,n.s,n.x,n.state===`crash`?0:n.yaw,n.air),r.root.visible=!x(n),r.update(n,t,{look:C(n,e)})}for(let[e,t]of c.cops)u.has(e)||(s.remove(t.root),t.dispose(),c.cops.delete(e));if(e.traffic){let n=new Set;for(let r of e.traffic.cars){n.add(r.id);let e=c.cars.get(r.id);if(e||(e=m7(r.kind,r.color),c.theme.night&&j(e),c.cars.set(r.id,e),s.add(e)),S(e,i,r.s,r.x,r.yaw??(r.dir<0?Math.PI:0)),e.visible=Math.abs(r.s-a.s)<620,e.visible){let n=r.braking||r.brakeT>0;if(e.userData.update(t,r.speed,n),e.userData.tailGlows)for(let t of e.userData.tailGlows)t.scale.setScalar(n?1.25:.7)}}for(let[e,t]of c.cars)n.has(e)||(s.remove(t),c.cars.delete(e))}let d=Math.min(1,a.speed/75)*12;o.fov+=((o.userData.baseFov||62)+(l?6:0)+d-o.fov)*Math.min(1,t*3),o.near=l?.05:.1,o.updateProjectionMatrix();let f=c.camState||(c.camState={x:a.x,s:a.s,y:0,roll:0,air:0});if(f.x+=(a.x-f.x)*Math.min(1,t*(l?20:5)),f.air+=((a.air||0)*(l?1:.55)-f.air)*Math.min(1,t*(l?25:9)),f.roll+=((l?-a.lean*.55:-a.lean*.04)-f.roll)*Math.min(1,t*6),n===`replay`)A(a,t,i);else if(l&&a.state!==`crash`)i.toWorld(a.s-.2,f.x,y),i.sample(a.s,b),T.set(y.x,b.y+1.55+f.air,y.z),i.toWorld(a.s+30,f.x*.9+a.vx*1.2,y),E.set(y.x,i.sample(a.s+30,b).y+1,y.z);else{let e=4.7+Math.min(1.2,a.speed/50);i.toWorld(a.s-e,f.x*.88,y);let t=i.sample(a.s-e,b).y,n=i.sample(a.s,b).y;T.set(y.x,Math.max(t,n)+1.95+f.air,y.z),i.toWorld(a.s+10,f.x*.95,y),E.set(y.x,i.sample(a.s+10,b).y+1,y.z)}if(n===`replay`)o.position.copy(T),o.up.set(0,1,0),o.lookAt(E),o.fov=c.rc.fov,o.updateProjectionMatrix();else{c.shake=Math.max(0,c.shake-t*2.5);let e=c.shake*.25+(a.offroad?.04*Math.min(1,a.speed/20):0);e>0&&T.add(D.set((Math.random()-.5)*e,(Math.random()-.5)*e,(Math.random()-.5)*e)),o.position.copy(T),o.up.set(0,1,0),o.lookAt(E),o.rotateZ(f.roll)}c.sky.mesh.position.copy(o.position),c.sky.material.uniforms.time.value+=t,c.mountains.position.set(o.position.x,c.terrain.minY-5,o.position.z),c.road.ground.position.x=o.position.x,c.road.ground.position.z=o.position.z,c.road.water&&(c.road.water.position.x=o.position.x,c.road.water.position.z=o.position.z),c.road.update(t,o.position),c.scenery.update(a.s),gb.value+=t,i.toWorld(a.s+12,a.x,y);let p=i.sample(a.s,b).y;c.sun.target.position.set(y.x,p,y.z),c.sun.position.set(y.x+c.sky.sunDir.x*200,p+c.sky.sunDir.y*200,y.z+c.sky.sunDir.z*200),c.particles.update(t,e,i,o),c.pickups.update(t,a,i),function(e){let t=p7(),n=Math.floor(e*5)%2==0;t.barA.color.setScalar(n?4:.25),t.barB.color.setScalar(n?.25:4)}(performance.now()/1e3),P(t,a,i),c.ghost&&M(e,t,a,i),c.details.skid.update(e,a.s),c.details.crowd.update(t,a.s),c.details.birds&&c.details.birds.update(t,o),c.details.weeds&&c.details.weeds.update(t,a.s)},render:function(e=1/60){if(s){if(l){let t=c.player;l.update(e,t?Math.max(0,(t.speed-30)/45):0,t&&t.hitFlash>0?t.hitFlash*1.2:0);let n=c.theme;if(n&&c.sky&&n.sunDisk>0&&!n.night&&!n.fogDense){L.copy(c.sky.sunDir).multiplyScalar(1e3).add(o.position).project(o);let e=Math.max(Math.abs(L.x),Math.abs(L.y)),t=L.z<1?(1-Math.min(1,Math.max(0,(e-1)/.35)))*Math.min(1,n.sunDisk)*(n.wet?.3:1):0;l.setSun(L.x*.5+.5,L.y*.5+.5,t,ee.set(n.sun.color))}else l.setSun(.5,.5,0);n&&n.mesas&&!n.night&&!n.wet&&!n.fogDense?(o.getWorldDirection(L),L.y=0,L.normalize().multiplyScalar(2e3).add(o.position).project(o),l.setHeat(.9,L.y*.5+.5)):l.setHeat(0,.5),l.render(e)}else r.render(s,o);F+=(e*1e3-F)*.05,(I+=e)>1.5&&!t.fixedRes&&(I=0,F>22&&a>.55?(a=Math.max(.55,a-.1),d()):F<15&&a<1&&(a=Math.min(1,a+.05),d()))}},resize:d,quality:n,bikeThumb:function(e,t,n=`sport`){let i=e+`:`+t+`:`+n;if(R.has(i))return R.get(i);let a=new dl,o=S5({color:e,accent:t,riderColor:2236962,helmetColor:2236962,quality:`high`,number:0,kind:n});o.update({speed:.5,lean:0,wobble:0,punchT:0,punchSide:0,state:`ride`,hitFlash:0},1/60,{}),o.rider.visible=!1,o.root.rotation.y=-1.95,a.add(o.root),a.add(new Eg(0xcfe0ff,3156e3,1.4));let s=new v_(0xfff2e0,3.2);s.position.set(3,4,3),a.add(s);let c=new v_(0x9fc4ff,2.4);c.position.set(-3,2,-4),a.add(c);let l=new K(new pm(1.5,32).rotateX(-Math.PI/2),new uf({color:0,transparent:!0,opacity:.45}));l.scale.set(1.1,1,.5),l.position.y=.002,a.add(l);let u=new d_(22,2.8,.1,50);u.position.set(0,1,4.7),u.lookAt(0,.66,0);let d=new Ts(840,300,{samples:4,type:mr}),f=r.getRenderTarget(),p=r.getClearColor(new W),m=r.getClearAlpha(),h=``;try{r.setRenderTarget(d),r.setClearColor(0,0),r.clear(),r.render(a,u);let e=new Uint8Array(1008e3);r.readRenderTargetPixels(d,0,0,840,300,e);let t=document.createElement(`canvas`);t.width=840,t.height=300;let n=t.getContext(`2d`),i=n.createImageData(840,300),o=new Uint8Array(256);for(let e=0;e<256;e++){let t=e/255,n=t*1.15/(1+t*.35);o[e]=Math.round(255*Math.min(1,n<=.0031308?n*12.92:1.055*n**(1/2.4)-.055))}for(let t=0;t<300;t++){let n=(299-t)*420*8,r=t*420*8;for(let t=0;t<3360;t+=4){let a=e[n+t+3];i.data[r+t]=o[e[n+t]],i.data[r+t+1]=o[e[n+t+1]],i.data[r+t+2]=o[e[n+t+2]],i.data[r+t+3]=a}}n.putImageData(i,0,0),h=t.toDataURL(`image/png`)}catch{h=``}return r.setRenderTarget(f),r.setClearColor(p,m),d.dispose(),o.dispose(),l.geometry.dispose(),l.material.dispose(),R.set(i,h),h},get scene(){return s},get perf(){return{frameAvg:F,resScale:a}},set onLightning(e){u=e},setGhost(e){if(!c)return;let t=S5({color:0x9fd8ff,accent:0xffffff,riderColor:0x9fd8ff,helmetColor:0xffffff,quality:`low`,number:0});t.root.traverse(e=>{if(!e.isMesh)return;let t=(Array.isArray(e.material)?e.material:[e.material]).map(e=>{let t=e.clone();return t.userData={},t.transparent=!0,t.opacity=.32,t.depthWrite=!1,t.emissive&&(t.emissive.set(3837183),t.emissiveIntensity=.6),t});e.material=Array.isArray(e.material)?t:t[0],e.castShadow=!1,e.renderOrder=3}),s.add(t.root),c.ghost={b:t,g:e,r:{state:`ride`,speed:0,lean:0,yaw:0,punchT:0,kickT:0,weapon:null,boost:!1,hitFlash:0,wobble:0}}},project(t){if(!c)return null;let n=c.bikes.get(t)||c.cops.get(t);if(!n||!n.root.visible)return null;w.set(0,2.15,0),n.root.localToWorld(w);let r=w.distanceTo(o.position);return w.project(o),w.z>1||Math.abs(w.x)>1.1||Math.abs(w.y)>1.1||r>90?null:{x:(w.x*.5+.5)*e.clientWidth,y:(-w.y*.5+.5)*e.clientHeight,scale:14/Math.max(6,r)}},shake(e){c&&(c.shake=Math.max(c.shake,e))},replayCut(){c&&(c.rcCut=!0)},replayEnd(){c&&(c.rc=null,c.camState=null)},puff(e,t,n){c&&c.particles.emit(e,t.track,n)},dispose(){m(),l&&(l.dispose(),l=null)}}}function aS(e,t){let n=_5(),r=new eg({vertexColors:!0,roughness:.45,metalness:.4,emissive:3351040,emissiveIntensity:.6}),i=new mm(.13,.13,.42,18),a=new mm(.06,.08,.08,12).translate(0,.25,0),o=new eg({color:1994751,roughness:.25,metalness:.6,emissive:670362,emissiveIntensity:.8}),s=new eg({color:0xdddddd,roughness:.3,metalness:.9}),c=new ph(.42,.62,32).rotateX(-Math.PI/2),l=e=>new uf({color:new W(e).multiplyScalar(1.15),transparent:!0,opacity:.6,blending:2,depthWrite:!1,toneMapped:!1}),u=l(0xffb020),d=l(3186943),f={},p={},m=t.pickups.map(l=>{let m=new nl,h=new nl;if(l.kind===`nitro`)h.add(new K(i,o),new K(a,s)),h.position.y=.75;else{let e=new K(n[l.kind],r);e.rotation.z=.5,e.position.y=.35,h.add(e),h.position.y=.95}h.traverse(e=>{e.isMesh&&(e.castShadow=!0)});let g=new K(c,l.kind===`nitro`?d:u);return g.position.y=.04,m.add(h,g),t.track.toWorld(l.s,l.x,f),t.track.sample(l.s,p),m.position.set(f.x,t.track.heightAt(l.s),f.z),m.rotation.y=-p.heading,e.add(m),{pk:l,g:m,spin:h,ring:g}}),h=0;return{update(e,t){h+=e;for(let e of m){let n=Math.abs(e.pk.s-t.s)<380;e.g.visible=n&&e.pk.takenT<=0,e.g.visible&&(e.spin.rotation.y=h*2.2+e.pk.i,e.spin.position.y+=(.85+Math.sin(h*2.5+e.pk.i)*.08+(e.pk.kind===`nitro`?-.1:.1)-e.spin.position.y)*.2,e.ring.scale.setScalar(1+Math.sin(h*4+e.pk.i)*.08))}}}}function oS(e,t={}){let n=document.createElement(`canvas`);n.width=n.height=64;let r=n.getContext(`2d`),i=r.createRadialGradient(32,32,2,32,32,30);i.addColorStop(0,`rgba(255,255,255,0.9)`),i.addColorStop(1,`rgba(255,255,255,0)`),r.fillStyle=i,r.fillRect(0,0,64,64);let a=new sm(n),o=[];for(let n=0;n<(t.wet?170:90);n++){let t=new nf(new hd({map:a,transparent:!0,depthWrite:!1,opacity:0}));t.visible=!1,e.add(t),o.push({m:t,life:0,max:1,vx:0,vy:0,vz:0,grow:1})}let s=0,c={};function l(e,n,r,i,a,c,l,u,d,f,p=!1,m=.7){let h=o[s=(s+1)%o.length];h.m.position.set(e,n,r),h.m.material.color.set(i),p?h.m.material.color.multiplyScalar(3):t.night&&h.m.material.color.multiplyScalar(.3),h.m.material.blending=p?2:1,h.m.material.toneMapped=!p,h.m.scale.setScalar(a),h.m.visible=!0,Object.assign(h,{life:c,max:c,vx:l,vy:u,vz:d,grow:f,size:a,alpha:m})}let u=0,d=t.night?4871266:0xc9d1da,f=t.night?5919044:0xc8b496;return{emit(e,n,r){n.toWorld(r.s,r.x,c);let i=n.sample(r.s).y;if(e===`crash`)for(let e=0;e<12;e++)l(c.x+(Math.random()-.5),i+.4,c.z+(Math.random()-.5),0xb8aa98,1.2,1.4,(Math.random()-.5)*3,1+Math.random()*1.5,(Math.random()-.5)*3,2.2);if(e===`crash`)for(let e=0;e<10;e++)l(c.x,i+.4,c.z,0xffb040,.18,.45,(Math.random()-.5)*9,Math.random()*4,(Math.random()-.5)*9,.1,!0);if(e===`spark`)for(let e=0;e<10;e++)l(c.x,i+.6,c.z,0xffb040,.16,.35,(Math.random()-.5)*7,Math.random()*3.5,(Math.random()-.5)*7,.1,!0);if(e===`land`)for(let e=0;e<8;e++)l(c.x+(Math.random()-.5)*.5,i+.15,c.z+(Math.random()-.5)*.5,t.wet?d:0xc4c0b8,.5,.5,(Math.random()-.5)*3,.5+Math.random(),(Math.random()-.5)*3,2.2,!1,.4);if(e===`hit`)for(let e=0;e<6;e++)l(c.x,i+1.3,c.z,0xfff0d0,.3,.22,(Math.random()-.5)*5,Math.random()*2.5,(Math.random()-.5)*5,1.2,!0)},update(e,n,r,i){if((u+=e)>.05){u=0;let e=n.player;if(t.wet&&n.traffic){for(let t of n.traffic.cars)if(!(t.parked||t.speed<10||Math.abs(t.s-e.s)>90))for(let e of[-.75,.75]){r.toWorld(t.s-t.dir*2.1,t.x+e,c);let n=r.sample(t.s).y;l(c.x,n+.3,c.z,d,.7,.5,(Math.random()-.5)*1.6,1,(Math.random()-.5)*1.6,2.4,!1,.3)}}for(let i of n.riders)if(!(Math.abs(i.s-e.s)>120)){if(i.state===`crash`){if(i.speed>5&&!i.offroad&&!t.wet&&Math.random()<.8){r.toWorld(i.s,i.x,c);let e=r.sample(i.s).y;for(let t=0;t<3;t++)l(c.x,e+.15,c.z,0xffa040,.11,.3+Math.random()*.2,(Math.random()-.5)*4,.6+Math.random()*2.2,(Math.random()-.5)*4,.05,!0)}}else if(!(i.state!==`ride`||i.air>.12)){if(!i.offroad&&!t.wet&&Math.abs(i.lean)>.6&&i.speed>20&&Math.random()<.55){r.toWorld(i.s-.05,i.x+Math.sign(i.lean)*.62,c);let e=r.sample(i.s).y;for(let t=0;t<2;t++)l(c.x,e+.04,c.z,0xffb050,.07,.18+Math.random()*.15,(Math.random()-.5)*2.5,.4+Math.random()*1.2,(Math.random()-.5)*2.5,.05,!0)}if(i.slide>.25&&!i.offroad&&!t.wet){r.toWorld(i.s-.7,i.x,c);let e=r.sample(i.s).y;l(c.x,e+.2,c.z,0xd8d8d8,.45,.6,(Math.random()-.5)*1.4,.7,(Math.random()-.5)*1.4,2.6,!1,.2+.25*i.slide)}if(i.offroad&&i.speed>5){r.toWorld(i.s-.8,i.x,c);let e=r.sample(i.s).y;l(c.x,e+.3,c.z,t.wet?7168338:f,.9,.9,(Math.random()-.5)*1.5,.8,(Math.random()-.5)*1.5,2.5)}else if(t.wet&&i.speed>12){let e=Math.min(1,(i.speed-12)/40);r.toWorld(i.s-1,i.x+(Math.random()-.5)*.2,c);let t=r.sample(i.s).y;Math.random()<.6&&l(c.x,t+.2,c.z,d,.35+e*.35,.45,Math.random()-.5,.6+e*1.2,Math.random()-.5,2.4,!1,.28)}}}}for(let t of o){if(t.life<=0){t.m.visible&&(t.m.visible=!1);continue}t.life-=e;let n=t.life/t.max;t.m.position.x+=t.vx*e,t.m.position.y+=t.vy*e,t.m.position.z+=t.vz*e,t.grow<.5&&(t.vy-=9.8*e),t.m.scale.setScalar(t.size*(1+(1-n)*t.grow)),t.m.material.opacity=n*t.alpha}}}}var sS=(e,t,n,r)=>{let i=t-e,a=r*n;return Math.abs(i)<=a?t:e+Math.sign(i)*a};function cS(e,{autoGas:t=!1}={}){let n=0,r=0,i=0,a=0,o=0,s=!1;for(let t of e)n=Math.max(n,t.throttle||0),r=Math.max(r,t.brake||0),Math.abs(t.steer||0)>Math.abs(i)&&(i=t.steer),t.punch&&(a=t.punch),t.kick&&(o=t.kick),t.nitro&&(s=!0);return t&&(n=r>.05?0:1),{throttle:n,brake:r,steer:i,punch:a,kick:o,nitro:s}}var lS=`button:not([disabled]), [data-action]:not([disabled]):not([data-action=""])`;function uS(e,t,n,r){let i=e.x+e.w/2,a=e.y+e.h/2,o=-1,s=1/0;return t.forEach((e,t)=>{let c=e.x+e.w/2-i,l=e.y+e.h/2-a,u=c*n+l*r;if(u<=4)return;let d=u+Math.abs(c*r-l*n)*2.2;d<s&&(s=d,o=t)}),o}var dS={falke:{harm:[1,.55,.3,.2,.1],sub:.45,lump:0,roar:.35,lo:42,hi:190,cut:.9},viper:{harm:[1,.7,.5,.25,.15,.1],sub:.35,lump:0,roar:.4,lo:48,hi:230,cut:1},nomad:{harm:[1,.5,.65,.35,.3,.2,.12],sub:.3,lump:0,roar:.45,lo:55,hi:290,cut:1.15},blitz:{harm:[1,.45,.25,.6,.2,.3],sub:.7,lump:.55,roar:.5,lo:34,hi:170,cut:.85},titan:{harm:[1,.6,.7,.5,.4,.3,.25,.15],sub:.35,lump:0,roar:.55,lo:60,hi:330,cut:1.3},phantom:{harm:[1,.75,.6,.55,.45,.35,.3,.2,.12],sub:.3,lump:0,roar:.6,lo:66,hi:370,cut:1.45}},fS=e=>dS[e&&e.id]||dS.falke,pS=e=>e.toLocaleString(`de-DE`)+` €`,mS=e=>Math.round(e*3.6),hS=e=>String(e).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),gS=e=>`#`+e.toString(16).padStart(6,`0`),_S=20,vS=Object.keys(w),yS=[`ride`,`crash`,`finished`],bS=[`s`,`x`,`yaw`,`lean`,`speed`,`vx`,`punchT`,`punchSide`,`kickT`,`kickSide`,`hitFlash`,`wobble`,`crashT`,`crashSpeed`,`crashSide`,`brake`,`health`,`air`,`safeT`,`slide`],xS=new Set([`s`,`x`,`yaw`,`lean`,`speed`,`vx`,`punchT`,`kickT`,`hitFlash`,`wobble`,`crashT`,`brake`,`health`,`air`,`safeT`,`slide`]),SS=class{constructor(e){this.race=e,this.frames=[],this.events=[],this.next=0,this.carInfo=new Map,this.copIds=new Set}capture(){let e=this.race;if(e.countdown>0)return;for(let t of e.events)t.type===`hit`&&(t.knockedOut||t.target.isPlayer||t.attacker.isPlayer)?this.events.push({t:e.time,type:t.knockedOut?`ko`:`hit`,a:t.attacker.id,b:t.target.id,kick:!!t.kick,weapon:t.weapon||null,player:t.target.isPlayer||t.attacker.isPlayer}):t.type===`crash`?this.events.push({t:e.time,type:`crash`,b:t.rider.id,cause:t.cause,player:!!t.rider.isPlayer}):t.type===`finish`&&t.rider.isPlayer&&this.events.push({t:e.time,type:`finish`,b:t.rider.id,player:!0,place:t.place});if(e.time<this.next)return;this.next=e.time+1/_S;let t=e.riders.map(e=>this.packRider(e)),n=e.police.map(e=>(this.copIds.add(e.id),{id:e.id,d:this.packRider(e)})),r=[];if(e.traffic)for(let t of e.traffic.cars)this.carInfo.has(t.id)||this.carInfo.set(t.id,{kind:t.kind,color:t.color,dir:t.dir,len:t.len,width:t.width,parked:!!t.parked}),r.push(t.id,t.s,t.x,t.speed,t.yaw??(t.dir<0?Math.PI:0),t.braking||t.brakeT>0?1:0);this.frames.push({t:e.time,riders:t,cops:n,cars:Float32Array.from(r)})}packRider(e){let t=new Float32Array(bS.length+4);for(let n=0;n<bS.length;n++)t[n]=e[bS[n]]||0;return t[bS.length]=Math.max(0,yS.indexOf(e.state)),t[bS.length+1]=e.weapon?vS.indexOf(e.weapon)+1:0,t[bS.length+2]=+!!e.boost|(e.offroad?2:0)|(e.finished?4:0),t[bS.length+3]=e.nitro||0,t}get duration(){return this.frames.length?this.frames[this.frames.length-1].t-this.frames[0].t:0}clips(e=6){let t=this.events.filter(e=>e.type===`ko`||e.type===`crash`||e.type===`hit`&&e.player),n=e=>(e.type===`ko`?3:e.type===`crash`?2:1)+(e.player?3:0),r=[...t].sort((e,t)=>n(t)-n(e)).slice(0,e).sort((e,t)=>e.t-t.t),i=this.frames.length?this.frames[0].t:0,a=this.frames.length?this.frames[this.frames.length-1].t:0,o=[];for(let e of r){let t={t0:Math.max(i,e.t-2.4),t1:Math.min(a,e.t+2.2),slow:[e.t-.35,e.t+1.3],focus:e.b,event:e},n=o[o.length-1];n&&t.t0<n.t1?n.t1=Math.max(n.t1,t.t1):o.push(t)}let s=this.events.find(e=>e.type===`finish`);return s&&o.push({t0:Math.max(i,s.t-5),t1:Math.min(a,s.t+1.8),slow:[s.t-.6,s.t+.6],focus:s.b,event:s}),!o.length&&a-i>1&&o.push({t0:Math.max(i,a-12),t1:a,slow:null,focus:this.race.player.id,event:null}),o}frameAt(e){let t=this.frames,n=0,r=t.length-1;if(r<0)return-1;if(e<=t[0].t)return 0;if(e>=t[r].t)return r;for(;r-n>1;){let i=n+r>>1;t[i].t<=e?n=i:r=i}return n}apply(e,t){let n=this.race,r=this.frameAt(e);if(r<0)return;let i=this.frames[r],a=this.frames[Math.min(this.frames.length-1,r+1)],o=a.t>i.t?Math.max(0,Math.min(1,(e-i.t)/(a.t-i.t))):0;n.riders.forEach((e,t)=>this.unpack(e,i.riders[t],a.riders[t],o));let s=[];for(let e of i.cops){let r=t.cops.get(e.id);r||(r={id:e.id,isCop:!0,name:`Polizei`,color:1916047,bike:n.riders[0].bike},t.cops.set(e.id,r));let i=a.cops.find(t=>t.id===e.id);this.unpack(r,e.d,i?i.d:e.d,o),s.push(r)}if(n.police=s,n.traffic){let e=[],r=new Map;for(let e=0;e<a.cars.length;e+=6)r.set(a.cars[e],e);for(let n=0;n<i.cars.length;n+=6){let s=i.cars[n],c=t.cars.get(s);c||(c={id:s,...this.carInfo.get(s)},t.cars.set(s,c));let l=r.get(s),u=e=>l==null?i.cars[n+e]:i.cars[n+e]+(a.cars[l+e]-i.cars[n+e])*o;c.s=u(1),c.x=u(2),c.speed=u(3),c.yaw=i.cars[n+4],c.braking=i.cars[n+5]>0,c.brakeT=0,e.push(c)}n.traffic.cars=e}}unpack(e,t,n,r){for(let i=0;i<bS.length;i++){let a=bS[i];e[a]=xS.has(a)?t[i]+(n[i]-t[i])*r:t[i]}let i=bS.length;e.state=yS[t[i]]||`ride`,e.weapon=t[i+1]?vS[t[i+1]-1]:null,e.boost=!!(t[i+2]&1),e.offroad=!!(t[i+2]&2),e.nitro=t[i+3]}},CS=class{constructor(e){this.rec=e,this.race=e.race,this.clips=e.clips(),this.i=0,this.t=this.clips.length?this.clips[0].t0:0,this.proxies={cops:new Map,cars:new Map},this.rate=1,this.clipT=0,this.fired=new Set,this.saved={police:this.race.police,cars:this.race.traffic?this.race.traffic.cars:null,riders:this.race.riders.map(e=>({...e}))},this.done=!this.clips.length,this.done||this.rec.apply(this.t,this.proxies)}get clip(){return this.clips[this.i]||null}get focus(){let e=this.clip;return e&&this.race.byId(e.focus)||this.race.player}step(e){if(this.done)return!1;let t=this.clip,n=t.slow&&this.t>=t.slow[0]&&this.t<=t.slow[1];this.rate+=((n?.28:1)-this.rate)*Math.min(1,e*6);let r=this.t;return this.t+=e*this.rate,this.clipT+=e,this.happened=this.rec.events.filter(e=>e.t>r&&e.t<=this.t),this.t>=t.t1?this.nextClip():(this.rec.apply(this.t,this.proxies),!0)}nextClip(){return this.i++,this.clipT=0,this.i>=this.clips.length?(this.done=!0,!1):(this.t=this.clips[this.i].t0,this.rate=1,this.rec.apply(this.t,this.proxies),!0)}restore(){let e=this.race;e.police=this.saved.police,e.traffic&&(e.traffic.cars=this.saved.cars),e.riders.forEach((e,t)=>Object.assign(e,this.saved.riders[t]))}},wS=[0xf5f5f5,0xffd23f,3524312,0xff6fb5,0x9be15d,0xff8a3d],TS=[`👊 Komm her!`,`😂`,`🔥 Zu langsam!`,`👋 Bis gleich!`],ES=[`Zu langsam!`,`Bleib liegen!`,`Das war meins!`,`Aus dem Weg!`,`Schon müde?`,`Nächstes Mal!`];function eC(e,t,n){let r=e.humans.find(e=>e.id===0),a=new nn(o(e.trackId),{level:e.level,seed:e.seed,bike:i(r.bikeId),bikeDamage:0,playerName:r.name,traffic:e.traffic!==!1,police:e.police!==!1,weather:e.weather||`clear`});for(let t of e.humans)a.makeHuman(t.id,{name:t.name,bike:i(t.bikeId),color:wS[t.id%wS.length]});a.setLocal(t),a.net=n,a.online=!0;for(let e of a.riders)e!==a.player&&(n===`client`||e.human)&&a.setPuppet(e);return a}var tC=`ABCDEFGHJKMNPQRSTUVWXYZ23456789`;function nC(e=Math.random,t=4){let n=``;for(let r=0;r<t;r++)n+=tC[Math.floor(e()*31)];return n}function rC(e){return String(e||``).toUpperCase().replace(/[^A-Z0-9]/g,``).slice(0,4)}var iC=e=>`roadrage-v1-`+e.toLowerCase(),aC=`modulepreload`,oC=function(e,t){return new URL(e,t).href},sC={},cC={},lC=function(e){return e.pathname.endsWith(`.css`)},uC=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},dC=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=oC(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=lC(i);return uC(sC,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?cC[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:aC,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete cC[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(cC[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},fC=1/60,pC=(()=>{try{return window.localStorage}catch{return null}})(),mC=new URLSearchParams(location.search),hC=function(e=globalThis){let t=e.navigator||{},n=t.userAgent||``,r=t.maxTouchPoints||0,i=typeof e.matchMedia==`function`&&e.matchMedia(`(pointer: coarse)`).matches,a=/Macintosh/.test(n)&&r>1,o=/iPhone|iPad|iPod/.test(n)||a,s=/Android/.test(n),c=r>0||i||`ontouchstart`in(e.window||{}),l=o||s||/Mobi/.test(n)||c&&i,u=Math.min(e.innerWidth||0,e.innerHeight||0),d=t.hardwareConcurrency||4,f=`high`;return l&&(f=d>=8&&u>=700?`high`:`medium`),d<=2&&(f=`low`),{touch:c,mobile:l,ios:o,android:s,quality:f}}();document.documentElement.classList.toggle(`touch`,hC.touch),document.documentElement.classList.toggle(`ios`,hC.ios);var X=function(e){try{let t=e&&e.getItem(rn);if(!t)return on();let n=JSON.parse(t);if(!sn(n))return on();let r=on();return{...r,...n,stats:{...r.stats,...n.stats},settings:{...r.settings,...n.settings},tune:{...r.tune,...n.tune}}}catch{return on()}}(pC);X.settings.autoGas===void 0&&(X.settings.autoGas=!0);var gC=()=>function(e,t){try{e&&e.setItem(rn,JSON.stringify(t))}catch{}}(pC,X),_C=document.getElementById(`gl`),vC=document.getElementById(`ui`);function yC(){let e=mC.get(`quality`)||X.settings.quality;if(e&&e!==`auto`)return e;let t=[`low`,`medium`,`high`];return t[Math.max(0,t.indexOf(hC.quality)-(X.settings.autoDrop||0))]}var bC=yC();hC.fixedRes=mC.has(`fixedres`);var xC=iS(_C,{...hC,quality:bC}),SC=function(e,t,n){let r=new Set,i={throttle:0,brake:0,steer:0,punch:0},a={throttle:0,brake:0,steer:0,punch:0},o={throttle:0,brake:0,steer:0,punch:0},s={steer:0,enabled:!1,zero:null},c=[],l=!1,u={KeyC:`camera`,KeyP:`pause`,Escape:`pause`,KeyM:`mute`,KeyT:`emote1`,KeyG:`emote2`,KeyB:`emote3`,KeyH:`emote4`};window.addEventListener(`keydown`,e=>{(!e.target||e.target.tagName!==`INPUT`&&e.target.tagName!==`TEXTAREA`)&&([`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`Space`,`ShiftLeft`,`ShiftRight`].includes(e.code)&&e.preventDefault(),!e.repeat&&u[e.code]&&c.push(u[e.code]),r.add(e.code))}),window.addEventListener(`keyup`,e=>r.delete(e.code)),window.addEventListener(`blur`,()=>r.clear());let d=document.createElement(`div`);d.className=`touch-ui`,d.innerHTML=`
    <div class="tc-steer" data-c="steer"><div class="tc-steer-track"><span>◀</span><span>▶</span></div><div class="tc-knob"></div></div>
    <button class="tc-btn tc-nitro" data-c="nitro"><span class="tc-nitro-fill"></span>⚡<small>Nitro</small></button>
    <div class="tc-right">
      <div class="tc-row tc-kicks">
        <button class="tc-btn tc-kick" data-c="kickL">🦵<small>Tritt L</small></button>
        <button class="tc-btn tc-kick" data-c="kickR">🦵<small>Tritt R</small></button>
      </div>
      <div class="tc-row">
        <button class="tc-btn tc-punch" data-c="punchL">👊<small>links</small></button>
        <button class="tc-btn tc-punch" data-c="punchR">👊<small>rechts</small></button>
      </div>
      <div class="tc-row">
        <button class="tc-btn tc-brake" data-c="brake">BREMSE</button>
        <button class="tc-btn tc-gas" data-c="gas">GAS</button>
      </div>
    </div>`,t.appendChild(d);let f=d.querySelector(`.tc-steer`),p=d.querySelector(`.tc-knob`),m=new Map,h={punchL:0,punchR:0,kickL:0,kickR:0,nitro:0,brake:0,gas:0},g=d.querySelector(`.tc-nitro-fill`);function _(e){let t=f.getBoundingClientRect();a.steer=function(e,t){let n=(e-(t.left+t.width/2))/(t.width*.36);return Math.abs(n)<.06?0:Math.max(-1,Math.min(1,n))}(e.clientX,t),p.style.transform=`translateX(${a.steer*t.width*.36}px)`}function v(e){let t=m.get(e.pointerId);t&&(m.delete(e.pointerId),t===`steer`?(a.steer=0,p.style.transform=``):(h[t]=Math.max(0,h[t]-1),h[t]||d.querySelector(`[data-c="${t}"]`).classList.remove(`down`)))}d.addEventListener(`pointerdown`,function(e){let t=e.target.closest(`[data-c]`);if(!t)return;e.preventDefault();let n=t.dataset.c;m.set(e.pointerId,n);try{t.setPointerCapture(e.pointerId)}catch{}n===`steer`?_(e):(h[n]++,t.classList.add(`down`)),n!==`gas`&&n!==`brake`&&x(n===`nitro`?25:12)},{passive:!1}),d.addEventListener(`pointermove`,function(e){m.get(e.pointerId)===`steer`&&(e.preventDefault(),_(e))},{passive:!1}),d.addEventListener(`pointerup`,v),d.addEventListener(`pointercancel`,v),d.addEventListener(`contextmenu`,e=>e.preventDefault()),window.addEventListener(`touchstart`,()=>{b&&(b=!1,l&&e.touch&&d.classList.add(`active`))},{passive:!0}),window.addEventListener(`deviceorientation`,function(e){if(!s.enabled)return;let t=Math.abs(window.orientation??(screen.orientation?.angle||0))===90||window.innerWidth>window.innerHeight,n=screen.orientation?.angle??window.orientation??0,r=t?(e.beta||0)*(n===-90||n===270?-1:1):e.gamma||0;s.zero===null&&(s.zero=r),s.steer=Math.max(-1,Math.min(1,(r-s.zero)/22))});let y=[],b=!1;function x(t,r=.6){if(n().vibration===!1)return;navigator.vibrate&&e.touch&&navigator.vibrate(t);let i=navigator.getGamepads?navigator.getGamepads():[];for(let e of i){let n=e&&e.vibrationActuator;n&&n.playEffect&&n.playEffect(`dual-rumble`,{duration:t*2,strongMagnitude:r,weakMagnitude:r*.6}).catch(()=>{})}}function S(){o.throttle=o.brake=o.steer=0,o.punch=0,o.kick=0,o.nitro=!1;let e=navigator.getGamepads?navigator.getGamepads():[];for(let t of e){if(!t)continue;let e=e=>t.buttons[e]?t.buttons[e].value||+!!t.buttons[e].pressed:0,n=t.axes[0]||0;o.steer=Math.abs(n)>.15?n:e(15)-e(14),o.throttle=Math.max(e(7),e(0),e(12)),o.brake=Math.max(e(6),e(13)),e(2)&&(o.punch=-1),e(1)&&(o.punch=1),e(4)&&(o.kick=-1),e(5)&&(o.kick=1),o.nitro=e(3)>.5||e(10)>.5||e(11)>.5;let r=t.buttons.map(e=>e.pressed);r[9]&&!y[9]&&c.push(`pause`),r[8]&&!y[8]&&c.push(`camera`),!b&&(t.buttons.some(e=>e.pressed)||Math.abs(n)>.3)&&(b=!0,d.classList.remove(`active`)),y=r;break}}return{state:function(t){let c=+!!r.has(`KeyA`),u=+!!r.has(`KeyD`);i.steer=sS(i.steer,u-c,t,u-c===0?9:5),i.throttle=r.has(`KeyW`)||r.has(`Space`)?1:0,i.brake=+!!r.has(`KeyS`),i.punch=r.has(`ArrowLeft`)||r.has(`KeyQ`)?-1:r.has(`ArrowRight`)||r.has(`KeyE`)?1:0,i.kick=r.has(`KeyZ`)||r.has(`KeyY`)||r.has(`ArrowUp`)?-1:r.has(`KeyX`)||r.has(`ArrowDown`)?1:0,i.nitro=r.has(`ShiftLeft`)||r.has(`ShiftRight`)||r.has(`KeyN`),a.throttle=+!!h.gas,a.brake=+!!h.brake,a.punch=h.punchL?-1:+!!h.punchR,a.kick=h.kickL?-1:+!!h.kickR,a.nitro=h.nitro>0,S();let d=[i,a,o];s.enabled&&d.push({steer:s.steer});let f=cS(d,{autoGas:e.touch&&n().autoGas&&!r.size});return l?f:{throttle:0,brake:0,steer:0,punch:0}},actions:()=>c.splice(0),setEnabled(t){if(l=t,d.classList.toggle(`active`,t&&e.touch&&!b),!t){m.clear();for(let e in h)h[e]=0;a.steer=0,p.style.transform=``}},enableTilt:async function(e){if(s.enabled=!1,s.zero=null,s.steer=0,!e)return!0;try{return typeof DeviceOrientationEvent<`u`&&typeof DeviceOrientationEvent.requestPermission==`function`&&await DeviceOrientationEvent.requestPermission()!==`granted`?!1:(s.enabled=!0,!0)}catch{return!1}},recalibrate(){s.zero=null},setLayout(e){d.dataset.layout=e},buzz:x,setNitro(e,t){g.style.transform=`scaleY(${e})`,d.classList.toggle(`boosting`,!!t)},get padActive(){return b}}}(hC,vC,()=>X.settings),Z=function(){let e=null,t=null,n=null,r=null,i=null,a=!1,o=!0,s=null,c=[],l=null,u=null,d=null,f=null,p=null,m=null,h=null,g=new Map;function _(){if(e)return;let m=window.AudioContext||window.webkitAudioContext;if(!m)return;e=new m,t=e.createGain(),t.gain.value=a?0:.8;let g=e.createDynamicsCompressor();g.threshold.value=-14,g.ratio.value=4,g.attack.value=.004,g.release.value=.2,t.connect(g).connect(e.destination),n=e.createGain(),n.connect(t),r=e.createGain(),r.gain.value=o?.42:0,r.connect(t),h=e.createBuffer(1,e.sampleRate*2,e.sampleRate);let _=h.getChannelData(0);for(let e=0;e<_.length;e++)_[e]=Math.random()*2-1;let v=Math.floor(e.sampleRate*1.8),b=e.createBuffer(2,v,e.sampleRate);for(let e=0;e<2;e++){let t=b.getChannelData(e);for(let e=0;e<v;e++)t[e]=(Math.random()*2-1)*(1-e/v)**3.2}let x=e.createConvolver();x.buffer=b,i=e.createGain(),i.gain.value=.35,i.connect(x).connect(t),s=y(dS.falke),c=[y(dS.viper,!0),y(dS.nomad,!0)],l=S(`bandpass`,700,0,.6),u=S(`highpass`,3500,0,.5),d=S(`bandpass`,2600,0,9),f=S(`lowpass`,160,0,.8),p=S(`highpass`,1200,0,.4),O&&F(O)}function v(t){let n=t.join(`,`);if(!g.has(n)){let r=new Float32Array(t.length+1),i=new Float32Array(t.length+1);t.forEach((e,t)=>{i[t+1]=e}),g.set(n,e.createPeriodicWave(r,i))}return g.get(n)}function y(t,r=!1){let i=e.createGain();i.gain.value=0;let a=e.createStereoPanner?e.createStereoPanner():null,o=e.createBiquadFilter();o.type=`lowpass`,o.Q.value=1.4;let s=e.createWaveShaper(),c=new Float32Array(512);for(let e=0;e<512;e++){let t=e/511*2-1;c[e]=Math.tanh(t*2.4)}s.curve=c;let l=e.createGain();l.gain.value=1;let u=e.createOscillator();u.setPeriodicWave(v(t.harm));let d=e.createOscillator();d.type=`sawtooth`;let f=e.createGain();f.gain.value=.55;let p=e.createGain();p.gain.value=t.sub*.5;let m=e.createOscillator();m.type=`sine`;let g=e.createGain();g.gain.value=t.lump*.5,m.connect(g).connect(l.gain);let _=e.createBufferSource();_.buffer=h,_.loop=!0;let y=e.createBiquadFilter();y.type=`bandpass`,y.Q.value=1.2;let b=e.createGain();return b.gain.value=0,_.connect(y).connect(b).connect(s),u.connect(f).connect(l),d.connect(p).connect(l),l.connect(s),s.connect(o),a?o.connect(a).connect(i):o.connect(i),i.connect(n),[u,d,m].forEach(e=>e.start()),_.start(0,Math.random()*1.5),{out:i,filter:o,o1:u,o2:d,lfo:m,lfoG:g,g2:p,ng:b,nf:y,pan:a,ch:t,panned:r,cutT:0}}function b(e,t){e.ch!==t&&(e.ch=t,e.o1.setPeriodicWave(v(t.harm)),e.lfoG.gain.value=t.lump*.5,e.g2.gain.value=t.sub*.5)}function x(t,n,r,i,a=1){let o=e.currentTime,s=t.ch,c=(s.lo+n*(s.hi-s.lo))*a;t.o1.frequency.setTargetAtTime(c,o,.03),t.o2.frequency.setTargetAtTime(c*.5,o,.03),t.lfo.frequency.setTargetAtTime(c*.5,o,.03),t.nf.frequency.setTargetAtTime(c*3.2,o,.05),t.ng.gain.setTargetAtTime(s.roar*(.15+r*.6)*(.4+n),o,.06),t.filter.frequency.setTargetAtTime((300+n*1800*s.cut+r*900)*(t.panned?.8:1),o,.05),t.out.gain.setTargetAtTime(i,o,.06)}function S(t,r,i,a=.7){let o=e.createBufferSource();o.buffer=h,o.loop=!0;let s=e.createBiquadFilter();s.type=t,s.frequency.value=r,s.Q.value=a;let c=e.createGain();return c.gain.value=i,o.connect(s).connect(c).connect(n),o.start(0,Math.random()*1.5),{g:c,f:s}}function C({dur:t=.2,freq:r=1e3,type:a=`lowpass`,vol:o=.5,q:s=1,sweep:c=0,delay:l=0,attack:u=0,wet:d=0}){let f=e.currentTime+l,p=e.createBufferSource();p.buffer=h;let m=e.createBiquadFilter();m.type=a,m.frequency.setValueAtTime(r,f),m.Q.value=s,c&&m.frequency.exponentialRampToValueAtTime(Math.max(30,r*c),f+t);let g=e.createGain();if(u?(g.gain.setValueAtTime(1e-4,f),g.gain.exponentialRampToValueAtTime(o,f+u)):g.gain.setValueAtTime(o,f),g.gain.exponentialRampToValueAtTime(.001,f+t),p.connect(m).connect(g).connect(n),d){let t=e.createGain();t.gain.value=d,g.connect(t).connect(i)}p.start(f,Math.random()),p.stop(f+t+.05)}function w({freq:t=440,dur:r=.15,type:a=`sine`,vol:o=.3,slide:s=0,delay:c=0,attack:l=.005,wet:u=0}){let d=e.currentTime+c,f=e.createOscillator();f.type=a,f.frequency.setValueAtTime(t,d),s&&f.frequency.exponentialRampToValueAtTime(Math.max(20,t*s),d+r);let p=e.createGain();if(p.gain.setValueAtTime(1e-4,d),p.gain.exponentialRampToValueAtTime(o,d+l),p.gain.exponentialRampToValueAtTime(1e-4,d+r),f.connect(p).connect(n),f.start(d),f.stop(d+r+.05),u){let t=e.createGain();t.gain.value=u,p.connect(t).connect(i)}}function T(e,t,n,r=[1,2.76,5.4,8.93]){r.forEach((r,i)=>w({freq:e*r,dur:n*(1-i*.15),type:`sine`,vol:t/(1+i*.7),wet:.25}))}let E={swing:()=>C({dur:.13,freq:2400,type:`bandpass`,vol:.13,q:1.5,sweep:.4}),hit:()=>{C({dur:.1,freq:1100,vol:.6}),w({freq:150,dur:.14,type:`triangle`,vol:.55,slide:.45})},hitHeavy:()=>{C({dur:.18,freq:600,vol:.9}),w({freq:90,dur:.22,type:`square`,vol:.4,slide:.5})},knockout:()=>{w({freq:523,dur:.12,type:`square`,vol:.1}),w({freq:784,dur:.22,type:`square`,vol:.1,delay:.1}),w({freq:60,dur:.5,type:`sine`,vol:.6,slide:.5,wet:.3})},crash:()=>{C({dur:1,freq:3200,vol:.75,sweep:.1,wet:.3}),w({freq:70,dur:.45,type:`sine`,vol:.85,slide:.4}),C({dur:.6,freq:420,vol:.6,delay:.22}),C({dur:.9,freq:5200,type:`bandpass`,q:4,vol:.22,delay:.1,sweep:.6}),T(310,.18,.5)},scrape:()=>{C({dur:.3,freq:5e3,type:`bandpass`,vol:.25,q:3}),T(880,.04,.2)},bump:()=>{w({freq:110,dur:.1,type:`triangle`,vol:.3,slide:.6}),C({dur:.08,freq:700,vol:.25})},horn:()=>{w({freq:370,dur:.5,type:`square`,vol:.11}),w({freq:466,dur:.5,type:`square`,vol:.09})},count:()=>w({freq:620,dur:.2,type:`square`,vol:.16,wet:.2}),go:()=>{w({freq:930,dur:.5,type:`square`,vol:.18,wet:.25}),w({freq:1240,dur:.5,type:`square`,vol:.06})},finish:()=>[523,659,784,1046].forEach((e,t)=>w({freq:e,dur:.3,type:`square`,vol:.1,delay:t*.11,wet:.3})),busted:()=>[392,330,262].forEach((e,t)=>w({freq:e,dur:.32,type:`sawtooth`,vol:.11,delay:t*.18})),click:()=>w({freq:1400,dur:.04,type:`square`,vol:.05}),kick:()=>{C({dur:.14,freq:420,vol:.8}),w({freq:75,dur:.2,type:`sine`,vol:.75,slide:.5})},kickSwing:()=>C({dur:.16,freq:1400,type:`bandpass`,vol:.12,q:1.2,sweep:.5}),pickup:()=>[660,990,1320].forEach((e,t)=>w({freq:e,dur:.1,type:`triangle`,vol:.12,delay:t*.05,wet:.2})),nitro:()=>{C({dur:.8,freq:600,type:`bandpass`,vol:.42,q:.8,sweep:4}),w({freq:120,dur:.55,type:`sawtooth`,vol:.15,slide:2.2})},roadblock:()=>[880,660,880,660].forEach((e,t)=>w({freq:e,dur:.12,type:`square`,vol:.08,delay:t*.13})),nearMiss:()=>{C({dur:.45,freq:2600,type:`bandpass`,vol:.5,q:.9,sweep:.22}),[880,1175].forEach((e,t)=>w({freq:e,dur:.09,type:`triangle`,vol:.11,delay:.12+t*.06}))},land:()=>{w({freq:85,dur:.18,type:`sine`,vol:.6,slide:.5}),C({dur:.14,freq:900,vol:.35})},ram:()=>{w({freq:95,dur:.22,type:`triangle`,vol:.5,slide:.5}),C({dur:.18,freq:1100,vol:.5}),T(420,.08,.2)},arrest:()=>[740,988,740].forEach((e,t)=>w({freq:e,dur:.12,type:`square`,vol:.09,delay:t*.13})),emote:()=>w({freq:1200,dur:.08,type:`sine`,vol:.12,slide:1.4}),cash:()=>[1318,1760].forEach((e,t)=>w({freq:e,dur:.14,type:`square`,vol:.07,delay:t*.07,wet:.2})),shiftUp:()=>C({dur:.06,freq:1800,type:`bandpass`,vol:.12,q:2}),pop:()=>{C({dur:.05,freq:900+Math.random()*600,vol:.3+Math.random()*.2}),w({freq:90,dur:.05,type:`square`,vol:.12})}},D={none:()=>{C({dur:.08,freq:1300,vol:.55}),w({freq:160,dur:.12,type:`triangle`,vol:.55,slide:.45})},club:()=>{C({dur:.07,freq:1800,type:`bandpass`,q:3,vol:.7}),w({freq:210,dur:.13,type:`triangle`,vol:.5,slide:.6})},baton:()=>{C({dur:.06,freq:2200,type:`bandpass`,q:4,vol:.6}),w({freq:240,dur:.1,type:`square`,vol:.25,slide:.6})},bat:()=>{C({dur:.05,freq:3800,type:`highpass`,vol:.55}),C({dur:.16,freq:700,vol:.8}),w({freq:120,dur:.2,type:`sine`,vol:.7,slide:.5})},pipe:()=>{C({dur:.08,freq:900,vol:.7}),T(430,.22,.6,[1,2.43,4.1,6.7]),w({freq:95,dur:.18,type:`sine`,vol:.6,slide:.5})},crowbar:()=>{C({dur:.08,freq:1100,vol:.7}),T(610,.18,.45,[1,2.9,5.1,7.6]),w({freq:100,dur:.16,type:`sine`,vol:.55,slide:.5})},chain:()=>{C({dur:.1,freq:1500,vol:.5});for(let e=0;e<6;e++)w({freq:2200+Math.random()*2600,dur:.07+Math.random()*.08,type:`triangle`,vol:.07,delay:e*.025+Math.random()*.02});w({freq:140,dur:.14,type:`triangle`,vol:.45,slide:.5})}},O=null,k=null,A=e=>440*2**((e-69)/12);function j(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}let M=[[0,8,3,10],[0,5,8,7],[0,10,8,10],[0,3,10,5],[0,8,5,7],[0,0,8,10]],N=[0,2,3,5,7,8,10];function P(e,t){let n=j(t),r=e===`race`;return{kind:e,root:40+Math.floor(n()*7),prog:M[Math.floor(n()*M.length)],arp:Array.from({length:16},()=>[0,3,7,12,7,3,10,15][Math.floor(n()*8)]),lead:Array.from({length:32},(e,t)=>n()<(t%4==0?.8:.35)?N[Math.floor(n()*7)]+(n()<.3?12:0):null),bass:Array.from({length:16},(e,t)=>t%2==0?0:n()<.3?12:n()<.3?7:null),kick:r?[1,0,0,0,1,0,0,0,1,0,0,0,1,0,+(n()<.5),0]:[1,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0],bpm:r?128+Math.floor(n()*16):90+Math.floor(n()*10),level:r?.5:.85}}function F(t,n=Math.floor(Math.random()*1e9)){if(O=t,!e||(I(),!t))return;let a=P(t,n),o=t===`race`,s=e.createGain();s.gain.value=0,s.connect(r),s.gain.setTargetAtTime(a.level,e.currentTime,.8);let c={song:a,out:s,step:0,next:e.currentTime+.12,timer:null},l=60/a.bpm/4,u=(t,n,r,a,o,c=2400,l=0)=>{let u=e.createOscillator();u.type=a,u.frequency.value=t;let d=e.createOscillator();d.type=a,d.frequency.value=t,d.detune.value=9;let f=e.createBiquadFilter();f.type=`lowpass`,f.Q.value=3,f.frequency.setValueAtTime(c,n),f.frequency.exponentialRampToValueAtTime(Math.max(200,c*.35),n+r);let p=e.createGain();if(p.gain.setValueAtTime(1e-4,n),p.gain.exponentialRampToValueAtTime(o,n+.01),p.gain.exponentialRampToValueAtTime(1e-4,n+r),u.connect(f),d.connect(f),f.connect(p).connect(s),l){let t=e.createGain();t.gain.value=l,p.connect(t).connect(i)}u.start(n),d.start(n),u.stop(n+r+.05),d.stop(n+r+.05)},d=(t,n)=>{if(n===`kick`){let n=e.createOscillator();n.type=`sine`,n.frequency.setValueAtTime(150,t),n.frequency.exponentialRampToValueAtTime(42,t+.12);let r=e.createGain();r.gain.setValueAtTime(.9,t),r.gain.exponentialRampToValueAtTime(.001,t+.3),n.connect(r).connect(s),n.start(t),n.stop(t+.32);return}let r=n===`hat`,a=e.createBufferSource();a.buffer=h;let o=e.createBiquadFilter();o.type=r?`highpass`:`bandpass`,o.frequency.value=r?7500:1800,o.Q.value=r?.7:.9;let c=e.createGain(),l=r?.04:.18;if(c.gain.setValueAtTime(r?.14:.45,t),c.gain.exponentialRampToValueAtTime(.001,t+l),a.connect(o).connect(c).connect(s),!r){let n=e.createGain();n.gain.value=.3,c.connect(n).connect(i);let r=e.createOscillator();r.type=`triangle`,r.frequency.value=190;let a=e.createGain();a.gain.setValueAtTime(.25,t),a.gain.exponentialRampToValueAtTime(.001,t+.1),r.connect(a).connect(s),r.start(t),r.stop(t+.12)}a.start(t,Math.random()),a.stop(t+l+.02)},f=()=>{if(e.state!==`running`)c.next=e.currentTime+.1;else for(;c.next<e.currentTime+.15;){let e=c.next,t=c.step%16,n=Math.floor(c.step/16),r=a.prog[n%4],i=a.root+r;(o||n%2==1)&&(a.kick[t]&&d(e,`kick`),o&&(t===4||t===12)&&d(e,`snare`),(o?t%2==0:t%4==2)&&d(e,`hat`),o&&n%8==7&&t>=12&&d(e,`snare`));let s=a.bass[t];if(s!==null&&(o||t%4==0)&&u(A(i+s),e,l*(o?.9:3.5),`sawtooth`,o?.16:.1,o?900:500),t===0)for(let t of[12,15,19])u(A(i+t),e,l*16,o?`sawtooth`:`triangle`,o?.025:.05,o?1600:1200,.4);if((!o||n%4>=2)&&t%(o?1:2)==0&&u(A(i+24+a.arp[t]),e,l*.9,`square`,o?.03:.035,3200,.3),o&&n%8>=4){let i=a.lead[n%2*16+t];i!==null&&t%2==0&&u(A(a.root+24+r+i),e,l*1.8,`sawtooth`,.05,2600,.35)}c.step++,c.next+=l}};f(),c.timer=setInterval(f,40),k=c}function I(){if(!k)return;let t=k;k=null,clearInterval(t.timer),t.out.gain.setTargetAtTime(0,e.currentTime,.3),setTimeout(()=>t.out.disconnect(),1500)}let L=1,ee=0,R=0,te=[];return{unlock(){_(),e&&e.state!==`running`&&e.resume()},update(t,n,r=null){if(!e||!t)return;let i=e.currentTime,a=r||t.player;b(s,fS(a.bike));let o=a.state===`crash`,m=t.countdown>0?.12+a.throttle*.55:a.rpm;a.gear!==L&&t.countdown<=0&&!o&&(a.gear>L?(s.cutT=.09,E.shiftUp()):s.cutT=-.12,L=a.gear);let h=o?.04:.17+a.throttle*.11;s.cutT>0?(s.cutT-=n,h*=.35,m*=.94):s.cutT<0&&(s.cutT+=n,m=Math.min(1,m+.12)),x(s,m,o?0:a.throttle,h,a.boost?1.05:1),ee-=n,!o&&a.throttle<.1&&a.rpm>.6&&ee<=0&&Math.random()<n*6&&(E.pop(),ee=.08+Math.random()*.25),te.length=0;for(let e of t.riders)e!==a&&e.state!==`crash`&&te.push(e);for(let e of t.police)te.push(e);let g=e=>Math.hypot(e.s-a.s,(e.x-a.x)*1.5);te.sort((e,t)=>g(e)-g(t));for(let e=0;e<c.length;e++){let t=c[e],n=te[e],r=n?g(n):999;if(!n||r>70){t.out.gain.setTargetAtTime(0,i,.15);continue}b(t,fS(n.bike));let o=(n.speed-a.speed)*-Math.sign(n.s-a.s||1),s=Math.max(.85,Math.min(1.15,1+o/340*3));x(t,n.rpm||.5,n.throttle??.5,.11*(1-r/70)**1.6,s),t.pan&&t.pan.pan.setTargetAtTime(Math.max(-.9,Math.min(.9,(n.x-a.x)/4)),i,.1)}let _=a.speed/70;l.g.gain.setTargetAtTime(Math.min(.14,_*_*.14),i,.1),l.f.frequency.setTargetAtTime(400+a.speed*18,i,.1),u.g.gain.setTargetAtTime(Math.min(.05,Math.max(0,_-.5)*.1),i,.2);let v=o||a.offroad||a.air>.12?0:a.brake>.75&&a.speed>14||Math.abs(a.vx)>4.5?1:Math.min(1.4,a.slide*1.6);d.g.gain.setTargetAtTime(v*(R?.02:.07),i,.05),d.f.frequency.setTargetAtTime(2300+Math.sin(i*23)*300,i,.02),f.g.gain.setTargetAtTime(a.offroad&&a.speed>3?.25*Math.min(1,a.speed/25):o&&a.speed>3?.18:0,i,.08),p.g.gain.setTargetAtTime(R*(.07+_*.03),i,.4),k&&k.out.gain.setTargetAtTime(k.song.level*(o?.6:1),i,.5)},silenceEngines(){if(!e)return;let t=e.currentTime;[s,...c].forEach(e=>e&&e.out.gain.setTargetAtTime(0,t,.05)),[l,u,d,f,p].forEach(e=>e&&e.g.gain.setTargetAtTime(0,t,.05)),this.siren(!1),L=1},sfx(t){e&&E[t]&&!a&&E[t]()},hit(t,{kick:n=!1,ko:r=!1}={}){e&&!a&&(n?E.kick():(D[t||`none`]||D.none)(),r&&E.knockout())},weather(t){R=t&&t.wet?1:0,e&&p&&p.g.gain.setTargetAtTime(R*.07,e.currentTime,.5)},thunder(t=1){if(!e||a)return;let n=.4+(1-t)*1.6;C({dur:.25,freq:2600,vol:.35*t,delay:n,wet:.5});for(let e=0;e<4;e++)C({dur:1.2+Math.random()*1.2,freq:90+Math.random()*120,vol:.55*t,delay:n+.1+e*(.25+Math.random()*.4),attack:.08,wet:.6})},music(e,t){(t!==void 0||e!==(k?k.song.kind:O))&&F(e,t)},setMusic(t){o=t,r&&r.gain.setTargetAtTime(t?.42:0,e.currentTime,.2)},siren(t){if(e){if(t&&!m){let t=e.createOscillator();t.type=`sine`;let r=e.createOscillator();r.type=`triangle`;let a=e.createOscillator();a.frequency.value=1.6;let o=e.createGain();o.gain.value=260,a.connect(o),o.connect(t.frequency),o.connect(r.frequency),t.frequency.value=900,r.frequency.value=905;let s=e.createGain();s.gain.value=.06,t.connect(s),r.connect(s),s.connect(n);let c=e.createGain();c.gain.value=.2,s.connect(c).connect(i),t.start(),r.start(),a.start(),m={o:t,o2:r,lfo:a,g:s}}else if(!t&&m){m.g.gain.setTargetAtTime(0,e.currentTime,.1);let t=m;m=null,setTimeout(()=>{try{t.o.stop(),t.o2.stop(),t.lfo.stop()}catch{}},400)}}},mute(n){a=n,t&&t.gain.setTargetAtTime(n?0:.8,e.currentTime,.05)},get muted(){return a},suspend(){e&&e.suspend()},resume(){e&&e.resume()}}}(),CC=function(e,t){let n=document.createElement(`div`);n.className=`hud`+(t.touch?` hud-touch`:``),n.innerHTML=`
    <div class="hud-top">
      <div class="hud-place"><small>PLATZ</small><b>1</b><span>/8</span></div>
      <div class="hud-progress"><div class="hud-track"></div><div class="hud-dist"></div></div>
      <div class="hud-time">0:00.0</div>
    </div>
    <div class="hud-alerts"><div class="hud-cop">🚨 POLIZEI</div><div class="hud-weapon"></div><div class="hud-draft">💨 WINDSCHATTEN</div></div>
    <div class="hud-curve"><b></b><span></span></div>
    <div class="hud-arrest"><label>🚨 VERHAFTUNG – GIB GAS!</label><div><i></i></div></div>
    <div class="hud-msg"></div>
    <div class="hud-dash"><canvas class="hud-gauges"></canvas></div>
    <div class="hud-bars hud-bars-left">
      <div class="bar"><label>DU</label><i class="hp"></i></div>
      <div class="bar"><label>BIKE</label><i class="dmg"></i></div>
      <div class="bar nitro"><label>NITRO <em>${t.touch?`⚡`:`Shift`}</em></label><i class="nos"></i></div>
    </div>
    <div class="hud-bars hud-bars-right">
      <div class="bar rival"><label class="rival-name">–</label><i class="rhp"></i></div>
    </div>`,e.appendChild(n);let r=document.createElement(`div`);r.style.cssText=`position:absolute;inset:0;pointer-events:none;overflow:hidden`,e.appendChild(r);let i=[],a=document.createElement(`div`);a.className=`aim-mark`;let o=0;r.appendChild(a);let s=e=>n.querySelector(e),c=s(`.hud-place b`),l=s(`.hud-place span`),u=s(`.hud-time`),d=s(`.hud-dist`),f=s(`.hud-track`),p=s(`.hud-msg`),m=s(`.hud-cop`),h=s(`.hud-weapon`),g=s(`.hud-draft`),_=s(`.hud-curve`),v=s(`.hud-curve b`),y=s(`.hud-curve span`),b=s(`.hud-arrest`),x=s(`.hud-arrest i`),S=s(`.hud-arrest label`),C=0,w=0,T=s(`.nos`),O=s(`.bar.nitro`),k=s(`.hp`),A=s(`.dmg`),j=s(`.rhp`),M=s(`.rival-name`),N=s(`.bar.rival`),P=s(`.hud-gauges`),F=P.getContext(`2d`),I=[],L=0,ee=0;function R(e){for(;I.length<e;){let e=document.createElement(`i`);f.appendChild(e),I.push(e)}}function te(){let e=P.clientWidth,t=P.clientHeight,n=Math.min(2,window.devicePixelRatio||1);P.width=Math.round(e*n),P.height=Math.round(t*n),F.setTransform(n,0,0,n,0,0)}function ne(e,t,n,r,i,a,o,s,c){let l=F.createRadialGradient(e,t-n*.3,n*.1,e,t,n);l.addColorStop(0,`#fbfbf7`),l.addColorStop(1,`#d9dad3`),F.fillStyle=`#16181d`,F.beginPath(),F.arc(e,t,n+4,0,Math.PI*2),F.fill(),F.fillStyle=l,F.beginPath(),F.arc(e,t,n,0,Math.PI*2),F.fill();let u=Math.PI*.75,d=Math.PI*2.25;o&&(F.strokeStyle=`#e0352b`,F.lineWidth=n*.12,F.beginPath(),F.arc(e,t,n*.86,u+(d-u)*o,d),F.stroke()),F.strokeStyle=`#111`,F.fillStyle=`#111`;let f=a.length-1;for(let r=0;r<=f*2;r++){let i=u+(d-u)*(r/(f*2)),o=r%2==0;F.lineWidth=o?2:1,F.beginPath(),F.moveTo(e+Math.cos(i)*n*(o?.74:.8),t+Math.sin(i)*n*(o?.74:.8)),F.lineTo(e+Math.cos(i)*n*.92,t+Math.sin(i)*n*.92),F.stroke(),o&&(F.font=`700 ${Math.round(n*.17)}px system-ui, sans-serif`,F.textAlign=`center`,F.textBaseline=`middle`,F.fillText(a[r/2],e+Math.cos(i)*n*.57,t+Math.sin(i)*n*.57))}F.font=`600 ${Math.round(n*.13)}px system-ui, sans-serif`,F.fillStyle=`#555`,F.fillText(s,e,t+n*.62);let p=Math.max(0,Math.min(1,r/i)),m=u+(d-u)*p;F.strokeStyle=`#d0231b`,F.lineWidth=n*.05,F.lineCap=`round`,F.beginPath(),F.moveTo(e-Math.cos(m)*n*.12,t-Math.sin(m)*n*.12),F.lineTo(e+Math.cos(m)*n*.84,t+Math.sin(m)*n*.84),F.stroke(),F.fillStyle=`#16181d`,F.beginPath(),F.arc(e,t,n*.09,0,Math.PI*2),F.fill(),c&&(F.fillStyle=`#111`,F.font=`800 ${Math.round(n*.24)}px system-ui, sans-serif`,F.fillText(c,e,t+n*.34))}function re(e){let t=P.clientWidth,n=P.clientHeight;(P.width===0||Math.abs(P.width/Math.min(2,devicePixelRatio||1)-t)>1)&&te(),F.clearRect(0,0,t,n);let r=e.player;F.fillStyle=`rgba(16,18,24,0.88)`,F.beginPath(),F.moveTo(0,n),F.quadraticCurveTo(t*.04,n*.18,t*.5,n*.06),F.quadraticCurveTo(t*.96,n*.18,t,n),F.closePath(),F.fill();let i=Math.min(n*.42,t*.19),a=r.speed*3.6,o=Math.ceil((r.bike.topSpeed*3.6+20)/40)*40,s=[];for(let e=0;e<=8;e++)s.push(Math.round(o/8*e));ne(t*.3,n*.6,i,a,o,s.filter((e,t)=>t%2==0),0,`km/h`,String(Math.round(a))),ne(t*.7,n*.6,i,r.rpm*13,14,[`0`,`2`,`4`,`6`,`8`,`10`,`12`,`14`],.78,`x1000/min`),F.fillStyle=`#0b0c10`,F.fillRect(t*.5-i*.32,n*.38,i*.64,i*.62),F.strokeStyle=`#ffd23f`,F.lineWidth=2,F.strokeRect(t*.5-i*.32,n*.38,i*.64,i*.62),F.fillStyle=`#ffd23f`,F.font=`800 ${Math.round(i*.46)}px ui-monospace, monospace`,F.textAlign=`center`,F.textBaseline=`middle`,F.fillText(r.state===`crash`?`–`:String(r.gear),t*.5,n*.38+i*.33);for(let e=0;e<5;e++){let a=r.rpm>.55+e*.09;F.fillStyle=a?e<3?`#38d16a`:`#ff3b2f`:`#2a2d35`,F.beginPath(),F.arc(t*.5+(e-2)*i*.16,n*.27,i*.05,0,Math.PI*2),F.fill()}}let ie=e=>`${Math.floor(e/60)}:${(e%60).toFixed(1).padStart(4,`0`)}`;return{el:n,show(e){n.classList.toggle(`on`,e),e&&te()},message(e,t=``,n=1.6){p.textContent=e,p.className=`hud-msg show `+t,L=n},update(e,t){let n=e.player,r=e.standings();c.textContent=String(r.indexOf(n)+1),l.textContent=`/`+e.riders.length,u.textContent=ie(e.time);let i=Math.max(0,e.finishS-n.s);d.textContent=i>999?(i/1e3).toFixed(1).replace(`.`,`,`)+` km`:Math.round(i)+` m`,R(e.riders.length),e.riders.forEach((t,n)=>{let r=I[n];r.style.left=(Math.min(1,t.s/e.finishS)*100).toFixed(2)+`%`,r.className=t.isPlayer?`me`:t.state===`crash`?`down`:``}),k.style.width=Math.max(0,n.health/n.maxHealth*100)+`%`,k.classList.toggle(`low`,n.health<30);let a=Math.max(0,100-n.bikeDamage);A.style.width=a+`%`,A.classList.toggle(`low`,a<30),T.style.width=Math.round((n.nitro||0)*100)+`%`,O.classList.toggle(`boost`,!!n.boost),O.classList.toggle(`full`,(n.nitro||0)>.98);let o=null,s=25;for(let t of[...e.riders,...e.police]){if(t===n||t.state===`crash`)continue;let e=Math.abs(t.s-n.s)+Math.abs(t.x-n.x)*.5;e<s&&(s=e,o=t)}N.classList.toggle(`on`,!!o),o&&(M.textContent=(o.nemesis?`⚔ `:``)+o.name+(o.weapon?` `+(D[o.weapon]||``):``),j.style.width=Math.max(0,o.health/o.maxHealth*100)+`%`),m.classList.toggle(`on`,!!e.sirenOn),h.textContent=n.weapon?(D[n.weapon]||``)+` `+E[n.weapon]:``,h.classList.toggle(`on`,!!n.weapon),g.classList.toggle(`on`,n.draft>.35&&n.state===`ride`);let f=n.state===`ride`&&!n.finished?function(e,t){let n=xe(e,t,10);return e.speed>n.speed?{speed:n.corner,dir:n.dir,dist:n.dist}:null}(n,e.track):null;if(C=f?.35:n.state===`ride`?C-t:0,f&&(f.dir!==w&&(w=f.dir,v.textContent=w<0?`«««`:`»»»`),y.textContent=Math.round(f.speed*.36)*10+` km/h`),_.classList.toggle(`on`,C>0),_.classList.toggle(`slide`,n.slide>.25),b.classList.toggle(`on`,e.arrest>0&&!e.result),e.arrest>0){x.style.width=Math.round(e.arrest*100)+`%`;let t=n.state===`crash`?`🚨 POLIZEI KOMMT – GLEICH VOLLGAS!`:`🚨 VERHAFTUNG – GIB GAS!`;S.textContent!==t&&(S.textContent=t)}L>0&&(L-=t)<=0&&p.classList.remove(`show`),(ee-=t)<=0&&(ee=.025,re(e))},resize:te,bubble(e,t,n=2.2){let a=i.find(t=>t.rider===e);a&&(a.el.remove(),i.splice(i.indexOf(a),1));let o=document.createElement(`div`);o.className=`bubble`,o.textContent=t,r.appendChild(o),i.push({rider:e,el:o,t:n})},updateAim(e,t){let n=e&&t(e.rider);a.classList.toggle(`on`,!!n),n&&(e.side!==o&&(o=e.side,a.textContent=o<0?`←👊`:`👊→`),a.style.transform=`translate(${n.x}px, ${n.y}px) translate(-50%, -100%) scale(${Math.max(.7,Math.min(1.2,n.scale))})`)},updateBubbles(e,t){for(let n=i.length-1;n>=0;n--){let r=i[n];r.t-=e;let a=t(r.rider);r.t<=0?(r.el.remove(),i.splice(n,1)):a?(r.el.style.opacity=r.t<.3?String(r.t/.3):`1`,r.el.style.transform=`translate(${a.x}px, ${a.y}px) translate(-50%, -100%) scale(${Math.max(.6,Math.min(1.1,a.scale))})`):r.el.style.opacity=`0`}}}}(vC,hC),wC=function(e,t){let n=document.createElement(`div`);n.className=`menus`,e.appendChild(n);let o={};n.addEventListener(`click`,e=>{let t=e.target.closest(`[data-action]`);if(!t||t.disabled)return;let n=o[t.dataset.action];n&&n(t.dataset.arg,t)});function c(e,r={},i=``){o=r,n.className=`menus on `+i,n.innerHTML=e;let a=n.querySelector(`.btn.primary`);a&&!t.touch&&a.focus({preventScroll:!0})}let l=e=>{let t=i(e.bikeId),n=100-Math.round(e.bikeDamage);return`<div class="status">
      <div><small>Level</small><b>${e.level}<span>/5</span></b></div>
      <div><small>Konto</small><b class="money">${pS(e.money)}</b></div>
      <div><small>Motorrad</small><b>${hS(t.name)}</b></div>
      <div><small>Zustand</small><b class="${n<40?`warn`:``}">${n}%</b></div>
    </div>`};function u(e,t){return[[`random`,`🎲`,`Zufall`],...h.map(e=>[e,m[e].icon,m[e].name])].map(([n,r,i])=>`<button class="chip ${n===e?`on`:``}" data-action="${t?`weather`:``}" data-arg="${n}" ${t?``:`disabled`}>${r} ${hS(i)}</button>`).join(``)}let d=e=>`${Math.floor(e/60)}:${(e%60).toFixed(1).padStart(4,`0`)}`;function f(e){let t=e.tune||{},n=Object.entries(hn).map(([n,r])=>{let i=t[n]||0,a=_n(e,n),o=[0,1,2].map(e=>`<i class="${e<i?`on`:``}"></i>`).join(``);return`<div class="tune-row"><div><b>${r.name}</b><small>${r.desc}</small></div><span class="dots">${o}</span>
        ${a==null?`<span class="badge ok">Max</span>`:`<button class="btn small ${e.money>=a?`primary`:``}" data-action="tune" data-arg="${n}" ${e.money<a?`disabled`:``}>Stufe ${i+1} · ${pS(a)}</button>`}</div>`}).join(``),r=i(e.bikeId),a=gn.map(t=>{let n=t??r.color,i=(e.paint??null)===t;return`<button class="paint ${i?`on`:``}" data-action="paint" data-arg="${t}" style="--pc:${gS(n)}" title="${t==null?`Werkslack`:`Lackieren`}" ${i||e.money<250?`disabled`:``}>${t==null?`<em>Werk</em>`:``}</button>`}).join(``);return`<div class="tuning">
      <h3>Tuning · ${hS(r.name)}</h3>
      ${n}
      <div class="tune-row paint-row"><div><b>Lackierung</b><small>${pS(250)} pro Farbwechsel</small></div><div class="paints">${a}</div></div>
      <p class="hint">Tuning bleibt beim Motorrad – kaufst du ein neues, fängst du wieder bei Stufe 0 an.</p>
    </div>`}return{title:function(e,n,r=null){c(`
      <div class="screen title-screen">
        <div class="logo"><span class="l1">ROAD</span><span class="l2">RAGE</span></div>
        <p class="tag">Motorrad-Kampfrennen · Faust, Baseballschläger, Vollgas</p>
        ${e.champion?`<div class="champ">🏆 Champion! Alle Level gewonnen</div>`:``}
        <div class="menu-buttons">
          <button class="btn primary big" data-action="race">Rennen fahren</button>
          <button class="btn online-btn" data-action="online">Online mit Freunden</button>
          <button class="btn" data-action="garage">Garage</button>
          <button class="btn" data-action="settings">Einstellungen</button>
          <button class="btn" data-action="help">Steuerung</button>
          ${r?`<button class="btn install-btn" data-action="install">📲 Als App installieren</button>`:``}
        </div>
        ${l(e)}
        ${t.touch?`<p class="hint">${r?`Tipp: Als App installieren für Vollbild und Offline-Spiel.`:`Controller verbunden? Einfach losdrücken – das Menü geht mit Steuerkreuz und A.`}</p>`:`<p class="hint">W / Leertaste Gas · S Bremse · A / D lenken · ← → schlagen · ↑ ↓ treten · Shift Nitro</p>`}
      </div>`,n,`dim-light`)},tracks:function(e,t){let n=e.results[e.level]||{},r=a.map(t=>{let r=h7[t.theme],i=n[t.id],a=i&&i<=3;return`<button class="card track-card" data-action="pick" data-arg="${t.id}" style="--c1:${gS(r.skyTop)};--c2:${gS(r.grass[0])};--c3:${gS(r.skyHorizon)}">
        <div class="card-art"><i class="sun"></i><i class="hills"></i><i class="road"></i></div>
        <div class="card-body"><b>${hS(t.name)}</b><small>${hS(t.desc)}</small>
        <span class="badge ${a?`ok`:i?`meh`:``}">${i?(a?`✓ `:``)+`Bestes: Platz `+i:`Noch nicht gefahren`}</span>
        ${e.best&&e.best[bn(t.id,e.level)]?`<span class="badge time">⏱ ${d(e.best[bn(t.id,e.level)])}</span>`:``}</div>
      </button>`}).join(``),i=a.filter(e=>n[e.id]&&n[e.id]<=3).length,o=un(e);c(`
      <div class="screen">
        <div class="head"><button class="btn back" data-action="back">‹ Zurück</button><h2>Level ${e.level} · Strecke wählen</h2></div>
        <p class="sub">Komm auf 5 der ${a.length} Strecken unter die ersten 3 (${Math.min(i,5)}/5), dann steigst du auf. Strecke: ${(s(e.level)/1e3).toFixed(1).replace(`.`,`,`)} km · Preisgeld bis ${pS(ln(1,e.level))}${e.level>=2?` · 🚨 Polizei unterwegs`:``}</p>
        <div class="weather-row"><small class="lbl">Wetter</small><div class="chips">${u(e.settings.weather||`random`,!0)}</div></div>
        <div class="cards">${r}</div>
        ${e.bikeDamage>0?`<div class="repair-row">Motorrad-Zustand ${100-Math.round(e.bikeDamage)}% <button class="btn small" data-action="repair" ${e.money<o?`disabled`:``}>Reparieren · ${pS(o)}</button></div>`:``}
        ${l(e)}
      </div>`,t)},garage:function(e,t){let n=pn(e),i=Math.max(...r.map(e=>e.topSpeed)),a=(n,r)=>t.thumb?t.thumb(r&&e.paint!=null?e.paint:n.color,n.accent,n.cls===`Einsteiger`?`naked`:n.cls===`Superbike`?`super`:`sport`):``,o=r.map(t=>{let r=t.id===e.bikeId,o=Math.max(0,t.price-n),s=(e,t,n,r)=>`<div class="stat"><label>${e}</label><i style="--v:${Math.min(1,t/n)}"></i><span>${r}</span></div>`;return`<div class="card bike-card ${r?`own`:``}">
        ${a(t,r)?`<div class="bike-art shot"><img alt="" src="${a(t,r)}"></div>`:`<div class="bike-art" style="--bc:${gS(t.color)};--ba:${gS(t.accent)}"><i class="w1"></i><i class="w2"></i><i class="body"></i><i class="tail"></i></div>`}
        <div class="card-body">
          <b>${hS(t.name)}</b><small>${t.cls}</small>
          ${s(`Topspeed`,t.topSpeed,i,mS(t.topSpeed)+` km/h`)}
          ${s(`Beschl.`,t.accel,12,``)}
          ${s(`Handling`,t.handling-.85,.32,``)}
          ${s(`Robust`,t.durability,160,``)}
          ${r?`<span class="badge ok">Dein Motorrad</span>`:`<button class="btn small ${e.money>=o?`primary`:``}" data-action="buy" data-arg="${t.id}" ${e.money<o?`disabled`:``}>${t.price===0?`Tauschen`:`Kaufen`} · ${pS(o)}</button>`}
        </div>
      </div>`}).join(``),s=un(e);c(`
      <div class="screen">
        <div class="head"><button class="btn back" data-action="back">‹ Zurück</button><h2>Garage</h2></div>
        <p class="sub">Dein altes Motorrad wird für ${pS(n)} in Zahlung genommen.</p>
        ${e.bikeDamage>0?`<div class="repair-row">Zustand ${100-Math.round(e.bikeDamage)}% <button class="btn small" data-action="repair" ${e.money<s?`disabled`:``}>Reparieren · ${pS(s)}</button></div>`:``}
        <div class="cards bikes">${o}</div>
        ${f(e)}
        ${l(e)}
      </div>`,t)},settings:function(e,n){let r=e.settings,i=(e,t,n)=>`<button class="chip ${r[e]===t?`on`:``}" data-action="set" data-arg="${e}:${t}">${n}</button>`;c(`
      <div class="screen narrow">
        <div class="head"><button class="btn back" data-action="back">‹ Zurück</button><h2>Einstellungen</h2></div>
        <div class="setting"><label>Sound</label><div>${i(`sound`,!0,`An`)}${i(`sound`,!1,`Aus`)}</div></div>
        <div class="setting"><label>Musik</label><div>${i(`music`,!0,`An`)}${i(`music`,!1,`Aus`)}</div></div>
        <div class="setting"><label>Kamera</label><div>${i(`view`,`chase`,`Verfolger`)}${i(`view`,`cockpit`,`Cockpit`)}</div></div>
        <div class="setting"><label>Grafik</label><div>${i(`quality`,`auto`,`Auto`)}${i(`quality`,`high`,`Hoch`)}${i(`quality`,`medium`,`Mittel`)}${i(`quality`,`low`,`Niedrig`)}</div></div>
        ${t.touch?`
        <div class="setting"><label>Lenken</label><div>${i(`touchLayout`,`buttons`,`Lenkfeld`)}${i(`touchLayout`,`tilt`,`Neigen`)}</div></div>
        <div class="setting"><label>Auto-Gas</label><div>${i(`autoGas`,!0,`An`)}${i(`autoGas`,!1,`Aus`)}</div></div>`:``}
        <div class="setting"><label>Vibration</label><div>${i(`vibration`,!0,`An`)}${i(`vibration`,!1,`Aus`)}</div></div>
        <div class="setting danger"><label>Spielstand</label><div><button class="btn small" data-action="reset">Zurücksetzen</button></div></div>
        <p class="hint">Grafik-Änderungen gelten ab dem nächsten Rennen.</p>
      </div>`,n)},help:function(e){let n=`
      <ul class="touch-help">
        <li><b>Links:</b> Lenkfeld – Daumen nach links oder rechts schieben (oder „Neigen“ in den Einstellungen).</li>
        <li><b>Rechts:</b> GAS und BREMSE, darüber 👊 links/rechts und ganz oben 🦵 Tritt links/rechts. Mit Auto-Gas fährst du automatisch Vollgas, solange du nicht bremst.</li>
        <li><b>⚡ Nitro</b> über dem Lenkfeld: gedrückt halten, solange der Tank reicht.</li>
        <li>Ein Bluetooth-Gamepad funktioniert auch am Handy – dann verschwinden die Touch-Tasten. Die Menüs gehen mit Steuerkreuz, A und B.</li>
        <li><b>Als App:</b> ${t.ios?`in Safari „Teilen“ → „Zum Home-Bildschirm“`:`im Browser-Menü „App installieren“`} – startet im Vollbild und läuft auch offline.</li>
        <li>Am besten im <b>Querformat</b> spielen.</li>
      </ul>`;c(`
      <div class="screen narrow">
        <div class="head"><button class="btn back" data-action="back">‹ Zurück</button><h2>So wird gespielt</h2></div>
        ${t.touch?n:`
      <table class="keys">
        <tr><td><kbd>W</kbd> / <kbd>Leertaste</kbd></td><td>Gas</td></tr>
        <tr><td><kbd>S</kbd></td><td>Bremse</td></tr>
        <tr><td><kbd>A</kbd> <kbd>D</kbd></td><td>Lenken</td></tr>
        <tr><td><kbd>←</kbd></td><td>Schlag nach links</td></tr>
        <tr><td><kbd>→</kbd></td><td>Schlag nach rechts</td></tr>
        <tr><td><kbd>↑</kbd> · <kbd>↓</kbd></td><td>Tritt links · rechts</td></tr>
        <tr><td><kbd>Y</kbd> / <kbd>Z</kbd> · <kbd>X</kbd></td><td>Tritt links · rechts (alternativ)</td></tr>
        <tr><td><kbd>Shift</kbd> / <kbd>N</kbd></td><td>Nitro</td></tr>
        <tr><td><kbd>C</kbd></td><td>Kamera wechseln</td></tr>
        <tr><td><kbd>P</kbd> / <kbd>Esc</kbd></td><td>Pause</td></tr>
        <tr><td><kbd>M</kbd></td><td>Ton an/aus</td></tr>
        <tr><td>🎮</td><td>Gamepad: Stick lenken, RT Gas, LT Bremse, X/B schlagen, LB/RB treten, Y Nitro, Select Kamera</td></tr>
      </table>`}
        <ul class="rules">
          <li>Schlag Gegner vom Motorrad, wenn sie neben dir fahren. Viele Rivalen sind bewaffnet: <b>Knüppel</b>, <b>Kette</b>, <b>Baseballschläger</b>, <b>Eisenrohr</b> oder <b>Brecheisen</b>. Die Polizei hat einen <b>Schlagstock</b>.</li>
          <li><b>Tritt:</b> wenig Schaden, aber er schubst den Gegner zur Seite – in die Leitplanke, in den Gegenverkehr oder vom Motorrad.</li>
          <li><b>Nitro</b> (Shift bzw. ⚡ halten) füllt sich langsam von selbst, schneller durch Treffer, Tritte, K.O.s, knappes Vorbeifahren am Gegenverkehr und die blauen Kanister am Straßenrand. Dort liegen auch Waffen.</li>
          <li><b>Kurven:</b> Bist du zu schnell, erscheint ein Pfeil mit dem passenden Tempo – dann bremsen, sonst rutschst du nach außen. Bei Regen und Schnee gilt das früher, bessere Reifen und Bremsen helfen.</li>
          <li><b>Windschatten:</b> Dicht hinter anderen wirst du schneller. Der Schwung hält nach dem Ausscheren noch kurz an.</li>
          <li><b>Kuppen:</b> Bei hohem Tempo hebst du ab. In der Luft kannst du nicht lenken oder bremsen.</li>
          <li><b>Gegner haben ihren eigenen Stil:</b> Manche rammen, treten oder blocken, andere hauen ab. Diebe klauen deine Waffe – ein Treffer holt sie zurück.</li>
          <li><b>Nach einem Sturz</b> blinkst du etwa zwei Sekunden: So lange kann dir nichts passieren, außer du schlägst selbst zu.</li>
          <li><b>👊 über einem Gegner</b> heißt: Er ist in Reichweite. Der Pfeil zeigt, zu welcher Seite du schlägst – steht er auf der anderen Seite, dreht dein Schlag automatisch dorthin.</li>
          <li>Du startest mit einem Knüppel und schlägst mit den normalen Schlagtasten. <b>Waffe wechseln:</b> über ein anderes Waffen-Symbol auf der Straße fahren – die neue ersetzt die alte.</li>
          <li>Knock einen bewaffneten Fahrer aus, dann gehört seine Waffe dir (deine alte fällt weg). Triffst du ihn mitten im Ausholen, kannst du sie ihm auch direkt aus der Hand reißen.</li>
          <li>Achtung vor Gegenverkehr, Leitplanken und Bäumen – jeder Sturz beschädigt dein Motorrad. Bei 0% Zustand ist es ein Totalschaden.</li>
          <li>Ab Level 3 errichtet die Polizei <b>Straßensperren</b> – such die Lücke!</li>
          <li>Ab Level 2 ist die <b>Polizei</b> unterwegs. Liegst du neben ihr am Boden oder fährst zu langsam, füllt sich der Balken „Verhaftung“. Gib sofort Gas, bevor er voll ist – sonst zahlst du Strafe!</li>
          <li>Platz 1–3 bringt Preisgeld. Kauf dir in der Garage schnellere Motorräder.</li>
          <li><b>Online mit Freunden:</b> Einer erstellt einen Raum und teilt den Code oder Link, die anderen treten bei. Jeder fährt mit seinem eigenen Motorrad, freie Plätze fahren KI-Gegner. Online-Rennen ändern deinen Spielstand nicht.</li>
        </ul>
      </div>`,e)},pause:function(e,t){c(`
      <div class="screen narrow pause">
        <h2>Pause</h2>
        <div class="menu-buttons">
          <button class="btn primary big" data-action="resume">Weiter</button>
          <button class="btn" data-action="view">Kamera: ${t.settings.view===`cockpit`?`Cockpit`:`Verfolger`}</button>
          <button class="btn" data-action="sound">Sound: ${t.settings.sound?`An`:`Aus`}</button>
          <button class="btn" data-action="restart">Neu starten</button>
          <button class="btn" data-action="quit">Aufgeben</button>
        </div>
      </div>`,e,`dim`)},results:function(e,t,n,r,i,a=!1){let o=e.standings(),s=t.busted?`<h1 class="bad">VERHAFTET!</h1>`:t.wrecked?`<h1 class="bad">TOTALSCHADEN!</h1>`:`<h1 class="${t.place<=3?`good`:``}">${t.place}. PLATZ</h1>`,u=e=>`${Math.floor(e/60)}:${(e%60).toFixed(2).padStart(5,`0`)}`,d=o.map((n,r)=>{let i=Math.max(0,e.finishS-n.s),a=n.finished?u(n.finishTime):n.isPlayer&&(t.busted||t.wrecked)?`–`:i>999?`noch ${(i/1e3).toFixed(1).replace(`.`,`,`)} km`:`noch ${Math.round(i)} m`;return`<tr class="${n.isPlayer?`me`:``}"><td>${r+1}.</td><td><i class="dot" style="background:${gS(n.isPlayer?0xffd23f:n.color)}"></i>${hS(n.name)}</td><td>${hS(n.bike.name)}</td><td>${a}</td></tr>`}).join(``),f=[];n.prize&&f.push(`<div class="money-line plus">Preisgeld <b>+${pS(n.prize)}</b></div>`),n.fine&&f.push(`<div class="money-line minus">Strafe <b>−${pS(n.fine)}</b></div>`),n.repair&&f.push(`<div class="money-line minus">Abschleppen & Reparatur <b>−${pS(n.repair)}</b></div>`),t.knockouts&&f.push(`<div class="money-line">Gegner ausgeknockt <b>${t.knockouts}</b></div>`),n.record?f.push(`<div class="money-line plus">⏱ Neue Bestzeit <b>${u(n.record.time)}</b></div>`):n.best&&f.push(`<div class="money-line">⏱ Bestzeit <b>${u(n.best)}</b></div>`),n.grudge&&f.push(`<div class="money-line minus">⚔ ${hS(n.grudge)}</div>`),f.push(`<div class="money-line">Motorrad-Zustand <b>${100-Math.round(r.bikeDamage)}%</b></div>`);let p=``;n.champion?p=`<div class="levelup">🏆 Du bist Champion von Road Rage!</div>`:n.levelUp?p=`<div class="levelup">⬆ Aufgestiegen in Level ${r.level}!</div>`:n.qualified&&(p=`<div class="qual">✓ Qualifiziert auf dieser Strecke</div>`),c(`
      <div class="screen results">
        ${s}
        <p class="sub">${hS(e.trackDef.name)} · Level ${e.level}</p>
        ${p}
        <div class="res-grid">
          <table class="standings">${d}</table>
          <div class="money">${f.join(``)}${l(r)}</div>
        </div>
        <div class="menu-buttons row">
          <button class="btn primary big" data-action="continue">Weiter</button>
          <button class="btn" data-action="again">Nochmal fahren</button>
          ${a?`<button class="btn" data-action="replay">🎬 Wiederholung</button>`:``}
        </div>
      </div>`,i,`dim`)},confirm:function(e,t){c(`<div class="screen narrow"><h2>${hS(e)}</h2><div class="menu-buttons row"><button class="btn primary" data-action="yes">Ja</button><button class="btn" data-action="no">Nein</button></div></div>`,t,`dim`)},notice:function(e,t){c(`<div class="screen narrow"><h2>${hS(e)}</h2><div class="menu-buttons row"><button class="btn primary" data-action="ok">OK</button></div></div>`,t,`dim`)},online:function(e,t){c(`
      <div class="screen narrow online">
        <div class="head"><button class="btn back" data-action="back">← Zurück</button><h2>Online-Rennen</h2></div>
        <p class="sub">Fahrt gegeneinander – jeder auf seinem Gerät. Einer erstellt einen Raum, die anderen geben den Code ein.</p>
        <label class="field"><small>Dein Name</small><input id="on-name" maxlength="14" autocomplete="nickname" value="${hS(e.name)}"></label>
        <div class="online-split">
          <div class="panel">
            <b>Raum erstellen</b>
            <small>Du bist Host, wählst die Strecke und startest.</small>
            <button class="btn primary" data-action="host" ${e.busy?`disabled`:``}>Raum erstellen</button>
          </div>
          <div class="panel">
            <b>Raum beitreten</b>
            <input id="on-code" class="code-input" maxlength="4" placeholder="CODE" autocapitalize="characters" autocomplete="off" spellcheck="false" value="${hS(e.code||``)}">
            <button class="btn primary" data-action="join" ${e.busy?`disabled`:``}>Beitreten</button>
          </div>
        </div>
        ${e.busy?`<p class="hint">${hS(e.busy)}</p>`:``}
        ${e.error?`<p class="error">${hS(e.error)}</p>`:``}
        <p class="hint">Verbindung direkt von Gerät zu Gerät. In strengen Firmen-WLANs kann das blockiert sein – dann über mobile Daten probieren.</p>
      </div>`,t,`dim`)},lobby:function(e,t){let n=e.players.map(t=>`<li><i class="dot" style="background:${gS(t.color)}"></i><b>${hS(t.name)}</b><small>${hS(i(t.bikeId).name)}</small>${t.id===0?`<em>Host</em>`:``}${t.id===e.myId?`<em class="me">Du</em>`:``}</li>`).join(``),r=a.map(t=>`<button class="chip ${t.id===e.trackId?`on`:``}" data-action="${e.isHost?`track`:``}" data-arg="${t.id}" ${e.isHost?``:`disabled`}>${hS(t.name)}</button>`).join(``);c(`
      <div class="screen narrow online">
        <div class="head"><button class="btn back" data-action="leave">← Verlassen</button><h2>Lobby</h2></div>
        <div class="room-code"><small>Raumcode</small><b>${hS(e.code)}</b>
          <button class="btn small" data-action="share">${e.copied?`✓ Link kopiert`:`Einladungslink teilen`}</button></div>
        <ul class="players">${n}</ul>
        <div><small class="lbl">Strecke</small><div class="chips">${r}</div></div>
        <div><small class="lbl">Wetter</small><div class="chips">${u(e.weather||`random`,e.isHost)}</div></div>
        ${e.isHost?`<button class="btn primary big" data-action="start">Rennen starten</button>
             <p class="hint">${e.players.length<2?`Warte auf Mitspieler – oder starte allein gegen die KI.`:`Freie Startplätze fahren KI-Gegner.`}</p>`:`<p class="hint wait">Warte, bis der Host das Rennen startet …</p>`}
        ${e.error?`<p class="error">${hS(e.error)}</p>`:``}
      </div>`,t,`dim`)},onlineResults:function(e,t,n,r){let i=e.standings(),a=e=>`${Math.floor(e/60)}:${(e%60).toFixed(2).padStart(5,`0`)}`,o=e.player,s=i.indexOf(o)+1,l=i.map((t,n)=>{let i=Math.max(0,e.finishS-t.s),s=t.finished?a(t.finishTime):`noch ${Math.round(i)} m`;return`<tr class="${t===o?`me`:``} ${t===r?`watch`:``}"><td>${n+1}.</td><td><i class="dot" style="background:${gS(t.color)}"></i>${hS(t.name)}${t.human?` 👤`:``}</td><td>${s}</td></tr>`}).join(``),u=e.riders.some(e=>!e.finished&&e!==o);c(`
      <div class="screen results online-results">
        <h1 class="${s<=3?`good`:``}">${e.result?.busted?`VERHAFTET!`:s+`. PLATZ`}</h1>
        <p class="sub">${hS(e.trackDef.name)} · Online-Rennen${r?` · 👁 du schaust <b>${hS(r.name)}</b> zu`:``}</p>
        <table class="standings">${l}</table>
        <div class="menu-buttons row">
          ${t?`<button class="btn primary" data-action="again">Nochmal!</button><button class="btn" data-action="lobby">Lobby</button>`:`<p class="hint wait">Warte auf den Host …</p>`}
          ${u?`<button class="btn" data-action="watch">👁 Zuschauen</button>`:``}
          <button class="btn" data-action="leave">Verlassen</button>
        </div>
      </div>`,n,`side`)},hide:function(){n.className=`menus`,n.innerHTML=``,o={}},el:n}}(vC,hC),TC=function(e){let t=null,n=``,r=[],i=e=>`${e.dataset.action||``}|${e.dataset.arg||``}|${e.textContent.trim().slice(0,24)}`,a=0,o=``,s=()=>[...(e.querySelector(`.menus.on`)||e).querySelectorAll(lS)].filter(e=>{if(e.closest(`.hidden`))return!1;let t=e.getBoundingClientRect();return t.width>0&&t.height>0}),c=e=>{let t=e.getBoundingClientRect();return{x:t.left,y:t.top,w:t.width,h:t.height}};function l(e){t&&t.classList.remove(`padfocus`),t=e,e&&(n=i(e),e.classList.add(`padfocus`),e.scrollIntoView({block:`nearest`,inline:`nearest`}))}let u=e=>e.find(e=>e.classList.contains(`primary`))||e.find(e=>e.dataset.action&&e.dataset.action!==`back`)||e[0]||null;function d(e,n){let r=s();if(!r.length)return;if(!t||!r.includes(t)){l(u(r));return}let i=r.filter(e=>e!==t),a=uS(c(t),i.map(c),e,n);a>=0&&l(i[a])}function f(e){e&&e.click()}return{update:function(c,p){let m=navigator.getGamepads?navigator.getGamepads():[],h=null;for(let e of m)if(e){h=e;break}if(!h){t&&l(null);return}let g=h.buttons.map(e=>e.pressed||e.value>.5),_=e=>g[e]&&!r[e],v=h.axes[0]||0,y=h.axes[1]||0,b=``;if(g[12]||y<-.6?b=`u`:g[13]||y>.6?b=`d`:g[14]||v<-.6?b=`l`:(g[15]||v>.6)&&(b=`r`),p){if(t&&!document.body.contains(t)){let e=s(),r=e.find(e=>i(e)===n)||e.find(e=>(e.dataset.action||``)===n.split(`|`)[0]);t=null,l(r||u(e))}if(b&&(b!==o||(a-=c)<=0)){a=b===o?.14:.38;let[e,t]={u:[0,-1],d:[0,1],l:[-1,0],r:[1,0]}[b];d(e,t)}_(0)&&(t&&document.body.contains(t)?f(t):d(0,1)),_(1)&&f(e.querySelector(`.menus.on [data-action=back], .menus.on [data-action=resume], .menus.on [data-action=no]`)),_(9)&&f(e.querySelector(`.menus.on [data-action=resume]`)||e.querySelector(`.menus.on .btn.primary`))}else t&&l(null);o=b,r=g},get focus(){return t}}}(vC);Z.mute(!X.settings.sound),Z.setMusic(X.settings.music!==!1);var EC=document.createElement(`div`);EC.className=`race-buttons`,EC.innerHTML=`<button data-b="cam" aria-label="Kamera">🎥</button><button data-b="pause" aria-label="Pause">⏸</button><button data-b="emotes" class="rb-online" aria-label="Sprüche">💬</button><div class="emote-row">`+TS.map((e,t)=>`<button data-b="emote" data-i="${t}">${e}</button>`).join(``)+`</div>`,vC.appendChild(EC);var ew=document.createElement(`div`);ew.className=`replay-bar`,ew.innerHTML=`<div class="rp-tag"><i></i>WIEDERHOLUNG</div><div class="rp-title"></div><div class="rp-slow">ZEITLUPE</div><div class="rp-buttons"><button data-r="skip">Weiter ⏭</button><button data-r="end">Beenden ✕</button></div>`,vC.appendChild(ew),ew.addEventListener(`click`,e=>{let t=e.target.closest(`[data-r]`);t&&fw&&(dE(),t.dataset.r===`skip`&&fw.nextClip()?SE():wE())}),EC.addEventListener(`click`,e=>{let t=e.target.closest(`[data-b]`);t&&(t.dataset.b===`pause`?iT():t.dataset.b===`emotes`?EC.classList.toggle(`emotes-open`):t.dataset.b===`emote`?(cE(+t.dataset.i),EC.classList.remove(`emotes-open`)):sT())});var tw=document.createElement(`div`);tw.className=`rotate-hint`,tw.innerHTML=`<div class="phone"></div><p>Bitte Gerät quer halten</p>`,vC.appendChild(tw);var nw=document.createElement(`div`);nw.className=`loader`,nw.innerHTML=`<div class="ld-box"><small>Strecke wird gebaut</small><div class="ld-track"></div><div class="ld-bar"><i></i></div><div class="ld-step"></div><p class="ld-tip"></p></div>`,vC.appendChild(nw);var rw=[`Wer mitten im Schlag getroffen wird, kann seine Waffe verlieren – schnapp sie dir!`,`Baseballschläger, Eisenrohr und Brecheisen treffen härter, brauchen aber länger.`,`Leitplanken und Gegenverkehr kosten dich mehr als jeder Faustschlag.`,`Liegst du neben der Polizei am Boden? Sofort nach dem Aufsteigen Vollgas, dann entkommst du noch.`,`Vor engen Kurven zeigt ein Pfeil, wie schnell du sein darfst. Wer zu schnell ist, rutscht nach außen.`,`Dicht hinter anderen fährst du im Windschatten schneller. Dann ausscheren und überholen!`,`Knapp am Gegenverkehr vorbei gibt Nitro – aber nur, wenn du nicht triffst.`,`In der Luft kannst du weder lenken noch bremsen. Vor einer Kuppe also schon richtig stehen.`,`Tank und Grizzly rammen, Mara haut lieber ab, Kralle hat es auf deine Waffe abgesehen.`,`Kaputte Maschine? Repariere sie in der Werkstatt, bevor es zu spät ist.`,`Kamera wechseln mit C oder dem Kamera-Knopf – das Cockpit ist schneller als es aussieht.`];function iw(e,t){nw.querySelector(`.ld-bar i`).style.width=Math.round(e*100)+`%`,nw.querySelector(`.ld-step`).textContent=t?t+` …`:``}function aw(){nw.classList.remove(`on`)}async function ow(e,t){try{await xC.setRace(e,t)}catch(e){if(e&&e.message===`superseded`)return!1;throw e}return Q===e}var sw=`menu`,Q=null,cw=!1,lw=0,uw=0,dw=null,fw=null,pw=null,mw=null,hw=5,gw=0,_w=!1,vw=(e,t)=>`roadrage-ghost:`+bn(e,t);try{let e=vw(`x`,1).split(`:`).pop();for(let t=pC.length-1;t>=0;t--){let n=pC.key(t);n&&n.startsWith(`roadrage-ghost:`)&&!n.endsWith(`:`+e)&&pC.removeItem(n)}}catch{}function yw(){let e=mw;if(!(!e||e.race!==Q||Q.countdown>0||Q.player.finished))for(;Q.time>=e.next;){let t=Q.player;e.d.push(Math.round(t.s*10)/10,Math.round(t.x*100)/100,Math.round(t.lean*100)/100,Math.round(t.speed*10)/10),e.next+=1/hw}}function bw(e){try{let t=JSON.parse(localStorage.getItem(vw(e.trackDef.id,e.level))||`null`);return t&&Array.isArray(t.d)&&t.d.length>8?t:null}catch{return null}}var xw=a[0].id,Sw={bump:0,scrape:0};function Cw(e,t=!1){let n=new nn(o(e),{level:X.level,bike:i(X.bikeId),bikeDamage:t?0:X.bikeDamage,seed:Date.now()%1e5|0,playerName:`Du`,weather:t?Math.random()<.75?`clear`:`night`:X.settings.weather||`random`,tune:t?null:X.tune,paint:t?null:X.paint,nemesis:t?null:Sn(X)});return t&&(n.player.ai=lt({skill:.85,aggression:.7},n.rng)),n}function ww(){let e=yC();e!==bC&&(xC.dispose(),xC.renderer.dispose(),bC=e,xC=iS(_C,{...hC,quality:e}))}var Tw=0,Ew=!1;function eT(e){let{frameAvg:t,resScale:n}=xC.perf;t>38&&n<=.56?Tw+=e:Tw=Math.max(0,Tw-e*.5),Tw>8&&!mC.get(`quality`)&&(X.settings.quality||`auto`)===`auto`&&bC!==`low`&&(Tw=-1e9,X.settings.autoDrop=(X.settings.autoDrop||0)+1,gC(),CC.message(`Grafik wird ab dem nächsten Rennen angepasst`,`small`,2.5))}function tT(e){cw=!0;let t=Cw(a[Math.floor(Math.random()*a.length)].id,!0);t.countdown=0;for(let e=0;e<360;e++)t.step(fC,ft(t.player,t,fC));return t.drainEvents(),Q=t,ow(t,e)}function nT(e){return xw=e,rT(Cw(e))}async function rT(e){if(ww(),cw=!1,Q=e,sw=`loading`,wC.hide(),CC.show(!1),EC.classList.remove(`on`),SC.setEnabled(!1),Z.silenceEngines(),Z.unlock(),function(e){nw.querySelector(`.ld-track`).textContent=e,nw.querySelector(`.ld-tip`).textContent=rw[Math.floor(Math.random()*rw.length)],iw(0,``),nw.classList.add(`on`)}(e.trackDef.name),Tw=0,xC.onLightning=e=>{Z.thunder&&Z.thunder(e),SC.buzz(60,e*.4)},dw=new SS(e),mw={race:e,next:0,d:[]},Z.music(`race`,e.trackDef.seed*31+Date.now()%997|0),!await ow(e,iw))return!1;let t=e.online?null:bw(e);t&&xC.setGhost(t);let n=e.riders.find(e=>e.nemesis);n?setTimeout(()=>{Q===e&&CC.message(`⚔ ${n.name} will Rache für den K.O.!`,`bad`,2.4)},4200):t&&setTimeout(()=>{Q===e&&CC.message(`👻 Dein Geist fährt mit: Bestzeit schlagen!`,`small`,2.2)},4200),aw(),CC.show(!0),e.hold?CC.message(`Warte auf die anderen …`,``,60):CC.message(`Bereit?`,`big`,1.2);let r=g(e.weather);return r.id!==`clear`&&setTimeout(()=>{Q===e&&CC.message(`${r.icon} ${r.name}${r.wet?` – nasse Straße, weniger Grip!`:r.night?` – fahr nach Licht!`:` – Sicht schlecht!`}`,`small`,2.6)},1300),Z.weather&&Z.weather(r),sw=`race`,uw=lw=0,SC.setEnabled(!1),SC.setLayout(X.settings.touchLayout),SC.enableTilt(hC.touch&&X.settings.touchLayout===`tilt`),EC.classList.add(`on`),EC.classList.toggle(`online`,!!e.online),EC.classList.remove(`emotes-open`),EE=null,Z.unlock(),!0}function iT(){sw===`race`&&(Q.online?(SC.setEnabled(!1),wC.confirm($&&$.role===`host`?`Rennen verlassen? Der Raum wird für alle geschlossen.`:`Online-Rennen verlassen?`,{yes:()=>{dE(),aE()},no:()=>{wC.hide(),Q.countdown<=0&&!Q.result&&!Q.hold&&SC.setEnabled(!0)}})):(sw=`paused`,SC.setEnabled(!1),Z.silenceEngines(),wC.pause({resume:oT,view:()=>{sT(),aT()},sound:()=>{X.settings.sound=!X.settings.sound,Z.mute(!X.settings.sound),gC(),aT()},restart:()=>nT(xw),quit:()=>{X.bikeDamage=Math.min(100,Math.round(Q.player.bikeDamage)),gC(),cT()}},X)))}function aT(){sw=`race`,iT()}function oT(){sw===`paused`&&(wC.hide(),sw=`race`,Q.countdown<=0&&!Q.result&&SC.setEnabled(!0),Z.resume(),Q.sirenOn&&Z.siren(!0))}function sT(){X.settings.view=X.settings.view===`cockpit`?`chase`:`cockpit`,gC()}function cT(){sw=`menu`,SC.setEnabled(!1),CC.show(!1),EC.classList.remove(`on`),Z.silenceEngines(),Z.music(`menu`),tT(),fE()}var $=null,lT={name:X.settings.name||``,code:rC(mC.get(`room`)||``),busy:``,error:``},uT=e=>wS[e%wS.length],dT=e=>String(e||``).replace(/[<>&"]/g,``).trim().slice(0,14)||`Fahrer`,fT=(e,...t)=>t.every(t=>Number.isFinite(e[t]));function pT(){sw=`menu`,wC.online(lT,{back:()=>{dE(),lT.error=``,fE()},host:()=>{dE(),mT(),_T()},join:()=>{dE(),mT(),lT.code=rC(wC.el.querySelector(`#on-code`).value),vT()}})}function mT(){lT.name=dT(wC.el.querySelector(`#on-name`)?.value),X.settings.name=lT.name,gC()}var hT=()=>dC(()=>import(`./transport-ypDQXkoW.js`),[],import.meta.url).catch(()=>{throw Error(`Online-Modul konnte nicht geladen werden. Internetverbindung prüfen.`)}),gT=()=>({name:lT.name||`Fahrer`,bikeId:X.bikeId});async function _T(){lT.busy=`Raum wird erstellt …`,lT.error=``,pT();try{let{hostRoom:e}=await hT(),t=await e({canJoin:()=>!$?.inRace,join:(e,t)=>{$.players.push({id:e,name:dT(t.name),bikeId:i(t.bikeId).id,color:uT(e)}),Z.sfx(`click`),xT()},leave:e=>{let t=$?.players.find(t=>t.id===e);$&&t&&($.players=$.players.filter(t=>t.id!==e),$.ready.delete(e),$.inRace&&Q.online&&(nE(e),CC.message(`${t.name} ist raus – die KI übernimmt`,``,2),eE()),xT())},message:CT,error:e=>{lT.error=e,sw===`lobby`&&bT()}});$={role:`host`,link:t,myId:0,code:t.code,trackId:xw,weather:X.settings.weather||`random`,players:[{id:0,...gT(),color:uT(0)}],inRace:!1,sendT:0,ready:new Set},lT.busy=``,bT()}catch(e){lT.busy=``,lT.error=e.message,pT()}}async function vT(){if(lT.code.length!==4)lT.error=`Bitte den 4-stelligen Raumcode eingeben.`,pT();else{lT.busy=`Verbinde mit Raum `+lT.code+` …`,lT.error=``,pT();try{let{joinRoom:e}=await hT(),t=await e(lT.code,gT(),{message:wT,close:oE});$={role:`client`,link:t,myId:t.id,code:t.code,players:[],trackId:null,inRace:!1,sendT:0},lT.busy=``,bT()}catch(e){lT.busy=``,lT.error=e.message,pT()}}}var yT=0;function bT(){$&&(sw=`lobby`,wC.lobby({code:$.code,isHost:$.role===`host`,players:$.players,trackId:$.trackId,weather:$.weather||`random`,myId:$.myId,error:lT.error,copied:Date.now()-yT<2500},{leave:()=>{dE(),aE()},track:e=>{dE(),$.trackId=e,xT()},weather:e=>{dE(),$.weather=e,xT()},start:()=>{dE(),TT()},share:()=>{dE(),ST()}}))}function xT(){$&&($.role===`host`&&$.link.broadcast({t:`lobby`,players:$.players,trackId:$.trackId,weather:$.weather}),sw===`lobby`&&bT())}async function ST(){let e=location.origin+location.pathname+`?room=`+$.code,t=`Road Rage – fahr gegen mich! Raumcode ${$.code}`;try{if(navigator.share&&hC.touch){await navigator.share({title:`Road Rage`,text:t,url:e});return}await navigator.clipboard.writeText(e),yT=Date.now()}catch{}sw===`lobby`&&bT()}function CT(e,t){if(!$)return;let n=Q&&Q.online&&$.inRace?Q.byId(e):null;t.t===`st`&&n&&n.puppet&&fT(t,`s`,`x`,`speed`)?Q.netUpdate(n,t):t.t===`punch`&&n&&n.puppet?Q.netPunch(n,t.side>0?1:-1):t.t===`kick`&&n&&n.puppet?Q.netKick(n,t.side>0?1:-1):t.t===`pick`&&Q&&Q.online&&Number.isInteger(t.i)?Q.netPick(t.i):t.t===`ready`?($.ready.add(e),eE()):t.t===`emote`&&Number.isInteger(t.e)&&TS[t.e]&&(lE(e,t.e),$.link.broadcast({t:`emote`,id:e,e:t.e}))}function wT(e){if(!$)return;let t=Q&&Q.online&&$.inRace;switch(e.t){case`lobby`:$.players=e.players.map(e=>({...e,name:dT(e.name)})),$.trackId=e.trackId,$.weather=typeof e.weather==`string`?e.weather:`random`,sw===`lobby`&&bT();break;case`start`:ET(e.cfg);break;case`go`:t&&(Q.hold=!1);break;case`snap`:t&&Q.applySnapshot(e);break;case`hit`:t&&Q.applyNetHit(e);break;case`back`:iE();break;case`emote`:t&&Number.isInteger(e.e)&&TS[e.e]&&e.id!==$.myId&&lE(e.id,e.e)}}function TT(){let e=Date.now()%1e5|0,t={trackId:$.trackId,seed:e,level:X.level,weather:_($.weather||`random`,o($.trackId),e,X.level),humans:$.players.map(e=>({id:e.id,name:e.name,bikeId:e.bikeId}))};$.ready=new Set,$.hostLoaded=!1,$.link.broadcast({t:`start`,cfg:t}),ET(t)}async function ET(e){$.inRace=!0,$.sendT=0;let t=eC(e,$.myId,$.role);t.hold=!0,await rT(t)&&$&&($.role===`client`?$.link.send({t:`ready`}):($.hostLoaded=!0,clearTimeout($.goTimer),$.goTimer=setTimeout(()=>tE(),25e3),eE()))}function eE(){$&&$.role===`host`&&$.hostLoaded&&Q.hold&&$.players.every(e=>e.id===0||$.ready.has(e.id))&&tE()}function tE(){$&&Q&&Q.online&&Q.hold&&(clearTimeout($.goTimer),Q.hold=!1,$.link.broadcast({t:`go`}))}function nE(e){let t=Q.byId(e);t&&(Q.setPuppet(t,!1),t.human=!1,t.ai=lt({skill:.8,aggression:.6},Q.rng))}function rE(e){$.sendT-=e;let t=Q.outbox.splice(0);if($.role===`host`){for(let e of t)$.link.broadcast(e);$.sendT<=0&&($.sendT=1/15,$.link.broadcast(Q.snapshot()))}else{for(let e of t)$.link.send(e);$.sendT<=0&&!Q.hold&&($.sendT=1/15,$.link.send(Q.localState()))}}function iE(){$&&($.inRace=!1,clearTimeout($.goTimer),SC.setEnabled(!1),CC.show(!1),aw(),EC.classList.remove(`on`),Z.silenceEngines(),Z.siren(!1),tT(),bT())}function aE(){if($){clearTimeout($.goTimer);let e=$.link;$=null,e.close()}aw(),Z.siren(!1),cT()}function oE(e){$&&($=null,aw(),Z.siren(!1),cT(),wC.notice(e,{ok:()=>{dE(),fE()}}))}var sE=0;function cE(e){!$||!Q||!Q.online||!TS[e]||performance.now()<sE||(sE=performance.now()+1200,lE($.myId,e),$.role===`host`?$.link.broadcast({t:`emote`,id:$.myId,e}):$.link.send({t:`emote`,e}))}function lE(e,t){let n=Q&&Q.byId(e);n&&(CC.bubble(n,TS[t],2.4),Z.sfx(`emote`))}function uE(e){!e||e.isPlayer||e.isCop||e.human||CC.bubble(e,ES[Math.floor(Math.random()*ES.length)],2)}function dE(){Z.unlock(),Z.sfx(`click`)}function fE(){wC.title(X,{race:()=>{dE(),gE()},online:()=>{dE(),$?bT():pT()},garage:()=>{dE(),_E()},settings:()=>{dE(),vE()},help:()=>{dE(),wC.help({back:()=>{dE(),fE()}})},install:()=>{dE(),hE()}},mE()?null:pE?`prompt`:hC.ios?`ios`:null)}var pE=null,mE=()=>matchMedia(`(display-mode: fullscreen), (display-mode: standalone)`).matches||navigator.standalone===!0;async function hE(){if(pE){let e=pE;pE=null,e.prompt();try{await e.userChoice}catch{}sw===`menu`&&fE()}else wC.notice(`So installierst du Road Rage: in Safari unten auf „Teilen“ tippen, dann „Zum Home-Bildschirm“. Danach startet das Spiel im Vollbild und läuft auch offline.`,{ok:()=>fE()})}window.addEventListener(`beforeinstallprompt`,e=>{e.preventDefault(),pE=e,sw===`menu`&&vC.querySelector(`.title-screen`)&&fE()}),window.addEventListener(`appinstalled`,()=>{pE=null}),`serviceWorker`in navigator&&(location.protocol===`https:`||/^(localhost|127\.0\.0\.1)$/.test(location.hostname))&&window.addEventListener(`load`,()=>{navigator.serviceWorker.register(`./sw.js`).then(()=>navigator.serviceWorker.ready).then(e=>{let t=performance.getEntriesByType(`resource`).map(e=>e.name).filter(e=>e.startsWith(location.origin)&&/\/assets\//.test(e));e.active&&e.active.postMessage({cache:t})}).catch(()=>{})});function gE(){wC.tracks(X,{back:()=>{dE(),fE()},pick:e=>{dE(),nT(e)},weather:e=>{dE(),X.settings.weather=e,gC(),gE()},repair:()=>{dn(X),gC(),Z.sfx(`cash`),gE()}})}function _E(){wC.garage(X,{thumb:(e,t,n)=>xC.bikeThumb?xC.bikeThumb(e,t,n):``,back:()=>{dE(),fE()},buy:e=>{mn(X,e).ok&&(gC(),Z.sfx(`cash`)),_E()},tune:e=>{vn(X,e).ok&&(gC(),Z.sfx(`cash`)),_E()},paint:e=>{(function(e,t){return e.paint===t?{ok:!1}:e.money<250?{ok:!1,reason:`Nicht genug Geld`}:(e.money-=250,e.paint=t,{ok:!0,cost:250})})(X,e===`null`?null:+e).ok&&(gC(),Z.sfx(`cash`)),_E()},repair:()=>{dn(X),gC(),Z.sfx(`cash`),_E()}})}function vE(){wC.settings(X,{back:()=>{dE(),fE()},set:async e=>{dE();let[t,n]=e.split(`:`),r=n===`true`||n!==`false`&&n;if(t===`touchLayout`&&r===`tilt`){let e=await SC.enableTilt(!0);if(SC.enableTilt(!1),!e){wC.notice(`Neigungssteuerung ist in diesem Browser nicht erlaubt.`,{ok:()=>vE()});return}}X.settings[t]=r,t===`sound`&&Z.mute(!r),t===`music`&&Z.setMusic(r),t===`vibration`&&r&&SC.buzz(60,.7),gC(),t===`quality`&&(X.settings.autoDrop=0,gC(),ww(),tT()),vE()},reset:()=>wC.confirm(`Spielstand wirklich löschen?`,{yes:()=>{X=on(),X.settings.autoGas=!0,gC(),vE()},no:()=>vE()})})}function yE(){if(Q.online){eD();return}let e=Q.result,t=fn(X,{trackId:Q.trackDef.id,place:e.place,bikeDamage:e.bikeDamage,busted:e.busted,fine:e.fine,knockouts:e.knockouts}),n=Q.player;if(n.finished&&!e.busted&&!e.wrecked){let e=function(e,t,n,r){e.best||(e.best={});let i=bn(t,n),a=e.best[i];return a&&a<=r?{record:!1,prev:a}:(e.best[i]=Math.round(r*100)/100,{record:!0,prev:a||null})}(X,Q.trackDef.id,Q.level,n.finishTime);e.record?(t.record={time:n.finishTime,prev:e.prev},function(e){if(mw&&mw.race===e)try{localStorage.setItem(vw(e.trackDef.id,e.level),JSON.stringify({hz:hw,t:e.player.finishTime,bike:e.player.bike.id,d:mw.d}))}catch{}}(Q)):t.best=e.prev}let r={kos:[],koedBy:[],met:Q.riders.filter(e=>!e.isPlayer).map(e=>e.name)};for(let e of dw&&dw.race===Q?dw.events:[]){if(e.type!==`ko`)continue;let t=Q.byId(e.a),n=Q.byId(e.b);t&&n&&!t.isCop&&!n.isCop&&(t.isPlayer?r.kos.push(n.name):n.isPlayer&&r.koedBy.push(t.name))}xn(X,r);let i=Q.riders.find(e=>e.nemesis);r.kos.length?t.grudge=`${r.kos[r.kos.length-1]} wird sich das merken …`:i&&r.koedBy.includes(i.name)&&(t.grudge=`${i.name} hat sich gerächt.`),gC(),gC(),sw=`result`,SC.setEnabled(!1),CC.show(!1),EC.classList.remove(`on`),Z.silenceEngines(),t.prize&&setTimeout(()=>Z.sfx(`cash`),400);let a={continue:()=>{dE(),cT(),gE()},again:()=>{dE(),nT(xw)},replay:()=>{dE(),xE(()=>wC.results(Q,e,t,X,a,bE()))}};wC.results(Q,e,t,X,a,bE())}function bE(){return!!(dw&&dw.race===Q&&dw.frames.length>20&&!Q.online)}function xE(e){bE()&&((fw=new CS(dw)).done?fw=null:(pw=e,sw=`replay`,wC.hide(),CC.show(!1),Z.silenceEngines(),ew.classList.add(`on`),SE()))}function SE(){xC.replayCut();let e=fw.clip,t=e&&e.event,n=e=>(Q.byId(e)||{}).name||`?`,r=`Zieleinlauf`;t&&t.type===`ko`?r=`K.O.! ${n(t.a)} erwischt ${n(t.b)}`:t&&t.type===`crash`?r=`Sturz: ${n(t.b)}`:t&&t.type===`hit`?r=`${n(t.a)} gegen ${n(t.b)}`:t&&t.type===`finish`&&(r=`Zieleinlauf – Platz ${t.place}`),ew.querySelector(`.rp-title`).textContent=`${fw.i+1}/${fw.clips.length} · ${r}`}function CE(e){let t=fw.i;if(!fw.step(e))wE();else{fw.i!==t&&SE();for(let e of fw.happened||[]){let t=Q.byId(e.b);t&&((e.type===`ko`||e.type===`hit`)&&(xC.puff(`hit`,Q,t),Z.hit(e.weapon,{kick:e.kick,ko:e.type===`ko`})),e.type===`crash`&&(xC.puff(`crash`,Q,t),Z.sfx(`crash`)))}ew.classList.toggle(`slow`,fw.rate<.6),xC.sync(Q,e*fw.rate,`replay`,fw.focus)}}function wE(){fw&&(fw.restore(),fw=null,ew.classList.remove(`on`,`slow`),xC.replayEnd(),sw=`result`,pw&&pw())}var TE=0,EE=null;function eD(){TE=Q.riders.filter(e=>e.finished).length,sw=`result`,SC.setEnabled(!1),CC.show(!1),EC.classList.remove(`on`),Z.silenceEngines();let e=Q.riders.filter(e=>e.human&&!e.finished&&e!==Q.player);EE&&!EE.finished&&e.includes(EE)||(EE=e[0]||null),wC.onlineResults(Q,$&&$.role===`host`,{lobby:()=>{dE(),$.link.broadcast({t:`back`}),iE(),xT()},again:()=>{dE(),$&&$.role===`host`&&TT()},leave:()=>{dE(),aE()},watch:()=>{dE();let e=Q.riders.filter(e=>!e.finished&&e!==Q.player);EE=e.length?e[(e.indexOf(EE)+1)%e.length]:null,eD()}},EE)}function tD(e){return e&&Math.abs(e.s-Q.player.s)<45}function nD(){let e=Q.player;for(let t of Q.drainEvents())switch(t.type){case`count`:t.n>0&&(CC.message(String(t.n),`big count`,.9),Z.sfx(`count`));break;case`go`:if(CC.message(`LOS!`,`big go`,1),Z.sfx(`go`),SC.setEnabled(!0),_w=!1,X.stats.races<3&&!Q.online){let e=hC.touch,t=[[2.2,e?`👊 Gegner neben dir? Die 👊-Tasten schlagen – das Zeichen 👊 zeigt, wen du triffst.`:`👊 Gegner neben dir? ← / → schlagen, ↑ / ↓ treten. 👊 über einem Gegner = in Reichweite.`],[8.5,e?`⚡ Nitro: ⚡-Taste halten. Füllt sich von selbst, durch Treffer, K.O.s und blaue Kanister.`:`⚡ Nitro: Shift halten. Füllt sich von selbst, durch Treffer, K.O.s und blaue Kanister.`]];for(let[e,n]of t)setTimeout(()=>{sw===`race`&&CC.message(n,`hint`,4.5)},e*1e3)}break;case`swing`:tD(t.rider)&&Z.sfx(`swing`);break;case`miss`:t.target===e&&Math.random()<.3&&CC.bubble(t.attacker,`Daneben!`,1);break;case`kickSwing`:tD(t.rider)&&Z.sfx(`kickSwing`);break;case`hit`:tD(t.target)&&(Z.hit(t.weapon,{kick:!!t.kick}),xC.puff(`hit`,Q,t.target)),t.target===e&&(xC.shake(t.kick?.9:w[t.weapon]?.heavy?1:.7),CC.el.classList.add(`hurt`),setTimeout(()=>CC.el.classList.remove(`hurt`),180),SC.buzz(40,.8)),t.attacker===e&&SC.buzz(18,.4),t.target===e&&(t.knockedOut||Math.random()<.12)&&uE(t.attacker),t.attacker===e&&t.kick&&!t.knockedOut&&t.target.state===`crash`&&CC.message(`Abgedrängt! ${t.target.name}`,`ko`,1.3),t.attacker===e&&t.knockedOut&&(CC.message(`K.O.! ${t.target.name}`,`ko`,1.4),Z.sfx(`knockout`)),t.attacker===e&&t.weaponTaken&&setTimeout(()=>CC.message(`${D[t.weaponTaken]||``} ${E[t.weaponTaken]} ${t.recovered?`zurückgeholt`:`erbeutet`}!`,`loot`,1.6),t.knockedOut?700:0),t.target===e&&t.stolen?(CC.message(`${t.attacker.name} klaut deine Waffe!`,`bad`,1.8),CC.bubble(t.attacker,`Meins! 😏`,2)):t.target===e&&t.weaponTaken&&CC.message(`${E[t.weaponTaken]} verloren!`,`bad`,1.4);break;case`crash`:tD(t.rider)&&(Z.sfx(`crash`),xC.puff(`crash`,Q,t.rider)),t.rider===e&&(xC.shake(1.2),Q.result||CC.message(`STURZ!`,`bad`,1.4),SC.buzz(160,1));break;case`remount`:Q.result||CC.message(`Weiter geht’s!`,``,.9);break;case`nearMiss`:t.rider===e&&(Z.sfx(`nearMiss`),SC.buzz(25,.5),CC.message(t.oncoming?`Knapp! +⚡⚡`:`Knapp! +⚡`,`loot`,.9));break;case`land`:tD(t.rider)&&xC.puff(`land`,Q,t.rider),t.rider===e&&(Z.sfx(`land`),xC.shake(Math.min(.9,.15+t.impact*.05)),SC.buzz(35,.6));break;case`ram`:tD(t.target)&&(Z.sfx(`ram`),xC.puff(`spark`,Q,t.target)),t.target===e&&(xC.shake(.8),SC.buzz(60,.9),CC.message(`${t.attacker.name} rammt dich!`,`bad`,1.1));break;case`arrest`:Z.sfx(`arrest`);break;case`escaped`:Q.result||CC.message(`Entkommen!`,`go`,1.3);break;case`horn`:Z.sfx(`horn`);break;case`siren`:Z.siren(t.on&&sw===`race`);break;case`cop`:CC.message(`🚨 Polizei!`,`bad`,1.6);break;case`roadblock`:t.s-e.s<900&&(CC.message(`🚧 Straßensperre voraus!`,`bad`,2),Z.sfx(`roadblock`));break;case`pickup`:t.rider===e&&(Z.sfx(`pickup`),SC.buzz(20,.4),CC.message(t.kind===`nitro`?`⚡ Nitro!`:`${D[t.kind]||``} ${E[t.kind]}!`,`loot`,1.2));break;case`scrape`:Sw.scrape<=0&&(Z.sfx(`scrape`),xC.puff(`spark`,Q,t.rider),Sw.scrape=.15);break;case`bump`:Sw.bump<=0&&(Z.sfx(`bump`),Sw.bump=.25);break;case`finish`:t.rider===e&&(CC.message(`ZIEL! Platz ${t.place}`,t.place<=3?`go big`:`big`,3),Z.sfx(`finish`));break;case`busted`:CC.message(`VERHAFTET!`,`bad big`,3),Z.sfx(`busted`);break;case`wrecked`:CC.message(`TOTALSCHADEN!`,`bad big`,3),Z.sfx(`busted`);break;case`result`:uw=3.2,SC.setEnabled(!1)}}var rD=performance.now(),iD=!1;function aD(e){requestAnimationFrame(aD);let t=Math.min(.05,Math.max(0,(e-rD)/1e3));if(rD=e,TC.update(t,sw!==`race`&&sw!==`replay`),!Q)return;let n=iD;iD=hC.touch&&window.innerHeight>window.innerWidth*1.05,tw.classList.toggle(`on`,iD&&(sw===`race`||sw===`paused`)),iD&&!n&&sw===`race`&&!Q.online&&iT();for(let e of SC.actions())e===`pause`&&(sw===`race`?iT():sw===`paused`&&oT()),e===`camera`&&(sw===`race`||sw===`paused`)&&sT(),e===`mute`&&(X.settings.sound=!X.settings.sound,Z.mute(!X.settings.sound),gC()),e.startsWith(`emote`)&&sw===`race`&&Q.online&&cE(e.slice(5)-1);if(sw===`replay`){CE(t),xC.render(t);return}sD||oD(t),CC.updateBubbles(t,e=>xC.project(e));{let e=Q.player,t=sw===`race`&&!cw&&e.state===`ride`&&Q.countdown<=0?I(e,1,Q.police.length?[...Q.riders,...Q.police]:Q.riders):null;CC.updateAim(t&&{rider:t.target,side:t.side},e=>xC.project(e));let n=e.nitro||0;n-gw>.08&&(CC.el.querySelector(`.bar.nitro`).classList.remove(`gain`),CC.el.offsetWidth,CC.el.querySelector(`.bar.nitro`).classList.add(`gain`)),sw===`race`&&n>.98&&!_w&&!e.boost&&X.stats.races<5&&(_w=!0,CC.message(`⚡ Nitro voll – ${hC.touch?`⚡-Taste`:`Shift`} halten!`,`loot`,1.8)),gw=n}let r=sw===`result`&&Q.online&&EE?EE:null;xC.sync(Q,sw===`paused`?0:t,cw||r?`chase`:X.settings.view,r),xC.render(t)}function oD(e,t=4){Sw.bump-=e,Sw.scrape-=e;let n=Q.online&&$&&$.inRace;if(sw===`race`||sw===`result`&&n||(sw===`menu`||sw===`result`||sw===`lobby`)&&cw){lw+=e;let r=0;for(;lw>=fC&&r<t;){let e=cw?ft(Q.player,Q,fC):SC.state(fC);Q.step(fC,e),lw-=fC,r++}if(r===t&&(lw=0),!cw&&dw&&dw.race===Q&&(sw===`race`||sw===`result`)&&dw.capture(),!cw&&sw===`race`&&!Q.online&&yw(),!cw&&sw===`race`&&eT(e),n&&rE(e),cw)Q.drainEvents(),(Q.player.finished||Q.time>150)&&tT();else if(sw===`result`)Q.drainEvents(),Q.riders.filter(e=>e.finished).length!==TE&&eD();else{nD(),CC.update(Q,e);let t=Q.player;t.boost&&!Ew&&(Z.sfx(`nitro`),xC.shake(.4),SC.buzz(30,.5)),Ew=t.boost,SC.setNitro(t.nitro||0,t.boost),Z.update(Q,e),uw>0&&(uw-=e)<=0&&yE()}}}var sD=null,cD=0;function lD(){if(!sD&&Q&&Q.online){try{sD=new Worker(URL.createObjectURL(new Blob([`setInterval(() => postMessage(0), 33);`],{type:`text/javascript`})))}catch{sD=null;return}cD=performance.now(),sD.onmessage=()=>{let e=performance.now(),t=Math.min(.25,(e-cD)/1e3);cD=e,Q&&Q.online&&$&&$.inRace&&oD(t,16)}}}window.addEventListener(`resize`,()=>{xC.resize(),CC.resize()}),document.addEventListener(`visibilitychange`,()=>{document.hidden?(Q?.online?$&&$.inRace&&lD():iT(),Z.suspend()):(sD&&(sD.terminate(),sD=null,rD=performance.now()),sw===`race`&&Z.resume())}),window.addEventListener(`pagehide`,gC);var uD=()=>{Z.unlock(),(sw===`menu`||sw===`lobby`)&&Z.music(`menu`)};window.addEventListener(`pointerdown`,uD,{passive:!0}),window.addEventListener(`keydown`,uD),document.addEventListener(`gesturestart`,e=>e.preventDefault()),document.addEventListener(`dblclick`,e=>e.preventDefault(),{passive:!1});var dD=document.getElementById(`boot`),fD=dD.querySelector(`.boot-bar i`);fD.classList.add(`det`),lT.code?pT():fE(),tT(e=>{fD.style.width=Math.round(e*100)+`%`}).finally(()=>{dD.classList.add(`done`),setTimeout(()=>dD.remove(),600)}),window.__game={get race(){return Q},get mode(){return sw},get gfx(){return xC},get net(){return $},startRace:nT,device:hC},requestAnimationFrame(aD);export{rC as n,iC as r,nC as t};