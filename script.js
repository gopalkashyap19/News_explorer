const news = document.getElementById("news");
        
        const btn = document.getElementById("button");
        async function get_news(){
            const load = document.getElementById("Loading");
            load.textContent = "Loading...";
            const topic = document.getElementById("topic").value.trim();
            const url = `https://newsapi.org/v2/everything?q=${topic}&apiKey=e4e031d2578c4f9c8d16742225620f19`;
            const response = await fetch(url);
            const NEWS = await response.json();
            console.log(NEWS);
            load.textContent = "";
            display_news(NEWS);
            
        }
        function display_news(NEWS){
            news.innerHTML = "";
            NEWS.articles.forEach(article =>{
                news.innerHTML += `<h1>${article.title}</h1>
                <p>${article.description}</p>
                <a href="${article.url}"> Read More </a>
                <hr>`;
            });
            
        }

        btn.addEventListener("click",function(){
            get_news();

        });
