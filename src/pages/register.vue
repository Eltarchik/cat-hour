<script setup lang="ts">

    import { HeaderSize } from "@/shared/ui/text/Header.vue"
    import { computed } from "vue"
    import { DefaultInput, EmailInput, PasswordInput, VerificationCodeInput } from "@/shared/ui/inputs"
    import { Text, Header } from "@/shared/ui/text"
    import { DefaultButton } from "@/shared/ui/buttons"

    enum RegistrationStages {
        DATA_ENTERING, EMAIL_PROVING
    }

    class FieldData {
        readonly isValid = ref<boolean>(false)
        readonly value = ref<string>("")

        constructor(value?: string) {
            if (value) this.value.value = value
        }
    }

    const fields: Record<"name" | "email" | "password", FieldData> = {
        name: new FieldData(),
        email: new FieldData(),
        password: new FieldData()
    }

    const allFieldsValid = computed<boolean>(() => {
        return Object.entries(fields)
            .every(([_, data]) => data.value.value && data.isValid.value)
    })

    const stage = ref<RegistrationStages>(RegistrationStages.DATA_ENTERING)

    const codeInputErrorMode = ref<boolean>(false)

    const gotoNextStage = () => {
        stage.value = RegistrationStages.EMAIL_PROVING
        // TODO submit form
    }

    const goBack = () => {
        stage.value = RegistrationStages.DATA_ENTERING
    }

    const tryFinishRegistration = (value: string) => {
        // TODO verify code
    }

</script>

<template>
    <div class="flex items-center justify-center w-full h-full bg-gray-10">
        <div class="flex flex-col items-center w-150 bg-white rounded-[40px] px-25 py-10 gap-10">
            <Header :size="HeaderSize.LARGE" class="text-gray-80">Регистрация</Header>

            <div v-if="stage === RegistrationStages.DATA_ENTERING" class="flex flex-col gap-5 w-full">
                <DefaultInput name="name" placeholder="Имя"
                              v-model="fields.name.value.value"
                              @blur="fields.name.isValid.value = !!fields.name.value.value"
                />
                <EmailInput v-model:value="fields.email.value.value"
                            v-model:is-valid="fields.email.isValid.value"
                />
                <PasswordInput v-model:value="fields.password.value.value"
                               v-model:is-valid="fields.password.isValid.value"
                />
            </div>

            <div v-else-if="stage === RegistrationStages.EMAIL_PROVING" class="flex flex-col gap-5 w-full">
                <Text class="text-gray-40 text-center">
                    Введите код, отправленный на почту {{fields.email.value.value}}
                </Text>
                <VerificationCodeInput :error-mode="codeInputErrorMode"
                                       @finish="tryFinishRegistration"
                                       @change="codeInputErrorMode = false"
                />
            </div>

            <DefaultButton v-if="stage === RegistrationStages.DATA_ENTERING"
                           class="w-full" accent :disabled="!allFieldsValid"
                           @click="gotoNextStage"
            >Далее</DefaultButton>

            <div v-else-if="stage === RegistrationStages.EMAIL_PROVING" class="flex gap-2 w-full">
                <DefaultButton class="w-full" @click="goBack">Назад</DefaultButton>
                <DefaultButton class="w-full" accent
                               @click="tryFinishRegistration"
                >Завершить</DefaultButton>
            </div>
        </div>
    </div>
</template>

<style scoped>

</style>