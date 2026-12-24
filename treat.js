(function(){
let done=false;
const box=document.createElement("div");
box.style.cssText="margin:20px auto;padding:18px 8px;max-width:400px;border:2px solid #ffd36e;"+
"border-radius:22px;background:#1a1040;color:#fff;text-align:center;font:18px system-ui";
function add(tag,text,parent){const e=document.createElement(tag);e.textContent=text;
(parent||box).append(e);return e}
function button(text,fn,parent){const b=add("button",text,parent);
b.style.cssText="font:bold 17px system-ui;border:0;border-radius:30px;padding:12px 18px;"+
"margin:8px;background:#ffd36e;color:#3a0a14;transition:transform .2s";
if(fn)b.onclick=fn;return b}
function runner(text,parent){const b=button(text,null,parent);
const run=e=>{e.preventDefault();
b.style.transform="translate("+(Math.random()*160-80)+"px,"+(Math.random()*140-70)+"px)"};
b.onpointerdown=b.onpointerenter=b.onclick=run}
function screen(title){box.textContent="";add("h2",title);const r=add("div","");
r.style.padding="50px 0";return r}
function ask(){const r=screen("Will you give me a treat? 🍫");
button("YES 😋",pickDate,r);runner("NO 🙄",r)}
function pickDate(){const r=screen("Yay! 🎉 Which date?");
const d=add("input","",r);d.type="date";d.style.cssText="font-size:18px;padding:10px";
const n=new Date();d.min=new Date(n-n.getTimezoneOffset()*60000).toISOString().slice(0,10);
add("br","",r);const msg=add("p","",r);
button("Next ➡️",()=>{if(!d.value||d.value<d.min){msg.textContent="Choose a date first 😄";return}
pakka(new Date(d.value+"T00:00").toDateString())},r)}
function pakka(date){const r=screen(date+"... pakka? 🤨");
button("Pakka ✅",()=>food(date),r);runner("Not sure 😬",r)}
function food(date){const r=screen("What is the treat? 🤤");
["Biryani 🍛","Pizza 🍕","Ice cream 🍦","Chocolate 🍫"].forEach(f=>
button(f,()=>promise(date,f),r))}
function promise(date,f){const r=screen("Promise? No excuses? 🤞");
button("Promise 💯",()=>finish(date,f),r);runner("Let me think 🤔",r)}
function finish(date,f){const r=screen("Treat fixed! 🥳");
const text="Treat confirmed: "+f+" on "+date+". Pakka promise!";
add("p",text,r);
button("Send confirmation 📲",()=>{
location.href="https://wa.me/916302616448?text="+encodeURIComponent(text)},r)}
ask();
const timer=setInterval(()=>{if(done)return;
let t=["main","s5","c"].map(i=>document.getElementById(i)).find(e=>e&&!e.hidden);
if(!t&&document.getElementById("more"))t=document.getElementById("m");
if(t){done=true;t.append(box);clearInterval(timer)}},400);
})();
