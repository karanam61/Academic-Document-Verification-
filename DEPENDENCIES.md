# Dependencies & System Requirements

Complete guide to all dependencies, system requirements, and installation instructions for the Academic Proof of Authorship DApp.

---

## 📦 1. COMPLETE PACKAGE LIST

### Frontend Dependencies (CDN - No Installation Required)

#### **web3.js** (v1.10.0)
- **Source**: CDN (`https://cdn.jsdelivr.net/npm/web3@1.10.0/dist/web3.min.js`)
- **Purpose**: 
  - Connect to Ethereum blockchain via MetaMask
  - Interact with smart contracts
  - Send transactions and read contract state
  - Handle wallet connections and account management
- **Why CDN**: Loaded directly in HTML, no npm installation needed
- **Alternative**: Can be installed via npm if preferred: `npm install web3@1.10.0`

#### **Web Crypto API** (Native Browser API) ⚠️ **NOT crypto-js**
- **Purpose**: 
  - Generate SHA-256 hashes for content verification
  - Used in `hashText()` and `hashFile()` functions
- **Implementation**: Uses `crypto.subtle.digest('SHA-256', data)` - native browser API
- **Why NOT crypto-js**: 
  - Native API is faster and more secure
  - No external dependency needed
  - Built into all modern browsers
  - Smaller bundle size (no library to load)
- **No Installation**: Built into modern browsers
- **Browser Support**: Chrome 23+, Firefox 21+, Safari 11+, Edge 12+
- **Note**: If you need Node.js compatibility, you could use `crypto-js`, but this DApp runs in browser only

### Backend/Development Dependencies (npm packages)

#### **Production Dependencies**

##### **dotenv** (v16.3.1)
- **Purpose**: 
  - Load environment variables from `.env` file
  - Store sensitive data (private keys, RPC URLs, API keys)
  - Keep secrets out of version control
- **Usage**: Used in `hardhat.config.js` to load `PRIVATE_KEY`, `SEPOLIA_RPC_URL`, etc.
- **Installation**: `npm install dotenv@16.3.1`

#### **Development Dependencies**

##### **hardhat** (v2.19.0)
- **Purpose**: 
  - Ethereum development environment
  - Compile Solidity smart contracts
  - Deploy contracts to testnets/mainnet
  - Run tests and scripts
  - Local blockchain for development
- **Installation**: `npm install --save-dev hardhat@2.19.0`
- **Documentation**: https://hardhat.org/

##### **@nomicfoundation/hardhat-toolbox** (v4.0.0)
- **Purpose**: 
  - Meta-package that includes multiple Hardhat plugins:
    - `@nomicfoundation/hardhat-chai-matchers` - Chai matchers for testing
    - `@nomicfoundation/hardhat-ethers` - Ethers.js integration
    - `@nomicfoundation/hardhat-network-helpers` - Network utilities
    - `@nomicfoundation/hardhat-verify` - Contract verification on Etherscan
    - `hardhat-gas-reporter` - Gas usage reporting
    - `solidity-coverage` - Code coverage for Solidity
- **Installation**: `npm install --save-dev @nomicfoundation/hardhat-toolbox@4.0.0`
- **Note**: This replaces the older `@nomiclabs/hardhat-ethers` and `@nomiclabs/hardhat-waffle`

##### **http-server** (v14.1.1)
- **Purpose**: 
  - Simple HTTP server to serve frontend files locally
  - Serve `public/` directory during development
  - CORS support for local development
- **Usage**: `npx http-server -p 8000` or `npm run serve` (if script added)
- **Installation**: `npm install --save-dev http-server@14.1.1`
- **Alternative**: Can use Python's `http.server`, Node's built-in server, or any static file server

### Indirect Dependencies (Included via Hardhat Toolbox)

These are automatically installed when you install `@nomicfoundation/hardhat-toolbox`:

