<script setup lang="ts">

    import { DefaultInput } from "~/shared/ui/inputs"

    interface Props {
        showTitle?: boolean
        disabled?: boolean
    }

    const { showTitle = false, disabled = false } = defineProps<Props>()

    const value = defineModel<string>("value")

</script>

<template>
    <DefaultInput name="search"
                  placeholder="Найти"
                  :title="showTitle ? 'Поиск' : undefined"
                  :disabled="disabled"
                  v-model="value"
    />
</template>

<style scoped>

</style>