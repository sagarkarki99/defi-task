import React from "react";
import { WalletActionSection, TransactionSection } from "../../components/wallet/WalletSection";
import "./index.css";

function Wallet() {
    return (
        <div className="wallet-page">
            <div className="container">
                <WalletActionSection />
                <TransactionSection />
            </div>
        </div>
    );
}

export default Wallet;