- **ethers** (v5.x or v6.x) - Ethereum library for contract interactions
- **chai** - Assertion library for testing
- **mocha** - Test framework
- **@nomicfoundation/hardhat-chai-matchers** - Extended Chai matchers
- **@nomicfoundation/hardhat-ethers** - Ethers.js plugin
- **@nomicfoundation/hardhat-network-helpers** - Network testing utilities
- **@nomicfoundation/hardhat-verify** - Etherscan verification
- **hardhat-gas-reporter** - Gas usage analysis
- **solidity-coverage** - Code coverage

---

## 💻 2. SYSTEM REQUIREMENTS

### Node.js Requirements

- **Minimum Version**: Node.js v16.0.0
- **Recommended Version**: Node.js v18.x LTS or v20.x LTS
- **Why**: 
  - Hardhat requires Node.js 16+
  - Modern JavaScript features (ES6+, async/await)
  - Better performance and security

**Check your Node.js version:**
```bash
node --version
```

**Download Node.js:**
- Official site: https://nodejs.org/
- LTS version recommended for stability

### npm Requirements

- **Minimum Version**: npm v7.0.0 (comes with Node.js 16+)
- **Recommended Version**: npm v9.x or v10.x (latest)
- **Why**: 
  - Better dependency resolution
  - Improved security features
  - Faster installation

**Check your npm version:**
```bash
npm --version
```

**Update npm:**
```bash
npm install -g npm@latest
```

### Operating System Compatibility

#### ✅ **Windows**
- **Supported Versions**: Windows 10, Windows 11
- **Architecture**: x64 (64-bit)
- **Notes**: 
  - PowerShell or Command Prompt works
  - May need to run as Administrator for global npm installs
  - Use Git Bash for Unix-like commands if preferred

#### ✅ **macOS**
- **Supported Versions**: macOS 10.15 (Catalina) or later
- **Architecture**: Intel (x64) or Apple Silicon (ARM64)
- **Notes**: 
  - Works natively on both Intel and M1/M2 Macs
  - May need Xcode Command Line Tools: `xcode-select --install`

#### ✅ **Linux**
- **Supported Distributions**: Ubuntu 18.04+, Debian 10+, Fedora 32+, etc.
- **Architecture**: x64 (64-bit)
- **Notes**: 
  - Most distributions work out of the box
  - May need to install `build-essential` on Debian/Ubuntu: `sudo apt-get install build-essential`

### Browser Requirements

#### **Required Browser Extensions**

##### **MetaMask** (Required)
- **Purpose**: 
  - Connect to Ethereum blockchain
  - Sign transactions
  - Manage wallet accounts
  - Switch between networks (Sepolia, Mainnet, etc.)
- **Installation**: 
  - Chrome: https://chrome.google.com/webstore/detail/metamask
  - Firefox: https://addons.mozilla.org/firefox/addon/ether-metamask
  - Edge: https://microsoftedge.microsoft.com/addons/detail/metamask
  - Brave: Built-in or install from Chrome Web Store
- **Version**: Latest version (v10+ recommended)
- **Setup**: Create or import wallet, add Sepolia testnet

#### **Supported Browsers**

##### ✅ **Google Chrome** (Recommended)
- **Minimum Version**: Chrome 90+
- **Why Recommended**: Best MetaMask compatibility, excellent Web3 support
- **Web Crypto API**: Supported since Chrome 23

##### ✅ **Mozilla Firefox**
- **Minimum Version**: Firefox 88+
- **Web Crypto API**: Supported since Firefox 21
- **Notes**: Good privacy features, works well with MetaMask

##### ✅ **Microsoft Edge**
- **Minimum Version**: Edge 90+ (Chromium-based)
- **Web Crypto API**: Supported since Edge 12
- **Notes**: Based on Chromium, similar to Chrome

##### ✅ **Brave Browser**
- **Minimum Version**: Brave 1.20+
- **Notes**: Built-in privacy features, Chromium-based

##### ⚠️ **Safari** (Limited Support)
- **Minimum Version**: Safari 14+
- **Notes**: 
  - Web Crypto API supported since Safari 11
  - MetaMask available but may have compatibility issues
  - Not recommended for primary development

### Disk Space Requirements

