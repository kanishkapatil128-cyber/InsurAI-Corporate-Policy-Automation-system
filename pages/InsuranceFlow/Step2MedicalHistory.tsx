import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useInsurance } from '../../context/InsuranceContext';
import { Button } from '../../components/Button';
import { MEDICAL_CONDITIONS } from '../../constants';
import { ChevronRight, ArrowLeft } from 'lucide-react';

export const Step2MedicalHistory = () => {
  const navigate = useNavigate();
  const { formData, updateFormData } = useInsurance();

  const toggleCondition = (condition: string) => {
    const current = formData.conditions;
    let updated = [];
    
    if (condition === "None of the above") {
      updated = current.includes(condition) ? [] : [condition];
    } else {
      // Remove 'None' if selecting a specific disease
      const withoutNone = current.filter(c => c !== "None of the above");
      if (withoutNone.includes(condition)) {
        updated = withoutNone.filter(c => c !== condition);
      } else {
        updated = [...withoutNone, condition];
      }
    }
    updateFormData({ conditions: updated });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/flow/step3');
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
         <button onClick={() => navigate(-1)} className="text-slate-500 hover:text-slate-700 flex items-center gap-1 mb-4 text-sm">
            <ArrowLeft className="h-4 w-4" /> Back
         </button>
        <h2 className="text-2xl font-bold text-slate-900">Medical History</h2>
        <p className="text-slate-600">Do you have any existing medical conditions?</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white shadow-lg rounded-xl p-8 border border-slate-100">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          {MEDICAL_CONDITIONS.map((condition) => (
            <div 
              key={condition}
              onClick={() => toggleCondition(condition)}
              className={`cursor-pointer p-4 rounded-xl border-2 transition-all flex items-center justify-between ${
                formData.conditions.includes(condition)
                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                  : 'border-slate-100 hover:border-blue-200 bg-slate-50'
              }`}
            >
              <span className="font-medium">{condition}</span>
              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                 formData.conditions.includes(condition) ? 'border-blue-500 bg-blue-500' : 'border-slate-300'
              }`}>
                {formData.conditions.includes(condition) && <div className="w-2 h-2 bg-white rounded-full" />}
              </div>
            </div>
          ))}
        </div>

        <Button type="submit" className="w-full py-3 text-lg shadow-blue-500/30">
          View Plans <ChevronRight className="ml-2 h-5 w-5" />
        </Button>
      </form>
    </div>
  );
};