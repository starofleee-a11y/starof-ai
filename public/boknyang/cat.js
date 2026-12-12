// 캣타우르스 v10 파츠·장면 (자동 생성: gen.py)
const fmt=n=>String(n).padStart(2,'0');
const K='#1b1b1b';
const L=d=>`<path d="${d}"/>`;
const st=(inner,w=10)=>`<g stroke="${K}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none">${inner}</g>`;
const say=(x,y,t,s=80,r=0,cls='say')=>`<text class="${cls}" x="${x}" y="${y}" font-size="${s}" text-anchor="middle" fill="${K}" transform="rotate(${r} ${x} ${y})">${t}</text>`;

// ---- parts (롱캣 v3 좌표) ----
const P='#f7aec4';
const W=d=>`<path class="fur" d="${d}"/>`;
const HEAD='M138,352 C128,270 232,206 402,202 C572,198 670,262 668,350 C666,432 578,500 402,500 C236,500 146,438 138,352 Z';
const earTri=(b1,a,b2,inner)=>`${W(`M${b1} L${a} L${b2} Z`)}<path fill="${P}" filter="url(#scrib)" d="${inner}"/>${st(L(`M${b1} L${a} L${b2}`),9)}`;
const earL=`<g class="earL">${earTri('186,246','204,142','286,212','M212,226 L210,178 L254,214 Z')}</g>`;
const earR=earTri('520,210','604,140','616,244','M552,214 L598,176 L596,226 Z');
const blush=`<g filter="url(#scrib)"><ellipse class="blushE" cx="224" cy="410" rx="54" ry="34"/><ellipse class="blushE" cx="582" cy="406" rx="54" ry="34"/></g>`;
const headLines=W(HEAD)+`<clipPath id="hcp"><path d="${HEAD}"/></clipPath><g clip-path="url(#hcp)"><g class="p-spots" stroke="#5b3a1c" stroke-width="6" stroke-linecap="round" fill="none"><ellipse cx="300" cy="245" rx="9" ry="8" fill="#d9963f"/><path d="M287,243 Q288,232 298,231"/><path d="M306,232 Q315,237 314,248"/><path d="M308,257 Q298,262 290,255"/><ellipse cx="402" cy="228" rx="9" ry="8" fill="#d9963f"/><path d="M389,226 Q390,215 400,214"/><path d="M408,215 Q417,220 416,231"/><path d="M410,240 Q400,245 392,238"/><ellipse cx="505" cy="245" rx="9" ry="8" fill="#d9963f"/><path d="M492,243 Q493,232 503,231"/><path d="M511,232 Q520,237 519,248"/><path d="M513,257 Q503,262 495,255"/><ellipse cx="208" cy="290" rx="9" ry="8" fill="#d9963f"/><path d="M195,288 Q196,277 206,276"/><path d="M214,277 Q223,282 222,293"/><path d="M216,302 Q206,307 198,300"/><ellipse cx="598" cy="288" rx="9" ry="8" fill="#d9963f"/><path d="M585,286 Q586,275 596,274"/><path d="M604,275 Q613,280 612,291"/><path d="M606,300 Q596,305 588,298"/><ellipse cx="345" cy="478" rx="9" ry="8" fill="#d9963f"/><path d="M332,476 Q333,465 343,464"/><path d="M351,465 Q360,470 359,481"/><path d="M353,490 Q343,495 335,488"/><ellipse cx="462" cy="478" rx="9" ry="8" fill="#d9963f"/><path d="M449,476 Q450,465 460,464"/><path d="M468,465 Q477,470 476,481"/><path d="M470,490 Q460,495 452,488"/></g><g class="p-tabby" stroke="#c4834a" stroke-width="12" stroke-linecap="round" fill="none"><path d="M372,206 L380,252"/><path d="M402,204 L402,258"/><path d="M432,206 L424,252"/><path d="M142,330 L184,336"/><path d="M144,362 L182,362"/><path d="M664,328 L622,334"/><path d="M662,358 L624,358"/></g><g class="p-patch" filter="url(#scrib)"><path fill="#bdbdbd" d="M100,190 L300,190 C330,250 330,320 296,370 C260,410 170,410 100,390 Z"/></g></g>`+blush+st(L(HEAD),10);
const nose='';
const eyesDot=`<path d="M244,326 C244,314 256,310 264,315 C272,321 270,336 260,339 C250,341 244,334 244,326 Z" fill="${K}"/><path d="M536,324 C535,312 548,309 555,314 C562,320 561,334 551,337 C541,339 536,332 536,324 Z" fill="${K}"/>`;
const mouthW=st(L('M372,424 C372,446 398,448 402,428')+L('M402,428 C406,448 432,446 432,424'),8);
const glasses=`<g class="glasses">${st(L('M196,352 C194,388 214,400 252,400 C292,400 312,390 311,354')+
 L('M492,352 C490,388 510,398 548,398 C588,398 608,388 606,350')+
 L('M311,354 C352,342 452,342 492,354')+L('M196,354 L146,344')+L('M606,350 L660,338'),8)}</g>`;
