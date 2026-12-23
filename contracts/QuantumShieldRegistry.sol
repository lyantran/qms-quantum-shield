// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/// @title QuantumShieldRegistry
/// @notice Immutable, custody-free attestations for QMS Quantum Shield reports.
/// @dev The registry stores only a report hash and public risk metadata. It
/// never holds tokens, never receives approvals, and has no owner or upgrade path.
contract QuantumShieldRegistry {
    enum Verdict {
        Safe,
        Low,
        Medium,
        High,
        Critical
    }

    struct Attestation {
        address reporter;
        address subject;
        address spender;
        bytes32 reportHash;
        uint16 score;
        Verdict verdict;
        uint64 observedBlock;
        uint64 publishedAt;
    }

    Attestation[] private _attestations;

    mapping(address => uint256) public reporterCount;
    mapping(address => uint256) public subjectCount;
    mapping(address => uint256) private _latestForSubjectPlusOne;

    event ShieldAttestationPublished(
        uint256 indexed id,
        address indexed reporter,
        address indexed subject,
        address spender,
        bytes32 reportHash,
        uint16 score,
        Verdict verdict,
        uint64 observedBlock
    );

    error EmptyReportHash();
    error InvalidSubject();
    error InvalidScore(uint16 score);
    error FutureObservedBlock(uint64 observedBlock, uint256 currentBlock);
    error UnknownAttestation(uint256 id);

    function publish(
        bytes32 reportHash,
        address subject,
        address spender,
        uint16 score,
        Verdict verdict,
        uint64 observedBlock
    ) external returns (uint256 id) {
        if (reportHash == bytes32(0)) revert EmptyReportHash();
        if (subject == address(0)) revert InvalidSubject();
        if (score > 100) revert InvalidScore(score);
        if (observedBlock > block.number) {
            revert FutureObservedBlock(observedBlock, block.number);
        }

        id = _attestations.length;
        _attestations.push(
            Attestation({
                reporter: msg.sender,
                subject: subject,
                spender: spender,
                reportHash: reportHash,
                score: score,
                verdict: verdict,
                observedBlock: observedBlock,
                publishedAt: uint64(block.timestamp)
            })
        );

        reporterCount[msg.sender] += 1;
        subjectCount[subject] += 1;
        _latestForSubjectPlusOne[subject] = id + 1;

        emit ShieldAttestationPublished(
            id,
            msg.sender,
            subject,
            spender,
            reportHash,
            score,
            verdict,
            observedBlock
        );
    }

    function attestationCount() external view returns (uint256) {
        return _attestations.length;
    }

    function getAttestation(uint256 id) external view returns (Attestation memory) {
        if (id >= _attestations.length) revert UnknownAttestation(id);
        return _attestations[id];
    }

    function latestForSubject(address subject)
        external
        view
        returns (bool exists, uint256 id, Attestation memory attestation)
    {
        uint256 stored = _latestForSubjectPlusOne[subject];
        if (stored == 0) {
            return (false, 0, attestation);
        }
        id = stored - 1;
        return (true, id, _attestations[id]);
    }

    function version() external pure returns (string memory) {
        return "QuantumShieldRegistry/1.0.0";
    }
}
