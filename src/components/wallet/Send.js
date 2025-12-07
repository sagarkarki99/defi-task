import React, { useState, useEffect } from "react";
import { sendETH, getAccountFromPrivateKey, getBalance } from "./web3Utils";
import "./Send.css";

function Send() {
    const [toAddress, setToAddress] = useState("");
    const [amount, setAmount] = useState("");
    const [account, setAccount] = useState("");
    const [balance, setBalance] = useState(0);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        const privateKey = localStorage.getItem('walletPrivateKey');
        if (privateKey) {
            const acc = getAccountFromPrivateKey(privateKey);
            setAccount(acc.address);
            setBalance("0.00343")
        }
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const privateKey = localStorage.getItem('walletPrivateKey');
        if (!privateKey || !toAddress || !amount) return;

        setLoading(true);
        setError("");

        try {
            const receipt = await sendETH(privateKey, toAddress, amount);
            alert(`Success! TX: ${receipt.transactionHash}`);
            setToAddress("");
            setAmount("");
        } catch (err) {
            setError(err.message || "Transaction failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="send-component">
            {account && (
                <div style={{ fontSize: "12px", marginBottom: "15px" }}>
                    <p>From: {account}</p>
                    <p>Balance: {balance} ETH</p>
                </div>
            )}
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>To Address</label>
                    <input
                        type="text"
                        className="form-control"
                        placeholder="0x..."
                        value={toAddress}
                        onChange={(e) => setToAddress(e.target.value)}
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Amount (ETH)</label>
                    <input
                        type="number"
                        className="form-control"
                        placeholder="0.0"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        step="0.000001"
                        min="0"
                        required
                    />
                </div>
                {error && <p style={{ color: "red", fontSize: "12px" }}>{error}</p>}
                <button type="submit" className="send-button" disabled={loading || !account}>
                    {loading ? "Sending..." : "Send"}
                </button>
            </form>
        </div>
    );
}

export default Send;
