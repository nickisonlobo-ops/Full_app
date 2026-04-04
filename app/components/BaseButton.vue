<template>
  <component
    :is="href ? 'a' : 'button'"
    v-bind="linkProps"
    :type="href ? undefined : type"
    :disabled="disabled || loading"
    class="inline-flex items-center justify-center gap-2 font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#05080F] disabled:opacity-50 disabled:cursor-not-allowed"
    :class="[variantClasses, sizeClasses]"
    @click="emit('click', $event)"
  >
    <span v-if="loading" class="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin shrink-0"></span>
    <slot />
  </component>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  type?: 'button' | 'submit' | 'reset'
  href?: string
  target?: string
  rel?: string
  disabled?: boolean
  loading?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  type: 'button',
  disabled: false,
  loading: false,
})

const emit = defineEmits<{
  click: [event: MouseEvent]
}>()

const variantClasses = computed(() => ({
  primary: 'bg-gradient-to-r from-blue-600 to-emerald-500 text-white hover:opacity-90 shadow-lg shadow-blue-900/30',
  secondary: 'border border-[#1A2A45] text-slate-300 hover:border-cyan-700 hover:bg-[#0C1628]',
  ghost: 'text-cyan-400 hover:text-cyan-300 hover:bg-[#0C1628]',
}[props.variant]))

const sizeClasses = computed(() => ({
  sm: 'px-4 py-2 text-sm rounded-lg',
  md: 'px-6 py-3 text-sm rounded-xl',
  lg: 'px-8 py-4 text-base rounded-xl',
}[props.size]))

const linkProps = computed(() =>
  props.href
    ? { href: props.href, target: props.target, rel: props.rel }
    : {}
)
</script>
