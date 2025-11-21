import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Users, HeartPulse, AlertCircle, ArrowRight } from 'lucide-react';
import { Button } from '../components/Button';

const products = [
  {
    title: 'Individual Health Insurance',
    description: 'Comprehensive coverage for you. Protect yourself from rising medical costs.',
    icon: ShieldCheck,
    color: 'bg-blue-100 text-blue-600',
    features: ['Cashless Hospitalization', 'Annual Health Checkup', 'No Claim Bonus'],
  },
  {
    title: 'Family Floater Plans',
    description: 'One plan for your entire family. Cover spouse, children, and parents.',
    icon: Users,
    color: 'bg-green-100 text-green-600',
    features: ['Cover up to 6 members', 'Maternity Benefits', 'Restore Benefits'],
  },
  {
    title: 'Senior Citizen Health',
    description: 'Specialized care for your parents with coverage for pre-existing diseases.',
    icon: HeartPulse,
    color: 'bg-purple-100 text-purple-600',
    features: ['Shorter Waiting Periods', 'Ayush Treatment', 'Home Care'],
  },
  {
    title: 'Critical Illness Cover',
    description: 'Lump sum payout on diagnosis of critical illnesses like Cancer, Heart Attack.',
    icon: AlertCircle,
    color: 'bg-red-100 text-red-600',
    features: ['Covers 32 Illnesses', 'Tax Saving u/s 80D', 'Income Replacement'],
  },
];

export const Products = () => {
  return (
    <div className="py-8">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h1 className="text-3xl font-bold text-slate-900 mb-4">Our Insurance Products</h1>
        <p className="text-slate-600">Explore our range of health insurance plans designed to meet your specific needs.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {products.map((product, index) => (
          <div key={index} className="bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-lg transition-all p-8 flex flex-col">
            <div className={`w-14 h-14 rounded-xl ${product.color} flex items-center justify-center mb-6`}>
              <product.icon className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">{product.title}</h3>
            <p className="text-slate-600 mb-6 flex-grow">{product.description}</p>
            
            <div className="space-y-2 mb-8">
              {product.features.map((feature, i) => (
                <div key={i} className="flex items-center text-sm text-slate-500">
                  <div className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2"></div>
                  {feature}
                </div>
              ))}
            </div>

            <Link to="/flow/step1">
              <Button className="w-full" variant="outline">
                Check Plans <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};