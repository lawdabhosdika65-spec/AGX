# Technical Documentation

## Architecture Deep Dive

### Zero-Knowledge Proof Implementation

#### Circuit Design (Simulated)

The application simulates a Circom-based range proof circuit:

```circom
template IncomeCheck() {
    // Private Input: Known only to the user
    signal input userIncome; 
    
    // Public Input: Known to the verifier
    signal input threshold; 
    
    // Output: 1 if True, 0 if False
    signal output isEligible;

    // Constraint checking
    component lessThan = LessThan(64); 
    lessThan.in[0] <== userIncome;
    lessThan.in[1] <== threshold;
    
    isEligible <== lessThan.out;
}
```

#### Proof Generation Flow

```javascript
// 1. Prepare inputs
const inputs = {
    userIncome: 45000,      // Private
    threshold: 50000        // Public
};

// 2. Generate witness
const witness = await circuit.calculateWitness(inputs);

// 3. Generate proof
const proof = await groth16.prove(provingKey, witness);

// 4. Export for verification
const proofData = {
    proof: proof,
    publicSignals: [threshold]
};
```

#### Verification Process

```javascript
// Verifier receives only:
// 1. The proof (cryptographic data)
// 2. Public inputs (threshold)
// NOT the private input (actual income)

const isValid = await groth16.verify(
    verificationKey,
    publicSignals,
    proof
);
```

### Polygon ID Integration

#### Identity Creation

```javascript
const createIdentity = async () => {
    // Generate key pair
    const keyPair = await generateKeyPair();
    
    // Create DID
    const did = `did:polygonid:polygon:mumbai:${address}`;
    
    // Store locally
    await secureStorage.save({
        did,
        privateKey: keyPair.private,
        publicKey: keyPair.public
    });
    
    return did;
};
```

#### Credential Schema

```json
{
  "@context": [
    "https://www.w3.org/2018/credentials/v1",
    "https://schema.iden3.io/core/jsonld/iden3proofs.jsonld"
  ],
  "type": ["VerifiableCredential", "IncomeCredential"],
  "issuer": "did:polygonid:polygon:mumbai:2qH...",
  "issuanceDate": "2024-01-01T00:00:00Z",
  "credentialSubject": {
    "id": "did:polygonid:polygon:mumbai:2qJ...",
    "income": 45000,
    "currency": "USD",
    "verifiedDate": "2024-01-01"
  },
  "proof": {
    "type": "BJJSignature2021",
    "issuerData": {...},
    "coreClaim": "..."
  }
}
```

### AI Consent Sentinel

#### Analysis Pipeline

```javascript
const analyzeConsent = async (request, userPrefs) => {
    // 1. Fetch privacy policy
    const policy = await fetchPolicy(request.serviceUrl);
    
    // 2. Extract key clauses
    const clauses = await extractClauses(policy);
    
    // 3. AI analysis
    const analysis = await claudeAPI.analyze({
        request: request,
        policy: clauses,
        preferences: userPrefs
    });
    
    // 4. Calculate trust score
    const trustScore = calculateTrustScore(analysis);
    
    return {
        trustScore,
        riskLevel: getRiskLevel(trustScore),
        concerns: analysis.concerns,
        recommendations: analysis.recommendations
    };
};
```

#### Trust Score Calculation

```javascript
const calculateTrustScore = (analysis) => {
    let score = 100;
    
    // Deduct for issues
    score -= analysis.dataOverCollection * 15;
    score -= analysis.unclearTerms * 10;
    score -= analysis.longRetention * 20;
    score -= analysis.thirdPartySharing * 25;
    score -= analysis.noTransparency * 30;
    
    // Bonus for good practices
    score += analysis.clearPolicies * 5;
    score += analysis.shortRetention * 10;
    score += analysis.dataDeletion * 10;
    
    return Math.max(0, Math.min(100, score));
};
```

### Data Flow

#### Verification Request Flow

```
1. Service Provider Creates Request
   ↓
2. Request Published (QR Code/Deep Link)
   ↓
3. User Scans Request
   ↓
4. AI Sentinel Analyzes Request
   ↓
5. User Reviews Analysis
   ↓
6. User Approves
   ↓
7. ZK Proof Generated
   ↓
8. Proof Sent to Verifier
   ↓
9. Verifier Validates Proof
   ↓
10. Result Returned to User
```

#### State Management

```javascript
const [state, setState] = useState({
    // User state
    identity: null,
    credentials: [],
    
    // Verification state
    activeRequest: null,
    proofGenerating: false,
    aiAnalysis: null,
    
    // UI state
    currentView: 'home',
    notifications: []
});
```

