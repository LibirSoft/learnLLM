import"./disclose-version.DJNOPbjE.js";import{$ as e,H as t,I as n,J as r,N as i,O as a,R as o,T as s,U as c,V as l,X as u,Z as d,_t as f,a as p,at as m,d as h,dt as g,it as _,lt as v,ot as y,q as b,st as x,ut as ee,v as S,w as C,y as te,z as w}from"./client.W9n5IRYU.js";import{r as ne}from"./motion.BVJI_YOe.js";import{t as re}from"./sheetReset.CK61F6gT.js";var T=[`Model`,`Host · client`,`Server`],ie={mcp:`MCP · JSON-RPC`,api:`model API’si`,ui:`arayüz`},E=[{from:1,to:2,label:`tools/list`,kind:`mcp`,caption:`Client, server’a hangi tool’ları sunduğunu sorar. Her istek, protokol sürümünü ve client’ın yeteneklerini _meta içinde taşır.`,body:`{ "jsonrpc": "2.0", "id": 1,
  "method": "tools/list",
  "params": {
    "_meta": {
      "io.modelcontextprotocol/protocolVersion":
        "2026-07-28",
      "io.modelcontextprotocol/clientCapabilities":
        {} } } }`},{from:2,to:1,label:`tool listesi`,kind:`mcp`,caption:`Server her tool’u adı, açıklaması ve JSON Schema biçimindeki girdi şemasıyla tanımlar.`,body:`{ "jsonrpc": "2.0", "id": 1,
  "result": { "resultType": "complete",
    "tools": [{
      "name": "search_issues",
      "description": "Depodaki issue’ları arar.",
      "inputSchema": { "type": "object",
        "properties": {
          "repo": { "type": "string" },
          "state": { "enum": ["open", "closed"] } },
        "required": ["repo"] } }],
    "ttlMs": 300000, "cacheScope": "private" } }`},{from:1,to:1,label:`kullanıcı yazar`,kind:`ui`,caption:`Kullanıcı host’un arayüzüne yazar. Server bu mesajı hiç görmez.`,body:`ornek/uygulama’daki açık hataları özetle.`},{from:1,to:0,label:`tool’lar + mesaj`,kind:`api`,caption:`Host, tool tanımını model API’sinin biçimine çevirir; inputSchema burada input_schema olur.`,body:`{ "model": "…",
  "tools": [{
    "name": "search_issues",
    "description": "Depodaki issue’ları arar.",
    "input_schema": { …tools/list’teki şema… } }],
  "messages": [{
    "role": "user",
    "content":
      "ornek/uygulama’daki açık hataları özetle." }] }`},{from:0,to:1,label:`tool_use`,kind:`api`,caption:`Model tool’u çağırmaya karar verir ve argümanları şemaya uygun yazar. Ağa model değil, host çıkar.`,body:`{ "role": "assistant",
  "stop_reason": "tool_use",
  "content": [{
    "type": "tool_use",
    "id": "toolu_01",
    "name": "search_issues",
    "input": { "repo": "ornek/uygulama",
               "state": "open" } }] }`},{from:1,to:2,label:`tools/call`,kind:`mcp`,caption:`Client, modelin yazdığı argümanları tools/call isteğine koyar ve server’a gönderir.`,body:`{ "jsonrpc": "2.0", "id": 2,
  "method": "tools/call",
  "params": {
    "name": "search_issues",
    "arguments": { "repo": "ornek/uygulama",
                   "state": "open" },
    "_meta": {
      "io.modelcontextprotocol/protocolVersion":
        "2026-07-28",
      "io.modelcontextprotocol/clientCapabilities":
        {} } } }`},{from:2,to:1,label:`sonuç`,kind:`mcp`,caption:`Server işi yapar ve sonucu metin olarak döndürür. Hata olsaydı da isError: true ile bir sonuç dönerdi.`,body:`{ "jsonrpc": "2.0", "id": 2,
  "result": {
    "resultType": "complete",
    "content": [{
      "type": "text",
      "text": "#41 giriş çöküyor\\n#44 tarih yanlış" }],
    "isError": false } }`},{from:1,to:0,label:`tool_result`,kind:`api`,caption:`Host sonucu context’in sonuna ekler ve modeli yeniden çağırır; model bu sonucu düz metin olarak okur.`,body:`{ "role": "user",
  "content": [{
    "type": "tool_result",
    "tool_use_id": "toolu_01",
    "content": "#41 giriş çöküyor\\n#44 tarih yanlış" }] }`},{from:0,to:1,label:`cevap`,kind:`api`,caption:`Model cevabı yazar ve host bunu kullanıcıya gösterir. Model bu turda MCP’den hiç haberdar olmadı.`,body:`{ "role": "assistant",
  "stop_reason": "end_turn",
  "content": [{
    "type": "text",
    "text":
      "İki açık hata: #41 giriş çöküyor, #44 tarih yanlış." }] }`}],ae=w(`<text class="lane-name svelte-n3c9a4" y="14" text-anchor="middle"> </text><line class="lane svelte-n3c9a4" y1="46"></line>`,1),D=w(`<rect width="148" height="20" rx="10" class="svelte-n3c9a4"></rect><text text-anchor="middle" dominant-baseline="central" class="svelte-n3c9a4"> </text>`,1),oe=w(`<line class="svelte-n3c9a4"></line><polygon class="svelte-n3c9a4"></polygon><text class="tag svelte-n3c9a4" text-anchor="middle" dominant-baseline="central"> </text>`,1),se=w(`<g><!></g>`),ce=o(`<span class="data route svelte-n3c9a4"> </span> `,1),le=o(`<div class="trace svelte-n3c9a4"><div class="diagram"><svg role="img" class="svelte-n3c9a4"><text class="band svelte-n3c9a4" y="36" text-anchor="middle">model API’si</text><text class="band svelte-n3c9a4" y="36" text-anchor="middle">MCP</text><!><!></svg></div> <div class="panel svelte-n3c9a4"><div class="bar svelte-n3c9a4"><span> </span> <span class="data soft count svelte-n3c9a4"> </span> <div class="controls svelte-n3c9a4"><button type="button" class="button quiet svelte-n3c9a4">Geri</button> <button type="button" class="button quiet svelte-n3c9a4">İleri</button> <button type="button" class="button svelte-n3c9a4"> </button></div></div> <pre> </pre> <p class="note ui svelte-n3c9a4" aria-live="polite"><!></p></div></div>`);function O(t,o){g(o,!0);let w=58+(E.length-1)*22+16,O=x(0),k=x(-1),A=x(!1),j,M=v(()=>Math.max(340,e(O)>0?e(O):420)),N=v(()=>[54,e(M)/2,e(M)-54]),P=v(()=>e(k)>=0?E[e(k)]:void 0);function ue(t){let n=E[t],r=58+t*22,i=n.to>n.from?1:-1,a=e(N)[n.from]+i*5,o=e(N)[n.to]-i*5,s=`${o},${r} ${o-i*8},${r-4.5} ${o-i*8},${r+4.5}`;return{y:r,x1:a,x2:o-i*6,head:s,mid:(e(N)[n.from]+e(N)[n.to])/2}}function F(){j?.(),y(A,!1)}function de(){F(),y(k,Math.min(E.length-1,e(k)+1),!0)}function fe(){F(),y(k,Math.max(-1,e(k)-1),!0)}function pe(){F(),y(k,-1),y(A,!0),j=ne(E.length,1500,()=>{y(k,e(k)+1)},()=>{y(A,!1)})}function me(){F(),y(k,-1)}m(()=>()=>j?.());var I=le(),L=b(I),R=b(L),z=b(R),B=d(z),V=d(B);C(V,18,()=>T,e=>e,(t,a,o)=>{var s=ae(),c=r(s),l=u(c,!0),f=d(c);_(()=>{h(c,`x`,e(N)[e(o)]),i(l,a),h(f,`x1`,e(N)[e(o)]),h(f,`x2`,e(N)[e(o)]),h(f,`y2`,w-4)}),n(t,s)});var he=d(V);C(he,17,()=>E,s,(t,o,s)=>{let c=v(()=>ue(s));var l=se();let p;var m=b(l),g=t=>{var a=D(),s=r(a),l=d(s),f=u(l,!0);_(()=>{h(s,`x`,e(N)[1]-74),h(s,`y`,e(c).y-10),h(l,`x`,e(N)[1]),h(l,`y`,e(c).y),i(f,e(o).label)}),n(t,a)},y=t=>{var a=oe(),s=r(a),l=d(s),f=d(l),p=u(f,!0);_(()=>{h(s,`x1`,e(c).x1),h(s,`y1`,e(c).y),h(s,`x2`,e(c).x2),h(s,`y2`,e(c).y),h(l,`points`,e(c).head),h(f,`x`,e(c).mid),h(f,`y`,e(c).y),i(p,e(o).label)}),n(t,a)};a(m,t=>{e(o).from===e(o).to?t(g):t(y,-1)}),f(l),_(()=>p=S(l,0,`msg kind-${e(o).kind??``}`,`svelte-n3c9a4`,p,{seen:s<e(k),now:s===e(k)})),n(t,l)}),f(R),f(L);var H=d(L,2),U=b(H),W=b(U),ge=u(W,!0),G=d(W,2),_e=u(G),K=d(G,2),q=b(K),J=d(q,2),Y=d(J,2),X=u(Y,!0);f(K),f(U);var Z=d(U,2);let Q;var ve=u(Z,!0),$=d(Z,2),ye=b($),be=t=>{var a=ce(),o=r(a),s=u(o),c=d(o);_(()=>{i(s,`${T[e(P).from]??``} → ${T[e(P).to]??``}`),i(c,` ${e(P).caption??``}`)}),n(t,a)},xe=e=>{var t=l(`Sol yarıda host ile model, sağ yarıda host ile server konuşur.`);n(e,t)};a(ye,t=>{e(P)?t(be):t(xe,-1)}),f($),f(H),f(I),te(I,(e,t)=>re?.(e,t),()=>me),_(()=>{h(R,`viewBox`,`0 0 ${e(M)??``} ${w}`),h(R,`aria-label`,e(P)?`Model, host ve server arasındaki mesajların sequence diagram’ı; ${e(k)+1}. adım: ${e(P).label}.`:`Model, host ve server arasındaki mesajların sequence diagram’ı; henüz bir mesaj gösterilmiyor.`),h(z,`x`,(e(N)[0]+e(N)[1])/2),h(B,`x`,(e(N)[1]+e(N)[2])/2),S(W,1,`badge ui kind-${e(P)?.kind??`none`??``}`,`svelte-n3c9a4`),i(ge,e(P)?ie[e(P).kind]:`başlamadı`),i(_e,`${e(k)+1}/${E.length??``}`),q.disabled=e(k)<0,J.disabled=e(k)>=E.length-1,i(X,e(A)?`Oynuyor…`:`Oynat`),Q=S(Z,1,`data message svelte-n3c9a4`,null,Q,{plain:e(P)?.kind===`ui`}),i(ve,e(P)?e(P).body:`“İleri”ye bastığında host açılır ve
server’a hangi tool’ları sunduğunu sorar.`)}),p(L,`clientWidth`,e=>y(O,e)),c(`click`,q,fe),c(`click`,J,de),c(`click`,Y,pe),n(t,I),ee()}t([`click`]);export{O as default};