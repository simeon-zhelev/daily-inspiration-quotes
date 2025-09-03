// Quote Generator Frontend JavaScript

class QuoteGenerator {
    constructor() {
        this.currentQuote = null;
        this.favorites = this.loadFavorites();
        this.init();
    }

    // Initialize the application
    init() {
        this.bindEventListeners();
        this.updateFavoritesUI();
    }

    // Bind event listeners to DOM elements
    bindEventListeners() {
        // Quote actions
        document.getElementById('newQuoteBtn').addEventListener('click', () => this.getNewQuote());
        document.getElementById('favoriteBtn').addEventListener('click', () => this.toggleFavorite());
        document.getElementById('retryBtn').addEventListener('click', () => this.getNewQuote());

        // Favorites section
        document.getElementById('toggleFavorites').addEventListener('click', () => this.toggleFavoritesList());
        document.getElementById('clearFavorites').addEventListener('click', () => this.clearAllFavorites());

        // Load initial quote
        this.getNewQuote();
    }

    // Fetch a new random quote from the API
    async getNewQuote() {
        try {
            this.showLoading();
            
            const response = await fetch('/api/quotes/random');
            if (!response.ok) {
                throw new Error('Failed to fetch quote');
            }
            
            const quote = await response.json();
            this.currentQuote = quote;
            this.displayQuote(quote);
            this.hideLoading();
            
        } catch (error) {
            console.error('Error fetching quote:', error);
            this.showError();
        }
    }

    // Display a quote in the UI
    displayQuote(quote) {
        const quoteText = document.getElementById('quoteText');
        const quoteAuthor = document.getElementById('quoteAuthor');
        const favoriteBtn = document.getElementById('favoriteBtn');

        quoteText.textContent = quote.text;
        quoteAuthor.textContent = quote.author;

        // Enable favorite button and update its state
        favoriteBtn.disabled = false;
        this.updateFavoriteButton();

        // Add fade-in animation
        document.getElementById('quoteCard').classList.add('fade-in');
        setTimeout(() => {
            document.getElementById('quoteCard').classList.remove('fade-in');
        }, 500);
    }

    // Toggle favorite status of current quote
    toggleFavorite() {
        if (!this.currentQuote) return;

        const isCurrentlyFavorite = this.isFavorite(this.currentQuote.id);
        
        if (isCurrentlyFavorite) {
            this.removeFavorite(this.currentQuote.id);
        } else {
            this.addFavorite(this.currentQuote);
        }

        this.updateFavoriteButton();
        this.updateFavoritesUI();
    }

    // Add quote to favorites
    addFavorite(quote) {
        if (!this.isFavorite(quote.id)) {
            this.favorites.push(quote);
            this.saveFavorites();
        }
    }

    // Remove quote from favorites
    removeFavorite(quoteId) {
        this.favorites = this.favorites.filter(fav => fav.id !== quoteId);
        this.saveFavorites();
    }

    // Check if a quote is in favorites
    isFavorite(quoteId) {
        return this.favorites.some(fav => fav.id === quoteId);
    }

    // Update the favorite button appearance
    updateFavoriteButton() {
        const favoriteBtn = document.getElementById('favoriteBtn');
        if (!this.currentQuote) return;

        const isFav = this.isFavorite(this.currentQuote.id);
        
        if (isFav) {
            favoriteBtn.textContent = '💖 Remove from Favorites';
            favoriteBtn.style.background = '#e74c3c';
        } else {
            favoriteBtn.textContent = '❤️ Add to Favorites';
            favoriteBtn.style.background = '#27ae60';
        }
    }

    // Update favorites section UI
    updateFavoritesUI() {
        const favoritesCount = document.getElementById('favoritesCount');
        const favoritesContainer = document.getElementById('favoritesContainer');
        const clearBtn = document.getElementById('clearFavorites');

        favoritesCount.textContent = `(${this.favorites.length})`;

        if (this.favorites.length === 0) {
            favoritesContainer.innerHTML = '<p class="empty-favorites">No favorites yet. Find a quote you love and add it to your collection!</p>';
            clearBtn.style.display = 'none';
        } else {
            favoritesContainer.innerHTML = this.favorites.map(quote => `
                <div class="favorite-item fade-in">
                    <div class="favorite-quote">
                        <div class="favorite-text">"${quote.text}"</div>
                        <div class="favorite-author">— ${quote.author}</div>
                    </div>
                    <button class="remove-favorite" onclick="quoteGen.removeFavorite(${quote.id}); quoteGen.updateFavoritesUI(); quoteGen.updateFavoriteButton();" title="Remove from favorites">
                        ✕
                    </button>
                </div>
            `).join('');
            clearBtn.style.display = 'block';
        }
    }

    // Toggle favorites list visibility
    toggleFavoritesList() {
        const favoritesList = document.getElementById('favoritesList');
        const toggleBtn = document.getElementById('toggleFavorites');

        if (favoritesList.style.display === 'none') {
            favoritesList.style.display = 'block';
            toggleBtn.textContent = 'Hide Favorites';
        } else {
            favoritesList.style.display = 'none';
            toggleBtn.textContent = 'Show Favorites';
        }
    }

    // Clear all favorites with confirmation
    clearAllFavorites() {
        if (confirm('Are you sure you want to clear all your favorite quotes? This cannot be undone.')) {
            this.favorites = [];
            this.saveFavorites();
            this.updateFavoritesUI();
            this.updateFavoriteButton();
        }
    }

    // Load favorites from localStorage
    loadFavorites() {
        try {
            const saved = localStorage.getItem('quoteGeneratorFavorites');
            return saved ? JSON.parse(saved) : [];
        } catch (error) {
            console.error('Error loading favorites:', error);
            return [];
        }
    }

    // Save favorites to localStorage
    saveFavorites() {
        try {
            localStorage.setItem('quoteGeneratorFavorites', JSON.stringify(this.favorites));
        } catch (error) {
            console.error('Error saving favorites:', error);
        }
    }

    // Show loading state
    showLoading() {
        document.getElementById('quoteCard').style.display = 'none';
        document.getElementById('error').style.display = 'none';
        document.getElementById('loading').style.display = 'block';
    }

    // Hide loading state
    hideLoading() {
        document.getElementById('loading').style.display = 'none';
        document.getElementById('error').style.display = 'none';
        document.getElementById('quoteCard').style.display = 'block';
    }

    // Show error state
    showError() {
        document.getElementById('loading').style.display = 'none';
        document.getElementById('quoteCard').style.display = 'none';
        document.getElementById('error').style.display = 'block';
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.quoteGen = new QuoteGenerator();
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space' && !e.target.matches('input, textarea')) {
        e.preventDefault();
        window.quoteGen.getNewQuote();
    }
    
    if (e.code === 'KeyF' && e.ctrlKey && !e.target.matches('input, textarea')) {
        e.preventDefault();
        window.quoteGen.toggleFavorite();
    }
});

// Add some fun easter eggs
console.log(`
🎉 Welcome to Daily Inspiration Quote Generator!

Keyboard shortcuts:
• Spacebar: Get new quote
• Ctrl+F: Toggle favorite

Made with ❤️ for daily inspiration
`);
