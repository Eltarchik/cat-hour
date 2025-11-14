<script setup lang="ts">

    import { Text, Header } from "~/shared/ui/text"
    import { HeaderSize } from "~/shared/ui/text/Header.vue"

</script>

<template>
    <div class="flex gap-5 items-center">
        <div class="flex w-30 h-30 rounded-[50%] bg-gray-20"></div>
        <div class="flex flex-col">
            <Header class="text-gray-80" :size="HeaderSize.LARGE">Олег Тиньков</Header>
            <Text class="text-gray-40">ID 3255246142</Text>
        </div>
    </div>
</template>

<style scoped>

</style>