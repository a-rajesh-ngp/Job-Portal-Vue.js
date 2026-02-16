<template >
    <v-app-bar app color="primary" dark>
        <v-app-bar-title>Job Portal</v-app-bar-title>
        <v-spacer/>

        <template v-if="isLoggedIn && !isAdmin">
            <v-btn variant="text" @click="go('/jobs')">
                Jobs
            </v-btn>

            <v-btn variant="text" @click="go('/applications')">
                My Applications
            </v-btn>
        </template>

        <template v-if="isLoggedIn && isAdmin">
            <v-btn variant="text" @click="go('/admin/jobs')">
                Admin Jobs
            </v-btn>
        </template>

        <template v-if="isLoggedIn">
            <v-btn variant="text" @click="logout">
                Logout
            </v-btn>
        </template>

    </v-app-bar>
</template>

<script setup>
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';

const router = useRouter()
const authStore = useAuthStore()

const isLoggedIn = computed(() => authStore.isLoggedIn)
const isAdmin = computed(()=> authStore.isAdmin)

const logout = () => {
    authStore.logout()
    router.push('/login')
}

const go = (path) => {
    router.push(path)
}

</script>