import { defineStore } from "pinia"; 
import { computed, ref } from "vue";

export const useAuthStore = defineStore('auth', () => {
    const user = ref(null)

    const users = ref([
        {id:1, name: 'Rajesh', email:'rajesh@gmail.com', role:'user'},
        {id:2, name: 'Arun', email:'arun@gmail.com', role: 'user'},
        {id:99, name: 'Admin', email:'admin@gmail.com', role: 'admin'}
    ])

    const isLoggedIn = computed(() => !!user.value)
    const isAdmin = computed(() => user.value?.role === 'admin')
    const currentUserId = computed(() => user.value?.id)

    function login(userId) {
        const found = users.value.find(u=> u.id === userId)
        if (!found) throw new Error('User not found')
        user.value = found
    }

    function getNameById(id) {
        return users.value.find(u=> u.id === id)?.name || id
    }

    function logout() {
        user.value = null
    }

    return {
        user,
        users,
        isLoggedIn,
        isAdmin,
        currentUserId,
        getNameById,
        login,
        logout
    }
})