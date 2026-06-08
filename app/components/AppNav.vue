<script setup lang="ts">
import { siteConfig, navLinks } from '#data/districts'

const { t, locale, setLocale } = useI18n()
const localePath = useLocalePath()
const route = useRoute()

const isMenuOpen = ref(false)
const isScrolled = ref(false)
const activeSection = ref('')

const availableLocales = ['pl', 'uk'] as const
const homeSectionIds = ['portfolio', 'services', 'about', 'reviews'] as const

function isOnIndexPage() {
  return route.name?.toString().includes('index') ?? false
}

function updateActiveSection() {
  if (!isOnIndexPage()) {
    activeSection.value = ''
    return
  }

  const offset = 104

  if (window.scrollY < offset) {
    activeSection.value = ''
    return
  }

  let current = ''
  for (const id of [...homeSectionIds].reverse()) {
    const el = document.getElementById(id)
    if (el && el.getBoundingClientRect().top <= offset) {
      current = id
      break
    }
  }
  activeSection.value = current
}

function toggleMenu() {
  isMenuOpen.value = !isMenuOpen.value
}

function closeMenu() {
  isMenuOpen.value = false
}

function navHref(link: (typeof navLinks)[number]) {
  const base = localePath(link.to)
  return link.hash ? `${base}${link.hash}` : base
}

function isActive(link: (typeof navLinks)[number]) {
  if (link.to === 'kontakt') return route.name?.toString().includes('kontakt')
  if (!isOnIndexPage()) return false
  if (!link.hash) return activeSection.value === ''
  return activeSection.value === link.hash.slice(1)
}

async function handleNavClick(link: (typeof navLinks)[number], event: MouseEvent) {
  if (!isOnIndexPage()) {
    closeMenu()
    return
  }

  if (link.hash) {
    event.preventDefault()
    closeMenu()
    activeSection.value = link.hash.slice(1)
    document.querySelector(link.hash)?.scrollIntoView({ behavior: 'smooth' })
    history.replaceState(null, '', link.hash)
    return
  }

  if (link.to === 'index') {
    event.preventDefault()
    closeMenu()
    activeSection.value = ''
    window.scrollTo({ top: 0, behavior: 'smooth' })
    history.replaceState(null, '', window.location.pathname)
    return
  }

  closeMenu()
}

async function changeLocale(code: string) {
  if (locale.value === code) return
  closeMenu()
  await setLocale(code)
}

onMounted(() => {
  const onScroll = () => {
    isScrolled.value = window.scrollY > 20
    updateActiveSection()
  }
  window.addEventListener('scroll', onScroll, { passive: true })

  const hash = window.location.hash.slice(1)
  if (hash && (homeSectionIds as readonly string[]).includes(hash)) {
    activeSection.value = hash
    nextTick(() => {
      document.getElementById(hash)?.scrollIntoView()
      isScrolled.value = window.scrollY > 20
    })
  } else {
    onScroll()
  }

  onUnmounted(() => window.removeEventListener('scroll', onScroll))
})

watch(() => route.fullPath, () => {
  closeMenu()
  nextTick(() => {
    if (isOnIndexPage()) {
      activeSection.value = window.location.hash.slice(1)
      updateActiveSection()
    } else {
      activeSection.value = ''
    }
  })
})

watch(isMenuOpen, (open) => {
  document.body.style.overflow = open ? 'hidden' : ''
})

onUnmounted(() => {
  document.body.style.overflow = ''
})
</script>

<template>
  <header
    class="nav"
    :class="{
      'nav--scrolled': isScrolled,
      'nav--menu-open': isMenuOpen
    }"
  >
    <div class="container nav__inner">
      <NuxtLink :to="localePath('index')" class="nav__logo" @click="closeMenu">
        {{ siteConfig.name }}
      </NuxtLink>

      <nav class="nav__links" :class="{ 'nav__links--open': isMenuOpen }">
        <NuxtLink
          v-for="link in navLinks"
          :key="link.key"
          :to="navHref(link)"
          class="nav__link"
          :class="{ 'nav__link--active': isActive(link) }"
          @click="handleNavClick(link, $event)"
        >
          {{ t(`nav.${link.key}`) }}
        </NuxtLink>

        <div class="nav__mobile-actions">
          <NuxtLink
            :to="localePath('kontakt')"
            class="btn btn--primary btn--sm"
            @click="closeMenu"
          >
            {{ t('nav.cta') }}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </NuxtLink>
        </div>
      </nav>

      <div class="nav__actions">
        <div class="nav__lang-switch">
          <button
            v-for="code in availableLocales"
            :key="code"
            type="button"
            class="nav__lang-btn"
            :class="{ 'nav__lang-btn--active': locale === code }"
            @click="changeLocale(code)"
          >
            {{ code === 'pl' ? 'PL' : 'UA' }}
          </button>
        </div>
        <NuxtLink :to="localePath('kontakt')" class="btn btn--primary btn--sm nav__cta">
          {{ t('nav.cta') }}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </NuxtLink>
      </div>

      <button
        type="button"
        class="nav__burger"
        :class="{ 'nav__burger--open': isMenuOpen }"
        :aria-expanded="isMenuOpen"
        :aria-label="isMenuOpen ? 'Close menu' : 'Open menu'"
        @click="toggleMenu"
      >
        <span />
        <span />
        <span />
      </button>
    </div>

    <div
      v-if="isMenuOpen"
      class="nav__overlay"
      aria-hidden="true"
      @click="closeMenu"
    />
  </header>
