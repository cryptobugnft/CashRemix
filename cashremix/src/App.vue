<template>
  <div class="h-screen flex flex-col">
    <!-- Top bar -->
    <TopBar @compile="compile" @deploy="deploy" />

    <!-- Main split: sidebar | editor+output -->
    <div id="mainSplit" class="flex flex-1 min-h-0">
      
      <!-- Sidebar -->
      <div id="sidebar" class="h-full">
        <Sidebar 
          :files="files" 
          :currentFile="currentFile"
          @select-file="selectFile"
          @new-file="addFile"
        />
      </div>

      <!-- Editor + Output split -->
      <div id="editorSplit" class="flex-1 flex flex-col min-h-0">
        
        <!-- Editor Panel -->
        <div id="editor" class="flex-1 min-h-0">
          <EditorPanel 
            :files="files" 
            :currentFile="currentFile" 
            @update-file-content="updateFileContent"
          />
        </div>

        <!-- Output Panel -->
        <div id="output" class="h-40 min-h-0">
          <OutputPanel :output="output" />
        </div>

      </div>
    </div>
  </div>
</template>

<script>
import TopBar from './components/TopBar.vue';
import Sidebar from './components/Sidebar.vue';
import EditorPanel from './components/EditorPanel.vue';
import OutputPanel from './components/OutputPanel.vue';
import Split from 'split.js';
import { compileCash } from './compiler/cashc.js';
import { deployContract } from './runtime/contract.js';

export default {
  name: "App",
  components: { TopBar, Sidebar, EditorPanel, OutputPanel },
  data() {
    return {
      // Reactive files object
      files: {
        "Vault.cash": `contract Vault(pubkey owner) { 
  function unlock(sig s) { 
    require(checkSig(s, owner)); 
  } 
}`
      },
      currentFile: "Vault.cash",
      output: ""
    };
  },
  methods: {
    // Switch file
    selectFile(name) {
      this.currentFile = name;
    },

    // Add new file
    addFile() {
      const base = "NewFile";
      let idx = 1;
      while (this.files[`${base}${idx}.cash`]) idx++;
      const newName = `${base}${idx}.cash`;

      // ✅ Vue 3 reactive assignment
      this.files[newName] = "";
      this.currentFile = newName; // switch to new file immediately
    },

    // Update file content from editor
    updateFileContent({ name, content }) {
      this.files[name] = content;
    },

    // Compile current file
    async compile() {
      try {
        const artifact = await compileCash(this.files[this.currentFile]);
        this.output = JSON.stringify(artifact, null, 2);
        window.__artifact = artifact; // store globally for deploy
      } catch (err) {
        this.output = err.message || err;
      }
    },

    // Deploy compiled contract
    async deploy() {
      if (!window.__artifact) {
        this.output = "Compile first!";
        return;
      }
      try {
        const res = await deployContract(window.__artifact, []);
        this.output = JSON.stringify(res, null, 2);
      } catch (err) {
        this.output = err.message || err;
      }
    }
  },
  mounted() {
    // Vertical split: sidebar | editor+output
    Split(['#sidebar', '#editorSplit'], {
      sizes: [20, 80],
      minSize: [200, 400],
      gutterSize: 6,
      cursor: 'col-resize'
    });

    // Horizontal split: editor | output
    Split(['#editor', '#output'], {
      direction: 'vertical',
      sizes: [70, 30],
      minSize: [200, 100],
      gutterSize: 6,
      cursor: 'row-resize'
    });
  }
};
</script>

<style scoped>
/* Ensure all flex children expand correctly */
#mainSplit, #editorSplit, #editor, #output, #sidebar {
  min-height: 0;
}
</style>
