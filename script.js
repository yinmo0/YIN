let i=0, imgArr=new Array();
imgArr[0] = "https://yinmo0.github.io/ym/下載 (2).jpg";
imgArr[1] = "https://yinmo0.github.io/ym/下載 (3).jpg";
imgArr[2] = "https://yinmo0.github.io/ym/Damgome Id Photo.jpg";
imgArr[3] = "https://yinmo0.github.io/ym/下載 (4).jpg";
imgArr[4] = "https://yinmo0.github.io/ym/Jussie.jpg";
imgArr[5] = "https://yinmo0.github.io/ym/下載 (5).jpg";
imgArr[6] = "https://yinmo0.github.io/ym/下載 (6).jpg";

function showImg(){
  document.getElementById('ico').src = imgArr[i];
  i = (i+1) %7;
}

function show(){
  setInterval(showImg,1500);
}
let yin = document.getElementById("logo");
yin.addEventListener("mouseover",function(){
                       this.src =" https://yinmo0.github.io/ym/、みゆう(-__-;).jpg";
                      });
yin.addEventListener("mouseout",function(){
                       this.src ="https://yinmo0.github.io/ym/𝐀𝐕𝐀𝐓𝐀𝐑 𝐂𝐎𝐔𝐏𝐋𝐄𝐒 ➊_➋.jpg";
                      });
let timer=setInterval("com()",1000);
let cnt=0;
let msg=new Array("天天開心","幸福平安","注意安全","期末All pass!");
function com()
{
  cnt=cnt%msg.length;
  document.getElementById("moo").innerHTML=msg[cnt];
  cnt=cnt+1;
}
function stop()
{
  clearInterval(timer);
}
let title = document.getElementById("title");
let content = document.getElementById("content");
let btn = document.getElementById("btn");
let list = document.getElementById("list");
btn.addEventListener("click",news);
function news(){
  list.innerHTML = list.innerHTML +`
  <div class="news">
   <h2>${title.value}</h2>
   <p>${content.value}</p><hr>
   `;
}