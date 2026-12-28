var e={manifest:null,dayIndex:null,date:"",topic:"all",threadId:null,opOnly:!1},c=document.getElementById("app"),y=document.getElementById("topic-tabs"),T=document.getElementById("date-controls"),k=document.getElementById("header-meta"),I=document.getElementById("brand-link");function a(t){return t.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function p(t){if(t===void 0||Number.isNaN(t))return"0";if(t>=1e6)return`${(t/1e6).toFixed(1).replace(/\.0$/,"")}M`;if(t>=1e3)return`${(t/1e3).toFixed(1).replace(/\.0$/,"")}k`;return String(t)}function w(t){let s=Date.parse(t);if(Number.isNaN(s))return t;let n=Math.max(0,Math.floor((Date.now()-s)/1e3));if(n<60)return`${n}s ago`;let l=Math.floor(n/60);if(l<60)return`${l}m ago`;let o=Math.floor(l/60);if(o<48)return`${o}h ago`;return`${Math.floor(o/24)}d ago`}function g(t){let s=new Date(t);if(Number.isNaN(s.getTime()))return t;return s.toLocaleString(void 0,{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"})}function x(t){try{return new URL(t).hostname.replace(/^www\./,"")}catch{return t}}function E(t,s){let n=new Map(s.map((o)=>[o.shortUrl,o]));return a(t).replace(/https?:\/\/[^\s<]+/g,(o)=>{let d=n.get(o),i=d?.expandedUrl??o,r=d?.displayUrl??o;return`<a href="${a(i)}" target="_blank" rel="noopener">${a(r)}</a>`})}async function m(t){let s=await fetch(t,{cache:"no-cache"});if(!s.ok)throw Error(`HTTP ${s.status} loading ${t}`);return await s.json()}function L(){let t=new URLSearchParams(window.location.search);return{date:t.get("date")??"",topic:t.get("topic")??"all",threadId:t.get("t")}}function h(t){let s=new URLSearchParams,n=t.date??e.date,l=t.topic??e.topic,o=t.threadId===void 0?e.threadId:t.threadId;if(n&&e.manifest&&n!==e.manifest.latestDate)s.set("date",n);if(l&&l!=="all")s.set("topic",l);if(o){if(n)s.set("date",n);s.set("t",o)}let d=s.toString();return d?`?${d}`:"./"}function f(t){let s=h(t);window.history.pushState({},"",s),v()}function H(){if(!e.manifest||!e.dayIndex)return;let t=e.dayIndex.runs.length>0?`runs: ${e.dayIndex.runs.join(", ")}`:"";k.textContent=`${e.dayIndex.date}${t?` · ${t}`:""}`;let s=e.dayIndex.topics.reduce((i,r)=>i+r.items.length,0),n=[`<a class="tab-btn ${e.topic==="all"&&!e.threadId?"active":""}" href="${h({topic:"all",threadId:null})}" data-nav-topic="all">All <span class="tab-count">${s}</span></a>`];for(let i of e.dayIndex.topics){let r=e.topic===i.slug&&!e.threadId;n.push(`<a class="tab-btn ${r?"active":""}" href="${h({topic:i.slug,threadId:null})}" data-nav-topic="${a(i.slug)}">${a(i.shortTitle||i.title)} <span class="tab-count">${i.items.length}</span></a>`)}y.innerHTML=n.join(""),y.querySelectorAll("a[data-nav-topic]").forEach((i)=>{i.addEventListener("click",(r)=>{if(r.metaKey||r.ctrlKey||r.shiftKey)return;r.preventDefault(),f({topic:i.dataset.navTopic??"all",threadId:null})})});let o=e.manifest.dates.map((i,r)=>{let u=r===0?`${i} (Latest)`:i;return`<option value="${a(i)}" ${i===e.date?"selected":""}>${a(u)}</option>`}).join("");T.innerHTML=`<select class="date-select" id="date-select" aria-label="Select date">${o}</select>`;let d=document.getElementById("date-select");d?.addEventListener("change",()=>{f({date:d.value,threadId:null})})}function M(t,s){let n=h({date:e.date,topic:e.topic,threadId:t.id}),l=s?`<span class="badge">${a(t.topicTitle)}</span>`:"",o=t.hasArticle?'<span class="badge badge-article">Article</span>':"",d=t.reason?`<span class="badge badge-reason">${a(t.reason)}</span>`:"",i=t.refUrl?`<a class="ref-domain" href="${a(t.refUrl)}" target="_blank" rel="noopener">(${a(x(t.refUrl))})</a>`:"",r=t.pic?`<img class="item-thumb" src="${a(t.pic)}" alt="" loading="lazy" />`:"";return`
    <li class="item-row">
      <div class="item-rank">${t.rank}</div>
      <div class="item-body">
        <div class="item-title-line">
          ${l}
          <a class="item-title" href="${n}" data-thread-id="${a(t.id)}">${a(t.title)}</a>
          ${o}
          ${d}
          ${i}
        </div>
        ${t.summary?`<div class="item-summary">${a(t.summary)}</div>`:""}
        <div class="item-meta">
          <span class="author">@${a(t.authorHandle)}</span>
          <span title="${a(g(t.createdAt))}">${a(w(t.createdAt))}</span>
          <span>❤ ${p(t.metrics.likes)}</span>
          <span>\uD83D\uDD16 ${p(t.metrics.bookmarks)}</span>
          <span>\uD83D\uDCAC ${t.repliesCount} replies (${t.numPosts} posts)</span>
          <a href="${a(t.xUrl)}" target="_blank" rel="noopener">View on X ↗</a>
        </div>
      </div>
      ${r}
    </li>
  `}function P(t,s){let n=t.items.length===0?'<div class="state-box">No curated posts for this topic today.</div>':`<ul class="item-list">${t.items.map((l)=>M(l,s)).join("")}</ul>`;return`
    <section class="topic-section">
      <div class="topic-section-header">
        <h2 class="topic-section-title">${a(t.title)}</h2>
        <span class="topic-section-desc">${a(t.description)}</span>
      </div>
      ${n}
    </section>
  `}function A(){if(!e.dayIndex)return;document.title=`${e.manifest?.siteTitle??"DailyXplore"} — ${e.dayIndex.date}`;let t=e.topic==="all"?e.dayIndex.topics:e.dayIndex.topics.filter((s)=>s.slug===e.topic);if(t.length===0){c.innerHTML='<div class="state-box">Topic not found.</div>';return}c.innerHTML=t.map((s)=>P(s,!1)).join(""),c.querySelectorAll("a[data-thread-id]").forEach((s)=>{s.addEventListener("click",(n)=>{if(n.metaKey||n.ctrlKey||n.shiftKey)return;n.preventDefault(),f({threadId:s.dataset.threadId??null})})})}function b(t){let s=t.role==="op"||t.role==="self_thread",n=t.role==="op"?"OP":t.role==="self_thread"?`OP #${t.index+1}`:`#${t.index+1}`,l=t.role==="reply"?t.indentation*18:0,o=t.media.length>0?`<div class="media-grid">${t.media.map((r)=>{if(!r.url)return"";if(r.type==="video"||r.type==="animated_gif"||/\.mp4(?:\?|$)/i.test(r.url))return`<video controls preload="metadata" playsinline ${r.type==="animated_gif"?"loop muted":""} src="${a(r.url)}"></video>`;return`<a href="${a(r.url)}" target="_blank" rel="noopener"><img src="${a(r.url)}" alt="${a(r.altText??"")}" loading="lazy" /></a>`}).join("")}</div>`:"",d=t.article?`<div class="post-article">
        <div class="post-article-title">${a(t.article.title)}</div>
        <div class="post-article-body">${a(t.article.text||t.article.previewText||"")}</div>
      </div>`:"",i=t.quotedPost?`<div class="quoted-card">
        <div class="quoted-header">
          <strong>${a(t.quotedPost.authorName)}</strong> @${a(t.quotedPost.authorHandle)} ·
          <a href="${a(t.quotedPost.url)}" target="_blank" rel="noopener">Quoted post ↗</a>
        </div>
        <div class="post-text">${a(t.quotedPost.text)}</div>
      </div>`:"";return`
    <article class="post-card role-${t.role}" style="margin-left:${l}px">
      <div class="post-header">
        <span class="post-floor">${n}</span>
        ${s?'<span class="op-tag">楼主 / OP</span>':""}
        <span class="post-author-name">${a(t.authorName)}</span>
        <span class="post-author-handle">@${a(t.authorHandle)}</span>
        <span class="post-time" title="${a(t.createdAt)}">${a(g(t.createdAt))}</span>
      </div>
      ${t.text?`<div class="post-text">${E(t.text,t.urls)}</div>`:""}
      ${d}
      ${i}
      ${o}
      <div class="post-footer">
        <span>❤ ${p(t.metrics.likes)}</span>
        <span>\uD83D\uDD01 ${p(t.metrics.retweets)}</span>
        <span>\uD83D\uDD16 ${p(t.metrics.bookmarks)}</span>
        <a href="${a(t.url)}" target="_blank" rel="noopener">Original ↗</a>
      </div>
    </article>
  `}async function D(t){c.innerHTML='<div class="state-box">Loading thread…</div>';try{let s=await m(`./data/days/${encodeURIComponent(e.date)}/threads/${encodeURIComponent(t)}.json`),{item:n}=s;document.title=`${n.title} — ${e.manifest?.siteTitle??"DailyXplore"}`;let l=s.posts.filter((r)=>r.role!=="reply"),o=s.posts.filter((r)=>r.role==="reply"),d=h({date:e.date,topic:e.topic,threadId:null}),i=()=>{let r=e.opOnly?"":o.length>0?`<div class="replies-divider">Top Replies (${o.length})</div>${o.map(b).join("")}`:'<div class="state-box">No replies captured for this tweet.</div>';c.innerHTML=`
        <div class="thread-nav">
          <a class="btn" href="${d}" id="back-btn">← Back to ${a(e.topic==="all"?e.date:n.topicTitle)}</a>
          <div class="thread-actions">
            <button type="button" class="btn ${e.opOnly?"active":""}" id="op-only-btn">
              ${e.opOnly?"Showing OP Only ✓":"OP Only (只看楼主)"}
            </button>
            <a class="btn" href="${a(n.xUrl)}" target="_blank" rel="noopener">View on X ↗</a>
            <a class="btn" href="./${a(n.threadPath)}" target="_blank" rel="noopener">Thread JSON</a>
          </div>
        </div>

        <header class="thread-header">
          <div>
            <span class="badge">${a(n.topicTitle)}</span>
            ${n.reason?`<span class="badge badge-reason">${a(n.reason)}</span>`:""}
          </div>
          <h1 class="thread-title">${a(n.title)}</h1>
          ${n.summary?`<div class="thread-summary-box">${a(n.summary)}</div>`:""}
          <div class="item-meta">
            <span class="author">${a(n.authorName)} (@${a(n.authorHandle)})</span>
            <span>${a(g(n.createdAt))}</span>
            <span>❤ ${p(n.metrics.likes)}</span>
            <span>\uD83D\uDD16 ${p(n.metrics.bookmarks)}</span>
            <span>\uD83D\uDCAC ${o.length} replies</span>
            ${n.refUrl?`<a href="${a(n.refUrl)}" target="_blank" rel="noopener">Link: ${a(x(n.refUrl))} ↗</a>`:""}
          </div>
        </header>

        <section class="post-list">
          ${l.map(b).join("")}
          ${r}
        </section>
      `,document.getElementById("back-btn")?.addEventListener("click",(u)=>{if(u.metaKey||u.ctrlKey)return;u.preventDefault(),f({threadId:null})}),document.getElementById("op-only-btn")?.addEventListener("click",()=>{e.opOnly=!e.opOnly,i()})};i()}catch(s){c.innerHTML=`<div class="state-box">Failed to load thread: ${a(s.message)}</div>`}}async function v(){if(!e.manifest)e.manifest=await m("./data/manifest.json"),I.textContent=e.manifest.siteTitle||"DailyXplore";let t=L(),s=t.date&&e.manifest.dates.includes(t.date)?t.date:e.manifest.latestDate,n=!e.dayIndex||e.date!==s;if(e.date=s,e.topic=t.topic||"all",e.threadId=t.threadId,n)e.dayIndex=await m(`./data/days/${encodeURIComponent(e.date)}/index.json`);if(H(),e.threadId)await D(e.threadId);else e.opOnly=!1,A()}I.addEventListener("click",(t)=>{if(t.metaKey||t.ctrlKey||t.shiftKey)return;t.preventDefault(),f({date:e.manifest?.latestDate,topic:"all",threadId:null})});window.addEventListener("popstate",()=>{v()});v().catch((t)=>{c.innerHTML=`<div class="state-box">Could not load digest data: ${a(t.message)}</div>`});
