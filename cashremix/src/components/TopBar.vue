<template>
  <div class="flex items-center bg-gray-800 p-2 space-x-2 shadow">
    <button @click="$emit('compile')" class="bg-blue-600 px-3 py-1 rounded hover:bg-blue-700">Compile</button>
    <button @click="$emit('deploy')" class="bg-green-600 px-3 py-1 rounded hover:bg-green-700">Deploy</button>
    <span class="ml-auto font-mono text-gray-400">CashRemix IDE</span>
  </div>
</template>

<script>
export default {
  emits: ['compile', 'deploy']
}
</script>
