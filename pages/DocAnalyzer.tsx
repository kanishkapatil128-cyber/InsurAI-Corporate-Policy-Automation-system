import React, { useState, useRef } from 'react';
import { Upload, FileText, AlertCircle, Loader2 } from 'lucide-react';
import { Button } from '../components/Button';
import { analyzeMedicalDocument } from '../services/geminiService';

export const DocAnalyzer = () => {
  const [image, setImage] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        // Remove the data URL prefix (e.g., "data:image/jpeg;base64,")
        const base64Data = base64String.split(',')[1];
        setImage(base64Data);
        setAnalysis(''); // Reset previous analysis
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!image) return;
    setIsLoading(true);
    try {
      const result = await analyzeMedicalDocument(
        image,
        "Analyze this medical document or image. Identify the key medical terms, diagnosis if any, or instructions. Summarize it in simple terms for a patient."
      );
      setAnalysis(result);
    } catch (error) {
      setAnalysis("Sorry, failed to analyze the document. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-slate-900 mb-4">AI Document Analyzer</h1>
        <p className="text-slate-600">Upload your prescription or medical report to get an instant AI summary.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Upload Section */}
        <div className="space-y-6">
          <div 
            onClick={() => fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-2xl h-64 flex flex-col items-center justify-center cursor-pointer transition-colors ${
              image ? 'border-blue-500 bg-blue-50' : 'border-slate-300 hover:border-blue-400 hover:bg-slate-50'
            }`}
          >
            {image ? (
              <div className="relative w-full h-full p-2">
                <img 
                  src={`data:image/jpeg;base64,${image}`} 
                  alt="Preview" 
                  className="w-full h-full object-contain rounded-xl"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity rounded-xl">
                    <p className="text-white font-medium">Click to change</p>
                </div>
              </div>
            ) : (
              <>
                <div className="bg-blue-100 p-4 rounded-full mb-4">
                    <Upload className="h-8 w-8 text-blue-600" />
                </div>
                <p className="font-medium text-slate-700">Click to upload document</p>
                <p className="text-xs text-slate-500 mt-2">JPG, PNG accepted</p>
              </>
            )}
            <input 
              type="file" 
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*"
              className="hidden"
            />
          </div>

          <Button 
            onClick={handleAnalyze}
            disabled={!image || isLoading}
            className="w-full py-3 text-lg"
          >
            {isLoading ? (
              <>
                <Loader2 className="animate-spin mr-2 h-5 w-5" /> Analyzing...
              </>
            ) : (
              <>
                <FileText className="mr-2 h-5 w-5" /> Analyze Document
              </>
            )}
          </Button>
        </div>

        {/* Result Section */}
        <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-6 min-h-[300px]">
          <h3 className="font-bold text-lg mb-4 flex items-center gap-2 text-slate-900">
            <div className="w-2 h-6 bg-blue-500 rounded-full"></div>
            Analysis Result
          </h3>
          
          {isLoading ? (
             <div className="h-full flex flex-col items-center justify-center text-slate-400 space-y-4">
                <div className="w-full max-w-xs space-y-3">
                    <div className="h-2 bg-slate-200 rounded w-3/4 animate-pulse"></div>
                    <div className="h-2 bg-slate-200 rounded w-full animate-pulse"></div>
                    <div className="h-2 bg-slate-200 rounded w-5/6 animate-pulse"></div>
                </div>
                <p className="text-sm">Gemini is reading your document...</p>
             </div>
          ) : analysis ? (
            <div className="prose prose-slate prose-sm max-w-none">
              <p className="whitespace-pre-wrap text-slate-700 leading-relaxed">{analysis}</p>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-slate-400 text-center p-4">
                <AlertCircle className="h-10 w-10 mb-2 opacity-20" />
                <p>Upload a document and click analyze to see insights here.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};