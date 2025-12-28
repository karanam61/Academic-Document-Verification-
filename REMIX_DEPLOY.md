# Deploy via Remix IDE - Simple Guide

## Step 1: Open Remix IDE

1. Go to: https://remix.ethereum.org/
2. Wait for it to load

## Step 2: Create/Open Contract File

1. In the left sidebar, click **"contracts"** folder
2. Click the **"+"** button to create a new file
3. Name it: `AcademicAuthorship.sol`
4. Copy the entire contents of `contracts/AcademicAuthorship.sol` and paste it into Remix

## Step 3: Compile Contract

1. Click the **"Solidity Compiler"** icon in the left sidebar (looks like a checkmark)
2. Select compiler version: **0.8.19** (or latest 0.8.x)
3. Click **"Compile AcademicAuthorship.sol"** button
4. Wait for green checkmark ✅ - compilation successful!

## Step 4: Deploy to Sepolia

1. Click the **"Deploy & Run Transactions"** icon (looks like Ethereum logo)
2. Select **Environment:** `Injected Provider - MetaMask`
   - This will connect Remix to your MetaMask
   - Make sure MetaMask is connected and on **Sepolia Testnet**
3. Select **Contract:** `AcademicAuthorship - contracts/AcademicAuthorship.sol`
4. Click **"Deploy"** button
5. MetaMask will pop up - **approve the transaction**
6. Wait for deployment to complete (usually 10-30 seconds)

## Step 5: Get Your Contract Address

After deployment:
1. Look in the **"Deployed Contracts"** section (bottom of Remix)
2. You'll see your contract with an address like: `0x...`
3. **Click the copy icon** next to the address to copy it
4. **Save this address** - you'll need it!

## Step 6: Get Contract ABI

1. In Remix, go back to **"Solidity Compiler"** tab
2. Look for **"ABI"** button below the compile button
3. Click **"ABI"** - it will copy the ABI to your clipboard
4. **Save this ABI** - you'll need it!

## Step 7: Update Frontend

### Update Contract Address

1. Open `public/app.js` in your project
2. Find line ~3: `const CONTRACT_ADDRESS = '0x...';`
3. Replace with your new Remix deployment address:
   ```javascript
   const CONTRACT_ADDRESS = '0xYOUR_REMIX_ADDRESS_HERE';
   ```

### Update Contract ABI

1. In `public/app.js`, find `const CONTRACT_ABI = [...]` (starts around line 4)
2. Replace the entire array with the ABI you copied from Remix
3. Make sure it's valid JSON (should start with `[` and end with `]`)

## Step 8: Test It!

1. Start your local server:
   ```bash
   cd public
   npx http-server -p 8000
   ```

2. Open browser: http://localhost:8000

3. Connect MetaMask (make sure it's on Sepolia)

4. Test creating a work - it should work! 🎉

## Troubleshooting

### "MetaMask not detected"
- Make sure MetaMask extension is installed
- Refresh Remix page
- Try clicking MetaMask icon in browser toolbar

### "Insufficient funds"
- Get Sepolia ETH from faucet: https://sepoliafaucet.com/
- Make sure MetaMask is on Sepolia network

### "Contract not found" in frontend
- Double-check contract address is correct
- Make sure ABI was copied completely
- Try refreshing the browser page

## What You Need After Deployment

✅ **Contract Address** - Copy from Remix "Deployed Contracts"  
✅ **Contract ABI** - Copy from Remix "Solidity Compiler" → ABI button  
✅ **Update:** `CONTRACT_ADDRESS` in `public/app.js`  
✅ **Update:** `CONTRACT_ABI` in `public/app.js`

That's it! Much simpler than Hardhat. 🚀

