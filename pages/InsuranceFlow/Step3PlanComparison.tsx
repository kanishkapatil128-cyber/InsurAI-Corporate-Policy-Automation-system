import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useInsurance } from '../../context/InsuranceContext';
import { Button } from '../../components/Button';
import { MOCK_PLANS } from '../../constants';
import { ArrowLeft, Check, Shield, Filter, IndianRupee } from 'lucide-react';

export const Step3PlanComparison = () => {
  const navigate = useNavigate();
  const { updateFormData } = useInsurance();
  const [sortBy, setSortBy] = useState<'price' | 'rating'>('rating');

  const sortedPlans = [...MOCK_PLANS].sort((a, b) => {
    if (sortBy === 'price') return a.premium - b.premium;
    return b.claimSettlementRatio - a.claimSettlementRatio;
  });

  const handleSelectPlan = (planId: string) => {
    updateFormData({ selectedPlanId: planId });
    navigate('/flow/step4');
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
            <button onClick={() => navigate(-1)} className="text-slate-500 hover:text-slate-700 flex items-center gap-1 mb-2 text-sm">
                <ArrowLeft className="h-4 w-4" /> Back
            </button>
            <h2 className="text-2xl font-bold text-slate-900">Best Health Insurance Plans</h2>
            <p className="text-slate-600 text-sm">Showing {MOCK_PLANS.length} plans for your profile</p>
        </div>
        
        <div className="flex items-center gap-2 bg-white p-1 rounded-lg border border-slate-200 shadow-sm">
            <span className="px-3 text-sm font-medium text-slate-500 flex items-center gap-1">
                <Filter className="h-4 w-4" /> Sort by:
            </span>
            <button 
                onClick={() => setSortBy('rating')}
                className={`px-3 py-1.5 rounded text-sm font-medium transition-colors ${sortBy === 'rating' ? 'bg-blue-100 text-blue-700' : 'hover:bg-slate-100'}`}
            >
                Rating
            </button>
            <button 
                onClick={() => setSortBy('price')}
                className={`px-3 py-1.5 rounded text-sm font-medium transition-colors ${sortBy === 'price' ? 'bg-blue-100 text-blue-700' : 'hover:bg-slate-100'}`}
            >
                Price
            </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {sortedPlans.map((plan) => (
          <div key={plan.id} className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 border border-slate-100 overflow-hidden relative">
            {plan.isPopular && (
                <div className="absolute top-0 left-0 bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-br-lg z-10">
                    MOST POPULAR
                </div>
            )}
            <div className="p-6 grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
              {/* Brand Info */}
              <div className="md:col-span-1 border-b md:border-b-0 md:border-r border-slate-100 pb-4 md:pb-0 md:pr-4">
                 <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center mb-3 text-blue-600">
                    <Shield className="h-6 w-6" />
                 </div>
                 <h3 className="font-bold text-lg text-slate-900">{plan.name}</h3>
                 <p className="text-sm text-slate-500">{plan.provider}</p>
              </div>

              {/* Stats */}
              <div className="md:col-span-2 grid grid-cols-2 gap-4">
                 <div>
                    <p className="text-xs text-slate-500 uppercase font-semibold tracking-wider">Sum Insured</p>
                    <p className="font-bold text-lg text-slate-800 flex items-center">
                        <IndianRupee className="h-4 w-4" /> {(plan.sumInsured / 100000).toFixed(1)} Lakhs
                    </p>
                 </div>
                 <div>
                    <p className="text-xs text-slate-500 uppercase font-semibold tracking-wider">Cashless Hosps</p>
                    <p className="font-bold text-lg text-slate-800">{plan.cashlessHospitals}+</p>
                 </div>
                 <div className="col-span-2">
                    <div className="flex flex-wrap gap-2 mt-2">
                        {plan.features.slice(0,3).map((feat, i) => (
                            <span key={i} className="inline-flex items-center text-xs bg-green-50 text-green-700 px-2 py-1 rounded-md border border-green-100">
                                <Check className="h-3 w-3 mr-1" /> {feat}
                            </span>
                        ))}
                    </div>
                 </div>
              </div>

              {/* Price & CTA */}
              <div className="md:col-span-1 flex flex-col items-center justify-center pl-4 md:border-l border-slate-100">
                 <div className="text-center mb-3">
                    <p className="text-xs text-slate-500 line-through">₹ {Math.floor(plan.premium * 1.2)}</p>
                    <p className="text-2xl font-bold text-slate-900 flex items-center justify-center">
                        <IndianRupee className="h-5 w-5" /> {plan.premium}
                        <span className="text-xs font-normal text-slate-500 ml-1">/mo</span>
                    </p>
                 </div>
                 <Button 
                    onClick={() => handleSelectPlan(plan.id)}
                    className="w-full bg-blue-600 hover:bg-blue-700 shadow-blue-200"
                 >
                    Select Plan
                 </Button>
                 <button className="text-xs text-blue-600 font-medium mt-3 hover:underline">View Details</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};