- **Minimum**: 500 MB free space
- **Recommended**: 2 GB free space
- **Breakdown**:
  - Node.js installation: ~200 MB
  - npm packages (`node_modules`): ~300-500 MB
  - Project files: ~10-50 MB
  - Hardhat cache: ~100-200 MB
  - Browser cache: ~100-500 MB

### Internet Connection Requirements

- **Minimum Speed**: 1 Mbps download
- **Recommended Speed**: 5+ Mbps download
- **Why**: 
  - Download npm packages during installation
  - Connect to blockchain RPC endpoints
  - Load CDN resources (web3.js)
  - Interact with MetaMask and blockchain networks
- **Data Usage**: 
  - Initial setup: ~500 MB (npm install)
  - Daily usage: ~10-50 MB (RPC calls, transactions)

---

## 🌐 3. EXTERNAL SERVICES

### Blockchain Services

#### **MetaMask Wallet** (Required)
- **Type**: Browser extension wallet
- **Purpose**: 
  - User authentication
  - Transaction signing
  - Network management
  - Account management
- **Networks Used**: 
  - Sepolia Testnet (primary)
  - Ethereum Mainnet (optional)
- **Setup**: 
  1. Install MetaMask extension
  2. Create or import wallet
  3. Add Sepolia testnet (Network ID: 11155111)
  4. Get testnet ETH from faucet: https://sepoliafaucet.com/

#### **Sepolia Testnet RPC Endpoints**

##### **Public RPC Endpoints** (Free)
- **Alchemy**: `https://eth-sepolia.g.alchemy.com/v2/YOUR_API_KEY`
- **Infura**: `https://sepolia.infura.io/v3/YOUR_PROJECT_ID`
- **Public RPC**: `https://rpc.sepolia.org` (rate-limited)
- **Ankr**: `https://rpc.ankr.com/eth_sepolia`

##### **Why RPC Endpoints?**
- Connect to Sepolia blockchain
- Read contract state
- Send transactions
- Query blockchain data

##### **Getting Free RPC Access:**
1. **Alchemy**: 
   - Sign up at https://www.alchemy.com/
   - Create new app → Select Sepolia network
   - Copy HTTP URL
2. **Infura**: 
   - Sign up at https://infura.io/
   - Create new project → Select Sepolia endpoint
   - Copy Project ID

#### **Etherscan API** (Optional - for Contract Verification)
- **Service**: Etherscan API
- **Purpose**: 
  - Verify smart contract source code
  - View verified contracts on Etherscan
  - Get contract ABI automatically
- **API Key**: 
  - Sign up at https://etherscan.io/apis
  - Free tier: 5 calls/second
  - Store in `.env` as `ETHERSCAN_API_KEY`
- **Usage**: Only needed if using `hardhat verify` command

#### **Block Explorers** (Read-Only)
- **Sepolia Etherscan**: https://sepolia.etherscan.io/
- **Purpose**: 
  - View transactions
  - Check contract addresses
  - Verify contract code
  - View transaction history
- **No API Key Required**: For viewing (read-only)

### Other External Dependencies

#### **Google Fonts** (CDN)
- **Service**: Google Fonts CDN
- **Font Used**: Inter (weights: 300, 400, 500, 600, 700, 800)
- **Purpose**: Modern typography for UI
- **CDN URL**: `https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap`
- **Privacy**: Google Fonts CDN (no API key needed, public service)

#### **jsDelivr CDN** (For web3.js)
- **Service**: jsDelivr CDN
- **Purpose**: Serve web3.js library
- **URL**: `https://cdn.jsdelivr.net/npm/web3@1.10.0/dist/web3.min.js`
- **Privacy**: Public CDN, no API key needed

---

## 🚀 4. INSTALLATION COMMANDS

### Prerequisites Check

Before installation, verify you have Node.js and npm:

```bash
# Check Node.js version (should be 16+)
node --version

# Check npm version (should be 7+)
npm --version

# Check if Git is installed (optional, for cloning repos)
git --version
```

### Windows Installation

