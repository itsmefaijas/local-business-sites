// Turns one client file into a page. Used by the preview (index.html) and by tools/build.mjs.
export const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const col=v=>/^#[0-9a-f]{3,8}$/i.test(v||"")?v:null;
const font=v=>/^[A-Za-z0-9 ]{2,40}$/.test(v||"")?v:null;
export const url=v=>{try{const u=new URL(v);return u.protocol==="https:"?u.href:""}catch{return""}};
const digits=v=>String(v||"").replace(/\D/g,"");
const tel=v=>(String(v||"").trim().startsWith("+")?"+":"")+digits(v);

const ART={
cafe:`<svg viewBox="0 0 400 320" role="img" aria-label="Coffee pot and cup on a table">
<ellipse cx="200" cy="292" rx="180" ry="14" fill="var(--i)" opacity=".18"/>
<rect x="20" y="270" width="360" height="22" rx="6" fill="var(--a)"/>
<path d="M95 268 C70 268 62 210 80 168 C88 150 104 140 120 138 L128 104 L112 100 L132 70 L152 100 L136 104 L144 138 C162 142 178 156 184 178 C196 222 182 268 160 268 Z" fill="var(--bg)"/>
<path d="M144 138 C162 142 178 156 184 178 C196 222 182 268 160 268 L132 268 C150 240 154 180 144 138Z" fill="var(--i)" opacity=".15"/>
<path d="M184 176 C214 160 224 140 236 120" stroke="var(--bg)" stroke-width="9" fill="none" stroke-linecap="round"/>
<path d="M80 168 C60 180 58 214 78 226" stroke="var(--bg)" stroke-width="8" fill="none" stroke-linecap="round"/>
<ellipse cx="292" cy="266" rx="64" ry="10" fill="var(--bg)"/>
<path d="M248 210 L336 210 L326 258 C324 266 260 266 258 258 Z" fill="var(--s)"/>
<path d="M300 210 L336 210 L326 258 C324 264 306 266 296 265 Z" fill="var(--i)" opacity=".12"/>
<ellipse cx="292" cy="210" rx="44" ry="8" fill="var(--i)" opacity=".75"/>
<path d="M336 222 C356 222 356 246 330 248" stroke="var(--s)" stroke-width="7" fill="none"/>
<g stroke="var(--bg)" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"><path d="M278 196 C268 180 290 170 280 150"/><path d="M300 194 C290 176 312 166 302 140"/></g>
<g fill="var(--a)"><ellipse cx="44" cy="256" rx="9" ry="14" transform="rotate(-20 44 256)"/><ellipse cx="62" cy="258" rx="9" ry="14" transform="rotate(15 62 258)"/><ellipse cx="370" cy="254" rx="8" ry="13" transform="rotate(25 370 254)"/></g>
</svg>`,
garage:`<svg viewBox="0 0 400 300" role="img" aria-label="Car on a service lift with a wrench">
<rect x="0" y="262" width="400" height="38" fill="var(--s)"/>
<rect x="60" y="200" width="16" height="64" fill="var(--a)"/><rect x="324" y="200" width="16" height="64" fill="var(--a)"/>
<rect x="44" y="196" width="312" height="10" rx="3" fill="var(--p)"/>
<path d="M48 186 C48 160 64 150 96 146 L140 112 C150 104 166 100 182 100 L262 100 C282 100 296 108 308 120 L336 148 C356 152 360 162 360 186 Z" fill="var(--p)"/>
<path d="M150 118 L178 110 L224 110 L224 144 L128 144 Z M236 110 L270 110 C282 110 292 118 300 130 L310 144 L236 144 Z" fill="var(--bg)" opacity=".85"/>
<path d="M48 172 L360 172 L360 186 L48 186 Z" fill="var(--i)" opacity=".18"/>
<g><circle cx="110" cy="188" r="26" fill="var(--bg)"/><circle cx="110" cy="188" r="11" fill="var(--s)"/><circle cx="296" cy="188" r="26" fill="var(--bg)"/><circle cx="296" cy="188" r="11" fill="var(--s)"/></g>
<rect x="340" y="156" width="18" height="10" rx="3" fill="var(--a)"/>
<g transform="rotate(-35 210 50)"><rect x="150" y="42" width="110" height="16" rx="8" fill="var(--i)"/><path d="M262 30 a22 22 0 1 1 0 40 l0 -12 l12 0 l0 -16 l-12 0z" fill="var(--i)"/></g>
<g stroke="var(--p)" stroke-width="4" stroke-linecap="round"><path d="M30 60 l20 0"/><path d="M40 50 l0 20"/><path d="M364 50 l16 0"/><path d="M372 42 l0 16"/></g>
</svg>`,
salon:`<svg viewBox="0 0 400 360" role="img" aria-label="Salon mirror with scissors, comb and a plant">
<ellipse cx="200" cy="340" rx="170" ry="12" fill="var(--i)" opacity=".12"/>
<rect x="70" y="300" width="260" height="34" rx="10" fill="var(--p)"/>
<ellipse cx="200" cy="160" rx="96" ry="128" fill="var(--p)"/>
<ellipse cx="200" cy="160" rx="80" ry="112" fill="var(--s)"/>
<path d="M200 48 C250 48 280 100 280 160 C280 220 250 272 200 272 C230 240 240 120 200 48Z" fill="var(--a)" opacity=".45"/>
<g stroke="var(--i)" stroke-width="5" fill="none" stroke-linecap="round"><circle cx="112" cy="282" r="10"/><circle cx="134" cy="286" r="10"/><path d="M118 274 L160 236"/><path d="M128 278 L164 248"/></g>
<rect x="232" y="282" width="70" height="10" rx="3" fill="var(--i)"/>
<g stroke="var(--i)" stroke-width="3"><path d="M238 282 l0 -10"/><path d="M248 282 l0 -10"/><path d="M258 282 l0 -10"/><path d="M268 282 l0 -10"/><path d="M278 282 l0 -10"/><path d="M288 282 l0 -10"/></g>
<path d="M332 300 L354 300 L350 334 L336 334Z" fill="var(--bg)"/>
<g fill="var(--a)"><path d="M343 300 C320 270 330 240 343 220 C356 240 366 270 343 300Z"/><path d="M343 300 C360 274 380 266 392 268 C386 286 368 300 343 300Z"/><path d="M343 300 C326 280 304 276 294 280 C302 296 320 302 343 300Z"/></g>
</svg>`
};
const WA=`<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="#fff" d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.6c-2 0-4-.6-5.7-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.6 10.6 0 1 1 16 26.6zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.7 8.7 0 0 1-4.3-3.7c-.3-.6.3-.5 1-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.6 3.6 0 0 0-1.1 2.7 6.3 6.3 0 0 0 1.3 3.3 14.4 14.4 0 0 0 5.5 4.9c2 .9 2.8 1 3.9.8a3.3 3.3 0 0 0 2.1-1.5 2.7 2.7 0 0 0 .2-1.5c-.1-.2-.3-.3-.6-.4z"/></svg>`;

