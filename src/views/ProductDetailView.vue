<script>
import {useProductsStore} from '@/stores/productsStore.js';
import {useCartStore} from '@/stores/cartStore.js';
import {useUserStore} from '@/stores/userStore.js';


export default {
  data() {
    return {

      galleryTitle: 'Wauw! Dit lijkt me een goede keuze.',
      gallerySubtitle: 'Productdetails',

      cartButtonText: 'Voeg toe aan winkelwagen',
      cart: useCartStore(),
      userStore: useUserStore(),

      // Producten
      productsStore: null,
      quantity: 1,
      product: {
        id: 0,
        title: '',
        description: '',
        image: '',
        price: 0,
        vatRate: 0,
        stock: 0,
        rating: 0,
        category: '',
        specs: []
      },
    }
  },
  methods: {
    async getProductById() {
      const productId = this.$route.params.id;

      // Store gebruiken
      if (!this.productsStore) {
        this.productsStore = useProductsStore();
      }

      // Wachten op -> ProductsStore inladen op ID.
      this.product = await this.productsStore.getProductById(productId);

      // Controleerd of het product er is
      if (this.product) {
        console.log('Product:', this.product.title);
      } else {
        console.error('Product not found');
      }
    },
    addToCart() {
      if (!this.userStore.isLoggedIn) {
        alert('Je moet ingelogd zijn om een product toe te voegen aan je winkelwagen.');
        this.$router.push('/login'); // Optioneel: stuur gebruiker naar loginpagina
        return;
      }

      if (this.quantity <= this.product.stock) {
        this.cart.addToCart({...this.product, quantity: this.quantity});
        // alert('Product toegevoegd aan je winkelwagen!'); // Verwijderd zoals gevraagd
      } else {
        alert('Niet genoeg voorraad beschikbaar.');
      }
    },

    incrementQuantity() {
      // Hoeveelheid bijtellen +1 bij artikel, als er voldoende stock is.
      if (this.quantity < this.product.stock) {
        this.quantity++;
      }
    },
    decrementQuantity() {
      // Hoeveelheid aftrekken -1 bij artikel, zolang er stock is.
      if (this.quantity > 1) {
        this.quantity--;
      }
    },
  },
  created() {
    console.log('Component aangemaakt');
    this.getProductById();
  },
}

document.addEventListener("DOMContentLoaded", function () {
  const toggleOverlay = document.querySelector(".toggle-overlay");
  const imageOverlay = document.querySelector(".image-overlay");
  const closeOverlay = document.querySelector(".close-overlay");

  toggleOverlay.addEventListener("click", function (event) {
    event.preventDefault();
    if (imageOverlay.style.display === "flex") {
      imageOverlay.style.opacity = "0";
      setTimeout(function () {
        imageOverlay.style.display = "none";
      }, 800); // 800 milliseconden voor de overgang
    } else {
      imageOverlay.style.display = "flex";
      imageOverlay.style.opacity = "1";
    }
  });

  closeOverlay.addEventListener("click", function (event) {
    event.preventDefault();
    imageOverlay.style.opacity = "0";
    setTimeout(function () {
      imageOverlay.style.display = "none";
    }, 800); // 800 milliseconden voor de overgang
  });
});
</script>