#### **Step 1: Install Node.js**
1. Download Node.js LTS from https://nodejs.org/
2. Run installer (`.msi` file)
3. Check "Add to PATH" during installation
4. Restart Command Prompt/PowerShell

#### **Step 2: Clone/Download Project**
```powershell
# If using Git
git clone <repository-url>
cd Project-5

# Or extract ZIP file and navigate to folder
cd C:\Users\YourName\Desktop\Project-5
```

#### **Step 3: Install Dependencies**
```powershell
# Install all npm packages
npm install

# This will install:
# - hardhat (dev dependency)
# - @nomicfoundation/hardhat-toolbox (dev dependency)
# - http-server (dev dependency)
# - dotenv (dependency)
# - All transitive dependencies
```

#### **Step 4: Create .env File**
```powershell
# Create .env file in project root
# Copy .env.example if it exists, or create new file

# Add these variables:
PRIVATE_KEY=your_private_key_here
SEPOLIA_RPC_URL=https://rpc.sepolia.org
INFURA_SEPOLIA_URL=https://sepolia.infura.io/v3/YOUR_INFURA_KEY
ETHERSCAN_API_KEY=your_etherscan_api_key_here
```

#### **Step 5: Verify Installation**
```powershell
# Check if Hardhat is installed
npx hardhat --version

# Compile contracts (test installation)
npm run compile

# Start local server (optional)
npx http-server public -p 8000
```

### macOS Installation

#### **Step 1: Install Node.js**

**Option A: Using Homebrew (Recommended)**
```bash
# Install Homebrew if not installed
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Install Node.js
brew install node

# Verify installation
node --version
npm --version
```

**Option B: Using Official Installer**
1. Download Node.js LTS from https://nodejs.org/
2. Run `.pkg` installer
3. Follow installation wizard

#### **Step 2: Clone/Download Project**
```bash
# If using Git
git clone <repository-url>
cd Project-5

# Or extract ZIP and navigate
cd ~/Desktop/Project-5
```

#### **Step 3: Install Dependencies**
```bash
# Install all npm packages
npm install

# If you get permission errors, use:
sudo npm install
# OR better: fix npm permissions
mkdir ~/.npm-global
npm config set prefix '~/.npm-global'
export PATH=~/.npm-global/bin:$PATH
```

#### **Step 4: Create .env File**
```bash
# Create .env file
touch .env

# Edit with your preferred editor
nano .env
# or
code .env  # if using VS Code

# Add environment variables (same as Windows)
```

#### **Step 5: Verify Installation**
```bash
# Check Hardhat
npx hardhat --version

# Compile contracts
npm run compile

# Start server
npx http-server public -p 8000
```

### Linux Installation

#### **Step 1: Install Node.js**

**Ubuntu/Debian:**
```bash
# Update package list
sudo apt update

# Install Node.js (using NodeSource repository - recommended)
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# OR install from default repository (may be older version)
sudo apt install nodejs npm

# Verify installation
node --version
npm --version
```

**Fedora/RHEL:**
```bash
# Install Node.js
sudo dnf install nodejs npm

# Verify installation
node --version
npm --version
```

**Arch Linux:**
```bash
# Install Node.js
sudo pacman -S nodejs npm

# Verify installation
node --version
npm --version
```

#### **Step 2: Install Build Tools (if needed)**
```bash
# Ubuntu/Debian
sudo apt install build-essential

# Fedora
sudo dnf groupinstall "Development Tools"
```

#### **Step 3: Clone/Download Project**
```bash
# If using Git
git clone <repository-url>
cd Project-5

# Or extract and navigate
cd ~/Desktop/Project-5
```

#### **Step 4: Install Dependencies**
```bash
# Install all npm packages
npm install

# If you get permission errors, don't use sudo with npm install
# Instead, fix npm permissions:
mkdir ~/.npm-global
npm config set prefix '~/.npm-global'
echo 'export PATH=~/.npm-global/bin:$PATH' >> ~/.bashrc
source ~/.bashrc
```

#### **Step 5: Create .env File**
```bash
# Create .env file
touch .env

# Edit with nano or vim
nano .env

# Add environment variables
```

