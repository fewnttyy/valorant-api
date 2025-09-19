<template>
    <span class="left-weapon-name">{{ weapon.displayName.toUpperCase() }}</span>
    <img :src="weapon.displayIcon" alt="" class="mb-4">
    <div class="stat-title">STATS</div>
    <div class="details-stats-compare mt-2">
        <div class="stat mb-2" :class="compare && weapon.weaponStats.fireRate < weaponCompareDetails.weaponStats.fireRate ? 'opacity' : ''">
            <label for="fire-rate">Fire Rate</label>
            <span class="ms-2">(<b>{{ weapon.weaponStats.fireRate }}</b>/ {{ maxStats.fireRate }}</span>)<br>
            <meter id="fire-rate" :value="weapon.weaponStats.fireRate" :max="maxStats.fireRate"></meter>
        </div>
        <div class="stat mb-2" :class="compare && weapon.weaponStats.equipTimeSeconds < weaponCompareDetails.weaponStats.equipTimeSeconds ? 'opacity' : ''">
            <label for="equip-time">Equip Time</label>
            <span class="ms-2">(<b>{{ weapon.weaponStats.equipTimeSeconds }}</b> / {{ maxStats.equipTimeSeconds }}</span>)<br>
            <meter id="equip-time" :value="weapon.weaponStats.equipTimeSeconds" :max="maxStats.equipTimeSeconds"></meter> 
        </div>
        <div class="stat mb-2" :class="compare && weapon.weaponStats.reloadTimeSeconds < weaponCompareDetails.weaponStats.reloadTimeSeconds ? 'opacity' : ''">
            <label for="reload-time">Reload Time</label>
            <span class="ms-2">(<b>{{ weapon.weaponStats.reloadTimeSeconds }}</b> / {{ maxStats.reloadTimeSeconds }}</span>)<br>
            <meter id="reload-time" :value="weapon.weaponStats.reloadTimeSeconds" :max="maxStats.reloadTimeSeconds"></meter> 
        </div>
        <div class="stat mb-2" :class="compare && weapon.weaponStats.magazineSize < weaponCompareDetails.weaponStats.magazineSize ? 'opacity' : ''">
            <label for="magazine">Magazine</label>
            <span class="ms-2">(<b>{{ weapon.weaponStats.magazineSize }}</b> / {{ maxStats.magazineSize }}</span>)<br>
            <meter id="magazine" :value="weapon.weaponStats.magazineSize" :max="maxStats.magazineSize"></meter>
        </div>
        <div class="stat mb-2" :class="compare && weapon.weaponStats.headDamage < weaponCompareDetails.weaponStats.headDamage ? 'opacity' : ''">
            <label for="head-damage">Head Damage</label>
            <span class="ms-2">(<b>{{ weapon.weaponStats.headDamage }}</b> / {{ maxStats.headDamage }}</span>)<br>
            <meter id="head-damage" :value="weapon.weaponStats.headDamage" :max="maxStats.headDamage"></meter>
        </div>
        <div class="stat mb-2" :class="compare && weapon.weaponStats.bodyDamage < weaponCompareDetails.weaponStats.bodyDamage ? 'opacity' : ''">
            <label for="body-damage">Body Damage</label>
            <span class="ms-2">(<b>{{ weapon.weaponStats.bodyDamage }}</b> / {{ maxStats.bodyDamage }}</span>)<br>
            <meter id="body-damage" :value="weapon.weaponStats.bodyDamage" :max="maxStats.bodyDamage"></meter>
        </div>
        <div class="stat mb-2" :class="compare && weapon.weaponStats.legDamage < weaponCompareDetails.weaponStats.legDamage ? 'opacity' : ''">
            <label for="leg-damage">Leg Damage</label>
            <span class="ms-2">(<b>{{ weapon.weaponStats.legDamage }}</b> / {{ maxStats.legDamage }}</span>)<br>
            <meter id="leg-damage" :value="weapon.weaponStats.legDamage" :max="maxStats.legDamage"></meter>
        </div>            
    </div>
</template>

<script setup>
    import { useWeaponDetailsStore } from '@/stores/weapon-details';
    import { useWeaponsCompareStore } from '@/stores/weapons-compare';
    import { storeToRefs } from 'pinia';

    const { compare } = defineProps({
        compare: Boolean
    })

    const weaponDetails = useWeaponDetailsStore()
    const weaponsCompare = useWeaponsCompareStore()

    const { weapon, maxStats } = storeToRefs(weaponDetails)
    const { weaponCompareDetails } = storeToRefs(weaponsCompare)
    
</script>