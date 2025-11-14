<script setup lang="ts">

    import type { SidebarItem } from "~/widgets/sidebar/ui/SidebarTypes"
    import {ProfileSidebar} from "~/widgets/sidebar/ui";
    import {h} from "vue";
    import {CircleMark} from "~/shared/ui/marks";

    const profileSidebarItems: SidebarItem[] = [
        {
            title: "Мои объявления",
            href: "/profile/listings"
        },
        {
            title: "Избранное",
            href: "/profile/liked"
        },
        {
            title: "История",
            href: "/profile/history"
        },
        {
            title: "Сообщения",
            href: "/profile/chats",
            mark: h(CircleMark, {}, { default: () => "83" })
        },
        {
            title: "Настройки",
            href: "/profile/settings"
        },
    ]

</script>

<template>
    <div class="flex h-full w-full">
        <ProfileSidebar title="Профиль" :items="profileSidebarItems" />
        <slot />
    </div>
</template>

<style scoped>

</style>