const fCalm='',fMad='',fYell='',fX='';
const head=(faces)=>`<g class="head">${earR}${earL}${headLines}${faces}${glasses}</g>`;
const tie=`<g class="vb" transform="translate(142.8,116.4) scale(.66)"><g class="tie"><path d="M396,560 L444,560 L438,594 L402,594 Z" fill="${K}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
 <g class="blade"><path d="M403,592 L437,592 L456,712 L420,752 L384,712 Z" fill="${K}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><g class="tieStripe"><clipPath id="tiecp"><path d="M396,560 L444,560 L438,594 L402,594 Z M403,592 L437,592 L456,712 L420,752 L384,712 Z"/></clipPath><g clip-path="url(#tiecp)" stroke="#e03131" stroke-width="10"><path d="M370,520 L470,564"/><path d="M370,556 L470,600"/><path d="M370,592 L470,636"/><path d="M370,628 L470,672"/><path d="M370,664 L470,708"/><path d="M370,700 L470,744"/><path d="M370,736 L470,780"/><path d="M370,772 L470,816"/></g></g></g></g></g>`;
// 몸 + 팔: 외곽선 레이어 → 흰 채움 레이어 순서로 그려서 팔 이음선이 안 보이게
const BODY='M336,470 C330,540 330,600 340,640 L484,640 C494,600 494,540 488,470 Z';
const ARML='M350,516 C318,526 292,540 278,554 C266,566 274,584 290,582 C312,576 330,568 350,560 Z';
const ARMR='M474,516 C506,526 532,540 546,554 C558,566 550,584 534,582 C512,576 494,568 474,560 Z';
const torso=(fill)=>{const a=fill?'class="fur"':'';return `<path ${a} d="${BODY}"/><g class="armL"><path ${a} d="${ARML}"/></g><g class="armR"><path ${a} d="${ARMR}"/></g>`;};
const sArms=`<g class="sArms"><g stroke="${K}" stroke-width="20" stroke-linejoin="round" fill="${K}"><path d="M262,440 C232,380 178,318 140,262 C126,240 96,246 100,272 C120,330 178,404 222,466 Z"/><path d="M544,440 C574,380 628,318 666,262 C680,240 710,246 706,272 C686,330 628,404 584,466 Z"/></g><path class="fur" d="M262,440 C232,380 178,318 140,262 C126,240 96,246 100,272 C120,330 178,404 222,466 Z"/><path class="fur" d="M544,440 C574,380 628,318 666,262 C680,240 710,246 706,272 C686,330 628,404 584,466 Z"/><path d="M104,262 Q112,254 120,258 M112,272 Q120,264 128,268" stroke="${K}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M702,262 Q694,254 686,258 M694,272 Q686,264 678,268" stroke="${K}" stroke-width="5" fill="none" stroke-linecap="round"/></g>`;
const bodyFill=`<g stroke="${K}" stroke-width="20" stroke-linejoin="round" fill="${K}">${torso(false)}</g>${torso(true)}<clipPath id="bcp"><path d="${BODY}"/></clipPath><g clip-path="url(#bcp)"><g class="p-spots" stroke="#5b3a1c" stroke-width="6" stroke-linecap="round" fill="none"><ellipse cx="360" cy="556" rx="8" ry="7" fill="#d9963f"/><path d="M348,554 Q349,544 358,543"/><path d="M365,544 Q374,549 373,559"/><path d="M367,567 Q358,571 351,565"/><ellipse cx="476" cy="556" rx="8" ry="7" fill="#d9963f"/><path d="M464,554 Q465,544 474,543"/><path d="M481,544 Q490,549 489,559"/><path d="M483,567 Q474,571 467,565"/><ellipse cx="372" cy="616" rx="8" ry="7" fill="#d9963f"/><path d="M360,614 Q361,604 370,603"/><path d="M377,604 Q386,609 385,619"/><path d="M379,627 Q370,631 363,625"/><ellipse cx="464" cy="618" rx="8" ry="7" fill="#d9963f"/><path d="M452,616 Q453,606 462,605"/><path d="M469,606 Q478,611 477,621"/><path d="M471,629 Q462,633 455,627"/></g><g class="p-tabby" stroke="#c4834a" stroke-width="12" stroke-linecap="round" fill="none"><path d="M332,530 L364,536"/><path d="M332,572 L362,576"/><path d="M492,530 L460,536"/><path d="M492,572 L462,576"/></g><g class="p-patch" filter="url(#scrib)"><path fill="#bdbdbd" d="M440,470 C510,470 520,570 486,610 C455,630 425,590 432,530 Z"/></g></g>`;
const bodyLines='';
const TAIL='M486,600 C560,596 600,560 596,500 C620,494 642,512 638,540 C630,600 572,636 486,630 Z';
const tail=`<g class="tail">${W(TAIL)}<clipPath id="tcp"><path d="${TAIL}"/></clipPath><g clip-path="url(#tcp)" filter="url(#scrib)"><path fill="${P}" d="M570,470 L660,470 L660,548 C640,556 610,552 588,540 Z"/></g><g clip-path="url(#tcp)"><g class="p-spots" stroke="#5b3a1c" stroke-width="6" stroke-linecap="round" fill="none"><ellipse cx="548" cy="604" rx="7" ry="6" fill="#d9963f"/><path d="M538,602 Q538,594 546,593"/><path d="M553,594 Q560,598 559,606"/><path d="M554,614 Q546,618 540,612"/><ellipse cx="600" cy="556" rx="7" ry="6" fill="#d9963f"/><path d="M590,554 Q590,546 598,545"/><path d="M605,546 Q612,550 611,558"/><path d="M606,566 Q598,570 592,564"/></g><g class="p-tabby" stroke="#c4834a" stroke-width="12" stroke-linecap="round" fill="none"><path d="M540,598 L546,632"/><path d="M584,580 L604,604"/></g></g>${st(L(TAIL),10)}</g>`;
const leg=(cls,d)=>`<g class="${cls}">${W(d)}${st(L(d),10)}</g>`;
const legs=leg('legA','M350,626 L348,690 C348,700 356,704 366,704 L388,704 C398,704 402,698 400,688 L398,626 Z')+
 leg('legB','M426,626 L424,688 C422,698 426,704 436,704 L458,704 C468,704 476,700 476,690 L474,626 Z');
