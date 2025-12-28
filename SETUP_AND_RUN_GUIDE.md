# Complete Setup and Run Guide

**Step-by-step guide to run the Academic Proof of Authorship DApp from scratch - No Cursor required!**

This guide assumes **zero blockchain experience**. Follow each step carefully.

---

## 📋 Table of Contents

1. [Prerequisites](#1-prerequisites)
2. [Installation Steps](#2-installation-steps)
3. [Getting Test ETH](#3-getting-test-eth)
4. [Smart Contract Deployment](#4-smart-contract-deployment)
5. [Frontend Configuration](#5-frontend-configuration)
6. [Running the Application](#6-running-the-application)
7. [Troubleshooting](#7-troubleshooting-common-issues)
8. [Testing Features](#8-testing-the-features)

---

## 1. PREREQUISITES

### 1.1 Node.js Installation

**Required Version**: Node.js v16.0.0 or higher  
**Recommended**: Node.js v18.x LTS or v20.x LTS

#### **Windows:**
1. Go to https://nodejs.org/
2. Download the **LTS version** (Long Term Support)
3. Run the installer (`.msi` file)
4. **Important**: Check the box "Add to PATH" during installation
5. Click "Install"
6. Restart your computer or Command Prompt

#### **macOS:**
1. Go to https://nodejs.org/
2. Download the **LTS version** (`.pkg` file)
3. Run the installer
4. Follow the installation wizard
5. Restart Terminal

#### **Linux (Ubuntu/Debian):**
```bash
# Update package list
sudo apt update

# Install Node.js (includes npm)
sudo apt install nodejs npm

# Verify installation
node --version
npm --version
```

#### **Verify Node.js Installation:**
Open Command Prompt (Windows) or Terminal (Mac/Linux) and run:
```bash
node --version
npm --version
```

**Expected Output:**
```
v18.17.0  (or similar - should be 16+)
9.6.7     (or similar - should be 7+)
```

If you see version numbers, you're good! If you see "command not found", Node.js is not installed correctly.

---

### 1.2 MetaMask Browser Extension

**MetaMask is REQUIRED** - The app cannot work without it.

#### **Installation Steps:**

1. **Choose Your Browser:**
   - **Chrome**: https://chrome.google.com/webstore/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn
   - **Firefox**: https://addons.mozilla.org/firefox/addon/ether-metamask
   - **Edge**: https://microsoftedge.microsoft.com/addons/detail/metamask/ejbalbakoplchlghecdalmeeeajnimhm
   - **Brave**: Same as Chrome (Brave supports Chrome extensions)

2. **Install MetaMask:**
   - Click "Add to Chrome" (or your browser)
   - Click "Add Extension"
   - Wait for installation to complete

3. **Set Up MetaMask Wallet:**
   - Click the MetaMask extension icon (fox logo) in your browser toolbar
   - Click "Get Started"
   - Choose "Create a Wallet" (or "Import Wallet" if you have one)
   - **IMPORTANT**: Write down your **Secret Recovery Phrase** and store it safely
   - Create a password
   - Complete the setup

4. **Verify MetaMask is Installed:**
   - You should see the MetaMask icon in your browser toolbar
   - Click it - you should see your wallet interface

---

### 1.3 Complete Dependency List

#### **Frontend Dependencies (CDN - No Installation):**
- **web3.js** v1.10.0 - Loaded from CDN in HTML
- **Web Crypto API** - Native browser API (no installation needed)

#### **Backend Dependencies (npm packages):**
- **dotenv** v16.3.1 - Environment variable management
- **hardhat** v2.19.0 - Smart contract development framework
- **@nomicfoundation/hardhat-toolbox** v4.0.0 - Hardhat plugins
- **http-server** v14.1.1 - Local web server

**Note**: All dependencies will be installed automatically when you run `npm install` (see Step 2.2).

---

## 2. INSTALLATION STEPS

### Step 1: Clone/Download the Project

#### **Option A: Using Git (Recommended)**

1. **Install Git** (if not already installed):
   - **Windows**: Download from https://git-scm.com/download/win
   - **macOS**: Usually pre-installed, or install via Homebrew: `brew install git`
   - **Linux**: `sudo apt install git` (Ubuntu/Debian)

2. **Clone the Repository:**
   ```bash
   git clone <repository-url>
   cd Project-5
   ```

#### **Option B: Download ZIP File**

1. Download the project as a ZIP file
2. Extract it to a folder (e.g., `C:\Users\YourName\Desktop\Project-5` or `~/Desktop/Project-5`)
3. Open Command Prompt/Terminal and navigate to the folder:
   ```bash
   # Windows
   cd C:\Users\YourName\Desktop\Project-5
   
   # macOS/Linux
   cd ~/Desktop/Project-5
   ```

---

### Step 2: Install Dependencies

1. **Open Terminal/Command Prompt** in the project folder

2. **Run npm install:**
   ```bash
   npm install
   ```

3. **What This Does:**
   - Reads `package.json` file
   - Downloads all required packages
   - Creates `node_modules/` folder
   - Creates `package-lock.json` file

4. **Expected Output:**
   ```
   npm WARN deprecated ...
   added 500+ packages, and audited 600+ packages in 30s
   found 0 vulnerabilities
   ```

5. **Time Required:** 2-5 minutes (depending on internet speed)

6. **If You See Errors:**
   - **"npm: command not found"** → Node.js is not installed (see Prerequisites)
   - **"EACCES" or permission errors** → See Troubleshooting section
   - **Network errors** → Check your internet connection

---

### Step 3: Packages That Will Be Installed

When you run `npm install`, these packages will be installed:

#### **Direct Dependencies:**
- `dotenv@16.3.1` - Environment variables
- `hardhat@2.19.0` - Ethereum development framework
- `@nomicfoundation/hardhat-toolbox@4.0.0` - Hardhat plugins
- `http-server@14.1.1` - Local web server

#### **Indirect Dependencies (Auto-installed):**
- `ethers` - Ethereum library
- `chai` - Testing framework
- `mocha` - Test runner
- `@nomicfoundation/hardhat-chai-matchers` - Chai matchers
- `@nomicfoundation/hardhat-ethers` - Ethers.js plugin
- `@nomicfoundation/hardhat-network-helpers` - Network utilities
- `@nomicfoundation/hardhat-verify` - Contract verification
- `hardhat-gas-reporter` - Gas reporting
- `solidity-coverage` - Code coverage
- Plus 500+ other dependencies (all automatically managed)

**Total Size:** ~300-500 MB

---

### Step 4: Configuration Files Needed

#### **4.1 Create `.env` File (For Hardhat Deployment - Optional)**

**Location**: Root folder (`Project-5/.env`)

**When Needed**: Only if you want to deploy using Hardhat (Option B in Section 4)

**How to Create:**

1. **Windows:**
   ```bash
   # In Command Prompt, navigate to project folder
   cd C:\Users\YourName\Desktop\Project-5
   
   # Create empty .env file
   type nul > .env
   
   # Open in Notepad
   notepad .env
   ```

2. **macOS/Linux:**
   ```bash
   # Navigate to project folder
   cd ~/Desktop/Project-5
   
   # Create .env file
   touch .env
   
   # Open in text editor
   nano .env
   # OR
   code .env  # if using VS Code
   ```

3. **Add These Lines** (replace with your actual values):
   ```env
   PRIVATE_KEY=your_private_key_here_without_0x_prefix
   SEPOLIA_RPC_URL=https://sepolia.infura.io/v3/YOUR_INFURA_KEY
   INFURA_SEPOLIA_URL=https://sepolia.infura.io/v3/YOUR_INFURA_KEY
   ETHERSCAN_API_KEY=your_etherscan_api_key_here
   ```

4. **Save the file** (Ctrl+S or Cmd+S)

**⚠️ IMPORTANT**: 
- Never commit `.env` file to Git (it contains secrets)
- The `.env` file is already in `.gitignore`
- You only need this if deploying with Hardhat

---

## 3. GETTING TEST ETH

You need **Sepolia Testnet ETH** to pay for transactions. It's **FREE** - just request it from a faucet.

### 3.1 Switch MetaMask to Sepolia Network

#### **Method 1: Add Sepolia Network Manually**

1. **Open MetaMask** (click the extension icon)
2. Click the network dropdown (top center, usually says "Ethereum Mainnet")
3. Scroll down and click **"Add Network"**
4. Click **"Add a network manually"**
5. Fill in these details:
   - **Network Name**: `Sepolia`
   - **New RPC URL**: `https://rpc.sepolia.org`
   - **Chain ID**: `11155111`
   - **Currency Symbol**: `ETH`
   - **Block Explorer URL**: `https://sepolia.etherscan.io`
6. Click **"Save"**
7. MetaMask will switch to Sepolia automatically

#### **Method 2: Use Chainlist (Easier)**

1. Go to https://chainlist.org/
2. Search for "Sepolia"
3. Click **"Connect Wallet"**
4. Approve the connection
5. Click **"Add to MetaMask"** next to Sepolia
6. Approve in MetaMask popup
7. Done! You're now on Sepolia

**Verify**: Check MetaMask - it should say "Sepolia" at the top.

---

### 3.2 Get Sepolia Testnet ETH from Faucets

**You need ETH to pay for transactions** (even on testnet). Here are free faucets:

#### **Option 1: Alchemy Sepolia Faucet** (Recommended)
1. Go to https://sepoliafaucet.com/
2. Sign in with Alchemy account (free, create one if needed)
3. Paste your MetaMask wallet address
4. Click "Send Me ETH"
5. Wait 1-2 minutes
6. Check MetaMask - you should see 0.5 ETH

#### **Option 2: QuickNode Faucet**
1. Go to https://faucet.quicknode.com/ethereum/sepolia
2. Paste your wallet address
3. Complete captcha
4. Click "Request Funds"
5. Wait 1-2 minutes

#### **Option 3: Infura Faucet**
1. Go to https://www.infura.io/faucet/sepolia
2. Sign in with Infura account (free)
3. Paste your wallet address
4. Request ETH

#### **How Much ETH Do You Need?**
- **Minimum**: 0.01 ETH (for ~10-20 transactions)
- **Recommended**: 0.1 ETH (for testing)
- **Faucets usually give**: 0.5 ETH per request

#### **Check Your Balance:**
1. Open MetaMask
2. Make sure you're on Sepolia network
3. You should see your ETH balance (e.g., "0.5 ETH")

**If you don't see ETH:**
- Wait a few minutes (blockchain takes time)
- Check that you're on Sepolia network (not Mainnet)
- Verify the address you used matches your MetaMask address

---

## 4. SMART CONTRACT DEPLOYMENT

You have **TWO options** for deploying the smart contract. Choose one:

- **Option A: Remix IDE** (Easier, no configuration needed) ⭐ **Recommended for beginners**
- **Option B: Hardhat** (More advanced, requires configuration)

---

### Option A: Deploy Using Remix IDE ⭐ **RECOMMENDED**

Remix is a web-based IDE - no installation needed!

#### **Step 1: Open Remix IDE**

1. Go to https://remix.ethereum.org/
2. Wait for Remix to load (may take 30 seconds)

#### **Step 2: Create New File**

1. In the left sidebar, click **"File Explorer"**
2. Click the **"+"** icon (Create New File)
3. Name it: `AcademicAuthorship.sol`
4. Click "OK"

#### **Step 3: Copy Contract Code**

1. **Open the contract file** from your project:
   - File path: `contracts/AcademicAuthorship.sol`
   - Open it in any text editor (Notepad, VS Code, etc.)

2. **Copy ALL the code** (Ctrl+A, then Ctrl+C / Cmd+A, then Cmd+C)

3. **Paste into Remix** (Ctrl+V / Cmd+V)

4. **Save** (Ctrl+S / Cmd+S)

#### **Step 4: Compile the Contract**

1. Click **"Solidity Compiler"** tab (left sidebar, looks like a checkmark)
2. **Compiler Version**: Select `0.8.19` (or latest 0.8.x)
3. Click **"Compile AcademicAuthorship.sol"** button
4. **Wait for compilation** (5-10 seconds)
5. **Check for errors**:
   - ✅ Green checkmark = Success!
   - ❌ Red X = Error (check the code you pasted)

#### **Step 5: Deploy to Sepolia**

1. Click **"Deploy & Run Transactions"** tab (left sidebar, looks like a play button)

2. **Environment**: Select **"Injected Provider - MetaMask"**
   - This connects Remix to your MetaMask
   - MetaMask will pop up asking for permission - click **"Next"** then **"Connect"**

3. **Account**: Should show your MetaMask address (e.g., `0x1234...5678`)

4. **Gas Limit**: Leave default (usually 3000000)

5. **Contract**: Should say `AcademicAuthorship - contracts/AcademicAuthorship.sol`

6. **Click "Deploy"** button (orange button at bottom)

7. **MetaMask Popup**:
   - Review the transaction
   - Click **"Confirm"**
   - Wait for transaction to process (30-60 seconds)

8. **Success!** You'll see:
   - ✅ Green checkmark in Remix
   - Contract address appears under "Deployed Contracts"
   - Transaction hash appears

#### **Step 6: Get Contract Address and ABI**

**Contract Address:**
1. In Remix, under "Deployed Contracts", you'll see your contract
2. Click the **copy icon** next to the contract address
3. **Save this address** - you'll need it in Step 5!

**Contract ABI:**
1. Click **"Solidity Compiler"** tab
2. Scroll down to find **"ABI"** section
3. Click **"Copy"** button next to ABI
4. **Save this ABI** (paste in a text file temporarily) - you'll need it in Step 5!

**Example Output:**
```
Contract Address: 0x0Bb3292f279b3B002Cb4C22273c35Ae0242713F2
ABI: [{"inputs":[...], ...}]  (very long JSON array)
```

**✅ You're Done with Deployment!** Proceed to Section 5.

---

### Option B: Deploy Using Hardhat (Advanced)

**Only use this if you're comfortable with command line and have configured `.env` file.**

#### **Step 1: Configure Hardhat**

1. **Edit `hardhat.config.js`** (already configured, but verify):
   - File location: `Project-5/hardhat.config.js`
   - Should already have Sepolia network configuration
   - Make sure `.env` file exists with `PRIVATE_KEY` and `SEPOLIA_RPC_URL`

#### **Step 2: Compile Contract**

```bash
npm run compile
```

**Expected Output:**
```
Compiled 1 Solidity file successfully
```

#### **Step 3: Deploy to Sepolia**

```bash
npm run deploy:sepolia
```

**Expected Output:**
```
Deploying AcademicAuthorship contract to sepolia...
Deploying contract...
✅ Contract deployed successfully!
Network: sepolia
Contract Address: 0x1234567890abcdef1234567890abcdef12345678

📝 Next steps:
1. Copy the contract address above
2. Update CONTRACT_ADDRESS in public/app.js
3. Verify the contract on block explorer (optional)

🔗 View on Sepolia Etherscan:
https://sepolia.etherscan.io/address/0x1234567890abcdef1234567890abcdef12345678
```

**Copy the Contract Address** - you'll need it in Step 5!

#### **Step 4: Get Contract ABI**

1. **File location**: `artifacts/contracts/AcademicAuthorship.sol/AcademicAuthorship.json`
2. Open this file in a text editor
3. Find the `"abi"` field (it's a JSON array)
4. Copy the entire ABI array
5. **Save it** - you'll need it in Step 5!

**✅ You're Done with Deployment!** Proceed to Section 5.

---

## 5. FRONTEND CONFIGURATION

Now you need to tell the frontend where your deployed contract is.

### 5.1 Update Contract Address

**File**: `public/app.js`  
**Line**: `3`  
**What to Change**: Replace the contract address with YOUR deployed contract address

#### **Step-by-Step:**

1. **Open `public/app.js`** in a text editor:
   - **Windows**: Right-click → Open with → Notepad (or VS Code)
   - **macOS**: Right-click → Open with → TextEdit (or VS Code)
   - **Linux**: `nano public/app.js` or `code public/app.js`

2. **Find Line 3** (should look like this):
   ```javascript
   const CONTRACT_ADDRESS = '0x0Bb3292f279b3B002Cb4C22273c35Ae0242713F2';
   ```

3. **Replace the address** with YOUR contract address:
   ```javascript
   const CONTRACT_ADDRESS = '0xYOUR_CONTRACT_ADDRESS_HERE';
   ```
   - Make sure to keep the quotes (`'`)
   - Make sure it starts with `0x`
   - Example: `const CONTRACT_ADDRESS = '0x1234567890abcdef1234567890abcdef12345678';`

4. **Save the file** (Ctrl+S / Cmd+S)

**⚠️ IMPORTANT**: 
- Don't change anything else on this line
- Don't remove the semicolon (`;`)
- Make sure the address is exactly 42 characters (including `0x`)

---

### 5.2 Update Contract ABI

**File**: `public/app.js`  
**Line**: `4`  
**What to Change**: Replace the entire ABI array with YOUR contract's ABI

#### **Step-by-Step:**

1. **Open `public/app.js`** (same file as above)

2. **Find Line 4** - it starts with:
   ```javascript
   const CONTRACT_ABI = [
   ```

3. **The ABI is VERY LONG** - it spans from line 4 to approximately line 654
   - You need to replace the ENTIRE array
   - It starts with `[` and ends with `];`

4. **Find where the ABI ends**:
   - Look for `];` (closing bracket and semicolon)
   - This should be around line 654
   - The line BEFORE `];` should end with `}`

5. **Delete the OLD ABI**:
   - Select from line 4, column 1 (the `[`)
   - Select all the way to line 654, column 2 (the `];`)
   - Delete it (Backspace or Delete key)

6. **Paste YOUR ABI**:
   - Paste the ABI you copied from Remix or Hardhat
   - Make sure it starts with `[` and ends with `];`
   - Example:
     ```javascript
     const CONTRACT_ABI = [
         {
             "inputs": [...],
             "name": "createWork",
             ...
         },
         ...
     ];
     ```

7. **Verify the format**:
   - Line 4 should start with: `const CONTRACT_ABI = [`
   - The last line should end with: `];`
   - There should be NO syntax errors (check for missing commas, brackets)

8. **Save the file** (Ctrl+S / Cmd+S)

**⚠️ IMPORTANT**: 
- The ABI must be valid JSON
- Every object must be separated by commas (except the last one)
- Don't forget the closing `];`

#### **Quick Check - What Line 655 Should Look Like:**

After updating the ABI, line 655 should be:
```javascript
// ============ GLOBAL VARIABLES ============
```

If you see this, you've replaced the ABI correctly!

---

### 5.3 Verify Configuration (Optional but Recommended)

1. **Open `public/app.js`** again

2. **Check Line 3** - Should have YOUR contract address:
   ```javascript
   const CONTRACT_ADDRESS = '0xYOUR_ADDRESS';
   ```

3. **Check Line 4** - Should start with:
   ```javascript
   const CONTRACT_ABI = [
   ```

4. **Check the line after ABI ends** - Should be:
   ```javascript
   // ============ GLOBAL VARIABLES ============
   ```

5. **If everything looks good, you're done!** ✅

---

## 6. RUNNING THE APPLICATION

### 6.1 Start Local Server

You need to serve the frontend files. Choose one method:

#### **Method 1: Using http-server (Recommended)**

1. **Open Terminal/Command Prompt** in the project folder

2. **Navigate to public folder**:
   ```bash
   cd public
   ```

3. **Start server**:
   ```bash
   npx http-server -p 8000
   ```

4. **Expected Output**:
   ```
   Starting up http-server, serving ./
   Available on:
     http://127.0.0.1:8000
     http://192.168.1.100:8000
   Hit CTRL-C to stop the server
   ```

5. **Keep this terminal window open** - don't close it!

#### **Method 2: Using Python (Alternative)**

**Windows:**
```bash
cd public
python -m http.server 8000
```

**macOS/Linux:**
```bash
cd public
python3 -m http.server 8000
```

**Note**: Python must be installed. If you get "command not found", use Method 1 instead.

#### **Method 3: Using Node.js (Alternative)**

Create a simple server file `server.js` in the `public` folder:
```javascript
const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((req, res) => {
    let filePath = '.' + req.url;
    if (filePath === './') filePath = './index.html';
    
    const ext = path.extname(filePath);
    const types = {
        '.html': 'text/html',
        '.js': 'text/javascript',
        '.css': 'text/css'
    };
    
    const contentType = types[ext] || 'text/plain';
    
    fs.readFile(filePath, (err, content) => {
        if (err) {
            res.writeHead(404);
            res.end('File not found');
        } else {
            res.writeHead(200, { 'Content-Type': contentType });
            res.end(content, 'utf-8');
        }
    });
});

server.listen(8000, () => {
    console.log('Server running at http://localhost:8000');
});
```

Then run:
```bash
cd public
node server.js
```

---

### 6.2 Open Application in Browser

1. **Open your browser** (Chrome, Firefox, Edge, or Brave)

2. **Make sure MetaMask is installed and unlocked**

3. **Navigate to**:
   ```
   http://localhost:8000
   ```
   OR
   ```
   http://127.0.0.1:8000
   ```

4. **You should see**:
   - The Academic Authorship homepage
   - "Connect Wallet" button
   - Navigation menu

5. **If you see a blank page or errors**:
   - Check browser console (F12 → Console tab)
   - See Troubleshooting section

---

### 6.3 Expected Console Output

**Open Browser Console** (F12 → Console tab) to see debug messages:

**On Page Load:**
```
Web3 initialized with MetaMask provider
=== CONTRACT INITIALIZATION ===
Contract Address: 0xYOUR_ADDRESS
✅ Contract instance created
✅ getWorkDetails method found in contract
✅ findAllWorksByContentHash method found in contract
✅ getCoAuthors method found in contract
✅ Contract code found at address
```

**If You See Errors:**
- `❌ No contract code found at address` → Contract address is wrong
- `❌ getWorkDetails method NOT found` → ABI is wrong
- `MetaMask not detected` → MetaMask extension not installed/enabled

---

## 7. TROUBLESHOOTING COMMON ISSUES

### Issue 1: MetaMask Not Connecting

**Symptoms:**
- "Connect Wallet" button doesn't work
- No MetaMask popup appears
- Error: "MetaMask not detected"

**Solutions:**

1. **Check MetaMask is Installed:**
   - Look for MetaMask icon in browser toolbar
   - If missing, install it (see Prerequisites)

2. **Check MetaMask is Unlocked:**
   - Click MetaMask icon
   - If it asks for password, enter it
   - Make sure wallet is unlocked

3. **Check Browser Permissions:**
   - Some browsers block extensions
   - Try a different browser (Chrome recommended)

4. **Refresh the Page:**
   - Press F5 or Ctrl+R / Cmd+R
   - Try connecting again

5. **Clear Browser Cache:**
   - Press Ctrl+Shift+Delete (Windows) or Cmd+Shift+Delete (Mac)
   - Clear cached images and files
   - Refresh page

---

### Issue 2: Network Switching Problems

**Symptoms:**
- MetaMask keeps switching to Mainnet
- Error: "Please switch to Sepolia network"
- Wrong network displayed

**Solutions:**

1. **Manually Switch to Sepolia:**
   - Click MetaMask icon
   - Click network dropdown (top)
   - Select "Sepolia"
   - If Sepolia not listed, add it (see Section 3.1)

2. **Check Network in Browser Console:**
   - Open console (F12)
   - Look for: `Chain changed to: 0xaa36a7` (this is Sepolia)
   - If you see `0x1`, you're on Mainnet (wrong!)

3. **Disable Auto-Switch:**
   - In MetaMask → Settings → Advanced
   - Turn OFF "Auto-detect network"
   - Manually select Sepolia

4. **Refresh Page After Switching:**
   - Switch to Sepolia in MetaMask
   - Refresh browser page (F5)
   - Try again

---

### Issue 3: Transaction Failures

**Symptoms:**
- Transaction gets rejected
- Error: "Transaction failed"
- MetaMask shows "Transaction reverted"

**Solutions:**

1. **Check You Have Enough ETH:**
   - Open MetaMask
   - Check Sepolia ETH balance
   - Need at least 0.01 ETH for transactions
   - If low, get more from faucet (Section 3.2)

2. **Check Gas Limit:**
   - When MetaMask popup appears, check gas limit
   - Should be around 300,000 for createWork
   - If too low, increase it manually

3. **Check Network:**
   - Make sure you're on Sepolia (not Mainnet)
   - Wrong network = transaction will fail

4. **Check Contract Address:**
   - Verify contract address in `public/app.js` is correct
   - Should match your deployed contract
   - Check on Etherscan: https://sepolia.etherscan.io/address/YOUR_ADDRESS

5. **Check ABI:**
   - Verify ABI matches deployed contract
   - Wrong ABI = transaction will fail
   - Re-copy ABI from Remix/Hardhat

6. **Try Again:**
   - Sometimes transactions fail due to network congestion
   - Wait 30 seconds and try again

---

### Issue 4: "Contract Not Initialized" Errors

**Symptoms:**
- Error: "Contract not initialized"
- Error: "No contract code found at address"
- Features don't work

**Solutions:**

1. **Check Contract Address:**
   - Open `public/app.js`
   - Check line 3: `CONTRACT_ADDRESS`
   - Make sure it's YOUR deployed contract address
   - Should be 42 characters (including `0x`)

2. **Verify Contract Exists:**
   - Go to: https://sepolia.etherscan.io/address/YOUR_ADDRESS
   - Replace `YOUR_ADDRESS` with your contract address
   - Should show contract code
   - If "Sorry, We Are Unable To Locate", contract doesn't exist

3. **Check Network:**
   - Make sure you're on Sepolia network
   - Contract deployed on Sepolia won't work on Mainnet

4. **Check ABI:**
   - Verify ABI is correct (see Section 5.2)
   - Wrong ABI = contract won't initialize

5. **Refresh Browser:**
   - Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
   - Clear cache and reload

---

### Issue 5: Gas Fee Issues

**Symptoms:**
- Error: "Insufficient funds for gas"
- Error: "Gas estimation failed"
- Transaction stuck

**Solutions:**

1. **Get More Test ETH:**
   - Go to Sepolia faucet (Section 3.2)
   - Request more ETH
   - Wait 1-2 minutes

2. **Check Gas Price:**
   - In MetaMask popup, check gas price
   - Should be reasonable (not too high)
   - If too high, wait and try later

3. **Increase Gas Limit:**
   - In MetaMask popup, click "Edit"
   - Increase "Gas limit" to 500,000
   - Click "Save"
   - Confirm transaction

4. **Check Network Congestion:**
   - Sepolia can be slow sometimes
   - Wait 5 minutes and try again

---

### Issue 6: Server Won't Start

**Symptoms:**
- Error: "Port 8000 already in use"
- Error: "EADDRINUSE"
- Server doesn't start

**Solutions:**

1. **Use Different Port:**
   ```bash
   npx http-server -p 8001
   ```
   Then open: http://localhost:8001

2. **Kill Process Using Port 8000:**
   
   **Windows:**
   ```bash
   netstat -ano | findstr :8000
   taskkill /PID <PID_NUMBER> /F
   ```
   
   **macOS/Linux:**
   ```bash
   lsof -ti:8000 | xargs kill -9
   ```

3. **Restart Computer** (last resort)

---

### Issue 7: "Cannot Find Module" Errors

**Symptoms:**
- Error: "Cannot find module 'http-server'"
- Error: "Module not found"

**Solutions:**

1. **Reinstall Dependencies:**
   ```bash
   # Delete node_modules
   rm -rf node_modules  # Linux/Mac
   rmdir /s node_modules  # Windows
   
   # Reinstall
   npm install
   ```

2. **Install http-server Globally:**
   ```bash
   npm install -g http-server
   ```

3. **Use npx (Recommended):**
   ```bash
   npx http-server -p 8000
   ```
   (npx downloads and runs packages without installing globally)

---

## 8. TESTING THE FEATURES

Now that everything is set up, let's test all features!

### 8.1 Connect Your Wallet

1. **Open the app**: http://localhost:8000
2. **Click "Connect Wallet"** button (top right)
3. **MetaMask popup appears** → Click "Next" then "Connect"
4. **Verify**: You should see your wallet address (e.g., `0x1234...5678`) instead of "Connect Wallet"

**✅ Success**: Wallet connected!

---

### 8.2 Create a Work

1. **Click "Create Work"** in navigation menu
2. **Fill in the form:**
   - **Work Title**: `My First Academic Work`
   - **Work Type**: Select from dropdown (e.g., "Thesis")
   - **Work Content**: Paste or type some text (e.g., `This is my original research paper about blockchain technology.`)
3. **Optional - Add Co-Author:**
   - Click "+ Add Co-Author"
   - Enter a wallet address (e.g., `0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb`)
   - (You can use any valid Ethereum address for testing)
4. **Click "Create Work"** button
5. **MetaMask popup** → Click "Confirm"
6. **Wait for transaction** (30-60 seconds)
7. **Success!** You should see:
   - ✅ "Work created successfully!" message
   - Work ID displayed (e.g., `#1`)
   - Transaction link to Etherscan

**✅ Success**: Work created on blockchain!

**Note**: Write down the Work ID - you'll need it for testing other features.

---

### 8.3 Verify Work (By Work ID)

1. **Click "Verify Work"** in navigation menu
2. **Enter Work ID**: Type the Work ID from Step 8.2 (e.g., `1`)
3. **Click "Verify Work"** button
4. **Wait for loading** (5-10 seconds)
5. **You should see:**
   - ✅ "Work Found!" message
   - Work Title
   - Work Type
   - Primary Author (your address)
   - Co-Authors (if any)
   - Creation Timestamp
   - Content Hash
   - Version Count
   - Link to Etherscan

**✅ Success**: Work verified!

---

### 8.4 Test Plagiarism Detection

1. **Click "Plagiarism Detection"** in navigation menu
2. **Paste Content**: Paste the EXACT same content you used when creating the work (Step 8.2)
   - Example: `This is my original research paper about blockchain technology.`
3. **Click "🔍 Check for Plagiarism"** button
4. **Wait for search** (10-30 seconds - searches entire blockchain)
5. **You should see:**
   - ⚠️ "Content Match Detected!" message
   - 🏆 **PRIMARY AUTHOR** card (green) showing:
     - Your Work ID
     - Your Title
     - Your Address
     - Submission time
   - If you create another work with same content, you'll see:
     - ⚠️ **DUPLICATE SUBMISSIONS** section (yellow)
     - Time difference from original

**✅ Success**: Plagiarism detection working!

**Test Original Content:**
1. Paste completely different content (e.g., `This is a unique paper about artificial intelligence.`)
2. Click "Check for Plagiarism"
3. Should see: ✅ "Original Content - not found on blockchain"

---

### 8.5 Test Co-Authors Feature

1. **Create a New Work** (see Step 8.2)
2. **Add Co-Author**:
   - Click "+ Add Co-Author"
   - Enter a different wallet address
   - (You can use a friend's address or create a second MetaMask wallet)
3. **Create the Work**
4. **Verify the Work** (see Step 8.3)
5. **Check Co-Authors Section**:
   - Should show the co-author address you added
   - Should display "Group Work" badge

**✅ Success**: Co-authors feature working!

---

### 8.6 View "My Works"

1. **Click "My Works"** in navigation menu
2. **You should see:**
   - List of all works you created
   - Each work shows:
     - Title
     - Work ID
     - Work Type badge
     - Creation date
     - Version count
     - Co-authors count (if any)
3. **Click on a work card** to see version history

**✅ Success**: My Works feature working!

---

### 8.7 Commit a Version (Optional)

1. **Go to "My Works"** section
2. **Click on a work** to open version history
3. **Scroll down** to find "Commit New Version" section
4. **Upload a file** (drag & drop or click to select)
5. **Enter Version Label**: e.g., `Draft 2` or `Final Version`
6. **Enter Work ID**: The Work ID of the work you're updating
7. **Click "Commit Version"** button
8. **MetaMask popup** → Click "Confirm"
9. **Wait for transaction**
10. **Success!** New version appears in version timeline

**✅ Success**: Version control working!

---

## 🎉 CONGRATULATIONS!

If all tests passed, your DApp is fully functional! You've successfully:

- ✅ Installed all dependencies
- ✅ Deployed a smart contract
- ✅ Configured the frontend
- ✅ Connected MetaMask
- ✅ Created works on blockchain
- ✅ Tested plagiarism detection
- ✅ Verified all features

---

## 📚 NEXT STEPS

- **Read the Code**: Explore `public/app.js` to understand how it works
- **Modify the UI**: Edit `public/index.html` and `public/styles.css`
- **Deploy to Production**: Consider hosting on GitHub Pages, Netlify, or Vercel
- **Learn More**: Check out Ethereum documentation at https://ethereum.org/en/developers/

---

## 🆘 GETTING HELP

If you encounter issues not covered here:

1. **Check Browser Console** (F12 → Console) for error messages
2. **Check MetaMask** for transaction status
3. **Verify Contract on Etherscan**: https://sepolia.etherscan.io/address/YOUR_ADDRESS
4. **Review This Guide**: Make sure you followed all steps correctly
5. **Check Dependencies**: Run `npm install` again if needed

---

**Last Updated**: 2024  
**Version**: 1.0.0  
**Maintained By**: Project Maintainers

**Happy Building! 🚀**



