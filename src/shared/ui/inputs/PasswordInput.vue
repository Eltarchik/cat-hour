<script setup lang="ts">

    import { InputType } from "@/shared/ui/inputs/InputTypes"
    import { validatePassword } from "@/shared/lib/utils/InputValidations"
    import { DefaultInput } from "~/shared/ui/inputs"

    interface Props {
        showTitle?: boolean
        disabled?: boolean
    }

    const { showTitle = false, disabled = false } = defineProps<Props>()

    const type = ref<InputType>(InputType.PASSWORD)
    const value = defineModel<string>("value")
    const isValid = defineModel<boolean>("isValid")

    const errorMsg = ref<string>()

    const togglePasswordVisible = () => {
        type.value = type.value === InputType.TEXT ? InputType.PASSWORD : InputType.TEXT
    }

    const validate = () => {
        if (!value.value) {
            errorMsg.value = undefined
            isValid.value = false
            return
        }

        const { status, message } = validatePassword(value.value)
        errorMsg.value = status ? undefined : message
        isValid.value = status
    }

</script>

<template>
    <DefaultInput name="password"
                  placeholder="Пароль"
                  :title="showTitle ? 'Пароль' : undefined"
                  :disabled="disabled"
                  :error-msg="errorMsg"
                  :type="type"
                  v-model="value"
                  @blur="validate"
    >
        <template #buttons>
            <button class="flex items-center justify-center w-5 h-5 cursor-pointer"
                    @mousedown.stop.prevent="togglePasswordVisible()"
            >
                Sss
            </button>
        </template>
    </DefaultInput>
</template>

<style scoped>

</style>