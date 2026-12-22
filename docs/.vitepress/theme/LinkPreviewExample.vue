<script setup lang="ts">
import { IconWheel } from '@tabler/icons-vue'
</script>

<template>
  <div class="examples">
    <div>
      <strong>Общая карточка сайта</strong>
      <div class="preview">
        <div class="logo" role="img" aria-label="Логотип мастерской в виде колеса">
          <IconWheel :size="76" :stroke="1.6" aria-hidden="true" />
        </div>
        <div class="copy">
          <span>koleso.example</span>
          <strong>Веломастерская «Колесо»</strong>
          Ремонт велосипедов в Москве
        </div>
      </div>
    </div>
    <div>
      <strong>Карточка статьи</strong>
      <div class="preview">
        <svg viewBox="0 0 320 160" role="img" aria-label="Велосипед на фоне зелёных холмов">
          <path fill="#ffe6b8" d="M0 0h320v160H0z" />
          <circle cx="238" cy="50" r="30" fill="#ff895d" />
          <path fill="#98cbb1" d="M0 59Q50 29 132 77T320 55V160H0Z" />
          <path fill="#419587" d="M0 124Q94 118 200 79T320 77V160H0Z" />
          <path fill="#bce194" d="M0 108Q68 133 155 122T320 120V160H0Z" />
          <ellipse cx="158" cy="134" rx="110" ry="4" fill="#86bc81" />
          <g fill="none" stroke="#173349" stroke-width="6" stroke-linejoin="round" stroke-linecap="round">
            <circle cx="97" cy="101" r="32" />
            <circle cx="218" cy="101" r="32" />
            <path d="M140 67 133 46M120 45h24M218 101l-23-63h20" />
            <path stroke="#fffbf1" d="M97 101l43-34 15 36zM140 67l62-10-47 46" />
            <path d="M155 103l9 13h8" />
            <circle cx="155" cy="103" r="6" />
          </g>
        </svg>
        <div class="copy">
          <span>koleso.example</span>
          <strong>Как подготовить велосипед к сезону</strong>
          Чек-лист из 12 проверок перед первой поездкой
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.examples {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 244px), 1fr));
  gap: 20px;
  font-size: 15px;
  line-height: 1.4;
}

.preview {
  margin-top: 8px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  overflow: hidden;
  background: var(--vp-c-bg-soft);
}

.logo {
  display: grid;
  place-items: center;
  aspect-ratio: 2;
  background: #173349;
  color: #bce194;
}

.preview > svg {
  display: block;
  width: 100%;
}

.copy {
  display: grid;
  gap: 4px;
  padding: 12px 16px;
  color: var(--vp-c-text-2);
  font-size: 14px;
}

.copy span {
  font-size: 12px;
}

.copy strong {
  color: var(--vp-c-text-1);
  font-size: 16px;
}
</style>
