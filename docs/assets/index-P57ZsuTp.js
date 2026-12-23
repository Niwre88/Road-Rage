(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();function e(e){let t=e>>>0;return function(){t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}}var t=(e,t,n)=>t+(n-t)*e(),n=(e,t)=>t[Math.floor(e()*t.length)],r=[{id:`falke`,name:`Falke 250`,price:0,topSpeed:50,accel:7,handling:1,durability:100,color:0xd8342c,accent:0xf2f2f2,cls:`Einsteiger`},{id:`viper`,name:`Viper 400`,price:2500,topSpeed:56,accel:7.8,handling:1.06,durability:110,color:2792776,accent:1118481,cls:`Einsteiger`},{id:`nomad`,name:`Nomad 600`,price:6e3,topSpeed:61,accel:8.6,handling:1,durability:135,color:2777801,accent:0xffffff,cls:`Sport`},{id:`blitz`,name:`Blitz 750`,price:12e3,topSpeed:67,accel:9.5,handling:1.12,durability:120,color:0xf2b705,accent:1118481,cls:`Sport`},{id:`titan`,name:`Titan 1000`,price:22e3,topSpeed:73,accel:10.4,handling:1.02,durability:155,color:9117649,accent:0xffd23f,cls:`Superbike`},{id:`phantom`,name:`Phantom R`,price:4e4,topSpeed:80,accel:11.5,handling:1.15,durability:145,color:1776415,accent:0xff4d2e,cls:`Superbike`}],i=e=>r.find(t=>t.id===e)||r[0],a=[{id:`gruenland`,name:`Grünland-Tour`,theme:`meadow`,seed:1101,curviness:1,hilliness:1,rails:.3,waterSide:0,desc:`Sanfte Hügel, Weiden und Dörfer.`},{id:`kueste`,name:`Küstenstraße`,theme:`coast`,seed:2207,curviness:1.2,hilliness:.6,rails:.5,waterSide:-1,desc:`Meer, Klippen und enge Kurven.`},{id:`canyon`,name:`Roter Canyon`,theme:`desert`,seed:3313,curviness:.8,hilliness:1.4,rails:.2,waterSide:0,desc:`Lange Geraden durch die Wüste.`},{id:`waldpass`,name:`Waldpass`,theme:`forest`,seed:4421,curviness:1.35,hilliness:1.6,rails:.6,waterSide:0,desc:`Steile Bergstraße zwischen Tannen.`},{id:`abendroute`,name:`Abendroute`,theme:`dusk`,seed:5531,curviness:1.1,hilliness:1,rails:.25,waterSide:0,desc:`Felder im Sonnenuntergang.`},{id:`stadtring`,name:`Stadtring`,theme:`city`,seed:6607,curviness:.95,hilliness:.35,rails:.45,waterSide:0,desc:`Hochhäuser, Laternen und harte Ecken.`},{id:`schneepass`,name:`Schneepass`,theme:`snow`,seed:7717,curviness:1.3,hilliness:1.7,rails:.75,waterSide:0,grip:.88,desc:`Verschneite Serpentinen – rutschig!`},{id:`autobahn`,name:`Autobahn`,theme:`autobahn`,seed:8803,curviness:.55,hilliness:.45,rails:1,waterSide:0,traffic:2.2,desc:`Vollgas zwischen Lastern und Pendlern.`}],o=e=>a.find(t=>t.id===e)||a[0],s=e=>3200+700*(Math.min(Math.max(e,1),5)-1),c=[{name:`Kralle`,color:0xe63946,skill:.75,aggression:.9,weapon:.6,style:`thief`},{name:`Rocco`,color:0xffb703,skill:.65,aggression:.7,weapon:.4,style:`brawler`},{name:`Mara`,color:9358054,skill:.85,aggression:.35,weapon:.1,style:`runner`},{name:`Dusty`,color:0xbc6c25,skill:.55,aggression:.6,weapon:.3,style:`kicker`},{name:`Vex`,color:7473591,skill:.9,aggression:.55,weapon:.3,style:`blocker`},{name:`Bruno`,color:6986062,skill:.5,aggression:.95,weapon:.8,style:`brawler`},{name:`Lena`,color:0xff70a6,skill:.8,aggression:.45,weapon:.2,style:`runner`},{name:`Tank`,color:4804695,skill:.45,aggression:1,weapon:.9,style:`rammer`},{name:`Silva`,color:0xadb5bd,skill:.7,aggression:.5,weapon:.2,style:`blocker`},{name:`Jojo`,color:448160,skill:.6,aggression:.4,weapon:.1,style:`runner`},{name:`Grizzly`,color:5779214,skill:.62,aggression:.85,weapon:.7,style:`rammer`},{name:`Nico`,color:46296,skill:.72,aggression:.6,weapon:.3,style:`kicker`},{name:`Raven`,color:2172201,skill:.88,aggression:.7,weapon:.5,style:`thief`},{name:`Sputnik`,color:0xf77f00,skill:.58,aggression:.5,weapon:.2,style:`brawler`}],l=40,u=2.4;function d(e,t){let n=[],r=3;return e.forEach((i,a)=>{let o=a===e.length-1;if(!(a>0&&!i.curve&&i.len>=140&&Math.abs(i.hill)/(i.len-80)<.045)||!(o||r>1&&t()<.7)){n.push(i);return}r--;let s=i.len-80,c=o?40:s/2;n.push({len:c,curve:0,hill:i.hill*c/s}),n.push({len:l,curve:0,hill:u},{len:l,curve:0,hill:-2.4}),n.push({len:s-c,curve:0,hill:i.hill*(s-c)/s})}),n}var f=1.25;function p(n,r){let i=e(n.seed*31+r*977),a=s(r),o=[{len:160,curve:0,hill:0}],c=160,l=0,u=0;for(;c<a-260-120;){let e=a-260-c,s,d=0,p=0;if(i()<.38)s=t(i,90,260);else{s=t(i,140,420);let e=t(i,.0025,.0105)*n.curviness*(r>=3?1.12:1),a=i()<.5?-1:1;l>.6?a=-1:l<-.6&&(a=1),d=e*a}if(s=Math.min(s,e),d){let e=Math.max(.15,f-l*Math.sign(d)),t=Math.abs(d)*s*.82;t>e&&(d*=e/t)}i()<.65&&(p=t(i,-1,1)*n.hilliness*s*.07,u+p>70&&(p=-Math.abs(p)),u+p<-30&&(p=Math.abs(p))),o.push({len:s,curve:d,hill:p}),l+=d*s*.82,u+=p,c+=s}return o.push({len:a-c,curve:0,hill:0}),d(o,e(n.seed*17+r*311))}var m={clear:{id:`clear`,name:`Sonne`,icon:`☀️`,grip:1},rain:{id:`rain`,name:`Regen`,icon:`🌧️`,grip:.8,wet:!0},fog:{id:`fog`,name:`Nebel`,icon:`🌫️`,grip:.95},night:{id:`night`,name:`Nacht`,icon:`🌙`,grip:1,night:!0},storm:{id:`storm`,name:`Gewitter`,icon:`⛈️`,grip:.76,wet:!0,night:!0,lightning:!0}},h=Object.keys(m),g=e=>m[e]||m.clear;function _(t,n,r=1,i=1){if(t&&t!==`random`&&m[t])return t;let a=e((r^7857313)>>>0),o=n?.theme,s={clear:52,rain:14,fog:9,night:17,storm:4+Math.min(6,i)};o===`forest`&&(s.fog+=18,s.rain+=6),o===`desert`&&(s.rain=3,s.storm=2,s.fog=2,s.night+=8),o===`dusk`&&(s.night+=14),o===`coast`&&(s.fog+=6,s.rain+=4),o===`snow`&&(s.fog+=10,s.rain=0,s.storm=0,s.night+=4),o===`city`&&(s.night+=20,s.rain+=6);let c=0;for(let e in s)c+=s[e];let l=a()*c;for(let e in s)if((l-=s[e])<0)return e;return`clear`}var v=e=>e*e*(3-2*e),y=(e,t,n)=>v(Math.min(1,Math.max(0,(n-e)/(t-e))));function b({segments:e,halfWidth:t=7.5,step:n=2}={}){let r=e.reduce((e,t)=>e+t.len,0),i=Math.ceil(r/n)+1,a=new Float64Array(i),o=new Float64Array(i),s=new Float64Array(i),c=new Float64Array(i),l=new Float64Array(i),u=new Float64Array(i),d=0,f=0,p=0,m=new Float64Array(i);for(let t=0;t<i;t++){let i=Math.min(t*n,r);for(;d<e.length-1&&i>f+e[d].len;)p+=e[d].hill||0,f+=e[d].len,d++;let a=e[d],o=a.len>0?(i-f)/a.len:0,s=y(0,.18,o)*(1-y(.82,1,o));l[t]=(a.curve||0)*s,m[t]=p+(a.hill||0)*v(Math.min(1,Math.max(0,o)))}let h=0,g=0,_=0;for(let e=0;e<i;e++){if(e>0){let t=Math.min(e*n,r)-Math.min((e-1)*n,r),i=h+l[e-1]*t*.5;g+=Math.sin(i)*t,_-=Math.cos(i)*t,h+=(l[e-1]+l[e])*.5*t}a[e]=g,s[e]=_,o[e]=m[e],c[e]=h}for(let e=0;e<i;e++){let t=Math.max(0,e-1),r=Math.min(i-1,e+1);u[e]=Math.atan2(o[r]-o[t],(r-t)*n||1)}let b={x:0,y:0,z:0,heading:0,pitch:0,curve:0};function x(e,t=b){let d=Math.min(Math.max(e,0),r)/n,f=Math.min(Math.floor(d),i-2),p=d-f;return t.x=a[f]+(a[f+1]-a[f])*p,t.y=o[f]+(o[f+1]-o[f])*p,t.z=s[f]+(s[f+1]-s[f])*p,t.heading=c[f]+(c[f+1]-c[f])*p,t.pitch=u[f]+(u[f+1]-u[f])*p,t.curve=l[f]+(l[f+1]-l[f])*p,t}let S={x:0,y:0,z:0,heading:0,pitch:0,curve:0};return{length:r,halfWidth:t,step:n,count:i,segments:e,sample:x,toWorld:function(e,t,n={}){return x(e,S),n.x=S.x+Math.cos(S.heading)*t,n.y=S.y,n.z=S.z+Math.sin(S.heading)*t,n},heightAt:e=>x(e,S).y}}var x=2.8,S=2.2,C=.4,w={none:{name:`Faust`,reach:2.4,damage:[9,14],cooldown:.5,heavy:!1},club:{name:`Knüppel`,reach:2.9,damage:[18,26],cooldown:.62,heavy:!1},chain:{name:`Kette`,reach:3.2,damage:[16,23],cooldown:.6,heavy:!1},bat:{name:`Baseballschläger`,reach:3.1,damage:[21,30],cooldown:.7,heavy:!0},pipe:{name:`Eisenrohr`,reach:3,damage:[24,33],cooldown:.78,heavy:!0},crowbar:{name:`Brecheisen`,reach:2.8,damage:[22,31],cooldown:.72,heavy:!0},baton:{name:`Schlagstock`,reach:2.8,damage:[17,24],cooldown:.58,heavy:!1}},T=[`club`,`chain`,`bat`,`pipe`,`crowbar`],E=Object.fromEntries(Object.entries(w).map(([e,t])=>[e,t.name])),D={club:`🏏`,chain:`⛓`,bat:`⚾`,pipe:`🔧`,crowbar:`🪝`,baton:`🚔`},O={reach:2,damage:[5,9],push:6.5,balanceLoss:.18,cooldown:1},k={hit:.16,ko:.45,kick:.12,pickup:.5},A=(e,t)=>{e.nitro=Math.min(1,(e.nitro||0)+t)},j=e=>w[e.weapon]||w.none,M=e=>j(e).cooldown,N=e=>!!(e.isPlayer||e.human),P={ds:3.6,extra:.9,min:.3};function F(e,t,n,r=N(e)){let i=j(e).reach+(r?P.extra:0),a=r?P.ds:2.2,o=r?P.min:.5,s=null,c=1/0;for(let r of n){if(r===e||r.state!==`ride`||r.safeT>0)continue;let n=Math.abs(r.s-e.s);if(n>=a)continue;let l=(r.x-e.x)*t;if(l<o||l>i)continue;let u=n+Math.abs(l-1.3);u<c&&(c=u,s=r)}return s}function I(e,t,n){let r=F(e,t,n);if(r)return{target:r,side:t};if(!N(e))return null;let i=F(e,-t,n);return i?{target:i,side:-t}:null}function ee(e,t,n,r=Math.random,i={}){let a=I(e,t,n);if(!a)return null;let o=a.target;if(t=a.side,!N(e)&&N(o)&&r()<(i.dodge||0))return{target:o,miss:!0,side:t};let[s,c]=j(e).damage,l=o.punchT>0&&!!o.weapon,u=Math.round((s+(c-s)*r())*(e.isPlayer?1.3:1));o.health=Math.max(0,o.health-u),o.lastHitT=0,o.hitFlash=.3,o.vx+=t*2.6,o.wobble=Math.min(1,o.wobble+.6);let d=!1,f=null,p=!1,m=!1;o.health<=0&&(d=!0,re(o,`knockout`,t),e.knockouts++);let h=l&&(N(e)||!N(o))&&(N(e)||!e.weapon);return o.weapon&&(d||h&&r()<.45)?(f=o.weapon,e.weapon=o.weapon,o.weapon=null):o.weapon&&!e.weapon&&N(e)&&o.stolenFrom===e.id?m=!0:e.style===`thief`&&!e.hasStolen&&!e.weapon&&N(o)&&o.weapon&&r()<C&&(p=e.hasStolen=!0,e.stolenFrom=o.id),(p||m)&&(f=e.weapon=o.weapon,o.weapon=null),o.stolenFrom!==void 0&&!o.weapon&&(o.stolenFrom=void 0),A(e,d?k.ko:k.hit),{target:o,damage:u,knockedOut:d,weaponTaken:f,weapon:e.weapon,side:t,stolen:p,recovered:m}}function te(e,t,n,r=N(e)){let i=O.reach+(r?.7:0),a=r?3:2,o=null,s=1/0;for(let r of n){if(r===e||r.state!==`ride`||r.safeT>0)continue;let n=Math.abs(r.s-e.s);if(n>=a)continue;let c=(r.x-e.x)*t;if(c<.3||c>i)continue;let l=n+Math.abs(c-1.1);l<s&&(s=l,o=r)}return o}function ne(e,t,n,r=Math.random,i={}){let a=te(e,t,n);if(!a&&N(e)&&(a=te(e,-t,n))&&(t=-t),!a)return null;if(!N(e)&&N(a)&&r()<(i.dodge||0))return{target:a,miss:!0,side:t,kick:!0};let[o,s]=O.damage,c=Math.round(o+(s-o)*r());a.health=Math.max(0,a.health-c),a.lastHitT=0,a.hitFlash=.25,a.vx+=t*O.push,a.wobble=Math.min(1,a.wobble+.9);let l=!1;return a.health<=0?(l=!0,e.knockouts++,re(a,`knockout`,t)):a.speed>15&&r()<O.balanceLoss&&re(a,`kick`,t),A(e,l?k.ko:k.kick),{target:a,damage:c,knockedOut:l,weaponTaken:null,weapon:null,kick:!0,crashed:a.state===`crash`,side:t}}function re(e,t,n=0){e.state!==`crash`&&(e.state=`crash`,e.crashT=0,e.crashCause=t,e.crashSide=n||(e.vx>=0?1:-1),e.crashSpeed=e.speed,e.crashX=e.x,e.punchT=0,e.punchSide=0,e.punchWind=0,e.kickT=0,e.kickSide=0,e.kickWind=0,e.boost=!1,e.slide=0,e.draft=0,e.safeT=0)}function L(e,t,n){return e.state===`crash`&&(e.crashT+=n,e.air=Math.max(0,(e.air||0)-5*n),e.y=null,e.speed=Math.max(0,e.speed-20*n),e.s+=e.speed*n,e.x+=e.crashSide*Math.min(e.speed,8)*.25*n,e.lean=Math.min(1.5,e.lean+n*4),e.crashT>=2.8&&(e.state=e.finished?`finished`:`ride`,e.speed=0,e.vx=0,e.lean=0,e.x=Math.max(-(t.halfWidth-1),Math.min(t.halfWidth-1,e.x)),e.bikeDamage=Math.min(100,e.bikeDamage+(e.crashCause===`car`?18:12)),e.health=Math.max(e.health,70),e.air=0,e.safeT=S,!0))}var ie=.12,ae=.38,oe=.16,se=.46,ce=.42,le=.025,ue=1.22,de=.5,fe=23,pe=.35,me=.09,he=2.2,ge=9.81,_e=.12,ve=[0,.16,.31,.47,.63,.8];function ye({id:e,name:t,bike:n,s:r=0,x:i=0,isPlayer:a=!1,color:o=0xffffff,ai:s=null}){return{id:e,name:t,bike:n,s:r,x:i,isPlayer:a,color:o,ai:s,speed:0,vx:0,lean:0,yaw:0,health:100,maxHealth:100,lastHitT:99,state:`ride`,crashT:0,crashCause:null,weapon:null,punchT:0,punchSide:0,punchCooldown:0,punchWind:0,punchReady:!1,kickT:0,kickSide:0,kickCooldown:0,kickWind:0,kickReady:!1,nitro:.5,boost:!1,grip:1,bikeDamage:0,offroad:!1,finished:!1,finishTime:0,place:0,knockouts:0,throttle:0,brake:0,steer:0,gear:1,rpm:0,hitFlash:0,wobble:0,slide:0,draft:0,safeT:0,cornerHelp:1,style:null,air:0,airT:0,landed:null,y:null,vy:0}}function be(e){return e.bike.topSpeed*(1-Math.min(100,e.bikeDamage)*.0015)*(e.speedFactor||1)*(e.boost?ue:1)*(1+me*(e.draft||0))*(e.tune?1+e.tune.engine*.04:1)}function R(e,t){let n=Math.abs(t);if(n<1e-5)return 1/0;let r=e.tune?e.tune.tyres:0;return Math.sqrt(fe*(e.cornerHelp||1)*e.bike.handling*(e.grip??1)*(1+r*.05)/n)}var xe={speed:1/0,corner:1/0,dir:0,dist:0};function Se(e,t,n,r=1){xe.speed=xe.corner=1/0,xe.dir=0,xe.dist=0;let i=Math.min(420,e.speed*e.speed/(2*n)+12);for(let a=0;a<=i;a+=8){let i=t.sample(e.s+a,we).curve,o=R(e,i)*r;if(o===1/0)continue;let s=Math.sqrt(o*o+2*n*a);s<xe.speed&&(xe.speed=s,xe.corner=o,xe.dir=Math.sign(i),xe.dist=a)}return xe}function Ce(e,t){let n=Math.max(0,Math.min(1,e/t)),r=1;for(let e=1;e<ve.length;e++)n>=ve[e]&&(r=e+1);return r}function z(e,t){let n=Math.max(0,Math.min(1,e/t)),r=Ce(e,t),i=ve[r-1],a=r<6?ve[r]:1,o=(n-i)/Math.max(1e-6,a-i);return Math.max(0,Math.min(1,.3+.7*o))}var we={x:0,y:0,z:0,heading:0,pitch:0,curve:0};function Te(e,t,n,r){if(e.throttle=t.throttle,e.brake=t.brake,e.steer=t.steer,e.punchReady=!1,e.punchStarted=!1,e.kickReady=!1,e.kickStarted=!1,e.lastHitT+=r,e.hitFlash=Math.max(0,e.hitFlash-r),e.safeT=Math.max(0,e.safeT-r),e.landed=null,e.state!==`ride`&&e.state!==`finished`)return;n.sample(e.s,we),e.boost=!!t.nitro&&e.nitro>.02&&e.state===`ride`&&!e.offroad,e.boost?e.nitro=Math.max(0,e.nitro-ce*r):e.state===`ride`&&(e.nitro=Math.min(1,e.nitro+le*r));let i=be(e),a=e.tune||{engine:0,brakes:0,tyres:0},o=(e.grip??1)*(1+a.tyres*.04),s=e.air>_e,c=n.halfWidth+1;e.offroad=Math.abs(e.x)>c;let l=0,u=e.speed/i;if(t.throttle>0&&!s&&(l+=e.bike.accel*(1+a.engine*.05)*t.throttle*Math.max(0,1-u*u*u*u)*(u<.12?1.25:1)),e.boost&&!s&&(l+=+e.bike.accel),s||(l+=he*e.draft*t.throttle),l-=.3+e.speed*.008,s||(l-=ge*Math.sin(we.pitch)*.55),l-=5*e.slide,t.brake>0&&!s&&(l-=14*t.brake*(1+a.brakes*.08)*Math.min(1,.55+o*.45)),e.speed=e.speed-i>0?Math.max(i,e.speed+Math.min(l,-9)*r):Math.min(i,e.speed+l*r),e.offroad){let t=.45*i;e.speed>t&&(e.speed=Math.max(t,e.speed-16*r)),e.wobble=Math.min(1,e.wobble+r*3)}else e.wobble=Math.max(0,e.wobble-r*2);e.speed=Math.max(0,e.speed);let d=(2.6+e.speed*.085)*e.bike.handling*(1+a.tyres*.03)*Math.min(1,e.speed/6)*(.7+.3*Math.min(1,o)),f=t.steer*d,p=7,m=(e.speed/R(e,we.curve))**2;e.slide=s?0:Math.max(0,Math.min(1,(m-1)/pe)),f*we.curve>0&&(f*=1-.9*e.slide),s&&(f*=.2,p=.8),e.vx+=(f-e.vx)*Math.min(1,p*r*Math.min(1,o)),e.vx-=we.curve*e.speed*e.speed*de*r,e.x+=e.vx*r;let h=n.halfWidth+9;e.x>h&&(e.x=h,e.vx=Math.min(0,e.vx)),e.x<-h&&(e.x=-h,e.vx=Math.max(0,e.vx)),e.s+=e.speed*r,Ee(e,n,r);let g=Math.atan2(e.speed*e.speed*we.curve,9.81)+e.vx*.045;e.lean+=(Math.max(-.75,Math.min(.75,g))-e.lean)*Math.min(1,6*r),e.yaw=Math.atan2(e.vx,Math.max(4,e.speed)),e.gear=Ce(e.speed,i),e.rpm=z(e.speed,i),e.lastHitT>3&&e.health<e.maxHealth&&(e.health=Math.min(e.maxHealth,e.health+2.5*r)),e.punchCooldown=Math.max(0,e.punchCooldown-r),e.punchT>0?(e.punchT=Math.max(0,e.punchT-r),e.punchWind>0&&(e.punchWind-=r,e.punchWind<=0&&(e.punchReady=!0)),e.punchT===0&&(e.punchSide=0)):t.punch&&e.punchCooldown<=0&&e.state===`ride`&&e.kickT<=0&&(e.punchSide=t.punch>0?1:-1,e.punchT=ae,e.punchWind=ie,e.punchStarted=!0,e.punchCooldown=M(e),e.safeT=0),e.kickCooldown=Math.max(0,e.kickCooldown-r),e.kickT>0?(e.kickT=Math.max(0,e.kickT-r),e.kickWind>0&&(e.kickWind-=r,e.kickWind<=0&&(e.kickReady=!0)),e.kickT===0&&(e.kickSide=0)):t.kick&&e.kickCooldown<=0&&e.state===`ride`&&e.punchT<=0&&(e.kickSide=t.kick>0?1:-1,e.kickT=se,e.kickWind=oe,e.kickStarted=!0,e.kickCooldown=O.cooldown,e.safeT=0,e.speed*=.99)}function Ee(e,t,n){t.sample(e.s,we);let r=e.speed*Math.sin(we.pitch);(e.y===null||Math.abs(e.s-e.airS)>e.speed*n*2+1)&&(e.y=we.y,e.vy=r,e.air=0,e.airT=0),e.airS=e.s;let i=ge+30*Math.max(0,e.air-.6);e.y+=e.vy*n-.5*i*n*n,e.vy-=i*n,e.air=e.y-we.y,e.air>1e-4?e.airT+=n:(e.airT>.2&&(e.landed={airT:e.airT,impact:Math.max(0,r-e.vy)},e.wobble=Math.min(1,e.wobble+e.landed.impact*.08)),e.y=we.y,e.vy=r,e.air=0,e.airT=0)}var et={oncoming:[-5.6,-1.9],same:[1.9,5.6]},tt=[{kind:`car`,len:4.4,width:1.85,w:6},{kind:`hatch`,len:3.9,width:1.75,w:4},{kind:`van`,len:5.2,width:2,w:2},{kind:`pickup`,len:5.4,width:2,w:2},{kind:`truck`,len:9.5,width:2.5,w:1}],nt=[0xc0392b,3049182,0xf1c40f,0xecf0f1,2962486,2600544,9323693,0xe67e22,9807270,7151951,1980313],rt=160,it=900;function at(e){let t=tt.reduce((e,t)=>e+t.w,0),n=e()*t;for(let e of tt)if((n-=e.w)<=0)return e;return tt[0]}var ot=class{constructor(e,{density:t=8,trackLength:n=5e3}={}){this.rng=e,this.density=t,this.trackLength=n,this.cars=[],this.nextId=1}spawn(e,r){let i=this.rng,a=at(i),o=n(i,r>0?et.same:et.oncoming),s=a.kind===`truck`?17:21,c={id:this.nextId++,s:e,x:o,lane:o,dir:r,kind:a.kind,len:a.len,width:a.width,speed:t(i,s,s+7),baseSpeed:0,color:n(i,nt),honkT:0,brakeT:0};return c.baseSpeed=c.speed,this.cars.push(c),c}fill(e){let t=Array.isArray(e)?e:[e];for(let e of t)this.fillAround(e,t)}fillAround(e,n){let r=Math.round(this.density*1060/1e3),i=()=>this.cars.filter(t=>t.s>e-rt&&t.s<e+it+100).length,a=0;for(;i()<r&&a++<100;){let r=this.rng()<.5?1:-1,i=t(this.rng,e+120,e+it);n.length>1&&n.some(t=>t!==e&&Math.abs(i-t)<120)||i>this.trackLength-30||i<30||this.cars.some(e=>Math.abs(e.s-i)<22)||this.spawn(i,r)}}update(e,t){let n=Array.isArray(t)?t:[t];for(let t of this.cars){let n=t.baseSpeed;if(!t.parked){for(let e of this.cars){if(e===t||(e.parked?Math.abs(e.x-t.x)>e.width/2+t.width/2:e.lane!==t.lane))continue;let r=(e.s-t.s)*t.dir-(e.parked?e.len/2+t.len/2:0);r>0&&r<30&&(n=Math.min(n,e.parked?r<8?0:6:e.speed*(r<14?.85:1)))}t.brakeT>0&&(t.brakeT-=e,n=Math.min(n,6)),t.braking=n<t.speed-.3,t.speed+=Math.max(-8*e,Math.min(3*e,n-t.speed)),t.s+=t.dir*t.speed*e,t.honkT=Math.max(0,t.honkT-e)}}this.cars=this.cars.filter(e=>e.s>0&&e.s<this.trackLength&&n.some(t=>e.s>t-rt&&e.s<t+it+100)),this.fill(n)}},st=.5,ct={x:0,y:0,z:0,heading:0,pitch:0,curve:0},lt=[...et.oncoming,...et.same];function ut(e,t){return{skill:e.skill,aggression:e.aggression,laneX:lt[2+Math.floor(t()*2)]+(t()-.5),laneTimer:2+t()*6,punchDelay:0,kickDelay:1,cop:!!e.cop,grudge:null}}function dt(e,t,n,r){for(let i of e.traffic?e.traffic.cars:[]){if(Math.abs(i.x-n)>i.width/2+1.1)continue;let e=i.s-t.s,a=i.dir>0?t.speed-i.speed:t.speed+i.speed;if(e>-i.len&&e<Math.max(12,a*r))return!0}return!1}function ft(e,t){let n=null,r=1/0;for(let i of t.riders){if(!(i.isPlayer||i.human)||i===e||i.finished)continue;let t=Math.abs(i.s-e.s);t<r&&(r=t,n=i)}return n}function pt(e,t,n){let r=e.ai,i=e.style,a=i===`runner`?.08:i===`kicker`?.06:i===`blocker`?.6:1,o=i===`runner`?.05:i===`kicker`?3.5:1,s=t.rng,c=t.track,l=t.player;c.sample(e.s+e.speed*.4,ct);let u=e.bike.topSpeed*(1-Math.min(100,e.bikeDamage)*.0015),d=.84+.14*r.skill+.015*(t.level-1);if(!r.cop&&l&&!l.finished){let t=e.s-l.s;t>220?d*=.92:t<-160&&(d*=1.07)}r.cop&&(d=1.03*(l?Math.max(1,l.bike.topSpeed/e.bike.topSpeed):1)),e.speedFactor=Math.min(1.12,d);let f=u*e.speedFactor*(1+.05*(e.draft||0)),p=Se(e,c,6,.9+.07*r.skill).speed;r.laneTimer-=n,r.laneTimer<=0&&(r.laneTimer=3+s()*6,r.laneX=lt[Math.floor(s()*4)]*.9+(s()-.5)*1.2);let m=r.laneX;for(let n of t.pickups||[]){let t=n.s-e.s;if(!(n.takenT>0||t<4||t>45)&&(n.kind===`nitro`&&e.nitro<.5||n.kind!==`nitro`&&!e.weapon)){m=n.x;break}}let h=ft(e,t),g=!1,_=!1;if(h&&h.state===`ride`){let n=h.s-e.s;(i===`runner`||i===`thief`&&e.stolenFrom!==void 0)&&Math.abs(n)<16&&(g=!0,m=h.x>(e.x>h.x?2.2:-.5)?-1.9:5.6,f*=1.04),i===`blocker`&&n<-3&&n>-24&&(t.time+e.id*2.3)%9<5&&(_=!0,m=Math.max(-5.6,Math.min(5.6,h.x)),f=Math.min(f,h.speed+2))}let v=(t.roadblocks||[]).find(t=>t.s-e.s>-5&&t.s-e.s<170);if(v&&(m=v.gap,v.s-e.s<90&&(f=Math.min(f,u*.7))),dt(t,e,m,2.2)){let n=m,i=1/0;for(let r of v?[...lt,v.gap]:lt){let a=(dt(t,e,r,2.2)?100:0)+Math.abs(r-e.x)*.3+(r<0?.8:0);a<i&&(i=a,n=r)}m=n,r.laneX=n,i>=100&&(f*=.6)}let y=0,b=!1;r.punchDelay-=n,r.ramWait=Math.max(0,(r.ramWait||0)-n);let x=r.cop?h:g?null:mt(e,t,r.grudge||0);if(x&&x.state===`ride`){let t=x.s-e.s,o=x.x-e.x,c=r.cop?1:x.isPlayer&&r.grudge?Math.min(1,Math.max(r.aggression,.55)+r.grudge*.1):r.aggression;if(r.engageT=(r.engageT||0)-n,r.engageT<=0&&(r.engageT=1+s(),r.engaged=s()<c*.9),Math.abs(t)<14&&r.engaged&&!_){b=!0;let n=o>=0?1:-1;m=x.x-n*1.35,i===`rammer`&&r.ramWait<=0&&(m=x.x+n*.6),i===`kicker`&&(m=x.x-(x.x>=0?1:-1)*1.2),f=Math.max(f*(x.isPlayer||x.human?.58:.9),x.speed+t*.8),f=Math.min(f,u*e.speedFactor)}r.cop&&t>0&&(f=u*e.speedFactor);for(let t of[-1,1])F(e,t,[x])&&r.punchDelay<=0&&s()<c*a*n*3.2&&(y=t,r.punchDelay=.7+(1-c)*1.2)}if(!y&&!g&&r.punchDelay<=0&&r.aggression>.3)for(let i of[-1,1])F(e,i,t.riders)&&s()<r.aggression*a*n*1.8&&(y=i,r.punchDelay=.9);let S=0;if(r.kickDelay-=n,r.kickDelay<=0&&e.punchT<=0&&!r.cop)for(let a of[-1,1]){let c=te(e,a,t.riders),l=c?Math.abs(c.x)>t.track.halfWidth-2||c.x<-1:!1;if(c&&s()<r.aggression*o*n*(l?4:1.4)){S=a,r.kickDelay=i===`kicker`?.9+s()*1.2:1.4+s()*2;break}}let C=!1;if(r.cop&&h&&!h.finished&&(h.state===`crash`||h.speed<15)&&Math.abs(h.s-e.s)<90){let t=h.s-e.s;C=!0,m=h.x+(e.x>=h.x?1.8:-1.8),f=t>3?Math.min(f,h.speed+Math.sqrt(14*(t-3))):h.speed*.8}f=Math.min(f,p);let w=Math.abs(ct.curve)<.004,T=!r.cop&&w&&e.speed<p-4&&e.nitro>(g?.1:.35)&&!e.finished&&(r.boosting||s()<n*(g?1.5:.25*r.skill));r.boosting=T&&e.nitro>.05;let E=Math.max(.5,(2.6+e.speed*.085)*e.bike.handling*Math.min(1,e.speed/6));c.sample(e.s,ct);let D=Math.max(-5,Math.min(5,(m-e.x)*1.4)),O=Math.max(-1,Math.min(1,(D+ct.curve*e.speed*e.speed*st/7)/E));return e.finished&&(f=Math.max(0,30*(1-(e.s-t.finishS)/200)),y=0),{throttle:e.speed<f?1:.1,brake:C&&e.speed>f+1?1:e.speed>p+.5?.75:e.speed>f+(b?1.5:4)?.6:e.finished&&e.speed>f?.4:0,steer:O,punch:y,kick:S,nitro:T}}function mt(e,t,n=0){let r=null,i=12+n*4;for(let a of t.riders){if(a===e||a.state!==`ride`)continue;let t=Math.abs(a.s-e.s)+Math.abs(a.x-e.x)*.5-(a.isPlayer?3+n*4:0);t<i&&(i=t,r=a)}return r}var ht=.005;function gt(t,{rails:n=.3,waterSide:r=0}={},i=1){let a=e(i),o=Math.floor(t.length/4),s={"-1":new Uint8Array(o+1),1:new Uint8Array(o+1)},c=[],l=-1e9;for(let e=0;e<=o;e++){let n=e*4,r=t.sample(n).curve;if(Math.abs(r)>ht){let t=r>0?-1:1;for(let n=Math.max(0,e-6);n<=Math.min(o,e+6);n++)s[t][n]=1}let i=t.sample(n+60).curve;if(Math.abs(i)>ht*.8&&Math.abs(r)<ht*.5&&n-l>150&&n>40){let e=i>0?1:-1;c.push({s:n+20,side:-e,dir:e}),c.push({s:n+45,side:-e,dir:e}),l=n}}if(n>0){let e=10;for(;e<o;)if(a()<n*.12){let t=a()<.5?-1:1,n=20+Math.floor(a()*50);for(let r=e;r<Math.min(o,e+n);r++)s[t][r]=1;e+=n+10}else e+=10}r&&s[r].fill(1,8);for(let e of[`-1`,`1`])s[e].fill(0,0,10);let u=[];for(let e of[-1,1]){let n=-1;for(let r=0;r<=o+1;r++){let i=r<=o?s[e][r]:0;i&&n<0&&(n=r),!i&&n>=0&&(u.push({s0:n*4,s1:Math.min(t.length,r*4),side:e}),n=-1)}}return{step:4,on:s,segments:u,signs:c}}function _t(e,t,n){let r=Math.round(t/e.step),i=e.on[n>0?`1`:`-1`];return r>=0&&r<i.length&&i[r]===1}function vt(e,t,n,r=1){let i=[];for(let a=260+n()*200;a<t-220;a+=230+n()*260){let t=(n()<.5?-1:1)*(e.halfWidth*(.45+n()*.4)),o=n()<.5?`nitro`:bt(n,r);i.push({i:i.length,s:a,x:t,kind:o,takenT:0})}return i}var yt=25;function bt(e,t){let n={club:3,chain:3,bat:2+t*.3,pipe:.6+t*.5,crowbar:.6+t*.5},r=e()*T.reduce((e,t)=>e+n[t],0);for(let e of T)if((r-=n[e])<=0)return e;return`club`}var xt=[-5.2,-1.8,1.8,5.2],St=7,Ct=14,wt=60,Tt=[3.4,3,2.5,2.1,1.8],Et={min:2,max:17,lat:1.2,build:.7,fade:1.4},en={gap:1,oncoming:.16,same:.07,minClosing:12},tn={push:5,damage:6,wait:2.6},nn=1.3,rn=class{constructor(t,{level:n=1,bike:i=r[0],bikeDamage:a=0,seed:o=Date.now()%1e5,segments:s,traffic:l=!0,police:u=!0,playerName:d=`Du`,weather:f=`random`,tune:m=null,paint:h=null,nemesis:v=null}={}){this.trackDef=t,this.weather=_(f,t,o,n),this.grip=g(this.weather).grip*(t.grip||1),this.level=n,this.rng=e(o);let y=s||p(t,n);this.finishS=y.reduce((e,t)=>e+t.len,0),this.track=b({segments:[...y,{len:320,curve:0,hill:0}]}),this.roadside=gt(this.track,t,t.seed||1),this.time=0,this.countdown=3.5,this.lastCount=4,this.events=[],this.result=null,this.police=[],this.policeEnabled=u&&n>=2,this.copTimer=25+this.rng()*20,this.copSeq=0;let x=this.rng,S=[...c].sort(()=>x()-.5).slice(0,7);if(v&&!S.some(e=>e.name===v.name)){let e=c.find(e=>e.name===v.name);e&&(S=[e,...S.slice(0,6)])}this.riders=[],this.arrest=0;let C=0;for(let e=0;e<2;e++)for(let t=0;t<4;t++){let o=30-e*9-t%2*2,s=xt[t];if(e===1&&t===2){this.player=ye({id:0,name:d,bike:i,s:o,x:s,isPlayer:!0,color:0xf5f5f5}),this.player.bikeDamage=a,m&&(this.player.tune={...m}),h!=null&&(this.player.paint=h),this.player.weapon=`club`,this.riders.push(this.player);continue}let c=S[C++],l=Math.max(0,Math.min(r.length-1,n-2+Math.floor(x()*3))),u=ye({id:C,name:c.name,bike:r[l],s:o,x:s,color:c.color});u.ai=ut({...c,skill:Math.min(1,c.skill*(.85+n*.05))},x),v&&c.name===v.name&&(u.ai.grudge=v.grudge,u.nemesis=!0,u.weapon||(u.weapon=bt(x,n+1))),x()<Math.min(.95,.12+.14*(n-1)+c.weapon*.4)&&(u.weapon=bt(x,n)),u.style=c.style,u.style===`thief`&&(u.weapon=null),this.riders.push(u)}this.cornerHelp=[1.15,1.07][n-1]||1;for(let e of this.riders)e.grip=this.grip,e.cornerHelp=this.cornerHelp;this.traffic=l?new ot(x,{density:(5+n*1.6)*(t.traffic||1),trackLength:this.finishS}):null,this.traffic&&this.traffic.update(0,this.player.s),this.net=null,this.outbox=[],this.hold=!1,this.pickups=vt(this.track,this.finishS,e((o^24301)>>>0),n),this.roadblocks=[],this.blockTimer=40+this.rng()*30}byId(e){return this.riders.find(t=>t.id===e)||this.police.find(t=>t.id===e)||null}makeHuman(e,{name:t,bike:n,color:r}){let i=this.byId(e);return i.ai=null,i.weapon=`club`,i.human=!0,i.style=null,i.name=t,i.bike=n,i.color=r,i}setLocal(e){for(let t of this.riders)t.isPlayer=t.id===e;this.player=this.byId(e),this.player.puppet=!1}setPuppet(e,t=!0){e.puppet=t,t&&(e.ai=null)}netUpdate(e,t,n=!1){if(e.net={s:t.s,x:t.x,speed:t.speed,air:t.air||0,age:0},(Math.abs(t.s-e.s)>25||!e.netInit)&&(e.s=t.s,e.x=t.x,e.netInit=!0),e.speed=t.speed,e.vx=t.vx??e.vx,e.lean=t.lean??e.lean,e.yaw=t.yaw??e.yaw,!(e.netLockT>0&&!n)){if(t.state!==void 0){let n=e.state;e.state=t.state,t.state===`crash`&&(e.crashT=t.crashT,e.crashSide=t.crashSide,e.crashSpeed=t.crashSpeed,n!==`crash`&&this.net===`client`&&this.emit(`crash`,{rider:e,cause:`net`}))}t.health!==void 0&&(e.health=t.health),t.safeT!==void 0&&(e.safeT=t.safeT),t.weapon!==void 0&&(e.weapon=t.weapon),t.bikeDamage!==void 0&&(e.bikeDamage=t.bikeDamage),t.knockouts!==void 0&&(e.knockouts=t.knockouts),t.finished!==void 0&&t.finished&&!e.finished&&(e.finished=!0,e.finishTime=t.finishTime,e.place=t.place||e.place),t.hitFlash&&(e.hitFlash=Math.max(e.hitFlash,t.hitFlash)),t.punchT>0&&e.punchT<=0&&t.punchSide&&(e.punchT=t.punchT,e.punchSide=t.punchSide,e.punchStarted=!0,e.punchWind=0),t.kickT>0&&e.kickT<=0&&t.kickSide&&this.net===`client`&&(e.kickT=t.kickT,e.kickSide=t.kickSide,e.kickStarted=!0,e.kickWind=0),t.boost!==void 0&&(e.boost=!!t.boost),t.nitro!==void 0&&(e.nitro=t.nitro)}}netPunch(e,t){e.state!==`ride`||e.punchT>0||(e.punchT=ae,e.punchWind=ie,e.punchSide=t,e.punchStarted=!0)}stepPuppet(e,t){if(e.punchReady=!1,e.lastHitT+=t,e.hitFlash=Math.max(0,e.hitFlash-t),e.wobble=Math.max(0,e.wobble-t*1.5),e.netLockT=Math.max(0,(e.netLockT||0)-t),e.safeT=Math.max(0,e.safeT-t),e.air+=((e.net?e.net.air:0)-e.air)*Math.min(1,14*t),e.state===`crash`&&(e.crashT+=t),e.s+=e.speed*t,e.net){e.net.age+=t;let n=e.net.s+e.net.speed*Math.min(e.net.age,.5);e.s+=(n-e.s)*Math.min(1,6*t),e.x+=(e.net.x-e.x)*Math.min(1,10*t)}e.punchT>0&&(e.punchT=Math.max(0,e.punchT-t),e.punchWind>0&&(e.punchWind-=t,e.punchWind<=0&&(e.punchReady=!0)),e.punchT===0&&(e.punchSide=0)),e.kickReady=!1,e.kickT>0&&(e.kickT=Math.max(0,e.kickT-t),e.kickWind>0&&(e.kickWind-=t,e.kickWind<=0&&(e.kickReady=!0)),e.kickT===0&&(e.kickSide=0))}focusS(){return this.net?this.riders.filter(e=>e.human||e.isPlayer).map(e=>e.s):this.player.s}snapshot(){let e=e=>Math.round(e*100)/100,t=t=>({id:t.id,s:e(t.s),x:e(t.x),speed:e(t.speed),vx:e(t.vx),lean:e(t.lean),yaw:e(t.yaw),state:t.state,crashT:e(t.crashT),crashSide:t.crashSide||0,crashSpeed:e(t.crashSpeed||0),punchT:e(t.punchT),punchSide:t.punchSide,kickT:e(t.kickT),kickSide:t.kickSide,boost:+!!t.boost,nitro:e(t.nitro),weapon:t.weapon,health:Math.round(t.health),air:e(t.air),safeT:e(t.safeT),finished:t.finished,finishTime:e(t.finishTime),place:t.place,hitFlash:e(t.hitFlash),knockouts:t.knockouts});return{t:`snap`,time:e(this.time),countdown:e(this.countdown),riders:this.riders.map(t),cops:this.police.map(t),cars:this.traffic?this.traffic.cars.map(t=>({id:t.id,kind:t.kind,color:t.color,s:e(t.s),x:e(t.x),dir:t.dir,speed:e(t.speed),len:t.len,width:t.width,yaw:t.yaw,parked:+!!t.parked,braking:+!!t.braking})):[],pk:this.pickups.filter(e=>e.takenT>0).map(e=>e.i),rb:this.roadblocks.map(t=>({s:e(t.s),gap:e(t.gap)}))}}applySnapshot(e){e.countdown>0&&this.countdown>0&&Math.abs(e.countdown-this.countdown)>.15&&(this.countdown=e.countdown);for(let t of e.riders){let e=this.byId(t.id);e&&(e===this.player?t.place&&(e.place=t.place):this.netUpdate(e,t,!0))}let t=new Set;for(let n of e.cops){t.add(n.id);let e=this.police.find(e=>e.id===n.id);e||(e=ye({id:n.id,name:`Polizei`,bike:r[Math.min(r.length-1,this.level)],s:n.s,x:n.x,color:1916047}),e.isCop=!0,e.weapon=`baton`,e.puppet=!0,e.grip=this.grip,this.police.push(e),Math.abs(n.s-this.player.s)<300&&this.emit(`cop`,{rider:e})),this.netUpdate(e,n,!0)}if(this.police=this.police.filter(e=>t.has(e.id)),this.traffic){let t=new Map(this.traffic.cars.map(e=>[e.id,e]));this.traffic.cars=e.cars.map(e=>{let n=t.get(e.id);return n?(n.netS=e.s,n.netAge=0,n.speed=e.speed,n.x=e.x,n.braking=e.braking,n):{...e,lane:e.x,baseSpeed:e.speed,honkT:0,brakeT:0,netS:e.s,netAge:0}})}if(e.pk){let t=new Set(e.pk);for(let e of this.pickups)t.has(e.i)?e.takenT=Math.max(e.takenT,1):e.takenT>0&&e.takenT<23&&(e.takenT=0)}e.rb&&(this.roadblocks=e.rb)}localState(){let e=this.player,t=e=>Math.round(e*100)/100;return{t:`st`,s:t(e.s),x:t(e.x),speed:t(e.speed),vx:t(e.vx),lean:t(e.lean),yaw:t(e.yaw),state:e.state,crashT:t(e.crashT),crashSide:e.crashSide||0,crashSpeed:t(e.crashSpeed||0),kickT:t(e.kickT),kickSide:e.kickSide,boost:+!!e.boost,nitro:t(e.nitro),air:t(e.air),safeT:t(e.safeT),health:Math.round(e.health),weapon:e.weapon,bikeDamage:Math.round(e.bikeDamage),knockouts:e.knockouts,finished:e.finished,finishTime:t(e.finishTime),place:e.place,hitFlash:t(e.hitFlash)}}applyNetHit(e){let t=this.byId(e.a),n=this.byId(e.b);t&&n&&(n===this.player?(n.health=e.ko?0:Math.max(1,n.health-e.dmg),n.lastHitT=0,n.hitFlash=.3,n.vx+=e.side*(e.kick?6.5:2.6),n.wobble=Math.min(1,n.wobble+(e.kick?.9:.6)),e.ko?re(n,`knockout`,e.side):e.fall&&(re(n,`kick`,e.side),this.emit(`crash`,{rider:n,cause:`kick`})),e.taken&&(n.weapon=null)):n.hitFlash=.3,e.ram?this.emit(`ram`,{attacker:t,target:n}):(t===this.player&&(e.ko&&t.knockouts++,e.taken&&(t.weapon=e.taken),t.nitro=Math.min(1,t.nitro+(e.ko?k.ko:e.kick?k.kick:k.hit))),this.emit(`hit`,{attacker:t,target:n,damage:e.dmg,knockedOut:e.ko,weaponTaken:e.taken||null,weapon:e.kick?null:e.taken||t.weapon,kick:!!e.kick,stolen:e.st===1,recovered:e.st===2})))}emit(e,t={}){this.events.push({type:e,...t})}drainEvents(){let e=this.events;return this.events=[],e}spawnCop(e){let t=r[Math.min(r.length-1,this.level)],n=ye({id:100+this.copSeq++,name:`Polizei`,bike:t,s:e,x:-1.8,color:1916047});return n.ai=ut({skill:.9,aggression:1,cop:!0},this.rng),n.isCop=!0,n.grip=this.grip,n.cornerHelp=this.cornerHelp,n.tune={engine:0,brakes:6,tyres:0},n.weapon=`baton`,n.speed=this.player.speed,this.police.push(n),this.emit(`cop`,{rider:n}),n}standings(){return[...this.riders].sort((e,t)=>e.finished&&t.finished?e.finishTime-t.finishTime:e.finished?-1:t.finished?1:t.s-e.s)}placeOf(e){return this.standings().indexOf(e)+1}playerAutopilot(){let e=this.player,t=e.finished?Math.max(0,18*(1-(e.s-this.finishS)/220)):18;return{throttle:e.speed<t?.6:0,brake:e.speed>t+3?.5:0,steer:Math.max(-1,Math.min(1,(3.5-e.x)*.3)),punch:0}}endRace(e){if(this.result)return;let t=this.player;this.result={place:e.place??this.placeOf(t),time:this.time,busted:!1,fine:0,wrecked:!1,bikeDamage:Math.round(t.bikeDamage),knockouts:t.knockouts,...e},this.emit(`result`,{result:this.result})}step(e,t){if(this.hold)return;if(this.countdown>0){this.countdown-=e;let t=Math.ceil(this.countdown);t<this.lastCount&&t>=0&&(this.lastCount=t,this.emit(`count`,{n:t})),this.countdown<=0&&this.emit(`go`);return}this.time+=e;let n=this.track,r=this.police.length?[...this.riders,...this.police]:this.riders;for(let i of r)if(i.puppet)this.stepPuppet(i,e),i.punchStarted&&(i.punchStarted=!1,this.emit(`swing`,{rider:i,side:i.punchSide})),i.punchReady&&this.net===`host`&&this.resolveHit(i,r),i.kickStarted&&(i.kickStarted=!1,this.emit(`kickSwing`,{rider:i,side:i.kickSide})),i.kickReady&&this.net===`host`&&this.resolveKickHit(i,r);else if(i.state===`crash`)L(i,n,e)&&i.isPlayer&&this.emit(`remount`,{rider:i});else{let a;a=i.isPlayer?this.result?this.playerAutopilot():t:pt(i,this,e),this.updateDraft(i,r,e),Te(i,a,n,e),i.punchStarted&&(this.emit(`swing`,{rider:i,side:i.punchSide}),this.net===`client`&&i.isPlayer&&this.outbox.push({t:`punch`,side:i.punchSide})),i.punchReady&&this.net!==`client`&&this.resolveHit(i,r),i.kickStarted&&(this.emit(`kickSwing`,{rider:i,side:i.kickSide}),this.net===`client`&&i.isPlayer&&this.outbox.push({t:`kick`,side:i.kickSide})),i.kickReady&&this.net!==`client`&&this.resolveKickHit(i,r),i.landed&&i.landed.airT>.3&&this.emit(`land`,{rider:i,...i.landed}),i.state===`ride`&&this.collectPickups(i);let o=i.x>0?1:-1,s=n.halfWidth+nn;Math.abs(i.x)>s&&_t(this.roadside,i.s,o)&&(Math.abs(i.vx)>2.5||i.speed>30&&Math.abs(i.vx)>1.2?(i.x=o*(s-.1),re(i,`rail`,-o),i.speed*=.5,this.emit(`crash`,{rider:i,cause:`rail`})):(i.x=o*s,i.vx=-o*.5,i.speed*=.985,i.isPlayer&&this.emit(`scrape`,{rider:i}))),Math.abs(i.x)>n.halfWidth+St&&i.speed>12&&(re(i,`obstacle`),this.emit(`crash`,{rider:i,cause:`obstacle`}))}for(let t of this.pickups)t.takenT>0&&(t.takenT=Math.max(0,t.takenT-e));this.collideRiders(r),this.traffic&&(this.net===`client`?this.stepNetCars(e):this.traffic.update(e,this.focusS()),this.collideTraffic(r)),this.net===`client`?this.updateSiren():this.updatePolice(e);for(let e of this.riders)this.net===`client`&&e.puppet||!e.finished&&e.s>=this.finishS&&(e.finished=!0,e.finishTime=this.time,e.place=this.riders.filter(e=>e.finished).length,e.state===`ride`&&(e.state=`finished`),this.emit(`finish`,{rider:e,place:e.place}),e.isPlayer&&this.endRace({place:e.place}));let i=this.player;this.result||this.updateArrest(e),!this.result&&i.bikeDamage>=100&&i.state!==`crash`&&(this.endRace({wrecked:!0,place:this.riders.length}),this.emit(`wrecked`,{rider:i}))}updateArrest(e){let t=this.player,n=(t.state===`crash`||t.state===`ride`&&t.speed<15)&&this.police.some(e=>e.state===`ride`&&Math.abs(e.s-t.s)<(e.speed<22?wt:Ct)),r=this.arrest;n?this.arrest+=e/(x+Tt[Math.min(4,this.level-1)]):t.state!==`crash`&&(this.arrest=Math.max(0,this.arrest-e/2.5)),n&&r===0&&this.emit(`arrest`,{rider:t}),r>0&&this.arrest===0&&this.emit(`escaped`,{rider:t}),this.arrest>=1&&(this.arrest=1,this.endRace({busted:!0,fine:400*this.level+Math.round(this.rng()*200),place:this.riders.length}),this.emit(`busted`,{rider:t}))}updateDraft(e,t,n){let r=t=>{let n=t.s-e.s;return n>Et.min&&n<Et.max&&Math.abs(t.x-e.x)<Et.lat&&t.speed>15};e.draft=e.state===`ride`&&e.speed>22&&!e.offroad&&(t.some(t=>t!==e&&t.state!==`crash`&&r(t))||this.traffic&&this.traffic.cars.some(e=>e.dir>0&&!e.parked&&r(e)))?Math.min(1,e.draft+n/Et.build):Math.max(0,e.draft-n/Et.fade)}tryRam(e,t,n){if(e.style!==`rammer`||!e.ai||e.ai.ramWait>0||e.vx*Math.sign(n)<.8||t.safeT>0)return;let r=Math.sign(n)||1;e.ai.ramWait=tn.wait,t.health=Math.max(1,t.health-tn.damage),t.lastHitT=0,t.hitFlash=.25,t.vx+=r*tn.push,t.wobble=Math.min(1,t.wobble+.8),e.vx=-r*1.5,this.emit(`ram`,{attacker:e,target:t}),this.net===`host`&&t.puppet&&(t.netLockT=.6,this.outbox.push({t:`hit`,a:e.id,b:t.id,dmg:tn.damage,side:r,ko:!1,taken:null,kick:!0,fall:!1,ram:!0}))}resolveKickHit(e,t){let n=ne(e,e.kickSide,t,this.rng,{dodge:this.dodge});n&&(n.miss?this.emit(`miss`,{attacker:e,target:n.target}):(e.kickSide=n.side,this.emit(`hit`,{attacker:e,...n}),n.crashed&&this.emit(`crash`,{rider:n.target,cause:`kick`}),this.net===`host`&&(n.target.puppet&&(n.target.netLockT=.6),this.outbox.push({t:`hit`,a:e.id,b:n.target.id,dmg:n.damage,side:e.kickSide,ko:n.knockedOut,taken:null,kick:!0,fall:n.crashed&&!n.knockedOut}))))}collectPickups(e){for(let t of this.pickups)if(!(t.takenT>0||Math.abs(t.s-e.s)>1.8||Math.abs(t.x-e.x)>1.1)){if(t.kind===`nitro`){if(e.nitro>.95)continue;e.nitro=Math.min(1,e.nitro+k.pickup)}else{if(e.weapon===t.kind)continue;e.weapon=t.kind}t.takenT=yt,this.emit(`pickup`,{rider:e,kind:t.kind}),this.net===`client`&&e.isPlayer&&this.outbox.push({t:`pick`,i:t.i})}}netPick(e){let t=this.pickups[e];t&&(t.takenT=yt)}netKick(e,t){e.state!==`ride`||e.kickT>0||e.punchT>0||(e.kickT=se,e.kickWind=oe,e.kickSide=t,e.kickStarted=!0)}get dodge(){return Math.max(.12,.35-.05*(this.level-1))}resolveHit(e,t){let n=ee(e,e.punchSide,t,this.rng,{dodge:this.dodge});n&&(n.miss?this.emit(`miss`,{attacker:e,target:n.target}):(e.punchSide=n.side,this.emit(`hit`,{attacker:e,...n}),this.net===`host`&&(n.target.puppet&&(n.target.netLockT=.6),e.puppet&&n.weaponTaken&&(e.netLockT=.6),this.outbox.push({t:`hit`,a:e.id,b:n.target.id,dmg:n.damage,side:e.punchSide,ko:n.knockedOut,taken:n.weaponTaken||null,st:n.stolen?1:n.recovered?2:0}))))}stepNetCars(e){for(let t of this.traffic.cars){if(t.s+=t.dir*t.speed*e,t.netS!==void 0){t.netAge+=e;let n=t.netS+t.dir*t.speed*Math.min(t.netAge,.5);t.s+=(n-t.s)*Math.min(1,5*e)}t.honkT=Math.max(0,(t.honkT||0)-e),t.brakeT>0&&(t.brakeT-=e)}}updateSiren(){let e=this.player,t=this.police.some(t=>Math.abs(t.s-e.s)<140&&t.state!==`crash`);t!==this.sirenOn&&(this.sirenOn=t,this.emit(`siren`,{on:t}))}collideRiders(e){for(let t=0;t<e.length;t++){let n=e[t];if(n.state!==`crash`)for(let r=t+1;r<e.length;r++){let t=e[r];if(t.state===`crash`)continue;let i=t.s-n.s,a=t.x-n.x;if(!(n.safeT>0||t.safeT>0)&&Math.abs(i)<1.9&&Math.abs(a)<.85){this.net!==`client`&&(this.tryRam(n,t,a),this.tryRam(t,n,-a));let e=(.85-Math.abs(a))*.5*(a>=0?1:-1);n.puppet||(n.x-=e,n.vx-=e*4),t.puppet||(t.x+=e,t.vx+=e*4),i>0?n.speed*=.985:t.speed*=.985,(n.isPlayer||t.isPlayer)&&this.emit(`bump`,{a:n,b:t})}}}}collideTraffic(e){for(let t of this.traffic.cars)for(let n of e){if(n.state===`crash`||n.puppet)continue;let e=Math.abs(n.s-t.s),r=Math.abs(n.x-t.x);if(n.isPlayer&&this.checkNearMiss(n,t,r),e<t.len/2+.9&&r<t.width/2+.35){if(n.safeT>0){n.safeT=Math.max(n.safeT,.15);continue}re(n,`car`,n.x>=t.x?1:-1),t.dir>0?n.speed=Math.min(n.speed,t.speed):n.speed*=.2,t.brakeT=1.5,this.emit(`crash`,{rider:n,cause:`car`,car:t})}else n.isPlayer&&t.honkT<=0&&e<35&&r<t.width/2+1.2&&t.s-n.s>0&&(t.honkT=4,this.emit(`horn`,{car:t}))}}checkNearMiss(e,t,n){let r=t.s-e.s,i=t.len/2+1;if(r>i){t.nearGap=1/0;return}if(t.nearGap===void 0)return;if(r>-i){t.nearGap=Math.min(t.nearGap,n-t.width/2-.35);return}let a=t.nearGap;t.nearGap=void 0;let o=e.speed-t.dir*t.speed;if(t.parked||e.state!==`ride`||e.safeT>0||a>en.gap||o<en.minClosing)return;let s=t.dir<0;e.nitro=Math.min(1,e.nitro+(s?en.oncoming:en.same)),this.emit(`nearMiss`,{rider:e,car:t,oncoming:s})}updatePolice(e){let t=this.player;if(!this.policeEnabled)return;if(!this.result){this.copTimer-=e;let n=Math.min(3,this.level-1);this.copTimer<=0&&this.police.length<n&&t.state===`ride`&&t.s>300&&t.s<this.finishS-400&&(this.copTimer=30+this.rng()*30,this.spawnCop(t.s-90))}this.level>=3&&this.traffic&&!this.result&&(this.blockTimer-=e,this.blockTimer<=0&&t.state===`ride`&&t.s>500&&t.s<this.finishS-900&&(this.blockTimer=55+this.rng()*40,this.spawnRoadblock(t.s+620))),this.roadblocks=this.roadblocks.filter(e=>e.s>t.s-200),this.police=this.police.filter(e=>e.s>t.s-260&&e.s<this.finishS);let n=this.police.some(e=>Math.abs(e.s-t.s)<140&&e.state!==`crash`);n!==this.sirenOn&&(this.sirenOn=n,this.emit(`siren`,{on:n}))}spawnRoadblock(e){let t=this.track.halfWidth,n=3.4,r=(this.rng()*2-1)*(t-2.6),i=4.4;this.traffic.cars=this.traffic.cars.filter(t=>t.parked||Math.abs(t.s-e)>90);let a=(n,r)=>{for(let a=n+r*i/2;Math.abs(a-r*i/2)<t+1.5;a+=r*4.550000000000001){let t=this.traffic.cars.length;this.traffic.cars.push({id:this.traffic.nextId++,s:e+t%2*.6,x:a,lane:a,dir:1,kind:`police`,color:0xf2f4f7,len:1.85,width:i,speed:0,baseSpeed:0,honkT:9,brakeT:0,parked:!0,yaw:(t%2?1:-1)*Math.PI/2})}};a(r-n/2,-1),a(r+n/2,1),this.roadblocks.push({s:e,gap:r}),this.emit(`roadblock`,{s:e,gap:r})}playerTopSpeed(){return be(this.player)}},an=`road-rage-save`,on=1;function sn(){return{version:on,money:750,level:1,bikeId:r[0].id,bikeDamage:0,results:{},tune:{engine:0,brakes:0,tyres:0},paint:null,best:{},rivals:{},champion:!1,stats:{races:0,wins:0,knockouts:0,busted:0},settings:{sound:!0,music:!0,view:`chase`,quality:`auto`,touchLayout:`buttons`,autoGas:!0,vibration:!0}}}function cn(e){return e&&typeof e==`object`&&e.version===on&&Number.isFinite(e.money)&&Number.isInteger(e.level)&&e.level>=1&&e.level<=5&&typeof e.bikeId==`string`&&Number.isFinite(e.bikeDamage)&&e.results&&typeof e.results==`object`}var ln=[0,1e3,650,400];function un(e,t){let n=ln[e]||0;return Math.round(n*(1+.6*(t-1)))}function dn(e){let t=i(e.bikeId);return Math.round(e.bikeDamage*(6+t.price*.0025))}function fn(e){let t=dn(e);return e.money=Math.max(0,e.money-t),e.bikeDamage=0,t}function pn(e,{trackId:t,place:n,bikeDamage:r=0,busted:i=!1,fine:o=0,knockouts:s=0}){let c={prize:0,fine:0,repair:0,wrecked:!1,levelUp:!1,champion:!1,qualified:!1};if(e.stats.races++,e.stats.knockouts+=s,e.bikeDamage=Math.min(100,Math.max(0,r)),i)c.fine=Math.min(e.money,o),e.money-=c.fine,e.stats.busted++;else{var l,u;c.prize=un(n,e.level),e.money+=c.prize,n===1&&e.stats.wins++;let r=(l=e.results)[u=e.level]||(l[u]={});n<=3&&(c.qualified=!0),(!r[t]||n<r[t])&&(r[t]=n)}return e.bikeDamage>=100&&(c.wrecked=!0,c.repair=fn(e)),!i&&function(e){let t=e.results[e.level]||{};return a.filter(e=>t[e.id]&&t[e.id]<=3).length>=5}(e)&&(e.level<5?(e.level++,c.levelUp=!0):e.champion||(e.champion=!0,c.champion=!0)),c}function mn(e){return Math.round(i(e.bikeId).price*.5)}function hn(e,t){let n=r.find(e=>e.id===t);if(!n)return{ok:!1,reason:`Unbekanntes Motorrad`};if(n.id===e.bikeId)return{ok:!1,reason:`Fährst du schon`};let i=Math.max(0,n.price-mn(e));return e.money<i?{ok:!1,reason:`Nicht genug Geld`}:(e.money-=i,e.bikeId=n.id,e.bikeDamage=0,e.tune={engine:0,brakes:0,tyres:0},e.paint=null,{ok:!0,cost:i})}var gn={engine:{name:`Motor`,desc:`+4 % Topspeed, +5 % Beschleunigung je Stufe`,costs:[900,2200,4800]},brakes:{name:`Bremsen`,desc:`+8 % Bremskraft je Stufe`,costs:[500,1200,2600]},tyres:{name:`Reifen`,desc:`+4 % Grip je Stufe (Kurven, Regen, Schnee)`,costs:[600,1400,3e3]}},_n=[null,0xd8342c,2777801,2792776,0xf2b705,9117649,1776415,0xf2f2f2,0xff6a13,3524312];function vn(e,t){let n=(e.tune||{})[t]||0;return gn[t].costs[n]??null}function yn(e,t){if(!gn[t])return{ok:!1};e.tune||(e.tune={engine:0,brakes:0,tyres:0});let n=vn(e,t);return n==null?{ok:!1,reason:`Schon voll getunt`}:e.money<n?{ok:!1,reason:`Nicht genug Geld`}:(e.money-=n,e.tune[t]++,{ok:!0,cost:n})}var bn=2,xn=(e,t)=>`${e}:${t}:v${bn}`;function Sn(e,{kos:t=[],koedBy:n=[],met:r=[]}){e.rivals||(e.rivals={});let i=t=>{var n;return(n=e.rivals)[t]||(n[t]={grudge:0,theirKOs:0,yourKOs:0,met:0})};for(let e of r)i(e).met++;for(let e of t){let t=i(e);t.yourKOs++,t.grudge=Math.min(5,t.grudge+1)}for(let e of n){let t=i(e);t.theirKOs++,t.grudge=Math.max(0,t.grudge-.5)}for(let i of Object.keys(e.rivals))!t.includes(i)&&!n.includes(i)&&r.includes(i)&&(e.rivals[i].grudge=Math.max(0,e.rivals[i].grudge-.1))}function Cn(e){let t=null;for(let[n,r]of Object.entries(e.rivals||{}))r.grudge>=1&&(!t||r.grudge>t.grudge)&&(t={name:n,...r});return t}var wn,Tn,En,er,tr,nr,rr,ir,ar,or=`attached`,sr=1e3,cr=1001,lr=1002,ur=1003,dr=1004,fr=1005,pr=1006,mr=1007,hr=1008,gr=1009,_r=1010,vr=1011,yr=1012,br=1013,xr=1014,Sr=1015,Cr=1016,wr=1017,Tr=1018,Er=1020,ei=35902,ti=35899,ni=1021,ri=1022,ii=1023,ai=1026,oi=1027,si=1028,ci=1029,li=1030,ui=1031,di=1033,fi=33776,pi=33777,mi=33778,hi=33779,gi=35840,_i=35841,vi=35842,yi=35843,bi=36196,xi=37492,Si=37496,Ci=37488,wi=37489,Ti=37490,Ei=37491,ea=37808,ta=37809,na=37810,ra=37811,ia=37812,aa=37813,oa=37814,sa=37815,ca=37816,la=37817,ua=37818,da=37819,fa=37820,pa=37821,ma=36492,ha=36494,ga=36495,_a=36283,va=36284,ya=36285,ba=36286,xa=2300,Sa=2301,Ca=2302,wa=2303,Ta=2400,Ea=2401,eo=2402,to=2500,no=3200,ro=`srgb`,io=`srgb-linear`,ao=`linear`,oo=`srgb`,so=7680,co=35044,lo=35048,uo=2e3;function fo(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function po(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function mo(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function ho(){let e=mo(`canvas`);return e.style.display=`block`,e}var go={};function _o(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function vo(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function B(...e){e=vo(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function yo(...e){e=vo(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function bo(...e){let t=e.join(` `);t in go||(go[t]=!0,B(...e))}function xo(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var So={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Co=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},wo=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),To=1234567,Eo=Math.PI/180,es=180/Math.PI;function ts(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(wo[e&255]+wo[e>>8&255]+wo[e>>16&255]+wo[e>>24&255]+`-`+wo[t&255]+wo[t>>8&255]+`-`+wo[t>>16&15|64]+wo[t>>24&255]+`-`+wo[n&63|128]+wo[n>>8&255]+`-`+wo[n>>16&255]+wo[n>>24&255]+wo[r&255]+wo[r>>8&255]+wo[r>>16&255]+wo[r>>24&255]).toLowerCase()}function ns(e,t,n){return Math.max(t,Math.min(n,e))}function rs(e,t){return(e%t+t)%t}function is(e,t,n){return(1-n)*e+n*t}function as(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function os(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function ss(e,t){if(t.constructor===Float32Array)return e;let n=os(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function cs(e,t){if(t.constructor===Float32Array)return e;let n=os(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var ls={DEG2RAD:Eo,RAD2DEG:es,generateUUID:ts,clamp:ns,euclideanModulo:rs,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:is,damp:function(e,t,n,r){return is(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(rs(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(To=e);let t=To+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*Eo},radToDeg:function(e){return e*es},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log(e)/Math.LN2)},floorPowerOfTwo:as,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:B(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:cs,denormalize:ss};rr=Symbol.iterator;var V=class{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ns(this.x,e.x,t.x),this.y=ns(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ns(this.x,e,t),this.y=ns(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ns(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ns(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[rr](){yield this.x,yield this.y}};wn=V,wn.prototype.isVector2=!0;var us=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:B(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ns(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};ir=Symbol.iterator;var H=class{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fs.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fs.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ns(this.x,e.x,t.x),this.y=ns(this.y,e.y,t.y),this.z=ns(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ns(this.x,e,t),this.y=ns(this.y,e,t),this.z=ns(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ns(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ds.copy(this).projectOnVector(e),this.sub(ds)}reflect(e){return this.sub(ds.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ns(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[ir](){yield this.x,yield this.y,yield this.z}};Tn=H,Tn.prototype.isVector3=!0;var ds=new H,fs=new us,ps=class{constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return bo(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(ms.makeScale(e,t)),this}rotate(e){return bo(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(ms.makeRotation(-e)),this}translate(e,t){return bo(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(ms.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};En=ps,En.prototype.isMatrix3=!0;var ms=new ps,hs=new ps().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gs=new ps().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),_s=function(){let e={enabled:!0,workingColorSpace:io,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=vs(e.r),e.g=vs(e.g),e.b=vs(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ys(e.r),e.g=ys(e.g),e.b=ys(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ao:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[io]:{primaries:t,whitePoint:r,transfer:ao,toXYZ:hs,fromXYZ:gs,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ro},outputColorSpaceConfig:{drawingBufferColorSpace:ro}},[ro]:{primaries:t,whitePoint:r,transfer:oo,toXYZ:hs,fromXYZ:gs,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ro}}}),e}();function vs(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ys(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var bs,xs=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{bs===void 0&&(bs=mo(`canvas`)),bs.width=e.width,bs.height=e.height;let t=bs.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=bs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=mo(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=vs(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(vs(t[e]/255)*255):t[e]=vs(t[e]);return{data:t,width:e.width,height:e.height}}return B(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Ss=0,Cs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ss++}),this.uuid=ts(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ws(r[t].image)):e.push(ws(r[t]))}else e=ws(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ws(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?xs.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(B(`Texture: Unable to serialize Texture.`),{})}var Ts=0,Es=new H,ec=class e extends Co{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=cr,i=cr,a=pr,o=hr,s=ii,c=gr,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ts++}),this.uuid=ts(),this.name=``,this.source=new Cs(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new V(0,0),this.repeat=new V(1,1),this.center=new V(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ps,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Es).x}get height(){return this.source.getSize(Es).y}get depth(){return this.source.getSize(Es).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){B(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case sr:e.x-=Math.floor(e.x);break;case cr:e.x=e.x<0?0:1;break;case lr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case sr:e.y-=Math.floor(e.y);break;case cr:e.y=e.y<0?0:1;break;case lr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ec.DEFAULT_IMAGE=null,ec.DEFAULT_MAPPING=300,ec.DEFAULT_ANISOTROPY=1,ar=Symbol.iterator;var tc=class{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ns(this.x,e.x,t.x),this.y=ns(this.y,e.y,t.y),this.z=ns(this.z,e.z,t.z),this.w=ns(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ns(this.x,e,t),this.y=ns(this.y,e,t),this.z=ns(this.z,e,t),this.w=ns(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ns(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[ar](){yield this.x,yield this.y,yield this.z,yield this.w}};er=tc,er.prototype.isVector4=!0;var nc=class extends Co{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pr,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new tc(0,0,e,t),this.scissorTest=!1,this.viewport=new tc(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ec({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:pr,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Cs(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},rc=class extends nc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ic=class extends ec{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ur,this.minFilter=ur,this.wrapR=cr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ac=class extends ec{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ur,this.minFilter=ur,this.wrapR=cr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},U=class e{constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/oc.setFromMatrixColumn(e,0).length(),i=1/oc.setFromMatrixColumn(e,1).length(),a=1/oc.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cc,e,lc)}lookAt(e,t,n){let r=this.elements;return fc.subVectors(e,t),fc.lengthSq()===0&&(fc.z=1),fc.normalize(),uc.crossVectors(n,fc),uc.lengthSq()===0&&(Math.abs(n.z)===1?fc.x+=1e-4:fc.z+=1e-4,fc.normalize(),uc.crossVectors(n,fc)),uc.normalize(),dc.crossVectors(fc,uc),r[0]=uc.x,r[4]=dc.x,r[8]=fc.x,r[1]=uc.y,r[5]=dc.y,r[9]=fc.y,r[2]=uc.z,r[6]=dc.z,r[10]=fc.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=oc.set(r[0],r[1],r[2]).length(),o=oc.set(r[4],r[5],r[6]).length(),s=oc.set(r[8],r[9],r[10]).length();i<0&&(a=-a),sc.copy(this);let c=1/a,l=1/o,u=1/s;return sc.elements[0]*=c,sc.elements[1]*=c,sc.elements[2]*=c,sc.elements[4]*=l,sc.elements[5]*=l,sc.elements[6]*=l,sc.elements[8]*=u,sc.elements[9]*=u,sc.elements[10]*=u,t.setFromRotationMatrix(sc),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=uo,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=uo,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};tr=U,tr.prototype.isMatrix4=!0;var oc=new H,sc=new U,cc=new H(0,0,0),lc=new H(1,1,1),uc=new H,dc=new H,fc=new H,pc=new U,mc=new us,hc=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(ns(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-ns(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(ns(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-ns(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(ns(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-ns(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:B(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return pc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mc.setFromEuler(this),this.setFromQuaternion(mc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hc.DEFAULT_ORDER=`XYZ`;var gc=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},_c=0,vc=new H,yc=new us,bc=new U,xc=new H,Sc=new H,Cc=new H,wc=new us,Tc=new H(1,0,0),Ec=new H(0,1,0),el=new H(0,0,1),tl={type:`added`},nl={type:`removed`},rl={type:`childadded`,child:null},il={type:`childremoved`,child:null},al=class e extends Co{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_c++}),this.uuid=ts(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new H,n=new hc,r=new us,i=new H(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new U},normalMatrix:{value:new ps}}),this.matrix=new U,this.matrixWorld=new U,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return yc.setFromAxisAngle(e,t),this.quaternion.multiply(yc),this}rotateOnWorldAxis(e,t){return yc.setFromAxisAngle(e,t),this.quaternion.premultiply(yc),this}rotateX(e){return this.rotateOnAxis(Tc,e)}rotateY(e){return this.rotateOnAxis(Ec,e)}rotateZ(e){return this.rotateOnAxis(el,e)}translateOnAxis(e,t){return vc.copy(e).applyQuaternion(this.quaternion),this.position.add(vc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Tc,e)}translateY(e){return this.translateOnAxis(Ec,e)}translateZ(e){return this.translateOnAxis(el,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(bc.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?xc.copy(e):xc.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Sc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bc.lookAt(Sc,xc,this.up):bc.lookAt(xc,Sc,this.up),this.quaternion.setFromRotationMatrix(bc),r&&(bc.extractRotation(r.matrixWorld),yc.setFromRotationMatrix(bc),this.quaternion.premultiply(yc.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(yo(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(tl),rl.child=e,this.dispatchEvent(rl),rl.child=null):yo(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(nl),il.child=e,this.dispatchEvent(il),il.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),bc.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),bc.multiply(e.parent.matrixWorld)),e.applyMatrix4(bc),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(tl),rl.child=e,this.dispatchEvent(rl),rl.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sc,e,Cc),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sc,wc,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};al.DEFAULT_UP=new H(0,1,0),al.DEFAULT_MATRIX_AUTO_UPDATE=!0,al.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ol=class extends al{constructor(){super(),this.isGroup=!0,this.type=`Group`}},sl={type:`move`},cl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ol,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ol,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ol,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(sl)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ol;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ll={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ul={h:0,s:0,l:0},dl={h:0,s:0,l:0};function fl(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var W=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ro){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_s.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=_s.workingColorSpace){return this.r=e,this.g=t,this.b=n,_s.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=_s.workingColorSpace){if(e=rs(e,1),t=ns(t,0,1),n=ns(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=fl(i,r,e+1/3),this.g=fl(i,r,e),this.b=fl(i,r,e-1/3)}return _s.colorSpaceToWorking(this,r),this}setStyle(e,t=ro){function n(t){t!==void 0&&parseFloat(t)<1&&B(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:B(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);B(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ro){let n=ll[e.toLowerCase()];return n===void 0?B(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vs(e.r),this.g=vs(e.g),this.b=vs(e.b),this}copyLinearToSRGB(e){return this.r=ys(e.r),this.g=ys(e.g),this.b=ys(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ro){return _s.workingToColorSpace(pl.copy(this),e),Math.round(ns(pl.r*255,0,255))*65536+Math.round(ns(pl.g*255,0,255))*256+Math.round(ns(pl.b*255,0,255))}getHexString(e=ro){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_s.workingColorSpace){_s.workingToColorSpace(pl.copy(this),t);let n=pl.r,r=pl.g,i=pl.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=_s.workingColorSpace){return _s.workingToColorSpace(pl.copy(this),t),e.r=pl.r,e.g=pl.g,e.b=pl.b,e}getStyle(e=ro){_s.workingToColorSpace(pl.copy(this),e);let t=pl.r,n=pl.g,r=pl.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ul),this.setHSL(ul.h+e,ul.s+t,ul.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ul),e.getHSL(dl);let n=is(ul.h,dl.h,t),r=is(ul.s,dl.s,t),i=is(ul.l,dl.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pl=new W;W.NAMES=ll;var ml=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new W(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},hl=class extends al{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hc,this.environmentIntensity=1,this.environmentRotation=new hc,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},gl=new H,_l=new H,vl=new H,yl=new H,bl=new H,xl=new H,Sl=new H,Cl=new H,wl=new H,Tl=new H,El=new tc,eu=new tc,tu=new tc,nu=class e{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),gl.subVectors(e,t),r.cross(gl);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){gl.subVectors(r,t),_l.subVectors(n,t),vl.subVectors(e,t);let a=gl.dot(gl),o=gl.dot(_l),s=gl.dot(vl),c=_l.dot(_l),l=_l.dot(vl),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,yl)!==null&&yl.x>=0&&yl.y>=0&&yl.x+yl.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,yl)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,yl.x),s.addScaledVector(a,yl.y),s.addScaledVector(o,yl.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return El.setScalar(0),eu.setScalar(0),tu.setScalar(0),El.fromBufferAttribute(e,t),eu.fromBufferAttribute(e,n),tu.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(El,i.x),a.addScaledVector(eu,i.y),a.addScaledVector(tu,i.z),a}static isFrontFacing(e,t,n,r){return gl.subVectors(n,t),_l.subVectors(e,t),gl.cross(_l).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gl.subVectors(this.c,this.b),_l.subVectors(this.a,this.b),gl.cross(_l).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;bl.subVectors(r,n),xl.subVectors(i,n),Cl.subVectors(e,n);let s=bl.dot(Cl),c=xl.dot(Cl);if(s<=0&&c<=0)return t.copy(n);wl.subVectors(e,r);let l=bl.dot(wl),u=xl.dot(wl);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(bl,a);Tl.subVectors(e,i);let f=bl.dot(Tl),p=xl.dot(Tl);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(xl,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Sl.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Sl,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(bl,a).addScaledVector(xl,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ru=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(au.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(au.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=au.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,au):au.fromBufferAttribute(r,t),au.applyMatrix4(e.matrixWorld),this.expandByPoint(au);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ou.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ou.copy(e.boundingBox)),ou.applyMatrix4(e.matrixWorld),this.union(ou)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,au),au.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pu),mu.subVectors(this.max,pu),su.subVectors(e.a,pu),cu.subVectors(e.b,pu),lu.subVectors(e.c,pu),uu.subVectors(cu,su),du.subVectors(lu,cu),fu.subVectors(su,lu);let t=[0,-uu.z,uu.y,0,-du.z,du.y,0,-fu.z,fu.y,uu.z,0,-uu.x,du.z,0,-du.x,fu.z,0,-fu.x,-uu.y,uu.x,0,-du.y,du.x,0,-fu.y,fu.x,0];return!_u(t,su,cu,lu,mu)||(t=[1,0,0,0,1,0,0,0,1],!_u(t,su,cu,lu,mu))?!1:(hu.crossVectors(uu,du),t=[hu.x,hu.y,hu.z],_u(t,su,cu,lu,mu))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,au).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(au).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(iu[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),iu[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),iu[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),iu[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),iu[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),iu[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),iu[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),iu[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(iu)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},iu=[new H,new H,new H,new H,new H,new H,new H,new H],au=new H,ou=new ru,su=new H,cu=new H,lu=new H,uu=new H,du=new H,fu=new H,pu=new H,mu=new H,hu=new H,gu=new H;function _u(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){gu.fromArray(e,a);let o=i.x*Math.abs(gu.x)+i.y*Math.abs(gu.y)+i.z*Math.abs(gu.z),s=t.dot(gu),c=n.dot(gu),l=r.dot(gu);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var vu=new H,yu=new V,bu=0,xu=class extends Co{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bu++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=co,this.updateRanges=[],this.gpuType=Sr,this.version=0,this._normalizationScale=e===void 0?void 0:os(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)yu.fromBufferAttribute(this,t),yu.applyMatrix3(e),this.setXY(t,yu.x,yu.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)vu.fromBufferAttribute(this,t),vu.applyMatrix3(e),this.setXYZ(t,vu.x,vu.y,vu.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)vu.fromBufferAttribute(this,t),vu.applyMatrix4(e),this.setXYZ(t,vu.x,vu.y,vu.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vu.fromBufferAttribute(this,t),vu.applyNormalMatrix(e),this.setXYZ(t,vu.x,vu.y,vu.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vu.fromBufferAttribute(this,t),vu.transformDirection(e),this.setXYZ(t,vu.x,vu.y,vu.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?ss(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?cs(e,this.array):Math.round(e*t)}},Su=class extends xu{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Cu=class extends xu{constructor(e,t,n){super(new Uint32Array(e),t,n)}},G=class extends xu{constructor(e,t,n){super(new Float32Array(e),t,n)}},wu=new ru,Tu=new H,Eu=new H,ed=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?wu.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Tu.subVectors(e,this.center);let t=Tu.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Tu,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Eu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Tu.copy(e.center).add(Eu)),this.expandByPoint(Tu.copy(e.center).sub(Eu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},td=0,nd=new U,rd=new al,id=new H,ad=new ru,od=new ru,sd=new H,cd=class e extends Co{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=ts(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(fo(e)?Cu:Su)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new ps().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return nd.makeRotationFromQuaternion(e),this.applyMatrix4(nd),this}rotateX(e){return nd.makeRotationX(e),this.applyMatrix4(nd),this}rotateY(e){return nd.makeRotationY(e),this.applyMatrix4(nd),this}rotateZ(e){return nd.makeRotationZ(e),this.applyMatrix4(nd),this}translate(e,t,n){return nd.makeTranslation(e,t,n),this.applyMatrix4(nd),this}scale(e,t,n){return nd.makeScale(e,t,n),this.applyMatrix4(nd),this}lookAt(e){return rd.lookAt(e),rd.updateMatrix(),this.applyMatrix4(rd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(id).negate(),this.translate(id.x,id.y,id.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new G(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&B(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ru);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)yo(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ad.setFromBufferAttribute(n),this.morphTargetsRelative?(sd.addVectors(this.boundingBox.min,ad.min),this.boundingBox.expandByPoint(sd),sd.addVectors(this.boundingBox.max,ad.max),this.boundingBox.expandByPoint(sd)):(this.boundingBox.expandByPoint(ad.min),this.boundingBox.expandByPoint(ad.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&yo(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ed);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)yo(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new H,1/0);else if(e){let n=this.boundingSphere.center;if(ad.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];od.setFromBufferAttribute(n),this.morphTargetsRelative?(sd.addVectors(ad.min,od.min),ad.expandByPoint(sd),sd.addVectors(ad.max,od.max),ad.expandByPoint(sd)):(ad.expandByPoint(od.min),ad.expandByPoint(od.max))}ad.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)sd.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(sd));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)sd.fromBufferAttribute(a,t),o&&(id.fromBufferAttribute(e,t),sd.add(id)),r=Math.max(r,n.distanceToSquared(sd))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&yo(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){yo(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new xu(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new H,s[e]=new H;let l=new H,u=new H,d=new H,f=new V,p=new V,m=new V,h=new H,g=new H;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new H,b=new H,x=new H,S=new H;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new xu(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new H,i=new H,a=new H,o=new H,s=new H,c=new H,l=new H,u=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)sd.fromBufferAttribute(e,t),sd.normalize(),e.setXYZ(t,sd.x,sd.y,sd.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new xu(a,r,i)}if(this.index===null)return B(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},ld=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=co,this.updateRanges=[],this.version=0,this.uuid=ts()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ud(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ud(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ud(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=ts()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var dd=new H,fd=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:os(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)dd.fromBufferAttribute(this,t),dd.applyMatrix4(e),this.setXYZ(t,dd.x,dd.y,dd.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dd.fromBufferAttribute(this,t),dd.applyNormalMatrix(e),this.setXYZ(t,dd.x,dd.y,dd.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dd.fromBufferAttribute(this,t),dd.transformDirection(e),this.setXYZ(t,dd.x,dd.y,dd.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){_o(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new xu(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){_o(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?ss(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?cs(e,this.data.array):Math.round(e*t)}},pd=new H,md=new H,hd=new ps,gd=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=pd.subVectors(n,t).cross(md.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(pd),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||hd.getNormalMatrix(e),r=this.coplanarPoint(pd).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},_d=0,vd=class extends Co{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=ts(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new W(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=so,this.stencilZFail=so,this.stencilZPass=so,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){B(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new W().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new gd().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new V().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new V().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},yd=class extends vd{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new W(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},bd,xd=new H,Sd=new H,Cd=new H,wd=new V,Td=new V,Ed=new U,ef=new H,tf=new H,nf=new H,rf=new V,af=new V,of=new V,sf=class extends al{constructor(e=new yd){if(super(),this.isSprite=!0,this.type=`Sprite`,bd===void 0){bd=new cd;let e=new ld(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);bd.setIndex([0,1,2,0,2,3]),bd.setAttribute(`position`,new fd(e,3,0,!1)),bd.setAttribute(`uv`,new fd(e,2,3,!1))}this.geometry=bd,this.material=e,this.center=new V(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&yo(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),Sd.setFromMatrixScale(this.matrixWorld),Ed.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Cd.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Sd.multiplyScalar(-Cd.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;cf(ef.set(-.5,-.5,0),Cd,a,Sd,r,i),cf(tf.set(.5,-.5,0),Cd,a,Sd,r,i),cf(nf.set(.5,.5,0),Cd,a,Sd,r,i),rf.set(0,0),af.set(1,0),of.set(1,1);let o=e.ray.intersectTriangle(ef,tf,nf,!1,xd);if(o===null&&(cf(tf.set(-.5,.5,0),Cd,a,Sd,r,i),af.set(0,1),(o=e.ray.intersectTriangle(ef,nf,tf,!1,xd))===null))return;let s=e.ray.origin.distanceTo(xd);s<e.near||s>e.far||t.push({distance:s,point:xd.clone(),uv:nu.getInterpolation(xd,ef,tf,nf,rf,af,of,new V),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function cf(e,t,n,r,i,a){wd.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Td.copy(wd):(Td.x=a*wd.x-i*wd.y,Td.y=i*wd.x+a*wd.y),e.copy(t),e.x+=Td.x,e.y+=Td.y,e.applyMatrix4(Ed)}var lf=new H,uf=new H,df=new H,ff=new H,pf=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,lf)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=lf.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(lf.copy(this.origin).addScaledVector(this.direction,t),lf.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){uf.copy(e).add(t).multiplyScalar(.5),df.copy(t).sub(e).normalize(),ff.copy(this.origin).sub(uf);let i=e.distanceTo(t)*.5,a=-this.direction.dot(df),o=ff.dot(this.direction),s=-ff.dot(df),c=ff.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(uf).addScaledVector(df,d),f}intersectSphere(e,t){if(e.radius<0)return null;lf.subVectors(e.center,this.origin);let n=lf.dot(this.direction),r=lf.dot(lf)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,lf)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,I=1/w,ee=T-P*D,te=E-F*D,ne=O-P*A,re=k-F*A,L=j-P*N,ie=M-F*N,ae=L*re-ie*ne,oe=ee*ie-te*L,se=ne*te-re*ee;if(r){if(ae<0||oe<0||se<0)return null}else if((ae<0||oe<0||se<0)&&(ae>0||oe>0||se>0))return null;let ce=ae+oe+se;if(ce===0)return null;let le=I*(ae*D+oe*A+se*N);return(ce>0?le<0:le>0)?null:this.at(le/ce,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mf=class extends vd{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new W(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hc,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},hf=new U,gf=new pf,_f=new ed,vf=new H,yf=new H,bf=new H,xf=new H,Sf=new H,Cf=new H,wf=new H,Tf=new H,K=class extends al{constructor(e=new cd,t=new mf){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Cf.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Sf.fromBufferAttribute(s,e),a?Cf.addScaledVector(Sf,r):Cf.addScaledVector(Sf.sub(t),r))}t.add(Cf)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_f.copy(n.boundingSphere),_f.applyMatrix4(i),gf.copy(e.ray).recast(e.near),_f.containsPoint(gf.origin)===!1&&(gf.intersectSphere(_f,vf)===null||gf.origin.distanceToSquared(vf)>(e.far-e.near)**2)||(hf.copy(i).invert(),gf.copy(e.ray).applyMatrix4(hf),(n.boundingBox===null||gf.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,gf)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=ep(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=ep(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=ep(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=ep(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Ef(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;Tf.copy(s),Tf.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Tf);return c<n.near||c>n.far?null:{distance:c,point:Tf.clone(),object:e}}function ep(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,yf),e.getVertexPosition(c,bf),e.getVertexPosition(l,xf);let u=Ef(e,t,n,r,yf,bf,xf,wf);if(u){let e=new H;nu.getBarycoord(wf,yf,bf,xf,e),i&&(u.uv=nu.getInterpolatedAttribute(i,s,c,l,e,new V)),a&&(u.uv1=nu.getInterpolatedAttribute(a,s,c,l,e,new V)),o&&(u.normal=nu.getInterpolatedAttribute(o,s,c,l,e,new H),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new H,materialIndex:0};nu.getNormal(yf,bf,xf,t.normal),u.face=t,u.barycoord=e}return u}var tp=new tc,np=new tc,rp=new tc,ip=new tc,ap=new U,op=new H,sp=new ed,cp=new U,lp=new pf,up=class extends K{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=or,this.bindMatrix=new U,this.bindMatrixInverse=new U,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ru),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,op),this.boundingBox.expandByPoint(op)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ed),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,op),this.boundingSphere.expandByPoint(op)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sp.copy(this.boundingSphere),sp.applyMatrix4(r),e.ray.intersectsSphere(sp)!==!1&&(cp.copy(r).invert(),lp.copy(e.ray).applyMatrix4(cp),this.boundingBox===null||lp.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,lp))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new tc,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():B(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;np.fromBufferAttribute(r.attributes.skinIndex,e),rp.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(tp.copy(t),t.set(0,0,0,0)):(tp.set(t.x,t.y,t.z,1),t.set(0,0,0)),tp.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=rp.getComponent(e);if(r!==0){let i=np.getComponent(e);ap.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(ip.copy(tp).applyMatrix4(ap),r)}}return t.isVector4&&(t.w=tp.w),t.applyMatrix4(this.bindMatrixInverse)}},dp=class extends al{constructor(){super(),this.isBone=!0,this.type=`Bone`}},fp=class extends ec{constructor(e=null,t=1,n=1,r,i,a,o,s,c=ur,l=ur,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},pp=new U,mp=new U,hp=class e{constructor(e=[],t=[]){this.uuid=ts(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){B(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new U)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new U;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:mp;pp.multiplyMatrices(i,t[r]),pp.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new fp(t,e,e,ii,Sr);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(B(`Skeleton: No bone found with UUID:`,r),i=new dp),this.bones.push(i),this.boneInverses.push(new U().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},gp=class extends xu{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},_p=new U,vp=new U,yp=[],bp=new ru,xp=new U,Sp=new K,Cp=new ed,wp=class extends K{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gp(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,xp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ru),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_p),bp.copy(e.boundingBox).applyMatrix4(_p),this.boundingBox.union(bp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ed),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_p),Cp.copy(e.boundingSphere).applyMatrix4(_p),this.boundingSphere.union(Cp)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Sp.geometry=this.geometry,Sp.material=this.material,Sp.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cp.copy(this.boundingSphere),Cp.applyMatrix4(n),e.ray.intersectsSphere(Cp)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,_p),vp.multiplyMatrices(n,_p),Sp.matrixWorld=vp,Sp.raycast(e,yp);for(let e=0,n=yp.length;e<n;e++){let n=yp[e];n.instanceId=i,n.object=this,t.push(n)}yp.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new gp(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new fp(new Float32Array(r*this.count),r,this.count,si,Sr));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Tp=new ed,Ep=new V(.5,.5),em=new H,tm=class{constructor(e=new gd,t=new gd,n=new gd,r=new gd,i=new gd,a=new gd){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=uo,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Tp.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Tp.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Tp)}intersectsSprite(e){return Tp.center.set(0,0,0),Tp.radius=.7071067811865476+Ep.distanceTo(e.center),Tp.applyMatrix4(e.matrixWorld),this.intersectsSphere(Tp)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(em.x=r.normal.x>0?e.max.x:e.min.x,em.y=r.normal.y>0?e.max.y:e.min.y,em.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(em)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},nm=new U,rm=class e{constructor(){this.coordinateSystem=uo,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];nm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new tm),n[e].setFromProjectionMatrix(nm,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new tm),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},im=class extends vd{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new W(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},am=new H,om=new H,sm=new U,cm=new pf,lm=new ed,um=new H,dm=new H,fm=class extends al{constructor(e=new cd,t=new im){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)am.fromBufferAttribute(t,e-1),om.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=am.distanceTo(om);e.setAttribute(`lineDistance`,new G(n,1))}else B(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lm.copy(n.boundingSphere),lm.applyMatrix4(r),lm.radius+=i,e.ray.intersectsSphere(lm)===!1)return;sm.copy(r).invert(),cm.copy(e.ray).applyMatrix4(sm);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=pm(this,e,cm,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=pm(this,e,cm,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=pm(this,e,cm,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=pm(this,e,cm,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function pm(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(am.fromBufferAttribute(s,i),om.fromBufferAttribute(s,a),n.distanceSqToSegment(am,om,um,dm)>r)return;um.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(um);if(!(c<t.near||c>t.far))return{distance:c,point:dm.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var mm=new H,hm=new H,gm=class extends fm{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)mm.fromBufferAttribute(t,e),hm.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+mm.distanceTo(hm);e.setAttribute(`lineDistance`,new G(n,1))}else B(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},_m=class extends fm{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},vm=class extends vd{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new W(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ym=new U,bm=new pf,xm=new ed,Sm=new H,Cm=class extends al{constructor(e=new cd,t=new vm){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xm.copy(n.boundingSphere),xm.applyMatrix4(r),xm.radius+=i,e.ray.intersectsSphere(xm)===!1)return;ym.copy(r).invert(),bm.copy(e.ray).applyMatrix4(ym);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Sm.fromBufferAttribute(l,n),wm(Sm,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Sm.fromBufferAttribute(l,a),wm(Sm,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function wm(e,t,n,r,i,a,o){let s=bm.distanceSqToPoint(e);if(s<n){let n=new H;bm.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Tm=class extends ec{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Em=class extends ec{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},eh=class extends ec{constructor(e,t,n=xr,r,i,a,o=ur,s=ur,c,l=ai,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Cs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},th=class extends eh{constructor(e,t=xr,n=301,r,i,a=ur,o=ur,s,c=ai){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},nh=class extends ec{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},rh=class e extends cd{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new G(c,3)),this.setAttribute(`normal`,new G(l,3)),this.setAttribute(`uv`,new G(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new H;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ih=class e extends cd{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new H,g=new H;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=.5/r:_===p&&(C=-.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new G(o,3)),this.setAttribute(`normal`,new G(s,3)),this.setAttribute(`uv`,new G(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},ah=class e extends cd{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new H,l=new V;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new G(a,3)),this.setAttribute(`normal`,new G(o,3)),this.setAttribute(`uv`,new G(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},oh=class e extends cd{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new H,_=new H,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new G(u,3)),this.setAttribute(`normal`,new G(d,3)),this.setAttribute(`uv`,new G(f,2));function _(n){let i=p,a=new V,m=new H,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},sh=class e extends oh{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ch=class e extends cd{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new H,r=new H,i=new H;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new H;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new H;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new G(i,3)),this.setAttribute(`normal`,new G(i.slice(),3)),this.setAttribute(`uv`,new G(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new H,t=new H,n=new H,r=new H,o=new V,s=new V,c=new V;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},lh=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){B(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new V:new H);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,r=[],i=[],a=[],o=new H,s=new U;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new H)}i[0]=new H,a[0]=new H;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(ns(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(ns(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},uh=class extends lh{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new V){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},dh=class extends uh{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function fh(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var ph=new H,mh=new H,hh=new fh,gh=new fh,_h=new fh,vh=class extends lh{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new H){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(mh.subVectors(r[0],r[1]).add(r[0]),c=mh);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(ph.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=ph),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),hh.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),gh.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),_h.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(hh.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),gh.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),_h.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(hh.calc(s),gh.calc(s),_h.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function yh(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function bh(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function xh(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var Sh=class extends lh{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(xh(e,r.x,i.x,a.x,o.x),xh(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ch=class extends lh{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(xh(e,r.x,i.x,a.x,o.x),xh(e,r.y,i.y,a.y,o.y),xh(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wh=class extends lh{constructor(e=new V,t=new V){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Th=class extends lh{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Eh=class extends lh{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(bh(e,r.x,i.x,a.x),bh(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},eg=class extends lh{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(bh(e,r.x,i.x,a.x),bh(e,r.y,i.y,a.y),bh(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tg=Object.freeze({__proto__:null,ArcCurve:dh,CatmullRomCurve3:vh,CubicBezierCurve:Sh,CubicBezierCurve3:Ch,EllipseCurve:uh,LineCurve:wh,LineCurve3:Th,QuadraticBezierCurve:Eh,QuadraticBezierCurve3:eg,SplineCurve:class extends lh{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new V){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(yh(o,s.x,c.x,l.x,u.x),yh(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this}}}),ng=class e extends ch{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},rg=class e extends cd{constructor(e=[new V(0,-.5),new V(.5,0),new V(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=ns(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new H,d=new V,f=new H,p=new H,m=new H,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new G(a,3)),this.setAttribute(`uv`,new G(o,2)),this.setAttribute(`normal`,new G(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},ig=class e extends cd{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new G(p,3)),this.setAttribute(`normal`,new G(m,3)),this.setAttribute(`uv`,new G(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},ag=class e extends cd{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new H,p=new V;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new G(s,3)),this.setAttribute(`normal`,new G(c,3)),this.setAttribute(`uv`,new G(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},og=class e extends cd{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new H,d=new H,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new G(p,3)),this.setAttribute(`normal`,new G(m,3)),this.setAttribute(`uv`,new G(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},sg=class e extends cd{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new H,f=new H,p=new H;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new G(c,3)),this.setAttribute(`normal`,new G(l,3)),this.setAttribute(`uv`,new G(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},cg=class e extends cd{constructor(e=new eg(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new H,s=new H,c=new V,l=new H,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),h()})(),this.setIndex(p),this.setAttribute(`position`,new G(u,3)),this.setAttribute(`normal`,new G(d,3)),this.setAttribute(`uv`,new G(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function h(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new tg[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function lg(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(dg(i))i.isRenderTargetTexture?(B(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(dg(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function ug(e){let t={};for(let n=0;n<e.length;n++){let r=lg(e[n]);for(let e in r)t[e]=r[e]}return t}function dg(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function fg(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function pg(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_s.workingColorSpace}var mg={clone:lg,merge:ug},hg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_g=class extends vd{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hg,this.fragmentShader=gg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=lg(e.uniforms),this.uniformsGroups=fg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new W().setHex(r.value);break;case`v2`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new tc().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new ps().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new U().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},vg=class extends _g{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},yg=class extends vd{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new W(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hc,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},bg=class extends yg{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new V(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ns(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new W(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new W(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new W(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return bo(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){bo(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},xg=class extends vd{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new W(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hc,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Sg=class extends vd{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=no,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Cg=class extends vd{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function wg(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Tg(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function Eg(e){let t=e.length,n=Array(t);for(let e=0;e!==t;++e)n[e]=e;return n.sort(function(t,n){return e[t]-e[n]}),n}function e_(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}function t_(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do(o=a[r])!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do(o=a[r])!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do(o=a[r])!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}}var n_=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},r_=class extends n_{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ta,endingEnd:Ta}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ea:i=e,o=2*t-n;break;case eo:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Ea:a=e,s=2*n-t;break;case eo:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},i_=class extends n_{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},a_=class extends n_{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},o_=class extends n_{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=l_(n,t,g,y,r);i[p]=s_(x,o,_,b,m)}return i}};function s_(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function c_(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function l_(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=s_(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=c_(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var u_=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=wg(t,this.TimeBufferType),this.values=wg(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:wg(e.times,Array),values:wg(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Tg(e.settings)&&(n.settings={inTangents:wg(e.settings.inTangents,Array),outTangents:wg(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new a_(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new i_(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new r_(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new o_(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case xa:t=this.InterpolantFactoryMethodDiscrete;break;case Sa:t=this.InterpolantFactoryMethodLinear;break;case Ca:t=this.InterpolantFactoryMethodSmooth;break;case wa:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return B(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xa;case this.InterpolantFactoryMethodLinear:return Sa;case this.InterpolantFactoryMethodSmooth:return Ca;case this.InterpolantFactoryMethodBezier:return wa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Tg(this.settings)&&(d_(this.settings.inTangents,e),d_(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Tg(this.settings)&&(f_(this.settings.inTangents,e),f_(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(yo(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(yo(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){yo(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){yo(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&po(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){yo(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ca,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Tg(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function d_(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function f_(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}u_.prototype.ValueTypeName=``,u_.prototype.TimeBufferType=Float32Array,u_.prototype.ValueBufferType=Float32Array,u_.prototype.DefaultInterpolation=Sa;var p_=class extends u_{constructor(e,t,n){super(e,t,n)}};p_.prototype.ValueTypeName=`bool`,p_.prototype.ValueBufferType=Array,p_.prototype.DefaultInterpolation=xa,p_.prototype.InterpolantFactoryMethodLinear=void 0,p_.prototype.InterpolantFactoryMethodSmooth=void 0;var m_=class extends u_{constructor(e,t,n,r){super(e,t,n,r)}};m_.prototype.ValueTypeName=`color`;var h_=class extends u_{constructor(e,t,n,r){super(e,t,n,r)}};h_.prototype.ValueTypeName=`number`;var g_=class extends n_{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)us.slerpFlat(i,0,a,c-o,a,c,s);return i}},__=class extends u_{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new g_(this.times,this.values,this.getValueSize(),e)}};__.prototype.ValueTypeName=`quaternion`,__.prototype.InterpolantFactoryMethodSmooth=void 0;var v_=class extends u_{constructor(e,t,n){super(e,t,n)}};v_.prototype.ValueTypeName=`string`,v_.prototype.ValueBufferType=Array,v_.prototype.DefaultInterpolation=xa,v_.prototype.InterpolantFactoryMethodLinear=void 0,v_.prototype.InterpolantFactoryMethodSmooth=void 0;var y_=class extends u_{constructor(e,t,n,r){super(e,t,n,r)}};y_.prototype.ValueTypeName=`vector`;var b_=class{constructor(e=``,t=-1,n=[],r=to){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=ts(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(S_(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(u_.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=Eg(o);o=e_(o,1,c),s=e_(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new h_(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let t=e;n=t.geometry&&t.geometry.animations||t.animations}for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function x_(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return h_;case`vector`:case`vector2`:case`vector3`:case`vector4`:return y_;case`color`:return m_;case`quaternion`:return __;case`bool`:case`boolean`:return p_;case`string`:return v_}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}function S_(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=x_(e.type),n;if(e.times===void 0){let t=[],n=[];t_(e.keys,t,n,`value`),e.times=t,e.values=n}return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),Tg(e.settings)&&(n.settings={inTangents:wg(e.settings.inTangents,Float32Array),outTangents:wg(e.settings.outTangents,Float32Array)}),n}var C_={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(w_(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!w_(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function w_(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var T_=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},E_=class{constructor(e){this.manager=e===void 0?T_:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};E_.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var e1={},t1=class extends Error{constructor(e,t){super(e),this.response=t}},n1=class extends E_{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=C_.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(e1[e]!==void 0){e1[e].push({onLoad:t,onProgress:n,onError:r});return}e1[e]=[],e1[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&B(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=e1[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new t1(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{C_.add(`file:${e}`,t);let n=e1[e];delete e1[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=e1[e];if(n===void 0)throw this.manager.itemError(e),t;delete e1[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},r1=new WeakMap,i1=class extends E_{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=C_.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=r1.get(a);e===void 0&&(e=[],r1.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=mo(`img`);function s(){l(),t&&t(this);let n=r1.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}r1.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),C_.remove(`image:${e}`);let n=r1.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}r1.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),C_.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},a1=class extends E_{constructor(e){super(e)}load(e,t,n,r){let i=new ec,a=new i1(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},o1=class extends al{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new W(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},s1=class extends o1{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(al.DEFAULT_UP),this.updateMatrix(),this.groundColor=new W(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},c1=new U,l1=new H,u1=new H,d1=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new V(512,512),this.mapType=gr,this.map=null,this.mapPass=null,this.matrix=new U,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new tm,this._frameExtents=new V(1,1),this._viewportCount=1,this._viewports=[new tc(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;l1.setFromMatrixPosition(e.matrixWorld),t.position.copy(l1),u1.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(u1),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){c1.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(c1,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(c1)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},f1=new H,p1=new us,m1=new H,h1=class extends al{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new U,this.projectionMatrix=new U,this.projectionMatrixInverse=new U,this.coordinateSystem=uo,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(f1,p1,m1),m1.x===1&&m1.y===1&&m1.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(f1,p1,m1.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(f1,p1,m1),m1.x===1&&m1.y===1&&m1.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(f1,p1,m1.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},g1=new H,_1=new V,v1=new V,y1=class extends h1{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=es*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Eo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return es*2*Math.atan(Math.tan(Eo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){g1.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(g1.x,g1.y).multiplyScalar(-e/g1.z),g1.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(g1.x,g1.y).multiplyScalar(-e/g1.z)}getViewSize(e,t){return this.getViewBounds(e,_1,v1),t.subVectors(v1,_1)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Eo*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},b1=class extends d1{constructor(){super(new y1(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=es*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},x1=class extends o1{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(al.DEFAULT_UP),this.updateMatrix(),this.target=new al,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new b1}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},S1=class extends d1{constructor(){super(new y1(90,1,.5,500)),this.isPointLightShadow=!0}},C1=class extends o1{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new S1}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},w1=class extends h1{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},T1=class extends d1{constructor(){super(new w1(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},E1=class extends o1{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(al.DEFAULT_UP),this.updateMatrix(),this.target=new al,this.shadow=new T1}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},e0=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},t0=new WeakMap,n0=class extends E_{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&B(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&B(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=C_.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{t0.has(a)===!0?(r&&r(t0.get(a)),i.manager.itemError(e),i.manager.itemEnd(e)):(t&&t(n),i.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return C_.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),t0.set(s,t),C_.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});C_.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},r0=-90,i0=1,a0=class extends al{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new y1(r0,i0,e,t);r.layers=this.layers,this.add(r);let i=new y1(r0,i0,e,t);i.layers=this.layers,this.add(i);let a=new y1(r0,i0,e,t);a.layers=this.layers,this.add(a);let o=new y1(r0,i0,e,t);o.layers=this.layers,this.add(o);let s=new y1(r0,i0,e,t);s.layers=this.layers,this.add(s);let c=new y1(r0,i0,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},o0=class extends y1{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},s0=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=c0.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function c0(){this._document.hidden===!1&&this.reset()}var l0=RegExp(`[\\[\\]\\.:\\/]`,`g`),u0=`[^\\[\\]\\.:\\/]`,d0=`((?:WC+[\\/:])*)`.replace(`WC`,u0),f0=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,u0),p0=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,u0),m0=RegExp(`^`+d0+`([^\\[\\]:\\/]+)?`+f0+p0+`$`),h0=[`material`,`materials`,`bones`,`map`],g0=class{constructor(e,t,n){let r=n||_0.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},_0=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(l0,``)}static parseTrackName(e){let t=m0.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);h0.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){B(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){yo(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){yo(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){yo(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){yo(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){yo(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){yo(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){yo(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){yo(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){yo(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){yo(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_0.Composite=g0,_0.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},_0.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},_0.prototype.GetterByBindingType=[_0.prototype._getValue_direct,_0.prototype._getValue_array,_0.prototype._getValue_arrayElement,_0.prototype._getValue_toArray],_0.prototype.SetterByBindingTypeAndVersioning=[[_0.prototype._setValue_direct,_0.prototype._setValue_direct_setNeedsUpdate,_0.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_0.prototype._setValue_array,_0.prototype._setValue_array_setNeedsUpdate,_0.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_0.prototype._setValue_arrayElement,_0.prototype._setValue_arrayElement_setNeedsUpdate,_0.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_0.prototype._setValue_fromArray,_0.prototype._setValue_fromArray_setNeedsUpdate,_0.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],nr=class{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},nr.prototype.isMatrix2=!0;function v0(e,t,n,r){let i=y0(r);switch(n){case ni:return e*t;case si:case ci:return e*t/i.components*i.byteLength;case li:case ui:return e*t*2/i.components*i.byteLength;case ri:return e*t*3/i.components*i.byteLength;case ii:case di:return e*t*4/i.components*i.byteLength;case fi:case pi:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case mi:case hi:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case _i:case yi:return Math.max(e,16)*Math.max(t,8)/4;case gi:case vi:return Math.max(e,8)*Math.max(t,8)/2;case bi:case xi:case Ci:case wi:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Si:case Ti:case Ei:case ea:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ta:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case na:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ra:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ia:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case aa:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case oa:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case sa:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ca:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case la:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ua:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case da:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case fa:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case pa:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ma:case ha:case ga:return Math.ceil(e/4)*Math.ceil(t/4)*16;case _a:case va:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ya:case ba:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function y0(e){switch(e){case gr:case _r:return{byteLength:1,components:1};case yr:case vr:case Cr:return{byteLength:2,components:1};case wr:case Tr:return{byteLength:2,components:4};case xr:case br:case Sr:return{byteLength:4,components:1};case ei:case ti:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?B(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function b0(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function x0(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var S0={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},q={common:{diffuse:{value:new W(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new ps},alphaMap:{value:null},alphaMapTransform:{value:new ps},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ps}},envmap:{envMap:{value:null},envMapRotation:{value:new ps},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ps}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ps}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ps},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ps},normalScale:{value:new V(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ps},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ps}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ps}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ps}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new W(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new W(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ps},alphaTest:{value:0},uvTransform:{value:new ps}},sprite:{diffuse:{value:new W(0xffffff)},opacity:{value:1},center:{value:new V(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ps},alphaMap:{value:null},alphaMapTransform:{value:new ps},alphaTest:{value:0}}},C0={basic:{uniforms:ug([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:S0.meshbasic_vert,fragmentShader:S0.meshbasic_frag},lambert:{uniforms:ug([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new W(0)},envMapIntensity:{value:1}}]),vertexShader:S0.meshlambert_vert,fragmentShader:S0.meshlambert_frag},phong:{uniforms:ug([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new W(0)},specular:{value:new W(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:S0.meshphong_vert,fragmentShader:S0.meshphong_frag},standard:{uniforms:ug([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new W(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:S0.meshphysical_vert,fragmentShader:S0.meshphysical_frag},toon:{uniforms:ug([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new W(0)}}]),vertexShader:S0.meshtoon_vert,fragmentShader:S0.meshtoon_frag},matcap:{uniforms:ug([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:S0.meshmatcap_vert,fragmentShader:S0.meshmatcap_frag},points:{uniforms:ug([q.points,q.fog]),vertexShader:S0.points_vert,fragmentShader:S0.points_frag},dashed:{uniforms:ug([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:S0.linedashed_vert,fragmentShader:S0.linedashed_frag},depth:{uniforms:ug([q.common,q.displacementmap]),vertexShader:S0.depth_vert,fragmentShader:S0.depth_frag},normal:{uniforms:ug([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:S0.meshnormal_vert,fragmentShader:S0.meshnormal_frag},sprite:{uniforms:ug([q.sprite,q.fog]),vertexShader:S0.sprite_vert,fragmentShader:S0.sprite_frag},background:{uniforms:{uvTransform:{value:new ps},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:S0.background_vert,fragmentShader:S0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ps}},vertexShader:S0.backgroundCube_vert,fragmentShader:S0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:S0.cube_vert,fragmentShader:S0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:S0.equirect_vert,fragmentShader:S0.equirect_frag},distance:{uniforms:ug([q.common,q.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:S0.distance_vert,fragmentShader:S0.distance_frag},shadow:{uniforms:ug([q.lights,q.fog,{color:{value:new W(0)},opacity:{value:1}}]),vertexShader:S0.shadow_vert,fragmentShader:S0.shadow_frag}};C0.physical={uniforms:ug([C0.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ps},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ps},clearcoatNormalScale:{value:new V(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ps},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ps},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ps},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ps},sheen:{value:0},sheenColor:{value:new W(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ps},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ps},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ps},transmissionSamplerSize:{value:new V},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ps},attenuationDistance:{value:0},attenuationColor:{value:new W(0)},specularColor:{value:new W(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ps},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ps},anisotropyVector:{value:new V},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ps}}]),vertexShader:S0.meshphysical_vert,fragmentShader:S0.meshphysical_frag};var w0={r:0,b:0,g:0},T0=new U,E0=new ps;E0.set(-1,0,0,0,1,0,0,0,1);function ev(e,t,n,r,i,a){let o=new W(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(w0,pg(e)),n.buffers.color.setClear(w0.r,w0.g,w0.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new K(new rh(1,1,1),new _g({name:`BackgroundCubeMaterial`,uniforms:lg(C0.backgroundCube.uniforms),vertexShader:C0.backgroundCube.vertexShader,fragmentShader:C0.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(T0.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(E0),l.material.toneMapped=_s.getTransfer(i.colorSpace)!==oo,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new K(new ig(2,2),new _g({name:`BackgroundMaterial`,uniforms:lg(C0.background.uniforms),vertexShader:C0.background.vertexShader,fragmentShader:C0.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=_s.getTransfer(i.colorSpace)!==oo,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function tv(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function nv(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function rv(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(B(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&B(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&B(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function iv(e){let t=this,n=null,r=0,i=!1,a=!1,o=new gd,s=new ps,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var av=class extends rc{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Tm(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new rh(5,5,5),i=new _g({name:`CubemapFromEquirect`,uniforms:lg(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new K(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=pr),new a0(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},ov=256,sv=3,cv=20,lv=256,uv=16,dv=3,fv=new H,pv=new W,mv=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new a0(1,10,null),this._boxMesh=new K(new rh(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=fv}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(pv));let h=new a0(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ov,as(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?ov:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=hv(e,!1,!1),n=Math.log2(e)-sv;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=hv(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=xv()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=bv()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=_v(),this._integrationMaterial=vv());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/uv);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-dv)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(lv*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=yv());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function hv(e,t,n){return new av(e,{minFilter:hr,generateMipmaps:t,type:Cr,colorSpace:io,depthBuffer:n})}function gv(e,t,n){return new _g({name:e,uniforms:t,vertexShader:S0.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function _v(){return gv(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lv}u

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
	`)}function vv(){return gv(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:uv}},`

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
	`)}function yv(){return gv(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${cv}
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
	`)}function bv(){return gv(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function xv(){return gv(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Sv(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new av(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new mv(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new mv(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function Cv(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&bo(`WebGLRenderer: `+e+` extension not supported.`),t}}}function wv(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Cu:Su)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function Tv(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Ev(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:yo(`WebGLInfo: Unknown draw mode:`,r)}}}}function ey(e,t,n){let r=new WeakMap,i=new tc;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new ic(h,p,m,u);g.type=Sr,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new V(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function ty(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var ny={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function ry(e,t,n,r,i,a){let o=new rc(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new cd;u.setAttribute(`position`,new G([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new G([0,2,0,0,2,0],2));let d=new vg({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new K(u,d),p=new w1(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new rc(t,n,{type:Cr,depthBuffer:!1,stencilBuffer:!1}),c=new rc(t,n,{type:Cr,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new eh(t,n),a===!0&&(l.format=oi,l.type=Er)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},_s.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=ny[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var iy=new ec,ay=new eh(1,1),oy=new th(1),sy=new ic,cy=new ac,ly=new Tm,uy=[],dy=[],fy=new Float32Array(16),py=new Float32Array(9),my=new Float32Array(4);function hy(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=uy[i];if(a===void 0&&(a=new Float32Array(i),uy[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function gy(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function _y(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function vy(e,t){let n=dy[t];n===void 0&&(n=new Int32Array(t),dy[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function yy(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function by(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(gy(n,t))return;e.uniform2fv(this.addr,t),_y(n,t)}}function xy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(gy(n,t))return;e.uniform3fv(this.addr,t),_y(n,t)}}function Sy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(gy(n,t))return;e.uniform4fv(this.addr,t),_y(n,t)}}function Cy(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(gy(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),_y(n,t)}else{if(gy(n,r))return;my.set(r),e.uniformMatrix2fv(this.addr,!1,my),_y(n,r)}}function wy(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(gy(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),_y(n,t)}else{if(gy(n,r))return;py.set(r),e.uniformMatrix3fv(this.addr,!1,py),_y(n,r)}}function Ty(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(gy(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),_y(n,t)}else{if(gy(n,r))return;fy.set(r),e.uniformMatrix4fv(this.addr,!1,fy),_y(n,r)}}function Ey(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function e2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(gy(n,t))return;e.uniform2iv(this.addr,t),_y(n,t)}}function t2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(gy(n,t))return;e.uniform3iv(this.addr,t),_y(n,t)}}function n2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(gy(n,t))return;e.uniform4iv(this.addr,t),_y(n,t)}}function r2(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function i2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(gy(n,t))return;e.uniform2uiv(this.addr,t),_y(n,t)}}function a2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(gy(n,t))return;e.uniform3uiv(this.addr,t),_y(n,t)}}function o2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(gy(n,t))return;e.uniform4uiv(this.addr,t),_y(n,t)}}function s2(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function c2(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?s2(ay):iy,n.setTexture2D(t||a,i)}function l2(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||cy,i)}function u2(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?s2(oy):ly,n.setTextureCube(t||a,i)}function d2(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||sy,i)}function f2(e){switch(e){case 5126:return yy;case 35664:return by;case 35665:return xy;case 35666:return Sy;case 35674:return Cy;case 35675:return wy;case 35676:return Ty;case 5124:case 35670:return Ey;case 35667:case 35671:return e2;case 35668:case 35672:return t2;case 35669:case 35673:return n2;case 5125:return r2;case 36294:return i2;case 36295:return a2;case 36296:return o2;case 35678:case 36198:case 36298:case 36306:case 35682:return c2;case 35679:case 36299:case 36307:return l2;case 35680:case 36300:case 36308:case 36293:return u2;case 36289:case 36303:case 36311:case 36292:return d2}}function p2(e,t){e.uniform1fv(this.addr,t)}function m2(e,t){let n=hy(t,this.size,2);e.uniform2fv(this.addr,n)}function h2(e,t){let n=hy(t,this.size,3);e.uniform3fv(this.addr,n)}function g2(e,t){let n=hy(t,this.size,4);e.uniform4fv(this.addr,n)}function _2(e,t){let n=hy(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function v2(e,t){let n=hy(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function y2(e,t){let n=hy(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function b2(e,t){e.uniform1iv(this.addr,t)}function x2(e,t){e.uniform2iv(this.addr,t)}function S2(e,t){e.uniform3iv(this.addr,t)}function C2(e,t){e.uniform4iv(this.addr,t)}function w2(e,t){e.uniform1uiv(this.addr,t)}function T2(e,t){e.uniform2uiv(this.addr,t)}function E2(e,t){e.uniform3uiv(this.addr,t)}function e4(e,t){e.uniform4uiv(this.addr,t)}function t4(e,t,n){let r=this.cache,i=t.length,a=vy(n,i),o;gy(r,a)||(e.uniform1iv(this.addr,a),_y(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?s2(ay):iy;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function n4(e,t,n){let r=this.cache,i=t.length,a=vy(n,i);gy(r,a)||(e.uniform1iv(this.addr,a),_y(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||cy,a[e])}function r4(e,t,n){let r=this.cache,i=t.length,a=vy(n,i),o;gy(r,a)||(e.uniform1iv(this.addr,a),_y(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?s2(oy):ly;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function i4(e,t,n){let r=this.cache,i=t.length,a=vy(n,i);gy(r,a)||(e.uniform1iv(this.addr,a),_y(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||sy,a[e])}function a4(e){switch(e){case 5126:return p2;case 35664:return m2;case 35665:return h2;case 35666:return g2;case 35674:return _2;case 35675:return v2;case 35676:return y2;case 5124:case 35670:return b2;case 35667:case 35671:return x2;case 35668:case 35672:return S2;case 35669:case 35673:return C2;case 5125:return w2;case 36294:return T2;case 36295:return E2;case 36296:return e4;case 35678:case 36198:case 36298:case 36306:case 35682:return t4;case 35679:case 36299:case 36307:return n4;case 35680:case 36300:case 36308:case 36293:return r4;case 36289:case 36303:case 36311:case 36292:return i4}}var o4=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=f2(t.type)}},s4=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=a4(t.type)}},c4=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},l4=/(\w+)(\])?(\[|\.)?/g;function u4(e,t){e.seq.push(t),e.map[t.id]=t}function d4(e,t,n){let r=e.name,i=r.length;for(l4.lastIndex=0;;){let a=l4.exec(r),o=l4.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){u4(n,l===void 0?new o4(s,e,t):new s4(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new c4(s),u4(n,e)),n=e}}}var f4=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);d4(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function p4(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var m4=37297,h4=0;function g4(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var _4=new ps;function v4(e){_s._getMatrix(_4,_s.workingColorSpace,e);let t=`mat3( ${_4.elements.map(e=>e.toFixed(4))} )`;switch(_s.getTransfer(e)){case ao:return[t,`LinearTransferOETF`];case oo:return[t,`sRGBTransferOETF`];default:return B(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function y4(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+g4(e.getShaderSource(t),r)}return i}var b4={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},x4=new H;function S4(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function C4(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function w4(e){return e!==``}function T4(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function E4(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var e3=/^[ \t]*#include +<([\w\d./]+)>/gm;function t3(e){return e.replace(e3,n3)}function n3(e,t){let n=S0[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return t3(n)}var r3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function i3(e){return e.replace(r3,a3)}function a3(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function o3(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var s3={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},c3={302:`ENVMAP_MODE_REFRACTION`},l3={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function u3(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return s3[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:c3[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:l3[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(w4).join(`
`),p=S4(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(w4).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(w4).join(`
`)).length>0&&(g+=`
`)):(h=[o3(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(w4).join(`
`),g=[o3(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:S0.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=b4[t];return n===void 0?(B(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,S0.colorspace_pars_fragment,function(e,t){let n=v4(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(_s.getLuminanceCoefficients(x4),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${x4.x.toFixed(4)}, ${x4.y.toFixed(4)}, ${x4.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(w4).join(`
`)),o=t3(o),o=T4(o,n),o=E4(o,n),s=t3(s),s=T4(s,n),s=E4(s,n),o=i3(o),s=i3(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=p4(i,i.VERTEX_SHADER,v),x=p4(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=y4(i,b,`vertex`),n=y4(i,x,`fragment`);yo(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):B(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new f4(i,m),w=C4(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,m4)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=h4++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var d3=0,f3=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new p3(e),t.set(e,n)),n}},p3=class{constructor(e){this.id=d3++,this.code=e,this.usedTimes=0}};function m3(e,t,n,r,i,a){let o=new gc,s=new f3,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&B(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=C0[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,F=!!i.map,I=!!i.matcap,ee=!!x,te=ee&&x.isPMREMTexture===!0,ne=!!i.aoMap,re=!!i.lightMap,L=!!i.bumpMap&&i.wireframe===!1,ie=!!i.normalMap,ae=!!i.displacementMap,oe=!!i.emissiveMap,se=!!i.metalnessMap,ce=!!i.roughnessMap,le=i.anisotropy>0,ue=i.clearcoat>0,de=i.diffuseRoughness>0,fe=i.dispersion>0,pe=i.retroreflectivity>0,me=i.iridescence>0,he=i.sheen>0,ge=i.transmission>0,_e=le&&!!i.anisotropyMap,ve=ue&&!!i.clearcoatMap,ye=ue&&!!i.clearcoatNormalMap,be=ue&&!!i.clearcoatRoughnessMap,R=de&&!!i.diffuseRoughnessMap,xe=me&&!!i.iridescenceMap,Se=me&&!!i.iridescenceThicknessMap,Ce=he&&!!i.sheenColorMap,z=he&&!!i.sheenRoughnessMap,we=!!i.specularMap,Te=!!i.specularColorMap,Ee=!!i.specularIntensityMap,et=ge&&!!i.transmissionMap,tt=ge&&!!i.thicknessMap,nt=!!i.gradientMap,rt=!!i.alphaMap,it=i.alphaTest>0,at=!!i.alphaHash,ot=!!i.extensions,st=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(st=e.toneMapping);let ct=te?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,lt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:_s.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:F,matcap:I,envMap:ee,envMapMode:ee&&x.mapping,envMapPMREM:te,envMapMaxLod:te?ct.length-1:null,envMapSize:te?ct[0].width:null,aoMap:ne,lightMap:re,bumpMap:L,normalMap:ie,displacementMap:ae,emissiveMap:oe,normalMapObjectSpace:ie&&i.normalMapType===1,normalMapTangentSpace:ie&&i.normalMapType===0,packedNormalMap:ie&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:se,roughnessMap:ce,anisotropy:le,anisotropyMap:_e,clearcoat:ue,clearcoatMap:ve,clearcoatNormalMap:ye,clearcoatRoughnessMap:be,diffuseRoughness:de,diffuseRoughnessMap:R,dispersion:fe,retroreflection:pe,iridescence:me,iridescenceMap:xe,iridescenceThicknessMap:Se,sheen:he,sheenColorMap:Ce,sheenRoughnessMap:z,specularMap:we,specularColorMap:Te,specularIntensityMap:Ee,transmission:ge,transmissionMap:et,thicknessMap:tt,gradientMap:nt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:rt,alphaTest:it,alphaHash:at,combine:i.combine,mapUv:F&&p(i.map.channel),aoMapUv:ne&&p(i.aoMap.channel),lightMapUv:re&&p(i.lightMap.channel),bumpMapUv:L&&p(i.bumpMap.channel),normalMapUv:ie&&p(i.normalMap.channel),displacementMapUv:ae&&p(i.displacementMap.channel),emissiveMapUv:oe&&p(i.emissiveMap.channel),metalnessMapUv:se&&p(i.metalnessMap.channel),roughnessMapUv:ce&&p(i.roughnessMap.channel),anisotropyMapUv:_e&&p(i.anisotropyMap.channel),clearcoatMapUv:ve&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ye&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:R&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:xe&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:z&&p(i.sheenRoughnessMap.channel),specularMapUv:we&&p(i.specularMap.channel),specularColorMapUv:Te&&p(i.specularColorMap.channel),specularIntensityMapUv:Ee&&p(i.specularIntensityMap.channel),transmissionMapUv:et&&p(i.transmissionMap.channel),thicknessMapUv:tt&&p(i.thicknessMap.channel),alphaMapUv:rt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ie||le),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(F||rt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ie===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:st,decodeVideoTexture:F&&i.map.isVideoTexture===!0&&_s.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:oe&&i.emissiveMap.isVideoTexture===!0&&_s.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ot&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ot&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return lt.vertexUv1s=c.has(1),lt.vertexUv2s=c.has(2),lt.vertexUv3s=c.has(3),c.clear(),lt},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(m(n,t),h(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=C0[t];n=mg.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new u3(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function h3(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function g3(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function _3(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function v3(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||g3),r.length>1&&r.sort(t||_3),i.length>1&&i.sort(t||_3)}}}function y3(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new v3,e.set(t,[i])):n>=r.length?(i=new v3,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function b3(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new H,color:new W};break;case`SpotLight`:n={position:new H,direction:new H,color:new W,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new H,color:new W,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new H,skyColor:new W,groundColor:new W};break;case`RectAreaLight`:n={color:new W,position:new H,halfWidth:new H,halfHeight:new H}}return e[t.id]=n,n}}}function x3(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var S3=0;function C3(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function w3(e){let t=new b3,n=x3(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new H);let i=new H,a=new U,o=new U;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(C3);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=q.LTC_FLOAT_1,r.rectAreaLTC2=q.LTC_FLOAT_2):(r.rectAreaLTC1=q.LTC_HALF_1,r.rectAreaLTC2=q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=S3++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function T3(e){let t=new w3(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function E3(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new T3(e),t.set(n,[a])):r>=i.length?(a=new T3(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var e6=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,t6=`uniform sampler2D shadow_pass;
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
}`,n6=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],r6=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],i6=new U,a6=new H,o6=new H;function s6(e,t,n){let r=new tm,i=new V,a=new V,o=new tc,s=new Sg,c=new Cg,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new _g({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new V},radius:{value:4}},vertexShader:e6,fragmentShader:t6}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new cd;m.setAttribute(`position`,new xu(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new K(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(B(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){B(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){B(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new rc(i.x,i.y,{format:li,type:Cr,minFilter:pr,magFilter:pr,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new eh(i.x,i.y,Sr),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=ai,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=ur,d.map.depthTexture.magFilter=ur}else l.isPointLight?(d.map=new av(i.x),d.map.depthTexture=new th(i.x,xr)):(d.map=new rc(i.x,i.y),d.map.depthTexture=new eh(i.x,i.y,xr)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=ai,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=pr,d.map.depthTexture.magFilter=pr):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=ur,d.map.depthTexture.magFilter=ur);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),a6.setFromMatrixPosition(l.matrixWorld),e.position.copy(a6),o6.copy(e.position),o6.add(n6[t]),e.up.copy(r6[t]),e.lookAt(o6),e.updateMatrixWorld(),n.makeTranslation(-a6.x,-a6.y,-a6.z),i6.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(i6,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new rc(i.x,i.y,{format:li,type:Cr}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function c6(e,t){let n=new function(){let t=!1,n=new tc,r=null,i=new tc(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?L(e.DEPTH_TEST):ie(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=So[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?L(e.STENCIL_TEST):ie(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},F=e.getParameter(e.SCISSOR_BOX),I=e.getParameter(e.VIEWPORT),ee=new tc().fromArray(F),te=new tc().fromArray(I);function ne(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let re={};re[e.TEXTURE_2D]=ne(e.TEXTURE_2D,e.TEXTURE_2D,1),re[e.TEXTURE_CUBE_MAP]=ne(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[e.TEXTURE_2D_ARRAY]=ne(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),re[e.TEXTURE_3D]=ne(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),L(e.DEPTH_TEST),r.setFunc(3),ce(!1),le(1),L(e.CULL_FACE),se(0);function L(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ie(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ae={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ae[103]=e.MIN,ae[104]=e.MAX;let oe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function se(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ie(e.BLEND),p=!1);else if(p===!1&&(L(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:yo(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:yo(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:yo(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:yo(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a=a||n,o=o||r,s=s||i,(n!==h||a!==v)&&(e.blendEquationSeparate(ae[n],ae[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(oe[r],oe[i],oe[o],oe[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ce(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function le(t){t===0?ie(e.CULL_FACE):(L(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ue(t,n,i){t?(L(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ie(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:L,disable:ie,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:se,setMaterial:function(t,a){t.side===2?ie(e.CULL_FACE):L(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ce(o),t.blending===1&&t.transparent===!1?se(0):se(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ue(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?L(e.SAMPLE_ALPHA_TO_COVERAGE):ie(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ce,setCullFace:le,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:ue,setScissorTest:function(t){t?L(e.SCISSOR_TEST):ie(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||re[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){yo(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){yo(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){yo(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){yo(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){yo(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){yo(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){yo(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){yo(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){yo(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){yo(`WebGLState:`,e)}},scissor:function(t){ee.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ee.copy(t))},viewport:function(t){te.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),te.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ee.set(0,0,e.canvas.width,e.canvas.height),te.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function l6(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new V,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):mo(`canvas`)}function v(e,t,n){let r=1,i=_e(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),B(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&B(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];B(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||B(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?ao:_s.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,B(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),N(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function N(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let P=0;function F(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function I(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)B(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)B(`WebGLRenderer: Texture marked for update but image is incomplete`);else{se(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ee(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?ce(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let te={[sr]:e.REPEAT,[cr]:e.CLAMP_TO_EDGE,[lr]:e.MIRRORED_REPEAT},ne={[ur]:e.NEAREST,[dr]:e.NEAREST_MIPMAP_NEAREST,[fr]:e.NEAREST_MIPMAP_LINEAR,[pr]:e.LINEAR,[mr]:e.LINEAR_MIPMAP_NEAREST,[hr]:e.LINEAR_MIPMAP_LINEAR},re={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function L(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&B(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,te[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,te[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,te[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ne[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ne[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,re[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ie(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=F(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ae(e,t,n){return Math.floor(Math.floor(e/n)/t)}function oe(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ae(n.start,r.width,4),c=ae(t.start,r.width,4);n.start<=i+1&&a===c&&ae(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function se(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ie(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=_s.getPrimaries(_s.workingColorSpace),r=o.colorSpace===``?null:_s.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=ge(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);L(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===oi,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&oe(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=v0(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=v0(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=_e(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=_e(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ce(t,o,s){if(o.image.length!==6)return;let c=ie(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=_s.getPrimaries(_s.workingColorSpace),r=o.colorSpace===``?null:_s.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=ge(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(L(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===oi,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=_e(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function le(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),he(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,me(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ue(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;he(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,me(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,me(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);he(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,me(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,me(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function de(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ee(i.depthTexture,0):I(i.depthTexture,0);let u=c.__webglTexture,d=me(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)he(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)he(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function fe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)de(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?de(i.__webglFramebuffer[0],t,0):de(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ue(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ue(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let pe=[];function me(e){return Math.min(i.maxSamples,e.samples)}function he(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ge(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(_s.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&B(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):yo(`WebGLTextures: Unsupported texture color space:`,n)),t}function _e(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=P;return e>=i.maxTextures&&B(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=I,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?se(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?se(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ee,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&le(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&fe(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&he(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=me(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ue(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),L(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)le(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else le(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),L(c,a),le(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),L(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)le(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else le(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&fe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(he(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(pe.length=0,pe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&pe.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,pe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=le,this.useMultisampledRTT=he,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function u6(e,t){return{convert:function(n,r=``){let i,a=_s.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var d6=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,f6=`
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

}`,p6=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new nh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new _g({vertexShader:d6,fragmentShader:f6,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new K(new ig(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},m6=class extends Co{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new p6,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new V,C=null,w=null,T=new y1;T.viewport=new tc;let E=new y1;E.viewport=new tc;let D=[T,E],O=new o0,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new cl,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new cl,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new cl,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ee.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?oi:ai,a=_.stencil?Er:xr);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new rc(d.textureWidth,d.textureHeight,{format:ii,type:gr,depthTexture:new eh(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new rc(f.framebufferWidth,f.framebufferHeight,{format:ii,type:gr,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ee.setContext(r),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;P(O,i);for(let e=0;e<a.length;e++)P(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),F(e,O,i)};function F(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=es*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let I=null,ee=new b0;ee.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new y1,o.layers.enable(n),o.viewport=new tc,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new nh,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}I&&I(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){I=e},this.dispose=function(){}}},h6=new U,g6=new ps;g6.set(-1,0,0,0,1,0,0,0,1);function _6(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(h6.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(g6),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,pg(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function v6(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?B(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):B(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var y6=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),b6=null;function x6(){return b6===null&&(b6=new fp(y6,16,16,li,Cr),b6.name=`DFG_LUT`,b6.minFilter=pr,b6.magFilter=pr,b6.wrapS=cr,b6.wrapT=cr,b6.generateMipmaps=!1,b6.needsUpdate=!0),b6}var S6=class{constructor(e={}){let{canvas:t=ho(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=gr}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([di,ui,ci]),g=new Set([gr,xr,yr,Er,wr,Tr]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=ro;let j=0,M=0,N=null,P=-1,F=null,I=new tc,ee=new tc,te=null,ne=new W(0),re=0,L=t.width,ie=t.height,ae=1,oe=null,se=null,ce=new tc(0,0,L,ie),le=new tc(0,0,L,ie),ue=!1,de=new tm,fe=new rm,pe=!1,me=!1,he=new U,ge=new H,_e=new tc,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ye=!1;function be(){return N===null?ae:1}let R=n;function xe(e,n){return t.getContext(e,n)}let Se,Ce,z,we,Te,Ee,et,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt,mt,ht,gt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,yt,!1),t.addEventListener(`webglcontextrestored`,bt,!1),t.addEventListener(`webglcontextcreationerror`,xt,!1),R===null){let t=`webgl2`;if((R=xe(t,e))===null)throw xe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}_t()}catch(e){throw t.removeEventListener(`webglcontextlost`,yt,!1),t.removeEventListener(`webglcontextrestored`,bt,!1),t.removeEventListener(`webglcontextcreationerror`,xt,!1),yo(`WebGLRenderer: `+e.message),e}function _t(){Se=new Cv(R),Se.init(),mt=new u6(R,Se),Ce=new rv(R,Se,e,mt),z=new c6(R,Se),Ce.reversedDepthBuffer&&d&&z.buffers.depth.setReversed(!0),O=R.createFramebuffer(),k=R.createFramebuffer(),A=R.createFramebuffer(),we=new Ev(R),Te=new h3,Ee=new l6(R,Se,z,Te,Ce,mt,we),et=new Sv(T),tt=new x0(R),ht=new tv(R,tt),nt=new wv(R,tt,we,ht),rt=new ty(R,nt,tt,ht,we),dt=new ey(R,Ce,Ee),ct=new iv(Te),it=new m3(T,et,Se,Ce,ht,ct),at=new _6(T,Te),ot=new y3,st=new E3(Se),ut=new ev(T,et,z,rt,p,s),lt=new s6(T,rt,Ce),gt=new v6(R,we,Ce,z),ft=new nv(R,Se,we),pt=new Tv(R,Se,we),we.programs=it.programs,T.capabilities=Ce,T.extensions=Se,T.properties=Te,T.renderLists=ot,T.shadowMap=lt,T.state=z,T.info=we}m!==1009&&(w=new ry(m,t.width,t.height,o,r,i));let vt=new m6(T,R);this.xr=vt,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=Se.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Se.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(e){e!==void 0&&(ae=e,this.setSize(L,ie,!1))},this.getSize=function(e){return e.set(L,ie)},this.setSize=function(e,n,r=!0){vt.isPresenting?B(`WebGLRenderer: Can't change size while VR device is presenting.`):(L=e,ie=n,t.width=Math.floor(e*ae),t.height=Math.floor(n*ae),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(L*ae,ie*ae).floor()},this.setDrawingBufferSize=function(e,n,r){L=e,ie=n,ae=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)yo(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){B(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(I)},this.getViewport=function(e){return e.copy(ce)},this.setViewport=function(e,t,n,r){e.isVector4?ce.set(e.x,e.y,e.z,e.w):ce.set(e,t,n,r),z.viewport(I.copy(ce).multiplyScalar(be()).round())},this.getScissor=function(e){return e.copy(le)},this.setScissor=function(e,t,n,r){e.isVector4?le.set(e.x,e.y,e.z,e.w):le.set(e,t,n,r),z.scissor(ee.copy(le).multiplyScalar(be()).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(e){z.setScissorTest(ue=e)},this.setOpaqueSort=function(e){oe=e},this.setTransparentSort=function(e){se=e},this.getClearColor=function(e){return e.copy(ut.getClearColor())},this.setClearColor=function(){ut.setClearColor(...arguments)},this.getClearAlpha=function(){return ut.getClearAlpha()},this.setClearAlpha=function(){ut.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=ut.getClearColor(),r=ut.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,R.clearBufferuiv(R.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,R.clearBufferiv(R.COLOR,0,v))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,yt,!1),t.removeEventListener(`webglcontextrestored`,bt,!1),t.removeEventListener(`webglcontextcreationerror`,xt,!1),ut.dispose(),ot.dispose(),st.dispose(),Ee.dispose(),Te.dispose(),et.dispose(),rt.dispose(),nt.dispose(),ht.dispose(),gt.dispose(),it.dispose(),vt.dispose(),vt.removeEventListener(`sessionstart`,Tt),vt.removeEventListener(`sessionend`,Et),en.stop()};function yt(e){e.preventDefault(),_o(`WebGLRenderer: Context Lost.`),E=!0}function bt(){_o(`WebGLRenderer: Context Restored.`),E=!1;let e=we.autoReset,t=lt.enabled,n=lt.autoUpdate,r=lt.needsUpdate,i=lt.type;_t(),we.autoReset=e,lt.enabled=t,lt.autoUpdate=n,lt.needsUpdate=r,lt.type=i}function xt(e){yo(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function St(e){let t=e.target;t.removeEventListener(`dispose`,St),function(e){(function(e){let t=Te.get(e).programs;t!==void 0&&(t.forEach(function(e){it.releaseProgram(e)}),e.isShaderMaterial&&it.releaseShaderCache(e))})(e),Te.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ve);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=fn(e,t,n,r,i);z.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=nt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ht.setup(i,r,s,n,c);let h,g=ft;if(c!==null&&(h=tt.get(c),(g=pt).setIndex(h)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*be()),g.setMode(R.LINES)):g.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*be()),i.isLineSegments?g.setMode(R.LINES):i.isLineLoop?g.setMode(R.LINE_LOOP):g.setMode(R.LINE_STRIP)}else i.isPoints?g.setMode(R.POINTS):i.isSprite&&g.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(Se.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?tt.get(c).bytesPerElement:1,o=Te.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function Ct(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),pe===!0&&ct.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,cn(e,t,r),e.side=0,e.needsUpdate=!0,cn(e,t,r),e.side=2):cn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=st.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),me=this.localClippingEnabled,(pe=ct.init(this.clippingPlanes,me))===!0&&ct.setGlobalState(this.clippingPlanes,t),D!==null&&lt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];Ct(o,n,t,e),r.add(o)}else Ct(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=Te.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Se.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let wt=null;function Tt(){en.stop()}function Et(){en.start()}let en=new b0;en.setAnimationLoop(function(e){wt&&wt(e)}),typeof self<`u`&&en.setContext(self),this.setAnimationLoop=function(e){wt=e,vt.setAnimationLoop(e),e===null?en.stop():en.start()},vt.addEventListener(`sessionstart`,Tt),vt.addEventListener(`sessionend`,Et),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){yo(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=vt.enabled===!0&&vt.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(t),t=vt.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=st.get(e,C.length),x.init(t),x.state.textureUnits=Ee.getTextureUnits(),C.push(x),he.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?fe.setFromArrayCamera(t):de.setFromProjectionMatrix(he,uo,t.reversedDepth),me=this.localClippingEnabled,pe=ct.init(this.clippingPlanes,me),b=ot.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,vt.enabled===!0&&vt.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&tn(e,t,-1/0,T.sortObjects)}tn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(oe,se),(ye=vt.enabled===!1||vt.isPresenting===!1||vt.hasDepthSensing()===!1)&&ut.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),pe===!0&&ct.beginShadows();let i=x.state.shadowsArray;if(lt.render(i,e,t),pe===!0&&ct.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)rn(n,r,e,i[t]);ye&&ut.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];nn(b,e,n,n.viewport)}}else r.length>0&&rn(n,r,e,t),ye&&ut.render(e),nn(b,e,t)}N!==null&&M===0&&(Ee.updateMultisampleRenderTarget(N),Ee.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),ht.resetDefaultState(),P=-1,F=null,C.pop(),C.length>0?(x=C[C.length-1],Ee.setTextureUnits(x.state.textureUnits),pe===!0&&ct.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function tn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?fe:de;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&_e.setFromMatrixPosition(e.matrixWorld).applyMatrix4(he);let i=rt.update(e),a=e.material;a.visible&&b.push(e,i,a,n,_e.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?fe:de;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=rt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),_e.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),_e.copy(e.boundingSphere.center)),_e.applyMatrix4(e.matrixWorld).applyMatrix4(he)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,_e.z,s,t)}}else a.visible&&b.push(e,i,a,n,_e.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)tn(i[e],t,n,r)}function nn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),pe===!0&&ct.setGlobalState(T.clippingPlanes,n),r&&z.viewport(I.copy(r)),i.length>0&&an(i,t,n),a.length>0&&an(a,t,n),o.length>0&&an(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function rn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Se.has(`EXT_color_buffer_half_float`)||Se.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new rc(1,1,{generateMipmaps:!0,type:e?Cr:gr,minFilter:hr,samples:Math.max(4,Ce.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_s.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||I;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ne),(re=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),ye&&ut.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),pe===!0&&ct.setGlobalState(T.clippingPlanes,r),an(e,n,r),Ee.updateMultisampleRenderTarget(a),Ee.updateRenderTargetMipmap(a),Se.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,on(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Ee.updateMultisampleRenderTarget(a),Ee.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ne,re),d!==void 0&&(r.viewport=d),T.toneMapping=u}function an(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&on(o,t,n,s,l,c)}}function on(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function sn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function cn(e,t,n){t.isScene!==!0&&(t=ve);let r=Te.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=it.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=it.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=et.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,St),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return dn(e,s),d}else s.uniforms=it.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=it.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=ct.uniform),dn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=sn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function ln(e,t,n,r,i){let a=Te.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=cn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function un(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=f4.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function dn(e,t){let n=Te.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function fn(e,t,n,r,i){t.isScene!==!0&&(t=ve),Ee.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:_s.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=et.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=Te.get(r),b=x.state.lights;if(pe===!0&&(me===!0||e!==F)){let t=e===F&&r.id===P;ct.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==ct.numPlanes||v.numIntersection!==ct.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===sn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?ln(r,t,i,s,h):cn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(z.useProgram(w.program)&&(k=O=E=!0),r.id!==P&&(P=r.id,O=!0),E||F!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(R,`projectionMatrix`,e.projectionMatrix),A.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(R,ge.setFromMatrixPosition(e.matrixWorld)),Ce.logarithmicDepthBuffer&&A.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),F!==e&&(F=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(R,`sunShadowMap`,b.state.sunShadowMap,Ee),b.state.directionalShadowMap.length>0&&A.setValue(R,`directionalShadowMap`,b.state.directionalShadowMap,Ee),b.state.spotShadowMap.length>0&&A.setValue(R,`spotShadowMap`,b.state.spotShadowMap,Ee),b.state.pointShadowMap.length>0&&A.setValue(R,`pointShadowMap`,b.state.pointShadowMap,Ee)),i.isSkinnedMesh){A.setOptional(R,i,`bindMatrix`),A.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(R,`boneTexture`,e.boneTexture,Ee))}i.isBatchedMesh&&(A.setOptional(R,i,`batchingTexture`),A.setValue(R,`batchingTexture`,i._matricesTexture,Ee),A.setOptional(R,i,`batchingIdTexture`),A.setValue(R,`batchingIdTexture`,i._indirectTexture,Ee),A.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(R,`batchingColorTexture`,i._colorsTexture,Ee));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&dt.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=x6()),O){if(A.setValue(R,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&pn(j,k),a&&r.fog===!0&&at.refreshFogUniforms(j,a),at.refreshMaterialUniforms(j,r,ae,ie,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}f4.upload(R,un(v),j,Ee)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(f4.upload(R,un(v),j,Ee),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(R,`center`,i.center),A.setValue(R,`modelViewMatrix`,i.modelViewMatrix),A.setValue(R,`normalMatrix`,i.normalMatrix),A.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];gt.update(n,w),gt.bind(n,w)}}return w}function pn(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=Te.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),Te.get(e.texture).__webglTexture=t,Te.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=Te.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=Te.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),I.copy(e.viewport),ee.copy(e.scissor),te=e.scissorTest,z.viewport(I),z.scissor(ee),z.setScissorTest(te),P=-1;return}if(o.__webglFramebuffer===void 0)Ee.setupRenderTarget(e);else if(o.__hasExternalTextures)Ee.rebindTextures(e,Te.get(e.texture).__webglTexture,Te.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&Te.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Ee.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=Te.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Ee.useMultisampledRTT(e)===!1?Te.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,I.copy(e.viewport),ee.copy(e.scissor),te=e.scissorTest}else I.copy(ce).multiplyScalar(ae).floor(),ee.copy(le).multiplyScalar(ae).floor(),te=ue;if(n!==0&&(r=O),z.bindFramebuffer(R.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(I),z.scissor(ee),z.setScissorTest(te),i){let r=Te.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=Te.get(e.textures[t]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=Te.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}P=-1};function mn(e){let t=Te.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ce.textureFormatReadable(e.format),t.__typeReadable=Ce.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){yo(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=Te.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){z.bindFramebuffer(R.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=mn(o);if(u.__formatReadable===!1){yo(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){yo(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,mt.convert(c),mt.convert(l),a)}finally{let e=N===null?null:Te.get(N).__webglFramebuffer;z.bindFramebuffer(R.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=Te.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){z.bindFramebuffer(R.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let d=mn(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,f),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,mt.convert(l),mt.convert(u),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null);let p=N===null?null:Te.get(N).__webglFramebuffer;z.bindFramebuffer(R.FRAMEBUFFER,p);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await xo(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,f),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(f),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Ee.setTexture2D(e,0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=mt.convert(t.format),_=mt.convert(t.type),v;t.isData3DTexture?(Ee.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Ee.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(Ee.setTexture2D(t,0),v=R.TEXTURE_2D),z.activeTexture(R.TEXTURE0),z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(R.UNPACK_ROW_LENGTH),b=z.getParameter(R.UNPACK_IMAGE_HEIGHT),x=z.getParameter(R.UNPACK_SKIP_PIXELS),S=z.getParameter(R.UNPACK_SKIP_ROWS),C=z.getParameter(R.UNPACK_SKIP_IMAGES);z.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(R.UNPACK_SKIP_PIXELS,l),z.pixelStorei(R.UNPACK_SKIP_ROWS,u),z.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=Te.get(e),r=Te.get(t),h=Te.get(n.__renderTarget),g=Te.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Te.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Te.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||Te.has(e)){let n=Te.get(e),r=Te.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,k),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(R.UNPACK_ROW_LENGTH,y),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(R.UNPACK_SKIP_PIXELS,x),z.pixelStorei(R.UNPACK_SKIP_ROWS,S),z.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&R.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){Te.get(e).__webglFramebuffer===void 0&&Ee.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Ee.setTextureCube(e,0):e.isData3DTexture?Ee.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Ee.setTexture2DArray(e,0):Ee.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,z.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return uo}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=_s._getDrawingBufferColorSpace(e),t.unpackColorSpace=_s._getUnpackColorSpace()}};function C6(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new cd;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=w6(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=w6(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function w6(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new xu(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function T6(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function E6(e){let t=new Map,n=new Map,r=e.clone();return eb(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function eb(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)eb(e.children[r],t.children[r],n)}var tb=class extends E_{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new cb(e)}),this.register(function(e){return new lb(e)}),this.register(function(e){return new ub(e)}),this.register(function(e){return new yb(e)}),this.register(function(e){return new bb(e)}),this.register(function(e){return new xb(e)}),this.register(function(e){return new fb(e)}),this.register(function(e){return new pb(e)}),this.register(function(e){return new mb(e)}),this.register(function(e){return new hb(e)}),this.register(function(e){return new sb(e)}),this.register(function(e){return new gb(e)}),this.register(function(e){return new db(e)}),this.register(function(e){return new vb(e)}),this.register(function(e){return new _b(e)}),this.register(function(e){return new ab(e)}),this.register(function(e){return new Sb(e,ib.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new Sb(e,ib.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new Cb(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=e0.extractUrlBase(e);a=e0.resolveURL(t,this.path)}else a=e0.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new n1(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===wb){try{a[ib.KHR_BINARY_GLTF]=new e8(e)}catch(e){r&&r(e);return}i=JSON.parse(a[ib.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new E8(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case ib.KHR_MATERIALS_UNLIT:a[t]=new ob;break;case ib.KHR_DRACO_MESH_COMPRESSION:a[t]=new t8(i,this.dracoLoader);break;case ib.KHR_TEXTURE_TRANSFORM:a[t]=new n8;break;case ib.KHR_MESH_QUANTIZATION:a[t]=new r8;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function nb(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function rb(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var ib={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},ab=class{constructor(e){this.parser=e,this.name=ib.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new W(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],io);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:(o=new E1(s)).target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new C1(s),o.distance=c;break;case`spot`:o=new x1(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),v8(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},ob=class{constructor(){this.name=ib.KHR_MATERIALS_UNLIT}getMaterialType(){return mf}extendParams(e,t,n){let r=[];e.color=new W(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],io),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,ro))}return Promise.all(r)}},sb=class{constructor(e){this.parser=e,this.name=ib.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=rb(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},cb=class{constructor(e){this.parser=e,this.name=ib.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return rb(this.parser,e,this.name)===null?null:bg}extendMaterialParams(e,t){let n=rb(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new V(e,e)}return Promise.all(r)}},lb=class{constructor(e){this.parser=e,this.name=ib.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return rb(this.parser,e,this.name)===null?null:bg}extendMaterialParams(e,t){let n=rb(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},ub=class{constructor(e){this.parser=e,this.name=ib.KHR_MATERIALS_DISPERSION}getMaterialType(e){return rb(this.parser,e,this.name)===null?null:bg}extendMaterialParams(e,t){let n=rb(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},db=class{constructor(e){this.parser=e,this.name=ib.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return rb(this.parser,e,this.name)===null?null:bg}extendMaterialParams(e,t){let n=rb(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},fb=class{constructor(e){this.parser=e,this.name=ib.KHR_MATERIALS_SHEEN}getMaterialType(e){return rb(this.parser,e,this.name)===null?null:bg}extendMaterialParams(e,t){let n=rb(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new W(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],io)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,ro)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},pb=class{constructor(e){this.parser=e,this.name=ib.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return rb(this.parser,e,this.name)===null?null:bg}extendMaterialParams(e,t){let n=rb(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},mb=class{constructor(e){this.parser=e,this.name=ib.KHR_MATERIALS_VOLUME}getMaterialType(e){return rb(this.parser,e,this.name)===null?null:bg}extendMaterialParams(e,t){let n=rb(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new W().setRGB(i[0],i[1],i[2],io),Promise.all(r)}},hb=class{constructor(e){this.parser=e,this.name=ib.KHR_MATERIALS_IOR}getMaterialType(e){return rb(this.parser,e,this.name)===null?null:bg}extendMaterialParams(e,t){let n=rb(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},gb=class{constructor(e){this.parser=e,this.name=ib.KHR_MATERIALS_SPECULAR}getMaterialType(e){return rb(this.parser,e,this.name)===null?null:bg}extendMaterialParams(e,t){let n=rb(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new W().setRGB(i[0],i[1],i[2],io),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,ro)),Promise.all(r)}},_b=class{constructor(e){this.parser=e,this.name=ib.EXT_MATERIALS_BUMP}getMaterialType(e){return rb(this.parser,e,this.name)===null?null:bg}extendMaterialParams(e,t){let n=rb(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},vb=class{constructor(e){this.parser=e,this.name=ib.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return rb(this.parser,e,this.name)===null?null:bg}extendMaterialParams(e,t){let n=rb(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},yb=class{constructor(e){this.parser=e,this.name=ib.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},bb=class{constructor(e){this.parser=e,this.name=ib.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},xb=class{constructor(e){this.parser=e,this.name=ib.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},Sb=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},Cb=class{constructor(e){this.name=ib.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==s8.TRIANGLES&&e.mode!==s8.TRIANGLE_STRIP&&e.mode!==s8.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new U,n=new H,a=new us,s=new H(1,1,1),c=new wp(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new gp(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new cd,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new gp(t.array,t.itemSize,t.normalized))}al.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},wb=`glTF`,Tb=12,Eb={JSON:0x4e4f534a,BIN:5130562},e8=class{constructor(e){this.name=ib.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Tb),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==wb)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-Tb,i=new DataView(e,Tb),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===Eb.JSON){let r=new Uint8Array(e,Tb+a,t);this.content=n.decode(r)}else if(r===Eb.BIN){let n=Tb+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},t8=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=ib.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=f8[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=f8[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=c8[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,io,n)})})}},n8=class{constructor(){this.name=ib.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},r8=class{constructor(){this.name=ib.KHR_MESH_QUANTIZATION}},i8=class extends n_{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},a8=new us,o8=class extends i8{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return a8.fromArray(i).normalize().toArray(i),i}},s8={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},c8={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},l8={9728:ur,9729:pr,9984:dr,9985:mr,9986:fr,9987:hr},u8={33071:cr,33648:lr,10497:sr},d8={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},f8={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},p8={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},m8={CUBICSPLINE:void 0,LINEAR:Sa,STEP:xa},h8={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function g8(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new yg({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function _8(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function v8(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function y8(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function b8(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function x8(e){let t,n=e.extensions&&e.extensions[ib.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+S8(n.attributes):e.indices+`:`+S8(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+S8(e.targets[n]);return t}function S8(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function C8(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function w8(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var T8=new U,E8=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new nb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>`u`||n&&r<17||i&&a<98?(this.textureLoader=new a1(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new n0(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new n1(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return _8(i,a,r),v8(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(!(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)})))throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ib.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(e0.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=d8[r.type],t=c8[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new xu(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=d8[r.type],o=c8[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new ld(f,u/s),t.cache.add(n,c)),p=new fd(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new xu(f,a,d);if(r.sparse!==void 0){let t=d8.SCALAR,n=c8[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new xu(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=l8[n.magFilter]||1006,t.minFilter=l8[n.minFilter]||1008,t.wrapS=u8[n.wrapS]||1e3,t.wrapT=u8[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new ec(e);t.needsUpdate=!0,n(t)}),t.load(e0.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){return c===!0&&o.revokeObjectURL(s),v8(e,a),e.userData.mimeType=a.mimeType||w8(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[ib.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[ib.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[ib.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new vm,vd.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new im,vd.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return yg}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[ib.KHR_MATERIALS_UNLIT]){let e=r[ib.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new W(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],io),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,ro)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||h8.OPAQUE;if(l===h8.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===h8.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==mf&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new V(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==mf&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==mf){let e=i.emissiveFactor;o.emissive=new W().setRGB(e[0],e[1],e[2],io)}return i.emissiveTexture!==void 0&&a!==mf&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,ro)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),v8(n,i),t.associations.set(n,{materials:e}),i.extensions&&_8(r,n,i),n})}createUniqueName(e){let t=_0.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[ib.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return tx(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=x8(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[ib.KHR_DRACO_MESH_COMPRESSION]?i(o):tx(new cd,o,t),o.mode===s8.TRIANGLE_STRIP?e=e.then(e=>T6(e,1)):o.mode===s8.TRIANGLE_FAN&&(e=e.then(e=>T6(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?g8(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===s8.TRIANGLES||u.mode===s8.TRIANGLE_STRIP||u.mode===s8.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new up(l,f):new K(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===s8.LINES)d=new gm(l,f);else if(u.mode===s8.LINE_STRIP)d=new fm(l,f);else if(u.mode===s8.LINE_LOOP)d=new _m(l,f);else if(u.mode===s8.POINTS)d=new Cm(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&b8(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),v8(d,i),u.extensions&&_8(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&_8(r,c[0],i),c[0];let l=new ol;i.extensions&&_8(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new y1(ls.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new w1(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),v8(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new U;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new hp(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new b_(i,void 0,l);return v8(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,T8)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new H().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if((o=i.isBone===!0?new dp:t.length>1?new ol:t.length===1?t[0]:new al)!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),v8(o,i),i.extensions&&_8(n,o,i),i.matrix!==void 0){let e=new U;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new ol;n.name&&(i.name=r.createUniqueName(n.name)),v8(i,n),n.extensions&&_8(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(E6(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof vd||e instanceof ec)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[],c;function l(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}switch(p8[i.path]===p8.weights?(l(e),e.isGroup&&e.children.forEach(l)):s.push(o),p8[i.path]){case p8.weights:c=h_;break;case p8.rotation:c=__;break;case p8.translation:case p8.scale:c=y_;break;default:c=n.itemSize===1?h_:y_}let u=r.interpolation===void 0?Sa:m8[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+p8[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=C8(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof __?o8:i8)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function ex(e,t,n){let r=t.attributes,i=new ru;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new H(t[0],t[1],t[2]),new H(a[0],a[1],a[2])),e.normalized){let t=C8(c8[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new H,t=new H;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=C8(c8[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new ed;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function tx(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=f8[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return _s.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${_s.workingColorSpace}" not supported.`),v8(e,t),ex(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:y8(e,t.targets,n)})}var nx=[`rider`],rx=new Set([`rider`,`helmet`]),ix=new Map,ax=null;function ox(e=null,t=`./models/`){if(ax)return ax;let n=new tb;return ax=Promise.all(nx.map(async r=>{try{let i=await n.loadAsync(t+r+`.glb`),a={};i.scene.updateMatrixWorld(!0),i.scene.traverse(t=>{if(t.isMesh){t.geometry.userData.shared=!0;for(let n of[].concat(t.material)){n.userData.shared=!0,rx.has(n.name)&&n.map&&(n.map.colorSpace=``);for(let t in n)n[t]&&n[t].isTexture&&(n[t].userData.shared=!0,n[t].anisotropy=4,e&&e.initTexture(n[t]))}a[t.name]=t}}),ix.set(r,{scene:i.scene,parts:a})}catch(e){console.warn(`Modell fehlt:`,r,e.message)}}))}var sx=e=>ix.get(e)||null;function cx(e,t,n){let r=e*374761393+t*668265263+n*0x7fffffff|0;return(((r=Math.imul(r^r>>>13,0x4bf19f61))^r>>>16)>>>0)/4294967296}var lx=e=>e*e*(3-2*e);function ux(e,t,n=0){let r=Math.floor(e),i=Math.floor(t),a=e-r,o=t-i,s=lx(a),c=lx(o),l=cx(r,i,n),u=cx(r+1,i,n),d=cx(r,i+1,n),f=cx(r+1,i+1,n);return l+(u-l)*s+(d-l)*c+(l-u-d+f)*s*c}function dx(e,t,n=0,r=4){let i=0,a=.5,o=1,s=0;for(let c=0;c<r;c++)i+=a*ux(e*o,t*o,n+c*17),s+=a,a*=.5,o*=2.02;return i/s}function fx(e,t){let n=new H(...e.sun.dir).normalize(),r=new _g({side:1,depthWrite:!1,fog:!1,uniforms:{top:{value:new W(e.skyTop)},horizon:{value:new W(e.skyHorizon)},haze:{value:new W(e.fog)},sunColor:{value:new W(e.sun.color)},sunDir:{value:n},cloudAmount:{value:e.clouds},sunSize:{value:e.sunDisk},time:{value:0},stars:{value:e.stars||0},moon:{value:e.moon||0},cloudTint:{value:new W(e.cloudTint??0xfcfbf8)},flash:{value:0}},defines:{OCTAVES:t===`high`?6:t===`medium`?4:3,CLOUD_LIGHT:t===`low`?0:1},vertexShader:`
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
      }`}),i=new K(new og(4e3,48,24),r);return i.renderOrder=-10,i.frustumCulled=!1,{mesh:i,material:r,sunDir:n}}var px=`
  float mHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float mNoise(vec2 p) {
    vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mHash(i), mHash(i + vec2(1.0, 0.0)), f.x), mix(mHash(i + vec2(0.0, 1.0)), mHash(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float mFbm(vec2 p) {
    float a = 0.5, s = 0.0;
    for (int k = 0; k < 4; k++) { float n = mNoise(p); s += a * (1.0 - abs(n * 2.0 - 1.0)); p = p * 2.07 + vec2(13.1, 7.7); a *= 0.5; }
    return s;
  }`;function mx(t,n=1,r=`high`){let i=new ol,a=e(n),o=r===`low`?160:400,s=[{r:2700,depth:500,h:t.mesas?240:520,color:t.mountains[0],haze:.42,rows:r===`low`?7:12},{r:1950,depth:380,h:t.mesas?170:300,color:t.mountains[1],haze:.17,rows:r===`low`?7:11}];if(r!==`low`&&!t.city){let e=new W(t.far).lerp(new W(t.mountains[1]),.35).getHex();s.push({r:1350,depth:320,h:t.mesas?90:120,color:e,haze:.2,rows:9,foot:!0})}for(let e of s){let r=e.rows,s=[],c=[],l=[],u=new W(e.color),d=a()*1e3;for(let i=0;i<=o;i++){let a=i/o*Math.PI*2;for(let i=0;i<r;i++){let o=i/(r-1),l=e.r+o*e.depth,f=Math.sin(a)*l,p=Math.cos(a)*l,m=dx(f*.0016+d,p*.0016,n,5),h=1-Math.abs(m*2-1);h*=h;let g=e.h*(.15+.95*h*(.55+.45*dx(f*5e-4,p*5e-4+d,n+3,2)));e.foot&&(g=e.h*(.2+.8*dx(f*.003+d,p*.003,n+9,3)));let _=Math.sin(o*Math.PI)**.6;t.mesas&&(g=Math.min(g,e.h*.55)*(m>.45?1:.35)),g=-40+(g+40)*_,s.push(f,g,p);let v=u.clone().multiplyScalar(.85+dx(f*.01,p*.01,n+5,2)*.3);c.push(v.r,v.g,v.b)}if(i<o)for(let e=0;e<r-1;e++){let t=i*r+e,n=t+r;l.push(t,t+1,n,t+1,n+1,n)}}let f=new cd;f.setAttribute(`position`,new G(s,3)),f.setAttribute(`color`,new G(c,3)),f.setIndex(l),f.computeVertexNormals();let p=new xg({vertexColors:!0,fog:!1,side:2}),m=new W(t.fog).lerp(new W(t.skyTop),t.night||t.fogDense?0:.18),h=!t.mesas&&!t.snow&&!t.night,g=t.mesas?`desert`:h?`green`:`plain`,_=t.night?.9:t.mesas?.78:t.snow?.8:.62;p.onBeforeCompile=n=>{n.uniforms.hazeColor={value:m},n.uniforms.hazeAmt={value:t.fogDense?.96:e.haze},n.uniforms.snowCol={value:new W(t.night?3818584:0xf2f5fa)},n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vLP;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vLP = position;`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 hazeColor;
uniform float hazeAmt;
uniform vec3 snowCol;
varying vec3 vLP;
`+px).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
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
          #include <tonemapping_fragment>`)},p.customProgramCacheKey=()=>`mountain2|`+(t.fogDense?`fd`:``)+e.haze+g+_+(t.snowCaps?`s`:``)+(e.foot?`f`:``);let v=new K(f,p);v.frustumCulled=!1,v.renderOrder=-5,i.add(v)}return i}function hx(t,n,r){let i=e(r),a=new Float32Array(n*n);for(let e=0;e<a.length;e++)a[e]=i();let o=new Float32Array(t*t),s=n/t;for(let e=0;e<t;e++){let r=e*s,i=Math.floor(r),c=r-i,l=c*c*(3-2*c),u=i%n*n,d=(i+1)%n*n;for(let r=0;r<t;r++){let i=r*s,c=Math.floor(i),f=i-c,p=f*f*(3-2*f),m=c%n,h=(c+1)%n,g=a[u+m],_=a[u+h],v=a[d+m],y=a[d+h];o[e*t+r]=g+(_-g)*p+(v-g)*l+(g-_-v+y)*p*l}}return o}function gx(e,t,n,r,i=.5){let a=new Float32Array(e*e),o=1,s=0,c=t;for(let t=0;t<n&&c<=e;t++){let n=hx(e,c,r+t*101);for(let e=0;e<a.length;e++)a[e]+=n[e]*o;s+=o,o*=i,c*=2}for(let e=0;e<a.length;e++)a[e]/=s;return a}function _x(e,t,n,r){let i=gx(e,t,n,r);for(let e=0;e<i.length;e++)i[e]=1-Math.abs(i[e]*2-1);return i}function vx(e,t,n=t,r=2){let i=new Uint8ClampedArray(t*n*4);for(let a=0;a<n;a++){let o=(a-1+n)%n*t,s=(a+1)%n*t,c=a*t;for(let n=0;n<t;n++){let a=(n-1+t)%t,l=(e[c+(n+1)%t]-e[c+a])*r,u=(e[s+n]-e[o+n])*r,d=Math.hypot(l,u,1),f=(c+n)*4;i[f]=(-l/d*.5+.5)*255,i[f+1]=(u/d*.5+.5)*255,i[f+2]=(1/d*.5+.5)*255,i[f+3]=255}}return i}function yx(e,t,n=1){let r=new Float32Array(e.length),i=new Float32Array(e.length),a=n*2+1;for(let i=0;i<t;i++)for(let o=0;o<t;o++){let s=0;for(let r=-n;r<=n;r++)s+=e[i*t+(o+r+t)%t];r[i*t+o]=s/a}for(let e=0;e<t;e++)for(let o=0;o<t;o++){let s=0;for(let i=-n;i<=n;i++)s+=r[(e+i+t)%t*t+o];i[e*t+o]=s/a}return i}function bx(t,n){let r=e(n),i=new Float32Array(t*t);for(let e=0;e<i.length;e++)i[e]=r();return i}function xx(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,[n,n.getContext(`2d`)]}function Sx(e,t,{repeat:n=!0,srgb:r=!0}={}){let i=new Em(e);return n&&(i.wrapS=sr,i.wrapT=sr),i.anisotropy=t?Math.min(8,t.capabilities.getMaxAnisotropy()):4,r&&(i.colorSpace=ro),i.generateMipmaps=!0,i.minFilter=hr,i}function Cx(e,t,n,r,i,a,o=2){for(let s=0;s<r;s++){e.fillStyle=a[Math.floor(i()*a.length)];let r=.5+i()*o;e.fillRect(i()*t,i()*n,r,r)}}var wx=new Map,Tx=(e,t)=>{if(!wx.has(e)){let n=t();Ex(n),wx.set(e,n)}return wx.get(e)};function Ex(e){e&&e.isTexture?e.userData.shared=!0:e&&typeof e==`object`&&Object.values(e).forEach(e=>e&&e.isTexture&&(e.userData.shared=!0))}function e5(e,t,n){let[r,i]=xx(e,t),a=i.createImageData(e,t);return n(a.data),i.putImageData(a,0,0),[r,i]}var t5=e=>{let t=typeof e==`number`?e:parseInt(String(e).slice(1),16);return[t>>16&255,t>>8&255,t&255]},n5=e=>e<0?0:e>1?1:e,r5=(e,t,n)=>{let r=n5((n-e)/(t-e));return r*r*(3-2*r)};function i5(e,t=7.5,n=1024,r=`yellow`){return Tx(`asphalt`+t+`:`+n+r,()=>{let i=yx(bx(n,11),n,1),a=bx(n,12),o=gx(n,4,6,13),s=gx(n,2,4,14),c=_x(n,6,5,15),l=gx(n,16,4,16),u=n/(t*2),d=n/12,f=new Float32Array(n*n),p=new Float32Array(n*n),m=(e,t,n)=>n5((n/2-Math.abs(e-t))*u+.5),[h]=e5(n,n,e=>{for(let h=0;h<n;h++){let g=h/d;for(let d=0;d<n;d++){let _=h*n+d,v=d/u-t,y=((v+7.5)%3.75+3.75)%3.75-1.875,b=Math.exp(-((Math.abs(y)-.62)**2)/.05),x=Math.exp(-(y**2)/.04)*.6,S=+(a[_]>.992),C=.3+(i[_]-.5)*.3+(o[_]-.5)*.09+b*.035-x*.035+S*.16,w=r5(.68,.72,s[_]);C*=1-w*.28;let T=c[_]>.975&&o[_]>.58&&w<.5?(c[_]-.975)/.025:0;C-=T*.09;let E=C,D=C,O=C*1.035,k=0,A=0,j=t-.32;k=Math.max(m(v,-j,.15),m(v,j,.15));let M=Math.max(m(v,-.13,.11),m(v,.13,.11)),N=+(g%12>1.2&&g%12<4.2);k=Math.max(k,Math.max(m(v,-t/2,.13),m(v,t/2,.13))*N),r===`white`?k=Math.max(k,M):A=M;let P=r5(.25,.55,l[_]*.7+i[_]*.5)*(.75+.25*o[_]);k*=P,A*=P,E=E*(1-k)+.86*k,D=D*(1-k)+.86*k,O=O*(1-k)+.84*k,E=E*(1-A)+.88*A,D=D*(1-A)+.66*A,O=O*(1-A)+.12*A;let F=_*4;e[F]=E*255,e[F+1]=D*255,e[F+2]=O*255,e[F+3]=255,f[_]=i[_]*.9+S*.8-T*1.5+Math.max(k,A)*.6-w*.2,p[_]=.93-b*.12-Math.max(k,A)*.25-w*.04+(a[_]-.5)*.06}}}),g=Sx(h,e),_=vx(f,n,n,1.6),[v]=e5(n,n,e=>e.set(_)),y=Sx(v,e,{srgb:!1}),[b]=e5(n,n,e=>{for(let t=0;t<n*n;t++){let n=n5(p[t])*255;e[t*4]=n,e[t*4+1]=n,e[t*4+2]=n,e[t*4+3]=255}});return{map:g,normalMap:y,roughnessMap:Sx(b,e,{srgb:!1})}})}function a5(e,t,n,r){return Tx(t,()=>{let t=new Float32Array(n*n),[i]=e5(n,n,e=>r(e,t)),a=vx(t,n,n,r.strength||2.5),[o]=e5(n,n,e=>e.set(a));return{map:Sx(i,e),normalMap:Sx(o,e,{srgb:!1})}})}function o5(e,t){let n=!!t.mesas,r=t.grass.map(t5);return a5(e,`grass`+t.grass.join(),512,(e,t)=>{let i=gx(512,16,4,21),a=yx(bx(512,22),512,1),o=bx(512,23),s=gx(512,4,4,24),c=gx(512,8,3,25);for(let l=0;l<262144;l++){let u,d,f,p;if(n){let e=Math.floor(l/512);l%512;let t=Math.sin((e+s[l]*60)*.25)*.5+.5,n=s[l]*.6+o[l]*.4,i=r[0],a=r[1],c=n5(n);u=i[0]+(a[0]-i[0])*c,d=i[1]+(a[1]-i[1])*c,f=i[2]+(a[2]-i[2])*c;let m=.88+t*.08+(o[l]-.5)*.12+(o[l]>.985?-.25:0);u*=m,d*=m,f*=m,p=t*.5+o[l]*.4}else{let e=n5(i[l]*1.3-.15),t=r[2],n=r[0],s=r[1],m=e<.5?e*2:(e-.5)*2,h=e<.5?t:n,g=e<.5?n:s;u=h[0]+(g[0]-h[0])*m,d=h[1]+(g[1]-h[1])*m,f=h[2]+(g[2]-h[2])*m;let _=a[l],v=.62+_*.75+(o[l]-.5)*.25;u*=v,d*=v,f*=v;let y=r5(.62,.8,c[l])*.45;u+=(200-u)*y*.5,d+=(180-d)*y*.35,f+=(90-f)*y*.3;let b=r5(.32,.22,i[l]+(_-.5)*.25)*.8;u+=(82-u)*b,d+=(66-d)*b,f+=(44-f)*b,p=_*.8+i[l]*.6-b*.4}e[l*4]=u,e[l*4+1]=d,e[l*4+2]=f,e[l*4+3]=255,t[l]=p}})}function s5(e,t){let n=t5(t.verge);return a5(e,`dirt`+t.verge,512,(e,t)=>{let r=gx(512,8,5,31),i=yx(bx(512,32),512,2),a=bx(512,33);for(let o=0;o<262144;o++){let s=r5(.56,.6,i[o]),c=.7+r[o]*.45+(a[o]-.5)*.18+s*.22;e[o*4]=n[0]*c,e[o*4+1]=n[1]*c,e[o*4+2]=n[2]*c*.97,e[o*4+3]=255,t[o]=r[o]*.6+s*.9+a[o]*.15}})}function c5(e,t){let n=t.mesas?[168,96,62]:t.id===`coast`?[150,140,125]:[128,124,116];return a5(e,`rock`+n.join(),512,(e,r)=>{let i=gx(512,4,6,41),a=_x(512,8,5,42),o=bx(512,43),s=gx(512,2,3,44);for(let c=0;c<262144;c++){let l=Math.floor(c/512),u=t.mesas?Math.sin(l*.09+s[c]*8)*.12:0,d=a[c]>.93?(a[c]-.93)*6:0,f=.55+i[c]*.6+u+(o[c]-.5)*.14-d;e[c*4]=n[0]*f,e[c*4+1]=n[1]*f,e[c*4+2]=n[2]*f,e[c*4+3]=255,r[c]=i[c]*1.2+a[c]*.5-d*2+o[c]*.1}})}function l5(e,t=`oak`){let n=t===`palm`?[138,112,82]:t===`pine`?[96,66,48]:t===`birch`?[210,205,195]:[92,74,58];return a5(e,`bark`+t,256,(e,r)=>{let i=gx(256,8,5,51),a=bx(256,52);for(let o=0;o<256;o++)for(let s=0;s<256;s++){let c=o*256+s,l=i[Math.floor(o/8)*8%256*256+s]*.7+i[c]*.3,u=t===`palm`?(Math.sin(o*.4)*.5+.5)*.25:0,d=.55+l*.7+(a[c]-.5)*.15-u;e[c*4]=n[0]*d,e[c*4+1]=n[1]*d,e[c*4+2]=n[2]*d,e[c*4+3]=255,r[c]=l-u}})}function u5(t,n=`broad`){return Tx(`foliage`+n,()=>{let r=n===`grass`?256:512,[i,a]=xx(r,n===`grass`?128:r),o=e(61+n.length),s=i.height;if(n===`broad`||n===`dry`){let e=n===`dry`,t=a.createRadialGradient(r/2,r/2,0,r/2,r/2,r*.3);t.addColorStop(0,e?`rgba(70,64,40,1)`:`rgba(22,40,14,1)`),t.addColorStop(.8,e?`rgba(70,64,40,0.8)`:`rgba(22,40,14,0.85)`),t.addColorStop(1,`rgba(0,0,0,0)`),a.fillStyle=t,a.fillRect(0,0,r,r),a.strokeStyle=`#3a2c1e`,a.lineWidth=3;for(let e=0;e<6;e++){a.beginPath(),a.moveTo(r/2,r*.92);let e=-Math.PI/2+(o()-.5)*2.4;a.quadraticCurveTo(r/2+Math.cos(e)*r*.15,r*.7,r/2+Math.cos(e)*r*.38,r/2+Math.sin(e)*r*.38),a.stroke()}let i=e?2200:3200,s=Array.from({length:7},(e,t)=>{let n=t/7*Math.PI*2+o(),i=t===0?0:r*(.16+o()*.1);return[r/2+Math.cos(n)*i,r/2+Math.sin(n)*i,r*(.13+o()*.08)]});for(let t=0;t<i;t++){let[n,i,c]=s[t%s.length],l=o()**.6*c,u=o()*Math.PI*2,d=n+Math.cos(u)*l,f=i+Math.sin(u)*l;if(Math.hypot(d-r/2,f-r/2)>r*.48)continue;let p=Math.hypot(d-r/2,f-r/2)/(r*.47),m=(e?26:13)+(1-f/r)*16+o()*12+p*7;a.save(),a.translate(d,f),a.rotate(o()*Math.PI*2);let h=(e?5:7)+o()*6;a.fillStyle=e?`hsl(${50+o()*25}, ${22+o()*15}%, ${m}%)`:`hsl(${88+o()*26}, ${38+o()*22}%, ${m}%)`,a.beginPath(),a.ellipse(0,0,h,h*.48,0,0,Math.PI*2),a.fill(),a.restore()}}else if(n===`needle`)for(let e=0;e<6;e++){let t=r*(.14+e*.14),n=r*.04,i=r*(.96-Math.abs(e-2.5)*.07),s=e=>t+22*e*e-34*e*(1-e);a.fillStyle=`rgba(14,30,14,0.95)`,a.beginPath(),a.moveTo(n,s(0)-4);for(let e=0;e<=1.001;e+=.1)a.lineTo(n+(i-n)*e,s(e)-26*(1-e*.7));for(let e=1;e>=-.001;e-=.1)a.lineTo(n+(i-n)*e,s(e)+26*(1-e*.7));a.fill();for(let t=0;t<700;t++){let t=o(),r=n+(i-n)*t,c=s(t),l=(o()<.5?-1:1)*(.6+o()*.8),u=(16+o()*22)*(1-t*.5);a.strokeStyle=`hsl(${105+o()*30}, ${32+o()*22}%, ${12+o()*18+(1-e/6)*8}%)`,a.lineWidth=2.5+o()*1.5,a.beginPath(),a.moveTo(r,c),a.lineTo(r+u*.55,c+Math.sin(l)*u),a.stroke()}}else if(n===`palm`){a.strokeStyle=`#6a6a3a`,a.lineWidth=6,a.beginPath(),a.moveTo(r*.02,r/2),a.quadraticCurveTo(r/2,r*.42,r*.98,r*.55),a.stroke();for(let e=0;e<74;e++){let t=e/74,n=r*.04+t*r*.92,i=r/2-Math.sin(t*Math.PI)*r*.06+t*r*.05,s=r*.45*Math.sin(Math.min(1,t*1.3+.12)*Math.PI)+12;for(let e of[-1,1]){if(o()<.06)continue;let t=24+o()*16,r=n+s*(.5+o()*.12),c=i+e*s*(.86+o()*.1),l=n+s*.3,u=i+e*s*.42,d=4.5+o()*2.5,f=a.createLinearGradient(n,i,r,c);f.addColorStop(0,`hsl(${78+o()*18}, ${46+o()*14}%, ${t-6}%)`),f.addColorStop(1,`hsl(${70+o()*22}, ${44+o()*16}%, ${t+8}%)`),a.fillStyle=f,a.beginPath(),a.moveTo(n-d*.6,i),a.quadraticCurveTo(l-d*.5,u,r,c),a.quadraticCurveTo(l+d*.9,u+e*-d*.3,n+d*.6,i),a.closePath(),a.fill()}}a.strokeStyle=`#7a7444`,a.lineWidth=5,a.beginPath(),a.moveTo(r*.02,r/2),a.quadraticCurveTo(r/2,r*.42,r*.98,r*.55),a.stroke()}else if(n===`grass`)for(let e=0;e<150;e++){let e=(o()+o()+o())/3-.5,t=r/2+e*(r-40),n=s*(.18+Math.cos(e*Math.PI)**.7*(.45+o()*.36)),i=e*120+(o()-.5)*36,c=a.createLinearGradient(0,s,0,s-n),l=24+o()*18;c.addColorStop(0,`hsl(${80+o()*15}, 38%, ${l*.7}%)`),c.addColorStop(1,`hsl(${66+o()*26}, ${40+o()*22}%, ${l+14}%)`),a.fillStyle=c;let u=1.5+o()*2.2;a.beginPath(),a.moveTo(t-u,s),a.quadraticCurveTo(t+i*.3,s-n*.6,t+i,s-n),a.quadraticCurveTo(t+i*.3+u*.3,s-n*.6,t+u,s),a.fill()}let c=Sx(i,t,{repeat:!1});return c.premultiplyAlpha=!1,c.mipmaps=d5(i,.4),c.generateMipmaps=!1,c})}function d5(e,t){let n=t*255,r=(e,t)=>{let r=0;for(let i=3;i<e.length;i+=4)e[i]*t>n&&r++;return r/(e.length/4)},i=r(e.getContext(`2d`).getImageData(0,0,e.width,e.height).data,1),a=[e],o=e,s=e.width,c=e.height;for(;s>1||c>1;){s=Math.max(1,s>>1),c=Math.max(1,c>>1);let[e,t]=xx(s,c);t.drawImage(o,0,0,s,c);let n=t.getImageData(0,0,s,c),l=.25,u=6;for(let e=0;e<14;e++){let e=(l+u)/2;r(n.data,e)<i?l=e:u=e}let[d,f]=xx(s,c),p=n.data,m=f.createImageData(s,c);for(let e=0;e<p.length;e+=4)m.data[e]=p[e],m.data[e+1]=p[e+1],m.data[e+2]=p[e+2],m.data[e+3]=Math.min(255,p[e+3]*u);f.putImageData(m,0,0),a.push(d),o=e}return a}var f5={front:[[28,102,46,42],[182,102,46,42],[28,23,46,38],[105,23,46,38],[182,23,46,38]],side:[[288,102,46,42],[370,102,46,42],[288,23,46,38],[370,23,46,38]],door:[110,109,36,67]};function p5(e,t=0,n=!1){return Tx(`housewall`+t+(n?`-lit`:``),()=>{let r=[...f5.front,...f5.side],[i,a,o,s]=[0,...f5.door];if(n){let[t,n]=xx(512,192);n.fillStyle=`#000`,n.fillRect(0,0,512,192),r.forEach(([e,t,r,i],a)=>{let o=n.createRadialGradient(e+r/2,t+i*.6,3,e+r/2,t+i/2,r*.8);o.addColorStop(0,a%3?`#ffe2a0`:`#fff0c8`),o.addColorStop(1,a%2?`#c8701e`:`#d08a3a`),n.fillStyle=o,n.fillRect(e,t,r,i),n.fillStyle=`rgba(120,40,10,0.55)`,n.fillRect(e,t,r*.2,i),n.fillRect(e+r*.8,t,r*.2,i),n.fillStyle=`#000`,n.fillRect(e+r/2-1.5,t,3,i),n.fillRect(e,t+i*.4,r,3)});let i=n.createRadialGradient(a+s/2,o-8,1,a+s/2,o-8,22);return i.addColorStop(0,`#fff4d0`),i.addColorStop(.3,`rgba(255,200,120,0.6)`),i.addColorStop(1,`rgba(0,0,0,0)`),n.fillStyle=i,n.fillRect(a-10,o-30,s+20,44),Sx(t,e)}let c=gx(256,8,4,71+t),[l,u]=e5(512,192,e=>{for(let t=0;t<192;t++)for(let n=0;n<512;n++){let r=t*512+n,i=228+(c[t%256*256+n%256]-.5)*30;e[r*4]=i,e[r*4+1]=i*.97,e[r*4+2]=i*.92,e[r*4+3]=255}});if(u.fillStyle=`rgba(90,85,78,0.55)`,u.fillRect(0,160,448,32),u.fillStyle=`rgba(0,0,0,0.12)`,u.fillRect(0,0,448,6),t===1){u.fillStyle=`#4a3020`,u.fillRect(0,84,448,7),u.fillRect(0,0,448,5);for(let e of[0,18,82,97,159,174,238,256,278,340,362,424,441])u.fillRect(e,0,7,88);u.fillRect(0,64,448,5),u.lineWidth=6,u.strokeStyle=`#4a3020`;for(let[e,t]of[[22,80],[100,156],[178,236],[282,338],[366,422]])u.beginPath(),u.moveTo(e,84),u.lineTo(e+(t-e)*.5,64),u.lineTo(t,84),u.stroke()}for(let[e,n,i,a]of r){u.fillStyle=`#ece7dc`,u.fillRect(e-4,n-4,i+8,a+8);let r=u.createLinearGradient(e,n,e+i,n+a);if(r.addColorStop(0,`#6a7e92`),r.addColorStop(.5,`#1f2a36`),r.addColorStop(1,`#3a4a5c`),u.fillStyle=r,u.fillRect(e,n,i,a),u.fillStyle=`#f4f1ea`,u.fillRect(e+i/2-1.5,n,3,a),u.fillRect(e,n+a*.4,i,3),u.fillStyle=`rgba(230,225,215,1)`,u.fillRect(e-6,n+a+3,i+12,4),t===0)for(let t of[e-17,e+i+5]){u.fillStyle=`#3f5a3a`,u.fillRect(t,n-2,12,a+4),u.fillStyle=`rgba(0,0,0,0.25)`;for(let e=0;e<a;e+=5)u.fillRect(t+1,n+e,10,1.5)}(e*7+n)%3==0&&(u.fillStyle=`rgba(240,235,225,0.75)`,u.fillRect(e+2,n+2,i*.3,a-4))}u.fillStyle=`#e8e2d6`,u.fillRect(a-5,o-5,s+10,72);let d=u.createLinearGradient(a,0,a+s,0);return d.addColorStop(0,`#5a3a24`),d.addColorStop(1,`#3e2716`),u.fillStyle=d,u.fillRect(a,o,s,67),u.fillStyle=`rgba(0,0,0,0.25)`,u.fillRect(a+5,o+6,s-10,24),u.fillRect(a+5,o+36,s-10,24),u.fillStyle=`#8fb0c8`,u.fillRect(a+10,o+9,s-20,14),u.fillStyle=`#d4b060`,u.fillRect(a+s-8,o+36,3,5),u.fillStyle=`#6e6a64`,u.fillRect(a-8,174,s+16,5),u.fillStyle=`#5a5650`,u.fillRect(a-10,o-10,s+20,5),Sx(l,e)})}function m5(e){return Tx(`roof`,()=>{let t=gx(256,8,3,81),[n]=e5(256,256,e=>{for(let n=0;n<256;n++)for(let r=0;r<256;r++){let i=n*256+r,a=Math.floor(n/16)%2?12:0,o=(r+a)%24,s=n%16,c=(o<2?.55:1)*(s>13?.5:1-s*.012),l=(.75+t[i]*.4)*c;e[i*4]=255*l,e[i*4+1]=255*l,e[i*4+2]=255*l,e[i*4+3]=255}});return Sx(n,e)})}function h5(e){return Tx(`water`,()=>{let t=gx(256,8,5,91),n=gx(256,16,3,92);for(let e=0;e<t.length;e++)t[e]=t[e]*.7+n[e]*.3;let r=vx(t,256,256,6),[i]=e5(256,256,e=>e.set(r));return Sx(i,e,{srgb:!1})})}function g5(t){return Tx(`paving`,()=>{let n=102.4,r=e(4242),[i,a]=xx(512,512);a.fillStyle=`#5c5c58`,a.fillRect(0,0,512,512);for(let e=0;e<5;e++)for(let t=0;t<5;t++){let i=128+Math.floor(r()*24),o=Math.floor(r()*6)-2;a.fillStyle=`rgb(${i+o},${i},${i-4-o})`,a.fillRect(t*n+2,e*n+2,98.4,98.4);let s=a.createLinearGradient(t*n,e*n,(t+1)*n,(e+1)*n);s.addColorStop(0,`rgba(255,255,255,0.06)`),s.addColorStop(1,`rgba(0,0,0,0.08)`),a.fillStyle=s,a.fillRect(t*n+2,e*n+2,98.4,98.4)}Cx(a,512,512,9e3,r,[`rgba(60,60,58,0.35)`,`rgba(220,220,214,0.25)`,`rgba(100,96,90,0.3)`],1.6);for(let e=0;e<18;e++){let t=r()*512,n=r()*512,i=3+r()*(e<3?40:7),o=a.createRadialGradient(t,n,0,t,n,i);o.addColorStop(0,`rgba(40,38,34,${e<3?.12:.35})`),o.addColorStop(1,`rgba(40,38,34,0)`),a.fillStyle=o,a.fillRect(t-i,n-i,i*2,i*2)}return Sx(i,t)})}function _5(e){return Tx(`wornPaint`,()=>{let t=gx(256,32,4,909),[n]=e5(256,256,e=>{for(let n=0;n<65536;n++){let r=n%256/256*4%1,i=Math.exp(-(((r-.28)/.09)**2))+Math.exp(-(((r-.72)/.09)**2)),a=t[n]-i*.14>.3?255:0,o=225+Math.floor(t[n]*30);e[n*4]=o,e[n*4+1]=o,e[n*4+2]=o-4,e[n*4+3]=a}});return Sx(n,e)})}function v5(e){return Tx(`crossingSign`,()=>{let[t,n]=xx(128,128);n.fillStyle=`#f4f4f0`,n.fillRect(0,0,128,128),n.fillStyle=`#1d55b0`,n.fillRect(5,5,118,118),n.fillStyle=`#f4f4f0`,n.beginPath(),n.moveTo(64,14),n.lineTo(114,110),n.lineTo(14,110),n.closePath(),n.fill(),n.fillStyle=`#1a1a1a`;for(let e=0;e<4;e++)n.fillRect(30+e*18,98,10,6);return n.beginPath(),n.arc(66,44,6,0,Math.PI*2),n.fill(),n.lineWidth=6,n.lineCap=`round`,n.strokeStyle=`#1a1a1a`,n.beginPath(),n.moveTo(64,54),n.lineTo(61,76),n.moveTo(61,76),n.lineTo(51,92),n.moveTo(61,76),n.lineTo(72,84),n.lineTo(74,94),n.moveTo(64,58),n.lineTo(52,68),n.moveTo(64,58),n.lineTo(74,66),n.stroke(),Sx(t,e,{repeat:!1})})}function y5(e,t,n=`#c81d25`){let[r,i]=xx(1024,160);i.fillStyle=n,i.fillRect(0,0,1024,160);for(let e=0;e<1024;e+=32)i.fillStyle=e/32%2?`#111`:`#fafafa`,i.fillRect(e,0,32,18),i.fillStyle=e/32%2?`#fafafa`:`#111`,i.fillRect(e,142,32,18);return i.fillStyle=`#fff`,i.font=`italic 900 92px "Arial Black", Impact, sans-serif`,i.textAlign=`center`,i.textBaseline=`middle`,i.shadowColor=`rgba(0,0,0,0.5)`,i.shadowBlur=8,i.shadowOffsetY=4,i.fillText(t,512,84),Sx(r,e,{repeat:!1})}function b5(e,t){let[n,r]=xx(128,128);r.fillStyle=`#f7c815`,r.fillRect(0,0,128,128),r.strokeStyle=`#111`,r.lineWidth=8,r.strokeRect(6,6,116,116),r.fillStyle=`#111`,r.beginPath();for(let e=0;e<2;e++){let n=e*34-17;t>0?(r.moveTo(40+n,26),r.lineTo(78+n,64),r.lineTo(40+n,102),r.lineTo(56+n,102),r.lineTo(94+n,64),r.lineTo(56+n,26)):(r.moveTo(88-n,26),r.lineTo(50-n,64),r.lineTo(88-n,102),r.lineTo(72-n,102),r.lineTo(34-n,64),r.lineTo(72-n,26))}return r.fill(),Sx(n,e,{repeat:!1})}function x5(e,t){return e===0?[[10,12,t-20,t-26]]:e===1?[[t*.22,t*.14,t*.56,t*.66]]:e===2?[[2,2,t-4,t-4]]:[[0,t*.3,t,t*.42]]}function S5(t,n=!1,r=0){return Tx(`facade`+r+(n?`-lit`:``),()=>{let[i,a]=xx(512,512),o=e((n?909:707)+r*31),s=[`#b9b6ae`,`#8c4a37`,`#2c3a44`,`#d8ccb4`][r];if(a.fillStyle=n?`#000`:s,a.fillRect(0,0,512,512),!n){let e=gx(512,8,4,77+r),t=a.getImageData(0,0,512,512);for(let n=0;n<262144;n++){let i=(e[n]-.5)*(r===2?14:34);if(r===1){let e=n%512,t=n/512|0,r=t/8|0,a=(e+r%2*8)%16;t%8==0||a===0?i+=38:i+=((r*7+((e+r%2*8)/16|0)*13)%9-4)*4}t.data[n*4]+=i,t.data[n*4+1]+=i,t.data[n*4+2]+=i}a.putImageData(t,0,0)}for(let e=0;e<8;e++){n||(r===0&&(a.fillStyle=`rgba(0,0,0,0.18)`,a.fillRect(0,e*64+64-6,512,6)),r===1&&(a.fillStyle=`rgba(235,225,205,0.85)`,a.fillRect(0,e*64+64-4,512,4)),r===3&&(a.fillStyle=`rgba(120,110,95,0.35)`,a.fillRect(0,e*64+17.92,512,2),a.fillRect(0,e*64+46.72,512,2)));for(let t=0;t<8;t++)for(let[i,s,c,l]of x5(r,64)){let u=t*64+i,d=e*64+s;if(n){if(o()<(r===2?.26:.38)){let e=o();a.fillStyle=r===2?e<.6?`#b8c8e0`:`#e0c090`:e<.7?`rgb(255,${200+Math.floor(o()*40)},${120+Math.floor(o()*50)})`:e<.9?`#dfe8ff`:`#9fd0ff`,a.globalAlpha=.55+o()*.45,a.fillRect(u,d,c,l),a.globalAlpha=1,o()<.5&&(a.fillStyle=`rgba(0,0,0,0.45)`,a.fillRect(u+c*(.2+o()*.5),d,3,l))}continue}let f=40+Math.floor(o()*40);if(r===2){let n=a.createLinearGradient(0,e*64,0,e*64+64);n.addColorStop(0,`rgb(${70+f*.4},${110+f*.5},${130+f*.5})`),n.addColorStop(1,`rgb(${30+f*.3},${50+f*.3},${62+f*.3})`),a.fillStyle=n,a.fillRect(u,d,c,l),a.fillStyle=`rgba(200,210,215,0.9)`,a.fillRect(t*64,e*64,2,64),a.fillRect(t*64,e*64,64,2);continue}let p=a.createLinearGradient(u,d,u+c,d+l);p.addColorStop(0,`rgb(${f+50},${f+70},${f+90})`),p.addColorStop(.55,`rgb(${f},${f+10},${f+22})`),p.addColorStop(1,`rgb(${f+25},${f+35},${f+50})`);let m=r===1?`#efe8dc`:r===3?`#4a4c50`:`#d8d4cc`;if(a.fillStyle=m,a.fillRect(u-3,d-3,c+6,l+6),a.fillStyle=p,a.fillRect(u,d,c,l),a.fillStyle=m,r===1)a.fillRect(u,d+l*.5-1.5,c,3),a.fillRect(u+c/2-1,d,2,l),a.fillStyle=`rgba(230,220,200,0.95)`,a.fillRect(u-5,d+l+2,c+10,4);else if(r===3)for(let e=1;e<3;e++)a.fillRect(u+c*e/3-1,d,2,l);else a.fillRect(u+c/2-1.5,d,3,l);o()<.3&&(a.fillStyle=`rgba(${200+o()*50},${150+o()*60},${100+o()*80},0.7)`,a.fillRect(u+2,d+2,c/2-4,l-4))}}return Sx(i,t,{srgb:!0})})}var C5=[[`CAFÉ`,`#2d6a4f`],[`PIZZA`,`#c0392b`],[`MARKT`,`#1f5fa8`],[`BÄCKEREI`,`#a0522d`],[`KIOSK`,`#7d3c98`],[`MODE`,`#222222`],[`BAR`,`#b8860b`],[`APOTHEKE`,`#1e8449`],[`BUCHLADEN`,`#5d4037`],[`DÖNER`,`#d35400`],[`FRISEUR`,`#8e2c5a`],[`BLUMEN`,`#3f7f3a`],[`OPTIKER`,`#2c4f7c`],[`EISCAFÉ`,`#d4a017`]];function w5(t,n=!1,r=0){return Tx(`shops`+r+(n?`-lit`:``),()=>{let[i,a]=xx(512,128),o=e(4242+r*1013),s=e(777),c=C5.map((e,t)=>t);for(let e=c.length-1;e>0;e--){let t=Math.floor(s()*(e+1));[c[e],c[t]]=[c[t],c[e]]}a.fillStyle=n?`#000`:`#5a5650`,a.fillRect(0,0,512,128);for(let e=0;e<4;e++){let t=e*128,[i,s]=C5[c[(e+r*4)%c.length]];if(!n){a.fillStyle=`#7a756d`,a.fillRect(t,0,3,128),a.fillStyle=s,a.fillRect(t+6,8,116,24);let e=a.createLinearGradient(0,40,0,120);e.addColorStop(0,`#5a6a78`),e.addColorStop(.5,`#2a3138`),e.addColorStop(1,`#41505c`),a.fillStyle=e,a.fillRect(t+8,40,84,80);for(let e=0;e<3;e++){let n=68+e*18;a.fillStyle=`rgba(20,22,24,0.6)`,a.fillRect(t+10,n+8,80,2);for(let e=0;e<6;e++)a.fillStyle=`hsla(${Math.floor(o()*360)},28%,${30+o()*25}%,0.85)`,a.fillRect(t+12+o()*70,n+8-(3+o()*5),3+o()*5,3+o()*5)}a.fillStyle=`rgba(255,255,255,0.18)`,a.beginPath(),a.moveTo(t+14,40),a.lineTo(t+34,40),a.lineTo(t+14,80),a.fill(),a.fillStyle=`#26221e`,a.fillRect(t+128-32,46,22,74),a.fillStyle=`#c9c2b4`,a.fillRect(t+128-14,84,2,6)}else if(a.fillStyle=s,a.globalAlpha=.9,a.fillRect(t+6,8,116,24),a.globalAlpha=1,o()<.8){let e=a.createLinearGradient(0,40,0,120);e.addColorStop(0,`rgba(255,225,170,0.55)`),e.addColorStop(1,`rgba(255,210,150,0.25)`),a.fillStyle=e,a.fillRect(t+8,40,84,80),a.fillStyle=`#000`;for(let e=0;e<3;e++){let n=68+e*18;a.fillRect(t+10,n+8,80,2);for(let e=0;e<5;e++)a.fillRect(t+12+o()*70,n+3,3+o()*5,5)}}a.fillStyle=n?`#fff6e0`:`#f4f1ea`,a.font=`bold 17px sans-serif`,a.textAlign=`center`,a.textBaseline=`middle`,a.fillText(i,t+64,21,108)}return Sx(i,t,{srgb:!0})})}function T5(e,t){let[n,r]=xx(512,256);return r.fillStyle=`#1d4fa8`,r.fillRect(0,0,512,256),r.strokeStyle=`#fff`,r.lineWidth=8,r.strokeRect(10,10,492,236),r.fillStyle=`#fff`,r.textBaseline=`middle`,r.font=`bold 54px Arial, sans-serif`,t.forEach(([e,t],n)=>{let i=74+n*96;r.textAlign=`left`,r.fillText(e,34,i),r.textAlign=`right`,r.fillText(t,478,i)}),r.beginPath(),r.moveTo(256,236),r.lineTo(256,210),r.stroke(),Sx(n,e,{repeat:!1})}var E5=2.2,e7=[0,1.5,3.5,6,10,16,25,38,56,80,115,160,220,300,420],t7=64,n7=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function r7(e,t,n,r=`high`){let i=e.count,a=r===`low`?3:2,o=new Float32Array(i),s=new Float32Array(i),c=new Float32Array(i),l=new Float32Array(i),u={};for(let t=0;t<i;t++){let n=e.sample(t*e.step,u).curve;c[t]=Math.max(0,n),l[t]=Math.max(0,-n)}for(let e=0;e<i;e++){let t=0,n=0;for(let r=Math.max(0,e-50);r<=Math.min(i-1,e+50);r++)c[r]>t&&(t=c[r]),l[r]>n&&(n=l[r]);o[e]=t>0?.8/t:1e9,s[e]=n>0?.8/n:1e9}let d=1/0;for(let t=0;t<i;t++)d=Math.min(d,e.sample(t*e.step,u).y);let f=t.water?{side:t.water.side,level:d-9,color:t.water.color}:null,p=e.halfWidth,m=1/0,h=1/0,g=-1/0,_=-1/0,v=[];for(let t=0;t<=e.length;t+=4)e.sample(t,u),v.push(u.x,u.z,u.y),m=Math.min(m,u.x),g=Math.max(g,u.x),h=Math.min(h,u.z),_=Math.max(_,u.z);m-=166,h-=166;let y=Math.ceil((g+160+6-m)/6)+1,b=Math.ceil((_+160+6-h)/6)+1,x=new Float32Array(y*b).fill(160),S=new Float32Array(y*b),C=new Float32Array(y*b);for(let e=0;e<v.length;e+=3){let t=v[e],n=v[e+1],r=v[e+2],i=Math.round((t-m)/6),a=Math.round((n-h)/6);for(let e=Math.max(0,a-27);e<=Math.min(b-1,a+27);e++){let a=h+e*6-n;for(let n=Math.max(0,i-27);n<=Math.min(y-1,i+27);n++){let i=m+n*6-t,o=Math.sqrt(i*i+a*a);if(o>=160)continue;let s=e*y+n;o<x[s]&&(x[s]=o);let c=o/25,l=1/(1+c*c*c*c);S[s]+=l,C[s]+=l*r}}}let w=(e,t,n)=>{let r=Math.min(y-1.001,Math.max(0,(e-m)/6)),i=Math.min(b-1.001,Math.max(0,(t-h)/6)),a=Math.floor(r),o=Math.floor(i),s=r-a,c=i-o,l=o*y+a,u=e=>(e[l]*(1-s)+e[l+1]*s)*(1-c)+(e[l+y]*(1-s)+e[l+y+1]*s)*c;n.d=u(x);let d=u(S);return n.w=d,n.y=d>1e-4?u(C)/d:NaN,n};function T(e,t){let n=t>0?o[Math.min(i-1,Math.max(0,e))]:s[Math.min(i-1,Math.max(0,e))];return Math.sign(t)*Math.min(Math.abs(t),n)}let E={},D={};function O(r,i){let a=e.sample(r,u).y,o=Math.abs(i)-(p+E5);if(o<=0)return a-.08-Math.max(0,Math.abs(i)-p)*.05;e.toWorld(r,i,E),w(E.x,E.z,D);let s=Math.min(o,D.d-(p+E5)),c=Number.isFinite(D.y)?a+(D.y-a)*n7(12,90,o):a,l=-.75*Math.exp(-((s-2.4)**2)/2.5),d=dx(E.x*t.hillScale,E.z*t.hillScale,n,4),m=dx(E.x*.02,E.z*.02,n+9,2),h=c-.2+l+((d-.28)*t.hills+(m-.5)*2.5)*n7(5,110,s)+n7(0,6,s)*.4;return s<=0&&(h-=1.2),f&&Math.sign(i)===f.side&&(h+=(f.level+.9-h)*n7(6,30,o),h+=(f.level-7-h)*n7(38,70,o)),h}function k(e){let t=Math.floor(e/t7)*t7,n=Math.min(i-1,t+t7),r=t+Math.floor((e-t)/a)*a;r=Math.min(r,n);let o=Math.min(r+a,n);return[r,o]}let A=Array(i*2);function j(t,n){let r=t*2+ +(n>0),i=A[r];if(!i){let a=Math.min(t*e.step,e.length),o=new Float32Array(e7.length),s=new Float32Array(e7.length);for(let e=0;e<e7.length;e++)o[e]=Math.abs(T(t,n*(p+E5+e7[e]))),s[e]=O(a,n*o[e]);i=A[r]={L:o,H:s}}return i}function M(e,t){let{L:n}=e;if(t<=n[0])return[0,0];for(let e=1;e<e7.length;e++)if(t<=n[e]){let r=n[e]-n[e-1];return[e-1,r<.001?1:(t-n[e-1])/r]}return[e7.length-2,1]}return{height:function(t,n){if(Math.abs(n)<=p+2.2)return O(t,n);let r=Math.min(i-1,Math.max(0,t/e.step)),[a,o]=k(r),s=n<0?-1:1,c=Math.abs(n),l=j(a,s),u=j(o,s),[d,f]=M(l,c),[m,h]=M(u,c),g=o===a?0:Math.min(1,Math.max(0,(r-a)/(o-a)));if(d!==m){let e=l.H[d]+(l.H[d+1]-l.H[d])*f;return e+(u.H[m]+(u.H[m+1]-u.H[m])*h-e)*g}let _=f+(h-f)*g,v=l.H[d],y=l.H[d+1],b=u.H[d],x=u.H[d+1];return s>0?g+_<=1?v+g*(b-v)+_*(y-v):x+(1-g)*(y-x)+(1-_)*(b-x):g>=_?v+g*(b-v)+_*(x-b):v+_*(y-v)+g*(x-y)},rawHeight:O,column:j,clampLateral:T,water:f,minY:d,seed:n,tStep:a}}function i7(e,t,n,r,i){let a=new ol,o=i5(r,e.halfWidth,i===`high`?1024:512,t.mesas||t.id===`coast`?`yellow`:`white`),s=o5(r,t),c=s5(r,t),l=c5(r,t),u=new yg({map:o.map,normalMap:o.normalMap,roughnessMap:o.roughnessMap,normalScale:new V(.9,.9),roughness:1,metalness:0,vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});t.wet&&l7(u,t.wet,t.night);let d=new yg({map:c.map,normalMap:c.normalMap,roughness:.95,vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});t.snow&&(c7(u,`road`),c7(d,`verge`));let f=s7(s,c,l,i,t,n.water),p=e.halfWidth,m=e.count,h={},g={},_=t.grass.map(e=>new W(e)),v=new W(t.far),y=_.reduce((e,t)=>e.add(t),new W(0,0,0)).multiplyScalar(1/_.length),b=new W(1/Math.max(.05,y.r),1/Math.max(.05,y.g),1/Math.max(.05,y.b)),x=n.tStep;for(let t=0;t<m-1;t+=t7){let r=Math.min(m-1,t+t7),o=[],s=[],c=[],l=[],y=[],S=[],C=[],w=[],T=[-p-E5,-p,p,p+E5];for(let n=t;n<=r;n++){let i=Math.min(n*e.step,e.length);e.sample(i,h);for(let t=0;t<4;t++){let n=T[t];e.toWorld(i,n,g);let r=t===0||t===3?h.y-.12:h.y;if(t===1||t===2){o.push(g.x,r,g.z),s.push(t===1?0:1,i/12);let e=.9+dx(i*.011,t*3.1,404,3)*.2;l.push(e,e,e)}y.push(g.x,r-.01,g.z),S.push(n/3,i/3);let a=t===0||t===3?.78:1;w.push(a,a,a)}if(n<r){let e=(n-t)*2,r=(n-t)*4;c.push(e,e+1,e+2,e+1,e+3,e+2),C.push(r,r+1,r+4,r+1,r+5,r+4,r+2,r+3,r+6,r+3,r+7,r+6)}}let E=new cd;E.setAttribute(`position`,new G(o,3)),E.setAttribute(`uv`,new G(s,2)),E.setAttribute(`color`,new G(l,3)),E.setIndex(c),E.computeVertexNormals();let D=new K(E,u);D.receiveShadow=!0,a.add(D);let O=new cd;O.setAttribute(`position`,new G(y,3)),O.setAttribute(`uv`,new G(S,2)),O.setAttribute(`color`,new G(w,3)),O.setIndex(C),O.computeVertexNormals();let k=new K(O,d);k.receiveShadow=!0,a.add(k);let A=[],j=[],M=[],N=[],P=[],F=0;for(let i of[-1,1]){let a=F,o=[];for(let a=t;a<=r+x-1;a+=x){let t=Math.min(a,r);o.push(t);let s=Math.min(t*e.step,e.length);for(let r of e7){let a=n.clampLateral(t,i*(p+E5+r));e.toWorld(s,a,g);let o=n.column(t,i).H[e7.indexOf(r)];A.push(g.x,o,g.z),M.push(g.x/4,g.z/4);let c=dx(g.x*.012,g.z*.012,n.seed+3,3),l=_[Math.min(_.length-1,Math.floor(c*_.length*1.2))].clone(),u=Math.abs(a)-p-E5,d=l.clone().multiply(b),f=n7(120,420,u)*.6;d.lerp(v.clone().multiply(b),f);let m=.9+dx(g.x*.06,g.z*.06,77,2)*.2;j.push(d.r*m,d.g*m,d.b*m);let h=n7(.66,.78,dx(g.x*.03,g.z*.03,n.seed+11,3));P.push(0,Math.max(u<1.6?.85:u<3.5?.35:0,h*.8),n7(14,26,u),f),F++}}let s=e7.length;for(let e=0;e<o.length-1;e++)for(let t=0;t<s-1;t++){let n=a+e*s+t,r=n+s;i>0?N.push(n,n+1,r,n+1,r+1,r):N.push(n+1,n,r+1,n,r,r+1)}}let I=new cd;I.setAttribute(`position`,new G(A,3)),I.setAttribute(`color`,new G(j,3)),I.setAttribute(`uv`,new G(M,2)),I.setAttribute(`splat`,new G(P,4)),I.setIndex(N),I.computeVertexNormals();let ee=I.attributes.normal,te=I.attributes.splat;for(let e=0;e<ee.count;e++)te.setX(e,n7(.86,.62,Math.abs(ee.getY(e))));let ne=new K(I,f);ne.receiveShadow=i!==`low`,a.add(ne)}let S=new K(new ah(3e3,48),new xg({color:v.clone().multiplyScalar(.9)}));S.rotation.x=-Math.PI/2,S.position.y=n.minY-12,S.frustumCulled=!1,a.add(S);let C=null,w=0;if(n.water){let e=h5(r),i=new yg({color:new W(n.water.color).multiplyScalar(.55),roughness:.12,metalness:0,normalMap:e,normalScale:new V(.3,.3),envMapIntensity:.25});e.repeat.set(160,160),a7(i,t),C=new K(new ah(3200,64),i),C.rotation.x=-Math.PI/2,C.position.y=n.water.level,C.frustumCulled=!1,a.add(C),S.position.y=n.water.level-30}return{group:a,ground:S,water:C,roadMat:u,update(e,t){C&&(w+=e,C.material.normalMap.offset.set(t.x/6400*160+w*.01,-t.z/6400*160+w*.006),C.material.userData.uT.value=w)}}}function a7(e,t){let n={value:0};e.userData.uT=n;let r=new H(...t.sun?t.sun.dir:[.3,.7,-.6]).normalize(),i=t.night?.25:t.wet||t.fogDense?.15:1;e.onBeforeCompile=e=>{e.uniforms.uT=n,e.uniforms.uSkyTop={value:new W(t.skyTop)},e.uniforms.uHorizon={value:new W(t.skyHorizon)},e.uniforms.uSunDir={value:r},e.uniforms.uSunCol={value:new W(t.sun?t.sun.color:0xffffff).multiplyScalar(i)},e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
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
        }`).replace(`#include <fog_fragment>`,S0.fog_fragment.replace(`fogColor, fogFactor )`,`fogColor, fogFactor * 0.75 )`))},e.customProgramCacheKey=()=>`sea`}var o7=[0xc9b14a,9071160,7313976,0xb8a050,5143082,0xa07c46];function s7(e,t,n,r,i={},a=null){let o=new yg({map:e.map,normalMap:r===`low`?null:e.normalMap,normalScale:new V(.8,.8),roughness:1,metalness:0,vertexColors:!0}),s=i.snow?.3:i.id===`desert`?.55:i.id===`city`?.6:1;return o.onBeforeCompile=e=>{e.uniforms.dirtMap={value:t.map},e.uniforms.rockMap={value:n.map},e.uniforms.fieldCols={value:o7.map(e=>new W(e))},e.uniforms.cropAmt={value:i.crops||0},e.uniforms.macroAmt={value:s},e.uniforms.wetAmt={value:+!!i.wet},e.uniforms.waterLvl={value:a?a.level:-1e6},e.uniforms.farCol={value:new W(i.far||6320208)},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
        }`).replace(`#include <color_fragment>`,``)},o.customProgramCacheKey=()=>`terrain-splat2|`+s+`|`+(i.crops||0),o}function c7(e,t){e.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
        roughnessFactor = mix(roughnessFactor, 0.75, cover);`)},e.customProgramCacheKey=()=>`snow-`+t}function l7(e,t,n){e.color.multiplyScalar(n?.55:.62),e.roughness=.42,e.envMapIntensity=n?2.2:1.6,e.onBeforeCompile=e=>{e.uniforms.wetness={value:t},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
        normal = normalize(mix(normal, normalize(vNormal), pud * 0.9));`)},e.customProgramCacheKey=()=>`wet-road`}var u7={value:0};function d7(e,t,n,r,i=7,a=null){let o=new H(...e),s=new H(...t),c=[],l=a?4:1;for(let e=0;e<=l;e++){let t=e/l,n=o.clone().lerp(s,t);a&&n.add(new H(...a).multiplyScalar(Math.sin(t*Math.PI)*.5+t*t*.5)),c.push(n)}let u=new vh(c),d=new cg(u,l*2,1,i,!1),f=d.attributes.position,p=d.attributes.uv,m=o.distanceTo(s),h=i+1;for(let e=0;e<f.count;e++){let t=Math.floor(e/h)/(l*2),i=u.getPoint(t),a=n+(r-n)*t;f.setXYZ(e,i.x+(f.getX(e)-i.x)*a,i.y+(f.getY(e)-i.y)*a,i.z+(f.getZ(e)-i.z)*a),p.setXY(e,p.getY(e)*Math.max(1,Math.round(n*6)),t*m/2)}return d.computeVertexNormals(),d}function f7(e,t,n,r,i,a={}){let o=[],s=[],c=[],l=[],u=[],d=new H(...t),f=new H(...n),p=new H(0,1,0);for(let t=0;t<r;t++){let t;do t=new H(e()*2-1,e()*2-1,e()*2-1);while(t.lengthSq()>1||t.lengthSq()<.01);let n=.45+.55*e()**.4;t.normalize().multiplyScalar(n);let r=new H(t.x*f.x,t.y*f.y,t.z*f.z).add(d),m=t.clone().normalize().clone().lerp(new H(e()-.5,e()-.5,e()-.5).normalize(),.55).normalize(),h=new H().crossVectors(m,Math.abs(m.y)>.9?new H(1,0,0):p).normalize(),g=new H().crossVectors(m,h).normalize(),_=e()*Math.PI*2,v=h.clone().multiplyScalar(Math.cos(_)).add(g.clone().multiplyScalar(Math.sin(_))),y=new H().crossVectors(m,v),b=i*(.75+e()*.5)/2,x=o.length/3;for(let[e,t]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let n=r.clone().addScaledVector(v,e*b).addScaledVector(y,t*b);o.push(n.x,n.y,n.z);let i=n.clone().sub(d);i.set(i.x/f.x,i.y/f.y+.15,i.z/f.z);let u=Math.min(1.2,i.length()),m=i.normalize().lerp(p,.2).normalize();s.push(m.x,m.y,m.z),c.push(e*.5+.5,t*.5+.5);let h=Math.max(.25,Math.min(1,.2+u*.75+i.y*.12))*(a.ao||1);l.push(h,h,h)}u.push(x,x+1,x+2,x,x+2,x+3)}return p7(o,s,c,l,u)}function p7(e,t,n,r,i){let a=new cd;return a.setAttribute(`position`,new G(e,3)),a.setAttribute(`normal`,new G(t,3)),a.setAttribute(`uv`,new G(n,2)),a.setAttribute(`color`,new G(r,3)),a.setIndex(i),a}function m7(e,t,n,r,i=!0){let a=[],o=[],s=[],c=[],l=[],u=(e,t,n,r,i,u,d=!1)=>{let f=new H(Math.cos(n),0,Math.sin(n)),p=new H(-f.z,0,f.x),m=(t*.95+.8)*i,h=new H(0,e+.25,0).addScaledVector(f,-.15),g=h.clone().addScaledVector(f,t*.5).add(new H(0,r*t*.25,0)),_=h.clone().addScaledVector(f,t).add(new H(0,r*t,0)),v=f.clone().multiplyScalar(.55).add(new H(0,.8,0)).normalize(),y=a.length/3;if(d){for(let[e,t,n]of[[h,m*.22,0],[_,m*.45,1]])for(let r of[-1,1]){let i=e.clone().addScaledVector(p,r*t);a.push(i.x,i.y,i.z),o.push(v.x,v.y,v.z),s.push(n,r<0?.02:.98),c.push(u,u,u)}l.push(y,y+1,y+3,y,y+3,y+2);return}let b=[[h,m*.22,0,u*.7],[g,m*.5,.5,u*.9],[_,m*.42,1,u]];for(let[e,t,n,r]of b)for(let i of[-1,1]){let l=e.clone().addScaledVector(p,i*t);a.push(l.x,l.y,l.z),o.push(v.x,v.y,v.z),s.push(n,i<0?.02:.98),c.push(r,r,r)}l.push(y,y+1,y+3,y,y+3,y+2,y+2,y+3,y+5,y+2,y+5,y+4)};for(let a=0;a<r;a++){let o=a/r,s=t*(.14+o*.8),c=n*(1-o)**.95+.4,l=Math.max(5,Math.round(10-o*5)),d=.5+.5*o;for(let t=0;t<l;t++)u(s,c,t/l*Math.PI*2+e()*.6+a*.7,-.38-e()*.25,1,d+.08);let f=s+t*.4/r,p=c*.82;if(i)for(let t=0;t<l-2;t++)u(f,p,(t+.5)/(l-2)*Math.PI*2+e()*.5+a*.7,-.3-e()*.25,.9,d,!0)}let d=p7(a,o,s,c,l);return i?C6([d,f7(e,[0,t*.36,0],[n*.36,t*.26,n*.36],Math.round(r*1.2),1.4,{ao:.5})]):d}function h7(e,t,n){let r=[],i=[],a=[],o=[],s=[];for(let c=0;c<n;c++){let l=c%3==0,u=c/n*Math.PI*2+e()*.5,d=new H(Math.cos(u),0,Math.sin(u)),f=new H(-d.z,0,d.x),p=(l?4:5.8)+e()*1.4,m=l?2.4+e()*.8:.9+e()*.6,h=l?1.8:5.2+e()*1.6,g=r.length/3,_=(e()-.5)*.5;for(let e=0;e<=7;e++){let n=e/7,c=new H(...t).addScaledVector(d,n*p*(l?.8:1)).add(new H(0,m*Math.sin(n*Math.PI*.55)-n*n*h,0)),u=(n<.12?n/.12*.4:1.2*Math.sin(Math.min(1,(n-.12)/.88*1.1+.15)*Math.PI)+.08)*(l?.8:1),v=new H(0,1,0).addScaledVector(d,.25).normalize(),y=.45+n*.2;for(let e of[-1,1]){let t=c.clone().addScaledVector(f,e*u*Math.cos(_*n)).add(new H(0,-u*y+e*u*Math.sin(_*n)*.6,0));r.push(t.x,t.y,t.z),i.push(v.x,v.y,v.z),a.push(n,e<0?0:1);let s=l?1:.75+n*.2;o.push(s,s,s)}if(e<7){let t=g+e*2;s.push(t,t+1,t+3,t,t+3,t+2)}}}return p7(r,i,a,o,s)}function g7(e,t,n,r=12,i=44,a=22){let o=new vh(e.map(e=>new H(...e))),s=o.computeFrenetFrames(a,!1),c=[],l=[],u=[],d=[],f=new H,p=new H;for(let e=0;e<=a;e++){let d=e/a;o.getPointAt(d,f);let m=s.normals[e],h=s.binormals[e],g=t+(n-t)*d;d>.8&&(g*=Math.max(0,1-((d-.8)/.2)**2)**.42);for(let e=0;e<=i;e++){let t=e/i*Math.PI*2,n=Math.cos(t*r),a=g*(1+.075*Math.sign(n)*Math.abs(n)**.6);p.copy(m).multiplyScalar(Math.cos(t)).addScaledVector(h,Math.sin(t)),c.push(f.x+p.x*a,f.y+p.y*a,f.z+p.z*a);let o=.72+.33*(n*.5+.5)+(d>.9?.08:0);l.push(o,o,o*.95),u.push(e/i,d)}}for(let e=0;e<a;e++)for(let t=0;t<i;t++){let n=e*(i+1)+t,r=n+i+1;d.push(n,r,n+1,r,r+1,n+1)}let m=new cd;return m.setAttribute(`position`,new G(c,3)),m.setAttribute(`color`,new G(l,3)),m.setAttribute(`uv`,new G(u,2)),m.setIndex(d),m.computeVertexNormals(),m.toNonIndexed()}function _7(){return C6([g7([[0,-.3,0],[.02,1.8,0],[-.03,3.8,0],[0,5.6,0]],.42,.37,14,48,34),g7([[.2,1.9,0],[.8,2,0],[1.2,2.45,0],[1.3,3.4,0],[1.28,4.15,0]],.27,.25),g7([[-.2,2.8,.05],[-.75,2.9,.1],[-1.05,3.35,.12],[-1.1,4.45,.1]],.25,.23),g7([[.03,3.6,.2],[.1,3.7,.65],[.13,4.05,.88],[.13,4.7,.9]],.2,.19,10,36,16)])}function v7(e=1){let t=new ng(1,3),n=t.attributes.position,r=t.attributes.uv;for(let t=0;t<n.count;t++){let i=n.getX(t),a=n.getY(t),o=n.getZ(t),s=.75+dx(i*1.3+e,o*1.3+a*.7,e,4)*.55;n.setXYZ(t,i*s*1.25,Math.max(-.25,a*s*.8),o*s),r.setXY(t,(Math.atan2(o,i)/Math.PI+1)*1.5,a*1.2)}return t.computeVertexNormals(),t.translate(0,.35,0),t}function y7(e,t,n){return e.onBeforeCompile=e=>{e.uniforms.uWind=u7,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uWind;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        #ifdef USE_INSTANCING
          vec3 iw = (instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
        #else
          vec3 iw = vec3(0.0);
        #endif
        float sway = sin(uWind * 1.7 + iw.x * 0.11 + iw.z * 0.07) * 0.6 + sin(uWind * 3.1 + iw.z * 0.23 + position.y) * 0.4;
        transformed.xz += vec2(sway, sway * 0.6) * ${t.toFixed(3)} * max(0.0, position.y - 0.5);`),e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_begin>`,S0.normal_fragment_begin.replace(`normal *= faceDirection;`,``))},e.customProgramCacheKey=()=>n,e}function b7(e,t=.85){let n=e.onBeforeCompile,r=e.customProgramCacheKey;return e.onBeforeCompile=(e,r)=>{n&&n(e,r),e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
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
      }`)},e.customProgramCacheKey=()=>(r?r.call(e):``)+`|snow`+t,e}var x7=new Map;function S7(t,n,r,i=!1){let a=t+r+(i?`snow`:``);if(x7.has(a))return x7.get(a);let o=e(t.length*31+7),s=[],c=(e,t)=>y7(new xg({map:u5(n,e),color:0xb0b0b0,alphaTest:.4,alphaToCoverage:r!==`low`,side:2,vertexColors:!0}),t===`grass`?.12:.025,`leaf`+t),l=e=>{let t=l5(n,e);return new yg({map:t.map,normalMap:t.normalMap,roughness:.95})},u=r===`low`?.55:r===`medium`?.75:1;switch(t){case`oak`:{let e=[d7([0,-.3,0],[.1,4.2,0],.38,.2,9)];for(let t=0;t<5;t++){let n=t/5*Math.PI*2+o();e.push(d7([.05,2.6+t*.3,0],[Math.cos(n)*2.2,4.6+o()*1.2,Math.sin(n)*2.2],.16,.05,6,[0,.6,0]))}s.push({geometry:C6(e),material:l(`oak`)});let t=[[0,5.6,0,2.6,2.2],[1.7,5,.6,1.8,1.5],[-1.5,5.2,-.9,1.9,1.6],[.4,4.8,-1.8,1.7,1.4],[-.6,4.7,1.7,1.7,1.4],[.2,6.9,.3,1.7,1.2]],n=Math.round(270*u);s.push({geometry:C6(t.map(([e,t,r,i,a],s)=>f7(o,[e,t,r],[i,a,i],Math.round(n*(s===0?.3:.14)),1.25))),material:c(`broad`,`oak`),tint:!0});break}case`poplar`:{let e=[d7([0,-.3,0],[0,12.5,0],.3,.06,8)];for(let t=0;t<7;t++){let n=t*2.4,r=2.2+t*1.25;e.push(d7([0,r,0],[Math.cos(n)*.9,r+2.6,Math.sin(n)*.9],.08,.03,5))}s.push({geometry:C6(e),material:l(`oak`)}),s.push({geometry:C6([f7(o,[0,7.4,0],[1.55,5.4,1.55],Math.round(200*u),1.15),f7(o,[0,7,0],[.9,4.6,.9],Math.round(60*u),1.3,{ao:.7})]),material:c(`broad`,`poplar`),tint:!0});break}case`pine`:case`fir`:{let e=t===`fir`?11:13;s.push({geometry:d7([0,-.3,0],[0,e*.9,0],.24,.035,7),material:l(`pine`)}),s.push({geometry:m7(o,e,t===`fir`?3.4:2.9,Math.round((t===`fir`?15:12)*(r===`low`?.6:r===`medium`?.8:1)),r===`high`),material:c(`needle`,t),tint:!0});break}case`palm`:{s.push({geometry:d7([0,-.3,0],[.9,8.2,0],.26,.19,8,[.6,0,0]),material:l(`palm`)}),s.push({geometry:h7(o,[1,8.3,0],r===`low`?14:24),material:c(`palm`,`palm`),tint:!0});let e=[];for(let t=0;t<5;t++){let n=t*1.3;e.push(new og(.17,7,5).translate(1+Math.cos(n)*.24,7.95-t%2*.15,Math.sin(n)*.24))}e.push(new oh(.2,.25,.7,8).translate(.97,8.05,0)),s.push({geometry:C6(e),material:new yg({color:5982762,roughness:.8})});break}case`bush`:s.push({geometry:f7(o,[0,.9,0],[1.6,1,1.6],Math.round(40*u),1.2),material:c(`broad`,`bush`),tint:!0});break;case`shrub`:s.push({geometry:f7(o,[0,.6,0],[1.1,.6,1.1],Math.round(24*u),1),material:c(`dry`,`shrub`),tint:!0});break;case`cactus`:s.push({geometry:_7(),material:new yg({color:6259778,roughness:.75,vertexColors:!0}),tint:!0});break;default:{let e=w7(n);s.push({geometry:v7(3),material:new yg({map:e.map,normalMap:e.normalMap,roughness:.92}),tint:!0})}}for(let e of s)e.geometry.userData.shared=!0,i&&b7(e.material,t===`rock`?.75:.7);return x7.set(a,s),s}var C7=null,w7=e=>c5(e,C7||{id:`meadow`}),T7=100;function E7(t,n,r,i,a,o){if(i===`low`||r.city)return null;let s=new ol,c=e(n.seed*13+1),l=[],u=[],d=[],f=[];for(let e=0;e<3;e++){let t=e/3*Math.PI,n=Math.cos(t)*.4,r=Math.sin(t)*.4,i=l.length/3;l.push(-n,0,-r,n,0,r,n,.42,r,-n,.42,-r);for(let e=0;e<4;e++)u.push(0,1,0);d.push(0,0,1,0,1,1,0,1),f.push(i,i+1,i+2,i,i+2,i+3)}let p=new cd;p.setAttribute(`position`,new G(l,3)),p.setAttribute(`normal`,new G(u,3)),p.setAttribute(`uv`,new G(d,2)),p.setIndex(f);let m=new xg({map:u5(null,`grass`),alphaTest:.4,alphaToCoverage:!0,side:2}),h=i===`high`?150:95;m.onBeforeCompile=e=>{e.uniforms.uWind=u7,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uWind;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        vec3 iw = (modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
        float fade = 1.0 - smoothstep(${(h*.6).toFixed(1)}, ${h.toFixed(1)}, distance(iw, cameraPosition));
        transformed *= fade;
        float sway = sin(uWind * 2.3 + iw.x * 0.35 + iw.z * 0.25) * 0.09 + sin(uWind * 4.1 + iw.z * 0.6) * 0.04;
        transformed.x += sway * uv.y; transformed.z += sway * 0.5 * uv.y;`)},m.customProgramCacheKey=()=>`grass`+h;let g=!!r.mesas,_=!!r.snow,v=r.tufts||(g?[0xb89a5a,0xa08850,0xc8ab6a]:_?[8022600,9074772,6970948]:r.grass),y=(i===`high`?24:11)*(g?.2:_?.12:1),b=[],x=new U,S=new us,C=new hc,w=new H,T=new H,E={},D=new W;for(let e=0;e<t.length;e+=T7){let r=[],i=Math.round(T7*y);for(let s=0;s<i;s++){let i=e+c()*T7,s=c()<.5?-1:1;if(n.water&&s===n.water.side&&c()<.7)continue;let l=o*.6+c()**2.6*18,u=n.clampLateral(Math.round(i/t.step),s*(a+l));Math.abs(u)<a+.9||r.push({s:i,lat:u})}if(!r.length)continue;let l=new wp(p,m,r.length);r.forEach((e,r)=>{t.toWorld(e.s,e.lat,E),T.set(E.x,n.height(e.s,e.lat)-.04,E.z),C.set(0,c()*Math.PI,0),S.setFromEuler(C);let i=.7+c()*.8;w.set(i,i*(.7+c()*.7),i),x.compose(T,S,w),l.setMatrixAt(r,x),D.set(v[Math.floor(c()*v.length)]).multiplyScalar(1.9+c()*.5),l.setColorAt(r,D)}),l.computeBoundingSphere(),l.receiveShadow=!0,l.userData.s=e+T7/2,b.push(l),s.add(l)}p.userData.shared=!1;let O=h+T7;return{group:s,update(e){for(let t of b)t.visible=Math.abs(t.userData.s-e)<O}}}var e9=512,t9=[0xa8482a,0xc46a3c,9650207,0xd38a52,0xb65a32,9058846,0xcf7d45];function n9(e,t){let n=Array.from({length:22},()=>.7+e()*.45);n=n.map((e,t)=>(e*2+n[(t+1)%22]+n[(t+22-1)%22])/4);let r=t?.9:.62,i=[[-.06,1.75,.12],[.06,1.38,.1],[.15,1.08,.05],[.17,1,.03],[.38,.98,.04],[.41,.9,.02],[.44,.88,.03],[.66,.86-(1-r)*.25,.04],[.69,.78-(1-r)*.3,.02],[.72,.76-(1-r)*.35,.03],[.96,r*.82,.04],[1,r*.8,.02]].map(([t,r,i])=>n.map((n,a)=>{let o=a/22*Math.PI*2,s=n*r*(1+(e()-.5)*i*2);return[Math.cos(o)*s,t+(e()-.5)*.012,Math.sin(o)*s]})),a=[],o=[],s=[],c=new W,l=(t,n)=>{if(t<.16)return c.setHex(0xc9946a).multiplyScalar(.9+e()*.15),c;let r=Math.floor(t*16+Math.sin(n*.7)*.6);return c.setHex(t9[(r%t9.length+t9.length)%t9.length]).multiplyScalar(.88+e()*.2),c},u=new H,d=new H,f=new H;for(let e=0;e<i.length-1;e++){let t=i[e],n=i[e+1];for(let e=0;e<22;e++){let r=(e+1)%22;u.set(n[r][0]-t[e][0],n[r][1]-t[e][1],n[r][2]-t[e][2]),d.set(n[e][0]-t[r][0],n[e][1]-t[r][1],n[e][2]-t[r][2]),f.crossVectors(d,u).normalize();let i=l((t[e][1]+n[r][1])/2,e);for(let c of[t[e],n[e],n[r],t[e],n[r],t[r]])a.push(...c),o.push(i.r,i.g,i.b),s.push(f.x,f.y,f.z)}}let p=i[i.length-1],m=[0,p.reduce((e,t)=>e+t[1],0)/22+.005,0];for(let e=0;e<22;e++){let t=(e+1)%22,n=c.setHex(0xb8693c);for(let r of[m,p[t],p[e]])a.push(...r),o.push(n.r,n.g,n.b),s.push(0,1,0)}let h=new cd;return h.setAttribute(`position`,new G(a,3)),h.setAttribute(`color`,new G(o,3)),h.setAttribute(`normal`,new G(s,3)),h}function r9(e,t,n,r,i,a){let o=[n9(i,!0),n9(i,!1),n9(i,!0)],s=new yg({vertexColors:!0,roughness:.95,metalness:0}),c=[],l={},u={};for(let e=0;e<=t.length;e+=15)t.sample(e,l),c.push(l.x,l.z);let d=(e,t)=>{let n=1/0;for(let r=0;r<c.length;r+=2){let i=c[r]-e,a=c[r+1]-t;n=Math.min(n,i*i+a*a)}return Math.sqrt(n)},f=[[],[],[]],p=r===`low`?320:200;for(let e=60;e<t.length;e+=p*(.7+i()*.6)){let r=(i()<.5?-1:1)*(150+i()*220),a=(Math.abs(r)-150)/220,o=22+i()*30+a*25,s=30+i()*40+a*55;if(t.toWorld(e,r,u),d(u.x,u.z)<o*1.75+45||f.some(e=>e.some(e=>Math.hypot(e.x-u.x,e.z-u.z)<(e.R+o)*1.5)))continue;let c=n.height(e,r)-2;f[Math.floor(i()*3)].push({x:u.x,y:c,z:u.z,R:o,H:s,rot:i()*Math.PI*2})}let m=new U,h=new us,g=new H,_=new H,v=new H(0,1,0);f.forEach((t,n)=>{if(!t.length)return;let i=new wp(o[n],s,t.length);t.forEach((e,t)=>{m.compose(_.set(e.x,e.y,e.z),h.setFromAxisAngle(v,e.rot),g.set(e.R,e.H,e.R)),i.setMatrixAt(t,m)}),i.computeBoundingSphere(),i.receiveShadow=r===`high`,e.add(i)})}function i9(e,t,n){let r=new H(...e),i=new H(...t).clone().sub(r),a=i.length();i.normalize();let o=new H().crossVectors(i,Math.abs(i.y)>.9?new H(0,0,1):new H(0,1,0)).normalize(),s=new H().crossVectors(i,o).normalize(),c=new H(0,1,0),l=(e,t,n)=>{let r=t.clone().sub(e);return new oh(n,n,r.length(),6,1,!0).applyQuaternion(new us().setFromUnitVectors(c,r.normalize())).translate((e.x+t.x)/2,(e.y+t.y)/2,(e.z+t.z)/2)},u=n/2,d=[[u,u],[-u,u],[-u,-u],[u,-u]],f=(e,t)=>r.clone().addScaledVector(i,e).addScaledVector(o,t[0]).addScaledVector(s,t[1]),p=d.map(e=>l(f(0,e),f(a,e),.035)),m=Math.max(1,Math.round(a/n));for(let e=0;e<4;e++){let t=d[e],n=d[(e+1)%4];for(let e=0;e<m;e++){let r=e/m*a,i=(e+1)/m*a;p.push(e%2?l(f(r,t),f(i,n),.016):l(f(r,n),f(i,t),.016))}}return p}function a9(e,t){let n=e.index?e.toNonIndexed():e,r=new W(t),i=n.attributes.position.count,a=new Float32Array(i*3);for(let e=0;e<i;e++)a[e*3]=r.r,a[e*3+1]=r.g,a[e*3+2]=r.b;return n.setAttribute(`color`,new xu(a,3)),n.attributes.uv&&n.deleteAttribute(`uv`),n}var o9=(e,t,n,r,i=1,a=1,o=1,s=0,c=0)=>(e.scale(i,a,o),s&&e.rotateX(s),c&&e.rotateZ(c),e.translate(t,n,r),e);function s9(){let e=new rh(8,6,6).translate(0,2.5,0),t=e.attributes.uv;for(let e=0;e<6;e++)for(let n=0;n<4;n++){let r=e*4+n,i=t.getX(r),a=t.getY(r);e<2?t.setXY(r,(8+i*6)/16,a):e<4?t.setXY(r,.9375,.5):t.setXY(r,i*8/16,a)}let n=5.5,r=new cd,i=[],a=[];for(let e of[3,-3]){let t=e>0?[[-4,n],[4,n],[0,8.5]]:[[4,n],[-4,n],[0,8.5]];for(let[r,o]of t)i.push(r,o,e),a.push((14.5+r/8)/16,.5+(o-n)/18)}r.setAttribute(`position`,new G(i,3)),r.setAttribute(`uv`,new G(a,2)),r.computeVertexNormals();let o=C6([e.toNonIndexed(),r]),s=Math.atan2(3,4),c=Math.hypot(3,4)+.55,l=e=>{let t=new rh(c,.16,6.8),n=t.attributes.uv;for(let e=0;e<n.count;e++)n.setXY(e,n.getX(e)*c/3,n.getY(e)*6.8/3);return t.translate(-e*c/2,0,0).rotateZ(e*s).translate(0,8.6,0),t.toNonIndexed()},u=new oh(.16,.16,6.8,8).rotateX(Math.PI/2).translate(0,8.62,0).toNonIndexed(),d=new rh(.7,2.2,.7).translate(2,7.9,1).toNonIndexed(),f=new rh(.9,.12,.9).translate(2,9.05,1).toNonIndexed();return{body:o,roof:C6([l(1),l(-1),u,d,f])}}function c9(r,i,a,o,s,c,l=r.length){let u=new ol,d=e(a.seed*7+3),f=r.halfWidth,p=i.treeDensity*(c===`low`?.45:c===`medium`?.75:1),m=c===`high`,h={},g={};Math.ceil(r.length/e9);let _=c===`high`;C7=i,x7.forEach((e,t)=>{t.startsWith(`rock`)&&x7.delete(t)});let v=[...new Set(i.trees)],y=Object.fromEntries(v.map(e=>[e,S7(e,s,c,!!i.snowTrees)])),b={},x=(e,t,n,r,i,a,o=!1)=>{let s=Math.floor(t/e9),c=e+`:`+s+(o?`:ns`:``);(b[c]||(b[c]={kind:e,items:[],noShadow:o})).items.push({s:t,lat:n,scale:r,rot:i,tint:a})};for(let e=20;e<r.length;e+=6/p)for(let o of[-1,1]){if(a.water&&o===a.water.side&&d()>.15)continue;let s=dx(e*.01,o*10,a.seed+5,2);if(d()>s*1.6)continue;let c=d()<.5?t(d,8.5,30):t(d,30,160),l=a.clampLateral(Math.round(e/r.step),o*(f+E5+c));Math.abs(l)<f+8||x(n(d,i.trees),e+t(d,-2,2),l,t(d,.75,1.35),d()*Math.PI*2,t(d,.85,1.15))}if((i.id===`forest`||i.id===`snow`)&&c===`high`){let e=i.trees.filter(e=>e===`pine`||e===`fir`);for(let i=20;i<r.length;i+=7/p)for(let o of[-1,1]){if(dx(i*.006,o*7+3,a.seed+11,2)<.42||d()>.75)continue;let s=10+d()**.9*42,c=a.clampLateral(Math.round(i/r.step),o*(f+E5+s));Math.abs(c)<f+9||x(n(d,e),i+t(d,-1.5,1.5),c,t(d,.8,1.4),d()*Math.PI*2,t(d,.8,1.1),!0)}}i.rocks>0&&!v.includes(`rock`)&&(y.rock=S7(`rock`,s,c,!!i.snowTrees));for(let e=30;e<r.length;e+=40){if(d()>i.rocks)continue;let n=d()<.5?-1:1,o=a.clampLateral(Math.round(e/r.step),n*(f+E5+t(d,7,60)));Math.abs(o)<f+8||x(`rock`,e,o,t(d,.6,2.2),d()*6,t(d,.8,1.1))}let S=new U,C=new us,w=new hc,T=new H,E=new H,D=new W;for(let e in b){let{kind:t,items:n,noShadow:i}=b[e];for(let e of y[t]){let o=new wp(e.geometry,e.material,n.length);n.forEach((n,i)=>{r.toWorld(n.s,n.lat,h);let s=a.height(n.s,n.lat);w.set(0,n.rot,0),C.setFromEuler(w),T.setScalar(n.scale),E.set(h.x,s-.15,h.z),t===`rock`&&T.set(n.scale,n.scale*(.6+n.rot%1*.5),n.scale*(.8+n.rot*7%1*.4)),S.compose(E,C,T),o.setMatrixAt(i,S),e.tint&&o.setColorAt(i,D.setRGB(n.tint*(.92+n.rot*3%1*.1),n.tint,n.tint*(.9+n.rot*5%1*.15)))}),o.computeBoundingSphere(),o.castShadow=_&&!i,o.receiveShadow=t===`rock`,u.add(o)}}if(i.houses>0){let{body:e,roof:o}=s9(),c=[0,1].map(e=>new yg({map:p5(s,e),roughness:.9})),l=i.night?[0,1].map(e=>new yg({map:p5(s,e),roughness:.9,emissiveMap:p5(s,0,!0),emissive:0xffffff,emissiveIntensity:1.4})):null,p=new yg({map:m5(s),roughness:.8,flatShading:!0}),_=[];for(let e=120;e<r.length-100;e+=t(d,90,260)){if(d()>i.houses)continue;let n=a.water&&d()<.85?-a.water.side:d()<.5?-1:1,o=d()<.3?3:1;for(let i=0;i<o;i++){let o=e+i*16,s=a.clampLateral(Math.round(o/r.step),n*(f+E5+t(d,14,45)));Math.abs(s)<f+12||_.push({s:o,lat:s,side:n})}}if(_.length){_.forEach(e=>{e.lit=!!l&&d()<.75,e.variant=+(d()<.35)});let i=new wp(o,p,_.length),s=[0xf2e8d5,0xe8d8b8,0xf5f5f0,0xd9c7a7,0xc9d6df,0xf0d8c8],f=[0xa33a2a,8010282,4868690,9062954],v=new Map;_.forEach((e,o)=>{r.toWorld(e.s,e.lat,h),r.sample(e.s,g);let u=a.height(e.s,e.lat);w.set(0,-g.heading+(e.side>0?Math.PI/2:-Math.PI/2),0),C.setFromEuler(w),T.set(t(d,.85,1.15),t(d,.92,1.1),t(d,.85,1.1)),E.set(h.x,u,h.z);let p=new U().compose(E,C,T);i.setMatrixAt(o,p),i.setColorAt(o,D.set(n(d,f)));let m=e.variant+(e.lit?`l`:`d`);v.has(m)||v.set(m,{mat:(e.lit?l:c)[e.variant],list:[]}),v.get(m).list.push({m:p,c:e.variant?n(d,[0xf5f2ea,0xf0e8d8]):n(d,s)})});let y=[i];for(let{mat:t,list:n}of v.values()){let r=new wp(e,t,n.length);n.forEach((e,t)=>{r.setMatrixAt(t,e.m),r.setColorAt(t,D.set(e.c))}),y.push(r)}for(let e of y)e&&(e.computeBoundingSphere(),e.castShadow=m,e.receiveShadow=!0,u.add(e))}}let O=new yg({color:0xc9ced6,metalness:.75,roughness:.35,side:2}),k=new rh(.12,.9,.12);k.translate(0,.45,0);let A=[];for(let e of o.segments){let t=[],n=[],i=e.side*(f+1.4),a=0;for(let o=e.s0;o<=e.s1;o+=2){r.toWorld(o,i,h);let s=r.sample(o,g).y;if(t.push(h.x,s+.82,h.z,h.x-Math.cos(g.heading)*e.side*.08,s+.66,h.z-Math.sin(g.heading)*e.side*.08,h.x,s+.5,h.z),a>0){let e=(a-1)*3,t=a*3;n.push(e,t,e+1,e+1,t,t+1,e+1,t+1,e+2,e+2,t+1,t+2)}Math.round(o)%4==0&&A.push({x:h.x,y:s,z:h.z}),a++}if(a<2)continue;let o=new cd;o.setAttribute(`position`,new G(t,3)),o.setIndex(n),o.computeVertexNormals();let s=new K(o,O);s.castShadow=m,u.add(s)}if(A.length){let e=new wp(k,new xg({color:9080726}),A.length);A.forEach((t,n)=>{S.makeTranslation(t.x,t.y,t.z),e.setMatrixAt(n,S)}),e.computeBoundingSphere(),u.add(e)}let j=[],M=new xg({color:8018490}),N=[],P=[];for(let e=60;e<r.length-40;){let n=t(d,60,220);if(d()<i.fences){let t=d()<.5?-1:1;if(!(a.water&&t===a.water.side)){let i=t*(f+E5+4.5),o=[],s=[],c=0;for(let t=e;t<Math.min(r.length,e+n);t+=3){let e=a.clampLateral(Math.round(t/r.step),i);r.toWorld(t,e,h);let n=a.height(t,e);if(N.push({x:h.x,y:n,z:h.z}),o.push(h.x,n+1.05,h.z,h.x,n+.95,h.z,h.x,n+.6,h.z,h.x,n+.5,h.z),c>0){let e=(c-1)*4,t=c*4;s.push(e,t,e+1,e+1,t,t+1,e+2,t+2,e+3,e+3,t+2,t+3)}c++}if(c>1){let e=new cd;e.setAttribute(`position`,new G(o,3)),e.setIndex(s),e.computeVertexNormals(),P.push(e)}}}e+=n+t(d,40,200)}if(P.length){let e=new K(C6(P),new xg({color:9071176,side:2}));u.add(e)}for(let e=50;e<r.length;e+=50)for(let t of[-1,1]){let n=t*(f+.9);r.toWorld(e,n,h),j.push({x:h.x,y:r.sample(e,g).y,z:h.z,side:t})}let F=C6([a9(o9(new rh(.12,1,.12),0,.5,0),0xf5f5f5),a9(o9(new rh(.13,.2,.13),0,.85,0),1118481)]);if([...N.map(e=>({...e,fence:!0})),...j].length){let e=new wp(new oh(.07,.08,1.2,5).translate(0,.6,0),M,N.length||1);N.forEach((t,n)=>{S.makeTranslation(t.x,t.y,t.z),e.setMatrixAt(n,S)}),e.count=N.length,e.computeBoundingSphere();let t=new wp(F,new xg({vertexColors:!0}),j.length);j.forEach((e,n)=>{S.makeTranslation(e.x,e.y,e.z),t.setMatrixAt(n,S)}),t.computeBoundingSphere(),u.add(e,t)}if(i.poles>0){let e=d()<.5?-1:1,t=C6([a9(o9(new oh(.12,.16,8,6),0,4,0),5915954),a9(o9(new rh(1.6,.12,.12),0,7.4,0),5915954)]),n=[],o=[],s=null;for(let t=40;t<r.length;t+=45){if(dx(t*.004,3,a.seed,2)>i.poles+.25){s=null;continue}let c=a.clampLateral(Math.round(t/r.step),e*(f+E5+7));r.toWorld(t,c,h);let l=a.height(t,c);r.sample(t,g),n.push({x:h.x,y:l,z:h.z,h:g.heading});let u=[-.7,.7].map(e=>({x:h.x+Math.cos(g.heading)*e,y:l+7.5,z:h.z+Math.sin(g.heading)*e}));if(s)for(let e=0;e<2;e++){let t=s[e],n=u[e];for(let e=0;e<6;e++){let r=e/6,i=(e+1)/6,a=e=>-Math.sin(e*Math.PI)*.8;o.push(t.x+(n.x-t.x)*r,t.y+(n.y-t.y)*r+a(r),t.z+(n.z-t.z)*r,t.x+(n.x-t.x)*i,t.y+(n.y-t.y)*i+a(i),t.z+(n.z-t.z)*i)}}s=u}if(n.length){let e=new wp(t,new xg({vertexColors:!0}),n.length);n.forEach((t,n)=>{w.set(0,-t.h,0),C.setFromEuler(w),S.compose(E.set(t.x,t.y,t.z),C,T.setScalar(1)),e.setMatrixAt(n,S)}),e.computeBoundingSphere(),e.castShadow=m,u.add(e);let r=new cd;r.setAttribute(`position`,new G(o,3)),u.add(new gm(r,new im({color:2236962,transparent:!0,opacity:.6})))}}let I={1:new mf({map:b5(s,1)}),"-1":new mf({map:b5(s,-1)})},ee=new oh(.05,.05,1.6,6);ee.translate(0,.8,0);let te=new ig(1.1,1.1);te.translate(0,2,0);let ne=new xg({color:0x999999});for(let e of o.signs){let t=e.side*(f+2.4);r.toWorld(e.s,t,h),r.sample(e.s,g);let n=new ol;n.position.set(h.x,g.y,h.z),n.rotation.y=-g.heading;let i=new K(te,I[String(e.dir)]);i.rotation.y=0,n.add(new K(ee,ne),i),u.add(n)}let re=(e,t,n)=>{r.sample(e,g);let i=new ol,a=r.toWorld(e,0,{});i.position.set(a.x,g.y,a.z),i.rotation.y=-g.heading;let o=new yg({color:3159100,metalness:.6,roughness:.4}),c=f+1.2,l=[];for(let e of[-1,1])l.push(...i9([e*c,.25,0],[e*c,7.6,0],.5)),l.push(new rh(1.1,.25,1.1).translate(e*c,.125,0));l.push(...i9([-c-.25,7.85,0],[c+.25,7.85,0],.5));let d=new K(C6(l),new yg({color:0xc9ced6,metalness:.85,roughness:.32}));d.castShadow=!0,i.add(d);let p=new K(new rh(f*2+1.2,1.6,.12),[o,o,o,o,new mf({map:y5(s,t,n)}),new mf({map:y5(s,t,n)})]);p.position.set(0,6.6,0),p.castShadow=!0,i.add(p),u.add(i)};if(i.mesas&&r9(u,r,a,c,d,l),i.city&&l9(u,r,a,i,s,c,d,l),i.gantries){let e=[[`Nordhafen`,`12`],[`Altstadt`,`5`],[`Flughafen`,`21`],[`Bergheim`,`34`],[`Südring`,`8`],[`Messe`,`3`],[`Kesseltal`,`46`],[`Weststadt`,`9`]],t=new yg({color:9080984,metalness:.7,roughness:.4}),n=0;for(let i=420;i<l-200;i+=700+d()*300){r.sample(i,g);let a=new ol,o=r.toWorld(i,0,{});a.position.set(o.x,g.y,o.z),a.rotation.y=-g.heading;for(let e of[-1,1]){let n=new K(new rh(.35,7.4,.35),t);n.position.set(e*(f+1.6),3.7,0),a.add(n)}let c=new K(new rh(f*2+3.6,.3,.3),t);c.position.set(0,7.2,0),a.add(c);let l=T5(s,[e[n%e.length],e[(n+3)%e.length]]);n++;let d=new mf({map:l}),p=new yg({color:0x9aa0a8,metalness:.5,roughness:.5}),h=new K(new rh(6.4,3.2,.12),[p,p,p,p,d,p]);h.position.set(f*.45,6,.2),h.castShadow=m,a.add(h),u.add(a)}}re(34,`ROAD RAGE`,`#c81d25`),re(l,`ZIEL`,`#1d5fc8`);let L=E7(r,a,i,c,f,E5);return L&&u.add(L.group),{group:u,update(e){L&&L.update(e)}}}function l9(t,n,r,i,a,o,s,c){let l=n.halfWidth,u=[];for(let e of[12,18,24])for(let t of[12,21,30,42])u.push({w:e,h:t,d:14});u.push({w:18,h:60,d:16,tower:!0},{w:24,h:57,d:18,tower:!0});let d=(e,t,n,r,i=24,a=[.01,.99])=>{let o=new rh(e,t,n).translate(0,r+t/2,0),s=o.attributes.uv,c=[[n,t],[n,t],[0,0],[0,0],[e,t],[e,t]];for(let e=0;e<6;e++)for(let t=0;t<4;t++){let n=e*4+t,[r,o]=c[e];r?s.setXY(n,s.getX(n)*r/24,s.getY(n)*o/i):s.setXY(n,a[0],a[1])}return o},f=u.map(({w:e,h:t,d:n})=>d(e,t,n,-2)),p=u.map(({w:e,d:t})=>d(e+.3,6,t+.3,-1,6)),m=(e,t)=>{let n=new W(t),r=e.attributes.position.count,i=new Float32Array(r*3);for(let e=0;e<r;e++)n.toArray(i,e*3);return e.setAttribute(`color`,new xu(i,3)),e.index?e.toNonIndexed():e},h=u.map(({w:e,d:t})=>{let n=[],r=Math.round(e/6);for(let i=0;i<r;i++)for(let a of[-1,1]){let o=-e/2+(i+.5)*(e/r)-.6;(i*7+(a>0?3:0)+e)%3!=0&&(n.push(m(new rh(e/r-2.2,.06,1.5).rotateX(a*.38).translate(o,3.05,a*(t/2+.15+.68)),0xffffff)),n.push(m(new rh(e/r-2.2,.32,.04).translate(o,2.66,a*(t/2+.15+1.38)),0xdddddd)))}return n.length?C6(n):null}),g=u.map(({w:t,h:n,d:r,tower:i},a)=>{let o=n-2,s=[],c=9407880,l=5592922;s.push(m(new rh(t,.9,.3).translate(0,o+.45,r/2-.15),c),m(new rh(t,.9,.3).translate(0,o+.45,-r/2+.15),c)),s.push(m(new rh(.3,.9,r).translate(t/2-.15,o+.45,0),c),m(new rh(.3,.9,r).translate(-t/2+.15,o+.45,0),c));let u=e(a*97+5);for(let e=0;e<2+Math.floor(u()*3);e++)s.push(m(new rh(1.6,1.1,2.2).translate((u()-.5)*(t-4),o+.55,(u()-.5)*(r-4)),0xb7b9bb));if(i)s.push(m(new rh(t*.55,3.5,r*.55).translate(0,o+1.75,0),l)),s.push(m(new oh(.12,.2,9,6).translate(t*.15,o+3.5+4.5,0),0xc8c8c8));else if(u()<.5){s.push(m(new oh(1.3,1.3,2.6,12).translate(t*.22,o+2.6,-r*.15),8018490));for(let[e,n]of[[-.8,-.8],[.8,-.8],[-.8,.8],[.8,.8]])s.push(m(new rh(.12,1.3,.12).translate(t*.22+e,o+.65,-r*.15+n),l))}return C6(s)}),_=!!i.night,v=Array.from({length:4},(e,t)=>new yg({map:S5(a,!1,t),roughness:t===2?.18:.78,metalness:t===2?.55:.04,emissiveMap:_?S5(a,!0,t):null,emissive:_?0xffffff:0,emissiveIntensity:_?1.05:0})),y=Array.from({length:3},(e,t)=>new yg({map:w5(a,!1,t),roughness:.6,metalness:.05,emissiveMap:_?w5(a,!0,t):null,emissive:_?0xffffff:0,emissiveIntensity:_?.85:0})),b=new yg({vertexColors:!0,roughness:.8,metalness:.1}),x=u.map(()=>[]),S={},C={};for(let e of[-1,1]){let t=60+s()*30;for(;t<c+150;){let i=s()<.1?u.length-1-Math.floor(s()*2):Math.floor(s()*(u.length-2)),{w:a,d:o}=u[i],c=e*(l+E5+5+o/2+s()*5),d=r.clampLateral(Math.round(t/n.step),c),f=u[i].h,p=u[i].tower?s()<.75?2:3:f>=42&&s()<.4?2:[0,0,1,1,1,3,3,2][Math.floor(s()*8)];Math.abs(d-c)<.5&&!(t>10&&t<60)&&x[i].push({s:t+a/2,lat:c,side:e,style:p}),t+=a+3+s()*9}}let w=[[0xffffff,0xe6dccb,0xd4dbe2,0xf0e2d2,0xc9c4bd,0xe0e6ea],[0xffffff,0xe8d8d0,0xd8c8c0,0xf2e6dc],[0xffffff,0xdde8f0,0xe8f0ea,0xd0d8e8],[0xffffff,0xf0e8d8,0xe0e4e8,0xf4dcc8]],T=[0xc0392b,2060106,2056104,0xe0a020,8207512,3815994,0xd35400,2914939];new U;let E=new us,D=new hc,O=new H(1,1,1),k=new H,A=new W,j=(e,n,r,i)=>{let a=new wp(e,n,r.length);return r.forEach((e,t)=>{a.setMatrixAt(t,e.m),i&&a.setColorAt(t,A.set(i(e)))}),a.computeBoundingSphere(),a.castShadow=o===`high`,a.receiveShadow=!0,t.add(a),a};x.forEach((e,t)=>{if(e.length){for(let t of e)n.toWorld(t.s,t.lat,S),n.sample(t.s,C),k.set(S.x,r.height(t.s,t.lat),S.z),D.set(0,-C.heading+(t.side>0?Math.PI:0),0),E.setFromEuler(D),t.m=new U().compose(k,E,O),t.tint=w[t.style][Math.floor(s()*w[t.style].length)],t.awning=T[Math.floor(s()*T.length)],t.shops=Math.floor(s()*3);for(let n=0;n<4;n++){let r=e.filter(e=>e.style===n);r.length&&j(f[t],v[n],r,e=>e.tint)}for(let n=0;n<3;n++){let r=e.filter(e=>e.shops===n);r.length&&j(p[t],y[n],r)}h[t]&&(j(h[t],b,e,e=>e.awning).castShadow=!1),o!==`low`&&(j(g[t],b,e,()=>0xffffff).castShadow=!1)}}),u9(t,n,r,a,c)}function u9(e,t,n,r,i){let a=t.halfWidth,o=.13,s=a+.2,c=.3,l=a+E5+6.5,u=[s+c,s+c+1.6,a+E5+1.5,a+E5+4,l],d={p:[],uv:[],i:[]},f={p:[],uv:[],i:[]},p={},m=Math.min(t.length,i+200);for(let e of[-1,1]){let r=d.p.length/3,i=f.p.length/3,a=0;for(let r=0;r<=m;r+=3,a++){let i=Math.round(r/t.step),a=t.heightAt(r);for(let[n,i]of[[s,a-.02],[s,a+o],[s+c,a+o]])t.toWorld(r,e*n,p),f.p.push(p.x,i,p.z),f.uv.push(n,r);for(let s of u){let c=Math.abs(n.clampLateral(i,e*s));t.toWorld(r,e*c,p);let l=Math.max(a,n.height(r,e*c))+o;d.p.push(p.x,s===u[0]?a+o:l,p.z),d.uv.push(c/2,r/2)}}let l=(t,n,r)=>{for(let i=0;i<a-1;i++)for(let a=0;a<r-1;a++){let o=n+i*r+a,s=o+r;e>0?t.i.push(o,s,o+1,o+1,s,s+1):t.i.push(o,o+1,s,o+1,s+1,s)}};l(f,i,3),l(d,r,u.length)}let h=(t,n)=>{let r=new cd;r.setAttribute(`position`,new G(t.p,3)),r.setAttribute(`uv`,new G(t.uv,2)),r.setIndex(t.i),r.computeVertexNormals();let i=new K(r,n);return i.receiveShadow=!0,i.frustumCulled=!1,e.add(i),i},g=[],_=[],v=[],y={},b=[];for(let e=180;e<m-60;e+=260+e*7919%140){b.push({s:e-.6,side:1},{s:e+4.6,side:-1});for(let n=-a+.35;n+.5<=a-.3;n+=1){let r=g.length/3;for(let i=0;i<=4;i++){let o=e+i;t.sample(o,y);for(let e of[n,n+.5])t.toWorld(o,e,p),g.push(p.x,y.y+.012,p.z),_.push((e+a)/4,o/4);if(i<4){let e=r+i*2;v.push(e,e+2,e+1,e+1,e+2,e+3)}}}}if(g.length){let t=new cd;t.setAttribute(`position`,new G(g,3)),t.setAttribute(`uv`,new G(_,2)),t.setIndex(v),t.computeVertexNormals();let n=new K(t,new yg({color:0xdcdad2,map:_5(r),alphaTest:.5,roughness:.55,side:2,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}));n.receiveShadow=!0,n.frustumCulled=!1,e.add(n)}if(b.length){let n=new oh(.04,.04,2.6,8).translate(0,1.3,0),i=new ig(.62,.62).translate(0,2.35,.05),s=new ig(.62,.62).rotateY(Math.PI).translate(0,2.35,.045),c=new wp(n,new yg({color:0x9aa0a6,metalness:.6,roughness:.45}),b.length),l=new wp(i,new yg({map:v5(r),roughness:.5}),b.length),u=new wp(s,new yg({color:9080466,metalness:.5,roughness:.5}),b.length),d=new U,f=new us,m=new hc,h=new H(1,1,1),g=new H;b.forEach((e,n)=>{let r=e.side*(a+.75);t.toWorld(e.s,r,p),t.sample(e.s,y),g.set(p.x,y.y+o,p.z),m.set(0,-y.heading+(e.side>0?0:Math.PI),0),f.setFromEuler(m),d.compose(g,f,h),c.setMatrixAt(n,d),l.setMatrixAt(n,d),u.setMatrixAt(n,d)});for(let t of[c,l,u])t.castShadow=!0,t.frustumCulled=!1,e.add(t)}h(d,new yg({map:g5(r),roughness:.85,metalness:0,side:2,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})),h(f,new yg({color:0xb4b2ac,roughness:.7,metalness:0,side:2}))}var d9=new H;function f9(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;d9.copy(t),d9[r]=0,d9.normalize();let l=.5*o/(o+s),u=1-d9.angleTo(e)/c;return Math.sign(d9[n])===1?u*l:s/(o+s)+l+l*(1-u)}var p9=class e extends rh{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new H,c=new H,l=new H(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new H,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=f9(m,c,`z`,`y`,i,n),f[a+1]=1-f9(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-f9(m,c,`z`,`y`,i,n),f[a+1]=1-f9(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-f9(m,c,`x`,`z`,i,e),f[a+1]=f9(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-f9(m,c,`x`,`z`,i,e),f[a+1]=1-f9(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-f9(m,c,`x`,`y`,i,e),f[a+1]=1-f9(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=f9(m,c,`x`,`y`,i,e),f[a+1]=1-f9(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};function m9(e,{segments:t=24,steps:n=4,capStart:r=!0,capEnd:i=!0}={}){let a=g9(e,n),o=t+1,s=[],c=[],l=[],u=0,d=[0];for(let e=1;e<a.length;e++)u+=Math.abs(a[e].z-a[e-1].z),d.push(u);for(let e=0;e<a.length;e++){let n=a[e];for(let r=0;r<=t;r++){let[i,a]=h9(r/t*Math.PI*2,n);s.push(i,a,n.z),c.push(r/t,u?d[e]/u:0)}}for(let e=0;e<a.length-1;e++)for(let n=0;n<t;n++){let t=e*o+n,r=t+o;l.push(t,t+1,r,t+1,r+1,r)}let f=[];r&&f.push([0,1]),i&&f.push([a.length-1,-1]);for(let[e,n]of f){let r=a[e],i=s.length/3;s.push(r.cx||0,r.cy||0,r.z),c.push(.5,e===0?0:1);for(let r=0;r<t;r++){let t=e*o+r;n>0?l.push(i,t+1,t):l.push(i,t,t+1)}}let p=new cd;return p.setAttribute(`position`,new G(s,3)),p.setAttribute(`uv`,new G(c,2)),p.setIndex(l),p.computeVertexNormals(),_9(p,a.length,o),p}function h9(e,t){let n=t.n||2.5,r=Math.cos(e),i=Math.sin(e),a=Math.sign(r)*Math.abs(r)**(2/n)*t.w+(t.cx||0),o=i>=0?t.top:t.bot;return[a,Math.sign(i)*Math.abs(i)**(2/n)*o+(t.cy||0)]}function g9(e,t){if(e.length<2||t<=1)return e.map(e=>({...e}));let n=[`z`,`w`,`top`,`bot`,`cy`,`cx`,`n`],r=(e,t)=>e[t]==null?t===`n`?2.5:0:e[t],i=[];for(let a=0;a<e.length-1;a++){let o=e[Math.max(0,a-1)],s=e[a],c=e[a+1],l=e[Math.min(e.length-1,a+2)];for(let e=0;e<t;e++){let a=e/t,u=a*a,d=u*a,f={};for(let e of n){let t=r(o,e),n=r(s,e),i=r(c,e),p=r(l,e);f[e]=.5*(2*n+(-t+i)*a+(2*t-5*n+4*i-p)*u+(-t+3*n-3*i+p)*d)}f.w=Math.max(.001,f.w),f.top=Math.max(.001,f.top),f.bot=Math.max(.001,f.bot),i.push(f)}}return i.push({...e[e.length-1]}),i}function _9(e,t,n){let r=e.attributes.normal,i=new H,a=new H;for(let e=0;e<t;e++){let t=e*n,o=t+n-1;i.fromBufferAttribute(r,t),a.fromBufferAttribute(r,o),i.add(a).normalize(),r.setXYZ(t,i.x,i.y,i.z),r.setXYZ(o,i.x,i.y,i.z)}}function v9(e,t=24){return new rg(e.map(([e,t])=>new V(e,t)),t)}var y9={pelvis:[1,0,0,0,0,1,0,0,0,0,1,0,0,1.00288,.25,1],chest:[1,0,0,0,0,.99861,-.05279,0,0,.05279,.99861,0,0,1.00288,.25,1],head:[.92,0,0,0,0,.9183,-.05587,0,0,.05587,.9183,0,0,1.33493,-.28828,1],legL:[.9529,-.16467,-.25469,0,.30328,.51153,.80396,0,-.0021,-.84334,.53738,0,-.13,1.00288,.24,1],kneeL:[.9529,-.16467,-.25469,0,-.1878,.33906,-.92183,0,.23815,.92624,.29217,0,-.26951,.76758,-.12982,1],ankleL:[1,0,0,0,0,.90046,-.43493,0,0,.43493,.90046,0,-.185,.615,.285,1],armL:[-.65146,.56901,-.50183,0,.72225,.66764,-.18059,0,.23228,-.48009,-.84591,0,-.2,1.27976,-.19524,1],elbowL:[-.65146,.56901,-.50183,0,-.29209,.42235,.85808,0,.7002,.70558,-.10894,0,-.40223,1.09282,-.14467,1],handL:[-.65146,.56901,-.50183,0,-.29209,.42235,.85808,0,.7002,.70558,-.10894,0,-.3,.945,-.445,1],legR:[.9529,.16467,.25469,0,-.30328,.51153,.80396,0,.0021,-.84334,.53738,0,.13,1.00288,.24,1],kneeR:[.9529,.16467,.25469,0,.1878,.33906,-.92183,0,-.23815,.92624,.29217,0,.26951,.76758,-.12982,1],ankleR:[1,0,0,0,0,.90045,-.43497,0,0,.43497,.90045,0,.185,.615,.285,1],armR:[-.65146,-.56901,.50182,0,-.72225,.66764,-.18059,0,-.23228,-.48009,-.84591,0,.2,1.27976,-.19524,1],elbowR:[-.65146,-.56901,.50182,0,.29208,.42236,.85808,0,-.70021,.70558,-.10895,0,.40223,1.09282,-.14467,1],handR:[-.65146,-.56901,.50182,0,.29208,.42236,.85808,0,-.70021,.70558,-.10895,0,.3,.945,-.445,1]},b9=new Map;function x9(e){return b9.has(e)||b9.set(e,new U().fromArray(y9[e]).invert()),b9.get(e)}function S9(e,{main:t,contrast:n,dark:r=1513499,roughness:i=.5,darkRoughness:a=i,clearcoat:o=0,quality:s=`high`}){let c=s!==`low`,l=o&&c?new bg({clearcoat:o,clearcoatRoughness:.06}):new yg;l.map=e.map,c&&(l.normalMap=e.normalMap),l.roughness=i,l.metalness=0;let u={uMain:{value:new W(t)},uCon:{value:new W(n)},uDark:{value:new W(r)},uDarkR:{value:a}};return l.userData.colors=u,l.onBeforeCompile=e=>{Object.assign(e.uniforms,u),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 uMain, uCon, uDark; uniform float uDarkR; float maskDark;`).replace(`#include <map_fragment>`,`vec3 mk = texture2D(map, vMapUv).rgb; maskDark = clamp(1.0 - mk.r - mk.g, 0.0, 1.0); diffuseColor.rgb = (mk.r * uMain + mk.g * uCon + maskDark * uDark) * mk.b;`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = mix(roughness, uDarkR, maskDark);`)},l.customProgramCacheKey=()=>`mask`,l}var C9=e=>{let t=new W(e);return .3*t.r+.59*t.g+.11*t.b};function w9({rider:e,rig:t,riderColor:n,helmetColor:r,accent:i=0xffffff,quality:a,isCop:o,bibMaterial:s,visorMaterial:c}){let l=sx(`rider`);if(!l||!l.parts.rider)return null;let u=l.parts,d=[],f={pelvis:t.pelvis,chest:t.chest,head:t.head};for(let[e,n]of[[-1,`L`],[1,`R`]])Object.assign(f,{[`leg`+n]:t.legs[e],[`knee`+n]:t.knees[e],[`ankle`+n]:t.ankles[e],[`arm`+n]:t.arms[e].shoulder,[`elbow`+n]:t.arms[e].elbow});let p=u.rider.skeleton.bones.map(e=>e.name),m=new hp(p.map(e=>f[e]),p.map(x9)),h=o?0xf0f0f0:C9(n)>.55?2369067:new W(i).getHex()===new W(n).getHex()?0xf0f0f0:0xf0f0ee,g=S9(u.rider.material,{main:n,contrast:h,roughness:.46,darkRoughness:.55,quality:a}),_=S9(u.helmet.material,{main:r,contrast:o?1916047:C9(n)>.8&&C9(r)>.6?2369067:n,roughness:.28,clearcoat:1,quality:a}),v=new ed(new H(0,.95,0),1.5),y=(t,n)=>{let r=new up(t,n);return r.bind(m,new U),r.boundingSphere=v,e.add(r),d.push(r),r},b=[y(u.rider.geometry,g)],x=[y(u.riderFar.geometry,g)],S=(e,n,r)=>{let i=new K(e,n);return t.head.add(i),r.push(i),i};if(S(u.helmet.geometry,_,b),S(u.helmetFar.geometry,_,x),S(u.visor.geometry,c,[]),s){let e=new K(u.bib.geometry,s);e.applyMatrix4(x9(`chest`)),t.chest.add(e),b.push(e)}let C=null,w=e=>{if(e!==C){C=e;for(let t of b)t.visible=!e;for(let t of x)t.visible=e}};return w(!1),{setFar:w,dispose(){g.dispose(),_.dispose(),m.dispose()}}}var T9=.31,E9=-.7,eS=.72;function tS(e){let t=e.index?e.toNonIndexed():e;for(let e of Object.keys(t.attributes))[`position`,`normal`,`uv`].includes(e)||t.deleteAttribute(e);return t.attributes.uv||t.setAttribute(`uv`,new G(new Float32Array(t.attributes.position.count*2),2)),t}function J(e,t){let n=tS(e),r=new W(t),i=n.attributes.position.count,a=new Float32Array(i*3);for(let e=0;e<i;e++)a[e*3]=r.r,a[e*3+1]=r.g,a[e*3+2]=r.b;return n.setAttribute(`color`,new xu(a,3)),n}function nS(e,t){let n=tS(e),r=n.attributes.position,i=r.count,a=new Float32Array(i*3),o=new W;for(let e=0;e<i;e++)o.set(t(r.getX(e),r.getY(e),r.getZ(e))),a[e*3]=o.r,a[e*3+1]=o.g,a[e*3+2]=o.b;return n.setAttribute(`color`,new xu(a,3)),n}var rS=(e,t,n,r)=>(e.translate(t,n,r),e),iS=new H(0,1,0);function aS(e,t,n,r=n,i=12){let a=new H(...e),o=new H(...t),s=a.distanceTo(o),c=new oh(r,n,s,i,1);return c.translate(0,s/2,0),c.applyQuaternion(new us().setFromUnitVectors(iS,o.clone().sub(a).normalize())),c.translate(a.x,a.y,a.z),c}function oS(e,t,n,r=12){let i=new H(...e),a=new H(...t),o=i.distanceTo(a),s=new ih(n,o,6,r);return s.translate(0,o/2,0),s.applyQuaternion(new us().setFromUnitVectors(iS,a.clone().sub(i).normalize())),s.translate(i.x,i.y,i.z),s}function sS(e,t,n,r){let i=new H(...e),a=new H(...t),o=new rh(n,r,i.distanceTo(a)),s=a.clone().sub(i).normalize();o.applyQuaternion(new us().setFromUnitVectors(new H(0,0,1),s));let c=i.clone().add(a).multiplyScalar(.5);return o.translate(c.x,c.y,c.z),o}function cS(e,t,n=8){return new cg(new vh(e.map(e=>new H(...e))),16,t,n,!1)}var lS=new H(1,0,0);function uS(e,t,n,r,{seg:i=14,side:a=1,flat:o=1}={}){let s=new H(...e),c=new H(...t).clone().sub(s),l=c.length();c.normalize();let u=lS.clone().sub(c.clone().multiplyScalar(lS.dot(c)));u.lengthSq()<1e-6&&(u=new H(0,0,1)),u.normalize();let d=new H().crossVectors(c,u).normalize(),f=[],p=[],m=[],h=[],g=new W,_=i+1;n.forEach(([e,t],v)=>{let y=s.clone().addScaledVector(c,e*l);for(let n=0;n<=i;n++){let s=n/i*Math.PI*2,c=Math.cos(s),l=Math.sin(s),h=y.clone().addScaledVector(u,c*t*o).addScaledVector(d,l*t);f.push(h.x,h.y,h.z),p.push(n/i,e),g.set(r(e,c*a,l)),m.push(g.r,g.g,g.b)}if(v<n.length-1)for(let e=0;e<i;e++){let t=v*_+e;h.push(t,t+1,t+_,t+1,t+_+1,t+_)}});let v=new cd;return v.setAttribute(`position`,new G(f,3)),v.setAttribute(`uv`,new G(p,2)),v.setAttribute(`color`,new G(m,3)),v.setIndex(h),v.computeVertexNormals(),v.toNonIndexed()}var dS={thigh:[[-.1,0],[-.08,.05],[-.02,.078],[.15,.088],[.45,.082],[.8,.066],[1,.06],[1.07,.04],[1.1,0]],shin:[[-.1,0],[-.08,.045],[0,.062],[.2,.068],[.45,.06],[.8,.047],[1,.045],[1.04,0]],upper:[[-.14,0],[-.1,.05],[0,.066],[.3,.064],[.75,.055],[1,.05],[1.08,0]],fore:[[-.08,0],[-.05,.045],[.05,.054],[.3,.056],[.75,.045],[1,.041],[1.03,0]],boot:[[-.06,0],[-.03,.05],[.1,.058],[.55,.055],[.85,.045],[1,.03],[1.04,0]]},fS=(e,t,n,r,i,a,o)=>rS(new p9(e,t,n,2,r),i,a,o),pS=(e,t,n,r,i,a,o=16,s=12)=>rS(new og(1,o,s).scale(e,t,n),r,i,a),mS={};function hS(e=`sport`){if(mS[e])return mS[e];let t=e===`naked`,n=e===`super`,r=t?gS():m9([{z:-1.12,cy:.755,w:.025,top:.02,bot:.025,n:2},{z:-1.04,cy:.765,w:.085,top:.055,bot:.085,n:2.8},{z:-.92,cy:.785,w:.155,top:.11,bot:.15,n:3.4},{z:-.76,cy:.805,w:.215,top:.16,bot:.22,n:3.8},{z:-.62,cy:.81,w:.24,top:.18,bot:.27,n:3.8},{z:-.5,cy:.8,w:.245,top:.2,bot:.3,n:3.6},{z:-.36,cy:.84,w:.235,top:.2,bot:.22,n:3.4},{z:-.2,cy:.9,w:.205,top:.17,bot:.1,n:3},{z:-.02,cy:.91,w:.175,top:.14,bot:.06,n:2.9},{z:.12,cy:.93,w:.14,top:.07,bot:.07,n:2.8},{z:.34,cy:.97,w:.12,top:.06,bot:.1,n:3},{z:.62,cy:1.01,w:.1,top:.065,bot:.075,n:3.2},{z:.86,cy:1.06,w:.06,top:.045,bot:.04,n:3},{z:.99,cy:1.09,w:.02,top:.02,bot:.02,n:2.4}],{segments:36,steps:5}),i=m9([{z:0,cy:.99,w:.1,top:.02,bot:.03},{z:.1,cy:.995,w:.14,top:.045,bot:.04},{z:.3,cy:1.01,w:.125,top:.04,bot:.04},{z:.42,cy:1.05,w:.09,top:.04,bot:.03},{z:.54,cy:1.06,w:.06,top:.03,bot:.02}],{segments:20,steps:3}),a=t?null:m9([{z:-.96,cy:.875,w:.1,top:.015,bot:.012,n:3},{z:-.82,cy:.95,w:.15,top:.05,bot:.012,n:3},{z:-.68,cy:1.03,w:.165,top:.06,bot:.015,n:3},{z:-.58,cy:1.05,w:.15,top:.02,bot:.015,n:3}],{segments:20,steps:3}),o=0xb8bec6,s=2763824,c=0x9aa3ad,l=1118740,u=C6([...[-1,1].map(e=>J(aS([e*.085,.64,-.635],[e*.085,.99,-.53],.027),0xc9a24a)),...[-1,1].map(e=>J(aS([e*.085,T9,E9],[e*.085,.66,-.628],.036,.034),l)),J(fS(.24,.04,.09,.015,0,.99,-.54),o),...t?_S(o,l):[-1,1].map(e=>J(aS([e*.09,.96,-.5],[e*.31,.93,-.44],.014),o)),J(aS([-.04,.42,.25],[.04,.42,.25],.05),s),...[-1,1].map(e=>{let t=new p9(.04,.1,.5,2,.02);return t.scale(1,1,1).rotateX(Math.atan2(.10999999999999999,.47)),J(rS(t,e*.105,.365,.485),o)}),J(aS([-.13,T9,eS],[.13,T9,eS],.022),o),J(aS([-.13,T9,E9],[.13,T9,E9],.02),o),J(aS([0,.86,-.6],[0,1,-.56],.045),o),...[-1,1].flatMap(e=>[J(sS([e*.07,.95,-.56],[e*.165,.84,-.22],.045,.14),o),J(sS([e*.165,.84,-.22],[e*.15,.6,.18],.045,.15),o),J(sS([e*.15,.6,.18],[e*.13,.42,.26],.045,.12),o),J(aS([e*.15,.42,.25],[e*.17,.42,.25],.04,.04,14),s)]),...[-1,1].flatMap(e=>[J(aS([e*.15,.82,-.12],[e*.08,.94,.72],.014),o),J(aS([e*.14,.6,.16],[e*.08,.92,.6],.012),o)]),J(fS(.19,.16,.36,.03,0,.8,.34),1710879),J(sS([0,.42,-.42],[0,.78,-.48],.32,.05),1842722),...Array.from({length:7},(e,t)=>J(sS([-.15+t*.05,.43,-.45],[-.15+t*.05,.77,-.51],.006,.01),4869717)),...[-.09,-.03,.03,.09].map((e,t)=>J(cS([[e,.62,-.28],[e*1.1,.48,-.37],[e*.6,.26,-.3],[.02+t*.01,.18,-.08]],.02),c)),J(fS(.3,.3,.42,.05,0,.42,-.06),s),J(fS(.33,.12,.22,.03,0,.62,-.16),3816770),J(aS([.15,.4,-.02],[.18,.4,-.02],.11,.1,24),5922662),J(aS([-.15,.42,.02],[-.175,.42,.02],.085,.08,22),5922662),J(fS(.26,.08,.3,.03,0,.22,-.04),2763824),...[0,1,2,3].map(e=>J(fS(.34,.012,.2,.004,0,.5+e*.025,-.16),4869717)),J(aS([0,.3,-.2],[.13,.26,.2],.035),c),J(aS([.13,.26,.2],[.17,.52,.6],.04),c),J(v9([[0,0],[.065,.01],[.07,.05],[.07,.36],[.055,.4],[.04,.41],[0,.41]],18).applyQuaternion(new us().setFromUnitVectors(iS,new H(.05,.52,.85).normalize())).translate(.17,.5,.56),9278620),J(aS([.165,.71,.88],[.168,.716,.895],.042),l),...[-1,1].map(e=>J(aS([e*.07,T9,E9],[e*.074,T9,E9],.16,.16,28),0xa8adb4)),J(aS([-.075,T9,eS],[-.079,T9,eS],.11,.11,24),0xa8adb4),...[-1,1].map(e=>J(fS(.035,.11,.06,.012,e*.095,.41000000000000003,-.61),0xd0392b)),J(fS(.03,.06,.08,.01,-.095,.33999999999999997,.62),0xd0392b),J(fS(.012,.05,.52,.01,-.11,.33,.46),3815994),J(aS([-.115,.4,.2],[-.105,.4,.2],.05,.05,16),5592405),...[-1,1].map(e=>J(aS([e*.12,.47,.16],[e*.2,.47,.17],.012),o)),...t?[]:[-1,1].map(e=>J(aS([e*.2,.93,-.74],[e*.27,1,-.72],.008),l)),J(fS(.1,.2,.012,.004,0,.88,.93),l)]),d=C6([...[-1,1].map(e=>J(t?pS(.05,.035,.02,e*.36,1.2,-.5):pS(.055,.03,.04,e*.29,1.01,-.72),1381914)),...[-1,1].map(e=>J(t?aS([e*.29,1.03,-.47],[e*.36,1.03,-.46],.019):aS([e*.27,.93,-.44],[e*.33,.93,-.43],.019),1118481)),J(t?new oh(.345,.345,.13,18,1,!0,1.1,1.6).rotateZ(Math.PI/2).translate(0,T9,E9):fS(.2,.04,.32,.02,0,.64,-.72),1381914),J(fS(.13,.05,.28,.02,0,.73,.82),1381914),J(fS(.11,.07,.008,.003,0,.84,.938),0xf2f2f2),...n?[-1,1].flatMap(e=>[0,1].map(t=>{let n=new p9(.14,.012,.11,1,.005);return n.rotateZ(e*(.16+t*.08)).rotateY(e*.12),J(rS(n,e*(.27+t*.005),.83+t*.055,-.74+t*.03),1711136)})):[],...n?[-1,1].map(e=>J(fS(.012,.075,.13,.004,e*.335,.86,-.72),1711136)):[],J(t?fS(.13,.07,.05,.015,0,1.03,-.62):rS(new oh(.035,.035,.02,14).rotateX(Math.PI/2),0,.98,-.62),1776411)]),f=r.attributes.position,p=(e,t)=>{let n=0;for(let r=0;r<f.count;r++)Math.abs(f.getX(r)-e)<.025&&Math.abs(f.getY(r)-t)<.025&&(n=Math.min(n,f.getZ(r)));return n},m=C6(t?[J(v9([[0,0],[.09,0],[.095,.03],[.085,.1],[.05,.13],[0,.14]],20).rotateX(Math.PI/2).translate(0,.9,-.835),0x9aa0a8),...[-1,1].map(e=>J(aS([e*.085,.86,-.66],[e*.1,.9,-.72],.012),2763824))]:[-1,1].map(e=>{let t=p(e*.08,.79);return J(pS(.06,.03,.03,e*.08,.79,t+.018,16,10),855828)})),h=C6(t?[J(pS(.082,.082,.014,0,.9,-.835,20,8),0xfff6e6),J(pS(.05,.018,.012,0,1.075,.985,14,8),0xff1608)]:[...[-1,1].map(e=>{let t=p(e*.08,.79);return J(pS(.028,.016,.02,e*.08,.79,t+.006,12,8),0xfff6e6)}),...[-1,1].map(e=>{let t=p(e*.035,.75),n=p(e*.13,.78);return J(sS([e*.035,.752,t-.002],[e*.13,.775,n-.002],.01,.008),0xdff0ff)}),J(pS(.055,.018,.012,0,1.075,.985,14,8),0xff1608)]),g=e=>tS(new sg(.255,.055,14,48).scale(1,1,e).rotateY(Math.PI/2)),_=e=>C6([J(new sg(.21,.012,8,40).rotateY(Math.PI/2),e),J(new sg(.198,.008,6,40).rotateY(Math.PI/2).translate(.03,0,0),e),J(new sg(.198,.008,6,40).rotateY(Math.PI/2).translate(-.03,0,0),e),...Array.from({length:10},(t,n)=>{let r=n/10*Math.PI*2+(n%2?.12:-.12),i=.05,a=.2;return J(aS([0,Math.sin(r-(n%2?.25:-.25))*i,Math.cos(r-(n%2?.25:-.25))*i],[0,Math.sin(r)*a,Math.cos(r)*a],.011,.008,6),e)}),J(aS([-.06,0,0],[.06,0,0],.045,.045,14),0x9aa0a8)]),v=new ah(.75,20).rotateX(-Math.PI/2).scale(.55,1,1.35),y={body:r,seat:i,screen:a,metal:u,plastic:C6([d,m]),lights:h,tyreF:g(1.1),tyreR:g(1.45),rim:_,rims:new Map,blob:v};for(let e of Object.values(y))e&&e.isBufferGeometry&&(e.userData.shared=!0);return mS[e]=y,y}function gS(){return m9([{z:-.56,cy:.93,w:.05,top:.03,bot:.04,n:2.4},{z:-.5,cy:.94,w:.13,top:.08,bot:.09,n:3},{z:-.38,cy:.95,w:.2,top:.13,bot:.12,n:3.4},{z:-.22,cy:.95,w:.215,top:.15,bot:.12,n:3.4},{z:-.06,cy:.93,w:.19,top:.12,bot:.1,n:3.2},{z:.08,cy:.92,w:.15,top:.06,bot:.1,n:3},{z:.3,cy:.95,w:.13,top:.05,bot:.11,n:3},{z:.6,cy:1,w:.1,top:.06,bot:.07,n:3.2},{z:.86,cy:1.05,w:.06,top:.045,bot:.04,n:3},{z:.99,cy:1.08,w:.02,top:.02,bot:.02,n:2.4}],{segments:36,steps:5})}function _S(e,t){return[...[-1,1].map(e=>J(aS([e*.05,.99,-.54],[e*.05,1.04,-.52],.018),t)),J(cS([[-.33,1.03,-.47],[-.18,1.05,-.52],[.18,1.05,-.52],[.33,1.03,-.47]],.012),e),...[-1,1].map(e=>J(aS([e*.31,1.035,-.48],[e*.36,1.19,-.5],.007),t))]}var vS=null,yS=null;function bS(){if(!vS){vS=C6([new ah(.248,28).rotateY(Math.PI/2).translate(.04,0,0),new ah(.248,28).rotateY(-Math.PI/2).translate(-.04,0,0)]),vS.userData.shared=!0;let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,`rgba(200,204,210,1)`),n.addColorStop(.16,`rgba(160,164,170,1)`),n.addColorStop(.2,`rgba(255,255,255,0.55)`),n.addColorStop(.72,`rgba(255,255,255,0.42)`),n.addColorStop(.8,`rgba(255,255,255,0.95)`),n.addColorStop(1,`rgba(255,255,255,1)`),t.fillStyle=n,t.fillRect(0,0,128,128);for(let e=14;e<58;e+=3)t.strokeStyle=`rgba(0,0,0,${.04+e%7*.012})`,t.lineWidth=1,t.beginPath(),t.arc(64,64,e,0,Math.PI*2),t.stroke();yS=new Em(e),yS.colorSpace=ro,yS.userData.shared=!0}return{geo:vS,tex:yS}}function xS(e){let t=hS(`sport`);if(!t.rims.has(e)){let n=t.rim(e);n.userData.shared=!0,t.rims.set(e,n)}return t.rims.get(e)}var SS=new Map,CS=new ig(.17,.125);CS.userData.shared=!0;var wS=new Map;function TS(e){if(wS.has(e))return wS.get(e);let t=document.createElement(`canvas`);t.width=128,t.height=96;let n=t.getContext(`2d`);n.fillStyle=`#f4f4f0`,n.beginPath(),n.roundRect(4,4,120,88,14),n.fill(),n.strokeStyle=`#1a1a1a`,n.lineWidth=3,n.stroke(),n.fillStyle=`#141414`,n.font=`bold ${String(e).length>3?26:66}px Inter, Arial, sans-serif`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(String(e),64,52);let r=new Em(t);r.colorSpace=ro,r.anisotropy=4;let i=new yg({map:r,transparent:!0,alphaTest:.5,roughness:.6,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});return i.userData.shared=!0,wS.set(e,i),i}function ES(e,t,n,r){let i=[e,t,n,r].join(`|`);if(SS.has(i))return SS.get(i);let a=document.createElement(`canvas`);a.width=512,a.height=256;let o=a.getContext(`2d`),s=e=>`#`+new W(e).getHexString();o.fillStyle=s(r?0xf4f4f4:e),o.fillRect(0,0,512,256),o.fillStyle=`rgba(0,0,0,0.85)`,o.fillRect(348.16,0,71.68,256),o.fillStyle=s(r?1916047:t);let c=e=>{o.beginPath(),o.moveTo(e*512,12.8),o.lineTo((e+.05)*512,12.8),o.lineTo((e+.02)*512,192),o.lineTo((e-.03)*512,192),o.fill()};if(c(.06),c(.42),o.fillRect(120.32,0,15.36,256),o.fillStyle=`rgba(255,255,255,0.85)`,o.fillRect(116.736,0,3.072,256),o.fillRect(136.192,0,3.072,256),r)for(let e=0;e<8;e++)o.fillStyle=e%2?`#1d3c8f`:`#c8e000`,o.fillRect(460.8,256*(.12+e*.05),30.72,12.8),o.fillRect(276.48,256*(.12+e*.05),30.72,12.8);let l=(e,t)=>{o.save(),o.translate(e*512,84.48),t&&o.scale(-1,1),o.rotate(Math.PI/2*(t?-1:1)),o.fillStyle=`#fafafa`,o.beginPath(),o.ellipse(0,0,24,30,0,0,Math.PI*2),o.fill(),o.fillStyle=`#111`,o.font=`italic 900 34px Arial, sans-serif`,o.textAlign=`center`,o.textBaseline=`middle`,o.fillText(r?`P`:String(n),0,2),o.restore()};l(.94,!1),l(.56,!0);let u=new Em(a);return u.colorSpace=ro,u.anisotropy=4,SS.set(i,u),u.userData.shared=!0,u}var eC=null;function tC(){if(eC)return eC;let e=new Float32Array(16384),t=nC(77),n=Array.from({length:260},()=>[t()*128,t()*128,2+t()*2.5]);for(let[t,r,i]of n){let n=Math.ceil(i+1);for(let a=-n;a<=n;a++)for(let o=-n;o<=n;o++){let n=((Math.round(t)+o)%128+128)%128,s=((Math.round(r)+a)%128+128)%128,c=Math.hypot(Math.round(t)+o-t,Math.round(r)+a-r)/i;c<1&&(e[s*128+n]=Math.max(e[s*128+n],Math.sqrt(1-c*c)))}}for(let n=0;n<6;n++){let r=t()*128,i=.8+t();for(let t=0;t<128;t++)for(let a=-3;a<=3;a++){let o=((Math.round(r+Math.sin(t*.05+n)*4)+a)%128+128)%128;e[t*128+o]-=Math.exp(-(a*a)/(i*i))*.6}}let r=new Uint8Array(65536);for(let t=0;t<128;t++)for(let n=0;n<128;n++){let i=e[t*128+(n+1)%128]-e[t*128+(n+128-1)%128],a=e[(t+1)%128*128+n]-e[(t+128-1)%128*128+n],o=new H(-i*1.5,-a*1.5,1).normalize(),s=(t*128+n)*4;r[s]=(o.x*.5+.5)*255,r[s+1]=(o.y*.5+.5)*255,r[s+2]=(o.z*.5+.5)*255,r[s+3]=255}return eC=new fp(r,128,128),eC.wrapS=eC.wrapT=sr,eC.repeat.set(6,6),eC.generateMipmaps=!0,eC.minFilter=hr,eC.magFilter=pr,eC.needsUpdate=!0,eC.userData.shared=!0,eC}function nC(e){return()=>{e|=0,e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296}}var rC=[...Array(8)].map(()=>new H),iC=new U;function aC(e,t,n,r,i,a){let[o,s,c,l,u,d,f]=rC;o.subVectors(t,e);let p=o.length();p<1e-5?o.set(0,-1,0):o.divideScalar(p),p=Math.min(r+i-.001,Math.max(Math.abs(r-i)+.001,p));let m=Math.min(1,Math.max(-1,(r*r+p*p-i*i)/(2*r*p))),h=Math.sqrt(1-m*m);s.copy(n).addScaledVector(o,-n.dot(o)),s.lengthSq()<1e-8&&s.set(0,0,1).addScaledVector(o,-o.z),s.normalize(),c.copy(o).multiplyScalar(m).addScaledVector(s,h),l.copy(o).multiplyScalar(p).addScaledVector(c,-r).normalize(),d.copy(c).negate(),f.copy(l).addScaledVector(c,-l.dot(c)),f.lengthSq()<1e-8?f.copy(s).negate():f.normalize(),u.crossVectors(d,f),a.setFromRotationMatrix(iC.makeBasis(u,d,f));let g=Math.min(1,Math.max(-1,(r*r+i*i-p*p)/(2*r*i)));return Math.PI-Math.acos(g)}var oC=[0,1,.25],sC=[0,1.36,-.27],cC=[.2,1.3,-.18],lC={thigh:.46,shin:.45},uC={upper:.28,fore:.35},dC=1.5,fC=[.3,.945,-.445],pC=[.185,.615,.285];function mC(e,t,n,r=0xd8342c,i=0){let a=new W(e),o=a.clone().multiplyScalar(.35),s=a.r+a.g+a.b>2.4,c=n?0xc8e000:s?r:0xf2f2f2,l=n?1778752:a.clone().lerp(new W(1381914),.55).getHex(),u=m9([{z:-.02,w:.15,top:.1,bot:.1,n:2.6},{z:.1,w:.14,top:.1,bot:.11,n:2.8},{z:.22,w:.16,top:.11,bot:.125,n:3},{z:.34,w:.195,top:.115,bot:.13,n:3.2},{z:.44,w:.21,top:.095,bot:.115,n:3},{z:.5,w:.17,top:.075,bot:.085,n:2.6},{z:.54,w:.09,top:.05,bot:.05,n:2.2}],{segments:48,steps:9}),d=new H(0,1,.25),f=new H(0,1.33,-.17);u.applyQuaternion(new us().setFromUnitVectors(new H(0,0,1),f.clone().sub(d).normalize())),u.translate(d.x,d.y,d.z);let p=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},m=new W(e),h=new W(c),g=new W,_=nS(u,(e,t,n)=>{let r=p(.115,.15,Math.abs(e))*p(1.3,1.24,t),i=p(.03,.015,Math.abs(e))*p(1.1,1.14,t)*p(-.22,-.18,n);return g.copy(m).lerp(h,Math.max(r,i)),g.lerp(o,p(1.11,1.08,t)*p(.1,.14,n)).getHex()}),v=nS(pS(.095,.05,.2,0,1.3,-.04,20,12),t=>Math.abs(t)<.022?c:n?1916047:e),y=oC,b=sC,x={},S=n?1118481:0xe8e8e8,C=(e,t,n)=>(r,i)=>i>.97?t:i<-.6?n:e,w=new W(l).multiplyScalar(.6).getHex();for(let e of[-1,1])x[e]={thigh:C6([uS([0,0,0],[0,-lC.thigh,0],dS.thigh,C(l,c,w),{side:e}),J(fS(.035,.1,.05,.014,e*.058,-lC.thigh+.02,-.035),c)]),shin:C6([uS([0,0,0],[0,-lC.shin+.16,0],dS.shin.map(([e,t])=>[e,+t]),C(l,c,w),{side:e}),uS([0,-lC.shin+.2,0],[0,-lC.shin-.02,0],dS.boot.map(([e,t])=>[e,t*1.12]),e=>e<.3?1447448:S,{side:e})]),foot:uS([0,-.015,.075],[0,-.05,-.165],dS.boot,(e,t,n)=>n>.6?1184274:e>.72?1447448:S,{side:e})};let T=J(pS(.158,.112,.15,0,1.02,.25,24,14),l).translate(-y[0],-y[1],-y[2]),E=C6([_,v,J(oS([0,1.33,-.24],[0,1.4,-.31],.055),o.getHex())]).translate(-y[0],-y[1],-y[2]),D=new W(t),O=n?1916047:new W(e).getHex(),k=C6([nS(pS(.148,.152,.178,0,1.475,-.345,44,30),(e,t,r)=>{let a=r+.345,o=t-1.475;if(a<-.07&&o>-.075&&o<.07&&Math.abs(e)<.13)return 723984;if(o<-.11)return 1381914;if(n||i===0){if(Math.abs(o-.02-a*.35)<.025&&a>-.05||Math.abs(e)<.028&&o>.02)return O}else if(i===1){if(Math.abs(Math.abs(e)-.045)<.016&&o>-.02)return O;if(Math.abs(Math.abs(e)-.045)<.026&&o>-.02)return 0xf2f2f2}else if(i===2){if(o+a*.6>.035)return O;if(o+a*.6>.015)return 0xf2f2f2}else{let t=Math.atan2(e,a)*6,n=o;if(n>-.02&&Math.sin(t+n*40)>.55&&a>-.02)return O}return D.getHex()}),J(pS(.12,.075,.11,0,1.385,-.43,20,12),D.clone().multiplyScalar(.85).getHex()),J(fS(.06,.012,.03,.005,0,1.36,-.53),2763824),J(fS(.12,.03,.08,.012,0,1.615,-.25),n?0xffffff:1381914)]).translate(-b[0],-b[1],-b[2]),A=new og(1,24,10,Math.PI*1.5-.95,1.9,1.2,.62).scale(.153,.157,.183).translate(0,1.475,-.345).translate(-b[0],-b[1],-b[2]),j=new W(e).multiplyScalar(.55).getHex(),M=C6([nS(pS(.074,.07,.078,0,.005,0,20,14),(t,n)=>n>.052?c:e),uS([0,0,0],[0,-.29,0],dS.upper,C(e,c,j)),J(pS(.056,.036,.056,0,-.29,.016),c)]),N=1315860;return{body:E,hips:T,legs:x,head:k,visor:A,upper:M,fore:C6([uS([0,0,0],[0,-.26,0],dS.fore,t=>t>.72?N:e),J(pS(.05,.062,.046,0,-.315,-.01),N),J(fS(.07,.03,.035,.01,0,-.3,-.035),3816770),J(oS([.02,-.3,-.02],[.03,-.36,-.05],.016),N)])}}var hC={club:()=>J(v9([[0,.05],[.028,.04],[.03,-.1],[.05,-.6],[.052,-.7],[0,-.72]],12),8014629),bat:()=>J(v9([[0,.06],[.026,.06],[.03,.04],[.018,0],[.02,-.3],[.036,-.6],[.04,-.8],[.03,-.84],[0,-.845]],16),0xd2b07a),pipe:()=>C6([J(aS([0,.05,0],[0,-.72,0],.024,.024,12),9080984),J(aS([0,-.72,0],[0,-.8,0],.034,.034,12),6975608)]),crowbar:()=>C6([J(aS([0,.05,0],[0,-.62,0],.014,.014,8),2763310),J(new sg(.06,.014,6,12,Math.PI).rotateY(Math.PI/2).translate(0,-.62,-.06),2763310),J(aS([0,.05,0],[0,0,0],.016,.016,8),0xb02020)]),chain:()=>C6(Array.from({length:11},(e,t)=>J(rS(new sg(.032,.01,5,10).rotateY(t%2*Math.PI/2),0,-t*.066,0),0xc8ccd2))),baton:()=>C6([J(aS([0,.06,0],[0,-.55,0],.017,.017,10),1118481),J(aS([0,-.08,0],[0,-.08,-.12],.014,.014,8),1118481)])},gC=null;function _C(){if(!gC){gC={};for(let[e,t]of Object.entries(hC)){let n=t();n.userData.shared=!0,gC[e]=n}}return gC}var vC=null;function yC(){if(vC)return vC;let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,2,32,32,32);return n.addColorStop(0,`rgba(0,0,0,0.6)`),n.addColorStop(1,`rgba(0,0,0,0)`),t.fillStyle=n,t.fillRect(0,0,64,64),vC=new Em(e),vC.userData.shared=!0,vC}var bC=null;function xC(e){if(bC&&bC.quality===e)return bC;let t=e!==`low`;bC={quality:e,metal:new yg({vertexColors:!0,metalness:.75,roughness:.32}),plastic:new yg({vertexColors:!0,metalness:0,roughness:.45}),tyre:new yg({color:1579034,metalness:0,roughness:.82}),rim:new yg({vertexColors:!0,metalness:.7,roughness:.3}),seat:new yg({color:1315862,roughness:.75}),glass:t?new bg({color:3819090,metalness:.1,roughness:.04,transparent:!0,opacity:.55,clearcoat:1}):new yg({color:3819090,roughness:.1,transparent:!0,opacity:.6}),lights:new mf({vertexColors:!0,toneMapped:!1,color:new W(2.2,2.2,2.2)}),weapon:new yg({vertexColors:!0,roughness:.5,metalness:.35}),rider:t?new bg({vertexColors:!0,roughness:.55,metalness:0,clearcoat:.35,clearcoatRoughness:.35,normalMap:tC(),normalScale:new V(.22,.22)}):new yg({vertexColors:!0,roughness:.48,metalness:.08}),helmet:t?new bg({vertexColors:!0,roughness:.3,metalness:.1,clearcoat:1,clearcoatRoughness:.08}):new yg({vertexColors:!0,roughness:.25,metalness:.15}),blob:new mf({map:yC(),transparent:!0,depthWrite:!1}),visor:t?new bg({color:1382172,metalness:.85,roughness:.06,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.6}):new yg({color:1711138,metalness:.8,roughness:.12})};for(let e of Object.values(bC))e&&e.isMaterial&&(e.userData.shared=!0);return bC}function SC({color:e,accent:t=0xffffff,riderColor:n,helmetColor:r,quality:i=`high`,isCop:a=!1,number:o=7,kind:s=`sport`}){let c=hS(s),l=s===`naked`,u=l?[.31,1.035,-.48]:fC,d=xC(i),f=new ol,p=new ol;f.add(p);let m=ES(e,t,o,a),h=i===`low`?new yg({map:m,metalness:.3,roughness:.3}):new bg({map:m,metalness:.25,roughness:.32,clearcoat:1,clearcoatRoughness:.06}),g=new ol,_=[new K(c.body,h),new K(c.seat,d.seat),new K(c.metal,d.metal),new K(c.plastic,d.plastic),new K(c.lights,d.lights)];c.screen&&_.push(new K(c.screen,d.glass)),g.add(..._);let v=a?2763824:new W(t).getHex()===0xffffff?1710620:t,y=new ol,b=new ol;y.add(new K(c.tyreF,d.tyre),new K(xS(v),d.rim)),b.add(new K(c.tyreR,d.tyre),new K(xS(v),d.rim));let S=null;if(i!==`low`){let e=bS();S=new yg({map:e.tex,color:v,metalness:.4,roughness:.45,transparent:!0,opacity:0,depthWrite:!1,side:2});for(let t of[y,b]){let n=new K(e.geo,S);n.renderOrder=1,t.add(n)}}y.position.set(0,T9,E9),b.position.set(0,T9,eS),g.add(y,b),p.add(g);let C=new H(.05,.52,.85).normalize(),w=new us().setFromUnitVectors(new H(0,1,0),C),T=new ol;for(let[e,t,n]of[[.065,.62,[.3,.55,1.7]],[.035,.38,[1.5,1.6,1.9]]]){let r=new K(new sh(e,t,12,1,!0).translate(0,t/2,0),new mf({color:new W(...n),transparent:!0,opacity:.8,blending:2,depthWrite:!1,toneMapped:!1,side:2}));T.add(r)}T.quaternion.copy(w),T.position.set(.19,.71,.91),T.visible=!1,g.add(T);let E=null;a&&(E=[2117887,0xff2030].map((e,t)=>{let n=new K(new og(.035,10,8),new mf({color:new W(e).multiplyScalar(1.8),toneMapped:!1}));return n.position.set(t?.11:-.11,.9,-.96),g.add(n),n}));let D=sx(`rider`)?null:mC(n,r,a,e,o%4),O=new ol,k=new ol;k.position.set(...oC),O.add(k),D&&k.add(new K(D.hips,d.rider));let A={},j={},M={};for(let e of[-1,1]){let t=new ol;t.position.set(e*.13,0,-.01),D&&t.add(new K(D.legs[e].thigh,d.rider));let n=new ol;n.position.set(0,-lC.thigh,0),D&&n.add(new K(D.legs[e].shin,d.rider));let r=new ol;r.position.set(0,-lC.shin,0),D&&r.add(new K(D.legs[e].foot,d.rider)),n.add(r),t.add(n),k.add(t),A[e]=t,j[e]=n,M[e]=r}let N=new ol;if(k.add(N),D&&N.add(new K(D.body,d.rider)),D&&!a&&o&&i!==`low`){let e=new K(CS,TS(o));e.position.set(0,.222,-.064),e.rotation.x=-.904,N.add(e)}let P=new ol;P.position.set(sC[0]-oC[0],sC[1]-oC[1],sC[2]-oC[2]),D&&P.add(new K(D.head,d.helmet),new K(D.visor,d.visor)),P.scale.setScalar(.92),N.add(P);let F={};for(let e of[-1,1]){let t=new ol;t.position.set(e*cC[0]-oC[0],cC[1]-oC[1],cC[2]-oC[2]);let n=new ol;n.position.set(0,-uC.upper,0),D&&(n.add(new K(D.fore,d.rider)),t.add(new K(D.upper,d.rider))),t.add(n),N.add(t);let r=new ol;r.position.set(0,-uC.fore,0),n.add(r),F[e]={shoulder:t,elbow:n,hand:r}}p.add(O);let I={pelvis:k,chest:N,head:P,legs:A,knees:j,ankles:M,arms:F},ee=D?null:w9({rider:O,rig:I,riderColor:n,helmetColor:r,accent:t,quality:i,isCop:a,visorMaterial:d.visor,bibMaterial:a?TS(`POLIZEI`):o?TS(o):null}),te=_C(),ne={};for(let e of Object.keys(te)){ne[e]={};for(let t of[-1,1]){let n=new K(te[e],d.weapon);n.rotation.x=.4,n.visible=!1,F[t].hand.add(n),ne[e][t]=n}}let re=new K(c.blob,d.blob);re.position.y=.03,re.renderOrder=1,f.add(re),f.traverse(e=>{e.isMesh&&e!==re&&e.material!==d.lights&&(e.castShadow=!0)});let L={wheelRot:0,t:0,prevSpeed:0,accel:0,headYaw:0,hang:0,crash:null,footDown:1,sprZ:0,sprV:0,sprX:0,sprXV:0,air:0,pit:0,pitV:0},ie=(e,t=0)=>{let n=F[e];n.shoulder.rotation.set(1.25+t*.25,0,e*.28),n.elbow.rotation.set(-1-t*.35,0,0)};ie(-1),ie(1);let ae=(e,t,n,r)=>e+(t-e)*Math.min(1,n*r),oe=e=>{let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)},se=new us,ce=new us,le=new us,ue=new us,de=new us,fe=new us().setFromAxisAngle(new H(1,0,0),-.45),pe=new us,me=new us,he=new H(1,0,0),ge=new H,_e=new H,ve=new H,ye=new H,be=new H,R=new H,xe=new H,Se=new H,Ce=new H,z=new H;function we(e){let t=e.crashSide||1,n=Math.max(4,e.crashSpeed||10);f.add(O),L.crash={side:t,ox:0,oy:oC[1]-.16,oz:0,vx:t*(1.2+Math.random()*1.6),vy:1.6+Math.min(3.2,n*.07),vz:-Math.min(7,n*.18),pitch:0,roll:0,yaw:0,vPitch:-(4+Math.random()*4),vRoll:t*(3+Math.random()*5),vYaw:(Math.random()-.5)*3,bikeSpin:t*(.6+Math.random()*.9),grounded:!1}}function Te(e,t){let n=L.crash,r=e.crashT,i=x-.75,a=Math.min(1,r*3.2);if(p.rotation.z=-n.side*1.42*a*a,p.rotation.y=n.bikeSpin*(1-Math.exp(-r*2.2)),p.position.y=.16*a,r<i){let r=e.speed>0?20:0;if(n.vy-=9.81*t,n.vz-=r*t*.3,n.ox+=n.vx*t,n.oy+=n.vy*t,n.oz+=n.vz*t,n.oy<=0&&(n.oy=0,n.vy<-1.6?(n.vy=-n.vy*.32,n.vPitch*=.6,n.vRoll*=.75):(n.vy=0,n.grounded=!0)),n.oy===0){let e=Math.hypot(n.vx,n.vz);if(e>.01){let r=Math.max(0,e-6.5*t)/e;n.vx*=r,n.vz*=r}n.vPitch*=Math.exp(-t*5),n.vYaw*=Math.exp(-t*2.5),n.vRoll*=Math.exp(-t*(e>2?.9:4))}if(n.pitch+=n.vPitch*t,n.roll+=n.vRoll*t,n.yaw+=n.vYaw*t,n.grounded){let e=Math.round((n.pitch+Math.PI/2)/Math.PI)*Math.PI-Math.PI/2;n.pitch=ae(n.pitch,e,4,t)}n.oz<-9&&(n.oz=-9,n.vz=Math.max(0,n.vz)),O.position.set(n.ox,n.oy+.16-oC[1],n.oz),k.rotation.set(n.pitch,n.yaw,n.roll,`YXZ`);let i=n.oy>.05?1:.25;for(let e of[-1,1]){let t=F[e],n=Math.sin(L.t*13+e)*i;t.shoulder.rotation.set(2.4+n*.6,0,e*(1.1+n*.4)),t.elbow.rotation.set(-.35-Math.abs(n)*.4,0,0),A[e].rotation.set(.9+Math.sin(L.t*11+e*2)*.35*i,0,e*(.35+.15*i)),j[e].rotation.set(-.5-Math.max(0,Math.sin(L.t*9+e))*.7*i,0,0),M[e].rotation.set(.2,0,0)}N.rotation.set(.2,0,0),P.rotation.set(.3,0,0),n.lastPos=O.position.clone(),n.lastRot=k.rotation.clone()}else{let e=Math.min(1,(r-i)/.75),t=e*e*(3-2*e),a=n.lastPos||O.position,o=n.lastRot||k.rotation;O.position.set(a.x*(1-t),a.y*(1-t)+Math.abs(Math.sin(e*Math.PI*3))*.06*(1-t),a.z*(1-t)),e>.98&&O.position.set(0,0,0);let s=Math.min(1,e*2.5);k.rotation.set(o.x*(1-s),o.y*(1-t),0,`YXZ`),p.rotation.z*=1-t,p.rotation.y*=1-t,p.position.y*=1-t;let c=1-oe((e-.62)/.38);N.rotation.set(.85*c,0,0),P.rotation.set(-.68*c,0,0);for(let n of[-1,1]){ie(n);let r=Math.sin(e*Math.PI*6+n*1.6),i=F[n];i.shoulder.rotation.set(1.25+(.05+r*.35-1.25)*c,0,n*(.28-.18*c)),i.elbow.rotation.set(-1+.7*c,0,0),A[n].rotation.set(-r*.45*(1-t),0,0),j[n].rotation.set(-Math.max(0,-Math.cos(e*Math.PI*6+n*1.6))*.8*(1-t),0,0),M[n].rotation.set(0,0,0)}}}return{root:f,update:function(e,t,{cockpit:n=!1,look:r=null}={}){L.t+=t,L.wheelRot-=e.speed*t/T9,y.rotation.x=b.rotation.x=L.wheelRot,S&&(S.opacity=Math.min(.88,Math.max(0,(Math.abs(e.speed)-3)/14)),S.visible=S.opacity>.01),f.rotation.order=`YXZ`,t>0&&(L.accel=ae(L.accel,(e.speed-L.prevSpeed)/t,6,t),L.prevSpeed=e.speed);for(let t of[-1,1]){let n=e.weapon||(e.isCop?`baton`:null),r=e.punchSide||1;for(let e of Object.keys(ne))ne[e][t].visible=e===n&&t===r}if(e.state===`crash`){L.crash||we(e),Te(e,t),O.visible=!n;return}L.crash&&(p.add(O),O.position.set(0,0,0),k.rotation.set(0,0,0),p.rotation.y=0,p.position.y=0,L.crash=null);let i=e.wobble?Math.sin(L.t*30)*.03*e.wobble:0;if(p.rotation.z=-e.lean+i,L.air>.1&&!(e.air>.02)&&(L.pitV-=Math.min(1.1,.35+L.air*.5)),L.air=e.air||0,t>0&&t<.1){let e=L.air>.12?.05:Math.max(-.04,Math.min(.022,L.accel*.0026));L.pitV+=(90*(e-L.pit)-11*L.pitV)*t,L.pit+=L.pitV*t}p.rotation.x=L.pit,y.rotation.y=-e.lean*.15;let a=Math.max(-1,Math.min(1,e.lean/.75));L.hang=ae(L.hang,a,5,t);let o=L.hang,s=Math.sign(o)||1,c=Math.abs(o),d=Math.min(1,e.speed/70),m=Math.max(0,Math.min(1,-L.accel/14)),h=Math.max(0,d*1.2-.25)*(1-m)*(1-c*.6);O.position.set(o*.085,-c*.025,0),k.rotation.set(0,-o*.12,-o*.16);let g=Math.sin(L.t*(5+d*9))*.006*(.3+d);k.position.set(oC[0],oC[1]+g,oC[2]),L.footDown=ae(L.footDown,+(e.speed<1.5),e.speed<1.5?3:6,t);let _=L.footDown,v=(l?.3-h*.08:-h*.2)+m*.16+_*.12,x=0,C=-o*.11+_*.04;if(t>0&&t<.1){L.sprV+=(70*(o-L.sprZ)-10*L.sprV)*t,L.sprZ+=L.sprV*t;let e=Math.max(-1,Math.min(1,L.accel/12));L.sprXV+=(55*(e-L.sprX)-9*L.sprXV)*t,L.sprX+=L.sprXV*t}if(C+=(o-L.sprZ)*.35,v+=L.sprX*.05,e.kickT>0&&e.kickSide){let t=1-e.kickT/.46;C+=-e.kickSide*Math.sin(Math.min(1,t/.6)*Math.PI)*.16}e.hitFlash>0&&(C+=Math.sin(e.hitFlash*30)*.12,v+=e.hitFlash*.25);let w=e.punchSide&&e.punchT>0,D=w?1-e.punchT/.38:0,I=e.weapon===`bat`||e.weapon===`pipe`||e.weapon===`crowbar`;if(w){let t=D<.3?Math.sin(D/.3*Math.PI/2)*.35:D<.55?.35-Math.sin((D-.3)/.25*Math.PI/2)*.85:-.5*(1-oe((D-.55)/.45));x+=-e.punchSide*t*(I?.9:.75),C+=e.punchSide*t*.16,v+=-Math.abs(t)*.08,k.rotation.y+=-e.punchSide*t*.18,p.rotation.z+=-e.punchSide*t*.035}if(N.rotation.set(v,x,C),!n){let t=k.quaternion;se.copy(t).multiply(N.quaternion);for(let n of[-1,1]){let r=F[n];if(ge.copy(r.shoulder.position).applyQuaternion(se).add(k.position),ve.set(n*u[0],u[1],u[2]).sub(O.position),z.copy(ve),ye.set(n*(.75-(n===s?c*.35:-c*.2)),-.55,.35),w&&e.punchSide===n){if(be.copy(ge).add(Ce.set(n*.1,I?.3:.12,I?.22:.16)),R.copy(ge).add(Ce.set(n*.6,I?.02:-.04,I?-.2:-.1)),D<.3){let e=Math.sin(D/.3*Math.PI/2);ve.lerp(be,e),ye.lerp(Ce.set(n*.5,.7,.5),e)}else if(D<.55){let e=(D-.3)/.25,t=e*e;ve.copy(be).lerp(R,t),ye.set(n*.5,.7,.5).lerp(Ce.set(0,-.4,1),t)}else{let e=oe((D-.55)/.45);ve.copy(R).lerp(z,e),ye.set(0,-.4,1).lerp(Ce.set(n*.75,-.55,.35),e)}}let i=aC(ge,ve,ye.normalize(),uC.upper,uC.fore,ce);r.shoulder.quaternion.copy(le.copy(se).invert()).multiply(ce),r.elbow.rotation.set(-i,0,0),_e.copy(A[n].position).applyQuaternion(t).add(k.position),ve.set(n*pC[0],pC[1],pC[2]).sub(O.position);let a=n===s?c:0;if(ye.set(n*(.25+a*1.4),.1,-1),n===-1&&_>.01&&(ve.lerp(Ce.set(-.4,.075,.12).sub(O.position),_),ye.lerp(Ce.set(-.7,.2,-1),_)),e.kickT>0&&e.kickSide===n){let t=1-e.kickT/.46;if(xe.set(n*.14,.24,-.2).add(ve),Se.set(n*.78,.1,-.02).add(ve),t<.35)ve.lerp(xe,Math.sin(t/.35*Math.PI/2));else if(t<.6){let e=(t-.35)/.25;ve.copy(xe).lerp(Se,e*e)}else ve.lerp(Se,1-oe((t-.6)/.4));ye.set(+n,.5,-.6)}let o=aC(_e,ve,ye.normalize(),lC.thigh,lC.shin,ce);A[n].quaternion.copy(le.copy(t).invert()).multiply(ce),j[n].rotation.set(-o,0,0),ue.copy(ce).multiply(de.setFromAxisAngle(he,-o)),me.copy(fe).slerp(pe,n===-1?_:0),M[n].quaternion.copy(ue.invert()).multiply(me)}}{let t=0;if(w){if(D<.3)t=Math.sin(D/.3*Math.PI/2);else if(D<.55){let e=(D-.3)/.25;t=1-e*e*1.25}else t=-.25*(1-oe((D-.55)/.45))}let n=e.punchSide||1;for(let e in ne)ne[e][n].rotation.x=.4+t*dC*(I?1:.7)}let ee=-o*.45;if(e.punchT>0&&e.punchSide?ee=-e.punchSide*.9:r!=null&&(ee=r),L.headYaw=ae(L.headYaw,Math.max(-1.2,Math.min(1.2,ee)),7,t),P.rotation.set(-h*.15+m*.1-v*.6,L.headYaw-x,-C*.6+e.lean*.35,`YXZ`),T.visible=!!e.boost,e.boost){let e=.75+Math.random()*.5;T.scale.set(1+Math.random()*.2,e,1+Math.random()*.2)}if(O.visible=!n,E){let e=Math.floor(L.t*6)%2;E[0].visible=e===0,E[1].visible=e===1}},dispose:function(){if(ee&&ee.dispose(),D){D.body.dispose(),D.hips.dispose(),D.head.dispose(),D.visor.dispose();for(let e of[-1,1])for(let t of[`thigh`,`shin`,`foot`])D.legs[e][t].dispose()}for(let e of[-1,1])F[e].shoulder.traverse(e=>{e.isMesh&&!e.geometry.userData.shared&&e.geometry.dispose()});h.dispose(),S&&S.dispose(),T.traverse(e=>{e.isMesh&&(e.geometry.dispose(),e.material.dispose())}),E&&E.forEach(e=>{e.geometry.dispose(),e.material.dispose()})},rider:O,bike:g,kind:s,rig:I,setFar(e){ee&&ee.setFar(e)},headPos:l?[0,.9,-.86]:[0,.79,-1.07]}}function CC(e){let t=e.index?e.toNonIndexed():e;for(let e of Object.keys(t.attributes))[`position`,`normal`,`uv`].includes(e)||t.deleteAttribute(e);return t.attributes.uv||t.setAttribute(`uv`,new G(new Float32Array(t.attributes.position.count*2),2)),t}function wC(e,t){let n=CC(e),r=n.attributes.position,i=r.count,a=new Float32Array(i*3),o=new W;for(let e=0;e<i;e++)o.set(t(r.getX(e),r.getY(e),r.getZ(e))),a[e*3]=o.r,a[e*3+1]=o.g,a[e*3+2]=o.b;return n.setAttribute(`color`,new xu(a,3)),n}var Y=(e,t)=>wC(e,()=>t),TC=(e,t,n,r)=>(e.translate(t,n,r),e),EC=(e,t,n,r,i,a,o)=>TC(new p9(e,t,n,2,r),i,a,o),ew=791580,tw=1710878,nw=2763566;function rw(e,t,n,r,i,a){let o=Y(new sg(e-t*.42,t*.45,10,28).scale(1,1,1.1).rotateY(Math.PI/2),1447446),s=Y(v9([[0,0],[e*.6,0],[e*.64,-.02],[e*.62,-t*.4],[0,-t*.42]],20).rotateZ(-a*Math.PI/2).translate(a*t*.3,0,0),0xb5bac2),c=Y(new oh(e*.15,e*.15,.02,10).rotateZ(Math.PI/2).translate(a*(t*.3+.01),0,0),5922404),l=[];for(let n=0;n<5;n++){let r=n/5*Math.PI*2;l.push(Y(new rh(.012,e*1.05,.05).rotateX(r).translate(a*(t*.3+.006),0,0),0x9aa0a8))}return C6([o,s,c,...l]).translate(n,r,i)}function iw({L:e,W:t,H:n,belt:r,roof:i,hoodZ:a,roofZ0:o,roofZ1:s,tailZ:c,wheelR:l,wheelZ:u,color:d,hatch:f=!1}){let p=e/2,m=t/2,h=wC(m9([{z:-p,cy:.62,w:m*.86,top:.08,bot:.22,n:3.2},{z:-p+.08,cy:.62,w:m*.97,top:.16,bot:.3,n:4},{z:-p+.5,cy:.64,w:m,top:r-.64-.04,bot:.34,n:4.5},{z:a,cy:.64,w:m,top:r-.64,bot:.34,n:4.5},{z:c,cy:.64,w:m,top:r-.64+.01,bot:.34,n:4.5},{z:p-.12,cy:.64,w:m*.97,top:r-.66,bot:.32,n:4},{z:p,cy:.64,w:m*.88,top:r-.72,bot:.24,n:3.2}],{segments:36,steps:4}),(e,t)=>t<.42?tw:d),g=m*.9,_=(r+i)/2,v=(i-r)/2,y=f?p-.06:c,b=[{z:a,cy:r+.01,w:g*.98,top:.012,bot:.012,n:5},{z:a+(o-a)*.5,cy:r+v*.55,w:g*.95,top:v*.55,bot:v*.55,n:5},{z:o,cy:_,w:g*.88,top:v,bot:v,n:5},{z:s,cy:_,w:g*.88,top:v,bot:v,n:5}];f?b.push({z:y-.08,cy:_-.02,w:g*.88,top:v*.95,bot:v*.95,n:5},{z:y,cy:_-.05,w:g*.86,top:v*.8,bot:v*.9,n:5}):b.push({z:s+(c-s)*.55,cy:r+v*.5,w:g*.93,top:v*.5,bot:v*.5,n:5},{z:c,cy:r+.01,w:g*.97,top:.012,bot:.012,n:5});let x=e=>Math.abs(e-a-.06)<.07||Math.abs(e-(o+s)/2+.05)<.05||Math.abs(e-(f?y-.12:s+.12))<.1,S=[h,wC(m9(b,{segments:36,steps:4}),(e,t,n)=>t>i-.05?d:t<r+.035?tw:Math.abs(e)>g*.6&&x(n)?d:ew)];for(let e of u)for(let t of[-1,1])S.push(Y(new ah(l+.07,20,0,Math.PI).rotateY(t*Math.PI/2).translate(t*(m+.005),l+.02,e),657930));return C6(S)}function aw(e,t,n,{truckFront:r=!1}={}){let i=e/2,a=t/2,o=[],s=[];o.push(Y(EC(t*.96,.18,.14,.05,0,.36,-i+.04),nw),Y(EC(t*.96,.18,.14,.05,0,.38,i-.04),nw)),r||o.push(Y(EC(t*.42,.12,.03,.02,0,n-.03,-i-.005),1118481)),o.push(Y(EC(.36,.09,.02,.01,0,.5,i+.03),0xf0f0e8));let c=[];for(let e of[-1,1])s.push(Y(EC(.3,.09,.04,.025,e*(a-.24),n,+-i),0xfff4dc)),c.push(Y(EC(.28,.1,.04,.025,e*(a-.22),n+.02,i+0),0xff1608));return{misc:C6(o),lights:C6(s),tails:C6(c)}}var ow=new Map;function sw(e,t,n){let r=e+`:`+t+`:`+n;if(!ow.has(r)){let i=new ah(e*.62,24).rotateY(n*Math.PI/2).translate(n*(t*.3+.015),0,0);i.userData.shared=!0,ow.set(r,i)}return ow.get(r)}var cw=new Map;function lw(e,t,n){let r=e+`:`+t+`:`+n;if(!cw.has(r)){let i=rw(e,t,0,0,0,n);i.userData.shared=!0,cw.set(r,i)}return cw.get(r)}var uw=new Map;function dw(e,t){let n=e+`:`+t;if(uw.has(n))return uw.get(n);let r,i=null,a=null,o=[],s=(e,t,n,r,i,a)=>{o.push({r:e,w:t,x:n,y:r,z:i,sx:a})};if(e===`car`||e===`hatch`||e===`police`){let n=e!==`hatch`,o=n?4.4:3.9,c=n?1.82:1.74,l=.32,u=n?[-1.38,1.38]:[-1.22,1.2];if(r=iw({L:o,W:c,belt:.92,roof:n?1.42:1.46,hoodZ:n?-.95:-.7,roofZ0:n?-.3:-.05,roofZ1:n?.75:1.4,tailZ:n?1.42:1.9,wheelR:l,wheelZ:u,color:t,hatch:!n}),e===`police`){let e=r.attributes.color,n=r.attributes.position,s=new W(1916047),l=new W(t);for(let t=0;t<n.count;t++){let r=n.getY(t),i=n.getX(t);Math.abs(e.getX(t)-l.r)<.02&&Math.abs(e.getY(t)-l.g)<.02&&Math.abs(i)>c/2-.14&&r>.6&&r<.8&&e.setXYZ(t,s.r,s.g,s.b)}i=Y(EC(1.1,.1,.26,.03,0,1.47,.1),2237222),a=aw(o,c,.72),a.bar=[Y(EC(.5,.09,.22,.03,-.27,1.55,.1),2117887),Y(EC(.5,.09,.22,.03,.27,1.55,.1),0xff2030)]}u.forEach(e=>[-1,1].forEach(t=>s(l,.22,t*(c/2-.11),l,e,t))),a||(a=aw(o,c,.72));let d=[],f=n?[-.35,.55]:[-.1];for(let e of[-1,1]){let r=n?-.95:-.7;d.push(Y(EC(.16,.1,.09,.03,e*(c/2+.06),.98,r+.22),t)),d.push(Y(EC(.012,.075,.07,.01,e*(c/2+.105),.98,r+.27),4212816)),d.push(Y(EC(.06,.03,.05,.01,e*(c/2+.02),.95,r+.2),tw));for(let t of f)d.push(Y(EC(.02,.028,.13,.01,e*(c/2+.004),.83,t),0x9aa0a8));d.push(Y(EC(.02,.045,o*.56,.015,e*(c/2+.002),.56,n?0:.1),tw)),d.push(Y(EC(.012,.014,n?1.95:2.1,.006,e*(c/2*.9+.004),.935,n?.22:.45),0xb8bec6))}d.push(Y(EC(.36,.09,.02,.01,0,.42,-o/2-.05),0xf0f0e8));for(let e of[-1,1])d.push(Y(new ah(.045,12).translate(e*(c/2-.25),.4,-o/2-.035).rotateY(0),0xdfe6ee));i=C6(i?[i,...d]:d)}else if(e===`pickup`){let e=5.4,n=1.98,o=.38,c=[-1.7,1.55];r=iw({L:e,W:n,belt:1.12,roof:1.78,hoodZ:-1.1,roofZ0:-.55,roofZ1:.25,tailZ:.38,wheelR:o,wheelZ:c,color:t,hatch:!1}),i=C6([Y(EC(1.8,.06,2,.02,0,1.05,1.55),1842206),Y(EC(.06,.4,.06,.02,0,1.3,.43),tw)]),c.forEach(e=>[-1,1].forEach(t=>s(o,.26,t*(n/2-.12),o,e,t))),a=aw(e,n,.86)}else if(e===`van`){let e=5.2,n=.36,o=e/2,c=[-1.65,1.65];r=C6([wC(m9([{z:-2.6,cy:.85,w:.88,top:.2,bot:.42,n:3.5},{z:-2.45,cy:.9,w:.98,top:.32,bot:.5,n:4.5},{z:-1.85,cy:1.2,w:1,top:.95,bot:.8,n:5.5},{z:2.5,cy:1.2,w:1,top:1,bot:.8,n:5.5},{z:o,cy:1.2,w:.94,top:.94,bot:.76,n:5}],{segments:40,steps:5}),(e,n,r)=>n<.5?tw:r<-2.6+.95&&n>1.15&&n<2&&Math.abs(e)<.86||r>-2.05&&r<-1.25&&n>1.3&&n<1.95&&Math.abs(e)>.8||r>-1&&r<2.1&&n>1.4&&n<1.85&&Math.abs(e)>.9?ew:t),...c.flatMap(e=>[-1,1].map(t=>Y(new ah(.43,20,0,Math.PI).rotateY(t*Math.PI/2).translate(t*1.005,.38,e),657930)))]);let l=[];for(let e of[-1,1])l.push(Y(EC(.025,.6,.72,.04,+e,1.63,-2.6+.97),ew)),l.push(Y(EC(.025,.44,1.2,.04,+e,1.63,-2.6+2.25),ew)),l.push(Y(EC(.025,.44,.9,.04,+e,1.63,1.6),ew)),l.push(Y(EC(.02,1.3,.02,.008,e*1.004,1.15,-2.6+1.4),1052948)),l.push(Y(EC(.02,1.3,.02,.008,e*1.004,1.15,-.98+1.1),1052948)),l.push(Y(EC(.03,.03,.18,.01,e*1.01,1.12,-1.35),2763566)),l.push(Y(EC(.04,.24,.14,.03,e*1.1,1.65,-2.05),1710878)),l.push(Y(EC(.12,.03,.03,.01,e*1.03,1.6,-2.02),1710878)),l.push(Y(EC(.025,.07,o*1.6,.02,e*1.003,.66,0),tw));l.push(Y(EC(1.5,.55,.025,.04,0,1.6,2.605),ew)),l.push(Y(EC(.02,1.35,.03,.008,0,1.15,2.612),1052948)),i=C6(l),c.forEach(e=>[-1,1].forEach(t=>s(n,.24,t*.88,n,e,t))),a=aw(e,2,.85)}else{let e=9.5,n=2.5,o=.5,c=[-3.55,2.15,3.45];r=C6([wC(m9([{z:-4.75,cy:1.55,w:1.15,top:1.35,bot:.95,n:6},{z:-4.63,cy:1.6,w:1.24,top:1.45,bot:1,n:7},{z:-2.65,cy:1.6,w:1.24,top:1.45,bot:1,n:7},{z:-2.55,cy:1.6,w:1.2,top:1.35,bot:.95,n:6}],{segments:40,steps:4}),(e,n,r)=>n<.85?tw:n>1.75&&n<2.65&&(r<-4.55||Math.abs(e)>1.1&&r<-3.65)?ew:t),wC(new p9(n,2.9,7,2,.05).translate(0,2.25,1.2),(e,t)=>t<.9?tw:0xe9e9e4),Y(new rh(2.3,.3,e).translate(0,.62,0),2236962)]);let l=[];for(let e=-1.9;e<4.5;e+=.62)for(let t of[-1,1])l.push(Y(EC(.03,2.75,.06,.01,t*1.262,2.25,e),0xcfd0cc));for(let e of[-1,1])l.push(Y(EC(.035,.32,6.8,.02,e*1.27,2.9,1.2),t)),l.push(Y(EC(.03,.05,6.8,.015,e*1.28,2.68,1.2),2763566)),l.push(Y(EC(.05,.08,2.6,.02,e*(n/2-.08),.62,.3),0x9aa0a8)),l.push(Y(EC(.05,.08,2.6,.02,e*(n/2-.08),.42,.3),0x9aa0a8)),l.push(Y(new oh(.28,.28,1.1,16).rotateX(Math.PI/2).translate(e*(n/2-.3),.75,-2.2),0xb8bec6)),l.push(Y(new oh(.07,.07,1.4,10).translate(e*(n/2-.12),3,-2.5),0xa8adb4)),l.push(Y(EC(.05,.42,.2,.03,e*1.45,2.35,-4.5),1710878)),l.push(Y(EC(.22,.04,.04,.015,e*1.33,2.5,-4.5),1710878)),l.push(Y(EC(.03,.55,.035,.01,e*.62,2,4.72),0x9aa0a8));l.push(Y(EC(.03,2.7,.03,.01,0,2.25,4.712),9079944)),l.push(Y(EC(2.3,.12,.1,.03,0,.55,4.75),0xc8c9c4)),l.push(Y(EC(1.5,.75,.04,.05,0,1.25,-4.76),1710878));for(let e=0;e<5;e++)l.push(Y(EC(1.42,.03,.03,.01,0,.97+e*.14,-4.785),0xb8bec6));l.push(Y(EC(2.05,.85,.03,.06,0,2.2,-4.762),ew)),l.push(Y(EC(2.2,.12,.25,.04,0,2.72,-4.73),t)),l.push(Y(EC(2.4,.3,.2,.05,0,.62,-4.79),2763566)),i=C6(l),c.forEach(e=>[-1,1].forEach(t=>s(o,.32,t*(n/2-.16),o,e,t))),a=aw(e,n,.95,{truckFront:!0})}let c=C6([a.misc,...i?[i]:[]]),l={body:r,misc:c,light:a.lights,tail:a.tails,wheels:o.map(e=>({...e,geo:lw(e.r,e.w,e.sx)})),bar:a.bar||null};for(let e of[r,c,a.lights,a.tails,...a.bar||[]])e.userData.shared=!0;return uw.set(n,l),l}var fw=null;function pw(){if(!fw){fw={paint:new bg({vertexColors:!0,metalness:.35,roughness:.32,clearcoat:1,clearcoatRoughness:.08}),misc:new yg({vertexColors:!0,metalness:.35,roughness:.5,side:2}),wheel:new yg({vertexColors:!0,metalness:.4,roughness:.55}),glow:new mf({vertexColors:!0,toneMapped:!1,color:new W(2,2,2)}),tail:new mf({vertexColors:!0,toneMapped:!1,color:new W(.9,.9,.9)}),blur:new yg({color:9343898,metalness:.5,roughness:.4,transparent:!0,opacity:.72,depthWrite:!1}),brake:new mf({vertexColors:!0,toneMapped:!1,color:new W(4.5,4.5,4.5)}),barA:new mf({vertexColors:!0,toneMapped:!1,color:new W(4,4,4)}),barB:new mf({vertexColors:!0,toneMapped:!1,color:new W(.25,.25,.25)})};let e=e=>{let t=`(vColor.b > vColor.r * 2.0 && max(vColor.r, max(vColor.g, vColor.b)) < 0.03)`;e.fragmentShader=e.fragmentShader.replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
 if ${t} roughnessFactor = 0.04;`).replace(`#include <lights_fragment_maps>`,`#include <lights_fragment_maps>
 if ${t} { radiance *= 4.5; }`)};fw.paint.onBeforeCompile=e,fw.paint.customProgramCacheKey=()=>`carpaint-glass`,fw.misc.onBeforeCompile=e,fw.misc.customProgramCacheKey=()=>`carmisc-glass`;for(let e of Object.values(fw))e.userData.shared=!0}return fw}function mw(e,t){let n=dw(e,t),r=pw(),i=new ol,a=new K(n.body,r.paint),o=new K(n.misc,r.misc),s=new K(n.light,r.glow),c=new K(n.tail,r.tail);a.castShadow=o.castShadow=!0,i.add(a,o,s,c);let l=n.wheels.map(e=>{let t=new K(e.geo,r.wheel);return t.position.set(e.x,e.y,e.z),t.castShadow=!0,t.add(new K(sw(e.r,e.w,e.sx),r.blur)),i.add(t),{m:t,r:e.r}});n.bar&&i.add(new K(n.bar[0],r.barA),new K(n.bar[1],r.barB));let u=0;return i.userData.lights={head:s,tail:c},i.userData.update=(e,t,n)=>{u-=t*e/l[0].r;for(let e of l)e.m.rotation.x=u;c.material=n?r.brake:r.tail},i}var hw={meadow:{skyTop:3108816,skyHorizon:0xbfdcf5,fog:0xc4dbee,fogNear:120,fogFar:1100,sun:{color:0xfff1d6,intensity:3,dir:[-.45,.75,-.5]},hemi:[0xcfe6ff,6060602,1.1],grass:[5603118,6983480,4549926],far:6258501,verge:9273187,hills:40,hillScale:1/260,mountains:[8229800,0x9fb2c4],clouds:.55,trees:[`oak`,`oak`,`poplar`,`bush`],treeDensity:1,houses:.6,fences:.5,rails:.35,poles:.5,rocks:.1,crops:.35,water:null,sunDisk:1,grade:{saturation:1.02,contrast:1.08}},coast:{skyTop:1860808,skyHorizon:0xcfe7f7,fog:0xd2e6f2,fogNear:150,fogFar:1300,sun:{color:0xfff4e0,intensity:3.2,dir:[.5,.7,-.45]},hemi:[0xd6ecff,7309904,1.15],grass:[7311170,8822864,6126648],tufts:[0xa89a50,0xb4a458,9866310,0xbca660],far:8032864,verge:0xcbb98d,hills:55,hillScale:1/220,mountains:[7637148,7769968],clouds:.35,trees:[`palm`,`pine`,`bush`],treeDensity:.7,houses:.45,fences:.2,rails:.75,poles:.3,rocks:.35,crops:0,water:{side:-1,color:1728390,level:-14},sunDisk:1,grade:{saturation:1.05,contrast:1.06}},desert:{skyTop:4030422,skyHorizon:0xf3dcc0,fog:0xecd6b8,fogNear:160,fogFar:1500,sun:{color:0xffe2b8,intensity:3.4,dir:[.35,.8,-.4]},hemi:[0xffe9cc,0xa86a3c,1.1],grass:[0xc98a52,0xd9a066,0xb87444],far:0xc78c5a,verge:0xd8b07a,hills:70,hillScale:1/300,mountains:[0xb0643c,0xd08a5c],clouds:.15,trees:[`cactus`,`cactus`,`shrub`,`rock`],treeDensity:.45,houses:.15,fences:.15,rails:.25,poles:.4,rocks:.8,crops:0,water:null,sunDisk:1,mesas:!0,grade:{saturation:1,contrast:1.1,gain:[1.04,1,.95]}},forest:{skyTop:3829944,skyHorizon:0xc8d8e4,fog:0xb4c7d3,fogNear:90,fogFar:900,sun:{color:0xfff0dc,intensity:2.7,dir:[-.3,.8,-.55]},hemi:[0xc4d8ea,4020780,1],grass:[4549418,5601842,3693090],far:4153396,verge:8022610,hills:95,hillScale:.005,mountains:[6124425,8361126],clouds:.6,trees:[`pine`,`pine`,`fir`,`oak`],treeDensity:1.7,houses:.25,fences:.15,rails:.7,poles:.3,rocks:.4,crops:0,water:null,sunDisk:1,snowCaps:!0,grade:{saturation:.98,contrast:1.1,lift:[0,.012,.025]}},dusk:{skyTop:2439800,skyHorizon:0xff9a52,fog:0xd98b62,fogNear:110,fogFar:1e3,sun:{color:0xffb070,intensity:2.4,dir:[.1,.22,-1]},hemi:[0xffc6a0,4866096,.9],grass:[7766062,9408314,6450216],far:8352836,verge:9072208,hills:35,hillScale:1/280,mountains:[6965866,0x9a5e6a],clouds:.5,trees:[`oak`,`poplar`,`bush`],treeDensity:.8,houses:.6,fences:.6,rails:.3,poles:.7,rocks:.1,crops:.6,water:null,sunDisk:1.4,lights:!0,grade:{saturation:1.08,contrast:1.08,gain:[1.05,.98,.92],bloom:.45}},city:{skyTop:3434680,skyHorizon:0xc9d5df,fog:0xbcc6cf,fogNear:90,fogFar:900,sun:{color:0xfff0dc,intensity:2.8,dir:[.4,.62,-.55]},hemi:[0xd0dcea,5266e3,1.05],grass:[5929530,6718527,5073970],far:6055504,verge:9145222,hills:12,hillScale:1/300,mountains:[8688806,0xa2b0c0],clouds:.45,trees:[`poplar`,`bush`,`oak`],treeDensity:.35,houses:.15,fences:.1,rails:.4,poles:.2,rocks:0,crops:0,water:null,sunDisk:1,city:!0,lights:!0,grade:{saturation:1,contrast:1.1,gain:[1,1,1.02]}},snow:{skyTop:4882376,skyHorizon:0xdce8f2,fog:0xd8e2ea,fogNear:110,fogFar:1e3,sun:{color:0xfff6ea,intensity:2.6,dir:[-.5,.45,-.6]},hemi:[0xe6f0ff,9082534,1.25],grass:[0xe9eef4,0xdde5ee,0xf3f6fa],far:0xd5dee8,verge:0xb9bcbf,hills:110,hillScale:1/190,mountains:[0xb9c8d8,0xdfe8f0],clouds:.5,trees:[`fir`,`fir`,`pine`],treeDensity:1.2,houses:.12,fences:.1,rails:.8,poles:.3,rocks:.3,crops:0,water:null,sunDisk:1,snowCaps:!0,snow:!0,snowTrees:!0,exposure:.92,grade:{saturation:.95,contrast:1.08,gain:[.97,1,1.04],lift:[0,.008,.02]}},autobahn:{skyTop:2910928,skyHorizon:0xc4dcf2,fog:0xc8dbea,fogNear:160,fogFar:1400,sun:{color:0xfff1d6,intensity:3.1,dir:[.3,.7,-.6]},hemi:[0xcfe6ff,6257216,1.1],grass:[6523444,7771966,5536300],far:6982220,verge:9407100,hills:25,hillScale:1/320,mountains:[8229800,0x9fb2c4],clouds:.4,trees:[`poplar`,`oak`,`bush`],treeDensity:.6,houses:.12,fences:.3,rails:1,poles:.4,rocks:0,crops:.5,water:null,sunDisk:1,gantries:!0,grade:{saturation:1.04,contrast:1.08}}};for(let[e,t]of Object.entries(hw))t.id=e;var gw=e=>hw[e]||hw.meadow,_w=(e,t,n)=>{let r=e>>16&255,i=e>>8&255,a=e&255,o=t>>16&255,s=t>>8&255,c=t&255;return Math.round(r+(o-r)*n)<<16|Math.round(i+(s-i)*n)<<8|Math.round(a+(c-a)*n)};function vw(e,t){let n={...e,sun:{...e.sun},grade:{...e.grade||{}},weather:t};if(n.stars=0,n.moon=0,n.cloudTint=0xfcfbf8,n.wet=0,n.night=!1,n.snowfall=e.snow?.6:0,e.snow&&(t===`rain`||t===`storm`)&&(n.skyTop=8359065,n.skyHorizon=0xc9d1d8,n.fog=0xc5ccd3,n.fogNear=15,n.fogFar=320,n.clouds=1.15,n.sunDisk=0,n.cloudTint=0xd5dbe0,n.sun.intensity=e.sun.intensity*.4,n.snowfall=1.6,t===`rain`))return n;if(e.snow||t!==`rain`&&t!==`storm`||(n.skyTop=5595243,n.skyHorizon=0x9aa3ab,n.fog=9279391,n.fogNear=30,n.fogFar=560,n.clouds=1.15,n.sunDisk=0,n.cloudTint=0xa9b0b7,n.sun.intensity=e.sun.intensity*.32,n.sun.color=0xdfe6ee,n.hemi=[0xb8c4cf,_w(e.hemi[1],3357235,.5),1.2],n.mountains=e.mountains.map(e=>_w(e,9279391,.55)),n.grade={...n.grade,saturation:.82,contrast:1.06,gain:[.97,1,1.03],bloom:.25},n.exposure=1.05,n.wet=1),t===`fog`&&(n.skyTop=_w(e.skyTop,0xc8d0d6,.7),n.skyHorizon=0xd4dade,n.fog=0xc4ccd1,n.fogNear=4,n.fogFar=230,n.clouds=.9,n.sunDisk=.35,n.cloudTint=0xe6e9ec,n.sun.intensity=e.sun.intensity*.5,n.hemi=[0xdfe6ea,_w(e.hemi[1],6975590,.4),1.35],n.grade={...n.grade,saturation:.86,contrast:1.02,bloom:.35},n.fogDense=!0),t===`night`||t===`storm`){let r=t===`storm`;n.night=!0,n.skyTop=r?329483:132625,n.skyHorizon=r?1448738:924723,n.fog=r?724756:660516,n.fogNear=r?20:40,n.fogFar=r?380:620,n.clouds=r?1.1:.3,n.cloudTint=r?1843496:2503242,n.sunDisk=0,n.stars=+!r,n.moon=+!r,n.sun={color:9414876,intensity:r?.12:.42,dir:[-.35,.62,-.7]},n.hemi=[r?3160138:3821434,724240,r?.4:.5],n.mountains=e.mountains.map(e=>_w(e,725536,.82)),n.far=_w(e.far,329740,.75),n.grade={...n.grade,saturation:.9,contrast:1.12,gain:[.95,.99,1.08],lift:[0,.004,.014],bloom:.75},n.exposure=1.18,n.lights=!0}return n}function yw(e,t,n=!1){let r=t===`high`?1400:t===`medium`?800:400,i=new Float32Array(r*4*3),a=new Float32Array(r*4*4),o=new Uint32Array(r*6);for(let e=0;e<r;e++){let t=e*4;o.set([t,t+1,t+2,t+1,t+3,t+2],e*6)}let s=new cd;s.setAttribute(`position`,new xu(i,3).setUsage(lo)),s.setAttribute(`color`,new xu(a,4).setUsage(lo)),s.setIndex(new xu(o,1));let c=new mf({vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),l=new K(s,c);l.frustumCulled=!1,l.renderOrder=1;let u=0,d=new Map,f={},p=n?.05:.02;function m(t,n,r,i){let a=e.heightAt(t)+.02;return e.toWorld(t,n-r,f),i.l=[f.x,a,f.z],e.toWorld(t,n+r,f),i.r=[f.x,a,f.z],i}function h(e,t,n){let o=u;u=(u+1)%r;let c=o*12;i.set(e.l,c),i.set(e.r,c+3),i.set(t.l,c+6),i.set(t.r,c+9);let l=o*16;for(let e=0;e<4;e++)a.set([p,p,p,n],l+e*4);s.attributes.position.addUpdateRange(c,12),s.attributes.color.addUpdateRange(l,16),g=!0}let g=!1;return{mesh:l,update(e,t){g=!1,s.attributes.position.clearUpdateRanges(),s.attributes.color.clearUpdateRanges();for(let r of[...e.riders,...e.police]){if(Math.abs(r.s-t)>150||r.air>.12){d.delete(r);continue}let e=r.state===`crash`&&r.speed>3,i=r.state===`ride`&&r.brake>.75&&r.speed>14&&!r.offroad,a=r.state===`ride`&&(Math.abs(r.vx)>4.5||r.slide>.2)&&r.speed>18&&!r.offroad;if(!e&&!i&&!a){d.delete(r);continue}let o=e?.28:.07,s=n?.25:e?.55:i?.45:.35,c=d.get(r);if(!c){d.set(r,m(r.s,r.x,o,{s:r.s}));continue}if(r.s-c.s<.5)continue;let l=m(r.s,r.x,o,{s:r.s});r.s-c.s<8&&h(c,l,s),d.set(r,l)}g&&(s.attributes.position.needsUpdate=!0,s.attributes.color.needsUpdate=!0)},dispose(){s.dispose(),c.dispose()}}}function bw(e,t,n,r,i=8){let a=new H(...e),o=new H(...t),s=a.distanceTo(o),c=new oh(r,n,s,i,1,!0).translate(0,s/2,0);c.applyQuaternion(new us().setFromUnitVectors(new H(0,1,0),o.clone().sub(a).normalize())),c.translate(a.x,a.y,a.z);let l=new og(r,i,5).translate(o.x,o.y,o.z);return C6([c.toNonIndexed(),l.toNonIndexed()])}var xw=(e,t)=>(e.setAttribute(`arm`,new xu(new Float32Array(e.attributes.position.count).fill(t),1)),e),Sw=(e,t)=>{let n=new W(t),r=e.attributes.position.count,i=new Float32Array(r*3);for(let e=0;e<r;e++)n.toArray(i,e*3);return e.setAttribute(`color`,new xu(i,3)),e.index?e.toNonIndexed():e};function Cw(e,t=!1){let n=[xw(new rg([[0,.9],[.155,.9],[.165,.98],[.145,1.08],[.17,1.24],[.195,1.38],[.17,1.45],[.07,1.5],[0,1.5]].map(([e,t])=>new V(e,t)),12).scale(t?1.12:1,1,t?.72:.62).toNonIndexed(),0)],r=[];for(let t of[-1,1]){let i=[t*.2,1.4,0],a,o;e?(a=[t*.36,1.66,.02],o=[t*.42,1.94,.04]):(a=[t*.24,1.13,.06],o=[t*.1,1.04,.24]);let s=e?t:t*2;n.push(xw(bw(i,a,.058,.05),s)),r.push(xw(Sw(bw(a,o,.045,.038),0xd9a47e),s)),r.push(xw(Sw(new og(.045,8,6).scale(.8,1.2,.6).translate(o[0]*1.03,o[1]+(e?.05:0),o[2]+(e?0:.03)),0xd9a47e),s))}let i=C6(n),a=[];a.push(xw(Sw(bw([0,1.47,0],[0,1.56,.01],.055,.05),0xd9a47e),0)),a.push(xw(Sw(new og(.105,12,10).scale(.9,1.12,1).translate(0,1.66,.01),0xd9a47e),0)),t?(a.push(xw(Sw(new og(.118,12,6,0,Math.PI*2,0,Math.PI*.52).scale(.95,1.15,1.05).translate(0,1.685,-.005),e?0xb8262e:3030098),0)),a.push(xw(Sw(new og(.035,8,6).translate(0,1.825,0),0xf2f2f2),0)),a.push(xw(Sw(new sg(.07,.035,6,12).rotateX(Math.PI/2).translate(0,1.49,.005),e?2777e3:0xd8a020),0)),a.push(xw(Sw(new rh(.07,.22,.03).translate(.04,1.36,.1),e?2777e3:0xd8a020),0))):a.push(xw(Sw(new og(.11,12,6,0,Math.PI*2,0,Math.PI*.5).scale(.92,1.1,1.05).translate(0,1.68,-.005),3811870),0)),a.push(xw(Sw(new sh(.018,.04,5).rotateX(Math.PI/2).translate(0,1.65,.11),0xc8906c),0));for(let e of[-1,1])a.push(xw(Sw(bw([e*.085,.95,0],[e*.09,.5,.01],.075,.058),2766160),0)),a.push(xw(Sw(bw([e*.09,.5,.01],[e*.095,.08,0],.056,.045),2766160),0)),a.push(xw(Sw(new rh(.1,.08,.26).translate(e*.095,.04,.05),1842206),0));let o=C6([...a,...r]);for(let e of[i,o])e.deleteAttribute(`uv`),e.computeVertexNormals();return{shirt:i,rest:o}}var ww={uT:{value:0}};function Tw(e){let t=new xg(e===`rest`?{vertexColors:!0}:{});return t.onBeforeCompile=e=>{e.uniforms.uT=ww.uT,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
        transformed.y += max(0.0, sin(uT * 7.0 + ph)) * 0.16 * hype;`)},t.customProgramCacheKey=()=>`crowd-`+e,t}function Ew(t,n,r,i,a=1,o=!1,s=!1){let c=new ol,l=[Cw(!0,s),Cw(!1,s)],u=Tw(`shirt`),d=Tw(`rest`),f=e(a^23532),p=t.halfWidth,m=i===`high`?1:i===`medium`?.6:.3,h=[[6,70,.9,[-1,1]],[r-70,r+25,1.1,[-1,1]]];for(let e=600;e<r-300;e+=700+f()*900)h.push([e,e+30+f()*30,.6,[f()<.5?-1:1]]);let g=[0xd23b3b,3108816,0xf2c230,3122778,0xf2f2f2,1908002,0xff7a2a,9060288,3524312],_=new U,v=new us,y=new hc,b=new H,x=new H,S=new W,C={},w={},T=[];for(let[e,r,a,s]of h){let h=[];for(let i of s){let o=Math.round((r-e)*a*m);for(let a=0;a<o;a++){let a=e+f()*(r-e);if(a<0||a>t.length-5)continue;let o=3.2+f()*f()*6,s=n.clampLateral(Math.round(a/t.step),i*(p+o));Math.abs(s)<p+2.6||h.push({s:a,lat:s,side:i})}}if(h.length){for(let e of h)e.kind=f()<.55?0:1;for(let a=0;a<2;a++){let s=h.filter(e=>e.kind===a);if(!s.length)continue;let p=new wp(l[a].shirt,u,s.length),m=new wp(l[a].rest,d,s.length);s.forEach((e,r)=>{t.toWorld(e.s,e.lat,C),t.sample(e.s,w),x.set(C.x,n.height(e.s,e.lat)-.03,C.z),y.set(0,-w.heading+(e.side>0?-Math.PI/2:Math.PI/2)+(f()-.5)*.8,0),v.setFromEuler(y);let i=.88+f()*.22;b.set(i*(.9+f()*.25),i,i),_.compose(x,v,b),p.setMatrixAt(r,_),m.setMatrixAt(r,_),p.setColorAt(r,S.set(g[Math.floor(f()*g.length)]).multiplyScalar(o?.6:1));let a=f();m.setColorAt(r,a<.2?S.setRGB(.62,.5,.42):a<.35?S.setRGB(.8,.72,.66):S.setScalar(.85+f()*.3))});for(let t of[p,m])t.computeBoundingSphere(),t.castShadow=i===`high`,t.userData.s=(e+r)/2;c.add(p,m),T.push(p,m)}}}return{group:c,update(e,t){ww.uT.value+=e;for(let e of T)e.visible=Math.abs(e.userData.s-t)<380}}}var eT={uT:{value:0}};function tT(t=22,n=3){let r=e(n^45525),i=[],a=[],o=(e,t,n,r,o,s)=>{i.push(...e,...t,...n),a.push(r,o,s)};for(let e of[-1,1])o([0,0,-.12],[0,0,.12],[e*.55,0,.08],0,0,e),o([0,0,-.12],[e*.55,0,.08],[e*.28,0,-.02],0,e,e*.5);o([0,.02,-.2],[-.04,0,.18],[.04,0,.18],0,0,0);let s=new cd;s.setAttribute(`position`,new G(i,3)),s.setAttribute(`wing`,new G(a,1)),s.computeVertexNormals();let c=new mf({color:2303531,side:2,fog:!0});c.onBeforeCompile=e=>{e.uniforms.uT=eT.uT,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uT;
attribute float wing;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        float ph = float(gl_InstanceID) * 2.17;
        // flap in bursts, glide in between
        float burst = smoothstep(-0.2, 0.4, sin(uT * 0.7 + ph));
        float beat = sin(uT * 11.0 + ph) * 0.9 * burst + 0.12;
        transformed.y += abs(wing) * beat * 0.5 * (abs(wing) > 0.75 ? 1.0 : 0.55);`)},c.customProgramCacheKey=()=>`birds`;let l=new wp(s,c,t);l.frustumCulled=!1;let u=[0,1].map(()=>({c:new H,v:new H,placed:!1})),d=Array.from({length:t},(e,t)=>({f:t%2,o:new H((r()-.5)*16,(r()-.5)*5,(r()-.5)*16),w:r()*6})),f=new U,p=new us,m=new hc,h=new H,g=new H(1.9,1.9,1.9),_=new H;return{mesh:l,update(e,t){eT.uT.value+=e;let n=eT.uT.value;t.getWorldDirection(_),_.y=0,_.normalize(),u.forEach((n,i)=>{let a=n.c.distanceTo(t.position),o=h.copy(n.c).sub(t.position).dot(_);if(!n.placed||a>320||o<-40){let e=i?1:-1;n.c.copy(t.position).addScaledVector(_,90+r()*90);let a=25+r()*50;n.c.x+=-_.z*e*a,n.c.z+=_.x*e*a,n.c.y=t.position.y+16+r()*18,n.v.set(-_.z*-e,0,_.x*-e).multiplyScalar(7+r()*4).addScaledVector(_,2),n.placed=!0}n.c.addScaledVector(n.v,e)}),d.forEach((e,t)=>{let r=u[e.f];h.copy(r.c).add(e.o),h.x+=Math.sin(n*.5+e.w)*2.5,h.y+=Math.sin(n*.8+e.w*1.7)*1.2,h.z+=Math.cos(n*.45+e.w)*2.5,m.set(Math.sin(n*.8+e.w)*.15,Math.atan2(-r.v.x,-r.v.z),Math.sin(n*.6+e.w)*.25,`YXZ`),p.setFromEuler(m),f.compose(h,p,g),l.setMatrixAt(t,f)}),l.instanceMatrix.needsUpdate=!0}}}function nT(t,n,r=4,i=9){let a=e(i^31518),o=[],s=new H(0,1,0);for(let e=0;e<70;e++){let e=new H(a()-.5,a()-.5,a()-.5).normalize().multiplyScalar(.25+a()*.2),t=new H(a()-.5,a()-.5,a()-.5).normalize().multiplyScalar(.3+a()*.22),n=t.clone().sub(e),r=n.length();o.push(new oh(.008,.012,r,3,1,!0).applyQuaternion(new us().setFromUnitVectors(s,n.normalize())).translate((e.x+t.x)/2,(e.y+t.y)/2,(e.z+t.z)/2))}let c=C6(o),l=new yg({color:0x9a7a4a,roughness:1}),u=new ol,d={},f={},p=Array.from({length:r},()=>{let e=new K(c,l);e.castShadow=!0,e.scale.setScalar(.9+a()*.8);let t=new ol;return t.add(e),u.add(t),{m:e,holder:t,s:0,lat:0,v:0,y:0,vy:0,live:!1,delay:a()*4}}),m=(e,n)=>{let r=a()<.5?-1:1;e.s=n+110+a()*120,e.lat=-r*(t.halfWidth+5+a()*8),e.v=r*(4+a()*3.5),e.y=0,e.vy=0,e.live=!0};return{group:u,update(e,r){for(let i of p){if(!i.live){i.delay-=e,i.holder.visible=!1,i.delay<=0&&m(i,r);continue}i.lat+=i.v*e,i.s+=Math.sin(i.lat*.3)*.6*e,i.vy-=9.8*e,i.y+=i.vy*e,i.y<=0&&(i.y=0,i.vy=a()<.35?1.5+a()*2.5:0);let o=.45*i.m.scale.x,s=Math.abs(i.lat)<=t.halfWidth+1?t.heightAt(i.s):n.height(i.s,i.lat);t.toWorld(i.s,i.lat,d),t.sample(i.s,f),i.holder.position.set(d.x,s+o+i.y,d.z),i.holder.rotation.y=-f.heading,i.m.rotation.z-=i.v/o*e,i.m.rotation.x+=.4*e,i.holder.visible=!0,(i.s<r-20||Math.abs(i.lat)>t.halfWidth+30)&&(i.live=!1,i.delay=1+a()*5)}}}}var rT={};function iT(e=`dot`){if(e===`disc`)return iT(`dot`);if(rT[e])return rT[e];let t=document.createElement(`canvas`);t.width=t.height=128;let n=t.getContext(`2d`);if(e===`dot`||e===`disc`){let e=n.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,`rgba(255,255,255,1)`),e.addColorStop(.12,`rgba(255,255,255,0.75)`),e.addColorStop(.35,`rgba(255,255,255,0.18)`),e.addColorStop(1,`rgba(255,255,255,0)`),n.fillStyle=e,n.fillRect(0,0,128,128)}else if(e===`pool`){let e=n.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,`rgba(255,255,255,0.85)`),e.addColorStop(.45,`rgba(255,255,255,0.32)`),e.addColorStop(1,`rgba(255,255,255,0)`),n.fillStyle=e,n.fillRect(0,0,128,128)}else if(e===`beam`){let e=n.createImageData(128,128);for(let t=0;t<128;t++){let n=1-t/127;for(let r=0;r<128;r++){let i=(r-63.5)/63.5,a=.12+n*.88,o=Math.max(0,1-(Math.abs(i)/a)**2),s=Math.sin(Math.min(1,n*1.25)*Math.PI*.5)**.6*(1-n)**1.4,c=Math.min(1,o*s*1.6),l=(t*128+r)*4;e.data[l]=e.data[l+1]=e.data[l+2]=255,e.data[l+3]=Math.round(c*255)}}n.putImageData(e,0,0)}let r=new Em(t);return r.colorSpace=ro,r.userData.shared=!0,rT[e]=r,r}var aT=new Map;function oT(e,t=1,n=`dot`,r=!0){let i=`${e}|${t}|${n}|${r}`;if(aT.has(i))return aT.get(i);let a={map:iT(n),color:new W(e).multiplyScalar(t),transparent:!0,depthWrite:!1,depthTest:r,blending:2,toneMapped:!1},o=n===`dot`?new yd(a):n===`disc`?new mf({...a,side:0}):new mf({...a,side:2,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4});return o.userData.shared=!0,aT.set(i,o),o}function sT(t,n=!1,r=!1){let i=Math.round((t===`high`?9e3:t===`medium`?5e3:2200)*(n?1.3:1)),a=new Float32Array(i*2*3),o=new Float32Array(i*2),s=e(99);for(let e=0;e<i;e++){let t=s(),n=s(),r=s();for(let i=0;i<2;i++)a.set([t,n,r],(e*2+i)*3),o[e*2+i]=i}let c=new cd;c.setAttribute(`position`,new xu(a,3)),c.setAttribute(`end`,new xu(o,1));let l=new _g({transparent:!0,depthWrite:!1,fog:!1,uniforms:{time:{value:0},cam:{value:new H},camVel:{value:new H},box:{value:new H(36,20,36)},fall:{value:n?13:11},wind:{value:new H(1.2,0,.6)},color:{value:new W(r?7174796:0xc4ccd6)},opacity:{value:r?.42:.34},flash:{value:0}},vertexShader:`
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
      }`}),u=new gm(c,l);u.frustumCulled=!1,u.renderOrder=5;let d=new H,f=!0;return{mesh:u,update(e,t,n=0){let r=l.uniforms;if(r.time.value+=e,!f&&e>0){let n=t.position.clone().sub(d).divideScalar(e);n.length()<200&&r.camVel.value.lerp(n,Math.min(1,e*8))}f=!1,d.copy(t.position),r.cam.value.copy(t.position),r.flash.value=n},dispose(){c.dispose(),l.dispose()}}}function cT(t,n){let r=n===`high`?260:n===`medium`?150:70,i=new Float32Array(r*3),a=new Float32Array(r),o=new cd;o.setAttribute(`position`,new xu(i,3)),o.setAttribute(`life`,new xu(a,1));let s=new _g({transparent:!0,depthWrite:!1,fog:!0,uniforms:mg.merge([q.fog,{scale:{value:300},color:{value:new W(0xdfe6ee)}}]),vertexShader:`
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
      }`}),c=new Cm(o,s);c.frustumCulled=!1;let l=e(7),u={},d=Array.from({length:r},()=>({t:l(),max:.18+l()*.2}));return{mesh:c,update(e,n,c){s.uniforms.scale.value=c*.9;for(let o=0;o<r;o++){let r=d[o];if(r.t-=e,r.t<=0){r.max=.18+l()*.2,r.t=r.max;let e=n-4+l()*38,a=(l()*2-1)*(t.halfWidth+1.2);t.toWorld(e,a,u),i[o*3]=u.x,i[o*3+1]=t.heightAt(e)+.04,i[o*3+2]=u.z}a[o]=Math.max(0,r.t/r.max)}o.attributes.position.needsUpdate=!0,o.attributes.life.needsUpdate=!0},dispose(){o.dispose(),s.dispose()}}}function lT(t,n,r,i=1,a=null,o=!1,s=!0){let c=new ol,l=e(i^6715),u=t.halfWidth,d=[],f=40,p=1;for(;f<n+200;){let e=o||Math.sin(f/900+i)>.2;d.push({s:f,side:p,x:p*(u+.9)}),f+=o?15+l()*3:e?34+l()*8:62+l()*26,p=e?-p:l()<.75?p:-p}let m={},h={},g=new oh(.07,.1,7.2,8).translate(0,3.6,0),_=new rh(1.7,.09,.12).translate(-.8,7.1,0),v=new rh(.62,.12,.28).translate(-1.45,7,0),y=new ig(.5,.2).rotateX(Math.PI/2).translate(-1.45,6.93,0),b=new yg({color:5922662,metalness:.6,roughness:.5}),x=s?new mf({color:new W(0xffd9a0).multiplyScalar(5),toneMapped:!1,side:2}):new yg({color:0xd8d4c8,roughness:.3,metalness:.1,side:2}),S=d.length,C=new wp(g,b,S),w=new wp(_,b,S),T=new wp(v,b,S),E=new wp(y,x,S),D=new mf({map:iT(`pool`),color:new W(0xffc887).multiplyScalar(.8),transparent:!0,depthWrite:!1,blending:2,toneMapped:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),O=[],k=[],A=[],j=(e,n)=>(Math.abs(n)<=u+.3||!a?t.heightAt(e):a.height(e,n))+.06,M=new U,N=new us,P=new hc,F=new H(1,1,1),I=new H,ee=[];d.forEach((e,n)=>{t.toWorld(e.s,e.x,m),t.sample(e.s,h);let r=t.heightAt(e.s);P.set(0,-h.heading+(e.side>0?0:Math.PI),0),N.setFromEuler(P),I.set(m.x,r,m.z),M.compose(I,N,F),C.setMatrixAt(n,M),w.setMatrixAt(n,M),T.setMatrixAt(n,M),E.setMatrixAt(n,M);let i=e.x-e.side*1.45,a=O.length/3;for(let n=0;n<=8;n++)for(let r=0;r<=8;r++){let a=(r/8-.5)*13,o=(n/8-.5)*15;t.toWorld(e.s+o,i+a,m),O.push(m.x,j(e.s+o,i+a),m.z),k.push(r/8,n/8)}for(let e=0;e<8;e++)for(let t=0;t<8;t++){let n=a+e*9+t;A.push(n,n+8+1,n+1,n+1,n+8+1,n+8+2)}t.toWorld(e.s,i,m),e.wx=m.x,e.wy=r+6.85,e.wz=m.z,ee.push(m.x,r+6.88,m.z)});let te=new cd;te.setAttribute(`position`,new G(O,3)),te.setAttribute(`uv`,new G(k,2)),te.setIndex(A);let ne=new K(te,D);for(let e of[C,w,T])e.castShadow=!s&&r===`high`,e.receiveShadow=!1;c.add(C,w,T,E);for(let e of[C,w,T,E])e.frustumCulled=!1;if(!s)return{group:c,lamps:d,update(){}};c.add(ne);let re=new cd;re.setAttribute(`position`,new G(ee,3));let L=new Cm(re,new vm({map:iT(`dot`),color:new W(0xffc887).multiplyScalar(1.6),size:4.2,sizeAttenuation:!0,transparent:!0,depthWrite:!1,blending:2,toneMapped:!1}));L.frustumCulled=!1,c.add(L);for(let e of[C,w,T,E,ne])e.frustumCulled=!1;let ie=r===`high`?4:r===`medium`?2:0,ae=[];for(let e=0;e<ie;e++){let e=new C1(0xffc887,0,26,1.6);c.add(e),ae.push(e)}let oe=0;return{group:c,lamps:d,update(e){if(ae.length){for(;oe<d.length-1&&d[oe+1].s<e-8;)oe++;for(;oe>0&&d[oe].s>e-8;)oe--;for(let e=0;e<ae.length;e++){let t=d[oe+e],n=ae[e];t?(n.position.set(t.wx,t.wy-.3,t.wz),n.intensity=60):n.intensity=0}}}}}var uT={front:new ig(1,1).rotateY(Math.PI),back:new ig(1,1)};uT.front.userData.shared=uT.back.userData.shared=!0;function dT(e,{head:t=[],tail:n=[],beam:r=null,headSize:i=.9,tailSize:a=.55,headStrength:o=2.2}){let s=[];for(let[n,r,a]of t){let t=new K(uT.front,oT(0xfff1d8,o,`disc`));t.position.set(n,r,a),t.scale.setScalar(i),e.add(t),s.push(t)}for(let[t,r,i]of n){let n=new K(uT.back,oT(0xff2a14,1.6,`disc`));n.position.set(t,r,i),n.scale.setScalar(a),e.add(n),s.push(n)}if(r){let[t,n,i,a]=r,o=new K(new ig(i,n).rotateX(-Math.PI/2).translate(0,.05,t-n/2),oT(0xfff0d0,a,`beam`)),c=o.geometry.attributes.uv;for(let e=0;e<c.count;e++)c.setY(e,1-c.getY(e));e.add(o),s.push(o)}return s}function fT(e){let t=4+Math.random()*6,n=0,r=[];return{update(i){if((n+=i)>t){n=0,t=7+Math.random()*12;let i=.6+Math.random()*.4;r=[{at:0,v:i},{at:.12,v:i*.4},{at:.22,v:i}],e&&e(i)}let a=0;for(let e of r){let t=n-e.at;t>=0&&t<.45&&(a=Math.max(a,e.v*Math.exp(-t*9)))}return a}}}function pT(t,n=1,r=!1){let i=Math.round((t===`high`?6e3:t===`medium`?3500:1600)*n),a=new Float32Array(i*3),o=e(31);for(let e=0;e<i*3;e++)a[e]=o();let s=new cd;s.setAttribute(`position`,new xu(a,3));let c=new _g({transparent:!0,depthWrite:!1,fog:!1,uniforms:{time:{value:0},cam:{value:new H},box:{value:new H(40,22,40)},wind:{value:new H(1.6*n,0,.8*n)},scale:{value:600},color:{value:new W(r?8425640:0xffffff)},opacity:{value:r?.55:.85}},vertexShader:`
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
      }`}),l=new Cm(s,c);return l.frustumCulled=!1,l.renderOrder=5,{mesh:l,update(e,t,n){c.uniforms.time.value+=e,c.uniforms.cam.value.copy(t.position),c.uniforms.scale.value=n*.9},dispose(){s.dispose(),c.dispose()}}}var mT={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},hT=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},gT=new w1(-1,1,1,-1,0,1),_T=new class extends cd{constructor(){super(),this.setAttribute(`position`,new G([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new G([0,2,0,0,2,0],2))}},vT=class{constructor(e){this._mesh=new K(_T,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,gT)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},yT=class extends hT{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof _g?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=mg.clone(e.uniforms),this.material=new _g({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new vT(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},bT=class extends hT{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},xT=class extends hT{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},ST=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new V);this._width=n.width,this._height=n.height,t=new rc(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Cr}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new yT(mT),this.copyPass.material.blending=0,this.timer=new s0}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}bT!==void 0&&(r instanceof bT?n=!0:r instanceof xT&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new V);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},CT=class extends hT{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new W}render(e,t,n){let r=e.autoClear,i,a;e.autoClear=!1,this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},wT={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new W(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`},TT=class e extends hT{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new V(256,256):new V(e.x,e.y),this.clearColor=new W(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new rc(i,a,{type:Cr,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new rc(i,a,{type:Cr,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new rc(i,a,{type:Cr,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=wT;this.highPassUniforms=mg.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new _g({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new V(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=mg.clone(mT.uniforms),this.blendMaterial=new _g({uniforms:this.copyUniforms,vertexShader:mT.vertexShader,fragmentShader:mT.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new W,this._oldClearAlpha=1,this._basic=new mf,this._fsQuad=new vT(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new V(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new _g({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new V(.5,.5)},direction:{value:new V(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new _g({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};TT.BlurDirectionX=new V(1,0),TT.BlurDirectionY=new V(0,1);var ET={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`},eE=class extends hT{constructor(){super(),this.isOutputPass=!0,this.uniforms=mg.clone(ET.uniforms),this.material=new vg({name:ET.name,uniforms:this.uniforms,vertexShader:ET.vertexShader,fragmentShader:ET.fragmentShader}),this._fsQuad=new vT(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},_s.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},tE={name:`GradeShader`,uniforms:{tDiffuse:{value:null},speed:{value:0},time:{value:0},vignette:{value:.32},contrast:{value:1.06},saturation:{value:1.08},lift:{value:new H(.01,.012,.02)},gain:{value:new H(1.02,1,.97)},flash:{value:0},sunPos:{value:new V(.5,.5)},sunVis:{value:0},sunTint:{value:new H(1,.92,.75)},aspect:{value:1.6},heat:{value:0},horizon:{value:.6}},vertexShader:`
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
    }`};function nE(e,t,n,r,i={}){if(r===`low`)return null;try{let i=e.getDrawingBufferSize(new V),a=e.extensions,o=a.has(`EXT_color_buffer_float`)||a.has(`EXT_color_buffer_half_float`),s=new rc(i.x,i.y,{type:o?Cr:gr,samples:4}),c=new ST(e,s),l=new CT(t,n);c.addPass(l);let u=null;if(o){if(u=new TT(new V(i.x,i.y),r===`high`?.32:.26,.5,.92),r!==`high`){let e=u.setSize.bind(u);u.setSize=(t,n)=>e(Math.max(64,t/2),Math.max(64,n/2)),u.setSize(i.x,i.y)}c.addPass(u)}c.addPass(new eE);let d=new yT({...tE,defines:{TAPS:r===`high`?6:3,SHAFTS:r===`high`?24:12}});c.addPass(d);let f=d.uniforms;return{composer:c,setScene(e,t){l.scene=e,l.camera=t},setGrade(e){(e={contrast:1.06,saturation:1.08,vignette:.32,lift:[.01,.012,.02],gain:[1.02,1,.97],bloom:.32,...e}).contrast!=null&&(f.contrast.value=e.contrast),e.saturation!=null&&(f.saturation.value=e.saturation),e.vignette!=null&&(f.vignette.value=e.vignette),e.lift&&f.lift.value.set(...e.lift),e.gain&&f.gain.value.set(...e.gain),e.bloom!=null&&u&&(u.strength=e.bloom*(r===`high`?1:.8))},setHeat(e,t){f.heat.value=e,f.horizon.value=t},setSun(e,t,n,r){f.sunPos.value.set(e,t),f.sunVis.value=n,r&&f.sunTint.value.set(r.r,r.g,r.b)},update(e,t,n){f.time.value=(f.time.value+e)%100,f.speed.value=t,f.flash.value=n},setSize(e,t,n){c.setPixelRatio(n),c.setSize(e,t),f.aspect.value=e/Math.max(1,t)},render(e){c.render(e)},dispose(){c.dispose(),s.dispose()}}}catch(e){return console.warn(`post-processing disabled:`,e&&e.message),null}}var rE=420;function iE(e,t){let n=t.quality,r=new S6({canvas:e,antialias:!1,powerPreference:`high-performance`,stencil:!1});r.outputColorSpace=ro,r.toneMapping=4,r.toneMappingExposure=1,r.shadowMap.enabled=n!==`low`,r.shadowMap.type=1;let i=n===`high`?2:n===`medium`?1.6:1,a=1,o=new y1(64,16/9,.1,5e3),s=null,c=null,l=null,u=null;function d(){let t=e.clientWidth||window.innerWidth,n=e.clientHeight||window.innerHeight;r.setPixelRatio(Math.min(window.devicePixelRatio||1,i)*a),r.setSize(t,n,!1),l&&l.setSize(t,n,r.getPixelRatio()),o.aspect=t/n,o.userData.baseFov=o.aspect<1?80:62,o.updateProjectionMatrix()}let f=null;function p(e){e.traverse(e=>{e.geometry&&!e.geometry.userData.shared&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(e=>{if(!e.userData.shared){for(let t of[`map`,`normalMap`,`roughnessMap`,`alphaMap`])e[t]&&!e[t].userData.shared&&e[t].dispose();e.dispose()}})}),e.userData.envRT&&e.userData.envRT.dispose()}function m(){s&&(p(s),s=null,c=null)}let h=0,g=()=>new Promise(e=>{let t=!1,n=()=>{t||(t=!0,e())};requestAnimationFrame(()=>setTimeout(n,0)),setTimeout(n,120)});function _(e,t=!1){let n=v(e);return t&&(dT(n.bike,{head:[n.headPos],tail:[[0,1.075,1]],headSize:.75,tailSize:.42}),e.isPlayer||dT(n.root,{beam:[-1,16,6,.32]})),n}function v(e){let t=e.isPlayer?0xffd23f:new W(e.color).offsetHSL(.08,0,.12).getHex();return SC({color:e.isPlayer&&e.paint!=null?e.paint:e.isPlayer||e.isCop?e.bike.color:new W(e.color).offsetHSL(0,0,-.05).getHex(),accent:e.isPlayer?e.bike.accent:0xf2f2f2,riderColor:e.isCop?1916047:e.color,helmetColor:e.isCop?0xf4f4f4:t,quality:n,isCop:!!e.isCop,number:e.id%99||1,kind:e.isCop?`sport`:e.bike&&e.bike.cls===`Einsteiger`||!e.isPlayer&&!e.human&&e.id%3==1?`naked`:e.bike&&e.bike.cls===`Superbike`?`super`:`sport`})}let y={},b={},x=e=>e.state===`ride`&&e.safeT>0&&e.safeT*7%1<.38;function S(e,t,n,r,i=0,a=0){t.toWorld(n,r,y),t.sample(n,b),e.position.set(y.x,b.y+a,y.z),e.rotation.order=`YXZ`,e.rotation.set(b.pitch,-b.heading-i,0)}function C(e,t){let n=null,r=64,i=t=>{if(t===e||t.state===`crash`)return;let i=t.s-e.s,a=t.x-e.x,o=i*i+a*a*4;o<r&&i>-6&&(r=o,n=Math.atan2(-a,Math.max(.3,i)))};for(let e of t.riders)i(e);for(let e of t.police)i(e);return n===null?null:n-(e.yaw||0)}let w=(n===`high`?26:16)**2,T=new H,E=new H,D=new H,O=new H,k=[`tv`,`heli`,`low`,`tv`,`chase`,`side`],A=new H;function j(e,t,n){let r=c.rc||(c.rc={kind:`tv`,t:0,dur:0,n:0,anchorS:0,side:1,h:2,fov:50,pos:new H,init:!1});r.t+=t;let i=n.halfWidth,a=r.kind===`tv`&&e.s>r.anchorS+10;(c.rcCut||r.t>r.dur||a)&&(c.rcCut=!1,r.n++,r.kind=k[(r.n*7+Math.floor(Math.random()*2))%k.length],r.t=0,r.dur=2.2+Math.random()*1.4,r.side=Math.random()<.5?-1:1,r.anchorS=e.s+Math.max(8,e.speed*1.1)+Math.random()*10,r.h=1.4+Math.random()*2.6,r.init=!1),n.toWorld(e.s,e.x,y);let o=n.sample(e.s,b).y+(e.air||0);if(D.set(y.x,o+.9,y.z),r.kind===`tv`){n.toWorld(r.anchorS,r.side*(i+5.5),y),A.set(y.x,n.heightAt(r.anchorS)+r.h,y.z);let e=A.distanceTo(D);r.fov+=(Math.max(14,Math.min(60,900/Math.max(6,e)))-r.fov)*Math.min(1,t*4)}else r.kind===`heli`?(n.toWorld(e.s-11,e.x+r.side*7,y),A.set(y.x,o+8,y.z),r.fov=48):r.kind===`low`?(n.toWorld(e.s+4.2,e.x+r.side*1.4,y),A.set(y.x,n.heightAt(e.s+4.2)+.42,y.z),D.y-=.25,r.fov=62):r.kind===`side`?(n.toWorld(e.s+1.5,e.x+r.side*4.2,y),A.set(y.x,o+1.1,y.z),r.fov=58):(n.toWorld(e.s-5.5,e.x*.9,y),A.set(y.x,o+2.1,y.z),n.toWorld(e.s+10,e.x,y),D.set(y.x,n.sample(e.s+10,b).y+1,y.z),r.fov=64);!r.init||r.kind===`tv`?(r.pos.copy(A),r.init=!0):r.pos.lerp(A,Math.min(1,t*8)),E.copy(r.pos)}function M(e){let{head:t,tail:n}=e.userData.lights;t.geometry.computeBoundingBox(),n.geometry.computeBoundingBox();let r=t.geometry.boundingBox,i=n.geometry.boundingBox,a=(r.min.y+r.max.y)/2,o=(i.min.y+i.max.y)/2,s=r.max.x-.14,c=i.max.x-.13;dT(e,{head:[[-s,a,r.min.z-.05],[s,a,r.min.z-.05]],headSize:.7,headStrength:1.6,beam:[r.min.z,26,9,.45]});let l=dT(e,{tail:[[-c,o,i.max.z+.05],[c,o,i.max.z+.05]],tailSize:.7});e.userData.tailGlows=l}function N(e,t,n,r){let{b:i,g:a,r:o}=c.ghost,s=a.d.length/4,l=Math.max(0,e.time*a.hz),u=Math.min(s-1,Math.floor(l)),d=Math.min(s-1,u+1),f=l-Math.floor(l),p=e=>a.d[u*4+e]+(a.d[d*4+e]-a.d[u*4+e])*f;o.s=e.countdown>0?a.d[0]:p(0),o.x=p(1),o.lean=p(2),o.speed=e.countdown>0?0:p(3);let m=u>=s-1;i.root.visible=!m&&Math.abs(o.s-n.s)<250&&!(Math.abs(o.s-n.s)<2.5&&Math.abs(o.x-n.x)<.8),i.root.visible&&(S(i.root,r,o.s,o.x,0),i.update(o,t,{}))}let P=new H;function F(e,t,n){let i=c.fx;if(i.flash=i.lightning?i.lightning.update(e):0,i.rain&&i.rain.update(e,o,i.flash),i.snow&&i.snow.update(e,o,r.domElement.height),i.splashes&&i.splashes.update(e,t.s,r.domElement.height),i.lamps&&i.lamps.update(t.s),i.spot){let e=c.bikes.get(t)||c.cops.get(t);e&&t.state!==`crash`?(e.bike.updateWorldMatrix(!0,!1),i.spot.position.copy(P.set(0,.95,-.9).applyMatrix4(e.bike.matrixWorld)),i.spot.target.position.copy(P.set(0,0,-26).applyMatrix4(e.root.matrixWorld)),i.spot.intensity=260):i.spot.intensity=0}c.sky.material.uniforms.flash.value=i.flash,c.hemi.intensity=i.theme.hemi[2]*(1+i.flash*6)}let I=16,ee=0,te=new H,ne=new W,re=new Map;return{renderer:r,camera:o,setRace:async function(e,t=()=>{}){let i=++h,a=async(e,n)=>{if(t(e,n),await g(),i!==h)throw Error(`superseded`)};f&&(p(f),f=null),m(),await a(.04,`Himmel`);let v=vw(gw(e.trackDef.theme),e.weather||`clear`),y=new hl;f=y,y.fog=new ml(v.fog,v.fogNear,v.fogFar),y.background=new W(v.fog);let b=fx(v,n),x=new mv(r),S=new hl,C=fx(v,`low`);S.add(C.mesh);let w=new K(new ah(3e3,16).rotateX(-Math.PI/2),new mf({color:v.far}));w.position.y=-20,S.add(w);let T=x.fromScene(S,.02);y.environment=T.texture,y.userData.envRT=T,y.environmentIntensity=.55,x.dispose(),y.add(b.mesh);let E=mx(v,e.trackDef.seed,n);y.add(E);let D=new s1(v.hemi[0],v.hemi[1],v.hemi[2]);y.add(D);let O=new E1(v.sun.color,v.sun.intensity);O.castShadow=n!==`low`;let k=n===`high`?2048:1024;O.shadow.mapSize.set(k,k);let A=O.shadow.camera;A.left=-38,A.right=38,A.top=38,A.bottom=-38,A.near=1,A.far=500,O.shadow.bias=-5e-4,O.shadow.normalBias=.04,y.add(O,O.target);let j=e.trackDef.seed;await a(.14,`Gelände`);let M=r7(e.track,v,j,n);await a(.26,`Asphalt`);let N=i7(e.track,v,M,r,n);y.add(N.group),await a(.5,`Bäume & Häuser`);let P=c9(e.track,v,M,e.roadside,r,n,e.finishS);if(y.add(P.group),v.night){let e=new Map;P.group.traverse(t=>{if(!t.isMesh)return;let n=t=>!t||!t.isMeshBasicMaterial||!t.map||t.toneMapped===!1?t:(e.has(t)||e.set(t,new yg({map:t.map,roughness:.35,metalness:.2,side:t.side,envMapIntensity:.2})),e.get(t));t.material=Array.isArray(t.material)?t.material.map(n):n(t.material)})}let F={skid:yw(e.track,n,!!v.wet),crowd:Ew(e.track,M,e.finishS,n,j,v.night,!!v.snow)};y.add(F.skid.mesh,F.crowd.group),v.mesas&&!v.wet&&(F.weeds=nT(e.track,M,n===`low`?2:4,j),y.add(F.weeds.group)),v.night||v.wet||v.fogDense||v.snowfall||n===`low`||(F.birds=tT(n===`high`?22:12,j),y.add(F.birds.mesh));let I={rain:null,splashes:null,lamps:null,spot:null,lightning:null,flash:0,theme:v};v.wet&&(I.rain=sT(n,e.weather===`storm`,v.night),I.splashes=cT(e.track,n),y.add(I.rain.mesh,I.splashes.mesh)),v.snowfall&&(I.snow=pT(n,v.snowfall,v.night),y.add(I.snow.mesh)),v.night?(I.lamps=lT(e.track,e.finishS,n,j,M,!!v.city),y.add(I.lamps.group),I.spot=new x1(0xfff1dc,260,110,.42,.55,1.25),y.add(I.spot,I.spot.target)):v.city&&(I.lamps=lT(e.track,e.finishS,n,j,M,!0,!1),y.add(I.lamps.group)),e.weather===`storm`&&(I.lightning=fT(e=>{u&&u(e)})),await a(.74,`Motorräder`);let ee=new Map;for(let t of e.riders)ee.set(t,_(t,v.night));let te={race:e,pickups:aE(y,e),theme:v,sky:b,mountains:E,sun:O,hemi:D,road:N,terrain:M,scenery:P,bikes:ee,cars:new Map,cops:new Map,envRT:T,camState:null,particles:oE(y,v),shake:0,fx:I,details:F};y.add(...[...ee.values()].map(e=>e.root)),await a(.84,`Shader`);try{await r.compileAsync(y,o)}catch{}if(i!==h)throw Error(`superseded`);f=null,s=y,c=te,l?l.setScene(y,o):l=nE(r,y,o,n),l&&l.setGrade(v.grade||{}),r.toneMappingExposure=v.exposure||1,d(),t(1,`Los`)},sync:function(e,t,n=`chase`,r=null){if(!c||c.race!==e)return;let i=e.track,a=r||e.player;c.player=a;let l=n===`cockpit`;for(let n of e.riders){let r=c.bikes.get(n),s=Math.abs(n.s-a.s)<rE;r.root.visible=s&&!x(n),s&&(S(r.root,i,n.s,n.x,n.state===`crash`?0:n.yaw,n.air),r.update(n,t,{cockpit:l&&n.isPlayer,look:C(n,e)}),r.setFar(n!==a&&r.root.position.distanceToSquared(o.position)>w))}let u=new Set;for(let n of e.police){u.add(n);let r=c.cops.get(n);r||(r=_(n,c.theme.night),c.cops.set(n,r),s.add(r.root)),S(r.root,i,n.s,n.x,n.state===`crash`?0:n.yaw,n.air),r.root.visible=!x(n),r.update(n,t,{look:C(n,e)}),r.setFar(r.root.position.distanceToSquared(o.position)>w)}for(let[e,t]of c.cops)u.has(e)||(s.remove(t.root),t.dispose(),c.cops.delete(e));if(e.traffic){let n=new Set;for(let r of e.traffic.cars){n.add(r.id);let e=c.cars.get(r.id);if(e||(e=mw(r.kind,r.color),c.theme.night&&M(e),c.cars.set(r.id,e),s.add(e)),S(e,i,r.s,r.x,r.yaw??(r.dir<0?Math.PI:0)),e.visible=Math.abs(r.s-a.s)<620,e.visible){let n=r.braking||r.brakeT>0;if(e.userData.update(t,r.speed,n),e.userData.tailGlows)for(let t of e.userData.tailGlows)t.scale.setScalar(n?1.25:.7)}}for(let[e,t]of c.cars)n.has(e)||(s.remove(t),c.cars.delete(e))}let d=Math.min(1,a.speed/75)*12;o.fov+=((o.userData.baseFov||62)+(l?6:0)+d-o.fov)*Math.min(1,t*3),o.near=l?.05:.1,o.updateProjectionMatrix();let f=c.camState||(c.camState={x:a.x,s:a.s,y:0,roll:0,air:0});if(f.x+=(a.x-f.x)*Math.min(1,t*(l?20:5)),f.air+=((a.air||0)*(l?1:.55)-f.air)*Math.min(1,t*(l?25:9)),f.roll+=((l?-a.lean*.55:-a.lean*.04)-f.roll)*Math.min(1,t*6),n===`replay`)j(a,t,i);else if(l&&a.state!==`crash`)i.toWorld(a.s-.2,f.x,y),i.sample(a.s,b),E.set(y.x,b.y+1.55+f.air,y.z),i.toWorld(a.s+30,f.x*.9+a.vx*1.2,y),D.set(y.x,i.sample(a.s+30,b).y+1,y.z);else{let e=4.7+Math.min(1.2,a.speed/50);i.toWorld(a.s-e,f.x*.88,y);let t=i.sample(a.s-e,b).y,n=i.sample(a.s,b).y;E.set(y.x,Math.max(t,n)+1.95+f.air,y.z),i.toWorld(a.s+10,f.x*.95,y),D.set(y.x,i.sample(a.s+10,b).y+1,y.z)}if(n===`replay`)o.position.copy(E),o.up.set(0,1,0),o.lookAt(D),o.fov=c.rc.fov,o.updateProjectionMatrix();else{c.shake=Math.max(0,c.shake-t*2.5);let e=c.shake*.25+(a.offroad?.04*Math.min(1,a.speed/20):0);e>0&&E.add(O.set((Math.random()-.5)*e,(Math.random()-.5)*e,(Math.random()-.5)*e)),o.position.copy(E),o.up.set(0,1,0),o.lookAt(D),o.rotateZ(f.roll)}c.sky.mesh.position.copy(o.position),c.sky.material.uniforms.time.value+=t,c.mountains.position.set(o.position.x,c.terrain.minY-5,o.position.z),c.road.ground.position.x=o.position.x,c.road.ground.position.z=o.position.z,c.road.water&&(c.road.water.position.x=o.position.x,c.road.water.position.z=o.position.z),c.road.update(t,o.position),c.scenery.update(a.s),u7.value+=t,i.toWorld(a.s+12,a.x,y);let p=i.sample(a.s,b).y;c.sun.target.position.set(y.x,p,y.z),c.sun.position.set(y.x+c.sky.sunDir.x*200,p+c.sky.sunDir.y*200,y.z+c.sky.sunDir.z*200),c.particles.update(t,e,i,o),c.pickups.update(t,a,i),function(e){let t=pw(),n=Math.floor(e*5)%2==0;t.barA.color.setScalar(n?4:.25),t.barB.color.setScalar(n?.25:4)}(performance.now()/1e3),F(t,a,i),c.ghost&&N(e,t,a,i),c.details.skid.update(e,a.s),c.details.crowd.update(t,a.s),c.details.birds&&c.details.birds.update(t,o),c.details.weeds&&c.details.weeds.update(t,a.s)},render:function(e=1/60){if(s){if(l){let t=c.player;l.update(e,t?Math.max(0,(t.speed-30)/45):0,t&&t.hitFlash>0?t.hitFlash*1.2:0);let n=c.theme;if(n&&c.sky&&n.sunDisk>0&&!n.night&&!n.fogDense){te.copy(c.sky.sunDir).multiplyScalar(1e3).add(o.position).project(o);let e=Math.max(Math.abs(te.x),Math.abs(te.y)),t=te.z<1?(1-Math.min(1,Math.max(0,(e-1)/.35)))*Math.min(1,n.sunDisk)*(n.wet?.3:1):0;l.setSun(te.x*.5+.5,te.y*.5+.5,t,ne.set(n.sun.color))}else l.setSun(.5,.5,0);n&&n.mesas&&!n.night&&!n.wet&&!n.fogDense?(o.getWorldDirection(te),te.y=0,te.normalize().multiplyScalar(2e3).add(o.position).project(o),l.setHeat(.9,te.y*.5+.5)):l.setHeat(0,.5),l.render(e)}else r.render(s,o);I+=(e*1e3-I)*.05,(ee+=e)>1.5&&!t.fixedRes&&(ee=0,I>22&&a>.55?(a=Math.max(.55,a-.1),d()):I<15&&a<1&&(a=Math.min(1,a+.05),d()))}},resize:d,quality:n,bikeThumb:function(e,t,n=`sport`){let i=e+`:`+t+`:`+n;if(re.has(i))return re.get(i);let a=new hl,o=SC({color:e,accent:t,riderColor:2236962,helmetColor:2236962,quality:`high`,number:0,kind:n});o.update({speed:.5,lean:0,wobble:0,punchT:0,punchSide:0,state:`ride`,hitFlash:0},1/60,{}),o.rider.visible=!1,o.root.rotation.y=-1.95,a.add(o.root),a.add(new s1(0xcfe0ff,3156e3,1.4));let s=new E1(0xfff2e0,3.2);s.position.set(3,4,3),a.add(s);let c=new E1(0x9fc4ff,2.4);c.position.set(-3,2,-4),a.add(c);let l=new K(new ah(1.5,32).rotateX(-Math.PI/2),new mf({color:0,transparent:!0,opacity:.45}));l.scale.set(1.1,1,.5),l.position.y=.002,a.add(l);let u=new y1(22,2.8,.1,50);u.position.set(0,1,4.7),u.lookAt(0,.66,0);let d=new rc(840,300,{samples:4,type:gr}),f=r.getRenderTarget(),p=r.getClearColor(new W),m=r.getClearAlpha(),h=``;try{r.setRenderTarget(d),r.setClearColor(0,0),r.clear(),r.render(a,u);let e=new Uint8Array(1008e3);r.readRenderTargetPixels(d,0,0,840,300,e);let t=document.createElement(`canvas`);t.width=840,t.height=300;let n=t.getContext(`2d`),i=n.createImageData(840,300),o=new Uint8Array(256);for(let e=0;e<256;e++){let t=e/255,n=t*1.15/(1+t*.35);o[e]=Math.round(255*Math.min(1,n<=.0031308?n*12.92:1.055*n**(1/2.4)-.055))}for(let t=0;t<300;t++){let n=(299-t)*420*8,r=t*420*8;for(let t=0;t<3360;t+=4){let a=e[n+t+3];i.data[r+t]=o[e[n+t]],i.data[r+t+1]=o[e[n+t+1]],i.data[r+t+2]=o[e[n+t+2]],i.data[r+t+3]=a}}n.putImageData(i,0,0),h=t.toDataURL(`image/png`)}catch{h=``}return r.setRenderTarget(f),r.setClearColor(p,m),d.dispose(),o.dispose(),l.geometry.dispose(),l.material.dispose(),re.set(i,h),h},get scene(){return s},get perf(){return{frameAvg:I,resScale:a}},set onLightning(e){u=e},setGhost(e){if(!c)return;let t=SC({color:0x9fd8ff,accent:0xffffff,riderColor:0x9fd8ff,helmetColor:0xffffff,quality:`low`,number:0});t.root.traverse(e=>{if(!e.isMesh)return;let t=(Array.isArray(e.material)?e.material:[e.material]).map(e=>{let t=e.clone();return t.userData={},t.onBeforeCompile=e.onBeforeCompile,t.customProgramCacheKey=e.customProgramCacheKey,t.transparent=!0,t.opacity=.32,t.depthWrite=!1,t.emissive&&(t.emissive.set(3837183),t.emissiveIntensity=.6),t});e.material=Array.isArray(e.material)?t:t[0],e.castShadow=!1,e.renderOrder=3}),s.add(t.root),c.ghost={b:t,g:e,r:{state:`ride`,speed:0,lean:0,yaw:0,punchT:0,kickT:0,weapon:null,boost:!1,hitFlash:0,wobble:0}}},project(t){if(!c)return null;let n=c.bikes.get(t)||c.cops.get(t);if(!n||!n.root.visible)return null;T.set(0,2.15,0),n.root.localToWorld(T);let r=T.distanceTo(o.position);return T.project(o),T.z>1||Math.abs(T.x)>1.1||Math.abs(T.y)>1.1||r>90?null:{x:(T.x*.5+.5)*e.clientWidth,y:(-T.y*.5+.5)*e.clientHeight,scale:14/Math.max(6,r)}},shake(e){c&&(c.shake=Math.max(c.shake,e))},replayCut(){c&&(c.rcCut=!0)},replayEnd(){c&&(c.rc=null,c.camState=null)},puff(e,t,n){c&&c.particles.emit(e,t.track,n)},dispose(){m(),l&&(l.dispose(),l=null)}}}function aE(e,t){let n=_C(),r=new yg({vertexColors:!0,roughness:.45,metalness:.4,emissive:3351040,emissiveIntensity:.6}),i=new oh(.13,.13,.42,18),a=new oh(.06,.08,.08,12).translate(0,.25,0),o=new yg({color:1994751,roughness:.25,metalness:.6,emissive:670362,emissiveIntensity:.8}),s=new yg({color:0xdddddd,roughness:.3,metalness:.9}),c=new ag(.42,.62,32).rotateX(-Math.PI/2),l=e=>new mf({color:new W(e).multiplyScalar(1.15),transparent:!0,opacity:.6,blending:2,depthWrite:!1,toneMapped:!1}),u=l(0xffb020),d=l(3186943),f={},p={},m=t.pickups.map(l=>{let m=new ol,h=new ol;if(l.kind===`nitro`)h.add(new K(i,o),new K(a,s)),h.position.y=.75;else{let e=new K(n[l.kind],r);e.rotation.z=.5,e.position.y=.35,h.add(e),h.position.y=.95}h.traverse(e=>{e.isMesh&&(e.castShadow=!0)});let g=new K(c,l.kind===`nitro`?d:u);return g.position.y=.04,m.add(h,g),t.track.toWorld(l.s,l.x,f),t.track.sample(l.s,p),m.position.set(f.x,t.track.heightAt(l.s),f.z),m.rotation.y=-p.heading,e.add(m),{pk:l,g:m,spin:h,ring:g}}),h=0;return{update(e,t){h+=e;for(let e of m){let n=Math.abs(e.pk.s-t.s)<380;e.g.visible=n&&e.pk.takenT<=0,e.g.visible&&(e.spin.rotation.y=h*2.2+e.pk.i,e.spin.position.y+=(.85+Math.sin(h*2.5+e.pk.i)*.08+(e.pk.kind===`nitro`?-.1:.1)-e.spin.position.y)*.2,e.ring.scale.setScalar(1+Math.sin(h*4+e.pk.i)*.08))}}}}function oE(e,t={}){let n=document.createElement(`canvas`);n.width=n.height=64;let r=n.getContext(`2d`),i=r.createRadialGradient(32,32,2,32,32,30);i.addColorStop(0,`rgba(255,255,255,0.9)`),i.addColorStop(1,`rgba(255,255,255,0)`),r.fillStyle=i,r.fillRect(0,0,64,64);let a=new Em(n),o=[];for(let n=0;n<(t.wet?170:90);n++){let t=new sf(new yd({map:a,transparent:!0,depthWrite:!1,opacity:0}));t.visible=!1,e.add(t),o.push({m:t,life:0,max:1,vx:0,vy:0,vz:0,grow:1})}let s=0,c={};function l(e,n,r,i,a,c,l,u,d,f,p=!1,m=.7){let h=o[s=(s+1)%o.length];h.m.position.set(e,n,r),h.m.material.color.set(i),p?h.m.material.color.multiplyScalar(3):t.night&&h.m.material.color.multiplyScalar(.3),h.m.material.blending=p?2:1,h.m.material.toneMapped=!p,h.m.scale.setScalar(a),h.m.visible=!0,Object.assign(h,{life:c,max:c,vx:l,vy:u,vz:d,grow:f,size:a,alpha:m})}let u=0,d=t.night?4871266:0xc9d1da,f=t.night?5919044:0xc8b496;return{emit(e,n,r){n.toWorld(r.s,r.x,c);let i=n.sample(r.s).y;if(e===`crash`)for(let e=0;e<12;e++)l(c.x+(Math.random()-.5),i+.4,c.z+(Math.random()-.5),0xb8aa98,1.2,1.4,(Math.random()-.5)*3,1+Math.random()*1.5,(Math.random()-.5)*3,2.2);if(e===`crash`)for(let e=0;e<10;e++)l(c.x,i+.4,c.z,0xffb040,.18,.45,(Math.random()-.5)*9,Math.random()*4,(Math.random()-.5)*9,.1,!0);if(e===`spark`)for(let e=0;e<10;e++)l(c.x,i+.6,c.z,0xffb040,.16,.35,(Math.random()-.5)*7,Math.random()*3.5,(Math.random()-.5)*7,.1,!0);if(e===`land`)for(let e=0;e<8;e++)l(c.x+(Math.random()-.5)*.5,i+.15,c.z+(Math.random()-.5)*.5,t.wet?d:0xc4c0b8,.5,.5,(Math.random()-.5)*3,.5+Math.random(),(Math.random()-.5)*3,2.2,!1,.4);if(e===`hit`)for(let e=0;e<6;e++)l(c.x,i+1.3,c.z,0xfff0d0,.3,.22,(Math.random()-.5)*5,Math.random()*2.5,(Math.random()-.5)*5,1.2,!0)},update(e,n,r,i){if((u+=e)>.05){u=0;let e=n.player;if(t.wet&&n.traffic){for(let t of n.traffic.cars)if(!(t.parked||t.speed<10||Math.abs(t.s-e.s)>90))for(let e of[-.75,.75]){r.toWorld(t.s-t.dir*2.1,t.x+e,c);let n=r.sample(t.s).y;l(c.x,n+.3,c.z,d,.7,.5,(Math.random()-.5)*1.6,1,(Math.random()-.5)*1.6,2.4,!1,.3)}}for(let i of n.riders)if(!(Math.abs(i.s-e.s)>120)){if(i.state===`crash`){if(i.speed>5&&!i.offroad&&!t.wet&&Math.random()<.8){r.toWorld(i.s,i.x,c);let e=r.sample(i.s).y;for(let t=0;t<3;t++)l(c.x,e+.15,c.z,0xffa040,.11,.3+Math.random()*.2,(Math.random()-.5)*4,.6+Math.random()*2.2,(Math.random()-.5)*4,.05,!0)}}else if(!(i.state!==`ride`||i.air>.12)){if(!i.offroad&&!t.wet&&Math.abs(i.lean)>.6&&i.speed>20&&Math.random()<.55){r.toWorld(i.s-.05,i.x+Math.sign(i.lean)*.62,c);let e=r.sample(i.s).y;for(let t=0;t<2;t++)l(c.x,e+.04,c.z,0xffb050,.07,.18+Math.random()*.15,(Math.random()-.5)*2.5,.4+Math.random()*1.2,(Math.random()-.5)*2.5,.05,!0)}if(i.slide>.25&&!i.offroad&&!t.wet){r.toWorld(i.s-.7,i.x,c);let e=r.sample(i.s).y;l(c.x,e+.2,c.z,0xd8d8d8,.45,.6,(Math.random()-.5)*1.4,.7,(Math.random()-.5)*1.4,2.6,!1,.2+.25*i.slide)}if(i.offroad&&i.speed>5){r.toWorld(i.s-.8,i.x,c);let e=r.sample(i.s).y;l(c.x,e+.3,c.z,t.wet?7168338:f,.9,.9,(Math.random()-.5)*1.5,.8,(Math.random()-.5)*1.5,2.5)}else if(t.wet&&i.speed>12){let e=Math.min(1,(i.speed-12)/40);r.toWorld(i.s-1,i.x+(Math.random()-.5)*.2,c);let t=r.sample(i.s).y;Math.random()<.6&&l(c.x,t+.2,c.z,d,.35+e*.35,.45,Math.random()-.5,.6+e*1.2,Math.random()-.5,2.4,!1,.28)}}}}for(let t of o){if(t.life<=0){t.m.visible&&(t.m.visible=!1);continue}t.life-=e;let n=t.life/t.max;t.m.position.x+=t.vx*e,t.m.position.y+=t.vy*e,t.m.position.z+=t.vz*e,t.grow<.5&&(t.vy-=9.8*e),t.m.scale.setScalar(t.size*(1+(1-n)*t.grow)),t.m.material.opacity=n*t.alpha}}}}var sE=(e,t,n,r)=>{let i=t-e,a=r*n;return Math.abs(i)<=a?t:e+Math.sign(i)*a};function cE(e,{autoGas:t=!1}={}){let n=0,r=0,i=0,a=0,o=0,s=!1;for(let t of e)n=Math.max(n,t.throttle||0),r=Math.max(r,t.brake||0),Math.abs(t.steer||0)>Math.abs(i)&&(i=t.steer),t.punch&&(a=t.punch),t.kick&&(o=t.kick),t.nitro&&(s=!0);return t&&(n=r>.05?0:1),{throttle:n,brake:r,steer:i,punch:a,kick:o,nitro:s}}var lE=`button:not([disabled]), [data-action]:not([disabled]):not([data-action=""])`;function uE(e,t,n,r){let i=e.x+e.w/2,a=e.y+e.h/2,o=-1,s=1/0;return t.forEach((e,t)=>{let c=e.x+e.w/2-i,l=e.y+e.h/2-a,u=c*n+l*r;if(u<=4)return;let d=u+Math.abs(c*r-l*n)*2.2;d<s&&(s=d,o=t)}),o}var dE={falke:{harm:[1,.55,.3,.2,.1],sub:.45,lump:0,roar:.35,lo:42,hi:190,cut:.9},viper:{harm:[1,.7,.5,.25,.15,.1],sub:.35,lump:0,roar:.4,lo:48,hi:230,cut:1},nomad:{harm:[1,.5,.65,.35,.3,.2,.12],sub:.3,lump:0,roar:.45,lo:55,hi:290,cut:1.15},blitz:{harm:[1,.45,.25,.6,.2,.3],sub:.7,lump:.55,roar:.5,lo:34,hi:170,cut:.85},titan:{harm:[1,.6,.7,.5,.4,.3,.25,.15],sub:.35,lump:0,roar:.55,lo:60,hi:330,cut:1.3},phantom:{harm:[1,.75,.6,.55,.45,.35,.3,.2,.12],sub:.3,lump:0,roar:.6,lo:66,hi:370,cut:1.45}},fE=e=>dE[e&&e.id]||dE.falke,pE=e=>e.toLocaleString(`de-DE`)+` €`,mE=e=>Math.round(e*3.6),hE=e=>String(e).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),gE=e=>`#`+e.toString(16).padStart(6,`0`),_E=20,vE=Object.keys(w),yE=[`ride`,`crash`,`finished`],bE=[`s`,`x`,`yaw`,`lean`,`speed`,`vx`,`punchT`,`punchSide`,`kickT`,`kickSide`,`hitFlash`,`wobble`,`crashT`,`crashSpeed`,`crashSide`,`brake`,`health`,`air`,`safeT`,`slide`],xE=new Set([`s`,`x`,`yaw`,`lean`,`speed`,`vx`,`punchT`,`kickT`,`hitFlash`,`wobble`,`crashT`,`brake`,`health`,`air`,`safeT`,`slide`]),SE=class{constructor(e){this.race=e,this.frames=[],this.events=[],this.next=0,this.carInfo=new Map,this.copIds=new Set}capture(){let e=this.race;if(e.countdown>0)return;for(let t of e.events)t.type===`hit`&&(t.knockedOut||t.target.isPlayer||t.attacker.isPlayer)?this.events.push({t:e.time,type:t.knockedOut?`ko`:`hit`,a:t.attacker.id,b:t.target.id,kick:!!t.kick,weapon:t.weapon||null,player:t.target.isPlayer||t.attacker.isPlayer}):t.type===`crash`?this.events.push({t:e.time,type:`crash`,b:t.rider.id,cause:t.cause,player:!!t.rider.isPlayer}):t.type===`finish`&&t.rider.isPlayer&&this.events.push({t:e.time,type:`finish`,b:t.rider.id,player:!0,place:t.place});if(e.time<this.next)return;this.next=e.time+1/_E;let t=e.riders.map(e=>this.packRider(e)),n=e.police.map(e=>(this.copIds.add(e.id),{id:e.id,d:this.packRider(e)})),r=[];if(e.traffic)for(let t of e.traffic.cars)this.carInfo.has(t.id)||this.carInfo.set(t.id,{kind:t.kind,color:t.color,dir:t.dir,len:t.len,width:t.width,parked:!!t.parked}),r.push(t.id,t.s,t.x,t.speed,t.yaw??(t.dir<0?Math.PI:0),t.braking||t.brakeT>0?1:0);this.frames.push({t:e.time,riders:t,cops:n,cars:Float32Array.from(r)})}packRider(e){let t=new Float32Array(bE.length+4);for(let n=0;n<bE.length;n++)t[n]=e[bE[n]]||0;return t[bE.length]=Math.max(0,yE.indexOf(e.state)),t[bE.length+1]=e.weapon?vE.indexOf(e.weapon)+1:0,t[bE.length+2]=+!!e.boost|(e.offroad?2:0)|(e.finished?4:0),t[bE.length+3]=e.nitro||0,t}get duration(){return this.frames.length?this.frames[this.frames.length-1].t-this.frames[0].t:0}clips(e=6){let t=this.events.filter(e=>e.type===`ko`||e.type===`crash`||e.type===`hit`&&e.player),n=e=>(e.type===`ko`?3:e.type===`crash`?2:1)+(e.player?3:0),r=[...t].sort((e,t)=>n(t)-n(e)).slice(0,e).sort((e,t)=>e.t-t.t),i=this.frames.length?this.frames[0].t:0,a=this.frames.length?this.frames[this.frames.length-1].t:0,o=[];for(let e of r){let t={t0:Math.max(i,e.t-2.4),t1:Math.min(a,e.t+2.2),slow:[e.t-.35,e.t+1.3],focus:e.b,event:e},n=o[o.length-1];n&&t.t0<n.t1?n.t1=Math.max(n.t1,t.t1):o.push(t)}let s=this.events.find(e=>e.type===`finish`);return s&&o.push({t0:Math.max(i,s.t-5),t1:Math.min(a,s.t+1.8),slow:[s.t-.6,s.t+.6],focus:s.b,event:s}),!o.length&&a-i>1&&o.push({t0:Math.max(i,a-12),t1:a,slow:null,focus:this.race.player.id,event:null}),o}frameAt(e){let t=this.frames,n=0,r=t.length-1;if(r<0)return-1;if(e<=t[0].t)return 0;if(e>=t[r].t)return r;for(;r-n>1;){let i=n+r>>1;t[i].t<=e?n=i:r=i}return n}apply(e,t){let n=this.race,r=this.frameAt(e);if(r<0)return;let i=this.frames[r],a=this.frames[Math.min(this.frames.length-1,r+1)],o=a.t>i.t?Math.max(0,Math.min(1,(e-i.t)/(a.t-i.t))):0;n.riders.forEach((e,t)=>this.unpack(e,i.riders[t],a.riders[t],o));let s=[];for(let e of i.cops){let r=t.cops.get(e.id);r||(r={id:e.id,isCop:!0,name:`Polizei`,color:1916047,bike:n.riders[0].bike},t.cops.set(e.id,r));let i=a.cops.find(t=>t.id===e.id);this.unpack(r,e.d,i?i.d:e.d,o),s.push(r)}if(n.police=s,n.traffic){let e=[],r=new Map;for(let e=0;e<a.cars.length;e+=6)r.set(a.cars[e],e);for(let n=0;n<i.cars.length;n+=6){let s=i.cars[n],c=t.cars.get(s);c||(c={id:s,...this.carInfo.get(s)},t.cars.set(s,c));let l=r.get(s),u=e=>l==null?i.cars[n+e]:i.cars[n+e]+(a.cars[l+e]-i.cars[n+e])*o;c.s=u(1),c.x=u(2),c.speed=u(3),c.yaw=i.cars[n+4],c.braking=i.cars[n+5]>0,c.brakeT=0,e.push(c)}n.traffic.cars=e}}unpack(e,t,n,r){for(let i=0;i<bE.length;i++){let a=bE[i];e[a]=xE.has(a)?t[i]+(n[i]-t[i])*r:t[i]}let i=bE.length;e.state=yE[t[i]]||`ride`,e.weapon=t[i+1]?vE[t[i+1]-1]:null,e.boost=!!(t[i+2]&1),e.offroad=!!(t[i+2]&2),e.nitro=t[i+3]}},CE=class{constructor(e){this.rec=e,this.race=e.race,this.clips=e.clips(),this.i=0,this.t=this.clips.length?this.clips[0].t0:0,this.proxies={cops:new Map,cars:new Map},this.rate=1,this.clipT=0,this.fired=new Set,this.saved={police:this.race.police,cars:this.race.traffic?this.race.traffic.cars:null,riders:this.race.riders.map(e=>({...e}))},this.done=!this.clips.length,this.done||this.rec.apply(this.t,this.proxies)}get clip(){return this.clips[this.i]||null}get focus(){let e=this.clip;return e&&this.race.byId(e.focus)||this.race.player}step(e){if(this.done)return!1;let t=this.clip,n=t.slow&&this.t>=t.slow[0]&&this.t<=t.slow[1];this.rate+=((n?.28:1)-this.rate)*Math.min(1,e*6);let r=this.t;return this.t+=e*this.rate,this.clipT+=e,this.happened=this.rec.events.filter(e=>e.t>r&&e.t<=this.t),this.t>=t.t1?this.nextClip():(this.rec.apply(this.t,this.proxies),!0)}nextClip(){return this.i++,this.clipT=0,this.i>=this.clips.length?(this.done=!0,!1):(this.t=this.clips[this.i].t0,this.rate=1,this.rec.apply(this.t,this.proxies),!0)}restore(){let e=this.race;e.police=this.saved.police,e.traffic&&(e.traffic.cars=this.saved.cars),e.riders.forEach((e,t)=>Object.assign(e,this.saved.riders[t]))}},wE=[0xf5f5f5,0xffd23f,3524312,0xff6fb5,0x9be15d,0xff8a3d],TE=[`👊 Komm her!`,`😂`,`🔥 Zu langsam!`,`👋 Bis gleich!`],EE=[`Zu langsam!`,`Bleib liegen!`,`Das war meins!`,`Aus dem Weg!`,`Schon müde?`,`Nächstes Mal!`];function eD(e,t,n){let r=e.humans.find(e=>e.id===0),a=new rn(o(e.trackId),{level:e.level,seed:e.seed,bike:i(r.bikeId),bikeDamage:0,playerName:r.name,traffic:e.traffic!==!1,police:e.police!==!1,weather:e.weather||`clear`});for(let t of e.humans)a.makeHuman(t.id,{name:t.name,bike:i(t.bikeId),color:wE[t.id%wE.length]});a.setLocal(t),a.net=n,a.online=!0;for(let e of a.riders)e!==a.player&&(n===`client`||e.human)&&a.setPuppet(e);return a}var tD=`ABCDEFGHJKMNPQRSTUVWXYZ23456789`;function nD(e=Math.random,t=4){let n=``;for(let r=0;r<t;r++)n+=tD[Math.floor(e()*31)];return n}function rD(e){return String(e||``).toUpperCase().replace(/[^A-Z0-9]/g,``).slice(0,4)}var iD=e=>`roadrage-v1-`+e.toLowerCase(),aD=`modulepreload`,oD=function(e,t){return new URL(e,t).href},sD={},cD={},lD=function(e){return e.pathname.endsWith(`.css`)},uD=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},dD=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=oD(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=lD(i);return uD(sD,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?cD[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:aD,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete cD[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(cD[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},fD=1/60,pD=(()=>{try{return window.localStorage}catch{return null}})(),mD=new URLSearchParams(location.search),hD=function(e=globalThis){let t=e.navigator||{},n=t.userAgent||``,r=t.maxTouchPoints||0,i=typeof e.matchMedia==`function`&&e.matchMedia(`(pointer: coarse)`).matches,a=/Macintosh/.test(n)&&r>1,o=/iPhone|iPad|iPod/.test(n)||a,s=/Android/.test(n),c=r>0||i||`ontouchstart`in(e.window||{}),l=o||s||/Mobi/.test(n)||c&&i,u=Math.min(e.innerWidth||0,e.innerHeight||0),d=t.hardwareConcurrency||4,f=`high`;return l&&(f=d>=8&&u>=700?`high`:`medium`),d<=2&&(f=`low`),{touch:c,mobile:l,ios:o,android:s,quality:f}}();document.documentElement.classList.toggle(`touch`,hD.touch),document.documentElement.classList.toggle(`ios`,hD.ios);var X=function(e){try{let t=e&&e.getItem(an);if(!t)return sn();let n=JSON.parse(t);if(!cn(n))return sn();let r=sn();return{...r,...n,stats:{...r.stats,...n.stats},settings:{...r.settings,...n.settings},tune:{...r.tune,...n.tune}}}catch{return sn()}}(pD);X.settings.autoGas===void 0&&(X.settings.autoGas=!0);var gD=()=>function(e,t){try{e&&e.setItem(an,JSON.stringify(t))}catch{}}(pD,X),_D=document.getElementById(`gl`),vD=document.getElementById(`ui`);function yD(){let e=mD.get(`quality`)||X.settings.quality;if(e&&e!==`auto`)return e;let t=[`low`,`medium`,`high`];return t[Math.max(0,t.indexOf(hD.quality)-(X.settings.autoDrop||0))]}var bD=yD();hD.fixedRes=mD.has(`fixedres`);var xD=iE(_D,{...hD,quality:bD}),SD=function(e,t,n){let r=new Set,i={throttle:0,brake:0,steer:0,punch:0},a={throttle:0,brake:0,steer:0,punch:0},o={throttle:0,brake:0,steer:0,punch:0},s={steer:0,enabled:!1,zero:null},c=[],l=!1,u={KeyC:`camera`,KeyP:`pause`,Escape:`pause`,KeyM:`mute`,KeyT:`emote1`,KeyG:`emote2`,KeyB:`emote3`,KeyH:`emote4`};window.addEventListener(`keydown`,e=>{(!e.target||e.target.tagName!==`INPUT`&&e.target.tagName!==`TEXTAREA`)&&([`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`Space`,`ShiftLeft`,`ShiftRight`].includes(e.code)&&e.preventDefault(),!e.repeat&&u[e.code]&&c.push(u[e.code]),r.add(e.code))}),window.addEventListener(`keyup`,e=>r.delete(e.code)),window.addEventListener(`blur`,()=>r.clear());let d=document.createElement(`div`);d.className=`touch-ui`,d.innerHTML=`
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
    </div>`,t.appendChild(d);let f=d.querySelector(`.tc-steer`),p=d.querySelector(`.tc-knob`),m=new Map,h={punchL:0,punchR:0,kickL:0,kickR:0,nitro:0,brake:0,gas:0},g=d.querySelector(`.tc-nitro-fill`);function _(e){let t=f.getBoundingClientRect();a.steer=function(e,t){let n=(e-(t.left+t.width/2))/(t.width*.36);return Math.abs(n)<.06?0:Math.max(-1,Math.min(1,n))}(e.clientX,t),p.style.transform=`translateX(${a.steer*t.width*.36}px)`}function v(e){let t=m.get(e.pointerId);t&&(m.delete(e.pointerId),t===`steer`?(a.steer=0,p.style.transform=``):(h[t]=Math.max(0,h[t]-1),h[t]||d.querySelector(`[data-c="${t}"]`).classList.remove(`down`)))}d.addEventListener(`pointerdown`,function(e){let t=e.target.closest(`[data-c]`);if(!t)return;e.preventDefault();let n=t.dataset.c;m.set(e.pointerId,n);try{t.setPointerCapture(e.pointerId)}catch{}n===`steer`?_(e):(h[n]++,t.classList.add(`down`)),n!==`gas`&&n!==`brake`&&x(n===`nitro`?25:12)},{passive:!1}),d.addEventListener(`pointermove`,function(e){m.get(e.pointerId)===`steer`&&(e.preventDefault(),_(e))},{passive:!1}),d.addEventListener(`pointerup`,v),d.addEventListener(`pointercancel`,v),d.addEventListener(`contextmenu`,e=>e.preventDefault()),window.addEventListener(`touchstart`,()=>{b&&(b=!1,l&&e.touch&&d.classList.add(`active`))},{passive:!0}),window.addEventListener(`deviceorientation`,function(e){if(!s.enabled)return;let t=Math.abs(window.orientation??(screen.orientation?.angle||0))===90||window.innerWidth>window.innerHeight,n=screen.orientation?.angle??window.orientation??0,r=t?(e.beta||0)*(n===-90||n===270?-1:1):e.gamma||0;s.zero===null&&(s.zero=r),s.steer=Math.max(-1,Math.min(1,(r-s.zero)/22))});let y=[],b=!1;function x(t,r=.6){if(n().vibration===!1)return;navigator.vibrate&&e.touch&&navigator.vibrate(t);let i=navigator.getGamepads?navigator.getGamepads():[];for(let e of i){let n=e&&e.vibrationActuator;n&&n.playEffect&&n.playEffect(`dual-rumble`,{duration:t*2,strongMagnitude:r,weakMagnitude:r*.6}).catch(()=>{})}}function S(){o.throttle=o.brake=o.steer=0,o.punch=0,o.kick=0,o.nitro=!1;let e=navigator.getGamepads?navigator.getGamepads():[];for(let t of e){if(!t)continue;let e=e=>t.buttons[e]?t.buttons[e].value||+!!t.buttons[e].pressed:0,n=t.axes[0]||0;o.steer=Math.abs(n)>.15?n:e(15)-e(14),o.throttle=Math.max(e(7),e(0),e(12)),o.brake=Math.max(e(6),e(13)),e(2)&&(o.punch=-1),e(1)&&(o.punch=1),e(4)&&(o.kick=-1),e(5)&&(o.kick=1),o.nitro=e(3)>.5||e(10)>.5||e(11)>.5;let r=t.buttons.map(e=>e.pressed);r[9]&&!y[9]&&c.push(`pause`),r[8]&&!y[8]&&c.push(`camera`),!b&&(t.buttons.some(e=>e.pressed)||Math.abs(n)>.3)&&(b=!0,d.classList.remove(`active`)),y=r;break}}return{state:function(t){let c=+!!r.has(`KeyA`),u=+!!r.has(`KeyD`);i.steer=sE(i.steer,u-c,t,u-c===0?9:5),i.throttle=r.has(`KeyW`)||r.has(`Space`)?1:0,i.brake=+!!r.has(`KeyS`),i.punch=r.has(`ArrowLeft`)||r.has(`KeyQ`)?-1:r.has(`ArrowRight`)||r.has(`KeyE`)?1:0,i.kick=r.has(`KeyZ`)||r.has(`KeyY`)||r.has(`ArrowUp`)?-1:r.has(`KeyX`)||r.has(`ArrowDown`)?1:0,i.nitro=r.has(`ShiftLeft`)||r.has(`ShiftRight`)||r.has(`KeyN`),a.throttle=+!!h.gas,a.brake=+!!h.brake,a.punch=h.punchL?-1:+!!h.punchR,a.kick=h.kickL?-1:+!!h.kickR,a.nitro=h.nitro>0,S();let d=[i,a,o];s.enabled&&d.push({steer:s.steer});let f=cE(d,{autoGas:e.touch&&n().autoGas&&!r.size});return l?f:{throttle:0,brake:0,steer:0,punch:0}},actions:()=>c.splice(0),setEnabled(t){if(l=t,d.classList.toggle(`active`,t&&e.touch&&!b),!t){m.clear();for(let e in h)h[e]=0;a.steer=0,p.style.transform=``}},enableTilt:async function(e){if(s.enabled=!1,s.zero=null,s.steer=0,!e)return!0;try{return typeof DeviceOrientationEvent<`u`&&typeof DeviceOrientationEvent.requestPermission==`function`&&await DeviceOrientationEvent.requestPermission()!==`granted`?!1:(s.enabled=!0,!0)}catch{return!1}},recalibrate(){s.zero=null},setLayout(e){d.dataset.layout=e},buzz:x,setNitro(e,t){g.style.transform=`scaleY(${e})`,d.classList.toggle(`boosting`,!!t)},get padActive(){return b}}}(hD,vD,()=>X.settings),Z=function(){let e=null,t=null,n=null,r=null,i=null,a=!1,o=!0,s=null,c=[],l=null,u=null,d=null,f=null,p=null,m=null,h=null,g=new Map;function _(){if(e)return;let m=window.AudioContext||window.webkitAudioContext;if(!m)return;e=new m,t=e.createGain(),t.gain.value=a?0:.8;let g=e.createDynamicsCompressor();g.threshold.value=-14,g.ratio.value=4,g.attack.value=.004,g.release.value=.2,t.connect(g).connect(e.destination),n=e.createGain(),n.connect(t),r=e.createGain(),r.gain.value=o?.42:0,r.connect(t),h=e.createBuffer(1,e.sampleRate*2,e.sampleRate);let _=h.getChannelData(0);for(let e=0;e<_.length;e++)_[e]=Math.random()*2-1;let v=Math.floor(e.sampleRate*1.8),b=e.createBuffer(2,v,e.sampleRate);for(let e=0;e<2;e++){let t=b.getChannelData(e);for(let e=0;e<v;e++)t[e]=(Math.random()*2-1)*(1-e/v)**3.2}let x=e.createConvolver();x.buffer=b,i=e.createGain(),i.gain.value=.35,i.connect(x).connect(t),s=y(dE.falke),c=[y(dE.viper,!0),y(dE.nomad,!0)],l=S(`bandpass`,700,0,.6),u=S(`highpass`,3500,0,.5),d=S(`bandpass`,2600,0,9),f=S(`lowpass`,160,0,.8),p=S(`highpass`,1200,0,.4),O&&F(O)}function v(t){let n=t.join(`,`);if(!g.has(n)){let r=new Float32Array(t.length+1),i=new Float32Array(t.length+1);t.forEach((e,t)=>{i[t+1]=e}),g.set(n,e.createPeriodicWave(r,i))}return g.get(n)}function y(t,r=!1){let i=e.createGain();i.gain.value=0;let a=e.createStereoPanner?e.createStereoPanner():null,o=e.createBiquadFilter();o.type=`lowpass`,o.Q.value=1.4;let s=e.createWaveShaper(),c=new Float32Array(512);for(let e=0;e<512;e++){let t=e/511*2-1;c[e]=Math.tanh(t*2.4)}s.curve=c;let l=e.createGain();l.gain.value=1;let u=e.createOscillator();u.setPeriodicWave(v(t.harm));let d=e.createOscillator();d.type=`sawtooth`;let f=e.createGain();f.gain.value=.55;let p=e.createGain();p.gain.value=t.sub*.5;let m=e.createOscillator();m.type=`sine`;let g=e.createGain();g.gain.value=t.lump*.5,m.connect(g).connect(l.gain);let _=e.createBufferSource();_.buffer=h,_.loop=!0;let y=e.createBiquadFilter();y.type=`bandpass`,y.Q.value=1.2;let b=e.createGain();return b.gain.value=0,_.connect(y).connect(b).connect(s),u.connect(f).connect(l),d.connect(p).connect(l),l.connect(s),s.connect(o),a?o.connect(a).connect(i):o.connect(i),i.connect(n),[u,d,m].forEach(e=>e.start()),_.start(0,Math.random()*1.5),{out:i,filter:o,o1:u,o2:d,lfo:m,lfoG:g,g2:p,ng:b,nf:y,pan:a,ch:t,panned:r,cutT:0}}function b(e,t){e.ch!==t&&(e.ch=t,e.o1.setPeriodicWave(v(t.harm)),e.lfoG.gain.value=t.lump*.5,e.g2.gain.value=t.sub*.5)}function x(t,n,r,i,a=1){let o=e.currentTime,s=t.ch,c=(s.lo+n*(s.hi-s.lo))*a;t.o1.frequency.setTargetAtTime(c,o,.03),t.o2.frequency.setTargetAtTime(c*.5,o,.03),t.lfo.frequency.setTargetAtTime(c*.5,o,.03),t.nf.frequency.setTargetAtTime(c*3.2,o,.05),t.ng.gain.setTargetAtTime(s.roar*(.15+r*.6)*(.4+n),o,.06),t.filter.frequency.setTargetAtTime((300+n*1800*s.cut+r*900)*(t.panned?.8:1),o,.05),t.out.gain.setTargetAtTime(i,o,.06)}function S(t,r,i,a=.7){let o=e.createBufferSource();o.buffer=h,o.loop=!0;let s=e.createBiquadFilter();s.type=t,s.frequency.value=r,s.Q.value=a;let c=e.createGain();return c.gain.value=i,o.connect(s).connect(c).connect(n),o.start(0,Math.random()*1.5),{g:c,f:s}}function C({dur:t=.2,freq:r=1e3,type:a=`lowpass`,vol:o=.5,q:s=1,sweep:c=0,delay:l=0,attack:u=0,wet:d=0}){let f=e.currentTime+l,p=e.createBufferSource();p.buffer=h;let m=e.createBiquadFilter();m.type=a,m.frequency.setValueAtTime(r,f),m.Q.value=s,c&&m.frequency.exponentialRampToValueAtTime(Math.max(30,r*c),f+t);let g=e.createGain();if(u?(g.gain.setValueAtTime(1e-4,f),g.gain.exponentialRampToValueAtTime(o,f+u)):g.gain.setValueAtTime(o,f),g.gain.exponentialRampToValueAtTime(.001,f+t),p.connect(m).connect(g).connect(n),d){let t=e.createGain();t.gain.value=d,g.connect(t).connect(i)}p.start(f,Math.random()),p.stop(f+t+.05)}function w({freq:t=440,dur:r=.15,type:a=`sine`,vol:o=.3,slide:s=0,delay:c=0,attack:l=.005,wet:u=0}){let d=e.currentTime+c,f=e.createOscillator();f.type=a,f.frequency.setValueAtTime(t,d),s&&f.frequency.exponentialRampToValueAtTime(Math.max(20,t*s),d+r);let p=e.createGain();if(p.gain.setValueAtTime(1e-4,d),p.gain.exponentialRampToValueAtTime(o,d+l),p.gain.exponentialRampToValueAtTime(1e-4,d+r),f.connect(p).connect(n),f.start(d),f.stop(d+r+.05),u){let t=e.createGain();t.gain.value=u,p.connect(t).connect(i)}}function T(e,t,n,r=[1,2.76,5.4,8.93]){r.forEach((r,i)=>w({freq:e*r,dur:n*(1-i*.15),type:`sine`,vol:t/(1+i*.7),wet:.25}))}let E={swing:()=>C({dur:.13,freq:2400,type:`bandpass`,vol:.13,q:1.5,sweep:.4}),hit:()=>{C({dur:.1,freq:1100,vol:.6}),w({freq:150,dur:.14,type:`triangle`,vol:.55,slide:.45})},hitHeavy:()=>{C({dur:.18,freq:600,vol:.9}),w({freq:90,dur:.22,type:`square`,vol:.4,slide:.5})},knockout:()=>{w({freq:523,dur:.12,type:`square`,vol:.1}),w({freq:784,dur:.22,type:`square`,vol:.1,delay:.1}),w({freq:60,dur:.5,type:`sine`,vol:.6,slide:.5,wet:.3})},crash:()=>{C({dur:1,freq:3200,vol:.75,sweep:.1,wet:.3}),w({freq:70,dur:.45,type:`sine`,vol:.85,slide:.4}),C({dur:.6,freq:420,vol:.6,delay:.22}),C({dur:.9,freq:5200,type:`bandpass`,q:4,vol:.22,delay:.1,sweep:.6}),T(310,.18,.5)},scrape:()=>{C({dur:.3,freq:5e3,type:`bandpass`,vol:.25,q:3}),T(880,.04,.2)},bump:()=>{w({freq:110,dur:.1,type:`triangle`,vol:.3,slide:.6}),C({dur:.08,freq:700,vol:.25})},horn:()=>{w({freq:370,dur:.5,type:`square`,vol:.11}),w({freq:466,dur:.5,type:`square`,vol:.09})},count:()=>w({freq:620,dur:.2,type:`square`,vol:.16,wet:.2}),go:()=>{w({freq:930,dur:.5,type:`square`,vol:.18,wet:.25}),w({freq:1240,dur:.5,type:`square`,vol:.06})},finish:()=>[523,659,784,1046].forEach((e,t)=>w({freq:e,dur:.3,type:`square`,vol:.1,delay:t*.11,wet:.3})),busted:()=>[392,330,262].forEach((e,t)=>w({freq:e,dur:.32,type:`sawtooth`,vol:.11,delay:t*.18})),click:()=>w({freq:1400,dur:.04,type:`square`,vol:.05}),kick:()=>{C({dur:.14,freq:420,vol:.8}),w({freq:75,dur:.2,type:`sine`,vol:.75,slide:.5})},kickSwing:()=>C({dur:.16,freq:1400,type:`bandpass`,vol:.12,q:1.2,sweep:.5}),pickup:()=>[660,990,1320].forEach((e,t)=>w({freq:e,dur:.1,type:`triangle`,vol:.12,delay:t*.05,wet:.2})),nitro:()=>{C({dur:.8,freq:600,type:`bandpass`,vol:.42,q:.8,sweep:4}),w({freq:120,dur:.55,type:`sawtooth`,vol:.15,slide:2.2})},roadblock:()=>[880,660,880,660].forEach((e,t)=>w({freq:e,dur:.12,type:`square`,vol:.08,delay:t*.13})),nearMiss:()=>{C({dur:.45,freq:2600,type:`bandpass`,vol:.5,q:.9,sweep:.22}),[880,1175].forEach((e,t)=>w({freq:e,dur:.09,type:`triangle`,vol:.11,delay:.12+t*.06}))},land:()=>{w({freq:85,dur:.18,type:`sine`,vol:.6,slide:.5}),C({dur:.14,freq:900,vol:.35})},ram:()=>{w({freq:95,dur:.22,type:`triangle`,vol:.5,slide:.5}),C({dur:.18,freq:1100,vol:.5}),T(420,.08,.2)},arrest:()=>[740,988,740].forEach((e,t)=>w({freq:e,dur:.12,type:`square`,vol:.09,delay:t*.13})),emote:()=>w({freq:1200,dur:.08,type:`sine`,vol:.12,slide:1.4}),cash:()=>[1318,1760].forEach((e,t)=>w({freq:e,dur:.14,type:`square`,vol:.07,delay:t*.07,wet:.2})),shiftUp:()=>C({dur:.06,freq:1800,type:`bandpass`,vol:.12,q:2}),pop:()=>{C({dur:.05,freq:900+Math.random()*600,vol:.3+Math.random()*.2}),w({freq:90,dur:.05,type:`square`,vol:.12})}},D={none:()=>{C({dur:.08,freq:1300,vol:.55}),w({freq:160,dur:.12,type:`triangle`,vol:.55,slide:.45})},club:()=>{C({dur:.07,freq:1800,type:`bandpass`,q:3,vol:.7}),w({freq:210,dur:.13,type:`triangle`,vol:.5,slide:.6})},baton:()=>{C({dur:.06,freq:2200,type:`bandpass`,q:4,vol:.6}),w({freq:240,dur:.1,type:`square`,vol:.25,slide:.6})},bat:()=>{C({dur:.05,freq:3800,type:`highpass`,vol:.55}),C({dur:.16,freq:700,vol:.8}),w({freq:120,dur:.2,type:`sine`,vol:.7,slide:.5})},pipe:()=>{C({dur:.08,freq:900,vol:.7}),T(430,.22,.6,[1,2.43,4.1,6.7]),w({freq:95,dur:.18,type:`sine`,vol:.6,slide:.5})},crowbar:()=>{C({dur:.08,freq:1100,vol:.7}),T(610,.18,.45,[1,2.9,5.1,7.6]),w({freq:100,dur:.16,type:`sine`,vol:.55,slide:.5})},chain:()=>{C({dur:.1,freq:1500,vol:.5});for(let e=0;e<6;e++)w({freq:2200+Math.random()*2600,dur:.07+Math.random()*.08,type:`triangle`,vol:.07,delay:e*.025+Math.random()*.02});w({freq:140,dur:.14,type:`triangle`,vol:.45,slide:.5})}},O=null,k=null,A=e=>440*2**((e-69)/12);function j(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}let M=[[0,8,3,10],[0,5,8,7],[0,10,8,10],[0,3,10,5],[0,8,5,7],[0,0,8,10]],N=[0,2,3,5,7,8,10];function P(e,t){let n=j(t),r=e===`race`;return{kind:e,root:40+Math.floor(n()*7),prog:M[Math.floor(n()*M.length)],arp:Array.from({length:16},()=>[0,3,7,12,7,3,10,15][Math.floor(n()*8)]),lead:Array.from({length:32},(e,t)=>n()<(t%4==0?.8:.35)?N[Math.floor(n()*7)]+(n()<.3?12:0):null),bass:Array.from({length:16},(e,t)=>t%2==0?0:n()<.3?12:n()<.3?7:null),kick:r?[1,0,0,0,1,0,0,0,1,0,0,0,1,0,+(n()<.5),0]:[1,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0],bpm:r?128+Math.floor(n()*16):90+Math.floor(n()*10),level:r?.5:.85}}function F(t,n=Math.floor(Math.random()*1e9)){if(O=t,!e||(I(),!t))return;let a=P(t,n),o=t===`race`,s=e.createGain();s.gain.value=0,s.connect(r),s.gain.setTargetAtTime(a.level,e.currentTime,.8);let c={song:a,out:s,step:0,next:e.currentTime+.12,timer:null},l=60/a.bpm/4,u=(t,n,r,a,o,c=2400,l=0)=>{let u=e.createOscillator();u.type=a,u.frequency.value=t;let d=e.createOscillator();d.type=a,d.frequency.value=t,d.detune.value=9;let f=e.createBiquadFilter();f.type=`lowpass`,f.Q.value=3,f.frequency.setValueAtTime(c,n),f.frequency.exponentialRampToValueAtTime(Math.max(200,c*.35),n+r);let p=e.createGain();if(p.gain.setValueAtTime(1e-4,n),p.gain.exponentialRampToValueAtTime(o,n+.01),p.gain.exponentialRampToValueAtTime(1e-4,n+r),u.connect(f),d.connect(f),f.connect(p).connect(s),l){let t=e.createGain();t.gain.value=l,p.connect(t).connect(i)}u.start(n),d.start(n),u.stop(n+r+.05),d.stop(n+r+.05)},d=(t,n)=>{if(n===`kick`){let n=e.createOscillator();n.type=`sine`,n.frequency.setValueAtTime(150,t),n.frequency.exponentialRampToValueAtTime(42,t+.12);let r=e.createGain();r.gain.setValueAtTime(.9,t),r.gain.exponentialRampToValueAtTime(.001,t+.3),n.connect(r).connect(s),n.start(t),n.stop(t+.32);return}let r=n===`hat`,a=e.createBufferSource();a.buffer=h;let o=e.createBiquadFilter();o.type=r?`highpass`:`bandpass`,o.frequency.value=r?7500:1800,o.Q.value=r?.7:.9;let c=e.createGain(),l=r?.04:.18;if(c.gain.setValueAtTime(r?.14:.45,t),c.gain.exponentialRampToValueAtTime(.001,t+l),a.connect(o).connect(c).connect(s),!r){let n=e.createGain();n.gain.value=.3,c.connect(n).connect(i);let r=e.createOscillator();r.type=`triangle`,r.frequency.value=190;let a=e.createGain();a.gain.setValueAtTime(.25,t),a.gain.exponentialRampToValueAtTime(.001,t+.1),r.connect(a).connect(s),r.start(t),r.stop(t+.12)}a.start(t,Math.random()),a.stop(t+l+.02)},f=()=>{if(e.state!==`running`)c.next=e.currentTime+.1;else for(;c.next<e.currentTime+.15;){let e=c.next,t=c.step%16,n=Math.floor(c.step/16),r=a.prog[n%4],i=a.root+r;(o||n%2==1)&&(a.kick[t]&&d(e,`kick`),o&&(t===4||t===12)&&d(e,`snare`),(o?t%2==0:t%4==2)&&d(e,`hat`),o&&n%8==7&&t>=12&&d(e,`snare`));let s=a.bass[t];if(s!==null&&(o||t%4==0)&&u(A(i+s),e,l*(o?.9:3.5),`sawtooth`,o?.16:.1,o?900:500),t===0)for(let t of[12,15,19])u(A(i+t),e,l*16,o?`sawtooth`:`triangle`,o?.025:.05,o?1600:1200,.4);if((!o||n%4>=2)&&t%(o?1:2)==0&&u(A(i+24+a.arp[t]),e,l*.9,`square`,o?.03:.035,3200,.3),o&&n%8>=4){let i=a.lead[n%2*16+t];i!==null&&t%2==0&&u(A(a.root+24+r+i),e,l*1.8,`sawtooth`,.05,2600,.35)}c.step++,c.next+=l}};f(),c.timer=setInterval(f,40),k=c}function I(){if(!k)return;let t=k;k=null,clearInterval(t.timer),t.out.gain.setTargetAtTime(0,e.currentTime,.3),setTimeout(()=>t.out.disconnect(),1500)}let ee=1,te=0,ne=0,re=[];return{unlock(){_(),e&&e.state!==`running`&&e.resume()},update(t,n,r=null){if(!e||!t)return;let i=e.currentTime,a=r||t.player;b(s,fE(a.bike));let o=a.state===`crash`,m=t.countdown>0?.12+a.throttle*.55:a.rpm;a.gear!==ee&&t.countdown<=0&&!o&&(a.gear>ee?(s.cutT=.09,E.shiftUp()):s.cutT=-.12,ee=a.gear);let h=o?.04:.17+a.throttle*.11;s.cutT>0?(s.cutT-=n,h*=.35,m*=.94):s.cutT<0&&(s.cutT+=n,m=Math.min(1,m+.12)),x(s,m,o?0:a.throttle,h,a.boost?1.05:1),te-=n,!o&&a.throttle<.1&&a.rpm>.6&&te<=0&&Math.random()<n*6&&(E.pop(),te=.08+Math.random()*.25),re.length=0;for(let e of t.riders)e!==a&&e.state!==`crash`&&re.push(e);for(let e of t.police)re.push(e);let g=e=>Math.hypot(e.s-a.s,(e.x-a.x)*1.5);re.sort((e,t)=>g(e)-g(t));for(let e=0;e<c.length;e++){let t=c[e],n=re[e],r=n?g(n):999;if(!n||r>70){t.out.gain.setTargetAtTime(0,i,.15);continue}b(t,fE(n.bike));let o=(n.speed-a.speed)*-Math.sign(n.s-a.s||1),s=Math.max(.85,Math.min(1.15,1+o/340*3));x(t,n.rpm||.5,n.throttle??.5,.11*(1-r/70)**1.6,s),t.pan&&t.pan.pan.setTargetAtTime(Math.max(-.9,Math.min(.9,(n.x-a.x)/4)),i,.1)}let _=a.speed/70;l.g.gain.setTargetAtTime(Math.min(.14,_*_*.14),i,.1),l.f.frequency.setTargetAtTime(400+a.speed*18,i,.1),u.g.gain.setTargetAtTime(Math.min(.05,Math.max(0,_-.5)*.1),i,.2);let v=o||a.offroad||a.air>.12?0:a.brake>.75&&a.speed>14||Math.abs(a.vx)>4.5?1:Math.min(1.4,a.slide*1.6);d.g.gain.setTargetAtTime(v*(ne?.02:.07),i,.05),d.f.frequency.setTargetAtTime(2300+Math.sin(i*23)*300,i,.02),f.g.gain.setTargetAtTime(a.offroad&&a.speed>3?.25*Math.min(1,a.speed/25):o&&a.speed>3?.18:0,i,.08),p.g.gain.setTargetAtTime(ne*(.07+_*.03),i,.4),k&&k.out.gain.setTargetAtTime(k.song.level*(o?.6:1),i,.5)},silenceEngines(){if(!e)return;let t=e.currentTime;[s,...c].forEach(e=>e&&e.out.gain.setTargetAtTime(0,t,.05)),[l,u,d,f,p].forEach(e=>e&&e.g.gain.setTargetAtTime(0,t,.05)),this.siren(!1),ee=1},sfx(t){e&&E[t]&&!a&&E[t]()},hit(t,{kick:n=!1,ko:r=!1}={}){e&&!a&&(n?E.kick():(D[t||`none`]||D.none)(),r&&E.knockout())},weather(t){ne=t&&t.wet?1:0,e&&p&&p.g.gain.setTargetAtTime(ne*.07,e.currentTime,.5)},thunder(t=1){if(!e||a)return;let n=.4+(1-t)*1.6;C({dur:.25,freq:2600,vol:.35*t,delay:n,wet:.5});for(let e=0;e<4;e++)C({dur:1.2+Math.random()*1.2,freq:90+Math.random()*120,vol:.55*t,delay:n+.1+e*(.25+Math.random()*.4),attack:.08,wet:.6})},music(e,t){(t!==void 0||e!==(k?k.song.kind:O))&&F(e,t)},setMusic(t){o=t,r&&r.gain.setTargetAtTime(t?.42:0,e.currentTime,.2)},siren(t){if(e){if(t&&!m){let t=e.createOscillator();t.type=`sine`;let r=e.createOscillator();r.type=`triangle`;let a=e.createOscillator();a.frequency.value=1.6;let o=e.createGain();o.gain.value=260,a.connect(o),o.connect(t.frequency),o.connect(r.frequency),t.frequency.value=900,r.frequency.value=905;let s=e.createGain();s.gain.value=.06,t.connect(s),r.connect(s),s.connect(n);let c=e.createGain();c.gain.value=.2,s.connect(c).connect(i),t.start(),r.start(),a.start(),m={o:t,o2:r,lfo:a,g:s}}else if(!t&&m){m.g.gain.setTargetAtTime(0,e.currentTime,.1);let t=m;m=null,setTimeout(()=>{try{t.o.stop(),t.o2.stop(),t.lfo.stop()}catch{}},400)}}},mute(n){a=n,t&&t.gain.setTargetAtTime(n?0:.8,e.currentTime,.05)},get muted(){return a},suspend(){e&&e.suspend()},resume(){e&&e.resume()}}}(),CD=function(e,t){let n=document.createElement(`div`);n.className=`hud`+(t.touch?` hud-touch`:``),n.innerHTML=`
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
    </div>`,e.appendChild(n);let r=document.createElement(`div`);r.style.cssText=`position:absolute;inset:0;pointer-events:none;overflow:hidden`,e.appendChild(r);let i=[],a=document.createElement(`div`);a.className=`aim-mark`;let o=0;r.appendChild(a);let s=e=>n.querySelector(e),c=s(`.hud-place b`),l=s(`.hud-place span`),u=s(`.hud-time`),d=s(`.hud-dist`),f=s(`.hud-track`),p=s(`.hud-msg`),m=s(`.hud-cop`),h=s(`.hud-weapon`),g=s(`.hud-draft`),_=s(`.hud-curve`),v=s(`.hud-curve b`),y=s(`.hud-curve span`),b=s(`.hud-arrest`),x=s(`.hud-arrest i`),S=s(`.hud-arrest label`),C=0,w=0,T=s(`.nos`),O=s(`.bar.nitro`),k=s(`.hp`),A=s(`.dmg`),j=s(`.rhp`),M=s(`.rival-name`),N=s(`.bar.rival`),P=s(`.hud-gauges`),F=P.getContext(`2d`),I=[],ee=0,te=0;function ne(e){for(;I.length<e;){let e=document.createElement(`i`);f.appendChild(e),I.push(e)}}function re(){let e=P.clientWidth,t=P.clientHeight,n=Math.min(2,window.devicePixelRatio||1);P.width=Math.round(e*n),P.height=Math.round(t*n),F.setTransform(n,0,0,n,0,0)}function L(e,t,n,r,i,a,o,s,c){let l=F.createRadialGradient(e,t-n*.3,n*.1,e,t,n);l.addColorStop(0,`#fbfbf7`),l.addColorStop(1,`#d9dad3`),F.fillStyle=`#16181d`,F.beginPath(),F.arc(e,t,n+4,0,Math.PI*2),F.fill(),F.fillStyle=l,F.beginPath(),F.arc(e,t,n,0,Math.PI*2),F.fill();let u=Math.PI*.75,d=Math.PI*2.25;o&&(F.strokeStyle=`#e0352b`,F.lineWidth=n*.12,F.beginPath(),F.arc(e,t,n*.86,u+(d-u)*o,d),F.stroke()),F.strokeStyle=`#111`,F.fillStyle=`#111`;let f=a.length-1;for(let r=0;r<=f*2;r++){let i=u+(d-u)*(r/(f*2)),o=r%2==0;F.lineWidth=o?2:1,F.beginPath(),F.moveTo(e+Math.cos(i)*n*(o?.74:.8),t+Math.sin(i)*n*(o?.74:.8)),F.lineTo(e+Math.cos(i)*n*.92,t+Math.sin(i)*n*.92),F.stroke(),o&&(F.font=`700 ${Math.round(n*.17)}px system-ui, sans-serif`,F.textAlign=`center`,F.textBaseline=`middle`,F.fillText(a[r/2],e+Math.cos(i)*n*.57,t+Math.sin(i)*n*.57))}F.font=`600 ${Math.round(n*.13)}px system-ui, sans-serif`,F.fillStyle=`#555`,F.fillText(s,e,t+n*.62);let p=Math.max(0,Math.min(1,r/i)),m=u+(d-u)*p;F.strokeStyle=`#d0231b`,F.lineWidth=n*.05,F.lineCap=`round`,F.beginPath(),F.moveTo(e-Math.cos(m)*n*.12,t-Math.sin(m)*n*.12),F.lineTo(e+Math.cos(m)*n*.84,t+Math.sin(m)*n*.84),F.stroke(),F.fillStyle=`#16181d`,F.beginPath(),F.arc(e,t,n*.09,0,Math.PI*2),F.fill(),c&&(F.fillStyle=`#111`,F.font=`800 ${Math.round(n*.24)}px system-ui, sans-serif`,F.fillText(c,e,t+n*.34))}function ie(e){let t=P.clientWidth,n=P.clientHeight;(P.width===0||Math.abs(P.width/Math.min(2,devicePixelRatio||1)-t)>1)&&re(),F.clearRect(0,0,t,n);let r=e.player;F.fillStyle=`rgba(16,18,24,0.88)`,F.beginPath(),F.moveTo(0,n),F.quadraticCurveTo(t*.04,n*.18,t*.5,n*.06),F.quadraticCurveTo(t*.96,n*.18,t,n),F.closePath(),F.fill();let i=Math.min(n*.42,t*.19),a=r.speed*3.6,o=Math.ceil((r.bike.topSpeed*3.6+20)/40)*40,s=[];for(let e=0;e<=8;e++)s.push(Math.round(o/8*e));L(t*.3,n*.6,i,a,o,s.filter((e,t)=>t%2==0),0,`km/h`,String(Math.round(a))),L(t*.7,n*.6,i,r.rpm*13,14,[`0`,`2`,`4`,`6`,`8`,`10`,`12`,`14`],.78,`x1000/min`),F.fillStyle=`#0b0c10`,F.fillRect(t*.5-i*.32,n*.38,i*.64,i*.62),F.strokeStyle=`#ffd23f`,F.lineWidth=2,F.strokeRect(t*.5-i*.32,n*.38,i*.64,i*.62),F.fillStyle=`#ffd23f`,F.font=`800 ${Math.round(i*.46)}px ui-monospace, monospace`,F.textAlign=`center`,F.textBaseline=`middle`,F.fillText(r.state===`crash`?`–`:String(r.gear),t*.5,n*.38+i*.33);for(let e=0;e<5;e++){let a=r.rpm>.55+e*.09;F.fillStyle=a?e<3?`#38d16a`:`#ff3b2f`:`#2a2d35`,F.beginPath(),F.arc(t*.5+(e-2)*i*.16,n*.27,i*.05,0,Math.PI*2),F.fill()}}let ae=e=>`${Math.floor(e/60)}:${(e%60).toFixed(1).padStart(4,`0`)}`;return{el:n,show(e){n.classList.toggle(`on`,e),e&&re()},message(e,t=``,n=1.6){p.textContent=e,p.className=`hud-msg show `+t,ee=n},update(e,t){let n=e.player,r=e.standings();c.textContent=String(r.indexOf(n)+1),l.textContent=`/`+e.riders.length,u.textContent=ae(e.time);let i=Math.max(0,e.finishS-n.s);d.textContent=i>999?(i/1e3).toFixed(1).replace(`.`,`,`)+` km`:Math.round(i)+` m`,ne(e.riders.length),e.riders.forEach((t,n)=>{let r=I[n];r.style.left=(Math.min(1,t.s/e.finishS)*100).toFixed(2)+`%`,r.className=t.isPlayer?`me`:t.state===`crash`?`down`:``}),k.style.width=Math.max(0,n.health/n.maxHealth*100)+`%`,k.classList.toggle(`low`,n.health<30);let a=Math.max(0,100-n.bikeDamage);A.style.width=a+`%`,A.classList.toggle(`low`,a<30),T.style.width=Math.round((n.nitro||0)*100)+`%`,O.classList.toggle(`boost`,!!n.boost),O.classList.toggle(`full`,(n.nitro||0)>.98);let o=null,s=25;for(let t of[...e.riders,...e.police]){if(t===n||t.state===`crash`)continue;let e=Math.abs(t.s-n.s)+Math.abs(t.x-n.x)*.5;e<s&&(s=e,o=t)}N.classList.toggle(`on`,!!o),o&&(M.textContent=(o.nemesis?`⚔ `:``)+o.name+(o.weapon?` `+(D[o.weapon]||``):``),j.style.width=Math.max(0,o.health/o.maxHealth*100)+`%`),m.classList.toggle(`on`,!!e.sirenOn),h.textContent=n.weapon?(D[n.weapon]||``)+` `+E[n.weapon]:``,h.classList.toggle(`on`,!!n.weapon),g.classList.toggle(`on`,n.draft>.35&&n.state===`ride`);let f=n.state===`ride`&&!n.finished?function(e,t){let n=Se(e,t,10);return e.speed>n.speed?{speed:n.corner,dir:n.dir,dist:n.dist}:null}(n,e.track):null;if(C=f?.35:n.state===`ride`?C-t:0,f&&(f.dir!==w&&(w=f.dir,v.textContent=w<0?`«««`:`»»»`),y.textContent=Math.round(f.speed*.36)*10+` km/h`),_.classList.toggle(`on`,C>0),_.classList.toggle(`slide`,n.slide>.25),b.classList.toggle(`on`,e.arrest>0&&!e.result),e.arrest>0){x.style.width=Math.round(e.arrest*100)+`%`;let t=n.state===`crash`?`🚨 POLIZEI KOMMT – GLEICH VOLLGAS!`:`🚨 VERHAFTUNG – GIB GAS!`;S.textContent!==t&&(S.textContent=t)}ee>0&&(ee-=t)<=0&&p.classList.remove(`show`),(te-=t)<=0&&(te=.025,ie(e))},resize:re,bubble(e,t,n=2.2){let a=i.find(t=>t.rider===e);a&&(a.el.remove(),i.splice(i.indexOf(a),1));let o=document.createElement(`div`);o.className=`bubble`,o.textContent=t,r.appendChild(o),i.push({rider:e,el:o,t:n})},updateAim(e,t){let n=e&&t(e.rider);a.classList.toggle(`on`,!!n),n&&(e.side!==o&&(o=e.side,a.textContent=o<0?`←👊`:`👊→`),a.style.transform=`translate(${n.x}px, ${n.y}px) translate(-50%, -100%) scale(${Math.max(.7,Math.min(1.2,n.scale))})`)},updateBubbles(e,t){for(let n=i.length-1;n>=0;n--){let r=i[n];r.t-=e;let a=t(r.rider);r.t<=0?(r.el.remove(),i.splice(n,1)):a?(r.el.style.opacity=r.t<.3?String(r.t/.3):`1`,r.el.style.transform=`translate(${a.x}px, ${a.y}px) translate(-50%, -100%) scale(${Math.max(.6,Math.min(1.1,a.scale))})`):r.el.style.opacity=`0`}}}}(vD,hD),wD=function(e,t){let n=document.createElement(`div`);n.className=`menus`,e.appendChild(n);let o={};n.addEventListener(`click`,e=>{let t=e.target.closest(`[data-action]`);if(!t||t.disabled)return;let n=o[t.dataset.action];n&&n(t.dataset.arg,t)});function c(e,r={},i=``){o=r,n.className=`menus on `+i,n.innerHTML=e;let a=n.querySelector(`.btn.primary`);a&&!t.touch&&a.focus({preventScroll:!0})}let l=e=>{let t=i(e.bikeId),n=100-Math.round(e.bikeDamage);return`<div class="status">
      <div><small>Level</small><b>${e.level}<span>/5</span></b></div>
      <div><small>Konto</small><b class="money">${pE(e.money)}</b></div>
      <div><small>Motorrad</small><b>${hE(t.name)}</b></div>
      <div><small>Zustand</small><b class="${n<40?`warn`:``}">${n}%</b></div>
    </div>`};function u(e,t){return[[`random`,`🎲`,`Zufall`],...h.map(e=>[e,m[e].icon,m[e].name])].map(([n,r,i])=>`<button class="chip ${n===e?`on`:``}" data-action="${t?`weather`:``}" data-arg="${n}" ${t?``:`disabled`}>${r} ${hE(i)}</button>`).join(``)}let d=e=>`${Math.floor(e/60)}:${(e%60).toFixed(1).padStart(4,`0`)}`;function f(e){let t=e.tune||{},n=Object.entries(gn).map(([n,r])=>{let i=t[n]||0,a=vn(e,n),o=[0,1,2].map(e=>`<i class="${e<i?`on`:``}"></i>`).join(``);return`<div class="tune-row"><div><b>${r.name}</b><small>${r.desc}</small></div><span class="dots">${o}</span>
        ${a==null?`<span class="badge ok">Max</span>`:`<button class="btn small ${e.money>=a?`primary`:``}" data-action="tune" data-arg="${n}" ${e.money<a?`disabled`:``}>Stufe ${i+1} · ${pE(a)}</button>`}</div>`}).join(``),r=i(e.bikeId),a=_n.map(t=>{let n=t??r.color,i=(e.paint??null)===t;return`<button class="paint ${i?`on`:``}" data-action="paint" data-arg="${t}" style="--pc:${gE(n)}" title="${t==null?`Werkslack`:`Lackieren`}" ${i||e.money<250?`disabled`:``}>${t==null?`<em>Werk</em>`:``}</button>`}).join(``);return`<div class="tuning">
      <h3>Tuning · ${hE(r.name)}</h3>
      ${n}
      <div class="tune-row paint-row"><div><b>Lackierung</b><small>${pE(250)} pro Farbwechsel</small></div><div class="paints">${a}</div></div>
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
      </div>`,n,`dim-light`)},tracks:function(e,t){let n=e.results[e.level]||{},r=a.map(t=>{let r=hw[t.theme],i=n[t.id],a=i&&i<=3;return`<button class="card track-card" data-action="pick" data-arg="${t.id}" style="--c1:${gE(r.skyTop)};--c2:${gE(r.grass[0])};--c3:${gE(r.skyHorizon)}">
        <div class="card-art"><i class="sun"></i><i class="hills"></i><i class="road"></i></div>
        <div class="card-body"><b>${hE(t.name)}</b><small>${hE(t.desc)}</small>
        <span class="badge ${a?`ok`:i?`meh`:``}">${i?(a?`✓ `:``)+`Bestes: Platz `+i:`Noch nicht gefahren`}</span>
        ${e.best&&e.best[xn(t.id,e.level)]?`<span class="badge time">⏱ ${d(e.best[xn(t.id,e.level)])}</span>`:``}</div>
      </button>`}).join(``),i=a.filter(e=>n[e.id]&&n[e.id]<=3).length,o=dn(e);c(`
      <div class="screen">
        <div class="head"><button class="btn back" data-action="back">‹ Zurück</button><h2>Level ${e.level} · Strecke wählen</h2></div>
        <p class="sub">Komm auf 5 der ${a.length} Strecken unter die ersten 3 (${Math.min(i,5)}/5), dann steigst du auf. Strecke: ${(s(e.level)/1e3).toFixed(1).replace(`.`,`,`)} km · Preisgeld bis ${pE(un(1,e.level))}${e.level>=2?` · 🚨 Polizei unterwegs`:``}</p>
        <div class="weather-row"><small class="lbl">Wetter</small><div class="chips">${u(e.settings.weather||`random`,!0)}</div></div>
        <div class="cards">${r}</div>
        ${e.bikeDamage>0?`<div class="repair-row">Motorrad-Zustand ${100-Math.round(e.bikeDamage)}% <button class="btn small" data-action="repair" ${e.money<o?`disabled`:``}>Reparieren · ${pE(o)}</button></div>`:``}
        ${l(e)}
      </div>`,t)},garage:function(e,t){let n=mn(e),i=Math.max(...r.map(e=>e.topSpeed)),a=(n,r)=>t.thumb?t.thumb(r&&e.paint!=null?e.paint:n.color,n.accent,n.cls===`Einsteiger`?`naked`:n.cls===`Superbike`?`super`:`sport`):``,o=r.map(t=>{let r=t.id===e.bikeId,o=Math.max(0,t.price-n),s=(e,t,n,r)=>`<div class="stat"><label>${e}</label><i style="--v:${Math.min(1,t/n)}"></i><span>${r}</span></div>`;return`<div class="card bike-card ${r?`own`:``}">
        ${a(t,r)?`<div class="bike-art shot"><img alt="" src="${a(t,r)}"></div>`:`<div class="bike-art" style="--bc:${gE(t.color)};--ba:${gE(t.accent)}"><i class="w1"></i><i class="w2"></i><i class="body"></i><i class="tail"></i></div>`}
        <div class="card-body">
          <b>${hE(t.name)}</b><small>${t.cls}</small>
          ${s(`Topspeed`,t.topSpeed,i,mE(t.topSpeed)+` km/h`)}
          ${s(`Beschl.`,t.accel,12,``)}
          ${s(`Handling`,t.handling-.85,.32,``)}
          ${s(`Robust`,t.durability,160,``)}
          ${r?`<span class="badge ok">Dein Motorrad</span>`:`<button class="btn small ${e.money>=o?`primary`:``}" data-action="buy" data-arg="${t.id}" ${e.money<o?`disabled`:``}>${t.price===0?`Tauschen`:`Kaufen`} · ${pE(o)}</button>`}
        </div>
      </div>`}).join(``),s=dn(e);c(`
      <div class="screen">
        <div class="head"><button class="btn back" data-action="back">‹ Zurück</button><h2>Garage</h2></div>
        <p class="sub">Dein altes Motorrad wird für ${pE(n)} in Zahlung genommen.</p>
        ${e.bikeDamage>0?`<div class="repair-row">Zustand ${100-Math.round(e.bikeDamage)}% <button class="btn small" data-action="repair" ${e.money<s?`disabled`:``}>Reparieren · ${pE(s)}</button></div>`:``}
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
      </div>`,e,`dim`)},results:function(e,t,n,r,i,a=!1){let o=e.standings(),s=t.busted?`<h1 class="bad">VERHAFTET!</h1>`:t.wrecked?`<h1 class="bad">TOTALSCHADEN!</h1>`:`<h1 class="${t.place<=3?`good`:``}">${t.place}. PLATZ</h1>`,u=e=>`${Math.floor(e/60)}:${(e%60).toFixed(2).padStart(5,`0`)}`,d=o.map((n,r)=>{let i=Math.max(0,e.finishS-n.s),a=n.finished?u(n.finishTime):n.isPlayer&&(t.busted||t.wrecked)?`–`:i>999?`noch ${(i/1e3).toFixed(1).replace(`.`,`,`)} km`:`noch ${Math.round(i)} m`;return`<tr class="${n.isPlayer?`me`:``}"><td>${r+1}.</td><td><i class="dot" style="background:${gE(n.isPlayer?0xffd23f:n.color)}"></i>${hE(n.name)}</td><td>${hE(n.bike.name)}</td><td>${a}</td></tr>`}).join(``),f=[];n.prize&&f.push(`<div class="money-line plus">Preisgeld <b>+${pE(n.prize)}</b></div>`),n.fine&&f.push(`<div class="money-line minus">Strafe <b>−${pE(n.fine)}</b></div>`),n.repair&&f.push(`<div class="money-line minus">Abschleppen & Reparatur <b>−${pE(n.repair)}</b></div>`),t.knockouts&&f.push(`<div class="money-line">Gegner ausgeknockt <b>${t.knockouts}</b></div>`),n.record?f.push(`<div class="money-line plus">⏱ Neue Bestzeit <b>${u(n.record.time)}</b></div>`):n.best&&f.push(`<div class="money-line">⏱ Bestzeit <b>${u(n.best)}</b></div>`),n.grudge&&f.push(`<div class="money-line minus">⚔ ${hE(n.grudge)}</div>`),f.push(`<div class="money-line">Motorrad-Zustand <b>${100-Math.round(r.bikeDamage)}%</b></div>`);let p=``;n.champion?p=`<div class="levelup">🏆 Du bist Champion von Road Rage!</div>`:n.levelUp?p=`<div class="levelup">⬆ Aufgestiegen in Level ${r.level}!</div>`:n.qualified&&(p=`<div class="qual">✓ Qualifiziert auf dieser Strecke</div>`),c(`
      <div class="screen results">
        ${s}
        <p class="sub">${hE(e.trackDef.name)} · Level ${e.level}</p>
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
      </div>`,i,`dim`)},confirm:function(e,t){c(`<div class="screen narrow"><h2>${hE(e)}</h2><div class="menu-buttons row"><button class="btn primary" data-action="yes">Ja</button><button class="btn" data-action="no">Nein</button></div></div>`,t,`dim`)},notice:function(e,t){c(`<div class="screen narrow"><h2>${hE(e)}</h2><div class="menu-buttons row"><button class="btn primary" data-action="ok">OK</button></div></div>`,t,`dim`)},online:function(e,t){c(`
      <div class="screen narrow online">
        <div class="head"><button class="btn back" data-action="back">← Zurück</button><h2>Online-Rennen</h2></div>
        <p class="sub">Fahrt gegeneinander – jeder auf seinem Gerät. Einer erstellt einen Raum, die anderen geben den Code ein.</p>
        <label class="field"><small>Dein Name</small><input id="on-name" maxlength="14" autocomplete="nickname" value="${hE(e.name)}"></label>
        <div class="online-split">
          <div class="panel">
            <b>Raum erstellen</b>
            <small>Du bist Host, wählst die Strecke und startest.</small>
            <button class="btn primary" data-action="host" ${e.busy?`disabled`:``}>Raum erstellen</button>
          </div>
          <div class="panel">
            <b>Raum beitreten</b>
            <input id="on-code" class="code-input" maxlength="4" placeholder="CODE" autocapitalize="characters" autocomplete="off" spellcheck="false" value="${hE(e.code||``)}">
            <button class="btn primary" data-action="join" ${e.busy?`disabled`:``}>Beitreten</button>
          </div>
        </div>
        ${e.busy?`<p class="hint">${hE(e.busy)}</p>`:``}
        ${e.error?`<p class="error">${hE(e.error)}</p>`:``}
        <p class="hint">Verbindung direkt von Gerät zu Gerät. In strengen Firmen-WLANs kann das blockiert sein – dann über mobile Daten probieren.</p>
      </div>`,t,`dim`)},lobby:function(e,t){let n=e.players.map(t=>`<li><i class="dot" style="background:${gE(t.color)}"></i><b>${hE(t.name)}</b><small>${hE(i(t.bikeId).name)}</small>${t.id===0?`<em>Host</em>`:``}${t.id===e.myId?`<em class="me">Du</em>`:``}</li>`).join(``),r=a.map(t=>`<button class="chip ${t.id===e.trackId?`on`:``}" data-action="${e.isHost?`track`:``}" data-arg="${t.id}" ${e.isHost?``:`disabled`}>${hE(t.name)}</button>`).join(``);c(`
      <div class="screen narrow online">
        <div class="head"><button class="btn back" data-action="leave">← Verlassen</button><h2>Lobby</h2></div>
        <div class="room-code"><small>Raumcode</small><b>${hE(e.code)}</b>
          <button class="btn small" data-action="share">${e.copied?`✓ Link kopiert`:`Einladungslink teilen`}</button></div>
        <ul class="players">${n}</ul>
        <div><small class="lbl">Strecke</small><div class="chips">${r}</div></div>
        <div><small class="lbl">Wetter</small><div class="chips">${u(e.weather||`random`,e.isHost)}</div></div>
        ${e.isHost?`<button class="btn primary big" data-action="start">Rennen starten</button>
             <p class="hint">${e.players.length<2?`Warte auf Mitspieler – oder starte allein gegen die KI.`:`Freie Startplätze fahren KI-Gegner.`}</p>`:`<p class="hint wait">Warte, bis der Host das Rennen startet …</p>`}
        ${e.error?`<p class="error">${hE(e.error)}</p>`:``}
      </div>`,t,`dim`)},onlineResults:function(e,t,n,r){let i=e.standings(),a=e=>`${Math.floor(e/60)}:${(e%60).toFixed(2).padStart(5,`0`)}`,o=e.player,s=i.indexOf(o)+1,l=i.map((t,n)=>{let i=Math.max(0,e.finishS-t.s),s=t.finished?a(t.finishTime):`noch ${Math.round(i)} m`;return`<tr class="${t===o?`me`:``} ${t===r?`watch`:``}"><td>${n+1}.</td><td><i class="dot" style="background:${gE(t.color)}"></i>${hE(t.name)}${t.human?` 👤`:``}</td><td>${s}</td></tr>`}).join(``),u=e.riders.some(e=>!e.finished&&e!==o);c(`
      <div class="screen results online-results">
        <h1 class="${s<=3?`good`:``}">${e.result?.busted?`VERHAFTET!`:s+`. PLATZ`}</h1>
        <p class="sub">${hE(e.trackDef.name)} · Online-Rennen${r?` · 👁 du schaust <b>${hE(r.name)}</b> zu`:``}</p>
        <table class="standings">${l}</table>
        <div class="menu-buttons row">
          ${t?`<button class="btn primary" data-action="again">Nochmal!</button><button class="btn" data-action="lobby">Lobby</button>`:`<p class="hint wait">Warte auf den Host …</p>`}
          ${u?`<button class="btn" data-action="watch">👁 Zuschauen</button>`:``}
          <button class="btn" data-action="leave">Verlassen</button>
        </div>
      </div>`,n,`side`)},hide:function(){n.className=`menus`,n.innerHTML=``,o={}},el:n}}(vD,hD),TD=function(e){let t=null,n=``,r=[],i=e=>`${e.dataset.action||``}|${e.dataset.arg||``}|${e.textContent.trim().slice(0,24)}`,a=0,o=``,s=()=>[...(e.querySelector(`.menus.on`)||e).querySelectorAll(lE)].filter(e=>{if(e.closest(`.hidden`))return!1;let t=e.getBoundingClientRect();return t.width>0&&t.height>0}),c=e=>{let t=e.getBoundingClientRect();return{x:t.left,y:t.top,w:t.width,h:t.height}};function l(e){t&&t.classList.remove(`padfocus`),t=e,e&&(n=i(e),e.classList.add(`padfocus`),e.scrollIntoView({block:`nearest`,inline:`nearest`}))}let u=e=>e.find(e=>e.classList.contains(`primary`))||e.find(e=>e.dataset.action&&e.dataset.action!==`back`)||e[0]||null;function d(e,n){let r=s();if(!r.length)return;if(!t||!r.includes(t)){l(u(r));return}let i=r.filter(e=>e!==t),a=uE(c(t),i.map(c),e,n);a>=0&&l(i[a])}function f(e){e&&e.click()}return{update:function(c,p){let m=navigator.getGamepads?navigator.getGamepads():[],h=null;for(let e of m)if(e){h=e;break}if(!h){t&&l(null);return}let g=h.buttons.map(e=>e.pressed||e.value>.5),_=e=>g[e]&&!r[e],v=h.axes[0]||0,y=h.axes[1]||0,b=``;if(g[12]||y<-.6?b=`u`:g[13]||y>.6?b=`d`:g[14]||v<-.6?b=`l`:(g[15]||v>.6)&&(b=`r`),p){if(t&&!document.body.contains(t)){let e=s(),r=e.find(e=>i(e)===n)||e.find(e=>(e.dataset.action||``)===n.split(`|`)[0]);t=null,l(r||u(e))}if(b&&(b!==o||(a-=c)<=0)){a=b===o?.14:.38;let[e,t]={u:[0,-1],d:[0,1],l:[-1,0],r:[1,0]}[b];d(e,t)}_(0)&&(t&&document.body.contains(t)?f(t):d(0,1)),_(1)&&f(e.querySelector(`.menus.on [data-action=back], .menus.on [data-action=resume], .menus.on [data-action=no]`)),_(9)&&f(e.querySelector(`.menus.on [data-action=resume]`)||e.querySelector(`.menus.on .btn.primary`))}else t&&l(null);o=b,r=g},get focus(){return t}}}(vD);Z.mute(!X.settings.sound),Z.setMusic(X.settings.music!==!1);var ED=document.createElement(`div`);ED.className=`race-buttons`,ED.innerHTML=`<button data-b="cam" aria-label="Kamera">🎥</button><button data-b="pause" aria-label="Pause">⏸</button><button data-b="emotes" class="rb-online" aria-label="Sprüche">💬</button><div class="emote-row">`+TE.map((e,t)=>`<button data-b="emote" data-i="${t}">${e}</button>`).join(``)+`</div>`,vD.appendChild(ED);var eO=document.createElement(`div`);eO.className=`replay-bar`,eO.innerHTML=`<div class="rp-tag"><i></i>WIEDERHOLUNG</div><div class="rp-title"></div><div class="rp-slow">ZEITLUPE</div><div class="rp-buttons"><button data-r="skip">Weiter ⏭</button><button data-r="end">Beenden ✕</button></div>`,vD.appendChild(eO),eO.addEventListener(`click`,e=>{let t=e.target.closest(`[data-r]`);t&&fO&&(dA(),t.dataset.r===`skip`&&fO.nextClip()?SA():wA())}),ED.addEventListener(`click`,e=>{let t=e.target.closest(`[data-b]`);t&&(t.dataset.b===`pause`?ik():t.dataset.b===`emotes`?ED.classList.toggle(`emotes-open`):t.dataset.b===`emote`?(cA(+t.dataset.i),ED.classList.remove(`emotes-open`)):sk())});var tO=document.createElement(`div`);tO.className=`rotate-hint`,tO.innerHTML=`<div class="phone"></div><p>Bitte Gerät quer halten</p>`,vD.appendChild(tO);var nO=document.createElement(`div`);nO.className=`loader`,nO.innerHTML=`<div class="ld-box"><small>Strecke wird gebaut</small><div class="ld-track"></div><div class="ld-bar"><i></i></div><div class="ld-step"></div><p class="ld-tip"></p></div>`,vD.appendChild(nO);var rO=[`Wer mitten im Schlag getroffen wird, kann seine Waffe verlieren – schnapp sie dir!`,`Baseballschläger, Eisenrohr und Brecheisen treffen härter, brauchen aber länger.`,`Leitplanken und Gegenverkehr kosten dich mehr als jeder Faustschlag.`,`Liegst du neben der Polizei am Boden? Sofort nach dem Aufsteigen Vollgas, dann entkommst du noch.`,`Vor engen Kurven zeigt ein Pfeil, wie schnell du sein darfst. Wer zu schnell ist, rutscht nach außen.`,`Dicht hinter anderen fährst du im Windschatten schneller. Dann ausscheren und überholen!`,`Knapp am Gegenverkehr vorbei gibt Nitro – aber nur, wenn du nicht triffst.`,`In der Luft kannst du weder lenken noch bremsen. Vor einer Kuppe also schon richtig stehen.`,`Tank und Grizzly rammen, Mara haut lieber ab, Kralle hat es auf deine Waffe abgesehen.`,`Kaputte Maschine? Repariere sie in der Werkstatt, bevor es zu spät ist.`,`Kamera wechseln mit C oder dem Kamera-Knopf – das Cockpit ist schneller als es aussieht.`];function iO(e,t){nO.querySelector(`.ld-bar i`).style.width=Math.round(e*100)+`%`,nO.querySelector(`.ld-step`).textContent=t?t+` …`:``}function aO(){nO.classList.remove(`on`)}async function oO(e,t){try{await xD.setRace(e,t)}catch(e){if(e&&e.message===`superseded`)return!1;throw e}return Q===e}var sO=`menu`,Q=null,cO=!1,lO=0,uO=0,dO=null,fO=null,pO=null,mO=null,hO=5,gO=0,_O=!1,vO=(e,t)=>`roadrage-ghost:`+xn(e,t);try{let e=vO(`x`,1).split(`:`).pop();for(let t=pD.length-1;t>=0;t--){let n=pD.key(t);n&&n.startsWith(`roadrage-ghost:`)&&!n.endsWith(`:`+e)&&pD.removeItem(n)}}catch{}function yO(){let e=mO;if(!(!e||e.race!==Q||Q.countdown>0||Q.player.finished))for(;Q.time>=e.next;){let t=Q.player;e.d.push(Math.round(t.s*10)/10,Math.round(t.x*100)/100,Math.round(t.lean*100)/100,Math.round(t.speed*10)/10),e.next+=1/hO}}function bO(e){try{let t=JSON.parse(localStorage.getItem(vO(e.trackDef.id,e.level))||`null`);return t&&Array.isArray(t.d)&&t.d.length>8?t:null}catch{return null}}var xO=a[0].id,SO={bump:0,scrape:0};function CO(e,t=!1){let n=new rn(o(e),{level:X.level,bike:i(X.bikeId),bikeDamage:t?0:X.bikeDamage,seed:Date.now()%1e5|0,playerName:`Du`,weather:t?Math.random()<.75?`clear`:`night`:X.settings.weather||`random`,tune:t?null:X.tune,paint:t?null:X.paint,nemesis:t?null:Cn(X)});return t&&(n.player.ai=ut({skill:.85,aggression:.7},n.rng)),n}function wO(){let e=yD();e!==bD&&(xD.dispose(),xD.renderer.dispose(),bD=e,xD=iE(_D,{...hD,quality:e}))}var TO=0,EO=!1;function ek(e){let{frameAvg:t,resScale:n}=xD.perf;t>38&&n<=.56?TO+=e:TO=Math.max(0,TO-e*.5),TO>8&&!mD.get(`quality`)&&(X.settings.quality||`auto`)===`auto`&&bD!==`low`&&(TO=-1e9,X.settings.autoDrop=(X.settings.autoDrop||0)+1,gD(),CD.message(`Grafik wird ab dem nächsten Rennen angepasst`,`small`,2.5))}function tk(e){cO=!0;let t=CO(a[Math.floor(Math.random()*a.length)].id,!0);t.countdown=0;for(let e=0;e<360;e++)t.step(fD,pt(t.player,t,fD));return t.drainEvents(),Q=t,oO(t,e)}function nk(e){return xO=e,rk(CO(e))}async function rk(e){if(wO(),cO=!1,Q=e,sO=`loading`,wD.hide(),CD.show(!1),ED.classList.remove(`on`),SD.setEnabled(!1),Z.silenceEngines(),Z.unlock(),function(e){nO.querySelector(`.ld-track`).textContent=e,nO.querySelector(`.ld-tip`).textContent=rO[Math.floor(Math.random()*rO.length)],iO(0,``),nO.classList.add(`on`)}(e.trackDef.name),TO=0,xD.onLightning=e=>{Z.thunder&&Z.thunder(e),SD.buzz(60,e*.4)},dO=new SE(e),mO={race:e,next:0,d:[]},Z.music(`race`,e.trackDef.seed*31+Date.now()%997|0),!await oO(e,iO))return!1;let t=e.online?null:bO(e);t&&xD.setGhost(t);let n=e.riders.find(e=>e.nemesis);n?setTimeout(()=>{Q===e&&CD.message(`⚔ ${n.name} will Rache für den K.O.!`,`bad`,2.4)},4200):t&&setTimeout(()=>{Q===e&&CD.message(`👻 Dein Geist fährt mit: Bestzeit schlagen!`,`small`,2.2)},4200),aO(),CD.show(!0),e.hold?CD.message(`Warte auf die anderen …`,``,60):CD.message(`Bereit?`,`big`,1.2);let r=g(e.weather);return r.id!==`clear`&&setTimeout(()=>{Q===e&&CD.message(`${r.icon} ${r.name}${r.wet?` – nasse Straße, weniger Grip!`:r.night?` – fahr nach Licht!`:` – Sicht schlecht!`}`,`small`,2.6)},1300),Z.weather&&Z.weather(r),sO=`race`,uO=lO=0,SD.setEnabled(!1),SD.setLayout(X.settings.touchLayout),SD.enableTilt(hD.touch&&X.settings.touchLayout===`tilt`),ED.classList.add(`on`),ED.classList.toggle(`online`,!!e.online),ED.classList.remove(`emotes-open`),EA=null,Z.unlock(),!0}function ik(){sO===`race`&&(Q.online?(SD.setEnabled(!1),wD.confirm($&&$.role===`host`?`Rennen verlassen? Der Raum wird für alle geschlossen.`:`Online-Rennen verlassen?`,{yes:()=>{dA(),aA()},no:()=>{wD.hide(),Q.countdown<=0&&!Q.result&&!Q.hold&&SD.setEnabled(!0)}})):(sO=`paused`,SD.setEnabled(!1),Z.silenceEngines(),wD.pause({resume:ok,view:()=>{sk(),ak()},sound:()=>{X.settings.sound=!X.settings.sound,Z.mute(!X.settings.sound),gD(),ak()},restart:()=>nk(xO),quit:()=>{X.bikeDamage=Math.min(100,Math.round(Q.player.bikeDamage)),gD(),ck()}},X)))}function ak(){sO=`race`,ik()}function ok(){sO===`paused`&&(wD.hide(),sO=`race`,Q.countdown<=0&&!Q.result&&SD.setEnabled(!0),Z.resume(),Q.sirenOn&&Z.siren(!0))}function sk(){X.settings.view=X.settings.view===`cockpit`?`chase`:`cockpit`,gD()}function ck(){sO=`menu`,SD.setEnabled(!1),CD.show(!1),ED.classList.remove(`on`),Z.silenceEngines(),Z.music(`menu`),tk(),fA()}var $=null,lk={name:X.settings.name||``,code:rD(mD.get(`room`)||``),busy:``,error:``},uk=e=>wE[e%wE.length],dk=e=>String(e||``).replace(/[<>&"]/g,``).trim().slice(0,14)||`Fahrer`,fk=(e,...t)=>t.every(t=>Number.isFinite(e[t]));function pk(){sO=`menu`,wD.online(lk,{back:()=>{dA(),lk.error=``,fA()},host:()=>{dA(),mk(),_k()},join:()=>{dA(),mk(),lk.code=rD(wD.el.querySelector(`#on-code`).value),vk()}})}function mk(){lk.name=dk(wD.el.querySelector(`#on-name`)?.value),X.settings.name=lk.name,gD()}var hk=()=>dD(()=>import(`./transport-Bt1iSJMO.js`),[],import.meta.url).catch(()=>{throw Error(`Online-Modul konnte nicht geladen werden. Internetverbindung prüfen.`)}),gk=()=>({name:lk.name||`Fahrer`,bikeId:X.bikeId});async function _k(){lk.busy=`Raum wird erstellt …`,lk.error=``,pk();try{let{hostRoom:e}=await hk(),t=await e({canJoin:()=>!$?.inRace,join:(e,t)=>{$.players.push({id:e,name:dk(t.name),bikeId:i(t.bikeId).id,color:uk(e)}),Z.sfx(`click`),xk()},leave:e=>{let t=$?.players.find(t=>t.id===e);$&&t&&($.players=$.players.filter(t=>t.id!==e),$.ready.delete(e),$.inRace&&Q.online&&(nA(e),CD.message(`${t.name} ist raus – die KI übernimmt`,``,2),eA()),xk())},message:Ck,error:e=>{lk.error=e,sO===`lobby`&&bk()}});$={role:`host`,link:t,myId:0,code:t.code,trackId:xO,weather:X.settings.weather||`random`,players:[{id:0,...gk(),color:uk(0)}],inRace:!1,sendT:0,ready:new Set},lk.busy=``,bk()}catch(e){lk.busy=``,lk.error=e.message,pk()}}async function vk(){if(lk.code.length!==4)lk.error=`Bitte den 4-stelligen Raumcode eingeben.`,pk();else{lk.busy=`Verbinde mit Raum `+lk.code+` …`,lk.error=``,pk();try{let{joinRoom:e}=await hk(),t=await e(lk.code,gk(),{message:wk,close:oA});$={role:`client`,link:t,myId:t.id,code:t.code,players:[],trackId:null,inRace:!1,sendT:0},lk.busy=``,bk()}catch(e){lk.busy=``,lk.error=e.message,pk()}}}var yk=0;function bk(){$&&(sO=`lobby`,wD.lobby({code:$.code,isHost:$.role===`host`,players:$.players,trackId:$.trackId,weather:$.weather||`random`,myId:$.myId,error:lk.error,copied:Date.now()-yk<2500},{leave:()=>{dA(),aA()},track:e=>{dA(),$.trackId=e,xk()},weather:e=>{dA(),$.weather=e,xk()},start:()=>{dA(),Tk()},share:()=>{dA(),Sk()}}))}function xk(){$&&($.role===`host`&&$.link.broadcast({t:`lobby`,players:$.players,trackId:$.trackId,weather:$.weather}),sO===`lobby`&&bk())}async function Sk(){let e=location.origin+location.pathname+`?room=`+$.code,t=`Road Rage – fahr gegen mich! Raumcode ${$.code}`;try{if(navigator.share&&hD.touch){await navigator.share({title:`Road Rage`,text:t,url:e});return}await navigator.clipboard.writeText(e),yk=Date.now()}catch{}sO===`lobby`&&bk()}function Ck(e,t){if(!$)return;let n=Q&&Q.online&&$.inRace?Q.byId(e):null;t.t===`st`&&n&&n.puppet&&fk(t,`s`,`x`,`speed`)?Q.netUpdate(n,t):t.t===`punch`&&n&&n.puppet?Q.netPunch(n,t.side>0?1:-1):t.t===`kick`&&n&&n.puppet?Q.netKick(n,t.side>0?1:-1):t.t===`pick`&&Q&&Q.online&&Number.isInteger(t.i)?Q.netPick(t.i):t.t===`ready`?($.ready.add(e),eA()):t.t===`emote`&&Number.isInteger(t.e)&&TE[t.e]&&(lA(e,t.e),$.link.broadcast({t:`emote`,id:e,e:t.e}))}function wk(e){if(!$)return;let t=Q&&Q.online&&$.inRace;switch(e.t){case`lobby`:$.players=e.players.map(e=>({...e,name:dk(e.name)})),$.trackId=e.trackId,$.weather=typeof e.weather==`string`?e.weather:`random`,sO===`lobby`&&bk();break;case`start`:Ek(e.cfg);break;case`go`:t&&(Q.hold=!1);break;case`snap`:t&&Q.applySnapshot(e);break;case`hit`:t&&Q.applyNetHit(e);break;case`back`:iA();break;case`emote`:t&&Number.isInteger(e.e)&&TE[e.e]&&e.id!==$.myId&&lA(e.id,e.e)}}function Tk(){let e=Date.now()%1e5|0,t={trackId:$.trackId,seed:e,level:X.level,weather:_($.weather||`random`,o($.trackId),e,X.level),humans:$.players.map(e=>({id:e.id,name:e.name,bikeId:e.bikeId}))};$.ready=new Set,$.hostLoaded=!1,$.link.broadcast({t:`start`,cfg:t}),Ek(t)}async function Ek(e){$.inRace=!0,$.sendT=0;let t=eD(e,$.myId,$.role);t.hold=!0,await rk(t)&&$&&($.role===`client`?$.link.send({t:`ready`}):($.hostLoaded=!0,clearTimeout($.goTimer),$.goTimer=setTimeout(()=>tA(),25e3),eA()))}function eA(){$&&$.role===`host`&&$.hostLoaded&&Q.hold&&$.players.every(e=>e.id===0||$.ready.has(e.id))&&tA()}function tA(){$&&Q&&Q.online&&Q.hold&&(clearTimeout($.goTimer),Q.hold=!1,$.link.broadcast({t:`go`}))}function nA(e){let t=Q.byId(e);t&&(Q.setPuppet(t,!1),t.human=!1,t.ai=ut({skill:.8,aggression:.6},Q.rng))}function rA(e){$.sendT-=e;let t=Q.outbox.splice(0);if($.role===`host`){for(let e of t)$.link.broadcast(e);$.sendT<=0&&($.sendT=1/15,$.link.broadcast(Q.snapshot()))}else{for(let e of t)$.link.send(e);$.sendT<=0&&!Q.hold&&($.sendT=1/15,$.link.send(Q.localState()))}}function iA(){$&&($.inRace=!1,clearTimeout($.goTimer),SD.setEnabled(!1),CD.show(!1),aO(),ED.classList.remove(`on`),Z.silenceEngines(),Z.siren(!1),tk(),bk())}function aA(){if($){clearTimeout($.goTimer);let e=$.link;$=null,e.close()}aO(),Z.siren(!1),ck()}function oA(e){$&&($=null,aO(),Z.siren(!1),ck(),wD.notice(e,{ok:()=>{dA(),fA()}}))}var sA=0;function cA(e){!$||!Q||!Q.online||!TE[e]||performance.now()<sA||(sA=performance.now()+1200,lA($.myId,e),$.role===`host`?$.link.broadcast({t:`emote`,id:$.myId,e}):$.link.send({t:`emote`,e}))}function lA(e,t){let n=Q&&Q.byId(e);n&&(CD.bubble(n,TE[t],2.4),Z.sfx(`emote`))}function uA(e){!e||e.isPlayer||e.isCop||e.human||CD.bubble(e,EE[Math.floor(Math.random()*EE.length)],2)}function dA(){Z.unlock(),Z.sfx(`click`)}function fA(){wD.title(X,{race:()=>{dA(),gA()},online:()=>{dA(),$?bk():pk()},garage:()=>{dA(),_A()},settings:()=>{dA(),vA()},help:()=>{dA(),wD.help({back:()=>{dA(),fA()}})},install:()=>{dA(),hA()}},mA()?null:pA?`prompt`:hD.ios?`ios`:null)}var pA=null,mA=()=>matchMedia(`(display-mode: fullscreen), (display-mode: standalone)`).matches||navigator.standalone===!0;async function hA(){if(pA){let e=pA;pA=null,e.prompt();try{await e.userChoice}catch{}sO===`menu`&&fA()}else wD.notice(`So installierst du Road Rage: in Safari unten auf „Teilen“ tippen, dann „Zum Home-Bildschirm“. Danach startet das Spiel im Vollbild und läuft auch offline.`,{ok:()=>fA()})}window.addEventListener(`beforeinstallprompt`,e=>{e.preventDefault(),pA=e,sO===`menu`&&vD.querySelector(`.title-screen`)&&fA()}),window.addEventListener(`appinstalled`,()=>{pA=null}),`serviceWorker`in navigator&&(location.protocol===`https:`||/^(localhost|127\.0\.0\.1)$/.test(location.hostname))&&window.addEventListener(`load`,()=>{navigator.serviceWorker.register(`./sw.js`).then(()=>Promise.all([navigator.serviceWorker.ready,ox()])).then(([e])=>{let t=performance.getEntriesByType(`resource`).map(e=>e.name).filter(e=>e.startsWith(location.origin)&&/\/(assets|models)\//.test(e));e.active&&e.active.postMessage({cache:t})}).catch(()=>{})});function gA(){wD.tracks(X,{back:()=>{dA(),fA()},pick:e=>{dA(),nk(e)},weather:e=>{dA(),X.settings.weather=e,gD(),gA()},repair:()=>{fn(X),gD(),Z.sfx(`cash`),gA()}})}function _A(){wD.garage(X,{thumb:(e,t,n)=>xD.bikeThumb?xD.bikeThumb(e,t,n):``,back:()=>{dA(),fA()},buy:e=>{hn(X,e).ok&&(gD(),Z.sfx(`cash`)),_A()},tune:e=>{yn(X,e).ok&&(gD(),Z.sfx(`cash`)),_A()},paint:e=>{(function(e,t){return e.paint===t?{ok:!1}:e.money<250?{ok:!1,reason:`Nicht genug Geld`}:(e.money-=250,e.paint=t,{ok:!0,cost:250})})(X,e===`null`?null:+e).ok&&(gD(),Z.sfx(`cash`)),_A()},repair:()=>{fn(X),gD(),Z.sfx(`cash`),_A()}})}function vA(){wD.settings(X,{back:()=>{dA(),fA()},set:async e=>{dA();let[t,n]=e.split(`:`),r=n===`true`||n!==`false`&&n;if(t===`touchLayout`&&r===`tilt`){let e=await SD.enableTilt(!0);if(SD.enableTilt(!1),!e){wD.notice(`Neigungssteuerung ist in diesem Browser nicht erlaubt.`,{ok:()=>vA()});return}}X.settings[t]=r,t===`sound`&&Z.mute(!r),t===`music`&&Z.setMusic(r),t===`vibration`&&r&&SD.buzz(60,.7),gD(),t===`quality`&&(X.settings.autoDrop=0,gD(),wO(),tk()),vA()},reset:()=>wD.confirm(`Spielstand wirklich löschen?`,{yes:()=>{X=sn(),X.settings.autoGas=!0,gD(),vA()},no:()=>vA()})})}function yA(){if(Q.online){ej();return}let e=Q.result,t=pn(X,{trackId:Q.trackDef.id,place:e.place,bikeDamage:e.bikeDamage,busted:e.busted,fine:e.fine,knockouts:e.knockouts}),n=Q.player;if(n.finished&&!e.busted&&!e.wrecked){let e=function(e,t,n,r){e.best||(e.best={});let i=xn(t,n),a=e.best[i];return a&&a<=r?{record:!1,prev:a}:(e.best[i]=Math.round(r*100)/100,{record:!0,prev:a||null})}(X,Q.trackDef.id,Q.level,n.finishTime);e.record?(t.record={time:n.finishTime,prev:e.prev},function(e){if(mO&&mO.race===e)try{localStorage.setItem(vO(e.trackDef.id,e.level),JSON.stringify({hz:hO,t:e.player.finishTime,bike:e.player.bike.id,d:mO.d}))}catch{}}(Q)):t.best=e.prev}let r={kos:[],koedBy:[],met:Q.riders.filter(e=>!e.isPlayer).map(e=>e.name)};for(let e of dO&&dO.race===Q?dO.events:[]){if(e.type!==`ko`)continue;let t=Q.byId(e.a),n=Q.byId(e.b);t&&n&&!t.isCop&&!n.isCop&&(t.isPlayer?r.kos.push(n.name):n.isPlayer&&r.koedBy.push(t.name))}Sn(X,r);let i=Q.riders.find(e=>e.nemesis);r.kos.length?t.grudge=`${r.kos[r.kos.length-1]} wird sich das merken …`:i&&r.koedBy.includes(i.name)&&(t.grudge=`${i.name} hat sich gerächt.`),gD(),gD(),sO=`result`,SD.setEnabled(!1),CD.show(!1),ED.classList.remove(`on`),Z.silenceEngines(),t.prize&&setTimeout(()=>Z.sfx(`cash`),400);let a={continue:()=>{dA(),ck(),gA()},again:()=>{dA(),nk(xO)},replay:()=>{dA(),xA(()=>wD.results(Q,e,t,X,a,bA()))}};wD.results(Q,e,t,X,a,bA())}function bA(){return!!(dO&&dO.race===Q&&dO.frames.length>20&&!Q.online)}function xA(e){bA()&&((fO=new CE(dO)).done?fO=null:(pO=e,sO=`replay`,wD.hide(),CD.show(!1),Z.silenceEngines(),eO.classList.add(`on`),SA()))}function SA(){xD.replayCut();let e=fO.clip,t=e&&e.event,n=e=>(Q.byId(e)||{}).name||`?`,r=`Zieleinlauf`;t&&t.type===`ko`?r=`K.O.! ${n(t.a)} erwischt ${n(t.b)}`:t&&t.type===`crash`?r=`Sturz: ${n(t.b)}`:t&&t.type===`hit`?r=`${n(t.a)} gegen ${n(t.b)}`:t&&t.type===`finish`&&(r=`Zieleinlauf – Platz ${t.place}`),eO.querySelector(`.rp-title`).textContent=`${fO.i+1}/${fO.clips.length} · ${r}`}function CA(e){let t=fO.i;if(!fO.step(e))wA();else{fO.i!==t&&SA();for(let e of fO.happened||[]){let t=Q.byId(e.b);t&&((e.type===`ko`||e.type===`hit`)&&(xD.puff(`hit`,Q,t),Z.hit(e.weapon,{kick:e.kick,ko:e.type===`ko`})),e.type===`crash`&&(xD.puff(`crash`,Q,t),Z.sfx(`crash`)))}eO.classList.toggle(`slow`,fO.rate<.6),xD.sync(Q,e*fO.rate,`replay`,fO.focus)}}function wA(){fO&&(fO.restore(),fO=null,eO.classList.remove(`on`,`slow`),xD.replayEnd(),sO=`result`,pO&&pO())}var TA=0,EA=null;function ej(){TA=Q.riders.filter(e=>e.finished).length,sO=`result`,SD.setEnabled(!1),CD.show(!1),ED.classList.remove(`on`),Z.silenceEngines();let e=Q.riders.filter(e=>e.human&&!e.finished&&e!==Q.player);EA&&!EA.finished&&e.includes(EA)||(EA=e[0]||null),wD.onlineResults(Q,$&&$.role===`host`,{lobby:()=>{dA(),$.link.broadcast({t:`back`}),iA(),xk()},again:()=>{dA(),$&&$.role===`host`&&Tk()},leave:()=>{dA(),aA()},watch:()=>{dA();let e=Q.riders.filter(e=>!e.finished&&e!==Q.player);EA=e.length?e[(e.indexOf(EA)+1)%e.length]:null,ej()}},EA)}function tj(e){return e&&Math.abs(e.s-Q.player.s)<45}function nj(){let e=Q.player;for(let t of Q.drainEvents())switch(t.type){case`count`:t.n>0&&(CD.message(String(t.n),`big count`,.9),Z.sfx(`count`));break;case`go`:if(CD.message(`LOS!`,`big go`,1),Z.sfx(`go`),SD.setEnabled(!0),_O=!1,X.stats.races<3&&!Q.online){let e=hD.touch,t=[[2.2,e?`👊 Gegner neben dir? Die 👊-Tasten schlagen – das Zeichen 👊 zeigt, wen du triffst.`:`👊 Gegner neben dir? ← / → schlagen, ↑ / ↓ treten. 👊 über einem Gegner = in Reichweite.`],[8.5,e?`⚡ Nitro: ⚡-Taste halten. Füllt sich von selbst, durch Treffer, K.O.s und blaue Kanister.`:`⚡ Nitro: Shift halten. Füllt sich von selbst, durch Treffer, K.O.s und blaue Kanister.`]];for(let[e,n]of t)setTimeout(()=>{sO===`race`&&CD.message(n,`hint`,4.5)},e*1e3)}break;case`swing`:tj(t.rider)&&Z.sfx(`swing`);break;case`miss`:t.target===e&&Math.random()<.3&&CD.bubble(t.attacker,`Daneben!`,1);break;case`kickSwing`:tj(t.rider)&&Z.sfx(`kickSwing`);break;case`hit`:tj(t.target)&&(Z.hit(t.weapon,{kick:!!t.kick}),xD.puff(`hit`,Q,t.target)),t.target===e&&(xD.shake(t.kick?.9:w[t.weapon]?.heavy?1:.7),CD.el.classList.add(`hurt`),setTimeout(()=>CD.el.classList.remove(`hurt`),180),SD.buzz(40,.8)),t.attacker===e&&SD.buzz(18,.4),t.target===e&&(t.knockedOut||Math.random()<.12)&&uA(t.attacker),t.attacker===e&&t.kick&&!t.knockedOut&&t.target.state===`crash`&&CD.message(`Abgedrängt! ${t.target.name}`,`ko`,1.3),t.attacker===e&&t.knockedOut&&(CD.message(`K.O.! ${t.target.name}`,`ko`,1.4),Z.sfx(`knockout`)),t.attacker===e&&t.weaponTaken&&setTimeout(()=>CD.message(`${D[t.weaponTaken]||``} ${E[t.weaponTaken]} ${t.recovered?`zurückgeholt`:`erbeutet`}!`,`loot`,1.6),t.knockedOut?700:0),t.target===e&&t.stolen?(CD.message(`${t.attacker.name} klaut deine Waffe!`,`bad`,1.8),CD.bubble(t.attacker,`Meins! 😏`,2)):t.target===e&&t.weaponTaken&&CD.message(`${E[t.weaponTaken]} verloren!`,`bad`,1.4);break;case`crash`:tj(t.rider)&&(Z.sfx(`crash`),xD.puff(`crash`,Q,t.rider)),t.rider===e&&(xD.shake(1.2),Q.result||CD.message(`STURZ!`,`bad`,1.4),SD.buzz(160,1));break;case`remount`:Q.result||CD.message(`Weiter geht’s!`,``,.9);break;case`nearMiss`:t.rider===e&&(Z.sfx(`nearMiss`),SD.buzz(25,.5),CD.message(t.oncoming?`Knapp! +⚡⚡`:`Knapp! +⚡`,`loot`,.9));break;case`land`:tj(t.rider)&&xD.puff(`land`,Q,t.rider),t.rider===e&&(Z.sfx(`land`),xD.shake(Math.min(.9,.15+t.impact*.05)),SD.buzz(35,.6));break;case`ram`:tj(t.target)&&(Z.sfx(`ram`),xD.puff(`spark`,Q,t.target)),t.target===e&&(xD.shake(.8),SD.buzz(60,.9),CD.message(`${t.attacker.name} rammt dich!`,`bad`,1.1));break;case`arrest`:Z.sfx(`arrest`);break;case`escaped`:Q.result||CD.message(`Entkommen!`,`go`,1.3);break;case`horn`:Z.sfx(`horn`);break;case`siren`:Z.siren(t.on&&sO===`race`);break;case`cop`:CD.message(`🚨 Polizei!`,`bad`,1.6);break;case`roadblock`:t.s-e.s<900&&(CD.message(`🚧 Straßensperre voraus!`,`bad`,2),Z.sfx(`roadblock`));break;case`pickup`:t.rider===e&&(Z.sfx(`pickup`),SD.buzz(20,.4),CD.message(t.kind===`nitro`?`⚡ Nitro!`:`${D[t.kind]||``} ${E[t.kind]}!`,`loot`,1.2));break;case`scrape`:SO.scrape<=0&&(Z.sfx(`scrape`),xD.puff(`spark`,Q,t.rider),SO.scrape=.15);break;case`bump`:SO.bump<=0&&(Z.sfx(`bump`),SO.bump=.25);break;case`finish`:t.rider===e&&(CD.message(`ZIEL! Platz ${t.place}`,t.place<=3?`go big`:`big`,3),Z.sfx(`finish`));break;case`busted`:CD.message(`VERHAFTET!`,`bad big`,3),Z.sfx(`busted`);break;case`wrecked`:CD.message(`TOTALSCHADEN!`,`bad big`,3),Z.sfx(`busted`);break;case`result`:uO=3.2,SD.setEnabled(!1)}}var rj=performance.now(),ij=!1;function aj(e){requestAnimationFrame(aj);let t=Math.min(.05,Math.max(0,(e-rj)/1e3));if(rj=e,TD.update(t,sO!==`race`&&sO!==`replay`),!Q)return;let n=ij;ij=hD.touch&&window.innerHeight>window.innerWidth*1.05,tO.classList.toggle(`on`,ij&&(sO===`race`||sO===`paused`)),ij&&!n&&sO===`race`&&!Q.online&&ik();for(let e of SD.actions())e===`pause`&&(sO===`race`?ik():sO===`paused`&&ok()),e===`camera`&&(sO===`race`||sO===`paused`)&&sk(),e===`mute`&&(X.settings.sound=!X.settings.sound,Z.mute(!X.settings.sound),gD()),e.startsWith(`emote`)&&sO===`race`&&Q.online&&cA(e.slice(5)-1);if(sO===`replay`){CA(t),xD.render(t);return}sj||oj(t),CD.updateBubbles(t,e=>xD.project(e));{let e=Q.player,t=sO===`race`&&!cO&&e.state===`ride`&&Q.countdown<=0?I(e,1,Q.police.length?[...Q.riders,...Q.police]:Q.riders):null;CD.updateAim(t&&{rider:t.target,side:t.side},e=>xD.project(e));let n=e.nitro||0;n-gO>.08&&(CD.el.querySelector(`.bar.nitro`).classList.remove(`gain`),CD.el.offsetWidth,CD.el.querySelector(`.bar.nitro`).classList.add(`gain`)),sO===`race`&&n>.98&&!_O&&!e.boost&&X.stats.races<5&&(_O=!0,CD.message(`⚡ Nitro voll – ${hD.touch?`⚡-Taste`:`Shift`} halten!`,`loot`,1.8)),gO=n}let r=sO===`result`&&Q.online&&EA?EA:null;xD.sync(Q,sO===`paused`?0:t,cO||r?`chase`:X.settings.view,r),xD.render(t)}function oj(e,t=4){SO.bump-=e,SO.scrape-=e;let n=Q.online&&$&&$.inRace;if(sO===`race`||sO===`result`&&n||(sO===`menu`||sO===`result`||sO===`lobby`)&&cO){lO+=e;let r=0;for(;lO>=fD&&r<t;){let e=cO?pt(Q.player,Q,fD):SD.state(fD);Q.step(fD,e),lO-=fD,r++}if(r===t&&(lO=0),!cO&&dO&&dO.race===Q&&(sO===`race`||sO===`result`)&&dO.capture(),!cO&&sO===`race`&&!Q.online&&yO(),!cO&&sO===`race`&&ek(e),n&&rA(e),cO)Q.drainEvents(),(Q.player.finished||Q.time>150)&&tk();else if(sO===`result`)Q.drainEvents(),Q.riders.filter(e=>e.finished).length!==TA&&ej();else{nj(),CD.update(Q,e);let t=Q.player;t.boost&&!EO&&(Z.sfx(`nitro`),xD.shake(.4),SD.buzz(30,.5)),EO=t.boost,SD.setNitro(t.nitro||0,t.boost),Z.update(Q,e),uO>0&&(uO-=e)<=0&&yA()}}}var sj=null,cj=0;function lj(){if(!sj&&Q&&Q.online){try{sj=new Worker(URL.createObjectURL(new Blob([`setInterval(() => postMessage(0), 33);`],{type:`text/javascript`})))}catch{sj=null;return}cj=performance.now(),sj.onmessage=()=>{let e=performance.now(),t=Math.min(.25,(e-cj)/1e3);cj=e,Q&&Q.online&&$&&$.inRace&&oj(t,16)}}}window.addEventListener(`resize`,()=>{xD.resize(),CD.resize()}),document.addEventListener(`visibilitychange`,()=>{document.hidden?(Q?.online?$&&$.inRace&&lj():ik(),Z.suspend()):(sj&&(sj.terminate(),sj=null,rj=performance.now()),sO===`race`&&Z.resume())}),window.addEventListener(`pagehide`,gD);var uj=()=>{Z.unlock(),(sO===`menu`||sO===`lobby`)&&Z.music(`menu`)};window.addEventListener(`pointerdown`,uj,{passive:!0}),window.addEventListener(`keydown`,uj),document.addEventListener(`gesturestart`,e=>e.preventDefault()),document.addEventListener(`dblclick`,e=>e.preventDefault(),{passive:!1});var dj=document.getElementById(`boot`),fj=dj.querySelector(`.boot-bar i`);fj.classList.add(`det`),lk.code?pk():fA(),Promise.race([ox(xD.renderer),new Promise(e=>setTimeout(e,12e3))]).then(()=>sO===`menu`?tk(e=>{fj.style.width=Math.round(e*100)+`%`}):null).finally(()=>{dj.classList.add(`done`),setTimeout(()=>dj.remove(),600)}),window.__game={get race(){return Q},get mode(){return sO},get gfx(){return xD},get net(){return $},startRace:nk,device:hD},requestAnimationFrame(aj);export{rD as n,iD as r,nD as t};