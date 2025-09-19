<template>
    <div v-if="selectedAgent" class="row agents-info container">
        <div class="col-12 col-md-4 agents-bio" data-aos="fade-right">
            <div class="header-bio">
                <div class="name">
                    {{ selectedAgent.displayName.toUpperCase() }}
                </div>
                <div class="type">
                    ROLE
                </div>
                <div class="role">
                    <span class="image-wrapper">
                        <img :src="selectedAgent.role.displayIcon" alt="ic-role" class="me-2">
                    </span>
                    <span>{{ selectedAgent.role.displayName.toUpperCase() }}</span>
                </div>
            </div>
            <div class="biography-wrapper">
                <span class="header">BIOGRAPHY</span>
                <div class="biography">
                    <span class="text">{{ selectedAgent.description }}</span>
                </div>
            </div>
        </div>
        <div class="col-12 col-md-4 agents-portrait">
            <img :src="selectedAgent.fullPortrait" alt="portrait">
        </div>
        <div class="col-12 col-md-4 agents-skills" data-aos="fade-left">
            <div class="icon-skills">
                <span class="header-text">ABILITIES</span>
                <div class="icon">
                    <div v-for="ability in selectedAgent.abilities" :key="ability.slot"
                        class="icon-wrapper"
                        :class="{ 
                            'active': ability.isSelected, 
                            'passive': ability.displayIcon === null 
                        }"
                        @click="selectAbility(ability.slot)"
                    >
                        <img v-if="ability.displayIcon !== null" :id="ability.slot" :src="ability.displayIcon">
                        <p v-else>PASSIVE</p>
                    </div>
                </div>    
            </div>
            <div class="description-skills">
                <div class="description" v-if="selectedAbility">
                    <h3>{{ selectedAbility.displayName.toUpperCase() }}</h3>
                    {{ selectedAbility.description }}
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
    import { useAgentsStore } from '@/stores/agents';
    import { storeToRefs } from 'pinia';

    const agentsStore = useAgentsStore()

    const { selectedAgent, selectedAbility } = storeToRefs(agentsStore)
    const { selectAbility } = agentsStore
</script>

<style>
    #agents .agents-info{
        padding-top: 75px;
        height:70%;
    }

    .agents-info .agents-bio{
        color:white;
        height:100%;
        display: flex;
        flex-direction: column;
        justify-content: center;
    }

    .agents-bio .name{
        font-family: 'Anton', sans-serif;
        font-size: 40px;
        font-weight: medium;
        letter-spacing: 1.3px;
    }

    .agents-bio .type{
        font-size: 20px;
        font-weight: medium;
        letter-spacing: 1.3px;
    }

    .agents-bio .role{
        letter-spacing: 3px;
        font-size:25px;
    }

    .agents-bio .role img{
        width:30px;
    }

    .role span{
        font-family: 'Anton', sans-serif;
    }

    .agents-info .header-bio{
        display: flex;
        flex-direction: column;
        justify-content: end;
        flex-basis:40%;
        margin-bottom: 10px;
    }

    .agents-info .biography-wrapper{
        flex-basis: 60%;
    }

    .agents-info .biography{
        width:100%;
        overflow-y: auto;
    }

    .agents-info .biography::-webkit-scrollbar-track
    {
        border-radius: 10px;
    }

    .agents-info .biography::-webkit-scrollbar
    {
        width: 3px;
    }

    .agents-info .biography::-webkit-scrollbar-thumb
    {
        border-radius: 25px;
        -webkit-box-shadow: inset 0 0 6px rgba(0,0,0,.3);
        background-color: #FF445A;
    }

    span.header{
        font-size: 20px;
        font-weight: 600;
        letter-spacing: 2px;
        display: block;
        margin-bottom: 10px;
        margin-top: 10px;
    }

    .biography .text{
        font-size: 16px;
        font-weight: 200;
    }

    .agents-info .agents-skills{
        display: flex;
        height: 100%;
        flex-direction: column;
        justify-content:center;
        align-content: start;
    }

    .agents-info .agents-portrait{
        display:flex;
        justify-content: center;
        align-items: center;
        position: relative;
        flex-wrap: wrap;
        height:100%;
    }

    .agents-info .agents-portrait img{
        height:100%;
    }

    .agents-info .icon-skills{
        display: flex;
        flex-basis:40%;
        flex-direction: column;
        justify-content: end;
        text-align: center;
        letter-spacing: 2px;
        margin-bottom: 20px;
    }

    .agents-info .icon-skills span{
        font-size: 40px;
        color:white;
        font-family: 'Anton', sans-serif;
    }

    .agents-info .icon img{
        width:100%;
        height: 100%;
        padding:10px;
        margin-right: 10px;
        cursor: pointer;
        z-index: 99;
    }

    .agents-info .icon .icon-wrapper.active{
        border:1px solid #FF445A;
        background: #FF445A;
    }

    .agents-info .icon{
        display: flex;
        justify-content: space-between;
        margin-top: 10px;
    }

    .agents-info .icon .icon-wrapper{
        position: relative;
        border:1px solid #A5A5A5;
        width:18%;
        aspect-ratio: 1/1;
        overflow: hidden;
        cursor: pointer;
    }

    .agents-info .icon .icon-wrapper.passive{
        color:white;
        display: flex;
        font-size: 10px;
        text-align: center;
    }

    .agents-info .icon .icon-wrapper.passive p{
        margin-top: auto;
        margin-bottom: auto;
        margin-left: auto;
        margin-right: auto;
        z-index: 99;
    }

    .agents-info .icon .icon-wrapper img{
        position: relative;
    }

    .agents-info .icon .icon-wrapper::before{
        content:"";
        position: absolute;
        width:0px;
        height:100%;
        bottom: 0;
        background-color: #FF445A;
        transition: width 0.07s ease-out;
        z-index: 0;
    }

    .agents-info .icon .icon-wrapper:hover::before{
        width:100%;
        transition-delay:0.1s ;
    }

    .agents-skills .description-skills{
        margin-top: 5px;
        color:white;
        flex-basis:60%;
        display: flex;
        flex-direction: column;
        justify-content:start;
        align-content: start;
        padding-bottom: 20px;
        overflow-y: hidden;
    }

    .description-skills .description {
        font-size: 16px;
        font-weight: 200;
        overflow-y: auto;
        height:10px;
        padding-right: 10px;
        flex-basis: 80% !important;
        align-content: start;
    }

    .description-skills .description::-webkit-scrollbar-track
    {
        border-radius: 10px;
    }

    .description-skills .description::-webkit-scrollbar
    {
        width: 3px;
    }

    .description-skills .description::-webkit-scrollbar-thumb
    {
        border-radius: 25px;
        -webkit-box-shadow: inset 0 0 6px rgba(0,0,0,.3);
        background-color: #FF445A;
    }

    .agents-skills h3{
        font-size: 25px;
    }
</style>