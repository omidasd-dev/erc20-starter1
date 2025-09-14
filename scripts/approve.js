const { ethers } = require("hardhat");

async function main() {
  // قرارداد رو بگیر (همون MyToken که دپلوی کردی)
  const MyToken = await ethers.getContractFactory("MyToken");
  const myToken = MyToken.attach("0x304F88126Ce2e9fcbBA87eB505e98Da6Db5e1Cba"); // اینجا آدرس قرارداد رو بذار همونی که قبلاً گرفتی

  // حساب‌ها (صاحب و کاربر)
  const [owner, user] = await ethers.getSigners();

  console.log("👑 صاحب:", owner.address);
  console.log("👤 کاربر:", user.address);

  // 1) صاحب به کاربر اجازه میده
  const tx = await myToken.connect(owner).approve(user.address, 1000);
  await tx.wait();
  console.log(`✅ صاحب اجازه داد کاربر تا 1000 OMD خرج کنه`);

  // 2) بررسی allowance
  const allowance = await myToken.allowance(owner.address, user.address);
  console.log(`📊 مقدار اجازه (allowance): ${allowance.toString()} OMD`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
