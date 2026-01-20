<template>
    <div class="not-found">
        <base-card>
            <base-logo>
            </base-logo>
            <h1>500 Internal Server Error</h1>
            <p>
                There is a problem in our server.
                We are apologies for this inconvenience, we will look into it.
            </p>
            <base-button :isLink="true" :link="'/schedules'">Go Back To Landing Page</base-button>
        </base-card>
    </div>
</template>

<script setup>

</script>

<style scoped>
.not-found {
    display: flex;
    width: 100vw;
    height: 100vh;
    justify-content: center;
    align-items: center;
}
.not-found .base-card {
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
}
.not-found h1 {
    color: #006266;
    font-size: 20px;
    margin: 40px 0 10px 0;
}
.not-found p {
    color: #006266;
    font-size: 16px;
    margin: 0 0 40px 0;
}
</style>