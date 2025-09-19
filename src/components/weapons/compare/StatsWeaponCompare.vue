<template>
    <img :src="weaponCompareDetails.displayIcon" alt="" class="mb-4">
        <div class="stat-title">STATS</div>
        <div class="details-stats-compare mt-2">
            <div class="stat mb-2" :class="{'opacity': weapon.weaponStats.fireRate > weaponCompareDetails.weaponStats.fireRate}">
                <label for="fire-rate">Fire Rate</label>
                <span class="ms-2">(<b>{{ weaponCompareDetails.weaponStats.fireRate }}</b>/ {{ maxStats.fireRate }}</span>)<br>
                <meter id="fire-rate" :value="weaponCompareDetails.weaponStats.fireRate" :max="maxStats.fireRate"></meter>
            </div>
            <div class="stat mb-2" :class="{'opacity': weapon.weaponStats.equipTimeSeconds > weaponCompareDetails.weaponStats.equipTimeSeconds}">
                <label for="equip-time">Equip Time</label>
                <span class="ms-2">(<b>{{ weaponCompareDetails.weaponStats.equipTimeSeconds }}</b> / {{ maxStats.equipTimeSeconds }}</span>)<br>
                <meter id="equip-time" :value="weaponCompareDetails.weaponStats.equipTimeSeconds" :max="maxStats.equipTimeSeconds"></meter> 
            </div>
            <div class="stat mb-2" :class="{'opacity': weapon.weaponStats.reloadTimeSeconds > weaponCompareDetails.weaponStats.reloadTimeSeconds}">
                <label for="reload-time">Reload Time</label>
                <span class="ms-2">(<b>{{ weaponCompareDetails.weaponStats.reloadTimeSeconds }}</b> / {{ maxStats.reloadTimeSeconds }}</span>)<br>
                <meter id="reload-time" :value="weaponCompareDetails.weaponStats.reloadTimeSeconds" :max="maxStats.reloadTimeSeconds"></meter> 
            </div>
            <div class="stat mb-2" :class="{'opacity': weapon.weaponStats.magazineSize > weaponCompareDetails.weaponStats.magazineSize}">
                <label for="magazine">Magazine</label>
                <span class="ms-2">(<b>{{ weaponCompareDetails.weaponStats.magazineSize }}</b> / {{ maxStats.magazineSize }}</span>)<br>
                <meter id="magazine" :value="weaponCompareDetails.weaponStats.magazineSize" :max="maxStats.magazineSize"></meter>
            </div>
            <div class="stat mb-2" :class="{'opacity': weapon.weaponStats.headDamage > weaponCompareDetails.weaponStats.headDamage}">
                <label for="head-damage">Head Damage</label>
                <span class="ms-2">(<b>{{ weaponCompareDetails.weaponStats.headDamage }}</b> / {{ maxStats.headDamage }}</span>)<br>
                <meter id="head-damage" :value="weaponCompareDetails.weaponStats.headDamage" :max="maxStats.headDamage"></meter>
            </div>
            <div class="stat mb-2" :class="{'opacity': weapon.weaponStats.bodyDamage > weaponCompareDetails.weaponStats.bodyDamage}">
                <label for="body-damage">Body Damage</label>
                <span class="ms-2">(<b>{{ weaponCompareDetails.weaponStats.bodyDamage }}</b> / {{ maxStats.bodyDamage }}</span>)<br>
                <meter id="body-damage" :value="weaponCompareDetails.weaponStats.bodyDamage" :max="maxStats.bodyDamage"></meter>
            </div>
            <div class="stat mb-2" :class="{'opacity': weapon.weaponStats.legDamage > weaponCompareDetails.weaponStats.legDamage}">
                <label for="leg-damage">Leg Damage</label>
                <span class="ms-2">(<b>{{ weaponCompareDetails.weaponStats.legDamage }}</b> / {{ maxStats.legDamage }}</span>)<br>
                <meter id="leg-damage" :value="weaponCompareDetails.weaponStats.legDamage" :max="maxStats.legDamage"></meter>
            </div>        
        </div>
</template>

<script setup>
    import { useWeaponDetailsStore } from '@/stores/weapon-details';
    import { useWeaponsCompareStore } from '@/stores/weapons-compare';
    import { storeToRefs } from 'pinia';

    const weaponDetails = useWeaponDetailsStore()
    const weaponsCompare = useWeaponsCompareStore()

    const { weapon, maxStats } = storeToRefs(weaponDetails)
    const { weaponCompareDetails } = storeToRefs(weaponsCompare)
</script>