#### **Step 6: Verify Installation**
```bash
# Check Hardhat
npx hardhat --version

# Compile contracts
npm run compile

# Start server
npx http-server public -p 8000
```

---

## 🔧 5. TROUBLESHOOTING COMMON INSTALLATION ISSUES

### Issue: "npm: command not found"

**Windows:**
- Restart Command Prompt after Node.js installation
- Check if Node.js is in PATH: `where node`
- Reinstall Node.js and check "Add to PATH"

**macOS/Linux:**
- Verify Node.js is installed: `which node`
- Add npm to PATH manually if needed
- Reinstall Node.js

### Issue: "Permission denied" (macOS/Linux)

**Solution 1: Fix npm permissions (Recommended)**
```bash
mkdir ~/.npm-global
npm config set prefix '~/.npm-global'
export PATH=~/.npm-global/bin:$PATH
echo 'export PATH=~/.npm-global/bin:$PATH' >> ~/.bashrc  # or ~/.zshrc
source ~/.bashrc  # or source ~/.zshrc
```

**Solution 2: Use nvm (Node Version Manager)**
```bash
# Install nvm
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash

# Install Node.js via nvm
nvm install 18
nvm use 18
```

### Issue: "EACCES: permission denied" when installing globally

**Solution:** Don't use `sudo` with npm install. Fix permissions instead (see above).

### Issue: "Cannot find module" errors

**Solution:**
```bash
# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json  # Linux/macOS
# OR
rmdir /s node_modules & del package-lock.json  # Windows

# Clear npm cache
npm cache clean --force

# Reinstall
npm install
```

### Issue: Hardhat compilation errors

**Solution:**
```bash
# Clear Hardhat cache
npx hardhat clean

# Recompile
npm run compile
```

### Issue: "Network error" or "Connection refused"

**Solution:**
- Check internet connection
- Verify RPC URL in `.env` file
- Try different RPC endpoint (Alchemy, Infura, public RPC)
- Check firewall settings

### Issue: MetaMask not connecting

**Solution:**
- Ensure MetaMask extension is installed and enabled
- Check if MetaMask is unlocked
- Verify you're on Sepolia network (Network ID: 11155111)
- Refresh browser page
- Clear browser cache

### Issue: "Insufficient funds" error

**Solution:**
- Get Sepolia testnet ETH from faucet:
  - https://sepoliafaucet.com/
  - https://faucet.quicknode.com/ethereum/sepolia
  - https://www.alchemy.com/faucets/ethereum-sepolia
- Verify wallet has enough ETH for gas fees

---

## 📴 6. OFFLINE CONSIDERATIONS

### What Works Offline

#### ✅ **Frontend UI** (Partially)
- HTML, CSS, and JavaScript files load from local server
- UI interactions work without internet
- Form validation works offline
- File hashing (SHA-256) works offline (uses Web Crypto API)

#### ✅ **Smart Contract Development**
- Writing Solidity code
- Compiling contracts locally (if Hardhat is installed)
- Running tests locally (if using Hardhat local network)

### What Requires Internet Connection

#### ❌ **Blockchain Interactions** (Required)
- **Why**: The app is a DApp (Decentralized Application) that requires blockchain connectivity
- **What needs internet**:
  - Connecting to MetaMask (requires internet to connect to blockchain)
  - Reading contract state from blockchain
  - Sending transactions to blockchain
  - Querying blockchain for plagiarism detection
  - Viewing transaction history on Etherscan

#### ❌ **CDN Resources** (Required for first load)
- **web3.js** from jsDelivr CDN
- **Google Fonts** from Google CDN
- **Note**: After first load, browser cache may serve these offline

#### ❌ **RPC Endpoints** (Required)
- All blockchain operations require RPC endpoint connection
- Cannot read/write to blockchain without internet

### Can the App Run Without Blockchain Connection?

**Short Answer: No**

