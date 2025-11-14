<script setup lang="ts">

    import { Text } from "~/shared/ui/text"
    import { useRouter } from "#app"

    interface Props {
        href: string
        selected?: boolean
    }

    const { href, selected = false } = defineProps<Props>()
    const router = useRouter()

</script>

<template>
    <button class="flex items-center gap-2 px-5 h-15 rounded-[12px] transition-colors"
            :class="[selected ? 'bg-accent-20' : 'hover:bg-gray-10']"
            @click="router.push(href)"
    >
        <slot name="icon"></slot>
        <Text :class="[selected ? 'text-white' : 'text-gray-80']" fat>
            <slot />
        </Text>
        <slot name="mark" />
    </button>
</template>

<style scoped>

</style>