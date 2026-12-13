/* ================= 数据：8 种猫格 ================= */
const BREEDS = [
  {
    id:"ragdoll", name:"布偶猫", en:"Ragdoll",
    img:"assets/ragdoll.jpg",
    tag:"温柔到骨子里的软糖",
    keywords:[["温柔似水","warm"],["慢热黏人",""],["情绪细腻",""]],
    brief:"看起来很好相处，心动却要很久；一旦认定就整个人软下来。",
    desc:"你是那种「看起来很好相处，心动却需要很久」的人。初见客气克制，把人放在一米之外慢慢观察；一旦把谁划进自己的范围，就会毫无保留地软下来——记住对方的偏好、照顾对方的情绪，连生气都怕吓到人。你不太擅长吵架，委屈先往肚子里咽。你真正要学的不是怎么更温柔，而是怎么在喜欢一个人的时候，不用一直让步来换。",
    love:"恋爱里你是人形挂件，喜欢被需要，也容易把对方的需求排在自己前面。",
    friend:"朋友眼里你像一块软糖，谁心情不好都想来找你，因为你会认真听。",
    work:"职场上是团队里的黏合剂，不争不抢，最容易被依赖，也最容易被忽略。",
    secret:"你的高冷只是加载中的样子，缓存好了就是无限黏人。",
    best:["maine","你负责温柔，它负责扛事"], challenge:["siamese","一个怕吵，一个停不下来"]
  },
  {
    id:"bsh", name:"英国短毛猫", en:"British Shorthair",
    img:"assets/bsh.jpg",
    tag:"万物皆可，我都可以",
    keywords:[["佛系淡定",""],["情绪稳定",""],["慢热靠谱","warm"]],
    brief:"内核极稳，别人焦虑到凌晨三点，你在认真地睡觉。",
    desc:"你的内核非常稳：别人焦虑到凌晨三点，你在认真地睡觉。不是不上心，而是你早就清楚大部分事急也没用。你话不多、边界清楚、不喜欢被打乱节奏，但答应下来的事会稳稳做完。你唯一的短板是太被动——喜欢的东西也懒得伸手去拿，所以常常错过。真正的稳，不只是不被影响，也包括该出手时出手。",
    love:"恋爱里你不擅长表达，但会在对方没注意的地方一直稳稳地存在着。",
    friend:"朋友眼里你是压舱石，谁慌了你一句「没事，会好的」就够了。",
    work:"情绪不内耗、输出稳定，是那种不抢功、但一离开团队就乱的人。",
    secret:"你不是没有情绪，只是把情绪调成了静音。",
    best:["orange","两个松弛的人从不互相催"], challenge:["siamese","它一秒十条消息，你三天回一条"]
  },
  {
    id:"siamese", name:"暹罗猫", en:"Siamese",
    img:"assets/siamese.jpg",
    tag:"我说话，是因为我在乎",
    keywords:[["话痨","warm"],["热情外放",""],["怕被冷落",""]],
    brief:"天生的气氛发动机，怕的不是孤独，是被忽略。",
    desc:"你天生自带话筒：情绪来得快、表达也直接，开心要分享，难受更要讲出来。你怕的不是孤独，是「被忽略」——消息不回、语气变淡，你能在第一时间察觉。你其实很聪明，擅长把场子盘活、把人串起来。只是偶尔话说得太满、太急，会在无意中盖过别人的声音。学会停顿三秒，你的表达会更有分量。",
    love:"恋爱里你话密、需求也密，需要对方明确地回应你的每一点情绪。",
    friend:"朋友眼里你是气氛组，谁一沉默你就过去戳他一下。",
    work:"擅长沟通协调，是团队里的喇叭和润滑剂，但讨厌一个人闷头干活。",
    secret:"你说话那么大声，其实是怕没人听见。",
    best:["orange","它脾气好，从不嫌你话多"], challenge:["rblue","你喊十句，它只回一个「嗯」"]
  },
  {
    id:"orange", name:"中华田园橘猫", en:"Orange Tabby",
    img:"assets/orange.jpg",
    tag:"先吃饭，再想人生",
    keywords:[["松弛乐天","warm"],["钝感力强",""],["随遇而安",""]],
    brief:"被生活捶几拳还能笑出来，一顿好吃的就能修好情绪。",
    desc:"你是那种被生活捶了几拳还能笑出来的人。对烂事有天然的钝感力：不记仇、不反复咀嚼，一顿好吃的就能把情绪修回正常值。因为不内耗，你活得比大多数人都轻松。代价是有点拖延、有点随便，计划常常停在第一步。你的天赋是「扛得住」，你的课题是「动起来」——你缺的从来不是能力，是一个非做不可的理由。",
    love:"恋爱里你不折腾、不查岗，只要能一起吃饭就很满足。",
    friend:"朋友眼里你是最没压力的那种人，一见到你就想笑。",
    work:"抗压、皮实、心态好，但需要有人推你一把才会真正开始。",
    secret:"你的快乐是真的，只是有时候也用来盖住别的情绪。",
    best:["bsh","同款佛系，可以一起躺一天"], challenge:["abyssinian","它要出门，你要躺平"]
  },
  {
    id:"maine", name:"缅因猫", en:"Maine Coon",
    img:"assets/maine.jpg",
    tag:"我先顶着，你别怕",
    keywords:[["可靠有担当","warm"],["沉默守护",""],["有原则",""]],
    brief:"不太会说，却总在最关键的时候出现。",
    desc:"你是那种不太会表达感情、却总在关键时刻出现的人。心里有一套很稳的原则，遇到不公的事会第一个站出来；对自己人护得死死的。你不擅长说软话，习惯用「我帮你把这件事办了」代替「我在乎你」。所有人都觉得你什么都能扛，所以你很少被照顾——但你也需要有人说一句：你歇会儿吧。",
    love:"恋爱里你话少但行动满分，是那种让人彻底安心的存在。",
    friend:"朋友眼里你是能靠的那个人，出事第一个电话打给你。",
    work:"有主见、能扛事，天生的小队长，最看不惯甩锅。",
    secret:"你看起来什么都能抗，其实也在等一句「你歇会儿吧」。",
    best:["ragdoll","你护着它，它软你心"], challenge:["munchkin","它闹起来你会想躲"]
  },
  {
    id:"rblue", name:"俄罗斯蓝猫", en:"Russian Blue",
    img:"assets/rblue.jpg",
    tag:"我不是冷淡，是耗电快",
    keywords:[["高敏感",""],["边界感强",""],["慢熟忠诚","warm"]],
    brief:"人多的场合自动省电，只对极少数人开放完整版。",
    desc:"你是典型的「看着很淡、内里很满」。人多的场合你自动切省电模式，安静地观察每个人，很少主动开口；你敏感细腻，别人一个眼神你能读出三层意思。私下里你其实话很多、也很幽默，只是这份版本只对极少数人开放。你不是不合群，你只是把有限的电量留给了真正重要的人。",
    love:"恋爱里你慢热到让人以为没兴趣，一旦认定就极其专一、极其忠诚。",
    friend:"朋友眼里你神秘又挑人，被你选进核心圈是一种荣幸。",
    work:"独立、专注，一个人能干完三个人的活，但极度讨厌无效会议。",
    secret:"你的社交电量只有 20%，用完就要回家充三天。",
    best:["bsh","互不打扰，是最高级的舒服"], challenge:["siamese","它的热情会瞬间把你电量清空"]
  },
  {
    id:"abyssinian", name:"阿比西尼亚猫", en:"Abyssinian",
    img:"assets/abyssinian.jpg",
    tag:"这个世界太好玩了，我全都要试",
    keywords:[["好奇心爆棚","warm"],["精力旺盛",""],["三分钟热度",""]],
    brief:"脑子里的标签页永远开着二十个，最怕的不是失败，是无聊。",
    desc:"你脑子里的标签页永远开着二十个。对新东西近乎本能地上头：学得快、上手快、丢得也快。你怕的不是失败，是无聊——一成不变的日子会让你整个人蔫掉。你的天赋是敢开始，你的课题是把它做完。真正让你发光的不是「又开了一个新坑」，而是有一个坑你愿意挖到底。",
    love:"恋爱里你需要新鲜感和一个能陪你玩的人，太沉闷会让你想跑。",
    friend:"朋友眼里你永远有新点子，跟你出门从来不会无聊。",
    work:"适合开荒，不适合收尾；给你新项目比给你涨薪更有效。",
    secret:"你换的不是爱好，是怕停下来就听见自己的声音。",
    best:["munchkin","两个疯子能玩到天亮"], challenge:["bsh","它的「随便」会把你憋坏"]
  },
  {
    id:"munchkin", name:"曼基康矮脚猫", en:"Munchkin",
    img:"assets/munchkin.jpg",
    tag:"用搞笑掩饰我很需要你",
    keywords:[["古灵精怪","warm"],["爱玩爱闹",""],["反差黏人",""]],
    brief:"看起来最没心没肺，其实最在乎别人怎么看你。",
    desc:"你是自带笑点的那种人：表情多、段子多，能把最尴尬的场子救回来。看起来最没心没肺，其实心里最在乎别人怎么看你——你常用搞笑去试探对方会不会留下。你极度需要陪伴，只是不好意思直接说「陪我说说话」。别人笑完就走了，只有很少人知道，你关上门之后有多安静。",
    love:"恋爱里你是闹腾的小太阳，也很容易因为一句敷衍悄悄难过。",
    friend:"朋友眼里你是开心果，但很少有人知道你回家后话就变少了。",
    work:"气氛和创意的来源，需要有人帮你把想法落地。",
    secret:"你的搞怪是敲门砖，敲开之后只想被抱一下。",
    best:["abyssinian","一起玩到疯，谁也不嫌谁"], challenge:["rblue","它的安静会让你以为被讨厌"]
  }
];
const B = {}; BREEDS.forEach(x=>B[x.id]=x);

