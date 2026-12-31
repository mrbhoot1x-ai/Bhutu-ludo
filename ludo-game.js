/* Bhutu Ludo board screen - first visual integration */
(function(){
const colors=[
 {name:'RED',hex:'#e83d3d',seat:1,home:[28,66]},
 {name:'GREEN',hex:'#39b85a',seat:2,home:[28,35]},
 {name:'YELLOW',hex:'#f3c52d',seat:3,home:[72,35]},
 {name:'BLUE',hex:'#3288e8',seat:4,home:[72,66]}
];
let gameState=null;
function addStyles(){
 if(document.getElementById('ludoBoardStyles'))return;
 const s=document.createElement('style');s.id='ludoBoardStyles';
 s.textContent=`
 #ludoGame{display:none;position:fixed;inset:0;z-index:50;background:radial-gradient(#397ec0,#102d59);overflow:auto;color:#17345b;font-family:Arial,sans-serif}
 #ludoGame .lg-wrap{width:min(100%,480px);min-height:100%;margin:auto;padding:10px 10px 20px;display:flex;flex-direction:column;align-items:center}
 #ludoGame .lg-top{width:100%;display:flex;align-items:center;justify-content:space-between;color:white;margin-bottom:8px}
 #ludoGame .lg-back{border:1px solid #b9dcff;background:#1769b5;color:white;border-radius:10px;padding:9px 12px;font-weight:800}
 #ludoGame .lg-title{font-size:17px;font-weight:900;letter-spacing:1px}
 #ludoGame .lg-turn{background:#ffffffed;border-radius:12px;padding:8px 12px;margin:3px 0 8px;width:100%;text-align:center;font-size:13px;font-weight:900}
 #ludoGame .lg-board{
  width:min(100%, calc((100dvh - 230px)*750/1700));
  height:min(calc(100dvh - 230px), 900px);
  aspect-ratio:750/1700;
  flex-shrink:0;
  position:relative;
  background:url('ludo-assets/board/bg_game.webp') center/100% 100% no-repeat;
  background-size:100% 100%;
  border-radius:14px;
}
 #ludoGame .lg-token{position:absolute;width:5.5%;aspect-ratio:1;border-radius:50% 50% 45% 45%;border:2px solid #fff;box-shadow:0 2px 4px #14243d99;transform:translate(-50%,-50%);z-index:3}
 #ludoGame .lg-token:after{content:'';position:absolute;width:35%;height:35%;left:30%;top:12%;border-radius:50%;background:#ffffffa8}
 #ludoGame .lg-dock{width:100%;display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:10px}
 #ludoGame .lg-dice{width:62px;height:62px;border:0;border-radius:14px;background:#fff;box-shadow:0 4px 0 #a9c7e5;padding:5px;flex-shrink:0}
 #ludoGame .lg-dice img{width:100%;height:100%;object-fit:contain}
 #ludoGame .lg-hint{flex:1;background:#fff;border-radius:12px;padding:10px;font-size:12px;font-weight:800;line-height:1.35}
 #ludoGame .lg-players{width:100%;display:grid;grid-template-columns:repeat(2,1fr);gap:6px;margin-top:8px}
 #ludoGame .lg-player{background:#ffffffed;border-radius:9px;padding:7px;font-size:11px;font-weight:800;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
 #ludoGame .lg-player.active{outline:3px solid #ffc34d}
 #ludoGame .lg-exit{margin-top:10px;width:100%;padding:11px;border:0;border-radius:10px;background:#d84c4c;color:#fff;font-weight:900}
 `;
 document.head.appendChild(s);
}
function build(players,maxPlayers){
 addStyles();
 let old=document.getElementById('ludoGame');if(old)old.remove();
 const screen=document.createElement('section');screen.id='ludoGame';
 screen.innerHTML=`<div class="lg-wrap">
 <div class="lg-top"><button class="lg-back" id="lgBack">← ROOM</button><div class="lg-title">BHUTU LUDO</div><span>${maxPlayers} PLAYERS</span></div>
 <div class="lg-turn" id="lgTurn">Game started · Roll the dice</div>
 <div class="lg-board" id="lgBoard"></div>
 <div class="lg-dock"><button class="lg-dice" id="lgRoll"><img id="lgDiceImg" src="ludo-assets/dice/ic_dice_wait.png"></button><div class="lg-hint" id="lgHint">Tap the dice to roll. A 6 is needed to bring a pawn out.</div></div>
 <div class="lg-players" id="lgPlayers"></div>
 <button class="lg-exit" id="lgExit">LEAVE GAME / ROOM</button>
 </div>`;
 document.body.appendChild(screen);
 const active=players.slice(0,maxPlayers).map((p,i)=>({...p,color:colors[i]}));
 const board=screen.querySelector('#lgBoard');
 active.forEach((p,i)=>{
   const c=p.color;
   for(let k=0;k<4;k++){
    const t=document.createElement('div');t.className='lg-token';
    t.style.background=`radial-gradient(circle at 35% 25%,#fff8,${c.hex} 42%,${c.hex} 75%,#6d1c1c)`;
    const offsets=[[-4,-4],[4,-4],[-4,4],[4,4]];
    t.style.left=(c.home[0]+offsets[k][0])+'%';
    t.style.top=(c.home[1]+offsets[k][1])+'%';
    t.dataset.owner=i;t.dataset.pawn=k;t.dataset.steps='-1';board.appendChild(t);
   }
 });
 const list=screen.querySelector('#lgPlayers');
 active.forEach((p,i)=>{
  const el=document.createElement('div');el.className='lg-player'+(i===0?' active':'');
  el.textContent=(p.player_name||'Player')+' · '+p.color.name;list.appendChild(el);
 });
 let turn=0,rolling=false;
 const dice=screen.querySelector('#lgDiceImg'),hint=screen.querySelector('#lgHint'),turnEl=screen.querySelector('#lgTurn');
 const roll=screen.querySelector('#lgRoll');
 roll.addEventListener('click',()=>{
  if(rolling)return;rolling=true;roll.disabled=true;
  const value=1+Math.floor(Math.random()*6);
  let ticks=0;const timer=setInterval(()=>{
   dice.src='ludo-assets/dice/ic_dice_point_'+(1+Math.floor(Math.random()*6))+'.png';
   if(++ticks>=8){clearInterval(timer);dice.src='ludo-assets/dice/ic_dice_point_'+value+'.png';
    hint.textContent=(active[turn]?.player_name||'Player')+' rolled '+value+'. '+(value===6?'Choose a pawn to move.':'Turn passes after this roll.');
    if(value!==6){turn=(turn+1)%active.length;updateTurn();}
    rolling=false;roll.disabled=false;
   }
  },75);
 });
 function updateTurn(){turnEl.textContent=(active[turn]?.player_name||'Player')+"'s turn";list.querySelectorAll('.lg-player').forEach((x,i)=>x.classList.toggle('active',i===turn));}
 screen.querySelector('#lgBack').onclick=()=>{screen.style.display='none';};
 screen.querySelector('#lgExit').onclick=()=>{screen.style.display='none';document.getElementById('leaveBtn')?.click();};
 screen.style.display='block';updateTurn();
}
window.showLudoBoard=build;
})();
