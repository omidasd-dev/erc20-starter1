const { ethers } = require("hardhat");

async function main() {
  console.log("🚀 شروع فرآیند دپلوی...");
  
  // دریافت اولین حساب (Deployer)
  const [deployer] = await ethers.getSigners();
  console.log("👤 حساب دیپلوی:", deployer.address);
  console.log("💰 موجودی:", ethers.formatEther(await deployer.provider.getBalance(deployer.address)) + " ETH");

  // کامپایل قرارداد
  console.log("📦 کامپایل قرارداد...");
  const Token = await ethers.getContractFactory("MyToken");
  
  // دپلوی قرارداد
  console.log("🔄 در حال دپلوی...");
  const token = await Token.deploy();
  await token.waitForDeployment();
  
  const tokenAddress = await token.getAddress();
  console.log("✅ قرارداد دپلوی شد!");
  console.log("📌 آدرس قرارداد:", tokenAddress);
  
  // اطلاعات توکن
  console.log("\n📊 اطلاعات توکن:");
  console.log("📛 نام:", await token.name());
  console.log("🔣 نماد:", await token.symbol());
  console.log("💰 عرضه کل:", ethers.formatEther(await token.totalSupply()) + " OMD");
  
  // بررسی موجودی دیپلویر
  const deployerBalance = await token.balanceOf(deployer.address);
  console.log("💼 موجودی دیپلویر:", ethers.formatEther(deployerBalance) + " OMD");

  console.log("\n🎉 دپلوی با موفقیت انجام شد!");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ خطا:", error);
    process.exit(1);
  });