/* ================= 题库：20 题 ================= */
const QUESTIONS = [
  { q:"周五晚上，你理想中的安排是——", o:[
    {t:"约一堆朋友出门吃饭，人多才热闹", s:{siamese:2, abyssinian:1}},
    {t:"一个人在家窝着，点外卖追剧", s:{bsh:2, rblue:1}},
    {t:"和最重要的人安静地待着，什么都不做", s:{ragdoll:2, maine:1}},
    {t:"临时起意，去个从没去过的地方", s:{abyssinian:2, munchkin:1}}
  ]},
  { q:"在全是陌生人的聚会上，你通常——", o:[
    {t:"很快就能和陌生人聊起来，一点不尴尬", s:{siamese:2, orange:1}},
    {t:"站在角落安静观察，等别人来找我", s:{rblue:2, ragdoll:1}},
    {t:"找到一个聊得来的人深聊，不管全场", s:{maine:2, ragdoll:1}},
    {t:"靠讲段子、搞怪，把自己塞进人群里", s:{munchkin:2, siamese:1}}
  ]},
  { q:"朋友情绪崩了来找你，你会——", o:[
    {t:"立刻放下手上的事，陪着，递纸巾", s:{ragdoll:2, maine:1}},
    {t:"帮他一条条拆问题，看怎么解决", s:{maine:2, bsh:1}},
    {t:"先讲个段子把气氛打开，再慢慢聊", s:{munchkin:2, orange:1}},
    {t:"安静地听，不打断也不急着评价", s:{bsh:2, rblue:1}}
  ]},
  { q:"计划被临时打乱的时候，你——", o:[
    {t:"无所谓，反正怎样都能玩得开心", s:{orange:2, munchkin:1}},
    {t:"心里有点烦，但嘴上说没事", s:{ragdoll:2, rblue:1}},
    {t:"马上重新排一个更好的方案", s:{abyssinian:2, maine:1}},
    {t:"有点崩溃，需要一点时间自己缓过来", s:{rblue:2, bsh:1}}
  ]},
  { q:"你的房间／桌面通常是——", o:[
    {t:"东西不多，每样都有固定位置", s:{bsh:2, rblue:1}},
    {t:"乱中有序，我闭着眼也知道东西在哪", s:{abyssinian:2, orange:1}},
    {t:"摆满喜欢的小玩意、照片和小灯", s:{munchkin:2, ragdoll:1}},
    {t:"干净整齐，但几乎没什么装饰", s:{maine:2, bsh:1}}
  ]},
  { q:"关于「表达喜欢」，你更像——", o:[
    {t:"直接说，想到就说，一天说好几次", s:{siamese:2, munchkin:1}},
    {t:"不说，但会默默记住你所有细节", s:{ragdoll:2, rblue:1}},
    {t:"用做事的方式，帮你把麻烦都办掉", s:{maine:2, bsh:1}},
    {t:"动手动脚，贴着闹你，让你没法忽视我", s:{munchkin:2, siamese:1}}
  ]},
  { q:"工作／学习里的你——", o:[
    {t:"一个人干效率最高，开会太耗电", s:{rblue:2, bsh:1}},
    {t:"擅长协调，大家有事都愿意找我", s:{maine:2, siamese:1}},
    {t:"什么都会一点，但很难坚持做到底", s:{orange:2, abyssinian:1}},
    {t:"稳定输出，不抢功，也不掉链子", s:{bsh:2, ragdoll:1}}
  ]},
  { q:"一天结束，你最需要的是——", o:[
    {t:"有人跟我讲讲今天都发生了什么", s:{siamese:2, munchkin:1}},
    {t:"一个人待着，什么都不用回应", s:{rblue:2, bsh:1}},
    {t:"有人抱我一下，一句话都不用说", s:{ragdoll:2, maine:1}},
    {t:"一顿好吃的，吃完就快乐了", s:{orange:2, munchkin:1}}
  ]},
  { q:"你最容易因为什么炸毛——", o:[
    {t:"被忽视，消息半天不回", s:{siamese:2, ragdoll:1}},
    {t:"私人空间被随便侵犯", s:{rblue:2, bsh:1}},
    {t:"有人不讲道理、欺负弱者", s:{maine:2, siamese:1}},
    {t:"被限制自由、被安排得明明白白", s:{abyssinian:2, orange:1}}
  ]},
  { q:"别人形容你最多的词是——", o:[
    {t:"可爱、会撒娇、像个小朋友", s:{munchkin:2, ragdoll:1}},
    {t:"靠谱、稳、交给他放心", s:{maine:2, bsh:1}},
    {t:"话多、热闹、自来熟", s:{siamese:2, orange:1}},
    {t:"有点神秘，看不透在想什么", s:{rblue:2, abyssinian:1}}
  ]},
  { q:"如果下一秒变成猫，你最想做的是——", o:[
    {t:"在窗台晒一整天太阳，谁也别叫我", s:{bsh:2, orange:1}},
    {t:"跑遍整栋楼，每个角落都要探一遍", s:{abyssinian:2, munchkin:1}},
    {t:"趴在喜欢的人腿上，一直不下来", s:{ragdoll:2, munchkin:1}},
    {t:"蹲在高处，安静看着所有人", s:{rblue:2, maine:1}}
  ]},
  { q:"你期待的亲密关系是——", o:[
    {t:"越黏越好，最好二十四小时都在一起", s:{ragdoll:2, siamese:1}},
    {t:"各自有空间，但需要的时候一定在", s:{rblue:2, maine:1}},
    {t:"开心最重要，别搞得那么沉重", s:{orange:2, munchkin:1}},
    {t:"一起玩、一起疯，永远不无聊", s:{abyssinian:2, siamese:1}}
  ]},
  { q:"遇到刚认识的人，你更可能——", o:[
    {t:"三分钟就能熟起来，主动找话题", s:{siamese:2, munchkin:1}},
    {t:"微笑点头，等对方先开口", s:{rblue:2, bsh:1}},
    {t:"先观察一会儿，找到共同点再聊", s:{ragdoll:2, maine:1}},
    {t:"直接开聊新东西，越聊越兴奋", s:{abyssinian:2, orange:1}}
  ]},
  { q:"关于「麻烦别人」，你——", o:[
    {t:"能自己解决就绝不开口", s:{rblue:2, bsh:1}},
    {t:"很正常，我有事也会直接找朋友", s:{siamese:2, orange:1}},
    {t:"不好意思开口，总怕给对方添负担", s:{ragdoll:2, bsh:1}},
    {t:"互相麻烦才叫关系好", s:{munchkin:2, abyssinian:1}}
  ]},
  { q:"别人对你好的时候，你的第一反应是——", o:[
    {t:"立刻说出来，夸回去", s:{siamese:2, munchkin:1}},
    {t:"记在心里，找机会加倍还", s:{ragdoll:2, maine:1}},
    {t:"有点不自在，不知道怎么接", s:{rblue:2, bsh:1}},
    {t:"用开玩笑把这份感动糊过去", s:{munchkin:2, orange:1}}
  ]},
  { q:"做一个重要决定时，你更依赖——", o:[
    {t:"自己的判断，想清楚就定了", s:{maine:2, rblue:1}},
    {t:"问问身边人的意见", s:{ragdoll:2, siamese:1}},
    {t:"先做了再说，边走边调", s:{abyssinian:2, munchkin:1}},
    {t:"反复权衡，直到觉得稳了", s:{bsh:2, orange:1}}
  ]},
  { q:"被别人误解的时候，你会——", o:[
    {t:"当场解释清楚，一秒都憋不住", s:{siamese:2, orange:1}},
    {t:"懒得解释，懂我的人自然懂", s:{bsh:2, rblue:1}},
    {t:"心里很委屈，但不太会争", s:{ragdoll:2, munchkin:1}},
    {t:"直接用行动证明，比说有用", s:{maine:2, orange:1}}
  ]},
  { q:"最让你觉得「活着真好」的瞬间是——", o:[
    {t:"跟一群人笑到肚子疼", s:{siamese:2, munchkin:1}},
    {t:"一个人待着，什么都不用管", s:{bsh:2, rblue:1}},
    {t:"被人需要、被依靠", s:{maine:2, ragdoll:1}},
    {t:"学到或玩到一个新东西", s:{abyssinian:2, orange:1}}
  ]},
  { q:"朋友最常吐槽你的是——", o:[
    {t:"太冲动，说干就干", s:{abyssinian:2, orange:1}},
    {t:"太慢热，不爱回消息", s:{rblue:2, bsh:1}},
    {t:"太能扛，什么都不跟人说", s:{maine:2, ragdoll:1}},
    {t:"太随性，计划永远赶不上变化", s:{orange:2, abyssinian:1}}
  ]},
  { q:"突然多出一天完全自由的假期，你会——", o:[
    {t:"睡到自然醒，在家躺一整天", s:{bsh:2, orange:1}},
    {t:"约人出门，热闹一下", s:{siamese:2, munchkin:1}},
    {t:"去一个没去过的地方", s:{abyssinian:2, munchkin:1}},
    {t:"陪最重要的人待一天", s:{ragdoll:2, maine:1}}
  ]}
];

