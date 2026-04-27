import { authService } from '../auth/authService.js';
import { cartService } from '../cart/cartService.js';
import { restaurantService } from '../restaurants/restaurantService.js';
import { menuService } from '../menu/menuService.js';

function getRestaurantIdFromUrl() {
    const params = new URLSearchParams(window.location.search);
    return params.get('restaurant') || 'burgers';
}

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

    const restaurantId = getRestaurantIdFromUrl();
    
    try {
        const restaurant = await restaurantService.getById(restaurantId);
        if (!restaurant) throw new Error('Restaurante no encontrado');

        document.getElementById('restaurant-name').textContent = restaurant.name;
        const logoEl = document.getElementById('restaurant-logo');
        logoEl.src = restaurant.logo;
        logoEl.alt = `Logo ${restaurant.name}`;
        document.body.classList.add(`restaurant-${restaurantId}`);

        const cartEl = document.getElementById('global-cart');
        if (cartEl) {
            cartEl.setAttribute('restaurant-id', restaurantId);
            cartEl.setAttribute('restaurant-name', restaurant.name);
        }

        const menuItems = await menuService.getMenu(restaurantId);
        const menuList = document.getElementById('menu-list');
        menuList.innerHTML = '';
        
        if (menuItems.length === 0) {
            menuList.innerHTML = '<p class="empty">No hay productos disponibles.</p>';
        } else {
            menuItems.forEach(item => {
                const div = document.createElement('div');
                div.className = 'menu-item';
                div.innerHTML = `
                    <img src="${item.image}" alt="${item.name}" loading="lazy">
                    <h4>${item.name}</h4>
                    <p>$${item.price}</p>
                    <button class="add-to-cart-btn" 
                            data-name="${item.name}" 
                            data-price="${item.price}"
                            data-restaurant-id="${restaurantId}"
                            data-restaurant-name="${restaurant.name}">
                        Agregar
                    </button>
                `;
                
                div.querySelector('.add-to-cart-btn').addEventListener('click', () => {
                    document.dispatchEvent(new CustomEvent('add-to-cart', {
                        detail: {
                            name: item.name,
                            price: item.price,
                            restaurantId: restaurantId,
                            restaurantName: restaurant.name
                        },
                        bubbles: true
                    }));
                });
                
                menuList.appendChild(div);
            });
        }

        const resContainer = document.getElementById('reservation-container');
        if (resContainer) {
            resContainer.innerHTML = '';
            const resGrid = document.createElement('reservation-grid');
            resGrid.setAttribute('restaurant-id', restaurantId);
            resGrid.setAttribute('min-duration', restaurant.minDuration);
            resGrid.setAttribute('max-duration', restaurant.maxDuration);
            resContainer.appendChild(resGrid);
        }

    } catch (err) {
        console.error('Error cargando menú:', err);
        document.getElementById('menu-list').innerHTML = '<p class="error">Error al cargar el menú.</p>';
    }
});