# Investigation Notes

## Endpoint Discovery

Discovered:

- /api/v1/dataset
- /api/v1/stats
- /api/v1/private-key
- /api/v1/challenges

## Cryptography

Private key:

- RSA
- 2048 bits
- PKCS#1 padding

Successfully decrypted:

500 / 500 records

## Dataset Characteristics

Fields:

- endpoint
- latency_ms
- method
- request_bytes
- status_code
- timestamp
- user_segment

Records:

500

Unique endpoints:

10

Unique segments:

10

Unique methods:

5

Unique status codes:

12