const UI={
 en:{services:"Services",menu:"Menu",svcTitle:"Services and prices",menuTitle:"Menu and prices",about:"About",aboutX:n=>`About ${n}`,visit:"Visit",see:"See services",seeMenu:"See the menu",cta:"Message us on WhatsApp",hours:"Opening hours",today:"today",find:"Find us",address:"Address",phone:"Phone",email:"Email",maps:"Open in Google Maps",call:"Call",by:"Website by",chat:"Chat on WhatsApp",other:"العربية",sample:"Sample business, not real"},
 ar:{services:"الخدمات",menu:"القائمة",svcTitle:"الخدمات والأسعار",menuTitle:"القائمة والأسعار",about:"من نحن",aboutX:n=>`عن ${n}`,visit:"زورونا",see:"عرض الخدمات",seeMenu:"عرض القائمة",cta:"راسلنا على واتساب",hours:"ساعات العمل",today:"اليوم",find:"موقعنا",address:"العنوان",phone:"الهاتف",email:"البريد الإلكتروني",maps:"افتح في خرائط جوجل",call:"اتصل بنا",by:"تصميم الموقع",chat:"تواصل عبر واتساب",other:"English",sample:"نشاط تجاري تجريبي وليس حقيقياً"}
};

/** The client in one language. Anything missing in Arabic falls back to English. */
export function localize(c,lang){
 if(lang!=="ar"||!c.ar)return {...c,lang:"en"};
 const a=c.ar,list=(k)=>Array.isArray(a[k])&&a[k].length===(c[k]||[]).length?a[k]:c[k]||[];
 return {...c,name:a.name||c.name,kind:a.kind||c.kind,city:a.city||c.city,tagline:a.tagline||c.tagline_ar||c.tagline,cta:a.cta,about:a.about||c.about,address:a.address||c.address,highlights:list("highlights"),services:list("services"),hours:list("hours"),tagline_ar:"",lang:"ar"};
}

