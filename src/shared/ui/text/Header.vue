<script lang="ts">
    export enum HeaderSize {
        SMALL, MEDIUM, LARGE
    }
</script>

<script setup lang="ts">

    interface Props {
        size?: HeaderSize
    }

    const { size = HeaderSize.MEDIUM } = defineProps<Props>()

</script>

<template>
    <h1 v-if="size === HeaderSize.LARGE" class="text-[40px]/[40px] font-bold">
        <slot />
    </h1>
    <h2 v-else-if="size === HeaderSize.MEDIUM" class="text-[32px]/[40px] font-semibold">
        <slot />
    </h2>
    <h3 v-else-if="size === HeaderSize.SMALL" class="text-[24px]/[40px] font-semibold">
        <slot />
    </h3>
</template>

<style scoped>

</style>