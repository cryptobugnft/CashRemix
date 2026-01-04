<template>
  <div class="bg-gray-900 h-full p-2 border-r border-gray-700">
    <div class="flex justify-between mb-2">
      <h2 class="font-bold">Files</h2>
      <button @click="$emit('new-file')" class="text-sm px-1 bg-gray-700 rounded hover:bg-gray-600">+</button>
    </div>
    <ul class="space-y-1">
      <li v-for="file in filesList" :key="file"
          @click="selectFile(file)"
          :class="{'bg-gray-700': currentFile===file, 'hover:bg-gray-600': currentFile!==file}"
          class="px-2 py-1 rounded cursor-pointer">
        {{ file }}
      </li>
    </ul>
  </div>
</template>

<script>
export default {
  props: ["files", "currentFile"],
  emits: ["select-file", "new-file"],
  computed: {
    filesList() {
      return Object.keys(this.files);
    },
  },
  methods: {
    selectFile(name) { this.$emit("select-file", name); },
    newFile() { this.$emit("new-file"); }
  }
}
</script>