const DAYS=["sunday","monday","tuesday","wednesday","thursday","friday","saturday"];
/** "Saturday – Thursday" -> [6,0,1,2,3,4]. Empty when the words are not understood. */
export function dayNumbers(label){
 const t=String(label||"").toLowerCase();
 if(/every ?day|daily/.test(t))return [0,1,2,3,4,5,6];
 const out=[];
 for(const part of t.split(/,|&|\band\b/)){
  const f=[...part.matchAll(/\b(sun|mon|tue|wed|thu|fri|sat)[a-z]*/g)].map(m=>DAYS.findIndex(d=>d.startsWith(m[1])));
  if(f.length===1)out.push(f[0]);
  else if(f.length===2)for(let d=f[0];;d=(d+1)%7){out.push(d);if(d===f[1])break}
 }
 return [...new Set(out)];
}
const times=h=>{const m=String(h||"").match(/^\s*(\d{1,2}):(\d\d)\s*[–-]\s*(\d{1,2}):(\d\d)\s*$/);return m?[`${m[1].padStart(2,"0")}:${m[2]}`,`${m[3].padStart(2,"0")}:${m[4]}`]:null};

/** Colours, fonts and corner style as CSS variables. */
export function themeVars(c,lang="en"){
 const t=c.theme||{},v={};
 [["--bg",t.bg],["--i",t.ink],["--p",t.primary],["--a",t.accent],["--s",t.surface]].forEach(([k,x])=>{if(col(x))v[k]=x});
 v["--r"]=(Number.isFinite(+t.radius)?Math.max(0,Math.min(+t.radius,999)):12)+"px";
 const ar=lang==="ar";
 v["--fh"]=`"${ar?"Noto Kufi Arabic":font(t.font_head)||"Georgia"}"`;v["--fb"]=`"${ar?"Noto Kufi Arabic":font(t.font_body)||"system-ui"}"`;
 return v;
}
export function fontsHref(c,lang="en"){
 const t=c.theme||{},ar="family=Noto+Kufi+Arabic:wght@400;500;600;700&display=swap";
 if(lang==="ar")return `https://fonts.googleapis.com/css2?${ar}`;
 const fam=[...new Set([font(t.font_head),font(t.font_body)])].filter(Boolean).map(f=>"family="+encodeURIComponent(f)+":ital,wght@0,400;0,600;0,700;1,700&").join("");
 return `https://fonts.googleapis.com/css2?${fam}${ar}`;
}
export const layout=c=>["poster","bold","split"].includes(c.layout)?c.layout:"poster";