const cat=(faces,extra='')=>`<g class="vb" transform="translate(-123,190) scale(1.35)"><g class="vb pull"><g class="whole">${tail}${legs}${bodyFill}${tie}${sArms}${head(faces)}${extra}</g></g></g>`;
const shadow=(cx=430,rx=320)=>`<ellipse cx="${cx}" cy="1150" rx="${rx}" ry="24" fill="#bdbdbd" opacity=".5" filter="blur(8px)"/>`;


const eyesG=`<g class="eyeTrack"><g class="eyesG">${eyesDot}</g></g>`;
const mFlat=st(L('M390,496 L438,496'),8);
const mTalk=`<g class="talk"><ellipse cx="414" cy="500" rx="17" ry="11" fill="#9a9a9a" stroke="${K}" stroke-width="7"/></g>`;
const mHappy=`<path d="M386,488 C390,522 438,522 442,488 C424,494 404,494 386,488 Z" fill="#9a9a9a" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>`;
const darkC=st(L('M240,348 C250,354 264,354 276,348')+L('M532,346 C542,352 556,352 568,346'),5).replace(/stroke="#1b1b1b"/,'stroke="#8d8d8d"');
const face=(m,extra='')=>eyesG+nose+m+extra;
const coin=(x,y,s=1)=>`<g transform="translate(${x},${y}) scale(${s})"><circle r="42" fill="#ffd84d" stroke="${K}" stroke-width="8"/><text x="0" y="17" text-anchor="middle" font-size="52" font-weight="700" font-family="Gaegu" fill="${K}">₩</text></g>`;


