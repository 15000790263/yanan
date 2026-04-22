<script setup>
import { ref, onMounted } from 'vue';

const heroBg = new URL('@/assets/image/home/you-bg.jpg', import.meta.url).href;
const isVisible = ref(false);

onMounted(() => {
  setTimeout(() => {
    isVisible.value = true;
  }, 100);
});
</script>

<template>
  <div class="hero-header" :class="{ visible: isVisible }">
    <div class="hero-bg">
      <img class="hero-img" :src="heroBg" alt="" />
      <div class="hero-overlay"></div>
    </div>
  </div>
</template>

<style scoped>
.hero-header {
  position: relative;
  width: 100%;
  height: 120px;
  overflow: hidden;
  flex-shrink: 0;
}

.hero-bg {
  position: absolute;
  inset: 0;
}

.hero-bg {
  position: absolute;
  inset: 0;
}

.hero-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to bottom,
    rgba(0, 0, 0, 0.15) 0%,
    rgba(0, 0, 0, 0.05) 40%,
    rgba(0, 0, 0, 0.3) 100%
  );
}
</style>
