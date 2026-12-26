const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./p2p-DnLNXF6S.js","./dist-WqJyy259.js","./profile-5omdkuUM.js","./store-_TbitAyx.js","./google-Cl8ezFU7.js","./esm-BFPVozT6.js","./esm-DozcDWYJ.js","./preload-helper-Tajvzt7p.js","./esm-Cdq0WCB5.js","./definitions-CEWMPoWI.js","./esm-APl18mJN.js"])))=>i.map(i=>d[i]);
import{$ as ce,$t as Se,At as we,B as as,Bt as i,Ct as a,Et as o,F as s,Ft as c,G as l,Gt as u,H as d,Ht as f,It as p,J as m,Jt as h,K as g,Kt as _,L as v,Lt as y,N as b,Nt as x,Ot as S,P as C,Pt as w,Q as T,Qt as E,R as D,Rt as O,St as k,Tt as A,U as j,Ut as ee,V as M,Vt as te,W as ne,Wt as re,Xt as ie,Yt as ae,Z as oe,Zt as se,_t as e,at as le,b as ue,ct as de,dn as fe,en as pe,et as N,fn as me,ft as he,hn as ge,ht as P,in as _e,it as ve,jt as ye,ln as be,lt as xe,mn as t,mt as Ce,nn as F,nt as n,on as Te,ot as Ee,pn as I,pt as et,q as tt,qt as nt,rn as rt,rt as it,sn as at,st as ot,tn as L,un as st,ut as ct,vt as lt,xt as ut,yt as dt,z as ft,zt as pt}from"./profile-5omdkuUM.js";import{i as mt,n as ht,o as R,t as gt}from"./google-Cl8ezFU7.js";import{t as _t}from"./dist-WqJyy259.js";import{t as vt}from"./preload-helper-Tajvzt7p.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var z=`#10243e`,yt=Math.PI*2,bt=(e,t=0,n=1)=>e<t?t:e>n?n:e,xt=(e,t,n)=>e+(t-e)*n,St={out:e=>1-(1-e)**3,back:e=>1+2.9*(e-1)**3+1.9*(e-1)**2,inOut:e=>e<.5?4*e**3:1-(-2*e+2)**3/2},Ct=new Map;function wt(e){let t=Ct.get(e);if(!t){let n=parseInt(e.slice(1),16);t=[n>>16,n>>8&255,n&255],Ct.set(e,t)}return t}var Tt=new Map;function Et(e,t,n){let r=e+t+n.toFixed(2),i=Tt.get(r);if(!i){let a=wt(e),o=wt(t);i=`#`+[0,1,2].map(e=>Math.round(xt(a[e],o[e],n)).toString(16).padStart(2,`0`)).join(``),Tt.size>3e3&&Tt.clear(),Tt.set(r,i)}return i}var en=(e,t=.25)=>Et(e,`#0b1a33`,t),B=(e,t=.3)=>Et(e,`#ffffff`,t),V=(e,t=0)=>{let n=Math.imul(e*374761393+t*668265263|0,0x9e3779b1);return n^=n>>>15,(((n=Math.imul(n,0x85ebca6b))^n>>>13)>>>0)/4294967296};function H(e,t,n,r,i,a){e.beginPath(),e.roundRect(t,n,r,i,a)}function U(e,t,n,r,i=r,a=0){e.beginPath(),e.ellipse(t,n,Math.max(0,r),Math.max(0,i),a,0,yt)}function tn(e,t,n=!0){e.beginPath();for(let n=0;n<t.length;n+=2)n?e.lineTo(t[n],t[n+1]):e.moveTo(t[0],t[1]);n&&e.closePath()}function W(e,t,n=4,r=z){n&&(e.lineWidth=n*2,e.strokeStyle=r,e.lineJoin=`round`,e.stroke()),e.fillStyle=t,e.fill()}function nn(e,t,n,r,i,a=0,o=9){let s=o*2,c=[];for(let e=0;e<s;e++){let o=e/s*yt,l=e%2?.78+.1*V(i,e):1+.34*V(i,e)+Math.sin(a*1.6+e)*.03;c.push(t+Math.cos(o)*r*l,n+Math.sin(o)*r*l)}e.beginPath();for(let t=0;t<s;t++){let n=t*2,r=(t+1)%s*2,i=(c[n]+c[r])/2,a=(c[n+1]+c[r+1])/2;if(!t){let t=(s-1)*2;e.moveTo((c[t]+c[0])/2,(c[t+1]+c[1])/2)}e.quadraticCurveTo(c[n],c[n+1],i,a)}e.closePath()}function rn(e,t,n,r,i=5,a=.48,o=-Math.PI/2){e.beginPath();for(let s=0;s<i*2;s++){let c=o+s/(i*2)*yt,l=s%2?r*a:r;e.lineTo(t+Math.cos(c)*l,n+Math.sin(c)*l)}e.closePath()}function an(e,t,n,r,i,a,o={}){e.font=`${o.font??`400`} ${i}px ${o.font?`'Onest Variable'`:`'Bagel Fat One'`}, sans-serif`,e.textAlign=o.align??`center`,e.textBaseline=o.base??`middle`,o.out&&(e.lineJoin=`round`,e.lineWidth=o.out*2,e.strokeStyle=o.stroke??`#10243e`,e.strokeText(t,n,r)),e.fillStyle=a,e.fillText(t,n,r)}var on=new Map,sn=class{ps=[];rings=[];nums=[];q=1;add(e,t,n,r,i,a,o,s={}){if(i=Math.ceil(i*this.q),!(this.ps.length>420*this.q))for(let c=0;c<i;c++){let i=(s.ang??0)+(Math.random()-.5)*(s.arc??yt),c=a*(.35+Math.random()*.8);this.ps.push({k:e,x:t,y:n,z:s.z??8,vx:Math.cos(i)*c,vy:Math.sin(i)*c*.85,vz:(s.up??150)*(.5+Math.random()*.8),r:o*(.5+Math.random()*.8),c:Math.random()<.25?B(r,.4):r,t:0,life:(s.life??.6)*(.7+Math.random()*.6),a:Math.random()*yt,va:(Math.random()-.5)*14})}}ring(e,t,n,r,i=.45,a=10){this.rings.push({x:e,y:t,r:n,c:r,t:0,life:i,w:a})}num(e,t,n,r,i=17){let a=this.nums.find(i=>i.c===r&&i.t<.12&&Math.abs(i.x-e)<24&&Math.abs(i.y-t)<40&&+i.s>0&&+n>0);a?(a.s=String(+a.s+ +n),a.size=Math.min(30,a.size+2)):this.nums.push({x:e+(Math.random()-.5)*14,y:t-52,s:n,c:r,t:0,size:i})}step(e){for(let t of this.ps)t.t+=e,t.x+=t.vx*e,t.y+=t.vy*e,t.z+=t.vz*e,t.vz-=(t.k===`petal`||t.k===`heart`||t.k===`confetti`?190:t.k===`bubble`?-20:560)*e,t.a+=t.va*e,t.z<0&&(t.z=0,t.vx*=.2,t.vy*=.2,t.vz=0,t.life-=e*2);this.ps=this.ps.filter(e=>e.t<e.life);for(let t of this.rings)t.t+=e;this.rings=this.rings.filter(e=>e.t<e.life);for(let t of this.nums)t.t+=e;this.nums=this.nums.filter(e=>e.t<.8)}clear(){this.ps=[],this.rings=[],this.nums=[]}drawRings(e){for(let t of this.rings){let n=t.t/t.life,r=1-(1-n)**3;e.globalAlpha=1-n,U(e,t.x,t.y,t.r*r,t.r*r*.92),e.lineWidth=t.w*(1-n)+1,e.strokeStyle=t.c,e.stroke()}e.globalAlpha=1}draw(e){for(let t of this.ps){let n=t.t/t.life,r=t.r*(n>.6?1-(n-.6)/.4:1);r>.3&&cn(e,t.k,t.x,t.y-t.z,r,t.c,t.a)}}drawNums(e,t,n){for(let r of this.nums){let i=t(r.x,r.y+52),a=r.t/.8,o=a<.15?.6+a*4:1.2-Math.min(.2,(a-.15)*1.5);e.globalAlpha=bt((1-a)*3),an(e,r.s,i.x,i.y-(60+a*26)*n,r.size*o*n,r.c,{out:3*n})}e.globalAlpha=1}};function cn(e,t,n,r,i,a,o){switch(e.fillStyle=a,t){case`bubble`:U(e,n,r,i),e.lineWidth=Math.max(1,i*.3),e.strokeStyle=a,e.stroke(),U(e,n-i*.35,r-i*.35,i*.22),e.fillStyle=`#fff`,e.fill();return;case`star`:rn(e,n,r,i*1.5,5,.48,o),e.fill();return;case`heart`:e.save(),e.translate(n,r),e.rotate(Math.sin(o)*.5),e.scale(i/8,i/8),e.beginPath(),e.moveTo(0,9),e.bezierCurveTo(-16,-3,-7,-13,0,-5),e.bezierCurveTo(7,-13,16,-3,0,9),e.fill(),e.restore();return;case`confetti`:e.save(),e.translate(n,r),e.rotate(o),e.scale(1,Math.cos(o*2)),e.fillStyle=[`#ff5a4e`,`#ffcf1f`,`#25c5ff`,`#7bd137`,a][Math.floor(i*7)%5],e.fillRect(-i,-i*.55,i*2,i*1.1),e.restore();return;case`pixel`:e.fillRect(Math.round((n-i)/3)*3,Math.round((r-i)/3)*3,Math.ceil(i*2/3)*3,Math.ceil(i*2/3)*3);return;case`bolt`:e.save(),e.translate(n,r),e.rotate(o),e.scale(i/7,i/7),e.beginPath(),e.moveTo(2,-12),e.lineTo(-6,2),e.lineTo(-1,2),e.lineTo(-3,12),e.lineTo(6,-3),e.lineTo(1,-3),e.closePath(),W(e,`#fff27a`,1.5),e.restore();return;case`petal`:e.save(),e.translate(n,r),e.rotate(o),U(e,0,0,i*1.4,i*.7),e.fillStyle=B(a,.45),e.fill(),e.restore();return;case`fish`:e.save(),e.translate(n,r),e.rotate(Math.sin(o)*.8),e.beginPath(),e.ellipse(0,0,i*1.5,i*.8,0,0,yt),e.moveTo(-i*1.2,0),e.lineTo(-i*2.4,-i),e.lineTo(-i*2.4,i),e.closePath(),W(e,a,1.2),U(e,i*.8,-i*.2,i*.2),e.fillStyle=z,e.fill(),e.restore();return;default:U(e,n,r,i),e.fill(),i>3&&(U(e,n-i*.3,r-i*.35,i*.28),e.fillStyle=`rgba(255,255,255,.75)`,e.fill())}}var ln=48,un=3,dn=new Map,fn=(e,t,n)=>{let r=dn.get(e);if(!r){dn.size>160&&dn.clear(),r=document.createElement(`canvas`),r.width=144,r.height=t*un;let i=r.getContext(`2d`);i.scale(un,un),n(i),dn.set(e,r)}return r},pn=(e,t,n,r,i,a=0)=>{for(let o=0;o<t;o++){let t=V(o,n)*52-2,s=a+V(n,o)*r,c=V(o,n+9)*yt;for(let n of[0,ln,-48])U(e,t+n,s,6.5,3.6,c),e.fillStyle=[en(i,.16),i,B(i,.16),B(i,.3)][o%4],e.fill()}};function mn(e,t,n){return fn(`t${e.pattern}${e.prop}${t}${n}`,ln,r=>{let i=B(t,.16),a=en(t,.13);if(r.fillStyle=t,r.fillRect(0,0,ln,ln),e.pattern===0){for(let e=0;e<2;e++)for(let a=0;a<2;a++)H(r,a*24+1.5,e*24+1.5,21,21,3),r.fillStyle=(a+e+n)%3?i:B(t,.07),r.fill(),r.fillStyle=`rgba(255,255,255,.22)`,H(r,a*24+4,e*24+4,9,2.4,1.2),r.fill();n===1&&(r.strokeStyle=a,r.lineWidth=1.6,r.beginPath(),r.moveTo(28,26),r.lineTo(34,33),r.lineTo(32,39),r.stroke())}else if(e.pattern===1){for(let e=0;e<4;e++)r.fillStyle=[i,t,B(t,.08),a][(e+n)%4],r.fillRect(0,e*12,ln,10.6),r.fillStyle=`rgba(11,26,51,.2)`,r.fillRect(0,e*12+10.6,ln,1.4),r.fillRect(V(e,n)*40|0,e*12,1.4,11);r.fillStyle=`rgba(11,26,51,.35)`;for(let e=0;e<4;e++)U(r,5,e*12+5.5,1.1),r.fill(),U(r,43,e*12+5.5,1.1),r.fill()}else if(e.pattern===2){H(r,2,2,44,44,5),r.fillStyle=i,r.fill(),H(r,5,5,38,38,3),r.fillStyle=t,r.fill();for(let[e,n]of[[7,7],[41,7],[7,41],[41,41]])U(r,e,n,2),r.fillStyle=a,r.fill(),U(r,e-.5,n-.6,1.1),r.fillStyle=B(t,.5),r.fill();if(n===1){r.save(),H(r,11,18,26,12,2),r.clip(),r.fillStyle=`#ffcf1f`,r.fillRect(11,18,26,12),r.fillStyle=z;for(let e=-1;e<5;e++)r.beginPath(),r.moveTo(8+e*9,30),r.lineTo(14+e*9,18),r.lineTo(18+e*9,18),r.lineTo(12+e*9,30),r.fill();r.restore()}else if(n===2){U(r,24,24,11),r.fillStyle=a,r.fill(),r.strokeStyle=i,r.lineWidth=2;for(let e=0;e<3;e++)r.beginPath(),r.moveTo(24,24),r.lineTo(24+Math.cos(e*2.09)*10,24+Math.sin(e*2.09)*10),r.stroke();U(r,24,24,3),r.fillStyle=i,r.fill()}}else if(e.pattern===3){if(pn(r,34,3+n,48,t),n===1)for(let[t,n]of[[13,15],[33,32]])rn(r,t,n,5,5,.55),r.fillStyle=e.accent,r.fill(),U(r,t,n,1.6),r.fillStyle=`#ffcf1f`,r.fill()}else if(e.pattern===4){for(let e=0;e<6;e++)r.fillStyle=i,r.fillRect(e*8,0,3.4,ln),r.fillStyle=a,r.fillRect(e*8+5.6,0,2.4,ln);n===1&&(r.fillStyle=`rgba(255,255,255,.55)`,rn(r,24,24,10),r.fill())}else{r.fillStyle=i;for(let e=0;e<3;e++)for(let t=0;t<3;t++){let n=t*24,i=e*24;r.beginPath(),r.moveTo(n,i-12),r.lineTo(n+12,i),r.lineTo(n,i+12),r.lineTo(n-12,i),r.fill()}n===1&&(r.fillStyle=e.accent,rn(r,24,24,8),r.fill())}r.fillStyle=`rgba(255,255,255,.05)`,r.fillRect(0,0,ln,ln/2)})}function hn(e,t,n,r){return fn(`f${e.pattern}${e.prop}${t}${n}${r}`,n,i=>{let a=B(t,.14),o=en(t,.2);if(i.fillStyle=t,i.fillRect(0,0,ln,n),e.pattern===0){for(let e=0;e*11<n;e++)for(let n=-1;n<4;n++)i.fillStyle=(n+e+r)%3?a:t,H(i,n*16+e%2*8+1,e*11+4,14,9,1.6),i.fill();if(n>20){i.strokeStyle=`rgba(255,255,255,.5)`,i.lineWidth=2.2,i.beginPath();for(let e=0;e<=ln;e+=2)i.lineTo(e,12+Math.sin(e/ln*yt*2)*2);i.stroke()}}else if(e.pattern===1){for(let e=0;e<ln;e+=12)i.fillStyle=(e/12+r)%2?a:t,i.fillRect(e,0,10.8,n),i.fillStyle=o,i.fillRect(e+10.8,0,1.2,n);r%2==0&&n>20&&(i.fillStyle=`#fff4d6`,i.fillRect(15,6,16,17),i.fillStyle=e.accent,U(i,23,14,4.6),i.fill(),i.strokeStyle=z,i.lineWidth=1.6,i.strokeRect(15,6,16,17))}else if(e.pattern===2){if(i.fillStyle=a,H(i,3,5,42,n-9,3),i.fill(),i.fillStyle=t,H(i,5,7,38,n-13,2),i.fill(),i.fillStyle=o,r===1&&n>20)for(let e=0;e<4;e++)H(i,13,9+e*4.4,22,2.4,1.2),i.fill();i.fillStyle=B(t,.5);for(let e of[7.5,40.5])U(i,e,9.5,1.3),i.fill(),U(i,e,n-8.5,1.3),i.fill()}else if(e.pattern===3){for(let e=0;e*9<n;e++)for(let n=-1;n<4;n++)i.fillStyle=(n*3+e+r)%4?t:a,H(i,n*16+e%2*8+1,e*9+1,14.4,7.4,1.4),i.fill();pn(i,14,20+r,n>20?13:6,B(t,.22),-3)}else if(e.pattern===4){for(let e=0;e<6;e++)i.fillStyle=a,i.fillRect(e*8,0,3.4,n),i.fillStyle=o,i.fillRect(e*8+5.6,0,2.4,n);if(r===1&&n>20){i.fillStyle=`rgba(255,255,255,.8)`,H(i,10,9,28,14,2),i.fill(),i.fillStyle=t;for(let[e,t]of[[14,3],[19,1.6],[22.5,4],[28,1.6],[31,3]])i.fillRect(e,12,t,8)}}else{for(let t=0;t<4;t++)i.fillStyle=t%2?`#fff4d6`:e.accent,i.beginPath(),i.moveTo(t*12,3),i.lineTo(t*12+12,3),i.lineTo(t*12+6,n>20?17:10),i.fill();i.fillStyle=`rgba(255,240,170,.95)`;for(let e=0;e<4;e++)U(i,e*12+6,n-7,2),i.fill()}let s=i.createLinearGradient(0,0,0,n);s.addColorStop(0,`rgba(255,255,255,.2)`),s.addColorStop(.16,`rgba(255,255,255,.04)`),s.addColorStop(.6,`rgba(11,26,51,0)`),s.addColorStop(1,`rgba(11,26,51,.34)`),i.fillStyle=s,i.fillRect(0,0,ln,n)})}var gn=1e3,_n=1001,vn=1002,yn=1003,bn=1004,xn=1005,Sn=1006,Cn=1007,wn=1008,Tn=1009,En=1010,er=1011,tr=1012,nr=1013,rr=1014,ir=1015,ar=1016,or=1017,sr=1018,cr=1020,lr=35902,ur=35899,dr=1021,fr=1022,pr=1023,mr=1026,hr=1027,gr=1028,_r=1029,vr=1030,yr=1031,br=1033,xr=33776,Sr=33777,Cr=33778,wr=33779,Tr=35840,Er=35841,ei=35842,ti=35843,ni=36196,ri=37492,ii=37496,ai=37488,oi=37489,si=37490,ci=37491,li=37808,ui=37809,di=37810,fi=37811,pi=37812,mi=37813,hi=37814,gi=37815,_i=37816,vi=37817,yi=37818,bi=37819,xi=37820,Si=37821,Ci=36492,wi=36494,Ti=36495,Ei=36283,ea=36284,ta=36285,na=36286,ra=2300,ia=2301,aa=2302,oa=2303,sa=2400,ca=2401,la=2402,ua=3200,da=`srgb`,fa=`srgb-linear`,pa=`linear`,ma=`srgb`,ha=7680,ga=35044,_a=35048,va=2e3;function ya(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var ba={};function xa(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Sa(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function Ca(...e){e=Sa(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function wa(...e){e=Sa(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Ta(...e){let t=e.join(` `);t in ba||(ba[t]=!0,Ca(...e))}var Ea={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},eo=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},to=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),no=Math.PI/180,ro=180/Math.PI;function io(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(to[e&255]+to[e>>8&255]+to[e>>16&255]+to[e>>24&255]+`-`+to[t&255]+to[t>>8&255]+`-`+to[t>>16&15|64]+to[t>>24&255]+`-`+to[n&63|128]+to[n>>8&255]+`-`+to[n>>16&255]+to[n>>24&255]+to[r&255]+to[r>>8&255]+to[r>>16&255]+to[r>>24&255]).toLowerCase()}function ao(e,t,n){return Math.max(t,Math.min(n,e))}function oo(e,t,n){return(1-n)*e+n*t}function so(e){return 2**Math.floor(Math.log2(e))}function co(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}var G=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ao(this.x,e.x,t.x),this.y=ao(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ao(this.x,e,t),this.y=ao(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ao(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ao(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},lo=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:Ca(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ao(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fo.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fo.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ao(this.x,e.x,t.x),this.y=ao(this.y,e.y,t.y),this.z=ao(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ao(this.x,e,t),this.y=ao(this.y,e,t),this.z=ao(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ao(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return uo.copy(this).projectOnVector(e),this.sub(uo)}reflect(e){return this.sub(uo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ao(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},uo=new K,fo=new lo,po=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Ta(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(mo.makeScale(e,t)),this}rotate(e){return Ta(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(mo.makeRotation(-e)),this}translate(e,t){return Ta(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(mo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},mo=new po,ho=new po().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),go=new po().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),_o=function(){let e={enabled:!0,workingColorSpace:fa,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=vo(e.r),e.g=vo(e.g),e.b=vo(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=yo(e.r),e.g=yo(e.g),e.b=yo(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?pa:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[fa]:{primaries:t,whitePoint:r,transfer:pa,toXYZ:ho,fromXYZ:go,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:da},outputColorSpaceConfig:{drawingBufferColorSpace:da}},[da]:{primaries:t,whitePoint:r,transfer:ma,toXYZ:ho,fromXYZ:go,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:da}}}),e}();function vo(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function yo(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var bo,xo=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{bo===void 0&&(bo=ya(`canvas`)),bo.width=e.width,bo.height=e.height;let t=bo.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=bo}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=ya(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=vo(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(vo(t[e]/255)*255):t[e]=vo(t[e]);return{data:t,width:e.width,height:e.height}}return Ca(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},So=0,Co=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:So++}),this.uuid=io(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(wo(r[t].image)):e.push(wo(r[t]))}else e=wo(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function wo(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?xo.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Ca(`Texture: Unable to serialize Texture.`),{})}var To=0,Eo=new K,es=class e extends eo{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=_n,i=_n,a=Sn,o=wn,s=pr,c=Tn,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:To++}),this.uuid=io(),this.name=``,this.source=new Co(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new G(0,0),this.repeat=new G(1,1),this.center=new G(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new po,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Eo).x}get height(){return this.source.getSize(Eo).y}get depth(){return this.source.getSize(Eo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ca(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?Ca(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gn:e.x-=Math.floor(e.x);break;case _n:e.x=e.x<0?0:1;break;case vn:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case gn:e.y-=Math.floor(e.y);break;case _n:e.y=e.y<0?0:1;break;case vn:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};es.DEFAULT_IMAGE=null,es.DEFAULT_MAPPING=300,es.DEFAULT_ANISOTROPY=1;var ts=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ao(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ao(this.x,e.x,t.x),this.y=ao(this.y,e.y,t.y),this.z=ao(this.z,e.z,t.z),this.w=ao(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ao(this.x,e,t),this.y=ao(this.y,e,t),this.z=ao(this.z,e,t),this.w=ao(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ao(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ns=class extends eo{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ts(0,0,e,t),this.scissorTest=!1,this.viewport=new ts(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new es({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Sn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Co(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},rs=class extends ns{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},is=class extends es{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=yn,this.minFilter=yn,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},r=class extends es{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=yn,this.minFilter=yn,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},os=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ss.setFromMatrixColumn(e,0).length(),i=1/ss.setFromMatrixColumn(e,1).length(),a=1/ss.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ls,e,us)}lookAt(e,t,n){let r=this.elements;return ps.subVectors(e,t),ps.lengthSq()===0&&(ps.z=1),ps.normalize(),ds.crossVectors(n,ps),ds.lengthSq()===0&&(Math.abs(n.z)===1?ps.x+=1e-4:ps.z+=1e-4,ps.normalize(),ds.crossVectors(n,ps)),ds.normalize(),fs.crossVectors(ps,ds),r[0]=ds.x,r[4]=fs.x,r[8]=ps.x,r[1]=ds.y,r[5]=fs.y,r[9]=ps.y,r[2]=ds.z,r[6]=fs.z,r[10]=ps.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*ne,i[12]=a*w+o*O+s*ee+c*re,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*ne,i[13]=l*w+u*O+d*ee+f*re,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*ne,i[14]=p*w+m*O+h*ee+g*re,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*ne,i[15]=_*w+v*O+y*ee+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ss.set(r[0],r[1],r[2]).length(),o=ss.set(r[4],r[5],r[6]).length(),s=ss.set(r[8],r[9],r[10]).length();i<0&&(a=-a),cs.copy(this);let c=1/a,l=1/o,u=1/s;return cs.elements[0]*=c,cs.elements[1]*=c,cs.elements[2]*=c,cs.elements[4]*=l,cs.elements[5]*=l,cs.elements[6]*=l,cs.elements[8]*=u,cs.elements[9]*=u,cs.elements[10]*=u,t.setFromRotationMatrix(cs),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=va,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=va,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ss=new K,cs=new os,ls=new K(0,0,0),us=new K(1,1,1),ds=new K,fs=new K,ps=new K,ms=new os,hs=new lo,gs=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(ao(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-ao(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(ao(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-ao(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(ao(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-ao(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:Ca(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ms.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ms,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hs.setFromEuler(this),this.setFromQuaternion(hs,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gs.DEFAULT_ORDER=`XYZ`;var _s=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},vs=0,ys=new K,bs=new lo,xs=new os,Ss=new K,Cs=new K,ws=new K,Ts=new lo,Es=new K(1,0,0),ec=new K(0,1,0),tc=new K(0,0,1),nc={type:`added`},rc={type:`removed`},ic={type:`childadded`,child:null},ac={type:`childremoved`,child:null},oc=!0,sc=!0,cc=class e extends eo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vs++}),this.uuid=io(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new K,n=new gs,r=new lo,i=new K(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new os},normalMatrix:{value:new po}}),this.matrix=new os,this.matrixWorld=new os,this.matrixAutoUpdate=oc,this.matrixWorldAutoUpdate=sc,this.matrixWorldNeedsUpdate=!1,this.layers=new _s,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return bs.setFromAxisAngle(e,t),this.quaternion.multiply(bs),this}rotateOnWorldAxis(e,t){return bs.setFromAxisAngle(e,t),this.quaternion.premultiply(bs),this}rotateX(e){return this.rotateOnAxis(Es,e)}rotateY(e){return this.rotateOnAxis(ec,e)}rotateZ(e){return this.rotateOnAxis(tc,e)}translateOnAxis(e,t){return ys.copy(e).applyQuaternion(this.quaternion),this.position.add(ys.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Es,e)}translateY(e){return this.translateOnAxis(ec,e)}translateZ(e){return this.translateOnAxis(tc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ss.copy(e):Ss.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Cs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xs.lookAt(Cs,Ss,this.up):xs.lookAt(Ss,Cs,this.up),this.quaternion.setFromRotationMatrix(xs),r&&(xs.extractRotation(r.matrixWorld),bs.setFromRotationMatrix(xs),this.quaternion.premultiply(bs.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?wa(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(nc),ic.child=e,this.dispatchEvent(ic),ic.child=null):wa(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(rc),ac.child=e,this.dispatchEvent(ac),ac.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xs.multiply(e.parent.matrixWorld)),e.applyMatrix4(xs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(nc),ic.child=e,this.dispatchEvent(ic),ic.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cs,e,ws),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cs,Ts,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ta(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),oc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ta(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),oc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ta(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),sc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ta(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),sc=e}};cc.DEFAULT_UP=new K(0,1,0);var lc=class extends cc{constructor(){super(),this.isGroup=!0,this.type=`Group`}},uc={type:`move`},dc=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new lc,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new lc,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new lc,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(uc)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new lc;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},fc={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},pc={h:0,s:0,l:0},mc={h:0,s:0,l:0};function hc(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var gc=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=da){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_o.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=_o.workingColorSpace){return this.r=e,this.g=t,this.b=n,_o.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=_o.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=ao(t,0,1),n=ao(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=hc(i,r,e+1/3),this.g=hc(i,r,e),this.b=hc(i,r,e-1/3)}return _o.colorSpaceToWorking(this,r),this}setStyle(e,t=da){function n(t){t!==void 0&&parseFloat(t)<1&&Ca(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:Ca(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);Ca(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=da){let n=fc[e.toLowerCase()];return n===void 0?Ca(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vo(e.r),this.g=vo(e.g),this.b=vo(e.b),this}copyLinearToSRGB(e){return this.r=yo(e.r),this.g=yo(e.g),this.b=yo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=da){return _o.workingToColorSpace(_c.copy(this),e),Math.round(ao(_c.r*255,0,255))*65536+Math.round(ao(_c.g*255,0,255))*256+Math.round(ao(_c.b*255,0,255))}getHexString(e=da){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_o.workingColorSpace){_o.workingToColorSpace(_c.copy(this),t);let n=_c.r,r=_c.g,i=_c.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=_o.workingColorSpace){return _o.workingToColorSpace(_c.copy(this),t),e.r=_c.r,e.g=_c.g,e.b=_c.b,e}getStyle(e=da){_o.workingToColorSpace(_c.copy(this),e);let t=_c.r,n=_c.g,r=_c.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(pc),this.setHSL(pc.h+e,pc.s+t,pc.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(pc),e.getHSL(mc),pc.s===0&&(pc.h=mc.h),mc.s===0&&(mc.h=pc.h);let n=oo(pc.h,mc.h,t),r=oo(pc.s,mc.s,t),i=oo(pc.l,mc.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_c=new gc;gc.NAMES=fc;var vc=class extends cc{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gs,this.environmentIntensity=1,this.environmentRotation=new gs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},yc=new K,bc=new K,xc=new K,Sc=new K,Cc=new K,wc=new K,Tc=new K,Ec=new K,el=new K,tl=new K,nl=new ts,rl=new ts,il=new ts,al=class e{constructor(e=new K,t=new K,n=new K){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),yc.subVectors(e,t),r.cross(yc);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){yc.subVectors(r,t),bc.subVectors(n,t),xc.subVectors(e,t);let a=yc.dot(yc),o=yc.dot(bc),s=yc.dot(xc),c=bc.dot(bc),l=bc.dot(xc),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Sc)!==null&&Sc.x>=0&&Sc.y>=0&&Sc.x+Sc.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Sc)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Sc.x),s.addScaledVector(a,Sc.y),s.addScaledVector(o,Sc.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return nl.setScalar(0),rl.setScalar(0),il.setScalar(0),nl.fromBufferAttribute(e,t),rl.fromBufferAttribute(e,n),il.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(nl,i.x),a.addScaledVector(rl,i.y),a.addScaledVector(il,i.z),a}static isFrontFacing(e,t,n,r){return yc.subVectors(n,t),bc.subVectors(e,t),yc.cross(bc).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yc.subVectors(this.c,this.b),bc.subVectors(this.a,this.b),yc.cross(bc).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Cc.subVectors(r,n),wc.subVectors(i,n),Ec.subVectors(e,n);let s=Cc.dot(Ec),c=wc.dot(Ec);if(s<=0&&c<=0)return t.copy(n);el.subVectors(e,r);let l=Cc.dot(el),u=wc.dot(el);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Cc,a);tl.subVectors(e,i);let f=Cc.dot(tl),p=wc.dot(tl);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(wc,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Tc.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Tc,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Cc,a).addScaledVector(wc,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ol=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(cl.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(cl.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=cl.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,cl):cl.fromBufferAttribute(r,t),cl.applyMatrix4(e.matrixWorld),this.expandByPoint(cl);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ll.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ll.copy(e.boundingBox)),ll.applyMatrix4(e.matrixWorld),this.union(ll)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,cl),cl.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(gl),_l.subVectors(this.max,gl),ul.subVectors(e.a,gl),dl.subVectors(e.b,gl),fl.subVectors(e.c,gl),!xl(bl,ul,dl,fl,_l)))return!1;pl.subVectors(dl,ul),ml.subVectors(fl,dl),hl.subVectors(ul,fl);let t=[0,-pl.z,pl.y,0,-ml.z,ml.y,0,-hl.z,hl.y,pl.z,0,-pl.x,ml.z,0,-ml.x,hl.z,0,-hl.x,-pl.y,pl.x,0,-ml.y,ml.x,0,-hl.y,hl.x,0];return xl(t,ul,dl,fl,_l)?(vl.crossVectors(pl,ml),t=[vl.x,vl.y,vl.z],xl(t,ul,dl,fl,_l)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,cl).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(cl).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(sl[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),sl[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),sl[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),sl[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),sl[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),sl[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),sl[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),sl[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(sl)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},sl=[new K,new K,new K,new K,new K,new K,new K,new K],cl=new K,ll=new ol,ul=new K,dl=new K,fl=new K,pl=new K,ml=new K,hl=new K,gl=new K,_l=new K,vl=new K,yl=new K,bl=[1,0,0,0,1,0,0,0,1];function xl(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){yl.fromArray(e,a);let o=i.x*Math.abs(yl.x)+i.y*Math.abs(yl.y)+i.z*Math.abs(yl.z),s=t.dot(yl),c=n.dot(yl),l=r.dot(yl);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Sl=new K,Cl=new G,wl=0,Tl=class extends eo{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wl++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ga,this.updateRanges=[],this.gpuType=ir,this.version=0,this._normalizationScale=e===void 0?void 0:co(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Cl.fromBufferAttribute(this,t),Cl.applyMatrix3(e),this.setXY(t,Cl.x,Cl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Sl.fromBufferAttribute(this,t),Sl.applyMatrix3(e),this.setXYZ(t,Sl.x,Sl.y,Sl.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Sl.fromBufferAttribute(this,t),Sl.applyMatrix4(e),this.setXYZ(t,Sl.x,Sl.y,Sl.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Sl.fromBufferAttribute(this,t),Sl.applyNormalMatrix(e),this.setXYZ(t,Sl.x,Sl.y,Sl.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Sl.fromBufferAttribute(this,t),Sl.transformDirection(e),this.setXYZ(t,Sl.x,Sl.y,Sl.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=co(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=co(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}(e,this.array):Math.round(e*t)}},El=class extends Tl{constructor(e,t,n){super(new Uint16Array(e),t,n)}},eu=class extends Tl{constructor(e,t,n){super(new Uint32Array(e),t,n)}},tu=class extends Tl{constructor(e,t,n){super(new Float32Array(e),t,n)}},nu=new ol,ru=new K,iu=new K,au=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?nu.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ru.subVectors(e,this.center);let t=ru.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ru,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(iu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ru.copy(e.center).add(iu)),this.expandByPoint(ru.copy(e.center).sub(iu)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ou=0,su=new os,cu=new cc,lu=new K,uu=new ol,du=new ol,fu=new K,pu=new K,mu=new K,hu=class e extends eo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ou++}),this.uuid=io(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?eu:El)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new po().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return su.makeRotationFromQuaternion(e),this.applyMatrix4(su),this}rotateX(e){return su.makeRotationX(e),this.applyMatrix4(su),this}rotateY(e){return su.makeRotationY(e),this.applyMatrix4(su),this}rotateZ(e){return su.makeRotationZ(e),this.applyMatrix4(su),this}translate(e,t,n){return su.makeTranslation(e,t,n),this.applyMatrix4(su),this}scale(e,t,n){return su.makeScale(e,t,n),this.applyMatrix4(su),this}lookAt(e){return cu.lookAt(e),cu.updateMatrix(),this.applyMatrix4(cu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lu).negate(),this.translate(lu.x,lu.y,lu.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new tu(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&Ca(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ol);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)wa(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];uu.setFromBufferAttribute(n),this.morphTargetsRelative?(pu.addVectors(this.boundingBox.min,uu.min),mu.addVectors(this.boundingBox.max,uu.max),this.boundingBox.expandByPoint(pu),this.boundingBox.expandByPoint(mu)):(this.boundingBox.expandByPoint(uu.min),this.boundingBox.expandByPoint(uu.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&wa(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new au);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)wa(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new K,1/0);else if(e){let n=this.boundingSphere.center;if(uu.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];du.setFromBufferAttribute(n),this.morphTargetsRelative?(pu.addVectors(uu.min,du.min),mu.addVectors(uu.max,du.max),uu.expandByPoint(pu),uu.expandByPoint(mu)):(uu.expandByPoint(du.min),uu.expandByPoint(du.max))}uu.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)fu.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(fu));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)fu.fromBufferAttribute(a,t),o&&(lu.fromBufferAttribute(e,t),fu.add(lu)),r=Math.max(r,n.distanceToSquared(fu))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&wa(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){wa(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Tl(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new K,s[e]=new K;let l=new K,u=new K,d=new K,f=new G,p=new G,m=new G,h=new K,g=new K;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new K,b=new K,x=new K,S=new K;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Tl(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new K,i=new K,a=new K,o=new K,s=new K,c=new K,l=new K,u=new K;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fu.fromBufferAttribute(e,t),fu.normalize(),e.setXYZ(t,fu.x,fu.y,fu.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Tl(a,r,i)}if(this.index===null)return Ca(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},gu=new K,_u=new K,vu=new po,yu=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=gu.subVectors(n,t).cross(_u.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(gu),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||vu.getNormalMatrix(e),r=this.coplanarPoint(gu).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},bu=0,xu=class extends eo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bu++}),this.uuid=io(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gc(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ha,this.stencilZFail=ha,this.stencilZPass=ha,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ca(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?Ca(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new gc().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new yu().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new G().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new G().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Su=new K,Cu=new K,wu=new K,Tu=new K,Eu=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Su)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Su.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Su.copy(this.origin).addScaledVector(this.direction,t),Su.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Cu.copy(e).add(t).multiplyScalar(.5),wu.copy(t).sub(e).normalize(),Tu.copy(this.origin).sub(Cu);let i=e.distanceTo(t)*.5,a=-this.direction.dot(wu),o=Tu.dot(this.direction),s=-Tu.dot(wu),c=Tu.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Cu).addScaledVector(wu,d),f}intersectSphere(e,t){if(e.radius<0)return null;Su.subVectors(e.center,this.origin);let n=Su.dot(this.direction),r=Su.dot(Su)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Su)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let te=S/w,ne=C/w,re=1/w,ie=T-te*D,ae=E-ne*D,oe=O-te*A,se=k-ne*A,ce=j-te*M,le=ee-ne*M,ue=ce*se-le*oe,de=ie*le-ae*ce,fe=oe*ae-se*ie;if(r){if(ue<0||de<0||fe<0)return null}else if((ue<0||de<0||fe<0)&&(ue>0||de>0||fe>0))return null;let pe=ue+de+fe;if(pe===0)return null;let N=re*(ue*D+de*A+fe*M);return(pe>0?N<0:N>0)?null:this.at(N/pe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ed=class extends xu{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new gc(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gs,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},td=new os,nd=new Eu,rd=new au,id=new K,ad=new K,od=new K,sd=new K,cd=new K,ld=new K,ud=new K,dd=new G,fd=new G,pd=new G,md=new ts,hd=new ts,gd=new K,_d=new K,vd=class extends cc{constructor(e=new hu,t=new ed){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){hd.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(md.fromBufferAttribute(a[e],t),o?hd.addScaledVector(md,r):hd.addScaledVector(md.sub(n),r))}n.add(hd)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),rd.copy(n.boundingSphere),rd.applyMatrix4(i),nd.copy(e.ray).recast(e.near),rd.containsPoint(nd.origin)===!1&&(nd.intersectSphere(rd,id)===null||nd.origin.distanceToSquared(id)>(e.far-e.near)**2)||(td.copy(i).invert(),nd.copy(e.ray).applyMatrix4(td),(n.boundingBox===null||nd.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,nd)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=yd(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=yd(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=yd(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=yd(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function yd(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,ad),e.getVertexAttribute(`position`,c,od),e.getVertexAttribute(`position`,l,sd);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;_d.copy(s),_d.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(_d);return c<n.near||c>n.far?null:{distance:c,point:_d.clone(),object:e}}(e,t,n,r,ad,od,sd,gd);if(u){let t=new K;al.getBarycoord(gd,ad,od,sd,t),i&&(e.getVertexAttribute(`uv`,s,dd),e.getVertexAttribute(`uv`,c,fd),e.getVertexAttribute(`uv`,l,pd),u.uv=new G().addScaledVector(dd,t.x).addScaledVector(fd,t.y).addScaledVector(pd,t.z)),a&&(e.getVertexAttribute(`uv1`,s,dd),e.getVertexAttribute(`uv1`,c,fd),e.getVertexAttribute(`uv1`,l,pd),u.uv1=new G().addScaledVector(dd,t.x).addScaledVector(fd,t.y).addScaledVector(pd,t.z)),o&&(e.getVertexAttribute(`normal`,s,cd),e.getVertexAttribute(`normal`,c,ld),e.getVertexAttribute(`normal`,l,ud),u.normal=new K().addScaledVector(cd,t.x).addScaledVector(ld,t.y).addScaledVector(ud,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new K,materialIndex:0};al.getNormal(ad,od,sd,n.normal),u.face=n,u.barycoord=t}return u}var bd=class extends es{constructor(e=null,t=1,n=1,r,i,a,o,s,c=yn,l=yn,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},xd=class extends Tl{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Sd=new os,Cd=new os,wd=[],Td=new ol,Ed=new os,ef=new vd,tf=new au,nf=class extends vd{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new xd(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Ed)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ol),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Sd),Td.copy(e.boundingBox).applyMatrix4(Sd),this.boundingBox.union(Td)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new au),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Sd),tf.copy(e.boundingSphere).applyMatrix4(Sd),this.boundingSphere.union(tf)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ef.geometry=this.geometry,ef.material=this.material,ef.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tf.copy(this.boundingSphere),tf.applyMatrix4(n),e.ray.intersectsSphere(tf)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Sd),Cd.multiplyMatrices(n,Sd),ef.matrixWorld=Cd,ef.raycast(e,wd);for(let e=0,n=wd.length;e<n;e++){let n=wd[e];n.instanceId=i,n.object=this,t.push(n)}wd.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new xd(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new bd(new Float32Array(r*this.count),r,this.count,gr,ir));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},rf=new au,af=new G(.5,.5),of=new K,sf=class{constructor(e=new yu,t=new yu,n=new yu,r=new yu,i=new yu,a=new yu){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=va,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),rf.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),rf.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(rf)}intersectsSprite(e){return rf.center.set(0,0,0),rf.radius=.7071067811865476+af.distanceTo(e.center),rf.applyMatrix4(e.matrixWorld),this.intersectsSphere(rf)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(of.x=r.normal.x>0?e.max.x:e.min.x,of.y=r.normal.y>0?e.max.y:e.min.y,of.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(of)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cf=new os,lf=class e{constructor(){this.coordinateSystem=va,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];cf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new sf),n[e].setFromProjectionMatrix(cf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new sf),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},uf=class extends es{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},df=class extends es{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ff=class extends es{constructor(e,t,n=rr,r,i,a,o=yn,s=yn,c,l=mr,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Co(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},pf=class extends ff{constructor(e,t=rr,n=301,r,i,a=yn,o=yn,s,c=mr){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},mf=class extends es{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},hf=class e extends hu{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new tu(c,3)),this.setAttribute(`normal`,new tu(l,3)),this.setAttribute(`uv`,new tu(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new K;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},gf=class e extends hu{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new K,_=new K,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new tu(u,3)),this.setAttribute(`normal`,new tu(d,3)),this.setAttribute(`uv`,new tu(f,2));function _(n){let i=p,a=new G,m=new K,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_f=class e extends gf{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},vf=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ca(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new G:new K);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new K,r=[],i=[],a=[],o=new K,s=new os;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new K)}i[0]=new K,a[0]=new K;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(ao(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(ao(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},yf=class extends vf{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new G){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},bf=class extends yf{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function xf(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Sf=new K,Cf=new K,wf=new xf,Tf=new xf,Ef=new xf,ep=class extends vf{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new K){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(Cf.subVectors(n[0],n[1]).add(n[0]),s=Cf);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(Sf.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=Sf),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),wf.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),Tf.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),Ef.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(wf.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),Tf.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),Ef.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(wf.calc(o),Tf.calc(o),Ef.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new K().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function tp(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function np(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function rp(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var ip=class extends vf{constructor(e=new G,t=new G,n=new G,r=new G){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new G){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(rp(e,n.x,r.x,i.x,a.x),rp(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ap=class extends vf{constructor(e=new K,t=new K,n=new K,r=new K){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new K){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(rp(e,n.x,r.x,i.x,a.x),rp(e,n.y,r.y,i.y,a.y),rp(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},op=class extends vf{constructor(e=new G,t=new G){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new G){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sp=class extends vf{constructor(e=new K,t=new K){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new K){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new K){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cp=class extends vf{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=this.v0,r=this.v1,i=this.v2;return t.set(np(e,n.x,r.x,i.x),np(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lp=class extends vf{constructor(e=new K,t=new K,n=new K){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new K){let n=this.v0,r=this.v1,i=this.v2;return t.set(np(e,n.x,r.x,i.x),np(e,n.y,r.y,i.y),np(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},up=class extends vf{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new G){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(tp(a,o.x,s.x,c.x,l.x),tp(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new G().fromArray(n))}return this}},dp=Object.freeze({__proto__:null,ArcCurve:bf,CatmullRomCurve3:ep,CubicBezierCurve:ip,CubicBezierCurve3:ap,EllipseCurve:yf,LineCurve:op,LineCurve3:sp,QuadraticBezierCurve:cp,QuadraticBezierCurve3:lp,SplineCurve:up}),fp=class extends vf{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new dp[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new dp[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},pp=class extends fp{constructor(e){super(),this.type=`Path`,this.currentPoint=new G,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new op(this.currentPoint.clone(),new G(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new cp(this.currentPoint.clone(),new G(e,t),new G(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new ip(this.currentPoint.clone(),new G(e,t),new G(n,r),new G(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new up([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new yf(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},mp=class extends pp{constructor(e){super(e),this.uuid=io(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new pp().fromJSON(n))}return this}};function hp(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=gp(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=gp(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(em(o))}i.sort(Cp);for(let e=0;e<i.length;e++)n=wp(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return vp(a,o,n,s,c,l,0),o}function gp(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=dm(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=dm(i/r|0,e[i],e[i+1],a);return a&&am(a,a.next)&&(fm(a),a=a.next),a}function _p(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(am(n,n.next)||im(n.prev,n,n.next)===0)){if(fm(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function vp(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=Ep(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?bp(e,r,i,a):yp(e))t.push(c.i,e.i,l.i),fm(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=xp(_p(e),t),vp(e,t,n,r,i,a,2)):o===2&&Sp(e,t,n,r,i,a):vp(_p(e),t,n,r,i,a,1);break}}}function yp(e){let t=e.prev,n=e.next;if(im(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&nm(r,o,i,s,a,c,p.x,p.y)&&im(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function bp(e,t,n,r){let i=e.prev,a=e.next;if(im(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=Ep(f,p,t,n,r),_=Ep(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&nm(o,l,s,u,c,d,v.x,v.y)&&im(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&nm(o,l,s,u,c,d,y.x,y.y)&&im(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&nm(o,l,s,u,c,d,v.x,v.y)&&im(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&nm(o,l,s,u,c,d,y.x,y.y)&&im(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function xp(e,t){let n=e;do{let r=n.prev,i=n.next.next;!am(r,i)&&om(r,n,n.next,i)&&lm(r,i)&&lm(i,r)&&(t.push(r.i,n.i,i.i),fm(n),fm(n.next),n=e=i),n=n.next}while(n!==e);return _p(n)}function Sp(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&rm(o,e)){let s=um(o,e);o=_p(o,o.next),s=_p(s,s.next),vp(o,t,n,r,i,a,0),vp(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Cp(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function wp(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(am(e,n))return n;do{if(am(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&tm(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);lm(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Tp(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=um(n,e);return _p(r,r.next),_p(n,n.next)}function Tp(e,t){return im(e.prev,e,t.prev)<0&&im(t.next,e,e.next)<0}function Ep(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function em(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function tm(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function nm(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&tm(e,t,n,r,i,a,o,s)}function rm(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&om(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(lm(e,t)&&lm(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(im(e.prev,e,t.prev)||im(e,t.prev,t))||am(e,t)&&im(e.prev,e,e.next)>0&&im(t.prev,t,t.next)>0)}function im(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function am(e,t){return e.x===t.x&&e.y===t.y}function om(e,t,n,r){let i=cm(im(e,t,n)),a=cm(im(e,t,r)),o=cm(im(n,r,e)),s=cm(im(n,r,t));return!!(i!==a&&o!==s||i===0&&sm(e,n,t)||a===0&&sm(e,r,t)||o===0&&sm(n,e,r)||s===0&&sm(n,t,r))}function sm(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function cm(e){return e>0?1:e<0?-1:0}function lm(e,t){return im(e.prev,e,e.next)<0?im(e,t,e.next)>=0&&im(e,e.prev,t)>=0:im(e,t,e.prev)<0||im(e,e.next,t)<0}function um(e,t){let n=pm(e.i,e.x,e.y),r=pm(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function dm(e,t,n,r){let i=pm(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function fm(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function pm(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var mm=class{static triangulate(e,t,n=2){return hp(e,t,n)}},hm=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];gm(e),_m(n,e);let a=e.length;t.forEach(gm);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,_m(n,t[e]);let o=mm.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function gm(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function _m(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var vm=class e extends hu{constructor(e=new mp([new G(.5,.5),new G(-.5,.5),new G(-.5,-.5),new G(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new tu(r,3)),this.setAttribute(`uv`,new tu(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?ym:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new K,b=new K,x=new K}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;hm.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];hm.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||wa(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new G(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new G(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let ee=[],M,te=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];M=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),M[e]=A(t[e],t[r],t[i]);ee.push(M),te=te.concat(M)}let ne;if(p===0)ne=hm.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);oe(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];M=ee[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],M[e],a);oe(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}ne=hm.triangulateShape(e,t)}let re=ne.length,ie=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],te[e],ie):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),oe(x.x,x.y,x.z)):oe(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],te[t],ie):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),oe(x.x,x.y,x.z)):oe(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);oe(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];M=ee[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],M[e],r);_?oe(i.x,i.y+g[s-1].y,g[s-1].x+n):oe(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<re;e++){let n=ne[e];se(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<re;e++){let n=ne[e];se(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<re;e++){let t=ne[e];se(t[2],t[1],t[0])}for(let e=0;e<re;e++){let t=ne[e];se(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;ae(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ae(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function ae(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ce(t+r+n,t+i+n,t+i+a,t+r+a)}}}function oe(e,t,n){a.push(e),a.push(t),a.push(n)}function se(e,t,i){le(e),le(t),le(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);ue(o[0]),ue(o[1]),ue(o[2])}function ce(e,t,i,a){le(e),le(t),le(a),le(t),le(i),le(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);ue(s[0]),ue(s[1]),ue(s[3]),ue(s[1]),ue(s[2]),ue(s[3])}function le(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function ue(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new dp[i.type]().fromJSON(i)),new e(r,t.options)}},ym={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new G(a,o),new G(s,c),new G(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new G(o,1-c),new G(l,1-d),new G(f,1-m),new G(h,1-_)]:[new G(s,1-c),new G(u,1-d),new G(p,1-m),new G(g,1-_)]}},bm=class e extends hu{constructor(e=[new G(0,-.5),new G(.5,0),new G(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=ao(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new K,d=new G,f=new K,p=new K,m=new K,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new tu(a,3)),this.setAttribute(`uv`,new tu(o,2)),this.setAttribute(`normal`,new tu(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},xm=class e extends hu{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new tu(p,3)),this.setAttribute(`normal`,new tu(m,3)),this.setAttribute(`uv`,new tu(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Sm=class e extends hu{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new K,d=new K,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new tu(p,3)),this.setAttribute(`normal`,new tu(m,3)),this.setAttribute(`uv`,new tu(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Cm=class e extends hu{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new K,f=new K,p=new K;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new tu(c,3)),this.setAttribute(`normal`,new tu(l,3)),this.setAttribute(`uv`,new tu(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function wm(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Em(i))i.isRenderTargetTexture?(Ca(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Em(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Tm(e){let t={};for(let n=0;n<e.length;n++){let r=wm(e[n]);for(let e in r)t[e]=r[e]}return t}function Em(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function eh(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_o.workingColorSpace}var th={clone:wm,merge:Tm},nh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ih=class extends xu{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nh,this.fragmentShader=rh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=wm(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new gc().setHex(r.value);break;case`v2`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ts().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new po().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new os().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ah=class extends ih{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},oh=class extends xu{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ua,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},sh=class extends xu{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ch(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function lh(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var uh=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},dh=class extends uh{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sa,endingEnd:sa}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ca:i=e,o=2*t-n;break;case la:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ca:a=e,s=2*n-t;break;case la:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},fh=class extends uh{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ph=class extends uh{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},mh=class extends uh{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=_h(n,t,g,y,r);i[p]=hh(x,o,_,b,m)}return i}};function hh(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function gh(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function _h(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=hh(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=gh(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var vh=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ch(t,this.TimeBufferType),this.values=ch(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ch(e.times,Array),values:ch(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),lh(e.settings)&&(n.settings={inTangents:ch(e.settings.inTangents,Array),outTangents:ch(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ph(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new fh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new dh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new mh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ra:t=this.InterpolantFactoryMethodDiscrete;break;case ia:t=this.InterpolantFactoryMethodLinear;break;case aa:t=this.InterpolantFactoryMethodSmooth;break;case oa:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return Ca(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ra;case this.InterpolantFactoryMethodLinear:return ia;case this.InterpolantFactoryMethodSmooth:return aa;case this.InterpolantFactoryMethodBezier:return oa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;lh(this.settings)&&(yh(this.settings.inTangents,e),yh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;lh(this.settings)&&(bh(this.settings.inTangents,e),bh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(wa(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(wa(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){wa(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){wa(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){wa(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===aa,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,lh(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function yh(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function bh(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}vh.prototype.ValueTypeName=``,vh.prototype.TimeBufferType=Float32Array,vh.prototype.ValueBufferType=Float32Array,vh.prototype.DefaultInterpolation=ia;var xh=class extends vh{constructor(e,t,n){super(e,t,n)}};xh.prototype.ValueTypeName=`bool`,xh.prototype.ValueBufferType=Array,xh.prototype.DefaultInterpolation=ra,xh.prototype.InterpolantFactoryMethodLinear=void 0,xh.prototype.InterpolantFactoryMethodSmooth=void 0;var Sh=class extends vh{constructor(e,t,n,r){super(e,t,n,r)}};Sh.prototype.ValueTypeName=`color`;var Ch=class extends vh{constructor(e,t,n,r){super(e,t,n,r)}};Ch.prototype.ValueTypeName=`number`;var wh=class extends uh{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)lo.slerpFlat(i,0,a,c-o,a,c,s);return i}},Th=class extends vh{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new wh(this.times,this.values,this.getValueSize(),e)}};Th.prototype.ValueTypeName=`quaternion`,Th.prototype.InterpolantFactoryMethodSmooth=void 0;var Eh=class extends vh{constructor(e,t,n){super(e,t,n)}};Eh.prototype.ValueTypeName=`string`,Eh.prototype.ValueBufferType=Array,Eh.prototype.DefaultInterpolation=ra,Eh.prototype.InterpolantFactoryMethodLinear=void 0,Eh.prototype.InterpolantFactoryMethodSmooth=void 0;var eg=class extends vh{constructor(e,t,n,r){super(e,t,n,r)}};eg.prototype.ValueTypeName=`vector`;var tg=new K,ng=new lo,rg=new K,ig=class extends cc{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new os,this.projectionMatrix=new os,this.projectionMatrixInverse=new os,this.coordinateSystem=va,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(tg,ng,rg),rg.x===1&&rg.y===1&&rg.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tg,ng,rg.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(tg,ng,rg),rg.x===1&&rg.y===1&&rg.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tg,ng,rg.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},ag=new K,og=new G,sg=new G,cg=class extends ig{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ro*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(no*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ro*2*Math.atan(Math.tan(no*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ag.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ag.x,ag.y).multiplyScalar(-e/ag.z),ag.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ag.x,ag.y).multiplyScalar(-e/ag.z)}getViewSize(e,t){return this.getViewBounds(e,og,sg),t.subVectors(sg,og)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(no*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},lg=class extends ig{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ug=class extends hu{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},dg=-90,fg=1,pg=class extends cc{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new cg(dg,fg,e,t);r.layers=this.layers,this.add(r);let i=new cg(dg,fg,e,t);i.layers=this.layers,this.add(i);let a=new cg(dg,fg,e,t);a.layers=this.layers,this.add(a);let o=new cg(dg,fg,e,t);o.layers=this.layers,this.add(o);let s=new cg(dg,fg,e,t);s.layers=this.layers,this.add(s);let c=new cg(dg,fg,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},mg=class extends cg{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},hg=RegExp(`[\\[\\]\\.:\\/]`,`g`),gg=`[^\\[\\]\\.:\\/]`,_g=`((?:WC+[\\/:])*)`.replace(`WC`,gg),vg=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,gg),yg=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,gg),bg=RegExp(`^`+_g+`([^\\[\\]:\\/]+)?`+vg+yg+`$`),xg=[`material`,`materials`,`bones`,`map`],Sg=[`__proto__`,`constructor`,`prototype`],Cg=class{constructor(e,t,n){let r=n||wg.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wg=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(hg,``)}static parseTrackName(e){let t=bg.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);xg.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ca(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(Sg.includes(r)||Sg.includes(n.objectIndex)||Sg.includes(i)||Sg.includes(a)){wa(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){wa(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){wa(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){wa(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){wa(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){wa(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){wa(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){wa(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){wa(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){wa(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){wa(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){wa(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wg.Composite=Cg,wg.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},wg.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},wg.prototype.GetterByBindingType=[wg.prototype._getValue_direct,wg.prototype._getValue_array,wg.prototype._getValue_arrayElement,wg.prototype._getValue_toArray],wg.prototype.SetterByBindingTypeAndVersioning=[[wg.prototype._setValue_direct,wg.prototype._setValue_direct_setNeedsUpdate,wg.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wg.prototype._setValue_array,wg.prototype._setValue_array_setNeedsUpdate,wg.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wg.prototype._setValue_arrayElement,wg.prototype._setValue_arrayElement_setNeedsUpdate,wg.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wg.prototype._setValue_fromArray,wg.prototype._setValue_fromArray_setNeedsUpdate,wg.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Tg=new os,Eg=class{constructor(e,t,n=0,r=1/0){this.ray=new Eu(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new _s,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):wa(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return Tg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Tg),this}intersectObject(e,t=!0,n=[]){return t_(e,this,n,t),n.sort(e_),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)t_(e[r],this,n,t);return n.sort(e_),n}};function e_(e,t){return e.distance-t.distance}function t_(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)t_(r[e],t,n,!0)}}function n_(e,t,n,r){let i=function(e){switch(e){case Tn:case En:return{byteLength:1,components:1};case tr:case er:case ar:return{byteLength:2,components:1};case or:case sr:return{byteLength:2,components:4};case rr:case nr:case ir:return{byteLength:4,components:1};case lr:case ur:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case dr:return e*t;case gr:case _r:return e*t/i.components*i.byteLength;case vr:case yr:return e*t*2/i.components*i.byteLength;case fr:return e*t*3/i.components*i.byteLength;case pr:case br:return e*t*4/i.components*i.byteLength;case xr:case Sr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Cr:case wr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Er:case ti:return Math.max(e,16)*Math.max(t,8)/4;case Tr:case ei:return Math.max(e,8)*Math.max(t,8)/2;case ni:case ri:case ai:case oi:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ii:case si:case ci:case li:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ui:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case di:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case fi:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case pi:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case mi:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case hi:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case gi:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case _i:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case vi:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case yi:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case bi:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case xi:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Si:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ci:case wi:case Ti:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Ei:case ea:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ta:case na:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}}),typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?Ca(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function r_(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function i_(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var a_={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},o_=class extends rs{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new uf(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new hf(5,5,5),i=new ih({name:`CubemapFromEquirect`,uniforms:wm(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new vd(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=Sn),new pg(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},s_=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new pg(1,10,null),this._boxMesh=new vd(new hf(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=d_(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=u_(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=d_(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=u_(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function c_(e,t,n){return new o_(e,{minFilter:wn,generateMipmaps:t,type:ar,colorSpace:fa,depthBuffer:n})}function l_(e,t,n){return new ih({name:e,uniforms:t,vertexShader:a_.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function u_(e){return l_(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function d_(e){return l_(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var f_=256,p_=256,m_=512,h_=class{constructor(e){this._cubeMapGenerator=new s_(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(so(6/i),16),f_),o=Math.min(2*a,p_),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=c_(a,!1,!1),n.texture.minFilter=Sn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=l_(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(so(n),p_),m_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=c_(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},q={common:{diffuse:{value:new gc(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new po},alphaMap:{value:null},alphaMapTransform:{value:new po},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new po}},envmap:{envMap:{value:null},envMapRotation:{value:new po},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new po}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new po}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new po},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new po},normalScale:{value:new G(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new po},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new po}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new po}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new po}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gc(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new gc(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new po},alphaTest:{value:0},uvTransform:{value:new po}},sprite:{diffuse:{value:new gc(0xffffff)},opacity:{value:1},center:{value:new G(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new po},alphaMap:{value:null},alphaMapTransform:{value:new po},alphaTest:{value:0}}},g_={basic:{uniforms:Tm([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:a_.meshbasic_vert,fragmentShader:a_.meshbasic_frag},lambert:{uniforms:Tm([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new gc(0)},envMapIntensity:{value:1}}]),vertexShader:a_.meshlambert_vert,fragmentShader:a_.meshlambert_frag},phong:{uniforms:Tm([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new gc(0)},specular:{value:new gc(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:a_.meshphong_vert,fragmentShader:a_.meshphong_frag},standard:{uniforms:Tm([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new gc(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:a_.meshphysical_vert,fragmentShader:a_.meshphysical_frag},toon:{uniforms:Tm([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new gc(0)}}]),vertexShader:a_.meshtoon_vert,fragmentShader:a_.meshtoon_frag},matcap:{uniforms:Tm([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:a_.meshmatcap_vert,fragmentShader:a_.meshmatcap_frag},points:{uniforms:Tm([q.points,q.fog]),vertexShader:a_.points_vert,fragmentShader:a_.points_frag},dashed:{uniforms:Tm([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:a_.linedashed_vert,fragmentShader:a_.linedashed_frag},depth:{uniforms:Tm([q.common,q.displacementmap]),vertexShader:a_.depth_vert,fragmentShader:a_.depth_frag},normal:{uniforms:Tm([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:a_.meshnormal_vert,fragmentShader:a_.meshnormal_frag},sprite:{uniforms:Tm([q.sprite,q.fog]),vertexShader:a_.sprite_vert,fragmentShader:a_.sprite_frag},background:{uniforms:{uvTransform:{value:new po},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:a_.background_vert,fragmentShader:a_.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new po}},vertexShader:a_.backgroundCube_vert,fragmentShader:a_.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:a_.cube_vert,fragmentShader:a_.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:a_.equirect_vert,fragmentShader:a_.equirect_frag},distance:{uniforms:Tm([q.common,q.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:a_.distance_vert,fragmentShader:a_.distance_frag},shadow:{uniforms:Tm([q.lights,q.fog,{color:{value:new gc(0)},opacity:{value:1}}]),vertexShader:a_.shadow_vert,fragmentShader:a_.shadow_frag}};g_.physical={uniforms:Tm([g_.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new po},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new po},clearcoatNormalScale:{value:new G(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new po},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new po},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new po},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new po},sheen:{value:0},sheenColor:{value:new gc(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new po},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new po},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new po},transmissionSamplerSize:{value:new G},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new po},attenuationDistance:{value:0},attenuationColor:{value:new gc(0)},specularColor:{value:new gc(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new po},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new po},anisotropyVector:{value:new G},anisotropyMap:{value:null},anisotropyMapTransform:{value:new po}}]),vertexShader:a_.meshphysical_vert,fragmentShader:a_.meshphysical_frag};var __={r:0,b:0,g:0},v_=new os,y_=new po;y_.set(-1,0,0,0,1,0,0,0,1);function b_(e,t,n,r,i,a){let o=new gc(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new h_(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(__,eh(e)),n.buffers.color.setClear(__.r,__.g,__.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new vd(new hf(1,1,1),new ih({name:`BackgroundCubeMaterial`,uniforms:wm(g_.backgroundCube.uniforms),vertexShader:g_.backgroundCube.vertexShader,fragmentShader:g_.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(v_.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(y_),l.material.toneMapped=_o.getTransfer(i.colorSpace)!==ma,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new vd(new xm(2,2),new ih({name:`BackgroundMaterial`,uniforms:wm(g_.background.uniforms),vertexShader:g_.background.vertexShader,fragmentShader:g_.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=_o.getTransfer(i.colorSpace)!==ma,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function x_(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function S_(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function C_(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(Ca(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&Ca(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&Ca(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function w_(e){let t=this,n=null,r=0,i=!1,a=!1,o=new yu,s=new po,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var T_=256,E_=3,e1=20,t1=256,n1=16,r1=3,i1=new K,a1=new gc,o1=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new s_(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=i1}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(a1));let h=new pg(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(T_,so(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?T_:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=c_(e,!1,!1),n=Math.log2(e)-E_;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=c_(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=l_(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${t1}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=l_(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:n1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/n1);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-r1)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(t1*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=l_(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${e1}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function s1(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new o1(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new o1(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new o_(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function c1(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Ta(`WebGLRenderer: `+e+` extension not supported.`),t}}}function l1(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?eu:El)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function u1(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function d1(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:wa(`WebGLInfo: Unknown draw mode:`,r)}}}}function f1(e,t,n){let r=new WeakMap,i=new ts;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new is(h,p,m,u);g.type=ir,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new G(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function p1(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var m1={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function h1(e,t,n,r,i,a){let o=new rs(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new hu;u.setAttribute(`position`,new tu([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new tu([0,2,0,0,2,0],2));let d=new ah({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new vd(u,d),p=new lg(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new rs(t,n,{type:ar,depthBuffer:!1,stencilBuffer:!1}),c=new rs(t,n,{type:ar,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new ff(t,n),a===!0&&(l.format=hr,l.type=cr)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},_o.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=m1[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var g1=new es,_1=new ff(1,1),v1=new pf(1),y1=new is,b1=new r,x1=new uf,S1=[],C1=[],w1=new Float32Array(16),T1=new Float32Array(9),E1=new Float32Array(4);function e0(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=S1[i];if(a===void 0&&(a=new Float32Array(i),S1[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function t0(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function n0(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function r0(e,t){let n=C1[t];n===void 0&&(n=new Int32Array(t),C1[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function i0(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function a0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(t0(n,t))return;e.uniform2fv(this.addr,t),n0(n,t)}}function o0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(t0(n,t))return;e.uniform3fv(this.addr,t),n0(n,t)}}function s0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(t0(n,t))return;e.uniform4fv(this.addr,t),n0(n,t)}}function c0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(t0(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),n0(n,t)}else{if(t0(n,r))return;E1.set(r),e.uniformMatrix2fv(this.addr,!1,E1),n0(n,r)}}function l0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(t0(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),n0(n,t)}else{if(t0(n,r))return;T1.set(r),e.uniformMatrix3fv(this.addr,!1,T1),n0(n,r)}}function u0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(t0(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),n0(n,t)}else{if(t0(n,r))return;w1.set(r),e.uniformMatrix4fv(this.addr,!1,w1),n0(n,r)}}function d0(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function f0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(t0(n,t))return;e.uniform2iv(this.addr,t),n0(n,t)}}function p0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(t0(n,t))return;e.uniform3iv(this.addr,t),n0(n,t)}}function m0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(t0(n,t))return;e.uniform4iv(this.addr,t),n0(n,t)}}function h0(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function g0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(t0(n,t))return;e.uniform2uiv(this.addr,t),n0(n,t)}}function _0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(t0(n,t))return;e.uniform3uiv(this.addr,t),n0(n,t)}}function v0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(t0(n,t))return;e.uniform4uiv(this.addr,t),n0(n,t)}}function y0(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function b0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?y0(_1):g1,n.setTexture2D(t||a,i)}function x0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||b1,i)}function S0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?y0(v1):x1,n.setTextureCube(t||a,i)}function C0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||y1,i)}function w0(e,t){e.uniform1fv(this.addr,t)}function T0(e,t){let n=e0(t,this.size,2);e.uniform2fv(this.addr,n)}function E0(e,t){let n=e0(t,this.size,3);e.uniform3fv(this.addr,n)}function ev(e,t){let n=e0(t,this.size,4);e.uniform4fv(this.addr,n)}function tv(e,t){let n=e0(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function nv(e,t){let n=e0(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function rv(e,t){let n=e0(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function iv(e,t){e.uniform1iv(this.addr,t)}function av(e,t){e.uniform2iv(this.addr,t)}function ov(e,t){e.uniform3iv(this.addr,t)}function sv(e,t){e.uniform4iv(this.addr,t)}function cv(e,t){e.uniform1uiv(this.addr,t)}function lv(e,t){e.uniform2uiv(this.addr,t)}function uv(e,t){e.uniform3uiv(this.addr,t)}function dv(e,t){e.uniform4uiv(this.addr,t)}function fv(e,t,n){let r=this.cache,i=t.length,a=r0(n,i),o;t0(r,a)||(e.uniform1iv(this.addr,a),n0(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?y0(_1):g1;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function pv(e,t,n){let r=this.cache,i=t.length,a=r0(n,i);t0(r,a)||(e.uniform1iv(this.addr,a),n0(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||b1,a[e])}function mv(e,t,n){let r=this.cache,i=t.length,a=r0(n,i),o;t0(r,a)||(e.uniform1iv(this.addr,a),n0(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?y0(v1):x1;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function hv(e,t,n){let r=this.cache,i=t.length,a=r0(n,i);t0(r,a)||(e.uniform1iv(this.addr,a),n0(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||y1,a[e])}var gv=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return i0;case 35664:return a0;case 35665:return o0;case 35666:return s0;case 35674:return c0;case 35675:return l0;case 35676:return u0;case 5124:case 35670:return d0;case 35667:case 35671:return f0;case 35668:case 35672:return p0;case 35669:case 35673:return m0;case 5125:return h0;case 36294:return g0;case 36295:return _0;case 36296:return v0;case 35678:case 36198:case 36298:case 36306:case 35682:return b0;case 35679:case 36299:case 36307:return x0;case 35680:case 36300:case 36308:case 36293:return S0;case 36289:case 36303:case 36311:case 36292:return C0}}(t.type)}},_v=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return w0;case 35664:return T0;case 35665:return E0;case 35666:return ev;case 35674:return tv;case 35675:return nv;case 35676:return rv;case 5124:case 35670:return iv;case 35667:case 35671:return av;case 35668:case 35672:return ov;case 35669:case 35673:return sv;case 5125:return cv;case 36294:return lv;case 36295:return uv;case 36296:return dv;case 35678:case 36198:case 36298:case 36306:case 35682:return fv;case 35679:case 36299:case 36307:return pv;case 35680:case 36300:case 36308:case 36293:return mv;case 36289:case 36303:case 36311:case 36292:return hv}}(t.type)}},vv=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},yv=/(\w+)(\])?(\[|\.)?/g;function bv(e,t){e.seq.push(t),e.map[t.id]=t}function xv(e,t,n){let r=e.name,i=r.length;for(yv.lastIndex=0;;){let a=yv.exec(r),o=yv.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){bv(n,l===void 0?new gv(s,e,t):new _v(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new vv(s),bv(n,e)),n=e}}}var Sv=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);xv(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Cv(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var wv=37297,Tv=0,Ev=new po;function ey(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var ty={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},ny=new K;function ry(e){return e!==``}function iy(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ay(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var oy=/^[ \t]*#include +<([\w\d./]+)>/gm;function sy(e){return e.replace(oy,cy)}function cy(e,t){let n=a_[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return sy(n)}var ly=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uy(e){return e.replace(ly,dy)}function dy(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function fy(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var py={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},my={302:`ENVMAP_MODE_REFRACTION`},hy={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function gy(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return py[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:my[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:hy[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(ry).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ry).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ry).join(`
`)).length>0&&(g+=`
`)):(h=[fy(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(ry).join(`
`),g=[fy(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:a_.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=ty[t];return n===void 0?(Ca(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,a_.colorspace_pars_fragment,function(e,t){let n=function(e){_o._getMatrix(Ev,_o.workingColorSpace,e);let t=`mat3( ${Ev.elements.map(e=>e.toFixed(4))} )`;switch(_o.getTransfer(e)){case pa:return[t,`LinearTransferOETF`];case ma:return[t,`sRGBTransferOETF`];default:return Ca(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(_o.getLuminanceCoefficients(ny),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${ny.x.toFixed(4)}, ${ny.y.toFixed(4)}, ${ny.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(ry).join(`
`)),o=sy(o),o=iy(o,n),o=ay(o,n),s=sy(s),s=iy(s,n),s=ay(s,n),o=uy(o),s=uy(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Cv(i,i.VERTEX_SHADER,v),x=Cv(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=ey(i,b,`vertex`),n=ey(i,x,`fragment`);wa(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):Ca(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Sv(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,wv)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Tv++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var _y=0,vy=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new yy(e),t.set(e,n)),n}},yy=class{constructor(e){this.id=_y++,this.code=e,this.usedTimes=0}};function by(e,t,n,r,i,a){let o=new _s,s=new vy,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&Ca(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=g_[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,ie=!!x,ae=ie&&x.isPMREMTexture===!0,oe=!!i.aoMap,se=!!i.lightMap,ce=!!i.bumpMap&&i.wireframe===!1,le=!!i.normalMap,ue=!!i.displacementMap,de=!!i.emissiveMap,fe=!!i.metalnessMap,pe=!!i.roughnessMap,N=i.anisotropy>0,me=i.clearcoat>0,he=i.diffuseRoughness>0,ge=i.dispersion>0,P=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=N&&!!i.anisotropyMap,xe=me&&!!i.clearcoatMap,Se=me&&!!i.clearcoatNormalMap,Ce=me&&!!i.clearcoatRoughnessMap,F=he&&!!i.diffuseRoughnessMap,we=_e&&!!i.iridescenceMap,Te=_e&&!!i.iridescenceThicknessMap,Ee=ve&&!!i.sheenColorMap,I=ve&&!!i.sheenRoughnessMap,et=!!i.specularMap,tt=!!i.specularColorMap,nt=!!i.specularIntensityMap,rt=ye&&!!i.transmissionMap,it=ye&&!!i.thicknessMap,at=!!i.gradientMap,ot=!!i.alphaMap,L=i.alphaTest>0,st=!!i.alphaHash,ct=!!i.extensions,lt=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(lt=e.toneMapping);let ut=ae?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,dt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:_o.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:ie,envMapMode:ie&&x.mapping,envMapPMREM:ae,envMapMaxLod:ae?ut.length-1:null,envMapSize:ae?ut[0].width:null,aoMap:oe,lightMap:se,bumpMap:ce,normalMap:le,displacementMap:ue,emissiveMap:de,normalMapObjectSpace:le&&i.normalMapType===1,normalMapTangentSpace:le&&i.normalMapType===0,packedNormalMap:le&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:fe,roughnessMap:pe,anisotropy:N,anisotropyMap:be,clearcoat:me,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,diffuseRoughness:he,diffuseRoughnessMap:F,dispersion:ge,retroreflection:P,iridescence:_e,iridescenceMap:we,iridescenceThicknessMap:Te,sheen:ve,sheenColorMap:Ee,sheenRoughnessMap:I,specularMap:et,specularColorMap:tt,specularIntensityMap:nt,transmission:ye,transmissionMap:rt,thicknessMap:it,gradientMap:at,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ot,alphaTest:L,alphaHash:st,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:oe&&p(i.aoMap.channel),lightMapUv:se&&p(i.lightMap.channel),bumpMapUv:ce&&p(i.bumpMap.channel),normalMapUv:le&&p(i.normalMap.channel),displacementMapUv:ue&&p(i.displacementMap.channel),emissiveMapUv:de&&p(i.emissiveMap.channel),metalnessMapUv:fe&&p(i.metalnessMap.channel),roughnessMapUv:pe&&p(i.roughnessMap.channel),anisotropyMapUv:be&&p(i.anisotropyMap.channel),clearcoatMapUv:xe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:F&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:we&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:I&&p(i.sheenRoughnessMap.channel),specularMapUv:et&&p(i.specularMap.channel),specularColorMapUv:tt&&p(i.specularColorMap.channel),specularIntensityMapUv:nt&&p(i.specularIntensityMap.channel),transmissionMapUv:rt&&p(i.transmissionMap.channel),thicknessMapUv:it&&p(i.thicknessMap.channel),alphaMapUv:ot&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(le||N),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||ot),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&le===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:lt,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&_o.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:de&&i.emissiveMap.isVideoTexture===!0&&_o.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ct&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ct&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return dt.vertexUv1s=c.has(1),dt.vertexUv2s=c.has(2),dt.vertexUv3s=c.has(3),c.clear(),dt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=g_[t];n=th.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new gy(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function xy(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function Sy(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Cy(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function wy(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||Sy),r.length>1&&r.sort(t||Cy),i.length>1&&i.sort(t||Cy)}}}function Ty(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new wy,e.set(t,[i])):n>=r.length?(i=new wy,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function Ey(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new K,color:new gc};break;case`SpotLight`:n={position:new K,direction:new K,color:new gc,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new K,color:new gc,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new K,skyColor:new gc,groundColor:new gc};break;case`RectAreaLight`:n={color:new gc,position:new K,halfWidth:new K,halfHeight:new K}}return e[t.id]=n,n}}}var e2=0;function t2(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function n2(e){let t=new Ey,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new K,a=new os,o=new os;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(t2);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=q.LTC_FLOAT_1,r.rectAreaLTC2=q.LTC_FLOAT_2):(r.rectAreaLTC1=q.LTC_HALF_1,r.rectAreaLTC2=q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=e2++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function r2(e){let t=new n2(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function i2(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new r2(e),t.set(n,[a])):r>=i.length?(a=new r2(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var a2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,o2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,s2=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],c2=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],l2=new os,u2=new K,d2=new K;function f2(e,t,n){let r=new sf,i=new G,a=new G,o=new ts,s=new oh,c=new sh,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new ih({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new G},radius:{value:4}},vertexShader:a2,fragmentShader:o2}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new hu;m.setAttribute(`position`,new Tl(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new vd(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(Ca(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){Ca(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){Ca(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new rs(i.x,i.y,{format:vr,type:ar,minFilter:Sn,magFilter:Sn,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new ff(i.x,i.y,ir),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=mr,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=yn,d.map.depthTexture.magFilter=yn}else l.isPointLight?(d.map=new o_(i.x),d.map.depthTexture=new pf(i.x,rr)):(d.map=new rs(i.x,i.y),d.map.depthTexture=new ff(i.x,i.y,rr)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=mr,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=Sn,d.map.depthTexture.magFilter=Sn):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=yn,d.map.depthTexture.magFilter=yn);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),u2.setFromMatrixPosition(l.matrixWorld),e.position.copy(u2),d2.copy(e.position),d2.add(s2[t]),e.up.copy(c2[t]),e.lookAt(d2),e.updateMatrixWorld(),n.makeTranslation(-u2.x,-u2.y,-u2.z),l2.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(l2,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new rs(i.x,i.y,{format:vr,type:ar}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function p2(e,t){let n=new function(){let t=!1,n=new ts,r=null,i=new ts(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Ea[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new gc(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,te={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new ts().fromArray(ne),ae=new ts().fromArray(re);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ce(e.DEPTH_TEST),r.setFunc(3),pe(!1),N(1),ce(e.CULL_FACE),fe(0);function ce(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function le(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(le(e.BLEND),p=!1);else if(p===!1&&(ce(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:wa(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:wa(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:wa(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:wa(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ue[n],ue[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(de[r],de[i],de[o],de[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function pe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function N(t){t===0?le(e.CULL_FACE):(ce(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function me(t,n,i){t?(ce(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):le(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ce,disable:le,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:fe,setMaterial:function(t,a){t.side===2?le(e.CULL_FACE):ce(e.CULL_FACE);let o=t.side===1;a&&(o=!o),pe(o),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:pe,setCullFace:N,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:me,setScissorTest:function(t){t?ce(e.SCISSOR_TEST):le(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=te[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){wa(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){wa(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){wa(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){wa(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){wa(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){wa(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){wa(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){wa(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){wa(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){wa(`WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,te={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new gc(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ie.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function m2(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new G,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):ya(`canvas`)}function v(e,t,n){let r=1,i=ge(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),Ca(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&Ca(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];Ca(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||Ca(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?pa:_o.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,Ca(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let ee=0;function M(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)Ca(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)Ca(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ce(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function te(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=oe(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=_o.getPrimaries(_o.workingColorSpace),r=o.colorSpace===``?null:_o.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=he(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(ae(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===hr,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?Ca(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=ge(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let ne={[gn]:e.REPEAT,[_n]:e.CLAMP_TO_EDGE,[vn]:e.MIRRORED_REPEAT},re={[yn]:e.NEAREST,[bn]:e.NEAREST_MIPMAP_NEAREST,[xn]:e.NEAREST_MIPMAP_LINEAR,[Sn]:e.LINEAR,[Cn]:e.LINEAR_MIPMAP_NEAREST,[wn]:e.LINEAR_MIPMAP_LINEAR},ie={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ae(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&Ta(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=yn,s=s!==1003&&s!==1006&&a.mipmaps.length>0?bn:yn),e.texParameteri(n,e.TEXTURE_WRAP_S,ne[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ne[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ne[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,re[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,re[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ie[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function oe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function se(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ce(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=oe(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=_o.getPrimaries(_o.workingColorSpace),r=o.colorSpace===``?null:_o.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=he(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);ae(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===hr,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=se(n.start,r.width,4),c=se(t.start,r.width,4);n.start<=i+1&&a===c&&se(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=n_(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else Ca(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?Ca(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=n_(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=ge(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=ge(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function le(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),me(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,N(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ue(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;me(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,N(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,N(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);me(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,N(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,N(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function de(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?te(i.depthTexture,0):M(i.depthTexture,0);let u=c.__webglTexture,d=N(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)me(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)me(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function fe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)de(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?de(i.__webglFramebuffer[0],t,0):de(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ue(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ue(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let pe=[];function N(e){return Math.min(i.maxSamples,e.samples)}function me(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function he(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(_o.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&Ca(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):wa(`WebGLTextures: Unsupported texture color space:`,n)),t}function ge(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ee;return e>=i.maxTextures&&Ca(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ee+=1,e},this.resetTextureUnits=function(){ee=0},this.getTextureUnits=function(){return ee},this.setTextureUnits=function(e){ee=e},this.setTexture2D=M,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ce(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ce(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=te,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&le(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&fe(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&me(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=N(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ue(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ae(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)le(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else le(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ae(c,a),le(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ae(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)le(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else le(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&fe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(me(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(pe.length=0,pe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&pe.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,pe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=le,this.useMultisampledRTT=me,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function h2(e,t){return{convert:function(n,r=``){let i,a=_o.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var g2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_2=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,v2=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new mf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ih({vertexShader:g2,fragmentShader:_2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vd(new xm(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},y2=class extends eo{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new v2,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new G,C=null,w=null,T=new cg;T.viewport=new ts;let E=new cg;E.viewport=new ts;let D=[T,E],O=new mg,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new dc,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new dc,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new dc,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&Ca(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&Ca(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?hr:mr,a=_.stencil?cr:rr);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new rs(d.textureWidth,d.textureHeight,{format:pr,type:Tn,depthTexture:new ff(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new rs(f.framebufferWidth,f.framebufferHeight,{format:pr,type:Tn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),re.setContext(r),re.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;te(O,i);for(let e=0;e<a.length;e++)te(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ro*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let ne=null,re=new r_;re.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new cg,o.layers.enable(n),o.viewport=new ts,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new mf,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ne&&ne(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ne=e},this.dispose=function(){}}},b2=new os,x2=new po;x2.set(-1,0,0,0,1,0,0,0,1);function S2(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(b2.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(x2),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,eh(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function C2(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?Ca(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):Ca(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var w2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),T2=null,E2=class{constructor(e={}){let{canvas:t=function(){let e=ya(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Tn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([br,yr,_r]),g=new Set([Tn,rr,tr,cr,or,sr]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=da;let j=0,ee=0,M=null,te=-1,ne=null,re=new ts,ie=new ts,ae=null,oe=new gc(0),se=0,ce=t.width,le=t.height,ue=1,de=null,fe=null,pe=new ts(0,0,ce,le),N=new ts(0,0,ce,le),me=!1,he=new sf,ge=new lf,P=!1,_e=!1,ve=new os,ye=new K,be=new ts,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Se=!1;function Ce(){return M===null?ue:1}let F=n;function we(e,n){return t.getContext(e,n)}let Te,Ee,I,et,tt,nt,rt,it,at,ot,L,st,ct,lt,ut,dt,ft,pt,mt,ht,R,gt,_t;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,yt,!1),t.addEventListener(`webglcontextrestored`,bt,!1),t.addEventListener(`webglcontextcreationerror`,xt,!1),F===null){let t=`webgl2`;if((F=we(t,e))===null)throw we(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}vt()}catch(e){throw t.removeEventListener(`webglcontextlost`,yt,!1),t.removeEventListener(`webglcontextrestored`,bt,!1),t.removeEventListener(`webglcontextcreationerror`,xt,!1),wa(`WebGLRenderer: `+e.message),e}function vt(){Te=new c1(F),Te.init(),R=new h2(F,Te),Ee=new C_(F,Te,e,R),I=new p2(F,Te),Ee.reversedDepthBuffer&&d&&I.buffers.depth.setReversed(!0),O=F.createFramebuffer(),k=F.createFramebuffer(),A=F.createFramebuffer(),et=new d1(F),tt=new xy,nt=new m2(F,Te,I,tt,Ee,R,et),rt=new s1(T),it=new i_(F),gt=new x_(F,it),at=new l1(F,it,et,gt),ot=new p1(F,at,it,gt,et),pt=new f1(F,Ee,nt),ut=new w_(tt),L=new by(T,rt,Te,Ee,gt,ut),st=new S2(T,tt),ct=new Ty,lt=new i2(Te),ft=new b_(T,rt,I,ot,p,s),dt=new f2(T,ot,Ee),_t=new C2(F,et,Ee,I),mt=new S_(F,Te,et),ht=new u1(F,Te,et),et.programs=L.programs,T.capabilities=Ee,T.extensions=Te,T.properties=tt,T.renderLists=ct,T.shadowMap=dt,T.state=I,T.info=et}m!==1009&&(w=new h1(m,t.width,t.height,o,r,i));let z=new y2(T,F);function yt(e){e.preventDefault(),xa(`WebGLRenderer: Context Lost.`),E=!0}function bt(){xa(`WebGLRenderer: Context Restored.`),E=!1;let e=et.autoReset,t=dt.enabled,n=dt.autoUpdate,r=dt.needsUpdate,i=dt.type;vt(),et.autoReset=e,dt.enabled=t,dt.autoUpdate=n,dt.needsUpdate=r,dt.type=i}function xt(e){wa(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function St(e){let t=e.target;t.removeEventListener(`dispose`,St),function(e){(function(e){let t=tt.get(e).programs;t!==void 0&&(t.forEach(function(e){L.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&L.releaseShaderCache(e)})(e),tt.remove(e)}(t)}function Ct(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),P===!0&&ut.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,nn(e,t,r),e.side=0,e.needsUpdate=!0,nn(e,t,r),e.side=2):nn(e,t,r)}this.xr=z,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=Te.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Te.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(e){e!==void 0&&e!==ue&&(ue=e,this.setSize(ce,le,!1))},this.getSize=function(e){return e.set(ce,le)},this.setSize=function(e,n,r=!0){z.isPresenting?Ca(`WebGLRenderer: Can't change size while VR device is presenting.`):(ce=e,le=n,t.width=Math.floor(e*ue),t.height=Math.floor(n*ue),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ce*ue,le*ue).floor()},this.setDrawingBufferSize=function(e,n,r){ce=e,le=n,ue=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)wa(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){Ca(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(re)},this.getViewport=function(e){return e.copy(pe)},this.setViewport=function(e,t,n,r){e.isVector4?pe.set(e.x,e.y,e.z,e.w):pe.set(e,t,n,r),I.viewport(re.copy(pe).multiplyScalar(Ce()).round())},this.getScissor=function(e){return e.copy(N)},this.setScissor=function(e,t,n,r){e.isVector4?N.set(e.x,e.y,e.z,e.w):N.set(e,t,n,r),I.scissor(ie.copy(N).multiplyScalar(Ce()).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(e){I.setScissorTest(me=e)},this.setOpaqueSort=function(e){de=e},this.setTransparentSort=function(e){fe=e},this.getClearColor=function(e){return e.copy(ft.getClearColor())},this.setClearColor=function(){ft.setClearColor(...arguments)},this.getClearAlpha=function(){return ft.getClearAlpha()},this.setClearAlpha=function(){ft.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=ft.getClearColor(),r=ft.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,F.clearBufferuiv(F.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,F.clearBufferiv(F.COLOR,0,v))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,yt,!1),t.removeEventListener(`webglcontextrestored`,bt,!1),t.removeEventListener(`webglcontextcreationerror`,xt,!1),w!==null&&w.dispose(),ft.dispose(),ct.dispose(),lt.dispose(),nt.dispose(),tt.dispose(),rt.dispose(),ot.dispose(),at.dispose(),gt.dispose(),_t.dispose(),L.dispose(),z.dispose(),z.removeEventListener(`sessionstart`,Tt),z.removeEventListener(`sessionend`,Et),en.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=xe);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=xe),nt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:_o.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=rt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=tt.get(r),b=x.state.lights;if(P===!0&&(_e===!0||e!==ne)){let t=e===ne&&r.id===te;ut.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==ut.numPlanes||v.numIntersection!==ut.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===W(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=tt.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=nn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):nn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(I.useProgram(w.program)&&(k=O=E=!0),r.id!==te&&(te=r.id,O=!0),E||ne!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(F,`projectionMatrix`,e.projectionMatrix),A.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(F,ye.setFromMatrixPosition(e.matrixWorld)),Ee.logarithmicDepthBuffer&&A.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),ne!==e&&(ne=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(F,`sunShadowMap`,b.state.sunShadowMap,nt),b.state.directionalShadowMap.length>0&&A.setValue(F,`directionalShadowMap`,b.state.directionalShadowMap,nt),b.state.spotShadowMap.length>0&&A.setValue(F,`spotShadowMap`,b.state.spotShadowMap,nt),b.state.pointShadowMap.length>0&&A.setValue(F,`pointShadowMap`,b.state.pointShadowMap,nt)),i.isSkinnedMesh){A.setOptional(F,i,`bindMatrix`),A.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(F,`boneTexture`,e.boneTexture,nt))}i.isBatchedMesh&&(A.setOptional(F,i,`batchingTexture`),A.setValue(F,`batchingTexture`,i._matricesTexture,nt),A.setOptional(F,i,`batchingIdTexture`),A.setValue(F,`batchingIdTexture`,i._indirectTexture,nt),A.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(F,`batchingColorTexture`,i._colorsTexture,nt));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&pt.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(T2===null&&(T2=new bd(w2,16,16,vr,ar),T2.name=`DFG_LUT`,T2.minFilter=Sn,T2.magFilter=Sn,T2.wrapS=_n,T2.wrapT=_n,T2.generateMipmaps=!1,T2.needsUpdate=!0),T2)),O){if(A.setValue(F,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&st.refreshFogUniforms(j,a),st.refreshMaterialUniforms(j,r,ue,le,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}Sv.upload(F,rn(v),j,nt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Sv.upload(F,rn(v),j,nt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(F,`center`,i.center),A.setValue(F,`modelViewMatrix`,i.modelViewMatrix),A.setValue(F,`normalMatrix`,i.normalMatrix),A.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];_t.update(n,w),_t.bind(n,w)}}return w}(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=at.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;gt.setup(i,r,s,n,c);let h,g=mt;if(c!==null&&(h=it.get(c),(g=ht).setIndex(h)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*Ce()),g.setMode(F.LINES)):g.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*Ce()),i.isLineSegments?g.setMode(F.LINES):i.isLineLoop?g.setMode(F.LINE_LOOP):g.setMode(F.LINE_STRIP)}else i.isPoints?g.setMode(F.POINTS):i.isSprite&&g.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(Te.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?it.get(c).bytesPerElement:1,o=tt.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=lt.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),_e=this.localClippingEnabled,(P=ut.init(this.clippingPlanes,_e))===!0&&ut.setGlobalState(this.clippingPlanes,t),D!==null&&dt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];Ct(o,n,t,e),r.add(o)}else Ct(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=tt.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Te.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let wt=null;function Tt(){en.stop()}function Et(){en.start()}let en=new r_;function B(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ge:he;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&be.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ve);let i=ot.update(e),a=e.material;a.visible&&b.push(e,i,a,n,be.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ge:he;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=ot.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),be.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),be.copy(e.boundingSphere.center)),be.applyMatrix4(e.matrixWorld).applyMatrix4(ve)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,be.z,s,t)}}else a.visible&&b.push(e,i,a,n,be.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)B(i[e],t,n,r)}function V(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),P===!0&&ut.setGlobalState(T.clippingPlanes,n),r&&I.viewport(re.copy(r)),i.length>0&&U(i,t,n),a.length>0&&U(a,t,n),o.length>0&&U(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function H(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Te.has(`EXT_color_buffer_half_float`)||Te.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new rs(1,1,{generateMipmaps:!0,type:e?ar:Tn,minFilter:wn,samples:Math.max(4,Ee.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_o.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||re;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(oe),(se=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),Se&&ft.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),P===!0&&ut.setGlobalState(T.clippingPlanes,r),U(e,n,r),nt.updateMultisampleRenderTarget(a),nt.updateRenderTargetMipmap(a),Te.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,tn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(nt.updateMultisampleRenderTarget(a),nt.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(oe,se),d!==void 0&&(r.viewport=d),T.toneMapping=u}function U(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&tn(o,t,n,s,l,c)}}function tn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function W(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function nn(e,t,n){t.isScene!==!0&&(t=xe);let r=tt.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=L.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=L.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=rt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,St),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return an(e,s),d}else s.uniforms=L.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=L.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=ut.uniform),an(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=W(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function rn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Sv.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function an(e,t){let n=tt.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function on(e){let t=tt.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ee.textureFormatReadable(e.format),t.__typeReadable=Ee.textureTypeReadable(e.type)),t}en.setAnimationLoop(function(e){wt&&wt(e)}),typeof self<`u`&&en.setContext(self),this.setAnimationLoop=function(e){wt=e,z.setAnimationLoop(e),e===null?en.stop():en.start()},z.addEventListener(`sessionstart`,Tt),z.addEventListener(`sessionend`,Et),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){wa(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=z.enabled===!0&&z.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),z.enabled===!0&&z.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(z.cameraAutoUpdate===!0&&z.updateCamera(t),t=z.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=lt.get(e,C.length),x.init(t),x.state.textureUnits=nt.getTextureUnits(),C.push(x),ve.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ge.setFromArrayCamera(t):he.setFromProjectionMatrix(ve,va,t.reversedDepth),_e=this.localClippingEnabled,P=ut.init(this.clippingPlanes,_e),b=ct.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,z.enabled===!0&&z.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&B(e,t,-1/0,T.sortObjects)}B(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(de,fe),(Se=z.enabled===!1||z.isPresenting===!1||z.hasDepthSensing()===!1)&&ft.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),P===!0&&ut.beginShadows();let i=x.state.shadowsArray;if(dt.render(i,e,t),P===!0&&ut.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)H(n,r,e,i[t]);Se&&ft.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];V(b,e,n,n.viewport)}}else r.length>0&&H(n,r,e,t),Se&&ft.render(e),V(b,e,t)}M!==null&&ee===0&&(nt.updateMultisampleRenderTarget(M),nt.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),gt.resetDefaultState(),te=-1,ne=null,C.pop(),C.length>0?(x=C[C.length-1],nt.setTextureUnits(x.state.textureUnits),P===!0&&ut.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=tt.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),tt.get(e.texture).__webglTexture=t,tt.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=tt.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=tt.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest,I.viewport(re),I.scissor(ie),I.setScissorTest(ae),te=-1;return}if(o.__webglFramebuffer===void 0)nt.setupRenderTarget(e);else if(o.__hasExternalTextures)nt.rebindTextures(e,tt.get(e.texture).__webglTexture,tt.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&tt.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);nt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=tt.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&nt.useMultisampledRTT(e)===!1?tt.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest}else re.copy(pe).multiplyScalar(ue).round(),ie.copy(N).multiplyScalar(ue).round(),ae=me;if(n!==0&&(r=O),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(re),I.scissor(ie),I.setScissorTest(ae),i){let r=tt.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=tt.get(e.textures[r]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=tt.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}te=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){wa(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=tt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=on(o);if(u.__formatReadable===!1){wa(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){wa(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,R.convert(c),R.convert(l),a)}finally{I.bindFramebuffer(F.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=tt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let f=on(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,R.convert(u),R.convert(d),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),I.bindFramebuffer(F.READ_FRAMEBUFFER,o);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(p),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;nt.setTexture2D(e,0),I.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=R.convert(t.format),_=R.convert(t.type),v;t.isData3DTexture?(nt.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(nt.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(nt.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=tt.get(e),r=tt.get(t),h=tt.get(n.__renderTarget),g=tt.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,tt.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,tt.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||tt.has(e)){let n=tt.get(e),r=tt.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,k),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){tt.get(e).__webglFramebuffer===void 0&&nt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?nt.setTextureCube(e,0):e.isData3DTexture?nt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?nt.setTexture2DArray(e,0):nt.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,I.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return va}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=_o._getDrawingBufferColorSpace(e),t.unpackColorSpace=_o._getUnpackColorSpace()}},e4=new K;function t4(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;e4.copy(t),e4[r]=0,e4.normalize();let l=.5*o/(o+s),u=1-e4.angleTo(e)/c;return Math.sign(e4[n])===1?u*l:s/(o+s)+l+l*(1-u)}var n4=class e extends hf{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new K,c=new K,l=new K(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new K,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=t4(m,c,`z`,`y`,i,n),f[a+1]=1-t4(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-t4(m,c,`z`,`y`,i,n),f[a+1]=1-t4(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-t4(m,c,`x`,`z`,i,e),f[a+1]=t4(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-t4(m,c,`x`,`z`,i,e),f[a+1]=1-t4(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-t4(m,c,`x`,`y`,i,e),f[a+1]=1-t4(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=t4(m,c,`x`,`y`,i,e),f[a+1]=1-t4(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};_o.enabled=!1;var r4=e=>{let[t,n,r]=wt(e);return new K(t/255,n/255,r/255)},i4={uT:{value:0},uSun:{value:new K(-.46,.74,.5).normalize()},uShade:{value:new K(.62,.68,.86)},uGlow:{value:new K(1,.98,.92)},uFog:{value:new ts(.6,.85,.95,0)},uFogR:{value:new G(1e5,2e5)},uPx:{value:.001},uInk:{value:r4(z)}},a4={uFogOn:{value:1}},o4=`
attribute vec3 color; attribute vec4 fx; varying vec3 vC,vN,vV; varying vec2 vU; varying vec4 vF; varying float vD; uniform float uT,uPx,uOut;
#ifdef TINT
attribute vec4 tint; varying float vA;
#endif
void main(){
  vec4 w=vec4(position,1.); vec3 n=normal;
  #ifdef USE_INSTANCING
  w=instanceMatrix*w; n=mat3(instanceMatrix)*n;
  #endif
  w=modelMatrix*w; n=normalize(mat3(modelMatrix)*n+1e-5); w.x+=sin(uT*1.7+w.x*.03+w.z*.021)*fx.z; w.y+=sin(uT*2.1+w.z*.02)*fx.z*.3; vC=color; vU=uv; vF=fx; vN=n;
  #ifdef TINT
  vC*=tint.rgb; vA=tint.a;
  #endif
  vec4 v=viewMatrix*w; 
  #ifdef OUTLINE
  w.xyz+=n*uOut*(-v.z)*uPx; v=viewMatrix*w; 
  #endif
  vV=cameraPosition-w.xyz; vD=-v.z; gl_Position=projectionMatrix*v;
}`,s4=`
varying vec3 vC,vN,vV; varying vec2 vU; varying vec4 vF; varying float vD; uniform vec3 uSun,uShade,uGlow,uInk; uniform vec4 uFog; uniform vec2 uFogR; uniform float uFlash,uAlpha,uFogOn; uniform sampler2D map;
#ifdef TINT
varying float vA;
#endif
void main(){
  float a=uAlpha;
  #ifdef TINT
  a*=vA;
  #endif
  #ifdef OUTLINE
  vec3 c=uInk;
  #else
  vec3 b=vC; if(vF.y>0.){ vec4 t=texture2D(map,vU); 
    #ifdef DECAL
    a*=t.a; if(a<.02) discard; b*=t.rgb/max(t.a,.01);
    #else
    b*=mix(vec3(1.),t.rgb,vF.y);
    #endif
  }
  vec3 N=normalize(vN),V=normalize(vV); float d=dot(N,uSun),s=smoothstep(-.08,.16,d); vec3 c=b*mix(uShade,uGlow,s); c+=b*.13*smoothstep(.62,.72,d);
  float rim=pow(1.-max(0.,dot(N,V)),3.); c+=rim*(.1+.2*s)*mix(vec3(1.),b,.4);
  float sp=dot(N,normalize(uSun+V)); c+=vF.w*(smoothstep(.965,.98,sp)*.75+smoothstep(.8,.97,sp)*.13); c=mix(c,b*(1.+vF.x*.12),clamp(vF.x,0.,1.));
  c=mix(c,vec3(1.),uFlash);
  #endif
  c=mix(c,uFog.rgb,uFogOn*uFog.a*smoothstep(uFogR.x,uFogR.y,vD)); gl_FragColor=vec4(c,a);
}`,c4=new bd(new Uint8Array([255,255,255,255]),1,1);c4.needsUpdate=!0;function l4(e={}){let t={};return e.outline&&(t.OUTLINE=``),e.tint&&(t.TINT=``),e.decal&&(t.DECAL=``),new ih({defines:t,uniforms:{...i4,uOut:{value:e.outline??0},uFlash:{value:0},uAlpha:{value:1},map:{value:e.map??c4},uFogOn:e.fog===!1?{value:0}:a4.uFogOn},vertexShader:o4,fragmentShader:s4,side:e.outline?1:e.side??0,transparent:!!(e.alpha||e.decal),depthWrite:!e.decal})}var u4=l4(),d4=l4({outline:1.5});function f4(e,t=u4,n=d4){let r=new vd(e,t);if(n){let t=new vd(e,n);t.renderOrder=-1,r.add(t)}return r}var p4=new Map,m4=(e,t)=>{let n=p4.get(e);return n||p4.set(e,n=t()),n},J=(e=14)=>m4(`b`+e,()=>new Sm(1,e,Math.max(6,e*.7|0))),Y=(e,t,n,r=Math.min(e,t,n)*.18)=>m4(`x${e},${t},${n},${r}`,()=>r<3.6?function(e,t,n,r){let i=[],a=[],o=[],s=[],c=[e/2,t/2,n/2],l=new Map,u=(e,t)=>{let n=e.join()+t,s=l.get(n);if(s===void 0){s=i.length/3,l.set(n,s);for(let n=0;n<3;n++)i.push(e[n]*(c[n]-(n===t?0:r))),a.push(n===t?e[n]*.92:e[n]*.28);o.push(e[(t+1)%3]*.5+.5,e[(t+2)%3]*.5+.5)}return s},d=(e,t,n)=>{let r=e=>[i[e*3],i[e*3+1],i[e*3+2]],a=r(e),o=r(t),c=r(n),l=[0,1,2].map(e=>o[e]-a[e]),u=[0,1,2].map(e=>c[e]-a[e]),d=[l[1]*u[2]-l[2]*u[1],l[2]*u[0]-l[0]*u[2],l[0]*u[1]-l[1]*u[0]];d[0]*(a[0]+o[0]+c[0])+d[1]*(a[1]+o[1]+c[1])+d[2]*(a[2]+o[2]+c[2])>0?s.push(e,t,n):s.push(e,n,t)},f=[-1,1];for(let e=0;e<3;e++){let t=(e+1)%3,n=(e+2)%3,r=(r,i,a)=>{let o=[0,0,0];return o[e]=r,o[t]=i,o[n]=a,o};for(let t of f){let n=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([n,i])=>u(r(t,n,i),e));d(n[0],n[1],n[2]),d(n[0],n[2],n[3])}for(let n of f)for(let i of f){let a=u(r(n,i,-1),e),o=u(r(n,i,1),e),s=u(r(n,i,-1),t),c=u(r(n,i,1),t);d(a,o,c),d(a,c,s)}}for(let e of f)for(let t of f)for(let n of f)d(u([e,t,n],0),u([e,t,n],1),u([e,t,n],2));let p=new hu;return p.setAttribute(`position`,new Tl(new Float32Array(i),3)),p.setAttribute(`normal`,new Tl(new Float32Array(a),3)),p.setAttribute(`uv`,new Tl(new Float32Array(o),2)),p.setIndex(s),p}(e,t,n,Math.max(.05,Math.min(r*.7,e/2-.01,t/2-.01,n/2-.01))):new n4(e,t,n,2,Math.min(r,e/2-.01,t/2-.01,n/2-.01))),X=(e,t,n,r=14)=>m4(`c${e},${t},${n},${r}`,()=>{let i=Math.min(1.6,n*.2,Math.max(e,t)*.3);return new bm([[0,-n/2],[Math.max(.01,t-i),-n/2],[t,-n/2+i],[e,n/2-i],[Math.max(.01,e-i),n/2],[0,n/2]].map(e=>new G(Math.max(0,e[0]),e[1])),r)}),h4=(e,t,n=5)=>m4(`o${e},${t},${n}`,()=>new gf(e,e,t,n,1,!0)),g4=(e,t,n=10)=>m4(`k${e},${t},${n}`,()=>new _f(e,t,n,3)),_4=(e,t,n=20,r=Math.PI*2)=>m4(`t${e},${t},${n},${r}`,()=>new Cm(e,t,7,n,r)),v4=(e,t=18)=>m4(`l`+e.join()+t,()=>new bm(Array.from({length:e.length/2},(t,n)=>new G(e[n*2],e[n*2+1])),t));function y4(e,t,n=t*.22){return m4(`s`+e.join()+t+n,()=>{let r=new mp;for(let t=0;t<e.length;t+=2)t?r.lineTo(e[t],e[t+1]):r.moveTo(e[0],e[1]);r.closePath();let i=new vm(r,{depth:Math.max(.01,t-n*2),bevelEnabled:n>0,bevelSize:n,bevelThickness:n,bevelSegments:2,curveSegments:6});return i.translate(0,0,-(t-n*2)/2),i})}var b4=new os,x4=new po,S4=new lo,C4=new gs,w4=new K,T4=new K,E4=class{pos=[];nor=[];col=[];fx=[];uv=[];idx=[];base=new os;at(e,t=[0,0,0],n=1){return this.base.compose(w4.set(...e),S4.setFromEuler(C4.set(...t)),typeof n==`number`?T4.set(n,n,n):T4.set(...n)),this}home(){return this.base.identity(),this}add(e,t,n={}){let r=n.s??1;b4.compose(w4.set(...n.p??[0,0,0]),S4.setFromEuler(C4.set(...n.r??[0,0,0])),typeof r==`number`?T4.set(r,r,r):T4.set(...r)).premultiply(this.base),x4.getNormalMatrix(b4);let i=b4.determinant()<0,a=e.getAttribute(`position`),o=e.getAttribute(`normal`),s=e.getAttribute(`uv`),[c,l,u]=wt(t),d=n.to?wt(n.to):null,f=this.pos.length/3;e.boundingBox||e.computeBoundingBox();let p=e.boundingBox,m=Math.max(.001,p.max.y-p.min.y);for(let e=0;e<a.count;e++){let t=d?(a.getY(e)-p.min.y)/m:0;if(w4.fromBufferAttribute(a,e).applyMatrix4(b4),T4.fromBufferAttribute(o,e).applyMatrix3(x4).normalize(),this.pos.push(w4.x,w4.y,w4.z),this.nor.push(T4.x,T4.y,T4.z),this.col.push((d?c+(d[0]-c)*t:c)/255,(d?l+(d[1]-l)*t:l)/255,(d?u+(d[2]-u)*t:u)/255),this.fx.push(n.em??0,n.map??0,n.sway??0,n.gl??.25),n.uv===`keep`)this.uv.push(s?s.getX(e):0,s?s.getY(e):0);else{let e=n.uv??26,t=Math.abs(T4.y),r=Math.abs(T4.z);this.uv.push(w4.x/e,(t>r?w4.z:w4.y)/e)}}let h=e.index?e.index.count:a.count;for(let t=0;t<h;t+=3){let n=[0,1,2].map(n=>f+(e.index?e.index.getX(t+n):t+n));i&&n.reverse(),this.idx.push(...n)}return this}pair(e,t,n={}){this.add(e,t,n);let r=n.p??[0,0,0],i=n.r??[0,0,0],a=this.base.clone();return this.base.multiply(new os().makeScale(-1,1,1)),this.add(e,t,{...n,p:r,r:i}),this.base.copy(a),this}geo(){let e=new hu,t=(t,n,r)=>e.setAttribute(t,new Tl(new Float32Array(n),r));return t(`position`,this.pos,3),t(`normal`,this.nor,3),t(`color`,this.col,3),t(`fx`,this.fx,4),t(`uv`,this.uv,2),e.setIndex(this.pos.length>196605?new Tl(new Uint32Array(this.idx),1):new Tl(new Uint16Array(this.idx),1)),e.computeBoundingSphere(),e}},e3=class{max;m=new Map;constructor(e){this.max=e}get(e,t){let n=this.m.get(e);if(n)return this.m.delete(e),this.m.set(e,n),n;if(n=t(),this.m.set(e,n),this.m.size>this.max){let[e,t]=this.m.entries().next().value;this.m.delete(e),t.dispose()}return n}};function t3(e,t,n,r=!1){let i=document.createElement(`canvas`);i.width=e,i.height=t,n(i.getContext(`2d`));let a=new df(i);return a.premultiplyAlpha=!0,a.anisotropy=4,r&&(a.wrapS=a.wrapT=gn),a.generateMipmaps=!0,a.minFilter=wn,a}var n3=null,r3=!1,i3=1,a3={lock:!1,get k(){return i3},set k(e){i3=Math.max(.5,Math.min(1,e))}},o3=16,s3=0,c3=1,l3=!1;function u3(e,t){if(!n3||r3)return;let n=Math.min(P.dpr,2)*i3,r=Math.round(P.w),i=Math.round(P.h),a=n3.getSize(new G);(a.x!==r||a.y!==i||Math.abs(n3.getPixelRatio()-n)>.01)&&(n3.setPixelRatio(n),n3.setSize(r,i,!1)),Math.abs(t.aspect-r/i)>1e-4&&(t.aspect=r/i),t.updateProjectionMatrix(),t.updateMatrixWorld(),i4.uPx.value=2*Math.tan(t.fov*Math.PI/360)/i,n3.render(e,t)}var d3=new K;function f3(e,t,n,r){return d3.set(t,n,r).project(e),d3.z>1?{x:-999,y:-999}:{x:(d3.x*.5+.5)*P.w,y:(.5-d3.y*.5)*P.h}}var p3=new Eg,m3=new G,h3=Math.PI/2,g3=Math.PI,_3=`#c98a4e`,v3=`#9a6234`,y3=`#fbf3e2`,b3=`#d9b27a`;function x3(e,t,n){let r=n.accent;switch(t){case`umbrella`:e.add(X(1.8,1.8,58,8),y3,{p:[0,29,0]});for(let t=0;t<8;t++){let n=t/8*g3*2;e.add(y4([-14.5,0,14.5,0,0,33],2.5,.8),t%2?y3:r,{p:[Math.sin(n)*34,44,Math.cos(n)*34],r:[-1.2,n,0],sway:.5})}e.add(J(8),r,{p:[0,60,0],s:4});break;case`cooler`:e.add(Y(36,20,24,4),r,{p:[0,10,0]}),e.add(Y(38,7,26,3),y3,{p:[0,23,0]}),e.add(_4(12,1.8,12,g3),y3,{p:[0,22,0]});for(let t of[-9,2,11])e.add(X(2.6,3.2,14,8),[`#25c5ff`,`#7bd137`,`#ffcf1f`][Math.abs(t)%3],{p:[t,31,-2],gl:1});break;case`lantern`:e.add(X(2,2.6,50,8),v3,{p:[0,25,0]}),e.add(Y(28,3.5,3.5,1),v3,{p:[10,50,0]}),e.add(v4([0,-14,8,-14,14,-5,14,5,8,14,0,14],14),`#ff6a4a`,{p:[20,33,0],em:.75,sway:.8});for(let t of[20,46])e.add(X(7,7,4,12),z,{p:[20,t,0],sway:.8});break;case`stall`:e.add(Y(38,20,24,3),_3,{p:[0,10,0]});for(let t of[-17,17])e.add(X(1.6,1.6,28,6),v3,{p:[t,32,10]});for(let t=0;t<5;t++)e.add(Y(8.8,3,32,1.2),t%2?y3:r,{p:[-17.5+t*8.8,46,2],r:[.3,0,0]});e.add(X(8,6,6,12),y3,{p:[-6,23,2]}),e.add(J(10),`#ffd98a`,{p:[-6,26,2],s:[7,3,7],em:.4});break;case`pipe`:e.add(X(8,8,32,14),`#8fa6b8`,{p:[0,16,0],gl:.8}),e.add(_4(12,8,14,h3),`#8fa6b8`,{p:[12,31,0],r:[0,0,h3],gl:.8}),e.add(X(8,8,10,14),`#8fa6b8`,{p:[17,43,0],r:[0,0,h3],gl:.8});for(let t of[[0,4,0],[0,28,0]])e.add(_4(9,2.4,16),r,{p:t,r:[h3,0,0]});e.add(J(10),`#25c5ff`,{p:[25,42,0],s:[4,6,6],gl:1});break;case`barrel`:e.add(v4([0,0,13,0,17,10,17,22,13,32,0,32],16),r);for(let t of[7,25])e.add(_4(16.2,1.6,18),`#5d7386`,{p:[0,t,0],r:[h3,0,0]});e.add(X(11,11,2,16),`#25c5ff`,{p:[0,32.5,0],gl:1});break;case`plant`:e.add(v4([0,0,11,0,15,18,17,18,17,23,0,23],14),`#d9824f`);for(let t=0;t<9;t++){let n=t*2.4,r=.45+t%3*.28;e.add(J(10),[`#4fae5c`,`#6cc96a`,`#3b8f55`][t%3],{p:[Math.sin(n)*12*r*1.5,36+(2-t%3)*7,Math.cos(n)*12*r*1.5],s:[6,17,3],r:[Math.cos(n)*r*1.3,n,-Math.sin(n)*r*1.3],sway:.7})}e.add(J(10),r,{p:[0,58,0],s:6,sway:.8});break;case`frog`:e.add(J(14),`#7bd137`,{p:[0,14,0],s:[18,14,16]}),e.pair(J(12),`#7bd137`,{p:[9,28,6],s:6.5}),e.pair(J(10),`#ffffff`,{p:[9,29,10],s:4.5}),e.pair(J(8),z,{p:[9,29,13.5],s:2.2}),e.add(_4(9,1.3,14,g3),z,{p:[0,15,14.5],r:[0,0,g3]}),e.pair(J(10),`#5fb02a`,{p:[15,5,8],s:[6,5,9]});break;case`crate`:e.add(Y(32,30,32,2.5),_3,{p:[0,15,0]});for(let t of[3,27])for(let[n,r,i]of[[0,16.5,0],[16.5,0,h3],[-16.5,0,h3],[0,-16.5,0]])e.add(Y(35,6,3,1),v3,{p:[n,t,r],r:[0,i,0]});e.add(Y(36,5,3,1),v3,{p:[0,15,16.5],r:[0,0,.7]}),e.add(Y(20,18,20,2),B(_3,.15),{p:[4,39,-2],r:[0,.5,0]});break;case`buoy`:e.add(X(19,17,9,16),r,{p:[0,5,0]}),e.add(g4(13,34,14),y3,{p:[0,25,0]}),e.add(X(8.5,10.5,8,14),r,{p:[0,22,0]}),e.add(J(10),`#ffcf1f`,{p:[0,45,0],s:5,em:.8});break;case`bulb`:for(let t of[-20,20])e.add(X(2.2,2.2,26,8),`#7a8da0`,{p:[t,13,0]});e.add(Y(58,34,7,4),r,{p:[0,38,0]}),e.add(y4([-9,-9,9,-9,14,5,0,15,-14,5],5,1),y3,{p:[0,37,4],em:.3});for(let t=0;t<7;t++)for(let n of[23,53])e.add(J(8),`#fff0a0`,{p:[-26+t*8.7,n,4],s:2.6,em:1});break;case`popcorn`:for(let t=0;t<8;t++){let n=t/8*g3*2;e.add(Y(10,30,3,1),t%2?y3:`#ff5a4e`,{p:[Math.sin(n)*12,15,Math.cos(n)*12],r:[-.12*Math.cos(n)*-1,n,0]})}for(let t=0;t<9;t++)e.add(J(8),t%3?`#fff3c4`:`#ffe28a`,{p:[Math.sin(t*2.4)*8*Math.sqrt(t/9)*1.5,33+t%3*2.5,Math.cos(t*2.4)*8*Math.sqrt(t/9)*1.5],s:6})}}function S3(e,t,n,r,i,a,o,s={}){let c=s.wall??[`#fdf4e3`,`#fbe9cf`,`#fff8ec`,`#f6e3cc`][o%4],l=s.roof??[`#d9704a`,`#e07f52`,`#cf6440`][o%3],u=s.trim??[`#4d8fae`,`#3f7f9e`,`#4fa39a`][o%3],d=s.night?`#ffd98a`:`#6fb2cf`,f=s.night?.9:0;if(e.at(t,[0,n,0]),e.add(Y(r,i,a,3),en(c,.14),{p:[0,i/2,0],to:c}),s.flat)e.add(Y(r+10,8,a+10,3),B(c,.3),{p:[0,i+2,0]}),e.add(Y(12,22,12,2),c,{p:[-r*.28,i+14,-a*.2]}),e.add(Y(16,5,16,2),l,{p:[-r*.28,i+26,-a*.2]});else{let t=a*.36,n=Math.hypot(a/2+9,t);e.add(y4([-a/2,0,a/2,0,0,t-3],r-2,.5),c,{p:[0,i-1,0],r:[0,h3,0]});for(let o of[1,-1]){e.add(Y(r+14,6,n,2),l,{p:[0,i+t/2+1,o*(a/4+4.5)],r:[o*Math.atan2(t,a/2+9),0,0]});for(let s=0;s<Math.round(r/15);s++)e.add(h4(3.2,n),B(l,s%2?.1:.2),{p:[-r/2+7+s*15-3,i+t/2+4,o*(a/4+4.5)],r:[h3+o*Math.atan2(t,a/2+9),0,0]})}e.add(X(4.5,4.5,r+15,8),en(l,.1),{p:[0,i+t+3,0],r:[0,0,h3]})}let p=Math.max(1,Math.round(r/52)),m=Math.max(1,Math.round((i-62)/62));for(let t=0;t<m;t++)for(let n=0;n<p;n++){let l=(n-(p-1)/2)*(r/p),m=92+t*60;if(!(m+20>i)){e.add(Y(27,36,4,2),B(c,.5),{p:[l,m,a/2]}),e.add(Y(20,29,4,1.5),V(o+n,t)>.3||!s.night?d:`#41527a`,{p:[l,m,a/2+1.5],em:f,gl:1}),e.add(Y(2,29,4,.8),`#ffffff`,{p:[l,m,a/2+2.5]});for(let t of[-1,1])e.add(Y(10,34,3.5,1.5),u,{p:[l+t*18,m,a/2+2]});e.add(Y(34,5,9,2),B(c,.3),{p:[l,m-20,a/2+3]})}}if(s.ends)for(let t=0;t<m+1;t++)for(let n of a>100?[-.24,.24]:[0]){let o=34+t*60;if(o+22>i)continue;let l=s.ends*r/2;e.add(Y(4,36,27,2),B(c,.5),{p:[l,o,n*a]}),e.add(Y(4,29,20,1.5),d,{p:[l+s.ends*1.5,o,n*a],em:f,gl:1}),e.add(Y(4,29,2,.8),`#ffffff`,{p:[l+s.ends*2.5,o,n*a]}),e.add(Y(4,2,20,.8),`#ffffff`,{p:[l+s.ends*2.5,o+3,n*a]}),e.add(Y(9,5,34,2),B(c,.3),{p:[l+s.ends*3,o-20,n*a]})}if(s.shop){e.add(Y(r*.62,44,4,2),d,{p:[-r*.1,26,a/2],em:f*.8,gl:1});let t=Math.max(4,Math.round(r/15));for(let n=0;n<t;n++)e.add(Y(r/t-.3,4,30,1.5),n%2?`#ffffff`:[`#ff6a5c`,`#2bb8b0`,`#ffb52e`][o%3],{p:[-r/2+(n+.5)*r/t,58,a/2+13],r:[.42,0,0],sway:.15});e.add(Y(20,18,16,2),_3,{p:[r*.36,9,a/2+16]})}else if(e.add(Y(26,48,5,10),u,{p:[r*.16,24,a/2]}),e.add(J(8),`#ffcf1f`,{p:[r*.16+8,24,a/2+3.5],s:1.8}),e.add(Y(34,5,12,1.5),B(c,.3),{p:[r*.16,1.5,a/2+5]}),i>130&&o%2){e.add(Y(r*.7,5,26,2),B(c,.3),{p:[0,68,a/2+12]});for(let t=0;t<=8;t++)e.add(h4(1.1,18,4),u,{p:[-r*.33+t*r*.0825,79,a/2+23]});e.add(Y(r*.7,3,3,1),u,{p:[0,89,a/2+23]})}e.home()}function C3(e,t,n=1){e.at(t,[0,t[0],0],n);for(let t=0;t<6;t++)e.add(X(5.5-t*.4,6.3-t*.4,19,8),t%2?`#b98352`:`#a87345`,{p:[t*t*.9,9+t*18,0],r:[0,0,-.09*t*.8]});for(let t=0;t<8;t++){let n=t/8*g3*2;e.add(y4([0,-3,22,5,52,-9,24,-6],5,1.5),t%2?`#4fae5c`:`#67c46a`,{p:[27,112,0],r:[0,n,.12],sway:.9})}e.add(J(8),`#8a5a35`,{p:[27,106,6],s:5}),e.home()}function w3(e,t,n=1){e.at(t,[0,0,0],n),e.add(X(11,12,52,12),_3,{p:[0,26,0],to:B(_3,.12)}),e.add(X(12.5,12.5,5,12),B(_3,.22),{p:[0,52,0]});for(let t of[30,35,40])e.add(_4(12.5,2.6,16),b3,{p:[0,t,0],r:[h3,0,0]});e.home()}function T3(e,t,n,r=14){for(let i=0;i<7;i++){let a=e=>[t[0]+(n[0]-t[0])*e,t[1]+(n[1]-t[1])*e-Math.sin(e*g3)*r,t[2]+(n[2]-t[2])*e],o=a(i/7),s=a((i+1)/7),c=[s[0]-o[0],s[1]-o[1],s[2]-o[2]],l=Math.hypot(c[0],c[1],c[2]);e.add(h4(1,1,6),b3,{p:[(o[0]+s[0])/2,(o[1]+s[1])/2,(o[2]+s[2])/2],r:[0,-Math.atan2(c[2],c[0]),Math.atan2(c[1],Math.hypot(c[0],c[2]))-h3],s:[2.3,l*1.06,2.3]})}}var E3=(e,t,n,r,i,a)=>{e.add(y4([-t/2,-n*.32,-t*.46,-n/2,t*.18,-n/2,t*.5,0,t*.18,n/2,-t*.46,n/2,-t/2,n*.32],r,r*.28),i,{p:[0,r*.4,0],r:[h3,0,0]}),e.add(y4([-t*.44,-n*.36,t*.16,-n*.38,t*.42,0,t*.16,n*.38,-t*.44,n*.36],3,.5),a,{p:[0,r*.92,0],r:[h3,0,0]})};function e6(e,t){if(t===`sail`)E3(e,118,38,22,`#ffffff`,_3),e.add(Y(106,4,39,1.5),`#e2584a`,{p:[-6,3,0]}),e.add(Y(34,13,22,4),y3,{p:[-12,26,0]}),e.add(Y(14,6,23,1.5),`#6fb2cf`,{p:[-12,27,0],gl:1}),e.add(X(1.6,2.2,150,8),v3,{p:[8,92,0]}),e.add(X(1.5,1.5,62,6),v3,{p:[-22,38,0],r:[0,0,h3]}),e.add(y4([0,0,-52,0,0,116],2,.3),`#fffaf0`,{p:[5,42,0],sway:.4}),e.add(y4([0,0,40,-10,0,98],2,.3),`#f1e6d0`,{p:[11,38,0],sway:.4}),e.add(y4([0,0,18,6,0,12],1.5,.2),`#ff5a4e`,{p:[8,155,0],sway:1.5});else if(t===`motor`)E3(e,104,40,22,`#4b93cf`,`#e8d3b4`),e.add(Y(94,5,41,2),`#ffffff`,{p:[-4,15,0]}),e.add(Y(38,26,28,5),`#ffffff`,{p:[-6,33,0]}),e.add(Y(41,11,20,3),`#6fb2cf`,{p:[-5,36,0],gl:1}),e.add(Y(20,11,30,3),`#6fb2cf`,{p:[-6,36,0],gl:1}),e.add(Y(46,5,34,2),`#e2584a`,{p:[-6,48,0]}),e.add(Y(10,18,10,3),z,{p:[-54,16,0]});else{E3(e,88,34,18,`#e9ddc6`,`#8d5b33`),e.add(_4(4,1.5,10),z,{p:[30,17,0]});for(let t of[-20,6])e.add(Y(9,3,32,1),_3,{p:[t,20,0]});e.pair(X(1.3,1.3,70,6),_3,{p:[0,22,15],r:[0,.25,h3]})}}var t6=`attribute vec2 kind; varying vec3 vW,vN; varying vec2 vK; varying float vD; void main(){ vW=position; vN=normal; vK=kind; vec4 v=viewMatrix*vec4(position,1.); vD=-v.z; gl_Position=projectionMatrix*v; }`,n6=`precision highp float; precision highp int; varying vec3 vW,vN; varying vec2 vK; varying float vD;
uniform vec2 uWorld,uTiles; uniform float uT,uPulse,uNight; uniform int uPat; uniform vec3 cA,cB,fA,fB,fH,fV,fF,fX,uSun,uShade; uniform sampler2D tPaint,tHeight; uniform highp usampler2D tTile;
float h1(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float ns(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }
uint tl(vec2 w){ ivec2 t=ivec2(floor(w/48.)); if(t.x<0||t.y<0||t.x>=int(uTiles.x)||t.y>=int(uTiles.y)) return 1u; return texelFetch(tTile,t,0).r; }
vec3 pt(vec2 w){ return texture2D(tPaint,w/uWorld).rgb; }
float ptn(vec2 w,int k){
  vec2 q=w/48.; if(k==0){ vec2 f=abs(fract(q*.5)-.5); float l=1.-smoothstep(.0,.022,min(.5-f.x,.5-f.y)); return mod(floor(q.x*.5)+floor(q.y*.5),2.)*.55-l*.6; }
  if(k==1){ float r=floor(q.y*3.); float off=h1(vec2(r,3.))*4.; float l=1.-smoothstep(.0,.08,min(fract(q.y*3.),1.-fract(q.y*3.))); float j=1.-smoothstep(0.,.014,abs(fract((q.x+off)*.34)-.5)); return h1(vec2(floor((q.x+off)*.34),r))*.7-max(l,j)*.8; }
  if(k==2){ vec2 a=mod(q,vec2(1.,1.732))-vec2(.5,.866),b=mod(q-vec2(.5,.866),vec2(1.,1.732))-vec2(.5,.866); vec2 g=dot(a,a)<dot(b,b)?a:b; vec2 id=q-g; g=abs(g); float e=.5-max(dot(g,vec2(.5,.866)),g.x); return h1(floor(id*2.+.5))*.55-(1.-smoothstep(.0,.035,e))*.7; }
  if(k==3){ float d=length(mod(q,4.)-2.); return (.5+.5*sin(d*9.))*.45+ns(q*3.)*.3; }
  if(k==4){ vec2 f=fract(q*.5); float s=step(.5,fract((f.x+f.y)*3.)); float b=step(max(abs(f.x-.5),abs(f.y-.5)),.44); return mod(floor(q.x*.5)+floor(q.y*.5),2.)>.5?s*b*.32:.12-(1.-b)*.5; }
  float v=0.; for(int i=0;i<2;i++){ vec2 g=q*(1.7+float(i)*1.6),c=floor(g); vec2 r=vec2(h1(c),h1(c+7.)); v+=smoothstep(.2,.14,length(fract(g)-.25-r*.5))*(h1(c+3.)-.35); } return v*.9; }
float lit(vec3 p){ float s=0.; vec2 d=-uSun.xz/uSun.y*-1.; for(int i=1;i<=SHADOW_STEPS;i++){ float h=float(i)*SHADOW_SIZE; vec2 q=p.xz+d*h; float t=texture2D(tHeight,q/uWorld).r*64.-8.; s=max(s,smoothstep(1.,7.,t-(p.y+h))); } return 1.-s; }
void main(){
  bool side=vK.x>.5; vec2 w=vW.xz-vN.xz*(side?5.:2.); uint t=tl(w); vec2 f=fract(w/48.)*48.; vec3 N=normalize(vN),V=normalize(cameraPosition-vW); vec3 c; float wet=0.; vec3 n=N;
  bool pad=t==7u||t==8u;
  float p=ptn(w,uPat); c=mix(fA,fB,clamp(.5+p,0.,1.4)); if(t==3u) c=mix(fH,fA,clamp(.18-p*.3,0.,.5)); c*=.98+.04*h1(floor(w*1.5));
  if(t==6u){ float st=step(.5,fract((w.x+w.y+uT*10.)/34.)); c=mix(c,fX,.16+.12*st); }
  if(t==4u&&!side){ float a=fract((vW.y*1.6-abs(f.y-24.)*.35)/13.); c=mix(c,fX,smoothstep(.0,.08,a)*smoothstep(.42,.34,a)*.55); }
  if(side){ float r=floor(vW.y/8.); vec2 q=vec2(dot(w,vec2(abs(N.z),abs(N.x)))/22.+mod(r,2.)*.5,vW.y/8.); float l=1.-smoothstep(0.,.09,min(min(fract(q.y),1.-fract(q.y)),min(fract(q.x),1.-fract(q.x))*2.6)); vec3 q0=t==3u||t==4u?fH*.82:mix(fA,fF,.45); c=q0*(.92+.12*h1(floor(q)))*(1.-l*.2); c*=mix(.55,1.,smoothstep(-34.,-6.,vW.y)); }
  if(pad){ vec3 q=t==7u?cA:cB; float g=step(.5,fract((w.x-w.y*(t==7u?1.:-1.))/28.)); c=mix(q,mix(q,vec3(1),.35),g*.5)*(.93+.07*sin(uT*3.)); }
  else {
    vec2 j=(vec2(ns(w*.075),ns(w*.075+31.))-.5)*7.; vec2 q=w+j; float e=5.; vec3 s0=pt(q),sx=pt(q+vec2(e,0.)),sX=pt(q-vec2(e,0.)),sy=pt(q+vec2(0.,e)),sY=pt(q-vec2(0.,e)); vec3 m=(s0*2.+sx+sX+sy+sY)/6.; float H=max(m.r,m.g); float k=smoothstep(.43,.5,H);
    // paint runs over ledges and drips down their faces
    if(side){ float u=dot(w,vec2(abs(N.z),abs(N.x))),len=6.+20.*ns(vec2(u*.11,3.))+6.*ns(vec2(u*.3,9.)); k*=1.-smoothstep(len-1.5,len,vK.y); }
    if(k>0.){ vec3 q3=m.r>m.g?cA:cB; float bnd=smoothstep(.0,.16,abs(m.r-m.g)); vec2 g=vec2(max(sx.r,sx.g)-max(sX.r,sX.g),max(sy.r,sy.g)-max(sY.r,sY.g)); vec2 n2=vec2(ns(w*.05+vec2(1.3,uT*.15)),ns(w*.05+vec2(9.,-uT*.15)))-.5;
      if(!side) n=normalize(N+vec3(-g.x*1.9-n2.x*.34,0.,-g.y*1.9-n2.y*.34)); vec3 pc=q3; pc=mix(pc*.78,pc,smoothstep(.5,.64,H)); pc=mix(pc*.72,pc,bnd); float gl=smoothstep(.75,.79,ns(w*.028+7.)*.7+ns(w*.06+uT*.05)*.38); pc=mix(pc,mix(q3,vec3(1),.5),gl*.3*bnd); pc=mix(pc,vec3(1),m.b*.4); pc+=uPulse*.07*sin(uT*8.+w.x*.02); if(t==6u) pc=mix(pc,pc*1.14,step(.5,fract((w.x+w.y+uT*10.)/34.))*.6); c=mix(c,pc,k); wet=k*smoothstep(.45,.6,H); }
    else if(H>.2&&!side) c*=1.-.14*smoothstep(.2,.43,H);
  }
  if(vK.x<-.5) c=mix(c,vec3(1),.35*(1.-wet)+.12);
  float d=dot(n,uSun),sh=smoothstep(.0,.55,d)*(side?1.:lit(vW)); c*=mix(uShade,vec3(1.02),sh); 
  #ifndef LOWQ
  float ao=0.; for(int i=0;i<4;i++){ vec2 o=vec2(i<2?11.:-11.,(i==0||i==2)?11.:-11.); ao+=smoothstep(2.,20.,texture2D(tHeight,(vW.xz+o)/uWorld).r*64.-8.-vW.y); } if(!side) c*=1.-ao*.085;
  #endif
  vec3 h=normalize(uSun+V); c+=wet*(.25+.75*sh)*(smoothstep(.975,.988,dot(n,h))*.8+pow(max(0.,dot(n,h)),18.)*.22); gl_FragColor=vec4(c,1.);
}`,r6=`precision highp float; varying vec3 vW,vN; varying vec2 vK; uniform vec2 uWorld; uniform float uT,uNight,uSky; uniform vec3 fV; uniform sampler2D tLand;
float h1(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); } float ns(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }
void main(){ vec2 w=vW.xz; float s=ns(w*.011+vec2(uT*.1,uT*.05))+.5*ns(w*.027-vec2(uT*.16,0.)); vec3 c=fV; vec2 b=abs(w-uWorld*.5)-uWorld*.5; float out_=max(b.x,b.y);
  if(uSky>.5){ float k=ns(w*.006+uT*.02)*.6+ns(w*.016-uT*.02)*.4; c=mix(fV,vec3(1.),smoothstep(.36,.62,k)*.9); c=mix(c,c*vec3(.86,.9,1.),smoothstep(.62,.7,k)*.6); }
  else { c=mix(c,c*.84,smoothstep(.6,.45,s)); c=mix(c,mix(fV,vec3(1.),uNight>.5?.16:.4),smoothstep(.98,1.03,s)*.7);
    float l=out_<0.?texture2D(tLand,w/uWorld).r:1.-smoothstep(0.,70.,out_); float wob=(ns(w*.06+uT*.4)-.5)*.16; float f=smoothstep(.34,.4,l+wob)*(1.-smoothstep(.5,.56,l+wob))+smoothstep(.72,.8,l+wob); c=mix(c,vec3(1.),f*(uNight>.5?.2:.7)); }
  if(uNight>.5){ vec2 g=floor(w/26.); c+=step(.93,h1(g))*smoothstep(5.,0.,length(fract(w/26.)*26.-13.))*(.5+.5*sin(uT*2.+h1(g)*30.))*vec3(1.,.8,.5)*.7; } gl_FragColor=vec4(c,1.); }`,i6=class{w;g;scene=new vc;buf;want;hot=new Set;tp;u;hs;trash=[];th;constructor(e,t,n,r=1){this.w=e,this.g=t;let i=this.th=e.def.theme,a=e.w*e.h,o=this.hs=new Float32Array(a),s=this.at;for(let t=0;t<e.h;t++)for(let n=0;n<e.w;n++){let r=s(n,t);o[t*e.w+n]=r===1?42:r===2?24+([s(n-1,t),s(n+1,t),s(n,t-1),s(n,t+1)].filter(e=>e===3).length>1?24:0):r===3?24:r===5?-30:0}let c=(e,t,n,r,i)=>{let a=new bd(e,t,n,r,Tn);return a.minFilter=a.magFilter=i?Sn:yn,a.unpackAlignment=1,a.needsUpdate=!0,this.trash.push(a),a},l=c(new Uint8Array(e.tiles),e.w,e.h,_r,!1);l.internalFormat=`R8UI`;let u=new Uint8Array(a*16),d=new Uint8Array(a*16);for(let t=0;t<e.h*4;t++)for(let n=0;n<e.w*4;n++){let r=o[(t>>2)*e.w+(n>>2)];u[t*e.w*4+n]=(Math.max(-8,r)+8)*4-(r>=56);let i=0,a=0;for(let e=-4;e<=4;e+=2)for(let r=-4;r<=4;r+=2){let o=n+e>>2,c=t+r>>2;a++,s(o,c)!==5&&i++}d[t*e.w*4+n]=i/a*255}this.buf=new Uint8Array(t.w*t.h*4),this.want=new Uint8Array(t.w*t.h),this.tp=c(this.buf,t.w,t.h,pr,!0),this.resync();let f=this.u={...i4,uWorld:{value:new G(e.W,e.H)},uTiles:{value:new G(e.w,e.h)},uPulse:{value:0},uNight:{value:+!!i.night},uSky:{value:+(e.def.id===`skydepot`)},uPat:{value:i.pattern},cA:{value:r4(n[0])},cB:{value:r4(n[1])},fA:{value:r4(i.floorA)},fB:{value:r4(i.floorB)},fH:{value:r4(i.high)},fV:{value:r4(i.void)},fF:{value:r4(i.face)},fX:{value:r4(i.accent)},tPaint:{value:this.tp},tHeight:{value:c(u,e.w*4,e.h*4,gr,!0)},tLand:{value:c(d,e.w*4,e.h*4,gr,!0)},tTile:{value:l}},p=r<.7,m=new ih({uniforms:f,vertexShader:t6,fragmentShader:n6,defines:{SHADOW_STEPS:p?3:6,SHADOW_SIZE:p?`14.`:`7.5`,...p?{LOWQ:``}:{}}}),h=new ih({uniforms:f,vertexShader:t6,fragmentShader:r6});this.trash.push(m,h),this.add(new vd(this.floor(),m));let g=new xm(e.W+2600,e.H+2600).rotateX(-Math.PI/2).translate(e.W/2,-30,e.H/2);g.setAttribute(`kind`,new Tl(new Float32Array(8),2)),this.add(new vd(g,h)),this.walls(i);let _=new Map,v=e=>{let t=_.get(e);return t||_.set(e,t=new E4),t},y=l4(),b=l4({outline:1.5});this.trash.push(y,b),this.props(v(`in`),i),function(e,t,n,r){let i=e(`n`),a=t.def.id===`skydepot`,o=t.W,s=t.H,c={wall:n.night?B(n.floorA,.12):B(n.floorA,.35),roof:n.wall,trim:n.accent,night:n.night};for(let e=24;e<o;e+=144)for(let t of[10,s-10])i.add(X(8,9,60,8),a?`#7a86b8`:v3,{p:[e,-52,t]});if(a){for(let e=0;e<26;e++){let t=e%4,n=t<2?V(e,1)*o:t===2?-170-V(e,2)*260:o+170+V(e,2)*260,r=t===0?-150-V(e,3)*200:t===1?s+130+V(e,3)*100:V(e,4)*s;for(let e=0;e<4;e++)i.add(J(10),`#ffffff`,{p:[n+(e-1.5)*44,-64+e%2*16,r+e%3*18],s:[46,34+e%2*14,42],to:`#ffffff`})}for(let[e,t]of[[-130,s*.3],[o+130,s*.7]])i.at([e,0,t],[0,.4,0],1.5),x3(i,`crate`,n),i.add(X(44,30,16,14),n.wall,{p:[0,-9,0]});i.home();return}let l=0;for(let e=-240;e<o+240;l++){let t=96+V(l,3)*60,n=120+V(l,4)*90;S3(i,[e+t/2,r,-190-V(l,5)*30],0,t,n,90,l,{...c,shop:l%3==1,flat:l%4==2}),e+=t+8}i.add(Y(o+520,22,60,3),n.night?`#5a4a6a`:_3,{p:[o/2,-32,-118]});for(let t of[-1,1])for(let n=0;n*170<s;n++){i=e(t<0?`w`:`e`);let a=t<0?-215:o+215;(n+ +(t>0))%3==2?(i.at([a+t*-40,r,n*170+60],[0,t*.9,0],1.1),e6(i,n%2?`motor`:`row`),i.home()):S3(i,[a,r,n*170+60],t<0?h3:-h3,130+V(n,t+4)*24,110+V(n,t+8)*60,90,n+11,{...c,shop:n%2==0,flat:n%3==1})}i=e(`s`);let u=[`row`,`motor`,`sail`];for(let e=0;e*260<o;e++)i.at([e*260+120+V(e,6)*60,r,s+95+V(e,7)*50],[0,(V(e,9)-.5)*1.2+(e%2?g3:0),0],1.15),e6(i,u[e%3]),i.home();if(i=e(`n`),!n.night)for(let e=0;e*300<o;e++)C3(i,[e*300+40,-21,-122],.9)}(v,e,i,-30);for(let e of _.values())e.pos.length&&this.add(f4(e.geo(),y,b))}add(e){e.matrixAutoUpdate=!1,e.updateMatrix(),this.scene.add(e),this.trash.push(e.geometry)}at=(e,t)=>e<0||t<0||e>=this.w.w||t>=this.w.h?5:this.w.tiles[t*this.w.w+e];ramp(e,t){for(let[n,r]of[[1,0],[-1,0],[0,1],[0,-1]]){let i=0;for(;this.at(e+n*(i+1),t+r*(i+1))===4&&i<4;)i++;if(this.at(e+n*(i+1),t+r*(i+1))!==3)continue;let a=0;for(;this.at(e-n*(a+1),t-r*(a+1))===4&&a<4;)a++;let o=i+a+1;return{dx:n,dy:r,lo:a/o*24,hi:(a+1)/o*24}}return{dx:1,dy:0,lo:0,hi:0}}heightAt(e,t){let n=Math.floor(e/48),r=Math.floor(t/48),i=this.at(n,r);if(i===3)return 24;if(i!==4)return 0;let a=this.ramp(n,r),o=e/48-n,s=t/48-r,c=a.dx?a.dx>0?o:1-o:a.dy>0?s:1-s;return a.lo+(a.hi-a.lo)*c}corner(e,t,n,r,i){let a=n.dx?n.dx>0?r:1-r:n.dy>0?i:1-i;return n.lo+(n.hi-n.lo)*a}floor(){let e=[],t=[],n=[],r=[],i=(i,a,o,s=[0,0,0,0])=>{let c=e.length/3;i.forEach((r,i)=>{e.push(...r),t.push(...a),n.push(o,s[i])}),r.push(c,c+1,c+2,c,c+2,c+3)},{w:a}=this;for(let e=0;e<a.h;e++)for(let t=0;t<a.w;t++){let n=this.at(t,e);if(n===5||n===1)continue;let r=t*48,o=e*48,s=r+48,c=o+48;if(n===4){let n=this.ramp(t,e),a=(r,i)=>this.corner(t,e,n,r,i),l=(n.hi-n.lo)/48,u=Math.hypot(l,1),d=[-n.dx*l/u,1/u,-n.dy*l/u];i([[r,a(0,0),o],[r,a(0,1),c],[s,a(1,1),c],[s,a(1,0),o]],d,0);for(let[n,s]of[[1,0],[-1,0],[0,1],[0,-1]]){let c=this.at(t+n,e+s);if(c===3||c===4||c===1)continue;let l=c===5?-30:0,u=n>0?[1,1,1,0]:n<0?[0,0,0,1]:s>0?[0,1,1,1]:[1,0,0,0],d=a(u[0],u[1]),f=a(u[2],u[3]),p=[r+u[0]*48,o+u[1]*48],m=[r+u[2]*48,o+u[3]*48];(d>l||f>l)&&i([[p[0],d,p[1]],[p[0],l,p[1]],[m[0],l,m[1]],[m[0],f,m[1]]],[n,0,s],1,[0,d-l,f-l,0])}continue}let l=n===3||n===2&&this.hs[e*a.w+t]>24?24:0,u=(n,r)=>{let i=this.at(t+n,e+r);return i===1?99:i===3?24:i===4?l?this.rampEdge(t+n,e+r,-n,-r):0:i===5?-30:i===2&&this.hs[(e+r)*a.w+t+n]>24?24:0},d={r:u(1,0)<l,l:u(-1,0)<l,d:u(0,1)<l,u:u(0,-1)<l},f=r+(d.l?3:0),p=s-(d.r?3:0),m=o+(d.u?3:0),h=c-(d.d?3:0);i([[f,l,m],[f,l,h],[p,l,h],[p,l,m]],[0,1,0],0);let g=.7071;if(d.r){i([[p,l,h],[s,l-3,c],[s,l-3,o],[p,l,m]],[g,g,0],-1);let e=u(1,0);i([[s,l-3,c],[s,e,c],[s,e,o],[s,l-3,o]],[1,0,0],1,[0,l-e,l-e,0])}if(d.l){i([[f,l,m],[r,l-3,o],[r,l-3,c],[f,l,h]],[-.7071,g,0],-1);let e=u(-1,0);i([[r,l-3,o],[r,e,o],[r,e,c],[r,l-3,c]],[-1,0,0],1,[0,l-e,l-e,0])}if(d.d){i([[f,l,h],[r,l-3,c],[s,l-3,c],[p,l,h]],[0,g,g],-1);let e=u(0,1);i([[r,l-3,c],[r,e,c],[s,e,c],[s,l-3,c]],[0,0,1],1,[0,l-e,l-e,0])}d.u&&i([[p,l,m],[s,l-3,o],[r,l-3,o],[f,l,m]],[0,g,-.7071],-1)}let o=new hu,s=(e,t,n)=>o.setAttribute(e,new Tl(new Float32Array(t),n));return s(`position`,e,3),s(`normal`,t,3),s(`kind`,n,2),o.setIndex(r),o.computeBoundingSphere(),o}rampEdge(e,t,n,r){let i=this.ramp(e,t);return i.dx===n&&i.dy===r?i.hi:i.dx===-n&&i.dy===-r?i.lo:0}walls(e){let t=t3(576,576,t=>{for(let n=0;n<4;n++)t.drawImage(mn(e,e.wall,n),n*144,0,144,144),t.drawImage(mn(e,en(e.wall,.08),n),n*144,144,144,144),n<3&&(t.drawImage(hn(e,e.face,34,n),n*144,288,144,144),t.drawImage(hn(e,en(e.face,.05),17,n),n*144,432,144,144));t.fillStyle=B(e.wall,.42),t.fillRect(432,288,144,144),t.fillStyle=en(e.face,.4),t.fillRect(432,432,144,144)});this.trash.push(t);let n=[],r=[],i=[],a=[],o=[],{w:s}=this,c=(e,t)=>{let n=this.at(e,t);return n===1?1:n===2?2:0},l=(e,t,s,c,l=!0)=>{let u=n.length/3,d=.008,f=c[0]/4+d,p=(c[0]+1)/4-d,m=1-c[1]/4-d,h=1-(c[1]+1)/4+d,g=l?[[f,m],[f,h],[p,h],[p,m]]:[,,,,].fill([(f+p)/2,(h+m)/2]);e.forEach((e,o)=>{n.push(...e),r.push(...t),i.push(...s[o]),a.push(...g[o])}),o.push(u,u+1,u+2,u,u+2,u+3)};for(let e=0;e<s.h;e++)for(let t=0;t<s.w;t++){let n=c(t,e);if(!n)continue;let r=(e,t)=>{let r=c(e,t);return r===n||n===2&&r===1},i=this.hs[e*s.w+t],a=n===1?0:1,o=n===1?6:5,u=t*48,d=e*48,f=(n,i)=>{let a=0,o=0;for(let[s,c]of[[-1,-1],[0,-1],[-1,0],[0,0]])r(t+n+s,e+i+c)||(a+=s?-1:1,o+=c?-1:1);return[Math.sign(a),Math.sign(o)]},p=[f(0,0),f(0,1),f(1,1),f(1,0)],m=[[0,0],[0,1],[1,1],[1,0]].map(([e,t])=>[u+e*48,d+t*48]),h=m.map((e,t)=>[e[0]-p[t][0]*o,i,e[1]-p[t][1]*o]),g=m.map((e,t)=>[e[0],i-o,e[1]]),_=V(t*7+1,e*3+2),v=_>.9?1:_>.8?2:_>.4?3:0,y=p.map(e=>{let t=Math.hypot(e[0],1,e[1]);return[e[0]/t,1/t,e[1]/t]}),b=p.map(e=>{let t=Math.hypot(e[0],e[1])||1;return[e[0]/t,0,e[1]/t]});l(h,[0,1,0],y,[v,a]);for(let[n,s,c,u]of[[-1,0,0,1],[0,1,1,2],[1,0,2,3],[0,-1,3,0]]){if(r(t+n,e+s))continue;l([h[c],g[c],g[u],h[u]],[n*.7,.714,s*.7],[y[c],y[c],y[u],y[u]],[3,2],!1);let d=this.at(t+n,e+s),f=d===5?-30:d===3?Math.min(i,24)-.5:0,p=V(t,e+5)>.66?1:(t+e)%2?2:0,_=Math.min(0,f);i-o>f&&l([g[c],[m[c][0],Math.max(_,f),m[c][1]],[m[u][0],Math.max(_,f),m[u][1]],g[u]],[n,0,s],[b[c],b[c],b[u],b[u]],[p,2+a])}}let u=n.length/3,d=e=>{let t=new hu,r=(e,n,r)=>t.setAttribute(e,new Tl(n,r)),i=new Float32Array(u*4);for(let e=0;e<u;e++)i[e*4+1]=1;return r(`position`,new Float32Array(n),3),r(`normal`,new Float32Array(e),3),r(`uv`,new Float32Array(a),2),r(`color`,new Float32Array(u*3).fill(1),3),r(`fx`,i,4),t.setIndex(u>65535?new Tl(new Uint32Array(o),1):o),t.computeBoundingSphere(),t},f=l4({map:t}),p=l4({outline:1.7});this.trash.push(f,p),this.add(new vd(d(r),f));let m=new vd(d(i),p);this.add(m)}props(e,t){let{w:n}=this,r={umbrella:[`umbrella`,`cooler`],lantern:[`lantern`,`stall`],pipe:[`pipe`,`barrel`],plant:[`plant`,`frog`],crate:[`crate`,`buoy`],bulb:[`bulb`,`popcorn`]};for(let i=1;i<n.h-1;i++)for(let a=1;a<n.w-1;a++){if(this.at(a,i)!==1||!(V(a*3+i,11)>.8)||this.at(a,i-1)!==1&&this.at(a,i+1)!==1&&V(a,i)>.5)continue;let n=r[t.prop][+(V(a+i,5)>.62)];e.at([a*48+24,42,i*48+24],[0,(V(a,i+9)-.5)*.9,0],.8),x3(e,n,t)}e.home()}touch(e,t,n){let r=this.g,i=n*1.2,a=Math.max(0,e-i>>3),o=Math.min(r.w-1,e+i>>3),s=Math.max(0,t-i>>3),c=Math.min(r.h-1,t+i>>3);for(let e=s;e<=c;e++)for(let t=a;t<=o;t++){let n=e*r.w+t;this.want[n]!==r.own[n]&&(this.want[n]=r.own[n],this.buf[n*4+2]=255,this.hot.add(n))}}resync(){for(let e=0;e<this.want.length;e++){let t=this.want[e]=this.g.own[e];this.buf[e*4]=t===1?255:0,this.buf[e*4+1]=t===2?255:0,this.buf[e*4+2]=0}this.hot.clear(),this.tp.needsUpdate=!0}step(e,t){if(this.u.uPulse.value=t,!this.hot.size)return;let n=this.buf,r=Math.min(1,e*16),i=Math.max(1,Math.round(e*430)),a=(e,t)=>Math.abs(t-e)<6?t:e+(t-e)*r;for(let e of this.hot){let t=e*4,r=this.want[e]===1?255:0,o=this.want[e]===2?255:0;n[t]=a(n[t],r),n[t+1]=a(n[t+1],o),n[t+2]=Math.max(0,n[t+2]-i),n[t]===r&&n[t+1]===o&&!n[t+2]&&this.hot.delete(e)}this.tp.needsUpdate=!0}dispose(){for(let e of this.trash)e.dispose()}},a6=new os,o6=new lo,s6=new K,c6=new K,l6=new K(1,0,0),u6=new K,d6=class{cap;mesh;line;tint;n=0;mats;constructor(e,t=420,n=f6()){this.cap=t;let r=n.clone(),i=r.getAttribute(`position`).count;r.setAttribute(`color`,new Tl(new Float32Array(i*3).fill(1),3));let a=new Float32Array(i*4);for(let e=0;e<i;e++)a[e*4+3]=1;r.setAttribute(`fx`,new Tl(a,4)),this.tint=new xd(new Float32Array(t*4),4).setUsage(_a),r.setAttribute(`tint`,this.tint),this.mats=[l4({tint:!0,alpha:!0}),l4({tint:!0,outline:1.4})],this.mesh=new nf(r,this.mats[0],t),this.line=new nf(r,this.mats[1],t),this.line.instanceMatrix=this.mesh.instanceMatrix,this.mesh.instanceMatrix.setUsage(_a);for(let t of[this.line,this.mesh])t.frustumCulled=!1,e.add(t)}begin(){this.n=0}put(e,t,n,r,i,a,o,s,c,l=1){if(this.n>=this.cap)return;let u=Math.hypot(r,i,a);u>1e-4?o6.setFromUnitVectors(l6,u6.set(r/u,i/u,a/u)):o6.identity(),a6.compose(s6.set(e,t,n),o6,c6.set(o,s,s)),this.mesh.setMatrixAt(this.n,a6);let[d,f,p]=wt(c);this.tint.setXYZW(this.n++,d/255,f/255,p/255,l)}end(){this.mesh.count=this.line.count=this.n,this.mesh.instanceMatrix.needsUpdate=!0,this.tint.needsUpdate=!0}dispose(){this.mesh.geometry.dispose(),this.mesh.dispose();for(let e of this.mats)e.dispose()}};function f6(){let e=[];for(let t=0;t<=12;t++){let n=t/12,r=n*2-1;e.push(new G(t===0||t===12?0:Math.sqrt(1-r*r)*(.45+.55*n),r))}return new bm(e,10).rotateZ(-Math.PI/2)}var p6=function(e){return e[e.SHADOW=0]=`SHADOW`,e[e.RING=1]=`RING`,e[e.DASH=2]=`DASH`,e[e.DISC=3]=`DISC`,e[e.SWIRL=4]=`SWIRL`,e[e.STRIP=5]=`STRIP`,e[e.FAN=6]=`FAN`,e}({}),m6=(e,t,n,r)=>{let i=new xd(new Float32Array(n*r),r).setUsage(_a);return e.setAttribute(t,i),i},h6=()=>{let e=new ug;return e.setAttribute(`position`,new Tl(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),e.setIndex([0,1,2,0,2,3]),e},g6=class{cap;mesh;g=h6();a;b;c;n=0;m;constructor(e,t=160,n=!1){this.cap=t,this.a=m6(this.g,`iA`,t,4),this.b=m6(this.g,`iB`,t,4),this.c=m6(this.g,`iC`,t,4),this.m=new ih({transparent:!0,depthWrite:!1,depthTest:!n,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,side:2,uniforms:{uT:i4.uT},vertexShader:`attribute vec4 iA,iB,iC; varying vec2 vP; varying vec4 vC; varying vec3 vK; void main(){ vP=position.xy; vC=iC; vK=vec3(iB.z,iB.w,iB.x/max(iB.y,.01)); float s=sin(iA.w),c=cos(iA.w); vec2 q=position.xy*vec2(iB.x,iB.y); q=vec2(q.x*c-q.y*s,q.x*s+q.y*c); gl_Position=projectionMatrix*viewMatrix*vec4(iA.x+q.x,iA.y,iA.z+q.y,1.); }`,fragmentShader:`varying vec2 vP; varying vec4 vC; varying vec3 vK; uniform float uT; void main(){ float r=length(vP),a=0.,k=vK.x,p=vK.y,e=fwidth(r)*1.2+.001; vec3 c=vC.rgb; float g=atan(vP.y,vP.x);
        if(k<.5) a=1.-smoothstep(.62,1.,r); else if(k<1.5) a=smoothstep(1.-p-e,1.-p+e,r)*(1.-smoothstep(1.-e*2.,1.,r)); else if(k<2.5) a=smoothstep(1.-p-e,1.-p+e,r)*(1.-smoothstep(1.-e*2.,1.,r))*step(.42,fract(g/6.2832*14.+uT*.5)); else if(k<3.5) a=1.-smoothstep(1.-e*2.,1.,r);
        else if(k<4.5){ float s=fract((g+uT*7.)/6.2832*3.+r*2.4); a=(1.-smoothstep(.96,1.,r))*.92; c=mix(c*.72,mix(c,vec3(1.),.45),smoothstep(.42,.5,s)*(1.-smoothstep(.86,.94,s))); c=mix(c*.18,c,smoothstep(.12,.2,r)); }
        else if(k<5.5){ float x=vP.x*.5+.5; float d=smoothstep(1.,.7,abs(vP.y)); a=d*mix(.15,1.,x)*(p>.5?step(.4,fract(x*vK.z*.32-uT*2.)):1.); }
        else { float q=abs(g); a=(1.-smoothstep(1.-e*2.,1.,r))*(1.-smoothstep(p-.03,p,q))*(.35+.65*r); a=max(a,(1.-smoothstep(1.-e*2.,1.,r))*smoothstep(p-.05,p-.03,q)*(1.-smoothstep(p-.01,p,q))*1.6); }
        a*=vC.a; if(a<.01) discard; gl_FragColor=vec4(c,a); }`}),this.mesh=new vd(this.g,this.m),this.mesh.frustumCulled=!1,this.mesh.renderOrder=n?20:3,e.add(this.mesh)}begin(){this.n=0}put(e,t,n,r,i,a,o,s,c=0,l=0){if(this.n>=this.cap)return;let u=this.n++,[d,f,p]=wt(o);this.a.setXYZW(u,t,n+.8+u*.012,r,l),this.b.setXYZW(u,i,a,e,c),this.c.setXYZW(u,d/255,f/255,p/255,s)}end(){this.g.instanceCount=this.n,this.a.needsUpdate=this.b.needsUpdate=this.c.needsUpdate=!0}dispose(){this.g.dispose(),this.m.dispose()}},_6=[`drop`,`bubble`,`star`,`heart`,`confetti`,`pixel`,`bolt`,`petal`,`fish`],v6=[`#ff5a4e`,`#ffcf1f`,`#25c5ff`,`#7bd137`,`#ff8fc7`],y6=null,b6=(e,t)=>cn(e,t,0,0,t===`pixel`?26:t===`bubble`?32:t===`fish`?17:t===`star`?26:t===`heart`?24:t===`bolt`?20:27,`#ffffff`,t===`star`?-Math.PI/2:0),x6=class{cap;mesh;g=h6();a;b;c;m;n=0;constructor(e,t=460){this.cap=t,this.a=m6(this.g,`iA`,t,4),this.b=m6(this.g,`iB`,t,4),this.c=m6(this.g,`iC`,t,3),this.m=new ih({transparent:!0,depthWrite:!0,uniforms:{map:{value:y6??=t3(864,96,e=>_6.forEach((t,n)=>{e.save(),e.translate(n*96+48,48),t===`drop`?(U(e,0,0,40),e.fillStyle=`#10243e`,e.fill(),U(e,0,0,34),e.fillStyle=`#ffffff`,e.fill(),e.save(),U(e,0,0,34),e.clip(),U(e,6,10,40,36),e.globalCompositeOperation=`destination-over`,e.restore(),U(e,-11,-13,9,6,-.6),e.fillStyle=`#ffffff`,e.fill()):t===`confetti`?(e.fillStyle=`#ffffff`,e.fillRect(-28,-16,56,32)):b6(e,t),e.restore()}))}},vertexShader:`attribute vec4 iA,iB; attribute vec3 iC; varying vec2 vU; varying vec3 vC; varying float vA; void main(){ float s=sin(iB.x),c=cos(iB.x); vec2 q=position.xy*iA.w*vec2(1.,iB.z); q=vec2(q.x*c-q.y*s,q.x*s+q.y*c); vec4 v=viewMatrix*vec4(iA.xyz,1.); v.xy+=q; gl_Position=projectionMatrix*v; vU=vec2((iB.y+position.x*.5+.5)/9.,position.y*.5+.5); vC=iC; vA=iB.w; }`,fragmentShader:`uniform sampler2D map; varying vec2 vU; varying vec3 vC; varying float vA; void main(){ vec4 t=texture2D(map,vU); if(t.a<.4) discard; vec3 q=t.rgb/t.a; vec2 l=fract(vec2(vU.x*9.,vU.y)); float hi=smoothstep(.62,.95,l.y+(.5-l.x)*.5); gl_FragColor=vec4(q*mix(vC,vec3(1.),hi*.55),t.a*vA); }`}),this.mesh=new vd(this.g,this.m),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6,e.add(this.mesh)}begin(){this.n=0}put(e,t,n,r,i,a,o,s=0,c=1){if(this.n>=this.cap)return;let l=this.n++,[u,d,f]=wt(e===`confetti`?v6[Math.floor(V(s,7)*5)]:e===`bolt`?`#fff27a`:e===`petal`?B(a,.45):a);this.a.setXYZW(l,t,n,r,i*(e===`star`||e===`fish`?2:1.25)),this.b.setXYZW(l,e===`fish`||e===`heart`?Math.sin(o)*.7:o,Math.max(0,_6.indexOf(e)),e===`confetti`?Math.cos(o*2):1,c),this.c.setXYZ(l,u/255,d/255,f/255)}fx(e,t){let n=0;for(let r of e.ps){let e=r.t/r.life,i=r.r*(e>.6?1-(e-.6)/.4:1);i>.3&&this.put(r.k,r.x,t(r.x,r.y)+r.z+i,r.y,i,r.c,r.a,(r.r*997|0)+n++*0)}}end(){this.g.instanceCount=this.n,this.a.needsUpdate=this.b.needsUpdate=this.c.needsUpdate=!0}dispose(){this.g.dispose(),this.m.dispose()}},S6=(e,t=.16)=>{let[n,r,i]=wt(e);return new ih({transparent:!0,depthWrite:!1,side:2,uniforms:{c:{value:new K(n/255,r/255,i/255)},uA:{value:t},uT:i4.uT},vertexShader:`varying vec3 vN,vV; varying vec3 vP; void main(){ vec4 w=modelMatrix*vec4(position,1.); vN=normalize(mat3(modelMatrix)*normal); vV=cameraPosition-w.xyz; vP=position; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`uniform vec3 c; uniform float uA,uT; varying vec3 vN,vV,vP; void main(){ float d=abs(dot(normalize(vN),normalize(vV))),f=pow(1.-d,2.2); float s=smoothstep(.93,.96,dot(normalize(vN),normalize(vec3(-.4,.8,.45)))); float w=smoothstep(.96,1.,sin(vP.y*9.-uT*2.)); gl_FragColor=vec4(mix(c,vec3(1.),f*.7+s),uA+f*.7+s*.7+w*.05); }`})},C6=()=>({y:0,rot:0,sx:1,sy:1,lean:0,head:0,hx:0,hy:0,lh:[-27,-30],rh:[27,-30],lf:[-11,0],rf:[11,0],eyes:`open`,mouth:`smile`,gun:-.36}),w6=Math.sin,T6=Math.cos,E6={idle:(e,t)=>{let n=w6(e*2.4);t.sy=1+n*.018,t.sx=1-n*.014,t.hy=n*1.6,t.head=w6(e*1.2)*.04,t.lh=[-27+n,-30+n*1.5],t.rh=[28,-31+n*1.8],t.gun=-.3+n*.04;let r=e%9;if(r>6&&r<7.6){let e=w6((r-6)/1.6*Math.PI);t.head=-.14*e,t.hx=-7*e,t.lh=[-20-4*e,-32-22*e]}},ready:(e,t)=>{let n=Math.abs(w6(e*5));t.y=-n*7,t.sy=.95+n*.09,t.sx=1.05-n*.08,t.rh=[30,-62-n*8],t.gun=-1.25,t.lh=[-32,-46-n*12],t.mouth=`open`},run:(e,t)=>{let n=e*13;t.y=-Math.abs(w6(n))*7,t.lf=[w6(n)*17,Math.min(0,-T6(n)*11)],t.rf=[-w6(n)*17,Math.min(0,T6(n)*11)],t.lean=.1,t.lh=[-24-w6(n)*8,-32]},surf:(e,t)=>{t.lf=[-19,1],t.rf=[17,2],t.sy=.88+w6(e*9)*.02,t.sx=1.08,t.lean=.2,t.lh=[-36,-46+w6(e*8)*5],t.mouth=`open`,t.y=-3},wave:(e,t)=>{t.lh=[-36+w6(e*11)*9,-86],t.head=.1+w6(e*5)*.05,t.eyes=`happy`,t.mouth=`open`,t.y=-Math.abs(w6(e*5))*3},jig:(e,t)=>{let n=w6(e*7);t.y=-Math.abs(n)*10,t.lean=n*.16,t.head=-n*.22,t.lf=[-11-(n>0?n*14:0),n>0?-n*14:0],t.rf=[11-(n<0?n*14:0),n<0?n*14:0],t.lh=[-32,-48-n*18],t.rh=[32,-48+n*18],t.eyes=`happy`,t.mouth=`open`,t.gun=null},clap:(e,t)=>{let n=Math.abs(w6(e*4))*17;t.lh=[-4-n,-50],t.rh=[4+n,-50],t.head=.12,t.eyes=`shut`,t.mouth=`flat`,t.gun=null},flex:(e,t)=>{let n=w6(e*5)*3;t.lh=[-32,-84+n],t.rh=[32,-84-n],t.head=w6(e*2.5)*.16,t.sx=1.06,t.eyes=e%2>1?`happy`:`open`,t.mouth=`grit`,t.gun=null},spin:(e,t)=>{let n=e*11;t.sx=T6(n)*.9+(T6(n)>0?.1:-.1),t.lh=[-40,-44],t.rh=[40,-44],t.y=-4-w6(e*6)*4,t.eyes=`wide`,t.mouth=`open`,t.gun=null},melt:(e,t)=>{let n=bt(w6(e%3.4/3.4*Math.PI)*1.5);t.sy=1-n*.72,t.sx=1+n*.75,t.melt=n,t.eyes=n>.5?`shut`:`open`,t.mouth=`flat`,t.gun=null},robot:(e,t)=>{let n=Math.floor(e*4)%4;t.lh=n%2?[-32,-34]:[-34,-72],t.rh=n%2?[34,-72]:[32,-34],t.head=[0,.2,0,-.2][n],t.lean=[.06,0,-.06,0][n],t.eyes=`wide`,t.mouth=`flat`,t.gun=null},float:(e,t)=>{t.y=-36+w6(e*2)*7,t.lf=[13,-7],t.rf=[-13,-7],t.lh=[-30,-26],t.rh=[30,-26],t.eyes=`shut`,t.gun=null},laugh:(e,t)=>{let n=Math.abs(w6(e*14));t.y=-n*4,t.lean=-.1,t.head=-.18+n*.07,t.lh=[-8,-32],t.rh=[8,-30],t.eyes=`happy`,t.mouth=`open`,t.gun=null},guitar:(e,t)=>{t.lh=[-30,-50+w6(e*3)*7],t.rh=[10,-32+w6(e*24)*7],t.lean=-.14+w6(e*4)*.07,t.head=w6(e*12)*.18,t.lf=[-20,0],t.rf=[18,0],t.eyes=`shut`,t.mouth=`open`,t.gun=null},hop:(e,t)=>{let n=w6(e*1.7%1*Math.PI);t.y=-n*40,t.sy=.9+n*.16,t.sx=1.08-n*.12,t.lh=[-34,-52-n*38],t.rh=[32,-52-n*30],t.gun=-1.35,t.lf=[-13,-n*10],t.rf=[13,-n*4],t.eyes=`happy`,t.mouth=`open`},bow:(e,t)=>{let n=bt(w6(e%2.8/2.8*Math.PI)*1.6);t.lean=n*.55,t.head=n*.4,t.lh=[-6+n*14,-34],t.rh=[32+n*8,-44-n*22],t.eyes=n>.5?`shut`:`happy`,t.gun=null},fist:(e,t)=>{let n=Math.max(0,w6(e*7));t.rh=[20,-58-n*38],t.lh=[-22,-38],t.y=-n*9,t.head=-n*.12,t.eyes=`happy`,t.mouth=`open`,t.gun=null},flip:(e,t)=>{let n=e%1.9/1.1;n<1?(t.rot=-n*yt,t.y=-w6(n*Math.PI)*78,t.sy=.92,t.lf=[-9,-9],t.rf=[9,-9]):(t.sy=.88+Math.min(1,(n-1)*4)*.12,t.lh=[-36,-74],t.rh=[36,-74],t.eyes=`happy`),t.mouth=`open`,t.gun=null},geyser:(e,t)=>{t.y=-54+w6(e*5)*10,t.rot=w6(e*3)*.09,t.lh=[-38,-64+w6(e*9)*6],t.rh=[38,-64-w6(e*9)*6],t.lf=[-17,0],t.rf=[15,0],t.eyes=`happy`,t.mouth=`open`,t.gun=null},throne:(e,t)=>{t.y=-20,t.lf=[-13,20],t.rf=[17,10+w6(e*3)*3],t.lh=[-30,-30],t.rh=[13,-62],t.head=-.09+w6(e*1.5)*.04,t.eyes=`open`,t.mouth=`flat`,t.gun=null},splat:(e,t)=>{t.sy=.5,t.sx=1.4,t.eyes=`shut`,t.mouth=`flat`,t.gun=null}},eb=Math.PI,tb=eb/2,nb={drop:{prof:[[0,0],[17,1.5],[28,9],[34,21],[34,32],[29,44],[20.5,55],[11.5,66],[5.5,76],[0,84]],bend:11,seat:46,cut:52,fy:26},round:{prof:[[0,0],[18,1.5],[29,10],[34.5,24],[34.5,36],[29,49],[18,58],[0,62]],seat:48,fy:27},wide:{prof:[[0,0],[18,1],[30,8],[35,20],[34,32],[26,44],[14,50],[0,52]],sx:1.18,seat:40,fy:23},tall:{prof:[[0,0],[16,1],[25,8],[28,20],[28,46],[25,60],[15,70],[0,74]],seat:58,fy:32,fs:.9},shark:{prof:[[0,0],[18,1],[30,9],[35,22],[33,36],[26,49],[15,58],[0,63]],sz:1.1,seat:49,fy:28},cap:{prof:[[0,0],[16,1],[24,7],[26,18],[25,34],[22,42],[0,44]],seat:58,fy:19,fs:.86},ghost:{prof:[[31,-10],[31.5,0],[32,14],[32,34],[28,50],[18,61],[0,66]],seat:51,fy:34},box:{prof:[[0,0],[24,0],[29,3],[30,8],[30,44],[29,49],[24,52],[0,52]],n:5,seat:50,fy:28},spiky:{prof:[[0,0],[19,1.5],[31,10],[36.5,24],[36.5,35],[31,48],[19,58],[0,62]],seat:50,fy:28},dome:{prof:[[0,4],[20,4],[27,8],[28,16],[33,30],[35,44],[30,60],[18,70],[0,75]],seat:60,fy:24,fs:.94},wave:{prof:[[0,0],[17,1.5],[28,9],[34,21],[34,33],[30,46],[23,58],[15,70],[7,80],[0,86]],bend:30,seat:46,cut:52,fy:26},snout:{prof:[[0,0],[18,1.5],[29,9],[33.5,22],[33,36],[27,49],[16,57],[0,60]],seat:47,fy:34},skull:{prof:[[0,0],[15,0],[21,4],[23,13],[32,24],[35,38],[31,52],[19,62],[0,66]],seat:53,fy:32}},rb=new Map;function ib(e,t){let n=e+t,r=rb.get(n);if(r)return r;let i=nb[e]??nb.drop,a=i.prof;if(t&&i.cut){let e=i.cut,t=a.findIndex(t=>t[1]>e-8);a=[...a.slice(0,t),[22,e],[12,e+7],[0,e+9]]}let o=e=>a[Math.max(0,Math.min(a.length-1,e))],s=[];for(let e=0;e<a.length-1;e++)for(let t=0;t<3;t++){let n=t/3,[r,i,a,c]=[o(e-1),o(e),o(e+1),o(e+2)],l=e=>.5*(2*i[e]+(a[e]-r[e])*n+(2*r[e]-5*i[e]+4*a[e]-c[e])*n*n+(3*i[e]-r[e]-3*a[e]+c[e])*n**3);s.push([Math.max(0,l(0)),l(1)])}return s.push(a[a.length-1]),r={sx:1,sz:1,n:2,bend:0,seat:46,fy:26,fs:1,...i,prof:s,h:a[a.length-1][1]},t&&i.cut&&(r.bend=0),rb.set(n,r),r}var ab=(e,t)=>{let n=e.prof;for(let e=1;e<n.length;e++)if(n[e][1]>=t&&n[e][1]>n[e-1][1]){let r=(t-n[e-1][1])/(n[e][1]-n[e-1][1]);return n[e-1][0]+(n[e][0]-n[e-1][0])*Math.max(0,r)}return 0},ob=(e,t)=>e===2?1:(Math.abs(Math.sin(t))**e+Math.abs(Math.cos(t))**e)**(-1/e),sb=(e,t)=>{let n=Math.max(0,t-46)/40;return-e.bend*n*n};function cb(e,t,n,r=0){let i=(ab(e,n)+r)*ob(e.n,t);return[Math.sin(t)*i*e.sx+sb(e,n),n,Math.cos(t)*i*e.sz]}function lb(e,t,n,r,i=!1){let a=new hu,o=[],s=[],c=[];for(let i=0;i<=t;i++)for(let a=0;a<=e;a++)if(o.push(...n(a,i)),s.push(...r(a,i)),a<e&&i<t){let t=i*(e+1)+a,n=t+e+1;c.push(t,t+1,n,t+1,n+1,n)}if(a.setAttribute(`position`,new Tl(new Float32Array(o),3)),a.setAttribute(`uv`,new Tl(new Float32Array(s),2)),a.setIndex(c),a.computeVertexNormals(),i){let n=a.getAttribute(`normal`);for(let r=0;r<=t;r++){let t=r*(e+1),i=t+e,a=new K(n.getX(t)+n.getX(i),n.getY(t)+n.getY(i),n.getZ(t)+n.getZ(i)).normalize();n.setXYZ(t,a.x,a.y,a.z),n.setXYZ(i,a.x,a.y,a.z)}}return a}var ub=e=>{let t=e.prof[0][1];return lb(26,e.prof.length-1,(t,n)=>{let r=t/26*eb*2-eb,[i,a]=e.prof[n],o=i*ob(e.n,r);return[Math.sin(r)*o*e.sx+sb(e,a),a,Math.cos(r)*o*e.sz]},(n,r)=>[n/26,(e.prof[r][1]-t)/(e.h-t)],!0)},db=e=>{let t=27*e.fs,n=Math.max(18,ab(e,e.fy)*e.sx),r=Math.min(1.35,t/n*1.08);return lb(16,14,(n,i)=>cb(e,(n/16*2-1)*r,Math.max(e.prof[0][1]+.5,e.fy+(i/14*2-1)*t),.55),(e,t)=>[e/16,t/14])},fb=new Set([`cap`,`beanie`,`boat`,`bucket`,`duck`,`crown`,`captain`,`helm`,`cone`,`cloud`]),pb=new e3(140),mb=Math.PI,hb=mb/2,gb=`#b9c9d6`,_b=`#7d92a6`,vb=`#fdf6e3`,yb=`#c98a4e`,bb={fizzer:{fore:[33,1],tip:62},slab:{fore:[22,-1],tip:66,pitch:-.62},bigmouth:{fore:[27,-5],tip:58},hiccup:{fore:[30,-5],tip:62},longdrip:{fore:[36,-4],tip:92},kerplunk:{fore:[26,-9],tip:60},gusher:{fore:[30,-7],tip:62},flick:{fore:[22,0],tip:70,pitch:-.5},oozer:{fore:[27,-8],tip:58},pinpoint:{fore:[30,-4],tip:72},backspin:{fore:[14,-2],tip:46},doublegulp:{fore:[28,-5],tip:60}},xb=new e3(70),Sb=new e3(30);function Cb(e,t,n){return xb.get(e+t+n,()=>{let r=re(e)??re(`fizzer`),i=n?`#ffffff`:r.hue,a={map:+!!n,gl:.5},o=n?z:en(r.hue,.28),s=B(t,.18),c=new E4,l=[0,0,hb],u=(e,t,n,r,i,a,o={},s=16)=>c.add(X(t,e,r-n,s),a,{p:[(n+r)/2,i,0],r:[0,0,-hb],gl:.5,...o}),d=(e=0,t=o,n=17)=>c.add(Y(8.5,n,7,2.8),t,{p:[e-1,-n*.42,0],r:[0,0,-.22]}),f=(e=8)=>c.add(_4(5,1.3,10),_b,{p:[e,-4.5,0]});switch(r.id){case`fizzer`:c.add(v4([0,-26,7,-26,12.5,-23,13,-14,13,6,12,14,7.5,24,6,28,6,33,0,33]),s,{p:[17,6,0],r:[0,0,-hb],gl:1}),u(13.8,13.8,5,26,6,i,a),u(14,14,7,9.5,6,vb),u(14,14,21.5,24,6,vb),u(8,8.4,48,57,6,`#ff7a2f`);for(let e=0;e<8;e++)c.add(Y(8,1.8,1.8,.6),`#d95a18`,{p:[52.5,6+Math.sin(e*mb/4)*8.2,Math.cos(e*mb/4)*8.2]});u(3.2,3.2,56,62,6,z),u(5,7,-14,-8,6,`#ff7a2f`),d(1,`#ff7a2f`),f(9);break;case`slab`:u(3.2,3.2,-14,40,0,yb),u(4.4,4.4,-16,2,0,o),c.add(Y(5,5,62,2),gb,{p:[40,0,0]});for(let e of[-29,29])c.add(Y(18,5,4,1.6),gb,{p:[48,0,e]});c.add(X(12.5,12.5,52,18),i,{p:[56,0,0],r:[hb,0,0],...a});for(let e of[-20,0,20])c.add(X(13.4,13.4,7,18),t,{p:[56,0,e],r:[hb,0,0],gl:1});for(let e of[-28,28])c.add(J(10),_b,{p:[56,0,e],s:[4,4,3]});break;case`bigmouth`:u(8,9,-12,18,5,i,a),c.add(J(16),s,{p:[4,15,0],s:[11,9,9],gl:1}),u(8,19,18,50,5,i,a,18),c.add(_4(18,3.4,22),o,{p:[50,5,0],r:[0,hb,0]}),c.add(X(16.5,16.5,2,18),z,{p:[49,5,0],r:l,em:1}),u(4.5,4.5,14,32,-5,yb),d(),f();break;case`hiccup`:c.add(Y(40,15,13,5),i,{p:[10,6,0],...a}),u(5,5,28,56,7,_b);for(let e of[36,43,50])c.add(_4(6.4,1.9,14),o,{p:[e,7,0],r:[0,hb,0]});u(7,6,55,61,7,o);for(let e of[0,1,2])c.add(J(12),s,{p:[-2+e*11,17,0],s:6,gl:1});c.add(Y(8,18,8,2.5),o,{p:[17,-8,0],r:[0,0,.12]}),d(-2);break;case`longdrip`:c.add(Y(34,13,11,4),i,{p:[0,5,0],...a}),c.add(Y(14,16,8,3),yb,{p:[-22,1,0],r:[0,0,.2]}),u(3.4,3,16,84,6,_b),u(5.5,5.5,20,40,6,o),c.add(J(14),t,{p:[88,6,0],s:[7,5.6,5.6],gl:1}),u(4.4,4.4,-8,16,17,z),u(5.4,5.4,14,18,17,`#ffcf1f`),c.add(X(6.5,6.5,14,14),s,{p:[10,-4,0],gl:1}),d(-8);break;case`kerplunk`:u(9,10,-10,24,4,i,a),c.add(v4([0,0,13,0,17,26,18.5,27,18.5,30,16,30,14.5,24,0,22]),gb,{p:[24,5,0],r:[0,0,-hb],gl:.9}),c.add(X(15,15,3,18),t,{p:[49,5,0],r:l,gl:1}),c.add(_4(16,1.3,16,mb),_b,{p:[44,8,0],r:[0,hb,0]}),u(12,12,-6,0,4,o),u(4.6,4.6,14,34,-9,yb),d(),f();break;case`gusher`:c.add(X(11,11,26,16),i,{p:[12,5,0],...a}),c.add(J(16),i,{p:[12,18,0],s:[11.5,7,11.5],...a}),c.add(X(4,4,6,6),o,{p:[12,26,0]});for(let e of[-12,12])c.add(X(5,5,5,6),o,{p:[12,7,e],r:[hb,0,0]});u(8,7,20,46,6,gb),u(9.5,10,46,56,6,o),c.add(X(7.5,7.5,1.6,14),t,{p:[56.5,6,0],r:l,em:1}),c.add(Y(10,22,16,4),s,{p:[-9,6,0],gl:1}),u(4.5,4.5,22,38,-7,yb),d();break;case`flick`:u(3.4,4.6,-16,40,0,i,a),c.add(J(10),o,{p:[-17,0,0],s:4.6}),u(6,8,36,48,0,gb),c.add(v4([0,0,8.5,0,11,8,8,18,3,25,0,27]),vb,{p:[47,0,0],r:[0,0,-hb]}),c.add(v4([0,0,10.8,0,9,7,4,15,0,18]),t,{p:[56.5,0,0],r:[0,0,-hb],gl:1});break;case`oozer`:c.add(Y(34,16,15,6),i,{p:[8,4,0],...a}),c.add(J(16),s,{p:[8,17,0],s:[14,12,12],gl:1}),c.add(_4(12,2,18),o,{p:[8,12,0],r:[hb,0,0]}),u(7,12,24,40,3,o),c.add(J(14),t,{p:[44,1,0],s:[11,11,11],gl:1}),c.add(g4(4,12),t,{p:[47,-11,0],r:[mb,0,0],gl:1}),u(4.4,4.4,18,34,-8,yb),d();break;case`pinpoint`:c.add(Y(30,12,9,3.5),i,{p:[4,6,0],...a}),u(3.6,3.6,18,66,8,gb),c.add(g4(5,9,12),`#ffcf1f`,{p:[69,8,0],r:[0,0,-hb]}),c.add(Y(20,7,11,3),vb,{p:[27,3,0]}),u(5,5,0,14,16,z),c.add(X(4.2,4.2,1.4,12),`#25c5ff`,{p:[14,16,0],r:l,em:1}),c.add(X(6,6,13,12),s,{p:[15,-5,0],gl:1}),d(-4),f(5);break;case`backspin`:c.add(X(23,25,6,24),i,{p:[24,2,0],...a}),c.add(_4(23.5,3.2,26),o,{p:[24,2,0],r:[hb,0,0]}),c.add(X(12,14,4,20),t,{p:[24,6,0],gl:1});for(let e=0;e<3;e++)c.add(J(8),`#ffffff`,{p:[24+Math.cos(e*2.09)*18,6,Math.sin(e*2.09)*18],s:[3.4,1.5,3.4]});break;default:for(let e of[-7,7])c.add(X(6.5,6,44,14),i,{p:[30,7,e],r:l,...a}),c.add(_4(6.6,2,14),o,{p:[52,7,e],r:[0,hb,0]}),c.add(X(5,5,2,12),z,{p:[52.5,7,e],r:l,em:1});c.add(Y(26,17,20,6),o,{p:[-1,5,0]}),c.add(J(14),s,{p:[0,17,0],s:[9,7,9],gl:1}),c.add(Y(22,7,18,3),yb,{p:[28,-3,0]}),d(-3,yb)}return c.geo()})}function wb(e){let t=ie(e)?.look;return!t||t.pat===`none`?null:Sb.get(e,()=>l4({map:t3(128,128,e=>{e.scale(2,2),e.fillStyle=function(e,t,n,r){let i=t+n+r;if(!on.has(i)){let a=document.createElement(`canvas`),o=a.width=a.height=32,s=a.getContext(`2d`);if(s.fillStyle=n,s.fillRect(0,0,o,o),s.fillStyle=s.strokeStyle=r,t===`stripes`){s.lineWidth=9;for(let e=-32;e<64;e+=22.627)s.beginPath(),s.moveTo(e,40),s.lineTo(e+48,-8),s.stroke()}else if(t===`dots`)for(let[e,t]of[[8,8],[24,24]])U(s,e,t,5),s.fill();else if(t===`check`)s.fillRect(0,0,16,16),s.fillRect(16,16,16,16);else if(t===`camo`)nn(s,9,10,8,3),s.fill(),nn(s,25,24,6,8),s.fill(),s.fillStyle=B(n,.4),nn(s,26,6,5,5),s.fill();else if(t===`circuit`){s.lineWidth=2.5,s.beginPath(),s.moveTo(0,8),s.lineTo(14,8),s.lineTo(22,16),s.lineTo(32,16),s.moveTo(8,32),s.lineTo(8,24),s.stroke();for(let[e,t]of[[14,8],[8,22]])U(s,e,t,3.4),s.fill()}else if(t===`lava`)s.lineWidth=4,s.beginPath(),s.moveTo(0,10),s.quadraticCurveTo(10,2,16,14),s.quadraticCurveTo(20,26,32,20),s.moveTo(16,14),s.lineTo(26,4),s.stroke(),s.strokeStyle=`#ffe28a`,s.lineWidth=1.5,s.stroke();else if(t===`prism`){let e=s.createLinearGradient(0,0,32,0);[`#ff3d7f`,`#ffb31a`,`#7bd137`,`#25c5ff`,`#8a4bff`,`#ff3d7f`].forEach((t,n)=>e.addColorStop(n/5,t)),s.fillStyle=e,s.fillRect(0,0,o,o)}else if(t===`scale`){s.lineWidth=2.5;for(let[e,t]of[[0,0],[16,0],[32,0],[8,10.7],[24,10.7],[0,21.3],[16,21.3],[32,21.3],[8,32],[24,32]])s.beginPath(),s.arc(e,t,8,0,Math.PI),s.stroke()}else if(t===`waves`){s.lineWidth=4;for(let e of[8,24]){s.beginPath();for(let t=-2;t<=34;t+=2)s.lineTo(t,e+Math.sin(t/32*yt)*4);s.stroke()}}on.set(i,e.createPattern(a,`repeat`))}return on.get(i)??n}(e,t.pat,t.a,t.b),e.fillRect(0,0,64,64)},!0)}))}var Tb=Math.PI/2,Eb=47,e8=e=>ie(e)?.look??{},t8=new e3(160),n8=v4([0,14,12,14,18,18,20.5,27,19.5,37,16,46,11,53,0,55],20),r8=7,i8=8,a8=72,o8=e=>{let t=new E4;return e(t),{p:new Float32Array(t.pos),n:new Float32Array(t.nor),c:new Float32Array(t.col),i:t.idx,k:t.pos.length/3}},s8=o8(e=>{e.add(J(10),`#ffffff`,{s:[6.6,7,6.2]}),e.add(J(7),`#ffffff`,{p:[0,4.5,4.6],s:[2.7,4,2.7]})}),c8=o8(e=>{e.add(J(12),`#ffffff`,{p:[0,6,3.5],s:[8,6.5,11.5]}),e.add(Y(15.5,4,23,1.9),`#000000`,{p:[0,1.8,3.5]})}),l8=class{geo=new hu;P;N;C;pa;na;constructor(){let e=288+(s8.k+c8.k)*2;this.P=new Float32Array(e*3),this.N=new Float32Array(e*3),this.C=new Float32Array(e*3);let t=[],n=new Float32Array(e*4);for(let t=0;t<e;t++)n[t*4+3]=.3;for(let e=0;e<4;e++)for(let n=0;n<r8;n++)for(let r=0;r<i8;r++){let i=e*a8+n*9+r,a=i+i8+1;t.push(i,i+1,a,i+1,a+1,a)}let r=288;for(let[e,n]of[[s8,1],[s8,0],[c8,1],[c8,0]]){for(let i=0;i<e.i.length;i+=3)t.push(e.i[i]+r,e.i[i+(n?2:1)]+r,e.i[i+(n?1:2)]+r);r+=e.k}let i=this.geo;this.pa=new Tl(this.P,3).setUsage(_a),this.na=new Tl(this.N,3).setUsage(_a),i.setAttribute(`position`,this.pa),i.setAttribute(`normal`,this.na),i.setAttribute(`color`,new Tl(this.C,3)),i.setAttribute(`fx`,new Tl(n,4)),i.setAttribute(`uv`,new Tl(new Float32Array(e*2),2)),i.setIndex(t),i.boundingSphere=new au(new K(0,50,0),400)}paint(e,t,n,r,i,a){let o=this.C,s=(e,t)=>{let n=parseInt(t.slice(1),16);o[e*3]=(n>>16)/255,o[e*3+1]=(n>>8&255)/255,o[e*3+2]=(n&255)/255};for(let r=0;r<4;r++)for(let i=0;i<=r8;i++)for(let a=0;a<=i8;a++)s(r*a8+i*9+a,r>1?n:i>=6?t:e);let c=288;for(let e of[s8,s8,c8,c8]){for(let t=0;t<e.k;t++)s(c+t,e===s8?r:e.c[t*3]>.5?i:a);c+=e.k}this.geo.getAttribute(`color`).needsUpdate=!0}tube(e,t,n,r,i,a){let o=e*a8*3,s=this.P,c=this.N,l=1,u=0,d=0;for(let e=0;e<=r8;e++){let f=e/r8,p=1-f,m=p*p*t.x+2*p*f*n.x+f*f*r.x,h=p*p*t.y+2*p*f*n.y+f*f*r.y,g=p*p*t.z+2*p*f*n.z+f*f*r.z,_=p*(n.x-t.x)+f*(r.x-n.x),v=p*(n.y-t.y)+f*(r.y-n.y),y=p*(n.z-t.z)+f*(r.z-n.z),b=Math.hypot(_,v,y)||1;_/=b,v/=b,y/=b;let x=l*_+u*v+d*y;l-=_*x,u-=v*x,d-=y*x;let S=Math.hypot(l,u,d);if(S<.05){u=l=0,d=1;let e=y;l-=_*e,u-=v*e,d-=y*e,S=Math.hypot(l,u,d)||1}l/=S,u/=S,d/=S;let C=v*d-y*u,w=y*l-_*d,T=_*u-v*l,E=i+(a-i)*f;for(let t=0;t<=i8;t++){let n=t/i8*Math.PI*2,r=Math.cos(n),i=Math.sin(n),a=l*r+C*i,f=u*r+w*i,p=d*r+T*i,_=o+(e*9+t)*3;s[_]=m+a*E,s[_+1]=h+f*E,s[_+2]=g+p*E,c[_]=a,c[_+1]=f,c[_+2]=p}}}stamp(e,t,n,r,i,a,o,s){let c=288+(e<2?e*s8.k:s8.k*2+(e-2)*c8.k),l=Math.cos(a),u=Math.sin(a),d=Math.cos(o),f=Math.sin(o),p=(e,n,r,i,a)=>{for(let o=0;o<t.k;o++){let t=n[o*3]*s,p=n[o*3+1],m=n[o*3+2],h=p*d-m*f,g=p*f+m*d,_=(c+o)*3;e[_]=t*l+g*u+r,e[_+1]=h+i,e[_+2]=-t*u+g*l+a}};p(this.P,t.p,n,r,i),p(this.N,t.n,0,0,0)}done(){this.pa.needsUpdate=this.na.needsUpdate=!0}},u8=new Set([`run`,`surf`,`bow`,`laugh`,`guitar`,`hop`]),d8=class{root=new lc;hips=new lc;headG=new lc;gun=new lc;limbs=new l8;key=``;expr=``;gunKey=``;mats;m;skin={};body=``;prevAlpha=1;seed=Math.random()*9;constructor(e=1.7){let t=e=>(e.uniforms.uFlash=this.flash,e.uniforms.uAlpha=this.alpha,e),n=this.mats={skin:t(l4()),cloth:t(l4()),plain:t(l4()),line:t(l4({outline:e})),face:t(l4({decal:!0})),wrap:null};n.face.polygonOffset=!0,n.face.polygonOffsetFactor=-2,n.face.polygonOffsetUnits=-2;let r=new hu,i=[],a=(e,t,r,a=!0)=>{let o=new vd(e,t);if(r.add(o),o.frustumCulled=!1,a){let t=new vd(e,n.line);t.frustumCulled=!1,t.renderOrder=-1,o.add(t),i.push(t)}return o};this.root.add(this.hips),this.hips.add(this.headG),this.m={head:a(r,n.skin,this.headG),face:a(r,n.face,this.headG,!1),bits:a(r,n.plain,this.headG),hat:a(r,n.plain,this.headG),torso:a(n8,n.cloth,this.hips),extra:a(r,n.plain,this.hips),limbs:a(this.limbs.geo,n.plain,this.hips),gun:a(r,n.plain,this.gun),lines:i},this.hips.add(this.gun),this.m.face.renderOrder=2}flash={value:0};alpha={value:1};swap(e,t){e.visible=!!t,t&&(e.geometry=t,e.children[0].geometry=t)}h=ib(`drop`,!1);dress(e,t){let n=[e.skin,e.color,e.outfit,e.hat,t].join();if(n===this.key)return;this.key=n,this.expr=``;let r=this.skin=e8(e.skin),i=e8(e.color),a=e8(e.outfit),o=e8(e.hat),s={body:t??i.a??`#1cc4bd`,belly:t?B(t,.55):i.b??`#ffffff`,deep:t?en(t,.3):i.c??en(i.a??`#1cc4bd`,.22)};this.body=s.body;let c=fb.has(o.hat),l=this.h=ib(r.head,c),u=s.body+s.belly+s.deep;this.swap(this.m.head,t8.get(`H`+r.head+c,()=>m8(ub(l)))),this.m.face.geometry=t8.get(`F`+r.head+c,()=>m8(db(l))),this.mats.skin.uniforms.map.value=function(e,t,n){return pb.get([`h`,e,t,n.body,n.belly,n.deep].join(),()=>t3(512,256,r=>{let i=t===`skull`?B(n.body,.8):t===`cap`?`#fff0d4`:t===`ghost`?B(n.body,.45):n.body,a=r.createLinearGradient(0,0,0,256);a.addColorStop(0,B(i,.16)),a.addColorStop(.5,i),a.addColorStop(1,en(i,.1)),r.fillStyle=a,r.fillRect(0,0,512,256);let o=e=>{for(let t of[-1,1])r.save(),r.translate(256,0),r.scale(t,1),e(t),r.restore()};if(e===`belly`&&(U(r,256,246,92,88),r.fillStyle=B(n.belly,.1),r.fill()),e===`stripes`){r.fillStyle=n.deep;for(let[e,t]of[[0,74],[-26,52],[26,52]])tn(r,[256+e-8,8,256+e+8,8,256+e,8+t]),r.fill();o(()=>{for(let e of[100,140,180])tn(r,[256,e-11,256,e+11,150,e]),r.fill()})}if(e===`mask`&&(U(r,256,250,100,74),r.fillStyle=`#fff`,r.fill()),e===`spots`)for(let e=0;e<22;e++){let i=V(e,3)*512,a=V(e,8)*110+6;t!==`cap`&&(U(r,i,a,9+V(e,5)*12,8+V(e,6)*9),r.fillStyle=n.deep,r.fill())}if(e===`koi`){r.fillStyle=`#fff6ea`,r.fillRect(0,0,512,256);for(let[e,t,i,a]of[[256,30,62,1],[110,90,54,2],[420,110,50,3],[30,200,44,4],[480,20,40,5],[190,226,28,6]])nn(r,e,t,i,a,0,6),r.fillStyle=n.body,r.fill()}if(e===`bands`&&(r.fillStyle=z,o(()=>{r.fillRect(120,60,200,34),r.fillRect(120,132,200,34),r.fillRect(120,204,200,34)})),e===`foam`){r.fillStyle=`#fff`,r.beginPath(),r.moveTo(0,0);for(let e=0;e<=512;e+=32)r.quadraticCurveTo(e-16,74+e/32%2*22,e,52);r.lineTo(512,0),r.closePath(),r.fill();for(let e=0;e<18;e++)U(r,V(e,2)*512,90+V(e,4)*60,3+V(e,7)*6),r.fill()}if(e===`panel`){r.strokeStyle=n.deep,r.lineWidth=5;for(let e of[128,384])r.beginPath(),r.moveTo(e,0),r.lineTo(e,256),r.stroke();H(r,30,90,70,60,8),r.stroke(),r.fillStyle=n.deep;for(let e=0;e<4;e++)r.fillRect(42,100+e*12,46,5)}if(e===`cosmos`){let e=r.createLinearGradient(0,0,512,256);e.addColorStop(0,en(n.body,.5)),e.addColorStop(.3,`#2b1b66`),e.addColorStop(.6,n.deep),e.addColorStop(.85,`#5b2a8f`),e.addColorStop(1,en(n.body,.5)),r.fillStyle=e,r.fillRect(0,0,512,256);for(let e=0;e<9;e++){let t=V(e,11)*512,n=V(e,12)*256,i=r.createRadialGradient(t,n,2,t,n,60);i.addColorStop(0,e%2?`rgba(255,120,220,.4)`:`rgba(80,200,255,.4)`),i.addColorStop(1,`rgba(0,0,0,0)`),r.fillStyle=i,r.fillRect(t-60,n-60,120,120)}for(let e=0;e<70;e++){r.fillStyle=e%5?`#fff`:`#ffe28a`;let t=1+V(e,9)*2.4;e%6?U(r,V(e,1)*512,V(e,2)*256,t):rn(r,V(e,1)*512,V(e,2)*256,8,4,.25),r.fill()}}if(e===`none`&&t===`drop`){r.fillStyle=B(i,.3);for(let e=0;e<9;e++)U(r,40+V(e,21)*430,150+V(e,22)*90,3+V(e,23)*5),r.fill()}}))}(r.mark??`none`,r.head,s);let d=e=>()=>{let t=new E4;return e(t),t.pos.length?t.geo():new hu},f=e=>e.getAttribute(`position`)?e:null;this.swap(this.m.bits,f(t8.get(`B`+e.skin+c+u,d(e=>function(e,t,n,r,i){let a=n.h,o=(e,t,r=0)=>cb(n,e,t,r),s=o(tb*.62,a*.8);if(t.head===`shark`){e.add(y4([-15,0,15,0,-13,27,-18,25],7),r.body,{p:[0,a-6,-4],r:[0,tb,0]});for(let t=-3;t<=3;t++){let n=o(t*.19,11,.5);e.add(g4(2.7,5.5,5),`#ffffff`,{p:n,r:[eb,t*.19,0]})}}if(t.head===`cap`){e.add(v4([0,-4,26,-4,41,0,44,6,40,18,29,29,14,35,0,37],22),r.body,{p:[0,40,0],gl:.7});for(let[t,n,r]of[[.3,12,7],[1.5,16,6],[2.7,11,7.5],[-.8,20,6],[-2,13,6],[0,30,6]]){let i=[44,42,40,33,25,12][Math.min(5,n/6|0)];e.add(J(10),`#fff4d6`,{p:[Math.sin(t)*i*.97,40+n,Math.cos(t)*i*.97],s:[r,r*.8,r]})}e.add(X(27,34,3,18),B(r.body,.6),{p:[0,37,0]})}if(t.head===`spiky`)for(let t=0;t<4;t++)for(let n=0;n<9;n++){let i=(n+t%2/2)/9*eb*2+.35,a=10+t*14;if(Math.abs(Math.sin(i/2))<.52&&a<50)continue;let s=o(i,a,1);e.add(g4(3.6,11,6),r.deep,{p:s,r:[Math.cos(i)*(tb-(a-28)*.025),0,-Math.sin(i)*(tb-(a-28)*.025)]})}if(t.head===`wave`&&!i)for(let[t,n,r]of[[-31,a-3,8],[-39,a-10,6.5],[-22,a+1,6]])e.add(J(12),`#ffffff`,{p:[t,n,0],s:r});if(t.head===`snout`){e.add(J(16),B(r.body,.14),{p:[0,15,27],s:[21,13,17]}),e.pair(J(8),z,{p:[7,20,42],s:[2.4,1.8,1.8]}),e.pair(g4(2.4,6,5),`#ffffff`,{p:[11,4,36],r:[eb,0,0]});for(let t=0;t<4;t++)e.add(g4(5,12,6),r.deep,{p:[0,56-t*13,-20-Math.sin(t*.9)*14],r:[-.7-t*.3,0,0]})}if(t.head===`box`){e.pair(X(7,7,5,12),`#a9bccb`,{p:[30.5,26,0],r:[0,0,tb]});for(let t of[-20,20])e.add(J(8),`#a9bccb`,{p:[t,46,26],s:2})}if(t.head===`skull`)for(let t=-2;t<=2;t++)e.add(Y(6.6,7,4,1.5),`#ffffff`,{p:o(t*.27,5,-.6),r:[0,t*.27,0]});if(t.mark===`spines`)for(let t=0;t<5;t++)for(let n=0;n<8;n++){let r=n/8*eb*2+t%2*.39,i=8+t*14;if(Math.cos(r)>.35&&i<58)continue;let a=o(r,i,1);e.add(g4(1.3,6,4),`#fff4d6`,{p:a,r:[Math.cos(r)*tb,0,-Math.sin(r)*tb]})}switch(t.ear){case`cat`:e.pair(y4([-11,0,11,0,3,23],9),r.body,{p:[21,a-15,0],r:[0,0,-.38],sway:.4}),e.pair(y4([-6,0,6,0,2,13],3),`#ff9fb5`,{p:[21.5,a-11,4.5],r:[0,0,-.38],sway:.4});break;case`fox`:e.pair(y4([-13,0,12,0,4,32],9),r.body,{p:[22,n.seat-3,0],r:[0,0,-.42],sway:.5}),e.pair(y4([-7,0,7,0,2.5,19],3),`#ffffff`,{p:[23,n.seat+2,4.5],r:[0,0,-.42],sway:.5});break;case`bunny`:e.pair(J(14),r.body,{p:[13,a+18,-2],s:[8.5,27,6],r:[0,0,-.2],sway:1.2}),e.pair(J(12),`#ff9fc4`,{p:[13,a+18,2.8],s:[4.8,20,2.5],r:[0,0,-.2],sway:1.2});break;case`horns`:e.pair(g4(6.5,25,10),`#ffe9b8`,{p:[19,a-1,-4],r:[-.35,0,-.4]});break;case`gills`:for(let[t,n]of[[0,.5],[1,0],[2,-.5]])e.pair(J(10),t%2?`#ff5f9a`:`#ff86b4`,{p:[s[0]+12,26+n*26,-2],s:[15,4.5,4],r:[0,0,n],sway:.7});break;case`bug`:e.pair(X(1.4,1.4,20,6),z,{p:[10,a+7,4],r:[.15,0,-.35],sway:.8}),e.pair(J(10),r.deep,{p:[13.5,a+18,5.5],s:4.5,sway:.8}),e.pair(J(12),`#e6f8ff`,{p:[27,12,-30],s:[17,11,2.4],r:[0,.5,.5],sway:1,gl:1});break;case`antenna`:i||(e.add(X(1.6,1.6,16,6),`#a9bccb`,{p:[0,a+7,0]}),e.add(J(12),`#ff5a4e`,{p:[0,a+18,0],s:6,em:.6,gl:1}));break;case`halo`:e.add(_4(43,3.2,40),`#ffc94a`,{p:[0,30,-12],r:[-.1,0,0],em:.6,gl:1});for(let t=0;t<8;t++){let n=t/8*Math.PI*2+.39;e.add(J(8),`#ffe28a`,{p:[Math.cos(n)*50,30+Math.sin(n)*50,-13],s:t%2?2.6:3.8,em:.8})}e.add(J(10),`#ff9be0`,{p:[31,60,-10],s:6.5,gl:1});break;case`flower`:for(let t=0;t<6;t++)e.add(J(8),`#ff8fc7`,{p:[13+Math.cos(t*eb/3)*7,a-4,6+Math.sin(t*eb/3)*7],s:[5,3,5]});e.add(J(8),`#ffcf1f`,{p:[13,a-2,6],s:4});break;case`whisker`:e.pair(X(1,2,26,6),r.deep,{p:[s[0]+14,16,22],r:[.2,0,1.9],sway:.8}),e.add(y4([-12,0,13,0,-8,19,-15,16],4),`#ff7a2f`,{p:[0,a-4,-2],r:[0,tb,0]});break;case`tentacle`:for(let t=0;t<6;t++){let n=tb+(t+.5)/6*eb;e.add(v4([0,-22,3,-21,6,-8,7.5,4,0,6],8),t%2?r.body:r.deep,{p:[Math.sin(n)*25,8,Math.cos(n)*25],r:[-Math.cos(n)*.5,0,Math.sin(n)*.5],sway:.8})}}}(e,r,l,s,c?o.hat:``))))),this.swap(this.m.hat,o.hat===`none`?null:t8.get(`A`+e.hat,d(e=>function(e,t,n,r){let i={gl:.5};switch(t){case`cap`:e.at([0,0,0],[0,.35,-.1]),e.add(v4([27,0,28.5,1,28,10,22,21,11,27,0,29],20),n),e.add(y4([-20,0,20,0,17,16,8,23,-8,23,-17,16],4),n,{p:[0,2,22],r:[tb-.12,0,0]}),e.add(J(8),r,{p:[0,29,0],s:[4,2.5,4]}),e.add(J(12),r,{p:[0,13,25],s:[9,8,3],r:[-.4,0,0]});break;case`beanie`:e.add(v4([0,0,28,0,29,8,26,20,16,30,0,34],20),n),e.add(_4(28,4.5,24),r,{p:[0,3,0],r:[tb,0,0]}),e.add(J(12),r,{p:[0,38,0],s:9}),e.add(_4(26.5,2,24),r,{p:[0,15,0],r:[tb,0,0]});break;case`boat`:e.add(y4([-19,0,19,0,31,19,-31,19],24,2.5),n,{p:[0,-4,0]}),e.add(y4([-15,0,15,0,0,25],11,1.5),n,{p:[0,12,0],to:r}),e.add(Y(47,2.5,25,1),r,{p:[0,13,0]});break;case`phones`:e.add(_4(30,3.5,24,eb),r,{p:[0,-8,0]}),e.pair(X(12,12,10,16),n,{p:[32,-12,0],r:[0,0,tb],...i}),e.pair(X(7.5,7.5,3,14),r,{p:[38,-12,0],r:[0,0,tb]});break;case`goggles`:e.add(_4(30.5,3,26),z,{p:[0,0,0],r:[tb+.12,0,0]}),e.pair(X(10,10,8,16),n,{p:[11,7,24],r:[tb-.5,0,0],...i}),e.pair(J(14),r,{p:[11,9,27.5],r:[-.5,0,0],s:[7.2,7.2,3],gl:1});break;case`bucket`:e.at([0,0,0],[.05,0,.1]),e.add(v4([33,-3,34,0,27,28,0,29],20),n,{gl:1}),e.add(_4(33.5,2,24),r,{p:[0,-2,0],r:[tb,0,0]}),e.add(_4(28,1.6,24),r,{p:[0,25,0],r:[tb,0,0]}),e.add(_4(32,1.5,18,eb),r,{p:[0,0,0],r:[-.75,0,eb]});break;case`duck`:e.add(J(16),n,{p:[0,15,-3],s:[20,14,23]}),e.add(J(16),n,{p:[0,34,11],s:13}),e.add(J(10),r,{p:[0,31,25],s:[8,3,8]}),e.pair(J(8),z,{p:[6,38,21.5],s:2.4,em:1}),e.pair(J(10),en(n,.1),{p:[19,17,-6],s:[4,8,14]}),e.add(g4(6,12,8),n,{p:[0,22,-26],r:[-1,0,0]});break;case`crown`:e.at([0,0,0],[0,0,.1]),e.add(v4([24,0,27.5,0,29,12,26.5,12],20),n,{gl:1});for(let t=0;t<7;t++){let i=t/7*eb*2;e.add(g4(7,17,4),n,{p:[Math.sin(i)*27,18,Math.cos(i)*27],r:[0,i,0],gl:1}),e.add(J(8),r,{p:[Math.sin(i)*27.5,27,Math.cos(i)*27.5],s:3.4,gl:1}),e.add(J(8),t%2?`#25c5ff`:r,{p:[Math.sin(i+.45)*28.5,6,Math.cos(i+.45)*28.5],s:3,gl:1})}break;case`cloud`:for(let[t,r,i,a]of[[0,32,0,16],[-18,27,2,12],[18,27,1,12.5],[-7,26,11,12],[9,26,-10,12],[30,25,0,8]])e.add(J(14),n,{p:[t,r,i],s:a,to:`#ffffff`,sway:1.5});for(let[t,n]of[[-12,4],[4,8],[16,-2]])e.add(J(8),r,{p:[t,8,n],s:[2.2,4,2.2],gl:1,sway:1.5});break;case`snorkel`:e.add(_4(30.5,2.6,26),z,{p:[0,-5,0],r:[tb,0,0]}),e.add(Y(42,18,8,7),n,{p:[0,7,25],r:[-.4,0,0]}),e.add(Y(35,12,4,5),r,{p:[0,9,28.5],r:[-.4,0,0],gl:1}),e.add(X(3.4,3.4,46,10),n,{p:[34,10,0]}),e.add(X(4.4,4.4,9,10),`#ff5a4e`,{p:[34,34,0]});break;case`captain`:e.at([0,0,0],[0,0,-.06]),e.add(X(27.5,27.5,10,22),r,{p:[0,4,0]}),e.add(v4([0,0,26,0,36,10,34,16,0,19],22),n,{p:[0,8,0]}),e.add(y4([-20,0,20,0,13,13,-13,13],3),z,{p:[0,0,23],r:[tb+.2,0,0],gl:1}),e.add(J(10),`#ffcf1f`,{p:[0,10,29],s:[5,6,3],gl:1}),e.add(_4(28,1.3,24),`#ffcf1f`,{p:[0,0,0],r:[tb,0,0]});break;case`visor`:e.add(_4(30,4,26),r,{p:[0,-1,0],r:[tb,0,0]}),e.add(v4([31,0,45,-3,46,-1,31,4],24),n,{p:[0,3,4],s:[.86,1,1],em:.35,gl:1});break;case`helm`:e.add(v4([28,-10,30,-8,30,8,25,21,12,29,0,31],20),n,{gl:1}),e.add(Y(5,34,4,1.5),en(n,.2),{p:[0,2,29]}),e.pair(Y(17,4,4,1.5),z,{p:[12,-1,28],r:[0,.4,0]});for(let t=0;t<6;t++)e.add(J(10),r,{p:[0,33+Math.sin(t*.6)*8,12-t*8],s:[5,8,7],sway:.5});break;case`cone`:e.at([0,0,0],[0,0,.13]),e.add(g4(21,50,18),n,{p:[0,25,0]});for(let[t,n]of[[8,19],[22,13],[35,7.5]])e.add(_4(n,2.2,18),r,{p:[0,t,0],r:[tb,0,0]});e.add(J(10),r,{p:[0,51,0],s:6})}e.home()}(e,o.hat,o.a,o.b))));let p=ab(l,l.seat)*l.sx/26*(c?1.03:1);this.m.hat.position.set(0,l.seat,0),this.m.hat.scale.set(p,Math.min(1.1,p),p*(l.sz/l.sx)),this.mats.cloth.uniforms.map.value=function(e,t,n,r){return pb.get([`c`,e,t,n,r].join(),()=>t3(512,256,i=>{let a=e=>{i.fillStyle=e,i.fillRect(0,0,512,256)},o=(e,t,n,r,a)=>{i.fillStyle=e,i.fillRect(t,n,r,a)},s=(e,t,n)=>o(t,0,e,512,n),c=(e,r)=>{H(i,e,r,58,40,9),i.fillStyle=B(t,.15),i.fill(),i.strokeStyle=n,i.lineWidth=3,i.setLineDash([7,5]),i.stroke(),i.setLineDash([])};switch(a(t),e){case`tee`:a(r),o(t,0,26,512,126),s(26,n,8),o(en(n,.1),0,150,512,106),s(150,`#fff`,5),i.font=`400 64px 'Bagel Fat One'`,i.textAlign=`center`,i.fillStyle=n,i.fillText(`04`,256,118);break;case`overalls`:a(`#fff4e2`);for(let e=0;e<7;e++)s(6+e*26,`#ff8a7c`,10);o(t,0,150,512,106),H(i,178,70,156,110,14),i.fillStyle=t,i.fill();for(let e of[186,306])o(t,e,0,24,84),U(i,e+12,88,10),i.fillStyle=n,i.fill();for(let e of[20,460])o(t,e,0,26,160);i.strokeStyle=B(t,.5),i.lineWidth=3,i.setLineDash([8,6]),i.strokeRect(188,104,136,66),i.setLineDash([]),c(226,112);break;case`hoodie`:s(214,en(t,.12),42),H(i,176,130,160,66,26),i.fillStyle=en(t,.1),i.fill();for(let e of[236,270])o(n,e,0,7,66);break;case`stripe`:for(let e=0;e<5;e++)s(30+e*40,n,19);s(226,`#274a8a`,30),tn(i,[196,0,316,0,256,84]),i.fillStyle=`#274a8a`,i.fill(),tn(i,[214,0,298,0,256,58]),i.fillStyle=`#fff`,i.fill();break;case`coat`:o(en(t,.1),246,0,20,256);for(let e of[40,96,152,208])U(i,284,e,9),i.fillStyle=n,i.fill();s(232,B(t,.3),10);for(let e of[150,330])H(i,e,150,60,16,6),i.fillStyle=en(t,.18),i.fill();break;case`jacket`:o(n,0,0,90,256),o(n,422,0,90,256),o(n,249,0,14,256),s(222,n,34),s(234,t,8),i.font=`400 92px 'Bagel Fat One'`,i.textAlign=`center`,i.fillStyle=n,i.fillText(`S`,330,130);for(let e of[40,90,140,190])U(i,256,e,6),i.fillStyle=z,i.fill();break;case`floral`:for(let e=0;e<26;e++){let t=V(e,2)*512,r=V(e,3)*210;for(let a=0;a<5;a++)U(i,t+Math.cos(a*1.257)*11,r+Math.sin(a*1.257)*11,9),i.fillStyle=e%3?n:`#ff5a4e`,i.fill();U(i,t,r,6),i.fillStyle=`#fff`,i.fill()}o(en(t,.2),250,0,12,214),s(214,`#fff4d6`,42);break;case`vest`:a(`#3b3370`),o(t,60,0,170,214),o(t,282,0,170,214);for(let e of[110,380])o(n,e,0,16,214);s(110,n,12),s(214,en(t,.3),42);break;case`happi`:o(n,214,0,26,256),o(n,272,0,26,256),o(`#ffffff`,240,0,32,256),s(140,`#e6394a`,30),i.fillStyle=n;for(let e=0;e<8;e++)i.beginPath(),i.arc(e*64+32,256,34,Math.PI,0),i.fill();break;case`suit`:s(0,n,16),s(150,n,14),s(220,en(t,.16),36),H(i,206,48,100,66,12),i.fillStyle=en(t,.22),i.fill();for(let[e,t]of[[228,`#ff5a4e`],[256,`#ffcf1f`],[284,`#25c5ff`]])U(i,e,80,9),i.fillStyle=t,i.fill();o(n,90,0,14,256),o(n,408,0,14,256);break;case`tux`:tn(i,[196,0,316,0,256,190]),i.fillStyle=n,i.fill();for(let e of[70,104,138])U(i,256,e,6),i.fillStyle=z,i.fill();i.strokeStyle=B(t,.25),i.lineWidth=7;for(let e of[-1,1])i.beginPath(),i.moveTo(256+e*62,0),i.lineTo(256+e*4,190),i.stroke();U(i,340,60,10),i.fillStyle=`#ff5a4e`,i.fill();break;case`armor`:for(let e of[60,120,180])s(e,en(t,.35),6),s(e+6,B(t,.5),6);o(B(t,.4),250,0,12,256),tn(i,[216,40,296,40,296,84,256,120,216,84]),i.fillStyle=n,i.fill(),s(214,`#7a4a1c`,24),U(i,256,226,15),i.fillStyle=`#ffcf1f`,i.fill();break;case`bones`:i.strokeStyle=i.fillStyle=n,i.lineCap=`round`,i.lineWidth=15,o(n,248,14,16,200);for(let e of[44,84,124])i.beginPath(),i.moveTo(178,e+14),i.quadraticCurveTo(256,e-16,334,e+14),i.stroke();U(i,256,212,44,18),i.fill()}let l=i.createLinearGradient(0,0,0,256);l.addColorStop(0,`rgba(255,255,255,.1)`),l.addColorStop(1,`rgba(16,36,62,.16)`),i.fillStyle=l,i.fillRect(0,0,512,256)}))}(a.cut,a.a,a.b,s.body),this.swap(this.m.torso,t8.get(`torso`,()=>m8(n8.clone().rotateY(Math.PI)))),this.swap(this.m.extra,f(t8.get(`E`+e.outfit+(r.tail??``)+u,d(e=>{(function(e,t,n,r){switch(t){case`hoodie`:e.add(_4(14,6.5,18),n,{p:[0,47,-2],r:[Tb-.25,0,0]}),e.add(J(12),en(n,.06),{p:[0,42,-15],s:[15,12,9]});break;case`stripe`:e.add(_4(13.5,3.6,18),`#e6394a`,{p:[0,47,0],r:[Tb,0,0]}),e.pair(J(8),`#e6394a`,{p:[4,40,16],s:[3.4,6,2.4],r:[0,0,.4]});break;case`coat`:e.add(v4([25,5,26,6,20.5,26,19,26],20),n,{to:B(n,.05)}),e.add(_4(14,4,18),r,{p:[0,48,0],r:[Tb,0,0]});break;case`jacket`:e.add(_4(14,4,18),r,{p:[0,47,0],r:[Tb,0,0]}),e.add(_4(20,3.2,20),r,{p:[0,18,0],r:[Tb,0,0]});break;case`floral`:e.pair(Y(11,3,9,1.2),B(n,.2),{p:[7,48,11],r:[.5,.3,.3]});break;case`vest`:e.add(Y(26,28,12,5),en(n,.1),{p:[0,34,-21]}),e.add(Y(20,6,3,1.2),r,{p:[0,38,-27.5],em:.7}),e.pair(X(6,7,6,12),n,{p:[17,45,0],r:[0,0,-.5]});break;case`happi`:e.add(v4([26,8,27,9,20.5,27,19,27],20),n),e.add(_4(20.5,2.8,20),`#e6394a`,{p:[0,28,0],r:[Tb,0,0]});break;case`suit`:e.add(_4(16,5,20),r,{p:[0,47,0],r:[Tb,0,0],gl:1}),e.add(Y(30,32,13,5),B(n,.1),{p:[0,34,-22]}),e.pair(X(5,5,26,10),r,{p:[8,34,-30],gl:1});break;case`tux`:e.pair(h8(),`#ff5a4e`,{p:[1,45,15.5],s:1}),e.add(J(8),en(`#ff5a4e`,.2),{p:[0,45,16.5],s:2.6});break;case`armor`:e.pair(J(12),n,{p:[19,44,0],s:[9.5,8,10],gl:1}),e.add(_4(14,3.5,18),en(n,.2),{p:[0,47,0],r:[Tb,0,0],gl:1}),e.add(Y(27,34,2,1),r,{p:[0,26,-21],r:[.16,0,0],sway:.5});break;case`overalls`:e.pair(J(8),r,{p:[8.5,40,17],s:[2.6,2.6,1.6],gl:1});break;case`tee`:e.add(_4(13.5,2.2,18),r,{p:[0,48,0],r:[Tb,0,0]})}})(e,a.cut,a.a,a.b),r.tail&&function(e,t,n){t===`cat`?e.add(_4(15,3.8,18,eb*1.1),n.body,{p:[0,34,-20],r:[0,tb,-.4],sway:1}):t===`fox`?(e.add(J(14),n.body,{p:[0,33,-30],s:[10,11,21],r:[.75,0,0],sway:1}),e.add(J(12),`#ffffff`,{p:[0,45,-42],s:[6.8,7,10],r:[.8,0,0],sway:1})):t===`fin`?e.add(y4([0,-3,12,17,21,19,15,1,21,-17,12,-15,0,3],5),n.deep,{p:[0,30,-15],r:[0,tb,0],sway:.8}):t===`dragon`?(e.add(g4(9,42,10),n.body,{p:[0,22,-30],r:[-1.9,0,0],sway:.6}),e.add(y4([-8,0,0,13,8,0,0,-4],4),`#ffcf1f`,{p:[0,17,-50],r:[-tb,0,0],sway:.6})):t===`sting`?(e.add(J(14),`#ffcf1f`,{p:[0,26,-20],s:[12,11,15]}),e.add(_4(11,3,16),z,{p:[0,26,-22]}),e.add(g4(3.5,12,8),z,{p:[0,25,-39],r:[-tb,0,0]})):t===`puff`&&e.add(J(12),`#ffffff`,{p:[0,26,-19],s:9})}(e,r.tail,s)}))));let m=[`hoodie`,`coat`,`jacket`,`happi`,`suit`,`tux`,`stripe`,`bones`,`armor`].includes(a.cut),h=[`suit`,`overalls`,`tux`,`bones`,`armor`].includes(a.cut)?a.a:a.cut===`tee`?s.body:en(a.a===`#ffffff`?`#5d7ea6`:a.a,.3);this.limbs.paint(m?a.a:s.body,m?a.b:s.body,h,[`suit`,`armor`].includes(a.cut)?a.b:s.body,a.cut===`armor`?`#9fb0bd`:a.b,a.b===`#ffffff`?`#c9d9e3`:`#ffffff`)}arm(e,t,n){let r=e?e+t+n:``;if(r===this.gunKey)return;if(this.gunKey=r,!e){this.gun.visible=!1;return}let i=wb(t);this.swap(this.m.gun,Cb(e,n,!!i));let a=this.mats.plain;i&&(a=this.mats.wrap??=l4(),a.uniforms.map=i.uniforms.map,a.uniforms.uFlash=this.flash,a.uniforms.uAlpha=this.alpha,this.prevAlpha<1&&(a.transparent=!0)),this.m.gun.material=a}update(e){this.dress(e.look,e.team);let{t}=e,n=e.aim!=null,r=e.anim??`idle`,i=C6();E6.idle(t,i),r!==`idle`&&(Object.assign(i,C6()),(E6[r]??E6.idle)(e.at??t,i)),this.arm(e.weapon&&(n||i.gun!=null)?e.weapon:void 0,e.wrap??`wrap.stock`,e.team??`#ff7a2f`);let a=e.alpha??1;if(a!==this.prevAlpha){this.prevAlpha=a,this.alpha.value=a;for(let e of[this.mats.skin,this.mats.cloth,this.mats.plain,this.mats.wrap])e&&(e.transparent=a<1);for(let e of this.m.lines)e.visible=a>=1}this.flash.value=(e.hurt??0)>0?.85:0;let o=r===`spin`?(e.at??t)*11:0,s=o?1:Math.abs(i.sx),c=-i.y,l=this.hips;l.position.set(0,c,0),l.scale.set(s,i.sy,s);let u=u8.has(r)?i.lean:0,d=u8.has(r)?0:-i.lean;if(l.rotation.set(u,o,d,`YXZ`),i.rot&&r===`flip`){l.position.y+=52,l.rotation.x=-i.rot*-1;let e=Math.cos(l.rotation.x),t=Math.sin(l.rotation.x);l.position.y-=52*e,l.position.z-=52*t}else l.rotation.z-=i.rot;this.root.rotation.y=e.yaw??0;let f=u8.has(r)||r===`clap`,p=n?0:Math.sin(t*.7+this.seed)*.12;this.headG.position.set(i.hx*.5,Eb-i.hy,0),this.headG.rotation.set(f?i.head*(r===`laugh`?1:.8):n?.04:0,p+(i.hx?.3*i.hx/-7:0),f?0:-i.head);let m=i.eyes===`open`&&(e.blink??+(V(Math.floor(t*1.3),5)>.8&&t*1.3%1<.16)),h=this.flash.value||m?`shut`:i.eyes,g=this.flash.value?`grit`:i.mouth,_=h+g;_!==this.expr&&(this.expr=_,this.mats.face.uniforms.map.value=function(e,t,n,r,i,a){return pb.get([`f`,e,t,n,r,i,a].join(),()=>t3(256,256,o=>{o.scale(256/54,256/54),o.translate(27,27),o.lineCap=o.lineJoin=`round`,function(e,t,n,r,i,a,o){let s=parseInt(o.slice(1,3),16)*.3+parseInt(o.slice(3,5),16)*.59+parseInt(o.slice(5,7),16)*.11<70?`#0a1424`:z,c=t===`top`?13.5:11;if(r===`mask`)for(let t of[-1,1])e.beginPath(),e.moveTo(0,-4),e.quadraticCurveTo(t*10,-10,t*25,0),e.quadraticCurveTo(t*20,18,0,20),e.closePath(),e.fillStyle=`#ffffff`,e.fill();if(r===`blush`||[`round`,`dot`].includes(t))for(let t of[-1,1])U(e,t*18.5,5.5,4.4,2.6),e.fillStyle=r===`blush`?`rgba(255,90,130,.55)`:B(o,.38),e.fill();if(t===`visor`){H(e,-23,-15,46,20,8),e.fillStyle=`#0d1b30`,e.fill(),e.strokeStyle=`#33506f`,e.lineWidth=2,e.stroke(),e.fillStyle=e.strokeStyle=`#25f0c8`,e.lineWidth=3.4;for(let t of[-1,1])i===`happy`?(e.beginPath(),e.arc(t*10,-3,4.6,Math.PI*1.1,-.1*Math.PI),e.stroke()):(H(e,t*10-3.5,i===`shut`?-6:-11,7,i===`shut`?2.4:i===`wide`?13:11,2.6),e.fill());e.fillStyle=`rgba(255,255,255,.18)`,tn(e,[-18,-14,-8,-14,-14,4,-21,4]),e.fill()}else for(let n of[-1,1]){let r=n*c;if(e.strokeStyle=s,e.fillStyle=s,e.lineWidth=2.6,i===`shut`)e.beginPath(),e.moveTo(r-5.5,-4),e.quadraticCurveTo(r,0,r+5.5,-4),e.stroke();else if(i===`happy`)e.beginPath(),e.arc(r,-2,5.6,Math.PI*1.08,-.08*Math.PI),e.lineWidth=3,e.stroke();else{let a=i===`wide`?1.14:1;if(t===`hollow`)U(e,r,-5,6.6*a,8*a),e.fill(),U(e,r,-4,2.3),e.fillStyle=`#ffcf1f`,e.fill();else if(t===`dot`)U(e,r,-5,3.8*a,5*a),e.fill(),e.fillStyle=`#fff`,U(e,r+1.2,-6.8,1.5),e.fill();else{let i=(t===`big`||t===`top`?9.4:7.6)*a,c=i*1.14;if(U(e,r,-5,i+1,c+1),e.fill(),U(e,r,-5,i-.5,c-.5),e.fillStyle=`#fff`,e.fill(),t===`star`)U(e,r,-5,i-.5,c-.5),e.fillStyle=`#1c1340`,e.fill(),rn(e,r,-5,5.6,4,.34),e.fillStyle=`#ffe28a`,e.fill();else{let a=r-n*i*.1,l=-4.5;U(e,a,l,i*.72,c*.78),e.fillStyle=s,e.fill(),U(e,a,l+i*.34,i*.5,i*.36),e.fillStyle=Et(en(o,.35),`#2f7bff`,.3),e.fill(),t===`slit`&&(U(e,a,l,i*.56,c*.62),e.fillStyle=`#ffd23a`,e.fill(),U(e,a,l,i*.2,c*.6),e.fillStyle=s,e.fill()),e.fillStyle=`#fff`,U(e,a+i*.26,l-c*.34,i*.27),e.fill(),U(e,a-i*.3,l+c*.28,i*.13),e.fill()}}}e.strokeStyle=s,e.lineWidth=2.3,t===`angry`?(e.lineWidth=3.4,e.beginPath(),e.moveTo(r-n*7,-11.5),e.lineTo(r+n*7.5,-16.5),e.stroke()):t!==`top`&&t!==`hollow`&&(e.beginPath(),e.arc(r+n,-5-(i===`wide`?9.5:7.5),6,-2.2+n*.15,-.95+n*.15),e.stroke())}let l=t===`visor`?13:7;if(e.strokeStyle=s,e.lineWidth=2.5,n===`skull`)e.fillStyle=s,tn(e,[-2.4,5,0,1,2.4,5]),e.fill();else if((r===`mask`||n===`round`&&t===`slit`)&&(U(e,0,4.5,2.6,1.9),e.fillStyle=s,e.fill()),a===`open`)e.beginPath(),e.moveTo(-8.5,l),e.quadraticCurveTo(0,l+3,8.5,l),e.quadraticCurveTo(7.5,l+10.5,0,l+10.5),e.quadraticCurveTo(-7.5,l+10.5,-8.5,l),e.closePath(),e.fillStyle=`#3a1024`,e.fill(),e.save(),e.clip(),U(e,0,l+10,6,4.2),e.fillStyle=`#ff6f7d`,e.fill(),e.restore(),e.stroke();else if(a===`grit`){H(e,-7.5,l,15,7,2.6),e.fillStyle=`#fff`,e.fill(),e.stroke(),e.lineWidth=1.4;for(let t of[-2.5,2.5])e.beginPath(),e.moveTo(t,l),e.lineTo(t,l+7),e.stroke()}else e.beginPath(),e.moveTo(-5.5,l+2),e.quadraticCurveTo(0,l+(a===`flat`?2.4:7.5),5.5,l+2),e.stroke()}(o,e,t,n,r,i,a)}))}(this.skin.eye,this.skin.head,this.skin.mark??`none`,h,g,this.body));let v=r===`run`||r===`surf`,y=(e.at??t)*13,b=bb[e.weapon??``]??bb.fizzer,x=f8[0],S=f8[1];if(p8(x,i.lh,-1),p8(S,i.rh,1),v&&!e.weapon&&(x.set(-25,34+Math.sin(y)*5,Math.sin(y)*17),S.set(25,34-Math.sin(y)*5,-Math.sin(y)*17)),this.gun.visible=!!this.gunKey){let a=this.gun,o=e.recoil??0;if(n){let n=b.pitch!=null,r=+!!e.firing;a.rotation.set(0,-Tb,n?e.weapon===`slab`?b.pitch:b.pitch+Math.sin(t*22)*.3*r:(e.pitch??0)+o*.12),a.position.set(9,(n?41:36)+(v?Math.abs(Math.sin(y))*-2:0),15-o*7),e.weapon===`flick`&&(a.rotation.y+=Math.sin(t*22)*.5*r),e.weapon===`backspin`&&r&&(a.rotation.x=t*20)}else i.gun<-1?(a.position.copy(S),a.rotation.set(0,0,-i.gun-.1)):(a.position.set(-15,27-i.hy,25),a.rotation.set(0,-.32,.34+(i.gun+.3)));if(a.scale.setScalar(.92),a.updateMatrix(),n||i.gun>=-1){let t=f8[2].set(0,-5,0).applyMatrix4(a.matrix),i=f8[3].set(b.fore[0],b.fore[1]-5,0).applyMatrix4(a.matrix);n?(S.copy(t),r!==`surf`||e.firing?x.copy(i):x.set(-36,52,4)):r===`idle`?(x.copy(t),S.copy(i)):S.copy(t)}}let C=this.limbs,w=f8[4],T=f8[5];for(let[e,t,n]of[[0,x,-1],[1,S,1]])w.set(15*n,43,0),T.addVectors(w,t).multiplyScalar(.5),T.x+=n*9,T.y-=7,C.tube(e,w,T,t,5.2,4.6),C.stamp(e,s8,t.x,t.y,t.z,n>0?-.5:.5,0,n);for(let[e,t,n]of[[2,i.lf,-1],[3,i.rf,1]]){let i=t[0],a=-t[1],o=0,s=0;if(r===`run`){let e=Math.sin(y)*(n<0?1:-1);i=9.5*n,o=e*17,a=Math.max(0,Math.cos(y)*(n<0?1:-1)*13),s=-e*.35+a*.03}else r===`surf`?(i=8*n,o=11*-n,a=0):r===`throne`?(o=24,a=Math.max(0,a+20),i=11*n):r===`float`&&(i=13*n,o=12,a=7);w.set(8.5*n,20,0),f8[6].set(i,a+7,o-1),T.addVectors(w,f8[6]).multiplyScalar(.5),T.z+=r===`throne`?16:3,r===`throne`&&(T.y+=8),C.tube(e,w,T,f8[6],7,6),C.stamp(e,c8,i,a,o,n*.16,s,n)}C.done()}dispose(){this.limbs.geo.dispose();for(let e of Object.values(this.mats))e?.dispose()}},f8=Array.from({length:7},()=>new K),p8=(e,t,n)=>{let r=t[0],i=-t[1],a=Math.max(0,1-Math.abs(r)/25);e.set(r,i,5+a*21+(i>66?-2:0))};function m8(e){let t=e.getAttribute(`position`).count,n=new Float32Array(t*3).fill(1),r=new Float32Array(t*4);for(let e=0;e<t;e++)r[e*4+1]=1,r[e*4+3]=.55;return e.setAttribute(`color`,new Tl(n,3)),e.setAttribute(`fx`,new Tl(r,4)),e}var h8=()=>Y(11,9,4,1.8),g8=.56,_8=30,v8=49*Math.PI/180,y8=(e=>{let t;return()=>t??=e()})(()=>{let e=new E4;e.add(X(20,23,6,16),`#5d7386`,{p:[0,3,0]}),e.add(X(3,3,26,8),`#9a6234`,{p:[0,16,0]}),e.add(v4([0,0,14,0,19,14,18,34,11,46,0,50],16),`#fbf3e2`,{p:[0,26,0]});for(let[t,n]of[[15,`#ff5a4e`],[10,`#ffffff`],[5.5,`#ff5a4e`]])e.add(X(t,t,2,18),n,{p:[0,46,18+(15-t)*.12],r:[Math.PI/2,0,0]});return e.add(J(14),`#ffd98a`,{p:[0,86,0],s:14}),e.pair(J(8),`#10243e`,{p:[5,88,13],s:2.2,em:1}),e.pair(X(3,3,22,8),`#9a6234`,{p:[24,58,0],r:[0,0,1.3]}),e.geo()}),b8=e=>{let t=new E4;return t.add(v4([0,0,17,0,20,4,15,11,6,14,0,14],16),e,{gl:1}),t.add(_4(18,2.5,18),`#33466a`,{p:[0,3,0],r:[Math.PI/2,0,0]}),t.add(J(10),`#ff5a4e`,{p:[0,15,0],s:5,em:.8}),t.geo()},x8=e=>{let t=new E4;return t.add(J(16),e,{s:[15,17,15],gl:1}),t.add(g4(5,7,8),en(e,.2),{p:[0,-18,0]}),t.add(_4(13,1.8,16),`#ffffff`,{r:[Math.PI/2,0,0]}),t.geo()},S8=e=>{let t=new E4;t.add(X(2.2,2.2,74,8),`#fbf3e2`,{p:[0,37,0]});for(let n=0;n<8;n++){let r=n/8*yt;t.add(y4([-17,0,17,0,0,40],3,1),n%2?`#fff6e2`:e,{p:[Math.sin(r)*40,56,Math.cos(r)*40],r:[-1.15,r,0],gl:.6})}return t.add(J(10),`#ffcf1f`,{p:[0,78,0],s:5}),t.geo()},C8=class{g;arena;cam=new cg(_8,2,40,5e3);bodies=[];blobs;rounds;dec;aim;sparks;objs=new Map;dolls=new Map;dead=!1;own=[];slow=16;constructor(e){this.g=e;let t=e.world.def.theme,n=xe.value;i4.uShade.value.copy(r4(t.night?`#8a86d8`:`#a7b4e0`)),i4.uGlow.value.set(1,t.night?.97:.99,t.night?.96:.94),i4.uFog.value.w=0,this.arena=new i6(e.world,e.grid,e.cols,n.quality);let r=this.arena.scene;this.dec=new g6(r),this.blobs=new d6(r),this.rounds=new d6(r,200,new Sm(1,12,9)),this.sparks=new x6(r),this.aim=new g6(r,12);for(let t of e.av){let e=new d8(1.5);e.root.scale.setScalar(g8),e.root.visible=!1,r.add(e.root),this.bodies.push({hero:e,yaw:t.team?-1.5:1.5,h:0})}}lift=(e,t)=>this.arena.heightAt(e,t);at(e,t,n=0){return f3(this.cam,e,this.lift(e,t)+n,t)}under(e,t){let n=this.g.av[this.g.me];return function(e,t,n,r){m3.set(t/P.w*2-1,1-n/P.h*2),p3.setFromCamera(m3,e);let i=p3.ray.origin,a=p3.ray.direction,o=a.y<-.001?(r-i.y)/a.y:4e3;return{x:i.x+a.x*o,y:i.z+a.z*o}}(this.cam,e,t,this.lift(n.x,n.y)+20)}place(e){let{cam:t,g:n}=this,r=n.cam.s,i=P.h/r/2/Math.tan(_8*Math.PI/360),a=()=>(Math.random()-.5)*e/r,o=n.cam.x+a(),s=n.cam.y+a();t.position.set(o,Math.sin(v8)*i,s+Math.cos(v8)*i),t.lookAt(o,8,s)}render(e){if(this.dead)return;let t=this.g,n=t.t;t.cols,i4.uT.value=n,this.slow=xt(this.slow,e*1e3,.03),this.place(t.shake),this.arena.step(e,+!!t.overflow);let{dec:r,blobs:i,rounds:a,sparks:o,aim:s}=this;r.begin(),i.begin(),a.begin(),o.begin(),s.begin();for(let e of t.fx.rings){let t=e.t/e.life,n=1-(1-t)**3,i=Math.max(2,e.r*n);r.put(p6.RING,e.x,this.lift(e.x,e.y)+1,e.y,i,i,e.c,1-t,Math.min(.9,(e.w*1.3*(1-t)+1.5)/i))}t.av.forEach((t,n)=>this.player(t,this.bodies[n],e)),this.shots(),this.things(e),this.guide(),o.fx(t.fx,this.lift);for(let e of t.targets){let t=this.dolls.get(e.id);if(t||(t=f4(y8(),u4,d4),this.arena.scene.add(t),this.dolls.set(e.id,t)),t.visible=e.hp>0,!t.visible)continue;let i=n-e.hurt<.12?.25:0;t.position.set(e.x,this.lift(e.x,e.y),e.y),t.rotation.set(-i,Math.sin(n*.8+e.x)*.25,Math.sin(n*3+e.x)*.05),t.scale.setScalar(.62),r.put(p6.SHADOW,e.x+6,t.position.y,e.y-5,20,13,`#0b1a33`,.34)}r.end(),i.end(),a.end(),o.end(),s.end(),u3(this.arena.scene,this.cam)}player(e,t,n){let r=this.g,i=e.r.i===r.me,a=t.hero.root;if(!e.seen||e.dead){a.visible=!1,t.bubble&&(t.bubble.visible=!1);return}let o=r.cols[e.team],s=!!(e.f&k.SURF),c=!!(e.f&k.FADE),l=r.t-e.shotAt<.14,u=r.t-e.emoteAt<2.4&&e.moving<60?e.emote:``,d=f(e.r.weapon,e.r.nozzle),p=u?ie(u)?.look.anim:``,m=!a.visible;a.visible=!0;let h=this.lift(e.x,e.y);t.h=m?h:xt(t.h,h,1-Math.exp(-n*16));let g=0;e.f&k.AIR&&(g=i&&r.pred?Math.sin(bt(1-r.pred.jump/.72)*Math.PI)*62:42);let _=p?0:Math.PI/2-e.aim,v=Math.atan2(Math.sin(_-t.yaw),Math.cos(_-t.yaw));t.yaw+=v*(m?1:1-Math.exp(-n*(l?40:20))),a.position.set(e.x,t.h+g-(s?9:0),e.y),t.hero.update({look:e.r.look,team:o,weapon:e.r.weapon,wrap:e.r.wrap,t:r.t+e.anim,aim:p?null:e.aim,anim:p||(s?`surf`:e.moving>45?`run`:`idle`),at:p?r.t-e.emoteAt:e.anim+(s?r.t:0),firing:l||d.kind===`roller`&&!!(e.f&k.FIRE),charge:e.charge,recoil:l&&d.kind!==`beam`&&d.kind!==`roller`?1-(r.t-e.shotAt)/.14:0,hurt:+(r.t-e.hurtAt<.09),yaw:t.yaw,alpha:c?e.team===r.team?.45:.28:1});let y=this.dec,b=Math.max(.4,1-g/130);if(y.put(p6.SHADOW,e.x+7+g*.3,t.h,e.y-6-g*.3,24*b,15*b,`#0b1a33`,c?.15:.4,0,-.65),e.team===r.team||i?y.put(p6.RING,e.x,t.h,e.y,i?25:23,i?25:23,i?`#ffffff`:B(o,.5),.9,i?.15:.11):y.put(p6.RING,e.x,t.h,e.y,23,23,en(o,.25),.55,.12),e.f&k.REVEAL&&y.put(p6.DASH,e.x,t.h+1,e.y,38,38,`#ffffff`,1,.12),s)for(let n=0;n<5;n++){let i=t.yaw+Math.PI/2+n*1.257+r.t*3;this.rounds.put(e.x+Math.cos(i)*17,t.h+2,e.y+Math.sin(i)*17,0,1,0,5+Math.sin(r.t*14+n*2)*2.5,8,B(o,n%2?.3:.05))}if(e.f&k.BUBBLE){if(!t.bubble){let e=S6(`#bdf4ff`);this.own.push(e),t.bubble=new vd(J(20),e),t.bubble.renderOrder=8,this.arena.scene.add(t.bubble)}t.bubble.visible=!0,t.bubble.position.set(e.x,t.h+g+34,e.y),t.bubble.scale.setScalar(45+Math.sin(r.t*6)*1.5)}else t.bubble&&(t.bubble.visible=!1);if(d.kind===`charge`&&e.charge>.02){let n=e.x+Math.cos(e.aim)*58,i=e.y+Math.sin(e.aim)*58,a=4+e.charge*6+Math.sin(r.t*40)*e.charge;this.rounds.put(n,t.h+23,i,0,0,0,a,a,e.charge>.98?`#ffffff`:o)}}shots(){let e=this.g,t=e.projAcc*30,n=1/30;for(let r of e.projs){let i=r.x+r.vx*n*t,a=r.y+r.vy*n*t,o=e.cols[e.av[r.owner].team],s=r.w,c=bt(r.dist/r.max),l=this.lift(i,a),u=Math.max(l,l?24:0),d=r.arc?24+Math.sin(c*Math.PI)*78:24*(1-.5*c),f=r.arc?Math.cos(c*Math.PI)*78*Math.PI/r.max:-.03;if(this.dec.put(p6.SHADOW,i+d*.35,l,a-d*.3,9,6,`#0b1a33`,.3),s.kind===`disc`){this.rounds.put(i,u+20,a,0,1,0,4,17,o);for(let t=0;t<3;t++){let n=e.t*18+t*yt/3;this.rounds.put(i+Math.cos(n)*9,u+24,a+Math.sin(n)*9,0,1,0,1.5,3.5,`#ffffff`)}continue}let p=s.kind===`lob`?13:s.kind===`ooze`?12:s.pellets>1||s.id===`pinpoint`?6:7.5;this.blobs.put(i,u+d,a,r.vx,f*Math.hypot(r.vx,r.vy),r.vy,r.arc?p*1.3:p*2.4,p,o)}for(let[t,n]of e.beams){if(e.t>n){e.beams.delete(t);continue}let r=e.av[t];if(!r.seen)continue;let i=f(r.r.weapon,r.r.nozzle),a=e.cols[r.team],o=y(e.world,r.x,r.y,r.aim,i.range,1),s=Math.cos(r.aim),c=Math.sin(r.aim),l=this.lift(r.x,r.y);for(let t=34;t<o;t+=13){let n=Math.sin(t*.09-e.t*38)*4*Math.min(1,t/90),i=t/o;this.blobs.put(r.x+s*t-c*n,l+24-i*i*14,r.y+c*t+s*n,s,-.08,c,13,7.5+Math.sin(t*.3-e.t*50)*1.5,(t/13|0)%3?a:B(a,.35))}e.fx.add(`drop`,r.x+s*o,r.y+c*o,a,+(Math.random()<.5),130,5,{up:170,life:.35})}for(let t of e.lines){let e=t.t/.28,n=xt(0,.6,e),r=xt(t.x,t.x2,n),i=xt(t.y,t.y2,n),a=Math.hypot(t.x2-r,t.y2-i),o=this.lift(t.x,t.y)+24,s=Math.max(2,Math.ceil(a/34));for(let n=0;n<s;n++){let c=(n+.5)/s;this.blobs.put(xt(r,t.x2,c),o,xt(i,t.y2,c),t.x2-r,0,t.y2-i,a/s*.75,t.w*(1-e),n%2?t.c:B(t.c,.3))}}}obj(e,t){let n=this.objs.get(e);return n||(n=t(),this.arena.scene.add(n),this.objs.set(e,n)),n}things(e){let t=this.g,n=t.t,r=this.dec;for(let[e,n]of this.objs)t.ents.has(e)||(this.arena.scene.remove(n),this.objs.delete(e));for(let e of t.ents.values()){let i=t.cols[e.team],a=e.team===t.team;if(e.k===`squelch`){let t=this.obj(e.id,()=>{let e=b8(i);return this.own.push(e),f4(e)}),o=this.lift(e.tx,e.ty);t.position.set(e.tx,o,e.ty),t.scale.setScalar(1+Math.sin(n*5)*.04),a&&r.put(p6.DASH,e.tx,o,e.ty,48,48,`#ffffff`,.5,.06)}if((e.k===`popper`||e.k===`plughole`)&&e.t<.5){let t=e.t/.5,n=this.lift(e.tx,e.ty),o=this.obj(e.id,()=>{let e=x8(i);return this.own.push(e),f4(e)});o.position.set(xt(e.x,e.tx,t),xt(this.lift(e.x,e.y),n,t)+18+Math.sin(t*Math.PI)*86,xt(e.y,e.ty,t)),o.rotation.set(e.t*9,0,e.t*12),r.put(p6.DISC,e.tx,n,e.ty,e.r*.95,e.r*.95,a?`#ffffff`:`#ff3d3d`,.16),r.put(p6.RING,e.tx,n,e.ty,e.r*.95,e.r*.95,a?`#ffffff`:`#ff3d3d`,.95,.04)}if(e.k===`plughole`&&e.t>=.5){let t=this.objs.get(e.id);t&&(t.visible=!1);let a=this.lift(e.tx,e.ty),o=Math.min(1,(e.t-.5)*5);r.put(p6.SWIRL,e.tx,a+1,e.ty,e.r*o,e.r*o,i,1);for(let t=0;t<9;t++){let r=-n*5+t*.7,o=e.r*(.95-(n*.6+t/9)%1*.75);this.rounds.put(e.tx+Math.cos(r)*o,a+5,e.ty+Math.sin(r)*o,0,0,0,6,6,B(i,.35))}}if(e.k===`monsoon`){let t=124+Math.sin(n*2)*4;r.put(p6.SHADOW,e.x,this.lift(e.x,e.y),e.y,e.r,e.r,`#0b1a33`,.32);for(let[r,a,o,s]of[[-58,8,32,0],[-24,-12,42,6],[22,-10,46,8],[62,6,32,0],[2,24,38,-2],[-34,30,26,-6],[40,32,26,-6]])this.rounds.put(e.x+r,t+s+Math.sin(n*2+r)*2,e.y+a,0,1,0,o*.74,o,B(i,s>4?.3:.12));for(let r=0;r<26;r++){let a=(n*2.4+V(r,3))%1,o=V(e.id,r)*yt,s=Math.sqrt(V(r,e.id))*e.r*.85,c=e.x+Math.cos(o)*s,l=e.y+Math.sin(o)*s;this.blobs.put(c,t*(1-a),l,0,-1,0,9,3,i)}}if(e.k===`ooze`){let t=this.lift(e.tx,e.ty);for(let r=0;r<7;r++){let a=(n*1.3+r*.143)%1,o=e.tx+(V(e.id,r)-.5)*e.r*1.2,s=e.ty+(V(r,e.id)-.5)*e.r*1.1,c=8*Math.sin(a*Math.PI);this.rounds.put(o,t+c*.3,s,0,1,0,c,c,B(i,.2))}}if(e.k===`umbrella`){let t=this.obj(e.id,()=>{let t=S8(i),n=S6(B(i,.3),.1),r=new lc,a=new vd(new Sm(1,28,14,0,yt,0,Math.PI/2),n);return a.renderOrder=8,a.scale.set(e.r,e.r*.72,e.r),this.own.push(t,n,a.geometry),r.add(f4(t),a),r}),a=Math.min(1,e.t*5),o=this.lift(e.tx,e.ty);t.position.set(e.tx,o,e.ty),t.scale.setScalar(Math.max(.01,a)),t.children[0].rotation.y=n*.3,r.put(p6.RING,e.tx,o,e.ty,e.r*a,e.r*a,B(i,.5),1,.035),r.put(p6.DISC,e.tx,o,e.ty,e.r*a,e.r*a,i,.14)}}}guide(){let e=this.g,t=e.pred;if(!t||e.phase!==a.LIVE)return;let n=e.av[e.me],r=e.lo.weapon,i=e.ctl.dragAbility;if(!i&&e.ctl.aim==null)return;let o=i?i.a:t.aim,s=Math.cos(o),c=Math.sin(o),l=this.lift(n.x,n.y)+2,u=this.aim,d=i&&!i.on?.25:1,f=i?E(i.slot===3?e.lo.ult:e.lo.abilities[i.slot]):null,p=(e,t,r,i,a,f=0)=>{let p=Math.max(2,t-e)/2;u.put(p6.STRIP,n.x+s*(e+p),l,n.y+c*(e+p),p,r,i,a*d,f,o)};if(f?.aimed||!i&&(r.kind===`lob`||r.kind===`ooze`)){let t=i?f.id===`monsoon`?110:f.id===`plughole`?90+250*i.m:80+230*i.m:Math.max(90,r.range*e.ctl.mag),a=i?f.r:r.blast,o=n.x+s*t,l=n.y+c*t,m=this.lift(o,l)+2;p(26,t-6,4,`#ffffff`,.85,1),u.put(p6.DISC,o,m,l,a,a,`#ffffff`,.2*d),u.put(p6.RING,o,m,l,a,a,`#ffffff`,.95*d,.05)}else if(!i){let i=y(e.world,t.x,t.y,o,r.kind===`charge`?r.range*(.35+.65*t.charge):r.range,t.lvl);if(r.pellets>1&&r.kind!==`roller`)u.put(p6.FAN,n.x,l,n.y,i,i,`#ffffff`,.42,Math.max(.06,r.spread),o);else if(r.kind===`roller`)p(20,78,r.width/2,`#ffffff`,.4);else{p(26,i,4.5,t.charge>=1&&r.kind===`charge`?`#fff08c`:`#ffffff`,.75);let e=n.x+s*i,a=n.y+c*i;u.put(p6.DISC,e,this.lift(e,a)+2,a,6,6,`#ffffff`,.95)}}}dispose(){this.dead=!0;for(let e of this.bodies)e.hero.dispose();for(let e of this.own)e.dispose();this.blobs.dispose(),this.rounds.dispose(),this.dec.dispose(),this.aim.dispose(),this.sparks.dispose(),this.arena.dispose(),n3?.renderLists.dispose()}},w8={move:58,fire:52,a0:28,a1:28,a2:28,ult:36},T8=e=>{let t=xe.value.ctrl[e],n=P.u;return{x:t.x>=0?P.sl+t.x*n:P.w-P.sr+t.x*n,y:P.h-t.y*n,r:w8[e]*t.s*n}},E8=class{el;onUse;touches=new Map;keys=new Set;mouse={x:0,y:0,down:!1};mode=matchMedia(`(pointer: coarse)`).matches?`touch`:`mouse`;pressed=0;stick={x:0,y:0};aim=null;mag=1;tapFire=0;castAim=null;dragAbility=null;enabled=!0;off=[];constructor(e,t){this.el=e,this.onUse=t;let n=(e,t,n,r)=>{e.addEventListener(t,n,r),this.off.push(()=>e.removeEventListener(t,n,r))};n(e,`pointerdown`,e=>this.down(e)),n(window,`pointermove`,e=>this.move(e)),n(window,`pointerup`,e=>this.up(e)),n(window,`pointercancel`,e=>this.up(e)),n(e,`contextmenu`,e=>e.preventDefault()),n(window,`keydown`,e=>{if(e.target instanceof HTMLInputElement)return;let t=e.code;this.keys.has(t)||this.key(t),this.keys.add(t),/^(Arrow|Space|Tab)/.test(t)&&e.preventDefault(),this.mode=`mouse`}),n(window,`keyup`,e=>this.keys.delete(e.code)),n(window,`blur`,()=>{this.keys.clear(),this.touches.clear(),this.mouse.down=!1})}dispose(){this.off.forEach(e=>e())}key(e){let t={Digit1:ye.A1,ShiftLeft:ye.A1,Digit2:ye.A2,KeyE:ye.A2,Digit3:ye.A3,KeyQ:ye.A3,Digit4:ye.ULT,KeyF:ye.ULT,Space:ye.ULT};t[e]&&(this.pressed|=t[e],this.onUse()),e===`Escape`&&(N.paused.value=!N.paused.value)}down(e){if(!this.enabled)return;let t=Ce(e);if(e.pointerType===`mouse`){this.mode=`mouse`,Object.assign(this.mouse,t),e.button===0&&(this.mouse.down=!0),e.button===2&&(this.pressed|=ye.A1);return}this.mode=`touch`;let n=``,r=1e9;for(let e of[`a0`,`a1`,`a2`,`ult`,`fire`]){let i=T8(e),a=Math.hypot(t.x-i.x,t.y-i.y)/i.r;a<(e===`fire`?1.5:1.28)&&a<r&&(r=a,n=e)}if(!n){if(t.x<P.w*.46)n=`move`;else if(t.y>P.h*.3)n=`fire`;else return}if((n===`move`||n===`fire`)&&[...this.touches.values()].some(e=>e.k===n))return;let i=T8(n),a=Math.hypot(t.x-i.x,t.y-i.y)<i.r*.9;if(this.touches.set(e.pointerId,{k:n,x0:a?i.x:t.x,y0:a?i.y:t.y,x:t.x,y:t.y,t:performance.now()}),n===`fire`&&a){let n=this.touches.get(e.pointerId);n.x0=t.x,n.y0=t.y}this.onUse()}move(e){let t=Ce(e);if(e.pointerType===`mouse`){Math.abs(t.x-this.mouse.x)+Math.abs(t.y-this.mouse.y)>2&&(this.mode=`mouse`),Object.assign(this.mouse,t);return}let n=this.touches.get(e.pointerId);if(n&&(n.x=t.x,n.y=t.y,n.k===`move`)){let e=w8.move*P.u*xe.value.ctrl.move.s,t=Math.hypot(n.x-n.x0,n.y-n.y0);if(t>e*1.25){let r=(t-e*1.25)/t;n.x0+=(n.x-n.x0)*r,n.y0+=(n.y-n.y0)*r}}}up(e){if(e.pointerType===`mouse`){this.mouse.down=!1;return}let t=this.touches.get(e.pointerId);if(!t)return;this.touches.delete(e.pointerId);let n=[`a0`,`a1`,`a2`,`ult`].indexOf(t.k);if(n>=0){let e=Math.hypot(t.x-t.x0,t.y-t.y0);if(e>130*P.u)return;this.pressed|=[ye.A1,ye.A2,ye.A3,ye.ULT][n],e>16*P.u&&(this.castAim={slot:n,a:Math.atan2(t.y-t.y0,t.x-t.x0),m:Math.min(1,e/(62*P.u))})}t.k===`fire`&&performance.now()-t.t<170&&(this.tapFire=3)}sample(e,t){let n=0,r=0,i=!1;this.aim=null,this.mag=1,this.dragAbility=null;let a=xe.value.sens;for(let e of this.touches.values()){let t=e.x-e.x0,o=e.y-e.y0,s=Math.hypot(t,o);if(e.k===`move`){let e=w8.move*P.u*.62/a,i=Math.min(1,s/e);if(i>.14){let e=Math.min(1,(i-.14)/.7);n=t/s*e,r=o/s*e}}else if(e.k===`fire`){i=!0;let e=13*P.u/a;s>e&&(this.aim=Math.atan2(o,t),this.mag=Math.min(1,(s-e)/(46*P.u/a)))}else s>16*P.u&&(this.dragAbility={slot:[`a0`,`a1`,`a2`,`ult`].indexOf(e.k),a:Math.atan2(o,t),m:Math.min(1,s/(62*P.u)),on:s<=130*P.u})}let o=this.keys,s=(e,t)=>o.has(e)||o.has(t)?1:0,c=s(`KeyD`,`ArrowRight`)-s(`KeyA`,`ArrowLeft`),l=s(`KeyS`,`ArrowDown`)-s(`KeyW`,`ArrowUp`);if(c||l){let e=Math.hypot(c,l);n=c/e,r=l/e}let u=navigator.getGamepads?.()[0];if(u){let[e,t,a,o]=u.axes;Math.hypot(e,t)>.2&&(n=e,r=t,this.mode=`pad`),Math.hypot(a,o)>.3&&(this.aim=Math.atan2(o,a),this.mag=Math.min(1,Math.hypot(a,o)),this.mode=`pad`),u.buttons[7]?.pressed&&(i=!0);let s=[4,5,6,3].reduce((e,t,n)=>e|(u.buttons[t]?.pressed?[2,4,8,16][n]:0),0);this.pressed|=s&~this.padWas,this.padWas=s}if(this.mode===`mouse`){let{x:n,y:r}=e(this.mouse.x,this.mouse.y);this.aim=Math.atan2(r,n),this.mag=Math.min(1,Math.hypot(n,r)/t),i||=this.mouse.down}return this.tapFire>0&&(this.tapFire--,i=!0),this.stick={x:n,y:r},this.enabled?{mx:n,my:r,fire:i}:{mx:0,my:0,fire:!1}}padWas=0;take(){let e=this.enabled?this.pressed:0;this.pressed=0;let t=this.castAim;return this.castAim=null,{btn:e,cast:t}}},ex=new URL(`card-D67oWxL1.webp`,import.meta.url).href,tx=new URL(`clipboard-CYtQgX1u.webp`,import.meta.url).href,nx=new URL(`cloud-Bo9qkrgO.webp`,import.meta.url).href,rx=new URL(`crate-D8J1Mvxr.webp`,import.meta.url).href,ix=new URL(`drip-Da-RHzAM.webp`,import.meta.url).href,ax=new URL(`frame--8u6XRdd.webp`,import.meta.url).href,ox=new URL(`friends-B1C2LnPv.webp`,import.meta.url).href,sx=new URL(`hanger-CeLE9yVc.webp`,import.meta.url).href,cx=new URL(`header-DzV-4vWN.webp`,import.meta.url).href,lx=new URL(`panel-Be_oyPrB.webp`,import.meta.url).href,ux=new URL(`plank-in--IkboAem.webp`,import.meta.url).href,dx=new URL(`plank-79wAgFrM.webp`,import.meta.url).href,fx=new URL(`play-BE8V0u42.webp`,import.meta.url).href,px=new URL(`prism-BbtoK7EF.webp`,import.meta.url).href,mx=new URL(`roller-kGoyigk0.webp`,import.meta.url).href,hx=new URL(`s-blue-DxsTrtdb.webp`,import.meta.url).href,gx=new URL(`s-green-9N4BKbRV.webp`,import.meta.url).href,_x=new URL(`s-orange-BGItySdO.webp`,import.meta.url).href,vx=new URL(`s-pink-2Dv5M3te.webp`,import.meta.url).href,yx=new URL(`s-teal-BnFXxmjW.webp`,import.meta.url).href,bx=new URL(`s-yellow-CMjCP46q.webp`,import.meta.url).href,xx=new URL(`square-BETh70rX.webp`,import.meta.url).href,Sx=new URL(`stall-BxTqsVyU.webp`,import.meta.url).href,Cx=new URL(`stand-prSK5HvU.webp`,import.meta.url).href,wx=new URL(`ticket-DCvqfJcp.webp`,import.meta.url).href,Tx=new URL(`carousel-CcSsonOK.webp`,import.meta.url).href,Ex=new URL(`greenhouse-Bi_McPOM.webp`,import.meta.url).href,e5=new URL(`halfpipe-DOukYmqZ.webp`,import.meta.url).href,t5=new URL(`noodle-BE5i_riU.webp`,import.meta.url).href,n5=new URL(`skydepot-Cw88U1Nc.webp`,import.meta.url).href,r5=new URL(`tidepool-DA5U7e23.webp`,import.meta.url).href,i5=Object.assign({"../assets/ui/badge.webp":`data:image/webp;base64,UklGRqIPAABXRUJQVlA4WAoAAAAQAAAAKwEAfwAAQUxQSEUGAAARDLVt2zD2/2/XrJkiYgIgeYj3yENli7Vt1Y6jtXVfmDl2M1OYmRn/qJkZnWZmZgwzPMuuZu4OM3ORWw4nLjmyVWyrjub6eIYHJd2t9E9ETIDkSJIcyZGE63BSnAb3Bwd62jIsqmygNMeLA0Pw3G9EpLo1QjU2QuvRCEnabLsXv2zvs979MlZXd/f6fl27VPC0PMUjwSggO0sB5ZBwIicBxSAISqGAO1QBd7jhvuzqraq72+pee+1ee127Hc+eHq76t91MkiLWCxEhRWO/N//22ieWr17H78vy/dun0Wt/fca+G4YUEb0WIenFp19+9/gUbuXC/N5YM3bnJaf2S4ropZC07YcGFy53K7XVtln+0EVv3kJS9EpIOuQbdy+3bWY0rp2/fjOjbS/79zn7SopeiFAc9vOFtguAcY3FtNq++7v7SRFdF9KLv/6EDWBcgzGAvfBz/VJ0WWirtz1q02pcizGt9n1v3VrRTSG9bnjKAMY1GgN4zR93kaJrQnr/iA0G12xssEc/LEWXVHrlT1cYDLh2gwGv+sWrVXVFpb2vtcHgWg4G+/q9VXUupIMXGQyu7WDwooMVnQo1znjaYHCNB4PHjpSiI6EYWG4wuNaDweMfDkUnpM9MGoxrPwZPfCbUwYhzJgzGCYjBk5+NaFuld48bG6cgdvHz71bVptDBT7oYnITg4icPVbQltMtCF8BpiMGLdlO0IbTZXw3GiYiBf2yhaMdnChinIgY+14ZKR6wwxsmI8eRhquYR2vkfLpAPgP+6s2I+nzU4JYGBeYT6HjQmIzC+p08xF+lcAzkB+HtzCu07aoxTEuOFb1TMJl1Ea1K0/lazh172hHFaYjzSr5hJG/60AGlhoHx4ltDLH3N2+L7tFDO9B4MTEzx9xAyhvj+a7MC/CM1w6PPGuWE8spui5YsGnJqA39GizYYMzo9zJYWOH80Pg29+naLSBw1OTzx5lirpPBfIDij+hBpq/MvgDLlI0hsfzBCDb9hMevNYliw8WBqYMk6RsbOkHxrID+M1A9J5LhkC+NvSFS7OUPCvpaYLGeLii6RBF2coxZdLw3lydZ64+CppQZ40s2X4hSlXp8pV0lCeNKXhVBlKleFUGXphyqA0nCdNaShPBv9faDhVFmTKVtdmytbXmiwZ0tbXu2TJoLa+IU+a2vYGkydbXeuSJ1qQKsNJQvHV0mCeXCFd7UKGuPgy6TIXZyjF50q/dSFBAP9A+p6B/DCe/pw0MGWcn+Dxd0unP21IkSWvk7a9O0tu3VTa+K8ZAvgPGyv0XRfIj+KvKSq9z+D0xNPvUBU6bsSQHeC7d1VImw3lyCWSFPq6gdwA/H5FyzFrjFMT4/F9Z3rZfw2kBni4r0WhD+Hs8Lr3KDTDq5cZyAvAIy+bSdrkApLD09/dUDOHDhk3TkuMn95bMZPUWGCAnKD1ooZmDx0xZpwVxv/bSzGbFE0DZAStP9ecQ4csMs4K37GjYi4KfcFg8gHjNR9WaB59/3ABsgGDm9vNR5UOmzCGXADjJ/ZTpfmGPrnOOBuM13xQoTZsOgSYTMB43SWbtEOh195nMHmAwTe/WqF2hvYddTFkAab4kd0Uam/o6KddbHIAU/zEoQq1u6E3TxqbDMDgZ45RpfZHDCw3mPqHwWNHq6FOKD6z3GCod2Dw+JGq1NFQ9dEJg6HOgcFPH6pKHQ7pyFGD6xwY/MiBCnU8pANvswumpoHB/vdeqtSNlXZprjIYqF9gwJM/eKUqdWelHb/wmA2YuoUN9pL3SKFuDWmXP07ZgKlTGLBXN18nhbo3Qlu/+T5Mq6lHmFb77jdvpVB3h9T/hREbwNQhDGAv+lyfFOr2CMUB37vfdgEwdQYDBdu3fWaXUIR6MCTt98WbJ2ybGU39+PWbGW376X98pl9SqEdD0tbvvuqRCWxTY22Xidt+fdZmUoR6OELSi0++5O5lU56xbvzeTS+749yTN5UUoR6PCCk23Pfsc68dXT5VfGF+fPsw8u9vnLpfI6QqQuvDCEnabLv+V5581rtfjklXVWlbKqBJMpcxljmXMccYkySQ/8wlZGYsOcxszATiLpBkzrmMeVySSFCSYJBdMGxJ0BCysFdF3IpUd3fZ7kqYr589Pd7vvH1IUoTWoxGqsVWoWwEAVlA4IDYJAACQLwCdASosAYAAPlUkj0WjpCEVenTsQAVEpu56ABJxrSmQOdvCXybY+mLfL550/4Hr79EP599Gnpm+YX7gPeh9MP+N9QD+2dSJ6FfTBft/lObOP8NIwz1W8uZZ4n9I1+kf8Pzl/8D1Ns670//4PcE/kP9f/4PYe/bn2JP1jNSIq6RwClP5skTVd23rmKpx9bEXm9uYzMkgYKqz+JEwTZ/W0oJZft0whSCGtdwyLekdNZKuwYs9OBsPvCNTSvkskXGaxmuHX//01a07yJACpy5L+Pk52inLrY2jtn7U8EilEdkSnC/9Wt/CMmMGqqENmJlNm6A80TCSZFwHLHAcssc0RPKcBe9v/7Qbkt8rbckQ0pXPlZe5RyrHrX2pPkVwtGVtb5W1veTybV4FORTUYya7B7VobE1FIz2H02QyAILZKwwoFPlZXGz+aiZMIYsdX1T/mn/Hjnuo7TVX9mqK1x69r4Ia7Q4a3pI9Ok5LihP7XfYgSnCgvN72C1Wl1p+i/4wYognE4AD+/JG//7mz/+5e///cVYf/zU+T/M63e3/P/8/PhdqCmaRF6Mv7e4Zb0wooGZlu/fMC9pIbGdfyjBiYetmQDMjPA2co49BjCenrxApU6AOWdbQnj1ffO+tvuQQ9jByA4RnnZy8uT2UQWtZlcnqfIMSD/IfqcHC0umafyW5Q/+pjgxD2XV6MLACLMU2Kd12l50T99OkbGS9ceyWN1hK753JvdVW/UyLuPA43TxOIPYVZeWvzMFPoQZFBMoc9nkFUeBanN0beosP77Yw3x4Hojc0ZhBJ+j6tzAGzJTtiRDAL0t5IrlmWM9HGBSLlUiSNzNjxjxR+XTwWjGOENLwV+VZEWhWcb8ZxceYjM968uUJqU3AMNkNCLGrqXfPNhbSYJ6X+ffbocJ3CjkdB3bQT2cJe9AjuEtC3480RcW2a695ay3Z7juhDXSdojH3emSyKf8I7rcuMaRXFCR/sjj0QndklxOBAFVrQIrmcZEDa0S9AZX/qfc7JrQeH7RNOdCYtYU4YeY61g/2s1QBqpIl0rWO3kAIWiC2MM0roddbK3mDHjfq2Ov/lP12mjzfMf9hXJi+7zmTzuEaOEgu6cXWFclNsIc2BSyBFgjYGHDKUm4MdiGp5lSfKzoym7oPh+rb/zT5KC4K98FJhjizwj/h+sSlofwVUo7UNbSDXL4z+jYABXZ51+l9HQsu4eQ4pgCf2UzNvDnFuXK4ky8QHBaycpEy7N4Hau1cJ0VQoD5F2s05kQCHg3eDLf3Rmia3Lz+jn1DyR6BYCcSMp2esf0VhyTSu7OHdLkFSTkR35Z3SvvzDx2uNeBL3/XTvuL4aFggzDRbVJVNAOzkIq40ZyWWfiIYOj/5xLfw6jWtqzTUwTzJFCkkngTpqwnczPqB/znWjk0o2mLNY15YI55/MfRS1ioOn+ySOv/7D+k4cMgpY96n512MnA7+6uZ4Wq5tsuntLdv5VILzu0lt3mmtRglqz0gGtMtybN800ap4e7S/FguGK8/7+hJNMu9L+opyDOXx/J2U6bQWx7POB0GKO9Qc2gz3aZElOf281p+skwz6JXoMuf8f2VvvQIfzjAQbhj1aDAqbFOJVI6Cte1VZtBvmNNMdQ0jtiCMAAAAB4kjr+VVFKJZrB/O/NOpjo9kN0lEX6QJ+4MPKc484t6wN7QDmsmWL+/nvgppWkF+jc7jPETMF7ZNJpz3tKsD8CTVTmMFBcw375DY/o7smRoYSHy3rme08ShbsVE3vfPJ1FJ731MehJPVE+3Z/zmrCdR9t/DEUpIW1ADe+tfXyyzFf7Q2VLilmnKKC/VbJyt1oztUkI0W8BdZdv9aWx/LR0wiZECaIV8wi4CudLw2OVXkL+pkgGQU4PfMpHCqrxB8TFOEM81yb3U9gfoWCXXGyaHaoNsqv+haBxz+JycNOpy7rG1MpWjUQ3E9Rg3MiuEz0qmsFdyhiY1/e6iRGauyffD+O7lFR+rB5jKdWOeSv3n/g/N7erUMWd33Rpbms8Upy1YT3UA04GXF+Eul+VDrolW/SbURZkUipnBF2I0oqn51fjsogvyPAR5eAMaTtjo8GTfHJRQCLDrqQLOJJc5tOysfxBBS78w0JyCntK/jXxjR2Ru7DX555ThCb9NPNDybi6V4ctjvXhY0cVJRwctgY0aLUt5Kw7UAtDd9EojhD9Ct7jO1LloRxPVEMO2aQ49khNq9pUGoa6dc1Qq5JNRysvHFcGulsmEhgAkl0MAEToNMIRMymATLh+gzlA5UqtHQ/mXCFS2B2BFrJTTzXARV/K9OqssnSXszF7eIMn+6epJb8SQDq6czA+ofmsW3rxlwB71RMcLYfD+/f7tZGfaqbBBqjykuVCWIE4CQTyv38qfRh4pHk7R/+W7pLZe3eMIlmaalnbjpQcf8HUirhQ9qdIIpYYdt9IKpdcASSAwRImKO/c05YOAsXQ9n2+6Ds8rjI/+HWUend4sjQ5NJJ/3eOyEuESWZO6nmHuK9G8dF2j/luqT8URjWc4rhngNyW5vtM+VWd5L8n7p1gQihQk162l6giKXKCVcOW92ll16IOKcwi+qoKYrjMiJKtmGIo8Cf16YTqkKtuPcv4D9/hFP47nM92zzFtaShNi55vix8iZ8S284IbQJ9egn1VOqtWBoM/oblrNq8dvH2RCdllbUTuMUwjN6zra94ZW/jYubYHWsnrFzvoF1kpcXVvybirgHLbZ9PzXZjB5Z84ho26h42T9LxbXpdZGIFBK6VPFENu7QobWeL13ezdFWGCQtxr6PaKrSyA+vewbfKAKXJ2CHzIpjUBxmcZRQb5SSKg1gvjDOyKzZ3KA+Ejrd356fozqL8OaliT5f+JjwrIYzesDINCavgXatOQGq7E+AmC2+MP6/xUqsP52UrIi7xiJK6v7zVVRI1J2O41d83QAPdrcAfyxGMuiv5AutYqfrXJnprULSO6Onmmfw7rLEvVQHivVL2BqC1lHfN0VkeUc6KOp/fb7vKP2hbBtTDjj0UtgwuXZu7fDvTS1i9t6xpBmI+AqrLM7/98odhd7RPyGOuFWr4CacOwY6z7dR5pVb1nixwcfP9Jb+LFPPn9w9Sdnm21ezINOkb82fET58myohpo1MLbPjwcE/hgr/QAAA=`,"../assets/ui/card.webp":ex,"../assets/ui/clipboard.webp":tx,"../assets/ui/cloud.webp":nx,"../assets/ui/crate.webp":rx,"../assets/ui/drip.webp":ix,"../assets/ui/frame.webp":ax,"../assets/ui/friends.webp":ox,"../assets/ui/hanger.webp":sx,"../assets/ui/header.webp":cx,"../assets/ui/panel.webp":lx,"../assets/ui/plank-in.webp":ux,"../assets/ui/plank.webp":dx,"../assets/ui/play.webp":fx,"../assets/ui/prism.webp":px,"../assets/ui/roller.webp":mx,"../assets/ui/s-blue.webp":hx,"../assets/ui/s-green.webp":gx,"../assets/ui/s-orange.webp":_x,"../assets/ui/s-pink.webp":vx,"../assets/ui/s-teal.webp":yx,"../assets/ui/s-yellow.webp":bx,"../assets/ui/square.webp":xx,"../assets/ui/stall.webp":Sx,"../assets/ui/stand.webp":Cx,"../assets/ui/ticket.webp":wx}),a5=e=>i5[`../assets/ui/${e}.webp`],o5=new Map,s5=new Set;function c5(e){let t=o5.get(e);return t||(t=new Image,t.onload=()=>s5.forEach(e=>e()),t.src=a5(e),o5.set(e,t)),t.complete&&t.naturalWidth?t:null}var l5=e=>(s5.add(e),()=>{s5.delete(e)}),u5=[`s-teal`,`s-green`,`s-blue`,`s-orange`,`s-pink`,`s-yellow`],d5=Object.assign({"../assets/maps/carousel.webp":Tx,"../assets/maps/greenhouse.webp":Ex,"../assets/maps/halfpipe.webp":e5,"../assets/maps/noodle.webp":t5,"../assets/maps/skydepot.webp":n5,"../assets/maps/tidepool.webp":r5}),f5=e=>d5[`../assets/maps/${e}.webp`],p5={drips:`drip`,prisms:`prism`,friends:`friends`,box:`crate`,shop:`stall`,list:`clipboard`,pass:`ticket`,gun:`roller`,locker:`hanger`};function m5(e,t,n,r,i,a=`#fff`){e.save(),e.translate(n,r),e.scale(i/20,i/20),e.lineCap=`round`,e.lineJoin=`round`;let o=(t,n=5)=>{for(let[r,i]of[[z,n+5.2],[a,n]])tn(e,t,!1),e.strokeStyle=r,e.lineWidth=i,e.stroke()},s=p5[t]&&c5(p5[t]);if(s){let t=43/Math.max(s.naturalWidth,s.naturalHeight);e.drawImage(s,-s.naturalWidth*t/2,-s.naturalHeight*t/2,s.naturalWidth*t,s.naturalHeight*t),e.restore()}else{switch(t){case`skim`:o([-15,-6,-4,-6]),o([-17,3,-5,3]),tn(e,[-2,-13,15,0,-2,13,3,0]),W(e,a,2.6);break;case`popper`:U(e,0,-3,11,12.5),W(e,a,2.6),tn(e,[-3,10,3,10,0,6]),W(e,a,2.6),o([0,11,4,17],2.4),U(e,-4,-8,2.6,4,.5),e.fillStyle=`#ff5a4e`,e.fill();break;case`patch`:H(e,-5,-15,10,30,3),W(e,a,2.6),H(e,-15,-5,30,10,3),W(e,a,2.6),H(e,-5,-14,10,28,3),e.fillStyle=a,e.fill();break;case`bubble`:U(e,0,0,14),e.lineWidth=10.2,e.strokeStyle=z,e.stroke(),e.lineWidth=5,e.strokeStyle=a,e.stroke(),U(e,-5,-5,3.4),e.fillStyle=a,e.fill();break;case`zoomies`:tn(e,[3,-17,-11,3,-2,3,-5,17,11,-4,2,-4]),W(e,a,2.6);break;case`squelch`:e.beginPath(),e.moveTo(-15,9),e.quadraticCurveTo(-13,-8,0,-8),e.quadraticCurveTo(13,-8,15,9),e.closePath(),W(e,a,2.6),o([0,-9,0,-14],3),U(e,0,1,4),e.fillStyle=`#ff5a4e`,e.fill();break;case`spring`:o([-9,14,9,10,-9,5,9,1],3.6),tn(e,[0,-17,11,-5,-11,-5]),W(e,a,2.6);break;case`ping`:U(e,0,0,4.5),W(e,a,2.6);for(let t of[10,16])for(let n of[-.7,Math.PI-.7])e.beginPath(),e.arc(0,0,t,n,n+1.4),e.lineWidth=8.6,e.strokeStyle=z,e.stroke(),e.lineWidth=3.4,e.strokeStyle=a,e.stroke();break;case`fade`:e.setLineDash([5,5]),e.beginPath(),e.moveTo(-11,14),e.bezierCurveTo(-14,-20,14,-20,11,14),e.quadraticCurveTo(6,8,0,14),e.quadraticCurveTo(-6,8,-11,14),e.lineWidth=3.4,e.strokeStyle=a,e.stroke(),e.setLineDash([]);for(let t of[-4,4])U(e,t,-3,2.4,3.4),e.fillStyle=a,e.fill();break;case`tidal`:rn(e,0,0,17,9,.62),W(e,a,2.6),U(e,0,0,6),e.fillStyle=`#25c5ff`,e.fill();break;case`monsoon`:for(let e of[-7,0,7])o([e,8,e-3,15],3);e.beginPath(),e.arc(-7,-3,7,1.57,4.4),e.arc(1,-8,8.5,3.4,6),e.arc(9,-2,6,4.6,1.57),e.closePath(),W(e,a,2.6);break;case`overdrive`:for(let t of[-9,1])tn(e,[t,-13,t+11,0,t,13,t+4,0]),W(e,a,2.6);break;case`umbrella`:e.beginPath(),e.moveTo(-16,1),e.bezierCurveTo(-14,-20,14,-20,16,1),e.quadraticCurveTo(11,-4,6,1),e.quadraticCurveTo(0,-4,-6,1),e.quadraticCurveTo(-11,-4,-16,1),e.closePath(),W(e,a,2.6),o([0,1,0,13,4,15,7,12],3);break;case`plughole`:for(let[t,n]of[[z,9],[a,4.2]]){e.beginPath();for(let t=0;t<44;t++){let n=t*.3,r=2+t*.33;e.lineTo(Math.cos(n)*r,Math.sin(n)*r*.9)}e.strokeStyle=t,e.lineWidth=n,e.stroke()}break;case`drips`:e.beginPath(),e.moveTo(0,-17),e.bezierCurveTo(3,-8,13,-2,13,6),e.bezierCurveTo(13,20,-13,20,-13,6),e.bezierCurveTo(-13,-2,-3,-8,0,-17),e.closePath(),W(e,`#ffcf1f`,2.6),U(e,-5,7,2.6,4.4,.3),e.fillStyle=`#fff`,e.fill();break;case`prisms`:tn(e,[0,-17,14,-5,9,14,-9,14,-14,-5]),W(e,`#25c5ff`,2.6),tn(e,[0,-17,5,-4,0,14,-5,-4]),e.fillStyle=`#b8f1ff`,e.fill(),tn(e,[-14,-5,-5,-4,-9,14]),e.fillStyle=`#8a4bff`,e.fill(),tn(e,[14,-5,5,-4,9,14]),e.fillStyle=`#ff8fc7`,e.fill();break;case`pigment`:nn(e,0,0,14,5,0,7),W(e,`#ff3d7f`,2.6),U(e,-4,-4,3),e.fillStyle=`#fff`,e.fill();break;case`trophy`:for(let t of[-1,1])e.beginPath(),e.arc(t*10,-7,5.5,0,yt),e.lineWidth=7.5,e.strokeStyle=z,e.stroke(),e.lineWidth=3,e.strokeStyle=`#ffb21f`,e.stroke();H(e,-9,11,18,6,2),W(e,`#b9713c`,2.6),H(e,-3,3,6,10,1),W(e,`#ffb21f`,2.6),e.beginPath(),e.moveTo(-11,-15),e.lineTo(11,-15),e.bezierCurveTo(11,0,6,6,0,6),e.bezierCurveTo(-6,6,-11,0,-11,-15),e.closePath(),W(e,`#ffcf1f`,2.6),U(e,-5.5,-7,2,5,.15),e.fillStyle=`#fff`,e.fill();break;case`xp`:rn(e,0,0,17),W(e,`#7bd137`,2.6);break;case`play`:tn(e,[-9,-14,14,0,-9,14]),W(e,a,2.6);break;case`back`:o([6,-12,-7,0,6,12],6);break;case`close`:o([-9,-9,9,9],5.4),o([9,-9,-9,9],5.4);break;case`check`:o([-11,1,-3,9,12,-9],6);break;case`plus`:o([-11,0,11,0],6),o([0,-11,0,11],6);break;case`lock`:e.beginPath(),e.arc(0,-4,7,Math.PI,0),e.lineWidth=9,e.strokeStyle=z,e.stroke(),e.lineWidth=4,e.strokeStyle=a,e.stroke(),H(e,-11,-4,22,18,4),W(e,a,2.6),U(e,0,4,2.6),e.fillStyle=z,e.fill();break;case`gear`:e.beginPath();for(let t=0;t<8;t++){let n=t/8*yt;for(let[t,r]of[[-.27,13],[-.17,18],[.17,18],[.27,13]])e.lineTo(Math.cos(n+t)*r,Math.sin(n+t)*r)}e.closePath(),W(e,`#9fb0c0`,2.6),e.save(),e.clip(),e.fillStyle=`#c4d0db`,U(e,-4,-6,17),e.fill(),e.restore(),U(e,0,0,7.5),W(e,`#fdf6e3`,1.6);break;case`menu`:for(let e of[-9,0,9])o([-10,e,10,e],4);break;case`down`:e.beginPath(),e.moveTo(0,-16),e.lineTo(0,4),e.moveTo(-9,-3),e.lineTo(0,6),e.lineTo(9,-3),e.moveTo(-15,8),e.lineTo(-15,15),e.lineTo(15,15),e.lineTo(15,8),e.lineWidth=6,e.lineCap=e.lineJoin=`round`,e.strokeStyle=z,e.stroke();break;case`refresh`:for(let t of[.35,.35+Math.PI]){e.beginPath(),e.arc(0,0,12,t,t+2.1),e.lineWidth=5,e.strokeStyle=z,e.stroke();let n=t+2.25,r=Math.cos(n)*12,i=Math.sin(n)*12;e.save(),e.translate(r,i),e.rotate(n+Math.PI/2),tn(e,[9,0,-3,-8,-3,8]),e.fillStyle=z,e.fill(),e.restore()}break;case`addp`:U(e,-3,-7,7.5),W(e,`#25a9e8`,2.6),e.beginPath(),e.arc(-3,15,13,Math.PI,0),e.closePath(),W(e,`#25a9e8`,2.6),o([5,4,17,4],4),o([11,-2,11,10],4);break;case`float`:o([0,-19,0,-13],2.4),e.beginPath(),e.moveTo(0,-14),e.bezierCurveTo(4,-9,9,-3,9,4),e.bezierCurveTo(9,13,4,18,0,19),e.bezierCurveTo(-4,18,-9,13,-9,4),e.bezierCurveTo(-9,-3,-4,-9,0,-14),e.closePath(),W(e,`#ff7a3a`,2.6),e.save(),e.clip(),e.fillStyle=`#fdf6e3`,e.fillRect(-12,-2,24,4),e.fillRect(-12,6,24,4),e.fillStyle=`rgba(120,40,10,.18)`,e.fillRect(4,-20,9,42),e.restore(),U(e,0,-17,3),e.lineWidth=4.6,e.strokeStyle=z,e.stroke(),e.lineWidth=1.8,e.strokeStyle=`#c4d0db`,e.stroke();break;case`friends`:for(let[t,n]of[[7,.85],[-5,1]])U(e,t,-6,6.5*n),W(e,a,2.6),e.beginPath(),e.arc(t,14,11*n,Math.PI,0),e.closePath(),W(e,a,2.6);break;case`crown`:tn(e,[-14,10,-16,-9,-6,-1,0,-13,6,-1,16,-9,14,10]),W(e,`#ffcf1f`,2.6);break;case`box`:H(e,-13,-8,26,21,5),W(e,`#ff5a4e`,2.6),H(e,-15,-12,30,8,3),W(e,`#fff`,2.6),H(e,-4,-12,8,25,1),e.fillStyle=`#ffcf1f`,e.fill();break;case`locker`:e.beginPath(),e.moveTo(-6,-12),e.quadraticCurveTo(0,-6,6,-12),e.lineTo(16,-5),e.lineTo(11,3),e.lineTo(9,1),e.lineTo(9,14),e.lineTo(-9,14),e.lineTo(-9,1),e.lineTo(-11,3),e.lineTo(-16,-5),e.closePath(),W(e,a,2.6);break;case`pass`:tn(e,[-14,-10,14,-10,14,-3,10,0,14,3,14,10,-14,10,-14,3,-10,0,-14,-3]),W(e,a,2.6),rn(e,0,0,6.5),e.fillStyle=`#ff5a4e`,e.fill();break;case`shop`:H(e,-13,-6,26,20,4),W(e,a,2.6),e.beginPath(),e.arc(0,-6,6.5,Math.PI,0),e.lineWidth=3,e.strokeStyle=z,e.stroke(),U(e,0,4,4),e.fillStyle=`#ff5a4e`,e.fill();break;case`list`:for(let t of[-9,0,9])o([-3,t,13,t],3.6),U(e,-12,t,2.6),W(e,a,2.6);break;case`gun`:H(e,-15,-9,24,11,4),W(e,a,2.6),H(e,8,-7,9,6,2),W(e,a,2.6),H(e,-11,1,7,12,3),W(e,a,2.6);break;case`face`:U(e,0,0,15.5),W(e,`#ffc53a`,2.6),e.save(),e.clip(),U(e,-2.5,-3,15.5),e.fillStyle=`#ffd75a`,e.fill(),e.restore();for(let t of[-5.5,5.5])U(e,t,-4,2.4,3.6),e.fillStyle=z,e.fill();e.beginPath(),e.moveTo(-8.5,3),e.quadraticCurveTo(0,6,8.5,3),e.quadraticCurveTo(6,12.5,0,12.5),e.quadraticCurveTo(-6,12.5,-8.5,3),e.closePath(),e.fillStyle=z,e.fill(),e.save(),e.clip(),U(e,0,12,5,4),e.fillStyle=`#ff6a5c`,e.fill(),e.restore();break;case`target`:U(e,0,0,15),W(e,a,2.6),U(e,0,0,10),e.fillStyle=`#ff5a4e`,e.fill(),U(e,0,0,5),e.fillStyle=a,e.fill();break;case`copy`:H(e,-11,-13,16,19,3),W(e,a,2.6),H(e,-4,-6,16,19,3),W(e,a,2.6);break;case`shield`:e.beginPath(),e.moveTo(0,-16),e.quadraticCurveTo(7,-11,14,-11),e.quadraticCurveTo(15,8,0,16),e.quadraticCurveTo(-15,8,-14,-11),e.quadraticCurveTo(-7,-11,0,-16),e.closePath(),W(e,`#a77bff`,2.6),rn(e,0,-1,7),e.fillStyle=`#fff`,e.fill();break;case`flag`:o([-9,15,-9,-14],3.4),tn(e,[-9,-14,13,-8,-9,1]),W(e,`#ff5a4e`,2.6)}e.restore()}}var h5=[`Shift`,`E`,`Q`,`Space`];function g5(e,t,n,r=``){let i=P.u,a=!t||t.ctl.mode===`touch`,o=t?t.cols[t.team]:`#00b8b0`,s=t?.pred,c=t?t.lo.abilities:[`skim`,`popper`,`patch`],l=t?t.lo.ult:`tidal`;if(a)for(let a of[`move`,`fire`]){let s=T8(a),c=t&&[...t.ctl.touches.values()].find(e=>e.k===a),l=c&&a===`move`?c.x0:s.x,u=c&&a===`move`?c.y0:s.y;e.globalAlpha=c||r===a?.95:.62,U(e,l,u,s.r),e.fillStyle=`rgba(16,36,62,.4)`,e.fill(),e.lineWidth=3.4*i,e.strokeStyle=r===a?`#ffcf1f`:`rgba(255,255,255,.75)`,e.stroke();let d=0,f=0;if(c){d=c.x-c.x0,f=c.y-c.y0;let e=Math.hypot(d,f),t=s.r*.62;e>t&&(d*=t/e,f*=t/e)}nn(e,l+d,u+f,s.r*.47,a===`move`?3:6,n),W(e,a===`move`?`#fff`:o,3*i),a===`fire`&&m5(e,`target`,l+d,u+f,s.r*.27),e.globalAlpha=1}for(let o=0;o<4;o++){let u=o<3?`a`+o:`ult`,d=T8(u);a||(d={x:P.w/2+(o-1.5)*62*i,y:P.h-38*i,r:(o===3?29:24)*i});let f=E(o<3?c[o]:l),p=t&&[...t.ctl.touches.values()].some(e=>e.k===u),m=d.r*(p?.92:1);if(o<3){let n=s?[s.cd0,s.cd1,s.cd2][o]:0,a=f.cd*(t?.info.cdMul??1),c=n<=0;U(e,d.x,d.y,m),W(e,c?f.hue:`#4a5d78`,3.2*i,r===u?`#ffcf1f`:z),c&&(e.save(),U(e,d.x,d.y,m),e.clip(),e.fillStyle=`rgba(255,255,255,.28)`,U(e,d.x-m*.2,d.y-m*.75,m*.9,m*.55),e.fill(),e.restore()),m5(e,f.id,d.x,d.y,m*.62,c?`#fff`:`#a9b8c9`),c||(e.beginPath(),e.moveTo(d.x,d.y),e.arc(d.x,d.y,m,-Math.PI/2,-Math.PI/2+yt*bt(n/a)),e.closePath(),e.fillStyle=`rgba(16,36,62,.62)`,e.fill(),an(e,n>1?String(Math.ceil(n)):n.toFixed(1),d.x,d.y+1,m*.85,`#fff`,{out:2.6*i}))}else{let a=s?s.ult:+!t,o=a>=1;o&&(nn(e,d.x,d.y,m*(1.2+.05*Math.sin(n*7)),4,n*3,11),e.fillStyle=B(f.hue,.35),e.globalAlpha=.75,e.fill(),e.globalAlpha=1),U(e,d.x,d.y,m),W(e,`#2a3d5c`,3.6*i,r===u?`#ffcf1f`:z),e.save(),U(e,d.x,d.y,m),e.clip();let c=d.y+m-a*m*2;e.beginPath(),e.moveTo(d.x-m,d.y+m);for(let t=-m;t<=m+4;t+=4)e.lineTo(d.x+t,c+(o?-4:Math.sin(t*.09/i+n*5)*2.6*i));e.lineTo(d.x+m,d.y+m),e.closePath(),e.fillStyle=f.hue,e.fill(),e.restore(),m5(e,f.id,d.x,d.y,m*.6,o?`#fff`:`#d5dfe9`),!o&&t&&an(e,Math.floor(a*100)+`%`,d.x,d.y+m*.74,m*.34,`#fff`,{out:2.2*i})}a||an(e,h5[o],d.x,d.y-m+1*i,9*i,`#fff`,{out:2.4*i})}}var _5=class{info;cv;world;grid;av;me;team;cols;fx=new sn;phase=a.LOAD;time=0;cover=[0,0];score=[0,0];hp=100;feed=[];banners=[];overflow=!1;zone=-1;t=0;pred=null;lo;ctl;targets=[];ents=new Map;cam={x:0,y:0,s:1};synced=!1;stats={splats:0,streak:0,streakAt:0,ultSeen:!1};hurtFlash=0;ended=!1;respawnAt=0;fps=60;mini;frozenAim=null;autoTarget=null;hint=0;view3;buf=[];pend=[];seq=0;acc=0;lastDisp={x:0,y:0};err={x:0,y:0};rt=0;projs=[];delayed=[];seenShots=new Set;beams=new Map;shake=0;lastCount=9;aimHold=0;lines=[];miniAt=0;slowMs=16;hitStop=0;emptyAt=0;constructor(e,t){this.info=e,this.cv=t,this.world=p(at(e.map)),this.grid=new ut(this.world),this.me=e.you;let n=e.players[this.me];this.team=n.team,this.cols=xe.value.safe?[Te.a,Te.b]:[e.palette.a,e.palette.b],this.av=e.players.map(e=>{let t=this.world.spawns[e.team][0];return{r:e,team:e.team,x:t.x,y:t.y,aim:e.team?Math.PI:0,f:0,hp:100,charge:0,seen:!1,moving:0,shotAt:-9,hurtAt:-9,emote:``,emoteAt:-9,anim:V(e.i,7)*9,dead:!1,away:!1,deadAt:-9,koBy:-1}}),this.lo={weapon:f(n.weapon,n.nozzle),abilities:n.abilities,ult:n.ult},this.ctl=new E8(t,()=>{}),this.mini=document.createElement(`canvas`),this.mini.width=this.grid.w,this.mini.height=this.grid.h,this.view3=new C8(this);let r=this.world.spawns[this.team][0];this.cam.x=r.x,this.cam.y=r.y,pe(`match`)}dispose(){this.ctl.dispose(),this.view3.dispose()}sync(e){this.grid.decode(e.grid),this.view3.arena.resync(),this.ents.clear();for(let t of e.ents)this.addEnt(t);this.targets=e.targets.map(e=>({id:e.id,x:e.x,y:e.y,hp:e.dead?0:e.hp,hurt:-9})),this.buf=[],this.pend=[],this.seq=0,this.rt=0,this.pred=null,this.projs=[],this.seenShots.clear(),this.synced=!0;for(let t of e.stats)t.i===this.me&&(this.stats.splats=t.splats)}binary(e){if(!this.synced)return;let t=A(e);this.buf.push(t),this.buf.length>40&&this.buf.shift(),(!this.rt||t.tick-this.rt>15)&&(this.rt=t.tick-2.5),this.phase=t.phase,this.time=t.time,this.cover=t.cover,this.score=t.score;let n=this.hp;this.hp=t.hp,t.hp<n&&t.hp>0&&(this.hurtFlash=1,L.hurt(),this.shake=Math.max(this.shake,5));for(let e of t.splats)if(this.grid.splat(e.x,e.y,e.r,e.seed,e.team),this.view3.arena.touch(e.x,e.y,e.r),e.r>20){let t=this.near(e.x,e.y);t>0&&Math.random()<.5&&(this.fx.add(`drop`,e.x,e.y,this.cols[e.team],2,70,3.4,{up:110,life:.35}),L.splat(t,e.r))}for(let e of t.shots)e.owner===this.me?this.seenShots.has(e.seq)||this.spawnShot(this.me,e):this.delayed.push({tick:t.tick,s:e});this.reconcile(t)}quiet=null;ctx(e){return{world:this.world,paint:(e,t)=>this.grid.at(e,t),cdMul:this.info.cdMul,freeAmmo:this.info.freeAmmo,shoot:t=>{e&&(this.seenShots.add(t.seq),this.seenShots.size>400&&(this.seenShots=new Set([...this.seenShots].slice(-150))),this.spawnShot(this.me,S(t)))},cast:(t,n,r)=>{e&&(this.castFx(this.me,n,r.x,r.y,r.aim),t===3?L.ult():t<3&&L.ability(n))}}}reconcile(e){if(!e.self)return;let t=e.players.some(e=>e.i===this.me),n=this.pred;if(!t){this.pred=null,this.pend=[];return}this.pend=this.pend.filter(t=>t.seq>e.ack);let r={...e.self};this.quiet??=this.ctx(!1);for(let e of this.pend)x(r,this.team,this.lo,e,this.quiet);if(n){let e=n.x-r.x,t=n.y-r.y;Math.hypot(e,t)>140?this.err={x:0,y:0}:(this.err.x+=e,this.err.y+=t),n.ult<1&&r.ult>=1&&(L.ultReady(),this.stats.ultSeen=!1)}else this.err={x:0,y:0};this.pred=r}events(e){for(let t of e)this.event(t)}event(e){let t=this.cols,n=e=>this.info.players[e]?.name??`?`;switch(e.e){case`hit`:{let n=this.near(e.x,e.y),r=e.i>=0?this.av[e.i].team:1,i=this.av[e.by];if(e.i>=0)this.av[e.i].hurtAt=this.t;else{let t=this.targets.find(t=>t.id===e.tg);t&&(t.hurt=this.t)}n&&this.fx.add(this.fxKind(i?.r),e.x,e.y,t[1-r],7,170,5,{z:30,life:.45});let a=null,o=80;for(let t of this.projs)if(t.owner===e.by&&t.w.kind!==`disc`){let n=Math.hypot(t.x-e.x,t.y-e.y);n<o&&(o=n,a=t)}a&&(a.dead=!0),e.by===this.me&&(L.hit(),xe.value.numbers&&e.d&&this.fx.num(e.x,e.y,String(e.d),`#fff`));break}case`ko`:{let r=this.av[e.i],i=this.av[e.by];r.dead=!0,r.deadAt=this.t,r.koBy=e.by,this.feed.unshift({a:n(e.by),b:n(e.i),ta:i.team,tb:r.team,w:e.w,t:this.t}),this.feed.length=Math.min(4,this.feed.length),this.boom(e.x,e.y,90,t[1-r.team],26,this.fxKind(i.r)),e.by===this.me&&e.i!==this.me?(this.stats.splats++,this.stats.streak=this.t-this.stats.streakAt<6?this.stats.streak+1:1,this.stats.streakAt=this.t,L.ko(),this.hitStop=.07,this.shake=11,this.banners.push({text:[`Splatted!`,`Double splat!`,`Triple splat!`,`Total washout!`][Math.min(3,this.stats.streak-1)],sub:n(e.i),t:0,life:1.4,color:t[this.team]})):e.assist===this.me&&this.banners.push({text:`Assist`,sub:n(e.i),t:0,life:1,color:`#fff`}),e.i===this.me&&(L.dead(),this.shake=16,this.respawnAt=this.t+4,this.projs=this.projs.filter(e=>e.owner!==this.me));break}case`spawn`:{let n=this.av[e.i];n.dead=!1,n.x=e.x,n.y=e.y,n.seen=!1,this.fx.ring(e.x,e.y,70,t[n.team]),this.fx.add(`drop`,e.x,e.y,t[n.team],12,120,6,{up:260});break}case`cast`:if(e.i!==this.me){this.castFx(e.i,e.id,e.x,e.y,e.a);let t=this.near(e.x,e.y);t&&L.ability(e.id,t*.7)}[`tidal-wind`,`monsoon`,`overdrive`,`umbrella`,`plughole`].includes(e.id)&&this.av[e.i].team!==this.team&&this.banners.push({text:`Enemy `+E(e.id.replace(`-wind`,``)).name+`!`,t:0,life:1.3,color:t[1-this.team]}),e.id===`tidal`&&this.boom(e.x,e.y,215,t[this.av[e.i].team],60,this.fxKind(this.av[e.i].r));break;case`ent`:this.addEnt(e);break;case`end`:{let n=this.ents.get(e.id);n&&(this.ents.delete(e.id),e.boom&&this.boom(e.x,e.y,n.r*.9,t[n.team],n.k===`umbrella`?14:22,`drop`));break}case`emote`:{let t=this.av[e.i];t.emote=e.id,t.emoteAt=this.t;break}case`away`:this.av[e.i].away=e.on,this.banners.push({text:e.on?`${n(e.i)} lost connection`:`${n(e.i)} is back`,t:0,life:1.6,color:`#fff`});break;case`overflow`:this.overflow=!0,this.banners.push({text:`Overflow!`,sub:`Bigger splashes, faster Ultimates`,t:0,life:2.6,color:`#ffcf1f`}),L.found(),pe(`overflow`),this.shake=8;break;case`zone`:this.zone=e.team,e.team>=0&&(this.banners.push({text:e.team===this.team?`We have the zone!`:`They took the zone!`,t:0,life:1.5,color:t[e.team]}),e.team===this.team?L.toast():L.error());break;case`tgt`:{let n=this.targets.find(t=>t.id===e.id);n&&(n.x=e.x,n.y=e.y,e.hp<=0&&n.hp>0&&(this.boom(n.x,n.y,70,t[0],18,this.fxKind(this.av[this.me].r)),L.ko(),this.stats.splats++),n.hp=e.hp)}}}addEnt(e){this.ents.set(e.id,{...e,x:e.x,y:e.y,gone:0})}fxKind(e){return e&&ie(e.look.fx)?.look.fx||`drop`}near(e,t){return bt(1.15-Math.hypot(e-this.cam.x,t-this.cam.y)/760)}boom(e,t,n,r,i,a){let o=this.near(e,t);o&&(this.fx.ring(e,t,n*1.15,B(r,.3),.5,14),this.fx.add(`drop`,e,t,r,i,n*3,8,{up:330,life:.8}),a!==`drop`&&this.fx.add(a,e,t,r,Math.ceil(i*.6),n*2.6,7,{up:300,life:.9}),L.boom(o*.7),this.shake=Math.max(this.shake,o*Math.min(16,n/12)))}castFx(e,t,n,r,i){let a=this.cols[this.av[e].team];t===`skim`?this.fx.add(`drop`,n,r,a,12,190,6,{ang:i+Math.PI,arc:1.2}):t===`patch`?(this.fx.ring(n,r,150,`#7bd137`,.6,12),this.fx.add(`heart`,n,r,`#7bd137`,10,90,7,{up:160,life:.9})):t===`ping`?(this.fx.ring(n,r,430,`#fff`,.9,8),this.fx.ring(n,r,300,`#fff`,.7,5)):t===`spring`?(this.fx.ring(n,r,46,`#fff`,.35),this.fx.add(`drop`,n,r,a,10,110,5,{up:60})):t===`fade`?this.fx.add(`bubble`,n,r,`#ffffff`,14,90,7,{up:120}):t===`zoomies`?this.fx.add(`bolt`,n,r,a,6,90,7,{up:200}):t===`tidal-wind`&&this.fx.ring(n,r,215,a,.75,6)}spawnShot(e,t){let n=this.av[e],r=n.r,i=f(r.weapon,r.nozzle),a=this.cols[n.team],o=this.near(t.x,t.y),s=e===this.me;n.shotAt=this.t,L.shot(i.id,s?1:o*.55),this.projs.push(...dt(e,t,i));let c=t.x+Math.cos(t.aim)*40,l=t.y+Math.sin(t.aim)*40;if(o&&i.kind!==`beam`&&this.fx.add(`drop`,c,l,a,i.pellets>1?6:2,130,4,{ang:t.aim,arc:1,up:70,z:24,life:.28}),s&&(this.shake=Math.max(this.shake,i.kind===`beam`?.8:Math.min(7,i.dmg*i.pellets/26)),i.pellets>1||i.kind===`charge`||i.kind===`lob`)&&Se(12),i.kind===`charge`){let e=y(this.world,t.x,t.y,t.aim,i.range*(.35+.65*t.power),t.lvl);this.lines.push({x:c,y:l-16,x2:t.x+Math.cos(t.aim)*e,y2:t.y+Math.sin(t.aim)*e-12,c:a,t:0,w:5+9*t.power})}i.kind===`beam`&&this.beams.set(e,this.t+.12)}frame(e){if(this.fps=xt(this.fps,1/Math.max(e,.001),.04),this.slowMs=xt(this.slowMs,e*1e3,.03),this.fx.q=this.slowMs>24?.45:1,this.hitStop>0&&(this.hitStop-=e,e*=.25),this.t+=e,this.phase===a.LIVE&&this.pred&&!this.ended)for(this.acc=Math.min(this.acc+e,.2);this.acc>=w;)this.acc-=w,this.tickInput();else this.acc=0,this.ctl.sample(this.rel,300),this.phase===a.LIVE&&this.pred||this.ctl.take();if(this.phase===a.COUNT){let e=Math.ceil(this.time-.4);e!==this.lastCount&&e<=3&&e>0&&(this.lastCount=e,L.count(e),this.banners=[{text:String(e),t:0,life:.9,color:`#fff`}])}else this.phase===a.LIVE&&this.lastCount!==0&&(this.lastCount<9&&(L.count(0),this.banners=[{text:`Splash!`,t:0,life:1,color:this.cols[this.team]}]),this.lastCount=0);if(this.phase===a.LIVE&&!this.info.practice&&this.time<=10.05&&this.time>0){let e=Math.ceil(this.time);e!==this.hint&&(this.hint=e,L.count(1))}this.advanceTime(e),this.interp(e);let t=Math.exp(-e*13);this.err.x*=t,this.err.y*=t;let n=this.pred,r=this.av[this.me];if(n){let e=this.acc/w;r.x=n.x+this.lastDisp.x*e+this.err.x,r.y=n.y+this.lastDisp.y*e+this.err.y,r.aim=n.aim,r.seen=!0,r.dead=!1,r.charge=n.charge,r.hp=this.hp,r.moving=Math.hypot(n.vx,n.vy),r.f=(n.surf?k.SURF:0)|(n.bubble>0?k.BUBBLE:0)|(n.over>0||n.wind>0?k.OVER:0)|(n.fade>0?k.FADE:0)|(n.jump>0?k.AIR:0)|(this.buf.at(-1)?.players.find(e=>e.i===this.me)?.f??0)&(k.REVEAL|k.BUBBLE)}for(let t of this.av)t.seen&&!t.dead&&(t.anim+=e*(t.f&k.SURF?1:Math.min(1.3,t.moving/210)),t.f&k.SURF&&t.moving>90&&Math.random()<e*26&&this.fx.add(`drop`,t.x,t.y,this.cols[t.team],1,60,4.5,{up:90,life:.35,ang:Math.random()*yt,z:2}),t.f&k.OVER&&Math.random()<e*24&&this.fx.add(this.fxKind(t.r),t.x,t.y,this.cols[t.team],1,80,6,{up:190}));this.projStep(e);for(let t of this.ents.values())t.t+=e,t.k===`monsoon`&&(t.x=bt(t.x+t.vx*e,60,this.world.W-60),t.y=bt(t.y+t.vy*e,60,this.world.H-60)),t.k===`plughole`&&t.t>.5&&Math.random()<e*30&&this.fx.add(`drop`,t.tx,t.ty,this.cols[t.team],1,160,6,{up:150});this.fx.step(e);for(let t of this.banners)t.t+=e;this.banners=this.banners.filter(e=>e.t<e.life).slice(-3),this.feed=this.feed.filter(e=>this.t-e.t<5);for(let t of this.lines)t.t+=e;this.lines=this.lines.filter(e=>e.t<.28),this.shake*=Math.exp(-e*9),this.hurtFlash=Math.max(0,this.hurtFlash-e*2.4),this.camera(e),this.draw(e)}rel=(e,t)=>{let n=this.av[this.me],r=this.view3.under(e,t);return{x:r.x-n.x,y:r.y-n.y}};tickInput(){let e=this.pred,t=this.lo.weapon,n=this.ctl.sample(this.rel,t.range),r=this.ctl.take(),i=this.ctl.aim,a=this.ctl.mag,s=xe.value.aimHelp&&this.ctl.mode!==`mouse`;if(this.autoTarget=null,s){let r=1/0,o=null;for(let n of this.foes()){let a=n.x-e.x,s=n.y-e.y,c=Math.hypot(a,s);if(c>t.range*1.1)continue;let l=i==null?0:Math.abs(Math.atan2(Math.sin(Math.atan2(s,a)-i),Math.cos(Math.atan2(s,a)-i)));if(i!=null&&l>.24||t.kind!==`lob`&&t.kind!==`ooze`&&y(this.world,e.x,e.y,Math.atan2(s,a),c,e.lvl)<c-20)continue;let u=c+l*500;u<r&&(r=u,o=n)}if(o&&(n.fire||i!=null)){let n=Math.atan2(o.y-e.y,o.x-e.x);i==null?(i=n,a=bt(Math.hypot(o.y-e.y,o.x-e.x)/t.range)):i+=Math.atan2(Math.sin(n-i),Math.cos(n-i))*.55,this.autoTarget=o}}i==null?this.aimHold>0?(this.aimHold--,i=e.aim):i=n.mx||n.my?Math.atan2(n.my,n.mx):e.aim:this.aimHold=14;let c=r.btn|(n.fire?ye.FIRE:0);r.cast&&(i=r.cast.a,a=r.cast.m),n.fire&&(e.lock>0||e.reload>0||e.ammo<.02)&&this.t-this.emptyAt>.4&&(this.emptyAt=this.t,L.empty());let l=e.reload;e.cd0,e.cd1,e.cd2,this.ended&&(c=0);let u=we({seq:++this.seq,mx:n.mx,my:n.my,aim:i,mag:a,btn:c}),d=e.x,f=e.y,p=(this.buf.at(-1)?.tick??0)-this.rt+N.ping.value/1e3/w;R.raw(o(u,p)),this.pend.push(u),this.pend.length>90&&this.pend.shift(),x(e,this.team,this.lo,u,this.ctx(!0)),this.lastDisp={x:e.x-d,y:e.y-f},Math.hypot(this.lastDisp.x,this.lastDisp.y)>40&&(this.lastDisp={x:0,y:0}),l>0&&e.reload===0&&L.reload()}foes(){let e=[];for(let t of this.av)t.team!==this.team&&t.seen&&!t.dead&&!(t.f&k.FADE)&&e.push(t);for(let t of this.targets)t.hp>0&&e.push(t);return e}advanceTime(e){let t=this.buf.at(-1);if(!t)return;let n=t.tick-2.6;for(this.rt+=e/w*bt(1+(n-this.rt)*.07,.8,1.25),n-this.rt>12&&(this.rt=n);this.delayed.length&&this.delayed[0].tick<=this.rt+1;){let e=this.delayed.shift();this.spawnShot(e.s.owner,e.s)}}interp(e){let t,n;for(let e=this.buf.length-1;e>=0;e--)if(this.buf[e].tick<=this.rt){t=this.buf[e],n=this.buf[e+1]??t;break}if(t??=this.buf[0],n??=t,!t||!n)return;let r=n===t?0:bt((this.rt-t.tick)/(n.tick-t.tick));for(let e of this.av){if(e.r.i===this.me&&this.pred)continue;let i=t.players.find(t=>t.i===e.r.i),a=n.players.find(t=>t.i===e.r.i)??i;if(!i||!a){e.seen=!1;continue}let o=Math.hypot(a.x-i.x,a.y-i.y)>120,s=o?a.x:xt(i.x,a.x,r),c=o?a.y:xt(i.y,a.y,r);if(e.moving=xt(e.moving,Math.hypot(a.x-i.x,a.y-i.y)/Math.max(1,n.tick-t.tick)/w,.3),e.r.i!==this.me||!this.pred){e.x=s,e.y=c;let t=Math.atan2(Math.sin(a.aim-i.aim),Math.cos(a.aim-i.aim));e.aim=i.aim+t*r}e.f=a.f,e.hp=a.hp,e.charge=a.charge,e.seen=!0,e.dead=!1}}projAcc=0;projStep(e){this.projAcc+=e;let t=0;for(;this.projAcc>=.03333333333333333&&t++<5;){this.projAcc-=w;for(let e of this.projs){let t=this.av[e.owner],n=this.cols[t.team];e.sx=e.x,e.sy=e.y,lt(e,this.world,t.seen?t:null,(e,r)=>{for(let n of this.ents.values())if(n.k===`umbrella`&&n.team!==t.team&&Math.hypot(e.x-n.x,e.y-n.y)<n.r){e.dead=!0,this.fx.add(`bubble`,e.x,e.y,this.cols[n.team],5,100,6,{z:20});return}r&&this.near(e.x,e.y)&&(e.w.kind===`lob`?this.boom(e.x,e.y,e.w.blast,n,20,this.fxKind(t.r)):this.fx.add(Math.random()<.5?this.fxKind(t.r):`drop`,e.x,e.y,n,e.w.pellets>1?2:5,120,4.5,{up:170,life:.4}))})}this.projs=this.projs.filter(e=>!e.dead)}}camera(e){let t=this.av[this.me],n=Math.max(P.h/425,P.w/940);this.cam.s=n;let r=t.x,i=t.y;if(this.pred){let e=this.ctl.aim==null?26:this.lo.weapon.id===`pinpoint`?170:66;r+=Math.cos(t.aim)*e,i+=Math.sin(t.aim)*e*.7}else t.koBy>=0&&this.av[t.koBy]?.seen&&this.t-t.deadAt>.9&&t.koBy!==this.me&&(r=this.av[t.koBy].x,i=this.av[t.koBy].y);let a=1-Math.exp(-e*7.5);this.cam.x+=(r-this.cam.x)*a,this.cam.y+=(i-this.cam.y)*a;let o=P.w/2/n,s=P.h/2/n;this.cam.x=o*2>this.world.W+120?this.world.W/2:bt(this.cam.x,o-60,this.world.W-o+60),this.cam.y=s*2>this.world.H+120?this.world.H/2:bt(this.cam.y,s-60,this.world.H-s+60)}draw(e){this.view3.render(e),he(this.cv);let t=this.cv.getContext(`2d`),n=P.dpr;t.setTransform(n,0,0,n,0,0),t.clearRect(0,0,P.w,P.h),this.tags(t),this.t-this.miniAt>.25&&(this.miniAt=this.t,this.drawMini(this.cols)),function(e,t,n){let r=P.u,i=t.cols,o=t.team,s=P.w,l=P.h,u=t.t;if(t.hurtFlash>0||t.hp<35&&t.pred){let n=Math.max(t.hurtFlash*.55,t.hp<35&&t.pred?.3+.1*Math.sin(u*8):0),r=e.createRadialGradient(s/2,l/2,l*.42,s/2,l/2,s*.62);r.addColorStop(0,`rgba(0,0,0,0)`),r.addColorStop(1,i[1-o]),e.globalAlpha=n,e.fillStyle=r,e.fillRect(0,0,s,l),e.globalAlpha=1}if(t.overflow&&!t.ended){e.globalAlpha=.35+.15*Math.sin(u*5);for(let t of[0,l]){e.beginPath(),e.moveTo(0,t);for(let n=0;n<=s;n+=16)e.lineTo(n,t+(t?-1:1)*(5+4*Math.sin(n*.03+u*4))*r);e.lineTo(s,t),e.closePath(),e.fillStyle=`#ffcf1f`,e.fill()}e.globalAlpha=1}let d=s/2,f=25*r,p=t.info.rules,m=1-o,h=e=>p===`turf`?t.cover[e]*100:t.score[e],g=e=>bt(p===`turf`?t.cover[e]/.75:t.score[e]/Math.max(1,t.info.goal));if(!t.info.practice)for(let[n,a]of[[o,-1],[m,1]]){let o=150*r,s=21*r,c=a<0?d-38*r-o:d+38*r;H(e,c,f-s/2,o,s,s/2),W(e,`rgba(16,36,62,.78)`,3*r),e.save(),H(e,c,f-s/2,o,s,s/2),e.clip();let l=g(n)*(o-8*r)+8*r;e.beginPath();let m=a<0?c+o-l:c+l;e.moveTo(a<0?c+o:c,f-s);for(let t=-s;t<=s;t+=3)e.lineTo(m+Math.sin(t*.35/r+u*6)*2.4*r,f+t);e.lineTo(a<0?c+o:c,f+s),e.closePath(),e.fillStyle=i[n],e.fill(),e.fillStyle=`rgba(255,255,255,.3)`,e.fillRect(c,f-s/2+3*r,o,3*r),e.restore(),an(e,p===`rush`?String(Math.floor(h(n))):h(n).toFixed(+(p===`turf`))+`%`,a<0?c+27*r:c+o-27*r,f+.5,13*r,`#fff`,{out:2.6*r}),t.av.filter(e=>e.team===n).forEach((s,l)=>{let u=a<0?c+o-13*r-l*25*r:c+13*r+l*25*r,d=f+25*r,p=s.dead||s.away;if(U(e,u,d,9.5*r),W(e,p?`#4a5d78`:i[n],2.4*r,s.r.i===t.me?`#fff`:z),p)m5(e,`close`,u,d,7*r,`#fff`);else for(let t of[-1,1])U(e,u+t*3.3*r,d-r,2.4*r,3*r),e.fillStyle=`#fff`,e.fill(),U(e,u+t*3.3*r+.6*r,d-.6*r,1.2*r),e.fillStyle=z,e.fill()})}let _=t.time<=10&&t.phase===a.LIVE&&!t.info.practice,v=_?1+.12*(1-t.time%1):1;nn(e,d,f+3*r,33*r*v,7,u,8),W(e,_?`#ff5a4e`:t.overflow?`#ffcf1f`:`#fff`,3.4*r);let y=Math.max(0,Math.ceil(t.time));an(e,t.info.practice?`Range`:t.phase<a.LIVE?`${Math.floor(t.info.seconds/60)}:${String(t.info.seconds%60).padStart(2,`0`)}`:`${Math.floor(y/60)}:${String(y%60).padStart(2,`0`)}`,d,f+3.5*r,(t.info.practice?14:19)*r*v,_?`#fff`:z);let b=104*r,x=b*t.world.h/t.world.w,S=P.sl+52*r,C=11*r,w=t.world.def.theme;e.globalAlpha=.92,H(e,S,C,b,x,7*r),W(e,w.floorB,3*r),e.save(),H(e,S,C,b,x,7*r),e.clip(),e.imageSmoothingEnabled=!0,e.drawImage(t.mini,S,C,b,x);let T=b/t.world.w;for(let n=0;n<t.world.h;n++)for(let r=0;r<t.world.w;r++){let a=t.world.tiles[n*t.world.w+r];(a===c.WALL||a===c.VOID||a===c.COVER||a>=7)&&(e.fillStyle=a===c.VOID?w.void:a===c.PAD_A?i[0]:a===c.PAD_B?i[1]:w.face,e.fillRect(S+r*T,C+n*T,T+.4,T+.4))}e.restore();for(let n of t.av)n.seen&&!n.dead&&(n.team===o||n.f&k.REVEAL||Math.hypot(n.x-t.cam.x,n.y-t.cam.y)<480)&&(U(e,S+n.x/t.world.W*b,C+n.y/t.world.H*x,(n.r.i===t.me?4.4:3.4)*r),W(e,n.r.i===t.me?`#fff`:B(i[n.team],.25),1.8*r));e.globalAlpha=1,t.feed.forEach((t,n)=>{let a=u-t.t,o=St.out(bt(a*5)),c=20*r+n*21*r,l=s-P.sr-12*r+(1-o)*160*r;e.globalAlpha=bt((5-a)*2),e.font=`400 ${11.5*r}px 'Bagel Fat One'`;let d=e.measureText(t.b).width,f=e.measureText(t.a).width;H(e,l-d-f-44*r,c-9*r,f+d+44*r,18*r,9*r),e.fillStyle=`rgba(16,36,62,.72)`,e.fill(),an(e,t.b,l-9*r,c,11.5*r,B(i[t.tb],.3),{align:`right`}),nn(e,l-d-22*r,c,7*r,3+n),e.fillStyle=i[t.ta],e.fill(),an(e,t.a,l-d-34*r,c,11.5*r,B(i[t.ta],.3),{align:`right`}),e.globalAlpha=1}),t.banners.forEach((t,n)=>{let i=bt(t.t*5),a=bt((t.life-t.t)*5),o=t.text.length<3||t.text===`Splash!`,s=(o?74:31)*r*St.back(i),c=l*(o?.42:.27)+n*(o?0:44*r);e.save(),e.globalAlpha=a,e.translate(d,c),e.rotate(-.05),an(e,t.text,0,0,s,t.color===`#fff`?`#fff`:B(t.color,.12),{out:6*r}),t.sub&&an(e,t.sub,0,25*r,14*r,`#fff`,{out:3.4*r}),e.restore()});let E=t.av[t.me];if(t.phase===a.LOAD&&an(e,`Waiting for everyone to land`,d,l*.5,21*r,`#fff`,{out:5*r}),E.dead&&!t.pred&&t.phase===a.LIVE&&!t.ended){let n=t.av[E.koBy],i=Math.max(0,t.respawnAt-u);e.fillStyle=`rgba(16,36,62,.35)`,e.fillRect(0,0,s,l),an(e,n&&n!==E?`Splatted by ${n.r.name}`:`Splatted`,d,l*.5,24*r,`#fff`,{out:5*r}),an(e,i>.1?`Back in ${i.toFixed(1)}`:`Any second now`,d,l*.5+31*r,17*r,`#ffcf1f`,{out:4*r})}if(t.autoTarget&&t.pred){let{x:n,y:i}=t.view3.at(t.autoTarget.x,t.autoTarget.y,32);e.save(),e.translate(n,i),e.rotate(u*1.5);for(let t=0;t<4;t++)e.rotate(yt/4),e.beginPath(),e.arc(0,0,30*r,-.35,.35),e.lineWidth=3.4*r,e.strokeStyle=`#fff`,e.stroke();e.restore()}if(t.ended||g5(e,t,u),t.ctl.mode===`mouse`&&t.pred){let n=t.ctl.mouse;for(let[t,i]of[[6,z],[3,`#fff`]])U(e,n.x,n.y,11*r),e.lineWidth=t,e.strokeStyle=i,e.stroke(),U(e,n.x,n.y,t*.6),e.fillStyle=i,e.fill()}let D=N.ping.value;D>150&&an(e,`${D} ms`,s-P.sr-14*r,l-9*r,10*r,`#ff5a4e`,{align:`right`,out:2.4*r})}(t,this,e)}drawMini(e){let t=this.grid,n=this.mini.getContext(`2d`),r=n.createImageData(t.w,t.h),i=[0,1].map(t=>{let n=parseInt(e[t].slice(1),16);return[n>>16,n>>8&255,n&255]});for(let e=0;e<t.own.length;e++){let n=t.own[e];if(n){let t=i[n-1];r.data[e*4]=t[0],r.data[e*4+1]=t[1],r.data[e*4+2]=t[2],r.data[e*4+3]=255}}n.putImageData(r,0,0)}tags(e){let t=this.cam.s;for(let n of this.av){if(!n.seen||n.dead||n.f&k.FADE&&n.team!==this.team)continue;let r=n.r.i===this.me,i=n.team!==this.team,a=this.view3.at(n.x,n.y,92);if(!(a.x<-60||a.x>P.w+60||a.y<-40||a.y>P.h+40)){if(e.save(),e.translate(a.x,a.y),e.scale(t,t),r||an(e,n.r.name,0,-9,10.5,i?B(this.cols[n.team],.45):`#fff`,{out:2.4}),(r||n.hp<100||!i)&&(H(e,-22,-1,44,7,3.5),W(e,`#33466a`,2),H(e,-22,-1,Math.max(4,44*n.hp/100),7,3.5),e.fillStyle=n.hp<35&&Math.sin(this.t*14)>0?`#fff`:i?`#ff5a4e`:`#7bd137`,e.fill()),r&&this.pred){let t=this.pred,n=this.lo.weapon.ammo,r=n.type===`mag`||n.type===`shells`?n.size:0;if(t.reload>0&&n.type===`mag`)H(e,-22,9,44,4.5,2),W(e,`#33466a`,1.6),H(e,-22,9,44*(1-t.reload/n.reload),4.5,2),e.fillStyle=`#ffcf1f`,e.fill();else if(r&&r<=10){let n=44/r,i=Math.round(t.ammo*r);for(let t=0;t<r;t++)H(e,-22+t*n+.8,9,n-1.6,4.5,2),W(e,t<i?`#fff`:`#33466a`,1.6)}else H(e,-22,9,44,4.5,2),W(e,`#33466a`,1.6),H(e,-22,9,Math.max(1,44*t.ammo),4.5,2),e.fillStyle=t.lock>0?Math.sin(this.t*20)>0?`#ff5a4e`:`#fff`:B(this.cols[this.team],.5),e.fill()}if(e.restore(),r&&this.pred&&this.lo.weapon.kind===`charge`&&this.pred.charge>0){let r=this.view3.at(n.x,n.y,36);e.beginPath(),e.arc(r.x,r.y,38*t,-Math.PI/2,-Math.PI/2+yt*this.pred.charge),e.lineWidth=5*t,e.lineCap=`round`,e.strokeStyle=this.pred.charge>=1?`#fff27a`:`#fff`,e.stroke()}}}for(let n of this.targets)if(n.hp>0){let r=this.view3.at(n.x,n.y,74);e.save(),e.translate(r.x,r.y),e.scale(t,t),H(e,-18,-3,36,6,3),W(e,`#33466a`,2),H(e,-18,-3,36*n.hp/100,6,3),e.fillStyle=`#ff5a4e`,e.fill(),e.restore()}this.fx.drawNums(e,(e,t)=>this.view3.at(e,t,0),t)}level(){let e=this.pred;return e?O(this.world,e.x,e.y)===c.HIGH:!1}},v5=Math.PI/2,y5=-30,b5={top:`#5cc0ea`,low:`#d8f3fb`},x5=class{scene=new vc;boats=[];gulls=[];clouds=[];walls=[];constructor(){let e=this.scene;this.sky(),this.sea();let t=new E4,n=0,r=e=>452-Math.min(1,-e/1500)*190;for(let e of[-1,1]){for(let i=-150;i>-1500;n++){let a=124+V(n,2)*56,o=i>-330,s=(o?205:128)+V(n,5)*(o?40:88),c=r(i)+(V(n,9)-.5)*24;S3(t,[e*c,4,i-a/2],e*(.42-v5),a,s,112,n+(e>0?3:0),{shop:n%3==1&&!o,flat:n%5==3,ends:e});let l=e*(.42-v5),u=(t,n,r,o,s)=>this.walls.push({x:e*c+t*Math.cos(l)+n*Math.sin(l),y:r,z:i-a/2-t*Math.sin(l)+n*Math.cos(l),a:l+o,r:s});n%5!=2&&u((V(n,21)-.5)*a*.5,58,80+V(n,22)*(s-110),0,24+V(n,23)*16),u(e*(a/2+1.5),(V(n,25)-.5)*40,60+V(n,24)*(s-90),e*v5,26+V(n,26)*16),i-=a+22}for(let n=0;n<13;n++){let i=-120-n*112,a=r(i)-104;t.add(Y(330,24,116,3),n%2?`#c79259`:`#cf9b62`,{p:[e*(a+165),-8,i]}),t.add(Y(9,6,114,1.5),`#e2ae74`,{p:[e*(a+3),5,i]}),t.add(X(6.5,7.5,74,8),`#a56d3c`,{p:[e*(a-4),-14,i+30]}),t.add(X(7.5,7.5,4,8),`#dba56b`,{p:[e*(a-4),24,i+30]})}for(let[n,i]of[[-210,1.15],[-560,1.05],[-960,1]])C3(t,[e*(r(n)-72),3,n],i);for(let n=0;n<5;n++){let i=-372-n%3*25;t.add(Y(22,20,22,2),n%2?`#c98a4e`:`#b87a42`,{p:[e*(r(i)-78+n%2*8),13+(n>2?20:0),i+(n>2?10:0)],r:[0,n*.3,0]})}}for(let e of[-560,-372,-186,186,372,560])w3(t,[e,0,-64],1.25);for(let[e,n]of[[-372,-186],[186,372],[-560,-372],[372,560]])T3(t,[e,46,-64],[n,46,-64],24);t.add(Y(1500,12,14,3),`#a9713f`,{p:[0,-7,-80]});for(let e=-600;e<=600;e+=150)t.add(X(9,10,80,8),`#9a6234`,{p:[e,-44,-70]});for(let[e,n,r]of[[-1150,-2700,300],[-560,-2900,220],[620,-2850,260],[1250,-2600,330]])t.add(J(16),`#7fb9a8`,{p:[e,-60,n],s:[r*1.9,r*.5,90],em:.55,to:`#a5d6bd`});let i=l4({}),a=l4({outline:1.6});i.uniforms.uFogOn=a.uniforms.uFogOn={value:1};let o=f4(t.geo(),i,a);e.add(o),this.dock(),this.splats();for(let[t,n,r,o,s]of[[`row`,-262,-230,1.1,.32],[`motor`,-214,-520,1.2,.2],[`sail`,-118,-1150,1.25,.5],[`sail`,236,-400,1.3,2.85],[`row`,190,-860,1.1,2.5]]){let c=new E4;e6(c,t);let l=f4(c.geo(),i,a);l.scale.setScalar(o),e.add(l),this.boats.push({o:l,x:n,z:r,s:o,r:s})}for(let e=0;e<4;e++)this.gull(e)}sky(){let e=new ih({depthWrite:!1,depthTest:!1,uniforms:{a:{value:S5(b5.top)},b:{value:S5(b5.low)}},vertexShader:`varying vec3 d; void main(){ d=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }`,fragmentShader:`uniform vec3 a,b; varying vec3 d; void main(){ float h=normalize(d).y; gl_FragColor=vec4(mix(b,a,smoothstep(-.02,.42,h)),1.); }`,side:1}),t=new vd(new Sm(10,20,12),e);t.renderOrder=-10,t.frustumCulled=!1,this.scene.add(t);let n=new ed({transparent:!0,depthWrite:!1}),r=new xm(2,1),i=()=>{let e=c5(`cloud`);if(e&&!n.map){let t=t3(640,315,t=>t.drawImage(e,0,0,640,315));n.map=t,n.needsUpdate=!0;for(let e of this.clouds)e.visible=!0}};for(let[e,t,i,a]of[[-1150,330,-2600,330],[-420,250,-2800,250],[330,300,-2750,230],[1050,250,-2650,400],[-900,90,-2850,480],[760,80,-2900,520],[120,520,-2500,300]]){let o=new vd(r,n);o.position.set(e,t,i),o.scale.set(a,a,1),o.visible=!1,o.renderOrder=-8,o.userData.x=e,this.clouds.push(o),this.scene.add(o)}l5(i),i()}sea(){let e=new ih({uniforms:{uT:i4.uT},vertexShader:`varying vec3 w; varying float d; void main(){ w=(modelMatrix*vec4(position,1.)).xyz; vec4 v=viewMatrix*vec4(w,1.); d=-v.z; gl_Position=projectionMatrix*v; }`,fragmentShader:`uniform float uT; varying vec3 w; varying float d; float h1(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); } float ns(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }
      void main(){ vec2 p=w.xz; float n=ns(p*vec2(.012,.03)+vec2(uT*.12,uT*.2))+.5*ns(p*vec2(.03,.075)-vec2(uT*.15,0.)); vec3 c=mix(vec3(.10,.66,.72),vec3(.27,.82,.84),smoothstep(-200.,-1800.,p.y)); c=mix(c,vec3(.05,.55,.64),smoothstep(.62,.5,n)*.55); c=mix(c,vec3(.62,.95,.95),smoothstep(1.,1.05,n)*.75); float q=abs(abs(p.x)-(348.-min(1.,-p.y/1500.)*190.)); c=mix(c,vec3(1.),smoothstep(16.,9.,q+6.*sin(p.y*.06+uT*1.5))*.6); c=mix(c,vec3(1.),smoothstep(-94.,-90.,p.y+4.*sin(p.x*.05+uT*1.7))*.7);
      vec2 g=p/vec2(64.,120.),i=floor(g),f=(fract(g)-.5)*vec2(64.,120.)*vec2(1.,.42); float r=h1(i); if(r>.72){ float s=pow(max(0.,sin(uT*1.6+r*90.)),6.); f=abs(f); float z=max(0.,1.-(f.x+f.y*14.)/9.)+max(0.,1.-(f.x*14.+f.y)/9.); c+=min(1.,z)*s; }
      c=mix(c,vec3(.80,.95,.97),smoothstep(900.,3000.,d)*.75); gl_FragColor=vec4(c,1.); }`}),t=new vd(new xm(9e3,6e3).rotateX(-v5).translate(0,y5,-2900),e);this.scene.add(t)}dock(){let e=t3(1024,1024,e=>{for(let t=0;t<8;t++){let n=-V(t,4)*500;for(;n<1024;){let r=420+V(t,n|0)*260,i=[`#dba468`,`#e2ae74`,`#d39a5e`,`#dfa86d`][(t*3+ +(n>300))%4];e.fillStyle=i,e.fillRect(t*128,n,128,r),e.strokeStyle=en(i,.14),e.lineWidth=3;for(let i=0;i<5;i++){let a=t*128+14+V(t+i,n|0)*100;e.beginPath(),e.moveTo(a,n+V(i,t)*100),e.quadraticCurveTo(a+(V(i,3)-.5)*20,n+r*.5,a+(V(i,7)-.5)*14,n+r*(.6+V(i,8)*.4)),e.stroke()}e.fillStyle=B(i,.22),e.fillRect(t*128+4,n,6,r),e.fillStyle=`#8d5b33`,e.fillRect(t*128,n+r-5,128,6);for(let[i,a]of[[26,24],[102,24],[26,r-26],[102,r-26]])e.beginPath(),e.ellipse(t*128+i,n+a,7,7,0,0,yt),e.fillStyle=`#8d5b33`,e.fill(),e.beginPath(),e.arc(t*128+i-1.5,n+a-1.5,3.5,0,yt),e.fillStyle=`#b9a892`,e.fill();n+=r}e.fillStyle=`#7d4d2a`,e.fillRect(t*128-3,0,6,1024)}},!0);e.anisotropy=8;let t=new xm(1600,640).rotateX(-v5).translate(0,0,246),n=t.getAttribute(`uv`),r=t.getAttribute(`position`);for(let e=0;e<n.count;e++)n.setXY(e,r.getX(e)/330+.065,-r.getZ(e)/330);let i=new Float32Array(16),a=new Float32Array(12).fill(1);for(let e=0;e<4;e++)i[e*4+1]=1;t.setAttribute(`fx`,new Tl(i,4)),t.setAttribute(`color`,new Tl(a,3)),this.scene.add(new vd(t,l4({map:e})))}splats(){let e=new hu,t=[],n=[],r=[],i=[],a=(e,a,o,s,c=0)=>{let l=t.length/3;for(let[i,c]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let l=(i*Math.cos(s)-c*Math.sin(s))*a,u=(i*Math.sin(s)+c*Math.cos(s))*a;t.push(e[0]+l,e[1],e[2]-u),r.push(0,1,0),n.push((o+(i+1)/2)/6,(c+1)/2)}i.push(l,l+1,l+2,l,l+2,l+3)},o=0;for(let e of this.walls){let n=t.length/3;a([0,0,0],e.r,o++%6,o*1.3,0);for(let i=0;i<4;i++){let a=(n+i)*3,o=t[a],s=-t[a+2];t[a]=e.x+Math.cos(e.a)*o,t[a+1]=e.y+s,t[a+2]=e.z-Math.sin(e.a)*o,r[a]=Math.sin(e.a),r[a+1]=0,r[a+2]=Math.cos(e.a)}}for(let[e,t,n,r]of[[-250,40,46,0],[262,86,50,4],[150,-34,24,5],[-120,118,26,3],[330,-20,34,2],[-360,-10,36,1]])a([e,.8,t],n,r,e,0);e.setAttribute(`position`,new Tl(new Float32Array(t),3)),e.setAttribute(`normal`,new Tl(new Float32Array(r),3)),e.setAttribute(`uv`,new Tl(new Float32Array(n),2)),e.setIndex(i);let s=new ed({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,side:2}),c=new vd(e,s);c.renderOrder=1,c.visible=!1,this.scene.add(c);let l=()=>{!s.map&&u5.every(e=>c5(e))&&(s.map=t3(1536,256,e=>u5.forEach((t,n)=>e.drawImage(c5(t),n*256+4,4,248,248))),s.needsUpdate=!0,c.visible=!0)};l5(l),l()}gull(e){let t=new E4;t.add(J(12),`#ffffff`,{s:[5,4.5,14]}),t.add(J(12),`#ffffff`,{p:[0,3,13],s:5}),t.add(X(.6,2,8,6),`#ff9b2f`,{p:[0,2,20],r:[v5,0,0]}),t.pair(J(6),`#10243e`,{p:[3.6,4.5,15.5],s:1.2}),t.add(y4([-4,0,4,0,7,-12,-7,-12],2),`#c9d9e3`,{p:[0,0,-11],r:[v5,0,0]});let n=new lc;n.add(f4(t.geo(),u4,d4));let r=e=>{let t=new E4;t.add(y4([0,-5,20,-7,38,-1,20,5,0,6],2,.7),`#ffffff`,{r:[v5,0,0]}),t.add(y4([26,-6,46,1,28,4],2.2,.7),`#5d7386`,{r:[v5,0,0]});let r=new lc,i=f4(t.geo(),u4,d4);return r.add(i),i.rotation.y=e<0?Math.PI:0,r.position.set(e*3,2,2),n.add(r),r},i=r(-1),a=r(1);this.scene.add(n),this.gulls.push({g:n,l:i,r:a,p:e*1.9})}frame(e){i4.uT.value=e;for(let[t,n]of this.boats.entries())n.o.position.set(n.x+Math.sin(e*.2+t)*8,-27+Math.sin(e*1.3+t*2)*2.2,n.z),n.o.rotation.set(Math.sin(e*1.1+t)*.035,n.r+Math.sin(e*.3+t)*.05,Math.sin(e*.9+t*3)*.03);this.gulls.forEach((t,n)=>{let r=e*(.16+n*.02)+t.p,i=210+n*70;t.g.position.set(Math.cos(r)*i+(n%2?90:-90),165+n*24+Math.sin(e*.7+n)*14,-430-n*110+Math.sin(r)*150),t.g.rotation.set(0,Math.atan2(-Math.sin(r)*i,Math.cos(r)*150),.18);let a=Math.sin(e*5+n*2)*(.25+.35*Math.max(0,Math.sin(e*.5+n)));t.l.rotation.z=-a,t.r.rotation.z=a,t.g.scale.setScalar(.95)});for(let t of this.clouds)t.position.x=(t.userData.x+e*5+1900)%3800-1900}},S5=e=>{let t=parseInt(e.slice(1),16);return new K((t>>16)/255,(t>>8&255)/255,(t&255)/255)};function C5(){let e=new E4;e.add(X(41,44,10,28),`#b9783f`,{p:[0,5,0]}),e.add(_4(39.5,3.4,32),`#d99c5e`,{p:[0,10,0],r:[v5,0,0]}),e.add(X(36,36,2,28),`#d39a5e`,{p:[0,10,0]});for(let t=-2;t<=2;t++)e.add(Y(.9,1,Math.sqrt(1296-(t*13)**2)*1.9,.3),`#8d5b33`,{p:[t*13,11,0]});e.add(X(5,5,42,10),`#c98a4e`,{p:[0,30,0]}),e.add(Y(66,25,7,6),`#fdf6e3`,{p:[0,58,3]}),e.add(Y(66,5,7.5,2),`#cdbfa6`,{p:[0,47,3]});let t=`#fdf6e3`,n=`#1f2f3f`;e.add(J(16),t,{p:[0,92,0],s:[14.5,14.5,4]}),e.add(J(16),t,{p:[0,68,0],s:[22,17,4]}),e.add(J(16),n,{p:[0,92,3],s:[10.5,10.5,3.5],em:1}),e.add(J(16),n,{p:[0,68,2.5],s:[17.5,13,3.5],em:1});let r=f4(e.geo(),u4,d4),i=t3(256,96,e=>{e.fillStyle=n,e.font=`400 56px 'Bagel Fat One'`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`+ PARTY`,128,52)}),a=new vd(new xm(58,21.75),new ed({map:i,transparent:!0}));return a.position.set(0,59.5,7),r.add(a),r}var w5={dirty:!1},T5=Math.PI/2,E5=new vc,e7=new cg(20,1,20,3e3),t7=new G;function n7(e,t,n,r,i,a,o=.1){if(!n3||r3)return;let s=e.getTransform(),c=Math.hypot(s.a,s.b)*n;n3.getDrawingBufferSize(t7);let l=Math.max(16,Math.min(Math.ceil(c),t7.x,t7.y,640)),u=n3.getPixelRatio(),d=n/2/Math.tan(10*Math.PI/180);e7.position.set(a[0],a[1]+Math.sin(o)*d,Math.cos(o)*d),e7.lookAt(a[0],a[1],0),e7.updateMatrixWorld();let f=i4.uFog.value.w,p=i4.uShade.value.clone(),m=i4.uGlow.value.clone(),h=i4.uPx.value;i4.uFog.value.w=0,i4.uShade.value.set(.66,.72,.9),i4.uGlow.value.set(1,.99,.95),i4.uPx.value=2*Math.tan(10*Math.PI/180)/150,E5.add(t),n3.setScissorTest(!0),n3.setScissor(0,0,l/u,l/u),n3.setViewport(0,0,l/u,l/u),n3.setClearColor(0,0),n3.render(E5,e7),E5.remove(t);let g=n3.domElement,_=n/l;e.drawImage(g,1,g.height-l+1,l-2,l-2,r-n/2+_,i-n/2+_,n-_*2,n-_*2),n3.setScissorTest(!1),n3.setViewport(0,0,t7.x/u,t7.y/u),n3.setClearColor(0,1),i4.uFog.value.w=f,i4.uShade.value.copy(p),i4.uGlow.value.copy(m),i4.uPx.value=h,w5.dirty=!0}var r7=null;function i7(e,t){t.noShadow||(e.fillStyle=`rgba(11,26,51,.26)`,U(e,0,1,34,8),e.fill()),r7??=new d8(1.7);let n=i4.uT.value;i4.uT.value=t.t,r7.update({blink:0,...t,yaw:t.yaw??(t.flip?-.32:.3)});let r=null,i=t.anim;(i===`geyser`||i===`throne`)&&(r=o7(i,t.team??ie(t.look.color)?.look.a??`#25c5ff`),r7.root.add(r)),n7(e,r7.root,210,0,-66,[0,66]),r&&r7.root.remove(r),i4.uT.value=n}var a7=new e3(8);function o7(e,t){return a7.get(e+t,()=>{let n=new E4;if(e===`geyser`){n.add(X(15,20,62,14),B(t,.12),{p:[0,29,0],gl:1}),n.add(_4(22,7,18),B(t,.3),{p:[0,4,0],r:[T5,0,0],gl:1});for(let e=0;e<7;e++)n.add(J(10),e%2?t:B(t,.35),{p:[Math.cos(e*.9)*17,56+e%3*4,Math.sin(e*.9)*17],s:7+e%3*2,gl:1})}else n.add(Y(72,110,14,6),`#ffb31a`,{p:[0,55,-22],gl:.8}),n.add(Y(52,66,5,3),en(t,.1),{p:[0,66,-14]}),n.add(Y(70,22,46,5),`#ffcf5a`,{p:[0,11,0],gl:.8}),n.pair(Y(12,40,44,5),`#ffb31a`,{p:[38,22,0],gl:.8}),n.pair(J(12),t,{p:[34,114,-22],s:8,gl:1}),n.add(J(12),t,{p:[0,118,-22],s:11,gl:1});let r=n.geo();return{o:f4(r,u4,d4),dispose:()=>r.dispose()}}).o}var s7=new lc,c7=new vd,l7=new vd(void 0,d4);l7.renderOrder=-1,s7.add(c7,l7);function u7(e,t,n,r,i){let a=wb(n);c7.geometry=l7.geometry=Cb(t,r,!!a),c7.material=a??u4,s7.rotation.set(t===`backspin`?1.05:.16,-.42+Math.sin(i*1.4)*.12,0),n7(e,s7,170,30,-4,[30,4],.12)}var d7=new Map,f7={common:{body:`#c98a4e`,band:`#8d5b33`,gem:`#ffcf1f`},rare:{body:`#3aa8ec`,band:`#fdf6e3`,gem:`#ffcf1f`},epic:{body:`#9a5cf0`,band:`#ffcf1f`,gem:`#ff8fc7`,em:.3},legendary:{body:`#ffb31a`,band:`#fff3c4`,gem:`#ff5a4e`,em:.4},mythic:{body:`#ff4f8b`,band:`#25f0c8`,gem:`#ffffff`,em:.8}},p7=new lc,m7=f4(new hu,u4,d4),h7=new lc,g7=f4(new hu,u4,d4);h7.add(g7),p7.add(m7,h7);var _7=(e,t)=>{e.geometry=t,e.children[0].geometry=t};function v7(e,t,n,r,i,a,o=0,s=0){if(e.save(),e.translate(n,r),e.scale(i/100,i/100),e.fillStyle=`rgba(11,26,51,.28)`,U(e,0,40,46,11),e.fill(),o>.02){let t=e.createRadialGradient(0,-10,2,0,-10,78);t.addColorStop(0,`rgba(255,248,200,${.95*o})`),t.addColorStop(1,`rgba(255,248,200,0)`),e.fillStyle=t,e.fillRect(-80,-90,160,160)}let[c,l]=function(e){let t=d7.get(e);if(t)return t;let n=f7[e]??f7.common,r=new E4,i=new E4,a=e===`common`,o=e===`legendary`||e===`mythic`,s=n.em??0;if(r.add(Y(70,44,54,5),en(n.body,.12),{p:[0,22,0],to:n.body,gl:a?.1:.7}),r.add(Y(60,3,44,1),`#fff2b8`,{p:[0,44,0],em:1}),a)for(let e of[14,29])r.add(Y(71,1.6,55,.4),n.band,{p:[0,e,0]});for(let e of[-30,30])for(let t of[-22.5,22.5])r.add(Y(13,46,12,3),n.band,{p:[e,22.5,t],gl:.6});if(r.add(Y(74,8,58,2.5),n.band,{p:[0,5,0],gl:.6}),a)for(let e of[-1,1])r.add(Y(62,7,3,1),n.band,{p:[0,24,e*27.5],r:[0,0,.62]});if(o){i.add(X(27,27,72,20),n.body,{p:[0,0,27],r:[0,0,T5],gl:1});for(let e of[-28,0,28])i.add(_4(27.5,3.4,24,Math.PI),n.band,{p:[e,0,27],r:[0,T5,0],gl:.7});i.add(Y(75,6,58,2),n.band,{p:[0,0,27],gl:.7})}else{i.add(Y(76,13,60,4.5),n.body,{p:[0,6,27],gl:a?.1:.7});for(let e of[-30,30])i.add(Y(13,15,62,3),n.band,{p:[e,6,27],gl:.6});a||i.add(Y(15,15,62,3),n.band,{p:[0,6,27],gl:.6})}let c=e===`epic`?y4([0,13,4,4,13,3,6,-3,8,-12,0,-7,-8,-12,-6,-3,-13,3,-4,4],6):e===`mythic`?y4([0,14,11,3,0,-14,-11,3],8):null;return i.add(X(11,11,6,20),e===`mythic`?n.gem:en(n.gem,.15),{p:[0,o?1:2,57],r:[T5,0,0],gl:1}),c?i.add(c,n.gem,{p:[0,o?1:2,61],em:s,gl:1}):i.add(J(12),n.gem,{p:[0,o?1:2,60],s:[6,6,3],em:s,gl:1}),d7.set(e,t=[r.geo(),i.geo()]),t}(t);if(_7(m7,c),_7(g7,l),h7.position.set(0,46+o*10,-27),h7.rotation.x=-o*1.9-(o?0:Math.max(0,Math.sin(a*2+t.length))*.02),p7.rotation.set(0,-.5+Math.sin(a*.8)*.1,s),n7(e,p7,160,0,-6,[0,38],.32),t===`mythic`){e.fillStyle=`#ffffff`;for(let t=0;t<6;t++){let n=(a*.4+t/6)%1;e.globalAlpha=Math.sin(n*Math.PI)*.9,rn(e,Math.sin(t*2.4+a*.5)*44,10-n*66,3.8,4,.3),e.fill()}e.globalAlpha=1}e.restore()}var y7=e(null),b7=[0,104,647,0,-.044,0],x7=[70,150,330,-.34,.02,.46],S7=Math.tan(34*Math.PI/360),C7={boxes:[-30,160,300,.36,-.02,.46],shop:[40,128,250,-.52,.03,.46],pass:[-60,170,200,.16,.06,.46],missions:[-40,140,280,.5,.02,.46],friends:[60,150,330,-.2,.03,.46],settings:[0,210,330,.06,.1,.46],profile:[-50,150,320,.28,0,.46],layout:[0,210,330,0,.12,.46],admin:[0,210,330,0,.12,.5]},w7=[[0,230],[-104,158],[104,158],[-196,108],[196,108],[-58,52],[58,52],[0,-8]],T7=class{scene;all=new Map;constructor(e){this.scene=e}get(e,t=0,n=0,r=0){let i=this.all.get(e);return i||(i={hero:new d8,x:t,y:n,z:r,prop:null,pk:``},this.scene.add(i.hero.root),this.all.set(e,i)),i}prop(e,t,n){let r=t===`geyser`||t===`throne`?t+n:``;r!==e.pk&&(e.prop?.removeFromParent(),e.pk=r,e.prop=r?o7(t,n).clone():null,e.prop&&this.scene.add(e.prop)),e.prop&&(e.prop.position.set(e.x,e.y,e.z),e.prop.scale.copy(e.hero.root.scale),e.prop.rotation.y=e.hero.root.rotation.y)}keep(e){for(let[t,n]of this.all)e.includes(t)||(n.hero.root.removeFromParent(),n.hero.dispose(),n.prop?.removeFromParent(),this.all.delete(t))}},E7=class{cv;t=0;fx=new sn;emotes=new Map;mode=`stage`;vs=null;res=null;onSlot=()=>{};hits=[];cam=new cg(34,2,8,9e3);shot=[...b7];bay=null;crew;stands=[];marks;show=null;rest=0;constructor(e){this.cv=e}emote(e,t){this.emotes.set(e,{anim:ie(t).look.anim,at:this.t})}tap(e,t){for(let n of this.hits)if(Math.hypot(n.x-e,n.y-t)<n.r)return n.run();let n=[`#ff5a4e`,`#ffcf1f`,`#25c5ff`,`#ff8fc7`][Math.floor(Math.random()*4)];this.fx.add(`drop`,e,t,n,10,190*P.u,7*P.u,{up:200*P.u,life:.7}),L.splat(1,20)}frame(e){this.t+=e,he(this.cv);let t=this.cv.getContext(`2d`);t.setTransform(P.dpr,0,0,P.dpr,0,0),t.clearRect(0,0,P.w,P.h),this.hits=[],this.fx.step(e),this.mode===`versus`&&this.vs?this.versus(t):this.mode===`results`&&this.res?this.results(t,e):this.stage(t,e),this.fx.drawRings(t),this.fx.draw(t)}aim(e){let[t,n,r,i,a]=e;this.cam.position.set(t,n,r),this.cam.rotation.set(a,i,0,`YXZ`),this.cam.aspect=P.w/P.h,this.cam.updateProjectionMatrix(),this.cam.updateMatrixWorld()}stage(e,t){let{w:n,h:r,u:i}=P,a=N.screen.value,o=N.self.value,s=this.t;if(i4.uShade.value.set(.68,.76,.9),i4.uGlow.value.set(1,.985,.94),i4.uFog.value.set(.82,.94,.97,.62),i4.uFogR.value.set(700,2600),!this.bay){this.bay=new x5,this.crew=new T7(this.bay.scene),this.marks=new g6(this.bay.scene,32);for(let e=1;e<3;e++){let t=C5();t.position.set(w7[e][0],0,w7[e][1]),this.bay.scene.add(t),this.stands.push(t)}}let c=!!o&&(a===`locker`||a===`loadout`),l=a===`lobby`,u=n/r,d=Math.sin(s*.35)*3,f=C7[a]??x7;if(l||!o){let e=bt(1.92/u,1,1.45);f=[0,b7[1]+(e-1)*90,w7[0][1]+417*e,0,b7[4]-(e-1)*.1,0]}else c&&(f=[.544*S7*336*u,84,w7[0][1]+336,0,-.012,.1]);let p=1-Math.exp(-t*7);for(let e=0;e<6;e++)this.shot[e]=xt(this.shot[e],f[e],p);this.aim([this.shot[0]+d,this.shot[1],this.shot[2],this.shot[3],this.shot[4],0]);let m=Math.abs(this.shot[2]-f[2])<1&&Math.abs(this.shot[3]-f[3])<.004,h=!l&&!c&&m&&!!o;this.rest=h?this.rest+t:9;let g=this.rest>.06||w5.dirty;w5.dirty=!1,g&&h&&(this.rest=0),this.bay.frame(s),this.marks.begin();let _=[];o&&this.party(e,t,c,l,_),this.marks.end(),g&&u3(this.bay.scene,this.cam),this.shot[5]>.01&&(e.fillStyle=`rgba(14,48,82,${this.shot[5]})`,e.fillRect(0,0,n,r));for(let e of _)e();let v=N.party.value?.queue;if(v&&!c){let a=(Ee()-v.since)/1e3,o=(12+6*Math.sin(a*.7))*i;for(let[t,a,c]of[[`#25c5ff`,0,.55],[`#ff5a4e`,2,.6]]){e.beginPath(),e.moveTo(0,r);for(let t=0;t<=n;t+=14)e.lineTo(t,r-o-Math.sin(t*.014/i+s*2.4+a)*8*i-a*2*i);e.lineTo(n,r),e.closePath(),e.globalAlpha=c,e.fillStyle=t,e.fill()}e.globalAlpha=1,Math.random()<t*9&&this.fx.add(`bubble`,Math.random()*n,r-o,`#fff`,1,30*i,6*i,{up:160*i,life:1.4})}}party(e,t,n,r,i){let{u:a}=P,o=N.self.value,s=N.party.value,c=s?.members??[],l=c.map(e=>e.id),u=l.indexOf(o.id),d=this.t,f=s?.queue;u>0&&(l.splice(u,1),l.unshift(o.id));for(let e of this.crew.all.keys())if(!l.includes(e)){let t=this.crew.all.get(e),n=f3(this.cam,t.x,60,t.z);r&&this.fx.add(`drop`,n.x,n.y,`#fff`,18,180*a,8*a,{up:260*a})}this.crew.keep(l),this.stands.forEach((e,t)=>{let i=!n&&l.length<t+2;if(e.visible=i,!i)return;let[o,s]=w7[t+1];if(e.rotation.y=-o*.0016,this.marks.put(p6.SHADOW,o+6,0,s,58,34,`#3a2010`,.34),r){let e=f3(this.cam,o,60,s);this.hits.push({x:e.x,y:e.y,r:46*a,run:()=>this.onSlot(null)})}}),l.forEach((l,u)=>{let p=c.find(e=>e.id===l),m=l===o.id,[h,g]=w7[u]??[0,-20],_=!this.crew.all.has(l),v=this.crew.get(l,h,m?0:420,g);_&&!m&&r&&L.boom(.25);let y=1-Math.exp(-t*8);if(v.x=xt(v.x,h+(n&&!m?h<0?-500:-700:0),y),v.z=xt(v.z,g,y),v.y>0&&(v.y=Math.max(0,v.y-t*900),!v.y)){let e=f3(this.cam,v.x,0,v.z);this.fx.ring(e.x,e.y,60*a,`#fff`),L.splat(1,24)}v.hero.root.visible=!n||m;let b=m&&n?y7.value:null,x={...m?o.look:p.look,...b?.look},S=this.emotes.get(l),C=`idle`,w=d;S&&d-S.at<3.4?(C=S.anim,w=d-S.at):b?.anim?C=b.anim:f&&(d+V(l.length,l.charCodeAt(3))*3)%4<1.8&&(C=`ready`);let T=b?.weapon??(m?o.weapon:p.weapon),E=b?.wrap??(m?o.weapons[o.weapon]?.wrap:p.wrap),D=n?.22+Math.sin(d*.5)*.3:m?.16:-v.x*.0022;if(v.hero.root.position.set(v.x,v.y,v.z),v.hero.root.scale.setScalar(m?1:.94),v.hero.update({look:x,weapon:b?.anim?void 0:T,wrap:E,t:d+l.charCodeAt(4),anim:C,at:w,yaw:D,alpha:p.status===`away`?.5:1}),this.crew.prop(v,C,ie(x.color)?.look.a??`#25c5ff`),v.hero.root.visible&&this.marks.put(p6.SHADOW,v.x+7,0,v.z-3,52,32,`#3a2010`,.42/(1+v.y*.02)),!r)return;let O=c.length<2,k=f3(this.cam,v.x,v.y+(m?150:140),v.z),A=f3(this.cam,v.x,v.y+62,v.z);this.hits.push({x:A.x,y:A.y,r:70*a,run:()=>this.onSlot(l)}),O||i.push(()=>{let t=k.x,n=k.y,r=p.status,i=s.custom?p.team?`Team B`:`Team A`:r===`queue`?`Searching`:r===`match`?`In match`:r===`away`?`Away`:l===s.leader?`Leader`:p.ready?`Ready`:`Not ready`,o=`${p.trophies.toLocaleString()} • ${i}`;an(e,p.name,t,n,14*a,`#fff`,{out:3.6*a}),e.font=`400 ${14*a}px 'Bagel Fat One'`;let c=e.measureText(p.name).width;m5(e,`trophy`,t-c/2-13*a,n,9*a),l===s.leader&&m5(e,`crown`,t+c/2+13*a,n-a,8*a),e.font=`700 ${10*a}px 'Onest Variable'`;let u=e.measureText(o).width+14*a;H(e,t-u/2,n+9.5*a,u,15*a,7.5*a),e.fillStyle=p.ready||l===s.leader&&!s.custom?`#2f8f2a`:s.custom?p.team?`#c9303c`:`#0b7f86`:z,e.fill(),an(e,o,t,n+17.5*a,10*a,`#fff`,{font:`700`})})})}theatre(){if(this.show)return this.show;let e=new vc,t=new ih({depthTest:!1,depthWrite:!1,uniforms:{uT:i4.uT,a:{value:r4(`#ffffff`)},b:{value:r4(`#ffffff`)},uA:{value:2},split:{value:0},off:{value:0},focus:{value:new G(.25,.2)}},vertexShader:`varying vec2 u; void main(){ u=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }`,fragmentShader:`varying vec2 u; uniform vec3 a,b; uniform float uT,uA,split,off; uniform vec2 focus; void main(){ vec2 p=vec2((u.x-.5)*uA,u.y-.5); vec3 c; if(split>.5){ float e=p.x-p.y*.2+.022*sin(p.y*22.+uT*4.)+.01*sin(p.y*47.-uT*3.),s=step(0.,e); float d=abs(e)-off*uA; c=mix(a,b,s); float st=smoothstep(.0,.012,abs(fract((p.x+p.y*.45+uT*.05*(s*2.-1.))*2.2)-.5)-.26); c=mix(c,vec3(1.),st*.12); c*=1.-smoothstep(.2,.9,length(p))*.3; c=mix(vec3(1.),c,smoothstep(.008,.013,abs(e))); if(d<0.) c=vec3(.063,.141,.243); }
        else { vec2 q=p-vec2((focus.x-.5)*uA,focus.y); float g=atan(q.y,q.x); float ray=smoothstep(-.12,.12,sin(g*14.+uT*.35)); c=mix(a,b,ray*.55); c=mix(c,vec3(1.),smoothstep(.62,.0,length(q))*.32); c*=1.-smoothstep(.4,1.4,length(p))*.35; } gl_FragColor=vec4(c,1.); }`}),n=new vd(new xm(2,2),t);n.frustumCulled=!1,n.renderOrder=-20,e.add(n);let r=new E4;r.add(X(118,122,10,40),`#ffffff`,{p:[0,-5,0],gl:1});for(let e=0;e<11;e++){let t=e/11*yt;r.add(X(26+e%3*9,28+e%3*9,8,18),`#ffffff`,{p:[Math.cos(t)*(116+e%2*13),-6,Math.sin(t)*(116+e%2*13)],gl:1})}let i=f4(r.geo());return e.add(i),this.show={scene:e,cast:new T7(e),marks:new g6(e,24),bg:t,paint:i}}cue(e){i4.uT.value=this.t,i4.uShade.value.set(.66,.72,.9),i4.uGlow.value.set(1,.985,.95),i4.uFog.value.w=0,this.aim(e),this.shot=[...b7];let t=this.theatre();return t.bg.uniforms.uA.value=P.w/P.h,t.marks.begin(),t}versus(e){let{w:t,h:n,u:r}=P,i=this.vs,a=this.t-i.at,o=i.info.palette,s=i.info.practice,c=i.info.players[i.info.you].team,l=this.cue([0,108,620,0,-.075,0]),u=S7*620*t/n;l.paint.visible=!1;let d=l.bg.uniforms;d.a.value.copy(r4(c?o.b:o.a)),d.b.value.copy(r4(s?B(c?o.b:o.a,.22):c?o.a:o.b)),d.split.value=+!s,d.focus.value.set(.5,0),d.off.value=(1-St.out(bt(a*2.4)))*.6;let f=[];for(let e of[0,1]){let t=i.info.players.filter(t=>t.team===c==(e===0)),n=t.length;t.forEach((t,r)=>{let i=St.back(bt((a-.3-r*.13)*2.6)),c=Math.min(104,u*(n>2?.84:.92)/Math.max(1,n)),d=r%2?-26:20,p=n>2?.575:.5,m=((s?0:(e?p:-p)*u)+(r-(n-1)/2)*c)*(620-d)/620+(1-i)*(e?1:-1)*u,h=`v`+t.id+e+r,g=l.cast.get(h);g.x=m,g.z=d;let _=n>2?.92:1.12;g.hero.root.position.set(m,0,d),g.hero.root.scale.setScalar(_),g.hero.update({look:t.look,weapon:t.weapon,wrap:t.wrap,team:t.team?o.b:o.a,t:this.t+r,anim:a>1.3?`ready`:`idle`,at:this.t+r*.4,yaw:e?-.42:s?.1:.42}),l.marks.put(p6.SHADOW,m+6,0,d,54*_,24*_,`#0b1a33`,.42),f.push([t.name,t.bot?`Computer player`:`${t.trophies.toLocaleString()} trophies`,m,d])})}l.cast.keep(i.info.players.flatMap((e,t)=>{let n=e.team===c?0:1,r=i.info.players.filter(t=>t.team===e.team);return[`v`+e.id+n+r.indexOf(e)]})),l.marks.end(),u3(l.scene,this.cam);for(let[t,n,i,a]of f){let o=f3(this.cam,i,0,a);an(e,t,o.x,o.y+17*r,12.5*r,`#fff`,{out:3*r}),an(e,n,o.x,o.y+31*r,9.5*r,`#fff`,{font:`700`,out:2*r})}if(!s){let i=St.back(bt((a-.55)*3));e.save(),e.translate(t/2,n*.47),e.scale(i,i),e.rotate(-.09),nn(e,0,0,44*r,7,this.t,10),W(e,`#fff`,5*r),an(e,`VS`,0,2*r,40*r,z),e.restore()}}results(e,t){let{w:n,h:r,u:i}=P,a=this.res,o=a.info.palette,s=this.t-a.at,c=a.r.winner,l=a.info.players[a.you].team,u=a.r.practice||c<0?l:c,d=u?o.b:o.a,f=n/r,p=this.cue([.5*S7*640*f,170,640,0,-.17,0]),m=p.bg.uniforms;m.a.value.copy(r4(en(d,.16))),m.b.value.copy(r4(B(d,.16))),m.split.value=0,m.off.value=0,m.focus.value.set(.25,-.05);let h=a.info.players.filter(e=>e.team===u),g=h.length;p.paint.visible=!0,p.paint.material===u4&&(p.paint.material=this.podium),this.podium.uniforms.uGlow={value:r4(B(d,.3))},this.podium.uniforms.uShade={value:r4(B(d,.08))};let _=h.map((e,t)=>{let n=g>2?.92:g>1?1.1:1.3,r=(t-(g-1)/2)*Math.min(78,210/g),i=g>2?t%2?-34:30:0,a=St.back(bt((s-t*.12)*2)),o=p.cast.get(`r`+e.id+t),l=c===u?ie(e.look.victory)?.look.anim:`idle`;return o.x=r,o.z=i,o.y=(1-a)*-190,o.hero.root.position.set(r,o.y,i),o.hero.root.scale.setScalar(n),o.hero.update({look:e.look,team:d,weapon:e.weapon,wrap:e.wrap,t:this.t+t,anim:l,at:s+t*.2,yaw:-r*.002+.12}),p.cast.prop(o,l,d),p.marks.put(p6.SHADOW,r+6,0,i,50*n,32*n,`#0b1a33`,.34*a),{p:e,x:r,z:i}});p.cast.keep(h.map((e,t)=>`r`+e.id+t)),p.marks.end(),u3(p.scene,this.cam);for(let{p:t,x:n,z:r}of _){let a=f3(this.cam,n,0,r+30);an(e,t.name,a.x,a.y+10*i,11*i,`#fff`,{out:2.8*i})}c===l&&Math.random()<t*16&&this.fx.add(`confetti`,Math.random()*n*.5,-10,d,1,40,8*i,{up:0,life:3,z:0});for(let e of this.fx.ps)e.k===`confetti`&&e.z<=0&&(e.y+=t*120*i,e.life+=t*1.9,e.y>r&&(e.life=0))}podium=u4.clone()},e9=null;function t9(e,t,n,r=.46){e9?.mid&&e9.mid(),e9={t:0,c:e,x:n?.x??P.w/2,y:n?.y??P.h/2,mid:t,d:r},L.splat(1,34)}var n9=!_t.isNativePlatform(),r9=e=>matchMedia(`(display-mode: ${e})`).matches,i9=()=>r9(`standalone`)||r9(`fullscreen`)&&!document.fullscreenElement||!!navigator.standalone,a9=/iPhone|iPad|iPod/.test(navigator.userAgent)||/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1,o9=e(null),s9=e(!1),c9=()=>!n9||s9.value||i9()?null:o9.value?`prompt`:a9?`ios`:null;async function l9(){if(c9()===`ios`){N.modal.value={k:`install`};return}let e=o9.value;e&&(o9.value=null,await e.prompt(),await e.userChoice)}var u9=!1;function d9(e,t,n,r,i,a,o=`fizzer`){let s=ie(t);if(!s)return;let c={..._,...a?{skin:a.skin,color:a.color}:{}},l=Math.min(n/100,r/118),u=n/2,d=r*.93;e.save();let f=(t,n,r=0,a)=>{e.translate(u,d+r),e.scale(l*n,l*n),i7(e,{look:{...c,...t},t:i,anim:a,at:i,blink:0})};switch(s.slot){case`skin`:f({skin:t,hat:`hat.none`,outfit:`outfit.tee`},.93);break;case`outfit`:f({outfit:t,hat:`hat.none`},1.28,12*l);break;case`hat`:if(s.look.hat===`none`){m5(e,`close`,u,r/2,24*l,`#fff`);break}e.beginPath(),e.rect(0,0,n,r),e.clip(),f({hat:t,skin:`skin.pudge`},1.3,46*l);break;case`color`:{let n=s.look.a,a=e.createLinearGradient(0,r*.15,0,r*.85);a.addColorStop(0,s.look.b),a.addColorStop(.45,n),a.addColorStop(1,s.look.c??en(n,.2)),nn(e,u,r/2,33*l,t.length,i,8),W(e,a,3.6*l),U(e,u-11*l,r/2-12*l,5*l,8*l,.6),e.fillStyle=`rgba(255,255,255,.8)`,e.fill();break}case`emote`:case`victory`:f({hat:`hat.none`},.72,s.look.anim===`geyser`?0:-3*l,s.look.anim);break;case`wrap`:e.translate(u-26*l,r*.54),e.rotate(-.36),e.scale(l*.98,l*.98),u7(e,o,t,`#ff5a4e`,i);break;case`fx`:for(let t=0;t<11;t++){let n=t/11*yt+i*.5,a=(14+V(t,4)*26)*l*(.85+.15*Math.sin(i*2+t));cn(e,s.look.fx,u+Math.cos(n)*a,r/2+Math.sin(n)*a,(5+V(t,9)*5)*l,[`#ff5a4e`,`#25c5ff`,`#ffcf1f`][t%3],i*2+t)}}e.restore()}var f9=Symbol.for(`pv`),p9=0;function Z(e,t,n,r,i,a){t||={};var o,s,c=t;if(`ref`in c&&typeof e!=`function`)for(s in c={},t)s==`ref`?o=t[s]:c[s]=t[s];var l={type:e,props:c,key:n,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:f9,__v:--p9,__i:-1,__u:0};return(i||a)&&(l.__source=i,l.__self=a),ge.vnode&&ge.vnode(l),l}var m9=new Set,h9=new Set,g9=new Map,_9=0;function v9({w:e,h:t,draw:n,anim:r,k:i,cls:a,keep:o}){let s=st(null),c=st(n);return c.current=n,me(()=>{let n=s.current,i=16*P.u,a=e*i,l=t*i,u=Math.min(2,P.dpr),d=o&&!r?[o,a|0,l|0,u].join():``,f=()=>{let e=n.getContext(`2d`);if(n.width!==Math.round(a*u)&&(n.width=Math.round(a*u),n.height=Math.round(l*u)),e.setTransform(u,0,0,u,0,0),e.clearRect(0,0,a,l),c.current(e,a,l,performance.now()/1e3),d){let e=document.createElement(`canvas`);e.width=n.width,e.height=n.height,e.getContext(`2d`).drawImage(n,0,0),g9.set(d,e),g9.size>220&&g9.delete(g9.keys().next().value)}},p=d&&g9.get(d);if(p){n.width=p.width,n.height=p.height,n.getContext(`2d`).drawImage(p,0,0);return}if(h9.add(f),!r)return()=>{h9.delete(f)};let m=!0,h=new IntersectionObserver(e=>{m=e[0].isIntersecting});h.observe(n);let g=()=>m&&f();return m9.add(g),()=>{m9.delete(g),h9.delete(f),h.disconnect()}},[e,t,i,r,P.u]),Z(`canvas`,{ref:s,class:`art `+(a??``),style:{width:e+`rem`,height:t+`rem`}})}var y9=new Set([`back`,`close`,`plus`,`menu`]),Q=({id:e,s:t=1.5,c:n})=>Z(v9,{w:t,h:t,k:e+n,draw:(t,r)=>m5(t,e,r/2,r/2,r*.4,n??(y9.has(e)?`#10243e`:void 0))});function $({kind:e=``,cls:t=``,onClick:n,children:r,disabled:i,label:a,snd:o=`tap`}){return Z(`button`,{class:`btn ${e} ${t}`,disabled:i,"aria-label":a,onClick:e=>{o!==`none`&&L[o](),n?.(e)},children:r})}var b9={lobby:`#23a6bd`,boxes:`#0f7f8a`,pass:`#1557c9`,shop:`#ffc51f`,missions:`#ef4c43`,friends:`#0c9a94`,settings:`#25446e`,profile:`#ef6fae`,locker:`#ff8fc7`,loadout:`#ff7a2f`,layout:`#7f9fae`,admin:`#6a3fd0`};function x9(e,t){N.screen.value!==e&&t9(b9[e]??`#23a6bd`,()=>{N.screen.value=e},t&&(t.clientX||t.clientY)?Ce(t):void 0)}var S9=({only:e})=>{let t=N.self.value;return Z(`div`,{class:`row`,children:[`drips`,`prisms`,`pigment`].filter(t=>!e||e.includes(t)).map(e=>Z(`span`,{class:`chip`,"aria-label":e,children:[Z(Q,{id:e,s:1.35}),t[e].toLocaleString()]},e))})},C9=({title:e,children:t,money:n})=>Z(`div`,{class:`head`,children:[Z($,{cls:`round`,snd:`back`,label:`Back`,onClick:e=>x9(`lobby`,e),children:Z(Q,{id:`back`,s:1.7})}),Z(`h1`,{children:e}),Z(`div`,{class:`grow row`,children:t}),n&&Z(S9,{only:n})]}),w9=({v:e,c:t,cls:n=``})=>Z(`div`,{class:`bar `+n,children:Z(`i`,{style:{width:Math.max(0,Math.min(1,e))*100+`%`,background:t}})}),T9=({on:e,set:t,label:n})=>Z(`button`,{class:`sw `+(e?`on`:``),role:`switch`,"aria-checked":e,"aria-label":n,onClick:()=>{L.tap(),t(!e)}});function E9({id:e,on:t,off:n,fresh:r,onClick:i,w:a=5.3,anim:o}){let s=ie(e),c=N.self.value;return Z(`button`,{class:`item ${t?`on`:``} ${n?`off`:``}`,style:{"--r":h[s.rarity].color},"aria-label":`${s.name}, ${h[s.rarity].name}`,onClick:()=>{L.tap(),i?.()},children:[Z(v9,{w:a,h:a*.92,k:e+(c?.look.skin??``)+(c?.look.color??``)+c?.weapon,keep:`i`+e+(c?.look.skin??``)+(c?.look.color??``)+c?.weapon,anim:o,draw:(t,n,r,i)=>d9(t,e,n,r,o?i:1.1,c?.look,c?.weapon)}),r&&Z(`span`,{class:`new`,children:`New`}),n&&Z(`span`,{class:`tick`,children:Z(Q,{id:`lock`,s:1.2})}),Z(`b`,{children:s.name})]})}function eS({r:e,w:t,h:n,anim:r}){let i=N.self.value;return Z(v9,{w:t,h:n,anim:r,k:JSON.stringify(e),draw:(t,n,a,o)=>{let s=r?o:1.2;if(e.k===`item`)d9(t,e.id,n,a,s,i?.look,i?.weapon);else if(e.k===`box`)v7(t,e.id,n/2,a*.5,Math.min(n,a)*.88,s);else if(e.k===`weapon`){t.translate(n*.27,a*.58),t.rotate(-.35);let r=Math.min(n,a)/95;t.scale(r,r),u7(t,e.id,`wrap.stock`,`#ff5a4e`,s)}else m5(t,e.k,n/2,a*.45,Math.min(n,a)*.3)}})}var tS=e=>e.k===`weapon`?re(e.id).name:e.k===`box`?j(e.id).name:l(e);function nS(e){let t=Math.max(0,Math.floor((e-Ee())/1e3)),n=Math.floor(t/86400),r=Math.floor(t/3600)%24,i=Math.floor(t/60)%60;return N.clock.value,n?`${n}d ${r}h`:r?`${r}h ${i}m`:`${i}m ${t%60}s`}var rS=()=>{N.modal.value=null},iS=({children:e,lock:t})=>Z(`div`,{class:`shade`,onClick:e=>{e.target===e.currentTarget&&!t&&(L.back(),rS())},children:e}),aS={lobby:`In the lobby`,queue:`Finding a match`,match:`In a match`,offline:`Offline`,away:`Away`},oS=({n:e,v:t})=>Z(`div`,{class:`stat grow`,children:[Z(`b`,{children:t}),Z(`span`,{children:e})]});function sS(){let e=N.match.value;return(N.admin.value||N.boss.value)&&!N.fresh.value&&!N.result.value&&!N.paused.value&&!N.modal.value&&(N.inGame.value||!e&&N.screen.value===`lobby`)?Z(cS,{}):null}function cS(){let[e,t]=fe(!1),[n,r]=fe(0),i=N.match.value,a=N.party.value,o=N.self.value,s=N.admin.value,c=i&&(i.custom||i.practice);me(()=>{let e=0,t=performance.now(),n=requestAnimationFrame(function i(a){e++,a-t>=1e3&&(r(Math.round(e*1e3/(a-t))),e=0,t=a),n=requestAnimationFrame(i)});return()=>cancelAnimationFrame(n)},[]);let l=(e,t,n)=>async()=>{let r=await R.ask(`admin.give`,{id:o.id,kind:e,n:t,box:n});r&&ct(`You got ${r.what}`,`good`)},u=e=>()=>{R.ask(`admin.match`,{act:e})},d=N.away.value?`Friend’s device`:N.open.value?`Reachable`:`Not reachable`;return Z(`div`,{class:`hud`+(i?` game`:``),children:[Z(`button`,{class:`stats`,"aria-label":`Admin HUD`,"aria-expanded":e,onClick:()=>{L.tap(),t(!e)},children:[Z(Q,{id:`shield`,s:1.2}),Z(`span`,{children:[Z(`b`,{children:n}),` fps`]}),Z(`span`,{children:[Z(`b`,{children:N.ping.value}),` ms`]}),Z(`span`,{children:d}),i?Z(`span`,{children:[Z(`b`,{children:i.players.length}),` in match`]}):a?.queue&&Z(`span`,{children:[Z(`b`,{children:a.queue.searching}),` searching`]})]}),e&&(s?i?c?Z(`div`,{class:`row`,children:[Z($,{cls:`sm`,onClick:u(`ult`),children:`Fill Ultimate`}),i.custom&&Z($,{cls:`sm`,kind:`coral`,onClick:u(`end`),children:`End match`})]}):Z(`span`,{style:{padding:`0 .3rem .2rem`},children:`No tools in matches that count.`}):Z(I,{children:[Z(`div`,{class:`row`,children:[Z($,{cls:`sm`,onClick:l(`drips`,1e3),children:`+1,000 Drips`}),Z($,{cls:`sm`,onClick:l(`prisms`,500),children:`+500 Prisms`})]}),Z(`div`,{class:`row`,children:[Z($,{cls:`sm`,onClick:l(`trophies`,100),children:`+100 Trophies`}),Z($,{cls:`sm`,onClick:l(`box`,1,`epic`),children:`+1 Epic box`})]}),Z($,{cls:`sm`,kind:`sun`,onClick:e=>x9(`admin`,e),children:`All admin tools`})]}):Z(`span`,{style:{padding:`0 .3rem .2rem`},children:`Tools work on your own device, not in someone else’s match.`}))]})}function lS(){return gt?Z(I,{children:[Z(`h2`,{children:`Account`}),N.account.value?Z(`div`,{children:[Z(`span`,{class:`grow`,children:[Z(`b`,{children:N.account.value.name}),Z(`div`,{class:`small muted`,children:[N.account.value.email,`. Your progress is saved on this device`]})]}),Z($,{cls:`sm`,onClick:mt,children:`Sign out`})]}):Z(uS,{})]}):null}function uS(){let e=st(null),[t,n]=fe(!1),[r,i]=fe(0);return me(()=>{let t=!0;return n(!1),ht(e.current).catch(()=>{t&&n(!0)}),()=>{t=!1}},[r]),Z(`div`,{children:[Z(`span`,{class:`grow`,children:[Z(`b`,{children:`Google`}),Z(`div`,{class:`small muted`,children:t?`Could not load Google. Check your connection.`:`Shows who you are here. Your progress stays on this device`})]}),Z(`div`,{ref:e}),t&&Z($,{cls:`sm`,onClick:()=>i(e=>e+1),children:`Try again`})]})}var dS=e=>{let t=N.self.value,n=e.filter(e=>t.inv[e]!==void 0&&!t.seen.includes(e));n.length&&R.rpc(`seen`,{ids:n}).catch(()=>{})},fS=()=>{let e=N.self.value;return e?Object.keys(e.inv).filter(t=>!e.seen.includes(t)).length:0},pS=({o:e,w:t,h:n,col:r})=>{let i=N.self.value,a=e.items.every(e=>i.inv[e]!==void 0),o=ue(i,e),s=ie(e.items[0]);return Z(`button`,{class:`offer`,style:{width:t+`rem`,height:n+`rem`,background:e.items.length>1?r:h[s.rarity].color},onClick:()=>{L.tap(),N.modal.value={k:`offer`,o:e}},children:[Z(v9,{w:t,h:n-2.4,anim:!0,k:e.id,draw:(t,n,r,a)=>{t.fillStyle=`rgba(255,255,255,.2)`,nn(t,n/2,r*.55,r*.46,5,a,9),t.fill();let o=e.items.filter(e=>ie(e).slot===`skin`);if(e.items.length>1){let i={skin:`skin.bloop`,outfit:`outfit.tee`,hat:`hat.none`,color:`color.coral`,fx:`fx.plain`,victory:``,emotes:[]};for(let t of e.items){let e=ie(t);(e.slot===`outfit`||e.slot===`hat`)&&(i[e.slot]=t)}let s=e.items.find(e=>ie(e).slot===`wrap`);(o.length?o:[`skin.bloop`]).forEach((e,o,c)=>{t.save(),t.translate(n*(c.length>1?.3+o*.4:.46),r*.97);let l=r/145;t.scale(l,l),i7(t,{look:{...i,skin:e,color:[`color.coral`,`color.sun`][o],...c.length>1&&o?{hat:`hat.none`}:{}},t:a+o,weapon:`doublegulp`,wrap:s??`wrap.stock`}),t.restore()})}else t.translate(n/2-r/2,0),d9(t,e.items[0],r,r,a,i.look,i.weapon)}}),e.tag&&Z(`span`,{class:`tag`,children:e.tag}),Z(`div`,{class:`inf`,children:Z(`div`,{class:`row`,style:{justifyContent:`space-between`,gap:`.3rem`},children:[Z(`h3`,{style:{fontSize:t<8?`.76rem`:`1rem`},children:e.name}),a?Z(Q,{id:`check`,s:1.1,c:`#7bd137`}):Z(`span`,{class:`price`,children:[e.was&&Z(`s`,{children:e.was}),Z(Q,{id:e.cur,s:1.05}),o.toLocaleString()]})]})})]})},mS=({t:e,cls:t=``})=>e?Z(`span`,{class:`ptag `+t,children:e}):null,hS=_e.filter(e=>!e.range);function gS({p:e,lead:t}){let n=e.custom,[r,i]=fe(()=>Math.floor(Math.random()*hS.length)),a=n?at(n.map):hS[r%hS.length],o=n?n.seconds:120,s=f5(a.id);return me(()=>{let e=setInterval(()=>i(e=>e+1),7e3);return()=>clearInterval(e)},[]),Z(`div`,{class:`mode`,children:[Z(`button`,{class:`mode-in`,disabled:!t,"aria-label":`Change mode`,onClick:()=>{L.tap(),N.modal.value={k:`mode`}},children:[Z(`b`,{children:n?`Custom match`:e.split?`Party battle`:`Turf battle`}),Z(`span`,{class:`mode-sub`,children:[n?n.bots?`With bots`:`Code ${e.code}`:e.mode,` • `,o/60,` min`,t&&Z(`u`,{children:`change`})]}),Z(`span`,{class:`mode-pic`,style:{backgroundImage:s?`url("${s}")`:``,backgroundColor:a.theme.floorA},children:Z(`i`,{children:a.name})},a.id)]}),!n&&Z(`button`,{class:`sq mode-next`,"aria-label":`Show another map`,onClick:()=>{L.tap(),i(e=>e+1)},children:Z(Q,{id:`refresh`,s:1.35})})]})}function _S({p:e}){N.clock.value;let t=Math.max(0,Math.floor((Ee()-e.queue.since)/1e3)),n=C.find(t=>t.id===e.mode).size*2,r=Math.min(n,e.queue.searching);return Z(`div`,{class:`panel queue`,children:[Z(`div`,{class:`row`,style:{justifyContent:`space-between`},children:[Z(`h2`,{children:[`Finding `,e.mode]}),Z(`span`,{class:`d`,children:[Math.floor(t/60),`:`,String(t%60).padStart(2,`0`)]})]}),Z(`div`,{class:`row`,style:{gap:`.25rem`,margin:`.5rem 0`},children:Array.from({length:n},(e,t)=>Z(v9,{w:Math.min(1.8,7.6/n-.25),h:1.7,anim:!0,k:t<r,draw:(e,n,i,a)=>{nn(e,n/2,i/2,Math.min(n,i)*.33*(t<r?1+.08*Math.sin(a*5+t):.8),t+2,a),e.fillStyle=t<r?[`#ff5a4e`,`#25c5ff`][t%2]:`rgba(16,36,62,.16)`,e.fill()}},t))}),Z(`p`,{class:`small`,children:e.queue.searching>1?`${e.queue.searching} players searching`:t>20?`Nobody else is searching right now`:`Looking for a fair fight`}),t>15&&e.leader===N.self.value.id&&Z($,{cls:`sm`,kind:`sun`,onClick:async()=>{await R.ask(`party.cancel`)!==void 0&&await R.ask(`party.custom`,{on:!0,set:{bots:!0,size:C.find(t=>t.id===e.mode).size}})!==void 0&&e.members.length<2&&R.ask(`party.start`)},children:`Play bots instead`})]})}function vS({done:e}){let t=N.party.value,n=N.self.value.id,[r,i]=fe(!!t.custom),a=t.custom,o=e=>void R.ask(`party.custom`,{on:!0,set:e}),c=(e,t,n)=>Z(`div`,{class:`row wrap`,children:e.map(([e,r])=>Z($,{cls:`sm`,kind:t===e?`sun`:``,onClick:()=>o({[n]:e}),children:r}))});return Z(`div`,{class:`modal`,style:{width:`44rem`},children:[Z(`div`,{class:`row`,style:{marginBottom:`.7rem`},children:[Z(`h2`,{class:`grow`,children:`How do you want to play?`}),Z(`div`,{class:`tabs`,children:[Z($,{cls:`sm `+(r?``:`on`),onClick:()=>{i(!1),t.custom&&R.ask(`party.custom`,{on:!1})},children:`Matchmaking`}),Z($,{cls:`sm `+(r?`on`:``),onClick:()=>{i(!0),t.custom||o({bots:t.members.length<2})},children:`Custom match`})]}),Z($,{cls:`round`,label:`Close`,snd:`back`,onClick:e,children:Z(Q,{id:`close`,s:1.4})})]}),r?r?a?Z(`div`,{class:`row`,style:{alignItems:`stretch`},children:[Z(`div`,{class:`col scroll`,style:{width:`56%`,maxHeight:`15rem`,paddingBottom:`.4rem`},children:[Z(`div`,{class:`row bots`,children:[Z(`h3`,{class:`grow`,children:[`Bots`,Z(`span`,{class:`small muted`,children:a.bots?`Bots fill the empty places`:`Only real players`})]}),Z(T9,{on:a.bots,label:`Bots`,set:e=>o({bots:e})})]}),a.bots&&Z(`div`,{class:`row wrap`,style:{gap:`1rem`},children:[Z(`div`,{class:`col`,children:[Z(`h3`,{children:`Team size`}),c([1,2,3,4].map(e=>[e,`${e}v${e}`]),a.size,`size`)]}),Z(`div`,{class:`col`,children:[Z(`h3`,{children:`Bot skill`}),c([[0,`Easy`],[1,`Normal`],[2,`Hard`]],a.skill,`skill`)]})]}),Z(`h3`,{children:`Map`}),Z(`div`,{class:`row wrap`,children:_e.filter(e=>!e.range).map(e=>Z($,{cls:`sm`,kind:a.map===e.id?`sun`:``,onClick:()=>o({map:e.id}),children:e.name}))}),Z(`p`,{class:`small muted`,children:at(a.map).blurb}),Z(`h3`,{children:`Rules`}),c(s.map(e=>[e.id,e.name]),a.rules,`rules`),Z(`p`,{class:`small muted`,children:s.find(e=>e.id===a.rules).desc}),Z(`h3`,{children:`Length`}),c(b.map(e=>[e,`${e/60} min`]),a.seconds,`seconds`),Z(`div`,{class:`row wrap`,style:{gap:`1rem`},children:[Z(`div`,{class:`col`,children:[Z(`h3`,{children:`Damage`}),c([[.5,`Half`],[1,`Normal`],[2,`Double`]],a.dmg,`dmg`)]}),Z(`div`,{class:`col`,children:[Z(`h3`,{children:`Cooldowns`}),c([[.5,`Half`],[1,`Normal`],[1.5,`Long`]],a.cd,`cd`)]}),Z(`div`,{class:`col`,children:[Z(`h3`,{children:`Ultimate charge`}),c([[1,`Normal`],[2,`Fast`],[3,`Wild`]],a.ultRate,`ultRate`)]}),Z(`div`,{class:`col`,children:[Z(`h3`,{children:`Paint`}),c([[!1,`Normal`],[!0,`Endless`]],a.ammo,`ammo`)]})]})]}),Z(`div`,{class:`col grow`,children:[Z(`div`,{class:`panel center`,style:{background:`#ffcf1f`,padding:`.35rem .6rem .55rem`},children:[Z(`span`,{class:`small`,children:`Friends join with this code`}),Z(`div`,{class:`d`,style:{fontSize:`1.4rem`},children:t.code})]}),Z(`div`,{class:`row`,style:{alignItems:`stretch`},children:[0,1].map(e=>Z(`div`,{class:`panel grow col`,style:{flexBasis:0,background:e?`#ffd9d6`:`#c9f1ee`,gap:`.3rem`},children:[Z(`h3`,{children:[`Team `,e?`B`:`A`]}),t.members.filter(t=>t.team===e).map(r=>Z(`button`,{class:`btn sm`,disabled:t.leader!==n&&r.id!==n,onClick:()=>{L.tap(),R.ask(`party.team`,{id:r.id,team:1-e})},children:r.name})),a.bots&&(e=>e>0&&Z(`span`,{class:`small muted`,children:[`+ `,e,` bot`,e>1?`s`:``]}))(Math.max(a.size,...[0,1].map(e=>t.members.filter(t=>t.team===e).length))-t.members.filter(t=>t.team===e).length)]}))}),Z(`p`,{class:`small muted`,children:[`Tap a name to switch sides. `,a.bots?``:`You need at least one player per team. `,`Custom matches do not give XP or boxes.`]}),Z($,{kind:`green`,onClick:e,children:`Done`})]})]}):Z(`p`,{children:`Setting up…`}):Z(I,{children:[Z(`div`,{class:`row`,children:C.map((n,r)=>{let i=t.members.length>n.size;return Z(`button`,{class:`offer`,disabled:i,style:{width:`9.6rem`,height:`9.6rem`,flex:1,opacity:i?.45:1,background:[`#ef4c43`,`#1f74ee`,`#12a3a6`,`#e2549a`][r],outline:t.mode===n.id&&!a&&!t.split?`.25rem solid #ffcf1f`:``},onClick:async()=>{L.equip(),await R.ask(`party.mode`,{mode:n.id})!==void 0&&e()},children:[Z(v9,{w:9.6,h:7.6,k:N.self.value.look.skin,keep:`mode`+n.id,draw:(e,t,i)=>{for(let a=0;a<n.size*2;a++){let o=a<n.size,s=a%n.size;e.save(),e.translate(t*(o?.27:.73)+(s-(n.size-1)/2)*t*.1,i*(.96-s%2*.07));let c=i/215;e.scale(c,c),i7(e,{look:{...N.self.value.look,skin:[`skin.bloop`,`skin.fennel`,`skin.chomp`,`skin.toady`][(a*3+r)%4],hat:`hat.none`},team:o?`#ffcf1f`:`#25f0c8`,t:1+a*.37,weapon:`fizzer`,wrap:`wrap.stock`,flip:!o}),e.restore()}}}),Z(`div`,{class:`inf`,children:Z(`h3`,{children:n.name})})]})})}),Z(`div`,{class:`row`,style:{marginTop:`.8rem`},children:[Z(`p`,{class:`grow`,children:[`Turf Splash: paint more floor than the other team before the horn. `,t.members.length>1&&`Your party always plays on the same team.`,Z(`span`,{class:`small muted`,children:` Players’ devices connect directly, so they can see each other’s network address. One of them runs the match.`})]}),t.members.length>1&&Z($,{kind:t.split&&!a?`sun`:``,onClick:async()=>{await R.ask(`party.mode`,{mode:`party`})!==void 0&&e()},children:`Play each other`}),Z($,{kind:`lagoon`,onClick:()=>{e(),R.ask(`practice`)},children:[Z(Q,{id:`target`,s:1.2}),`Paint Range`]})]})]}):Z(`div`,{class:`col`,children:[Z(`p`,{children:`Everyone in your party plays, split into two even teams. Most floor painted after 2 minutes wins, and the match earns XP, Drips and boxes.`}),Z(`p`,{class:`small muted`,children:`Up to 8 players. To pick the map, the rules or the teams yourself, use a custom match.`}),Z(`div`,{class:`row`,children:[Z($,{kind:`sun`,onClick:()=>{e(),x9(`friends`)},children:`Invite friends`}),Z($,{onClick:()=>{e(),R.ask(`practice`)},children:[Z(Q,{id:`target`,s:1.2}),`Paint Range`]})]})]})]})}function yS({done:e}){let t=N.self.value;return Z(`div`,{class:`modal center`,children:[Z(`h2`,{style:{marginBottom:`.6rem`},children:`Say it with your body`}),Z(`div`,{class:`row`,children:t.look.emotes.map(n=>Z(`button`,{onClick:()=>{e(),R.ask(`emote`,{id:n}),L.equip()},children:[Z(v9,{w:6.4,h:7,anim:!0,draw:(e,r,i,a)=>d9(e,n,r,i,a,t.look)}),Z(`b`,{class:`d`,children:ie(n).name})]}))})]})}function bS(){let e=N.modal.value;if(!e)return null;switch(e.k){case`open`:return Z(ES,{box:e.box});case`mode`:return Z(iS,{children:Z(vS,{done:rS})});case`emotes`:return Z(iS,{children:Z(yS,{done:rS})});case`got`:return Z(SS,{items:e.items,title:e.title});case`offer`:return Z(CS,{o:e.o});case`sku`:return Z(wS,{s:e.sku});case`pass`:return Z(TS,{});case`item`:{let t=ie(e.id);return Z(iS,{children:Z(`div`,{class:`modal center`,style:{background:h[t.rarity].color},children:[Z(v9,{w:13,h:13,anim:!0,draw:(t,n,r,i)=>d9(t,e.id,n,r,i,N.self.value.look,N.self.value.weapon)}),Z(`div`,{class:`panel`,children:[Z(`h2`,{children:t.name}),Z(`p`,{class:`small`,children:[h[t.rarity].name,` `,ae.find(e=>e.id===t.slot).one.toLowerCase(),`. `,t.desc]})]})]})})}case`road`:return Z(xS,{});case`offline`:return Z(iS,{children:Z(`div`,{class:`modal col`,style:{width:`27rem`},children:[Z(`h2`,{children:`This is the offline preview`}),Z(`p`,{children:`Matches in Splash are played between real people, so matchmaking needs the Splash server running. In here you can warm up on the Paint Range, which runs the same match code on practice targets.`}),Z(`p`,{class:`small muted`,children:`Everything you earn or equip in the preview stays in this browser.`}),Z(`div`,{class:`row`,children:[Z($,{kind:`sun`,onClick:()=>{rS(),R.ask(`practice`)},children:[Z(Q,{id:`target`,s:1.2}),`Go to the Paint Range`]}),Z($,{snd:`back`,onClick:rS,children:`Not now`})]})]})});case`install`:return Z(iS,{children:Z(`div`,{class:`modal col`,style:{width:`27rem`},children:[Z(`h2`,{children:`Add Splash to your Home Screen`}),Z(`p`,{children:`1. Tap the Share button in your browser.`}),Z(`p`,{children:`2. Choose Add to Home Screen, then Add.`}),Z(`p`,{children:`3. Open Splash from its new icon.`}),Z(`p`,{class:`small muted`,children:`iPhone and iPad keep the Home Screen game separate from the browser, so it may start with a new account.`}),Z($,{kind:`sun`,onClick:rS,children:`Got it`})]})});case`restore`:return Z(iS,{children:Z(`div`,{class:`modal col`,style:{width:`25rem`},children:[Z(`h2`,{children:`Restore purchases`}),Z(`p`,{children:N.payments.value.length?`Open Splash from the store account you bought with, and your items will be checked and returned.`:`Real-money purchases are not switched on in this build, so there is nothing to restore yet.`}),Z($,{onClick:rS,children:`Okay`})]})})}return null}function xS(){let e=N.self.value,t=tt(e.best),n=Math.max(2,t-1),r=Array.from({length:26},(e,t)=>n+t).filter(e=>e<=100);return Z(iS,{children:Z(`div`,{class:`modal col`,style:{width:`44rem`},children:[Z(`div`,{class:`row`,children:[Z(Q,{id:`trophy`,s:2.2}),Z(`div`,{class:`grow`,children:[Z(`h2`,{children:`Trophy Road`}),Z(`span`,{class:`small muted`,children:[e.trophies.toLocaleString(),` trophies now, `,e.best.toLocaleString(),` at your best. Rewards follow your best, so losing never takes one back.`]})]}),Z($,{cls:`round`,label:`Close`,snd:`back`,onClick:rS,children:Z(Q,{id:`close`,s:1.4})})]}),Z(`div`,{class:`row scroll road`,children:r.map(e=>{let n=e<=t,r=[...i.filter(t=>t.unlock===e).map(e=>e.name),...se.filter(t=>t.unlock===e).map(e=>e.name)];return Z(`div`,{class:`stop`+(n?` got`:e===t+1?` next`:``),children:[Z(eS,{r:g(e),w:4.2,h:3.8}),Z(`b`,{children:tS(g(e))}),Z(`span`,{class:`small`,children:r.length?r.join(`, `):``}),Z(`i`,{children:[n?Z(Q,{id:`check`,s:1,c:`#7bd137`}):Z(Q,{id:`trophy`,s:1}),oe(e).toLocaleString()]})]},e)})}),Z(`p`,{class:`small muted`,children:`Win: up to +30. Draw: +5. Losing costs nothing below 100 trophies, then 10 to 25. Leaving a match early always costs at least 10.`})]})})}function SS({items:e,title:t}){return me(()=>{L.reveal(2)},[]),Z(iS,{children:Z(`div`,{class:`center col`,style:{alignItems:`center`,pointerEvents:`auto`},onClick:rS,children:[Z(`h1`,{children:t??`You got`}),Z(`div`,{class:`row wrap`,style:{justifyContent:`center`,maxWidth:`40rem`},children:e.slice(0,12).map((t,n)=>Z(`div`,{class:`center white`,style:{animation:`in .4s ${n*.07}s cubic-bezier(.2,1.7,.4,1) both`},children:[Z(eS,{r:t.r,w:e.length>6?5:7,h:e.length>6?5:7,anim:!0}),Z(`b`,{class:`d`,children:tS(t.r)}),t.dupe&&Z(`div`,{class:`small`,children:[`Duplicate, +`,t.dupe,` Pigment`]})]}))}),e.length>12&&Z(`p`,{class:`white`,children:[`and `,e.length-12,` more`]}),Z($,{kind:`sun`,children:`Nice`})]})})}function CS({o:e}){let t=N.self.value,n=e.items.every(e=>t.inv[e]!==void 0),r=ue(t,e),i=t[e.cur]<r,[a,o]=fe(!1);return Z(iS,{children:Z(`div`,{class:`modal col`,style:{maxWidth:`36rem`},children:[Z(`div`,{class:`row`,children:[Z(`h2`,{class:`grow`,children:e.name}),Z($,{cls:`round`,label:`Close`,snd:`back`,onClick:rS,children:Z(Q,{id:`close`,s:1.4})})]}),Z(`div`,{class:`row wrap`,children:e.items.map(e=>{let n=ie(e);return Z(`div`,{style:{width:`8rem`},children:[Z(E9,{id:e,w:8,anim:!0}),Z(`p`,{class:`small center`,children:[ae.find(e=>e.id===n.slot).one,t.inv[e]===void 0?``:`, owned`]})]})})}),Z(`p`,{children:e.items.length===1?ie(e.items[0]).desc:`You get every item shown. Anything you already own is taken off the price.`}),Z(`div`,{class:`row`,children:[n?Z($,{disabled:!0,children:`Owned`}):Z($,{kind:`sun`,disabled:a||i,onClick:async()=>{o(!0);let t=await R.ask(`shop.buy`,{id:e.id});o(!1),t&&(N.modal.value={k:`got`,items:t,title:`Yours!`})},children:[`Buy for `,Z(Q,{id:e.cur,s:1.2}),r.toLocaleString()]}),Z(`span`,{class:`grow small`,children:[`You have `,t[e.cur].toLocaleString(),` `,e.cur===`drips`?`Drips`:`Prisms`,`.`,i&&!n&&` You need ${(r-t[e.cur]).toLocaleString()} more.`]})]})]})})}function wS({s:e}){let t=N.payments.value.length>0;return Z(iS,{children:Z(`div`,{class:`modal col`,style:{width:`28rem`},children:[Z(`h2`,{children:e.name}),Z(`div`,{class:`list`,children:[Z(`div`,{children:[Z(`span`,{class:`grow`,children:`You get`}),Z(`b`,{children:[e.prisms?`${(e.prisms+(e.bonus??0)).toLocaleString()} Prisms`:``,...(e.items??[]).map(e=>ie(e).name),e.pass?`Premium Battle Pass`:``].filter(Boolean).join(`, `)})]}),Z(`div`,{children:[Z(`span`,{class:`grow`,children:`Price`}),Z(`b`,{children:e.price})]})]}),Z(`p`,{class:`panel`,style:{background:`#ffe9a3`,boxShadow:`none`},children:t?`Payment is handled by your app store. Items arrive after our server confirms the receipt.`:`Payments are not connected in this build. Nothing can be charged, and this price is a placeholder.`}),Z(`div`,{class:`row`,children:[Z($,{kind:`sun`,disabled:!0,children:t?`Open the app to buy`:`Not available yet`}),Z($,{snd:`back`,onClick:rS,children:`Back`})]})]})})}function TS(){let e=N.self.value,t=m(Ee()),n=t.tiers.map(e=>e.prem).filter(e=>e?.k===`item`),r=t.tiers.reduce((e,t)=>e+(t.prem?.k===`prisms`?t.prem.n:0),0),i=e.prisms<t.price;return Z(iS,{children:Z(`div`,{class:`modal col`,style:{background:`#1f74ee`,color:`#fff`,maxWidth:`43rem`},children:[Z(`div`,{class:`row`,children:[Z(`h2`,{class:`grow`,children:[t.name,` Premium`]}),Z(`span`,{class:`small`,children:[nS(t.end),` left`]}),Z($,{cls:`round`,label:`Close`,snd:`back`,onClick:rS,children:Z(Q,{id:`close`,s:1.4})})]}),Z(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(7,1fr)`,gap:`.4rem`},children:n.slice(-14).map(e=>Z(E9,{id:e.id,w:5}))}),Z(`p`,{children:[n.length,` guaranteed cosmetics and up to `,r.toLocaleString(),` Prisms back as you play. No random boxes on this track. Tiers you have already reached unlock right away.`]}),Z(`div`,{class:`row`,children:[e.pass.premium?Z($,{disabled:!0,children:`Active`}):Z($,{kind:`sun`,disabled:i,onClick:async()=>{await R.ask(`pass.buy`)!==void 0&&(L.reveal(4),ct(`Premium is on. Go claim your tiers`,`good`),rS(),N.screen.value!==`pass`&&x9(`pass`))},children:[`Unlock for `,Z(Q,{id:`prisms`,s:1.2}),t.price]}),Z(`span`,{class:`small grow`,children:[`You have `,e.prisms.toLocaleString(),` Prisms.`,i&&!e.pass.premium&&` The free track gives Prisms too.`]})]})]})})}function ES({box:e}){let t=st(null),n=st({taps:0,shake:0,phase:`box`,t:0,i:0,res:null,fx:new sn,wait:!1}),[r,i]=fe({phase:`box`,i:0,taps:0}),a=j(e),o=()=>i({phase:n.current.phase,i:n.current.i,taps:n.current.taps}),s=async()=>{let t=n.current;if(t.wait)return;let r=P.u,i=P.w/2,a=P.h*.46;if(t.phase===`box`){if(t.taps++,t.shake=1,L.shake(t.taps),t.fx.add(`drop`,i,a,h[e].color,8+t.taps*6,200*r,7*r,{up:240*r}),o(),t.taps>=3){t.wait=!0;let n=await R.ask(`box.open`,{id:e});if(t.wait=!1,!n)return rS();t.res=n,c(0)}}else if(t.phase===`item`){if(t.t<.55)return;t.i+1<t.res.items.length?c(t.i+1):(t.phase=`done`,L.coin(4),o())}},c=e=>{let t=n.current,r=t.res.items[e].rarity,i=P.u,a=h[r].color,s=nt.indexOf(r);t.i=e,t.phase=`item`,t.t=0,L.reveal(s);let c=P.w/2,l=P.h*.44;t.fx.ring(c,l,240*i,a,.7,26*i),t.fx.add(`drop`,c,l,a,26+s*10,420*i,11*i,{up:420*i,life:1.1}),s>1&&t.fx.add(`star`,c,l,`#fff27a`,s*9,460*i,9*i,{up:460*i,life:1.4}),s>3&&t.fx.add(`confetti`,c,l,a,40,500*i,9*i,{up:600*i,life:2.4}),o()};me(()=>{pe(null);let r=0,i=performance.now(),a=o=>{if(!t.current)return;let s=Math.min(.05,(o-i)/1e3);i=o;let c=n.current,l=t.current.getContext(`2d`),u=Math.min(2,P.dpr),{w:d,h:f,u:p}=P;t.current.width!==Math.round(d*u)&&(t.current.width=Math.round(d*u),t.current.height=Math.round(f*u)),l.setTransform(u,0,0,u,0,0),c.t+=s,c.shake*=Math.exp(-s*6),c.fx.step(s),function(e,t,n,r,i,a,o){let s=a.phase===`box`?o:a.res.items[a.i].rarity,c=h[s].color,l=t/2,u=n*.44;e.fillStyle=z,e.fillRect(0,0,t,n);let d=a.phase===`box`?.25+a.taps*.1:St.out(bt(a.t*2.2));if(e.save(),e.translate(l,u),a.phase!==`box`){e.rotate(i*.22),e.fillStyle=B(c,.1),e.globalAlpha=.5;for(let n=0;n<14;n++){e.beginPath(),e.moveTo(0,0);let r=n/14*yt;e.arc(0,0,t*.75*d,r,r+yt/30),e.closePath(),e.fill()}e.globalAlpha=1}if(e.restore(),nn(e,l,u,n*.55*d,6,i,12),e.fillStyle=c,e.fill(),nn(e,l,u,n*.4*d,3,i*1.4,10),e.fillStyle=B(c,.35),e.fill(),a.phase===`done`&&(e.fillStyle=`rgba(16,36,62,.72)`,e.fillRect(0,0,t,n)),a.phase===`box`)v7(e,o,l,u,n*.5*(1+a.shake*.14),i,0,Math.sin(i*46)*.12*a.shake+Math.sin(i*3)*.02);else if(a.phase===`item`){let t=St.back(bt(a.t*2.6)),o=n*.56*Math.max(.01,t),c=a.res.items[a.i];if(e.save(),e.translate(l-o/2,u-o/2-n*.02),d9(e,c.r.id,o,o,i,N.self.value.look,N.self.value.weapon),e.restore(),s===`mythic`||s===`legendary`)for(let t=0;t<9;t++){let a=i*.7+t*yt/9;rn(e,l+Math.cos(a)*n*.4,u+Math.sin(a)*n*.34,(5+3*Math.sin(i*5+t))*r,4,.3),e.fillStyle=`#fff`,e.fill()}}}(l,d,f,p,o/1e3,c,e),c.fx.drawRings(l),c.fx.draw(l),r=requestAnimationFrame(a)};return r=requestAnimationFrame(a),()=>{cancelAnimationFrame(r),pe(`lobby`)}},[]);let l=n.current,u=l.res?.items[r.i],d=u&&u.r.k===`item`?ie(u.r.id):null,f=N.self.value.boxes[e];return Z(`div`,{style:{position:`absolute`,inset:0,zIndex:35,pointerEvents:`auto`},onPointerDown:()=>{r.phase!==`done`&&s()},children:[Z(`canvas`,{ref:t,style:{width:`100%`,height:`100%`,position:`absolute`,inset:0}}),r.phase===`box`&&Z(`div`,{class:`center`,style:{position:`absolute`,inset:`auto 0 1.1rem`},children:[Z(`h1`,{children:a.name}),Z(`p`,{class:`white`,children:[`Tap to shake it`,`Again!`,`One more!`,``][r.taps]}),Z(`button`,{class:`btn sm`,style:{position:`absolute`,right:`1rem`,bottom:0},onPointerDown:e=>{e.stopPropagation(),L.back(),rS()},children:`Save it for later`})]}),r.phase===`item`&&d&&u&&Z(`div`,{class:`center`,style:{position:`absolute`,inset:`auto 0 1rem`,animation:`in .4s .2s cubic-bezier(.2,1.6,.4,1) both`},children:[Z(`h1`,{children:d.name}),Z(`p`,{class:`chip`,style:{padding:`.25rem .8rem`,marginTop:`.3rem`,fontFamily:`Onest Variable`},children:[h[d.rarity].name,` `,ae.find(e=>e.id===d.slot).one.toLowerCase(),u.dupe?`. You had it, so here is ${u.dupe} Pigment`:`. New!`]})]},r.i),r.phase===`done`&&Z(`div`,{class:`col`,style:{position:`absolute`,inset:0,alignItems:`center`,justifyContent:`center`},children:[Z(`h1`,{children:`All yours`}),Z(`div`,{class:`row`,children:[l.res.items.map(e=>Z(`div`,{style:{width:`7.4rem`},children:[Z(E9,{id:e.r.id,w:7.4,anim:!0}),Z(`p`,{class:`small white center`,children:e.dupe?`+${e.dupe} Pigment`:`New`})]})),Z(`div`,{class:`center white`,children:[Z(Q,{id:`drips`,s:4}),Z(`h2`,{children:[`+`,l.res.drips]})]})]}),Z(`div`,{class:`row`,children:[l.res.items.some(e=>!e.dupe)&&Z($,{onClick:()=>{rS(),x9(`locker`)},children:`Try it on`}),f>0&&Z($,{kind:`coral`,onClick:()=>{Object.assign(n.current,{taps:0,phase:`box`,t:0,i:0,res:null}),o()},children:[`Open another (`,f,`)`]}),Z($,{kind:`sun`,onClick:rS,children:`Done`})]})]})]})}var eC=()=>{let e=le();return e?Z(v9,{w:11.5,h:11,anim:!0,draw:(t,n,r,i)=>{t.translate(n*.4,r*.95);let a=r/152;t.scale(a,a),i7(t,{look:e.look,weapon:e.weapon,wrap:e.weapons[e.weapon].wrap,t:i})}}):null};function tC(){return Z(`div`,{class:`boot solid`,children:Z(`div`,{class:`row`,style:{gap:`1.6rem`},children:[Z(eC,{}),Z(`div`,{class:`col`,style:{alignItems:`flex-start`,textAlign:`left`,maxWidth:`24rem`},children:[Z(`h1`,{children:navigator.onLine?`Cannot reach Splash`:`You are offline`}),Z(`p`,{children:[navigator.onLine?`The game server is not answering.`:`Matches need a connection.`,` You will be let in as soon as it is back.`]}),Z($,{kind:`sun`,onClick:()=>location.replace(`./?offline`),children:[Z(Q,{id:`target`,s:1.2}),`Practise while you wait`]})]})]})})}function nC({mini:e,onStage:t,leave:n}){let{r,you:i,rewards:a}=N.result.value,o=r.rows[i].team,s=[r.palette.a,r.palette.b],[c,l]=fe(+!!r.practice),u=st(null),d=r.winner<0?0:r.winner===o?1:-1;if(me(()=>{if(c){t(),pe(null),d>0?L.win():d<0?L.lose():L.horn(),setTimeout(()=>N.result.value&&pe(`lobby`),3400);return}let n=0,i=0,a=performance.now(),f=()=>{let t=(performance.now()-a)/1e3,c=u.current;if(!c)return;let{w:d,h:p,u:m}=P,h=Math.min(2,P.dpr);c.width!==Math.round(d*h)&&(c.width=Math.round(d*h),c.height=Math.round(p*h));let g=c.getContext(`2d`);g.setTransform(h,0,0,h,0,0),g.fillStyle=z,g.fillRect(0,0,d,p);let _=at(r.map),y=_.half[0].length*2/_.half.length,b=Math.min(p*.56,d*.8/y),x=b*y,S=p*.08,C=St.back(bt(t*1.8));g.save(),g.translate(d/2,S+b/2),g.scale(C,C),g.rotate(-.02),H(g,-x/2,-b/2,x,b,14*m),g.fillStyle=_.theme.floorA,g.fill(),g.lineWidth=6*m,g.strokeStyle=`#fff`,g.stroke(),g.clip(),g.imageSmoothingEnabled=!0,g.drawImage(e,-x/2,-b/2,x,b),_.half.forEach((e,t)=>{for(let n=0;n<e.length;n++)if(e[n]===`#`||e[n]===`~`){g.fillStyle=e[n]===`#`?_.theme.wall:_.theme.void;let r=x/e.length/2,i=_.half.length;g.fillRect(-x/2+n*r,-b/2+t*r,r+.5,r+.5),g.fillRect(x/2-(n+1)*r,-b/2+(i-1-t)*r,r+.5,r+.5)}}),g.restore();let w=r.rules===`turf`,T=w?r.cover[0]*100:r.score[0],E=w?r.cover[1]*100:r.score[1],D=o?E:T,O=o?T:E,k=t<2.1?.8*bt((t-.5)/1.3)*Math.min(1,Math.min(D,O)/Math.max(D,O,.01)+.15):St.back(bt((t-2.1)*3.4)),A=Math.max(.01,D+O),j=d*.8,ee=d*.1,M=p*.72,te=42*m,ne=t<2.1;H(g,ee,M,j,te,te/2),g.fillStyle=`rgba(255,255,255,.15)`,g.fill(),g.save(),H(g,ee,M,j,te,te/2),g.clip();let re=ne?.5*k:D/A*k,ie=ne?.5*k:O/A*k;for(let[e,n,r]of[[s[o],1,re],[s[1-o],-1,ie]]){g.beginPath();let i=n>0?ee:ee+j,a=i+n*j*Math.min(1,r);g.moveTo(i,M);for(let e=0;e<=te;e+=4)g.lineTo(a+Math.sin(e*.14/m+t*9)*4*m,M+e);g.lineTo(i,M+te),g.closePath(),g.fillStyle=e,g.fill(),g.fillStyle=B(e,.4),g.fillRect(Math.min(i,a),M+5*m,Math.abs(a-i)*.96,5*m)}if(g.restore(),t>.5&&t<2&&Math.floor(t*11)!==i&&(i=Math.floor(t*11),L.coin(i)),!ne){i<999&&(i=999,L.boom(1));let e=St.back(bt((t-2.1)*3)),n=e=>r.rules===`rush`?String(e):e.toFixed(1)+`%`;an(g,n(D),ee+70*m,M+te/2,27*m*e,`#fff`,{out:5*m}),an(g,n(O),ee+j-70*m,M+te/2,27*m*e,`#fff`,{out:5*m})}an(g,`${_.name}, ${v(r.rules).name}`,d/2,p*.92,14*m,`#fff`),t>4?l(1):n=requestAnimationFrame(f)};return n=requestAnimationFrame(f),()=>cancelAnimationFrame(n)},[c]),!c)return Z(`canvas`,{ref:u,style:{width:`100%`,height:`100%`,pointerEvents:`auto`},onClick:()=>l(1)});let f=r.practice?`Nice warm-up`:d>0?`Victory!`:d<0?`Washed out`:`Dead heat`;return N.friends.value.list.map(e=>e.id),Z(`div`,{class:`screen`,children:[Z(`div`,{class:`row`,children:[Z(`h1`,{style:{fontSize:`2.5rem`},children:f}),Z(`span`,{class:`white grow`,children:r.reason===`forfeit`?`The other team left`:``})]}),Z(`div`,{class:`row grow`,style:{justifyContent:`flex-end`,alignItems:`stretch`,minHeight:0},children:Z(`div`,{class:`col`,style:{width:`56%`,minHeight:0},children:c===1||!a?Z(I,{children:[Z(`div`,{class:`panel scroll grow`,children:[Z(`table`,{class:`tbl`,children:[Z(`thead`,{children:Z(`tr`,{children:[Z(`th`,{children:`Player`}),!r.practice&&Z(`th`,{children:`Painted`}),Z(`th`,{children:`Splats`}),Z(`th`,{children:`Assists`}),Z(`th`,{children:`Splatted`}),Z(`th`,{})]})}),Z(`tbody`,{children:[o,1-o].flatMap(e=>r.rows.filter(t=>t.team===e).sort((e,t)=>t.paint-e.paint)).map(e=>Z(`tr`,{class:e.i===i?`you`:``,children:[Z(`td`,{children:Z(`span`,{class:`row`,children:[Z(`i`,{class:`dot`,style:{background:s[e.team]}}),Z(`b`,{children:e.name}),e.left&&!r.practice&&Z(`span`,{class:`small muted`,children:`left`})]})}),!r.practice&&Z(`td`,{children:[e.paint,` m²`]}),Z(`td`,{children:e.splats}),Z(`td`,{children:e.assists}),Z(`td`,{children:e.deaths}),Z(`td`,{children:!1})]}))})]}),!a&&Z(`p`,{class:`small muted`,style:{paddingTop:`.6rem`},children:r.practice?`Practice does not give rewards. Play a match to earn trophies and boxes.`:`Custom matches do not give rewards.`})]}),Z(`div`,{class:`row`,style:{justifyContent:`flex-end`},children:a?Z($,{kind:`sun`,onClick:()=>l(2),children:`Rewards`}):Z($,{kind:`sun`,onClick:()=>n(!1),children:`Back to lobby`})})]}):Z(rC,{leave:n})})})]})}function rC({leave:e}){let t=N.result.value.rewards,[n,r]=fe(0),[i,a]=t.trophies,o=a-i,s=tt(t.best),c=oe(s+1),l=t.road.length>0,u=m(Ee()),d=[...t.boxes.map(e=>({k:`box`,id:e,n:1})),...t.road,...t.weapons.map(e=>({k:`weapon`,id:e}))];me(()=>{let e=setInterval(()=>r(n=>n>t.parts.length+4?(clearInterval(e),n):(n<t.parts.length&&t.parts[n].n&&L.coin(n*2),n===t.parts.length&&l&&L.reveal(3),n===t.parts.length+2&&d.length&&L.reveal(1),n+1)),300);return()=>clearInterval(e)},[]);let f=t.parts.slice(0,n).reduce((e,t)=>e+t.n,0),p=n>t.parts.length;return Z(I,{children:[Z(`div`,{class:`panel scroll grow col`,onClick:()=>r(99),children:[Z(`div`,{class:`row`,style:{alignItems:`flex-start`},children:[Z(`div`,{class:`grow`,children:t.parts.filter(e=>e.n).map((e,t)=>Z(`div`,{class:`row`,style:{opacity:t<n?1:.12,justifyContent:`space-between`,transition:`opacity .2s`,padding:`.08rem 0`},children:[Z(`span`,{children:e.k}),Z(`b`,{children:[`+`,e.n]})]}))}),Z(`div`,{class:`center`,style:{width:`9rem`},children:[Z(Q,{id:`trophy`,s:3}),Z(`div`,{class:`d`,style:{fontSize:`1.9rem`,color:o<0?`#c9303c`:``},children:[o<0?`−`:`+`,Math.abs(o)]}),Z(`span`,{class:`small`,children:`Trophies`}),Z(`div`,{class:`row`,style:{justifyContent:`center`},children:[Z(Q,{id:`xp`,s:1.1}),Z(`b`,{class:`d`,children:[`+`,f]}),Z(Q,{id:`drips`,s:1.1}),Z(`b`,{class:`d`,children:[`+`,t.drips]})]})]})]}),Z(`div`,{children:[Z(`div`,{class:`row`,style:{justifyContent:`space-between`},children:[Z(`b`,{class:`d`,children:l&&p?`New Trophy Road reward!`:`${(p?a:i).toLocaleString()} trophies`}),Z(`span`,{class:`small`,children:s<100?`Next reward at ${c.toLocaleString()}`:`Trophy Road complete`})]}),Z(w9,{v:p?s<100?Math.max(0,1-(c-a)/25):1:0,c:`#ffc53a`})]}),Z(`div`,{children:[Z(`div`,{class:`row`,style:{justifyContent:`space-between`},children:[Z(`b`,{children:[u.name,` pass, tier `,t.pass.to]}),Z(`span`,{class:`small`,children:t.pass.to>t.pass.from?`New tier reached`:`${t.pass.into} of ${t.pass.need}`})]}),Z(w9,{v:p?t.pass.into/t.pass.need:0,c:`#2f7bff`})]}),Z(`div`,{class:`row`,style:{gap:`1rem`},children:[Z(`div`,{class:`grow`,children:[Z(`span`,{class:`small`,children:[re(t.weapon.id).name,` mastery `,t.weapon.to,t.weapon.to>t.weapon.from&&`, up a level!`]}),Z(w9,{v:p?Math.min(1,t.weapon.xp/400):0,c:`#ff7a2f`})]}),Z(`div`,{class:`grow`,children:[Z(`span`,{class:`small`,children:[`Next box, `,t.meter[1],` of `,100]}),Z(w9,{v:(p?t.meter[1]:t.meter[0])/100,c:`#ff5a4e`})]})]}),d.length>0&&n>t.parts.length+2&&Z(`div`,{class:`row wrap`,children:d.map((e,t)=>Z(`div`,{class:`center`,style:{animation:`in .4s ${t*.1}s cubic-bezier(.2,1.7,.4,1) both`},children:[Z(eS,{r:e,w:4.2,h:4.2,anim:!0}),Z(`div`,{class:`small d`,children:tS(e)})]}))})]}),Z(`div`,{class:`row`,style:{justifyContent:`flex-end`},children:[Z($,{onClick:()=>e(!1),children:`Lobby`}),N.party.value?.leader===N.self.value.id&&N.party.value.members.length===1&&Z($,{kind:`sun`,onClick:()=>e(!0),children:`Play again`})]})]})}var iC=[`#ff5a4e`,`#ffcf1f`,`#25c5ff`,`#ff8fc7`,`#7bd137`],aC=matchMedia(`(prefers-reduced-motion:reduce)`),oC=0,sC=e=>document.getElementById(e),cC=sC(`gl`),lC=sC(`cv`),uC=sC(`wipe`),dC=new E7(lC),fC=function(e){try{n3=new E2({canvas:e,antialias:!0,powerPreference:`high-performance`})}catch{return!1}return n3.outputColorSpace=fa,n3.autoClear=!0,n3.info.autoReset=!0,e.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),r3=!0}),e.addEventListener(`webglcontextrestored`,()=>{r3=!1}),!0}(cC),pC=Promise.race([function(){let e=document.documentElement.style;for(let t in i5)e.setProperty(`--i-`+t.slice(t.lastIndexOf(`/`)+1,-5),`url("${i5[t]}")`);return Promise.all([`drip`,`prism`,`friends`,`crate`,`stall`,`clipboard`,`ticket`,`roller`,`hanger`,`cloud`,`panel`,`square`,`plank-in`,`header`,`frame`,`play`,`badge`,...u5].map(e=>(c5(e),o5.get(e).decode().catch(()=>{}))))}(),new Promise(e=>setTimeout(e,4e3))]),mC=null,hC=null,gC=e(null);function _C(){mC?.dispose(),mC=null,N.inGame.value=!1,N.match.value=null,N.result.value=null,gC.value=null,dC.mode=`stage`,N.paused.value=!1,pe(`lobby`)}(await vt(async()=>{let{start:e}=await import(`./p2p-DnLNXF6S.js`);return{start:e}},__vite__mapDeps([0,1,2,3,4]),import.meta.url)).start(),function(){if(n9&&(addEventListener(`beforeinstallprompt`,e=>{e.preventDefault(),o9.value=e}),addEventListener(`appinstalled`,()=>{o9.value=null,s9.value=!0,L.reveal(2),ct(`Splash is installed`,`good`)}),i9()&&navigator.storage?.persist?.().catch(()=>{}),`serviceWorker`in navigator)){let e=()=>void navigator.serviceWorker.register(`./sw.js`,{updateViaCache:`none`}).then(e=>{e.update().catch(()=>{}),document.addEventListener(`visibilitychange`,()=>{!document.hidden&&!N.inGame.value&&e.update().catch(()=>{})})}).catch(()=>{});document.readyState===`complete`?e():addEventListener(`load`,e)}}(),Object.assign(R.handlers,{welcome:e=>{N.self.value=e.self,ot(e.self),N.offline.value=e.offline,N.admin.value=!!e.admin,N.payments.value=e.payments,e.fresh&&(N.fresh.value=!0),mC||pe(`lobby`),!e.fresh&&mC&&N.match.value&&setTimeout(()=>{mC&&!mC.ended&&performance.now()-vC>4e3&&(ct(`That match has finished`),t9(`#23a6bd`,_C))},4500)},admin:e=>{N.admin.value=e.on},self:e=>{N.self.value=e.p,ot(e.p)},party:e=>{N.party.value=e.p},friends:e=>{N.friends.value={list:e.list,incoming:e.incoming,outgoing:e.outgoing}},friend:e=>{let t=N.friends.value;N.friends.value={...t,list:t.list.map(t=>t.id===e.f.id?e.f:t)}},queue:e=>{e.off!==`cancelled`&&ct(e.off===`maintenance`?`Search stopped, new matches are paused`:e.off===`member_left`?`Search stopped, a teammate left`:`Search stopped, your party changed`)},invite:e=>{L.toast(),ct(`${e.from} invited you to ${e.custom?`a custom match`:`their party`}`,`info`,{label:`Join`,run:()=>void R.ask(`party.accept`,{party:e.party}).then(e=>{e!==void 0&&x9(`lobby`)})})},toast:e=>{L.toast(),e.k===`news`?ct(e.name,`info`,void 0,9e3):ct({joined:`${e.name} joined the party`,friend_req:`${e.name} wants to be friends`,friend_new:`You and ${e.name} are now friends`,kicked:`You were removed from the party`,gift:`You were given ${e.name}`}[e.k]??``,e.k===`kicked`?`bad`:`good`)},emote:e=>{dC.emote(e.id,e.emote),e.id!==N.self.value?.id&&L.equip()},match:e=>function(e,t){N.modal.value=null,N.result.value=null,N.match.value=e,N.paused.value=!1;let n=()=>{N.match.value?.id===e.id&&(mC?.dispose(),gC.value=null,dC.mode=`stage`,mC=new _5(e,lC),N.inGame.value=!0,R.ask(`match.ready`))};if(t){if(mC&&mC.info.id===e.id){R.ask(`match.ready`);return}return ct(`Welcome back. Dropping you into your match`,`good`),t9(`#10243e`,n)}L.found(),pe(null),t9(`#ffffff`,()=>{N.screen.value=`lobby`,dC.vs={info:e,at:dC.t},dC.mode=`versus`,gC.value=e},void 0,.5),setTimeout(()=>t9(e.palette[e.players[e.you].team?`b`:`a`],n),e.practice?1700:3600)}(e.info,!!e.resume),sync:e=>mC?.sync(e),ev:e=>mC?.events(e.e),abort:e=>{ct(e.why===`you`?`You did not load in time`:e.why===`missing`?`A player did not make it, so the match was called off`:e.why===`error`?`That match hit a problem and was closed`:`A player did not make it. Back in the queue`,`bad`),t9(`#23a6bd`,_C)},result:e=>{let t=mC;t?(t.ended=!0,t.ctl.enabled=!1,N.paused.value=!1,e.r.practice||(L.horn(),t.banners=[{text:`Time!`,t:0,life:2,color:`#fff`}],e.r.reason===`goal`&&(t.banners[0].text=`Game!`)),pe(null),setTimeout(()=>{if(mC!==t)return;t.drawMini(t.cols),hC=t.mini;let n=t.info;t9(`#10243e`,()=>{t.dispose(),mC=null,N.inGame.value=!1,N.result.value={r:{...e.r,palette:{a:t.cols[0],b:t.cols[1]}},you:e.you,rewards:e.rewards},dC.res={r:e.r,info:{...n,palette:{a:t.cols[0],b:t.cols[1]}},at:dC.t,you:e.you},e.r.practice&&(dC.mode=`results`)})},e.r.practice?100:1500)):_C()}}),ve.wire();var vC=0;R.onBinary=e=>{vC=performance.now(),mC?.binary(e)},dC.onSlot=e=>{L.tap(),e?e===N.self.value?.id?N.modal.value={k:`emotes`}:(N.viewId.value=e,x9(`profile`)):x9(`friends`)},lC.addEventListener(`click`,e=>{if(!mC&&dC.mode===`stage`){let t=Ce(e);dC.tap(t.x,t.y)}});var yC={lobby:function(){let e=N.self.value,t=N.party.value;if(!t)return null;let n=tt(e.best),r=m(Ee()),i=Math.min(r.tiers.length,Math.floor(e.pass.xp/r.tierXp)),a=t.leader===e.id,o=t.members.find(t=>t.id===e.id),s=Object.values(e.boxes).reduce((e,t)=>e+t,0),c=Array.from({length:i},(t,n)=>+!e.pass.free.includes(n+1)+ +(e.pass.premium&&!e.pass.prem.includes(n+1))).reduce((e,t)=>e+t,0),l=e.missions.list.filter(e=>!e.done&&e.p>=(ne(e.id)?.n??1e9)).length,u=e.daily.last!==Math.floor(Ee()/as),d=N.friends.value.list.filter(e=>e.status!==`offline`).length,f=N.friends.value.incoming.length,p=t.queue,h=fS(),g=Math.floor(Ee()/as),_=N.found.value,v=async()=>{if(L.tap(),!a){let e=!o.ready;await R.ask(`party.ready`,{on:e})!==void 0&&e&&L.equip()}else N.offline.value&&!t.custom?N.modal.value={k:`offline`}:await R.ask(`party.start`)!==void 0&&L.ability(`zoomies`)},y=t.members.filter(e=>e.id!==t.leader&&!e.ready).length,b=e=>t=>{if(L.tap(),e===`shop`)try{localStorage.setItem(`splash.shop`,String(g))}catch{}x9(e,t)},x=!1;try{x=localStorage.getItem(`splash.shop`)!==String(g)}catch{}let S=(e,t,n,r,i)=>Z(`button`,{class:`plank`,onClick:b(e),children:[Z(Q,{id:t,s:1.6}),Z(`b`,{children:n}),i&&Z(`i`,{class:`spl`,style:{backgroundImage:`var(--i-${i})`}}),Z(mS,{t:r})]});return Z(`div`,{class:`screen lobby`,style:{animation:`none`},children:[Z(`button`,{class:`me`,onClick:t=>{L.tap(),N.viewId.value=e.id,x9(`profile`,t)},children:[Z(`span`,{class:`face`,children:Z(v9,{w:2.45,h:2.45,anim:!0,k:e.look.skin,draw:(t,n,r,i)=>{t.translate(n/2-1,r*1.28);let a=n/82;t.scale(a,a),i7(t,{look:e.look,t:i,noShadow:!0,yaw:.12})}})}),Z(`span`,{class:`me-in`,children:[Z(`b`,{class:`d`,children:e.name}),Z(`span`,{class:`row`,children:[Z(`span`,{class:`cups`,children:[Z(Q,{id:`trophy`,s:.95}),e.trophies.toLocaleString()]}),Z(w9,{v:n<100?1-(oe(n+1)-e.trophies)/25:1,c:`#ffc53a`})]}),Z(`span`,{class:`row nb`,children:Z(`span`,{children:[`Next box: `,e.meter,` / `,100]})})]}),Z(`span`,{class:`crate`,children:Z(Q,{id:`box`,s:1.5})})]}),Z(`div`,{class:`topr`,children:[[`drips`,`prisms`].map(t=>Z(`button`,{class:`money`,"aria-label":t,onClick:b(`shop`),children:[Z(Q,{id:t,s:1.5}),Z(`span`,{children:[Z(`em`,{children:[t,`: `]}),e[t].toLocaleString()]})]},t)),Z(`button`,{class:`sq`,"aria-label":`Friends`,onClick:b(`friends`),children:[Z(Q,{id:`friends`,s:1.75}),(f||d)>0&&Z(`span`,{class:`badge`,style:{background:f?``:`#1f8a4c`},children:f||d})]}),Z(`button`,{class:`sq`,"aria-label":`Settings`,onClick:b(`settings`),children:Z(Q,{id:`gear`,s:1.6})})]}),Z(`div`,{class:`nav sign`,children:[Z(`h3`,{class:`hang`,children:`Gear`}),S(`locker`,`locker`,`Locker`,h?`${h} new`:``),S(`loadout`,`gun`,`Loadout`,``,`s-pink`),Z(`h3`,{class:`hang`,children:`Progress`}),S(`pass`,`pass`,`Battle Pass`,c?`${c} to claim`:`Tier ${i}`),S(`missions`,`list`,`Missions`,l?`${l} ready`:``,`s-orange`)]}),u&&!p&&Z(`button`,{class:`daily`,onClick:async()=>{L.tap();let e=await R.ask(`daily.claim`);e&&(N.modal.value={k:`got`,items:e,title:`Day ${N.self.value.daily.streak} reward`})},children:[Z(Q,{id:`float`,s:2.2}),Z(`b`,{children:`Daily reward`}),Z(`i`,{})]}),c9()&&!p&&Z(`button`,{class:`emo get`,onClick:()=>{L.tap(),l9()},children:[Z(Q,{id:`down`,s:1.3}),Z(`b`,{children:`Install app`})]}),Z(`button`,{class:`emo`,"aria-label":`Emotes`,onClick:()=>{L.tap(),N.modal.value={k:`emotes`}},children:Z(Q,{id:`face`,s:1.35})}),Z(`div`,{class:`side`,children:[_?Z(`div`,{class:`panel queue`,children:[Z(`h2`,{children:`Match found!`}),Z(`p`,{class:`small`,children:`Connecting everyone…`})]}):p?Z(_S,{p:t}):Z(gS,{p:t,lead:a}),Z(`div`,{class:`nav pair`,children:[Z(`button`,{class:`tile`,onClick:b(`boxes`),children:[Z(Q,{id:`box`,s:2}),Z(`b`,{children:`Boxes`}),Z(mS,{t:s?s>1?`${s} ready!`:`Ready!`:``})]}),Z(`button`,{class:`tile`,onClick:b(`shop`),children:[Z(Q,{id:`shop`,s:2}),Z(`b`,{children:`Shop`}),Z(mS,{t:x?`New`:``})]})]}),_?null:p?a?Z(`button`,{class:`play stop`,onClick:()=>{L.back(),R.ask(`party.cancel`)},children:Z(`span`,{children:`Cancel`})}):Z(`div`,{class:`play stop`,children:Z(`span`,{children:`Searching`})}):Z(`button`,{class:`play`+(!a&&o.ready?` ok`:``),onClick:v,children:[Z(`span`,{children:a?`Play!`:o.ready?`Ready!`:`Ready up`}),(!a||y>0||t.custom)&&Z(`small`,{children:a?y?`Waiting on ${y} teammate${y>1?`s`:``}`:`Private match`:`Leader starts`})]})]})]})},locker:function(){let e=N.self.value,[t,n]=fe(`skin`),[r,i]=fe(!0),[a,o]=fe(null),s=n=>t===`emote`?e.look.emotes.includes(n):t===`wrap`?e.weapons[e.weapon].wrap===n:e.look[t]===n,c=be(()=>u.filter(n=>n.slot===t&&(r||e.inv[n.id]!==void 0)).sort((t,n)=>+(e.inv[n.id]!==void 0)-(e.inv[t.id]!==void 0)||nt.indexOf(n.rarity)-nt.indexOf(t.rarity)),[t,r,e]);me(()=>()=>{y7.value=null,dS(Object.keys(N.self.value.inv))},[]);let l=a?ie(a):null,d=l&&e.inv[l.id]!==void 0,f=n=>{let r=ie(n);o(n),y7.value=t===`emote`||t===`victory`?{anim:r.look.anim}:t===`wrap`?{wrap:n}:{look:{[t]:n}},e.inv[n]!==void 0&&t!==`emote`&&!s(n)&&(L.equip(),R.ask(`equip`,{slot:t,id:n}))},p=u.length;return Z(`div`,{class:`screen`,children:[Z(C9,{title:`Locker`,money:[`pigment`],children:Z(`span`,{class:`chip`,style:{paddingLeft:`.7rem`},children:[Object.keys(e.inv).length,` of `,p,` collected`]})}),Z(`div`,{class:`row grow`,style:{alignItems:`stretch`,minHeight:0},children:[Z(`div`,{style:{width:`40%`,display:`flex`,alignItems:`flex-end`},children:l&&Z(`div`,{class:`panel`,style:{padding:`.55rem .75rem`,maxWidth:`17rem`},children:[Z(`div`,{class:`row`,children:[Z(`h2`,{children:l.name}),Z(`span`,{class:`small`,style:{background:h[l.rarity].color,color:h[l.rarity].ink,borderRadius:`.4rem`,padding:`.06rem .4rem`},children:h[l.rarity].name})]}),Z(`p`,{class:`small`,children:l.desc}),d&&t===`emote`&&Z(`div`,{class:`row`,style:{marginTop:`.4rem`},children:[Z(`span`,{class:`small`,children:`Put in slot`}),[0,1,2,3].map(n=>Z($,{cls:`sm`,kind:e.look.emotes[n]===l.id?`sun`:``,disabled:n>e.look.emotes.length,onClick:()=>{L.equip(),R.ask(`equip`,{slot:t,id:l.id,at:n})},children:n+1}))]}),!d&&Z(`div`,{class:`row`,style:{marginTop:`.4rem`},children:l.src===`box`?Z($,{cls:`sm`,kind:`pink`,onClick:async()=>{await R.ask(`craft`,{id:l.id})!==void 0&&(L.reveal(nt.indexOf(l.rarity)),ct(`${l.name} is yours`,`good`))},children:[Z(Q,{id:`pigment`,s:1.1}),`Craft for `,h[l.rarity].craft.toLocaleString()]}):Z(`span`,{class:`small`,children:l.src===`pass`?`Found in the High Tide Battle Pass`:l.src===`shop`?`Rotates through the Shop`:`Earned from an achievement`})})]})}),Z(`div`,{class:`col grow`,style:{minHeight:0},children:[Z(`div`,{class:`tabs scroll`,children:ae.map(e=>Z($,{cls:`sm `+(t===e.id?`on`:``),onClick:()=>{n(e.id),o(null),y7.value=null},children:e.name}))}),Z(`div`,{class:`panel scroll grow`,style:{background:`rgba(16,36,62,.55)`},children:Z(`div`,{class:`grid`,children:c.map(t=>Z(E9,{id:t.id,on:s(t.id),off:e.inv[t.id]===void 0,fresh:e.inv[t.id]!==void 0&&!e.seen.includes(t.id),anim:a===t.id,onClick:()=>f(t.id)},t.id))})}),Z(`div`,{class:`row`,children:[Z(T9,{on:r,set:i,label:`Show undiscovered`}),Z(`span`,{class:`white`,children:`Show items you have not found yet`})]})]})]})]})},loadout:function(){let e=N.self.value,[t,n]=fe(`guns`),[r,a]=fe(e.weapon),[o,s]=fe(e.abilities[0]),[c,l]=fe(0),u=tt(e.best);me(()=>(y7.value={weapon:r,wrap:e.weapons[r]?.wrap},()=>{y7.value=null}),[r]);let d=e.weapons[r],p=f(r,d?.nozzle),m=d?T(d.xp):null,h=E(o);return Z(`div`,{class:`screen`,children:[Z(C9,{title:`Loadout`,money:[`drips`],children:Z(`div`,{class:`tabs`,children:[Z($,{cls:`sm `+(t===`guns`?`on`:``),onClick:()=>n(`guns`),children:`Weapons`}),Z($,{cls:`sm `+(t===`skills`?`on`:``),onClick:()=>n(`skills`),children:`Abilities`})]})}),Z(`div`,{class:`row grow`,style:{alignItems:`stretch`,minHeight:0,justifyContent:`flex-end`},children:t===`guns`?Z(I,{children:[Z(`div`,{class:`scroll`,style:{width:`29%`,marginLeft:`35%`,padding:`.5rem`},children:Z(`div`,{class:`grid`,style:{gridTemplateColumns:`1fr 1fr`},children:i.map(t=>{let n=e.weapons[t.id];return Z(`button`,{class:`item ${r===t.id?`on`:``} ${n?``:`off`}`,style:{"--r":`#bfeae6`,aspectRatio:`1.12`},onClick:()=>{L.tap(),a(t.id),n&&e.weapon!==t.id&&(L.equip(),R.ask(`loadout`,{weapon:t.id}))},children:[Z(v9,{w:5.6,h:3.9,k:t.id+n?.wrap,draw:(e,r,i)=>{e.translate(r*.3,i*.56),e.rotate(-.22);let a=r/146;e.scale(a,a),u7(e,t.id,n?.wrap??`wrap.stock`,`#ff5a4e`,1)}}),!n&&Z(`span`,{class:`tick`,children:Z(Q,{id:`lock`,s:1.1})}),e.weapon===t.id&&Z(`span`,{class:`tick`,children:Z(Q,{id:`check`,s:1.1,c:`#7bd137`})}),Z(`b`,{children:t.name})]})})})}),Z(`div`,{class:`panel scroll col`,style:{width:`36%`},children:[Z(`div`,{children:[Z(`h2`,{children:p.name}),Z(`span`,{class:`small muted`,children:[p.cls,m&&`, mastery ${m.level}`]})]}),Z(`p`,{children:p.blurb}),ee(p).map(e=>Z(`div`,{class:`wbar`,children:[Z(`span`,{children:e.k}),Z(w9,{v:e.v,c:`#ff5a4e`})]})),Z(`p`,{class:`small`,children:[Z(`b`,{children:[te(p.ammo),`.`]}),` `,p.tip]}),d&&m?Z(I,{children:[Z(w9,{v:m.level>=10?1:m.into/m.need}),Z(`h3`,{children:`Nozzle`}),Z(`div`,{class:`row wrap`,children:pt.map(t=>Z($,{cls:`sm`,kind:d.nozzle===t.id?`sun`:``,disabled:m.level<t.level,onClick:async()=>{e.weapon!==r&&await R.ask(`loadout`,{weapon:r}),L.equip(),R.ask(`loadout`,{nozzle:t.id})},children:[t.name,m.level<t.level&&` (mastery ${t.level})`]}))}),Z(`p`,{class:`small`,children:pt.find(e=>e.id===d.nozzle).desc}),Z(`div`,{class:`row wrap small`,children:[Z(`span`,{children:[d.matches,` matches`]}),Z(`span`,{children:[d.wins,` wins`]}),Z(`span`,{children:[d.splats,` splats`]}),Z(`span`,{children:[d.paint.toLocaleString(),` m² painted`]})]})]}):Z(`div`,{class:`col`,children:[Z(`p`,{class:`small`,children:[`Free at `,oe(p.unlock).toLocaleString(),` trophies. Your best is `,e.best.toLocaleString(),`.`]}),Z($,{kind:`sun`,onClick:async()=>{await R.ask(`weapon.buy`,{id:r})!==void 0&&(L.reveal(2),ct(`${p.name} unlocked`,`good`),R.ask(`loadout`,{weapon:r}))},children:[Z(Q,{id:`drips`,s:1.2}),`Unlock now, `,p.drips.toLocaleString()]})]})]})]}):Z(`div`,{class:`col`,style:{width:`61%`},children:[Z(`div`,{class:`panel row`,style:{justifyContent:`space-between`},children:[[0,1,2,3].map(t=>{let n=t<3?e.abilities[t]:e.ult,r=E(n),i=c===t;return Z(`button`,{class:`center`,onClick:()=>{L.tap(),l(t),s(n)},children:[Z(v9,{w:t===3?4:3.4,h:t===3?4:3.4,k:n+i,draw:(e,t)=>{U(e,t/2,t/2,t*.38),W(e,r.hue,t*.05,i?`#ff5a4e`:`#10243e`),m5(e,n,t/2,t/2,t*.25)}}),Z(`div`,{class:`small d`,children:t===3?`Ultimate`:`Slot `+(t+1)})]})}),Z(`div`,{class:`grow`,style:{paddingLeft:`.6rem`},children:[Z(`h2`,{children:h.name}),Z(`p`,{class:`small`,children:h.desc}),Z(`p`,{class:`small muted`,children:[h.ult?`Charges by painting and fighting.`:`${h.cd} second cooldown.`,` `,h.tip]})]})]}),Z(`div`,{class:`panel scroll grow`,style:{background:`rgba(16,36,62,.55)`},children:Z(`div`,{class:`grid`,style:{gridTemplateColumns:`repeat(5,1fr)`},children:se.filter(e=>e.ult===(c===3)).map(t=>{let n=t.unlock<=u,r=e.abilities.includes(t.id)||e.ult===t.id;return Z(`button`,{class:`item ${o===t.id?`on`:``} ${n?``:`off`}`,style:{"--r":t.hue,aspectRatio:`1`},onClick:()=>{if(L.tap(),s(t.id),!n)return ct(`${t.name} unlocks at ${oe(t.unlock)} trophies`);if(!r){if(L.equip(),c===3)R.ask(`loadout`,{ult:t.id});else{let n=[...e.abilities];n[c]=t.id,R.ask(`loadout`,{abilities:n})}}},children:[Z(v9,{w:5,h:4.2,k:t.id,draw:(e,n,r)=>m5(e,t.id,n/2,r/2,r*.3)}),r&&Z(`span`,{class:`tick`,children:Z(Q,{id:`check`,s:1.1})}),Z(`b`,{children:n?t.name:`${oe(t.unlock)} trophies`})]})})})})]})})]})},boxes:function(){let e=N.self.value,[t,n]=fe(!1);return Z(`div`,{class:`screen`,children:[Z(C9,{title:`Boxes`,money:[`drips`,`pigment`],children:Z($,{cls:`sm`,onClick:()=>n(!t),children:t?`Hide odds`:`Show odds`})}),Z(`div`,{class:`row grow`,style:{justifyContent:`center`,gap:`1rem`,minHeight:0},children:ft.map(n=>{let r=e.boxes[n.id];return Z(`button`,{class:`center white`,style:{filter:r?``:`saturate(.45) brightness(.82)`},onClick:()=>{if(!r)return L.error(),ct(`No ${n.name} yet. Play matches to earn boxes`);L.tap(),N.modal.value={k:`open`,box:n.id}},children:[Z(`div`,{style:{position:`relative`},children:[Z(v9,{w:8,h:8,anim:r>0,k:r,draw:(e,t,i,a)=>v7(e,n.id,t/2,i*.52,t*.82,a,0,r?Math.sin(a*9)*.05*Math.max(0,Math.sin(a*1.3+n.odds.rare*9)):0)}),r>0&&Z(`span`,{class:`badge`,style:{right:`.5rem`,top:`.2rem`,fontSize:`.95rem`,height:`1.6rem`,minWidth:`1.6rem`},children:r})]}),Z(`h2`,{children:n.name}),Z(`span`,{class:`small`,children:[h[n.id].name,`, `,n.items,` item`,n.items>1?`s`:``]}),t&&Z(`div`,{class:`small`,style:{textAlign:`left`,margin:`.3rem auto 0`,width:`7rem`},children:nt.map(e=>Z(`div`,{class:`row`,style:{justifyContent:`space-between`,gap:`.2rem`},children:[Z(`span`,{children:h[e].name}),Z(`b`,{children:[+(n.odds[e]*100).toFixed(1),`%`]})]}))})]},n.id)})}),Z(`div`,{class:`panel row`,children:[Z(Q,{id:`box`,s:2}),Z(`div`,{class:`grow`,children:[Z(`div`,{class:`row`,style:{justifyContent:`space-between`},children:[Z(`b`,{children:`Next box from matches`}),Z(`span`,{class:`small`,children:[e.meter,` of `,100]})]}),Z(w9,{v:e.meter/100,c:`#ff5a4e`})]}),Z(`p`,{class:`small`,style:{width:`46%`},children:[`Boxes are earned by playing and never sold. `,12-e.pity>0?`Epic or better guaranteed within ${12-e.pity+1} items.`:`Your next item is Epic or better.`,` Duplicates turn into Pigment, which crafts any box item you choose.`]})]})]})},pass:function(){let e=N.self.value,t=m(Ee()),n=Math.min(t.tiers.length,Math.floor(e.pass.xp/t.tierXp)),r=t.tiers.slice(0,n).some((t,n)=>!e.pass.free.includes(n+1)||e.pass.premium&&!e.pass.prem.includes(n+1));me(()=>{let e=document.getElementById(`tiers`);e&&(e.scrollLeft=Math.max(0,(n-2)*6.6*16*P.u))},[]);let i=async(e,t,n)=>{let r=await R.ask(`pass.claim`,{tier:e,track:t});r&&(N.modal.value={k:`got`,items:r})},a=(t,r,a)=>{if(!t)return Z(`div`,{class:`rw no`});let o=e.pass[a].includes(r+1),s=a===`prem`&&!e.pass.premium,c=n>r&&!o&&!s;return Z(`button`,{class:`rw ${a===`prem`?`prem`:``} ${c?`can`:``} ${o||n<=r?`no`:``}`,"aria-label":`Tier ${r+1} ${a===`prem`?`premium`:`free`}: ${tS(t)}`,onClick:()=>{if(L.tap(),c)return void i(r+1,a,t);t.k===`item`?N.modal.value={k:`item`,id:t.id}:ct(o?`Already claimed`:s?`On the Premium track`:`Reach tier ${r+1} to claim`)},children:[Z(eS,{r:t,w:6,h:a===`prem`?5.2:4.5,anim:c}),(o||s)&&Z(`span`,{class:`tick`,children:Z(Q,{id:o?`check`:`lock`,s:1.2,c:o?`#7bd137`:`#fff`})}),Z(`b`,{children:tS(t)})]})};return Z(`div`,{class:`screen`,children:[Z(C9,{title:t.name,money:[`prisms`],children:[Z(`span`,{class:`chip`,style:{paddingLeft:`.7rem`},children:t.tag}),Z(`span`,{class:`chip`,style:{paddingLeft:`.7rem`},children:t.end>Ee()?`Ends in ${nS(t.end)}`:`Season over`})]}),Z(`div`,{class:`row`,children:[Z(`div`,{class:`grow white`,children:[Z(`div`,{class:`row`,style:{justifyContent:`space-between`},children:[Z(`h2`,{children:[`Tier `,n]}),Z(`span`,{class:`small`,children:n>=t.tiers.length?`Pass complete`:`${e.pass.xp%t.tierXp} of ${t.tierXp} XP to tier ${n+1}`})]}),Z(w9,{cls:`dk`,v:n>=t.tiers.length?1:e.pass.xp%t.tierXp/t.tierXp,c:`#ffcf1f`})]}),r&&Z($,{kind:`green`,onClick:async()=>{let e=await R.ask(`pass.claim`,{all:!0});e&&(N.modal.value={k:`got`,items:e})},children:`Claim all`}),e.pass.premium?Z(`span`,{class:`chip`,style:{background:`#ffcf1f`,color:`#10243e`},children:[Z(Q,{id:`crown`,s:1.3}),`Premium`]}):Z($,{kind:`sun`,onClick:()=>{N.modal.value={k:`pass`}},children:[Z(Q,{id:`crown`,s:1.3}),`Go Premium`]})]}),Z(`div`,{class:`row grow`,style:{minHeight:0,alignItems:`center`},children:[Z(`div`,{class:`col white`,style:{width:`4rem`,height:`15.9rem`,paddingTop:`2.4rem`,justifyContent:`space-around`},children:[Z(`h3`,{children:`Free`}),Z(`h3`,{style:{color:`#ffcf1f`},children:`Premium`})]}),Z(`div`,{id:`tiers`,class:`scroll row grow`,style:{alignItems:`flex-start`,paddingTop:`.1rem`},children:t.tiers.map((e,t)=>Z(`div`,{class:`tier ${n>t?`hit`:``}`,children:[Z(`span`,{class:`num`,children:t+1}),a(e.free,t,`free`),a(e.prem,t,`prem`)]},t))})]})]})},shop:function(){let[e,t]=fe(null),[n,r]=fe(`feat`),i=N.self.value;return me(()=>{R.ask(`shop.get`).then(e=>e&&t(e))},[]),Z(`div`,{class:`screen`,children:[Z(C9,{title:`Shop`,money:[`drips`,`prisms`],children:Z(`div`,{class:`tabs`,children:[[`feat`,`Featured`],[`day`,`Daily`],[`cur`,`Prisms and packs`]].map(([e,t])=>Z($,{cls:`sm `+(n===e?`on`:``),onClick:()=>r(e),children:t}))})}),e?n===`feat`?Z(I,{children:[Z(`div`,{class:`row scroll grow`,style:{alignItems:`center`,minHeight:0},children:[e.featured.map((e,t)=>Z(pS,{o:e,w:14.5,h:15.2,col:[`#ef4c43`,`#1f74ee`][t]},e.id)),!i.pass.premium&&Z(`button`,{class:`offer`,style:{width:`10rem`,height:`15.2rem`,background:`#1557c9`},onClick:()=>{L.tap(),N.modal.value={k:`pass`}},children:[Z(v9,{w:10,h:12.6,anim:!0,draw:(e,t,n,r)=>d9(e,`skin.wave`,t,n,r,i.look)}),Z(`span`,{class:`tag`,children:`Battle Pass`}),Z(`div`,{class:`inf`,children:Z(`div`,{class:`row`,style:{justifyContent:`space-between`},children:[Z(`h3`,{children:`High Tide`}),Z(`span`,{class:`price`,children:[Z(Q,{id:`prisms`,s:1.05}),m(Ee()).price]})]})})]}),Z(`div`,{style:{display:`grid`,gridTemplateRows:`1fr 1fr`,gridAutoFlow:`column`,gap:`.5rem`,flex:`none`},children:e.items.map(e=>Z(pS,{o:e,w:9,h:7.35,col:``},e.id))})]}),Z(`p`,{class:`small`,children:[`New featured items in `,nS(e.featuredEnds),`. Everything here is cosmetic, and you always see exactly what you get.`]})]}):n===`day`?Z(I,{children:[Z(`div`,{class:`row wrap scroll grow`,style:{alignContent:`flex-start`},children:e.daily.map(e=>Z(pS,{o:e,w:11.8,h:7.4,col:``},e.id))}),Z(`p`,{class:`small`,children:[`Bought with Drips you earn by playing. Refreshes in `,nS(e.dailyEnds),`.`]})]}):Z(I,{children:[Z(`div`,{class:`row wrap scroll grow`,style:{alignContent:`flex-start`},children:M.map(e=>Z(`button`,{class:`offer`,style:{width:`11.8rem`,height:`7.4rem`,background:e.pass?`#1557c9`:e.items?`#ef4c43`:`#12a3a6`},onClick:()=>{L.tap(),N.modal.value={k:`sku`,sku:e}},children:[Z(v9,{w:11.8,h:5,anim:!0,draw:(t,n,r,a)=>{if(e.items)d9(t,e.items[0],n,r,a,i.look);else if(e.pass)m5(t,`pass`,n/2,r/2,r*.3);else{let i=[1,3,5,8][M.indexOf(e)]??1;for(let e=0;e<i;e++)m5(t,`prisms`,n/2+(e-(i-1)/2)*n*.085,r*(.52+.1*Math.sin(e*2.3+a*2)),r*.23)}}}),e.bonus&&Z(`span`,{class:`tag`,children:[`+`,e.bonus,` bonus`]}),Z(`div`,{class:`inf`,children:Z(`div`,{class:`row`,style:{justifyContent:`space-between`},children:[Z(`h3`,{style:{fontSize:`.85rem`},children:e.prisms&&!e.items?`${(e.prisms+(e.bonus??0)).toLocaleString()} Prisms`:e.name}),Z(`span`,{class:`price`,children:e.price})]})})]}))}),Z(`div`,{class:`row`,children:[Z(`p`,{class:`small grow`,children:`Prices are placeholders until store products exist. Prisms never buy boxes, stats or strength.`}),Z($,{cls:`sm`,onClick:()=>{N.modal.value={k:`restore`}},children:`Restore purchases`})]})]}):Z(`p`,{children:`Stocking the shelves…`})]})},missions:function(){let e=N.self.value,t=Math.floor(Ee()/as),[n,r]=fe(`m`),i=(Math.floor((t+3)/7)+1)*7-3,a=e=>{let t=ne(e.id);if(!t)return null;let n=e.p>=t.n;return Z(`div`,{children:[Z(Q,{id:e.done?`check`:`target`,s:1.6,c:e.done?`#7bd137`:`#fff`}),Z(`div`,{class:`grow`,children:[Z(`b`,{children:t.text}),Z(`div`,{class:`row`,children:[Z(w9,{cls:`grow`,v:e.p/t.n,c:`#ff5a4e`}),Z(`span`,{class:`small`,children:[e.p.toLocaleString(),` of `,t.n.toLocaleString()]})]})]}),e.done?Z(`span`,{class:`small muted`,children:`Done`}):Z($,{cls:`sm`,kind:n?`green`:``,disabled:!n,onClick:async()=>{let t=await R.ask(`mission.claim`,{id:e.id});t&&(L.coin(5),ct(`+${t.xp} XP for your Battle Pass`,`good`))},children:[Z(Q,{id:`xp`,s:1}),t.xp]})]},e.id)};return Z(`div`,{class:`screen`,children:[Z(C9,{title:`Missions`,children:Z(`div`,{class:`tabs`,children:[Z($,{cls:`sm `+(n===`m`?`on`:``),onClick:()=>r(`m`),children:`Missions`}),Z($,{cls:`sm `+(n===`a`?`on`:``),onClick:()=>r(`a`),children:`Achievements`})]})}),n===`m`?Z(`div`,{class:`row grow`,style:{alignItems:`stretch`,minHeight:0},children:[[`Daily`,`d`,(t+1)*as],[`Weekly`,`w`,i*as]].map(([t,n,r])=>Z(`div`,{class:`panel grow scroll`,style:{flexBasis:0},children:[Z(`div`,{class:`row`,style:{justifyContent:`space-between`},children:[Z(`h2`,{children:t}),Z(`span`,{class:`small muted`,children:[`New in `,nS(r)]})]}),Z(`div`,{class:`list`,children:e.missions.list.filter(e=>e.id[0]===n).map(a)})]}))}):Z(`div`,{class:`panel scroll grow`,children:Z(`div`,{class:`list`,children:D.map(t=>{let n=e.ach[t.id]??0,r=n>=t.steps.length,i=t.steps[Math.min(n,t.steps.length-1)],a=e.stats[t.stat],o=!r&&a>=i;return Z(`div`,{children:[Z(eS,{r:d(t,Math.min(n,t.steps.length-1)),w:2.6,h:2.6}),Z(`div`,{class:`grow`,children:[Z(`div`,{class:`row`,children:[Z(`h3`,{children:t.name}),Z(`span`,{class:`small muted`,children:[t.text,`, step `,Math.min(n+1,t.steps.length),` of `,t.steps.length]})]}),Z(`div`,{class:`row`,children:[Z(w9,{cls:`grow`,v:a/i,c:`#ff5a4e`}),Z(`span`,{class:`small`,children:[Math.min(a,i).toLocaleString(),` of `,i.toLocaleString()]})]})]}),r?Z(`span`,{class:`small muted`,children:`Complete`}):Z($,{cls:`sm`,kind:o?`green`:``,disabled:!o,onClick:async()=>{let e=await R.ask(`ach.claim`,{id:t.id});e&&(N.modal.value={k:`got`,items:e})},children:`Claim`})]},t.id)})})})]})},friends:function(){let e=N.self.value,t=N.party.value,n=N.away.value,[r,i]=fe(``),[a,o]=fe(!1),s=t.members.find(e=>e.id===t.leader),c=e=>{N.viewId.value=e,x9(`profile`)};return Z(`div`,{class:`screen`,children:[Z(C9,{title:`Play together`}),Z(`div`,{class:`row grow`,style:{alignItems:`stretch`,minHeight:0},children:[Z(`div`,{class:`panel col grow scroll`,style:{flexBasis:0},children:[Z(`h2`,{children:n?`You are in ${s?.name??`a friend`}’s party`:`Invite friends`}),Z(`div`,{class:`row`,children:[Z(`div`,{class:`grow`,children:[Z(`span`,{class:`small muted`,children:`Party code`}),Z(`div`,{class:`d`,style:{fontSize:`2.1rem`,letterSpacing:`.12em`,lineHeight:1.1},children:t.code})]}),Z($,{kind:`sun`,onClick:()=>void ve.share(),children:[Z(Q,{id:`copy`,s:1.2}),`Send invite`]})]}),Z(`p`,{class:`small`,children:n?`The match runs on ${s?.name??`your friend`}’s device. Your progress is saved on yours.`:`Friends open the link, or type the code here in their own Splash. Your device runs the match, so keep Splash open on the screen.`}),!n&&Z(`p`,{class:`small muted`,children:N.open.value?`Ready for friends to join.`:`Going online…`}),!n&&Z(I,{children:[Z(`h2`,{style:{marginTop:`.3rem`},children:`Join a friend`}),Z(`form`,{class:`row`,onSubmit:async e=>{if(e.preventDefault(),a)return;o(!0);let t=await ve.join(r);o(!1),t&&(i(``),x9(`lobby`))},children:[Z(`input`,{id:`p-code`,type:`text`,placeholder:`Join with a code`,value:r,maxLength:6,autocomplete:`off`,autocapitalize:`characters`,"aria-label":`Party code`,onInput:e=>i(e.currentTarget.value.toUpperCase())}),Z($,{kind:`green`,children:a?`Joining…`:`Join`})]})]})]}),Z(`div`,{class:`panel col scroll`,style:{width:`44%`},children:[Z(`h2`,{children:[`Party, `,t.members.length,` of 8`]}),Z(`div`,{class:`list`,children:t.members.map(n=>Z(`div`,{children:[Z(`i`,{class:`dot `+(n.status===`away`?``:n.status)}),Z(`button`,{class:`grow`,style:{textAlign:`left`},onClick:()=>c(n.id),children:[Z(`b`,{children:n.name}),n.id===t.leader&&Z(`span`,{class:`small muted`,children:` Host`})]}),t.leader===e.id&&n.id!==e.id&&Z($,{cls:`sm`,onClick:()=>void R.ask(`party.kick`,{id:n.id}),children:`Remove`})]}))}),n?Z($,{kind:`coral`,onClick:()=>ve.home(`You are back in your own lobby`),children:`Leave party`}):t.members.length<2&&Z(`p`,{class:`small muted`,children:`Nobody has joined yet.`})]})]})]})},settings:function(){let e=xe.value,t=(t,n,r,i)=>Z(`div`,{children:[Z(`span`,{style:{width:`8.5rem`},children:t}),Z(`input`,{type:`range`,"aria-label":t,min:r,max:i,step:`.05`,value:e[n],onInput:e=>de({[n]:+e.currentTarget.value}),onChange:()=>L.tap()})]}),n=(t,n,r)=>Z(`div`,{children:[Z(`span`,{class:`grow`,children:[Z(`b`,{children:t}),Z(`div`,{class:`small muted`,children:n})]}),Z(T9,{on:e[r],set:e=>de({[r]:e}),label:t})]});return Z(`div`,{class:`screen`,children:[Z(C9,{title:`Settings`}),Z(`div`,{class:`row grow`,style:{alignItems:`stretch`,minHeight:0},children:[Z(`div`,{class:`panel scroll grow list`,style:{flexBasis:0},children:[Z(`h2`,{children:`Controls`}),t(`Stick sensitivity`,`sens`,.6,1.6),n(`Aim help`,`Nudges your aim, and tap-fires at the nearest rival`,`aimHelp`),n(`Vibration`,`On devices that support it`,`haptics`),Z(`div`,{children:[Z(`span`,{class:`grow`,children:[Z(`b`,{children:`Button layout`}),Z(`div`,{class:`small muted`,children:`Move and resize every control`})]}),Z($,{cls:`sm`,kind:`sun`,onClick:e=>x9(`layout`,e),children:`Edit`})]}),Z(`div`,{class:`small`,children:`On a computer: WASD to move, mouse to aim and fire, Shift, E and Q for abilities, Space for your Ultimate.`})]}),Z(`div`,{class:`panel scroll grow list`,style:{flexBasis:0},children:[Z(lS,{}),Z(`h2`,{children:`Sound and picture`}),t(`Effects`,`sfx`,0,1),t(`Music`,`music`,0,1),Z(`div`,{children:[Z(`span`,{class:`grow`,children:[Z(`b`,{children:`Graphics`}),Z(`div`,{class:`small muted`,children:`Lower it if the game feels warm or choppy`})]}),[[.5,`Low`],[.75,`Medium`],[1,`High`]].map(([t,n])=>Z($,{cls:`sm`,kind:e.quality===t?`sun`:``,onClick:()=>de({quality:t}),children:n}))]}),n(`Colour-blind teams`,`Always amber against blue`,`safe`),n(`Damage numbers`,`Show the damage you deal`,`numbers`),c9()&&Z(`div`,{children:[Z(`span`,{class:`grow`,children:[Z(`b`,{children:`Install Splash`}),Z(`div`,{class:`small muted`,children:`Full screen, with its own icon`})]}),Z($,{cls:`sm`,kind:`sun`,onClick:()=>void l9(),children:`Install`})]}),Z(`div`,{class:`small muted`,children:[`Splash 0.1.0`,N.offline.value?`, offline preview`:`, ${N.ping.value} ms to server`]})]})]})]})},profile:function(){let[e,t]=fe(null),n=N.self.value,r=N.viewId.value||n.id;me(()=>{R.ask(`profile`,{id:r}).then(e=>e&&t(e))},[r]);let[i,a]=fe(null);if(!e)return Z(`div`,{class:`screen`,children:Z(C9,{title:`Profile`})});let o=e.stats,s=r===n.id,c=(e,t)=>Z(`div`,{class:`stat`,children:[Z(`b`,{children:typeof e==`number`?e.toLocaleString():e}),Z(`span`,{children:t})]});return Z(`div`,{class:`screen`,children:[Z(C9,{title:e.name,children:[Z(`span`,{class:`chip`,style:{paddingLeft:`.7rem`},children:[`#`,e.tag]}),Z(`span`,{class:`chip`,children:[Z(Q,{id:`trophy`,s:1.35}),e.trophies.toLocaleString(),e.best>e.trophies&&Z(`span`,{class:`small muted`,children:[`best `,e.best.toLocaleString()]})]}),s?Z(I,{children:[Z($,{cls:`sm`,kind:`sun`,onClick:()=>{N.modal.value={k:`road`}},children:`Trophy Road`}),Z($,{cls:`sm`,onClick:()=>a(e.name),children:`Rename`})]}):null]}),i!==null&&Z(`form`,{class:`panel row`,onSubmit:async n=>{n.preventDefault(),await R.ask(`rename`,{name:i})!==void 0&&(t({...e,name:N.self.value.name,tag:N.self.value.tag}),a(null))},children:[Z(`input`,{id:`rename`,type:`text`,value:i,maxLength:14,"aria-label":`New name`,onInput:e=>a(e.currentTarget.value)}),Z($,{kind:`green`,children:`Save`}),Z($,{onClick:()=>a(null),children:`Cancel`})]}),Z(`div`,{class:`row grow`,style:{alignItems:`stretch`,minHeight:0},children:[Z(`div`,{style:{width:`27%`,display:`grid`,placeItems:`end center`},children:Z(v9,{w:13.5,h:15.5,anim:!0,k:e.id,draw:(t,n,r,i)=>{t.translate(n*.42,r*.95);let a=Math.min(n/116,r/150);t.scale(a,a),i7(t,{look:e.look,weapon:e.weapon,wrap:e.wrap,t:i})}})}),Z(`div`,{class:`col grow`,children:[Z(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(4,1fr)`,gap:`.45rem`},children:[c(o.wins,`Wins`),c(o.losses,`Losses`),c(o.matches?Math.round(o.wins/o.matches*100)+`%`:`0%`,`Win rate`),c(o.matches,`Matches`),c(o.paint,`m² painted`),c(o.splats,`Splats`),c(o.assists,`Assists`),c(e.items,`Cosmetics`)]}),e.fav&&Z(`p`,{children:[`Favourite weapon: `,Z(`b`,{children:re(e.fav.id).name}),`, mastery `,e.fav.level,`, `,e.fav.splats,` splats`]}),Z(`div`,{class:`panel scroll grow`,children:[Z(`h2`,{children:`Recent matches`}),!e.history.length&&Z(`p`,{class:`muted`,children:`No matches yet.`}),Z(`div`,{class:`list`,children:e.history.map(e=>Z(`div`,{children:[Z(`b`,{style:{width:`3.6rem`,color:e.win>0?`#1f8a4c`:e.win<0?`#c9303c`:``},children:e.win>0?`Win`:e.win<0?`Loss`:`Draw`}),Z(`span`,{class:`grow`,children:[at(e.map)?.name,`, `,e.mode,Z(`div`,{class:`small muted`,children:[v(e.rules)?.name,` with `,re(e.weapon)?.name]})]}),Z(`span`,{class:`small right`,children:[e.paint,` m²`,Z(`br`,{}),e.splats,` splats, `,e.assists,` assists`]})]}))})]})]})]})]})},layout:function(){let[e,t]=fe(`fire`),n=xe.value;return Z(`div`,{class:`screen`,style:{padding:0,animation:`none`},children:[Z(`div`,{style:{position:`absolute`,inset:0,pointerEvents:`auto`,touchAction:`none`},onPointerDown:e=>{let n=Ce(e),r=``,i=1.4;for(let e of Object.keys(w8)){let t=T8(e),a=Math.hypot(n.x-t.x,n.y-t.y)/t.r;a<i&&(i=a,r=e)}if(!r)return;t(r),L.tap();let a=e=>{let t=Ce(e),n=xe.value.ctrl[r],i=Math.max(30,Math.min(P.w-30,t.x)),a=Math.max(30,Math.min(P.h-30,P.h-t.y));de({ctrl:{...xe.value.ctrl,[r]:{...n,x:i<P.w/2?(i-P.sl)/P.u:(i-P.w+P.sr)/P.u,y:a/P.u}}})},o=()=>{removeEventListener(`pointermove`,a),removeEventListener(`pointerup`,o)};addEventListener(`pointermove`,a),addEventListener(`pointerup`,o)},children:Z(v9,{w:P.w/16/P.u,h:P.h/16/P.u,anim:!0,draw:(t,n,r,i)=>g5(t,null,i,e)})}),Z(`div`,{class:`panel row`,style:{position:`absolute`,left:`50%`,top:`.8rem`,transform:`translateX(-50%)`},children:[Z(`b`,{children:`Drag any control. Size`}),Z(`input`,{style:{width:`9rem`},type:`range`,"aria-label":`Control size`,min:`.7`,max:`1.5`,step:`.05`,value:n.ctrl[e].s,onInput:t=>de({ctrl:{...n.ctrl,[e]:{...n.ctrl[e],s:+t.currentTarget.value}}})}),Z($,{cls:`sm`,onClick:()=>de({ctrl:structuredClone(ce)}),children:`Reset`}),Z($,{cls:`sm`,kind:`green`,onClick:e=>x9(`settings`,e),children:`Done`})]})]})},admin:function(){let e=N.self.value.id,t=N.offline.value||!0,[n,r]=fe(null),[i,a]=fe(null),[o,s]=fe(``),[c,l]=fe(``),[u,d]=fe(!1),[f,p]=fe(!1),m=async()=>{try{r(await R.rpc(`admin.info`))}catch{}},h=async e=>{p(!1);let t=await R.ask(`admin.find`,e);t&&a(t)};me(()=>{if(h({id:e}),t)return;m();let n=setInterval(()=>void m(),3e3);return()=>clearInterval(n)},[]);let g=async(t,n,r)=>{if(!i||u)return;d(!0);let o=await R.ask(`admin.give`,{id:i.id,kind:t,n,box:r});d(!1),o&&(a(o.player),ct(`${o.player.id===e?`You`:o.player.name} got ${o.what}`,`good`))},_=({k:e,n:t,children:n})=>Z($,{cls:`sm`,disabled:u,onClick:()=>void g(e,t),children:n});return N.admin.value?Z(`div`,{class:`screen`,children:[Z(C9,{title:`Admin`,children:t&&Z(`span`,{class:`chip`,style:{paddingLeft:`.7rem`},children:`Changes only the save on this device`})}),Z(`div`,{class:`row grow`,style:{alignItems:`stretch`,minHeight:0},children:[!t&&Z(`div`,{class:`panel scroll col`,style:{width:`40%`},children:[Z(`h2`,{children:`Server`}),Z(`div`,{class:`row`,children:[Z(oS,{n:`Online`,v:n?.online??`-`}),Z(oS,{n:`Matches`,v:n?.matches??`-`}),Z(oS,{n:`Searching`,v:n?.queue??`-`})]}),Z(`div`,{class:`row`,children:[Z(`span`,{class:`grow`,children:[Z(`b`,{children:`Pause new matches`}),Z(`div`,{class:`small muted`,children:`Running matches finish. Turns off if the server restarts.`})]}),Z(T9,{label:`Pause new matches`,on:!!n?.paused,set:async e=>{await R.ask(`admin.pause`,{on:e})!==void 0&&m()}})]}),Z(`form`,{class:`row`,onSubmit:async e=>{e.preventDefault();let t=await R.ask(`admin.say`,{text:c});t!==void 0&&(l(``),ct(`Sent to ${t} player${t===1?``:`s`}`,`good`))},children:[Z(`input`,{type:`text`,placeholder:`Message to everyone`,"aria-label":`Message to everyone`,maxLength:120,value:c,autocomplete:`off`,onInput:e=>l(e.currentTarget.value)}),Z($,{kind:`sun`,disabled:!c.trim(),children:`Send`})]}),Z(`h2`,{children:`Online now`}),Z(`div`,{class:`list`,children:n?.players.map(e=>Z(`div`,{children:[Z(`i`,{class:`dot `+e.status}),Z(`button`,{class:`grow`,style:{textAlign:`left`},onClick:()=>void h({id:e.id}),children:[Z(`b`,{children:[e.name,`#`,e.tag]}),Z(`div`,{class:`small muted`,children:[e.trophies.toLocaleString(),` trophies, `,aS[e.status].toLowerCase()]})]})]},e.id))})]}),Z(`div`,{class:`panel scroll col grow`,style:{flexBasis:0},children:[!t&&Z(`form`,{class:`row`,onSubmit:e=>{e.preventDefault(),h({tag:o})},children:[Z(`input`,{type:`text`,placeholder:`Name#1234`,"aria-label":`Find a player`,value:o,autocomplete:`off`,onInput:e=>s(e.currentTarget.value)}),Z($,{kind:`lagoon`,children:`Find`}),Z($,{onClick:()=>void h({id:e}),children:`Me`})]}),i&&Z(I,{children:[Z(`div`,{class:`row`,children:[Z(`div`,{class:`grow`,children:[Z(`h2`,{children:[i.name,`#`,i.tag,i.id===e?` (you)`:``]}),Z(`p`,{class:`small muted`,children:[i.trophies.toLocaleString(),` trophies, `,i.banned?`banned`:aS[i.status].toLowerCase(),`. `,i.matches,` matches, `,i.wins,` wins. `,i.weapons,` weapons, `,i.items,` cosmetics, `,i.boxes,` boxes.`]})]}),!t&&i.id!==e&&!i.admin&&(i.banned?Z($,{cls:`sm`,kind:`green`,onClick:async()=>{let e=await R.ask(`admin.ban`,{id:i.id,on:!1});e&&(a(e),ct(`${e.name} can play again`,`good`))},children:`Unban`}):Z($,{cls:`sm`,kind:`coral`,onClick:async()=>{if(!f)return p(!0);p(!1);let e=await R.ask(`admin.ban`,{id:i.id,on:!0});e&&(a(e),ct(`${e.name} is banned`,`good`),m())},children:f?`Tap again to ban`:`Ban`}))]}),Z(`div`,{class:`row wrap`,children:[Z(`span`,{class:`chip`,children:[Z(Q,{id:`drips`,s:1.3}),i.drips.toLocaleString()]}),Z(_,{k:`drips`,n:1e3,children:`+1,000`}),Z(_,{k:`drips`,n:1e4,children:`+10,000`})]}),Z(`div`,{class:`row wrap`,children:[Z(`span`,{class:`chip`,children:[Z(Q,{id:`prisms`,s:1.3}),i.prisms.toLocaleString()]}),Z(_,{k:`prisms`,n:500,children:`+500`}),Z(_,{k:`prisms`,n:5e3,children:`+5,000`})]}),Z(`div`,{class:`row wrap`,children:[Z(`span`,{class:`chip`,children:[Z(Q,{id:`pigment`,s:1.3}),i.pigment.toLocaleString()]}),Z(_,{k:`pigment`,n:500,children:`+500`}),Z(_,{k:`pigment`,n:5e3,children:`+5,000`})]}),Z(`h3`,{children:`Give a box`}),Z(`div`,{class:`row wrap`,children:ft.map(e=>Z(`button`,{class:`btn sm`,disabled:u,"aria-label":`Give ${e.name}`,onClick:()=>void g(`box`,1,e.id),children:[Z(eS,{r:{k:`box`,id:e.id,n:1},w:1.9,h:1.9}),e.name]},e.id))}),Z(`h3`,{children:`Progress`}),Z(`div`,{class:`row wrap`,children:[Z(_,{k:`trophies`,n:100,children:`+100 trophies`}),Z(_,{k:`trophies`,n:1e3,children:`+1,000 trophies`}),Z(_,{k:`weapons`,children:`All weapons`}),Z(_,{k:`cosmetics`,children:`All cosmetics`}),Z($,{cls:`sm`,disabled:u||i.premium,onClick:()=>void g(`pass`),children:i.premium?`Has Premium pass`:`Premium pass`})]})]})]})]})]}):Z(`div`,{class:`screen`,children:[Z(C9,{title:`Admin`}),Z(`div`,{class:`panel`,children:`Only admins can use this page.`})]})}},bC=[[`gun`,`Paint the floor`,`Most floor in your colour at the horn wins. Splatting rivals helps, but paint is the score.`],[`skim`,`Let go of fire to surf`,`You glide fast through your own paint and refill your tank. Rival paint slows you down.`],[`crown`,`Save your Ultimate`,`It charges as you paint and fight. The last 30 seconds charge faster.`]];function xC(){let[e,t]=fe(N.self.value.name),[n,r]=fe(0),i=()=>{N.fresh.value=!1};return n?Z(iS,{lock:!0,children:Z(`div`,{class:`modal col`,style:{width:`31rem`},children:[Z(`h2`,{children:`How to play`}),bC.map(([e,t,n])=>Z(`div`,{class:`row`,style:{gap:`.8rem`},children:[Z(Q,{id:e,s:2.5}),Z(`div`,{class:`grow`,children:[Z(`h3`,{children:t}),Z(`p`,{children:n})]})]})),Z(`div`,{class:`row`,style:{marginTop:`.3rem`},children:[Z($,{kind:`sun`,onClick:()=>{i(),R.ask(`practice`)},children:`Try it on the Paint Range`}),Z($,{onClick:i,children:`Got it`})]})]})}):Z(iS,{lock:!0,children:Z(`form`,{class:`modal col`,style:{width:`25rem`},onSubmit:async t=>{t.preventDefault(),F(),(e===N.self.value.name||await R.ask(`rename`,{name:e})!==void 0)&&(r(1),L.reveal(2),pe(`lobby`,!0))},children:[Z(`h2`,{children:`Welcome to Huewater`}),Z(`p`,{children:`The tide washed all the colour out of town. You and your friends are here to put it back, loudly.`}),Z(`label`,{class:`small`,for:`name`,children:`What should we call you?`}),Z(`input`,{id:`name`,type:`text`,value:e,maxLength:14,autocomplete:`off`,onInput:e=>t(e.currentTarget.value)}),Z($,{kind:`sun`,children:`Jump in`})]})})}function SC(){let e=N.match.value,t=N.self.value;return Z(iS,{lock:!0,children:Z(`div`,{class:`modal col center`,style:{width:`24rem`},children:[Z(`h2`,{children:e.practice?`Paint Range`:`The match is still running`}),Z(`div`,{class:`row`,style:{justifyContent:`center`},children:t.look.emotes.map(e=>Z($,{cls:`sm`,onClick:()=>{N.paused.value=!1,R.ask(`emote`,{id:e})},children:ie(e).name}))}),!e.practice&&!e.custom&&Z(`p`,{class:`small`,children:`Leaving counts as a loss, costs trophies and gives no rewards.`}),Z($,{kind:`sun`,onClick:()=>{N.paused.value=!1},children:`Keep playing`}),Z($,{kind:`coral`,snd:`back`,onClick:async()=>{N.paused.value=!1,await R.ask(`match.leave`)===void 0&&N.status.value!==`online`||e.practice||t9(`#23a6bd`,_C)},children:e.practice?`Finish practice`:`Leave match`})]})})}var CC=performance.now(),wC=0;function TC(e){requestAnimationFrame(TC);let t=Math.min(.1,(e-CC)/1e3);CC=e,R.heartbeat(),e-wC>1e3&&(wC=e,N.clock.value=Date.now()),function(e){let t=performance.now()+7;for(let e of h9)if(h9.delete(e),e(),performance.now()>t)return;if(!(e-_9<40)){_9=e;for(let e of m9)e()}}(e),mC?mC.frame(t):dC.frame(Math.min(t,.05)),function(e,t){o3+=(e*1e3-o3)*.06,(s3+=e)<1.2||document.hidden||a3.lock||(o3>(t?21:26)&&i3>.5?(l3&&(c3=i3-.1),a3.k=i3-.1,l3=!1,s3=0):o3<17.5&&i3<c3&&s3>6&&(a3.k=Math.min(c3,i3+.1),l3=!0,s3=0))}(t,!!mC),function(e,t){if(!e9){e.style.display!==`none`&&(e.style.display=`none`);return}e.style.display=`block`,he(e,.6);let n=e.getContext(`2d`),{w:r,h:i}=P,a=e9;n.setTransform(P.dpr*.6,0,0,P.dpr*.6,0,0),n.clearRect(0,0,r,i),a.t+=t/a.d;let o=Math.hypot(r,i)*1.25;if(a.t<.42){let e=o*St.inOut(a.t/.42);nn(n,a.x,a.y,e+4,5,a.t*4,11),n.fillStyle=a.c,n.fill();for(let t=0;t<8;t++){let r=t/8*yt+.3;nn(n,a.x+Math.cos(r)*e*1.35,a.y+Math.sin(r)*e*1.35,e*.1,t,0,6),n.fill()}}else{if(a.mid){let e=a.mid;a.mid=null,n.fillStyle=a.c,n.fillRect(0,0,r,i),a.t=.42,e();return}let e=St.inOut(bt((a.t-.42)/.58));n.fillStyle=a.c,n.beginPath(),n.moveTo(0,i*1.4),n.lineTo(0,0);for(let t=0;t<=10;t++){let a=t/10*r,o=e*i*1.35*(1+V(t,4)*.35)-4;(t+1)/10*r,n.bezierCurveTo(a,o,a,o,a+r*.05,o+(V(t,8)-.5)*i*.22*e)}n.lineTo(r,e*i*1.4),n.lineTo(r,i*1.4),n.closePath(),n.fill()}a.t>=1&&(e9=null)}(uC,Math.min(t,.05))}et(),n(),addEventListener(`resize`,et),function(){let e=document.getElementById(`ui`),t=document.createElement(`div`);t.className=`press`,t.setAttribute(`aria-hidden`,`true`),e.after(t),addEventListener(`pointerdown`,e=>{let n=e.target?.closest?.(`button`);if(!n||n.disabled||e.button>0)return;Se(12),aC.matches||function(e,n){let r=P.u,i=(r,i,a,o=``)=>{let s=document.createElement(`i`);s.className=o,Object.assign(s.style,{left:e.x-r/2+`px`,top:e.y-r/2+`px`,width:r+`px`,height:r+`px`,background:n}),s.style.setProperty(`--c`,n),t.append(s),s.animate(i,{duration:a,easing:`cubic-bezier(.15,.7,.3,1)`,fill:`forwards`}).finished.finally(()=>s.remove())};i(96*r,[{transform:`scale(.2)`,opacity:1},{opacity:1,offset:.45},{transform:`scale(1)`,opacity:0}],560,`ring`);for(let e=0;e<12;e++){let t=e/12*6.283+Math.random()*.5,n=(38+Math.random()*34)*r;i((11+Math.random()*11)*r,[{transform:`translate(0,0) scale(1.1)`,opacity:1},{opacity:1,offset:.75},{transform:`translate(${Math.cos(t)*n}px,${Math.sin(t)*n}px) scale(.45)`,opacity:0}],560+Math.random()*180)}}(Ce(e),iC[oC++%iC.length]);let r=n.animate([{scale:`1`},{scale:`.93`}],{duration:60,fill:`forwards`});n.classList.add(`held`);let i=()=>{removeEventListener(`pointerup`,i,!0),removeEventListener(`pointercancel`,i,!0),setTimeout(()=>{r.cancel(),n.classList.remove(`held`),aC.matches||n.animate([{scale:`.9`},{scale:`1.1`,offset:.35},{scale:`.97`,offset:.65},{scale:`1`}],{duration:380,easing:`ease-out`})},50)};addEventListener(`pointerup`,i,!0),addEventListener(`pointercancel`,i,!0)},!0)}(),screen.orientation?.addEventListener?.(`change`,()=>setTimeout(et,60));for(let e of[`pointerdown`,`keydown`])addEventListener(e,F);document.addEventListener(`gesturestart`,e=>e.preventDefault()),async function(){if(!_t.isNativePlatform())return;let[{StatusBar:e},{ScreenOrientation:t},{Haptics:n,ImpactStyle:r},{App:i}]=await Promise.all([vt(()=>import(`./esm-BFPVozT6.js`),__vite__mapDeps([5,1]),import.meta.url),vt(()=>import(`./esm-DozcDWYJ.js`),__vite__mapDeps([6,1,7]),import.meta.url),vt(()=>import(`./esm-Cdq0WCB5.js`),__vite__mapDeps([8,1,9,7]),import.meta.url),vt(()=>import(`./esm-APl18mJN.js`),__vite__mapDeps([10,1,7]),import.meta.url)]);e.hide().catch(()=>{}),t.lock({orientation:`landscape`}).catch(()=>{}),navigator.vibrate=(e=>(rt.haptics&&n.impact({style:e>50?r.Heavy:e>20?r.Medium:r.Light}),!0)),i.addListener(`backButton`,()=>{N.modal.value?N.modal.value=null:N.inGame.value?N.paused.value=!N.paused.value:N.screen.value===`lobby`?i.minimizeApp():N.screen.value=`lobby`})}(),t(Z(function(){let e=N.status.value;if(e===`fatal`)return Z(`div`,{class:`boot solid`,children:[Z(`h1`,{children:N.fatal.value===`elsewhere`?`Playing somewhere else`:N.fatal.value===`banned`?`Account banned`:`Time for an update`}),Z(`p`,{children:N.fatal.value===`elsewhere`?`This account just opened Splash on another device or tab.`:N.fatal.value===`banned`?`An admin has blocked this account from playing.`:`A newer version of Splash is out. Reload to get it.`}),Z($,{kind:`sun`,onClick:()=>location.reload(),children:`Reload`})]});if(!fC)return Z(`div`,{class:`boot solid`,children:[Z(`h1`,{children:`Splash needs 3D graphics`}),Z(`p`,{children:`This browser cannot show WebGL 2. Update it, turn on hardware acceleration, or open Splash in Chrome, Safari or Firefox.`}),Z($,{kind:`sun`,onClick:()=>location.reload(),children:`Try again`})]});if(!N.self.value&&N.down.value)return Z(tC,{});if(!N.self.value)return Z(`div`,{class:`boot`,children:[Z(`h1`,{style:{fontSize:`4.4rem`},children:`Splash`}),Z(`p`,{children:e===`boot`?`Mixing the paint…`:``})]});let t=yC[N.screen.value];return N.clock.value,Z(I,{children:[!N.inGame.value&&!gC.value&&!N.result.value&&Z(t,{},N.screen.value),gC.value&&Z(`div`,{style:{position:`absolute`,top:`.8rem`,left:0,right:0,textAlign:`center`},children:[Z(`h1`,{children:at(gC.value.map).name}),Z(`p`,{class:`white`,style:{marginTop:`.4rem`},children:at(gC.value.map).blurb})]}),N.result.value&&hC&&Z(nC,{mini:hC,onStage:()=>{dC.mode=`results`,dC.res&&(dC.res.at=dC.t)},leave:e=>{t9(`#23a6bd`,()=>{_C(),N.screen.value=`lobby`,e&&!N.offline.value?R.ask(`party.start`):function(){try{if(u9||!c9()||localStorage.getItem(`splash.install`))return;localStorage.setItem(`splash.install`,`1`)}catch{return}u9=!0,ct(`Play Splash full screen from your home screen`,`info`,{label:`Install`,run:()=>void l9()})}()})}}),N.inGame.value&&!N.paused.value&&Z(`button`,{class:`btn round`,"aria-label":`Menu`,style:{position:`absolute`,left:`calc(.6rem + var(--pl))`,top:`.6rem`,width:`2.2rem`,height:`2.2rem`},onClick:()=>{N.paused.value=!0,L.tap()},children:Z(Q,{id:`menu`,s:1.5})}),N.inGame.value&&N.paused.value&&Z(SC,{}),Z(sS,{}),Z(bS,{}),N.fresh.value&&Z(xC,{}),e===`lost`&&Z(`div`,{class:`toasts`,style:{top:`45%`},children:Z(`div`,{class:`toast bad`,children:`Connection lost. Reconnecting…`})}),Z(`div`,{class:`toasts`,children:N.toasts.value.map(e=>Z(`div`,{class:`toast `+e.tone,children:[e.text,e.act&&Z($,{cls:`sm`,kind:`sun`,onClick:()=>{e.act.run(),it(e.id)},children:e.act.label}),e.act&&Z(`button`,{"aria-label":`Dismiss`,onClick:()=>it(e.id),children:Z(Q,{id:`close`,s:1})})]},e.id))})]})},{}),sC(`ui`)),Promise.all([pC,document.fonts.load(`20px 'Bagel Fat One'`,`A`),document.fonts.load(`800 20px 'Baloo 2 Variable'`,`A`),document.fonts.load(`700 20px 'Onest Variable'`,`A`)]).catch(()=>{}).finally(()=>{R.connect(),requestAnimationFrame(TC)}),new URLSearchParams(location.search).has(`debug`)&&(window.__splash={S:N,net:R,scene:dC,load:a3,gl:n3,get game(){return mC}});