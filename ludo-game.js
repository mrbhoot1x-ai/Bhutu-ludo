
/* BHUTU LUDO - PLAYER CARDS OUTSIDE BOARD */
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
 const old=document.getElementById('ludoBoardStyles');
 if(old)old.remove();

 const s=document.createElement('style');
 s.id='ludoBoardStyles';
 s.textContent=`
#ludoGame{
 position:fixed;
 inset:0;
 z-index:50;
 overflow:auto;
 background:radial-gradient(#397ec0,#102d59);
 color:white;
 font-family:Arial,sans-serif;
}

#ludoGame *{box-sizing:border-box}

#ludoGame .lg-wrap{
 width:100%;
 min-height:100%;
 min-height:100dvh;
 padding:12px 14px 18px;
 display:flex;
 flex-direction:column;
 align-items:center;
 justify-content:space-evenly;
 gap:10px;
}

#ludoGame .lg-top{
 width:100%;
 display:flex;
 align-items:center;
 justify-content:space-between;
 gap:5px;
 flex-shrink:0;
}

#ludoGame .lg-back{
 border:2px solid #b9dcff;
 background:#1769b5;
 color:white;
 border-radius:13px;
 padding:10px 12px;
 font-size:14px;
 font-weight:800;
 white-space:nowrap;
}

#ludoGame .lg-title{
 font-size:clamp(15px,4.5vw,21px);
 font-weight:900;
 letter-spacing:1px;
 white-space:nowrap;
}

#ludoGame .lg-count{
 font-size:13px;
 white-space:nowrap;
}

#ludoGame .lg-arena{
 width:min(94vw,660px,calc(100dvh - 360px));
 display:flex;
 flex-direction:column;
 gap:7px;
 flex-shrink:0;
}

#ludoGame .lg-player-row{
 width:100%;
 display:flex;
 justify-content:space-between;
 align-items:center;
 gap:8px;
 height:70px;
 flex-shrink:0;
}

#ludoGame .lg-board{
 width:100%;
 aspect-ratio:1/1;
 position:relative;
 background:url('ludo-assets/board/BG_playArea.png') center/100% 100% no-repeat;
 border-radius:13px;
 filter:drop-shadow(0 5px 8px #061a3c66);
 overflow:hidden;
 flex-shrink:0;
}

/* PLAYER CARDS */
#ludoGame .lg-home-panel{
 width:31%;
 height:66px;
 padding:5px 7px;
 border:2px solid #ffffffd9;
 border-radius:15px;
 display:flex;
 align-items:center;
 justify-content:space-between;
 gap:4px;
 box-shadow:0 3px 7px #0005;
 flex-shrink:0;
}

#ludoGame .lg-home-panel.active{
 outline:3px solid #ffd45b;
 box-shadow:0 0 12px #ffdf6a;
}

#ludoGame .lg-home-panel.green{background:#27a953}
#ludoGame .lg-home-panel.yellow{background:#d9ae22}
#ludoGame .lg-home-panel.red{background:#d94145}
#ludoGame .lg-home-panel.blue{background:#278acb}

#ludoGame .lg-user{
 min-width:0;
 flex:1;
 display:flex;
 flex-direction:column;
 align-items:center;
 justify-content:center;
 overflow:visible;
}

#ludoGame .lg-profile{
 width:35px;
 height:35px;
 flex-shrink:0;
 border-radius:50%;
 display:flex;
 align-items:center;
 justify-content:center;
 color:white;
 font-weight:900;
 font-size:16px;
 border:3px solid white;
 box-shadow:0 2px 4px #0005;
}

#ludoGame .lg-name{
 width:100%;
 font-size:clamp(10px,2.8vw,13px);
 font-weight:900;
 text-align:center;
 white-space:normal;
 overflow:visible;
 text-overflow:clip;
 line-height:1.05;
 color:white;
 text-shadow:0 1px 2px #333;
 margin-top:3px;
}

#ludoGame .lg-dice{
 width:48px;
 height:48px;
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
 opacity:.9;
}

/* TOKENS */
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

#ludoGame .lg-exit{
 width:100%;
 max-width:660px;
 border:0;
 border-radius:13px;
 padding:14px 8px;
 background:#d84c4c;
 color:white;
 font-weight:900;
 font-size:15px;
 flex-shrink:0;
}

@media(max-height:850px){
 #ludoGame .lg-wrap{
  justify-content:flex-start;
  gap:9px;
  padding-top:8px;
 }
 #ludoGame .lg-arena{
  width:min(92vw,calc(100dvh - 270px));
 }
 #ludoGame .lg-player-row{height:58px}
 #ludoGame .lg-home-panel{height:56px}
 #ludoGame .lg-profile{width:29px;height:29px}
 #ludoGame .lg-dice{width:42px;height:42px}
 #ludoGame .lg-exit{padding:10px}
}
`;

 document.head.appendChild(s);
}

function build(players,maxPlayers){

 addStyles();

 const old=document.getElementById('ludoGame');
 if(old)old.remove();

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

 const screen=document.createElement('div');
 screen.id='ludoGame';

 screen.innerHTML=`
 <div class="lg-wrap">

  <div class="lg-top">
   <button class="lg-back" id="lgBack">← ROOM</button>
   <div class="lg-title">BHUTU LUDO</div>
   <div class="lg-count">${maxPlayers} PLAYERS</div>
  </div>

  <div class="lg-arena">

   <div class="lg-player-row" id="lgTopPlayers"></div>

   <div class="lg-board" id="lgBoard"></div>

   <div class="lg-player-row" id="lgBottomPlayers"></div>

  </div>

  <button class="lg-exit" id="lgExit">
   LEAVE GAME / ROOM
  </button>

 </div>
 `;

 document.body.appendChild(screen);

 const board=screen.querySelector('#lgBoard');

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

 function makeCard(c){

  const p=activePlayers.find(x=>x.seat===c.seat);

  const panel=document.createElement('div');
  panel.className='lg-home-panel '+c.name.toLowerCase();
  panel.dataset.seat=c.seat;

  const name=p?p.player_name:'Empty seat';
  const initial=p?name.charAt(0).toUpperCase():'?';

  panel.innerHTML=`
   <div class="lg-user">
    <div class="lg-profile" style="background:${c.hex}">
     ${initial}
    </div>
    <div class="lg-name"></div>
   </div>

   <button class="lg-dice" ${p?'':'disabled'}>
    <img src="ludo-assets/dice/ic_dice_wait.png">
   </button>
  `;

  panel.querySelector('.lg-name').textContent=name;

  return panel;
 }

 // Screenshot order: GREEN/YELLOW above, RED/BLUE below
 const topPlayers=screen.querySelector('#lgTopPlayers');
 const bottomPlayers=screen.querySelector('#lgBottomPlayers');

 topPlayers.appendChild(makeCard(colors[1]));
 topPlayers.appendChild(makeCard(colors[2]));

 bottomPlayers.appendChild(makeCard(colors[0]));
 bottomPlayers.appendChild(makeCard(colors[3]));

 function updateTurn(){

  const p=activePlayers[activeTurn];
  if(!p)return;

  screen.querySelectorAll('.lg-home-panel').forEach(panel=>{

   const seat=Number(panel.dataset.seat);
   const isActive=seat===p.seat;

   panel.classList.toggle('active',isActive);

   const dice=panel.querySelector('.lg-dice');

   if(activePlayers.some(x=>x.seat===seat)){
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

     setTimeout(()=>{

      if(value!==6){
       activeTurn=(activeTurn+1)%activePlayers.length;
      }

      rolling=false;
      updateTurn();

     },1000);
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
