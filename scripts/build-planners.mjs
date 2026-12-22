// Builds the offline "Exam Prep Planner" for every syllabus: one self-contained HTML file per year
// (public/docs/syllabus/<key>-planner.html) that students download and keep on a phone, tablet or laptop.
//
//   npm run planners        (also runs as part of `npm run syllabus`)
//
// Design rules, because we cannot know the student's device or browser:
//  - one file: inline CSS, inline ES5 JavaScript, inline crest image, system fonts, no network at all;
//  - every topic is a real <input type="checkbox"> in plain HTML, so the checklist still opens, scrolls and
//    ticks in viewers that run no scripts (for example the iPhone Files preview);
//  - progress is saved in localStorage when the browser allows it; otherwise the planner says so and offers a
//    progress code and "save a copy with my progress" so nothing is lost;
//  - all scripting is wrapped in try/catch: if anything fails, the checklist keeps working.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { SYLLABUS, SYLLABUS_INFO, docKey, groupOf, semText } from "../src/syllabus.js";
import { courseUnits, summaryOf } from "../src/lib/syllabusText.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(root, "public/docs/syllabus");
const CONTENT = path.join(root, "src/syllabus-content");
const SITE = "https://www.sdgscollegehindupur.in";
const CREST = "data:image/png;base64," + fs.readFileSync(path.join(root, "public/assets/logo-sm.png")).toString("base64");

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Courses → units → topics for one syllabus year. Language papers (no HTML text) track whole courses. */
function plan(s, d) {
  const key = docKey(d);
  const file = path.join(CONTENT, key + ".json");
  const content = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : null;
  const titles = Object.fromEntries(d.sems.flatMap((x) => x.courses.map(([c, t]) => [c, [t, x.n]])));
  const courses = content
    ? content.courses.map((c) => ({ code: c.code, title: (titles[c.code] || [c.title])[0], sem: c.sem || (titles[c.code] || [])[1], summary: summaryOf(c), units: courseUnits(c) }))
    : d.sems.flatMap((x) => x.courses.map(([code, title]) => ({ code, title, sem: x.n, summary: "", units: [] })));
  // a course without units is tracked as one item, a unit without topics as one item
  for (const c of courses) if (!c.units.length) c.units = [{ id: `${c.code}:all`, no: "", title: "Whole course", topics: [] }];
  return { key, courses };
}

function topicRow(id, text, term) {
  return `<li><label class="tp"><input type="checkbox" data-t="${esc(id)}"><span class="box" aria-hidden="true"></span><span class="tx">${term ? `<b>${esc(term)}:</b> ` : ""}${esc(text)}</span></label></li>`;
}

function unitBlock(u) {
  const items = u.topics.length
    ? u.topics.map((t, i) => topicRow(`${u.id}#${i}`, t.text, t.term)).join("")
    : topicRow(`${u.id}#0`, u.title === "Whole course" ? "Studied the whole course" : "Studied this unit");
  return `<div class="unit" data-u="${esc(u.id)}" id="u-${slug(u.id)}">
  <div class="uh"><span class="un">${u.no ? esc(u.no) : "✓"}</span><div class="ut"><small>${u.no ? "Unit " + esc(u.no) : "Course"}</small><b>${esc(u.title || "Unit " + u.no)}</b></div><span class="uc" data-uc></span></div>
  <ul class="tps">${items}</ul>
  <label class="rev"><input type="checkbox" data-r="${esc(u.id)}"><span class="box" aria-hidden="true"></span><span>Revised for the exam</span></label>
</div>`;
}

function courseBlock(c, i) {
  const topics = c.units.reduce((n, u) => n + Math.max(1, u.topics.length), 0);
  return `<details class="course" data-c="${esc(c.code)}" id="c-${slug(c.code)}"${i === 0 ? " open" : ""}>
<summary><span class="cc">Course ${esc(c.code)}<small>Semester ${esc(c.sem || "")}${/[A-Z]$/.test(c.code) ? " · elective" : ""}</small></span><span class="ctl">${esc(c.title)}</span><span class="cm"><span class="bar"><i data-cb></i></span><small data-cn>${topics} topics</small></span></summary>
<div class="cbody">${c.summary ? `<p class="sum">${esc(c.summary)}</p>` : ""}${c.units.map(unitBlock).join("\n")}</div>
</details>`;
}

