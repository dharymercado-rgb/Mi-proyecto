import { authService } from '../auth/authService.js';
import { cartService } from '../cart/cartService.js';
import { restaurantService } from '../restaurants/restaurantService.js';

document.addEventListener('DOMContentLoaded', async () => {
    if (!authService.isLoggedIn()) {
        window.location.href = "index.html";
    }

    const currentUser = authService.getCurrentUser();
    if (currentUser) {
        const userNameEl = document.getElementById('current-user-name');
        if (userNameEl) userNameEl.textContent = currentUser.name || currentUser.user;
    }

    cartService.cleanupOldCarts();

    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => authService.logout());
    }

    const listContainer = document.getElementById('restaurant-list');
    if (!listContainer) return;

    try {
        const restaurants = await restaurantService.getAll();
        listContainer.innerHTML = '';

        restaurants.forEach(r => {
            const card = document.createElement('restaurant-card');
            card.setAttribute('type', r.type);
            card.setAttribute('name', r.name);
            card.setAttribute('logo', r.logo);
            card.setAttribute('description', r.description);
            card.setAttribute('url', r.url);
            listContainer.appendChild(card);
        });
    } catch (err) {
        console.error('Error cargando restaurantes:', err);
        listContainer.innerHTML = '<p class="error">Error al cargar restaurantes. Intenta más tarde.</p>';
    }
});