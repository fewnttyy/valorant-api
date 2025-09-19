<template>
    <div class="select-agents" v-if="agents.length > 0">
        <div class="container p-md-0 character-select">
            <div class="overlay-bg">
                <div class="char-row">
                    <div v-for="agent in agents" :key="agent.uuid" class="char-col">
                        <img :id="agent.uuid" :src="agent.displayIcon" :class="{ 'active': agent.isSelected }" 
                            @click="selectAgent(agent.uuid)">
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
    import { useAgentsStore } from '@/stores/agents';
    import { storeToRefs } from 'pinia';

    const agentsStore = useAgentsStore()

    const { agents } = storeToRefs(agentsStore)
    const { selectAgent } = agentsStore
</script>

<style>
    #agents .select-agents{
        width:100%;
        height:30%;
        display: flex;
        align-items: center;
        overflow: hidden;
    }

    .select-agents .overlay-bg{
        width:100%;
        height:85%;
        position: relative;
        display: flex;
        align-items: center;
    }

    .overlay-bg .char-row{
        margin-left: auto;
        margin-right: auto;
        width:70%;
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        align-items: center;
        box-sizing: border-box;
        -moz-box-sizing: border-box;
        -webkit-box-sizing: border-box;
        padding-top: 10px;
    }

    .char-row .char-col{
        position: relative;
        width: 10%;
        cursor: pointer;
        display: flex;
        justify-content: center;
        margin-bottom: 20px;
        box-sizing: border-box;
        -moz-box-sizing: border-box;
        -webkit-box-sizing: border-box;
    }

    .char-col img.active{
        border:0.5px solid #E74C5B;
    }

    .char-col img{
        background: #131B24;
        border: 1px solid transparent;
        width:90%;
    }

    .char-col img:hover{
        border:0.5px solid #E74C5B;
    }
</style>