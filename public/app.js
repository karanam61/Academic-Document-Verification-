// ============ CONFIGURATION ============
// Sepolia Testnet Contract Address
const CONTRACT_ADDRESS = '0x0Bb3292f279b3B002Cb4C22273c35Ae0242713F2';
const CONTRACT_ABI = [
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_workId",
				"type": "uint256"
			},
			{
				"internalType": "address",
				"name": "_coAuthor",
				"type": "address"
			}
		],
		"name": "addCoAuthor",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "uint256",
				"name": "workId",
				"type": "uint256"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "coAuthor",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "timestamp",
				"type": "uint256"
			}
		],
		"name": "CoAuthorAdded",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "uint256",
				"name": "workId",
				"type": "uint256"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "coAuthor",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "timestamp",
				"type": "uint256"
			}
		],
		"name": "CoAuthorRemoved",
		"type": "event"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_workId",
				"type": "uint256"
			},
			{
				"internalType": "bytes32",
				"name": "_contentHash",
				"type": "bytes32"
			},
			{
				"internalType": "string",
				"name": "_versionLabel",
				"type": "string"
			}
		],
		"name": "commitVersion",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "string",
				"name": "_title",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "_workType",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "_contentHash",
				"type": "string"
			},
			{
				"internalType": "address[]",
				"name": "_coAuthors",
				"type": "address[]"
			}
		],
		"name": "createWork",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "workId",
				"type": "uint256"
			}
		],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_workId",
				"type": "uint256"
			},
			{
				"internalType": "address",
				"name": "_coAuthor",
				"type": "address"
			}
		],
		"name": "removeCoAuthor",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "uint256",
				"name": "workId",
				"type": "uint256"
			},
			{
				"indexed": true,
				"internalType": "bytes32",
				"name": "contentHash",
				"type": "bytes32"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "timestamp",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "string",
				"name": "versionLabel",
				"type": "string"
			}
		],
		"name": "VersionCommitted",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "uint256",
				"name": "workId",
				"type": "uint256"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "author",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "string",
				"name": "title",
				"type": "string"
			}
		],
		"name": "WorkCreated",
		"type": "event"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"name": "coAuthors",
		"outputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "string",
				"name": "_contentHash",
				"type": "string"
			}
		],
		"name": "findAllWorksByContentHash",
		"outputs": [
			{
				"components": [
					{
						"internalType": "uint256",
						"name": "workId",
						"type": "uint256"
					},
					{
						"internalType": "string",
						"name": "title",
						"type": "string"
					},
					{
						"internalType": "string",
						"name": "workType",
						"type": "string"
					},
					{
						"internalType": "address",
						"name": "author",
						"type": "address"
					},
					{
						"internalType": "uint256",
						"name": "timestamp",
						"type": "uint256"
					}
				],
				"internalType": "struct AcademicAuthorship.WorkMatch[]",
				"name": "matches",
				"type": "tuple[]"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_workId",
				"type": "uint256"
			}
		],
		"name": "getCoAuthors",
		"outputs": [
			{
				"internalType": "address[]",
				"name": "authors",
				"type": "address[]"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_workId",
				"type": "uint256"
			}
		],
		"name": "getLatestVersion",
		"outputs": [
			{
				"components": [
					{
						"internalType": "address",
						"name": "author",
						"type": "address"
					},
					{
						"internalType": "bytes32",
						"name": "contentHash",
						"type": "bytes32"
					},
					{
						"internalType": "uint256",
						"name": "timestamp",
						"type": "uint256"
					},
					{
						"internalType": "string",
						"name": "versionLabel",
						"type": "string"
					},
					{
						"internalType": "bytes32",
						"name": "previousVersionHash",
						"type": "bytes32"
					},
					{
						"internalType": "string",
						"name": "workType",
						"type": "string"
					},
					{
						"internalType": "string",
						"name": "title",
						"type": "string"
					}
				],
				"internalType": "struct AcademicAuthorship.WorkVersion",
				"name": "version",
				"type": "tuple"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "getTotalWorks",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "total",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "_user",
				"type": "address"
			}
		],
		"name": "getUserWorks",
		"outputs": [
			{
				"internalType": "uint256[]",
				"name": "workIds",
				"type": "uint256[]"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_workId",
				"type": "uint256"
			}
		],
		"name": "getVersionHistory",
		"outputs": [
			{
				"components": [
					{
						"internalType": "address",
						"name": "author",
						"type": "address"
					},
					{
						"internalType": "bytes32",
						"name": "contentHash",
						"type": "bytes32"
					},
					{
						"internalType": "uint256",
						"name": "timestamp",
						"type": "uint256"
					},
					{
						"internalType": "string",
						"name": "versionLabel",
						"type": "string"
					},
					{
						"internalType": "bytes32",
						"name": "previousVersionHash",
						"type": "bytes32"
					},
					{
						"internalType": "string",
						"name": "workType",
						"type": "string"
					},
					{
						"internalType": "string",
						"name": "title",
						"type": "string"
					}
				],
				"internalType": "struct AcademicAuthorship.WorkVersion[]",
				"name": "versions",
				"type": "tuple[]"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_workId",
				"type": "uint256"
			}
		],
		"name": "getWorkDetails",
		"outputs": [
			{
				"components": [
					{
						"internalType": "uint256",
						"name": "workId",
						"type": "uint256"
					},
					{
						"internalType": "address",
						"name": "author",
						"type": "address"
					},
					{
						"internalType": "string",
						"name": "title",
						"type": "string"
					},
					{
						"internalType": "string",
						"name": "workType",
						"type": "string"
					},
					{
						"internalType": "string",
						"name": "contentHash",
						"type": "string"
					},
					{
						"internalType": "uint256",
						"name": "createdAt",
						"type": "uint256"
					},
					{
						"internalType": "uint256",
						"name": "versionCount",
						"type": "uint256"
					}
				],
				"internalType": "struct AcademicAuthorship.Work",
				"name": "work",
				"type": "tuple"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"name": "userWorks",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_workId",
				"type": "uint256"
			},
			{
				"internalType": "bytes32",
				"name": "_contentHash",
				"type": "bytes32"
			}
		],
		"name": "verifyAuthorship",
		"outputs": [
			{
				"internalType": "bool",
				"name": "exists",
				"type": "bool"
			},
			{
				"internalType": "uint256",
				"name": "timestamp",
				"type": "uint256"
			},
			{
				"internalType": "address",
				"name": "author",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"name": "versionHistory",
		"outputs": [
			{
				"internalType": "address",
				"name": "author",
				"type": "address"
			},
			{
				"internalType": "bytes32",
				"name": "contentHash",
				"type": "bytes32"
			},
			{
				"internalType": "uint256",
				"name": "timestamp",
				"type": "uint256"
			},
			{
				"internalType": "string",
				"name": "versionLabel",
				"type": "string"
			},
			{
				"internalType": "bytes32",
				"name": "previousVersionHash",
				"type": "bytes32"
			},
			{
				"internalType": "string",
				"name": "workType",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "title",
				"type": "string"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"name": "works",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "workId",
				"type": "uint256"
			},
			{
				"internalType": "address",
				"name": "author",
				"type": "address"
			},
			{
				"internalType": "string",
				"name": "title",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "workType",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "contentHash",
				"type": "string"
			},
			{
				"internalType": "uint256",
				"name": "createdAt",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "versionCount",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	}
];

// ============ GLOBAL VARIABLES ============
let web3;
let contract;
let userAccount = null;
let currentFile = null;
let currentFileHash = null;
let loadingTimeout = null;

// ============ INITIALIZATION ============
function initializeWeb3() {
    // Always create a fresh Web3 instance using MetaMask provider directly
    if (typeof window.ethereum !== 'undefined') {
        web3 = new Web3(window.ethereum);
        console.log('Web3 initialized with MetaMask provider');
        return true;
    }
    return false;
}

document.addEventListener('DOMContentLoaded', async () => {
    // Check if Web3 is available
    if (initializeWeb3()) {
        // Set up event listeners
        setupEventListeners();
        
        // Check if already connected
        try {
            const accounts = await web3.eth.getAccounts();
            if (accounts.length > 0) {
                userAccount = accounts[0];
                await initializeContract();
                await updateWalletUI();
            }
        } catch (error) {
            console.log('No accounts connected');
        }
        
        // Listen for account changes
        window.ethereum.on('accountsChanged', handleAccountsChanged);
        window.ethereum.on('chainChanged', handleChainChanged);
    } else {
        showToast('Please install MetaMask to use this application', 'error');
        document.getElementById('connectWalletBtn').disabled = true;
    }
    
    // Contract will be initialized when wallet connects
});

// ============ EVENT LISTENERS ============
function setupEventListeners() {
    // Wallet connection
    document.getElementById('connectWalletBtn').addEventListener('click', connectWallet);
    document.getElementById('disconnectBtn')?.addEventListener('click', disconnectWallet);
    
    // Navigation buttons
    document.getElementById('createWorkBtn').addEventListener('click', () => showSection('createWorkSection'));
    document.getElementById('verifyAuthorshipBtn').addEventListener('click', () => showSection('verifySection'));
    document.getElementById('verifyWorkBtn').addEventListener('click', () => showSection('verifyWorkSection'));
    document.getElementById('myWorksBtn').addEventListener('click', () => {
        showSection('myWorksSection');
        loadUserWorks();
    });
    
    // Create work form
    document.getElementById('createWorkSubmitBtn').addEventListener('click', createWork);
    document.getElementById('addCoAuthorBtn').addEventListener('click', addCoAuthorInput);
    setupCoAuthorInputs();
    
    // Commit version form
    document.getElementById('fileInput').addEventListener('change', handleFileSelect);
    document.getElementById('commitVersionBtn').addEventListener('click', commitVersion);
    setupFileDropZone('fileDropZone', 'fileInput');
    
    // Verify form
    document.getElementById('verifyBtn').addEventListener('click', verifyAuthorship);
    
    // Verify Work form
    const verifyWorkSubmitBtn = document.getElementById('verifyWorkSubmitBtn');
    if (verifyWorkSubmitBtn) {
        verifyWorkSubmitBtn.addEventListener('click', verifyWork);
        console.log('✅ Verify Work button event listener attached');
    } else {
        console.error('❌ Verify Work Submit button not found!');
    }
    
    // Copy button functionality
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('btn-copy') || e.target.closest('.btn-copy')) {
            const btn = e.target.classList.contains('btn-copy') ? e.target : e.target.closest('.btn-copy');
            const targetId = btn.getAttribute('data-copy-target');
            const copyText = btn.getAttribute('data-copy-text');
            
            let textToCopy = '';
            if (copyText) {
                textToCopy = copyText;
            } else if (targetId) {
                const targetEl = document.getElementById(targetId);
                if (targetEl) {
                    textToCopy = targetEl.textContent || targetEl.innerText;
                }
            }
            
            if (textToCopy) {
                navigator.clipboard.writeText(textToCopy).then(() => {
                    showToast('Copied to clipboard!', 'success');
                }).catch(() => {
                    showToast('Failed to copy', 'error');
                });
            }
        }
    });
    
    // Content hash generation on input
    document.getElementById('workContent')?.addEventListener('input', async (e) => {
        const content = e.target.value.trim();
        const hashDisplay = document.getElementById('contentHashDisplay');
        const hashValue = document.getElementById('contentHashValue');
        
        if (content.length > 0) {
            try {
                const hash = await hashText(content);
                hashDisplay.style.display = 'block';
                hashValue.textContent = hash;
            } catch (error) {
                console.error('Error hashing content:', error);
                hashDisplay.style.display = 'none';
            }
        } else {
            hashDisplay.style.display = 'none';
        }
    });
}

