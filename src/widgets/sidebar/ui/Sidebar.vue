<script setup lang="ts">

    import type { SidebarItem } from "~/widgets/sidebar/ui/SidebarTypes"
    import { Header } from "~/shared/ui/text"
    import { HeaderSize } from "~/shared/ui/text/Header.vue"
    import SidebarButton from "~/widgets/sidebar/ui/SidebarButton.vue"

    interface Props {
        title: string
        items: SidebarItem[]
    }

    const { title, items } = defineProps<Props>()
    const route = useRoute()

</script>

<template>
    <div class="flex flex-col gap-10 py-10 min-w-80 h-full border-r-2 border-gray-10">
        <Header class="text-gray-80 pl-10" :size="HeaderSize.LARGE">{{ title }}</Header>
        <div class="flex flex-col px-5">
            <SidebarButton v-for="item in items" :key="item.href"
                           :href="item.href"
                           :selected="item.href === route.path"
            >
                <template v-if="item.icon" #icon>
                    <component :is="item.icon" />
                </template>
                {{ item.title }}
                <template v-if="item.mark" #mark>
                    <component :is="item.mark" />
                </template>
            </SidebarButton>
        </div>
    </div>
</template>

<style scoped>

</style>