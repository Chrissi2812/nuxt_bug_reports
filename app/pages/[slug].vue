<script setup lang="ts">

// ERROR IS HERE
const route = useRoute('slug');

console.log(route.params.slug);

</script>

<template>
  <div>
    Page: [slug]
  </div>
</template>

<style scoped></style>