<template>

  <head>
    <link rel="stylesheet" href="https://use.fontawesome.com/releases/v5.5.0/css/all.css"
          integrity="sha384-B4dIYHKNBt8Bc12p+WXckhzcICo0wtJAoU8YZTY5qE0Id1GSseTk6S+L3BlXeVIU" crossorigin="anonymous">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>


  </head>

  <div class="bg-darkest pt-md">
    <section class="gallery_header bg-darkest mt-xl">
      <p class="txt-body_md">{{ galleryTitle }}<br></p>
      <h3 class="txt-title_sm">{{ gallerySubtitle }}</h3>
    </section>

    <!-- PRODUCT DETAILS -->

    <div class="container-fluid product-detail-page bg-darkest">

      <!-- Linkerkolom met Bootstrap Carousel -->
      <div id="productCarousel" class="carousel slide product-image" data-bs-ride="carousel">
        <div class="carousel-inner">
          <div class="carousel-item active" v-if="product.image">
            <img :src="'../' + product.image" class="d-block w-100" :alt="product.title">
          </div>
          <div class="carousel-item" v-if="product.image2">
            <img :src="'../' + product.image2" class="d-block w-100" :alt="product.title + ' afbeelding 2'">
          </div>
          <div class="carousel-item" v-if="product.image3">
            <img :src="'../' + product.image3" class="d-block w-100" :alt="product.title + ' afbeelding 3'">
          </div>
        </div>
        <button class="carousel-control-prev" type="button" data-bs-target="#productCarousel" data-bs-slide="prev">
          <span class="carousel-control-prev-icon" aria-hidden="true"></span>
          <span class="visually-hidden">Vorige</span>
        </button>
        <button class="carousel-control-next" type="button" data-bs-target="#productCarousel" data-bs-slide="next">
          <span class="carousel-control-next-icon" aria-hidden="true"></span>
          <span class="visually-hidden">Volgende</span>
        </button>
      </div>


      <!-- Rechterkolom met productinformatie -->
      <div class="product-info">
        <h1 class="info-heading">{{ product.title }}</h1>
        <p class="info-subheading">{{ product.subtitle }}</p>
        <p class="infotxt_lg mt-md mb-md">{{ '€ ' + product.price }}</p>
        <p class="infotxt_sm"><span class="infotxt_strong">Stock:</span> {{ product.stock }}</p>
        <p class="infotxt_sm"><span class="infotxt_strong">Ratings:</span></p>
        <i class="fas fa-star" v-for="star in product.rating"></i>
        <p class="info-subheading description mt-md">{{ product.description }}</p>

        <!-- Hoeveelheid selector-->
        <div class="quantity-input mt-lg">
          <button class="increment-button" @click="decrementQuantity" :disabled="quantity === 1">-</button>
          <input class="increment-number" v-model.number="quantity" type="number" id="quantity" min="1" required>
          <button class="increment-button" @click="incrementQuantity">+</button>
        </div>

        <a href="#" class="cart-button mt-sm" @click="addToCart">{{ cartButtonText }}</a>
      </div>
    </div>

    <div class="container bg-darkest tech-specs">
      <div class="line mb-sm"></div>
      <div class="container-fluid specs-wrapper">
        <div class="specs-left">
          <p class="infotxt_lg mt-sm mb-md"><span class="infotxt_strong">Technical Specs:</span></p>
          <ul class="product-info-list">
            <li v-for="spec in product.specs" :key="spec.text" class="infotxt_sm">
              <i :class="spec.icon"></i> {{ spec.text }}
            </li>
          </ul>
        </div>
        <div class="specs-right">
          <p class="infotxt_lg mt-sm mb-md"><span class="infotxt_strong"></span></p>
          <!-- KEEP EMPTY FOR NOW-->
        </div>
      </div>
      <div class="line mt-lg"></div>
    </div>
  </div>
</template>

<style>
.increment-button {
  margin: 0 0 0 .5rem;
  border: 1px solid rgb(243, 243, 243);
  border-radius: 1px;
  height: 2rem;
  width: 2rem;
  background-color: #0a0a0a;
  color: white;
}

.increment-button:first-of-type {
  margin: 0;
}

.increment-button:hover {
  background-color: rgb(243, 243, 243);
  font-weight: 500;
  border: none;
  color: #0a0a0a;
}

.increment-number {
  text-align: center;
  margin: 0 0 0 .5rem;
  border: 1px solid rgb(243, 243, 243);
  border-radius: 1px;
  height: 2rem;
  width: 2rem;
  background-color: #0a0a0a;
  color: white;
}

.increment-number:hover {
  text-align: center;
  background-color: rgb(50, 50, 50);
  font-weight: 500;
  border: none;
}

.description {
  max-width: 35rem;
}

</style>
