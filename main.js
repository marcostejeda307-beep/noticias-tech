const API_KEY = import.meta.env.VITE_NEWS_API_KEY;
const API_URL = `https://newsdata.io/api/1/news?apikey=${API_KEY}&category=technology,science&language=es`;

let newsList = [];

async function fetchNews() {
    try {
        const response = await fetch(API_URL);
        const data = await response.json();
        
        if (data.status === "success") {
            newsList = data.results;
            renderNews(newsList);
        }
    } catch (error) {
        console.error("Error:", error);
        document.getElementById('newsContainer').innerHTML = "<p class='text-danger text-center'>Error al cargar noticias. Revisa tu API Key.</p>";
    }
}

function renderNews(articles) {
    const container = document.getElementById('newsContainer');
    container.innerHTML = "";

    articles.forEach(article => {
        const img = article.image_url || "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=500";
        container.innerHTML += `
            <div class="col-md-6 col-lg-4">
                <div class="card news-card">
                    <img src="${img}" class="card-img-top" alt="news">
                    <div class="card-body d-flex flex-column">
                        <h5 class="card-title text-warning">${article.title}</h5>
                        <p class="small text-secondary"><i class="fas fa-microchip"></i> Fuente: ${article.source_id}</p>
                        <a href="${article.link}" target="_blank" class="btn btn-outline-warning btn-sm mt-auto">Leer Noticia 🔗</a>
                    </div>
                </div>
            </div>`;
    });
}

function downloadTop10() {
    const top10 = newsList.slice(0, 10);
    let content = "--- TOP 10 TECNOLOGÍA Y CIENCIA ---\n\n";
    
    top10.forEach((n, i) => {
        content += `${i+1}. ${n.title.toUpperCase()}\n`;
        content += `CONTEXTO: ${n.description ? n.description.substring(0, 150) : 'Sin descripción'}...\n`;
        content += `LINK: ${n.link}\n\n`;
    });

    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Top10_Noticias.txt";
    a.click();
}

document.getElementById('downloadBtn').addEventListener('click', downloadTop10);
fetchNews();