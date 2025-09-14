import { ethers } from "ethers";

const RPC_URL = "https://sepolia.infura.io/v3/c64668c526f2403fad89f349f6987cee";

async function main() {
  try {
    const provider = new ethers.JsonRpcProvider(RPC_URL);
    const blockNumber = await provider.getBlockNumber();
    console.log("✅ RPC درست کار می‌کنه! آخرین بلاک Sepolia:", blockNumber);
  } catch (err) {
    console.error("❌ RPC کار نمی‌کنه:", err);
  }
}

main();
