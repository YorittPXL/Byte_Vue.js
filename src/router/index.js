import {createRouter, createWebHistory} from 'vue-router'

import HomeView from '@/views/HomeView.vue'
import ProductsView from '@/views/ProductsView.vue'
import CartView from '@/views/CartView.vue'
import CheckoutView from '@/views/CheckoutView.vue'
import LoginView from '@/views/LoginView.vue'
import ConfirmationView from '@/views/ConfirmationView.vue'
import ProductDetailView from '@/views/ProductDetailView.vue'


const router = createRouter({
    history: createWebHistory(),

    routes: [
        {
            path: '/',
            component: HomeView,
        },
        {
            path: '/',
            redirect: '/home',
        },
        {
            path: '/cart',
            name: 'cart',
            component: CartView
        },
        {
            path: '/checkout',
            name: 'checkout',
            component: CheckoutView,
        },
        {
            path: '/products',
            name: 'products',
            component: ProductsView
        },

        {
            path: '/ProductDetail/:id',
            component: ProductDetailView
        },
        {
            path: '/login',
            name: 'login',
            component: LoginView
        },
        {
            path: '/success',
            name: 'Success',
            component: ConfirmationView,
            props: true
        },
    ]
})

export default router