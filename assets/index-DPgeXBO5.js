(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))r(e);new MutationObserver(e=>{for(const t of e)if(t.type==="childList")for(const c of t.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&r(c)}).observe(document,{childList:!0,subtree:!0});function o(e){const t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?t.credentials="include":e.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function r(e){if(e.ep)return;e.ep=!0;const t=o(e);fetch(e.href,t)}})();const a="pub_ea78c98237d246f48f39b3f518c83e9f",l=`https://newsdata.io/api/1/news?apikey=${a}&category=technology,science&language=es`;let i=[];async function d(){try{const n=await(await fetch(l)).json();n.status==="success"&&(i=n.results,u(i))}catch(s){console.error("Error:",s),document.getElementById("newsContainer").innerHTML="<p class='text-danger text-center'>Error al cargar noticias. Revisa tu API Key.</p>"}}function u(s){const n=document.getElementById("newsContainer");n.innerHTML="",s.forEach(o=>{const r=o.image_url||"https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=500";n.innerHTML+=`
            <div class="col-md-6 col-lg-4">
                <div class="card news-card">
                    <img src="${r}" class="card-img-top" alt="news">
                    <div class="card-body d-flex flex-column">
                        <h5 class="card-title text-warning">${o.title}</h5>
                        <p class="small text-secondary"><i class="fas fa-microchip"></i> Fuente: ${o.source_id}</p>
                        <a href="${o.link}" target="_blank" class="btn btn-outline-warning btn-sm mt-auto">Leer Noticia 🔗</a>
                    </div>
                </div>
            </div>`})}function f(){const s=i.slice(0,10);let n=`--- TOP 10 TECNOLOGÍA Y CIENCIA ---

`;s.forEach((t,c)=>{n+=`${c+1}. ${t.title.toUpperCase()}
`,n+=`CONTEXTO: ${t.description?t.description.substring(0,150):"Sin descripción"}...
`,n+=`LINK: ${t.link}

`});const o=new Blob([n],{type:"text/plain"}),r=URL.createObjectURL(o),e=document.createElement("a");e.href=r,e.download="Top10_Noticias.txt",e.click()}document.getElementById("downloadBtn").addEventListener("click",f);d();
