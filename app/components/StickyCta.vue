<script setup lang="ts">
import { siteConfig } from '#data/districts'

const { t } = useI18n()
</script>

<template>
  <a
    :href="`tel:${siteConfig.phoneRaw}`"
    class="sticky-cta"
    :aria-label="t('sticky.call')"
  >
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="24" height="24">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
    </svg>
    <span class="sticky-cta__text">{{ t('sticky.call') }}</span>
  </a>
</template>

<style scoped>
.sticky-cta {
  position: fixed;
  bottom: 24px;
  right: 24px;
  z-index: 90;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 20px;
  background: linear-gradient(135deg, var(--color-primary), var(--color-accent));
  color: var(--color-white);
  border-radius: 50px;
  box-shadow: var(--shadow-primary);
  font-size: 0.9375rem;
  font-weight: 600;
  transition: transform 0.2s, box-shadow 0.2s;
}

.sticky-cta:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 28px rgba(99, 102, 241, 0.5);
}

.sticky-cta__text {
  display: none;
}

@media (min-width: 640px) {
  .sticky-cta__text {
    display: inline;
  }
}
</style>
