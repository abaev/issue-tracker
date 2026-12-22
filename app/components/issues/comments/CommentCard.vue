<script setup lang="ts">
  const { comment } = defineProps<{
    comment: CommentDetails
  }>();
</script>

<template>
  <div class="flex flex-col">
    <!-- Автор и дата -->
    <div class="text-sm font-normal">
      {{ comment.user.name }}
      <AppTime :datetime="comment.createdAt" />
    </div> 

    <div class="text-base text-black">
      <pre>{{ comment.text }}</pre>
    </div>  
  </div>  
</template>