/** Page body. `other` is the link to the page in the other language, if there is one. */
export function pageHTML(client,{lang="en",other=""}={}){
 const c=localize(client,lang),u=UI[c.lang],cafe=c.art==="cafe",lay=layout(c);
 const wa=digits(c.whatsapp),ph=c.phone||"",waUrl=wa?`https://wa.me/${wa}`:"",name=esc(c.name),words=String(c.name||"").split(" ");
 const h1=lay==="bold"&&words.length>1?`${esc(words.slice(0,-1).join(" "))} <span>${esc(words.at(-1))}</span>`:name;
 const maps=url(c.maps_url);
 return `<nav><div class="wrap"><a class="logo" href="#top">${name}</a><div class="links"><a href="#services">${cafe?u.menu:u.services}</a><a href="#about">${u.about}</a><a href="#visit">${u.visit}</a></div>${other?`<a class="lang" href="${esc(other)}" data-lang lang="${c.lang==="ar"?"en":"ar"}">${u.other}</a>`:""}${waUrl?`<a class="btn sm" href="${waUrl}" target="_blank" rel="noopener">${c.lang==="ar"?"واتساب":"WhatsApp"}</a>`:""}</div></nav>
<header class="hero" id="top"><div class="wrap">
<div><div class="kind">${esc(c.kind)} · ${esc(c.city)}</div><h1>${h1}</h1>${c.tagline_ar?`<span class="ar" lang="ar">${esc(c.tagline_ar)}</span>`:""}
<p class="t">${esc(c.tagline)}</p>
<div class="cta">${waUrl?`<a class="btn" href="${waUrl}" target="_blank" rel="noopener">${esc(c.cta||u.cta)}</a>`:""}<a class="btn alt" href="#services">${cafe?u.seeMenu:u.see}</a></div></div>
<div class="art">${Object.hasOwn(ART,c.art)?ART[c.art]:ART.cafe}</div>
</div></header>
<section class="band" id="services"><div class="wrap"><h2>${cafe?u.menuTitle:u.svcTitle}</h2>
<div class="svc">${(c.services||[]).map(s=>`<div><h3>${esc(s.name)}</h3><p>${esc(s.desc)}</p><span class="pr">${esc(s.price)}</span></div>`).join("")}</div></div></section>
<section class="band about" id="about"><div class="wrap"><div><h2>${u.aboutX(name)}</h2><p>${esc(c.about)}</p></div>
<ul class="hl">${(c.highlights||[]).map(h=>`<li>${esc(h)}</li>`).join("")}</ul></div></section>
<section class="band visit" id="visit"><div class="wrap">
<div><h2>${u.hours}</h2><table class="hours"><tbody>${(c.hours||[]).map(([d,h],i)=>`<tr data-days="${dayNumbers(client.hours?.[i]?.[0]).join(" ")}"><td>${esc(d)}<span class="tdy" hidden> · ${u.today}</span></td><td><bdi>${esc(h)}</bdi></td></tr>`).join("")}</tbody></table></div>
<div><h2>${u.find}</h2><div class="contact">
<div><span class="k">${u.address}</span>${esc(c.address)}</div>
${ph?`<div><span class="k">${u.phone}</span><bdi dir="ltr">${esc(ph)}</bdi></div>`:""}
${c.email?`<div><span class="k">${u.email}</span><bdi dir="ltr">${esc(c.email)}</bdi></div>`:""}
<div class="row">${maps?`<a class="btn" href="${esc(maps)}" target="_blank" rel="noopener">${u.maps}</a>`:""}${ph?`<a class="btn alt" href="tel:${tel(ph)}">${u.call}</a>`:""}</div>
</div></div></div></section>
<footer><div class="wrap"><span>© ${new Date().getFullYear()} ${name}${c.lang==="ar"?"،":","} ${esc(c.city)}</span><span>${u.by} <a href="https://autotechserve.com/">AutoTechServe</a></span></div></footer>
${waUrl?`<a class="wa" href="${waUrl}" target="_blank" rel="noopener" aria-label="${u.chat}">${WA}</a>`:""}`;
}

/** Marks today's row. Written to run on its own inside a built page. */
export function markToday(root){
 const d=String(new Date().getDay());
 for(const r of root.querySelectorAll("tr[data-days]"))if(r.dataset.days.split(" ").includes(d)){r.classList.add("now");r.querySelector(".tdy").hidden=false}
}

