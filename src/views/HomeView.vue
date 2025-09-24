<script>
import HeaderComponent from '@/components/HeaderComponent.vue'
import FooterComponent from '@/components/FooterComponent.vue'
import ProductCardComponent from '@/components/ProductCardComponent.vue'
import PopularProductsComponent from '@/components/PopularProductsComponent.vue'
import ShowcaseComponent from '@/components/ShowcaseComponent.vue'
import HomeTransitionComponent from '@/components/HomeTransitionComponent.vue'


//Store importeren.
import {useProductsStore} from '@/stores/productsStore.js';

export default {
  data() {
    return {
      imageSource2: "src/assets/images/case_1.png",
      products: useProductsStore(),
    }
  },
  methods: {},
  computed: {},
  components: {
    HeaderComponent,
    FooterComponent,
    ProductCardComponent,
    PopularProductsComponent,
    ShowcaseComponent,
    HomeTransitionComponent,
  },
}
</script>

<template>

  <head>
    <link rel="stylesheet" href="https://use.fontawesome.com/releases/v5.5.0/css/all.css"
          integrity="sha384-B4dIYHKNBt8Bc12p+WXckhzcICo0wtJAoU8YZTY5qE0Id1GSseTk6S+L3BlXeVIU" crossorigin="anonymous">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  </head>

  <!-- Banner -->
  <ShowcaseComponent/>
  <!-- In de kijker (4 producten) -->
  <PopularProductsComponent/>
  <!-- About -->
  <HomeTransitionComponent/>


</template>

<style>


</style>