// ============ WALLET CONNECTION ============
async function connectWallet() {
    try {
        // Ensure Web3 is initialized with current MetaMask provider
        if (!web3) {
            if (!initializeWeb3()) {
                showToast('MetaMask not detected. Please install MetaMask.', 'error');
                return;
            }
        }
        
        // Request account access
        const accounts = await window.ethereum.request({
            method: 'eth_requestAccounts'
        });
        
        if (accounts.length === 0) {
            // User rejected connection
            userAccount = null;
            updateWalletUI();
            return;
        }
        
        userAccount = accounts[0];
        
        // Initialize contract with current network
        await initializeContract();
        
        await updateWalletUI();
        showToast('Wallet connected successfully!', 'success');
        
    } catch (error) {
        console.error('Error connecting wallet:', error);
        // User rejected the connection request
        if (error.code === 4001) {
            userAccount = null;
            updateWalletUI();
            showToast('Connection rejected. Please connect your wallet to continue', 'error');
        } else {
            userAccount = null;
            updateWalletUI();
            showToast('Error connecting wallet: ' + error.message, 'error');
        }
    }
}

async function initializeContract() {
    // Ensure Web3 is initialized with current MetaMask provider
    if (!web3) {
        initializeWeb3();
    }
    
    console.log('=== CONTRACT INITIALIZATION ===');
    console.log('Contract Address:', CONTRACT_ADDRESS);
    console.log('Web3 available:', !!web3);
    
    if (CONTRACT_ADDRESS !== '0x0000000000000000000000000000000000000000' && web3) {
        // Create new contract instance with current Web3 provider
        contract = new web3.eth.Contract(CONTRACT_ABI, CONTRACT_ADDRESS);
        console.log('✅ Contract instance created');
        
        const availableMethods = Object.keys(contract.methods);
        console.log('Contract methods available:', availableMethods);
        
        // Verify contract has getWorkDetails method
        if (contract.methods.getWorkDetails) {
            console.log('✅ getWorkDetails method found in contract');
        } else {
            console.error('❌ getWorkDetails method NOT found in contract!');
            console.error('This usually means the ABI does not match the deployed contract.');
        }
        
        // Verify contract has findAllWorksByContentHash method
        if (contract.methods.findAllWorksByContentHash) {
            console.log('✅ findAllWorksByContentHash method found in contract');
        } else {
            console.error('❌ findAllWorksByContentHash method NOT found in contract!');
        }
        
        // Verify contract has getCoAuthors method
        if (contract.methods.getCoAuthors) {
            console.log('✅ getCoAuthors method found in contract');
        } else {
            console.error('❌ getCoAuthors method NOT found in contract!');
        }
        
        // Test if contract exists at address
        try {
            const code = await web3.eth.getCode(CONTRACT_ADDRESS);
            if (code && code !== '0x') {
                console.log('✅ Contract code found at address');
                console.log('Contract code length:', code.length, 'characters');
            } else {
                console.error('❌ No contract code found at address! Contract may not be deployed.');
                console.error('Please verify the contract address on Etherscan:');
                console.error(`https://sepolia.etherscan.io/address/${CONTRACT_ADDRESS}`);
                showToast('Warning: No contract found at this address. Please verify the contract address.', 'error');
            }
        } catch (err) {
            console.error('Error checking contract code:', err);
        }
        
        // Try a simple connectivity test (only if user is connected)
        if (userAccount) {
            try {
                console.log('Testing contract connectivity...');
                const totalWorks = await contract.methods.getTotalWorks().call();
                console.log('✅ Contract is accessible! Total works:', totalWorks);
            } catch (testError) {
                console.error('⚠️ Contract connectivity test failed:', testError.message);
                console.error('This might be normal if you haven\'t connected your wallet yet.');
            }
        }
        
    } else if (CONTRACT_ADDRESS === '0x0000000000000000000000000000000000000000') {
        console.error('❌ Contract address not configured');
        showToast('Contract address not configured. Please update CONTRACT_ADDRESS in app.js', 'error');
    } else {
        console.error('❌ Web3 not available');
    }
}

