<script setup lang="ts">
import Icon from './Icon.vue'
const rules = [
  'Продавай только своё и честно описывай состояние вещи.',
  'Встречайтесь в кампусе: корпуса, общежития, библиотека.',
  'Никаких предоплат незнакомцам — оплата при встрече.',
  'Уважай других: НГУ маленькая, все друг друга знают.',
]
</script>
<template>
  <ul class="card divide-rows overflow-hidden">
    <li v-for="(r, i) in rules" :key="i" class="flex items-start gap-3 p-3.5">
      <span class="set-ico" style="width: 30px; height: 30px; background: var(--green-100); color: var(--green-700)"><Icon name="check" :size="14" /></span>
      <span class="text-[13px] leading-relaxed">{{ r }}</span>
    </li>
  </ul>
</template>