const lids=`<path d="M238,304 L278,304 L278,326 L238,326 Z M530,302 L570,302 L570,324 L530,324 Z" class="fur"/>`+st(L('M240,326 C252,323 266,323 277,326')+L('M532,324 C544,321 558,321 569,324'),7);
const bubble=(x,y,w,h,cls,t,fs=70)=>`<g class="${cls}"><path d="M${x},${y} h${w} a24,24 0 0 1 24,24 v${h-48} a24,24 0 0 1 -24,24 h-${w-60} l-30,40 l6,-40 h-${30} a24,24 0 0 1 -24,-24 v-${h-48} a24,24 0 0 1 24,-24 Z" fill="#fff" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>${say(x+w/2,y+h/2+24,t,fs)}</g>`;
const sweat=(x,y)=>`<g class="sweat"><path d="M${x},${y} C${x-12},${y+30} ${x-12},${y+50} ${x+3},${y+52} C${x+18},${y+52} ${x+16},${y+30} ${x},${y} Z" fill="#cfe6ff" stroke="${K}" stroke-width="6"/></g>`;
const star4=(x,y,s,cls='spark')=>`<g transform="translate(${x},${y}) scale(${s})"><g class="${cls}"><path d="M0,-30 C4,-6 6,-4 30,0 C6,4 4,6 0,30 C-4,6 -6,4 -30,0 C-6,-4 -4,-6 0,-30 Z" fill="#ffd84d" stroke="${K}" stroke-width="6" stroke-linejoin="round"/></g></g>`;

const meetSvg=`${shadow()}
 <g transform="translate(700,40)"><rect width="540" height="340" rx="10" fill="#fff" stroke="${K}" stroke-width="9"/>
  ${say(270,64,'4분기 실적',54)}
  ${st(L('M60,300 L480,300')+L('M60,300 L60,100'),7)}
  <rect x="100" y="230" width="60" height="70" fill="#d9d9d9" stroke="${K}" stroke-width="6"/>
  <rect x="200" y="190" width="60" height="110" fill="#d9d9d9" stroke="${K}" stroke-width="6"/>
  <rect x="300" y="250" width="60" height="50" fill="#d9d9d9" stroke="${K}" stroke-width="6"/>
  <rect x="400" y="140" width="60" height="160" fill="#d9d9d9" stroke="${K}" stroke-width="6"/>
  <g class="laser"><circle cx="200" cy="170" r="14" fill="#ff3b3b" opacity=".85"/></g></g>
 ${cat(face(mouthW))}
 ${sweat(60,470)}
 ${bubble(60,10,300,120,'b1','엄...',80)}${bubble(40,10,360,120,'b2','그러니까...',68)}${bubble(60,10,300,120,'b3','...네',80)}`;

const flame=(x,y,s=1,cls='flame')=>`<g transform="translate(${x},${y}) scale(${s})"><g class="${cls}">
 <path d="M0,22 C-30,20 -36,-8 -18,-32 C-12,-18 -6,-16 -4,-26 C0,-46 12,-58 10,-74 C34,-54 40,-22 30,-2 C26,14 14,22 0,22 Z" fill="#ff7a1a" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
 <path d="M0,18 C-16,16 -18,0 -8,-14 C-4,-6 0,-8 2,-16 C6,-26 12,-30 12,-38 C24,-26 24,-8 18,4 C14,12 8,18 0,18 Z" fill="#ffd84d"/></g></g>`;
const flames=flame(257,334,.95)+flame(549,332,.95,'flame b');
const timerSvg=`${shadow()}
 <g transform="translate(760,40)"><rect width="460" height="230" rx="30" fill="#fff" stroke="${K}" stroke-width="9"/>
  ${say(230,80,'퇴근까지',60)}
  <text class="say tclock" x="230" y="190" font-size="104" text-anchor="middle" fill="${K}">00:59:59</text></g>
 ${star4(830,480,1.1)}${star4(1240,330,1,'spark b')}
 <g class="note"><g transform="translate(140,300)">${say(0,0,'♪',110)}</g></g>
 <g class="note b"><g transform="translate(660,420)">${say(0,0,'♬',100)}</g></g>

 ${cat(flames+face(mouthW))}`;

const runSvg=`${shadow(430,300)}<g transform="translate(-10,0)">
 <g>${[0,1,2,3].map(i=>`<g class="speed ${i%2?'b':''}">${st(L(`M${860+(i%2)*40},${560+i*120} l170,0`),9)}</g>`).join('')}</g>
 <g class="dust"><g transform="translate(720,1110)"><circle r="34" fill="#fff" stroke="${K}" stroke-width="8"/></g></g>
 <g class="dust b"><g transform="translate(830,1100)"><circle r="28" fill="#fff" stroke="${K}" stroke-width="8"/></g></g>
 ${cat(face(mouthW)+`<g class="sweat2"><path d="M690,250 C680,280 680,300 695,302 C710,302 708,280 690,250 Z" fill="#cfe6ff" stroke="${K}" stroke-width="6"/></g>`)}</g>
 <g class="coinBob">${coin(860,80,1)}</g><g class="coinBob b">${coin(1200,90,.85)}</g>
 ${say(1000,330,'돈 벌러 간다!!',84,-4)}`;

