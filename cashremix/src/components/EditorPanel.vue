<template>
  <div ref="editorContainer" class="h-full w-full"></div>
</template>

<script>
import { ref, onMounted, watch } from "vue";
import * as monaco from "monaco-editor";

export default {
  props: ["files", "currentFile"],
  emits: ["update-file-content"],
  setup(props, { emit }) {
    const editorContainer = ref(null);
    let editor = null;
    let models = {}; // Store Monaco models per file

    onMounted(() => {
      // Initialize models
      for (const name in props.files) {
        models[name] = monaco.editor.createModel(
          props.files[name],
          "javascript",
          monaco.Uri.parse(`inmemory:///${name}`)
        );
      }

      // Create single Monaco editor instance
      editor = monaco.editor.create(editorContainer.value, {
        model: models[props.currentFile],
        theme: "vs-dark",
        fontSize: 14,
        minimap: { enabled: false },
        automaticLayout: true, // ✅ critical for resizing
      });

      editor.onDidChangeModelContent(() => {
        const model = editor.getModel();
        const name = Object.keys(models).find((k) => models[k] === model);
        emit("update-file-content", { name, content: model.getValue() });
      });
    });

    // Watch for currentFile changes
    watch(
      () => props.currentFile,
      (newFile) => {
        if (!models[newFile]) {
          // Create model if it doesn’t exist yet
          models[newFile] = monaco.editor.createModel(
            props.files[newFile] || "",
            "javascript",
            monaco.Uri.parse(`inmemory:///${newFile}`)
          );
        }
        editor.setModel(models[newFile]);
      }
    );

    // Watch for file content changes from parent (optional)
    watch(
      () => props.files,
      (newFiles) => {
        for (const name in newFiles) {
          if (models[name] && models[name].getValue() !== newFiles[name]) {
            models[name].setValue(newFiles[name]);
          }
        }
      },
      { deep: true }
    );

    return { editorContainer };
  },
};
</script>

<style scoped>
/* Ensure editor fills parent container */
div[ref="editorContainer"] {
  height: 100%;
  width: 100%;
}
</style>