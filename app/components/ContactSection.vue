<script setup lang="ts">
import { siteConfig } from '#data/districts'

const { t } = useI18n()

const form = reactive({
  name: '',
  business: '',
  phone: ''
})

function onSubmit() {
  const subject = encodeURIComponent('Site For Your Business — kontakt')
  const body = encodeURIComponent(
    `Imię: ${form.name}\nFirma: ${form.business}\nTelefon: ${form.phone}`
  )
  window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`
}
</script>

<template>
  <section id="contact" class="section section--alt contact">
    <div class="container">
      <div class="contact__grid">
        <div class="contact__info">
          <div class="contact__avatar">
            <div class="contact__avatar-placeholder">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="64" height="64">
                <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/>
              </svg>
            </div>
          </div>
          <h2 class="contact__greeting">{{ t('contact.greeting') }}</h2>
          <p class="contact__bio">{{ t('contact.bio', { city: t('site.city') }) }}</p>

          <div class="contact__phone-block">
            <p class="contact__phone-label">{{ t('contact.callNow') }}</p>
            <a :href="`tel:${siteConfig.phoneRaw}`" class="contact__phone">
              {{ siteConfig.phone }}
            </a>
          </div>

          <div class="contact__messengers">
            <p class="contact__messengers-label">{{ t('contact.messengers') }}</p>
            <div class="contact__messengers-links">
              <a
                :href="siteConfig.social.whatsapp"
                target="_blank"
                rel="noopener noreferrer"
                class="contact__messenger contact__messenger--whatsapp"
                aria-label="WhatsApp"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                WhatsApp
              </a>
              <a
                :href="siteConfig.social.viber"
                class="contact__messenger contact__messenger--viber"
                aria-label="Viber"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
                  <path d="M11.398.002C9.473.028 5.331.344 3.014 2.467 1.294 4.177.693 6.698.623 9.82c-.06 2.79-.13 8.027 4.918 9.43v2.006s-.037.91.568 1.093c.728.227 1.157-.468 1.853-1.214 1.003-1.084 1.494-1.76 2.453-2.86 6.105.572 10.83-2.62 11.358-9.206.457-5.564-2.124-9.04-6.87-10.48C15.398.057 13.298-.02 11.398.002zm.057 1.928c1.77-.02 3.664.05 5.328.548 4.125 1.23 6.365 4.18 5.94 8.86-.45 4.876-4.52 7.72-10.26 7.22-.39-.034-.78-.08-1.17-.14l-2.89 3.01-.003-2.01c-4.19-1.11-3.94-5.67-3.89-8.15.06-2.57.55-4.72 2.02-6.09 1.94-1.8 5.52-2.05 7.12-2.05z"/>
                </svg>
                Viber
              </a>
              <a
                :href="siteConfig.social.telegram"
                target="_blank"
                rel="noopener noreferrer"
                class="contact__messenger contact__messenger--telegram"
                aria-label="Telegram"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/>
                </svg>
                Telegram
              </a>
            </div>
          </div>
        </div>

        <div class="contact__form-wrap card">
          <h3 class="contact__form-title">{{ t('contact.formTitle') }}</h3>
          <form class="contact__form" @submit.prevent="onSubmit">
            <div class="contact__field">
              <label for="name">{{ t('contact.name') }}</label>
              <input id="name" v-model="form.name" type="text" required />
            </div>
            <div class="contact__field">
              <label for="business">{{ t('contact.business') }}</label>
              <input id="business" v-model="form.business" type="text" />
            </div>
            <div class="contact__field">
              <label for="phone">{{ t('contact.phone') }}</label>
              <input id="phone" v-model="form.phone" type="tel" required />
            </div>
            <button type="submit" class="btn btn--primary contact__submit">
              {{ t('contact.submit') }}
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact__grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 48px;
  align-items: start;
}

.contact__avatar {
  margin-bottom: 24px;
}

.contact__avatar-placeholder {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--color-primary), var(--color-accent));
  display: flex;
  align-items: center;
  justify-content: center;
  color: rgba(255, 255, 255, 0.8);
}

.contact__greeting {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--color-dark);
  margin-bottom: 12px;
  line-height: 1.3;
}

.contact__bio {
  font-size: 1rem;
  color: var(--color-text-muted);
  margin-bottom: 32px;
  line-height: 1.7;
}

.contact__phone-block {
  margin-bottom: 28px;
}

.contact__phone-label {
  font-size: 0.875rem;
  color: var(--color-text-muted);
  margin-bottom: 6px;
}

.contact__phone {
  font-size: clamp(1.75rem, 5vw, 2.5rem);
  font-weight: 800;
  color: var(--color-primary);
  letter-spacing: -0.02em;
  transition: color 0.2s;
}

.contact__phone:hover {
  color: var(--color-primary-dark);
}

.contact__messengers-label {
  font-size: 0.875rem;
  color: var(--color-text-muted);
  margin-bottom: 12px;
}

.contact__messengers-links {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.contact__messenger {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  border-radius: 50px;
  font-size: 0.875rem;
  font-weight: 600;
  transition: transform 0.2s, box-shadow 0.2s;
}

.contact__messenger:hover {
  transform: translateY(-2px);
}

.contact__messenger--whatsapp {
  background: #25d366;
  color: white;
}

.contact__messenger--viber {
  background: #7360f2;
  color: white;
}

.contact__messenger--telegram {
  background: #0088cc;
  color: white;
}

.contact__form-wrap {
  padding: 36px;
}

.contact__form-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--color-dark);
  margin-bottom: 24px;
}

.contact__field {
  margin-bottom: 20px;
}

.contact__field label {
  display: block;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--color-text);
  margin-bottom: 8px;
}

.contact__field input {
  width: 100%;
  padding: 14px 16px;
  font-size: 1rem;
  font-family: inherit;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-white);
  transition: border-color 0.2s, box-shadow 0.2s;
}

.contact__field input:focus {
  outline: none;
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.15);
}

.contact__submit {
  width: 100%;
  margin-top: 8px;
}

@media (max-width: 768px) {
  .contact__grid {
    grid-template-columns: 1fr;
    gap: 32px;
  }
}
</style>
