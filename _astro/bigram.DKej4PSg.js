var e=`
Sabah erkenden uyandım ve pencereyi açtım. Hava serindi, sokak henüz sessizdi. Karşıdaki fırından taze ekmek kokusu geliyordu. Çaydanlığı ocağa koydum, masaya bir tabak zeytin ile biraz peynir çıkardım. Annem her zaman güne iyi bir kahvaltıyla başlamak gerektiğini söylerdi. Haklıydı da, çünkü aç karnına hiçbir iş yolunda gitmez.

Kahvaltıdan sonra defterimi açtım ve dün yarım bıraktığım yazıya döndüm. Bir şeyi öğrenmenin en iyi yolu onu başkasına anlatmaya çalışmaktır. Anlatırken nerede takıldığını, neyi aslında bilmediğini hemen fark edersin. Bu yüzden her konuyu önce kendi cümlelerimle yazıyorum, sonra örneklerle deniyorum.

Bir dil modeli de buna benzer bir iş yapar. Çok fazla metin okur ve hangi harften sonra hangi harfin, hangi kelimeden sonra hangi kelimenin geldiğini sayılarla öğrenir. Ona bir cümlenin başını verdiğimizde sıradaki parçayı tahmin eder. Tahmin dediğimiz şey aslında bir olasılık dağılımıdır. Model her aday için bir puan üretir, biz de bu puanları olasılığa çeviririz.

Öğleden sonra arkadaşım aradı. Deniz kenarında yürüyüş yapmayı teklif etti. Güneş bulutların arasından çıkmıştı, rüzgar hafifti. Sahilde çocuklar uçurtma uçuruyor, balıkçılar ağlarını topluyordu. Uzun uzun konuştuk, eski günlerden, okuldan ve gelecekte yapmak istediklerimizden söz ettik. O bir köprü mühendisi olmak istiyordu, ben ise makinelerin nasıl düşündüğünü merak ediyordum.

Akşam eve döndüğümde bilgisayarı açtım ve küçük bir deney yaptım. Elimdeki metindeki bütün harf çiftlerini saydım. Bazı çiftler çok sık geçiyordu, bazıları ise hiç görünmüyordu. Türkçede sesli harfler birbirine uyar, kelimeler eklerle uzar. Bu düzen sayılara da yansıyordu. Sadece saymakla bile dilin ritmini yakalamak mümkündü.

Elbette saymak yetmez. Gerçek bir model yalnızca bir önceki harfe değil, önündeki bütün metne bakar. Hangi kelimenin hangisiyle ilgili olduğunu bulur, uzak parçalar arasında bağ kurar. Bunun için dikkat mekanizması denen bir yöntem kullanılır. Her parça diğerlerine bir soru sorar, en uygun cevabı verenlere daha çok ağırlık verir.

Öğrenmek sabır ister. Küçük adımlarla ilerlemek, hata yapmaktan korkmamak gerekir. Bir ağ da tam olarak böyle öğrenir. Önce rastgele tahminler yapar, sonra ne kadar yanıldığını ölçer ve ağırlıklarını azıcık düzeltir. Bu döngü milyonlarca kez tekrar edilir. Sonunda ortaya şaşırtıcı derecede yetenekli bir sistem çıkar.

Gece olunca ışığı kapattım. Yarın yeni bir konuya başlayacağım. Belki türevden, belki de vektörlerden. Hangisi olursa olsun, önce elimle çizecek, sonra sayılarla oynayacak, en sonunda da formülünü yazacağım. Çünkü bir şeyi gerçekten anlamak, onu yeniden kurabilmek demektir.

Kış geldiğinde dağların tepesi bembeyaz olur. Köyde soba yanar, çay demlenir, masallar anlatılır. Dedem gençliğinde trenle uzak şehirlere gittiğini, her istasyonda başka bir şive duyduğunu söylerdi. Dil yaşayan bir şeydir, konuşuldukça değişir, yeni kelimeler doğar, eskiler unutulur. Kitaplar bu değişimin izlerini taşır.

Bahar gelince bahçede çiçekler açar, arılar vızıldar. Komşumuz her yıl domates, biber ve fasulye eker. Toprağı sular, yabani otları ayıklar, güneşin doğuşunu bekler. Ürün almak için acele edilmez, her şeyin bir zamanı vardır. Öğrenmek de böyledir, bugün ektiğin tohum aylar sonra meyve verir.

Şehrin kalabalık caddelerinde herkes bir yere yetişmeye çalışır. Otobüsler dolar, vapurlar düdük çalar, martılar simit peşinde koşar. Bir kafede oturup gelen geçeni izlemek, kısa notlar almak hoşuma gider. Yazmak düşünmenin en açık halidir. Kağıda dökülmeyen fikir çoğu zaman bulanık kalır.

Soru sormaktan çekinme. İyi bir soru, yarım bir cevaptan daha değerlidir. Neden böyle, başka türlü olsaydı ne olurdu, bunu daha basit nasıl söylerim diye sor. Cevabı bulduğunda bir sonraki soru zaten kendiliğinden gelir.
`,t=[...` abcçdefgğhıijklmnoöprsştuüvyz`],n=new Map(t.map((e,t)=>[e,t]));function r(e){return[...e.toLocaleLowerCase(`tr`)].map(e=>n.has(e)?e:` `).join(``).replace(/ +/g,` `)}function i(e){return n.get(e)??0}function a(e){return e===` `?`␣`:e}var o=t.length,s=.5,c=r(e).trim(),l=Array.from({length:o},()=>Array(o).fill(0));for(let e=0;e<c.length-1;e+=1)l[i(c[e])][i(c[e+1])]+=1;c.length;function u(e){return l[i(e)]}function d(e){let t=u(e).map(e=>Math.log(e+s)),n=t.reduce((e,t)=>e+t,0)/t.length;return t.map(e=>e-n)}export{r as a,d as i,u as n,i as o,a as r,e as s,t};