async function getBlockExplorerUrl() {
    if (!window.ethereum) return 'https://etherscan.io';
    
    try {
        const chainId = await window.ethereum.request({ method: 'eth_chainId' });
        const chainIdNum = parseInt(chainId, 16);
        
        // Common block explorers by chain ID
        const explorers = {
            1: 'https://etherscan.io',           // Ethereum Mainnet
            11155111: 'https://sepolia.etherscan.io', // Sepolia
            137: 'https://polygonscan.com',       // Polygon Mainnet
            80001: 'https://mumbai.polygonscan.com', // Mumbai
            5: 'https://goerli.etherscan.io',     // Goerli
            42161: 'https://arbiscan.io',         // Arbitrum
            10: 'https://optimistic.etherscan.io', // Optimism
            56: 'https://bscscan.com',            // BSC
            43114: 'https://snowtrace.io',        // Avalanche
        };
        
        return explorers[chainIdNum] || 'https://etherscan.io';
    } catch (error) {
        console.error('Error getting chain ID:', error);
        return 'https://etherscan.io';
    }
}

function disconnectWallet() {
    userAccount = null;
    contract = null;
    updateWalletUI();
    showToast('Wallet disconnected', 'success');
}

async function handleAccountsChanged(accounts) {
    if (accounts.length === 0) {
        // User disconnected wallet
        userAccount = null;
        contract = null;
        await updateWalletUI();
        showToast('Wallet disconnected', 'error');
    } else {
        // User switched accounts
        userAccount = accounts[0];
        await initializeContract();
        await updateWalletUI();
        showToast('Account changed', 'success');
    }
}

async function handleChainChanged(chainId) {
    // Chain changed - recreate Web3 instance and contract with new chain
    console.log('Chain changed to:', chainId);
    
    // Recreate Web3 instance with fresh MetaMask provider
    initializeWeb3();
    
    // Reinitialize contract with new Web3 instance
    if (userAccount) {
        await initializeContract();
        await updateNetworkDisplay();
        showToast('Network changed. Contract reinitialized.', 'success');
    }
}

async function updateWalletUI() {
    const connectBtn = document.getElementById('connectWalletBtn');
    const walletInfo = document.getElementById('walletInfo');
    const walletAddress = document.getElementById('walletAddress');
    const connectedAddress = document.getElementById('connectedAddress');
    
    if (userAccount) {
        connectBtn.style.display = 'none';
        walletInfo.style.display = 'flex';
        const shortAddress = `${userAccount.substring(0, 6)}...${userAccount.substring(38)}`;
        walletAddress.textContent = shortAddress;
        if (connectedAddress) {
            connectedAddress.textContent = shortAddress;
        }
        document.getElementById('walletStatus').style.display = 'block';
        
        // Update network name
        await updateNetworkDisplay();
    } else {
        connectBtn.style.display = 'block';
        walletInfo.style.display = 'none';
        document.getElementById('walletStatus').style.display = 'none';
    }
}

async function updateNetworkDisplay() {
    const networkNameEl = document.getElementById('networkName');
    if (!networkNameEl || !window.ethereum) return;
    
    try {
        const chainId = await window.ethereum.request({ method: 'eth_chainId' });
        const chainIdNum = parseInt(chainId, 16);
        
        const networkNames = {
            1: 'Ethereum Mainnet',
            11155111: 'Sepolia Testnet',
            137: 'Polygon Mainnet',
            80001: 'Polygon Mumbai',
            5: 'Goerli Testnet',
            42161: 'Arbitrum One',
            10: 'Optimism',
            56: 'BNB Smart Chain',
            43114: 'Avalanche',
        };
        
        networkNameEl.textContent = networkNames[chainIdNum] || `Chain ID: ${chainIdNum}`;
    } catch (error) {
        console.error('Error getting network:', error);
        networkNameEl.textContent = 'Unknown Network';
    }
}

// ============ UI HELPERS ============
function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.style.display = 'none';
    });
    
    // Show target section
    document.getElementById(sectionId).style.display = 'block';
    
    // Update active nav link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-section') === sectionId) {
            link.classList.add('active');
        }
    });
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showLoading(message = 'Processing transaction...', timeoutMs = 120000) {
    const overlay = document.getElementById('loadingOverlay');
    const loadingText = document.getElementById('loadingText');
    loadingText.textContent = message;
    overlay.style.display = 'flex';
    
    // Clear any existing timeout
    if (loadingTimeout) {
        clearTimeout(loadingTimeout);
    }
    
    // Set timeout to hide loading after specified time (2 minutes default)
    // Only show error if overlay is still visible (transaction hasn't completed)
    loadingTimeout = setTimeout(() => {
        // Check if loading overlay is still visible before showing error
        if (overlay.style.display === 'flex' || overlay.style.display === '') {
            hideLoading();
            // Don't show error message - transaction might still be processing
            // User can check MetaMask for transaction status
        }
    }, timeoutMs);
}

function hideLoading() {
    // Clear timeout if loading is hidden before timeout
    if (loadingTimeout) {
        clearTimeout(loadingTimeout);
        loadingTimeout = null;
    }
    document.getElementById('loadingOverlay').style.display = 'none';
}

