<script>
export default {
  data() {
    return {
      socialMedia: {
        "facebook": "fab fa-facebook-square",
        "instagram": "fab fa-instagram",
        "youtube": "fab fa-youtube"
      },
      brandTitle: 'Byte',
      brandSubtitle: 'Jouw digitale bestemming.'
    }
  },
  props: {
    mainTitle: String,
    subTitle: String
  }
}
</script>


<template>


  <footer class="footer bg-primary">
    <div class="footer-header">
      <div>
        <h1 class="brand-title">{{ brandTitle }}</h1>
        <p class="brand-subtitle">{{ brandSubtitle }}</p>
      </div>
    </div>
    <div class="footer-social-media">
      <ul class="social-media">
        <li class="social-media-item"><a href="#" class="social-media-link"><i class="fab fa-facebook-square"></i></a>
        </li>
        <li class="social-media-item"><a href="#" class="social-media-link"><i class="fab fa-instagram"></i></a></li>
        <li class="social-media-item"><a href="#" class="social-media-link"><i class="fab fa-youtube"></i></a></li>
      </ul>
    </div>
    <div class="footer-contact">
      <p class="footer-contact-paragraph"><a href="tel:+32(0)479302155">+32 (0)479 30 21 55</a> | <a
          href="mailto:byte@helpdesk.be">byte@helpdesk.be</a></p>
    </div>
  </footer>

</template>