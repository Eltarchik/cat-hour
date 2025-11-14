<script setup lang="ts">

import { LargeUserInfo } from "~/entities/user/ui"
import { DefaultButton } from "~/shared/ui/buttons"
import {DefaultInput, EmailInput} from "~/shared/ui/inputs"
</script>

<template>
    <div class="flex flex-col gap-15 ml-20 mt-10">
        <LargeUserInfo />
        <div class="flex flex-col gap-10">
            <div class="flex flex-col gap-5">
                <DefaultInput title="Имя" name="name" placeholder="имя" />
                <EmailInput show-title />
                <DefaultInput title="Телефон" name="phone" />
            </div>
            <DefaultButton>Изменить пароль</DefaultButton>
        </div>
    </div>
</template>

<style scoped>

</style>