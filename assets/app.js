var O=/^(\d{4})-(\d{2})-(\d{2})$/;function S(t){let e=O.exec(t);if(!e)throw Error(`Invalid ISO date "${t}" (expected YYYY-MM-DD)`);return{year:e[1],month:e[2],day:e[3]}}function w(t){let{year:e,month:n,day:a}=S(t);return`${e}/${n}/${a}`}function k(t){return`data/days/${w(t)}/index.json`}function E(t,e){return`data/days/${w(t)}/threads/${e}.json`}function r(t){return t.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function p(t){let e=r(t),n=[];return e=e.replace(/`([^`]+)`/g,(a,i)=>{let o=n.length;return n.push(`<code>${i}</code>`),`\x00CODE${o}\x00`}),e=e.replace(/!\[([^\]]*)\]\((https?:\/\/[^)\s]+)\)/g,(a,i,o)=>`<a href="${o}" target="_blank" rel="noopener"><img class="article-img" src="${o}" alt="${i}" loading="lazy" /></a>`),e=e.replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g,(a,i,o)=>`<a href="${o}" target="_blank" rel="noopener">${i}</a>`),e=e.replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>"),e=e.replace(/(^|[\s(])\*([^*\n]+)\*(?=[\s).,!?:;]|$)/g,"$1<em>$2</em>"),e=e.replace(/(^|[\s(>])(https?:\/\/[^\s<)]+)/g,(a,i,o)=>`${i}<a href="${o}" target="_blank" rel="noopener">${o}</a>`),e=e.replace(/\u0000CODE(\d+)\u0000/g,(a,i)=>n[Number(i)]??""),e}function M(t){let e=t.replace(/\r\n/g,`
`).split(`
`),n=[],a=0;while(a<e.length){let o=e[a].trim();if(!o){a++;continue}if(o.startsWith("```")){let c=[];a++;while(a<e.length&&!e[a].trim().startsWith("```"))c.push(e[a]),a++;if(a<e.length)a++;n.push(`<pre class="article-pre"><code>${r(c.join(`
`))}</code></pre>`);continue}if(/^(-{3,}|\*{3,}|_{3,})$/.test(o)){n.push("<hr />"),a++;continue}let d=o.match(/^(#{1,4})\s+(.+)$/);if(d){let c=Math.min(d[1].length+1,5);n.push(`<h${c}>${p(d[2])}</h${c}>`),a++;continue}if(o.startsWith(">")){let c=[];while(a<e.length&&e[a].trim().startsWith(">"))c.push(e[a].trim().replace(/^>\s?/,"")),a++;n.push(`<blockquote>${c.map(p).join("<br />")}</blockquote>`);continue}if(o.includes("|")&&a+1<e.length&&/^\s*\|?[\s:-]+\|[\s|:-]*$/.test(e[a+1])){let c=(g)=>g.trim().replace(/^\||\|$/g,"").split("|").map((v)=>v.trim()),m=c(o);a+=2;let T=[];while(a<e.length&&e[a].trim().includes("|"))T.push(c(e[a])),a++;let H=`<thead><tr>${m.map((g)=>`<th>${p(g)}</th>`).join("")}</tr></thead>`,A=`<tbody>${T.map((g)=>`<tr>${g.map((v)=>`<td>${p(v)}</td>`).join("")}</tr>`).join("")}</tbody>`;n.push(`<div class="article-table-wrap"><table>${H}${A}</table></div>`);continue}if(/^[-*•]\s+/.test(o)){let c=[];while(a<e.length&&/^[-*•]\s+/.test(e[a].trim()))c.push(e[a].trim().replace(/^[-*•]\s+/,"")),a++;n.push(`<ul>${c.map((m)=>`<li>${p(m)}</li>`).join("")}</ul>`);continue}if(/^\d+[.)]\s+/.test(o)){let c=[];while(a<e.length&&/^\d+[.)]\s+/.test(e[a].trim()))c.push(e[a].trim().replace(/^\d+[.)]\s+/,"")),a++;n.push(`<ol>${c.map((m)=>`<li>${p(m)}</li>`).join("")}</ol>`);continue}let l=[];while(a<e.length&&e[a].trim()!==""&&!e[a].trim().startsWith("```")&&!/^#{1,4}\s+/.test(e[a].trim())&&!e[a].trim().startsWith(">")&&!/^[-*•]\s+/.test(e[a].trim())&&!/^\d+[.)]\s+/.test(e[a].trim())&&!/^(-{3,}|\*{3,}|_{3,})$/.test(e[a].trim()))l.push(e[a].trim()),a++;n.push(`<p>${l.map(p).join("<br />")}</p>`)}return n.join(`
`)}var s={manifest:null,dayIndex:null,date:"",topic:"all",threadId:null,opOnly:!1},u=document.getElementById("app"),L=document.getElementById("topic-tabs"),j=document.getElementById("date-controls"),N=document.getElementById("header-meta"),D=document.getElementById("brand-link");function h(t){if(t===void 0||Number.isNaN(t))return"0";if(t>=1e6)return`${(t/1e6).toFixed(1).replace(/\.0$/,"")}M`;if(t>=1e3)return`${(t/1e3).toFixed(1).replace(/\.0$/,"")}k`;return String(t)}function q(t){let e=Date.parse(t);if(Number.isNaN(e))return t;let n=Math.max(0,Math.floor((Date.now()-e)/1e3));if(n<60)return`${n}s ago`;let a=Math.floor(n/60);if(a<60)return`${a}m ago`;let i=Math.floor(a/60);if(i<48)return`${i}h ago`;return`${Math.floor(i/24)}d ago`}function I(t){let e=new Date(t);if(Number.isNaN(e.getTime()))return t;return e.toLocaleString(void 0,{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"})}function _(t){try{return new URL(t).hostname.replace(/^www\./,"")}catch{return t}}function R(t,e){let n=new Map(e.map((i)=>[i.shortUrl,i]));return r(t).replace(/https?:\/\/[^\s<]+/g,(i)=>{let o=n.get(i),d=o?.expandedUrl??i,l=o?.displayUrl??i;return`<a href="${r(d)}" target="_blank" rel="noopener">${r(l)}</a>`})}async function b(t){let e=await fetch(t,{cache:"no-cache"});if(!e.ok)throw Error(`HTTP ${e.status} loading ${t}`);return await e.json()}function U(){let t=new URLSearchParams(window.location.search);return{date:t.get("date")??"",topic:t.get("topic")??"all",threadId:t.get("t")}}function f(t){let e=new URLSearchParams,n=t.date??s.date,a=t.topic??s.topic,i=t.threadId===void 0?s.threadId:t.threadId;if(n&&s.manifest&&n!==s.manifest.latestDate)e.set("date",n);if(a&&a!=="all")e.set("topic",a);if(i){if(n)e.set("date",n);e.set("t",i)}let o=e.toString();return o?`?${o}`:"./"}function y(t){let e=f(t);window.history.pushState({},"",e),x()}function B(){if(!s.manifest||!s.dayIndex)return;let t=s.dayIndex.runs.length>0?`runs: ${s.dayIndex.runs.join(", ")}`:"";N.textContent=`${s.dayIndex.date}${t?` · ${t}`:""}`;let e=s.dayIndex.topics.reduce((d,l)=>d+l.items.length,0),n=[`<a class="tab-btn ${s.topic==="all"&&!s.threadId?"active":""}" href="${f({topic:"all",threadId:null})}" data-nav-topic="all">All <span class="tab-count">${e}</span></a>`];for(let d of s.dayIndex.topics){let l=s.topic===d.slug&&!s.threadId;n.push(`<a class="tab-btn ${l?"active":""}" href="${f({topic:d.slug,threadId:null})}" data-nav-topic="${r(d.slug)}">${r(d.shortTitle||d.title)} <span class="tab-count">${d.items.length}</span></a>`)}L.innerHTML=n.join(""),L.querySelectorAll("a[data-nav-topic]").forEach((d)=>{d.addEventListener("click",(l)=>{if(l.metaKey||l.ctrlKey||l.shiftKey)return;l.preventDefault(),y({topic:d.dataset.navTopic??"all",threadId:null})})});let i=s.manifest.dates.map((d,l)=>{let c=l===0?`${d} (Latest)`:d;return`<option value="${r(d)}" ${d===s.date?"selected":""}>${r(c)}</option>`}).join("");j.innerHTML=`<select class="date-select" id="date-select" aria-label="Select date">${i}</select>`;let o=document.getElementById("date-select");o?.addEventListener("change",()=>{y({date:o.value,threadId:null})})}function C(t,e){let n=f({date:s.date,topic:s.topic,threadId:t.id}),a=e?`<span class="badge">${r(t.topicTitle)}</span>`:"",i=t.hasArticle?'<span class="badge badge-article">Article</span>':"",o=t.reason?`<span class="badge badge-reason">${r(t.reason)}</span>`:"",d=t.refUrl?`<a class="ref-domain" href="${r(t.refUrl)}" target="_blank" rel="noopener">(${r(_(t.refUrl))})</a>`:"",l=t.pic?`<img class="item-thumb" src="${r(t.pic)}" alt="" loading="lazy" />`:"";return`
    <li class="item-row">
      <div class="item-rank">${t.rank}</div>
      <div class="item-body">
        <div class="item-title-line">
          ${a}
          <a class="item-title" href="${n}" data-thread-id="${r(t.id)}">${r(t.title)}</a>
          ${i}
          ${o}
          ${d}
        </div>
        ${t.summary?`<div class="item-summary">${r(t.summary)}</div>`:""}
        <div class="item-meta">
          <span class="author">@${r(t.authorHandle)}</span>
          <span title="${r(I(t.createdAt))}">${r(q(t.createdAt))}</span>
          <span>❤ ${h(t.metrics.likes)}</span>
          <span>\uD83D\uDD16 ${h(t.metrics.bookmarks)}</span>
          <span>\uD83D\uDCAC ${t.repliesCount} replies (${t.numPosts} posts)</span>
          <a href="${r(t.xUrl)}" target="_blank" rel="noopener">View on X ↗</a>
        </div>
      </div>
      ${l}
    </li>
  `}function K(t,e){let n=t.items.length===0?'<div class="state-box">No curated posts for this topic today.</div>':`<ul class="item-list">${t.items.map((a)=>C(a,e)).join("")}</ul>`;return`
    <section class="topic-section">
      <div class="topic-section-header">
        <h2 class="topic-section-title">${r(t.title)}</h2>
        <span class="topic-section-desc">${r(t.description)}</span>
      </div>
      ${n}
    </section>
  `}function F(){if(!s.dayIndex)return;document.title=`${s.manifest?.siteTitle??"DailyXplore"} — ${s.dayIndex.date}`;let t=s.topic==="all"?s.dayIndex.topics:s.dayIndex.topics.filter((e)=>e.slug===s.topic);if(t.length===0){u.innerHTML='<div class="state-box">Topic not found.</div>';return}u.innerHTML=t.map((e)=>K(e,!1)).join(""),u.querySelectorAll("a[data-thread-id]").forEach((e)=>{e.addEventListener("click",(n)=>{if(n.metaKey||n.ctrlKey||n.shiftKey)return;n.preventDefault(),y({threadId:e.dataset.threadId??null})})})}function P(t){let e=t.role==="op"||t.role==="self_thread",n=t.role==="op"?"OP":t.role==="self_thread"?`OP #${t.index+1}`:`#${t.index+1}`,a=t.role==="reply"?t.indentation*18:0,i=t.media.length>0?`<div class="media-grid">${t.media.map((l)=>{if(!l.url)return"";if(l.type==="video"||l.type==="animated_gif"||/\.mp4(?:\?|$)/i.test(l.url))return`<video controls preload="metadata" playsinline ${l.type==="animated_gif"?"loop muted":""} src="${r(l.url)}"></video>`;return`<a href="${r(l.url)}" target="_blank" rel="noopener"><img src="${r(l.url)}" alt="${r(l.altText??"")}" loading="lazy" /></a>`}).join("")}</div>`:"",o=t.article?`<div class="post-article">
        <div class="post-article-title">${r(t.article.title)}</div>
        <div class="post-article-body">${M(t.article.text||t.article.previewText||"")}</div>
      </div>`:"",d=t.quotedPost?`<div class="quoted-card">
        <div class="quoted-header">
          <strong>${r(t.quotedPost.authorName)}</strong> @${r(t.quotedPost.authorHandle)} ·
          <a href="${r(t.quotedPost.url)}" target="_blank" rel="noopener">Quoted post ↗</a>
        </div>
        <div class="post-text">${r(t.quotedPost.text)}</div>
      </div>`:"";return`
    <article class="post-card role-${t.role}" style="margin-left:${a}px">
      <div class="post-header">
        <span class="post-floor">${n}</span>
        ${e?'<span class="op-tag">楼主 / OP</span>':""}
        <span class="post-author-name">${r(t.authorName)}</span>
        <span class="post-author-handle">@${r(t.authorHandle)}</span>
        <span class="post-time" title="${r(t.createdAt)}">${r(I(t.createdAt))}</span>
      </div>
      ${t.text?`<div class="post-text">${R(t.text,t.urls)}</div>`:""}
      ${o}
      ${d}
      ${i}
      <div class="post-footer">
        <span>❤ ${h(t.metrics.likes)}</span>
        <span>\uD83D\uDD01 ${h(t.metrics.retweets)}</span>
        <span>\uD83D\uDD16 ${h(t.metrics.bookmarks)}</span>
        <a href="${r(t.url)}" target="_blank" rel="noopener">Original ↗</a>
      </div>
    </article>
  `}async function W(t){u.innerHTML='<div class="state-box">Loading thread…</div>';try{let e=await b(`./${E(s.date,encodeURIComponent(t))}`),{item:n}=e;document.title=`${n.title} — ${s.manifest?.siteTitle??"DailyXplore"}`;let a=e.posts.filter((l)=>l.role!=="reply"),i=e.posts.filter((l)=>l.role==="reply"),o=f({date:s.date,topic:s.topic,threadId:null}),d=()=>{let l=s.opOnly?"":i.length>0?`<div class="replies-divider">Top Replies (${i.length})</div>${i.map(P).join("")}`:'<div class="state-box">No replies captured for this tweet.</div>';u.innerHTML=`
        <div class="thread-nav">
          <a class="btn" href="${o}" id="back-btn">← Back to ${r(s.topic==="all"?s.date:n.topicTitle)}</a>
          <div class="thread-actions">
            <button type="button" class="btn ${s.opOnly?"active":""}" id="op-only-btn">
              ${s.opOnly?"Showing OP Only ✓":"OP Only (只看楼主)"}
            </button>
            <a class="btn" href="${r(n.xUrl)}" target="_blank" rel="noopener">View on X ↗</a>
            <a class="btn" href="./${r(n.threadPath)}" target="_blank" rel="noopener">Thread JSON</a>
          </div>
        </div>

        <header class="thread-header">
          <div>
            <span class="badge">${r(n.topicTitle)}</span>
            ${n.reason?`<span class="badge badge-reason">${r(n.reason)}</span>`:""}
          </div>
          <h1 class="thread-title">${r(n.title)}</h1>
          ${n.summary?`<div class="thread-summary-box">${r(n.summary)}</div>`:""}
          <div class="item-meta">
            <span class="author">${r(n.authorName)} (@${r(n.authorHandle)})</span>
            <span>${r(I(n.createdAt))}</span>
            <span>❤ ${h(n.metrics.likes)}</span>
            <span>\uD83D\uDD16 ${h(n.metrics.bookmarks)}</span>
            <span>\uD83D\uDCAC ${i.length} replies</span>
            ${n.refUrl?`<a href="${r(n.refUrl)}" target="_blank" rel="noopener">Link: ${r(_(n.refUrl))} ↗</a>`:""}
          </div>
        </header>

        <section class="post-list">
          ${a.map(P).join("")}
          ${l}
        </section>
      `,document.getElementById("back-btn")?.addEventListener("click",(c)=>{if(c.metaKey||c.ctrlKey)return;c.preventDefault(),y({threadId:null})}),document.getElementById("op-only-btn")?.addEventListener("click",()=>{s.opOnly=!s.opOnly,d()})};d()}catch(e){u.innerHTML=`<div class="state-box">Failed to load thread: ${r(e.message)}</div>`}}async function x(){if(!s.manifest)s.manifest=await b("./data/manifest.json"),D.textContent=s.manifest.siteTitle||"DailyXplore";let t=U(),e=t.date&&s.manifest.dates.includes(t.date)?t.date:s.manifest.latestDate,n=!s.dayIndex||s.date!==e;if(s.date=e,s.topic=t.topic||"all",s.threadId=t.threadId,n)s.dayIndex=await b(`./${k(s.date)}`);if(B(),s.threadId)await W(s.threadId);else s.opOnly=!1,F()}D.addEventListener("click",(t)=>{if(t.metaKey||t.ctrlKey||t.shiftKey)return;t.preventDefault(),y({date:s.manifest?.latestDate,topic:"all",threadId:null})});window.addEventListener("popstate",()=>{x()});x().catch((t)=>{u.innerHTML=`<div class="state-box">Could not load digest data: ${r(t.message)}</div>`});