**Detailed Explanation:**
1. **Core Functionality Requires Blockchain**:
   - Creating works → Sends transaction to blockchain
   - Verifying authorship → Reads from blockchain
   - Plagiarism detection → Queries all works on blockchain
   - Version history → Reads from blockchain

2. **MetaMask Requires Internet**:
   - MetaMask connects to blockchain nodes via internet
   - Cannot sign transactions without blockchain connection
   - Network switching requires RPC endpoint access

3. **Partial Offline Mode** (Theoretical):
   - UI could load and display cached data
   - Forms could be filled out
   - But no actual blockchain operations would work
   - No way to verify or create works

**Conclusion**: This is a **blockchain-dependent application**. Internet connection is **mandatory** for all core features.

---

## 📄 7. PACKAGE.JSON EXPLANATION

### Complete package.json Breakdown

```json
{
  "name": "academic-authorship-dapp",
  // Project name - used for npm registry (if publishing)
  
  "version": "1.0.0",
  // Semantic versioning: MAJOR.MINOR.PATCH
  // Current: 1.0.0 (initial release)
  
  "description": "Academic Proof of Authorship System - A Git-like version control system on blockchain",
  // Project description - shown in npm search results
  
  "main": "index.js",
  // Entry point if this were an npm package (not used for DApp)
  
  "scripts": {
    // npm scripts - shortcuts for common commands
    "compile": "hardhat compile",
    // Compiles Solidity contracts
    // Usage: npm run compile
    
    "deploy:mumbai": "hardhat run scripts/deploy.js --network mumbai",
    // Deploys contract to Polygon Mumbai testnet
    // Usage: npm run deploy:mumbai
    
    "deploy:sepolia": "hardhat run scripts/deploy.js --network sepolia",
    // Deploys contract to Sepolia testnet
    // Usage: npm run deploy:sepolia
    
    "test": "hardhat test"
    // Runs Hardhat test suite
    // Usage: npm test
  },
  
  "keywords": [
    // Keywords for npm search/discovery
    "blockchain", "ethereum", "solidity", "dapp", "academic", "authorship", "web3"
  ],
  
  "author": "",
  // Author name (empty in this project)
  
  "license": "MIT",
  // Open source license - MIT is permissive
  
  "devDependencies": {
    // Packages only needed during development
    // NOT included in production builds
    
    "@nomicfoundation/hardhat-toolbox": "^4.0.0",
    // ^ means "compatible with 4.0.0" (allows 4.0.1, 4.1.0, but not 5.0.0)
    // Meta-package for Hardhat plugins
    
    "hardhat": "^2.19.0",
    // Ethereum development environment
    
    "http-server": "^14.1.1"
    // Simple HTTP server for local development
  },
  
  "dependencies": {
    // Packages needed in production (though this is a DApp, not a Node.js app)
    "dotenv": "^16.3.1"
    // Loads environment variables from .env file
    // Used in hardhat.config.js
  }
}
```

### Scripts Section Breakdown

#### **npm run compile**
- **Command**: `hardhat compile`
- **Purpose**: Compile Solidity contracts in `contracts/` directory
- **Output**: Creates `artifacts/` folder with compiled contract data
- **When to use**: After modifying smart contract code

#### **npm run deploy:sepolia**
- **Command**: `hardhat run scripts/deploy.js --network sepolia`
- **Purpose**: Deploy contract to Sepolia testnet
- **Requirements**: 
  - `.env` file with `PRIVATE_KEY` and `SEPOLIA_RPC_URL`
  - Sepolia ETH in wallet for gas fees
- **Output**: Contract address printed to console

#### **npm run deploy:mumbai**
- **Command**: `hardhat run scripts/deploy.js --network mumbai`
- **Purpose**: Deploy contract to Polygon Mumbai testnet
- **Requirements**: 
  - `.env` file with `PRIVATE_KEY` and `MUMBAI_RPC_URL`
  - Mumbai MATIC in wallet for gas fees

#### **npm test**
- **Command**: `hardhat test`
- **Purpose**: Run test files in `test/` directory
- **Output**: Test results and coverage (if configured)

### How to Add Dependencies Safely

#### **Adding a New Package**

