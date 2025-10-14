// Obtener el contenedor donde se añadirán los juegos

document.addEventListener('DOMContentLoaded', function() {
    
    const gameListContainer = document.getElementById('game-list');
    
    // Llamamos a la función para empezar a cargar los datos.
    fetch_data(gameListContainer);
});


// Función para crear un elemento HTML para la tarjeta de un juego
function createGameCard(game) {
    // Crear un nuevo div para la tarjeta del juego
    const card = document.createElement('div');

    card.innerHTML = `
        <a href="${game.link}" target="_blank" >
            <div class="card-image-wrapper">
                <img src="${game.image}" alt="Imagen para ${game.title}" 
                    onerror="this.onerror=null;this.src='resources/placeholder.webp';">
                <p class="game-description-overlay">${game.description}</p>
            </div>    
            <!-- Título -->
            <h3>${game.title}</h3>
        </a>
    `;

    return card;
}

function fetch_data(gameListContainer){
    if (!gameListContainer) {
        console.error("Error: El contenedor 'game-list' no se encontró. No se pueden cargar los juegos.");
        return;
    }

    fetch('src/js/games.json')
        .then(response => {
            if (!response.ok) {
                throw new Error('La respuesta de la red no fue correcta (' + response.status + ')');
            }
            // Analizar los datos JSON
            return response.json();
        })
        .then(gamesData => {
            gamesData.games.forEach(game => {
                const newCard = createGameCard(game);
                gameListContainer.appendChild(newCard); 
            });
        })
        .catch(error => {
            console.error('Hubo un problema al obtener los datos de los juegos:', error);
            gameListContainer.innerHTML = '<p class="text-red-500 text-center text-lg">No se pudieron cargar los juegos. Por favor, inténtalo de nuevo más tarde.</p>';
        });
}

function SubmitForm(){
  var form = document.getElementById("form");
  form.submit();
  window.alert("Your message has been sent successfully :)");
  form.reset();
}