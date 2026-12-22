// Builds one ready-to-host folder per client: sites/<id>/index.html and, with Arabic content, sites/<id>/ar/index.html.
// Usage: node tools/build.mjs [client-id ...]   (no ids = every client in clients/index.json)
import {mkdir,readFile,rm,writeFile} from "node:fs/promises";
import {documentHTML,url,dir} from "../js/site.js";

const root=new URL("../",import.meta.url),read=p=>readFile(new URL(p,root),"utf8");
const css=await read("css/site.css"),all=JSON.parse(await read("clients/index.json")).map(x=>x.id);
const ids=process.argv.length>2?process.argv.slice(2):all;
for(const id of ids){
 if(!/^[a-z0-9-]+$/.test(id))throw new Error(`Bad client id: ${id}`);
 const c=JSON.parse(await read(`clients/${id}.json`)),out=new URL(`sites/${id}/`,root);
 await rm(out,{recursive:true,force:true});await mkdir(out,{recursive:true});
 await writeFile(new URL("index.html",out),documentHTML(c,{css}));
 if(c.ar){await mkdir(new URL("ar/",out));await writeFile(new URL("ar/index.html",out),documentHTML(c,{lang:"ar",css}))}
 const site=url(c.site_url)&&dir(url(c.site_url));
 if(site&&!c.sample){
  const pages=[site,...(c.ar?[site+"ar/"]:[])].map(u=>`  <url><loc>${u.replace(/&/g,"&amp;")}</loc></url>`).join("\n");
  await writeFile(new URL("sitemap.xml",out),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages}\n</urlset>\n`);
  await writeFile(new URL("robots.txt",out),`User-agent: *\nAllow: /\nSitemap: ${site}sitemap.xml\n`);
 }
 console.log(`sites/${id}/  ${c.ar?"English + Arabic":"English"}${c.sample?", sample (hidden from Google)":site?"":", no site_url: canonical link and sitemap left out"}`);
}
