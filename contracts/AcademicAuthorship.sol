// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

/**
 * @title AcademicAuthorship
 * @dev A Git-like version control system on blockchain for academic work
 * @notice Allows students to timestamp their academic work to prove original authorship
 */
contract AcademicAuthorship {
    
    // ============ STRUCTS ============
    
    /**
     * @dev Represents a single version/commit of an academic work
     */
    struct WorkVersion {
        address author;              // Address of the author
        bytes32 contentHash;         // SHA-256 hash of the document content
        uint256 timestamp;           // Block timestamp when version was committed
        string versionLabel;         // Human-readable label (e.g., "Draft 1", "Final")
        bytes32 previousVersionHash; // Hash of previous version (Git-like linking)
        string workType;             // Type: "thesis", "dissertation", "paper", "patent"
        string title;                // Title of the work
    }
    
    /**
     * @dev Represents a complete academic work with metadata
     */
    struct Work {
        uint256 workId;              // Unique identifier for the work
        address author;               // Address of the author
        string title;                 // Title of the work
        string workType;              // Type of academic work
        string contentHash;          // SHA-256 hash of the document content
        uint256 createdAt;            // Timestamp when work was created
        uint256 versionCount;         // Number of versions committed
    }
    
    /**
     * @dev Represents a work match found by content hash (for plagiarism detection)
     */
    struct WorkMatch {
        uint256 workId;
        string title;
        string workType;
        address author;
        uint256 timestamp;
    }
    
    // ============ STATE VARIABLES ============
    
    uint256 private nextWorkId = 1;   // Counter for generating unique work IDs
    
    // Mapping from workId to Work struct
    mapping(uint256 => Work) public works;
    
    // Mapping from workId to array of WorkVersion structs
    mapping(uint256 => WorkVersion[]) public versionHistory;
    
    // Mapping from user address to array of their work IDs
    mapping(address => uint256[]) public userWorks;
    
    // Mapping from workId+contentHash to version index (for quick lookup)
    mapping(bytes32 => uint256) private versionIndex;
    
    // Mapping from workId to array of co-author addresses
    mapping(uint256 => address[]) public coAuthors;
    
    // ============ EVENTS ============
    
    /**
     * @dev Emitted when a new work is created
     */
    event WorkCreated(
        uint256 indexed workId,
        address indexed author,
        string title
    );
    
    /**
     * @dev Emitted when a new version is committed
     */
    event VersionCommitted(
        uint256 indexed workId,
        bytes32 indexed contentHash,
        uint256 timestamp,
        string versionLabel
    );
    
    /**
     * @dev Emitted when a co-author is added to a work
     */
    event CoAuthorAdded(
        uint256 indexed workId,
        address indexed coAuthor,
        uint256 timestamp
    );
    
    /**
     * @dev Emitted when a co-author is removed from a work
     */
    event CoAuthorRemoved(
        uint256 indexed workId,
        address indexed coAuthor,
        uint256 timestamp
    );
    
    // ============ MODIFIERS ============
    
    /**
     * @dev Ensures the caller is the author of the work
     */
    modifier onlyAuthor(uint256 _workId) {
        require(works[_workId].author != address(0), "Work does not exist");
        require(works[_workId].author == msg.sender, "Only author can commit versions");
        _;
    }
    
    /**
     * @dev Validates that work exists
     */
    modifier workExists(uint256 _workId) {
        require(works[_workId].author != address(0), "Work does not exist");
        _;
    }
    
    // ============ FUNCTIONS ============
    
    /**
     * @dev Creates a new academic work
     * @param _title Title of the academic work
     * @param _workType Type of work (thesis, dissertation, paper, patent, etc.)
     * @param _contentHash SHA-256 hash of the document content
     * @param _coAuthors Array of co-author addresses (max 5)
     * @return workId The unique identifier for the created work
     */
    function createWork(
        string memory _title, 
        string memory _workType,
        string memory _contentHash,
        address[] memory _coAuthors
    ) 
        public 
        returns (uint256 workId) 
    {
        // Input validation
        require(bytes(_title).length > 0, "Title cannot be empty");
        require(bytes(_workType).length > 0, "Work type cannot be empty");
        require(bytes(_contentHash).length > 0, "Content hash cannot be empty");
        require(_coAuthors.length <= 5, "Maximum 5 co-authors allowed");
        
        workId = nextWorkId;
        nextWorkId++;
        
        // Create new Work struct
        works[workId] = Work({
            workId: workId,
            author: msg.sender,
            title: _title,
            workType: _workType,
            contentHash: _contentHash,
            createdAt: block.timestamp,
            versionCount: 0
        });
        
        // Add work ID to user's works array
        userWorks[msg.sender].push(workId);
        
        // Add co-authors (validate and add unique addresses)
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
        
        // Emit event
        emit WorkCreated(workId, msg.sender, _title);
        
        return workId;
    }
    
    /**
     * @dev Commits a new version of an academic work
     * @param _workId The ID of the work to commit a version for
     * @param _contentHash SHA-256 hash of the document content
     * @param _versionLabel Human-readable label for this version
     */
    function commitVersion(
        uint256 _workId,
        bytes32 _contentHash,
        string memory _versionLabel
    ) 
        public 
        onlyAuthor(_workId)
    {
        // Input validation
        require(_contentHash != bytes32(0), "Content hash cannot be zero");
        require(bytes(_versionLabel).length > 0, "Version label cannot be empty");
        
        Work storage work = works[_workId];
        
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
            previousVersionHash: previousHash,
            workType: work.workType,
            title: work.title
        });
        
        // Add to version history
        versionHistory[_workId].push(newVersion);
        
        // Increment version count
        work.versionCount++;
        
        // Store version index for quick lookup
        bytes32 lookupKey = keccak256(abi.encodePacked(_workId, _contentHash));
        versionIndex[lookupKey] = work.versionCount - 1;
        
        // Emit event
        emit VersionCommitted(_workId, _contentHash, block.timestamp, _versionLabel);
    }
    
    /**
     * @dev Retrieves the complete version history for a work
     * @param _workId The ID of the work
     * @return versions Array of all WorkVersion structs
     */
    function getVersionHistory(uint256 _workId) 
        public 
        view 
        workExists(_workId)
        returns (WorkVersion[] memory versions)
    {
        return versionHistory[_workId];
    }
    
    /**
     * @dev Verifies if a content hash exists in a work's version history
     * @param _workId The ID of the work to check
     * @param _contentHash The content hash to verify
     * @return exists True if hash exists in version history
     * @return timestamp Timestamp of first occurrence (0 if not found)
     * @return author Author address (address(0) if not found)
     */
    function verifyAuthorship(
        uint256 _workId,
        bytes32 _contentHash
    ) 
        public 
        view 
        workExists(_workId)
        returns (
            bool exists,
            uint256 timestamp,
            address author
        )
    {
        WorkVersion[] memory versions = versionHistory[_workId];
        
        // Search through version history
        for (uint256 i = 0; i < versions.length; i++) {
            if (versions[i].contentHash == _contentHash) {
                return (true, versions[i].timestamp, versions[i].author);
            }
        }
        
        // Hash not found
        return (false, 0, address(0));
    }
    
    /**
     * @dev Gets detailed information about a work
     * @param _workId The ID of the work
     * @return work The Work struct containing all metadata
     */
    function getWorkDetails(uint256 _workId) 
        public 
        view 
        workExists(_workId)
        returns (Work memory work)
    {
        return works[_workId];
    }
    
    /**
     * @dev Gets all work IDs created by a user
     * @param _user The address of the user
     * @return workIds Array of work IDs
     */
    function getUserWorks(address _user) 
        public 
        view 
        returns (uint256[] memory workIds)
    {
        return userWorks[_user];
    }
    
    /**
     * @dev Gets the total number of works created
     * @return total Total number of works
     */
    function getTotalWorks() public view returns (uint256 total) {
        return nextWorkId - 1;
    }
    
    /**
     * @dev Gets the latest version of a work
     * @param _workId The ID of the work
     * @return version The latest WorkVersion struct
     */
    function getLatestVersion(uint256 _workId) 
        public 
        view 
        workExists(_workId)
        returns (WorkVersion memory version)
    {
        require(works[_workId].versionCount > 0, "No versions committed yet");
        WorkVersion[] memory versions = versionHistory[_workId];
        return versions[versions.length - 1];
    }
    
    /**
     * @dev Adds a co-author to an existing work
     * @param _workId The ID of the work
     * @param _coAuthor The address of the co-author to add
     */
    function addCoAuthor(uint256 _workId, address _coAuthor) 
        public 
        onlyAuthor(_workId)
    {
        require(_coAuthor != address(0), "Invalid co-author address");
        require(_coAuthor != msg.sender, "Cannot add yourself as co-author");
        require(coAuthors[_workId].length < 5, "Maximum 5 co-authors allowed");
        
        // Check if already a co-author
        for (uint256 i = 0; i < coAuthors[_workId].length; i++) {
            require(coAuthors[_workId][i] != _coAuthor, "Co-author already exists");
        }
        
        coAuthors[_workId].push(_coAuthor);
        emit CoAuthorAdded(_workId, _coAuthor, block.timestamp);
    }
    
    /**
     * @dev Removes a co-author from a work
     * @param _workId The ID of the work
     * @param _coAuthor The address of the co-author to remove
     */
    function removeCoAuthor(uint256 _workId, address _coAuthor) 
        public 
        onlyAuthor(_workId)
    {
        require(_coAuthor != address(0), "Invalid co-author address");
        
        address[] storage authors = coAuthors[_workId];
        bool found = false;
        
        // Find and remove the co-author
        for (uint256 i = 0; i < authors.length; i++) {
            if (authors[i] == _coAuthor) {
                // Move last element to current position and pop
                authors[i] = authors[authors.length - 1];
                authors.pop();
                found = true;
                break;
            }
        }
        
        require(found, "Co-author not found");
        emit CoAuthorRemoved(_workId, _coAuthor, block.timestamp);
    }
    
    /**
     * @dev Gets all co-authors for a work
     * @param _workId The ID of the work
     * @return authors Array of co-author addresses
     */
    function getCoAuthors(uint256 _workId) 
        public 
        view 
        workExists(_workId)
        returns (address[] memory authors)
    {
        return coAuthors[_workId];
    }
    
    /**
     * @dev Finds all works that match a given content hash (for plagiarism detection)
     * @param _contentHash The content hash to search for (string format, no 0x prefix)
     * @return matches Array of WorkMatch structs containing matching works
     */
    function findAllWorksByContentHash(string memory _contentHash) 
        public 
        view 
        returns (WorkMatch[] memory matches)
    {
        // Count matches first
        uint256 matchCount = 0;
        uint256 totalWorks = nextWorkId - 1;
        
        for (uint256 i = 1; i <= totalWorks; i++) {
            if (keccak256(bytes(works[i].contentHash)) == keccak256(bytes(_contentHash))) {
                matchCount++;
            }
        }
        
        // Create array of matches
        matches = new WorkMatch[](matchCount);
        uint256 currentIndex = 0;
        
        for (uint256 i = 1; i <= totalWorks; i++) {
            if (keccak256(bytes(works[i].contentHash)) == keccak256(bytes(_contentHash))) {
                matches[currentIndex] = WorkMatch({
                    workId: works[i].workId,
                    title: works[i].title,
                    workType: works[i].workType,
                    author: works[i].author,
                    timestamp: works[i].createdAt
                });
                currentIndex++;
            }
        }
        
        return matches;
    }
}

