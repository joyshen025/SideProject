<template>
  <q-layout view="hHh lpR fFf">
    <q-header class="bg-transparent">
      <TopMenu />
    </q-header>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup>
import TopMenu from 'src/components/TopMenu.vue'
</script>