const lookSvg=`${shadow()}
 ${cat(face(mouthW))}
 ${sweat(200,200)}
 <g class="t1">${say(1000,200,'?',110)}</g><g class="t2">${say(980,200,'(모르는 척)',84,4)}</g>`;

const lunchSvg=`${shadow()}
 <g class="fish"><g transform="translate(930,150)">
  <path d="M-150,0 C-100,-70 40,-70 90,0 C40,70 -100,70 -150,0 Z" fill="#cfe6ff" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>
  <path d="M90,0 L160,-55 L150,0 L160,55 Z" fill="#cfe6ff" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>
  <circle cx="-95" cy="-10" r="9" fill="${K}"/>${st(L('M-50,-30 C-40,0 -40,10 -50,30'),6)}</g></g>
 ${star4(720,90,1)}${star4(1180,300,.8,'spark')}
 ${cat(face(mouthW,`<circle cx="253" cy="319" r="6" fill="#fff"/><circle cx="545" cy="317" r="6" fill="#fff"/><circle cx="262" cy="332" r="2.5" fill="#fff"/><circle cx="554" cy="330" r="2.5" fill="#fff"/>`+star4(300,296,.75,'twk')+star4(214,312,.5,'twk b')+star4(594,292,.7,'twk b')+star4(508,306,.45,'twk'))+`<g class="vb" transform="translate(434,428) scale(.7) translate(-434,-496)"><g class="drool"><path d="M434,496 C430,540 426,590 420,630 C414,676 428,706 448,706 C470,706 482,676 474,630 C466,590 460,540 454,496 Z" fill="#dff0ff" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><ellipse cx="436" cy="660" rx="6" ry="14" fill="#fff"/></g>
   <g class="drop"><path d="M448,680 C430,708 422,728 430,742 C438,756 458,756 466,742 C474,728 466,708 448,680 Z" fill="#dff0ff" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><ellipse cx="440" cy="728" rx="4" ry="8" fill="#fff"/></g></g>`)}
 ${say(980,400,'츄릅...',90,6)}<g class="t2">${say(1010,520,'점심 언제 먹냥',58,3)}</g>`;

const chain=()=>{let o='';for(let i=0;i<10;i++){const x=300-i*38;o+= i%2? `<rect x="${x-18}" y="491" width="36" height="22" rx="6" fill="#fff" stroke="${K}" stroke-width="6"/>` : `<ellipse cx="${x}" cy="502" rx="20" ry="10" fill="#fff" stroke="${K}" stroke-width="6"/>`;}return `<g class="chain">${o}</g>`;};
const collar=`<path d="M328,486 C380,502 444,502 496,486 L498,512 C444,528 380,528 326,512 Z" fill="#fff" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><circle cx="332" cy="502" r="12" fill="none" stroke="${K}" stroke-width="5"/>`;
const nightSvg=`${shadow()}
 <g transform="translate(700,30) scale(.75)"><rect width="440" height="300" rx="8" fill="#2f3550" stroke="${K}" stroke-width="9"/>
  <path d="M330,70 C290,80 280,140 320,160 C290,170 250,140 256,100 C262,70 300,56 330,70 Z" fill="#ffe680"/>
  <circle cx="90" cy="70" r="5" fill="#fff"/><circle cx="170" cy="190" r="4" fill="#fff"/><circle cx="380" cy="240" r="5" fill="#fff"/>
  ${st(L('M220,0 L220,300')+L('M0,150 L440,150'),7)}</g>
 <g transform="translate(1050,50) scale(.75)"><rect width="300" height="120" rx="16" fill="${K}"/>
  <text class="say" x="78" y="90" font-size="84" text-anchor="middle" fill="#ff5a5a">23</text><text class="say colon" x="150" y="86" font-size="84" text-anchor="middle" fill="#ff5a5a">:</text><text class="say" x="222" y="90" font-size="84" text-anchor="middle" fill="#ff5a5a">47</text></g>
 ${cat(face(mouthW,darkC+lids),chain()+collar)}
 <g class="puff"><g transform="translate(330,470)">${say(0,0,'하...',70)}</g></g>
 ${say(1010,400,'야근중',100,0)}`;

