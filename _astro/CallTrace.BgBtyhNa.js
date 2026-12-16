import"./disclose-version.Dw8aS1yR.js";import{E as e,H as t,I as n,K as r,P as i,Q as a,R as o,T as s,U as c,V as l,X as u,Y as d,a as f,at as p,ct as m,d as h,gt as g,it as _,k as v,lt as ee,ot as y,q as b,rt as x,ut as te,v as S,y as ne,z as C}from"./client.CC2bdCX8.js";import{r as re}from"./motion.BVJI_YOe.js";import{t as ie}from"./sheetReset.CK61F6gT.js";var w=[`Model`,`Host · client`,`Server`],T={mcp:`MCP · JSON-RPC`,api:`model API’si`,ui:`arayüz`},E=[{from:1,to:2,label:`tools/list`,kind:`mcp`,caption:`Client, server’a hangi tool’ları sunduğunu sorar. Her istek, protokol sürümünü ve client’ın yeteneklerini _meta içinde taşır.`,body:`{ "jsonrpc": "2.0", "id": 1,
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
      "İki açık hata: #41 giriş çöküyor, #44 tarih yanlış." }] }`}],ae=C(`<text class="lane-name svelte-n3c9a4" y="14" text-anchor="middle"> </text><line class="lane svelte-n3c9a4" y1="46"></line>`,1),oe=C(`<rect width="148" height="20" rx="10" class="svelte-n3c9a4"></rect><text text-anchor="middle" dominant-baseline="central" class="svelte-n3c9a4"> </text>`,1),se=C(`<line class="svelte-n3c9a4"></line><polygon class="svelte-n3c9a4"></polygon><text class="tag svelte-n3c9a4" text-anchor="middle" dominant-baseline="central"> </text>`,1),ce=C(`<g><!></g>`),le=o(`<span class="data route svelte-n3c9a4"> </span> `,1),D=o(`<div class="trace svelte-n3c9a4"><div class="diagram"><svg role="img" class="svelte-n3c9a4"><text class="band svelte-n3c9a4" y="36" text-anchor="middle">model API’si</text><text class="band svelte-n3c9a4" y="36" text-anchor="middle">MCP</text><!><!></svg></div> <div class="panel svelte-n3c9a4"><div class="bar svelte-n3c9a4"><span> </span> <span class="data soft count svelte-n3c9a4"> </span> <div class="controls svelte-n3c9a4"><button type="button" class="button quiet svelte-n3c9a4">Geri</button> <button type="button" class="button quiet svelte-n3c9a4">İleri</button> <button type="button" class="button svelte-n3c9a4"> </button></div></div> <pre> </pre> <p class="note ui svelte-n3c9a4" aria-live="polite"><!></p></div></div>`);function O(t,o){te(o,!0);let C=58+(E.length-1)*22+16,O=y(0),k=y(-1),A=y(!1),j,M=m(()=>Math.max(340,a(O)>0?a(O):420)),N=m(()=>[54,a(M)/2,a(M)-54]),P=m(()=>a(k)>=0?E[a(k)]:void 0);function ue(e){let t=E[e],n=58+e*22,r=t.to>t.from?1:-1,i=a(N)[t.from]+r*5,o=a(N)[t.to]-r*5,s=`${o},${n} ${o-r*8},${n-4.5} ${o-r*8},${n+4.5}`;return{y:n,x1:i,x2:o-r*6,head:s,mid:(a(N)[t.from]+a(N)[t.to])/2}}function F(){j?.(),p(A,!1)}function de(){F(),p(k,Math.min(E.length-1,a(k)+1),!0)}function fe(){F(),p(k,Math.max(-1,a(k)-1),!0)}function pe(){F(),p(k,-1),p(A,!0),j=re(E.length,1500,()=>{p(k,a(k)+1)},()=>{p(A,!1)})}function I(){F(),p(k,-1)}_(()=>()=>j?.());var L=D(),R=r(L),z=r(R),B=r(z),V=u(B),H=u(V);s(H,18,()=>w,e=>e,(e,t,r)=>{var o=ae(),s=b(o),c=d(s,!0),l=u(s);x(()=>{h(s,`x`,a(N)[a(r)]),i(c,t),h(l,`x1`,a(N)[a(r)]),h(l,`x2`,a(N)[a(r)]),h(l,`y2`,C-4)}),n(e,o)});var me=u(H);s(me,17,()=>E,e,(e,t,o)=>{let s=m(()=>ue(o));var c=ce();let l;var f=r(c),p=e=>{var r=oe(),o=b(r),c=u(o),l=d(c,!0);x(()=>{h(o,`x`,a(N)[1]-74),h(o,`y`,a(s).y-10),h(c,`x`,a(N)[1]),h(c,`y`,a(s).y),i(l,a(t).label)}),n(e,r)},_=e=>{var r=se(),o=b(r),c=u(o),l=u(c),f=d(l,!0);x(()=>{h(o,`x1`,a(s).x1),h(o,`y1`,a(s).y),h(o,`x2`,a(s).x2),h(o,`y2`,a(s).y),h(c,`points`,a(s).head),h(l,`x`,a(s).mid),h(l,`y`,a(s).y),i(f,a(t).label)}),n(e,r)};v(f,e=>{a(t).from===a(t).to?e(p):e(_,-1)}),g(c),x(()=>l=S(c,0,`msg kind-${a(t).kind??``}`,`svelte-n3c9a4`,l,{seen:o<a(k),now:o===a(k)})),n(e,c)}),g(z),g(R);var U=u(R,2),W=r(U),G=r(W),he=d(G,!0),K=u(G,2),ge=d(K),q=u(K,2),J=r(q),Y=u(J,2),X=u(Y,2),_e=d(X,!0);g(q),g(W);var Z=u(W,2);let Q;var ve=d(Z,!0),$=u(Z,2),ye=r($),be=e=>{var t=le(),r=b(t),o=d(r),s=u(r);x(()=>{i(o,`${w[a(P).from]??``} → ${w[a(P).to]??``}`),i(s,` ${a(P).caption??``}`)}),n(e,t)},xe=e=>{var t=l(`Sol yarıda host ile model, sağ yarıda host ile server konuşur.`);n(e,t)};v(ye,e=>{a(P)?e(be):e(xe,-1)}),g($),g(U),g(L),ne(L,(e,t)=>ie?.(e,t),()=>I),x(()=>{h(z,`viewBox`,`0 0 ${a(M)??``} ${C}`),h(z,`aria-label`,a(P)?`Model, host ve server arasındaki mesajların sequence diagram’ı; ${a(k)+1}. adım: ${a(P).label}.`:`Model, host ve server arasındaki mesajların sequence diagram’ı; henüz bir mesaj gösterilmiyor.`),h(B,`x`,(a(N)[0]+a(N)[1])/2),h(V,`x`,(a(N)[1]+a(N)[2])/2),S(G,1,`badge ui kind-${a(P)?.kind??`none`??``}`,`svelte-n3c9a4`),i(he,a(P)?T[a(P).kind]:`başlamadı`),i(ge,`${a(k)+1}/${E.length??``}`),J.disabled=a(k)<0,Y.disabled=a(k)>=E.length-1,i(_e,a(A)?`Oynuyor…`:`Oynat`),Q=S(Z,1,`data message svelte-n3c9a4`,null,Q,{plain:a(P)?.kind===`ui`}),i(ve,a(P)?a(P).body:`“İleri”ye bastığında host açılır ve
server’a hangi tool’ları sunduğunu sorar.`)}),f(R,`clientWidth`,e=>p(O,e)),c(`click`,J,fe),c(`click`,Y,de),c(`click`,X,pe),n(t,L),ee()}t([`click`]);export{O as default};