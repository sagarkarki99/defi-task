import React, { useState, useEffect } from "react";
import { getAccountFromPrivateKey } from "./web3Utils";
import "./Receive.css";

function Receive() {
    const [walletAddress, setWalletAddress] = useState("");
    const [copied, setCopied] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {

        const privateKey = localStorage.getItem('walletPrivateKey');
        if (privateKey) {
            try {
                const acc = getAccountFromPrivateKey(privateKey);
                setWalletAddress(acc.address);
            } catch (err) {
                setError("Invalid wallet");
            }
        } else {
            setError("No wallet found");
        }
    }, []);

    const copyToClipboard = () => {
        if (walletAddress) {
            navigator.clipboard.writeText(walletAddress);
            setCopied(true);
        }
    };

    if (error) {
        return <div className="receive-component"><p>{error}</p></div>;
    }

    if (!walletAddress) {
        return <div className="receive-component"><p>Loading...</p></div>;
    }

    return (
        <div className="receive-component">
            <div className="address-section">
                <label>Your Wallet Address</label>
                <div className="address-input-container">
                    <input
                        type="text"
                        className="address-input"
                        value={walletAddress}
                        readOnly
                    />
                    <button className="copy-button" onClick={copyToClipboard}>
                        {copied ? "Copied!" : "Copy"}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Receive;
