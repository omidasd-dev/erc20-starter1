const { expect } = require("chai");

describe("MyToken", function () {
    let token, owner, addr1, addr2;

    beforeEach(async function () {
        [owner, addr1, addr2] = await ethers.getSigners();
        const Token = await ethers.getContractFactory("MyToken");
        token = await Token.deploy();
    });

    it("Should have correct name and symbol", async function () {
        expect(await token.name()).to.equal("Omid");
        expect(await token.symbol()).to.equal("OMD");
    });

    it("Should assign initial supply to owner", async function () {
        const ownerBalance = await token.balanceOf(owner.address);
        const totalSupply = await token.totalSupply();
        expect(ownerBalance).to.equal(totalSupply);
    });

    it("Should allow transfers between accounts", async function () {
        await token.transfer(addr1.address, 1000);
        expect(await token.balanceOf(addr1.address)).to.equal(1000);
    });

    it("Only owner can mint", async function () {
        await token.mint(addr1.address, 500);
        expect(await token.balanceOf(addr1.address)).to.equal(500);
        
        // استفاده از روش کلی برای بررسی revert بدون توجه به پیام خاص
        await expect(
            token.connect(addr1).mint(addr2.address, 100)
        ).to.be.reverted;
    });

    it("Should allow burn", async function () {
        await token.transfer(addr1.address, 1000);
        await token.connect(addr1).burn(500);
        expect(await token.balanceOf(addr1.address)).to.equal(500);
    });
});