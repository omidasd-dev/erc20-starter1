import { useState, useEffect } from "react";
import { ethers } from "ethers";
import tokenABI from "./abi.json";

const contractAddress = "0x304F88126Ce2e9fcbBA87eB505e98Da6Db5e1Cba";

export default function App() {
  const [provider, setProvider] = useState(null);
  const [signer, setSigner] = useState(null);
  const [account, setAccount] = useState("");
  const [contract, setContract] = useState(null);
  const [tokenName, setTokenName] = useState("");
  const [tokenSymbol, setTokenSymbol] = useState("");
  const [balance, setBalance] = useState("0");
  const [toAddress, setToAddress] = useState("");
  const [amount, setAmount] = useState("");
  const [txStatus, setTxStatus] = useState("");

  useEffect(() => {
    if (signer && contract) updateBalance();
  }, [signer, contract]);

  const connectWallet = async () => {
    if (!window.ethereum) return alert("Install MetaMask first!");
    const prov = new ethers.BrowserProvider(window.ethereum);
    await prov.send("eth_requestAccounts", []);
    const sign = await prov.getSigner();
    const acc = await sign.getAddress();
    const cont = new ethers.Contract(contractAddress, tokenABI, sign);
    setProvider(prov);
    setSigner(sign);
    setAccount(acc);
    setContract(cont);
    loadTokenData(cont);
  };

  const loadTokenData = async (cont) => {
    const name = await cont.name();
    const symbol = await cont.symbol();
    setTokenName(name);
    setTokenSymbol(symbol);
    updateBalance();
  };

  const updateBalance = async () => {
    if (!contract || !account) return;
    const bal = await contract.balanceOf(account);
    setBalance(ethers.formatUnits(bal, 10));
  };

  const sendToken = async () => {
    if (!contract || !toAddress || !amount) return alert("Fill address and amount");
    try {
      setTxStatus("Pending...");
      const tx = await contract.transfer(
        toAddress,
        ethers.parseUnits(amount, 10)
      );
      await tx.wait();
      setTxStatus("Success! Tx Hash: " + tx.hash);
      updateBalance();
    } catch (err) {
      console.error(err);
      setTxStatus("Transaction Failed: " + (err?.reason || err?.message));
    }
  };

  return (
    <div style={{ fontFamily: "Arial", maxWidth: 600, margin: "50px auto", padding: 20, border: "2px solid #333", borderRadius: 10 }}>
      <h1>Omid Token Dashboard</h1>
      {!account && <button onClick={connectWallet} style={{ padding: 10, margin: 10 }}>Connect Wallet</button>}
      {account && (
        <div>
          <p><b>Account:</b> {account}</p>
          <p><b>Token:</b> {tokenName} ({tokenSymbol})</p>
          <p><b>Balance:</b> {balance}</p>

          <h3>Send Tokens</h3>
          <input placeholder="Recipient address" value={toAddress} onChange={e => setToAddress(e.target.value)} style={{ width: "100%", padding: 8, marginBottom: 8 }} />
          <input placeholder="Amount" value={amount} onChange={e => setAmount(e.target.value)} style={{ width: "100%", padding: 8, marginBottom: 8 }} />
          <button onClick={sendToken} style={{ padding: 10, marginTop: 5 }}>Send Token</button>
          <p><b>Status:</b> {txStatus}</p>
        </div>
      )}
    </div>
  );
}
