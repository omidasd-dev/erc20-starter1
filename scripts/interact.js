const { ethers } = require("hardhat");

async function main() {
  const contractAddress = "0x304F88126Ce2e9fcbBA87eB505e98Da6Db5e1Cba";

  const MyToken = await ethers.getContractFactory("MyToken");
  const contract = MyToken.attach(contractAddress);

  const [owner, addr1] = await ethers.getSigners();

  // اطلاعات اولیه
  console.log("👑 صاحب توکن:", owner.address);
  console.log("👤 کاربر دیگر:", addr1.address);

  // موجودی قبل از انتقال
  let balanceOwner = await contract.balanceOf(owner.address);
  let balanceAddr1 = await contract.balanceOf(addr1.address);
  console.log("📊 موجودی صاحب قبل:", ethers.formatUnits(balanceOwner, 18));
  console.log("📊 موجودی کاربر قبل:", ethers.formatUnits(balanceAddr1, 18));

  // انتقال توکن
  const tx = await contract.transfer(addr1.address, ethers.parseUnits("5000", 18));
  await tx.wait();

  console.log("✅ ۵۰۰۰ OMD منتقل شد!");

  // موجودی بعد از انتقال
  balanceOwner = await contract.balanceOf(owner.address);
  balanceAddr1 = await contract.balanceOf(addr1.address);
  console.log("📊 موجودی صاحب بعد:", ethers.formatUnits(balanceOwner, 18));
  console.log("📊 موجودی کاربر بعد:", ethers.formatUnits(balanceAddr1, 18));
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