### Security Considerations

#### Threat Model

1. **Man-in-the-Middle Attacks**
   - Mitigation: End-to-end encryption
   - Verification: Certificate pinning

2. **Replay Attacks**
   - Mitigation: Nonce in proofs
   - Verification: Timestamp validation

3. **Credential Theft**
   - Mitigation: Local encryption
   - Verification: Biometric unlock (future)

4. **Phishing**
   - Mitigation: AI policy analysis
   - Verification: Domain verification

#### Encryption

```javascript
// Credential encryption
const encryptCredential = async (credential, password) => {
    const key = await deriveKey(password);
    const encrypted = await crypto.subtle.encrypt(
        { name: 'AES-GCM', iv: iv },
        key,
        JSON.stringify(credential)
    );
    return encrypted;
};
```

### Performance Optimization

#### Proof Generation

- **Circuit Optimization**: Reduce constraints
- **Parallel Processing**: Use Web Workers
- **Caching**: Store computed witnesses

```javascript
// Web Worker for proof generation
const worker = new Worker('proof-worker.js');
worker.postMessage({ type: 'generate', inputs });
worker.onmessage = (e) => {
    const proof = e.data.proof;
    // Handle proof
};
```

#### AI Analysis

- **Response Caching**: Store analysis results
- **Batching**: Analyze multiple requests together
- **Streaming**: Use streaming API responses

### API Integration

#### Anthropic Claude API

```javascript
const analyzeWithClaude = async (requestData) => {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'anthropic-version': '2023-06-01'
        },
        body: JSON.stringify({
            model: 'claude-sonnet-4-20250514',
            max_tokens: 1000,
            messages: [{
                role: 'user',
                content: `Analyze this verification request: ${JSON.stringify(requestData)}`
            }]
        })
    });
    
    return await response.json();
};
```

### Testing Strategy

#### Unit Tests

```javascript
describe('ZK Proof Generation', () => {
    test('generates valid proof for valid inputs', async () => {
        const proof = await generateZKProof(validInputs);
        expect(proof.valid).toBe(true);
    });
    
    test('rejects invalid inputs', async () => {
        await expect(generateZKProof(invalidInputs))
            .rejects.toThrow('Invalid inputs');
    });
});
```

#### Integration Tests

```javascript
describe('End-to-End Verification', () => {
    test('complete verification flow', async () => {
        // 1. Create identity
        const identity = await createIdentity();
        
        // 2. Issue credential
        const credential = await issueCredential(identity);
        
        // 3. Create request
        const request = createVerificationRequest();
        
        // 4. Generate proof
        const proof = await generateProof(credential, request);
        
        // 5. Verify
        const result = await verifyProof(proof);
        
        expect(result.valid).toBe(true);
    });
});
```

### Deployment

#### Production Checklist

- [ ] Environment variables configured
- [ ] SSL certificates installed
- [ ] IPFS node running
- [ ] Database backups configured
- [ ] Monitoring enabled
- [ ] Error tracking configured
- [ ] CDN configured
- [ ] Rate limiting enabled

#### Infrastructure

```yaml
# docker-compose.yml
version: '3.8'
services:
  web:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
    
  issuer:
    image: polygonid/issuer-node
    ports:
      - "3001:3001"
    
  ipfs:
    image: ipfs/go-ipfs
    ports:
      - "5001:5001"
```

### Monitoring

#### Metrics to Track

- Proof generation time
- AI analysis response time
- Verification success rate
- Error rates
- User engagement

#### Logging

```javascript
const logger = {
    info: (msg, data) => {
        console.log(JSON.stringify({
            level: 'info',
            message: msg,
            data: data,
            timestamp: new Date().toISOString()
        }));
    },
    error: (msg, error) => {
        console.error(JSON.stringify({
            level: 'error',
            message: msg,
            error: error.message,
            stack: error.stack,
            timestamp: new Date().toISOString()
        }));
    }
};
```

### Future Enhancements

#### Planned Features

1. **Multi-Signature Proofs**
   - Require multiple credentials for verification
   - Threshold signatures

2. **Selective Disclosure**
   - Reveal only necessary attributes
   - Predicate proofs with multiple conditions

3. **Revocation**
   - Credential revocation mechanism
   - Accumulator-based revocation

4. **Cross-Chain Support**
   - Ethereum, Solana, Cosmos
   - Interoperability protocols

5. **Advanced AI Features**
   - Natural language policy queries
   - Automated negotiation
   - Smart defaults based on user behavior

---

For more information, contact: tech@aegis-link.dev
