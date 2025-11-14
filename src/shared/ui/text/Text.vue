<script setup lang="ts">

    interface Props {
        small?: boolean
        fat?: boolean
    }

    const { small, fat } = defineProps<Props>()

</script>

<template>
    <p :class="[
            small ? 'text-[14px]' : 'text-[20px]',
            fat ? 'font-semibold' : 'font-medium'
        ]"
    >
        <slot />
    </p>
</template>

<style scoped>

</style>