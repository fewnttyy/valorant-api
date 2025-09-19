import axios from "axios";
import { ref, computed } from "vue";
import { defineStore } from "pinia";
import weaponDesc from "./weapons-desc";

export const useWeaponsCompareStore = defineStore('weapons-compare', () => {

    const weaponsCompare = ref(null)

    const weaponCompareDetails = ref(null)

    async function getWeaponsCompare(uuid) {
        try{
            const response = await axios.get('https://valorant-api.com/v1/weapons')

            weaponsCompare.value = response.data.data
                .filter((item)=>item.displayName !== 'Melee' && item.uuid !== uuid)
                .map((weapon)=>({
                    value: weapon.uuid,
                    category: weapon.shopData.category,
                    displayName: weapon.displayName,
                }))
            
        }catch (error) {
            console.log(error)
        }
    }

    //cari gimana caranya untuk grouping data yang bakal ditampilin di select option
    const groupedWeapons = computed(() => {
        if (!weaponsCompare) return {}
        
        return weaponsCompare.value.reduce((groups, weapon) => {

            const category = weapon.category || 'Melee'

            if (!groups[category]) {
                groups[category] = []
            }

            groups[category].push(weapon)
            return groups
        }, {})
    })

    async function getWeaponCompareDetails(uuid) {
        try{
            const response = await axios.get(`https://valorant-api.com/v1/weapons/${uuid}`)
            const data = response.data.data
            weaponCompareDetails.value = {
                uuid: data.uuid,
                displayName: data.displayName,
                displayIcon: data.displayIcon,
                cost: data.shopData.cost,
                category: data.shopData.category,
                desc: weaponDesc.find((item)=>item.uuid === data.uuid).longDesc,
                weaponStats: {
                    fireRate: data.weaponStats.fireRate,
                    equipTimeSeconds: data.weaponStats.equipTimeSeconds,
                    reloadTimeSeconds: data.weaponStats.reloadTimeSeconds,
                    magazineSize: data.weaponStats.magazineSize,
                    headDamage: data.weaponStats.damageRanges[0].headDamage,
                    bodyDamage: data.weaponStats.damageRanges[0].bodyDamage,
                    legDamage: data.weaponStats.damageRanges[0].legDamage,
                },
            }
        }catch (error) {
            console.log('Failed to get details weapon: ', error)
        }
    }

    return { weaponsCompare, weaponCompareDetails, groupedWeapons, getWeaponsCompare, getWeaponCompareDetails }
})