/* ================= 访问码门禁 ================= */
const ACCESS_CODE = "1216";
function unlock(){
  const input = document.getElementById("accessInput");
  const error = document.getElementById("accessError");
  if(input.value.trim() !== ACCESS_CODE){
    error.classList.add("show");
    input.value = "";
    input.classList.remove("shake");
    void input.offsetWidth;          // 重新触发抖动动画
    input.classList.add("shake");
    input.focus();
    return;
  }
  document.getElementById("accessGate").classList.add("gate-hidden");
  document.getElementById("appShell").classList.remove("app-locked");
  document.getElementById("appHeader").classList.remove("app-locked");
  document.body.classList.remove("locked");
  error.classList.remove("show");
  window.scrollTo(0,0);
}
document.getElementById("unlockBtn").addEventListener("click", unlock);
document.getElementById("accessInput").addEventListener("keydown", e=>{
  if(e.key === "Enter"){ e.preventDefault(); unlock(); }
});
// 只允许输入数字
document.getElementById("accessInput").addEventListener("input", e=>{
  e.target.value = e.target.value.replace(/\D/g, "").slice(0, 4);
  if(e.target.value) document.getElementById("accessError").classList.remove("show");
});
window.addEventListener("load", ()=>document.getElementById("accessInput").focus());

