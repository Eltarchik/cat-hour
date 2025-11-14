<script setup lang="ts">

    import { ListingCard } from "~/entities/listing/ui"
    import SearchInput from "~/shared/ui/inputs/SearchInput.vue"

</script>

<template>
    <div class="flex flex-col gap-10 px-10 mt-10">
        <SearchInput />
        <div class="flex gap-5">
            <ListingCard />
            <ListingCard />
            <ListingCard />
            <ListingCard />
        </div>
    </div>
</template>

<style scoped>

</style>