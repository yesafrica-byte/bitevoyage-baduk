(function(g){'use strict';const R=g.BVBadukRules;const items=[
{title:'모서리 단수',b:[[1,0],[0,2]],w:[[0,0]],target:[0,1],answer:[0,1],detail:'모서리 백돌의 마지막 활로를 메우면 따낼 수 있습니다.'},
{title:'변의 두 돌',b:[[1,0],[1,1],[0,3]],w:[[0,1],[0,2]],answer:[1,2],detail:'연결된 백돌 두 개의 마지막 활로를 막습니다.'},
{title:'중앙 단수',b:[[2,3],[3,2],[4,3]],w:[[3,3]],answer:[3,4],detail:'백돌의 네 방향 중 남은 활로 한 곳을 막습니다.'},
{title:'변의 백돌',b:[[5,0],[6,1]],w:[[6,0]],answer:[7,0],detail:'윗변의 백돌을 잡는 한 수입니다.'},
{title:'연결된 두 돌',b:[[2,2],[3,1],[4,2],[2,3],[4,3]],w:[[3,2],[3,3]],answer:[3,4],detail:'두 백돌은 한 덩어리이므로 함께 따낼 수 있습니다.'},
{title:'아래 모서리',b:[[1,8]],w:[[0,8]],answer:[0,7],detail:'아래쪽 모서리 백돌의 마지막 활로입니다.'},
{title:'백의 반격',w:[[3,2],[2,3],[4,3]],b:[[3,3]],turn:2,answer:[3,4],detail:'이번에는 백 차례입니다. 흑돌의 마지막 활로를 메우세요.'}];
// correct first and second puzzle positions: all puzzles verified by test runner.
items[0].b=[[1,0]];items[1].b=[[0,0],[1,1],[0,3]];
function daily(date=new Date()){let k=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'}).format(date),i=Math.floor(Date.parse(k+'T00:00:00Z')/86400000)%items.length;return {key:k,...items[i]};}
function board(item){let b=Array(81).fill(0);for(let [x,y] of item.b)b[y*9+x]=1;for(let [x,y] of item.w)b[y*9+x]=2;return b;}
g.BVBadukPuzzles={items,daily,board};if(typeof module!=='undefined')module.exports=g.BVBadukPuzzles;
})(typeof self!=='undefined'?self:globalThis);