/* ================= 状态与路由 ================= */
const state = { idx:0, answers:[] };
const views = { home:document.getElementById("view-home"), quiz:document.getElementById("view-quiz"), result:document.getElementById("view-result") };
const navLinks = document.getElementById("navLinks");

function show(name, push){
  Object.keys(views).forEach(k=>views[k].classList.toggle("active", k===name));
  [...navLinks.children].forEach(a=>a.classList.toggle("on", a.dataset.go===name));
  if(push && location.hash !== "#/"+name) location.hash = "#/"+name;
  window.scrollTo(0,0);
}
function route(){
  const h = (location.hash||"#/").replace("#/","");
  if(h==="quiz"){ renderQ(); show("quiz"); }
  else if(h==="result" && state.answers.length===QUESTIONS.length){ renderResult(); show("result"); }
  else{
    show("home");
    if(h==="gallery"){
      const el = document.getElementById("gallery");
      if(el) setTimeout(()=>{ el.scrollIntoView({behavior:"smooth",block:"start"}); }, 60);
    }
  }
}
window.addEventListener("hashchange", route);

/* ================= 首页图鉴 ================= */
const grid = document.getElementById("catGrid");
grid.innerHTML = BREEDS.map(b=>`
  <div class="cat-card">
    <div class="pic"><img src="${b.img}" alt="${b.name}" loading="lazy"></div>
    <div class="cat-body">
      <div class="cat-name"><b>${b.name}</b><span>${b.en}</span></div>
      <div class="cat-tag">${b.tag}</div>
      <p class="cat-desc">${b.brief}</p>
      <div class="tags">${b.keywords.map(k=>`<span class="tag ${k[1]}">${k[0]}</span>`).join("")}</div>
    </div>
  </div>`).join("");