const CSS = `
:root{--m:#7a1424;--md:#4c0a15;--g:#b48a3a;--g2:#d8bb79;--ink:#1d1715;--ink2:#3b322e;--mu:#6d625b;--pa:#fbf9f4;--iv:#f2ede3;--ln:#ddd3c3;--ok:#2f7d45;--okl:#e7f4ea;--card:#fff}
*{box-sizing:border-box}html{-webkit-text-size-adjust:100%}
body{margin:0;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Noto Sans","Noto Sans Telugu","Nirmala UI",Helvetica,Arial,sans-serif;color:var(--ink);background:var(--pa);line-height:1.5;font-size:16px}
.wrap{max-width:860px;margin:0 auto;padding:0 16px}
h1,h2,h3{font-family:Georgia,"Times New Roman",serif;line-height:1.2;margin:0}
header.top{background:var(--m);background:linear-gradient(135deg,#94202f,#7a1424 45%,#4c0a15);color:#fff;border-bottom:4px solid var(--g);padding:22px 0 26px}
.brand{display:flex;align-items:center}.brand img{width:46px;height:auto;margin-right:12px;flex:none}
.brand b{display:block;font-family:Georgia,serif;font-size:17px;letter-spacing:.03em}.brand small{display:block;color:var(--g2);font-size:11px;letter-spacing:.14em;text-transform:uppercase}
header.top h1{font-size:30px;margin:18px 0 4px}header.top h1 em{color:var(--g2);font-style:italic}
header.top p{margin:0;color:rgba(255,255,255,.85);font-size:14px}
.note{margin:14px 0 0;padding:10px 12px;border:1px dashed rgba(255,255,255,.35);font-size:13px;color:rgba(255,255,255,.9)}
.warn{display:none;margin:14px 0 0;padding:12px 14px;background:#fff7e6;border:1px solid #f0d49a;color:#5b4210;font-size:14px}
.warn.show{display:block}
.dash{display:none;margin-top:-14px}.js .dash{display:block}
.panel{background:var(--card);border:1px solid var(--ln);padding:16px;margin-bottom:12px}
.hero{display:flex;align-items:center}
.ring{position:relative;width:112px;height:112px;flex:none;margin-right:18px}
.ring svg{width:112px;height:112px;transform:rotate(-90deg)}
.ring circle{fill:none;stroke-width:10}.ring .bg{stroke:var(--iv)}.ring .fg{stroke:var(--g);stroke-linecap:round;transition:stroke-dashoffset .8s ease}
.ring.done .fg{stroke:var(--ok)}
.ring span{position:absolute;left:0;top:0;right:0;bottom:0;display:flex;flex-direction:column;align-items:center;justify-content:center}
.ring b{font-size:26px;line-height:1;color:var(--m)}.ring small{font-size:11px;color:var(--mu);text-transform:uppercase;letter-spacing:.1em}
.lvl{font-family:Georgia,serif;font-size:21px;color:var(--m);margin:0 0 4px}.msg{margin:0 0 10px;color:var(--ink2);font-size:14px}
.bars .row{display:flex;align-items:center;font-size:13px;color:var(--mu);margin-top:6px}.bars .row span{width:92px;flex:none}
.bar{display:block;flex:1;height:8px;background:var(--iv);overflow:hidden;border-radius:6px}.bar i{display:block;height:100%;width:0;background:var(--g);border-radius:6px;transition:width .6s ease}
.bar.rv i{background:var(--ok)}.bars .row em{font-style:normal;width:54px;text-align:right;flex:none;color:var(--ink2)}
.grid3{display:grid;grid-template-columns:repeat(3,1fr);grid-gap:12px;margin-bottom:12px}
.tile{background:var(--card);border:1px solid var(--ln);padding:14px}
.tile h3{font-family:inherit;font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:var(--mu);margin-bottom:6px}
.big{font-family:Georgia,serif;font-size:28px;color:var(--m);line-height:1.1}.tile p{margin:4px 0 0;font-size:13px;color:var(--ink2)}
.tile input[type=date],.tile input[type=text]{width:100%;margin-top:8px;padding:8px;border:1px solid var(--ln);font:inherit;font-size:14px;background:#fff;color:var(--ink)}
.btn{display:inline-block;margin-top:8px;padding:9px 14px;border:1px solid var(--m);background:var(--m);color:#fff;font:inherit;font-size:13px;font-weight:600;cursor:pointer;text-decoration:none;border-radius:0}
.btn.ghost{background:#fff;color:var(--m)}.btn:active{transform:scale(.97)}
.badges{display:grid;grid-template-columns:repeat(4,1fr);grid-gap:8px}
.badge{text-align:center;padding:10px 6px;border:1px solid var(--ln);background:var(--pa);opacity:.45;filter:grayscale(1);transition:opacity .4s,transform .4s}
.badge.on{opacity:1;filter:none;background:#fffaf0;border-color:var(--g2)}.badge.pop{transform:scale(1.08)}
.badge i{display:block;font-style:normal;font-size:26px;line-height:1.2}.badge b{display:block;font-size:12px;margin-top:2px}.badge small{display:block;font-size:11px;color:var(--mu)}
.tools{display:flex;flex-wrap:wrap;align-items:center;margin:4px 0 12px}.tools>*{margin:4px 8px 4px 0}
.chk{display:inline-flex;align-items:center;font-size:14px;cursor:pointer}.chk input{margin-right:6px;width:18px;height:18px}
.course{background:var(--card);border:1px solid var(--ln);margin-bottom:12px}
.course>summary{display:block;cursor:pointer;padding:14px 16px;list-style:none;position:relative;padding-right:44px}
.course>summary::-webkit-details-marker{display:none}
.course>summary:after{content:"+";position:absolute;right:16px;top:14px;font-size:22px;color:var(--m);line-height:1}
.course[open]>summary:after{content:"–"}
.cc{display:block;font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:var(--g);font-weight:700}
.cc small{font-weight:400;color:var(--mu);margin-left:8px;letter-spacing:.06em}
.ctl{display:block;font-family:Georgia,serif;font-size:19px;color:var(--m);margin:2px 0 8px}
.cm{display:flex;align-items:center}.cm .bar{max-width:220px;margin-right:10px}.cm small{color:var(--mu);font-size:12px}
.course.complete{border-color:#9fd0ab}.course.complete .ctl:after{content:" ✓";color:var(--ok)}
.cbody{padding:0 16px 16px}.sum{margin:0 0 12px;color:var(--ink2);font-size:14px}
.unit{border:1px solid var(--ln);border-left:4px solid var(--g2);margin-bottom:10px;background:var(--pa)}
.unit.flash{animation:flash 1.6s ease}@keyframes flash{0%,60%{background:#fff3cf}100%{background:var(--pa)}}
.unit.learnt{border-left-color:var(--g)}.unit.revised{border-left-color:var(--ok)}
.uh{display:flex;align-items:center;padding:10px 12px;background:var(--card)}
.un{width:34px;height:34px;flex:none;border-radius:50%;border:2px solid var(--g);display:flex;align-items:center;justify-content:center;font-family:Georgia,serif;color:var(--m);margin-right:10px}
.unit.revised .un{background:var(--ok);border-color:var(--ok);color:#fff}
.ut{flex:1;min-width:0}.ut small{display:block;font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:var(--g)}.ut b{display:block;font-size:15px;line-height:1.35}
.uc{font-size:12px;color:var(--mu);margin-left:8px;white-space:nowrap}
.tps{list-style:none;margin:0;padding:4px 12px}
.tp,.rev{display:flex;align-items:flex-start;cursor:pointer;padding:8px 0;font-size:15px;line-height:1.45;-webkit-tap-highlight-color:transparent}
.tps li+li .tp{border-top:1px dashed var(--ln)}
.tp input,.rev input{position:absolute;opacity:0;width:1px;height:1px}
.box{width:22px;height:22px;flex:none;border:2px solid #b9ab95;background:#fff;margin-right:10px;margin-top:1px;border-radius:4px;position:relative;transition:background .2s,border-color .2s}
input:checked+.box{background:var(--g);border-color:var(--g)}
input:checked+.box:after{content:"";position:absolute;left:6px;top:2px;width:6px;height:11px;border:solid #fff;border-width:0 3px 3px 0;transform:rotate(45deg)}
input:focus+.box{outline:2px solid var(--m);outline-offset:2px}
input:checked~.tx{color:var(--mu);text-decoration:line-through;text-decoration-color:rgba(0,0,0,.25)}
.rev{margin:0 12px 10px;padding:8px 10px;background:var(--okl);border:1px solid #cfe7d5;font-size:14px;font-weight:600;color:var(--ok)}
.rev input:checked+.box{background:var(--ok);border-color:var(--ok)}
.pending li.done,.pending .unit.revised,.pending .course.complete{display:none}
.backup textarea{width:100%;min-height:70px;margin-top:8px;padding:8px;font:12px/1.4 monospace;border:1px solid var(--ln)}
details.backup>summary{cursor:pointer;font-weight:600;color:var(--m)}
footer{padding:22px 0 40px;color:var(--mu);font-size:13px;text-align:center}footer a{color:var(--m)}
.toast{position:fixed;left:50%;bottom:20px;transform:translate(-50%,140%);background:var(--ink);color:#fff;padding:12px 18px;font-size:14px;max-width:90%;z-index:9;transition:transform .35s ease;box-shadow:0 8px 24px rgba(0,0,0,.25)}
.toast.show{transform:translate(-50%,0)}
.cf{position:fixed;top:-12px;width:9px;height:14px;z-index:8;pointer-events:none;animation:fall 2.4s linear forwards}
@keyframes fall{to{transform:translateY(105vh) rotate(720deg);opacity:.9}}
@media (max-width:640px){header.top h1{font-size:25px}.grid3{grid-template-columns:1fr}.badges{grid-template-columns:repeat(2,1fr)}.hero{display:block}.hero:after{content:"";display:table;clear:both}.ring{float:left;margin:0 14px 6px 0}.bars{clear:both;padding-top:6px}.bars .row span{width:96px}.ring,.ring svg{width:92px;height:92px}.ring b{font-size:22px}.lvl{font-size:18px}.ctl{font-size:17px}}
@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}
@media print{.dash,.tools,.toast,.warn,details.backup{display:none!important}.course{break-inside:avoid}details.course>.cbody{display:block}body{background:#fff}}
`;

