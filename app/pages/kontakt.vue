<script setup lang="ts">
const { t } = useI18n()

useHead({
  title: () => t('meta.contactTitle'),
  meta: [{ name: 'description', content: () => t('meta.contactDescription') }]
})
</script>

<template>
  <div class="kontakt-page">
    <section class="kontakt-page__hero">
      <div class="container">
        <h1 class="kontakt-page__title">{{ t('kontakt.title') }}</h1>
        <p class="kontakt-page__subtitle">{{ t('kontakt.subtitle') }}</p>
      </div>
    </section>
    <ContactSection />
  </div>
</template>

<style scoped>
.kontakt-page__hero {
  background: linear-gradient(135deg, var(--color-dark) 0%, #312e81 100%);
  padding: calc(var(--nav-height) + 64px) 0 64px;
  text-align: center;
}

.kontakt-page__title {
  font-size: clamp(2rem, 5vw, 3rem);
  font-weight: 800;
  color: var(--color-white);
  margin-bottom: 12px;
}

.kontakt-page__subtitle {
  font-size: 1.125rem;
  color: rgba(255, 255, 255, 0.7);
  max-width: 480px;
  margin: 0 auto;
}
</style>
