import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Download, Home } from 'lucide-react';
import { Button } from '../../components/Button';

export const Success = () => {
  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-lg w-full text-center border border-slate-100">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
          <CheckCircle className="h-10 w-10 text-green-600" />
        </div>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Thank You!</h1>
        <p className="text-lg text-slate-600 mb-6">
            Your MediSure health insurance proposal has been submitted successfully.
        </p>
        
        <div className="bg-slate-50 rounded-lg p-4 mb-8 text-left text-sm border border-slate-200">
            <div className="flex justify-between mb-2">
                <span className="text-slate-500">Reference ID:</span>
                <span className="font-mono font-medium">MS-{Math.floor(Math.random() * 1000000)}</span>
            </div>
             <div className="flex justify-between">
                <span className="text-slate-500">Status:</span>
                <span className="text-green-600 font-medium">Policy Issued</span>
            </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button variant="outline" className="w-full sm:w-auto">
                <Download className="mr-2 h-4 w-4" /> Download Policy
            </Button>
            <Link to="/" className="w-full sm:w-auto">
                <Button className="w-full">
                    <Home className="mr-2 h-4 w-4" /> Go Home
                </Button>
            </Link>
        </div>
      </div>
    </div>
  );
};