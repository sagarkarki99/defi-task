import React, { useState, useEffect } from "react";
import Send from "./Send";
import Receive from "./Receive";
import { generateWallet } from "./web3Utils";


// Section for wallet actions like send, receive
export function WalletActionSection() {
    const [activeView, setActiveView] = useState("");

    useEffect(() => {
        const privateKey = localStorage.getItem('walletPrivateKey');
        if (!privateKey) {
            const wallet = generateWallet();
            localStorage.setItem('walletPrivateKey', wallet.privateKey);
        }
    }, []);

    return (
        <div className="wallet-top-section">
            <div className="wallet-actions">
                <button
                    className={`action-card ${activeView === "send" ? "active" : ""}`}
                    onClick={() => setActiveView("send")}
                >
                    <h3>Send</h3>
                </button>
                <button
                    className={`action-card receive-card ${activeView === "receive" ? "active" : ""}`}
                    onClick={() => setActiveView("receive")}
                >
                    <h3>Receive</h3>
                </button>
            </div>
            <div className="wallet-content">
                {activeView === "send" ? <Send /> : <Receive />}
            </div>
        </div>
    );
}

export function TransactionSection() {
    return (
        <div className="wallet-bottom-section">
            <h2 className="transactions-title">Transaction History</h2>
            <div className="transactions-list">
                <p>Transaction will be displayed here</p>
            </div>
        </div>
    );
}
