import React, { useState } from 'react';
import { FileText, Search, CheckCircle, AlertTriangle, Clock, Plus } from 'lucide-react';
import { Button } from '../components/Button';
import { MOCK_CLAIMS } from '../constants';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export const Claims = () => {
  const [activeTab, setActiveTab] = useState<'track' | 'file'>('track');
  const { user } = useAuth();
  const navigate = useNavigate();

  // Form State
  const [policyNum, setPolicyNum] = useState('');
  const [patientName, setPatientName] = useState('');
  const [amount, setAmount] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleFileClaim = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1500)); // Mock API
    setIsSubmitting(false);
    setSubmitSuccess(true);
  };

  if (!user) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Please Login to Manage Claims</h2>
        <p className="text-slate-600 mb-6">You need to be authenticated to file or track claims.</p>
        <Button onClick={() => navigate('/login')}>Login Now</Button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-6">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Claims Management</h1>
        <Button onClick={() => setActiveTab(activeTab === 'track' ? 'file' : 'track')} variant="primary">
            {activeTab === 'track' ? <><Plus className="mr-2 h-4 w-4"/> File New Claim</> : 'Track Claims'}
        </Button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden min-h-[400px]">
        {/* Tabs Header */}
        <div className="flex border-b border-slate-100">
          <button
            onClick={() => setActiveTab('track')}
            className={`flex-1 py-4 text-center font-medium text-sm transition-colors ${
              activeTab === 'track' ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50/50' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            Track Claims
          </button>
          <button
            onClick={() => setActiveTab('file')}
            className={`flex-1 py-4 text-center font-medium text-sm transition-colors ${
              activeTab === 'file' ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50/50' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            File a Claim
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {activeTab === 'track' ? (
            <div className="space-y-4">
              {MOCK_CLAIMS.length > 0 ? (
                MOCK_CLAIMS.map((claim) => (
                  <div key={claim.id} className="border border-slate-100 rounded-xl p-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:bg-slate-50 transition-colors">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-bold text-slate-900">{claim.id}</span>
                        <span className="text-xs text-slate-400">| {claim.date}</span>
                      </div>
                      <p className="text-sm text-slate-600">{claim.hospital} - <span className="font-medium">{claim.patientName}</span></p>
                      <p className="text-xs text-slate-500 mt-1">Policy: {claim.policyNumber}</p>
                    </div>
                    
                    <div className="flex flex-col items-end gap-2 w-full md:w-auto">
                      <span className="font-bold text-slate-900">₹ {claim.amount.toLocaleString()}</span>
                      <span className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 ${
                        claim.status === 'Approved' ? 'bg-green-100 text-green-700' :
                        claim.status === 'Processing' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {claim.status === 'Approved' && <CheckCircle className="h-3 w-3" />}
                        {claim.status === 'Processing' && <Clock className="h-3 w-3" />}
                        {claim.status === 'Rejected' && <AlertTriangle className="h-3 w-3" />}
                        {claim.status}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-10 text-slate-500">No claims found.</div>
              )}
            </div>
          ) : (
            <div className="max-w-lg mx-auto">
              {submitSuccess ? (
                <div className="text-center py-10">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="h-8 w-8 text-green-600" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">Claim Submitted!</h3>
                  <p className="text-slate-600 mt-2">We have received your claim request. Your reference ID is <span className="font-mono font-medium">CLM-{Math.floor(Math.random()*10000)}</span>.</p>
                  <Button className="mt-6" onClick={() => { setSubmitSuccess(false); setActiveTab('track'); }}>Track Status</Button>
                </div>
              ) : (
                <form onSubmit={handleFileClaim} className="space-y-4">
                   <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Policy Number</label>
                      <input 
                        type="text" 
                        required 
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                        value={policyNum}
                        onChange={(e) => setPolicyNum(e.target.value)}
                        placeholder="e.g. MS-123456"
                      />
                   </div>
                   <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Patient Name</label>
                      <input 
                        type="text" 
                        required 
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                        value={patientName}
                        onChange={(e) => setPatientName(e.target.value)}
                      />
                   </div>
                   <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Claim Amount (₹)</label>
                      <input 
                        type="number" 
                        required 
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                      />
                   </div>
                   <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Documents</label>
                      <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 text-center hover:bg-slate-50 cursor-pointer">
                          <FileText className="h-8 w-8 text-slate-400 mx-auto mb-2" />
                          <p className="text-sm text-slate-500">Upload Discharge Summary & Bills</p>
                      </div>
                   </div>
                   <Button type="submit" className="w-full py-3" isLoading={isSubmitting}>Submit Claim</Button>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};