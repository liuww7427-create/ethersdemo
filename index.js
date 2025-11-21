import { ethers } from "ethers";

/**
 * APIKEY获取地址
 * https://developer.metamask.io/key/settings
 * 
 * https://sepolia.infura.io/v3/APIKEY
 */
const provider = new ethers.JsonRpcProvider("https://sepolia.infura.io/v3/APIKEY");

// 钱包地址
const address = "钱包地址";

async function main() {
    const balance = await provider.getBalance(address);
    console.log("余额（ETH）：", ethers.formatEther(balance));

    const blockNumber = await provider.getBlockNumber();
    console.log("最新区块高度：", blockNumber);

    const block = await provider.getBlock(blockNumber);
    console.log(block);
    
    // 交易哈希
    const tx = await provider.getTransaction("0x1cf72e414303baefaaf9443a4e5f9dcfd28af1e129e9fa72c204f830ec2dd8a8");
    console.log("交易详情:", tx);
}

main();