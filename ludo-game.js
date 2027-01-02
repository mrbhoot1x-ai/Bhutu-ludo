
/* BHUTU LUDO - PLAYABLE GAME */
(function () {
"use strict";

const colors = [
 {name:"RED",hex:"#e83d3d",seat:1},
 {name:"GREEN",hex:"#39b85a",seat:2},
 {name:"YELLOW",hex:"#f3c52d",seat:3},
 {name:"BLUE",hex:"#3288e8",seat:4}
];

let activePlayers=[];
let activeTurn=0;
let rolling=false;
let game=null;
let tokenElements=[];

function addStyles(){
 const old=document.getElementById("ludoBoardStyles");
 if(old)old.remove();

 const s=document.createElement("style");
 s.id="ludoBoardStyles";
 s.textContent=`
#ludoGame{
 position:fixed;inset:0;z-index:50;overflow:auto;
 background:radial-gradient(#397ec0,#102d59);
 color:white;font-family:Arial,sans-serif;
}
#ludoGame *{box-sizing:border-box}
#ludoGame .lg-wrap{
 width:100%;min-height:100dvh;padding:12px 14px 18px;
 display:flex;flex-direction:column;align-items:center;
 justify-content:space-evenly;gap:10px;
}
#ludoGame .lg-top{
 width:100%;display:flex;align-items:center;
 justify-content:space-between;gap:5px;
}
#ludoGame .lg-back{
 border:2px solid #b9dcff;background:#1769b5;color:white;
 border-radius:13px;padding:10px 12px;font-size:14px;
 font-weight:800;
}
#ludoGame .lg-title{font-size:clamp(15px,4.5vw,21px);font-weight:900}
#ludoGame .lg-count{font-size:13px}
#ludoGame .lg-arena{
 width:min(94vw,660px,calc(100dvh - 360px));
 display:flex;flex-direction:column;gap:7px;
}
#ludoGame .lg-player-row{
 width:100%;display:flex;justify-content:space-between;
 align-items:center;gap:8px;height:70px;
}
#ludoGame .lg-board{
 width:100%;aspect-ratio:1/1;position:relative;
 background:url('ludo-assets/board/BG_playArea.png') center/100% 100% no-repeat;
 border-radius:13px;filter:drop-shadow(0 5px 8px #061a3c66);
 overflow:hidden;
}
#ludoGame .lg-home-panel{
 width:31%;height:66px;padding:5px 7px;
 border:2px solid #ffffffd9;border-radius:15px;
 display:flex;align-items:center;justify-content:space-between;
 gap:4px;box-shadow:0 3px 7px #0005;
}
#ludoGame .lg-home-panel.active{
 outline:3px solid #ffd45b;box-shadow:0 0 12px #ffdf6a;
}
#ludoGame .lg-home-panel.green{background:#27a953}
#ludoGame .lg-home-panel.yellow{background:#d9ae22}
#ludoGame .lg-home-panel.red{background:#d94145}
#ludoGame .lg-home-panel.blue{background:#278acb}
#ludoGame .lg-user{
 min-width:0;flex:1;display:flex;flex-direction:column;
 align-items:center;justify-content:center;
}
#ludoGame .lg-profile{
 width:35px;height:35px;border-radius:50%;
 display:flex;align-items:center;justify-content:center;
 color:white;font-weight:900;font-size:16px;
 border:3px solid white;box-shadow:0 2px 4px #0005;
}
#ludoGame .lg-name{
 width:100%;font-size:clamp(10px,2.8vw,13px);
 font-weight:900;text-align:center;line-height:1.05;
 color:white;text-shadow:0 1px 2px #333;margin-top:3px;
 overflow-wrap:anywhere;
}
#ludoGame .lg-dice{
 width:48px;height:48px;flex-shrink:0;border:0;
 padding:1px;background:transparent;
}
#ludoGame .lg-dice img{width:100%;height:100%;object-fit:contain}
#ludoGame .lg-token{
 position:absolute;width:5.5%;height:7%;
 border-radius:45% 45% 42% 42%;border:2px solid white;
 transform:translate(-50%,-50%);box-shadow:0 3px 5px #0008;
 z-index:4;cursor:pointer;touch-action:manipulation;
}
#ludoGame .lg-token:before{
 content:"";position:absolute;width:65%;height:65%;
 left:17%;top:-38%;border-radius:50%;
 background:inherit;border:2px solid white;
 box-shadow:inset -2px -2px 3px #0003;
}
#ludoGame .lg-token:after{
 content:"";position:absolute;left:20%;top:15%;
 width:60%;height:25%;border-radius:50%;
 background:#ffffff99;
}
#ludoGame .lg-token.selectable{
 outline:3px solid #fff;filter:brightness(1.3);
 animation:lgPulse .7s infinite alternate;
}
@keyframes lgPulse{from{scale:1}to{scale:1.18}}
#ludoGame .lg-exit{
 width:100%;max-width:660px;border:0;border-radius:13px;
 padding:14px 8px;background:#d84c4c;color:white;
 font-weight:900;font-size:15px;
}
#ludoGame .lg-message{
 min-height:20px;text-align:center;font-size:13px;
 font-weight:800;text-shadow:0 1px 3px #000;
}
@media(max-height:850px){
 #ludoGame .lg-wrap{justify-content:flex-start;gap:9px;padding-top:8px}
 #ludoGame .lg-arena{width:min(92vw,calc(100dvh - 270px))}
 #ludoGame .lg-player-row{height:58px}
 #ludoGame .lg-home-panel{height:56px}
 #ludoGame .lg-profile{width:29px;height:29px}
 #ludoGame .lg-dice{width:42px;height:42px}
 #ludoGame .lg-exit{padding:10px}
}
`;
 document.head.appendChild(s);
}

/* Board track coordinates */
const track=[
 [6,1],[6,2],[6,3],[6,4],[6,5],
 [5,6],[4,6],[3,6],[2,6],[1,6],[0,6],
 [0,7],[0,8],[1,8],[2,8],[3,8],[4,8],[5,8],
 [6,9],[6,10],[6,11],[6,12],[6,13],[6,14],
 [7,14],[8,14],[8,13],[8,12],[8,11],[8,10],
 [8,9],[9,8],[10,8],[11,8],[12,8],[13,8],
 [14,8],[14,7],[14,6],[13,6],[12,6],[11,6],
 [10,6],[9,6],[8,5],[8,4],[8,3],[8,2],
 [8,1],[8,0],[7,0],[6,0]
];

const homePositions={
 1:[[12,74],[24,74],[12,83],[24,83]],
 2:[[12,12],[24,12],[12,21],[24,21]],
 3:[[76,12],[88,12],[76,21],[88,21]],
 4:[[76,74],[88,74],[76,83],[88,83]]
};

const homeLanes={
 1:[[7,1],[7,2],[7,3],[7,4],[7,5],[7,6]],
 2:[[1,7],[2,7],[3,7],[4,7],[5,7],[6,7]],
 3:[[7,13],[7,12],[7,11],[7,10],[7,9],[7,8]],
 4:[[13,7],[12,7],[11,7],[10,7],[9,7],[8,7]]
};

function routeForSeat(seat){
 const offset={1:0,2:13,3:26,4:39}[seat]||0;
 return Array.from({length:52},(_,i)=>track[(i+offset)%52]);
}

function cellPosition(row,col){
 return {
  x:(col+0.5)/15*100,
  y:(row+0.5)/15*100
 };
}

function positionToken(el,player,tokenIndex){
 const progress=player.tokens[tokenIndex];
 let point;

 if(progress===-1){
  point=homePositions[player.seat][tokenIndex];
  el.style.left=point[0]+"%";
  el.style.top=point[1]+"%";
  return;
 }

 if(progress>=52){
  const lane=homeLanes[player.seat];
  point=cellPosition(lane[Math.min(5,progress-52)][0],
                     lane[Math.min(5,progress-52)][1]);
 }else{
  const route=routeForSeat(player.seat);
  point=cellPosition(route[progress][0],route[progress][1]);
 }

 el.style.left=point.x+"%";
 el.style.top=point.y+"%";
}

function updateTokens(){
 tokenElements.forEach(item=>{
  const player=game.players.find(p=>p.id===item.playerId);
  if(!player)return;
  positionToken(item.el,player,item.index);
  item.el.classList.toggle(
   "selectable",
   game.rolled &&
   game.legalTokens.includes(item.index) &&
   player.id===game.players[game.turn].id
  );
 });
}

function showMessage(message){
 const el=document.getElementById("lgMessage");
 if(el)el.textContent=message;
}

function updateTurn(){
 if(!game)return;
 activeTurn=game.turn;
 const current=game.players[game.turn];

 document.querySelectorAll("#ludoGame .lg-home-panel").forEach(panel=>{
  const seat=Number(panel.dataset.seat);
  const player=game.players.find(p=>p.seat===seat);
  panel.classList.toggle("active",!!player&&player.id===current.id);

  const dice=panel.querySelector(".lg-dice");
  if(!player){
   dice.disabled=true;
   return;
  }

  dice.disabled=player.id!==current.id||rolling||game.rolled||!!game.winner;
  dice.querySelector("img").src=
   "ludo-assets/dice/"+
   (player.id===current.id?"ic_dice_go.png":"ic_dice_wait.png");
 });

 updateTokens();
}

function makeCard(c){
 const p=activePlayers.find(x=>x.seat===c.seat);
 const panel=document.createElement("div");
 panel.className="lg-home-panel "+c.name.toLowerCase();
 panel.dataset.seat=c.seat;

 const name=p?p.player_name:"Empty seat";
 const initial=p?name.charAt(0).toUpperCase():"?";

 panel.innerHTML=`
  <div class="lg-user">
   <div class="lg-profile" style="background:${c.hex}">${initial}</div>
   <div class="lg-name"></div>
  </div>
  <button class="lg-dice" ${p?"":"disabled"}>
   <img src="ludo-assets/dice/ic_dice_wait.png">
  </button>`;
 panel.querySelector(".lg-name").textContent=name;
 return panel;
}

function build(players,maxPlayers){
 addStyles();

 const old=document.getElementById("ludoGame");
 if(old)old.remove();

 activePlayers=players.slice(0,maxPlayers).map((p,i)=>{
  const seat=Number(p.seat)||i+1;
  return {
   id:String(p.id||p.user_id||seat),
   player_name:p.player_name||p.name||"Player",
   seat,
   color:colors.find(c=>c.seat===seat)||colors[i]
  };
 });

 activePlayers.sort((a,b)=>a.seat-b.seat);
 activeTurn=0;
 rolling=false;
 tokenElements=[];

 if(!window.BhutuLudoRules){
  alert("ludo-rules.js load nahi hua!");
  return;
 }

 game=new window.BhutuLudoRules(activePlayers.map(p=>({
  id:p.id,name:p.player_name,seat:p.seat
 })));

 const screen=document.createElement("div");
 screen.id="ludoGame";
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
  <div class="lg-message" id="lgMessage">Roll the dice</div>
  <button class="lg-exit" id="lgExit">LEAVE GAME / ROOM</button>
 </div>`;

 document.body.appendChild(screen);

 const top=screen.querySelector("#lgTopPlayers");
 const bottom=screen.querySelector("#lgBottomPlayers");

 top.appendChild(makeCard(colors[1]));
 top.appendChild(makeCard(colors[2]));
 bottom.appendChild(makeCard(colors[0]));
 bottom.appendChild(makeCard(colors[3]));

 const board=screen.querySelector("#lgBoard");

 activePlayers.forEach(player=>{
  for(let i=0;i<4;i++){
   const token=document.createElement("div");
   token.className="lg-token";
   token.style.background=
    `radial-gradient(circle at 35% 25%,#fff,${player.color.hex} 42%,${player.color.hex} 75%,#333)`;
   token.dataset.player=player.id;
   token.dataset.token=i;
   token.addEventListener("click",()=>chooseToken(player.id,i));
   board.appendChild(token);
   tokenElements.push({el:token,playerId:player.id,index:i});
  }
 });

 screen.querySelectorAll(".lg-home-panel").forEach(panel=>{
  panel.querySelector(".lg-dice").addEventListener("click",()=>{
   const seat=Number(panel.dataset.seat);
   const player=game.players.find(p=>p.seat===seat);
   if(!player||rolling||game.rolled||player.id!==game.players[game.turn].id)return;
   rollDice(player.id,panel.querySelector("img"));
  });
 });

 screen.querySelector("#lgBack").onclick=()=>{
  screen.style.display="none";
 };

 screen.querySelector("#lgExit").onclick=()=>{
  screen.style.display="none";
  const leave=document.getElementById("leaveBtn");
  if(leave)leave.click();
 };

 screen.style.display="block";
 updateTokens();
 updateTurn();
}

