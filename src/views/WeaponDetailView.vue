<template>
    <header>
        <Navbar />
    </header>
    <div id="weapon-details">
        <div class="container">
            <div v-if="weapon" class="row details">
                <div class="left-item col-md-6 col-12" data-aos="fade-right" data-aos-duration="500">
                    <span class="details-name">{{ weapon.displayName.toUpperCase() }}</span>
                    <span class="details-category">{{ weapon.category }}</span>
                    <p class="details-desc">{{ weapon.desc }}</p>
                    <div class="btn-details-compare mt-2 mb-3" @click="scrollTo()">COMPARE</div>
                    <img :src="weapon.displayIcon" alt="weapon" :class="weapon.category.replace(/\s+/g, '-').toLowerCase()">
                </div>
                <div class="right-item col-md-6 col-12" data-aos="fade-left" data-aos-duration="500">
                    <div class="stat-title">STATS</div>
                    <div class="details-stats mt-2">
                        <StatsWeapon :weapon="weapon" />
                    </div>
                </div>
            </div>

            <div class="details-compare" ref="compareEl">
                <DetailsCompare v-if="ready" />
            </div>            
        </div>
    </div>
</template>

<script setup>
    import { useRoute } from 'vue-router'
    import { onMounted, ref, useTemplateRef } from 'vue'
    import { storeToRefs } from 'pinia'
    import { useWeaponDetailsStore } from '@/stores/weapon-details'
    import { useWeaponsCompareStore } from '@/stores/weapons-compare'
    import Navbar from '@/components/Navbar.vue'
    import StatsWeapon from '@/components/weapons/StatsWeapon.vue'
    import DetailsCompare from '@/components/weapons/compare/DetailsCompare.vue'

    const route = useRoute()
    const weaponDetailsStore = useWeaponDetailsStore()
    const weaponsCompareStore = useWeaponsCompareStore()
    const ready = ref(false)

    const { weapon } = storeToRefs(weaponDetailsStore)
    const { getWeaponDetails, getHighestStats } = weaponDetailsStore
    const { getWeaponsCompare } = weaponsCompareStore

    const uuid = route.params.uuid 
    const compareEl = useTemplateRef('compareEl')

    function scrollTo(){
        compareEl.value.scrollIntoView({ behavior: 'smooth' })
    }

    onMounted(async () => {
        await getHighestStats()
        await getWeaponDetails(uuid)
        await getWeaponsCompare(uuid)
        ready.value = true
    })

</script>

<style>
    #weapon-details{
        /* background-image: url('../assets/images/valorant-bg-dark.jpg'); */
        background-color: #161d24;
        height:auto;
        color:white;
    }

    .details .left-item img{
        width:95%;
    }

    .details .left-item img.pistols{
        width:55%;
    }

    .details .left-item, .details .right-item{
        height:100vh;
        display: flex;
        justify-content: center;
        flex-direction: column;
    }

    .details .right-item{
        display: flex;
        align-items: center;
        padding-left: 30px;
        padding-top: 75px;
    }

    .left-item span.details-name{
        font-size: 40px;
        font-family: 'Anton', sans-serif;
        letter-spacing: 1.4px;
    }

    .left-item span.details-category{
        font-size: 23px;
        font-weight: 300;
    }

    .left-item p.details-desc{
        width:80%;
        font-size: 16px;
        font-weight: 200;
    }

    .left-item .btn-details-compare{
        padding:10px;
        border:0.1px solid white;
        color:white;
        width:25%;
        text-align: center;
        font-size: 20px;
        cursor: pointer;
    }

    .left-item .btn-details-compare:hover{
        background: #FF445A;
    }

    .right-item .stat-title{
        font-size: 23px;
        font-weight: 500;
    }

    .right-item .details-stats{
        width:80%;
    }

    .details-stats label, .details-compare{
        font-size: 17px;
        font-weight: 200;
    }

    .details-compare{
        min-height: 100vh;
        padding-top: 75px;
        justify-content: center;
        display: flex;
        flex-direction: column;
        position: relative;
    }

    .details-compare .compare-title{
        flex-basis: 10%;
        display: flex;
        width: 100%;
    }

    .compare-title span{
        font-size: 25px;
        font-weight:500;
        margin-bottom: 20px;
        letter-spacing: 2px;
        margin-left: auto;
        margin-right: auto;
        
    }

    .details-compare .compare{
        flex-basis:90%;
    }

    .compare .item-compare{
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        height:100%;
    }

    .item-compare h2{
        border:1px solid white;
        padding:15px 40px ;
    }

    .item-compare img{
        height:80px;
    }

    .item-compare span.stat-title{
        font-size: 18px;
        font-weight: 200;
        letter-spacing: 1px;
    }

    .item-compare .details-stats-compare{
        width:100%;
        display: flex;
        flex-direction: column;
        align-items: center;
    }

    .left-item-compare span.left-weapon-name{
        font-size: 20px;
        font-weight: 400;
        width:75%;
        text-align: center;
        margin-bottom: 30px;
        letter-spacing: 2px;
    }

    .right-item-compare .control-group{
        width:40%;
        margin-bottom: 20px;
    }

    .item-compare-selected{
        width:100%;
        display: flex;
        flex-direction: column;
        align-items: center;
    }

    .details-stats-compare .stat{
        width:70%;
        position: relative;
    }

    .details-stats-compare .stat.opacity{
        opacity: 0.2;
    }

    .details-stats-compare meter {
        /* The gray background in Firefox */
        display: block;
        margin-bottom: 1em;
        width: 100%;
        border-radius: 0px !important;
    }

    meter {
        /* The gray background in Firefox */
        display: block;
        margin-bottom: 1em;
        width: 100%;
        border-radius: 0px !important;
        -webkit-transition: all 0.5s ease-in-out;
        transition: all 0.5s ease-in-out;
    }
    
    meter::-webkit-meter-optimum-value {
        background: #FF445A;
        border-radius: 0px;
    }
    
    meter::-webkit-meter-bar{
        border-radius: 0px;
        border:0 solid white;
    }

    @media screen and (max-width:768px) and (min-width:100px){
        .details .left-item, .details .right-item{
            height:auto;
        }

        .details .left-item{
            padding-top: 75px;
        }

        .left-item .btn-details-compare{
            width:30%;
            font-size: 12px;
            letter-spacing: 2px;
        }

        .details .right-item{
            padding-top: 25px;
            padding-left: 0;
            padding-right: 0;
        }

        .right-item .details-stats{
            width:90%;
        }

        .compare{
            flex-direction: column-reverse;
        }

        .item-compare img{
            width:80%;
            height: auto;
        }

        .details-stats-compare .stat{
            width:90%;
        }
    }
</style>