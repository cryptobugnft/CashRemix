<template>
  <div class="flex h-screen font-sans relative">
    <!-- Sidebar -->
    <div class="w-64 bg-gray-900 text-gray-100 flex flex-col">
      <div class="px-4 py-3 border-b border-gray-700">
        <h2 class="text-lg font-bold">Files</h2>
      </div>
      <ul class="flex-1 overflow-auto">
        <li v-for="file in fileNames" :key="file">
          <button
            class="w-full text-left px-4 py-2 hover:bg-gray-700 rounded-r"
            :class="file === currentFile ? 'bg-gray-800 font-semibold' : ''"
            @click="selectFile(file)"
          >
            {{ file }}
          </button>
        </li>
      </ul>
      <div class="p-4 border-t border-gray-700 flex flex-col space-y-2">
        <button
          class="px-3 py-2 bg-green-600 hover:bg-green-700 rounded disabled:opacity-50"
          @click="compileCurrent"
          :disabled="!compilerReady"
        >
          {{ compilerReady ? "Compile" : "Loading Compiler..." }}
        </button>
        <button
          class="px-3 py-2 bg-blue-600 hover:bg-blue-700 rounded"
          @click="addFile"
        >
          + New File
        </button>
      </div>
    </div>

    <!-- Split Editor + Output -->
    <div id="split-container" class="flex-1 flex">
      <div id="editor" class="w-1/2 border-r border-gray-700"></div>
      <pre class="w-1/2 bg-gray-100 text-black overflow-auto">{{ output }}</pre>
    </div>

    <!-- Loading overlay -->
    <div v-if="!compilerReady" class="absolute inset-0 flex items-center justify-center bg-gray-900 text-white text-lg z-50">
      Loading CashScript Compiler...
    </div>
  </div>
</template>

<script setup>
import { reactive, ref, computed, onMounted } from "vue";
import Split from "split.js";
import * as monaco from "monaco-editor/esm/vs/editor/editor.api.js";

// --- Files state ---
const files = reactive({
  "Vault.cash": `contract Vault(pubkey owner) {
  function unlock(sig s) {
    require(checkSig(s, owner));
  }
}`
});

const currentFile = ref("Vault.cash");
const output = ref("");
let editor;

// --- Compiler ready ---
const compilerReady = ref(false);
const fileNames = computed(() => Object.keys(files));

// --- File actions ---
function selectFile(file) {
  currentFile.value = file;
  editor.setValue(files[file]);
}

function addFile() {
  const name = prompt("New file name:");
  if (!name) return;
  files[name] = "";
  currentFile.value = name;
  editor.setValue("");
}

// --- Compile ---
function compileCurrent() {
  console.log("Compile clicked...");
  if (!compilerReady.value) {
    output.value = "Compiler not loaded yet!";
    console.log("Compiler not ready", window.CashScript);
    return;
  }
  try {
    const artifact = window.CashScript.Compiler.compileString(
      files[currentFile.value],
      { target: "bch", artifactName: "Contract" }
    );
    output.value = JSON.stringify(artifact, null, 2);
    console.log("Compile successful!", artifact);
  } catch (err) {
    output.value = err.message || err;
    console.error("Compile error", err);
  }
}

// --- Initialize Monaco + Split + Compiler ---
onMounted(() => {
  console.log("App mounted, checking CashScript...");
  const checkCompiler = setInterval(() => {
    if (window.CashScript && window.CashScript.Compiler) {
      compilerReady.value = true;
      clearInterval(checkCompiler);
      console.log("CashScript Playground compiler ready!");
    }
  }, 100);

  // Split editor/output
  Split(["#editor", "pre"], { sizes: [50, 50], minSize: 200 });

  // Monaco editor
  editor = monaco.editor.create(document.getElementById("editor"), {
    value: files[currentFile.value],
    language: "javascript",
    theme: "vs-dark",
    automaticLayout: true,
    fontSize: 14,
    minimap: { enabled: false }
  });

  editor.onDidChangeModelContent(() => {
    files[currentFile.value] = editor.getValue();
  });
});
</script>

<style>
html, body, #app { height: 100%; margin: 0; }
</style>
