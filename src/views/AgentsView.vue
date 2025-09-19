<template>
    <header>
        <Navbar />
    </header>
    <div id="agents" v-if="ready">
        <AgentsInfo />
        <SelectAgents />
    </div>
</template>

<script setup>
    import { onMounted, ref } from 'vue';
    import { useAgentsStore } from '@/stores/agents';
    import Navbar from '@/components/Navbar.vue'
    import SelectAgents from '@/components/agents/SelectAgents.vue';
    import AgentsInfo from '@/components/agents/AgentsInfo.vue';

    const agentsStore = useAgentsStore()
    let ready = ref(false)

    const { getAgents } = agentsStore

    onMounted(async () => {
        await getAgents()
        ready.value = true
    })

</script>

<style>
    #agents{
        /* background-image: url('../assets/images/valorant-bg-dark.jpg'); */
        background-color: #161d24;
        width: 100%;
        height: 120vh;
        background-size: cover;
        display: flex;
        flex-direction: column;
        align-items: center;
        background-position: center;
    }

    @media screen and (max-width:768px) and (min-width:100px){
        #agents{
            height:auto;
        }

        .agents-info{
            height:auto !important;
        }

        .agents-skills{
            height:500px !important;
            padding-bottom: 100px;
        }

        .select-agents .character-select{
            display: flex;
            align-items: center;
            height:100px !important;
            background: rgb(0,0,0);
            background: radial-gradient(circle, rgba(0,0,0,0) 0%, rgba(0,0,0,0.27494747899159666) 100%);
            position:fixed;
            bottom:20px;
            width:100%;
            padding-left: 10px;
            padding-right: 10px;
        }

        .character-select .char-row{
            width:100%;
            overflow-x: auto;
            display: block;
            white-space: nowrap;
            padding:0;
        }

        .char-row .char-col{
            display: inline-block;
            width:70px;
            margin: 0;
        }

        .agents-info .agents-portrait{
            height:500px;
            overflow: hidden;
        }
    }
</style>