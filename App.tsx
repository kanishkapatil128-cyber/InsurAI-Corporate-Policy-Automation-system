import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ChatBot } from './components/ChatBot';
import { Home } from './pages/Home';
import { Step1BasicDetails } from './pages/InsuranceFlow/Step1BasicDetails';
import { Step2MedicalHistory } from './pages/InsuranceFlow/Step2MedicalHistory';
import { Step3PlanComparison } from './pages/InsuranceFlow/Step3PlanComparison';
import { Step4Proposal } from './pages/InsuranceFlow/Step4Proposal';
import { Success } from './pages/InsuranceFlow/Success';
import { DocAnalyzer } from './pages/DocAnalyzer';
import { Products } from './pages/Products';
import { Claims } from './pages/Claims';
import { Support } from './pages/Support';
import { Login } from './pages/Auth/Login';
import { Signup } from './pages/Auth/Signup';
import { InsuranceProvider } from './context/InsuranceContext';
import { AuthProvider } from './context/AuthContext';

// Wrapper layout for pages that need consistent padding
const Layout = ({ children }: { children?: React.ReactNode }) => (
  <div className="min-h-screen bg-slate-50 pt-8 pb-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {children}
    </div>
  </div>
);

function App() {
  return (
    <AuthProvider>
      <InsuranceProvider>
        <Router>
          <div className="flex flex-col min-h-screen font-sans bg-slate-50 text-slate-900">
            <Navbar />
            
            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<Home />} />
                
                {/* Auth Routes */}
                <Route path="/login" element={<Layout><Login /></Layout>} />
                <Route path="/signup" element={<Layout><Signup /></Layout>} />

                {/* Main Features */}
                <Route path="/products" element={<Layout><Products /></Layout>} />
                <Route path="/claims" element={<Layout><Claims /></Layout>} />
                <Route path="/support" element={<Layout><Support /></Layout>} />
                
                {/* Insurance Flow Routes */}
                <Route path="/flow/step1" element={<Layout><Step1BasicDetails /></Layout>} />
                <Route path="/flow/step2" element={<Layout><Step2MedicalHistory /></Layout>} />
                <Route path="/flow/step3" element={<Layout><Step3PlanComparison /></Layout>} />
                <Route path="/flow/step4" element={<Layout><Step4Proposal /></Layout>} />
                <Route path="/flow/success" element={<Layout><Success /></Layout>} />

                {/* AI Tools */}
                <Route path="/analyze" element={<Layout><DocAnalyzer /></Layout>} />
              </Routes>
            </main>

            <ChatBot />
            <Footer />
          </div>
        </Router>
      </InsuranceProvider>
    </AuthProvider>
  );
}

export default App;