const todoItems=['기획서 수정','디자인 QA','주간회의','퇴근하기'];
const todoBubble=()=>{
 const shape='M700,30 C860,22 1100,24 1250,32 C1278,36 1286,52 1284,80 C1288,200 1286,300 1280,372 C1276,396 1262,404 1236,404 C1060,410 900,408 770,404 L700,440 L726,402 C712,400 700,392 698,370 C694,280 692,160 696,70 C696,46 690,34 700,30 Z';
 let items='';
 todoItems.forEach((t,i)=>{const y=110+i*80;
  items+=`<g><path d="M740,${y-36} C756,${y-38} 774,${y-37} 786,${y-35} C788,${y-22} 788,${y-8} 787,${y+4} C772,${y+6} 754,${y+5} 741,${y+4} C739,${y-10} 739,${y-24} 740,${y-36} Z" fill="#fff" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
   <g class="chk chk${i}"><path d="M744,${y-18} L760,${y-2} L796,${y-50}" fill="none" stroke="#e03131" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></g>
   ${say(812,y,t,64).replace('text-anchor="middle"','text-anchor="start"')}
   <path class="strike strike${i}" pathLength="100" d="M806,${y-18} C850,${y-26} 880,${y-10} 930,${y-20} C980,${y-30} 1010,${y-12} 1060,${y-22} C1090,${y-28} 1110,${y-16} 1130,${y-20}" fill="none" stroke="${K}" stroke-width="8" stroke-linecap="round"/></g>`;});
 return `<path d="${shape}" fill="#fff" stroke="${K}" stroke-width="9" stroke-linejoin="round" stroke-dasharray="300 8 140 6 420 10 200 5"/>
  <path d="${shape}" fill="none" stroke="${K}" stroke-width="4" stroke-linejoin="round" transform="translate(4,-3)" stroke-dasharray="90 60 150 120 60 90"/>${items}`;};
const todoCSS=todoItems.map((_,i)=>{const a=14+i*20,b=a+3,c=b+6;return `
.todo .chk${i}{animation:chk${i} 6s steps(1) infinite}
@keyframes chk${i}{0%{opacity:0}${a}%{opacity:1}96%{opacity:0}}
.todo .strike${i}{stroke-dasharray:100;animation:stk${i} 6s linear infinite}
@keyframes stk${i}{0%,${b}%{stroke-dashoffset:100}${c}%,95%{stroke-dashoffset:0}96%,100%{stroke-dashoffset:100}}`}).join('');
document.head.insertAdjacentHTML('beforeend',`<style>${todoCSS}.meet .legA,.look .legA,.lunch .legA,.todo .legA{transform-origin:50% 0%;animation:shuffle 1.5s steps(1) infinite}
.meet .legB,.look .legB,.lunch .legB,.todo .legB{transform-origin:50% 0%;animation:shuffle 1.5s steps(1) infinite -.75s}
.night .legA{transform-origin:50% 0%;animation:shuffle 2s steps(1) infinite}.night .legB{transform-origin:50% 0%;animation:shuffle 2s steps(1) infinite -1s}
.timer .legA{transform-origin:50% 0%;animation:shuffle .8s steps(1) infinite}.timer .legB{transform-origin:50% 0%;animation:shuffle .8s steps(1) infinite -.4s}
@keyframes shuffle{0%{transform:none}30%{transform:translateY(-10px) rotate(-5deg)}45%{transform:translateY(-4px) rotate(3deg)}60%,100%{transform:none}}
.timer .flame{transform-origin:50% 100%;animation:flick .4s steps(1) infinite}
.timer .flame.b{animation-delay:-.2s}
@keyframes flick{0%{transform:none}25%{transform:scale(1.12,.86) skewX(-6deg)}50%{transform:scale(.92,1.12)}75%{transform:scale(1.06,.94) skewX(6deg)}}
.lunch .twk{transform-origin:50% 50%;animation:twk .6s steps(1) infinite}
.lunch .twk.b{animation-delay:-.3s}
@keyframes twk{0%{transform:scale(.4)}33%{transform:scale(1.15)}66%{transform:scale(.8)}}
.default .whole{transform-origin:50% 100%;animation:breathe 2s steps(4) infinite}
@keyframes breathe{50%{transform:scale(1.012,.98)}}
.default .eyesG{animation:blink 3s steps(1) infinite}
@keyframes blink{0%,90%{transform:none}93%{transform:scaleY(.15)}97%,100%{transform:none}}
.default .tail{transform-origin:0% 100%;animation:sway 1.5s ease-in-out infinite alternate}
@keyframes sway{to{transform:rotate(-10deg)}}
.default .earL{transform-origin:100% 100%;animation:earT 3s steps(1) infinite}
@keyframes earT{0%,60%{transform:none}63%{transform:rotate(12deg)}66%,100%{transform:none}}
.default .legA,.money .legA{transform-origin:50% 0%;animation:shuffle 1.5s steps(1) infinite}
.default .legB,.money .legB{transform-origin:50% 0%;animation:shuffle 1.5s steps(1) infinite -.75s}
.commute .whole{animation:walkBob .6s steps(3) infinite}
@keyframes walkBob{0%,100%{transform:none}50%{transform:translateY(-10px) rotate(-1deg)}}
.commute .legA{transform-origin:50% 0%;animation:walk 1.2s linear infinite}
.commute .legB{transform-origin:50% 0%;animation:walk 1.2s linear infinite -.6s}
@keyframes walk{0%,100%{transform:rotate(16deg)}50%{transform:rotate(-16deg)}}
.commute .head{transform-origin:50% 100%;transform:rotate(3deg) translateY(8px)}
.commute .ground{animation:ground 1.2s linear infinite}
@keyframes ground{0%{transform:translateX(-200px)}100%{transform:translateX(180px)}}
.commute .zz{animation:zz 2.4s steps(6) infinite}.commute .zz.b{animation-delay:-1.2s}
@keyframes zz{0%{transform:translate(0,0);opacity:0}15%{opacity:1}100%{transform:translate(60px,-120px);opacity:0}}
.money .eyesG{animation:none}
.money .whole{transform-origin:50% 100%;animation:breathe 1s steps(2) infinite}
</style>`);
const todoSvg=`${shadow()}${todoBubble()}${cat(face(mouthW))}`;

