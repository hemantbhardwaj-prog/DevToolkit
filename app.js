'use strict';
const source=document.querySelector('#source'), result=document.querySelector('#result'), status=document.querySelector('#status');
const tools={
 json:s=>JSON.stringify(JSON.parse(s),null,2),
 encode:s=>btoa(Array.from(new TextEncoder().encode(s),b=>String.fromCharCode(b)).join('')),
 decode:s=>new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(atob(s),c=>c.charCodeAt(0))),
 count:s=>`Words: ${s.trim()?s.trim().split(/\s+/u).length:0}\nCharacters: ${Array.from(s).length}`,
 password:()=>Array.from(crypto.getRandomValues(new Uint8Array(24)),n=>'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'[n%64]).join(''),
 color:s=>{let h=s.trim().replace(/^#/,'');if(/^[0-9a-f]{3}$/i.test(h))h=Array.from(h,c=>c+c).join('');if(!/^[0-9a-f]{6}$/i.test(h))throw Error('Enter a 3- or 6-digit hex color');return `rgb(${[0,2,4].map(i=>parseInt(h.slice(i,i+2),16)).join(', ')})`;},
 time:s=>{if(!s.trim()||!Number.isFinite(Number(s)))throw Error('Enter Unix seconds');return new Date(Number(s)*1000).toISOString();}
};
document.querySelectorAll('[data-tool]').forEach(b=>b.addEventListener('click',()=>{status.textContent='';try{result.value=tools[b.dataset.tool](source.value);}catch(e){result.value='';status.textContent=e.message;}}));
document.querySelector('#copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(result.value);status.textContent='Copied.';}catch{result.select();status.textContent='Select and copy the result manually.';}});
