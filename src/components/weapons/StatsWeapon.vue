<template>
    <div class="stat mb-2">
        <label for="fire-rate">Fire Rate</label>
        <span class="ms-2">(<b>{{ weapon.weaponStats.fireRate }}</b>/ {{ maxStats.fireRate }}</span>)<br>
        <meter id="fire-rate" :value="weapon.weaponStats.fireRate" :max="maxStats.fireRate"></meter>
    </div>
    <div class="stat mb-2">
        <label for="equip-time">Equip Time</label>
        <span class="ms-2">(<b>{{ weapon.weaponStats.equipTimeSeconds }}</b> / {{ maxStats.equipTimeSeconds }}</span>)<br>
        <meter id="equip-time" :value="weapon.weaponStats.equipTimeSeconds" :max="maxStats.equipTimeSeconds"></meter> 
    </div>
    <div class="stat mb-2">
        <label for="reload-time">Reload Time</label>
        <span class="ms-2">(<b>{{ weapon.weaponStats.reloadTimeSeconds }}</b> / {{ maxStats.reloadTimeSeconds }}</span>)<br>
        <meter id="reload-time" :value="weapon.weaponStats.reloadTimeSeconds" :max="maxStats.reloadTimeSeconds"></meter> 
    </div>
    <div class="stat mb-2">
        <label for="magazine">Magazine</label>
        <span class="ms-2">(<b>{{ weapon.weaponStats.magazineSize }}</b> / {{ maxStats.magazineSize }}</span>)<br>
        <meter id="magazine" :value="weapon.weaponStats.magazineSize" :max="maxStats.magazineSize"></meter>
    </div>
    <div class="stat mb-2">
        <label for="head-damage">Head Damage</label>
        <span class="ms-2">(<b>{{ weapon.weaponStats.headDamage }}</b> / {{ maxStats.headDamage }}</span>)<br>
        <meter id="head-damage" :value="weapon.weaponStats.headDamage" :max="maxStats.headDamage"></meter>
    </div>
    <div class="stat mb-2">
        <label for="body-damage">Body Damage</label>
        <span class="ms-2">(<b>{{ weapon.weaponStats.bodyDamage }}</b> / {{ maxStats.bodyDamage }}</span>)<br>
        <meter id="body-damage" :value="weapon.weaponStats.bodyDamage" :max="maxStats.bodyDamage"></meter>
    </div>
    <div class="stat mb-2">
        <label for="leg-damage">Leg Damage</label>
        <span class="ms-2">(<b>{{ weapon.weaponStats.legDamage }}</b> / {{ maxStats.legDamage }}</span>)<br>
        <meter id="leg-damage" :value="weapon.weaponStats.legDamage" :max="maxStats.legDamage"></meter>
    </div>
</template>

<script setup>
    import { useWeaponDetailsStore } from '@/stores/weapon-details';
    import { storeToRefs } from 'pinia';

    const { weapon } = defineProps({
        weapon: Object
    })

    const weaponDetailsStore = useWeaponDetailsStore();

    const { maxStats } = storeToRefs(weaponDetailsStore)
</script>