// ---- 디폴트 ----
const defaultSvg=`${shadow()}${cat(face(mouthW))}`;
// ---- 출근중 ----
const commuteSvg=`${shadow()}
 <g>${[0,1,2].map(i=>`<g class="ground g${i}">${st(L(`M${200+i*380},1180 l90,0`),8)}</g>`).join('')}</g>
 ${cat(face(mouthW,lids))}
 <g class="zz"><g transform="translate(760,330)">${say(0,0,'z',80)}</g></g><g class="zz b"><g transform="translate(820,270)">${say(0,0,'Z',100)}</g></g>
 ${say(1030,420,'출근중...',100,-3)}`;
// ---- 실시간 월급 ----
const flatCoin=(x,y)=>`<ellipse cx="${x}" cy="${y+10}" rx="70" ry="22" fill="#e6b52e" stroke="${K}" stroke-width="7"/><ellipse cx="${x}" cy="${y}" rx="70" ry="22" fill="#ffd84d" stroke="${K}" stroke-width="7"/>`;
const moneySvg=`${shadow()}
 <g transform="translate(690,30)"><rect width="420" height="250" rx="30" fill="#fff" stroke="${K}" stroke-width="9"/>
  ${say(210,80,'오늘 번 돈',58)}
  <text class="say money" x="210" y="200" font-size="84" text-anchor="middle" fill="${K}">₩ 84,560</text></g>
 ${cat(face(mouthW))}
 <g>${[0,1,2,3,4].map(i=>flatCoin(1200,1130-i*30)).join('')}</g>
 ${[0,1,2].map(i=>`<g class="cf cf${i}">${coin(1200,-60,1.1)}</g><g class="plus plus${i}">${say(1150,880,'+₩',72,-6)}</g>`).join('')}`;
