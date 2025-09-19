<template>
    <div class="compare-title text-center">
        <span>WEAPON COMPARISON</span>
    </div>
    <div class="row compare">
        <div class="col-md-6 col-12 item-compare left-item-compare" data-aos="fade-right" data-os-duration="500">
            <StatsWeaponDetail :compare="compare"  />
        </div>
        <div class="col-md-6 col-12 item-compare right-item-compare">
            <div class="control-group">
                    <select v-model="selectedWeapon" class="weapon-select" @change="selectedOption">
                    <option value="" disabled selected hidden>Select Weapon to Compare</option>
                    <optgroup v-for="(weapons, category) in groupedWeapons" :key="category" :label="category.toUpperCase()" class="optgroup">
                        <option v-for="weapon in weapons" :key="weapon.value" :value="weapon.value" class="option">
                            {{ weapon.displayName.toUpperCase() }}
                        </option>
                    </optgroup>
                </select>
            </div>
            <div class="item-compare-selected">
                <StatsWeaponCompare v-if="compare"/>
            </div>
        </div>
    </div>
</template>

<script setup>
    import { ref } from 'vue'
    import { useWeaponsCompareStore } from '@/stores/weapons-compare';
    import StatsWeaponDetail from './StatsWeaponDetail.vue';
    import StatsWeaponCompare from './StatsWeaponCompare.vue';
    import { storeToRefs } from 'pinia';

    const weaponCompare = useWeaponsCompareStore()

    const selectedWeapon = ref('')
    let compare = ref(false)

    const { groupedWeapons } = storeToRefs(weaponCompare)
    const { getWeaponCompareDetails } = weaponCompare

    async function selectedOption() {
        await getWeaponCompareDetails(selectedWeapon.value)
        compare.value = true
    }

    // console.log('grouped weapons: ', groupedWeapons.value)
</script>

<style scoped>
    .control-group .weapon-select{
        background: none !important;
    }

    .weapon-select {
        padding:10px !important;
        color:white !important;
        border-radius: 0 !important;
        font-size: 20px !important;
        text-align: center;
    }

    .weapon-select .option{
        color:black;
    }

    .weapon-select .optgroup{
        color: black;
        font-weight: bold;
    }
</style>