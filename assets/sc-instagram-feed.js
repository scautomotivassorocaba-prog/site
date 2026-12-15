/* SC - tres capas originais dos Reels selecionados; sem embed, curtidas ou scroll. */
(()=>{
"use strict";
const root=document.querySelector("[data-sc-instagram-feed]");if(!root)return;
const chosen=[
["Dg-BwtjsBjE","Confira no Instagram"],
["DeO9IT6szB_","Um dos nossos trabalhos"],
["DgH16iwMkyq","Confira nossa publicação"]
];
root.replaceChildren();
chosen.forEach(([code,title],i)=>{
 const isPost=code==="DgH16iwMkyq";
 const url="https://www.instagram.com/"+(isPost?"p/":"reel/")+code+"/";
 const card=document.createElement("article");card.className="sc-instagram-card";
 const head=document.createElement("div");head.className="sc-instagram-card-head";
 head.innerHTML='<span class="sc-instagram-account"><span class="sc-instagram-mark">SC</span><span class="sc-instagram-account-name">@sancustom.oficina</span></span><span class="sc-instagram-card-tag">'+(isPost?"POST":"REEL")+'</span>';
 const media=document.createElement("div");media.className="sc-instagram-content sc-instagram-static";
 const a=document.createElement("a");a.href=url;a.target="_blank";a.rel="noopener noreferrer";a.className="sc-instagram-poster";
 a.setAttribute("aria-label","Abrir publicação "+(i+1)+" da SC no Instagram");
 const img=document.createElement("img");img.src="/assets/reels/"+code+".jpg";img.className="sc-instagram-poster-fallback";
 img.alt="Capa original da publicação "+(i+1)+" da SC no Instagram";img.loading="lazy";img.decoding="async";
 img.addEventListener("error",()=>{img.remove();media.classList.add("sc-instagram-poster-unavailable");a.textContent="Abrir publicação no Instagram ↗";});
 a.append(img);media.append(a);
 const foot=document.createElement("div");foot.className="sc-instagram-card-foot";
 const caption=document.createElement("span");caption.className="sc-instagram-card-label";caption.textContent=title;
 const link=document.createElement("a");link.href=url;link.target="_blank";link.rel="noopener noreferrer";
 link.className="sc-instagram-open";link.textContent=isPost?"Ver publicação ↗":"Ver reel ↗";
 foot.append(caption,link);card.append(head,media,foot);root.append(card);
});
const status=document.querySelector("[data-sc-instagram-status]");
if(status)status.textContent="Três publicações selecionadas. Clique em uma capa para abrir no Instagram.";
})();