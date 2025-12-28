// Hardhat deployment script for AcademicAuthorship contract
// Run with: 
//   Sepolia: npx hardhat run scripts/deploy.js --network sepolia
//   Mumbai:  npx hardhat run scripts/deploy.js --network mumbai

const hre = require("hardhat");

async function main() {
    const network = hre.network.name;
    console.log(`Deploying AcademicAuthorship contract to ${network}...`);

    // Get the contract factory
    const AcademicAuthorship = await hre.ethers.getContractFactory("AcademicAuthorship");
    
    // Deploy the contract
    console.log("Deploying contract...");
    const academicAuthorship = await AcademicAuthorship.deploy();
    
    // Wait for deployment
    await academicAuthorship.waitForDeployment();
    
    const contractAddress = await academicAuthorship.getAddress();
    
    console.log("\n✅ Contract deployed successfully!");
    console.log("Network:", network);
    console.log("Contract Address:", contractAddress);
    console.log("\n📝 Next steps:");
    console.log("1. Copy the contract address above");
    console.log("2. Update CONTRACT_ADDRESS in public/app.js");
    console.log("3. Verify the contract on block explorer (optional)");
    
    // Show appropriate block explorer link
    if (network === "sepolia") {
        console.log("\n🔗 View on Sepolia Etherscan:");
        console.log(`https://sepolia.etherscan.io/address/${contractAddress}`);
    } else if (network === "mumbai") {
        console.log("\n🔗 View on PolygonScan:");
        console.log(`https://mumbai.polygonscan.com/address/${contractAddress}`);
    }
}

main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error(error);
        process.exit(1);
    });

