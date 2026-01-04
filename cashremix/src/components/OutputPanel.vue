<template>
  <div class="h-full bg-gray-900 border border-gray-700 p-2 overflow-auto font-mono text-sm">
    <pre>{{ output }}</pre>
  </div>
</template>

<script>
export default {
  props: ['output']
}
</script>
