// Obtener el contenedor donde se añadirán los juegos

// ✅ 1. Usamos DOMContentLoaded, que es más rápido que 'load', y aseguramos que el DOM esté listo.
// Todo el código que necesita el DOM debe estar dentro de este listener.
document.addEventListener('DOMContentLoaded', function() {
    
    // ✅ 2. Definimos la variable gameListContainer AHORA que el DOM está listo.
    const gameListContainer = document.getElementById('game-list');
    
    // Llamamos a la función para empezar a cargar los datos.
    fetch_data(gameListContainer);
});


// Función para crear un elemento HTML para la tarjeta de un juego
function createGameCard(game) {
    // Crear un nuevo div para la tarjeta del juego
    const card = document.createElement('div');
    // Clases de estilo para el fondo, padding, esquinas redondeadas, sombra y efecto hover
    card.className = "bg-gray-800 p-6 rounded-lg shadow-xl transform transition-transform duration-300 hover:scale-[1.03]";

    card.innerHTML = `
        <a href="${game.link}" target="_blank" >
            <div class="card-image-wrapper">
                <img src="${game.image}" alt="Imagen para ${game.title}" 
                    onerror="this.onerror=null;this.src='resources/placeholder.webp';">
            
                <p class="game-description-overlay">${game.description}</p>
            </div>    
            <!-- Título -->
            <h2>${game.title}</h2>

        <!-- Botón para ver el juego -->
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