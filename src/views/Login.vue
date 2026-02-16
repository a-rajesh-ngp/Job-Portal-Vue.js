<template >
    <div class="login">
        <h2>Login</h2> <br>

        <v-btn color="primary" @click="loginAs(1)" >Login as Rajesh</v-btn> <br> <br>
        <v-btn color="primary" @click="loginAs(2)" >Login as Arun</v-btn> <br> <br>
        <v-btn color="primary" @click="loginAs(99)" >Login as Admin</v-btn>
    </div>
</template>

<script setup>
import { useAuthStore } from '../stores/auth';
import { useRouter } from 'vue-router';

const auth = useAuthStore()
const router = useRouter()

function loginAs(userId) {
    auth.login(userId)

    if(auth.isAdmin) {
        router.push('/admin/jobs')
    } else {
        router.push('/jobs')
    }
}

</script>