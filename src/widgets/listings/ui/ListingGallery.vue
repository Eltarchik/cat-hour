<script setup lang="ts">

    interface Props {
        images: string[]
    }

    const { images } = defineProps<Props>()
    const selectedImageIndex = ref<number>(0)

</script>

<template>
    <div class="flex gap-10 h-150">
        <div class="flex flex-col gap-5 overflow-y-auto">
            <div class="flex w-30 h-30 rounded-[20px]" v-for="image in images">
                <img :src="image" alt="" />
            </div>
        </div>
        <div class="flex w-130 f-full rounded-[20px] bg-gray-10">
            <img :src="images[selectedImageIndex]" alt="" />
        </div>
    </div>
</template>

<style scoped>

</style>