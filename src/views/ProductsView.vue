<script>
import {useProductsStore} from '@/stores/productsStore.js';
import HeaderComponent from "@/App.vue";

export default {
  components: {HeaderComponent},
  data() {
    return {
      detailButtonText: 'details',
      currentPage: 1,
      itemsPerPage: 8,
      selectedFilters: [], // meerdere filters tegelijk, daarom arry
    };
  },
  computed: {
    productsStore() {
      return useProductsStore();
    },
    allProducts() {
      return this.productsStore.getAllProducts();
    },
    uniqueCategories() {
      const categories = [];
      this.allProducts.forEach((product) => {
        if (!categories.includes(product.category)) {
          categories.push(product.category);
        }
      });

      categories.push('5 Sterren');

      return categories;
    },

    // filtert op meerdere geselecteerde filters tegelijk
    filteredProducts() {
      if (this.selectedFilters.length === 0) {
        return this.allProducts;
      }

      return this.allProducts.filter(product => {
        return this.selectedFilters.some(filter => {
          if (filter === '5 Sterren') {
            return product.rating === 5;
          }
          return product.category === filter;
        });
      });
    },

    paginatedProducts() {
      const start = (this.currentPage - 1) * this.itemsPerPage;
      const end = start + this.itemsPerPage;
      return this.filteredProducts.slice(start, end);
    },
    totalPages() {
      return Math.ceil(this.filteredProducts.length / this.itemsPerPage);
    },
  },
  methods: {

    applyFilter(category) {
      // toggle filters in array, en reset bij 'all'
      if (category === 'all') {
        this.selectedFilters = [];
      } else {
        const index = this.selectedFilters.indexOf(category);
        if (index > -1) {
          this.selectedFilters.splice(index, 1); // Verwijder filter
        } else {
          this.selectedFilters.push(category); // Voeg toe
        }
      }
      this.currentPage = 1;
    },

    changePage(page) {
      if (page === 'prev' && this.currentPage > 1) {
        this.currentPage--;
      } else if (page === 'next' && this.currentPage < this.totalPages) {
        this.currentPage++;
      } else if (typeof page === 'number') {
        this.currentPage = page;
      }
    },
  },
};
</script>


<template>
  <div>
    <div class="container-fluid bg-darkest mt-0 pt-xl">
      <section class="gallery_header bg-darkest pt-xl">
        <p class="txt-body_md">Jouw digitale computerbestemming.<br></p>
        <h3 class="txt-title_sm">Ontdek onze producten:</h3>
      </section>

      <div class="container-fluid products-wrapper bg-darkest mx-auto">
        <aside class="filter-menu">
          <h2 class="filter-title">Zoekfilter</h2>
          <ul class="filter-list">
            <li class="filter-listitem" :class="{ 'filter-active': selectedFilter === 'all' }">
              <a @click="applyFilter('all')" class="filter-toggle" href="#">Alles</a>
            </li>
            <li
                class="filter-listitem"
                v-for="category in uniqueCategories"
                :key="category"
                :class="{ 'filter-active': selectedFilters.includes(category) }"
            >

              <a @click="applyFilter(category)" class="filter-toggle" href="#">
                {{ category }}
              </a>
            </li>
          </ul>
        </aside>


        <main class="product-list">
          <div v-for="product in paginatedProducts" :key="product.id" class="product-card">
            <img :src="product.image" :alt="product.title">
            <div class="card-info">
              <div class="card-txt">
                <h3 class="product-name">{{ product.title }}</h3>
                <p class="product-price">{{ '€ ' + product.price }}</p>
              </div>
              <router-link :to="'/ProductDetail/' + product.id" type="button" class="details-button">
                {{ detailButtonText }}
              </router-link>
            </div>
          </div>
        </main>
      </div>

      <nav class="pagination bg-darkest">
        <a @click="changePage('prev')" class="pagination-item" href="#">&laquo;</a>
        <a v-for="page in totalPages" :key="page" @click="changePage(page)" :class="{ 'active': currentPage === page }"
           class="pagination-item" href="#">
          {{ page }}
        </a>
        <a @click="changePage('next')" class="pagination-item" href="#">&raquo;</a>
      </nav>
    </div>
  </div>
</template>

<style>
.filter-active a {
  font-weight: bold;
  color: white;
  padding: 0.5rem;
  border: solid 1px white;
  border-radius: 10px;
}

</style>
