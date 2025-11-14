<script setup lang="ts">

    import { Text } from "~/shared/ui/text"

</script>

<template>
    <div class="flex items-center justify-center w-6 h-6 rounded-[50%] bg-red-10">
        <Text small fat class="text-white pt-0.5">
            <slot />
        </Text>
    </div>
</template>

<style scoped>

</style>