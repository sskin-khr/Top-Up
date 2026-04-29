// ===== HOME PAGE FUNCTIONS =====

let filteredGames = GAMES;
let currentFilter = 'all';

function setFilter(filter, element) {
    currentFilter = filter;
    
    // Update active button
    document.querySelectorAll('.filter-chip').forEach(btn => btn.classList.remove('active'));
    element.classList.add('active');
    
    // Filter games
    if (filter === 'all') {
        filteredGames = GAMES;
    } else if (filter === 'popular') {
        filteredGames = GAMES.filter(g => g.popular);
    } else {
        filteredGames = GAMES.filter(g => g.cat === filter);
    }
    
    renderGames(filteredGames);
}

function filterGames() {
    const searchTerm = document.getElementById('search-input').value.toLowerCase();
    
    if (searchTerm === '') {
        setFilter(currentFilter, document.querySelector('.filter-chip.active'));
    } else {
        filteredGames = GAMES.filter(g => 
            g.name.toLowerCase().includes(searchTerm) || 
            g.pub.toLowerCase().includes(searchTerm)
        );
        renderGames(filteredGames);
    }
}

function renderGames(games) {
    const grid = document.getElementById('games-grid');
    grid.innerHTML = '';
    
    if (games.length === 0) {
        grid.innerHTML = '<div class="no-games">No games found</div>';
        return;
    }
    
    games.forEach(game => {
        const card = document.createElement('div');
        card.className = 'game-card';
        card.innerHTML = `
            <div class="game-card-img">
                ${game.image ? `<img src="../img/${game.image}" alt="${game.name}">` : `<div class="game-card-emoji">${game.emoji}</div>`}
                <div class="game-card-shine"></div>
            </div>
            <div class="game-card-body">
                <div class="game-card-name">${game.name}</div>
                <div class="game-card-pub">${game.pub}</div>
                <button class="game-card-btn" onclick="selectGame('${game.id}')">TOP UP</button>
            </div>
        `;
        grid.appendChild(card);
    });
}

function selectGame(gameId) {
    // Navigate to static game page for each game
    window.location.href = `game/${gameId}.html`;
}
