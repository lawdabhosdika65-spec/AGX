import React, { useState, useEffect } from 'react';
import { Camera, Shield, AlertTriangle, CheckCircle, X, QrCode, Scan, Lock, Unlock, Eye, EyeOff, Zap, Brain, FileText, Users, TrendingUp } from 'lucide-react';

// Simulated ZK Proof Generation
const generateZKProof = (privateData, threshold) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const isValid = privateData < threshold;
      const proof = {
        timestamp: Date.now(),
        proofHash: `0x${Math.random().toString(16).substr(2, 64)}`,
        valid: isValid,
        circuitId: 'IncomeRangeProof_v1.2',
        publicInputs: { threshold },
        zkSnark: {
          pi_a: [Math.random(), Math.random()],
          pi_b: [[Math.random(), Math.random()], [Math.random(), Math.random()]],
          pi_c: [Math.random(), Math.random()],
          protocol: 'groth16',
        }
      };
      resolve(proof);
    }, 2000);
  });
};

// AI Consent Analysis
const analyzeConsent = async (requestData, userPreferences) => {
  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1000,
      messages: [
        {
          role: "user",
          content: `You are an AI Privacy Guardian analyzing a data request. 

REQUEST DETAILS:
- Service: ${requestData.serviceName}
- Purpose: ${requestData.purpose}
- Data Requested: ${requestData.dataRequested.join(', ')}
- Retention Period: ${requestData.retentionPeriod}

USER PREFERENCES:
- Privacy Level: ${userPreferences.privacyLevel}
- Acceptable Data Types: ${userPreferences.acceptableData.join(', ')}

Analyze this request and respond ONLY with JSON:
{
  "trustScore": <number 0-100>,
  "riskLevel": "<low|medium|high>",
  "concerns": ["<concern1>", "<concern2>"],
  "recommendations": ["<rec1>", "<rec2>"],
  "verdict": "<approve|review|reject>"
}`
        }
      ],
    })
  });

  const data = await response.json();
  const content = data.content.find(item => item.type === "text")?.text || "";
  const cleanJson = content.replace(/```json|```/g, "").trim();
  
  try {
    return JSON.parse(cleanJson);
  } catch (e) {
    return {
      trustScore: 65,
      riskLevel: "medium",
      concerns: ["Unable to fully analyze request"],
      recommendations: ["Review manually before proceeding"],
      verdict: "review"
    };
  }
};