const clip=(s,n)=>{s=String(s||"").replace(/\s+/g," ").trim();return s.length<=n?s:s.slice(0,n-1).replace(/\s+\S*$/,"")+"…"};
/** Title and description for search results and shared links. */
export function meta(client,lang="en"){
 const c=localize(client,lang);
 return {title:clip(`${c.name} · ${c.kind}${lang==="ar"?"، ":", "}${c.city}`,65),description:clip(`${c.tagline||""} ${c.about||""}`,158)};
}
const TYPE={cafe:"CafeOrCoffeeShop",garage:"AutoRepair",salon:"BeautySalon"};
/** schema.org details that Google reads for local businesses. */
export function schema(client,lang="en"){
 const c=localize(client,lang),site=url(c.site_url),o={"@context":"https://schema.org","@type":Object.hasOwn(TYPE,c.art)?TYPE[c.art]:"LocalBusiness",name:c.name,description:meta(client,lang).description};
 if(site)o.url=lang==="ar"?new URL("ar/",dir(site)).href:dir(site);
 if(url(c.image))o.image=url(c.image);
 if(c.phone)o.telephone=c.phone;
 if(c.email)o.email=c.email;
 o.address={"@type":"PostalAddress",streetAddress:c.address,addressLocality:c.city};
 if(/^[A-Z]{2}$/.test(c.country||""))o.address.addressCountry=c.country;
 if(url(c.maps_url))o.hasMap=url(c.maps_url);
 const h=(client.hours||[]).flatMap(([d,t])=>{const n=dayNumbers(d),x=times(t);return n.length&&x?[{"@type":"OpeningHoursSpecification",dayOfWeek:n.map(i=>DAYS[i][0].toUpperCase()+DAYS[i].slice(1)),opens:x[0],closes:x[1]}]:[]});
 if(h.length)o.openingHoursSpecification=h;
 return o;
}
export const dir=u=>u.endsWith("/")?u:u+"/";
export const ui=lang=>UI[lang];

/** A complete page that works on its own: text, styles and search details are all in the file. */
export function documentHTML(client,{lang="en",css=""}={}){
 const m=meta(client,lang),site=url(client.site_url)&&dir(url(client.site_url)),both=!!client.ar,here=site&&(lang==="ar"?site+"ar/":site),img=url(client.image);
 const vars=Object.entries(themeVars(client,lang)).map(([k,v])=>`${k}:${v}`).join(";");
 return `<!DOCTYPE html>
<html lang="${lang}" dir="${lang==="ar"?"rtl":"ltr"}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(m.title)}</title>
<meta name="description" content="${esc(m.description)}">
${client.sample?'<meta name="robots" content="noindex">\n':""}${here?`<link rel="canonical" href="${esc(here)}">\n`:""}${site&&both?`<link rel="alternate" hreflang="en" href="${esc(site)}">\n<link rel="alternate" hreflang="ar" href="${esc(site)}ar/">\n<link rel="alternate" hreflang="x-default" href="${esc(site)}">\n`:""}<meta property="og:type" content="website">
<meta property="og:title" content="${esc(m.title)}">
<meta property="og:description" content="${esc(m.description)}">
<meta property="og:locale" content="${lang==="ar"?"ar_OM":"en_GB"}">
${here?`<meta property="og:url" content="${esc(here)}">\n`:""}${img?`<meta property="og:image" content="${esc(img)}">\n<meta name="twitter:card" content="summary_large_image">\n`:""}<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${esc(fontsHref(client,lang))}">
<style>
${css}:root{${vars}}
</style>
${client.sample?"":`<script type="application/ld+json">${JSON.stringify(schema(client,lang)).replace(/</g,"\\u003c")}</script>\n`}</head>
<body>
${client.sample?`<div class="pv"><span class="tag">${UI[lang].sample}</span><a class="by" href="https://autotechserve.com/">AutoTechServe</a></div>\n`:""}<div id="site" class="L-${layout(client)}">
${pageHTML(client,{lang,other:both?(lang==="ar"?"../":"ar/"):""})}
</div>
<script>(${markToday.toString()})(document)</script>
</body>
</html>
`;
}
