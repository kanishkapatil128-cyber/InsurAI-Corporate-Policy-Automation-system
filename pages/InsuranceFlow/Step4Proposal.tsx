import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useInsurance } from '../../context/InsuranceContext';
import { Button } from '../../components/Button';
import { MOCK_PLANS } from '../../constants';
import { ArrowLeft, Lock, Upload, CreditCard } from 'lucide-react';

export const Step4Proposal = () => {
  const navigate = useNavigate();
  const { formData, updateFormData } = useInsurance();
  const [isLoading, setIsLoading] = useState(false);

  const selectedPlan = MOCK_PLANS.find(p => p.id === formData.selectedPlanId);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsLoading(false);
    navigate('/flow/success');
  };

  if (!selectedPlan) {
      navigate('/flow/step3');
      return null;
  }

  return (
    <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Main Form */}
      <div className="lg:col-span-2">
         <div className="mb-6">
            <button onClick={() => navigate(-1)} className="text-slate-500 hover:text-slate-700 flex items-center gap-1 mb-4 text-sm">
                <ArrowLeft className="h-4 w-4" /> Back to Plans
            </button>
            <h2 className="text-2xl font-bold text-slate-900">Proposal Form</h2>
            <p className="text-slate-600 text-sm">Complete these details to buy your policy instantly.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
            {/* Personal Details Card */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-sm">1</span>
                    Proposer Details
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="md:col-span-2">
                        <label className="block text-xs font-medium text-slate-500 uppercase mb-1">Full Name</label>
                        <input type="text" required className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" placeholder="As per Aadhaar" onChange={(e) => updateFormData({ fullName: e.target.value })} />
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-slate-500 uppercase mb-1">Email</label>
                        <input type="email" required className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" value={formData.email} onChange={(e) => updateFormData({ email: e.target.value })} />
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-slate-500 uppercase mb-1">Mobile</label>
                        <input type="tel" readOnly className="w-full px-3 py-2 border rounded-lg bg-slate-50 text-slate-500" value={formData.mobile} />
                    </div>
                </div>
            </div>

            {/* Address Card */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-sm">2</span>
                    Communication Address
                </h3>
                <div className="space-y-4">
                    <div>
                        <label className="block text-xs font-medium text-slate-500 uppercase mb-1">Address Line 1</label>
                        <input type="text" required className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" onChange={(e) => updateFormData({ addressLine1: e.target.value })} />
                    </div>
                     <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-medium text-slate-500 uppercase mb-1">City</label>
                            <input type="text" readOnly className="w-full px-3 py-2 border rounded-lg bg-slate-50 text-slate-500" value={formData.city} />
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-slate-500 uppercase mb-1">Pincode</label>
                            <input type="text" readOnly className="w-full px-3 py-2 border rounded-lg bg-slate-50 text-slate-500" value={formData.pincode} />
                        </div>
                    </div>
                </div>
            </div>

            {/* KYC Upload (Mock) */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-sm">3</span>
                    KYC Verification
                </h3>
                <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors cursor-pointer bg-slate-50">
                    <Upload className="h-8 w-8 text-slate-400 mx-auto mb-2" />
                    <p className="text-sm font-medium text-slate-700">Upload Aadhaar or PAN Card</p>
                    <p className="text-xs text-slate-500 mt-1">Supports JPG, PNG, PDF (Max 5MB)</p>
                </div>
            </div>

             <Button type="submit" isLoading={isLoading} className="w-full py-4 text-lg bg-green-600 hover:bg-green-700 shadow-lg shadow-green-200">
                Proceed to Payment <CreditCard className="ml-2 h-5 w-5" />
            </Button>
            <p className="text-center text-xs text-slate-500 flex items-center justify-center gap-1">
                <Lock className="h-3 w-3" /> 128-bit Encrypted Payment
            </p>
        </form>
      </div>

      {/* Sidebar Summary */}
      <div className="lg:col-span-1">
         <div className="bg-white rounded-xl shadow-lg border border-slate-100 sticky top-24 overflow-hidden">
            <div className="bg-slate-50 p-4 border-b border-slate-100">
                <h4 className="font-bold text-slate-900">Summary</h4>
            </div>
            <div className="p-4 space-y-4">
                <div className="flex justify-between items-start">
                    <div>
                        <p className="font-bold text-blue-900">{selectedPlan.name}</p>
                        <p className="text-xs text-slate-500">{selectedPlan.provider}</p>
                    </div>
                    <div className="bg-blue-50 text-blue-700 text-xs font-bold px-2 py-1 rounded">
                        {(selectedPlan.sumInsured / 100000).toFixed(1)}L Cover
                    </div>
                </div>
                <hr className="border-slate-100" />
                <div className="space-y-2 text-sm">
                    <div className="flex justify-between text-slate-600">
                        <span>Base Premium (1 Year)</span>
                        <span>₹ {selectedPlan.premium * 12}</span>
                    </div>
                    <div className="flex justify-between text-slate-600">
                        <span>GST (18%)</span>
                        <span>₹ {Math.round(selectedPlan.premium * 12 * 0.18)}</span>
                    </div>
                </div>
                <div className="bg-green-50 p-3 rounded-lg flex justify-between items-center border border-green-100">
                    <span className="font-bold text-green-900">Total Payable</span>
                    <span className="font-bold text-xl text-green-700">₹ {Math.round(selectedPlan.premium * 12 * 1.18)}</span>
                </div>
                <div className="text-xs text-slate-400 text-center">
                    Includes all taxes. No hidden charges.
                </div>
            </div>
         </div>
      </div>
    </div>
  );
};