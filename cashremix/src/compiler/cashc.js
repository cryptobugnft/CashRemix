// Import Compiler directly
import * as CashScript from "cashscript";

export async function compileCash(source) {
  try {
    // Use the compileString function directly from the namespace
    const artifact = CashScript.compileString(source, {
      target: "bch",
      artifactName: "Contract",
    });
    return artifact;
  } catch (err) {
    throw new Error(err.message || err);
  }
}
