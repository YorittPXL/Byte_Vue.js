// Omgezette SCCS importeren
import '@/./assets/css/main.css'

// Vue importeren
import {createApp} from 'vue';

// Pinia importeren
import {createPinia} from 'pinia';

// Importeren Router uit index.JS
import router from './router';
import App from './App.vue';

// Importeren van bootstrap (Eerst probleem met het overschrijven van klassen omdat boostrap geimporteerd werd na scss -> Daarom import scss)
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap'

import '@/assets/scss/main.scss'


// App + Pinia aanmaken
const app = createApp(App);
const pinia = createPinia();

// app.use -> Betekent zeg tegen 'App' -> Gebruik router
app.use(router);
app.use(pinia);

// app mounten in id: #app -> zie div in index.html
app.mount('#app')