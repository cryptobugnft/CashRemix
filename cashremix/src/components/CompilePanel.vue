<template>
  <button @click="compile">Compile</button>
  <pre>{{ output }}</pre>
</template>

<script>
import { compileCash } from "../compiler/cashc";

export default {
  props: ["source"],
  data() {
    return { output: "" };
  },
  methods: {
    async compile() {
      try {
        const artifact = await compileCash(this.source);
        this.output = JSON.stringify(artifact, null, 2);
        window.__artifact = artifact; // store globally for deploy
      } catch (err) {
        this.output = err.message || err;
      }
    },
  },
};
</script>
