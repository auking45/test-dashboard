import React, { useState, useEffect } from 'react';
import { Shield, Activity, CheckCircle, XCircle, AlertTriangle } from 'lucide-react';
import PerformanceChart from './PerformanceChart';

const Dashboard = () => {
    const [manifest, setManifest] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedModel, setSelectedModel] = useState(null);
    const [historyData, setHistoryData] = useState([]);

    useEffect(() => {
        const fetchManifest = async () => {
            try {
                const response = await fetch(`${import.meta.env.BASE_URL}data/manifest.json`);
                if (!response.ok) throw new Error('Failed to load manifest data.');
                const data = await response.json();
                setManifest(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchManifest();
    }, []);

    useEffect(() => {
        if (!selectedModel) return;
        const fetchHistory = async () => {
            try {
                const response = await fetch(`${import.meta.env.BASE_URL}data/${selectedModel}/history.json`);
                if (!response.ok) throw new Error('History Data fetch failed');
                const data = await response.json();
                setHistoryData(data);
            } catch (err) {
                console.error(err);
                setHistoryData([]);
            }
        };
        fetchHistory();
    }, [selectedModel]);

    if (loading) return <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">Loading data...</div>;
    if (error) return <div className="min-h-screen bg-gray-900 text-red-400 flex items-center justify-center"><AlertTriangle className="mr-2" /> {error}</div>;

    return (
        <div className="min-h-screen bg-gray-900 text-gray-100 p-8 font-sans">
            <header className="mb-8">
                <h1 className="text-3xl font-bold flex items-center gap-3">
                    <Shield className="text-blue-500 w-8 h-8" />
                    GitOps Security & Performance
                </h1>
                <p className="text-gray-400 mt-2 ml-11">Last updated: {new Date(manifest.lastUpdated).toLocaleString()}</p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                {/* Sidebar Model List */}
                <div className="lg:col-span-1 space-y-4">
                    <h2 className="text-xl font-semibold mb-4 text-gray-200 border-b border-gray-700 pb-2">Target Models</h2>
                    {manifest.models.map((model) => (
                        <button
                            key={model.name}
                            onClick={() => setSelectedModel(model.name)}
                            className={`w-full text-left p-4 rounded-lg flex items-center justify-between transition-colors ${selectedModel === model.name ? 'bg-blue-600 shadow-md' : 'bg-gray-800 hover:bg-gray-700'
                                }`}
                        >
                            <span className="font-medium">{model.name}</span>
                            {model.status === 'Pass' ? (
                                <CheckCircle className="text-green-400 w-5 h-5" />
                            ) : (
                                <XCircle className="text-red-400 w-5 h-5" />
                            )}
                        </button>
                    ))}
                </div>

                {/* Main Chart View */}
                <div className="lg:col-span-3">
                    {selectedModel ? (
                        <div className="bg-gray-800 rounded-lg p-6 shadow-lg border border-gray-700">
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-2xl font-semibold flex items-center gap-2">
                                    <Activity className="text-blue-400" />
                                    {selectedModel} Detailed Metrics
                                </h2>
                                <span className="px-3 py-1 bg-gray-700 text-sm rounded-full text-gray-300">
                                    {historyData.length} days of data
                                </span>
                            </div>

                            <div className="grid grid-cols-2 gap-4 mb-6">
                                <div className="bg-gray-900 p-4 rounded-lg border border-gray-700">
                                    <p className="text-sm text-gray-400">Latest Pass Rate</p>
                                    <p className="text-2xl font-bold text-gray-100">
                                        {historyData.length > 0 ? historyData[historyData.length - 1].passRate : '-'}%
                                    </p>
                                </div>
                                <div className="bg-gray-900 p-4 rounded-lg border border-gray-700">
                                    <p className="text-sm text-gray-400">Latest Status</p>
                                    <p className={`text-2xl font-bold ${historyData[historyData.length - 1]?.status === 'Pass' ? 'text-green-400' : 'text-red-400'}`}>
                                        {historyData.length > 0 ? historyData[historyData.length - 1].status : '-'}
                                    </p>
                                </div>
                            </div>

                            <PerformanceChart data={historyData} />
                        </div>
                    ) : (
                        <div className="bg-gray-800 rounded-lg p-6 flex items-center justify-center h-[500px] text-gray-500 border border-dashed border-gray-700">
                            Select a target model from the left to view detailed data.
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