function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast ${type} show`;
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 4000);
}

// ============ FILE HANDLING ============
function setupFileDropZone(zoneId, inputId) {
    const dropZone = document.getElementById(zoneId);
    const fileInput = document.getElementById(inputId);
    
    dropZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropZone.classList.add('dragover');
    });
    
    dropZone.addEventListener('dragleave', () => {
        dropZone.classList.remove('dragover');
    });
    
    dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropZone.classList.remove('dragover');
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            fileInput.files = files;
            if (zoneId === 'fileDropZone') {
                handleFileSelect({ target: { files: files } });
            }
        }
    });
    
    dropZone.addEventListener('click', () => {
        fileInput.click();
    });
}

async function handleFileSelect(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    currentFile = file;
    
    // Display file info
    document.getElementById('fileInfo').style.display = 'block';
    document.getElementById('fileName').textContent = file.name;
    document.getElementById('fileSize').textContent = formatFileSize(file.size);
    
    // Generate hash
    showLoading('Generating file hash...');
    try {
        currentFileHash = await hashFile(file);
        document.getElementById('fileHash').textContent = currentFileHash;
        document.getElementById('commitVersionBtn').disabled = false;
        hideLoading();
    } catch (error) {
        console.error('Error hashing file:', error);
        showToast('Error hashing file: ' + error.message, 'error');
        hideLoading();
    }
}

async function hashFile(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        
        reader.onload = async (e) => {
            try {
                const arrayBuffer = e.target.result;
                const hashBuffer = await crypto.subtle.digest('SHA-256', arrayBuffer);
                const hashArray = Array.from(new Uint8Array(hashBuffer));
                const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
                resolve('0x' + hashHex);
            } catch (error) {
                reject(error);
            }
        };
        
        reader.onerror = reject;
        reader.readAsArrayBuffer(file);
    });
}

async function hashText(text) {
    try {
        const encoder = new TextEncoder();
        const data = encoder.encode(text);
        const hashBuffer = await crypto.subtle.digest('SHA-256', data);
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
        return hashHex; // Return hex string without 0x prefix for string storage
    } catch (error) {
        throw new Error('Failed to hash text: ' + error.message);
    }
}

function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
}

// ============ ERROR HANDLING ============
function getErrorMessage(error) {
    // Handle user rejection
    if (error.code === 4001) {
        return 'Transaction cancelled by user';
    }
    
    // Handle insufficient funds
    if (error.message && error.message.includes('insufficient funds')) {
        return 'Insufficient funds. Please add more tokens to your wallet.';
    }
    
    // Handle user rejection (alternative error codes)
    if (error.code === 'ACTION_REJECTED' || error.message?.includes('User denied')) {
        return 'Transaction cancelled by user';
    }
    
    // Handle spam filter
    if (error.message && error.message.includes('spam filter')) {
        return 'Transaction blocked. Please try again in a few moments or check your MetaMask settings.';
    }
    
    // Handle network errors
    if (error.message && (error.message.includes('network') || error.message.includes('Network'))) {
        return 'Network error. Please check your connection and try again.';
    }
    
    // Handle gas estimation errors
    if (error.message && error.message.includes('gas')) {
        return 'Gas estimation failed. The transaction may fail. Please check the contract and try again.';
    }
    
    // Handle contract errors
    if (error.message && error.message.includes('revert')) {
        return 'Transaction failed. The contract rejected the transaction. Please check your inputs.';
    }
    
    // Generic error - extract meaningful part
    const message = error.message || 'Transaction failed';
    
    // Remove technical details for user-friendly message
    if (message.includes('execution reverted')) {
        return 'Transaction failed. Please check your inputs and try again.';
    }
    
    // Return cleaned up message
    return message.length > 100 ? message.substring(0, 100) + '...' : message;
}

// ============ CO-AUTHOR MANAGEMENT ============
function setupCoAuthorInputs() {
    const container = document.getElementById('coAuthorsContainer');
    if (!container) return;
    
    // Add event listeners to existing inputs
    container.querySelectorAll('.co-author-input').forEach(input => {
        input.addEventListener('input', validateCoAuthorAddress);
    });
    
    // Show remove button if more than one input
    updateCoAuthorRemoveButtons();
}

function addCoAuthorInput() {
    const container = document.getElementById('coAuthorsContainer');
    const inputs = container.querySelectorAll('.co-author-input');
    
    if (inputs.length >= 5) {
        showToast('Maximum 5 co-authors allowed', 'error');
        return;
    }
    
    const inputGroup = document.createElement('div');
    inputGroup.className = 'co-author-input-group';
    inputGroup.innerHTML = `
        <input type="text" class="input co-author-input" placeholder="0x..." pattern="^0x[a-fA-F0-9]{40}$">
        <button type="button" class="btn btn-secondary btn-small remove-co-author">Remove</button>
    `;
    
    container.appendChild(inputGroup);
    
    // Add event listeners
    const input = inputGroup.querySelector('.co-author-input');
    const removeBtn = inputGroup.querySelector('.remove-co-author');
    
    input.addEventListener('input', validateCoAuthorAddress);
    removeBtn.addEventListener('click', () => {
        inputGroup.remove();
        updateCoAuthorRemoveButtons();
    });
    
    updateCoAuthorRemoveButtons();
}

function updateCoAuthorRemoveButtons() {
    const container = document.getElementById('coAuthorsContainer');
    const inputs = container.querySelectorAll('.co-author-input');
    const removeButtons = container.querySelectorAll('.remove-co-author');
    
    // Show remove button only if more than one input
    removeButtons.forEach(btn => {
        btn.style.display = inputs.length > 1 ? 'block' : 'none';
    });
}

function validateCoAuthorAddress(event) {
    const input = event.target;
    const address = input.value.trim();
    
    // Basic validation
    if (address && !/^0x[a-fA-F0-9]{40}$/.test(address)) {
        input.style.borderColor = 'var(--error)';
    } else {
        input.style.borderColor = 'var(--border)';
    }
}

function getCoAuthorsArray() {
    const inputs = document.querySelectorAll('.co-author-input');
    const coAuthors = [];
    
    inputs.forEach(input => {
        const address = input.value.trim();
        if (address && /^0x[a-fA-F0-9]{40}$/.test(address)) {
            // Check for duplicates
            if (!coAuthors.includes(address) && address.toLowerCase() !== userAccount?.toLowerCase()) {
                coAuthors.push(address);
            }
        }
    });
    
    return coAuthors;
}

// ============ CONTRACT INTERACTIONS ============
async function createWork() {
    // Debug logging
    console.log('=== DEBUG INFO ===');
    try {
        const chainId = await web3.eth.getChainId();
        console.log('Current chainId:', chainId);
        console.log('ChainId (hex):', '0x' + chainId.toString(16));
    } catch (error) {
        console.error('Error getting chainId:', error);
    }
    console.log('Contract address:', CONTRACT_ADDRESS);
    console.log('User account:', userAccount);
    console.log('Web3 instance:', web3 ? 'Initialized' : 'Not initialized');
    console.log('Contract instance:', contract ? 'Initialized' : 'Not initialized');
    console.log('==================');
    
    if (!userAccount) {
        showToast('Please connect your wallet first', 'error');
        return;
    }
    
    if (!contract) {
        showToast('Contract not initialized. Please check your connection.', 'error');
        return;
    }
    
    const title = document.getElementById('workTitle').value.trim();
    const workType = document.getElementById('workType').value;
    const workContent = document.getElementById('workContent').value.trim();
    const coAuthors = getCoAuthorsArray();
    
    if (!title) {
        showToast('Please enter a work title', 'error');
        return;
    }
    
    if (!workContent) {
        showToast('Please enter work content', 'error');
        return;
    }
    
    // Validate co-authors
    if (coAuthors.length > 5) {
        showToast('Maximum 5 co-authors allowed', 'error');
        return;
    }
    
    try {
        showLoading('Hashing content and creating work on blockchain...');
        
        // Hash the content
        const contentHash = await hashText(workContent);
        console.log('Content hash:', contentHash);
        
        console.log('Sending transaction...');
        console.log('From:', userAccount);
        console.log('Title:', title);
        console.log('Work Type:', workType);
        console.log('Content Hash:', contentHash);
        console.log('Co-Authors:', coAuthors);
        console.log('Gas:', 300000);
        
        const tx = await contract.methods.createWork(title, workType, contentHash, coAuthors).send({
            from: userAccount,
            gas: 300000
        });
        
        console.log('Transaction successful:', tx.transactionHash);
        
        hideLoading();
        
        // Get work ID from transaction receipt (parse events)
        const workCreatedEvent = tx.events.WorkCreated;
        const workId = workCreatedEvent.returnValues.workId;
        
        // Display success
        document.getElementById('createWorkResult').style.display = 'block';
        document.getElementById('createdWorkId').textContent = workId;
        const explorerUrl = await getBlockExplorerUrl();
        const txLink = `${explorerUrl}/tx/${tx.transactionHash}`;
        document.getElementById('createWorkTxLink').href = txLink;
        document.getElementById('createWorkTxLink').textContent = tx.transactionHash;
        
        showToast('Work created successfully!', 'success');
        
        // Reset form
        document.getElementById('workTitle').value = '';
        document.getElementById('workContent').value = '';
        document.getElementById('contentHashDisplay').style.display = 'none';
        document.getElementById('coAuthorsContainer').innerHTML = `
            <div class="co-author-input-group">
                <input type="text" class="input co-author-input" placeholder="0x..." pattern="^0x[a-fA-F0-9]{40}$">
                <button type="button" class="btn btn-secondary btn-small remove-co-author" style="display: none;">Remove</button>
            </div>
        `;
        setupCoAuthorInputs();
        
    } catch (error) {
        hideLoading();
        console.error('Error creating work:', error);
        const errorMessage = getErrorMessage(error);
        showToast(errorMessage, 'error');
    }
}

async function commitVersion() {
    if (!userAccount) {
        showToast('Please connect your wallet first', 'error');
        return;
    }
    
    if (!contract) {
        showToast('Contract not initialized. Please check your connection.', 'error');
        return;
    }
    
    const workId = document.getElementById('commitWorkId').value;
    const versionLabel = document.getElementById('versionLabel').value.trim();
    
    if (!workId || !currentFileHash || !versionLabel) {
        showToast('Please fill in all fields and upload a file', 'error');
        return;
    }
    
    try {
        showLoading('Committing version to blockchain...');
        
        const tx = await contract.methods.commitVersion(
            parseInt(workId),
            currentFileHash,
            versionLabel
        ).send({
            from: userAccount,
            gas: 300000
        });
        
        hideLoading();
        
        // Display success
        document.getElementById('commitResult').style.display = 'block';
        const explorerUrl = await getBlockExplorerUrl();
        const txLink = `${explorerUrl}/tx/${tx.transactionHash}`;
        document.getElementById('commitTxLink').href = txLink;
        document.getElementById('commitTxLink').textContent = tx.transactionHash;
        
        showToast('Version committed successfully!', 'success');
        
        // Reset form
        document.getElementById('commitWorkId').value = '';
        document.getElementById('versionLabel').value = '';
        document.getElementById('fileInput').value = '';
        document.getElementById('fileInfo').style.display = 'none';
        document.getElementById('commitVersionBtn').disabled = true;
        currentFile = null;
        currentFileHash = null;
        
    } catch (error) {
        hideLoading();
        console.error('Error committing version:', error);
        const errorMessage = getErrorMessage(error);
        showToast(errorMessage, 'error');
    }
}

async function verifyAuthorship() {
    console.log('=== PLAGIARISM DETECTION FUNCTION CALLED ===');
    
    if (!userAccount) {
        showToast('Please connect your wallet first', 'error');
        return;
    }
    
    if (!contract) {
        showToast('Contract not initialized. Please check your connection.', 'error');
        return;
    }
    
    const verifyContent = document.getElementById('verifyContent').value.trim();
    
    console.log('=== INPUT DEBUG ===');
    console.log('Pasted content:', verifyContent);
    console.log('Content length:', verifyContent.length);
    console.log('Content (with escape sequences):', JSON.stringify(verifyContent));
    
    if (!verifyContent) {
        showToast('Please paste content to check for plagiarism', 'error');
        return;
    }
    
    try {
        showLoading('Searching blockchain for matching content...');
        
        // Hash the text content (returns hex without 0x prefix)
        const textHashHex = await hashText(verifyContent);
        console.log('=== HASH GENERATION ===');
        console.log('Generated hash (hex, no 0x):', textHashHex);
        console.log('Generated hash length:', textHashHex.length);
        
        // Call the new plagiarism detection function
        const matches = await contract.methods.findAllWorksByContentHash(textHashHex).call();
        console.log('=== SEARCH RESULTS ===');
        console.log('Number of matches found:', matches.length);
        console.log('Matches:', matches);
        
        hideLoading();
        
        // Display result
        const resultDiv = document.getElementById('verifyResult');
        resultDiv.style.display = 'block';
        
        // Sort matches by timestamp (earliest first)
        const sortedMatches = matches
            .map(match => ({
                workId: match.workId.toString(),
                title: match.title,
                workType: match.workType,
                author: match.author,
                timestamp: parseInt(match.timestamp)
            }))
            .sort((a, b) => a.timestamp - b.timestamp);
        
        console.log('Sorted matches (by timestamp):', sortedMatches);
        
        if (sortedMatches.length === 0) {
            // No matches - original content
            document.getElementById('verifyOriginal').style.display = 'block';
            document.getElementById('verifyMatches').style.display = 'none';
            showToast('✅ Original content - not found on blockchain', 'success');
        } else {
            // Matches found - show plagiarism detection results
            document.getElementById('verifyOriginal').style.display = 'none';
            document.getElementById('verifyMatches').style.display = 'block';
            
            // Update match count
            document.getElementById('matchCount').textContent = sortedMatches.length;
            
            // Primary author (first submission)
            const primaryWork = sortedMatches[0];
            const primaryAuthorDetails = document.getElementById('primaryAuthorDetails');
            const explorerUrl = await getBlockExplorerUrl();
            const primaryTxLink = `${explorerUrl}/address/${CONTRACT_ADDRESS}#readContract`;
            
            primaryAuthorDetails.innerHTML = `
                <p><strong>Work ID:</strong> <span style="font-family: monospace; font-weight: bold; color: #065F46; font-size: 1.1rem;">#${primaryWork.workId}</span></p>
                <p><strong>Title:</strong> ${primaryWork.title}</p>
                <p><strong>Type:</strong> <span class="work-type-badge">${primaryWork.workType}</span></p>
                <p><strong>Author:</strong> 
                    <span style="font-family: monospace; font-size: 0.9rem;">${primaryWork.author}</span>
                    <button class="btn-copy" data-copy-text="${primaryWork.author}" title="Copy address">📋</button>
                </p>
                <p><strong>Submitted:</strong> ${new Date(primaryWork.timestamp * 1000).toLocaleString()}</p>
                <a href="${primaryTxLink}" target="_blank" class="tx-link">View on Sepolia Etherscan</a>
            `;
            
            // Duplicate submissions (if any)
            if (sortedMatches.length > 1) {
                const duplicatesCard = document.getElementById('duplicatesCard');
                duplicatesCard.style.display = 'block';
                
                const duplicatesList = document.getElementById('duplicatesList');
                duplicatesList.innerHTML = '';
                
                const primaryTimestamp = primaryWork.timestamp;
                
                sortedMatches.slice(1).forEach((duplicate, index) => {
                    const timeDiff = duplicate.timestamp - primaryTimestamp;
                    const timeDiffText = formatTimeDifference(timeDiff);
                    
                    const duplicateCard = document.createElement('div');
                    duplicateCard.className = 'duplicate-card';
                    
                    duplicateCard.innerHTML = `
                        <p><strong>Work ID:</strong> <span style="font-family: monospace; font-weight: bold; color: #92400E;">#${duplicate.workId}</span></p>
                        <p><strong>Title:</strong> ${duplicate.title}</p>
                        <p><strong>Author:</strong> 
                            <span style="font-family: monospace; font-size: 0.9rem;">${duplicate.author}</span>
                            <button class="btn-copy" data-copy-text="${duplicate.author}" title="Copy address">📋</button>
                        </p>
                        <p><strong>Submitted:</strong> ${new Date(duplicate.timestamp * 1000).toLocaleString()}</p>
                        <p style="color: #92400E; font-weight: 600; margin-top: 0.75rem;">⏱️ ${timeDiffText} after the original</p>
                        <a href="${explorerUrl}/address/${CONTRACT_ADDRESS}#readContract" target="_blank" class="tx-link">View on Sepolia Etherscan</a>
                    `;
                    
                    duplicatesList.appendChild(duplicateCard);
                });
            } else {
                document.getElementById('duplicatesCard').style.display = 'none';
            }
            
            showToast(`⚠️ Found ${sortedMatches.length} matching work(s)`, 'error');
        }
        
    } catch (error) {
        hideLoading();
        console.error('=== ERROR IN PLAGIARISM DETECTION ===');
        console.error('Error:', error);
        console.error('Error message:', error.message);
        console.error('Error stack:', error.stack);
        showToast('Error checking for plagiarism: ' + (error.message || 'Search failed'), 'error');
    }
}