// ES5 only (no arrow functions, let/const, template strings) so older phone browsers can run it.
const JS = `
(function(){
var doc=document, root=doc.documentElement;
try{
root.className+=" js";
var DATA=JSON.parse(doc.getElementById("planner-data").textContent);
var KEY="sdgs-planner-"+DATA.key, canStore=false, state={t:{},r:{},d:{},x:""};
try{var probe="__sdgs";window.localStorage.setItem(probe,"1");window.localStorage.removeItem(probe);canStore=true;}catch(e){}
// Only accept the shape we expect: tick maps of 1s, ISO dates, a short plain-text name. Anything else is dropped.
function clean(m,re){var out={};if(m&&typeof m==="object"&&!(m instanceof Array)){for(var k in m){if(Object.prototype.hasOwnProperty.call(m,k)&&k.length<200&&(!re||re.test(k))&&m[k])out[k]=1;}}return out;}
function parse(s){try{var o=JSON.parse(s);if(o&&typeof o==="object"&&!(o instanceof Array)){return {t:clean(o.t),r:clean(o.r),d:clean(o.d,/^\\d{4}-\\d{2}-\\d{2}$/),x:typeof o.x==="string"&&/^\\d{4}-\\d{2}-\\d{2}$/.test(o.x)?o.x:"",n:typeof o.n==="string"?o.n.replace(/[<>]/g,"").slice(0,24):""};}}catch(e){}return null;}
var saved=parse(doc.getElementById("saved-state").textContent), local=null;
if(canStore){local=parse(window.localStorage.getItem(KEY));}
state=local||saved||state;
if(!canStore){doc.getElementById("warn").className+=" show";}
function save(){if(canStore){try{window.localStorage.setItem(KEY,JSON.stringify(state));}catch(e){}}}
function $(sel,el){return (el||doc).querySelector(sel);}
function $$(sel,el){return Array.prototype.slice.call((el||doc).querySelectorAll(sel));}
function today(){var d=new Date();return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2);}
function dayDiff(a,b){return Math.round((Date.UTC(+b.slice(0,4),+b.slice(5,7)-1,+b.slice(8,10))-Date.UTC(+a.slice(0,4),+a.slice(5,7)-1,+a.slice(8,10)))/864e5);}
var topics=$$("input[data-t]"), revs=$$("input[data-r]");
topics.forEach(function(i){i.checked=!!state.t[i.getAttribute("data-t")];});
revs.forEach(function(i){i.checked=!!state.r[i.getAttribute("data-r")];});
var LEVELS=[[0,"Ready, set, study!","Tick a topic the moment you finish it. Small wins add up."],[1,"Warming up","Great start. Keep a little going every day."],[25,"Building momentum","A quarter done. You're in the rhythm now."],[50,"Halfway hero","Half the syllabus learnt. The hard part is behind you."],[75,"Final stretch","Three quarters done. Start revising as you finish."],[100,"Syllabus learnt!","Every topic learnt. Now tick off your revision."]];
var BADGES=[["first","🌱","First step","1 topic"],["q","🚀","Quarter","25% learnt"],["half","⭐","Halfway","50% learnt"],["tq","🔥","On fire","75% learnt"],["all","🎓","Syllabus done","100% learnt"],["course","🏅","Course champ","a full course"],["streak3","📅","3-day streak","study 3 days"],["rev","✅","Exam ready","all revised"]];
var had={};
function streak(){var days=Object.keys(state.d).sort(),n=0,t=today(),cur=t;if(!days.length)return 0;
 if(!state.d[t]){var y=new Date();y.setDate(y.getDate()-1);cur=y.getFullYear()+"-"+("0"+(y.getMonth()+1)).slice(-2)+"-"+("0"+y.getDate()).slice(-2);if(!state.d[cur])return 0;}
 while(state.d[cur]){n++;var p=new Date(+cur.slice(0,4),+cur.slice(5,7)-1,+cur.slice(8,10)-1);cur=p.getFullYear()+"-"+("0"+(p.getMonth()+1)).slice(-2)+"-"+("0"+p.getDate()).slice(-2);}
 return n;}
function render(first){
 var done=0,total=topics.length,rdone=0,rtotal=revs.length,courseDone=false,next=null;
 topics.forEach(function(i){var li=i.parentNode.parentNode;if(i.checked){done++;li.className="done";}else{li.className="";if(!next)next=i;}});
 revs.forEach(function(i){if(i.checked)rdone++;});
 $$(".unit").forEach(function(u){var ts=$$("input[data-t]",u),c=0;ts.forEach(function(i){if(i.checked)c++;});var r=$("input[data-r]",u).checked;
  $("[data-uc]",u).textContent=c+"/"+ts.length;u.className="unit"+(c===ts.length?" learnt":"")+(r?" revised":"");});
 $$(".course").forEach(function(c){var ts=$$("input[data-t]",c),rs=$$("input[data-r]",c),a=0,b=0;ts.forEach(function(i){if(i.checked)a++;});rs.forEach(function(i){if(i.checked)b++;});
  var pct=ts.length?Math.round(a/ts.length*100):0;$("[data-cb]",c).style.width=pct+"%";$("[data-cn]",c).textContent=a+" of "+ts.length+" topics"+(b?" · "+b+"/"+rs.length+" revised":"");
  var full=a===ts.length&&b===rs.length;if(full)courseDone=true;var was=/ complete/.test(c.className);c.className="course"+(full?" complete":"");
  if(full&&!was&&!first){celebrate("Course "+c.getAttribute("data-c")+" complete! Brilliant work.");}});
 var pct=total?Math.round(done/total*100):0;
 var circ=2*Math.PI*46;$("#ring .fg").setAttribute("stroke-dasharray",circ);$("#ring .fg").setAttribute("stroke-dashoffset",circ*(1-pct/100));
 $("#pct").textContent=pct+"%";$("#ring").className="ring"+(pct===100?" done":"");
 var lv=done?LEVELS[1]:LEVELS[0];for(var k=2;k<LEVELS.length;k++){if(pct>=LEVELS[k][0])lv=LEVELS[k];}
 $("#lvl").textContent=(state.n?state.n+", ":"")+lv[1];$("#msg").textContent=lv[2];
 $("#bl").style.width=pct+"%";$("#blt").textContent=done+"/"+total;
 var rp=rtotal?Math.round(rdone/rtotal*100):0;$("#br").style.width=rp+"%";$("#brt").textContent=rdone+"/"+rtotal;
 var st=streak();$("#streak").textContent=st+(st===1?" day":" days");$("#streakmsg").textContent=st>=3?"You're on a roll. Don't break the chain!":st?"Study again tomorrow to grow your streak.":"Tick a topic today to start a streak.";
 var ex=$("#exam");if(state.x){ex.value=state.x;var left=dayDiff(today(),state.x),rem=total-done;
  $("#cd").textContent=left>0?left+" days":left===0?"Today!":"Done";
  $("#cdmsg").textContent=left>0?(rem?"About "+Math.ceil(rem/left)+" topic"+(Math.ceil(rem/left)===1?"":"s")+" a day to finish learning.":"All learnt. Use the days to revise."):left===0?"All the best! You've got this.":"Set your next exam date.";}
 else{$("#cd").textContent="—";$("#cdmsg").textContent="Add your exam date for a daily target.";}
 var nx=$("#next");if(next){var u=next.parentNode;while(u&&!/\\bunit\\b/.test(u.className))u=u.parentNode;var t=next.parentNode.querySelector(".tx");
  nx.textContent=t?t.textContent:"Next topic";nx.setAttribute("data-go",u?u.id:"");$("#nextwrap").style.display="";}else{nx.textContent="Everything learnt. Time to revise!";nx.setAttribute("data-go","");}
 var on={first:done>0,q:pct>=25,half:pct>=50,tq:pct>=75,all:pct===100,course:courseDone,streak3:st>=3,rev:rtotal>0&&rdone===rtotal};
 BADGES.forEach(function(b){var el=$("#b-"+b[0]);if(!el)return;if(on[b[0]]){el.className="badge on";if(!first&&!had[b[0]]){el.className="badge on pop";celebrate("Badge unlocked: "+b[1]+" "+b[2]+"!");setTimeout(function(){el.className="badge on";},900);}}else el.className="badge";had[b[0]]=on[b[0]];});
}
var toastT;function toast(m){var t=$("#toast");t.textContent=m;t.className="toast show";clearTimeout(toastT);toastT=setTimeout(function(){t.className="toast";},2800);}
function celebrate(m){toast(m);try{if(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;var cols=["#b48a3a","#7a1424","#d8bb79","#2f7d45","#94202f"];
 for(var i=0;i<46;i++){var s=doc.createElement("span");s.className="cf";s.style.left=Math.random()*100+"vw";s.style.background=cols[i%cols.length];s.style.animationDelay=Math.random()*.6+"s";s.style.animationDuration=1.8+Math.random()*1.4+"s";doc.body.appendChild(s);(function(x){setTimeout(function(){if(x.parentNode)x.parentNode.removeChild(x);},3600);})(s);}}catch(e){}}
doc.addEventListener("change",function(e){var i=e.target;if(!i||!i.getAttribute)return;
 var t=i.getAttribute("data-t"),r=i.getAttribute("data-r");
 if(t){if(i.checked)state.t[t]=1;else delete state.t[t];}
 if(r){if(i.checked)state.r[r]=1;else delete state.r[r];}
 if(t||r){if(i.checked)state.d[today()]=1;save();render(false);}
 if(i.id==="exam"){state.x=i.value;save();render(false);}
 if(i.id==="pend"){if(i.checked)doc.body.className+=" pending";else doc.body.className=doc.body.className.replace(/\\s*pending/g,"");}
});
$("#name").addEventListener("change",function(){state.n=this.value.replace(/[<>]/g,"").slice(0,24);save();render(false);});
if(state.n)$("#name").value=state.n;
$("#next").addEventListener("click",function(){var id=this.getAttribute("data-go");if(!id)return;var u=doc.getElementById(id);if(!u)return;var c=u.parentNode;while(c&&c.tagName!=="DETAILS")c=c.parentNode;if(c)c.open=true;
 u.className=u.className.replace(/\\s*flash/g,"")+" flash";if(u.scrollIntoView)u.scrollIntoView({behavior:"smooth",block:"center"});});
$("#openall").addEventListener("click",function(){var all=$$("details.course"),anyClosed=all.some(function(d){return !d.open;});all.forEach(function(d){d.open=anyClosed;});this.textContent=anyClosed?"Collapse all":"Expand all";});
function code(){try{return window.btoa(unescape(encodeURIComponent(JSON.stringify(state))));}catch(e){return JSON.stringify(state);}}
$("#showcode").addEventListener("click",function(){var a=$("#code");a.value=code();a.focus();a.select();toast("Copy this code and paste it on your other device.");});
$("#loadcode").addEventListener("click",function(){var v=$("#code").value.trim(),o=null;try{o=parse(decodeURIComponent(escape(window.atob(v))));}catch(e){o=parse(v);}
 if(!o){toast("That code doesn't look right. Copy it again and paste the whole thing.");return;}
 state=o;topics.forEach(function(i){i.checked=!!state.t[i.getAttribute("data-t")];});revs.forEach(function(i){i.checked=!!state.r[i.getAttribute("data-r")];});save();render(true);toast("Progress restored.");});
$("#savecopy").addEventListener("click",function(){try{
 topics.concat(revs).forEach(function(i){if(i.checked)i.setAttribute("checked","");else i.removeAttribute("checked");});
 var html="<!DOCTYPE html>\\n"+root.outerHTML.replace(/ class="[^"]*\\bjs\\b[^"]*"/,"");
 html=html.replace(/(<script id="saved-state" type="application\\/json">)[\\s\\S]*?(<\\/script>)/,"$1"+JSON.stringify(state).replace(/</g,"\\\\u003c")+"$2");
 var blob=new Blob([html],{type:"text/html"}),a=doc.createElement("a");
 if(!("download" in a)||!window.URL){throw new Error("no download");}
 a.href=URL.createObjectURL(blob);a.download=DATA.file.replace(/\\.html$/,"")+" (my progress).html";doc.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.parentNode.removeChild(a);},1500);
 toast("Saved a copy with your ticks. Open that file next time.");}catch(e){toast("This browser can't save files. Use the progress code instead.");}});
$("#reset").addEventListener("click",function(){if(!window.confirm||window.confirm("Clear all ticks, your streak and exam date?")){state={t:{},r:{},d:{},x:"",n:state.n};topics.concat(revs).forEach(function(i){i.checked=false;});save();render(true);toast("Fresh start. You've got this!");}});
render(true);
}catch(err){ if(root.className.indexOf("js")>-1){root.className=root.className.replace(/\\s*js/,"");} }
})();
`;

