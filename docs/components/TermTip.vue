<script setup>
defineProps({
  term: { type: String, required: true },
  tip: { type: String, required: true }
})
</script>

<template>
  <span class="term-tip" :data-tip="tip" tabindex="0">
    <strong>{{ term }}</strong>
  </span>
</template>

<style scoped>
.term-tip {
  position: relative;
  display: inline-block;
  border-bottom: 1px dotted var(--vp-c-brand-1);
  cursor: help;
}

.term-tip::after {
  content: attr(data-tip);
  position: absolute;
  bottom: calc(100% + 6px);
  left: 50%;
  transform: translateX(-50%);
  width: max-content;
  max-width: 260px;
  padding: 6px 10px;
  border-radius: 6px;
  background: var(--vp-c-bg-elv, #1e1e20);
  color: var(--vp-c-text-1);
  border: 1px solid var(--vp-c-divider);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.22);
  font-size: 0.82rem;
  font-weight: 400;
  line-height: 1.35;
  white-space: normal;
  pointer-events: none;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.15s ease;
  z-index: 30;
}

.term-tip:hover::after,
.term-tip:focus::after {
  opacity: 1;
  visibility: visible;
}
</style>
