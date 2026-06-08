<script setup lang="ts">
import { processSteps } from '#data/districts'

const { t } = useI18n()
</script>

<template>
  <section id="services" class="section section--alt">
    <div class="container">
      <div class="section__header">
        <h2 class="section__title">{{ t('process.title') }}</h2>
        <p class="section__subtitle">{{ t('process.subtitle') }}</p>
      </div>

      <div class="process">
        <div
          v-for="step in processSteps"
          :key="step.key"
          class="process__card card"
        >
          <div class="process__number">{{ step.number }}</div>
          <div class="icon-box icon-box--lg process__icon">
            <svg v-if="step.icon === 'chat'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>
            </svg>
            <svg v-else-if="step.icon === 'palette'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="13.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="10.5" r="2.5"/><circle cx="8.5" cy="7.5" r="2.5"/><circle cx="6.5" cy="12.5" r="2.5"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 011.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.555C21.965 6.012 17.461 2 12 2z"/>
            </svg>
            <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 00-2.91-.09z"/><path d="M12 15l-3-3a22 22 0 012-3.95A12.88 12.88 0 0122 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 01-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>
            </svg>
          </div>
          <h3 class="process__title">{{ t(`process.steps.${step.key}.title`) }}</h3>
          <p class="process__text">{{ t(`process.steps.${step.key}.text`) }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.process {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.process__card {
  padding: 32px 28px;
  position: relative;
  text-align: center;
}

.process__number {
  position: absolute;
  top: 20px;
  right: 24px;
  font-size: 2.5rem;
  font-weight: 800;
  color: var(--color-bg-alt);
  line-height: 1;
}

.process__icon {
  margin: 0 auto 20px;
}

.process__title {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--color-dark);
  margin-bottom: 10px;
}

.process__text {
  font-size: 0.9375rem;
  color: var(--color-text-muted);
  line-height: 1.6;
}

@media (max-width: 768px) {
  .process {
    grid-template-columns: 1fr;
  }
}
</style>
