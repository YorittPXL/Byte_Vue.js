// Functies van Pinia Importeren.
import { defineStore } from "pinia";
import productsData from '@/assets/products.json'; // Pad naar het JSON-bestand

// Export const -> Een constante om de store te exporteren naar de components.

export const useProductsStore = defineStore('products', {

    state: () => ({
        products: productsData,
    }),

    actions: {
        getProductById(productId) {
        // Product ophalen op basis van het ID
        return this.products.find(product => product.id == productId);
        },
        getTopProducts() {
            // Producten sorteren -> In nieuwe variabele.
            const sortedProducts = [...this.products].sort((a, b) => b.stock - a.stock);
            // De eerste 4 producten slicen.
            return sortedProducts.slice(0, 4);
        },
        getAllProducts() {
            // Alle producten
            const allProducts = this.products;
            // Alle producten terugsturen
            return allProducts;
        },
    },


    getters: {
        productCount(state) {
            return state.products.length;
        },
    }

})
