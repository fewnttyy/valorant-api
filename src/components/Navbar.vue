<script setup>
    import { computed } from 'vue'
    import { RouterLink } from 'vue-router'

    const path = window.location.pathname

    const agentsActive = computed(() => {
        return path.includes('agents') ? 'active' : ''
    })

    const weaponsActive = computed(() => {
        return path.includes('weapon') ? 'active' : ''
    })
</script>

<template>
    <div class="navbar" data-aos="fade-down">
        <router-link to="/">HOME</router-link>
        <router-link to="/agents" :class="agentsActive">AGENTS</router-link>
        <router-link to="/weapons" :class="weaponsActive">WEAPONS</router-link>
    </div>
</template>

<style scoped>
    .navbar{
        background: #1C252E;
        width:100%;
        height:60px;
        position: fixed;
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 99;
    }

    .navbar a{
        display: inline;
        margin-right: 20px;
        font-family: 'Anton', sans-serif;
        cursor: pointer;
        letter-spacing: 1px;
        color:white;
        text-decoration: none;
        font-size: 20px;
        transition: all 0.3s;
    }

    .navbar a:hover{
        color: #FF445A;
    }

    .navbar a.active{
        color:#FF445A;
    }
</style>