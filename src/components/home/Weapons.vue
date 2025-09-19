<template>
    <router-link to="/weapons" custom v-slot="{ navigate }">
        <div class="col-md-6 g-0 col-12 weapons" @click="navigate" role="link">
            <div class="particles-weapons">
                <div class="top-particles">
                    <div class="square-1"></div>
                    <div class="square-2"></div>
                    <div class="square-3"></div>
                </div>
                <div class="mid-particles">
                    <div class="square-1"></div>
                    <div class="square-2"></div>
                    <div class="line"></div>
                </div>
                <div class="bottom-particles">
                    <div class="square-1"></div>
                    <div class="square-2"></div>
                    <img class="white" src="../../assets/images/ic-weapons-white.png" alt="bg-ic-white">
                    <img class="grey" src="../../assets/images/ic-weapons-bg.png" alt="bg-ic">
                </div>
            </div>
            <div class="content-wrapper">
                <div class="header-text">
                    <h1>WEAPONS</h1>
                </div>
                <div class="image-wrapper">
                    <img src="../../assets/images/Weapon banner.png" alt="weapons">
                </div>    
            </div>
        </div>
    </router-link>
</template>

<script setup>
    import { RouterLink } from 'vue-router'
</script>