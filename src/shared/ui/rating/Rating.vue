<script setup lang="ts">

    import { Text } from "~/shared/ui/text"

    interface Props {
        rating: number
    }

    const { rating } = defineProps<Props>()

    const displayedRating = Math.round(rating * 10) / 10

</script>

<template>
    <div class="flex items-center gap-2 h-5">
<!--    TODO Icon    -->
        <Text class="text-gray-80" small>{{displayedRating}}</Text>
    </div>
</template>

<style scoped>

</style>