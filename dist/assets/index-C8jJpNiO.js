(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=`https://newsdata.io/api/1/news?apikey=pub_ea78c98237d246f48f39b3f518c83e9f&category=technology,science&language=es`,t=[];async function n(){try{let n=await(await fetch(e)).json();n.status===`success`&&(t=n.results,r(t))}catch(e){console.error(`Error:`,e),document.getElementById(`newsContainer`).innerHTML=`<p class='text-danger text-center'>Error al cargar noticias. Revisa tu API Key.</p>`}}function r(e){let t=document.getElementById(`newsContainer`);t.innerHTML=``,e.forEach(e=>{let n=e.image_url||`https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=500`;t.innerHTML+=`
            <div class="col-md-6 col-lg-4">
                <div class="card news-card">
                    <img src="${n}" class="card-img-top" alt="news">
                    <div class="card-body d-flex flex-column">
                        <h5 class="card-title text-warning">${e.title}</h5>
                        <p class="small text-secondary"><i class="fas fa-microchip"></i> Fuente: ${e.source_id}</p>
                        <a href="${e.link}" target="_blank" class="btn btn-outline-warning btn-sm mt-auto">Leer Noticia 🔗</a>
                    </div>
                </div>
            </div>`})}function i(){let e=t.slice(0,10),n=`--- TOP 10 TECNOLOGÍA Y CIENCIA ---

`;e.forEach((e,t)=>{n+=`${t+1}. ${e.title.toUpperCase()}\n`,n+=`CONTEXTO: ${e.description?e.description.substring(0,150):`Sin descripción`}...\n`,n+=`LINK: ${e.link}\n\n`});let r=new Blob([n],{type:`text/plain`}),i=URL.createObjectURL(r),a=document.createElement(`a`);a.href=i,a.download=`Top10_Noticias.txt`,a.click()}document.getElementById(`downloadBtn`).addEventListener(`click`,i),n();