function rollDice(playerId,img){
 rolling=true;
 updateTurn();

 const value=Math.floor(Math.random()*6)+1;
 let ticks=0;

 const timer=setInterval(()=>{
  const n=Math.floor(Math.random()*6)+1;
  img.src="ludo-assets/dice/ic_dice_point_"+n+".png";
  ticks++;

  if(ticks>=8){
   clearInterval(timer);
   img.src="ludo-assets/dice/ic_dice_point_"+value+".png";

   const result=game.roll(playerId,value);
   rolling=false;

   if(!result.ok){
    showMessage("Invalid turn");
    updateTurn();
    return;
   }

   if(result.reason==="three-sixes"){
    showMessage("Three sixes! Turn passed");
   }else if(result.reason==="no-legal-move"){
    showMessage(value===6?"Six! Roll again":"No move available");
   }else{
    showMessage("Select your token");
   }

   updateTurn();

   if(result.reason==="no-legal-move"&&value!==6){
    setTimeout(()=>updateTurn(),900);
   }
  }
 },80);
}

function chooseToken(playerId,index){
 if(!game||rolling||game.winner)return;
 const player=game.players[game.turn];
 if(player.id!==playerId||!game.rolled)return;
 if(!game.legalTokens.includes(index))return;

 const result=game.move(playerId,index);
 if(!result.ok)return;

 updateTokens();

 if(result.winner){
  showMessage(player.name+" WINS!");
  alert(player.name+" wins!");
 }else if(result.captured.length){
  showMessage("Captured! Extra turn");
 }else if(result.finished){
  showMessage("Token finished! Extra turn");
 }else if(result.extraTurn){
  showMessage("Six! Roll again");
 }else{
  showMessage("Next player's turn");
 }

 updateTurn();
}

window.showLudoBoard=build;

})();
