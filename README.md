# Security Engineering Assessment

## Overview

This repository contains my solution and investigation notes for the Security Engineering Assessment.

The assessment involved:

* Discovering undocumented API endpoints
* Downloading and validating encrypted datasets
* Investigating cryptographic implementations
* Decrypting records using an exposed RSA key
* Performing dataset analysis
* Solving a large-scale algorithm challenge (50,000 records and 10,000 queries)

---

## Project Structure

```text
.
├── src/
│   ├── layers/
│   ├── utils/
│   └── config/
│
├── data/
│   ├── encrypted/
│   ├── decrypted/
│   └── jumbo/
│
├── challenges/
│   ├── algorithm/
│   └── design/
│
├── docs/
│
├── README.md
├── ARCHITECTURE.md
└── package.json
```

---

## Assessment Walkthrough

### Layer 1 – Dataset Validation

The first task was to retrieve the encrypted dataset and determine the correct integrity hash.

What I did:

* Explored available endpoints
* Downloaded all dataset batches
* Combined the encrypted records
* Tested multiple hashing approaches
* Verified the correct result through the submission endpoint

Result:

```text
5ccbf23ea22d0b06c42eed993c422c71d945357928b5cc57b9773dc8d98d61e0
```

---

### Layer 2 – Dataset Decryption

The encrypted records were RSA encrypted.

Investigation steps:

* Enumerated additional API endpoints
* Located an exposed RSA private key endpoint
* Retrieved the private key
* Tested RSA padding schemes
* Identified PKCS#1 v1.5 as the correct mode
* Decrypted all 500 records
* Generated and validated the plaintext hash

Result:

```text
5c325284785d8e4b5e4349c014ce45276d21d6fb0ef5d4caaccfe6910ef91cd8
```

---

### Layer 3 – Hidden Message Investigation

I spent time exploring whether the decrypted dataset contained an additional encoded message.

Areas explored:

* Character frequency analysis
* Endpoint and segment streams
* Grid transposition techniques
* Timestamp ordering
* Pattern extraction
* Symbol mapping

Several interesting patterns appeared, but no conclusive hidden message was identified during the assessment window.

---

### Layer 4 – Dataset Analysis

Performed exploratory analysis on the decrypted records.

Examples:

* Endpoint distribution
* Status code distribution
* User segment breakdown
* Request method frequency
* Dataset characteristics

This layer was successfully completed.

---

## Algorithm Challenge

### Problem

Process:

* 50,000 records
* 10,000 queries

Supported operations:

* exists
* count
* range_count

A naive scan-per-query solution would be too slow.

### Approach

I built indexed data structures during preprocessing:

* Hash-based lookup tables for exists queries
* Aggregation maps for count queries
* Sorted numeric indexes for range queries

This reduced query execution from repeated full scans to constant or logarithmic time lookups.

Complexities:

| Operation   | Complexity |
| ----------- | ---------- |
| exists      | O(1)       |
| count       | O(1)       |
| range_count | O(log N)   |

### Final Result

```text
9d736e3c6f9f3215ff78b66ce7f6379a81e51171a35c208f60100d945ef9c238
```

Successfully validated through the assessment API.

---

## Key Takeaways

This assessment was a good mix of:

* API exploration
* Cryptography
* Reverse engineering
* Data analysis
* Algorithm design

The most interesting part was identifying the RSA implementation details and building an efficient solution for the large query-processing challenge.

---

## Notes

Sensitive assessment credentials and private keys are intentionally excluded from this repository.