function page(s, d, p) {
  const g = groupOf(s);
  const totalTopics = p.courses.reduce((n, c) => n + c.units.reduce((m, u) => m + Math.max(1, u.topics.length), 0), 0);
  const units = p.courses.reduce((n, c) => n + c.units.length, 0);
  const fileName = `SDGS ${s.subject} ${d.label} - Exam Prep Planner.html`.replace(/[–\s]+/g, " ");
  const data = JSON.stringify({ key: p.key, file: fileName }).replace(/</g, "\\u003c");
  const badges = [["first", "🌱", "First step", "1 topic"], ["q", "🚀", "Quarter", "25% learnt"], ["half", "⭐", "Halfway", "50% learnt"], ["tq", "🔥", "On fire", "75% learnt"],
    ["all", "🎓", "Syllabus done", "100% learnt"], ["course", "🏅", "Course champ", "a full course"], ["streak3", "📅", "3-day streak", "study 3 days"], ["rev", "✅", "Exam ready", "all revised"]];
  return `<!DOCTYPE html>
<html lang="${s.lang === "te" ? "te" : "en"}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light">
<meta name="theme-color" content="#7a1424">
<title>${esc(s.subject)} ${esc(d.label)} · Exam Prep Planner · S.D.G.S College Hindupur</title>
<style>${CSS.replace(/\n/g, "")}</style>
</head>
<body>
<header class="top"><div class="wrap">
<div class="brand"><img src="${CREST}" alt="S.D.G.S College crest" width="46" height="66"><div><b>S.D.G.S DEGREE COLLEGE, HINDUPUR</b><small>Exam prep planner</small></div></div>
<h1>${esc(s.subject)}, <em>${esc(d.label)}</em></h1>
<p>${esc(g.id === "lang" ? "Common course for all UG programmes" : g.label)} · ${esc(semText(d))} · ${p.courses.length} courses · ${units} units · ${totalTopics} topics</p>
<p class="note">Tick each topic as you learn it, then tick “Revised” for each unit before the exam. This file works offline. Keep it on your phone, tablet or laptop.</p>
<p class="warn" id="warn">This viewer can't remember your ticks after you close it. For saved progress, open this file in Chrome, Safari, Edge or Firefox, or use <b>Save a copy with my progress</b> / the progress code at the bottom.</p>
<noscript><p class="note">Your viewer isn't running the interactive part, but you can still read and tick every topic below. For progress, badges and saving, open this file in a web browser.</p></noscript>
</div></header>

<main class="wrap">
<section class="dash" aria-label="Your progress">
<div class="panel hero">
<div class="ring" id="ring"><svg viewBox="0 0 112 112" aria-hidden="true"><circle class="bg" cx="56" cy="56" r="46"/><circle class="fg" cx="56" cy="56" r="46"/></svg><span><b id="pct">0%</b><small>learnt</small></span></div>
<div style="flex:1;min-width:0"><p class="lvl" id="lvl">Ready, set, study!</p><p class="msg" id="msg"></p>
<div class="bars"><div class="row"><span>Topics learnt</span><span class="bar"><i id="bl"></i></span><em id="blt"></em></div><div class="row"><span>Units revised</span><span class="bar rv"><i id="br"></i></span><em id="brt"></em></div></div></div>
</div>
<div class="grid3">
<div class="tile"><h3>Study streak</h3><div class="big" id="streak">0 days</div><p id="streakmsg"></p></div>
<div class="tile"><h3>Exam countdown</h3><div class="big" id="cd">—</div><p id="cdmsg"></p><input type="date" id="exam" aria-label="Exam date"></div>
<div class="tile" id="nextwrap"><h3>Next up</h3><p><button type="button" class="btn" id="next">Start studying</button></p><p><input type="text" id="name" placeholder="Your name (optional)" aria-label="Your name" maxlength="24"></p></div>
</div>
<div class="panel"><div class="badges">${badges.map(([id, icon, name, hint]) => `<div class="badge" id="b-${id}"><i>${icon}</i><b>${name}</b><small>${hint}</small></div>`).join("")}</div></div>
<div class="tools"><label class="chk"><input type="checkbox" id="pend">Show only what's left</label><button type="button" class="btn ghost" id="openall">Expand all</button></div>
</section>

${p.courses.map(courseBlock).join("\n")}

<section class="dash panel">
<details class="backup"><summary>Save or move your progress</summary>
<p style="font-size:14px;color:var(--ink2)">Your ticks are saved in this browser on this device. To keep them safe or continue on another phone or laptop:</p>
<button type="button" class="btn" id="savecopy">Save a copy with my progress</button>
<button type="button" class="btn ghost" id="showcode">Show my progress code</button>
<textarea id="code" aria-label="Progress code" placeholder="Paste a progress code here, then tap Restore"></textarea>
<button type="button" class="btn ghost" id="loadcode">Restore from code</button>
<button type="button" class="btn ghost" id="reset" style="border-color:#c9bca8;color:#6d625b">Start over</button>
</details>
</section>
</main>
<footer><div class="wrap">S.D.G.S Degree College, Hindupur · ${esc(SYLLABUS_INFO.framework)}, w.e.f. AY ${esc(SYLLABUS_INFO.effective)}<br>
Official syllabus and study guide: <a href="${SITE}/syllabus/${esc(p.key)}">${SITE.replace("https://", "")}/syllabus/${esc(p.key)}</a></div></footer>
<div class="toast" id="toast" role="status" aria-live="polite"></div>
<script id="planner-data" type="application/json">${data}</script>
<script id="saved-state" type="application/json">{}</script>
<script>${JS}</script>
</body>
</html>
`;
}

/* ---------- run ---------- */
const filesModule = path.join(root, "src/syllabus-files.js");
const meta = (await import(pathToFileURL(filesModule).href + "?t=" + Date.now())).default;
for (const s of SYLLABUS) {
  for (const d of s.docs) {
    const p = plan(s, d);
    const html = page(s, d, p);
    const out = path.join(OUT, `${p.key}-planner.html`);
    fs.writeFileSync(out, html);
    const kb = Math.round(Buffer.byteLength(html) / 1024);
    meta[d.file] = { ...(meta[d.file] || {}), planner: { file: `/docs/syllabus/${p.key}-planner.html`, kb } };
    console.log(`${p.key}-planner.html  ${kb} KB`);
  }
}
fs.writeFileSync(filesModule, "// Generated by scripts/brand-syllabus.mjs and scripts/build-planners.mjs. Do not edit by hand: run `npm run syllabus`.\n" +
  "export default " + JSON.stringify(meta, null, 2) + ";\n");
console.log("done: planners");