// Main App Component
export default function AegisLink() {
  const [currentView, setCurrentView] = useState('home');
  const [userIdentity, setUserIdentity] = useState(null);
  const [credentials, setCredentials] = useState([]);
  const [activeRequest, setActiveRequest] = useState(null);
  const [proofGenerating, setProofGenerating] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState(null);
  const [showProofDetails, setShowProofDetails] = useState(false);
  const [notifications, setNotifications] = useState([]);

  // Initialize demo data
  useEffect(() => {
    if (currentView === 'home' && !userIdentity) {
      // Auto-setup for demo
      setTimeout(() => {
        const demoIdentity = {
          did: `did:polygonid:polygon:mumbai:2qH7XAwYQzCp9VfhpNgeLtK2iCehDDrfMWUCEw5bZf`,
          created: Date.now(),
          publicKey: '0x' + Math.random().toString(16).substr(2, 40)
        };
        setUserIdentity(demoIdentity);
        
        const demoCredentials = [
          {
            id: 'cred_income_001',
            type: 'IncomeCredential',
            issuer: 'Government of India',
            issuedDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
            privateData: { income: 45000 },
            schema: 'ipfs://QmXnnyufdzAWL5CqZ2RnSNgPbvCc1ALT73sNonhTkx'
          },
          {
            id: 'cred_age_002',
            type: 'AgeCredential',
            issuer: 'Government of India',
            issuedDate: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString(),
            privateData: { age: 24, dob: '1999-03-15' },
            schema: 'ipfs://QmYnnyufdzAWL5CqZ2RnSNgPbvCc1ALT73sNonhTkx'
          },
          {
            id: 'cred_edu_003',
            type: 'EducationCredential',
            issuer: 'Ministry of Education',
            issuedDate: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString(),
            privateData: { degree: 'Bachelor of Technology', gpa: 8.5 },
            schema: 'ipfs://QmZnnyufdzAWL5CqZ2RnSNgPbvCc1ALT73sNonhTkx'
          }
        ];
        setCredentials(demoCredentials);
      }, 500);
    }
  }, [currentView]);

  // Simulated verification requests
  const mockRequests = [
    {
      id: 'req_001',
      serviceName: 'National Scholarship Portal',
      purpose: 'Verify eligibility for merit scholarship',
      dataRequested: ['Income Below 50000', 'Age Verification'],
      retentionPeriod: '90 days',
      requiredProof: { type: 'income', threshold: 50000 },
      logo: '🎓',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 'req_002',
      serviceName: 'Healthcare Subsidy Program',
      purpose: 'Determine subsidy eligibility',
      dataRequested: ['Income Range', 'Age Group', 'Location Data'],
      retentionPeriod: '180 days',
      requiredProof: { type: 'income', threshold: 40000 },
      logo: '🏥',
      color: 'from-green-500 to-emerald-500'
    }
  ];

  const handleScanRequest = (request) => {
    setActiveRequest(request);
    setCurrentView('verification');
    
    // Trigger AI analysis
    const userPrefs = {
      privacyLevel: 'high',
      acceptableData: ['Income Range', 'Age Verification']
    };
    
    analyzeConsent(request, userPrefs).then(analysis => {
      setAiAnalysis(analysis);
      addNotification('AI Sentinel completed privacy analysis', 'info');
    }).catch(() => {
      setAiAnalysis({
        trustScore: 70,
        riskLevel: 'medium',
        concerns: ['Unable to verify all privacy policies'],
        recommendations: ['Proceed with caution'],
        verdict: 'review'
      });
    });
  };

  const handleGenerateProof = async () => {
    setProofGenerating(true);
    addNotification('Generating zero-knowledge proof...', 'info');
    
    const incomeCred = credentials.find(c => c.type === 'IncomeCredential');
    const proof = await generateZKProof(
      incomeCred.privateData.income,
      activeRequest.requiredProof.threshold
    );
    
    setProofGenerating(false);
    
    if (proof.valid) {
      addNotification('Proof verified! Eligibility confirmed.', 'success');
      setCurrentView('success');
    } else {
      addNotification('Verification failed. You do not meet the criteria.', 'error');
    }
  };

  const addNotification = (message, type) => {
    const notification = {
      id: Date.now(),
      message,
      type,
      timestamp: new Date().toLocaleTimeString()
    };
    setNotifications(prev => [notification, ...prev].slice(0, 5));
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== notification.id));
    }, 5000);
  };

  // Home View
  const HomeView = () => (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Animated background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
      </div>

      <div className="relative z-10">
        {/* Header */}
        <nav className="p-6 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-cyan-500 rounded-xl flex items-center justify-center">
              <Shield className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white tracking-tight">Aegis-Link</h1>
              <p className="text-xs text-purple-300">Zero-Knowledge Consent Bridge</p>
            </div>
          </div>
          <button 
            onClick={() => setCurrentView('wallet')}
            className="px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-lg backdrop-blur-sm transition-all border border-white/20"
          >
            Open Wallet
          </button>
        </nav>

        {/* Hero */}
        <div className="container mx-auto px-6 py-20">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="inline-block">
              <div className="px-4 py-2 bg-purple-500/20 rounded-full text-purple-300 text-sm font-medium backdrop-blur-sm border border-purple-500/30">
                🚀 Live Demo - Real-Time ZK Proofs
              </div>
            </div>
            
            <h2 className="text-6xl md:text-7xl font-black text-white leading-tight">
              Don't Share Data.<br />
              <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                Share Truth.
              </span>
            </h2>
            
            <p className="text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Prove your eligibility without revealing personal information. 
              Zero-Knowledge Proofs + AI Privacy Guardian = Total Control.
            </p>

            <div className="flex flex-wrap justify-center gap-4 pt-8">
              <button 
                onClick={() => setCurrentView('demo')}
                className="px-8 py-4 bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 text-white rounded-xl font-semibold text-lg transition-all transform hover:scale-105 shadow-2xl shadow-purple-500/50"
              >
                Try Live Demo
              </button>
              <button 
                onClick={() => setCurrentView('how-it-works')}
                className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white rounded-xl font-semibold text-lg transition-all backdrop-blur-sm border border-white/20"
              >
                How It Works
              </button>
            </div>
          </div>

          {/* Features */}
          <div className="grid md:grid-cols-3 gap-6 mt-24 max-w-6xl mx-auto">
            {[
              {
                icon: <Lock className="w-8 h-8" />,
                title: 'Zero-Knowledge Proofs',
                desc: 'Prove eligibility without revealing actual data',
                color: 'from-purple-500 to-pink-500'
              },
              {
                icon: <Brain className="w-8 h-8" />,
                title: 'AI Consent Sentinel',
                desc: 'Real-time privacy policy analysis and warnings',
                color: 'from-cyan-500 to-blue-500'
              },
              {
                icon: <Shield className="w-8 h-8" />,
                title: 'Decentralized Identity',
                desc: 'You own your data. No central honeypots.',
                color: 'from-green-500 to-emerald-500'
              }
            ].map((feature, idx) => (
              <div 
                key={idx}
                className="group p-8 bg-white/5 hover:bg-white/10 rounded-2xl backdrop-blur-sm border border-white/10 transition-all hover:border-white/30 hover:transform hover:scale-105"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-4 group-hover:rotate-6 transition-transform`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-slate-400">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  // Wallet View
  const WalletView = () => (
    <div className="min-h-screen bg-slate-950">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="flex justify-between items-center mb-8">
          <button 
            onClick={() => setCurrentView('home')}
            className="flex items-center text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5 mr-2" />
            Back
          </button>
          <h1 className="text-3xl font-bold text-white">Aegis Wallet</h1>
          <div className="w-20"></div>
        </div>

        {/* Identity Card */}
        <div className="bg-gradient-to-br from-purple-600 to-cyan-600 rounded-3xl p-8 mb-8 shadow-2xl">
          <div className="flex justify-between items-start mb-6">
            <div>
              <p className="text-purple-100 text-sm mb-2">Decentralized Identity</p>
              <p className="text-white font-mono text-xs break-all opacity-75">
                {userIdentity?.did}
              </p>
            </div>
            <Shield className="w-10 h-10 text-white" />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold text-white">Active Wallet</p>
              <p className="text-purple-100 text-sm">Created {new Date(userIdentity?.created).toLocaleDateString()}</p>
            </div>
            <div className="px-4 py-2 bg-white/20 rounded-full text-white text-sm font-medium backdrop-blur-sm">
              ✓ Verified
            </div>
          </div>
        </div>

        {/* Credentials */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
            <FileText className="w-6 h-6 mr-3 text-purple-400" />
            Your Credentials ({credentials.length})
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {credentials.map(cred => (
              <div 
                key={cred.id}
                className="bg-slate-900 rounded-2xl p-6 border border-slate-800 hover:border-purple-500/50 transition-all group"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-white group-hover:text-purple-400 transition-colors">
                      {cred.type.replace('Credential', ' Credential')}
                    </h3>
                    <p className="text-slate-500 text-sm">Issued by {cred.issuer}</p>
                  </div>
                  <CheckCircle className="w-6 h-6 text-green-500" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Issue Date:</span>
                    <span className="text-slate-300">{new Date(cred.issuedDate).toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Schema:</span>
                    <span className="text-slate-300 font-mono text-xs truncate ml-2">{cred.schema.slice(0, 20)}...</span>
                  </div>
                  <div className="pt-2 mt-2 border-t border-slate-800">
                    <button className="flex items-center text-purple-400 hover:text-purple-300 text-sm transition-colors">
                      <Eye className="w-4 h-4 mr-2" />
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-4">
          <button 
            onClick={() => setCurrentView('demo')}
            className="flex-1 px-6 py-4 bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 text-white rounded-xl font-semibold transition-all flex items-center justify-center"
          >
            <Scan className="w-5 h-5 mr-2" />
            Scan Verification Request
          </button>
        </div>
      </div>
    </div>
  );

  // Demo View (Verifier Portal)
  const DemoView = () => (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <button 
          onClick={() => setCurrentView('home')}
          className="mb-6 flex items-center text-slate-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5 mr-2" />
          Back to Home
        </button>

        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">Verification Portal</h1>
          <p className="text-slate-400 text-lg">Select a service to initiate zero-knowledge verification</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {mockRequests.map(request => (
            <div 
              key={request.id}
              className="bg-slate-900/50 backdrop-blur-sm rounded-3xl p-8 border border-slate-700 hover:border-purple-500/50 transition-all group"
            >
              <div className="mb-6">
                <div className={`w-20 h-20 bg-gradient-to-br ${request.color} rounded-2xl flex items-center justify-center text-4xl mb-4 group-hover:scale-110 transition-transform`}>
                  {request.logo}
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">{request.serviceName}</h3>
                <p className="text-slate-400">{request.purpose}</p>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex items-start">
                  <Lock className="w-5 h-5 text-purple-400 mr-3 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-slate-300 font-medium">Data Required:</p>
                    <p className="text-sm text-slate-500">{request.dataRequested.join(', ')}</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <AlertTriangle className="w-5 h-5 text-yellow-400 mr-3 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-slate-300 font-medium">Retention Period:</p>
                    <p className="text-sm text-slate-500">{request.retentionPeriod}</p>
                  </div>
                </div>
              </div>

              <button 
                onClick={() => handleScanRequest(request)}
                className={`w-full py-4 bg-gradient-to-r ${request.color} hover:shadow-xl text-white rounded-xl font-semibold transition-all flex items-center justify-center group-hover:scale-105`}
              >
                <QrCode className="w-5 h-5 mr-2" />
                Generate ZK Verification
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // Verification View
  const VerificationView = () => (
    <div className="min-h-screen bg-slate-950 py-8">
      <div className="container mx-auto px-4 max-w-5xl">
        <button 
          onClick={() => setCurrentView('demo')}
          className="mb-6 flex items-center text-slate-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5 mr-2" />
          Cancel Verification
        </button>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Request Details */}
          <div>
            <div className="bg-slate-900 rounded-3xl p-8 border border-slate-800 mb-6">
              <div className="flex items-center mb-6">
                <div className={`w-16 h-16 bg-gradient-to-br ${activeRequest.color} rounded-xl flex items-center justify-center text-3xl mr-4`}>
                  {activeRequest.logo}
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white">{activeRequest.serviceName}</h2>
                  <p className="text-slate-400 text-sm">{activeRequest.purpose}</p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-semibold text-slate-400 mb-2">PROOF REQUIREMENT</h3>
                  <div className="bg-slate-800 rounded-xl p-4">
                    <p className="text-white font-mono text-sm">
                      Income &lt; ₹{activeRequest.requiredProof.threshold.toLocaleString()}
                    </p>
                    <p className="text-slate-500 text-xs mt-2">
                      Zero-knowledge range proof required
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-slate-400 mb-2">DATA HANDLING</h3>
                  <ul className="space-y-2">
                    {activeRequest.dataRequested.map((data, idx) => (
                      <li key={idx} className="flex items-center text-sm text-slate-300">
                        <div className="w-2 h-2 bg-purple-500 rounded-full mr-3"></div>
                        {data}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* AI Analysis */}
          <div>
            {aiAnalysis ? (
              <div className="bg-slate-900 rounded-3xl p-8 border border-slate-800 mb-6">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center">
                    <Brain className="w-6 h-6 text-cyan-400 mr-3" />
                    <h3 className="text-xl font-bold text-white">AI Sentinel Analysis</h3>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                    aiAnalysis.riskLevel === 'low' ? 'bg-green-500/20 text-green-400' :
                    aiAnalysis.riskLevel === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
                    'bg-red-500/20 text-red-400'
                  }`}>
                    {aiAnalysis.riskLevel.toUpperCase()}
                  </div>
                </div>

                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-slate-400 text-sm">Trust Score</span>
                    <span className="text-white font-bold text-lg">{aiAnalysis.trustScore}/100</span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-3">
                    <div 
                      className={`h-3 rounded-full transition-all ${
                        aiAnalysis.trustScore >= 70 ? 'bg-gradient-to-r from-green-500 to-emerald-500' :
                        aiAnalysis.trustScore >= 40 ? 'bg-gradient-to-r from-yellow-500 to-orange-500' :
                        'bg-gradient-to-r from-red-500 to-pink-500'
                      }`}
                      style={{ width: `${aiAnalysis.trustScore}%` }}
                    ></div>
                  </div>
                </div>

                {aiAnalysis.concerns.length > 0 && (
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-slate-400 mb-2 flex items-center">
                      <AlertTriangle className="w-4 h-4 mr-2" />
                      CONCERNS DETECTED
                    </h4>
                    <ul className="space-y-2">
                      {aiAnalysis.concerns.map((concern, idx) => (
                        <li key={idx} className="text-sm text-slate-300 bg-slate-800 rounded-lg p-3">
                          {concern}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div>
                  <h4 className="text-sm font-semibold text-slate-400 mb-2 flex items-center">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    RECOMMENDATIONS
                  </h4>
                  <ul className="space-y-2">
                    {aiAnalysis.recommendations.map((rec, idx) => (
                      <li key={idx} className="text-sm text-slate-300 bg-slate-800 rounded-lg p-3">
                        {rec}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <div className="bg-slate-900 rounded-3xl p-8 border border-slate-800 mb-6 flex items-center justify-center h-64">
                <div className="text-center">
                  <div className="animate-spin w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full mx-auto mb-4"></div>
                  <p className="text-slate-400">AI Sentinel analyzing request...</p>
                </div>
              </div>
            )}

            {/* Action Button */}
            {aiAnalysis && (
              <button 
                onClick={handleGenerateProof}
                disabled={proofGenerating}
                className={`w-full py-5 bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 text-white rounded-xl font-semibold text-lg transition-all flex items-center justify-center ${
                  proofGenerating ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-2xl hover:scale-105'
                }`}
              >
                {proofGenerating ? (
                  <>
                    <div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full mr-3"></div>
                    Generating ZK Proof...
                  </>
                ) : (
                  <>
                    <Zap className="w-5 h-5 mr-2" />
                    Generate Zero-Knowledge Proof
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  // Success View
  const SuccessView = () => (
    <div className="min-h-screen bg-gradient-to-br from-green-900 via-emerald-900 to-slate-900 flex items-center justify-center p-6">
      <div className="max-w-2xl w-full text-center">
        <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-12 border border-white/20">
          <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-emerald-400 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
            <CheckCircle className="w-12 h-12 text-white" />
          </div>
          
          <h1 className="text-4xl font-bold text-white mb-4">Verification Successful!</h1>
          <p className="text-xl text-green-200 mb-8">
            Your eligibility has been verified using zero-knowledge cryptography.
          </p>

          <div className="bg-slate-900/50 rounded-2xl p-6 mb-8 text-left">
            <h3 className="text-lg font-semibold text-white mb-4">What Just Happened?</h3>
            <ul className="space-y-3 text-slate-300">
              <li className="flex items-start">
                <Shield className="w-5 h-5 text-green-400 mr-3 mt-0.5 flex-shrink-0" />
                <span>Your income credential was cryptographically proven to be below ₹50,000</span>
              </li>
              <li className="flex items-start">
                <Lock className="w-5 h-5 text-green-400 mr-3 mt-0.5 flex-shrink-0" />
                <span>Zero actual data was transmitted - only the mathematical proof</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-5 h-5 text-green-400 mr-3 mt-0.5 flex-shrink-0" />
                <span>The verifier now knows you're eligible without knowing your exact income</span>
              </li>
            </ul>
          </div>

          <div className="flex gap-4">
            <button 
              onClick={() => setCurrentView('home')}
              className="flex-1 px-6 py-4 bg-white/10 hover:bg-white/20 text-white rounded-xl font-semibold transition-all border border-white/20"
            >
              Back to Home
            </button>
            <button 
              onClick={() => setCurrentView('demo')}
              className="flex-1 px-6 py-4 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white rounded-xl font-semibold transition-all"
            >
              Try Another Verification
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  // How It Works View
  const HowItWorksView = () => (
    <div className="min-h-screen bg-slate-950 py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        <button 
          onClick={() => setCurrentView('home')}
          className="mb-8 flex items-center text-slate-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5 mr-2" />
          Back to Home
        </button>

        <h1 className="text-5xl font-bold text-white mb-6 text-center">How Aegis-Link Works</h1>
        <p className="text-xl text-slate-400 text-center mb-16 max-w-3xl mx-auto">
          A revolutionary approach to digital identity verification using zero-knowledge cryptography
        </p>

        <div className="space-y-16">
          {/* The Problem */}
          <div className="bg-gradient-to-br from-red-900/20 to-slate-900 rounded-3xl p-10 border border-red-500/30">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
              <AlertTriangle className="w-8 h-8 mr-4 text-red-400" />
              The Data Copy Paradox
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold text-red-400 mb-3">Current System Problems:</h3>
                <ul className="space-y-3 text-slate-300">
                  <li className="flex items-start">
                    <span className="text-red-400 mr-3">×</span>
                    <span>You upload entire documents to prove simple facts</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-400 mr-3">×</span>
                    <span>Service providers store unnecessary personal data</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-400 mr-3">×</span>
                    <span>Data breaches expose millions of records</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-400 mr-3">×</span>
                    <span>Users have no control after sharing</span>
                  </li>
                </ul>
              </div>
              <div className="bg-slate-900 rounded-2xl p-6">
                <p className="text-slate-400 italic mb-4">"To prove I'm over 18, I upload my driver's license..."</p>
                <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4">
                  <p className="text-sm text-slate-300 mb-2"><strong>What they needed:</strong> Age verification</p>
                  <p className="text-sm text-slate-300"><strong>What they got:</strong> Full name, address, license number, photo, expiry date...</p>
                </div>
              </div>
            </div>
          </div>

          {/* The Solution */}
          <div className="bg-gradient-to-br from-purple-900/20 to-slate-900 rounded-3xl p-10 border border-purple-500/30">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
              <Shield className="w-8 h-8 mr-4 text-purple-400" />
              The Aegis-Link Solution
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  step: '1',
                  title: 'Government Issues',
                  desc: 'Trusted issuers cryptographically sign your credentials',
                  icon: <Users className="w-6 h-6" />
                },
                {
                  step: '2',
                  title: 'You Store Locally',
                  desc: 'Credentials stay in your device, never uploaded',
                  icon: <Lock className="w-6 h-6" />
                },
                {
                  step: '3',
                  title: 'Generate Proof',
                  desc: 'Create mathematical proof without revealing data',
                  icon: <Zap className="w-6 h-6" />
                }
              ].map((item) => (
                <div key={item.step} className="bg-slate-900 rounded-2xl p-6 border border-slate-800">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-cyan-500 rounded-xl flex items-center justify-center text-white font-bold text-xl">
                      {item.step}
                    </div>
                    <div className="text-purple-400">
                      {item.icon}
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                  <p className="text-slate-400 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Innovation */}
          <div className="bg-gradient-to-br from-cyan-900/20 to-slate-900 rounded-3xl p-10 border border-cyan-500/30">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
              <Brain className="w-8 h-8 mr-4 text-cyan-400" />
              AI Consent Sentinel
            </h2>
            <div className="bg-slate-900 rounded-2xl p-8">
              <p className="text-slate-300 mb-6 text-lg">
                Before you agree to any verification, our AI analyzes the request in real-time:
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-cyan-400 mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="text-white font-semibold mb-1">Trust Score Analysis</h4>
                      <p className="text-slate-400 text-sm">Evaluates service provider reputation and data handling practices</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-cyan-400 mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="text-white font-semibold mb-1">Privacy Policy Review</h4>
                      <p className="text-slate-400 text-sm">Scans terms and conditions for concerning clauses</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-cyan-400 mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="text-white font-semibold mb-1">Over-Collection Detection</h4>
                      <p className="text-slate-400 text-sm">Warns when requests exceed stated purpose</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-cyan-400 mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="text-white font-semibold mb-1">Smart Recommendations</h4>
                      <p className="text-slate-400 text-sm">Suggests safer alternatives or adjustments</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Use Cases */}
          <div>
            <h2 className="text-3xl font-bold text-white mb-8 text-center">Real-World Applications</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  icon: '🎓',
                  title: 'Scholarships',
                  desc: 'Prove income eligibility without revealing exact salary',
                  color: 'from-blue-500 to-cyan-500'
                },
                {
                  icon: '🏥',
                  title: 'Healthcare',
                  desc: 'Verify insurance coverage without exposing medical history',
                  color: 'from-green-500 to-emerald-500'
                },
                {
                  icon: '🗳️',
                  title: 'Voting',
                  desc: 'Prove eligibility while maintaining ballot secrecy',
                  color: 'from-purple-500 to-pink-500'
                },
                {
                  icon: '🏦',
                  title: 'Banking',
                  desc: 'Verify credit worthiness without sharing full financial history',
                  color: 'from-yellow-500 to-orange-500'
                },
                {
                  icon: '🎫',
                  title: 'Age Verification',
                  desc: 'Prove age for services without revealing date of birth',
                  color: 'from-red-500 to-pink-500'
                },
                {
                  icon: '🏢',
                  title: 'Employment',
                  desc: 'Verify qualifications without disclosing sensitive credentials',
                  color: 'from-indigo-500 to-purple-500'
                }
              ].map((useCase, idx) => (
                <div 
                  key={idx}
                  className="bg-slate-900 rounded-2xl p-6 border border-slate-800 hover:border-purple-500/50 transition-all group"
                >
                  <div className={`w-16 h-16 bg-gradient-to-br ${useCase.color} rounded-xl flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform`}>
                    {useCase.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{useCase.title}</h3>
                  <p className="text-slate-400">{useCase.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <button 
              onClick={() => setCurrentView('demo')}
              className="px-12 py-5 bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 text-white rounded-xl font-semibold text-xl transition-all transform hover:scale-105 shadow-2xl shadow-purple-500/50"
            >
              Try the Live Demo
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  // Notifications
  const NotificationPanel = () => (
    <div className="fixed top-6 right-6 z-50 space-y-3 max-w-md">
      {notifications.map(notif => (
        <div 
          key={notif.id}
          className={`bg-slate-900 border rounded-xl p-4 shadow-2xl backdrop-blur-sm animate-slide-in ${
            notif.type === 'success' ? 'border-green-500/50' :
            notif.type === 'error' ? 'border-red-500/50' :
            'border-cyan-500/50'
          }`}
        >
          <div className="flex items-start">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center mr-3 ${
              notif.type === 'success' ? 'bg-green-500/20' :
              notif.type === 'error' ? 'bg-red-500/20' :
              'bg-cyan-500/20'
            }`}>
              {notif.type === 'success' ? <CheckCircle className="w-5 h-5 text-green-400" /> :
               notif.type === 'error' ? <X className="w-5 h-5 text-red-400" /> :
               <Zap className="w-5 h-5 text-cyan-400" />}
            </div>
            <div className="flex-1">
              <p className="text-white text-sm font-medium">{notif.message}</p>
              <p className="text-slate-500 text-xs mt-1">{notif.timestamp}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="font-sans">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');
        
        * {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        }
        
        @keyframes slide-in {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        
        .animate-slide-in {
          animation: slide-in 0.3s ease-out;
        }
      `}</style>
      
      <NotificationPanel />
      
      {currentView === 'home' && <HomeView />}
      {currentView === 'wallet' && <WalletView />}
      {currentView === 'demo' && <DemoView />}
      {currentView === 'verification' && <VerificationView />}
      {currentView === 'success' && <SuccessView />}
      {currentView === 'how-it-works' && <HowItWorksView />}
    </div>
  );
}
