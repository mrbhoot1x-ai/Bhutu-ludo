
/* BHUTU LUDO - MOBILE BOARD UI */
(function(){

const colors=[
  {name:'RED',hex:'#e83d3d',seat:1,home:[28,66]},
  {name:'GREEN',hex:'#39b85a',seat:2,home:[28,35]},
  {name:'YELLOW',hex:'#f3c52d',seat:3,home:[72,35]},
  {name:'BLUE',hex:'#3288e8',seat:4,home:[72,66]}
];

let activePlayers=[];
let activeTurn=0;
let rolling=false;

function addStyles(){
 if(document.getElementById('ludoBoardStyles')) return;

 const s=document.createElement('style');
 s.id='ludoBoardStyles';

 s.textContent=`
#ludoGame{
 position:fixed;
 inset:0;
 z-index:50;
 background:radial-gradient(#397ec0,#102d59);
 overflow:hidden;
 color:#17345b;
 font-family:Arial,sans-serif;
}

#ludoGame *{box-sizing:border-box}

#ludoGame .lg-wrap{
 width:100%;
 height:100%;
 height:100dvh;
 padding:8px 10px;
 display:flex;
 flex-direction:column;
 align-items:center;
 justify-content:space-evenly;
 gap:7px;
}

#ludoGame .lg-top{
 width:100%;
 display:flex;
 align-items:center;
 justify-content:space-between;
 color:white;
 gap:5px;
}

#ludoGame .lg-back{
 border:2px solid #b9dcff;
 background:#1769b5;
 color:white;
 border-radius:12px;
 padding:9px 12px;
 font-size:15px;
 font-weight:800;
 white-space:nowrap;
}

#ludoGame .lg-title{
 font-size:clamp(15px,4.5vw,21px);
 font-weight:900;
 letter-spacing:1px;
}

#ludoGame .lg-count{
 font-size:14px;
 white-space:nowrap;
}

#ludoGame .lg-turn{
 background:#ffffffed;
 border-radius:12px;
 padding:9px;
 width:100%;
 text-align:center;
 font-size:14px;
 font-weight:900;
 flex-shrink:0;
}

#ludoGame .lg-player-row{
 width:100%;
 display:grid;
 grid-template-columns:1fr 1fr;
 gap:8px;
 flex-shrink:0;
}

#ludoGame .lg-player{
 min-width:0;
 min-height:65px;
 border:2px solid #ffffff;
 border-radius:12px;
 background:#f2f5fa;
 padding:7px;
 display:flex;
 align-items:center;
 gap:6px;
 box-shadow:0 3px 5px #071c3b55;
}

#ludoGame .lg-player.active{
 border:3px solid #ffc94c;
 background:#fff;
}

#ludoGame .lg-profile{
 width:34px;
 height:34px;
 flex-shrink:0;
 border-radius:50%;
 display:flex;
 align-items:center;
 justify-content:center;
 color:white;
 font-weight:900;
 font-size:14px;
 border:2px solid white;
 box-shadow:0 2px 5px #0005;
}

#ludoGame .lg-player-info{
 min-width:0;
 flex:1;
 overflow:hidden;
}

#ludoGame .lg-player-name{
 font-size:12px;
 font-weight:900;
 white-space:nowrap;
 overflow:hidden;
 text-overflow:ellipsis;
}

#ludoGame .lg-player-status{
 font-size:10px;
 margin-top:4px;
 color:#61718a;
}

#ludoGame .lg-dice{
 width:43px;
 height:43px;
 flex-shrink:0;
 border:0;
 padding:2px;
 background:transparent;
}

#ludoGame .lg-dice img{
 width:100%;
 height:100%;
 object-fit:contain;
}

#ludoGame .lg-dice:disabled{
 opacity:.65;
}

#ludoGame .lg-board{
 width:min(88vw, 48dvh);
 max-width:420px;
 aspect-ratio:1/1;
 flex-shrink:1;
 min-height:0;
 position:relative;
 background:url('ludo-assets/board/BG_playArea.png') center/100% 100% no-repeat;
 border-radius:12px;
 overflow:hidden;
 filter:drop-shadow(0 5px 8px #061a3c66);
}

#ludoGame .lg-token{
 position:absolute;
 width:clamp(14px,5vw,23px);
 height:clamp(19px,6vw,29px);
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

#ludoGame .lg-exit{
 width:100%;
 border:0;
 border-radius:12px;
 padding:11px;
 background:#d84c4c;
 color:white;
 font-weight:900;
 font-size:14px;
 flex-shrink:0;
}

@media(max-height:650px){
 #ludoGame .lg-wrap{gap:4px;padding:5px 8px}
 #ludoGame .lg-player{min-height:50px;padding:4px}
 #ludoGame .lg-profile{width:27px;height:27px}
 #ludoGame .lg-dice{width:34px;height:34px}
 #ludoGame .lg-board{width:min(75vw,42dvh)}
 #ludoGame .lg-turn{padding:6px}
}
`;

 document.head.appendChild(s);
}

function build(players,maxPlayers){

 addStyles();

 const old=document.getElementById('ludoGame');
 if(old) old.remove();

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

  <div class="lg-player-row" id="lgTopPlayers"></div>

  <div class="lg-board" id="lgBoard"></div>

  <div class="lg-player-row" id="lgBottomPlayers"></div>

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

 activePlayers.forEach(p=>{
  for(let k=0;k<4;k++){
   const token=document.createElement('div');
   token.className='lg-token';
   token.style.background=
    `radial-gradient(circle at 35% 25%,#fff,${p.color.hex} 42%,${p.color.hex} 75%,#333)`;

   const offsets=[
    [-4,-4],[4,-4],[-4,4],[4,4]
   ];

   token.style.left=(p.color.home[0]+offsets[k][0])+'%';
   token.style.top=(p.color.home[1]+offsets[k][1])+'%';
   board.appendChild(token);
  }
 });

 const top=screen.querySelector('#lgTopPlayers');
 const bottom=screen.querySelector('#lgBottomPlayers');

 function makePanel(seat){
  const p=activePlayers.find(x=>x.seat===seat);
  const c=colors[seat-1];

  const el=document.createElement('div');
  el.className='lg-player';
  el.dataset.seat=seat;

  if(p){
   el.innerHTML=`
    <div class="lg-profile" style="background:${c.hex}">
     ${p.player_name.charAt(0).toUpperCase()}
    </div>
    <div class="lg-player-info">
     <div class="lg-player-name"></div>
     <div class="lg-player-status">Waiting turn</div>
    </div>
    <button class="lg-dice" disabled>
     <img src="ludo-assets/dice/ic_dice_wait.png">
    </button>
   `;
   el.querySelector('.lg-player-name').textContent=p.player_name;
  }else{
   el.innerHTML=`
    <div class="lg-profile" style="background:${c.hex}">?</div>
    <div class="lg-player-info">
     <div class="lg-player-name">Waiting</div>
     <div class="lg-player-status">Empty seat</div>
    </div>
   `;
  }

  return el;
 }

 top.appendChild(makePanel(2));
 top.appendChild(makePanel(3));
 bottom.appendChild(makePanel(1));
 bottom.appendChild(makePanel(4));

 const rollButton=document.createElement('button');
 rollButton.id='lgRoll';
 rollButton.className='lg-dice';
 rollButton.style.display='none';

 function updateTurn(){
  const p=activePlayers[activeTurn];
  if(!p)return;

  screen.querySelector('#lgTurn').textContent=
   p.player_name+"'s turn";

  screen.querySelectorAll('.lg-player').forEach(el=>{
   const seat=Number(el.dataset.seat);
   const isActive=seat===p.seat;

   el.classList.toggle('active',isActive);

   const status=el.querySelector('.lg-player-status');
   if(status && activePlayers.some(x=>x.seat===seat)){
    status.textContent=isActive?'Your turn':'Waiting turn';
   }

   const dice=el.querySelector('.lg-dice');
   if(dice){
    dice.disabled=!isActive || rolling;
    dice.innerHTML=
     '<img src="ludo-assets/dice/'+
     (isActive?'ic_dice_go.png':'ic_dice_wait.png')+'">';
   }
  });
 }

 screen.querySelectorAll('.lg-player').forEach(el=>{
  const dice=el.querySelector('.lg-dice');
  if(dice){
   dice.addEventListener('click',()=>{
    if(rolling)return;
    if(Number(el.dataset.seat)!==activePlayers[activeTurn]?.seat)return;

    rolling=true;
    updateTurn();

    let value=Math.floor(Math.random()*6)+1;
    let ticks=0;

    const img=dice.querySelector('img');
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
  }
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
