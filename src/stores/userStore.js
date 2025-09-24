import {defineStore} from 'pinia';

export const useUserStore = defineStore('user', {
    state: () => ({
        isLoggedIn: false,
        userData: null,
        users: [
            {
                id: 1,
                username: 'gebruikersnaam',
                password: 'wachtwoord',
                name: 'Jos Goossens',
                address: 'Vildersstraat 22',
                city: 'Limburg',
                country: 'België'
            },
            {
                id: 2,
                username: 'gebruikersnaam2',
                password: 'wachtwoord2',
                name: 'Dirk Schouten',
                address: 'Vildersstraat 10',
                city: 'Limburg',
                country: 'België'
            },
        ],
    }),

    actions: {
        login(gegevens) {
            const foundUser = this.users.find(
                (user) => user.username === gegevens.username && user.password === gegevens.password
            );

            if (foundUser) {
                this.isLoggedIn = true;
                this.userData = foundUser;
            }
        },
        logout() {
            this.isLoggedIn = false;
            this.userData = null;
        },
    },
});