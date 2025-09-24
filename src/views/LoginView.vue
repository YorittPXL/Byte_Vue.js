<script>
import HeaderComponent from '@/components/HeaderComponent.vue';
import {useUserStore} from '@/stores/userStore.js';

export default {
  data() {
    return {

      // Hier zitten de users in -> userStore.user
      userStore: useUserStore(),
      // Login
      isUsernameValid: true,
      isPasswordValid: true,

      welcome: 'Welkom',
      usernameLabel: 'Gebruikersnaam',
      usernameInput: '',
      passwordLabel: 'Wachtwoord',
      passwordInput: '', // Input begint leeg.
      formButtonText: 'Log in',
      forgotPasswordText: 'Wachtwoord vergeten?',

    }
  },
  methods: {
    submitForm() {
      // Controleerd de login vanuit de userStore
      let foundUser = null;
      foundUser = this.userStore.users.find(
          (user) => user.username == this.usernameInput && user.password === this.passwordInput
      );

      if (foundUser) {
        console.log('Ingelogde gebruiker:', foundUser.name);
        this.userStore.login(foundUser);
        console.log(this.userStore.isLoggedIn);
        this.$router.push('/cart');
      } else {
        console.error('Foute inloggegevens');
        alert('De gegevens wat je hebt ingegeven waren niet correct. Probeer opnieuw.');
      }
    },
    logout() {
      this.userStore.logout(); // Bij logout naar home.
      this.$router.push('/');
    },
  },
  computed: {
    addWelcome() {
      let welcomeText = '';
      welcomeText = this.welcome + ' ' + this.usernameInput;
      return welcomeText;
    }
  },
  components: {
    HeaderComponent,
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

  <HeaderComponent/>


  <div class="container-fluid login-frame">
    <form class="login-form" v-on:submit.prevent="submitForm()">
      <h3 v-if="usernameInput" class="txt-title_sm"> {{ addWelcome }}</h3>
      <h3 v-else class="txt-title_sm"> {{ welcome }}</h3>

      <label class="login-label" for="username">{{ usernameLabel }}</label>
      <input v-model="usernameInput" class="login-input_txt" type="text" placeholder="Gebruikersnaam" id="username"
             required>

      <label class="login-label" for="password">{{ passwordLabel }}</label>
      <input v-model="passwordInput" class="login-input_txt" type="password" placeholder="Wachtwoord" id="password"
             required>

      <button type="submit" class="button form-button" v-on:submit="submitForm()">{{ formButtonText }}</button>

      <!-- Forgot Password OF Uitloggen. -->
      <a v-if="userStore.isLoggedIn" @click="logout" class="form-link">Log uit</a>
      <a v-if="userStore.isLoggedOut" class="form-link" href="#"> {{ forgotPasswordText }}</a>
    </form>
  </div>

</template>

<style>


</style>

