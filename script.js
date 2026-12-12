const $=id=>document.getElementById(id);let history=[];
function charset(){let s="";if($("lower").checked)s+="abcdefghijklmnopqrstuvwxyz";if($("upper").checked)s+="ABCDEFGHIJKLMNOPQRSTUVWXYZ";if($("digits").checked)s+="0123456789";if($("symbols").checked)s+="!@#$%^&*()-_=+[]{}<>?";if($("exclude").checked)s=s.replace(/[0O1lI]/g,"");return s;}
function secureIndex(max){const a=new Uint32Array(1);const limit=Math.floor(4294967296/max)*max;do{crypto.getRandomValues(a);}while(a[0]>=limit);return a[0]%max;}
function generate(){const cs=charset();$("err").textContent="";if(!cs){$("err").textContent="Select at least one character type.";return;}
const len=+$("len").value;let pw="";for(let i=0;i<len;i++)pw+=cs[secureIndex(cs.length)];
$("out").textContent=pw;history.unshift(pw);renderHistory();updateStrength(pw,cs.length);}
function updateStrength(pw,csSize){const bits=Math.round(pw.length*Math.log2(csSize||1));$("entropy").textContent=bits;
let pct=Math.min(100,bits/1.2),label="Weak",color="#ef4444";
if(bits>=90){label="Excellent";color="#a3e635";}else if(bits>=65){label="Strong";color="#22c55e";}else if(bits>=45){label="Fair";color="#f59e0b";}
$("strengthLabel").textContent=label;$("meter").style.width=pct+"%";$("meter").style.background=color;}
function renderHistory(){$("history").innerHTML=history.slice(0,10).map(p=>"<li>"+p.replace(/</g,"&lt;")+"</li>").join("")||"<li>No passwords yet.</li>";}
$("len").oninput=()=>{$("lenVal").textContent=$("len").value;};
$("gen").onclick=generate;
$("copy").onclick=async()=>{const t=$("out").textContent;if(!t||t==="Click Generate"){$("msg").textContent="Generate first.";return;}
try{await navigator.clipboard.writeText(t);$("msg").textContent="Copied.";}catch(e){$("msg").textContent="Copy failed — select manually.";}};
$("clear").onclick=()=>{history=[];renderHistory();$("msg").textContent="History cleared.";};
renderHistory();generate();
