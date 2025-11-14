<script setup lang="ts">

    import { Text } from "~/shared/ui/text"
    import { Rating } from "~/shared/ui/rating"
    import { repeat } from "~/shared/lib/utils/Misc"

    interface Props {
        price: number
        description: string
        rating: number
        images: string[]
    }

    const images: string[] = [
        "https://media.discordapp.net/attachments/932180516197761025/1438278484530040842/95504c80-89e5-4707-a076-cff8eeb96725.png?ex=69164cb8&is=6914fb38&hm=c4ac7fceea916aade838381c7e878f290ab627c9216a5d1ad7faa61540f43d35&=&format=webp&quality=lossless&width=1638&height=920",
        "https://media.discordapp.net/attachments/932180516197761025/1438278516952006728/02f22cfc-cb39-4e2c-92d1-1838e6125211.png?ex=69164cc0&is=6914fb40&hm=cd1575021986d6322674190a140c72073408f0755aa9b2d3c7cc93e3caa9f66f&=&format=webp&quality=lossless&width=1645&height=920",
        "https://media.discordapp.net/attachments/932180516197761025/1438278536463913010/28439f60-85d1-4522-8a7a-b5744cf01351.png?ex=69164cc5&is=6914fb45&hm=ac891d8ee5ce9c2e76b4e5500898b47d37dda0f1f912f53294a7f544bee65277&=&format=webp&quality=lossless&width=1631&height=920",
    ]

    const hoveredImgIndex = ref<number | null>(null)

</script>

<template>
    <div class="flex flex-col bg-gray-10 rounded-[20px] h-fit min-w-60 max-w-75 cursor-pointer">
        <div class="group relative flex bg-gray-20 rounded-[20px] h-45 overflow-hidden">
            <div class="absolute flex w-full h-full z-10" @mouseout="hoveredImgIndex = null">
                <div class="flex w-full h-fill" v-for="i in repeat(images.length)" :key="i"
                     @mouseenter="hoveredImgIndex = i"
                ></div>
            </div>
            <div class="absolute flex justify-center self-end w-full h-10 bg-gradient-to-t
                        group-hover:from-black/40 group-hover:to-black/0 transition-colors"
            >
                <div class="hidden group-hover:flex gap-2 pt-6">
                    <div class="flex w-2 h-2 rounded-[50%]"
                         :class="[i === hoveredImgIndex ? 'bg-white' : 'bg-white/40']"
                         v-for="i in repeat(images.length)" :key="i"></div>
                </div>
            </div>

            <img class="flex w-full h-full" :src="images[hoveredImgIndex ?? 0]" alt="">
        </div>
        <div class="flex flex-col gap-2 pt-3 px-5 pb-5">
            <div class="flex items-center justify-between h-5">
                <Text class="text-gray-80" fat>5 000 ₽/ч</Text>
                <slot name="like"/>
            </div>
            <Text class="text-gray-40 leading-[14px] line-clamp-3 h-11" small>
                Большой вкусный кот. Любит арбузы и громко орать. Кастрированный
            </Text>
            <div class="flex items-center justify-between h-5">
                <Rating :rating="4.8" />
            </div>
        </div>
    </div>
</template>

<style scoped>

</style>