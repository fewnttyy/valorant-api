import { ref } from 'vue'
import axios from 'axios'
import { defineStore } from 'pinia'
import weaponDesc from '@/stores/weapons-desc.js'

export const useWeaponsStore = defineStore('weapons', () => {
    const categories = ref([])

    const weapons = ref ([])

    async function getWeapons() {

        if (categories.value.length > 0 && weapons.value.length > 0) {
            // console.log('Weapons data already exists. Skipping API call.');
            return;
        }
        try{
            const response = await axios.get('https://valorant-api.com/v1/weapons')

            const weaponsJson = response.data.data.map((weapon) => ({
                uuid: weapon.uuid,
                displayName: weapon.displayName,
                displayIcon: weapon.displayIcon,
                category: weapon.shopData === null ? 'Melee' : weapon.shopData.category,
                shortDesc: weaponDesc.find((item)=>item.uuid === weapon.uuid).shortDesc,
                longDesc: weaponDesc.find((item)=>item.uuid === weapon.uuid).longDesc
            }))

            weapons.value = weaponsJson

            categories.value = [...new Set(weaponsJson
                .map((weapon) => weapon.category))];
            
        }catch (error) {
            console.log(error)
        }
    }

    return { categories, weapons, getWeapons }
})