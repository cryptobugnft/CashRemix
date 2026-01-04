<template>
  <div ref="editorContainer" class="h-full w-full"></div>
</template>

<script>
import { onMounted, ref } from "vue";
import * as monaco from "monaco-editor";

export default {
  props: ["modelValue"],
  emits: ["update:modelValue"],
  setup(props, { emit }) {
    const editorContainer = ref(null);
    let editorInstance = null;

    onMounted(() => {
      editorInstance = monaco.editor.create(editorContainer.value, {
        value: props.modelValue || '',
        language: "javascript",
        theme: "vs-dark",
        fontSize: 14,
        minimap: { enabled: false },
      });

      editorInstance.onDidChangeModelContent(() => {
        emit("update:modelValue", editorInstance.getValue());
      });
    });

    return { editorContainer };
  },
};
</script>

<style scoped>
/* Editor will fill the container */
</style>
