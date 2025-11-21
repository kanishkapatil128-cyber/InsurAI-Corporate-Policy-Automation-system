import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useInsurance } from '../../context/InsuranceContext';
import { Button } from '../../components/Button';
import { Gender } from '../../types';
import { ChevronRight } from 'lucide-react';

export const Step1BasicDetails = () => {
  const navigate = useNavigate();
  const { formData, updateFormData } = useInsurance();
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple mock OTP flow could happen here, skipping to Step 2 for demo
    navigate('/flow/step2');
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900">Tell us about yourself</h2>
        <p className="text-slate-600">We'll find the best plans based on your profile.</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white shadow-lg rounded-xl p-8 border border-slate-100 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Gender */}
          <div className="col-span-2">
            <label className="block text-sm font-medium text-slate-700 mb-2">Gender</label>
            <div className="flex gap-4">
              {[Gender.MALE, Gender.FEMALE, Gender.OTHER].map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => updateFormData({ gender: g })}
                  className={`flex-1 py-3 px-4 rounded-lg border font-medium transition-all ${
                    formData.gender === g 
                      ? 'border-blue-600 bg-blue-50 text-blue-700 ring-1 ring-blue-600' 
                      : 'border-slate-300 hover:border-slate-400 text-slate-700'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          {/* Age */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Age</label>
            <input 
              type="number" 
              min="18" 
              max="100" 
              required
              value={formData.age}
              onChange={(e) => updateFormData({ age: parseInt(e.target.value) })}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            />
          </div>

          {/* City */}
          <div>
             <label className="block text-sm font-medium text-slate-700 mb-1">City</label>
             <input 
               type="text" 
               required
               placeholder="e.g. Mumbai"
               value={formData.city}
               onChange={(e) => updateFormData({ city: e.target.value })}
               className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
             />
          </div>

          {/* Pincode */}
          <div>
             <label className="block text-sm font-medium text-slate-700 mb-1">Pincode</label>
             <input 
               type="text" 
               pattern="[0-9]{6}"
               maxLength={6}
               required
               placeholder="e.g. 400001"
               value={formData.pincode}
               onChange={(e) => updateFormData({ pincode: e.target.value })}
               className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
             />
          </div>

           {/* Mobile */}
           <div>
             <label className="block text-sm font-medium text-slate-700 mb-1">Mobile Number</label>
             <div className="relative">
                <span className="absolute left-3 top-2 text-slate-500">+91</span>
                <input 
                  type="tel" 
                  pattern="[0-9]{10}"
                  maxLength={10}
                  required
                  placeholder="9876543210"
                  value={formData.mobile}
                  onChange={(e) => updateFormData({ mobile: e.target.value })}
                  className="w-full pl-12 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                />
             </div>
          </div>
        </div>

        <div className="pt-4">
          <Button type="submit" className="w-full py-3 text-lg shadow-blue-500/30">
            Continue <ChevronRight className="ml-2 h-5 w-5" />
          </Button>
          <p className="text-xs text-center text-slate-400 mt-4">
            By clicking continue, you agree to our Terms of Use & Privacy Policy.
          </p>
        </div>
      </form>
    </div>
  );
};