/* ================= 答题 ================= */
const qTotal = document.getElementById("qTotal");
qTotal.textContent = QUESTIONS.length;

function renderQ(){
  const i = state.idx;
  const q = QUESTIONS[i];
  document.getElementById("qIdx").textContent = i+1;
  document.getElementById("qNum").textContent = "QUESTION " + String(i+1).padStart(2,"0");
  document.getElementById("qTitle").textContent = q.q;
  document.getElementById("qBar").style.width = (i/QUESTIONS.length*100) + "%";
  const box = document.getElementById("qOpts");
  box.innerHTML = "";
  q.o.forEach((o,oi)=>{
    const btn = document.createElement("button");
    btn.className = "opt";
    btn.innerHTML = `<span class="k">${"ABCD"[oi]}</span><span>${o.t}</span>`;
    btn.addEventListener("click", ()=>pick(oi, btn));
    box.appendChild(btn);
  });
  // 回看已选
  if(state.answers[i]!==undefined){
    const prev = box.children[state.answers[i]];
    if(prev) prev.classList.add("picked");
  }
  document.getElementById("backBtn").style.visibility = i===0 ? "hidden" : "visible";
}
let locked = false;
function pick(oi, btn){
  if(locked) return;
  locked = true;
  state.answers[state.idx] = oi;
  [...document.getElementById("qOpts").children].forEach(c=>c.classList.remove("picked"));
  btn.classList.add("picked");
  setTimeout(()=>{
    locked = false;
    if(state.idx < QUESTIONS.length-1){
      state.idx++;
      renderQ();
    } else {
      renderResult();
      location.hash = "#/result";
      show("result");
    }
  }, 260);
}
document.getElementById("backBtn").addEventListener("click", ()=>{
  if(state.idx>0){ state.idx--; renderQ(); }
});
document.getElementById("quitBtn").addEventListener("click", ()=>{ location.hash="#/"; });
document.getElementById("startBtn").addEventListener("click", start);
function start(){ state.idx=0; state.answers=[]; renderQ(); location.hash="#/quiz"; show("quiz"); }
document.getElementById("againBtn").addEventListener("click", start);
document.getElementById("allBtn").addEventListener("click", ()=>{ location.hash="#/gallery"; });