**Development Dependency** (only for development):
```bash
npm install --save-dev package-name@version
# Example: npm install --save-dev prettier@2.8.0
```

**Production Dependency** (needed at runtime):
```bash
npm install package-name@version
# Example: npm install axios@1.3.0
```

**Install Specific Version**:
```bash
npm install package-name@1.2.3
```

**Install Latest Version**:
```bash
npm install package-name@latest
```

#### **Removing a Package**

```bash
# Remove from package.json and node_modules
npm uninstall package-name

# Remove dev dependency
npm uninstall --save-dev package-name
```

#### **Updating Dependencies**

**Update Single Package**:
```bash
npm update package-name
```

**Update All Packages** (check for updates first):
```bash
# Check outdated packages
npm outdated

# Update all packages (minor/patch versions only)
npm update

# Update to latest (including major versions) - USE WITH CAUTION
npm install package-name@latest
```

**Update package-lock.json**:
```bash
# Regenerate lock file
rm package-lock.json
npm install
```

### Best Practices

1. **Pin Versions for Production**: Use exact versions (`1.2.3`) instead of ranges (`^1.2.3`)
2. **Review Changes**: Always review `package-lock.json` changes before committing
3. **Test After Updates**: Run tests after updating dependencies
4. **Use npm audit**: Check for security vulnerabilities: `npm audit`
5. **Fix Vulnerabilities**: `npm audit fix` (or manually update vulnerable packages)

---

## 🔄 8. VERSION COMPATIBILITY

### Tested and Working Versions

#### **Node.js**
- ✅ **Node.js 18.x LTS** - Fully tested and recommended
- ✅ **Node.js 20.x LTS** - Fully tested and recommended
- ⚠️ **Node.js 16.x** - Works but may have compatibility issues with newer packages
- ❌ **Node.js 14.x or lower** - Not supported (Hardhat requires 16+)

#### **npm**
- ✅ **npm 9.x** - Fully tested
- ✅ **npm 10.x** - Fully tested
- ⚠️ **npm 8.x** - Works but may have dependency resolution issues
- ❌ **npm 7.x or lower** - Not recommended

#### **Hardhat**
- ✅ **Hardhat 2.19.0** - Current version, fully tested
- ✅ **Hardhat 2.18.x** - Compatible
- ⚠️ **Hardhat 2.17.x or lower** - May work but not tested
- ❌ **Hardhat 1.x** - Not compatible (different API)

#### **@nomicfoundation/hardhat-toolbox**
- ✅ **v4.0.0** - Current version, fully tested
- ⚠️ **v3.x** - May work but not tested
- ❌ **v2.x or lower** - Not compatible

#### **web3.js** (CDN)
- ✅ **v1.10.0** - Current version, fully tested
- ✅ **v1.9.x** - Compatible
- ⚠️ **v1.8.x** - May work but not tested
- ❌ **v2.x (beta)** - Not compatible (different API)

#### **Solidity**
- ✅ **0.8.19** - Current version in hardhat.config.js
- ✅ **0.8.20+** - Compatible (check Hardhat compatibility)
- ⚠️ **0.8.18 or lower** - May work but not tested
- ❌ **0.7.x or lower** - Not compatible (breaking changes)

### Known Conflicts

#### **No Known Conflicts** (as of current setup)
- All packages are compatible with each other
- Hardhat Toolbox includes compatible versions of all plugins
- web3.js v1.10.0 works with all modern browsers

### Potential Issues

#### **Ethers.js Version Conflicts**
- **Issue**: Hardhat Toolbox may include ethers v6, but some plugins expect v5
- **Solution**: Toolbox handles this automatically, but if issues arise:
  ```bash
  npm install ethers@5.7.2 --save-dev
  ```

#### **Node.js Version Conflicts**
- **Issue**: Some native modules may not compile on older Node.js versions
- **Solution**: Use Node.js 18+ LTS

#### **Windows Path Length Issues**
- **Issue**: Windows has 260 character path limit, `node_modules` can exceed this
- **Solution**: 
  - Enable long paths: `git config --global core.longpaths true`
  - Or use WSL (Windows Subsystem for Linux)

