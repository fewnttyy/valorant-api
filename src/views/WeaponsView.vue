<template>
    <header>
        <Navbar />
    </header>
    <div id="weapons">
        <div class="container weapons-list">
            <div v-for="(category, index) in categories" :key="index" class="weapon-category">
                <div class="text-header" data-aos="fade-up" data-aos-duration="500">
                    <h1>{{ category.toUpperCase() }}</h1>
                </div>
                <div class="row weapon-row">
                    <template v-for="(weapon, index) in weapons" :key="index">
                        <div v-if="category == weapon.category" class="col-12 col-md-6 weapon-col" data-aos="fade-up" data-aos-duration="600">
                            <div class="weapon-name">
                                <h2>{{ weapon.displayName.toUpperCase() }}</h2>
                            </div>
                            <div class="weapon-image">
                                <img class="pistols" :src="weapon.displayIcon" alt="weapon-image">
                            </div>
                            <div class="weapon-desc">
                                {{ weapon.shortDesc }}
                            </div>
                            <div class="weapon-hover">
                                <div class="weapon-hover-name">
                                    {{ weapon.displayName.toUpperCase() }}
                                </div>
                                <div class="weapon-hover-desc">
                                    {{ weapon.longDesc }}
                                </div>
                                <div v-if="weapon.category !== 'Melee'" class="weapon-hover-button">
                                    <router-link :to="{ name: 'weapon-details', params: { uuid: weapon.uuid } }" custom v-slot="{ navigate }">
                                        <div class="btn-details" @click="navigate">
                                            SEE DETAILS
                                        </div>
                                    </router-link>
                                </div>
                            </div>
                        </div>
                    </template>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
    import Navbar from '@/components/Navbar.vue'
    import { RouterLink } from 'vue-router'
    import { onMounted } from 'vue'
    import { useWeaponsStore } from '@/stores/weapons'
    import { storeToRefs } from 'pinia'

    const weaponsStore = useWeaponsStore()

    const { categories, weapons } = storeToRefs(weaponsStore)

    const { getWeapons } = weaponsStore

    onMounted(async () => {
        await getWeapons()
    })
</script>

<style scoped>
    .weapons-list{
        border-left:0.3px solid #4b4b4b2f;
        height:auto;
        padding-top: 60px;
        padding-left: 0px;
    }

    .weapon-category .text-header{
        padding-top: 25px;
        padding-bottom: 25px;
        padding-left: 10px;
        border-bottom:0.3px solid #4b4b4b2f ;
    }

    .text-header h1, .weapon-name h2{
        font-family: 'Anton', sans-serif;
    }

    .text-header h1{
        margin:0;
        padding:0;
    }

    .weapon-row{
        margin:0;
        height:auto;
        /* padding:0; */
    }

    .weapon-col{
        overflow: hidden;
        padding:0;
        display: flex;
        height:350px;
        flex-direction: column;
        justify-content: space-around;
        border-right:0.3px solid #4b4b4b2f ;
        border-bottom:0.3px solid #4b4b4b2f;
        position: relative;
    }

    .weapon-name, .weapon-desc{
        padding-left: 15px;
        font-size: 16px;
        font-weight: 200;
    }

    .weapon-image{
        flex-basis: 40%;
        display: flex;
        
        justify-content: center;
    }

    .weapon-image img{
        width:85%;
        align-self: center;
    }

    .weapon-image img.pistols{
        width:40%;
    }

    .weapon-hover{
        padding-left:20px;
        padding-right: 20px;
        position: absolute;
        color:white;
        left:-100%;
        background:#ff445af1 ;
        display: flex;
        flex-direction: column;
        justify-content: space-around;
        width:100%;
        height:100%;
        -webkit-transition: all 0.25s ease;
        transition: all 0.25s ease;
    }

    .weapon-col:hover .weapon-hover{
        left:0;
    }

    .weapon-hover .weapon-hover-name{
        font-family: 'Anton', sans-serif;
        font-size: 50px;
    }

    .weapon-col:hover .weapon-name, .weapon-col:hover .weapon-desc{
        opacity: 0;
    }

    .weapon-hover .weapon-hover-desc{
        width:70%;
        font-size: 16px;
        font-weight: 200;
    }

    .weapon-hover-button{
        display: flex;
        justify-content:space-between

    }

    .btn-details, .btn-compare{
        width:48%;
        height:50px;
        border:1px solid white;
        display: flex;
        justify-content: center;
        align-items: center;
        cursor: pointer;
    }

    .btn-details:hover, .btn-compare:hover{
        background: white;
        color:#ff445af1;
    }

    @media screen and (max-width:768px) and (min-width:100px){
        .weapons-list{
            padding-left:0;
            padding-right: 0;
        }

        .weapon-image{
            flex-basis: 0;
        }

        .weapon-image img{
            width:90%;
        }
    }
</style>