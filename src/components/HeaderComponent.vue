<script>
import {useUserStore} from '@/stores/userStore.js';
import {useCartStore} from '@/stores/cartStore.js';

export default {
  data() {
    return {
      // UserStore binnenhalen.
      userStore: useUserStore(),
      // cartStore binnenhalen.
      cartStore: useCartStore(),
      // Navbar links:
      brandLink: 'Byte',
      linkProductsText: 'Producten',
      linkCartText: 'Winkelkar',
      linkLoginText: 'Log in',
      linkLogoutText: 'Log uit',
      userLoggedIn: false,
    }
  },
  methods: {
    logout() {
      alert('Je bent succesvol uitgelogd!');
      this.userStore.logout();
      // Bij logout terug automatisch naar home via de router.
      this.$router.push('/');
    },
  },
  props: {
    mainTitle: String,
    subTitle: String
  }
}
</script>

<template>
  <nav class="navbar bg-darkest container-fluid">
    <div class="navbar-brand">
      <router-link to="/" class="brand-link">{{ brandLink }}</router-link>
    </div>
    <div class="navbar-links">
      <ul class="navbar-list">
        <li class="navbar-listitem">
          <router-link to="/products" class="navbar-link">{{ linkProductsText }}</router-link>
        </li>
        <li class="navbar-listitem">
          <router-link to="/cart" class="navbar-link">{{ linkCartText }}<span
              class="cart-items-count"> ({{ cartStore.cartItems.length }})</span></router-link>
        </li>
        <li class="navbar-listitem">
          <router-link v-if="!userStore.isLoggedIn" to="/login" class="login-button"><i class="fas fa-user-circle"></i>
            {{ linkLoginText }}
          </router-link>
          <button v-else @click="logout" class="login-button"><i class="fas fa-user-circle"></i> {{ linkLogoutText }}
          </button>
        </li>
      </ul>
    </div>
  </nav>
</template>