/**
 * Format time difference in a human-readable way
 * @param {number} seconds - Time difference in seconds
 * @returns {string} Formatted time difference string
 */
function formatTimeDifference(seconds) {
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

async function loadUserWorks() {
    if (!userAccount || !contract) {
        return;
    }
    
    try {
        document.getElementById('worksLoading').style.display = 'block';
        document.getElementById('worksList').innerHTML = '';
        document.getElementById('noWorks').style.display = 'none';
        
        const workIds = await contract.methods.getUserWorks(userAccount).call();
        
        if (workIds.length === 0) {
            document.getElementById('worksLoading').style.display = 'none';
            document.getElementById('noWorks').style.display = 'block';
            return;
        }
        
        // Load details for each work
        const worksList = document.getElementById('worksList');
        
        for (const workId of workIds) {
            try {
                const workDetails = await contract.methods.getWorkDetails(workId).call();
                
                const workCard = document.createElement('div');
                workCard.className = 'work-card';
                workCard.onclick = () => showVersionHistory(workId);
                
                // Check if has co-authors
                let coAuthors = [];
                try {
                    coAuthors = await contract.methods.getCoAuthors(workId).call();
                } catch (error) {
                    console.error('Error loading co-authors:', error);
                }
                
                const hasCoAuthors = coAuthors.length > 0;
                const groupBadge = hasCoAuthors ? '<span class="group-work-badge">Group Work</span>' : '';
                
                workCard.innerHTML = `
                    <h3>${workDetails.title}${groupBadge}</h3>
                    <p class="work-meta"><strong>Work ID:</strong> <span style="font-family: monospace; font-weight: bold; color: var(--primary-blue);">#${workId}</span></p>
                    <span class="work-type-badge">${workDetails.workType}</span>
                    <p class="work-meta">Created: ${new Date(parseInt(workDetails.createdAt) * 1000).toLocaleDateString()}</p>
                    <p class="work-meta">Versions: ${workDetails.versionCount}</p>
                    ${hasCoAuthors ? `<p class="work-meta">Co-Authors: ${coAuthors.length}</p>` : ''}
                `;
                
                worksList.appendChild(workCard);
            } catch (error) {
                console.error(`Error loading work ${workId}:`, error);
            }
        }
        
        document.getElementById('worksLoading').style.display = 'none';
        
    } catch (error) {
        console.error('Error loading user works:', error);
        document.getElementById('worksLoading').style.display = 'none';
        showToast('Error loading works: ' + error.message, 'error');
    }
}

async function verifyWork() {
    console.log('=== VERIFY WORK FUNCTION CALLED ===');
    console.log('Button clicked! Function is executing...');
    
    if (!userAccount) {
        console.log('No user account - showing error');
        showToast('Please connect your wallet first', 'error');
        return;
    }
    
    if (!contract) {
        console.log('No contract - showing error');
        showToast('Contract not initialized. Please check your connection.', 'error');
        return;
    }
    
    const workIdInput = document.getElementById('verifyWorkIdInput');
    console.log('Work ID input element:', workIdInput);
    
    if (!workIdInput) {
        console.error('verifyWorkIdInput element not found!');
        showToast('Error: Work ID input field not found', 'error');
        return;
    }
    
    const workId = workIdInput.value.trim();
    console.log('Work ID value:', workId);
    
    if (!workId) {
        showToast('Please enter a work ID', 'error');
        return;
    }
    
    const workIdNum = parseInt(workId);
    console.log('Parsed Work ID:', workIdNum);
    
    if (isNaN(workIdNum) || workIdNum <= 0) {
        showToast('Please enter a valid work ID (positive number)', 'error');
        return;
    }
    
    try {
        console.log('Starting to fetch work details...');
        console.log('Contract instance:', contract ? 'Available' : 'NOT AVAILABLE');
        console.log('Contract address:', CONTRACT_ADDRESS);
        console.log('Current network chainId:', await web3.eth.getChainId());
        
        // First, test contract connectivity with a simple call
        console.log('Testing contract connectivity...');
        try {
            const totalWorks = await contract.methods.getTotalWorks().call();
            console.log('✅ Contract is accessible! Total works:', totalWorks);
        } catch (connectError) {
            console.error('❌ Contract connectivity test failed:', connectError);
            throw new Error('Cannot connect to contract. Please verify: 1) Contract address is correct, 2) You are on Sepolia network, 3) ABI matches deployed contract.');
        }
        
        // List available methods
        const availableMethods = Object.keys(contract.methods);
        console.log('Available contract methods:', availableMethods);
        console.log('Has getWorkDetails?', availableMethods.includes('getWorkDetails'));
        console.log('Has getCoAuthors?', availableMethods.includes('getCoAuthors'));
        
        // Verify contract method exists
        if (!contract || !contract.methods.getWorkDetails) {
            console.error('❌ getWorkDetails method not found in contract!');
            console.error('Available methods:', availableMethods);
            throw new Error('Contract method getWorkDetails not found. Please check ABI matches deployed contract.');
        }
        
        showLoading('Fetching work details from blockchain...');
        
        console.log('Calling contract.methods.getWorkDetails(', workIdNum, ')');
        console.log('Method signature:', contract.methods.getWorkDetails(workIdNum)._method.name);
        
        // Try the call with explicit error handling
        let workDetails;
        try {
            workDetails = await contract.methods.getWorkDetails(workIdNum).call();
            console.log('✅ Work details received:', workDetails);
        } catch (callError) {
            console.error('❌ Contract call failed:', callError);
            console.error('Error details:', {
                message: callError.message,
                code: callError.code,
                data: callError.data,
                stack: callError.stack
            });
            
            // Check if it's a connection error
            if (callError.message && (callError.message.includes('connection') || callError.message.includes('Could not establish'))) {
                throw new Error('Could not connect to blockchain. Please check your network connection and MetaMask.');
            }
            
            // Check if work doesn't exist (common revert reasons)
            const errorMsg = callError.message || '';
            if (errorMsg.includes('Work does not exist') || 
                errorMsg.includes('revert') || 
                errorMsg.includes('execution reverted') ||
                (callError.data && String(callError.data).includes('Work does not exist'))) {
                throw new Error('Work does not exist');
            }
            
            // Re-throw with more context
            throw new Error(`Contract call failed: ${callError.message || callError.toString()}`);
        }
        console.log('Work details structure:', {
            workId: workDetails.workId,
            author: workDetails.author,
            title: workDetails.title,
            workType: workDetails.workType,
            contentHash: workDetails.contentHash,
            createdAt: workDetails.createdAt,
            versionCount: workDetails.versionCount
        });
        
        console.log('Calling contract.methods.getCoAuthors(', workIdNum, ')');
        const coAuthors = await contract.methods.getCoAuthors(workIdNum).call();
        console.log('✅ Co-authors received:', coAuthors);
        console.log('Co-authors array length:', coAuthors ? coAuthors.length : 0);
        
        // Validate work exists (check if author is not zero address)
        if (!workDetails || !workDetails.author || workDetails.author === '0x0000000000000000000000000000000000000000') {
            console.error('Work does not exist - author is zero address');
            throw new Error('Work does not exist');
        }
        
        const explorerUrl = await getBlockExplorerUrl();
        console.log('Explorer URL:', explorerUrl);
        
        hideLoading();
        
        // Get all UI elements
        const resultDiv = document.getElementById('verifyWorkResult');
        const successDiv = document.getElementById('verifyWorkSuccess');
        const failureDiv = document.getElementById('verifyWorkFailure');
        
        console.log('UI Elements:', {
            resultDiv: resultDiv ? 'Found' : 'NOT FOUND',
            successDiv: successDiv ? 'Found' : 'NOT FOUND',
            failureDiv: failureDiv ? 'Found' : 'NOT FOUND'
        });
        
        if (!resultDiv || !successDiv || !failureDiv) {
            console.error('Missing UI elements!', { resultDiv, successDiv, failureDiv });
            showToast('Error: UI elements not found. Please refresh the page.', 'error');
            return;
        }
        
        // Show result container - force visibility with multiple methods
        resultDiv.style.display = 'block';
        resultDiv.style.visibility = 'visible';
        resultDiv.style.opacity = '1';
        resultDiv.style.height = 'auto';
        resultDiv.style.overflow = 'visible';
        resultDiv.removeAttribute('hidden');
        resultDiv.classList.remove('hidden');
        console.log('Result div displayed');
        console.log('Result div computed style:', {
            display: window.getComputedStyle(resultDiv).display,
            visibility: window.getComputedStyle(resultDiv).visibility,
            opacity: window.getComputedStyle(resultDiv).opacity,
            height: window.getComputedStyle(resultDiv).height
        });
        
        // Show success, hide failure
        successDiv.style.display = 'block';
        successDiv.style.visibility = 'visible';
        successDiv.style.opacity = '1';
        successDiv.removeAttribute('hidden');
        failureDiv.style.display = 'none';
        failureDiv.style.visibility = 'hidden';
        failureDiv.style.opacity = '0';
        console.log('Success div shown, failure div hidden');
        console.log('Success div computed style:', {
            display: window.getComputedStyle(successDiv).display,
            visibility: window.getComputedStyle(successDiv).visibility
        });
        
        // Force a reflow to ensure styles are applied
        resultDiv.offsetHeight;
        
        // Get all display elements
        const titleEl = document.getElementById('verifyWorkTitle');
        const typeEl = document.getElementById('verifyWorkType');
        const authorEl = document.getElementById('verifyWorkAuthor');
        const createdAtEl = document.getElementById('verifyWorkCreatedAt');
        const contentHashEl = document.getElementById('verifyWorkContentHash');
        const versionCountEl = document.getElementById('verifyWorkVersionCount');
        const coAuthorsList = document.getElementById('verifyWorkCoAuthorsList');
        const noCoAuthors = document.getElementById('verifyWorkNoCoAuthors');
        
        console.log('Display elements:', {
            titleEl: titleEl ? 'Found' : 'NOT FOUND',
            typeEl: typeEl ? 'Found' : 'NOT FOUND',
            authorEl: authorEl ? 'Found' : 'NOT FOUND',
            createdAtEl: createdAtEl ? 'Found' : 'NOT FOUND',
            contentHashEl: contentHashEl ? 'Found' : 'NOT FOUND',
            versionCountEl: versionCountEl ? 'Found' : 'NOT FOUND',
            coAuthorsList: coAuthorsList ? 'Found' : 'NOT FOUND',
            noCoAuthors: noCoAuthors ? 'Found' : 'NOT FOUND'
        });
        
        // Display work details - add Work ID at the top
        const workIdEl = document.getElementById('verifyWorkIdDisplay');
        const workIdCopyBtn = document.querySelector('[data-copy-target="verifyWorkIdDisplay"]');
        if (workIdEl) {
            workIdEl.textContent = `#${workIdNum}`;
            console.log('Work ID displayed:', workIdNum);
        }
        if (workIdCopyBtn) {
            workIdCopyBtn.setAttribute('data-copy-text', workIdNum.toString());
            console.log('Work ID copy button updated');
        }
        
        if (titleEl) {
            titleEl.textContent = workDetails.title || 'N/A';
            console.log('Title set to:', workDetails.title);
        } else {
            console.error('Title element not found!');
        }
        
        if (typeEl) {
            typeEl.textContent = workDetails.workType || 'N/A';
            console.log('Type set to:', workDetails.workType);
        } else {
            console.error('Type element not found!');
        }
        
        if (authorEl) {
            authorEl.textContent = workDetails.author || 'N/A';
            console.log('Author set to:', workDetails.author);
        } else {
            console.error('Author element not found!');
        }
        
        // Display creation timestamp
        if (createdAtEl && workDetails.createdAt) {
            const createdAt = new Date(parseInt(workDetails.createdAt) * 1000);
            createdAtEl.textContent = createdAt.toLocaleString();
            console.log('Created at set to:', createdAt.toLocaleString());
        }
        
        // Display content hash
        if (contentHashEl) {
            contentHashEl.textContent = workDetails.contentHash || 'N/A';
            console.log('Content hash set to:', workDetails.contentHash);
        }
        
        // Display version count
        if (versionCountEl) {
            versionCountEl.textContent = workDetails.versionCount || '0';
            console.log('Version count set to:', workDetails.versionCount);
        }
        
        // Display co-authors
        if (coAuthors && Array.isArray(coAuthors) && coAuthors.length > 0) {
            console.log('Displaying', coAuthors.length, 'co-authors');
            if (noCoAuthors) noCoAuthors.style.display = 'none';
            if (coAuthorsList) {
                coAuthorsList.innerHTML = '';
                coAuthors.forEach((address, index) => {
                    console.log(`Adding co-author ${index + 1}:`, address);
                    const li = document.createElement('li');
                    li.style.marginBottom = '0.5rem';
                    li.style.display = 'flex';
                    li.style.alignItems = 'center';
                    li.style.gap = '0.5rem';
                    li.innerHTML = `
                        <span style="font-family: monospace; font-size: 0.875rem;">${address}</span>
                        <button class="btn-copy" data-copy-text="${address}" title="Copy address">📋</button>
                    `;
                    coAuthorsList.appendChild(li);
                });
            }
        } else {
            console.log('No co-authors found');
            if (noCoAuthors) noCoAuthors.style.display = 'block';
            if (coAuthorsList) coAuthorsList.innerHTML = '';
        }
        
        // Create transaction link
        const txLink = `${explorerUrl}/address/${CONTRACT_ADDRESS}#readContract`;
        const txLinkEl = document.getElementById('verifyWorkTxLink');
        if (txLinkEl) {
            txLinkEl.href = txLink;
            txLinkEl.textContent = 'View Contract on Etherscan';
            console.log('Transaction link set');
        }
        
        console.log('=== VERIFY WORK SUCCESS - ALL DATA DISPLAYED ===');
        showToast('Work details loaded successfully!', 'success');
        
        // Scroll to result
        resultDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        
    } catch (error) {
        hideLoading();
        console.error('=== VERIFY WORK ERROR ===');
        console.error('Full error object:', error);
        console.error('Error message:', error.message);
        console.error('Error code:', error.code);
        console.error('Error data:', error.data);
        console.error('Error stack:', error.stack);
        
        const resultDiv = document.getElementById('verifyWorkResult');
        const successDiv = document.getElementById('verifyWorkSuccess');
        const failureDiv = document.getElementById('verifyWorkFailure');
        
        // Always show result div on error
        if (resultDiv) {
            resultDiv.style.display = 'block';
            console.log('Result div displayed for error');
        }
        
        // Check if work doesn't exist
        const errorMsg = error.message || error.toString() || '';
        const errorStr = errorMsg.toLowerCase();
        const isWorkNotFound = errorStr.includes('work does not exist') || 
                               errorStr.includes('revert') ||
                               errorStr.includes('execution reverted') ||
                               (error.data && String(error.data).toLowerCase().includes('work does not exist'));
        
        console.log('Is work not found?', isWorkNotFound);
        console.log('Error message check:', errorMsg);
        
        if (isWorkNotFound) {
            if (successDiv) successDiv.style.display = 'none';
            if (failureDiv) {
                failureDiv.style.display = 'block';
                console.log('Failure div displayed');
            }
            showToast('Work not found. Please check the Work ID.', 'error');
        } else {
            if (successDiv) successDiv.style.display = 'none';
            if (failureDiv) {
                failureDiv.style.display = 'block';
                console.log('Failure div displayed for general error');
            }
            const displayMsg = errorMsg.length > 100 ? errorMsg.substring(0, 100) + '...' : errorMsg;
            showToast('Error verifying work: ' + displayMsg, 'error');
        }
        
        // Scroll to result
        if (resultDiv) {
            resultDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    }
}

async function showVersionHistory(workId) {
    try {
        showLoading('Loading version history...');
        
        const workDetails = await contract.methods.getWorkDetails(workId).call();
        const versions = await contract.methods.getVersionHistory(workId).call();
        
        hideLoading();
        
        // Get co-authors
        const coAuthors = await contract.methods.getCoAuthors(workId).call();
        
        // Display work details
        const workDetailsCard = document.getElementById('workDetails');
        let coAuthorsHtml = '';
        if (coAuthors.length > 0) {
            coAuthorsHtml = '<p><strong>Co-Authors:</strong></p><ul style="list-style: none; padding-left: 0;">';
            coAuthors.forEach(addr => {
                const shortAddr = `${addr.substring(0, 6)}...${addr.substring(38)}`;
                coAuthorsHtml += `<li style="font-family: monospace; font-size: 0.875rem; padding: 0.25rem 0;">${shortAddr}</li>`;
            });
            coAuthorsHtml += '</ul>';
        }
        
        workDetailsCard.innerHTML = `
            <h3>${workDetails.title}${coAuthors.length > 0 ? ' <span class="group-work-badge">Group Work</span>' : ''}</h3>
            <p><strong>Work ID:</strong> <span style="font-family: monospace; font-weight: bold; color: var(--primary);">#${workId}</span></p>
            <p><strong>Primary Author:</strong> ${workDetails.author.substring(0, 6)}...${workDetails.author.substring(38)}</p>
            ${coAuthorsHtml}
            <p><strong>Type:</strong> ${workDetails.workType}</p>
            <p><strong>Content Hash:</strong> <code style="word-break: break-all; font-size: 0.875rem;">${workDetails.contentHash || 'N/A'}</code></p>
            <p><strong>Created:</strong> ${new Date(parseInt(workDetails.createdAt) * 1000).toLocaleString()}</p>
            <p><strong>Total Versions:</strong> ${workDetails.versionCount}</p>
        `;
        
        // Display version timeline
        const timeline = document.getElementById('versionTimeline');
        timeline.innerHTML = '';
        
        if (versions.length === 0) {
            timeline.innerHTML = '<p class="empty-state">No versions committed yet.</p>';
        } else {
            versions.reverse().forEach((version, index) => {
                const versionItem = document.createElement('div');
                versionItem.className = 'version-item';
                
                const date = new Date(parseInt(version.timestamp) * 1000);
                const shortHash = `${version.contentHash.substring(0, 10)}...${version.contentHash.substring(58)}`;
                
                versionItem.innerHTML = `
                    <div class="version-content">
                        <div class="version-label">${version.versionLabel}</div>
                        <div class="version-meta">${date.toLocaleString()}</div>
                        <div class="version-hash">Hash: ${shortHash}</div>
                    </div>
                `;
                
                timeline.appendChild(versionItem);
            });
        }
        
        showSection('versionHistorySection');
        
    } catch (error) {
        hideLoading();
        console.error('Error loading version history:', error);
        showToast('Error loading version history: ' + error.message, 'error');
    }
}
