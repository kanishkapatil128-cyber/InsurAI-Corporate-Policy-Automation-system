import React from 'react';
import { Shield, Facebook, Twitter, Instagram, Mail, Phone } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="bg-blue-500 p-1 rounded">
                <Shield className="h-5 w-5 text-white" />
              </div>
              <span className="font-bold text-xl">MediSure</span>
            </div>
            <p className="text-slate-400 text-sm">
              Protecting your health with smarter, faster, and more reliable insurance solutions.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="text-slate-400 hover:text-white"><Facebook className="h-5 w-5" /></a>
              <a href="#" className="text-slate-400 hover:text-white"><Twitter className="h-5 w-5" /></a>
              <a href="#" className="text-slate-400 hover:text-white"><Instagram className="h-5 w-5" /></a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Insurance</h3>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li><a href="#" className="hover:text-white">Health Insurance</a></li>
              <li><a href="#" className="hover:text-white">Family Floater</a></li>
              <li><a href="#" className="hover:text-white">Senior Citizen</a></li>
              <li><a href="#" className="hover:text-white">Critical Illness</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li><a href="#" className="hover:text-white">File a Claim</a></li>
              <li><a href="#" className="hover:text-white">Track Claim</a></li>
              <li><a href="#" className="hover:text-white">Network Hospitals</a></li>
              <li><a href="#" className="hover:text-white">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <ul className="space-y-3 text-slate-400 text-sm">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4" /> <span>1800-MEDI-SURE</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4" /> <span>support@medisure.com</span>
              </li>
              <li>
                123 Insurance Plaza,<br />
                Tech Park, Bangalore 560103
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-800 mt-12 pt-8 text-center text-slate-500 text-sm">
          © {new Date().getFullYear()} MediSure Technologies. All rights reserved.
        </div>
      </div>
    </footer>
  );
};