const searchInput = document.getElementById('searchInput');
const topicCards = document.querySelectorAll('.topic-card');

searchInput.addEventListener('input', function () {
    const query = this.value.toLowerCase();
    topicCards.forEach(card => {
        const title = card.getAttribute('data-title').toLowerCase();
        card.style.display = title.includes(query) ? 'block' : 'none';
    });
});