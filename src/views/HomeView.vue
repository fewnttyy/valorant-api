<template>
  <div class="container-fluid home">
        <div class="row">
            <Agents />
            <Weapons />
        </div>
    </div>
</template>

<script setup>
    import Agents from '@/components/home/Agents.vue';
    import Weapons from '@/components/home/Weapons.vue';
</script>

<style>
    .agents, .weapons{
        height:100vh;
        border-right:0.5px solid #707070;
        z-index:0;
        position: relative;
        overflow: hidden;
        transition: 0.6s ease-in;
        cursor: pointer;
    }

    .agents::before, .weapons::before{
        content:"";
        position: absolute;
        z-index: -1;
        left:-25px;
        background: #FF445A;
        height:100vh;
        width: 25px;
        transform: scale(1);
        transform-origin: 50% 50%;
        transition: transform 0.2s ease-out;
    }

    .agents:hover::before, .weapons:hover::before{
        transition-delay:0.1s ;
        transform: scale(100);
    }

    .agents h1, .weapons h1{
        font-family: 'Anton', sans-serif;
        font-size: 70px;
        margin-top: 40px;
        text-align: center;
    }

    .agents:hover h1, .weapons:hover h1{
        color: white;
    }

    .agents .header-text, .weapons .header-text{
        flex-basis: 20%
    }

    .agents .image-wrapper, .weapons .image-wrapper{
        flex-basis:80%;
        display: flex;
        justify-content: center;
        align-items: end;
        padding-bottom: 50px;
    }

    .agents .content-wrapper, .weapons .content-wrapper{
        align-items: center;
        position: relative;
        height: 100vh;
        display: flex;
        flex-direction: column;
    }

    .agents .content-wrapper img, .weapons .content-wrapper img{
        width: 100%;
        align-self: center;
    }

    .agents .particles-agents{
        position: relative;
    }

    .agents .particles-agents img{
        position: absolute;
        left: 20px;
        top: 20px;
    }

    .agents:hover img.grey{
        visibility: hidden;
    }

    .agents .particles-agents .text-red{
        width:110px;
        position: absolute;
        color:#FF445A;
        transform: scale(-1, 1);
        -moz-transform: scale(-1, 1);
        -webkit-transform: scale(-1, 1);
        -o-transform: scale(-1, 1);
        -ms-transform: scale(-1, 1);
        font-size: 8px;
        padding-bottom: 5px;
        border-bottom: 1px solid #FF445A;
        font-weight: 600;
        right:25px;
        margin-top:47%;
    }

    .agents:hover .particles-agents .text-red{
        color:white;
        border-bottom:1px solid white;
    }

    .agents .grey-square-wrapper{
        position: relative;
    }

    .agents .grey-square-wrapper .square-1, .agents .grey-square-wrapper .square-2{
        position: absolute;
        width:8px;
        height:8px;
        background:#8A9195;
        left:0;
        margin-top: 48%;
    }

    .agents .grey-square-wrapper .square-1{
        margin-left: 10%;
    }

    .agents .grey-square-wrapper .square-2{
        margin-left: 40%;
    }

    .agents .grey-square-wrapper .square-3{
        position: absolute;
        width:8px;
        height:8px;
        background:#FF445A;
        top:0;
    }

    .agents:hover .square-1, .agents:hover .square-2, .agents:hover .square-3{
        background: white;
    }

    .weapons .content-wrapper{
        z-index: 99;
    }

    .weapons .particles-weapons{
        width:100%;
        height:100vh;
        z-index: -1;
        position: absolute;
        display: flex;
        flex-direction: column;
    }

    .weapons .top-particles{
        padding: 6%;
        flex-basis: 15%;
    }

    .weapons .top-particles .square-1{
        width:10px;
        height:10px;
        background: #8A9195;
        margin-bottom: 4px;
    }
    .weapons .top-particles .square-2, .weapons .top-particles .square-3{
        width:4px;
        height:4px;
        background: #8A9195;
        margin-bottom: 4px;
    }

    .weapons .mid-particles{
        flex-basis:15%;
        display: flex;
        justify-content: end;
    }

    .weapons .mid-particles .square-1, .weapons .mid-particles .square-2{
        width:6px;
        height: 6px;
        background:#8A9195;
        margin-right: 5px;
    }

    .weapons .mid-particles .line{
        width:1px;
        height:50px;
        background:#8A9195;
        margin-right: 20px;
    }

    .weapons .bottom-particles{
        flex-basis:70%;
        position: relative;
        display: flex;
    }

    .weapons .bottom-particles .square-1, .weapons .bottom-particles .square-2{
        margin-left:60px ;
        width:8px;
        height: 8px;
        background: #FF445A;
    }

    .weapons .bottom-particles .square-2{
        margin-left: 80px;
    }

    .weapons .bottom-particles img{
        width:70%;
        position: absolute;
        right: 0;
        top:0;
        margin-right: 5%;
        margin-top: 10%;
    }

    .weapons:hover .bottom-particles img.grey{
        visibility: hidden;
    }

    .weapons:hover .bottom-particles .square-1, .weapons:hover .bottom-particles .square-2,
    .weapons:hover .mid-particles .line,
    .weapons:hover .mid-particles .square-1, .weapons:hover .mid-particles .square-2,
    .weapons:hover .top-particles .square-2, .weapons:hover .top-particles .square-3,
    .weapons:hover .top-particles .square-1{
        background: white;
        cursor: pointer;
    }

    @media screen and (max-width:768px) and (min-width:100px){
        .agents, .weapons{
            height:50vh;
            border-bottom: 1px solid grey;
        }
        .agents .content-wrapper, .weapons .content-wrapper{
            height:50vh;
        }

        .agents .header-text h1, .weapons .header-text h1{
            flex-basis:10%;
            font-size: 35px;
        }

        .agents .image-wrapper{
            flex-basis: 90%;
        }

        .agents .content-wrapper img, .weapons .content-wrapper img{
            width:60%;
        }
    }
</style>