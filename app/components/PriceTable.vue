<script setup lang="ts">
import { pricingPlans } from '#data/districts'

const { t } = useI18n()
const localePath = useLocalePath()

const allFeatures = ['pages', 'responsive', 'contact', 'seo', 'blog', 'analytics', 'ecommerce', 'support'] as const
</script>

<template>
  <section id="pricing" class="section">
    <div class="container">
      <div class="section__header">
        <h2 class="section__title">{{ t('pricing.title') }}</h2>
        <p class="section__subtitle">{{ t('pricing.subtitle') }}</p>
      </div>

      <!-- Desktop table -->
      <div class="price-table card">
        <table class="price-table__table">
          <thead>
            <tr>
              <th class="price-table__feature-col">{{ t('pricing.title') }}</th>
              <th
                v-for="plan in pricingPlans"
                :key="plan.id"
                :class="{ 'price-table__col--popular': plan.popular }"
              >
                <div class="price-table__plan-header">
                  <span v-if="plan.popular" class="price-table__badge">
                    {{ t('pricing.popular') }}
                  </span>
                  <span class="price-table__plan-name">
                    {{ t(`pricing.plans.${plan.id}.name`) }}
                  </span>
                  <span class="price-table__price">
                    {{ t('pricing.from') }} {{ plan.price }}{{ t('pricing.currency') }}+
                  </span>
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="feature in allFeatures" :key="feature">
              <td class="price-table__feature">{{ t(`pricing.features.${feature}`) }}</td>
              <td
                v-for="plan in pricingPlans"
                :key="`${plan.id}-${feature}`"
                :class="{ 'price-table__col--popular': plan.popular }"
              >
                <span
                  class="price-table__check"
                  :class="{ 'price-table__check--no': !plan.features.includes(feature) }"
                >
                  <svg v-if="plan.features.includes(feature)" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" width="18" height="18">
                    <path d="M20 6L9 17l-5-5"/>
                  </svg>
                  <span v-else>—</span>
                </span>
              </td>
            </tr>
            <tr>
              <td />
              <td
                v-for="plan in pricingPlans"
                :key="`cta-${plan.id}`"
                :class="{ 'price-table__col--popular': plan.popular }"
              >
                <NuxtLink
                  :to="localePath('kontakt')"
                  class="btn btn--sm"
                  :class="plan.popular ? 'btn--primary' : 'btn--outline-dark'"
                >
                  {{ t('pricing.order') }}
                </NuxtLink>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Mobile cards -->
      <div class="price-cards">
        <div
          v-for="plan in pricingPlans"
          :key="plan.id"
          class="price-cards__item card"
          :class="{ 'price-cards__item--popular': plan.popular }"
        >
          <div v-if="plan.popular" class="price-cards__badge">{{ t('pricing.popular') }}</div>
          <h3 class="price-cards__name">{{ t(`pricing.plans.${plan.id}.name`) }}</h3>
          <p class="price-cards__desc">{{ t(`pricing.plans.${plan.id}.description`) }}</p>
          <div class="price-cards__price">
            {{ t('pricing.from') }} <strong>{{ plan.price }}{{ t('pricing.currency') }}+</strong>
          </div>
          <ul class="price-cards__features">
            <li v-for="feature in plan.features" :key="feature">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" width="16" height="16">
                <path d="M20 6L9 17l-5-5"/>
              </svg>
              {{ t(`pricing.features.${feature}`) }}
            </li>
          </ul>
          <NuxtLink
            :to="localePath('kontakt')"
            class="btn btn--sm price-cards__cta"
            :class="plan.popular ? 'btn--primary' : 'btn--outline-dark'"
          >
            {{ t('pricing.order') }}
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.price-table {
  overflow: hidden;
  display: block;
}

.price-table__table {
  width: 100%;
  border-collapse: collapse;
}

.price-table__table th,
.price-table__table td {
  padding: 16px 20px;
  text-align: center;
  border-bottom: 1px solid var(--color-border);
}

.price-table__feature-col,
.price-table__feature {
  text-align: left;
  font-size: 0.9375rem;
  color: var(--color-text);
}

.price-table__feature {
  font-weight: 500;
}

.price-table__col--popular {
  background: rgba(99, 102, 241, 0.04);
}

.price-table__plan-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.price-table__badge {
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--color-primary);
  background: rgba(99, 102, 241, 0.1);
  padding: 4px 12px;
  border-radius: 50px;
}

.price-table__plan-name {
  font-size: 1.125rem;
  font-weight: 700;
  color: var(--color-dark);
}

.price-table__price {
  font-size: 0.875rem;
  color: var(--color-text-muted);
}

.price-table__check {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--color-primary);
}

.price-table__check--no {
  color: var(--color-text-light);
}

.price-cards {
  display: none;
  flex-direction: column;
  gap: 20px;
}

.price-cards__item {
  padding: 28px;
  position: relative;
}

.price-cards__item--popular {
  border-color: var(--color-primary);
  box-shadow: var(--shadow-primary);
}

.price-cards__badge {
  position: absolute;
  top: 16px;
  right: 16px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  color: var(--color-primary);
  background: rgba(99, 102, 241, 0.1);
  padding: 4px 12px;
  border-radius: 50px;
}

.price-cards__name {
  font-size: 1.375rem;
  font-weight: 700;
  color: var(--color-dark);
  margin-bottom: 6px;
}

.price-cards__desc {
  font-size: 0.875rem;
  color: var(--color-text-muted);
  margin-bottom: 16px;
}

.price-cards__price {
  font-size: 1.125rem;
  color: var(--color-text-muted);
  margin-bottom: 20px;
}

.price-cards__price strong {
  font-size: 1.75rem;
  color: var(--color-dark);
}

.price-cards__features {
  list-style: none;
  margin-bottom: 24px;
}

.price-cards__features li {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 0;
  font-size: 0.9375rem;
  color: var(--color-text);
  border-bottom: 1px solid var(--color-border);
}

.price-cards__features li svg {
  color: var(--color-primary);
  flex-shrink: 0;
}

.price-cards__cta {
  width: 100%;
}

@media (max-width: 768px) {
  .price-table {
    display: none;
  }

  .price-cards {
    display: flex;
  }
}
</style>
