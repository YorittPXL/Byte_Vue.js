<script>

export default {
  data() {
    return {
      bannerImage: "src/assets/images/darkbluebg.jpeg",
      bannerTitle: 'It \'s the way to',
      bannerSubtitle: 'Jouw digitale computerbestemming',
      buttonText: 'Ontdek ons aanbod'
    }
  },
  methods: {},
  computed: {},
  props: {},
}
</script>

<template>
  <section class="newitems">
    <img class="image-bkg" v-bind:src="bannerImage">
    <div class="overlay"></div>
    <div class="newitems-text">
      <h2 class="txt-heading_xl">{{ bannerTitle }}</h2>
      <p class="txt-body_md">{{ bannerSubtitle }}</p>
      <a>
        <router-link to="/products" class="heading-button">{{ buttonText }}</router-link>
      </a>
    </div>
  </section>
</template>