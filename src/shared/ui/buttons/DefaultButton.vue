<script setup lang="ts">

import { computed } from "vue"
import { Text } from "~/shared/ui/text"

    interface Props {
        accent?: boolean
        disabled?: boolean
    }

    const { accent = false, disabled = false } = defineProps<Props>()

    const buttonClasses = computed<string>(() => {
        if (disabled) {
            return "bg-gray-10 text-gray-30"

        } else if (accent) {
            return "bg-accent-20 hover:bg-accent-30 text-white"

        } else {
            return "bg-gray-10 hover:bg-gray-20 text-gray-80"
        }
    })

</script>

<template>
    <button class="flex items-center justify-center h-10 px-5 rounded-[12px]
                   transition-colors transition-duration-160 enabled:cursor-pointer"
            :class="[buttonClasses]"
            :disabled="disabled"
    >
        <Text fat>
            <slot />
        </Text>
    </button>
</template>

<style scoped>

</style>