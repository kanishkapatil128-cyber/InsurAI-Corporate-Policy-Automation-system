import React from 'react';
import { Mail, Phone, MapPin, HelpCircle, MessageSquare } from 'lucide-react';
import { Button } from '../components/Button';

const faqs = [
  { q: "How do I file a reimbursement claim?", a: "You can file a claim through our app by navigating to the 'Claims' section, uploading your hospital bills and discharge summary. The process takes about 5 minutes." },
  { q: "What is the waiting period for pre-existing diseases?", a: "The waiting period depends on the plan you choose. Typically, it ranges from 2 to 4 years. Check the 'Plan Details' section for specific information." },
  { q: "Are COVID-19 treatments covered?", a: "Yes, all our health insurance plans cover COVID-19 hospitalization expenses as per the policy terms and conditions." },
  { q: "Can I increase my sum insured later?", a: "Yes, you can request an increase in the sum insured at the time of policy renewal, subject to underwriting guidelines." }
];

export const Support = () => {
  return (
    <div className="max-w-5xl mx-auto py-8">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-slate-900 mb-4">How can we help you?</h1>
        <p className="text-slate-600">Browse topics, read FAQs, or contact our support team.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* FAQ Section */}
        <div className="lg:col-span-2 space-y-6">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <HelpCircle className="h-5 w-5 text-blue-600" /> Frequently Asked Questions
            </h2>
            <div className="space-y-4">
                {faqs.map((faq, idx) => (
                    <details key={idx} className="group bg-white p-4 rounded-xl border border-slate-200 open:ring-2 open:ring-blue-500/20 transition-all">
                        <summary className="font-medium text-slate-800 cursor-pointer list-none flex justify-between items-center">
                            {faq.q}
                            <span className="transition group-open:rotate-180">
                                <svg fill="none" height="24" shapeRendering="geometricPrecision" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
                            </span>
                        </summary>
                        <p className="text-slate-600 mt-3 text-sm leading-relaxed">{faq.a}</p>
                    </details>
                ))}
            </div>
        </div>

        {/* Contact Section */}
        <div className="space-y-6">
            <div className="bg-blue-600 text-white p-6 rounded-2xl shadow-lg">
                <h3 className="font-bold text-lg mb-4">Contact Us</h3>
                <div className="space-y-4 text-blue-100">
                    <div className="flex items-start gap-3">
                        <Phone className="h-5 w-5 mt-0.5" />
                        <div>
                            <p className="font-medium text-white">1800-MEDI-SURE</p>
                            <p className="text-xs">Mon-Sat, 9am - 9pm</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-3">
                        <Mail className="h-5 w-5 mt-0.5" />
                        <div>
                            <p className="font-medium text-white">support@medisure.com</p>
                            <p className="text-xs">Response within 24 hrs</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-3">
                        <MapPin className="h-5 w-5 mt-0.5" />
                        <div>
                            <p className="text-sm">123 Insurance Plaza, Tech Park, Bangalore 560103</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                    <MessageSquare className="h-5 w-5 text-blue-600" /> Send a Message
                </h3>
                <form className="space-y-3">
                    <input type="text" placeholder="Your Name" className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
                    <input type="email" placeholder="Your Email" className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
                    <textarea placeholder="How can we help?" rows={3} className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"></textarea>
                    <Button className="w-full" size="sm">Send Message</Button>
                </form>
            </div>
        </div>
      </div>
    </div>
  );
};