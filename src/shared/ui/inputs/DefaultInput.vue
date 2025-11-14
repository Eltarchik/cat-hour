<script setup lang="ts">

    import { computed } from "vue"
    import { InputType } from "@/shared/ui/inputs/InputTypes"
    import { Text } from "@/shared/ui/text"

    interface Props {
        placeholder?: string
        title?: string
        disabled?: boolean
        name?: string
        errorMsg?: string
        type?: InputType
    }

    const {
        placeholder = "",
        title,
        disabled = false,
        name = "text-input",
        type = InputType.TEXT,
        errorMsg
    } = defineProps<Props>()

    const emit = defineEmits(['blur', 'focus'])

    const inputElement = ref<HTMLInputElement | null>(null)

    defineExpose({
        focus: () => inputElement.value?.focus(),
        blur: () => inputElement.value?.blur(),
    })

    const focused = ref<boolean>(false)
    const model = defineModel()

    const labelClasses = computed<string[]>(() => {
        const classes = []

        if (focused.value) classes.push("border-gray-80")
        else if (errorMsg) classes.push("border-red-10")
        else classes.push("border-gray-20")

        if (disabled) classes.push("bg-gray-10 border-none")
        else classes.push("bg-white")

        return classes
    })

</script>

<template>
    <div class="flex flex-col gap-2">
        <Text v-if="title" small class="pl-4 text-gray-40 cursor-default">{{ title }}</Text>

        <label class="flex gap-2 items-center rounded-[12px] border-2 px-4 h-10 transition-colors transition-duration-160 cursor-text"
               :class="labelClasses"
               @mousedown.prevent="inputElement?.focus()"
        >
            <input class="flex font-medium text-gray-80 disabled:text-gray-40 placeholder-gray-30 w-full"
                   :type="type"
                   :name="name"
                   :placeholder="placeholder"
                   :disabled="disabled"
                   ref="inputElement"
                   v-model="model"
                   @focus="focused = true; $emit('focus', $event)"
                   @blur="focused = false; $emit('blur', $event)"
                   @mousedown.stop
            />
            <slot name="buttons" />
        </label>

        <Text v-if="errorMsg" small class="text-red-10 cursor-default">{{ errorMsg }}</Text>
    </div>
</template>

<style scoped>

</style>