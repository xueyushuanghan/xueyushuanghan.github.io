import { mkdirSync, writeFileSync } from 'node:fs'
import { notes } from './notes.mjs'
import { demos } from './demos.mjs'


const base='https://xueyushuanghan.github.io/'
const gh='https://github.com/xueyushuanghan'
const date='2026-12-28'
const line=(content,size=20)=>`<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${content}</svg>`
const arr=line('<path d="M4 12h16m-6-6 6 6-6 6"/>',17)
const out=line('<path d="M6 18 18 6M6 6h12v12"/>',15)
const book=line('<path d="M4 4.8c3-.8 5-.4 8 1.2 3-1.6 5-2 8-1.2v14c-3-.8-5-.4-8 1.2-3-1.6-5-2-8-1.2zM12 6v14"/>',23)
const lab=line('<path d="M9 3h6M10 3v7L4 19q0 2 2 2h12q2 0 2-2l-6-9V3M7 15q3-2 5 0t5 0"/>',23)
const git=`<svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .7A11.6 11.6 0 0 0 8.3 23.3c.58.1.79-.25.79-.56v-2.16c-3.22.7-3.9-1.36-3.9-1.36-.53-1.35-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.17.08 1.78 1.19 1.78 1.19 1.03 1.77 2.72 1.26 3.38.96.1-.75.4-1.26.74-1.55-2.58-.29-5.29-1.28-5.29-5.73 0-1.27.46-2.3 1.2-3.12-.12-.3-.52-1.48.12-3.08 0 0 .98-.31 3.2 1.2a11.1 11.1 0 0 1 5.83 0c2.22-1.51 3.19-1.2 3.19-1.2.64 1.6.24 2.78.12 3.08.75.82 1.2 1.85 1.2 3.12 0 4.46-2.72 5.44-5.3 5.73.42.37.79 1.07.79 2.16v3.17c0 .31.21.67.8.56A11.6 11.6 0 0 0 12 .7Z"/></svg>`
const moon=line('<path d="M20.7 14A9.2 9.2 0 0 1 10 3.3 9 9 0 1 0 20.7 14Z"/>')
const sun=line('<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19m0-14-1.5 1.5m-11 11L5 19"/>')
const sketches=[
`<path fill="#dfefe6" stroke="none" d="M15 50Q-1 28 24 12T69 27Q79 53 54 60T15 50Z"/>
<path d="M9 56h63m-52-6 6-22 20-12 15 13" stroke="#233e3e" stroke-width="8"/>
<path d="M20 50 26 28 46 16 61 29" stroke="#fffaf0" stroke-width="4.8"/>
<path d="M13 49h15l4 7H9Z" fill="#65b19f"/>
<g fill="#81c8b5"><circle cx="26" cy="28" r="5"/><circle cx="46" cy="16" r="5"/></g>
<path d="m60 28-7 6 2 5m5-11 7 5-1 5M31 35l-3 10M15 22l-4-3m9-2-2-4"/>
<path d="M55 44h11v11H55Z" fill="#ffb45c"/>`,
`<path fill="#e4eef8" stroke="none" d="M8 31Q11 8 39 7T72 30Q77 51 51 58T8 31Z"/>
<path d="M40 27 62 15v33L40 37" fill="#b9d3e8" stroke-dasharray="3 3"/>
<path d="M10 23h26a3 3 0 0 1 3 3v13a3 3 0 0 1-3 3H10z" fill="#fffaf0"/>
<path d="m39 28 8-4v17l-8-5zm-22-5v-4h9v4M23 42 13 55m10-13 10 13M11 28h6" fill="#85b3d5"/>
<circle cx="30" cy="33" r="5" fill="#8ec1d2"/><path d="m57 29 7-4 7 4-7 4zm0 0v8l7 4 7-4v-8m-7 4v8" fill="#ffc475"/>
<path d="M58 12h-5v6m15-6h5v6M58 51h-5v-6m15 6h5v-6"/>`,
`<path d="M9 38Q6 14 34 10T70 26Q80 55 49 59T9 38Z" fill="#f8eadb" stroke="none"/>
<path d="M14 10v43h57M10 15l4-5 4 5M66 49l5 4-5 4"/>
<path d="M15 32h56" stroke-dasharray="3 4" stroke-width="1.3"/>
<path d="M17 49c5 0 6-33 13-33s6 26 13 26 6-15 12-15 6 8 10 8l5-3" stroke="#c46940" stroke-width="2.7"/>
<circle cx="30" cy="16" r="3.5" fill="#ffbf61"/><circle cx="43" cy="42" r="3.5" fill="#ffbf61"/>`
]
const thumb=i=>`<svg class="thumb" aria-hidden="true" viewBox="0 0 82 68" fill="none" stroke="#254540" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.95">${sketches[i]}</svg>`
const output=(file,data)=>writeFileSync(file,data.trim()+'\n')
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const urls=[]
mkdirSync('en',{recursive:true})
for(const en of [false,true]){
 const t=(cn,us)=>en?us:cn
 const dir=en?'en/':'',up=en?'../':'',lang=t('zh-CN','en')
 const name=t('血雨霜寒','Xueyushuanghan')
 const intro=t('我在武汉大学读机器人工程，关注具身智能。','I study Robotics Engineering at Wuhan University, with a focus on embodied AI.')
 const thought=t('我想弄明白，机器人从看见一块积木到伸手拿起它，中间要做哪些判断。','How does a robot get from seeing a block to picking it up? I write about the steps in between.')
 const [arm,camera,feedback]=demos(en)
 const posts=notes(en,arm,camera,feedback)
 const calendar=t('2026 年 12 月 28 日','December 28, 2026')
 const files=['index','articles','about']
 const labels=[t('首页','Home'),t('文章','Notes'),t('关于','About')]
 const ghlink=`<a class="handle" href="${gh}">${git}github.com/xueyushuanghan ${out}</a>`
 const portrait=`<img class="robot" src="${up}robot.webp" width="900" height="600" fetchpriority="high" alt="${t('樱花树下，系绿围巾的小机器人正用夹爪拿起一块橙色积木。','A little robot wearing a green scarf holds up an orange block under cherry blossoms.')}">`
 const page=(slug,title,description,body,cls='',section=slug)=>{
 const filename=slug+'.html',url=dir+(slug==='index'?'':filename)
 urls.push(base+url)
 const alt= (en?'':'en/')+(slug==='index'?'':filename)
 const header=files.map((k,i)=>`<a href="${k}.html"${section===k?' aria-current="page"':''}>${labels[i]}</a>`).join('')
 const headline=title?title+' · '+name:name+t(' · 机器人工程与具身智能',' · Robotics & Embodied AI')
 output(dir+filename,`<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(headline)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${base+url}">
<link rel="alternate" hreflang="${t('en','zh-CN')}" href="${base+alt}">
<link rel="alternate" type="application/rss+xml" href="feed.xml" title="${name} RSS">
<link rel="icon" href="${up}mark.svg" type="image/svg+xml">
<meta property="og:title" content="${esc(headline)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${base}robot.webp">
<meta property="og:url" content="${base+url}">
<meta property="og:type" content="${cls==='post'?'article':'website'}">
<script>try{document.documentElement.dataset.theme=localStorage.getItem('blog-color')||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light')}catch{}</script>
<link rel="stylesheet" href="${up}style.css">
<script defer src="${up}site.js"></script>
</head>
<body>
<a class="skip" href="#main">${t('跳到正文','Skip to content')}</a>
<header><a class="brand" href="index.html"><img src="${up}mark.svg" width="36" height="36" alt=""><span>${name}</span></a>
<nav aria-label="${t('主导航','Primary')}">${header}<span class="sep"></span><a class="lang" lang="${t('en','zh-CN')}" href="${en?'../':'en/'}${filename}">${t('EN','中文')}</a><button id="theme" hidden aria-label="${t('切换配色','Switch theme')}">${moon}${sun}</button></nav></header>
<main class="${cls}" id="main">${body}</main>
<footer><span>© 2026 ${name}</span><div><a href="${gh}">GitHub ${out}</a><a href="feed.xml">RSS</a><a href="#main">${t('回到顶部','Back to top')} ↑</a></div></footer>
</body>
</html>`)
 }
 const rows=posts.map((p,i)=>`<li><a class="entry" href="${p.slug}.html">${thumb(i)}<div><h3>${p.title}</h3><p>${p.intro}</p></div><span class="topic">${p.topic}</span>${arr}</a></li>`).join('\n')
 const latest=`<ul class="entries">${rows}</ul>`
 page('index','',intro+ (en?' ':'')+thought,`
 <section class="hero">
  <div><h1>${t('你好，我是','Hi, I’m ')}<span>${name}</span>${t('。','.')}</h1>
  <p>${t('我在<strong>武汉大学</strong>读机器人工程，关注<strong>具身智能</strong>。','I study <strong>Robotics Engineering</strong> at Wuhan University, with a focus on <strong>embodied AI</strong>.')}<br>${thought}</p>${ghlink}</div>
  ${portrait}
 </section>
 <section class="group"><div class="section-title"><h2>${book}${t('最新文章','Latest notes')}</h2><a href="articles.html">${t('全部文章','All notes')} ${arr}</a></div>${latest}</section>
 <section class="group"><div class="section-title"><h2>${lab}${t('机械臂实验台','Arm playground')}</h2><a href="arm.html">${t('查看原理','How it works')} ${arr}</a></div>${arm}</section>
 `,'home')
 page('articles',labels[1],t('机器人运动学、机器视觉与反馈控制的学习笔记和互动实验。','Interactive notes on robot kinematics, computer vision and feedback control.'),`
 <div class="heading"><h1>${t('文章','Notes')}</h1><p>${t('从一个小问题出发，用一张图、几行公式和一个可以动手试的实验，拆解机器人的动作。','Each note starts with a small question about robots and includes an experiment you can run in the browser.')}</p></div>
 <div class="section-title"><h2 class="date"><time datetime="${date}">${calendar}</time></h2><a href="feed.xml">${t('订阅 RSS','RSS feed')} ${out}</a></div>${latest}`,'archive')
 page('about',labels[2],intro,`<div class="hero about-intro"><div><h1>${t('关于我','About me')}</h1><p>${t('你好，我是血雨霜寒。','Hi, I’m Xueyushuanghan. ')}${intro}</p>${ghlink}</div>${portrait}</div>
 <div class="copy"><h2>${t('从一块积木说起','It starts with a block')}</h2>
 <p>${t('桌上有一块积木。人伸手去拿，几乎不用想手肘该往哪儿弯，或者积木滑了一点之后手该怎么跟过去。把这件小事交给机器人，每一步都值得单独拿出来琢磨。','When we reach for a block, we rarely stop to decide which way to bend an elbow or how to adjust if the block slips. For a robot, each small decision deserves a closer look.')}</p>
 <p>${t('这也是我对具身智能感兴趣的地方。一个动作会改变眼前的画面，新的画面又会影响下一步动作。这里的笔记围绕这个过程展开。','That loop is what draws me to embodied AI. An action changes what the robot sees, and what it sees shapes its next action. These notes explore that connection.')}</p>
 <h2>${t('这组笔记怎么读','A reading path')}</h2>
 <ol><li><a href="camera.html">${t('先看清位置','Find the block')}</a> · ${t('从相机里的像素算出实际偏移。','Translate pixels into distances.')}</li><li><a href="arm.html">${t('再伸手去够','Reach for it')}</a> · ${t('从目标位置反推出关节角度。','Work backwards from a target to the joint angles.')}</li><li><a href="feedback.html">${t('最后修正偏差','Correct the motion')}</a> · ${t('看看每一步走多远才会逐渐接近目标。','Explore when feedback brings the tip closer.')}</li></ol>
 <h2>${t('交流','Get in touch')}</h2>
 <p>${t('如果你想讨论推导过程或指出实验里的问题，欢迎在','For questions and corrections, open a thread in ')}<a href="${gh}/xueyushuanghan.github.io/issues">${t('博客仓库的 Issues','the blog’s GitHub Issues')}</a>${t(' 留言。','.')}</p></div>`,'about')
 posts.forEach((p,i)=>{
 const next=posts[(i+1)%posts.length]
 page(p.slug,p.title,p.intro,`<article><div class="post-meta"><a href="articles.html">← ${t('全部文章','All notes')}</a><time datetime="${date}">${calendar}</time><span>${p.topic}</span></div>
 <h1>${p.title}</h1><div class="copy">${p.body}<h2>${t('延伸阅读','Further reading')}</h2><p><a href="${p.source}">${p.sourceTitle} ${out}</a></p></div>
 <a class="next" href="${next.slug}.html"><span>${t('接着读','Read next')}</span>${next.title} ${arr}</a></article>`,'post','articles')
 })
 output(dir+'feed.xml',`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel><title>${name}</title><link>${base+dir}</link><description>${esc(intro)}</description><language>${lang}</language>
${posts.map(p=>`<item><title>${esc(p.title)}</title><description>${esc(p.intro)}</description><link>${base+dir+p.slug}.html</link><guid>${base+dir+p.slug}.html</guid><pubDate>${new Date(date+'T00:00:00+08:00').toUTCString()}</pubDate></item>`).join('\n')}
</channel></rss>`)
}
output('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(url=>`<url><loc>${url}</loc></url>`).join('\n')}\n</urlset>`)
output('404.html',`<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>404 · 血雨霜寒</title><link rel="stylesheet" href="/style.css"></head><body><main class="hero"><div><h1>404 · 超出可达范围</h1><p>没有找到这个页面。</p><a class="handle" href="/">返回首页 ${arr}</a></div><img class="robot" src="/robot.webp" width="900" height="600" alt=""></main></body></html>`)
