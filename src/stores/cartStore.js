import {defineStore} from 'pinia';


export const useCartStore = defineStore('cart', {
    state: () => ({
        cartItems: [],
    }),
    getters: {
        // Voor de totale prijs van items in het winkelmandje te berekenen
        totalAmount() {
            return this.cartItems.reduce((total, item) => total + item.price * item.quantity * (1 + item.vatRate / 100), 0);
        },
        totalAmountWithoutTax() {
            return this.cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
        },
    },
    actions: {

        // Actie om een product aan het winkelmandje toe te voegen
        addToCart(item) {
            const existingItem = this.cartItems.find(cartItem => cartItem.id === item.id);

            const totalRequested = existingItem
                ? existingItem.quantity + item.quantity
                : item.quantity;

            if (totalRequested > item.stock) {
                alert(`Niet genoeg voorraad beschikbaar. Huidige stock: ${item.stock}`);
                return;
            }

            if (existingItem) {
                existingItem.quantity += item.quantity;
            } else {
                this.cartItems.push(item);
            }

            alert(`${item.title} is succesvol toegevoegd aan je winkelmandje.`);
        }
        ,


        // Actie om een product uit het winkelmandje te verwijderen
        removeFromCart(productId) {
            this.cartItems = this.cartItems.filter(item => item.id !== productId);
        },

        // Actie om de hoeveelheid van en item in het winkelmandje te wijzigen
        updateQuantity(productId, newQuantity) {
            const itemToUpdate = this.cartItems.find(item => item.id === productId);

            if (itemToUpdate) {
                itemToUpdate.quantity = newQuantity;
            }
        },
        // Actie om het hele winkelmandje leeg te maken
        clearCart() {
            this.cartItems = [];
        },
    },
});