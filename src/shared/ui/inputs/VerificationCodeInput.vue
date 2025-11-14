<script setup lang="ts">

    import { InputType } from "~/shared/ui/inputs/InputTypes"
    import { type FrameData, useDividedInput } from "~/shared/lib/utils/UseDividedInput"

    interface Props {
        errorMode?: boolean
    }

    const { errorMode = false } = defineProps<Props>()

    const emit = defineEmits<{
        finish: [value: string]
        change: []
    }>()

    const frames: FrameData[] = Array.from({ length: 6 }, () => ({
        value: ref(""),
        element: ref()
    }))

    const { onFrameKeydown, onFocus, onPaste } = useDividedInput(
        frames,
        () => emit("change"),
        (value) => emit("finish", value)
    )

</script>

<template>
    <div class="flex gap-2">
        <label v-for="(frame, i) in frames" :key="i"
               class="flex gap-2 items-center rounded-[12px] border-2 focus-within:border-gray-80 px-4 h-10
                      transition-colors transition-duration-160 cursor-text"
               :class="[errorMode ? 'border-red-10' : 'border-gray-20']"
               @mousedown.prevent="frame.element.value?.focus()"
        >
            <input class="flex font-medium text-center text-gray-80 disabled:text-gray-40 placeholder-gray-30 w-full"
                   v-model="frame.value.value"
                   :type="InputType.NUMBER"
                   :name="'verification-code-frame-' + (i + 1)"
                   :ref="element => frame.element.value = element as HTMLInputElement"
                   @mousedown.stop
                   @keydown="event => onFrameKeydown(i, event)"
                   @focus="onFocus(i)"
                   @paste="event => onPaste(i, event)"
            />
        </label>
    </div>
</template>

<style scoped>

</style>