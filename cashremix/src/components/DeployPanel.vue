<template>
  <button @click="deploy">Deploy Contract</button>
  <pre>{{ result }}</pre>
</template>

<script>
import { deployContract } from "../runtime/contract";

export default {
  data() {
    return { result: "" };
  },
  methods: {
    async deploy() {
      const artifact = window.__artifact;
      if (!artifact) {
        this.result = "Compile first!";
        return;
      }
      try {
        const res = await deployContract(artifact, []);
        this.result = JSON.stringify(res, null, 2);
      } catch (err) {
        this.result = err.message || err;
      }
    },
  },
};
</script>
