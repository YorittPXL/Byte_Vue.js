<script>
import {useProductsStore} from '@/stores/productsStore.js';

export default {
  data() {
    return {
      productsStore: useProductsStore(),
      orderButtonText: "Koop nu",
    }
  },
  computed: {
    allProducts() {
      return this.productsStore.getAllProducts()
    }
  },
  props: {},
}
</script>

<template>
  <div class="cards-wrapper bg-black">
    <div v-for="product in allProducts" class="card">
      <div class="card-overlay">
        <h1 class="card-overlay-heading">{{ product.title }}</h1>
        <p class="card-overlay-paragraph">{{ '€ ' + product.price }}</p>
        <router-link :to="'/ProductDetail/' + product.id" type="button" class="card-overlay-button">{{
            orderButtonText
          }}
        </router-link>
      </div>
      <img class="card-image" :src="product.image" :alt="product.title">
    </div>
  </div>
</template>