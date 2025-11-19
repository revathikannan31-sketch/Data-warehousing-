import React, { useState, useEffect } from 'react';
import { Experiment, Tab } from '../types';
import { GoogleGenAI } from "@google/genai";

interface Props {
  experiment: Experiment;
  onBack: () => void;
}

const ExperimentWorkspace: React.FC<Props> = ({ experiment, onBack }) => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.MANUAL);
  const [copySuccess, setCopySuccess] = useState<string | null>(null);
  const [aiResponse, setAiResponse] = useState<string>("");
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [userQuestion, setUserQuestion] = useState("");
  const [apiKeyMissing, setApiKeyMissing] = useState(false);

  // OLAP Simulation State
  const [olapFilter, setOlapFilter] = useState({ year: 'All', product: 'All' });
  
  // OLTP Simulation State
  const [balance, setBalance] = useState(1000);
  const [logs, setLogs] = useState<string[]>([]);

  useEffect(() => {
     if (!process.env.API_KEY) {
         setApiKeyMissing(true);
     }
  }, []);

  const handleCopy = (text: string, name: string) => {
    navigator.clipboard.writeText(text);
    setCopySuccess(name);
    setTimeout(() => setCopySuccess(null), 2000);
  };

  const askAi = async () => {
    if (!userQuestion.trim()) return;
    if (apiKeyMissing) {
        setAiResponse("API Key is missing. Cannot consult AI.");
        return;
    }
    setIsAiLoading(true);
    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const model = ai.models.getGenerativeModel({ 
            model: 'gemini-2.5-flash',
            systemInstruction: `You are a helpful Teaching Assistant for a Data Warehousing virtual lab. The student is currently working on Experiment ${experiment.id}: "${experiment.title}". Objective: "${experiment.objective}". Provide brief, helpful answers to clarify concepts or explain the procedure. Do not just give the answer if it's a quiz.`
        });
        
        const result = await model.generateContent({
            contents: [{ role: 'user', parts: [{ text: userQuestion }] }]
        });
        
        setAiResponse(result.response.text());
    } catch (error) {
        setAiResponse("Error connecting to AI Assistant. Please try again.");
        console.error(error);
    } finally {
        setIsAiLoading(false);
    }
  };

  // Simulation Renders
  const renderSimulation = () => {
    if (experiment.category === 'OLAP/OLTP' && experiment.title.includes('OLAP')) {
        const data = [
            { yr: '2023', prod: 'Electronics', sales: 5000 },
            { yr: '2023', prod: 'Clothing', sales: 3000 },
            { yr: '2022', prod: 'Electronics', sales: 4500 },
            { yr: '2022', prod: 'Clothing', sales: 2800 },
        ];
        const filtered = data.filter(d => 
            (olapFilter.year === 'All' || d.yr === olapFilter.year) &&
            (olapFilter.product === 'All' || d.prod === olapFilter.product)
        );
        const total = filtered.reduce((acc, curr) => acc + curr.sales, 0);

        return (
            <div className="p-6 bg-white rounded border border-slate-200">
                <h3 className="font-bold mb-4">OLAP Cube Simulator</h3>
                <div className="flex gap-4 mb-4">
                    <div className="space-y-1">
                        <label className="text-xs uppercase font-bold text-slate-500">Slice (Year)</label>
                        <select className="block w-full border rounded p-1" value={olapFilter.year} onChange={e => setOlapFilter({...olapFilter, year: e.target.value})}>
                            <option value="All">All</option>
                            <option value="2023">2023</option>
                            <option value="2022">2022</option>
                        </select>
                    </div>
                    <div className="space-y-1">
                         <label className="text-xs uppercase font-bold text-slate-500">Dice (Product)</label>
                        <select className="block w-full border rounded p-1" value={olapFilter.product} onChange={e => setOlapFilter({...olapFilter, product: e.target.value})}>
                            <option value="All">All</option>
                            <option value="Electronics">Electronics</option>
                            <option value="Clothing">Clothing</option>
                        </select>
                    </div>
                </div>
                <div className="bg-slate-50 p-4 rounded">
                    <p className="text-sm text-slate-600 mb-2">Aggregated View (Roll-up):</p>
                    <table className="w-full text-sm text-left">
                        <thead><tr className="border-b"><th className="pb-2">Year</th><th className="pb-2">Product</th><th className="pb-2">Sales</th></tr></thead>
                        <tbody>
                            {filtered.map((r, i) => (
                                <tr key={i} className="border-b last:border-0"><td className="py-2">{r.yr}</td><td className="py-2">{r.prod}</td><td className="py-2">${r.sales}</td></tr>
                            ))}
                        </tbody>
                        <tfoot><tr><td colSpan={2} className="pt-2 font-bold text-right">Total:</td><td className="pt-2 font-bold">${total}</td></tr></tfoot>
                    </table>
                </div>
            </div>
        );
    }

    if (experiment.category === 'OLAP/OLTP' && experiment.title.includes('OLTP')) {
        const txn = (type: 'credit' | 'debit', amount: number) => {
            if (type === 'debit' && balance < amount) {
                setLogs(p => [`[FAIL] Insufficient funds for debit $${amount}`, ...p]);
                return;
            }
            setBalance(p => type === 'credit' ? p + amount : p - amount);
            setLogs(p => [`[SUCCESS] ${type.toUpperCase()} $${amount}. New Balance: ${type === 'credit' ? balance + amount : balance - amount}`, ...p]);
        };
        return (
            <div className="p-6 bg-white rounded border border-slate-200">
                <h3 className="font-bold mb-4">OLTP Transaction Simulator (ACID)</h3>
                <div className="flex items-center gap-4 mb-6">
                    <div className="text-3xl font-mono font-bold text-green-600">${balance}</div>
                    <div className="space-x-2">
                        <button onClick={() => txn('credit', 100)} className="px-3 py-1 bg-green-100 text-green-700 rounded hover:bg-green-200 text-sm">+ Credit $100</button>
                        <button onClick={() => txn('debit', 100)} className="px-3 py-1 bg-red-100 text-red-700 rounded hover:bg-red-200 text-sm">- Debit $100</button>
                    </div>
                </div>
                <div className="bg-slate-900 text-green-400 p-4 rounded font-mono text-xs h-48 overflow-y-auto">
                    {logs.length === 0 ? <span className="text-slate-500">// Transaction logs will appear here...</span> : logs.map((l, i) => <div key={i}>{l}</div>)}
                </div>
            </div>
        );
    }

    return (
        <div className="p-12 text-center border border-dashed border-slate-300 rounded bg-slate-50">
            <p className="text-slate-500 italic">Interactive simulation not available for this theory-heavy experiment.</p>
            <p className="text-sm text-slate-400 mt-2">Please follow the procedure using the external tools listed (WEKA, SQL, Draw.io).</p>
        </div>
    );
  };

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <header className="border-b border-slate-200 px-6 py-4 flex items-center justify-between bg-white shrink-0">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 hover:bg-slate-100 rounded-full transition-colors" title="Back to Dashboard">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-500" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
            </svg>
          </button>
          <div>
            <h2 className="text-xl font-bold text-slate-800">{experiment.title}</h2>
            <p className="text-sm text-slate-500">Experiment {experiment.id} • {experiment.category}</p>
          </div>
        </div>
        <div className="flex gap-2">
            <button 
                onClick={() => setActiveTab(Tab.MANUAL)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === Tab.MANUAL ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:bg-slate-50'}`}
            >
                Lab Manual
            </button>
            <button 
                onClick={() => setActiveTab(Tab.WORKSPACE)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === Tab.WORKSPACE ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:bg-slate-50'}`}
            >
                Simulation
            </button>
            {experiment.datasets && (
                <button 
                    onClick={() => setActiveTab(Tab.DATASETS)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === Tab.DATASETS ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:bg-slate-50'}`}
                >
                    Datasets
                </button>
            )}
        </div>
      </header>

      {/* Content */}
      <main className="flex-grow overflow-hidden flex">
        {/* Main Scrollable Area */}
        <div className="flex-grow overflow-y-auto p-6">
            {activeTab === Tab.MANUAL && (
                <div className="max-w-3xl mx-auto space-y-8">
                    <section>
                        <h3 className="text-lg font-bold text-slate-800 mb-3 border-b pb-2">Objective</h3>
                        <p className="text-slate-700 leading-relaxed">{experiment.objective}</p>
                    </section>
                    <section>
                        <h3 className="text-lg font-bold text-slate-800 mb-3 border-b pb-2">Tools Required</h3>
                        <div className="bg-slate-50 p-3 rounded text-slate-700 font-mono text-sm border border-slate-200">
                            {experiment.tools}
                        </div>
                    </section>
                    <section>
                        <h3 className="text-lg font-bold text-slate-800 mb-3 border-b pb-2">Procedure</h3>
                        <ol className="list-decimal list-outside ml-5 space-y-4 text-slate-700">
                            {experiment.procedure.map((step, idx) => (
                                <li key={idx} className="pl-2">{step}</li>
                            ))}
                        </ol>
                    </section>
                </div>
            )}

            {activeTab === Tab.DATASETS && experiment.datasets && (
                <div className="max-w-4xl mx-auto grid gap-8">
                    {experiment.datasets.map((ds, idx) => (
                        <div key={idx} className="bg-slate-50 rounded-lg border border-slate-200 overflow-hidden">
                            <div className="bg-white border-b border-slate-200 px-4 py-3 flex justify-between items-center">
                                <span className="font-mono font-bold text-slate-700">{ds.name}</span>
                                <button 
                                    onClick={() => handleCopy(ds.content, ds.name)}
                                    className="text-xs bg-indigo-50 text-indigo-600 px-2 py-1 rounded hover:bg-indigo-100 font-medium"
                                >
                                    {copySuccess === ds.name ? 'Copied!' : 'Copy to Clipboard'}
                                </button>
                            </div>
                            <pre className="p-4 overflow-x-auto text-xs font-mono text-slate-600 leading-normal max-h-96">
                                {ds.content}
                            </pre>
                        </div>
                    ))}
                </div>
            )}

            {activeTab === Tab.WORKSPACE && (
                <div className="max-w-3xl mx-auto">
                    {renderSimulation()}
                </div>
            )}
        </div>

        {/* AI Assistant Sidebar */}
        <div className="w-80 border-l border-slate-200 bg-slate-50 flex flex-col shrink-0">
            <div className="p-4 border-b border-slate-200 bg-white">
                <h3 className="font-bold text-indigo-600 flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    Lab Assistant
                </h3>
                <p className="text-xs text-slate-500 mt-1">Powered by Gemini 2.5</p>
            </div>
            <div className="flex-grow p-4 overflow-y-auto space-y-4">
                {aiResponse && (
                    <div className="bg-white p-3 rounded-lg shadow-sm border border-slate-100 text-sm text-slate-700">
                        <span className="font-bold block mb-1 text-indigo-600">AI:</span>
                        {aiResponse}
                    </div>
                )}
                {!aiResponse && !isAiLoading && (
                    <div className="text-center text-slate-400 text-sm mt-10">
                        <p>Have a question about {experiment.title}?</p>
                        <p className="mt-2 text-xs">Ask me about the procedure, tools, or concepts.</p>
                    </div>
                )}
                {isAiLoading && (
                    <div className="flex justify-center py-4">
                         <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-indigo-600"></div>
                    </div>
                )}
            </div>
            <div className="p-4 bg-white border-t border-slate-200">
                <div className="flex gap-2">
                    <input 
                        type="text"
                        value={userQuestion}
                        onChange={(e) => setUserQuestion(e.target.value)}
                        placeholder="Ask a question..."
                        onKeyPress={(e) => e.key === 'Enter' && askAi()}
                        className="flex-grow text-sm border border-slate-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    <button 
                        onClick={askAi}
                        disabled={isAiLoading || !userQuestion}
                        className="bg-indigo-600 text-white rounded-md px-3 py-2 text-sm font-medium hover:bg-indigo-700 disabled:opacity-50 transition-colors"
                    >
                        Ask
                    </button>
                </div>
            </div>
        </div>
      </main>
    </div>
  );
};

export default ExperimentWorkspace;