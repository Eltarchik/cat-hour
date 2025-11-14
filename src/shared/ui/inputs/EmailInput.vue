<script setup lang="ts">

    import { validateEmail } from "~/shared/lib/utils/InputValidations"
    import { DefaultInput } from "~/shared/ui/inputs"

    interface Props {
        showTitle?: boolean
        disabled?: boolean
    }

    const { showTitle = false, disabled = false } = defineProps<Props>()

    const value = defineModel<string>("value")
    const isValid = defineModel<boolean>("isValid")

    const errorMsg = ref<string>()

    const validate = () => {
        if (!value.value) {
            errorMsg.value = undefined
            isValid.value = false
            return
        }

        const { status, message } = validateEmail(value.value)
        errorMsg.value = status ? undefined : message
        isValid.value = status
    }

</script>

<template>
    <DefaultInput name="email"
                  placeholder="Почта"
                  :title="showTitle ? 'Почта' : undefined"
                  :disabled="disabled"
                  :error-msg="errorMsg"
                  v-model="value"
                  @blur="validate"
    />
</template>

<style scoped>

</style>