const moneyCSS=[0,1,2].map(i=>`
.money .cf${i}{animation:cf 3s linear infinite ${-i}s}
.money .plus${i}{animation:plus 3s steps(1) infinite ${-i}s}`).join('');
document.head.insertAdjacentHTML('beforeend',`<style>${moneyCSS}
@keyframes cf{0%{transform:translateY(0);opacity:1}30%{transform:translateY(1000px);opacity:1}31%,100%{transform:translateY(1000px);opacity:0}}
@keyframes plus{0%,29%{opacity:0;transform:none}30%{opacity:1;transform:none}40%{opacity:1;transform:translateY(-40px)}50%,100%{opacity:0}}
.default .whole{transform-origin:50% 100%;animation:breathe 2s steps(4) infinite}
@keyframes breathe{50%{transform:scale(1.012,.98)}}
.default .eyesG{animation:blink 3s steps(1) infinite}
@keyframes blink{0%,90%{transform:none}93%{transform:scaleY(.15)}97%,100%{transform:none}}
.default .tail{transform-origin:0% 100%;animation:sway 1.5s ease-in-out infinite alternate}
@keyframes sway{to{transform:rotate(-10deg)}}
.default .earL{transform-origin:100% 100%;animation:earT 3s steps(1) infinite}
@keyframes earT{0%,60%{transform:none}63%{transform:rotate(12deg)}66%,100%{transform:none}}
.default .legA,.money .legA{transform-origin:50% 0%;animation:shuffle 1.5s steps(1) infinite}
.default .legB,.money .legB{transform-origin:50% 0%;animation:shuffle 1.5s steps(1) infinite -.75s}
.commute .whole{animation:walkBob .6s steps(3) infinite}
@keyframes walkBob{0%,100%{transform:none}50%{transform:translateY(-10px) rotate(-1deg)}}
.commute .legA{transform-origin:50% 0%;animation:walk 1.2s linear infinite}
.commute .legB{transform-origin:50% 0%;animation:walk 1.2s linear infinite -.6s}
@keyframes walk{0%,100%{transform:rotate(16deg)}50%{transform:rotate(-16deg)}}
.commute .head{transform-origin:50% 100%;transform:rotate(3deg) translateY(8px)}
.commute .ground{animation:ground 1.2s linear infinite}
@keyframes ground{0%{transform:translateX(-200px)}100%{transform:translateX(180px)}}
.commute .zz{animation:zz 2.4s steps(6) infinite}.commute .zz.b{animation-delay:-1.2s}
@keyframes zz{0%{transform:translate(0,0);opacity:0}15%{opacity:1}100%{transform:translate(60px,-120px);opacity:0}}
.money .eyesG{animation:none}
.money .whole{transform-origin:50% 100%;animation:breathe 1s steps(2) infinite}
</style>`);


// ---- 키보드 꾹꾹이 ----
const keyboard=()=>{let k='';for(let r=0;r<3;r++)for(let c=0;c<9;c++){k+=`<rect x="${268+c*33+(r%2)*10}" y="${644+r*20}" width="26" height="14" rx="3" fill="#fff" stroke="${K}" stroke-width="3"/>`;}
 return `<g class="kb"><path d="M250,632 C330,626 500,626 580,632 L592,710 C500,716 330,716 238,710 Z" fill="#e9e6df" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>${k}</g>`;};
const paw=(cls,d)=>`<g class="${cls}"><path class="fur" d="${d}" stroke="${K}" stroke-width="9" stroke-linejoin="round"/></g>`;
const frontPaws=paw('kpL','M350,520 C338,556 326,596 318,628 C314,644 340,652 346,638 C356,604 366,566 374,528 Z')+paw('kpR','M474,520 C486,556 498,596 506,628 C510,644 484,652 478,638 C468,604 458,566 450,528 Z');
const kneadSvg=`${shadow()}
 ${cat(face(mouthW),keyboard()+frontPaws)}
 <g class="kk1">${say(150,520,'꾹',90,-8)}</g><g class="kk2">${say(720,500,'꾹!',90,8)}</g>
 ${say(990,380,'타닥타닥...',80,-3)}`;
const scenes=[
 {cls:'default',name:'디폴트',svg:defaultSvg},
 {cls:'run',name:'돈벌기',svg:runSvg},
 {cls:'meet',name:'회의중',svg:meetSvg},
 {cls:'commute',name:'출근중',svg:commuteSvg},
 {cls:'lunch',name:'점심시간',svg:lunchSvg},
 {cls:'timer',name:'퇴근 1시간 전',svg:timerSvg},
 {cls:'night',name:'야근중',svg:nightSvg},
 {cls:'todo',name:'투두 브리핑',svg:todoSvg},
 {cls:'money',name:'실시간 월급',svg:moneySvg},
 {cls:'knead',name:'키보드 꾹꾹이',svg:kneadSvg},
];
const svgOf=s=>{const m=s.svg.match(/<ellipse[^>]*filter="blur\(8px\)"\/>/);const sh=m?m[0]:'';return `<svg class="${s.cls} scene" viewBox="0 0 1300 1220">${sh}<g class="jit"><g filter="url(#wob)"><g filter="url(#crayon)">${s.svg.replace(sh,'')}</g></g></g></svg>`;};
window.CAT={scenes,svgOf,byCls:Object.fromEntries(scenes.map(s=>[s.cls,s])),shadow,cat,face,mouthW,say,K,st,L};
