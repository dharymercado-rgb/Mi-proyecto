class RestaurantCard extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    const name = this.getAttribute('name');
    const logo = this.getAttribute('logo');
    const desc = this.getAttribute('description');
    const type = this.getAttribute('type');
    const url = this.getAttribute('url');

    this.innerHTML = `
      <div class="restaurant-card ${type}" onclick="location.href='${url}'">
        <img src="${logo}" alt="${name}" class="restaurant-logo">
        <h3>${name}</h3>
        <p>${desc}</p>
      </div>
    `;
  }
}

customElements.define('restaurant-card', RestaurantCard);