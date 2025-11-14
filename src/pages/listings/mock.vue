<script setup lang="ts">

    import { ListingGallery } from "~/widgets/listings/ui"
    import { Header, Text } from "~/shared/ui/text"

</script>

<template>
    <div class="flex gap-15 w-full px-15 mt-15">
        <ListingGallery  :images="[]"/>
        <div class="flex flex-col gap-20">
            <div class="flex flex-col gap-10">
                <div class="flex flex-col gap-5">
                    <Header class="text-gray-80">Большой вкусный кот. Любит арбузы и громко орать. Кострированный</Header>
                </div>
                <div class="flex gap-2">
                    <Text class="text-gray-40">4.9 * 52 отзыва</Text>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>

</style>