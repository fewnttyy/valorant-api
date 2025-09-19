import { ref } from "vue";
import axios from "axios";
import weaponDesc from "./weapons-desc";
import { defineStore } from "pinia";

export const useWeaponDetailsStore = defineStore('weapon-details', () => {
    
    const weapon = ref(null)

    const maxStats = ref(null)

    async function getWeaponDetails(uuid) {
        try{
            const response = await axios.get(`https://valorant-api.com/v1/weapons/${uuid}`)
            const data = response.data.data
            weapon.value = {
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

    async function getHighestStats() {
        try{
            const response = await axios.get('https://valorant-api.com/v1/weapons')
            maxStats.value = response.data.data.filter((item) => item.weaponStats !== null).map((item) => ({
                fireRate: item.weaponStats.fireRate,
                equipTimeSeconds: item.weaponStats.equipTimeSeconds,
                reloadTimeSeconds: item.weaponStats.reloadTimeSeconds,
                magazineSize: item.weaponStats.magazineSize,
                headDamage: item.weaponStats.damageRanges[0].headDamage,
                bodyDamage: item.weaponStats.damageRanges[0].bodyDamage,
                legDamage: item.weaponStats.damageRanges[0].legDamage,
            }))
            .reduce((totalValue, currValue)=>{
                return {
                  fireRate: totalValue.fireRate >= currValue.fireRate ? totalValue.fireRate : currValue.fireRate,
                  equipTimeSeconds: totalValue.equipTimeSeconds >= currValue.equipTimeSeconds ? totalValue.equipTimeSeconds : currValue.equipTimeSeconds,
                  reloadTimeSeconds: totalValue.reloadTimeSeconds >= currValue.reloadTimeSeconds ? totalValue.reloadTimeSeconds : currValue.reloadTimeSeconds,
                  magazineSize: totalValue.magazineSize >= currValue.magazineSize ? totalValue.magazineSize : currValue.magazineSize,
                  headDamage: totalValue.headDamage >= currValue.headDamage ? totalValue.headDamage : currValue.headDamage,
                  bodyDamage: totalValue.bodyDamage >= currValue.bodyDamage ? totalValue.bodyDamage : currValue.bodyDamage,
                  legDamage: totalValue.legDamage >= currValue.legDamage ? totalValue.legDamage : currValue.legDamage,
                }
            })
        }catch (error) {
            console.log('Failed to get highest stats weapon: ', error)
        }
    }

    return { weapon, maxStats, getWeaponDetails, getHighestStats }
})