/* ================= 结果计算 ================= */
function compute(){
  const raw = {}; BREEDS.forEach(b=>raw[b.id]=0);
  state.answers.forEach((oi,qi)=>{
    const s = QUESTIONS[qi].o[oi].s;
    for(const k in s) raw[k] += s[k];
  });
  const max = {};
  BREEDS.forEach(b=>{
    max[b.id] = QUESTIONS.reduce((acc,q)=>{
      return acc + Math.max(0, ...q.o.map(o=>o.s[b.id]||0));
    },0);
  });
  const norm = BREEDS.map(b=>({ id:b.id, v: max[b.id] ? raw[b.id]/max[b.id] : 0 }));
  norm.sort((a,b)=>b.v-a.v);
  const top = norm[0].v || 1;
  const pct = {};
  norm.forEach(n=>{ pct[n.id] = Math.min(99, Math.round(n.v/top*92)+4); });
  return { order: norm, pct, raw, topId: norm[0].id };
}

function renderResult(){
  const r = compute();
  const b = B[r.topId];
  document.getElementById("rImg").src = b.img;
  document.getElementById("rImg").alt = b.name + " 插画";
  document.getElementById("rName").textContent = b.name;
  document.getElementById("rEn").textContent = b.en;
  document.getElementById("rScore").textContent = r.pct[b.id];
  document.getElementById("rTag").textContent = "「" + b.tag + "」";
  document.getElementById("rDesc").textContent = b.desc;
  document.getElementById("rLove").textContent = b.love;
  document.getElementById("rFriend").textContent = b.friend;
  document.getElementById("rWork").textContent = b.work;
  document.getElementById("rSecret").textContent = b.secret;

  document.getElementById("rBars").innerHTML = r.order.map(n=>`
    <div class="bar-row">
      <span class="nm">${B[n.id].name}</span>
      <span class="track"><i style="width:0" data-w="${r.pct[n.id]}"></i></span>
      <span class="pv">${r.pct[n.id]}%</span>
    </div>`).join("");
  requestAnimationFrame(()=>{
    document.querySelectorAll("#rBars .track i").forEach(el=>{
      setTimeout(()=>{ el.style.width = el.dataset.w + "%"; }, 60);
    });
  });

  const pair = (id, label, text)=>`
    <div class="pair-item">
      <img src="${B[id].img}" alt="${B[id].name}">
      <span>
        <span class="pt">${label}</span>
        <span class="pn">${B[id].name}</span>
        <span class="pd">${text}</span>
      </span>
    </div>`;
  document.getElementById("rPair").innerHTML =
    pair(b.best[0], "天生一对", b.best[1]) +
    pair(b.challenge[0], "需要磨合", b.challenge[1]);
}

/* ================= 启动 ================= */
route();
