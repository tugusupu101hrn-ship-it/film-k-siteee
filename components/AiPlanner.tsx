import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Loader2, Lightbulb } from 'lucide-react';
<<<<<<< HEAD
import { Button } from './Button'; 
import { generateVideoStrategy } from '../geminiService'; // パスを修正
=======
import { Button } from './Button'; // './ui/Button' ではなく './Button' に修正
import { generateVideoStrategy } from '../services/geminiService';
>>>>>>> 4c9986b422f52ed92a1dcf89d2991333020056b0
import { PlannerFormData, StrategyResponse } from '../types';

export const AiPlanner: React.FC = () => {
  const [formData, setFormData] = useState<PlannerFormData>({
    companyName: '', industry: '', coreValue: '', targetAudience: ''
  });
  const [result, setResult] = useState<StrategyResponse | null>(null);
  const [loading, setLoading] = useState(false);
<<<<<<< HEAD
=======

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
>>>>>>> 4c9986b422f52ed92a1dcf89d2991333020056b0

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await generateVideoStrategy(formData);
      setResult(data);
<<<<<<< HEAD
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  return (
    <section id="ai-planner" className="py-24 bg-wood-100">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-bold text-wood-900">AIコンセプトプランナー</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-12">
            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-lg">
              <Button type="submit" disabled={loading} className="w-full">
                {loading ? <Loader2 className="animate-spin" /> : '企画を生成する'}
              </Button>
            </form>
            {result && (
              <div className="bg-wood-900 text-white p-8 rounded-2xl">
                <h3 className="flex items-center gap-2"><Lightbulb /> 提案プラン</h3>
                <p className="mt-4">{result.concept}</p>
              </div>
            )}
          </div>
=======
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-24 bg-wood-100 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
                <div className="inline-flex items-center justify-center p-3 bg-wood-700 text-white rounded-2xl mb-4 shadow-lg">
                    <Sparkles className="w-6 h-6" />
                </div>
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-wood-900 mb-4">AIコンセプトプランナー</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-start">
                <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-xl">
                    <div className="space-y-5">
                        <div>
                            <label className="block text-sm font-medium text-wood-800 mb-1.5">企業名</label>
                            <input type="text" name="companyName" required value={formData.companyName} onChange={handleInputChange} className="w-full px-4 py-2.5 bg-wood-50 border border-wood-200 rounded-lg" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-wood-800 mb-1.5">業界</label>
                            <input type="text" name="industry" required value={formData.industry} onChange={handleInputChange} className="w-full px-4 py-2.5 bg-wood-50 border border-wood-200 rounded-lg" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-wood-800 mb-1.5">強み</label>
                            <textarea name="coreValue" required value={formData.coreValue} onChange={handleInputChange} rows={3} className="w-full px-4 py-2.5 bg-wood-50 border border-wood-200 rounded-lg resize-none" />
                        </div>
                        <Button type="submit" disabled={loading} className="w-full">
                            {loading ? <Loader2 className="animate-spin" /> : '企画を生成する'}
                        </Button>
                    </div>
                </form>

                <AnimatePresence>
                    {result && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-wood-900 text-white p-8 rounded-2xl shadow-2xl">
                            <h3 className="text-xl font-bold mb-6 flex items-center gap-2"><Lightbulb className="text-wood-300" />提案プラン</h3>
                            <div className="space-y-4">
                                <div><p className="text-xs text-wood-400 font-bold uppercase">CONCEPT</p><p>{result.concept}</p></div>
                                <div><p className="text-xs text-wood-400 font-bold uppercase">STORYLINE</p>
                                  <ul className="list-disc list-inside text-sm text-wood-200">
                                    {result.storyline.map((s, i) => <li key={i}>{s}</li>)}
                                  </ul>
                                </div>
                            </div>
                        </motion.div>
                    )}
                 </AnimatePresence>
            </div>
>>>>>>> 4c9986b422f52ed92a1dcf89d2991333020056b0
        </div>
      </div>
    </section>
  );
};