</template>

<style scoped>
.nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  height: var(--nav-height);
  transition: background 0.3s, box-shadow 0.3s;
}

.nav--scrolled,
.nav--menu-open {
  background: rgba(15, 23, 42, 0.95);
  backdrop-filter: blur(12px);
  box-shadow: 0 2px 20px rgba(0, 0, 0, 0.2);
}

.nav__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100%;
  gap: 24px;
  position: relative;
  z-index: 2;
}

.nav__logo {
  font-size: 1.25rem;
  font-weight: 800;
  color: var(--color-white);
  white-space: nowrap;
  z-index: 2;
}

.nav__links {
  display: flex;
  align-items: center;
  gap: 8px;
}

.nav__link {
  padding: 8px 14px;
  font-size: 0.875rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.75);
  border-radius: var(--radius-sm);
  transition: color 0.2s, background 0.2s;
}

.nav__link:hover,
.nav__link--active {
  color: var(--color-white);
  background: rgba(255, 255, 255, 0.08);
}

.nav__actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.nav__lang-switch {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 3px;
  background: rgba(255, 255, 255, 0.08);
  border-radius: 50px;
  border: 1px solid rgba(255, 255, 255, 0.15);
}

.nav__lang-btn {
  padding: 5px 12px;
  font-size: 0.8125rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.6);
  border-radius: 50px;
  transition: all 0.2s;
}

.nav__lang-btn:hover {
  color: var(--color-white);
}

.nav__lang-btn--active {
  background: var(--color-primary);
  color: var(--color-white);
}

.nav__cta {
  display: none;
}

.nav__mobile-actions {
  display: none;
}

.nav__burger {
  display: none;
  flex-direction: column;
  justify-content: center;
  gap: 5px;
  width: 40px;
  height: 40px;
  padding: 8px;
  z-index: 2;
}

.nav__burger span {
  display: block;
  width: 24px;
  height: 2px;
  background: var(--color-white);
  border-radius: 2px;
  transition: transform 0.3s, opacity 0.3s;
}

.nav__burger--open span:nth-child(1) {
  transform: translateY(7px) rotate(45deg);
}

.nav__burger--open span:nth-child(2) {
  opacity: 0;
}

.nav__burger--open span:nth-child(3) {
  transform: translateY(-7px) rotate(-45deg);
}

.nav__overlay {
  display: none;
}

@media (min-width: 1024px) {
  .nav__cta {
    display: inline-flex;
  }
}

@media (max-width: 1023px) {
  .nav__links {
    position: fixed;
    top: var(--nav-height);
    left: 0;
    right: 0;
    bottom: 0;
    flex-direction: column;
    align-items: stretch;
    padding: 24px;
    background: var(--color-dark);
    transform: translateX(100%);
    transition: transform 0.3s ease;
    gap: 4px;
    z-index: 1;
    overflow-y: auto;
  }

  .nav__links--open {
    transform: translateX(0);
  }

  .nav__link {
    padding: 14px 16px;
    font-size: 1rem;
  }

  .nav__cta {
    display: none;
  }

  .nav__mobile-actions {
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-top: 24px;
    padding-top: 24px;
    border-top: 1px solid rgba(255, 255, 255, 0.1);
  }

  .nav__burger {
    display: flex;
  }

  .nav__overlay {
    display: block;
    position: fixed;
    inset: 0;
    top: var(--nav-height);
    background: rgba(0, 0, 0, 0.5);
    z-index: 0;
  }
}
</style>
