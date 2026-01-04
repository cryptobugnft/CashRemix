import * as Mainnet from "mainnet-js";

export async function deployContract(artifact, constructorArgs = []) {
  try {
    const wallet = await Mainnet.Wallet.fromRandom();

    const contract = new Mainnet.Contract(artifact, constructorArgs, {
      provider: wallet.provider,
    });

    const tx = await contract.deploy(wallet);

    return {
      address: contract.address,
      txid: tx.txid,
      walletMnemonic: wallet.mnemonic,
    };
  } catch (err) {
    throw new Error(err.message || err);
  }
}