### How to Handle Version Updates

#### **1. Check for Updates**
```bash
# Check outdated packages
npm outdated

# Check for security vulnerabilities
npm audit
```

#### **2. Update Strategy**

**Minor/Patch Updates** (Safe):
```bash
# Update all packages to latest compatible versions
npm update

# Or update specific package
npm update hardhat
```

**Major Updates** (Requires Testing):
```bash
# 1. Check changelog for breaking changes
# 2. Update package.json manually
# 3. Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# 4. Install fresh
npm install

# 5. Test everything
npm run compile
npm test
# Test frontend manually
```

#### **3. Version Pinning Strategy**

**Current Approach** (Flexible):
```json
"hardhat": "^2.19.0"
// Allows: 2.19.0, 2.19.1, 2.20.0, but not 3.0.0
```

**Strict Pinning** (More Stable):
```json
"hardhat": "2.19.0"
// Only allows exact version
```

**Recommendation**: Use `^` (caret) for flexibility, but test after updates.

#### **4. Testing After Updates**

**Checklist**:
- [ ] Run `npm run compile` - contracts compile successfully
- [ ] Run `npm test` - all tests pass
- [ ] Deploy to testnet - contract deploys successfully
- [ ] Test frontend - all features work
- [ ] Check browser console - no errors

#### **5. Rollback Strategy**

If updates break something:

```bash
# 1. Revert package.json changes
git checkout package.json

# 2. Delete node_modules and lock file
rm -rf node_modules package-lock.json

# 3. Reinstall exact versions
npm install

# 4. Verify it works
npm run compile
```

---

## 📝 9. QUICK REFERENCE

### Essential Commands

```bash
# Install all dependencies
npm install

# Compile contracts
npm run compile

# Deploy to Sepolia
npm run deploy:sepolia

# Start local server
npx http-server public -p 8000

# Check for updates
npm outdated

# Check security
npm audit

# Clean install (if issues)
rm -rf node_modules package-lock.json && npm install
```

### Environment Variables Needed

```bash
# .env file should contain:
PRIVATE_KEY=0x...
SEPOLIA_RPC_URL=https://...
INFURA_SEPOLIA_URL=https://sepolia.infura.io/v3/...
ETHERSCAN_API_KEY=...
```

### Browser Setup Checklist

- [ ] Install MetaMask extension
- [ ] Create or import wallet
- [ ] Add Sepolia testnet (Network ID: 11155111)
- [ ] Get testnet ETH from faucet
- [ ] Open DApp in browser (http://localhost:8000)
- [ ] Connect MetaMask wallet
- [ ] Test creating a work

---

## 📚 10. ADDITIONAL RESOURCES

### Documentation Links

- **Hardhat**: https://hardhat.org/docs
- **web3.js**: https://web3js.readthedocs.io/
- **MetaMask**: https://docs.metamask.io/
- **Ethereum**: https://ethereum.org/en/developers/
- **Solidity**: https://docs.soliditylang.org/

### Community Support

- **Hardhat Discord**: https://discord.gg/hardhat
- **Ethereum Stack Exchange**: https://ethereum.stackexchange.com/
- **Reddit r/ethdev**: https://www.reddit.com/r/ethdev/

---

## ✅ INSTALLATION VERIFICATION

After installation, verify everything works:

```bash
# 1. Check Node.js and npm
node --version  # Should be 16+
npm --version   # Should be 7+

# 2. Check Hardhat
npx hardhat --version  # Should be 2.19.0

# 3. Compile contracts
npm run compile  # Should complete without errors

# 4. Check if server can start
npx http-server public -p 8000
# Open http://localhost:8000 in browser

# 5. Verify MetaMask connection
# - Install MetaMask
# - Connect to Sepolia
# - Open DApp and click "Connect Wallet"
```

If all checks pass, you're ready to develop! 🚀

---

**Last Updated**: 2024
**Maintained By**: Project Maintainers
**Questions?**: Check troubleshooting section or open an issue

