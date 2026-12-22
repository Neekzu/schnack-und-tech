function e(e){let t=[];for(let n=8,r=0;r<e;n*=2)t.push(r=Math.min(e,r+n));return t}function t(t,n,r,i){let a=t.huerden.find(e=>e.id===r),o=e(i),s=a.folge.map(e=>{let r=t.bausteine[e],a=r[n];return e===`ausrollen`?o.length===1?{id:e,titel:`Ein Dienstag für alle`,text:`Bei ${i} Leuten braucht es keine Wellen, nur einen Tisch und Zeit für Fragen. ${a}`}:{id:e,titel:`Dienstags, in ${o.length} Wellen`,text:`Los geht es mit 8 Leuten, nach ${o.length} Dienstagen sind alle ${i.toLocaleString(`de-DE`)} dabei. ${a}`}:{id:e,titel:r.titel,text:a}});return{kern:a.kern,schritte:s,wellen:o}}function n(e,n,r,i){let a=e.tools.find(e=>e.id===n),o=e.huerden.find(e=>e.id===r),s=t(e,n,r,i);return`Moin Christian,

${r===`ungenutzt`?a.da:a.neu}. Betroffen sind rund ${i.toLocaleString(`de-DE`)} Leute. ${o.mail}

Der Schnellcheck schlägt diese Reihenfolge vor:
${s.schritte.map((e,t)=>`${t+1}. ${e.titel}`).join(`
`)}

Passt das für uns, und was würden Sie anders machen? Ein Termin für rund 30 Minuten wäre gut, gern an einem Dienstag.

Viele Grüße`}var r=(e,t,n)=>`mailto:${e}?subject=${encodeURIComponent(t)}&body=${encodeURIComponent(n.replace(/\n/g,`\r
`))}`;async function i(e){try{return await navigator.clipboard.writeText(e.textContent),!0}catch{return getSelection().selectAllChildren(e),document.execCommand(`copy`)}}export{t as i,i as n,r,n as t};