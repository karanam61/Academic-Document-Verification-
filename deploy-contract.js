/**
 * Interactive Contract Deployment Helper
 * This script helps you deploy the contract step-by-step
 * 
 * Run with: node deploy-contract.js
 */

const readline = require('readline');
const fs = require('fs');
const path = require('path');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log('\n🚀 Academic Authorship Contract Deployment Helper\n');
console.log('='.repeat(50));
console.log('\n📋 PRE-DEPLOYMENT CHECKLIST:\n');
console.log('1. ✅ MetaMask installed');
console.log('2. ✅ Polygon Mumbai network added to MetaMask');
console.log('3. ✅ Test MATIC received (from faucet)');
console.log('4. ✅ Wallet connected to Polygon Mumbai\n');

rl.question('Have you completed all the above? (yes/no): ', (answer) => {
    if (answer.toLowerCase() !== 'yes') {
        console.log('\n⚠️  Please complete the checklist first!');
        console.log('\n📝 Quick Guide:');
        console.log('1. Install MetaMask: https://metamask.io/');
        console.log('2. Add Polygon Mumbai: Network Name: "Polygon Mumbai Testnet", RPC: https://rpc-mumbai.maticvigil.com/, Chain ID: 80001');
        console.log('3. Get MATIC: https://faucet.polygon.technology/\n');
        rl.close();
        return;
    }

    console.log('\n🎯 DEPLOYMENT OPTIONS:\n');
    console.log('Option 1: Remix IDE (Easiest - Recommended)');
    console.log('  → Go to: https://remix.ethereum.org/');
    console.log('  → Upload contracts/AcademicAuthorship.sol');
    console.log('  → Compile → Deploy → Copy address\n');
    
    console.log('Option 2: Hardhat (Advanced)');
    console.log('  → Requires .env file with PRIVATE_KEY');
    console.log('  → Run: npm run deploy:mumbai\n');

    rl.question('Which option are you using? (1 or 2): ', (option) => {
        if (option === '1') {
            console.log('\n📝 REMIX DEPLOYMENT STEPS:\n');
            console.log('1. Open: https://remix.ethereum.org/');
            console.log('2. Create file: AcademicAuthorship.sol');
            console.log('3. Copy code from: contracts/AcademicAuthorship.sol');
            console.log('4. Compile (Solidity 0.8.19)');
            console.log('5. Deploy → Injected Provider → Polygon Mumbai');
            console.log('6. Copy contract address\n');
            
            rl.question('Enter your deployed contract address (0x...): ', (address) => {
                if (address && address.startsWith('0x') && address.length === 42) {
                    updateContractAddress(address);
                } else {
                    console.log('\n❌ Invalid address format. Should start with 0x and be 42 characters.');
                    rl.close();
                }
            });
        } else if (option === '2') {
            console.log('\n📝 HARDHAT DEPLOYMENT:\n');
            console.log('1. Create .env file with: PRIVATE_KEY=your_key');
            console.log('2. Run: npm run deploy:mumbai');
            console.log('3. Copy the contract address from output\n');
            
            rl.question('Enter your deployed contract address (0x...): ', (address) => {
                if (address && address.startsWith('0x') && address.length === 42) {
                    updateContractAddress(address);
                } else {
                    console.log('\n❌ Invalid address format. Should start with 0x and be 42 characters.');
                    rl.close();
                }
            });
        } else {
            console.log('\n❌ Invalid option. Please run again and choose 1 or 2.');
            rl.close();
        }
    });
});

function updateContractAddress(address) {
    const appJsPath = path.join(__dirname, 'public', 'app.js');
    
    try {
        let content = fs.readFileSync(appJsPath, 'utf8');
        
        // Replace the contract address
        const oldPattern = /const CONTRACT_ADDRESS = '0x[0-9a-fA-F]{40}';/;
        const newLine = `const CONTRACT_ADDRESS = '${address}';`;
        
        if (oldPattern.test(content)) {
            content = content.replace(oldPattern, newLine);
        } else {
            // If pattern not found, try to find and replace the placeholder
            content = content.replace(
                "const CONTRACT_ADDRESS = '0x0000000000000000000000000000000000000000';",
                newLine
            );
        }
        
        fs.writeFileSync(appJsPath, content, 'utf8');
        
        console.log('\n✅ SUCCESS! Contract address updated in public/app.js');
        console.log(`\n📍 Contract Address: ${address}`);
        console.log('\n🎉 Next Steps:');
        console.log('1. Open http://localhost:8000 in your browser');
        console.log('2. Click "Connect Wallet"');
        console.log('3. Start using the DApp!\n');
        console.log('🔗 View on PolygonScan:');
        console.log(`https://mumbai.polygonscan.com/address/${address}\n`);
        
    } catch (error) {
        console.log('\n❌ Error updating contract address:', error.message);
        console.log('\n📝 Manual Update Required:');
        console.log(`Open public/app.js and change:`);
        console.log(`const CONTRACT_ADDRESS = '${address}';`);
    }
    
    rl.close();
}

