import Web3 from 'web3';

const RPC_URL = 'https://rpc.sepolia.org';

export const initWeb3 = () => {
    try {
        var web = new Web3(RPC_URL);
        return web;
    } catch (error) {
        console.error('Failed to initialize Web3:', error);
        throw new Error('Failed to connect to Ethereum network');
    }
};

export const generateWallet = () => {
    const web3 = initWeb3();
    const account = web3.eth.accounts.create();
    return {
        address: account.address,
        privateKey: account.privateKey
    };
};

export const getAccountFromPrivateKey = (privateKey) => {
    const web3 = initWeb3();
    return web3.eth.accounts.privateKeyToAccount(privateKey);
};


export const sendETH = async (privateKey, to, amount) => {
    try {
        const web3 = initWeb3();
        const account = web3.eth.accounts.privateKeyToAccount(privateKey);
        const amountWei = web3.utils.toWei(amount, 'ether');


        const gasPrice = await web3.eth.getGasPrice();

        const nonce = await web3.eth.getTransactionCount(account.address, 'pending');


        console.log("Gas Price:", gasPrice, "nounce", nonce);
        // Create transaction
        const tx = {
            from: account.address,
            to: to,
            value: amountWei,
            gas: 21000,
            gasPrice: gasPrice,
            nonce: nonce
        };

        // Sign transaction
        const signedTx = await account.signTransaction(tx);

        // Send signed transaction
        const receipt = await web3.eth.sendSignedTransaction(signedTx.rawTransaction);

        return receipt;
    } catch (error) {
        console.error('Transaction error:', error);

    }
};
