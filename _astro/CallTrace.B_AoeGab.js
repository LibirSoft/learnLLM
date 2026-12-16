import"./disclose-version.BxH7uL12.js";import{B as e,E as t,H as n,J as r,L as i,P as a,Q as o,T as s,U as c,W as l,Y as u,Z as d,a as f,at as p,ct as m,d as h,dt as g,et as _,ft as ee,k as v,ot as te,st as y,ut as b,v as x,vt as S,y as ne,z as C}from"./client.DP3h9n3y.js";import{r as re}from"./motion.BVJI_YOe.js";import{t as ie}from"./sheetReset.CK61F6gT.js";var w=[`Model`,`Host · client`,`Server`],ae={mcp:`MCP · JSON-RPC`,api:`model API’si`,ui:`arayüz`},T=[{from:1,to:2,label:`tools/list`,kind:`mcp`,caption:`Client, server’a hangi tool’ları sunduğunu sorar. Her istek, protokol sürümünü ve client’ın yeteneklerini _meta içinde taşır.`,body:`{ "jsonrpc": "2.0", "id": 1,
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
      "İki açık hata: #41 giriş çöküyor, #44 tarih yanlış." }] }`}],oe=e(`<text class="lane-name svelte-n3c9a4" y="14" text-anchor="middle"> </text><line class="lane svelte-n3c9a4" y1="46"></line>`,1),se=e(`<rect width="148" height="20" rx="10" class="svelte-n3c9a4"></rect><text text-anchor="middle" dominant-baseline="central" class="svelte-n3c9a4"> </text>`,1),ce=e(`<line class="svelte-n3c9a4"></line><polygon class="svelte-n3c9a4"></polygon><text class="tag svelte-n3c9a4" text-anchor="middle" dominant-baseline="central"> </text>`,1),E=e(`<g><!></g>`),D=C(`<span class="data route svelte-n3c9a4"> </span> `,1),le=C(`<div class="trace svelte-n3c9a4"><div class="diagram"><svg role="img" class="svelte-n3c9a4"><text class="band svelte-n3c9a4" y="36" text-anchor="middle">model API’si</text><text class="band svelte-n3c9a4" y="36" text-anchor="middle">MCP</text><!><!></svg></div> <div class="panel svelte-n3c9a4"><div class="bar svelte-n3c9a4"><span> </span> <span class="data soft count svelte-n3c9a4"> </span> <div class="controls svelte-n3c9a4"><button type="button" class="button quiet svelte-n3c9a4">Geri</button> <button type="button" class="button quiet svelte-n3c9a4">İleri</button> <button type="button" class="button svelte-n3c9a4"> </button></div></div> <pre> </pre> <p class="note ui svelte-n3c9a4" aria-live="polite"><!></p></div></div>`);function O(e,c){ee(c,!0);let C=58+(T.length-1)*22+16,O=m(0),k=m(-1),A=m(!1),j,M=b(()=>Math.max(340,_(O)>0?_(O):420)),N=b(()=>[54,_(M)/2,_(M)-54]),P=b(()=>_(k)>=0?T[_(k)]:void 0);function ue(e){let t=T[e],n=58+e*22,r=t.to>t.from?1:-1,i=_(N)[t.from]+r*5,a=_(N)[t.to]-r*5,o=`${a},${n} ${a-r*8},${n-4.5} ${a-r*8},${n+4.5}`;return{y:n,x1:i,x2:a-r*6,head:o,mid:(_(N)[t.from]+_(N)[t.to])/2}}function F(){j?.(),y(A,!1)}function de(){F(),y(k,Math.min(T.length-1,_(k)+1),!0)}function fe(){F(),y(k,Math.max(-1,_(k)-1),!0)}function pe(){F(),y(k,-1),y(A,!0),j=re(T.length,1500,()=>{y(k,_(k)+1)},()=>{y(A,!1)})}function me(){F(),y(k,-1)}te(()=>()=>j?.());var I=le(),L=r(I),R=r(L),z=r(R),B=o(z),V=o(B);s(V,18,()=>w,e=>e,(e,t,n)=>{var r=oe(),s=u(r),c=d(s,!0),l=o(s);p(()=>{h(s,`x`,_(N)[_(n)]),a(c,t),h(l,`x1`,_(N)[_(n)]),h(l,`x2`,_(N)[_(n)]),h(l,`y2`,C-4)}),i(e,r)});var he=o(V);s(he,17,()=>T,t,(e,t,n)=>{let s=b(()=>ue(n));var c=E();let l;var f=r(c),m=e=>{var n=se(),r=u(n),c=o(r),l=d(c,!0);p(()=>{h(r,`x`,_(N)[1]-74),h(r,`y`,_(s).y-10),h(c,`x`,_(N)[1]),h(c,`y`,_(s).y),a(l,_(t).label)}),i(e,n)},g=e=>{var n=ce(),r=u(n),c=o(r),l=o(c),f=d(l,!0);p(()=>{h(r,`x1`,_(s).x1),h(r,`y1`,_(s).y),h(r,`x2`,_(s).x2),h(r,`y2`,_(s).y),h(c,`points`,_(s).head),h(l,`x`,_(s).mid),h(l,`y`,_(s).y),a(f,_(t).label)}),i(e,n)};v(f,e=>{_(t).from===_(t).to?e(m):e(g,-1)}),S(c),p(()=>l=x(c,0,`msg kind-${_(t).kind??``}`,`svelte-n3c9a4`,l,{seen:n<_(k),now:n===_(k)})),i(e,c)}),S(R),S(L);var H=o(L,2),U=r(H),W=r(U),ge=d(W,!0),G=o(W,2),K=d(G),q=o(G,2),J=r(q),Y=o(J,2),X=o(Y,2),_e=d(X,!0);S(q),S(U);var Z=o(U,2);let Q;var ve=d(Z,!0),$=o(Z,2),ye=r($),be=e=>{var t=D(),n=u(t),r=d(n),s=o(n);p(()=>{a(r,`${w[_(P).from]??``} → ${w[_(P).to]??``}`),a(s,` ${_(P).caption??``}`)}),i(e,t)},xe=e=>{var t=n(`Sol yarıda host ile model, sağ yarıda host ile server konuşur.`);i(e,t)};v(ye,e=>{_(P)?e(be):e(xe,-1)}),S($),S(H),S(I),ne(I,(e,t)=>ie?.(e,t),()=>me),p(()=>{h(R,`viewBox`,`0 0 ${_(M)??``} ${C}`),h(R,`aria-label`,_(P)?`Model, host ve server arasındaki mesajların sequence diagram’ı; ${_(k)+1}. adım: ${_(P).label}.`:`Model, host ve server arasındaki mesajların sequence diagram’ı; henüz bir mesaj gösterilmiyor.`),h(z,`x`,(_(N)[0]+_(N)[1])/2),h(B,`x`,(_(N)[1]+_(N)[2])/2),x(W,1,`badge ui kind-${_(P)?.kind??`none`??``}`,`svelte-n3c9a4`),a(ge,_(P)?ae[_(P).kind]:`başlamadı`),a(K,`${_(k)+1}/${T.length??``}`),J.disabled=_(k)<0,Y.disabled=_(k)>=T.length-1,a(_e,_(A)?`Oynuyor…`:`Oynat`),Q=x(Z,1,`data message svelte-n3c9a4`,null,Q,{plain:_(P)?.kind===`ui`}),a(ve,_(P)?_(P).body:`“İleri”ye bastığında host açılır ve
server’a hangi tool’ları sunduğunu sorar.`)}),f(L,`clientWidth`,e=>y(O,e)),l(`click`,J,fe),l(`click`,Y,de),l(`click`,X,pe),i(e,I),g()}c([`click`]);export{O as default};