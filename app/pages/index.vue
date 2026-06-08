<script setup lang="ts">
import {
  heroFeatures,
  problemItems,
  portfolioItems,
  featureItems,
  reviews
} from '#data/districts'

const { t } = useI18n()
const localePath = useLocalePath()

useHead({
  title: () => t('meta.homeTitle'),
  meta: [{ name: 'description', content: () => t('meta.homeDescription') }]
})

</script>

<template>
  <div>
    <!-- Hero -->
    <section class="hero">
      <div class="container hero__inner">
        <div class="hero__content">
          <span class="hero__badge">{{ t('hero.badge') }}</span>
          <h1 class="hero__title">{{ t('hero.title') }}</h1>
          <p class="hero__subtitle">{{ t('hero.subtitle') }}</p>
          <div class="hero__actions">
            <NuxtLink :to="localePath('kontakt')" class="btn btn--primary">
              {{ t('hero.ctaPrimary') }}
            </NuxtLink>
            <a href="#portfolio" class="btn btn--outline">
              {{ t('hero.ctaSecondary') }}
            </a>
          </div>
        </div>
        <div class="hero__visual">
          <div class="hero__laptop">
            <div class="hero__screen">
              <div class="hero__screen-bar">
                <span /><span /><span />
              </div>
              <div class="hero__screen-content">
                <div class="hero__screen-line hero__screen-line--lg" />
                <div class="hero__screen-line" />
                <div class="hero__screen-line hero__screen-line--sm" />
                <div class="hero__screen-blocks">
                  <div /><div /><div />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="hero__features">
        <div class="container hero__features-inner">
          <div v-for="feat in heroFeatures" :key="feat.key" class="hero__feature">
            <div class="icon-box">
              <svg v-if="feat.icon === 'clock'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>
              </svg>
              <svg v-else-if="feat.icon === 'device'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>
              </svg>
              <svg v-else-if="feat.icon === 'search'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
              </svg>
              <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
            </div>
            <span>{{ t(`hero.features.${feat.key}`) }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Problems -->
    <section class="section">
      <div class="container">
        <div class="section__header">
          <h2 class="section__title">{{ t('problems.title') }}</h2>
          <p class="section__subtitle">{{ t('problems.subtitle') }}</p>
        </div>
        <div class="grid-4">
          <div v-for="item in problemItems" :key="item.key" class="problems__card card">
            <div class="icon-box">
              <svg v-if="item.icon === 'search'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
              </svg>
              <svg v-else-if="item.icon === 'star'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
              </svg>
              <svg v-else-if="item.icon === 'map'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
              </svg>
              <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/>
              </svg>
            </div>
            <h3 class="problems__title">{{ t(`problems.items.${item.key}.title`) }}</h3>
            <p class="problems__text">{{ t(`problems.items.${item.key}.text`) }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Portfolio -->
    <section id="portfolio" class="section section--alt">
      <div class="container">
        <div class="section__header">
          <h2 class="section__title">{{ t('portfolio.title') }}</h2>
          <p class="section__subtitle">{{ t('portfolio.subtitle') }}</p>
        </div>
        <div class="grid-2">
          <div
            v-for="item in portfolioItems"
            :key="item.id"
            class="portfolio__card card"
          >
            <a
              :href="item.url"
              target="_blank"
              rel="noopener noreferrer"
              class="portfolio__image"
            >
              <img
                :src="item.image"
                :alt="t(`portfolio.items.${item.id}.title`)"
                class="portfolio__img"
                loading="lazy"
              />
            </a>
            <div class="portfolio__body">
              <h3 class="portfolio__title">{{ t(`portfolio.items.${item.id}.title`) }}</h3>
              <p class="portfolio__description">{{ t(`portfolio.items.${item.id}.description`) }}</p>
              <ul class="portfolio__features">
                <li v-for="feat in item.features" :key="feat">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" width="14" height="14">
                    <path d="M20 6L9 17l-5-5"/>
                  </svg>
                  {{ t(`portfolio.items.${item.id}.features.${feat}`) }}
                </li>
              </ul>
              <div class="portfolio__actions">
                <a
                  :href="item.url"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn btn--outline-dark btn--sm"
                >
                  {{ t('portfolio.demo') }}
                </a>
                <NuxtLink :to="localePath('kontakt')" class="btn btn--primary btn--sm">
                  {{ t('portfolio.order') }}
                </NuxtLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Process (3 steps) -->
    <ServiceCards />

    <!-- Features -->
    <section id="about" class="section">
      <div class="container">
        <div class="section__header">
          <h2 class="section__title">{{ t('features.title') }}</h2>
          <p class="section__subtitle">{{ t('features.subtitle') }}</p>
        </div>
        <div class="grid-3">
          <div v-for="item in featureItems" :key="item.key" class="features__card card">
            <div class="icon-box">
              <svg v-if="item.icon === 'rocket'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 00-2.91-.09z"/><path d="M12 15l-3-3a22 22 0 012-3.95A12.88 12.88 0 0122 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 01-4 2z"/>
              </svg>
              <svg v-else-if="item.icon === 'device'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>
              </svg>
              <svg v-else-if="item.icon === 'search'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
              </svg>
              <svg v-else-if="item.icon === 'chart'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M18 20V10M12 20V4M6 20v-6"/>
              </svg>
              <svg v-else-if="item.icon === 'wrench'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/>
              </svg>
              <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><path d="M22 4L12 14.01l-3-3"/>
              </svg>
            </div>
            <h3 class="features__title">{{ t(`features.items.${item.key}.title`) }}</h3>
            <p class="features__text">{{ t(`features.items.${item.key}.text`) }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Reviews -->
    <section id="reviews" class="section section--alt">
      <div class="container">
        <div class="section__header">
          <h2 class="section__title">{{ t('reviews.title') }}</h2>
          <p class="section__subtitle">{{ t('reviews.subtitle') }}</p>
        </div>
        <div class="grid-3">
          <div v-for="review in reviews" :key="review.id" class="reviews__card card">
            <div class="reviews__header">
              <div class="reviews__avatar">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="32" height="32">
                  <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/>
                </svg>
              </div>
              <div>
                <p class="reviews__name">{{ t(`reviews.items.${review.id}.name`) }}</p>
                <p class="reviews__role">{{ t(`reviews.items.${review.id}.role`) }}</p>
              </div>
            </div>
            <div class="reviews__stars">
              <svg
                v-for="n in review.rating"
                :key="n"
                viewBox="0 0 24 24"
                fill="var(--color-star)"
                width="18"
                height="18"
              >
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
              </svg>
            </div>
            <p class="reviews__text">{{ t(`reviews.items.${review.id}.text`) }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Pricing -->
    <PriceTable />

    <!-- Contact -->
    <ContactSection />
  </div>
</template>

<style scoped>
.hero {
  background: linear-gradient(135deg, var(--color-dark) 0%, #1e1b4b 50%, #312e81 100%);
  padding-top: calc(var(--nav-height) + 48px);
  padding-bottom: 0;
  min-height: 90vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
  overflow: hidden;
}

.hero::before {
  content: '';
  position: absolute;
  top: -50%;
  right: -20%;
  width: 600px;
  height: 600px;
  background: radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, transparent 70%);
  border-radius: 50%;
}

.hero__inner {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 48px;
  align-items: center;
  padding-bottom: 48px;
  position: relative;
}

.hero__badge {
  display: inline-block;
  padding: 8px 16px;
  background: rgba(99, 102, 241, 0.2);
  border: 1px solid rgba(99, 102, 241, 0.3);
  border-radius: 50px;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--color-primary-light);
  margin-bottom: 20px;
}

.hero__title {
  font-size: clamp(2rem, 5vw, 3.25rem);
  font-weight: 800;
  color: var(--color-white);
  line-height: 1.15;
  margin-bottom: 20px;
}

.hero__subtitle {
  font-size: 1.0625rem;
  color: rgba(255, 255, 255, 0.7);
  line-height: 1.7;
  margin-bottom: 32px;
  max-width: 480px;
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}

.hero__laptop {
  perspective: 1000px;
}

.hero__screen {
  background: var(--color-dark-secondary);
  border-radius: 12px 12px 0 0;
  border: 2px solid rgba(255, 255, 255, 0.1);
  box-shadow: var(--shadow-lg);
  overflow: hidden;
}

.hero__screen-bar {
  display: flex;
  gap: 6px;
  padding: 12px 16px;
  background: rgba(0, 0, 0, 0.3);
}

.hero__screen-bar span {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.2);
}

.hero__screen-bar span:first-child { background: #ef4444; }
.hero__screen-bar span:nth-child(2) { background: #fbbf24; }
.hero__screen-bar span:nth-child(3) { background: #22c55e; }

.hero__screen-content {
  padding: 24px;
}

.hero__screen-line {
  height: 10px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 4px;
  margin-bottom: 12px;
  width: 80%;
}

.hero__screen-line--lg {
  height: 16px;
  width: 60%;
  background: rgba(99, 102, 241, 0.4);
}

.hero__screen-line--sm {
  width: 40%;
}

.hero__screen-blocks {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  margin-top: 24px;
}

.hero__screen-blocks div {
  height: 80px;
  background: rgba(255, 255, 255, 0.06);
  border-radius: 8px;
}

.hero__features {
  background: rgba(0, 0, 0, 0.2);
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  padding: 28px 0;
}

.hero__features-inner {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}

.hero__feature {
  display: flex;
  align-items: center;
  gap: 12px;
  color: rgba(255, 255, 255, 0.85);
  font-size: 0.875rem;
  font-weight: 500;
}

.problems__card {
  padding: 28px;
}

.problems__title {
  font-size: 1.0625rem;
  font-weight: 700;
  color: var(--color-dark);
  margin: 16px 0 8px;
}

.problems__text {
  font-size: 0.9375rem;
  color: var(--color-text-muted);
}

.portfolio__card {
  overflow: hidden;
}

.portfolio__image {
  display: block;
  height: 220px;
  overflow: hidden;
  background: var(--color-dark);
}

.portfolio__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top center;
  transition: transform 0.3s ease;
}

.portfolio__image:hover .portfolio__img {
  transform: scale(1.03);
}

.portfolio__description {
  font-size: 0.9375rem;
  color: var(--color-text-muted);
  line-height: 1.5;
  margin-bottom: 12px;
}

.portfolio__body {
  padding: 24px;
}

.portfolio__title {
  font-size: 1.125rem;
  font-weight: 700;
  color: var(--color-dark);
  margin-bottom: 12px;
}

.portfolio__features {
  list-style: none;
  margin-bottom: 20px;
}

.portfolio__features li {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.875rem;
  color: var(--color-text-muted);
  padding: 4px 0;
}

.portfolio__features li svg {
  color: var(--color-primary);
}

.portfolio__actions {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.features__card {
  padding: 28px;
}

.features__title {
  font-size: 1.0625rem;
  font-weight: 700;
  color: var(--color-dark);
  margin: 16px 0 8px;
}

.features__text {
  font-size: 0.9375rem;
  color: var(--color-text-muted);
}

.reviews__card {
  padding: 28px;
}

.reviews__header {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 14px;
}

.reviews__avatar {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--color-primary), var(--color-accent));
  display: flex;
  align-items: center;
  justify-content: center;
  color: rgba(255, 255, 255, 0.8);
  flex-shrink: 0;
}

.reviews__name {
  font-weight: 700;
  color: var(--color-dark);
  font-size: 0.9375rem;
}

.reviews__role {
  font-size: 0.8125rem;
  color: var(--color-text-muted);
}

.reviews__stars {
  display: flex;
  gap: 2px;
  margin-bottom: 14px;
}

.reviews__text {
  font-size: 0.9375rem;
  color: var(--color-text-muted);
  line-height: 1.7;
  font-style: italic;
}

@media (max-width: 1024px) {
  .hero__inner {
    grid-template-columns: 1fr;
    text-align: center;
  }

  .hero__subtitle {
    margin-left: auto;
    margin-right: auto;
  }

  .hero__actions {
    justify-content: center;
  }

  .hero__visual {
    order: -1;
    max-width: 400px;
    margin: 0 auto;
  }

  .hero__features-inner {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .hero__features-inner {
    grid-template-columns: 1fr;
  }
}
</style>
