<template>
    <!-- NOTES -->
    <!-- custom: memberi tahu router-link untuk tidak render <a> otomatis -->
    <!-- v-slot="{ navigate }": memberi akses ke method navigate (fungsi untuk pindah route) -->
    <router-link to="/agents" custom v-slot="{ navigate }">
        <div class="col-md-6 col-12 g-0 agents" @click="navigate" role="link">
            <div class="particles-agents">
                <img src="../../assets/images/mici-ic-white.png" class="white" alt="mini-ic">
                <img src="../../assets/images/mici-ic.png" class="grey" alt="mini-ic">
                <div class="grey-square-wrapper">
                    <div class="square-1"></div>
                    <div class="square-2"></div>
                    <div class="square-3"></div>
                </div>
                <div class="text-red">
                    <span>
                        VLRT PR0T0C0L <br> MR0C - SWD - BR4
                    </span> 
                </div>
            </div>
            <div class="content-wrapper">
                <div class="header-text">
                    <h1>AGENTS</h1>
                </div>
                <div class="image-wrapper">
                    <img src="../../assets/images/agents-home.png" alt="agents" >
                </div>
            </div>  
        </div>
    </router-link>
</template>

<script setup>
    import { RouterLink } from 'vue-router';
</script>