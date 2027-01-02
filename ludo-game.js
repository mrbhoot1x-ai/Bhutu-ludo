
/* BHUTU LUDO - FULL MOBILE BOARD */
(function(){

const colors=[
 {name:'RED',hex:'#e83d3d',seat:1},
 {name:'GREEN',hex:'#39b85a',seat:2},
 {name:'YELLOW',hex:'#f3c52d',seat:3},
 {name:'BLUE',hex:'#3288e8',seat:4}
];

let activePlayers=[];
let activeTurn=0;
let rolling=false;

function addStyles(){
 if(document.getElementById('ludoBoardStyles'))return;

 const s=document.createElement('style');
 s.id='ludoBoardStyles';

 s.textContent=`
#ludoGame{
 position:fixed;
 inset:0;
 z-index:50;
 overflow:hidden;
 background:radial-gradient(#397ec0,#102d59);
 color:#17345b;
 font-family:Arial,sans-serif;
}

#ludoGame *{box-sizing:border-box}

#ludoGame .lg-wrap{
 width:100%;
 height:100%;
 height:100dvh;
 padding:7px 8px;
 display:flex;
 flex-direction:column;
 align-items:center;
 justify-content:space-around;
 gap:5px;
}

#ludoGame .lg-top{
 width:100%;
 display:flex;
 align-items:center;
 justify-content:space-between;
 gap:4px;
 color:white;
 flex-shrink:0;
}

#ludoGame .lg-back{
 border:2px solid #b9dcff;
 background:#1769b5;
 color:white;
 border-radius:12px;
 padding:9px 11px;
 font-size:14px;
 font-weight:800;
 white-space:nowrap;
}

#ludoGame .lg-title{
 font-size:clamp(15px,4.5vw,21px);
 font-weight:900;
 letter-spacing:1px;
}

#ludoGame .lg-count{
 font-size:13px;
 white-space:nowrap;
}

#ludoGame .lg-turn{
 background:#ffffffed;
 border-radius:13px;
 padding:9px;
 width:100%;
 text-align:center;
 font-size:14px;
 font-weight:900;
 flex-shrink:0;
}

#ludoGame .lg-board{
 width:min(94vw,660px,calc(100dvh - 230px));
 aspect-ratio:1/1;
 flex-shrink:1;
 min-height:0;
 position:relative;
 background:url('ludo-assets/board/BG_playArea.png') center/100% 100% no-repeat;
 border-radius:13px;
 filter:drop-shadow(0 5px 8px #061a3c66);
 overflow:hidden;
}

/* GOTI */
#ludoGame .lg-token{
 position:absolute;
 width:5.5%;
 height:7%;
 border-radius:45% 45% 42% 42%;
 border:2px solid white;
 transform:translate(-50%,-50%);
 box-shadow:0 3px 5px #0008;
 z-index:3;
}

#ludoGame .lg-token:before{
 content:'';
 position:absolute;
 width:65%;
 height:65%;
 left:17%;
 top:-38%;
 border-radius:50%;
 background:inherit;
 border:2px solid white;
 box-shadow:inset -2px -2px 3px #0003;
}

#ludoGame .lg-token:after{
 content:'';
 position:absolute;
 left:20%;
 top:15%;
 width:60%;
 height:25%;
 border-radius:50%;
 background:#ffffff99;
}

/* PLAYER PANEL - HOME BASE KE ANDAR */
#ludoGame .lg-home-panel{
 position:absolute;
 width:30%;
 height:11%;
 padding:2px;
 border:1.5px solid #ffffffbd;
 border-radius:9px;
 display:flex;
 align-items:center;
 justify-content:space-around;
 gap:2px;
 z-index:5;
 box-shadow:0 2px 5px #0004;
}

#ludoGame .lg-home-panel.active{
 outline:3px solid #ffc94c;
 box-shadow:0 0 9px #ffdf6a;
}

#ludoGame .lg-home-panel.green{
 left:3%;
 top:25%;
 background:#39b85acb;
}

#ludoGame .lg-home-panel.yellow{
 right:3%;
 top:25%;
 background:#f3c52dcc;
}

#ludoGame .lg-home-panel.red{
 left:3%;
 bottom:3%;
 background:#e83d3dcc;
}

#ludoGame .lg-home-panel.blue{
 right:3%;
 bottom:3%;
 background:#3288e8cc;
}

#ludoGame .lg-user{
 min-width:0;
 display:flex;
 flex-direction:column;
 align-items:center;
 justify-content:center;
 flex:1;
 overflow:hidden;
}

#ludoGame .lg-profile{
 width:clamp(20px,5.5vw,32px);
 height:clamp(20px,5.5vw,32px);
 flex-shrink:0;
 border-radius:50%;
 display:flex;
 align-items:center;
 justify-content:center;
 color:white;
 font-weight:900;
 font-size:12px;
 border:2px solid white;
 box-shadow:0 2px 4px #0005;
}

#ludoGame .lg-name{
 width:100%;
 font-size:clamp(8px,2.4vw,12px);
 font-weight:900;
 text-align:center;
 white-space:nowrap;
 overflow:hidden;
 text-overflow:ellipsis;
 color:#fff;
 text-shadow:0 1px 2px #333;
 margin-top:2px;
}

#ludoGame .lg-status{
 font-size:8px;
 color:white;
 white-space:nowrap;
}

#ludoGame .lg-dice{
 width:clamp(30px,10vw,48px);
 height:clamp(30px,10vw,48px);
 flex-shrink:0;
 border:0;
 padding:1px;
 background:transparent;
}

#ludoGame .lg-dice img{
 width:100%;
 height:100%;
 object-fit:contain;
}

#ludoGame .lg-dice:disabled{
 opacity:.85;
}

#ludoGame .lg-exit{
 width:100%;
 border:0;
 border-radius:12px;
 padding:12px 8px;
 background:#d84c4c;
 color:white;
 font-weight:900;
 font-size:14px;
 flex-shrink:0;
}

@media(max-height:700px){
 #ludoGame .lg-wrap{gap:3px;padding:4px 7px}
 #ludoGame .lg-turn{padding:6px}
 #ludoGame .lg-board{
  width:min(90vw,calc(100dvh - 190px));
 }
 #ludoGame .lg-home-panel{height:12%}
 #ludoGame .lg-exit{padding:8px}
}
`;

 document.head.appendChild(s);
}

function build(players,maxPlayers){

 addStyles();

 const old=document.getElementById('ludoGame');
 if(old)old.remove();

 const screen=document.createElement('div');
 screen.id='ludoGame';

 screen.innerHTML=`
 <div class="lg-wrap">

  <div class="lg-top">
   <button class="lg-back" id="lgBack">← ROOM</button>
   <div class="lg-title">BHUTU LUDO</div>
   <div class="lg-count">${maxPlayers} PLAYERS</div>
  </div>

  <div class="lg-turn" id="lgTurn">Game started</div>

  <div class="lg-board" id="lgBoard"></div>

  <button class="lg-exit" id="lgExit">LEAVE GAME / ROOM</button>

 </div>
 `;

 document.body.appendChild(screen);

 activePlayers=players.slice(0,maxPlayers).map((p,i)=>{
  const seat=Number(p.seat)||i+1;
  return {
   player_name:p.player_name||'Player',
   seat:seat,
   color:colors.find(c=>c.seat===seat)||colors[i]
  };
 });

 activeTurn=0;
 rolling=false;

 const board=screen.querySelector('#lgBoard');

 // FOUR HOME BASES AND THEIR TOKENS
 const tokenPositions={
  1:[[12,74],[24,74],[12,83],[24,83]],
  2:[[12,12],[24,12],[12,21],[24,21]],
  3:[[76,12],[88,12],[76,21],[88,21]],
  4:[[76,74],[88,74],[76,83],[88,83]]
 };

 activePlayers.forEach(p=>{
  tokenPositions[p.seat].forEach(pos=>{
   const token=document.createElement('div');
   token.className='lg-token';

   token.style.background=
    `radial-gradient(circle at 35% 25%,#fff,${p.color.hex} 42%,${p.color.hex} 75%,#333)`;

   token.style.left=pos[0]+'%';
   token.style.top=pos[1]+'%';

   board.appendChild(token);
  });
 });

 // PLAYER PANEL INSIDE EACH COLOUR HOME
 colors.forEach(c=>{

  const p=activePlayers.find(x=>x.seat===c.seat);

  const panel=document.createElement('div');
  panel.className='lg-home-panel '+c.name.toLowerCase();
  panel.dataset.seat=c.seat;

  const name=p?p.player_name:'Waiting';
  const initial=p?name.charAt(0).toUpperCase():'?';

  panel.innerHTML=`
   <div class="lg-user">
    <div class="lg-profile" style="background:${c.hex}">
     ${initial}
    </div>
    <div class="lg-name"></div>
    <div class="lg-status">${p?'Waiting turn':'Empty seat'}</div>
   </div>

   <button class="lg-dice" ${p?'':'disabled'}>
    <img src="ludo-assets/dice/ic_dice_wait.png">
   </button>
  `;

  panel.querySelector('.lg-name').textContent=name;

  board.appendChild(panel);
 });

 function updateTurn(){

  const p=activePlayers[activeTurn];
  if(!p)return;

  screen.querySelector('#lgTurn').textContent=
   p.player_name+"'s turn";

  screen.querySelectorAll('.lg-home-panel').forEach(panel=>{

   const seat=Number(panel.dataset.seat);
   const isActive=seat===p.seat;

   panel.classList.toggle('active',isActive);

   const status=panel.querySelector('.lg-status');
   const dice=panel.querySelector('.lg-dice');

   if(activePlayers.some(x=>x.seat===seat)){
    status.textContent=isActive?'Your turn':'Waiting turn';
    dice.disabled=!isActive||rolling;

    dice.querySelector('img').src=
     'ludo-assets/dice/'+
     (isActive?'ic_dice_go.png':'ic_dice_wait.png');
   }
  });
 }

 screen.querySelectorAll('.lg-home-panel').forEach(panel=>{

  const dice=panel.querySelector('.lg-dice');

  dice.addEventListener('click',()=>{

   if(rolling)return;

   if(Number(panel.dataset.seat)!==
      activePlayers[activeTurn]?.seat)return;

   rolling=true;
   updateTurn();

   const value=Math.floor(Math.random()*6)+1;
   const img=dice.querySelector('img');
   let ticks=0;

   const timer=setInterval(()=>{

    const n=Math.floor(Math.random()*6)+1;

    img.src='ludo-assets/dice/ic_dice_point_'+n+'.png';

    ticks++;

    if(ticks>=8){

     clearInterval(timer);

     img.src='ludo-assets/dice/ic_dice_point_'+value+'.png';

     screen.querySelector('#lgTurn').textContent=
      activePlayers[activeTurn].player_name+
      ' rolled '+value+
      (value===6?'. Roll again!':'. Turn passes after this roll.');

     setTimeout(()=>{

      if(value!==6){
       activeTurn=(activeTurn+1)%activePlayers.length;
      }

      rolling=false;
      updateTurn();

     },1200);
    }

   },80);
  });
 });

 screen.querySelector('#lgBack').onclick=()=>{
  screen.style.display='none';
 };

 screen.querySelector('#lgExit').onclick=()=>{
  screen.style.display='none';
  const leave=document.getElementById('leaveBtn');
  if(leave)leave.click();
 };

 screen.style.display='block';
 updateTurn();
}

window.showLudoBoard=build;

})();
