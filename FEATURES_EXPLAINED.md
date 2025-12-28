# Features Explained - Deep Technical Documentation

**Comprehensive technical explanation of every feature in the Academic Proof of Authorship DApp**

This document provides in-depth technical details, code flow, blockchain interactions, and implementation specifics for developers and technical stakeholders.

---

## 📋 Table of Contents

1. [Create Work Feature](#1-create-work-feature)
2. [Verify Work Feature](#2-verify-work-feature)
3. [Plagiarism Detection Feature](#3-plagiarism-detection-feature)
4. [Co-Author System](#4-co-author-system)
5. [Version History System](#5-version-history-system)

---

## 1. CREATE WORK FEATURE

### 1.1 Overview

The "Create Work" feature allows users to timestamp their academic work on the blockchain, creating an immutable proof of authorship. This is the core functionality that enables all other features.

**Use Case Scenarios:**
- A student submits their thesis and wants to prove they wrote it first
- A researcher wants to timestamp a research paper before publication
- A group of students wants to register a collaborative project
- An academic wants to prove ownership of intellectual property

---

### 1.2 Step-by-Step Flow: Frontend → Web3 → Smart Contract → Blockchain

#### **Step 1: User Input (Frontend)**

**Location**: `public/index.html` - Create Work form  
**User Actions**:
1. Enters work title (e.g., "My Research Paper")
2. Selects work type from dropdown (Thesis, Dissertation, Paper, Patent, etc.)
3. Pastes or types work content in textarea
4. Optionally adds co-author wallet addresses (up to 5)

**Frontend Code** (`public/app.js`, lines 1351-1354):
```javascript
const title = document.getElementById('workTitle').value.trim();
const workType = document.getElementById('workType').value;
const workContent = document.getElementById('workContent').value.trim();
const coAuthors = getCoAuthorsArray();
```

**Validation** (lines 1356-1370):
- Checks if title is not empty
- Checks if work content is not empty
- Validates co-author addresses (must be valid Ethereum addresses)
- Ensures maximum 5 co-authors

---

#### **Step 2: Content Hash Generation (Frontend - Client-Side)**

**Location**: `public/app.js`, function `hashText()` (lines 1169-1180)

**What Happens**:
1. User's text content is converted to bytes using UTF-8 encoding
2. SHA-256 hash is generated using Web Crypto API (native browser API)
3. Hash is converted to hexadecimal string (without `0x` prefix)
4. Hash is returned for storage

**Technical Implementation**:

```javascript
async function hashText(text) {
    // Step 1: Encode text to UTF-8 bytes
    const encoder = new TextEncoder();
    const data = encoder.encode(text);
    
    // Step 2: Generate SHA-256 hash using Web Crypto API
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    
    // Step 3: Convert ArrayBuffer to Uint8Array
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    
    // Step 4: Convert bytes to hexadecimal string
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    
    // Returns: "4ecde249d747d51d869ae689c44cc1e6191b581b8315edac97990fdc4dce40d7"
    return hashHex; // No 0x prefix (for string storage in contract)
}
```

**SHA-256 Algorithm Explanation**:

SHA-256 (Secure Hash Algorithm 256-bit) is a cryptographic hash function that:
- Takes input of any length
- Produces a fixed 256-bit (32-byte) output
- Is deterministic (same input = same output)
- Is one-way (cannot reverse hash to get original content)
- Has avalanche effect (small change in input = completely different hash)

**Example**:
```
Input: "Sam"
→ UTF-8 bytes: [83, 97, 109]
→ SHA-256 hash: 4ecde249d747d51d869ae689c44cc1e6191b581b8315edac97990fdc4dce40d7
```

**Why Hash Instead of Storing Content?**
1. **Privacy**: Original content is never stored on blockchain (only hash)
2. **Cost**: Storing full text would be extremely expensive (gas costs)
3. **Size**: Blockchain has size limits; hashes are fixed 64 characters
4. **Security**: Hash cannot be reverse-engineered to reveal content
5. **Verification**: Anyone can verify content by hashing it and comparing

---

#### **Step 3: Co-Author Validation (Frontend)**

**Location**: `public/app.js`, function `getCoAuthorsArray()` (lines 1307-1322)

**What Happens**:
1. Collects all co-author addresses from input fields
2. Validates each address format (must match `0x[a-fA-F0-9]{40}`)
3. Removes duplicates
4. Ensures user cannot add themselves as co-author
5. Returns array of valid addresses

**Validation Logic**:
```javascript
function getCoAuthorsArray() {
    const inputs = document.querySelectorAll('.co-author-input');
    const coAuthors = [];
    
    inputs.forEach(input => {
        const address = input.value.trim();
        // Validate Ethereum address format
        if (address && /^0x[a-fA-F0-9]{40}$/.test(address)) {
            // Check for duplicates and self-reference
            if (!coAuthors.includes(address) && 
                address.toLowerCase() !== userAccount?.toLowerCase()) {
                coAuthors.push(address);
            }
        }
    });
    
    return coAuthors; // Array of valid addresses
}
```

**Frontend Validation Rules**:
- Address must start with `0x`
- Must be exactly 40 hexadecimal characters after `0x`
- Total length: 42 characters
- Case-insensitive comparison for duplicates
- Cannot be the same as connected wallet address

---

#### **Step 4: Transaction Preparation (Web3.js)**

**Location**: `public/app.js`, function `createWork()` (lines 1372-1390)

**What Happens**:
1. Creates contract method call with parameters
2. Estimates gas requirements
3. Prepares transaction object
4. Requests user approval via MetaMask

**Code Flow**:
```javascript
// Hash the content (client-side, no blockchain call)
const contentHash = await hashText(workContent);

// Prepare contract method call
const tx = await contract.methods.createWork(
    title,           // string
    workType,        // string
    contentHash,     // string (hex without 0x)
    coAuthors        // address[] array
).send({
    from: userAccount,  // Wallet address
    gas: 300000         // Gas limit
});
```

**Transaction Object Structure**:
```javascript
{
    from: "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb",  // User's wallet
    to: "0x0Bb3292f279b3B002Cb4C22273c35Ae0242713F2",  // Contract address
    data: "0x...",  // Encoded function call + parameters
    gas: 300000,    // Maximum gas units
    gasPrice: "20000000000"  // Gas price (wei) - set by network
}
```

**Web3.js Encoding**:
- Web3.js automatically encodes function call using ABI
- Function signature: `createWork(string,string,string,address[])`
- Parameters are ABI-encoded into `data` field
- Transaction is signed by MetaMask using user's private key

---

#### **Step 5: MetaMask Transaction Signing**

**What Happens**:
1. MetaMask popup appears showing transaction details
2. User reviews: gas fee, contract address, function being called
3. User clicks "Confirm" to sign transaction
4. MetaMask signs transaction with user's private key (never exposed)
5. Signed transaction is broadcast to network

**Transaction Signature**:
- Uses ECDSA (Elliptic Curve Digital Signature Algorithm)
- Private key signs transaction hash
- Signature proves transaction came from wallet owner
- Signature is appended to transaction

---

#### **Step 6: Blockchain Propagation**

**What Happens**:
1. Signed transaction is sent to Sepolia network RPC node
2. Transaction enters mempool (pending transactions)
3. Validators/miners pick up transaction
4. Transaction is included in next block
5. Block is mined and added to blockchain
6. Transaction receipt is returned

**Network Flow**:
```
User's Browser → MetaMask → RPC Node → Mempool → Validator → Block → Blockchain
```

**Time Required**: 15-60 seconds (depending on network congestion)

---

#### **Step 7: Smart Contract Execution**

**Location**: `contracts/AcademicAuthorship.sol`, function `createWork()` (lines 137-193)

**Smart Contract Code Flow**:

```solidity
function createWork(
    string memory _title, 
    string memory _workType,
    string memory _contentHash,
    address[] memory _coAuthors
) public returns (uint256 workId) {
    // Step 1: Input Validation
    require(bytes(_title).length > 0, "Title cannot be empty");
    require(bytes(_workType).length > 0, "Work type cannot be empty");
    require(bytes(_contentHash).length > 0, "Content hash cannot be empty");
    require(_coAuthors.length <= 5, "Maximum 5 co-authors allowed");
    
    // Step 2: Generate Work ID
    workId = nextWorkId;  // Current counter value
    nextWorkId++;         // Increment for next work
    
    // Step 3: Create Work Struct
    works[workId] = Work({
        workId: workId,
        author: msg.sender,              // Transaction sender (user's wallet)
        title: _title,
        workType: _workType,
        contentHash: _contentHash,        // SHA-256 hash (string format)
        createdAt: block.timestamp,      // Current block timestamp
        versionCount: 0                  // No versions yet
    });
    
    // Step 4: Add to User's Works Array
    userWorks[msg.sender].push(workId);
    
    // Step 5: Process Co-Authors
    for (uint256 i = 0; i < _coAuthors.length; i++) {
        require(_coAuthors[i] != address(0), "Invalid co-author address");
        require(_coAuthors[i] != msg.sender, "Cannot add yourself as co-author");
        
        // Check for duplicates
        bool isDuplicate = false;
        for (uint256 j = 0; j < coAuthors[workId].length; j++) {
            if (coAuthors[workId][j] == _coAuthors[i]) {
                isDuplicate = true;
                break;
            }
        }
        
        if (!isDuplicate) {
            coAuthors[workId].push(_coAuthors[i]);
            emit CoAuthorAdded(workId, _coAuthors[i], block.timestamp);
        }
    }
    
    // Step 6: Emit Event
    emit WorkCreated(workId, msg.sender, _title);
    
    return workId;
}
```

**State Changes on Blockchain**:

1. **`works[workId]` mapping updated**:
   - Stores Work struct in contract storage
   - Persisted permanently on blockchain
   - Accessible via `getWorkDetails(workId)`

2. **`userWorks[msg.sender]` array updated**:
   - Adds workId to user's works list
   - Enables "My Works" feature
   - Mapping: `address → uint256[]`

3. **`coAuthors[workId]` array updated**:
   - Stores co-author addresses
   - Mapping: `uint256 → address[]`
   - Maximum 5 addresses

4. **`nextWorkId` counter incremented**:
   - Ensures unique work IDs
   - Starts at 1, increments for each work

5. **Event `WorkCreated` emitted**:
   - Logged on blockchain
   - Contains: `workId`, `author`, `title`
   - Indexed for easy filtering

---

### 1.3 What Data is Stored on Blockchain vs Computed

#### **Stored on Blockchain** (Permanent Storage):

1. **Work Struct** (`works[workId]`):
   ```solidity
   struct Work {
       uint256 workId;        // Stored: Unique identifier
       address author;         // Stored: Wallet address of creator
       string title;           // Stored: Work title
       string workType;        // Stored: Type (thesis, paper, etc.)
       string contentHash;     // Stored: SHA-256 hash (64 hex chars)
       uint256 createdAt;     // Stored: Block timestamp (Unix epoch)
       uint256 versionCount;   // Stored: Number of versions (starts at 0)
   }
   ```

2. **Co-Authors Array** (`coAuthors[workId]`):
   ```solidity
   address[] coAuthors;  // Stored: Array of wallet addresses
   ```

3. **User Works Mapping** (`userWorks[author]`):
   ```solidity
   uint256[] userWorks;  // Stored: Array of work IDs for this user
   ```

**Storage Costs**:
- Each `Work` struct: ~500-1000 gas units
- Each string character: ~200 gas units
- Each address: ~20,000 gas units (first time), ~5,000 gas units (subsequent)
- Total per work: ~150,000-250,000 gas units

#### **Computed/Not Stored** (Generated On-Demand):

1. **Original Content**: Never stored (only hash)
2. **Formatted Dates**: Computed from `createdAt` timestamp
3. **Work ID Display**: Computed from `workId` number
4. **Author Display Name**: Not stored (only address)
5. **Version History**: Stored separately, computed when requested

---

### 1.4 Gas Costs and Transaction Details

#### **Gas Estimation**:

**Typical Gas Usage**:
- **Minimum**: ~150,000 gas units (no co-authors, short title)
- **Average**: ~200,000 gas units (1-2 co-authors)
- **Maximum**: ~250,000 gas units (5 co-authors, long title)

**Gas Price** (Sepolia Testnet):
- Typical: 1-5 Gwei (1 Gwei = 10^9 wei)
- During congestion: 10-20 Gwei

**Cost Calculation**:
```
Gas Used: 200,000 units
Gas Price: 2 Gwei (2 × 10^9 wei)
Total Cost: 200,000 × 2 × 10^9 = 400,000,000,000,000 wei
            = 0.0004 ETH
            ≈ $0.001 (at $2,500/ETH)
```

**On Sepolia Testnet**: Free (testnet ETH has no real value)

---

#### **Transaction Details**:

**Transaction Receipt Structure**:
```javascript
{
    transactionHash: "0xabc123...",  // Unique transaction ID
    blockNumber: 12345678,           // Block where included
    blockHash: "0xdef456...",        // Block hash
    gasUsed: 198543,                 // Actual gas consumed
    status: true,                     // Success/failure
    events: {
        WorkCreated: {
            returnValues: {
                workId: "1",          // Generated Work ID
                author: "0x742d...",  // User's address
                title: "My Research Paper"
            }
        }
    }
}
```

**What User Receives**:

1. **Work ID** (from event):
   - Extracted from `tx.events.WorkCreated.returnValues.workId`
   - Unique identifier for this work
   - Used to reference work in future operations
   - Example: `1`, `2`, `3`, etc.

2. **Transaction Hash**:
   - Unique identifier for this transaction
   - Format: `0x` + 64 hexadecimal characters
   - Example: `0xabc123def456...`
   - Used to view transaction on Etherscan

3. **Block Number**:
   - Block where transaction was included
   - Proves when work was created
   - Immutable timestamp

4. **Etherscan Link**:
   - Generated: `https://sepolia.etherscan.io/tx/{transactionHash}`
   - User can click to view transaction details
   - Shows gas used, block number, contract interaction

---

### 1.5 Why Blockchain Makes This Feature Unique

**Traditional Approach** (Centralized Database):
- ❌ Single point of failure
- ❌ Can be modified/deleted by admin
- ❌ Requires trust in central authority
- ❌ No public verification
- ❌ Timestamps can be manipulated

**Blockchain Approach** (This DApp):
- ✅ **Decentralized**: No single point of failure
- ✅ **Immutable**: Once written, cannot be changed
- ✅ **Trustless**: No need to trust a central authority
- ✅ **Public Verification**: Anyone can verify on Etherscan
- ✅ **Cryptographic Proof**: Timestamps are cryptographically secured
- ✅ **Permanent**: Data exists as long as blockchain exists
- ✅ **Transparent**: All transactions are public
- ✅ **Tamper-Proof**: Cannot alter historical records

**Real-World Value**:
- **Legal Proof**: Blockchain timestamp is legally admissible evidence
- **Academic Integrity**: Proves authorship before submission
- **IP Protection**: Establishes prior art for patents
- **Dispute Resolution**: Clear proof of who created what and when

---

## 2. VERIFY WORK FEATURE

### 2.1 Overview

The "Verify Work" feature allows anyone to look up a work by its Work ID and view all associated metadata. This is a **read-only operation** - no gas fees required.

**Use Case Scenarios**:
- A professor wants to verify a student's work submission
- A journal editor wants to check work authenticity
- A researcher wants to verify authorship before citing
- Anyone wants to check work details by Work ID

---

### 2.2 What Happens When You Enter a Work ID

#### **Step 1: User Input (Frontend)**

**Location**: `public/index.html` - Verify Work section  
**User Action**: Enters Work ID number (e.g., `1`, `5`, `10`)

**Frontend Code** (`public/app.js`, lines 1748-1762):
```javascript
const workId = workIdInput.value.trim();
const workIdNum = parseInt(workId);

// Validation
if (isNaN(workIdNum) || workIdNum <= 0) {
    showToast('Please enter a valid work ID (positive number)', 'error');
    return;
}
```

---

#### **Step 2: Contract Connectivity Test**

**Location**: `public/app.js`, function `verifyWork()` (lines 1770-1778)

**What Happens**:
1. Tests contract connection with simple call (`getTotalWorks()`)
2. Verifies contract methods exist in ABI
3. Ensures network connectivity

**Code**:
```javascript
// Test connectivity
const totalWorks = await contract.methods.getTotalWorks().call();
console.log('✅ Contract is accessible! Total works:', totalWorks);

// Verify method exists
if (!contract.methods.getWorkDetails) {
    throw new Error('Contract method getWorkDetails not found');
}
```

---

#### **Step 3: Query Blockchain (Read Operation)**

**Location**: `public/app.js`, lines 1800-1802

**What Happens**:
1. Calls `getWorkDetails(workId)` - **view function** (read-only)
2. No transaction sent (no gas needed)
3. Returns Work struct data

**Smart Contract Function** (`contracts/AcademicAuthorship.sol`, lines 300-307):
```solidity
function getWorkDetails(uint256 _workId) 
    public 
    view                    // Read-only function
    workExists(_workId)     // Modifier: checks work exists
    returns (Work memory work)
{
    return works[_workId];  // Returns Work struct
}
```

**Modifier `workExists`** (lines 122-125):
```solidity
modifier workExists(uint256 _workId) {
    require(works[_workId].author != address(0), "Work does not exist");
    _;
}
```

**How Blockchain is Queried**:

1. **Frontend Request**:
   ```javascript
   const workDetails = await contract.methods.getWorkDetails(workIdNum).call();
   ```

2. **Web3.js Processing**:
   - Encodes function call: `getWorkDetails(uint256)`
   - Creates read-only RPC call (no transaction)
   - Sends to Sepolia RPC node

3. **RPC Node Processing**:
   - Executes function locally (no mining needed)
   - Reads from contract storage
   - Returns data immediately

4. **Response**:
   ```javascript
   {
       workId: "1",
       author: "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb",
       title: "My Research Paper",
       workType: "Thesis",
       contentHash: "4ecde249d747d51d869ae689c44cc1e6191b581b8315edac97990fdc4dce40d7",
       createdAt: "1703123456",  // Unix timestamp
       versionCount: "3"
   }
   ```

**Why No Gas Needed?**
- `view` functions don't modify blockchain state
- Executed locally on RPC node
- No transaction required
- Free to call (except RPC API rate limits)

---

#### **Step 4: Fetch Co-Authors (Additional Query)**

**Location**: `public/app.js`, line 1840

**What Happens**:
1. Calls `getCoAuthors(workId)` - another view function
2. Returns array of co-author addresses

**Smart Contract Function** (`contracts/AcademicAuthorship.sol`, lines 402-409):
```solidity
function getCoAuthors(uint256 _workId) 
    public 
    view 
    workExists(_workId)
    returns (address[] memory authors)
{
    return coAuthors[_workId];  // Returns address array
}
```

**Response**:
```javascript
[
    "0x1234567890123456789012345678901234567890",
    "0xabcdefabcdefabcdefabcdefabcdefabcdefabcd"
]
```

---

### 2.3 What Information is Returned

#### **Work Details Structure**:

```javascript
{
    workId: "1",                    // uint256: Unique work identifier
    author: "0x742d...",            // address: Primary author wallet
    title: "My Research Paper",     // string: Work title
    workType: "Thesis",              // string: Type of work
    contentHash: "4ecde249...",     // string: SHA-256 hash (64 hex chars)
    createdAt: "1703123456",        // uint256: Unix timestamp (seconds)
    versionCount: "3"                // uint256: Number of versions committed
}
```

#### **Co-Authors Array**:

```javascript
[
    "0x1234567890123456789012345678901234567890",
    "0xabcdefabcdefabcdefabcdefabcdefabcdefabcd"
]
// Empty array [] if no co-authors
```

---

### 2.4 How Timestamps are Formatted

**Location**: `public/app.js`, lines 1960-1963

**Raw Timestamp** (from blockchain):
- Format: Unix timestamp (seconds since Jan 1, 1970)
- Example: `1703123456`
- Type: `uint256` (big number)

**Conversion Process**:
```javascript
// Parse timestamp (blockchain returns as string)
const timestamp = parseInt(workDetails.createdAt);

// Convert to JavaScript Date object
// Multiply by 1000 because JS uses milliseconds, blockchain uses seconds
const createdAt = new Date(timestamp * 1000);

// Format for display
createdAtEl.textContent = createdAt.toLocaleString();
// Output: "12/21/2023, 3:30:56 PM" (locale-dependent)
```

**Example Conversions**:
```
Blockchain: 1703123456 (seconds)
JavaScript: new Date(1703123456 * 1000)
Result: "2023-12-21T15:30:56.000Z"
Display: "12/21/2023, 3:30:56 PM" (US locale)
```

**Why Blockchain Uses Unix Timestamps?**
- Standard format (universal)
- Efficient storage (single number)
- Easy to compare (numeric)
- No timezone ambiguity (UTC)

---

### 2.5 How Etherscan Links are Generated

**Location**: `public/app.js`, function `getBlockExplorerUrl()` (lines 911-936)

**Process**:

1. **Detect Network**:
   ```javascript
   const chainId = await window.ethereum.request({ method: 'eth_chainId' });
   const chainIdNum = parseInt(chainId, 16);
   ```

2. **Map Chain ID to Explorer**:
   ```javascript
   const explorers = {
       1: 'https://etherscan.io',                    // Mainnet
       11155111: 'https://sepolia.etherscan.io',     // Sepolia
       137: 'https://polygonscan.com',               // Polygon
       80001: 'https://mumbai.polygonscan.com',      // Mumbai
       // ... more networks
   };
   ```

3. **Generate Link**:
   ```javascript
   const explorerUrl = await getBlockExplorerUrl();
   const txLink = `${explorerUrl}/address/${CONTRACT_ADDRESS}#readContract`;
   // Result: "https://sepolia.etherscan.io/address/0x0Bb3...#readContract"
   ```

**Link Types Generated**:

1. **Transaction Link** (for Create Work):
   ```
   https://sepolia.etherscan.io/tx/0xabc123def456...
   ```
   - Shows transaction details
   - Gas used, block number, status
   - Event logs

2. **Contract Address Link** (for Verify Work):
   ```
   https://sepolia.etherscan.io/address/0x0Bb3292f279b3B002Cb4C22273c35Ae0242713F2#readContract
   ```
   - Shows contract code
   - Allows reading contract state
   - Shows all contract functions

---

### 2.6 Why Blockchain Makes This Feature Unique

**Traditional Approach**:
- ❌ Requires access to centralized database
- ❌ May require authentication/permissions
- ❌ Data can be modified
- ❌ No public verification

**Blockchain Approach**:
- ✅ **Public Access**: Anyone can verify any work
- ✅ **No Authentication**: No login required
- ✅ **Immutable**: Data cannot be changed
- ✅ **Transparent**: All data is publicly verifiable
- ✅ **Decentralized**: No single point of failure
- ✅ **Cryptographic Proof**: Data integrity guaranteed

---

## 3. PLAGIARISM DETECTION FEATURE

### 3.1 Overview

The plagiarism detection feature searches **ALL works** on the blockchain to find content matches. It identifies the primary author (first submission) and any duplicate submissions, providing a complete plagiarism audit trail.

**Use Case Scenarios**:
- A professor wants to check if student work is original
- A journal editor wants to detect duplicate submissions
- A researcher wants to verify content originality
- Anyone wants to check if content exists on blockchain

---

### 3.2 How It Searches ALL Works on Blockchain

#### **Frontend Flow**:

**Location**: `public/app.js`, function `verifyAuthorship()` (lines 1489-1625)

**Step 1: User Input**:
```javascript
const verifyContent = document.getElementById('verifyContent').value.trim();
// User pastes content to check
```

**Step 2: Hash Generation**:
```javascript
// Generate hash from pasted content (same as createWork)
const textHashHex = await hashText(verifyContent);
// Returns: "4ecde249d747d51d869ae689c44cc1e6191b581b8315edac97990fdc4dce40d7"
```

**Step 3: Blockchain Search**:
```javascript
// Call contract function to search ALL works
const matches = await contract.methods.findAllWorksByContentHash(textHashHex).call();
```

---

#### **Smart Contract Search Algorithm**:

**Location**: `contracts/AcademicAuthorship.sol`, function `findAllWorksByContentHash()` (lines 416-449)

**Algorithm Explanation**:

```solidity
function findAllWorksByContentHash(string memory _contentHash) 
    public 
    view 
    returns (WorkMatch[] memory matches)
{
    // STEP 1: Count matches first (to size array correctly)
    uint256 matchCount = 0;
    uint256 totalWorks = nextWorkId - 1;  // Total works created
    
    // Iterate through ALL works (from 1 to totalWorks)
    for (uint256 i = 1; i <= totalWorks; i++) {
        // Compare hashes using keccak256 (Ethereum's hash function)
        if (keccak256(bytes(works[i].contentHash)) == keccak256(bytes(_contentHash))) {
            matchCount++;  // Found a match
        }
    }
    
    // STEP 2: Create array of correct size
    matches = new WorkMatch[](matchCount);
    uint256 currentIndex = 0;
    
    // STEP 3: Populate array with matching works
    for (uint256 i = 1; i <= totalWorks; i++) {
        if (keccak256(bytes(works[i].contentHash)) == keccak256(bytes(_contentHash))) {
            matches[currentIndex] = WorkMatch({
                workId: works[i].workId,
                title: works[i].title,
                workType: works[i].workType,
                author: works[i].author,
                timestamp: works[i].createdAt  // Use creation timestamp
            });
            currentIndex++;
        }
    }
    
    return matches;  // Return all matches
}
```

**Why Two Passes?**
- **First Pass**: Count matches to size array correctly (Solidity requires fixed-size arrays)
- **Second Pass**: Populate array with match data
- **Efficiency**: O(n) time complexity, where n = total works

**Hash Comparison Logic**:

```solidity
// Both hashes are strings, but we need to compare them
keccak256(bytes(works[i].contentHash)) == keccak256(bytes(_contentHash))

// Why keccak256?
// - Solidity's native hash function
// - More efficient than string comparison
// - Handles encoding differences
```

**Example**:
```
Stored hash: "4ecde249d747d51d869ae689c44cc1e6191b581b8315edac97990fdc4dce40d7"
Search hash: "4ecde249d747d51d869ae689c44cc1e6191b581b8315edac97990fdc4dce40d7"

keccak256(bytes("4ecde249...")) == keccak256(bytes("4ecde249..."))
→ true (match found!)
```

---

### 3.3 How Primary Author is Determined

**Location**: `public/app.js`, lines 1535-1544

**Process**:

1. **Receive Matches** (from blockchain):
   ```javascript
   const matches = await contract.methods.findAllWorksByContentHash(textHashHex).call();
   // Returns array of WorkMatch structs
   ```

2. **Sort by Timestamp** (earliest first):
   ```javascript
   const sortedMatches = matches
       .map(match => ({
           workId: match.workId.toString(),
           title: match.title,
           workType: match.workType,
           author: match.author,
           timestamp: parseInt(match.timestamp)  // Convert to number
       }))
       .sort((a, b) => a.timestamp - b.timestamp);  // Ascending order
   ```

3. **Primary Author = First Element**:
   ```javascript
   const primaryWork = sortedMatches[0];  // Earliest timestamp
   ```

**Why Timestamp Sorting?**
- Blockchain timestamps are immutable and accurate
- Block timestamps are set by validators (cannot be manipulated)
- Earliest timestamp = first submission = primary author
- Provides cryptographic proof of submission order

**Example**:
```
Work 1: timestamp = 1703123456 (Dec 21, 2023 3:30 PM)
Work 2: timestamp = 1703124000 (Dec 21, 2023 3:40 PM)
Work 3: timestamp = 1703125000 (Dec 21, 2023 3:56 PM)

Sorted: [Work 1, Work 2, Work 3]
Primary Author: Work 1 (submitted first)
Duplicates: Work 2, Work 3 (submitted later)
```

---

### 3.4 How Duplicates are Identified

**Location**: `public/app.js`, lines 1579-1612

**Process**:

1. **Check if Multiple Matches**:
   ```javascript
   if (sortedMatches.length > 1) {
       // There are duplicates
   }
   ```

2. **Primary Work** (first in sorted array):
   ```javascript
   const primaryWork = sortedMatches[0];
   const primaryTimestamp = primaryWork.timestamp;
   ```

3. **Duplicate Works** (all others):
   ```javascript
   sortedMatches.slice(1).forEach((duplicate, index) => {
       // Each duplicate is a work submitted after the primary
   });
   ```

**Duplicate Identification Criteria**:
- ✅ Same content hash (identical content)
- ✅ Different Work ID (different submission)
- ✅ Later timestamp (submitted after primary)
- ✅ Different or same author (plagiarism can be self-plagiarism)

**Display Logic**:
```javascript
sortedMatches.slice(1).forEach((duplicate, index) => {
    const timeDiff = duplicate.timestamp - primaryTimestamp;
    const timeDiffText = formatTimeDifference(timeDiff);
    
    // Display duplicate with time difference
    // Shows: "Submitted 2 days 5 hours after the original"
});
```

---

### 3.5 Time Difference Calculations

**Location**: `public/app.js`, function `formatTimeDifference()` (lines 1632-1657)

**Algorithm**:

```javascript
function formatTimeDifference(seconds) {
    // Input: Time difference in seconds
    
    if (seconds < 60) {
        return `${seconds} second${seconds !== 1 ? 's' : ''}`;
    }
    
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) {
        return `${minutes} minute${minutes !== 1 ? 's' : ''}`;
    }
    
    const hours = Math.floor(minutes / 60);
    if (hours < 24) {
        const remainingMinutes = minutes % 60;
        if (remainingMinutes === 0) {
            return `${hours} hour${hours !== 1 ? 's' : ''}`;
        }
        return `${hours} hour${hours !== 1 ? 's' : ''} ${remainingMinutes} minute${remainingMinutes !== 1 ? 's' : ''}`;
    }
    
    const days = Math.floor(hours / 24);
    const remainingHours = hours % 24;
    if (remainingHours === 0) {
        return `${days} day${days !== 1 ? 's' : ''}`;
    }
    return `${days} day${days !== 1 ? 's' : ''} ${remainingHours} hour${remainingHours !== 1 ? 's' : ''}`;
}
```

**Examples**:
```
Input: 45 seconds
Output: "45 seconds"

Input: 120 seconds (2 minutes)
Output: "2 minutes"

Input: 3660 seconds (61 minutes = 1 hour 1 minute)
Output: "1 hour 1 minute"

Input: 172800 seconds (2 days)
Output: "2 days"

Input: 176400 seconds (2 days 1 hour)
Output: "2 days 1 hour"
```

**Calculation Process**:
```javascript
// Example: Work 1 submitted at timestamp 1703123456
//          Work 2 submitted at timestamp 1703209856
//          Difference: 86400 seconds (1 day)

const primaryTimestamp = 1703123456;
const duplicateTimestamp = 1703209856;
const timeDiff = duplicateTimestamp - primaryTimestamp;  // 86400 seconds
const timeDiffText = formatTimeDifference(86400);  // "1 day"
```

---

### 3.6 Why This is Better Than Traditional Plagiarism Checkers

#### **Traditional Plagiarism Checkers** (e.g., Turnitin, Grammarly):

**Limitations**:
- ❌ **Centralized Database**: Single point of failure
- ❌ **Limited Scope**: Only checks against their database
- ❌ **Privacy Concerns**: Content stored on their servers
- ❌ **Cost**: Often requires subscription
- ❌ **No Proof**: Cannot prove who submitted first
- ❌ **Mutable**: Database can be modified
- ❌ **Trust Required**: Must trust the service provider

#### **Blockchain Plagiarism Detection** (This DApp):

**Advantages**:
- ✅ **Decentralized**: No single point of failure
- ✅ **Global Scope**: Searches entire blockchain (all works ever submitted)
- ✅ **Privacy**: Only hash stored, not content
- ✅ **Free**: No subscription required (just gas fees)
- ✅ **Cryptographic Proof**: Timestamps prove submission order
- ✅ **Immutable**: Cannot be modified or deleted
- ✅ **Trustless**: No need to trust any authority
- ✅ **Transparent**: Anyone can verify results
- ✅ **Permanent**: Data exists forever
- ✅ **Public Verification**: Results can be verified on Etherscan

**Real-World Example**:

**Scenario**: Student A submits thesis on Dec 1, 2023. Student B copies it and submits on Dec 5, 2023.

**Traditional Checker**:
- May or may not detect match
- Cannot prove who submitted first
- Requires trust in checker's database

**Blockchain Checker**:
- ✅ Detects match (same hash)
- ✅ Proves Student A submitted first (earlier timestamp)
- ✅ Provides cryptographic proof
- ✅ Publicly verifiable on Etherscan
- ✅ Cannot be disputed

---

## 4. CO-AUTHOR SYSTEM

### 4.1 Overview

The co-author system allows multiple wallet addresses to be associated with a single work, enabling collaborative academic projects while maintaining clear authorship attribution.

**Use Case Scenarios**:
- Group research projects with multiple contributors
- Collaborative papers with co-authors
- Thesis with advisor as co-author
- Multi-author publications

---

### 4.2 How Multiple Wallet Addresses are Stored

#### **Smart Contract Storage**:

**Location**: `contracts/AcademicAuthorship.sol`, line 67

**Storage Structure**:
```solidity
// Mapping from workId to array of co-author addresses
mapping(uint256 => address[]) public coAuthors;
```

**Storage Layout**:
```
coAuthors[1] → [0xAddress1, 0xAddress2, 0xAddress3]
coAuthors[2] → [0xAddress4]
coAuthors[3] → []  // Empty array (no co-authors)
```

**Why Array Instead of Mapping?**
- Arrays preserve order (first co-author, second, etc.)
- Easy to iterate and display
- Can check length easily
- Mapping would require separate counter

---

### 4.3 Smart Contract Array Handling

#### **Adding Co-Authors** (During Work Creation):

**Location**: `contracts/AcademicAuthorship.sol`, lines 169-187

**Process**:
```solidity
// Loop through provided co-author addresses
for (uint256 i = 0; i < _coAuthors.length; i++) {
    // Validation 1: Not zero address
    require(_coAuthors[i] != address(0), "Invalid co-author address");
    
    // Validation 2: Not self
    require(_coAuthors[i] != msg.sender, "Cannot add yourself as co-author");
    
    // Validation 3: Check for duplicates
    bool isDuplicate = false;
    for (uint256 j = 0; j < coAuthors[workId].length; j++) {
        if (coAuthors[workId][j] == _coAuthors[i]) {
            isDuplicate = true;
            break;
        }
    }
    
    // Add if not duplicate
    if (!isDuplicate) {
        coAuthors[workId].push(_coAuthors[i]);  // Add to array
        emit CoAuthorAdded(workId, _coAuthors[i], block.timestamp);
    }
}
```

**Array Operations**:
- **`push()`**: Adds element to end of array
- **`length`**: Returns array size
- **Index access**: `coAuthors[workId][0]` gets first co-author

**Gas Costs**:
- First address: ~20,000 gas (new storage slot)
- Subsequent addresses: ~5,000 gas each (storage optimization)
- Duplicate check: ~200 gas per comparison

---

#### **Adding Co-Authors Later** (Post-Creation):

**Location**: `contracts/AcademicAuthorship.sol`, function `addCoAuthor()` (lines 351-366)

**Process**:
```solidity
function addCoAuthor(uint256 _workId, address _coAuthor) 
    public 
    onlyAuthor(_workId)  // Only original author can add
{
    require(_coAuthor != address(0), "Invalid co-author address");
    require(_coAuthor != msg.sender, "Cannot add yourself as co-author");
    require(coAuthors[_workId].length < 5, "Maximum 5 co-authors allowed");
    
    // Check if already exists
    for (uint256 i = 0; i < coAuthors[_workId].length; i++) {
        require(coAuthors[_workId][i] != _coAuthor, "Co-author already exists");
    }
    
    coAuthors[_workId].push(_coAuthor);
    emit CoAuthorAdded(_workId, _coAuthor, block.timestamp);
}
```

**Removing Co-Authors**:

**Location**: `contracts/AcademicAuthorship.sol`, function `removeCoAuthor()` (lines 373-395)

**Process**:
```solidity
function removeCoAuthor(uint256 _workId, address _coAuthor) 
    public 
    onlyAuthor(_workId)  // Only original author can remove
{
    address[] storage authors = coAuthors[_workId];
    bool found = false;
    
    // Find and remove
    for (uint256 i = 0; i < authors.length; i++) {
        if (authors[i] == _coAuthor) {
            // Move last element to current position (gas-efficient deletion)
            authors[i] = authors[authors.length - 1];
            authors.pop();  // Remove last element
            found = true;
            break;
        }
    }
    
    require(found, "Co-author not found");
    emit CoAuthorRemoved(_workId, _coAuthor, block.timestamp);
}
```

**Why "Swap and Pop"?**
- More gas-efficient than shifting all elements
- O(1) operation instead of O(n)
- Order doesn't matter for co-authors

---

### 4.4 Permission System (Who Can Do What)

#### **Permission Rules**:

**1. Only Original Author Can**:
- ✅ Add co-authors (via `addCoAuthor()`)
- ✅ Remove co-authors (via `removeCoAuthor()`)
- ✅ Commit new versions (via `commitVersion()`)

**2. Co-Authors Can**:
- ✅ View work details (read-only)
- ✅ See they are listed as co-author
- ❌ **Cannot** modify work
- ❌ **Cannot** add/remove other co-authors
- ❌ **Cannot** commit versions

**3. Anyone Can**:
- ✅ View work details (public read access)
- ✅ See all co-authors
- ✅ Verify work authenticity

**Smart Contract Modifier**:

**Location**: `contracts/AcademicAuthorship.sol`, lines 113-117

```solidity
modifier onlyAuthor(uint256 _workId) {
    require(works[_workId].author != address(0), "Work does not exist");
    require(works[_workId].author == msg.sender, "Only author can commit versions");
    _;
}
```

**How It Works**:
- Checks if `msg.sender` (transaction sender) equals `works[_workId].author`
- If not equal, transaction reverts with error
- Applied to: `addCoAuthor()`, `removeCoAuthor()`, `commitVersion()`

**Example**:
```
Work 1: author = 0xAlice
Co-authors: [0xBob, 0xCharlie]

0xAlice calls addCoAuthor() → ✅ Success (is author)
0xBob calls addCoAuthor() → ❌ Revert ("Only author can...")
0xCharlie calls addCoAuthor() → ❌ Revert ("Only author can...")
```

---

### 4.5 Version Control for Group Contributions

**Current Implementation**:
- Only the **original author** can commit versions
- Co-authors are listed but cannot modify work
- Version history shows who committed each version (always original author)

**Version History Structure**:

**Location**: `contracts/AcademicAuthorship.sol`, struct `WorkVersion` (lines 16-24)

```solidity
struct WorkVersion {
    address author;              // Who committed this version
    bytes32 contentHash;         // Hash of this version's content
    uint256 timestamp;           // When committed
    string versionLabel;         // Label (e.g., "Draft 2")
    bytes32 previousVersionHash; // Link to previous version
    string workType;             // Copied from Work
    string title;                // Copied from Work
}
```

**Note**: In current implementation, `author` field in `WorkVersion` will always be the original author (since only they can commit). This could be extended in future to allow co-authors to commit versions.

**Future Enhancement Possibility**:
- Allow co-authors to commit versions (with permission)
- Track which co-author made which changes
- Enable collaborative editing workflow

---

## 5. VERSION HISTORY SYSTEM

### 5.1 Overview

The version history system provides Git-like version control for academic works, creating an immutable audit trail of all changes made to a work over time.

**Use Case Scenarios**:
- Track thesis revisions over time
- Maintain draft history for research papers
- Prove work evolution (from draft to final)
- Audit trail for academic integrity

---

### 5.2 How Edits are Tracked

#### **Version Commit Process**:

**Location**: `contracts/AcademicAuthorship.sol`, function `commitVersion()` (lines 201-245)

**Step-by-Step**:

1. **User Uploads File** (Frontend):
   ```javascript
   // File is selected via file input
   const file = event.target.files[0];
   ```

2. **File Hash Generation** (Frontend):
   ```javascript
   // Location: public/app.js, function hashFile() (lines 1148-1167)
   async function hashFile(file) {
       const reader = new FileReader();
       reader.onload = async (e) => {
           const arrayBuffer = e.target.result;
           // Generate SHA-256 hash
           const hashBuffer = await crypto.subtle.digest('SHA-256', arrayBuffer);
           const hashArray = Array.from(new Uint8Array(hashBuffer));
           const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
           resolve('0x' + hashHex);  // Returns with 0x prefix (bytes32 format)
       };
       reader.readAsArrayBuffer(file);
   }
   ```

3. **Transaction to Blockchain**:
   ```javascript
   // Location: public/app.js, lines 1452-1459
   const tx = await contract.methods.commitVersion(
       parseInt(workId),    // Work ID
       currentFileHash,     // bytes32 hash (with 0x)
       versionLabel         // String label (e.g., "Draft 2")
   ).send({
       from: userAccount,
       gas: 300000
   });
   ```

4. **Smart Contract Processing**:
   ```solidity
   function commitVersion(
       uint256 _workId,
       bytes32 _contentHash,      // Hash of new version
       string memory _versionLabel
   ) public onlyAuthor(_workId) {
       // Get previous version hash (if exists)
       bytes32 previousHash = bytes32(0);
       if (work.versionCount > 0) {
           WorkVersion memory lastVersion = versionHistory[_workId][work.versionCount - 1];
           previousHash = lastVersion.contentHash;
       }
       
       // Create new version
       WorkVersion memory newVersion = WorkVersion({
           author: msg.sender,
           contentHash: _contentHash,
           timestamp: block.timestamp,
           versionLabel: _versionLabel,
           previousVersionHash: previousHash,  // Git-like linking
           workType: work.workType,
           title: work.title
       });
       
       // Add to version history array
       versionHistory[_workId].push(newVersion);
       
       // Increment version count
       work.versionCount++;
       
       // Emit event
       emit VersionCommitted(_workId, _contentHash, block.timestamp, _versionLabel);
   }
   ```

---

### 5.3 Immutable Audit Trail

#### **What Makes It Immutable**:

1. **Blockchain Storage**:
   - Once written, cannot be modified
   - Each version is stored permanently
   - Cannot delete versions

2. **Cryptographic Linking**:
   ```solidity
   previousVersionHash: previousHash  // Links to previous version
   ```
   - Each version references previous version's hash
   - Creates chain of versions (like Git commits)
   - Tampering would break the chain

3. **Timestamp Proof**:
   ```solidity
   timestamp: block.timestamp  // Block timestamp (cannot be faked)
   ```
   - Set by blockchain validators
   - Cannot be manipulated
   - Provides chronological proof

**Version Chain Example**:
```
Version 0 (Initial): 
  hash: 0xabc123...
  previousHash: 0x0000... (none)
  timestamp: 1703123456

Version 1:
  hash: 0xdef456...
  previousHash: 0xabc123... (links to Version 0)
  timestamp: 1703209856

Version 2:
  hash: 0x789ghi...
  previousHash: 0xdef456... (links to Version 1)
  timestamp: 1703296256
```

**Why This is Secure**:
- If someone tries to modify Version 1's hash, Version 2's `previousVersionHash` won't match
- Chain integrity is broken
- Tampering is immediately detectable

---

### 5.4 Who Edited What and When

#### **Version History Retrieval**:

**Location**: `contracts/AcademicAuthorship.sol`, function `getVersionHistory()` (lines 252-259)

**Smart Contract Function**:
```solidity
function getVersionHistory(uint256 _workId) 
    public 
    view 
    workExists(_workId)
    returns (WorkVersion[] memory versions)
{
    return versionHistory[_workId];  // Returns entire array
}
```

**Frontend Display**:

**Location**: `public/app.js`, function `showVersionHistory()` (lines 2073-2141)

**Process**:
```javascript
// Fetch version history
const versions = await contract.methods.getVersionHistory(workId).call();

// Display in timeline (reverse order - newest first)
versions.reverse().forEach((version, index) => {
    const date = new Date(parseInt(version.timestamp) * 1000);
    const shortHash = `${version.contentHash.substring(0, 10)}...${version.contentHash.substring(58)}`;
    
    // Display:
    // - Version Label: "Draft 2"
    // - Timestamp: "12/21/2023, 3:30:56 PM"
    // - Author: "0x742d...5678" (who committed)
    // - Hash: "0xdef456..." (content hash)
});
```

**Information Available for Each Version**:

```javascript
{
    author: "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb",  // Who committed
    contentHash: "0xdef456...",                          // Hash of this version
    timestamp: 1703209856,                               // When committed
    versionLabel: "Draft 2",                             // Human-readable label
    previousVersionHash: "0xabc123...",                   // Link to previous
    workType: "Thesis",                                  // Work type
    title: "My Research Paper"                           // Work title
}
```

**Current Limitation**:
- `author` field always shows original author (since only they can commit)
- Future enhancement could allow co-authors to commit versions

---

### 5.5 Why Blockchain Makes Version History Unique

**Traditional Version Control** (Git, Google Docs):

**Limitations**:
- ❌ **Centralized**: Requires Git server or Google account
- ❌ **Mutable**: History can be rewritten (`git rebase`, force push)
- ❌ **No Timestamp Proof**: Timestamps can be faked
- ❌ **Requires Trust**: Must trust version control provider
- ❌ **Can Be Deleted**: Repository can be deleted

**Blockchain Version History** (This DApp):

**Advantages**:
- ✅ **Decentralized**: No single server
- ✅ **Immutable**: History cannot be rewritten
- ✅ **Cryptographic Timestamps**: Block timestamps cannot be faked
- ✅ **Trustless**: No need to trust any provider
- ✅ **Permanent**: Versions exist forever
- ✅ **Public Verification**: Anyone can verify version history
- ✅ **Tamper-Proof**: Cryptographic linking prevents tampering
- ✅ **Legal Proof**: Blockchain timestamps are legally admissible

**Real-World Value**:
- **Academic Integrity**: Proves work evolution over time
- **Dispute Resolution**: Clear audit trail of changes
- **IP Protection**: Establishes development timeline
- **Collaboration Proof**: Shows who contributed what and when

---

## 6. TECHNICAL IMPLEMENTATION SUMMARY

### 6.1 Smart Contract Functions Used

| Function | Type | Gas Cost | Purpose |
|----------|------|----------|---------|
| `createWork()` | Write | ~200,000 | Create new work |
| `getWorkDetails()` | Read | Free | Get work metadata |
| `findAllWorksByContentHash()` | Read | Free | Search for plagiarism |
| `commitVersion()` | Write | ~200,000 | Add new version |
| `getVersionHistory()` | Read | Free | Get all versions |
| `getCoAuthors()` | Read | Free | Get co-authors list |
| `addCoAuthor()` | Write | ~50,000 | Add co-author |
| `removeCoAuthor()` | Write | ~30,000 | Remove co-author |
| `getUserWorks()` | Read | Free | Get user's works |

### 6.2 Frontend Code Flow Summary

**Create Work**:
```
User Input → Hash Content → Validate Co-Authors → Send Transaction → 
Parse Event → Display Work ID → Show Success
```

**Verify Work**:
```
User Input → Query Contract → Fetch Work Details → Fetch Co-Authors → 
Format Data → Display Results
```

**Plagiarism Detection**:
```
User Input → Hash Content → Search All Works → Sort by Timestamp → 
Identify Primary → Identify Duplicates → Calculate Time Diffs → Display
```

**Version History**:
```
User Clicks Work → Fetch Work Details → Fetch Version History → 
Reverse Order → Format Dates → Display Timeline
```

---

### 6.3 Blockchain Transactions Generated

**Write Operations** (Require Gas):
1. `createWork()` - Creates new work entry
2. `commitVersion()` - Adds version to history
3. `addCoAuthor()` - Adds co-author to work
4. `removeCoAuthor()` - Removes co-author from work

**Read Operations** (Free):
1. `getWorkDetails()` - Reads work metadata
2. `getVersionHistory()` - Reads version array
3. `getCoAuthors()` - Reads co-author array
4. `findAllWorksByContentHash()` - Searches all works
5. `getUserWorks()` - Reads user's work IDs

---

### 6.4 Why Blockchain Makes These Features Unique/Valuable

#### **1. Immutability**:
- Once data is written, it cannot be changed
- Provides permanent proof of authorship
- No risk of data loss or corruption

#### **2. Decentralization**:
- No single point of failure
- No central authority to trust
- Works even if some nodes fail

#### **3. Transparency**:
- All transactions are public
- Anyone can verify authenticity
- No hidden modifications

#### **4. Cryptographic Security**:
- SHA-256 hashing ensures content integrity
- Digital signatures prove transaction authenticity
- Timestamps are cryptographically secured

#### **5. Cost Efficiency**:
- Read operations are free
- Write operations cost only gas (minimal on testnet)
- No subscription fees

#### **6. Global Accessibility**:
- Anyone with internet can use
- No geographic restrictions
- No account creation required (for reading)

#### **7. Legal Admissibility**:
- Blockchain timestamps are legally recognized
- Can be used as evidence in disputes
- Provides irrefutable proof

---

## 7. CODE REFERENCES

### 7.1 Frontend Files

- **`public/app.js`**: Main application logic
  - `createWork()`: Lines 1325-1428
  - `verifyWork()`: Lines 1723-2071
  - `verifyAuthorship()`: Lines 1489-1625
  - `hashText()`: Lines 1169-1180
  - `hashFile()`: Lines 1148-1167
  - `showVersionHistory()`: Lines 2073-2141
  - `getCoAuthorsArray()`: Lines 1307-1322

- **`public/index.html`**: UI structure
- **`public/styles.css`**: Styling

### 7.2 Smart Contract Files

- **`contracts/AcademicAuthorship.sol`**: Main contract
  - `createWork()`: Lines 137-193
  - `getWorkDetails()`: Lines 300-307
  - `findAllWorksByContentHash()`: Lines 416-449
  - `commitVersion()`: Lines 201-245
  - `getVersionHistory()`: Lines 252-259
  - `addCoAuthor()`: Lines 351-366
  - `removeCoAuthor()`: Lines 373-395
  - `getCoAuthors()`: Lines 402-409

---

## 8. FUTURE ENHANCEMENTS

### Potential Improvements:

1. **Co-Author Version Commits**:
   - Allow co-authors to commit versions (with permissions)
   - Track which co-author made which changes

2. **Content Encryption**:
   - Encrypt content before hashing (for privacy)
   - Share decryption keys with authorized parties

3. **IPFS Integration**:
   - Store full content on IPFS (decentralized storage)
   - Store IPFS hash on blockchain
   - Best of both worlds: content + blockchain proof

4. **Smart Contract Upgrades**:
   - Use proxy pattern for upgradability
   - Add new features without losing data

5. **Multi-Chain Support**:
   - Deploy on multiple blockchains
   - Cross-chain verification

---

**Last Updated**: 2024  
**Version**: 1.0.0  
**Maintained By**: Project Maintainers

**For questions or contributions, please refer to the main README.md**

