import { ref, computed } from 'vue'
import axios from 'axios'
import { defineStore } from 'pinia'

export const useAgentsStore = defineStore('agents', () => {

    const agents = ref([])

    const selectedAgent = computed(() => {
        if (agents.value.length === 0) return null
        
        const agent = agents.value.find(agent => agent.isSelected)
        const selected = agent || agents.value[0]
        
        return selected
    })

    const selectedAbility = computed(() => {
        if (!selectedAgent.value || !selectedAgent.value.abilities) {
            return null
        }
        
        const ability = selectedAgent.value.abilities.find(ability => ability.isSelected)
        const selected = ability || selectedAgent.value.abilities[0]
        
        return selected
    })

    async function getAgents() {

        if (agents.value.length > 0) {
            // console.log('Agents data already exists. Skipping API call.');
            return;
        }

        try{
            const response = await axios.get('https://valorant-api.com/v1/agents?isPlayableCharacter=true')
            agents.value = response.data.data.map((item, index) => ({
                index: index,
                uuid: item.uuid,
                displayName: item.displayName,
                description: item.description,
                displayIcon: item.displayIcon,
                fullPortrait: item.fullPortrait,
                role: item.role,
                abilities: item.abilities.map((ability, abilityIndex) => {
                    ability.isSelected = abilityIndex === 0
                    return ability
                }),
                isSelected: index === 0
            }))
        }catch (error) {
            console.log('Failed to get data agents: ', error)
        }
    }

    function selectAgent(uuid) {
        agents.value.forEach(agent => {
            agent.isSelected = (agent.uuid === uuid)
            if (agent.isSelected) {
                // Reset ability selection ke pertama saat ganti agent
                agent.abilities.forEach((ability, index) => {
                    ability.isSelected = (index === 0)
                })
            }
        })
    }

    function selectAbility(slot) {
        if (selectedAgent.value && selectedAgent.value.abilities) {
            selectedAgent.value.abilities.forEach(ability => {
                ability.isSelected = (ability.slot === slot)
            })
        }
    }

    return { agents, selectedAgent, selectedAbility, getAgents, selectAgent, selectAbility }
})