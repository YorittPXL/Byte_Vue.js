<script>

//Store importeren.
import {useProductsStore} from '@/stores/productsStore.js';

export default {
  data() {
    return {
      galleryTitle: 'Wij beschikken over een breed aanbod.',
      gallerySubtitle: 'Onze nieuwste producten:',
      productsStore: useProductsStore(),
      orderButtonText: 'Koop nu',
    }
  },
  methods: {},
  computed: {
    // Voor de top 4 producten te krijgen.
    topProducts() {
      return this.productsStore.getTopProducts();
    },
  },
  props: {}
}
</script>

<template>

  <section class="index_newitems bg-black">

    <p class="txt-body_md pt-md">{{ galleryTitle }}<br></p>
    <h3 class="txt-title_sm pb-lg">{{ gallerySubtitle }}</h3>


    <div class="cards-wrapper bg-black">
      <div v-for="product in topProducts" :key="product.id" class="card">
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
  </section>

</template>