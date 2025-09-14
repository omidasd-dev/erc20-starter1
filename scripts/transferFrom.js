const { ethers } = require("hardhat");

async function main() {
  // قرارداد توکن
  const MyToken = await ethers.getContractFactory("MyToken");
  const myToken = MyToken.attach("0x304F88126Ce2e9fcbBA87eB505e98Da6Db5e1Cba"); // آدرس قرارداد شما

  // گرفتن سه حساب: صاحب، کاربر و دریافت‌کننده
  const [owner, user, recipient] = await ethers.getSigners();

  console.log("👑 صاحب:", owner.address);
  console.log("👤 کاربر:", user.address);
  console.log("🎯 دریافت‌کننده:", recipient.address);

  // موجودی قبل
  let balanceOwner = await myToken.balanceOf(owner.address);
  let balanceRecipient = await myToken.balanceOf(recipient.address);
  console.log("📊 موجودی صاحب قبل:", ethers.formatUnits(balanceOwner, 18));
  console.log("📊 موجودی دریافت‌کننده قبل:", ethers.formatUnits(balanceRecipient, 18));

  // 1️⃣ approve: صاحب اجازه میده کاربر 1000 OMD خرج کنه
  const txApprove = await myToken.connect(owner).approve(
    user.address,
    ethers.parseUnits("1000", 18) // واحد درست
  );
  await txApprove.wait();
  console.log("✅ صاحب اجازه داد کاربر تا 1000 OMD خرج کنه");

  // بررسی allowance
  const allowance = await myToken.allowance(owner.address, user.address);
  console.log("📊 مقدار اجازه (allowance):", ethers.formatUnits(allowance, 18), "OMD");

  // 2️⃣ transferFrom: کاربر 500 OMD از صاحب میگیره و به دریافت‌کننده میده
  const txTransfer = await myToken.connect(user).transferFrom(
    owner.address,
    recipient.address,
    ethers.parseUnits("500", 18) // ۵۰۰ OMD
  );
  await txTransfer.wait();
  console.log("✅ کاربر ۵۰۰ OMD از صاحب برداشت و به دریافت‌کننده داد");

  // موجودی بعد
  balanceOwner = await myToken.balanceOf(owner.address);
  balanceRecipient = await myToken.balanceOf(recipient.address);
  console.log("📊 موجودی صاحب بعد:", ethers.formatUnits(balanceOwner, 18));
  console.log("📊 موجودی دریافت‌کننده بعد:", ethers.formatUnits(balanceRecipient, 18));
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
