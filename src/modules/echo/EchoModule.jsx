// src/modules/echo/EchoModule.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { mistralApi } from '../../api/mistral';

const LoadingIndicator = () => (
    <div className="flex flex-col items-center justify-center gap-4 text-textSecondary">
        <RefreshCw className="w-8 h-8 animate-spin" />
        <p className="font-medium">L'IA analyse...</p>
    </div>
);

const EchoModule = () => {
    const navigate = useNavigate();
    const [state, setState, resetState] = useLocalStorage('echoModuleState', {
        stage: 'situation', // situation, choices, analysis
        situation: null,
        userChoice: null,
        analysis: null,
        responseOptions: [],
    });
    const [loading, setLoading] = useState(false);

    const fetchNewSituation = () => {
        setLoading(true);
        mistralApi.getEchoSituation().then(situation => {
            setState(prev => ({ ...prev, situation, stage: 'situation' }));
            setLoading(false);
        });
    };

    useEffect(() => {
        if (!state.situation) {
            fetchNewSituation();
        }
    }, []);

    const handleLived = async () => {
        setLoading(true);
        const { responseOptions } = await mistralApi.getEchoAnalysis(state.situation.id, null);
        setState(prev => ({ ...prev, stage: 'choices', responseOptions }));
        setLoading(false);
    };
    
    const handleNotLived = () => {
        fetchNewSituation();
    };

    const handleChoice = async (choice) => {
        setLoading(true);
        setState(prev => ({ ...prev, stage: 'analysis', userChoice: choice.text }));
        const analysisData = await mistralApi.getEchoAnalysis(state.situation.id, choice.id);
        setState(prev => ({ ...prev, analysis: analysisData }));
        setLoading(false);
    };
    
    const handleReset = () => {
        // We call the custom reset function from the hook
        resetState();
        // And then we fetch a new situation to start over
        fetchNewSituation();
    }

    const renderContent = () => {
        if (loading) return <LoadingIndicator />;

        switch (state.stage) {
            case 'situation':
                return state.situation && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
                        <p className="text-lg mb-8 italic text-textSecondary">"{state.situation.text}"</p>
                        <div className="flex gap-4 justify-center">
                            <button onClick={handleLived} className="px-6 py-2 bg-module-echo rounded-full font-bold text-textPrimary">Vécu</button>
                            <button onClick={handleNotLived} className="px-6 py-2 bg-gray-200 rounded-full font-bold text-textSecondary">Pas vécu</button>
                        </div>
                    </motion.div>
                );
            case 'choices':
                return state.responseOptions && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                        <h3 className="font-display text-xl mb-6 text-center">Comment aurais-tu tendance à réagir ?</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {state.responseOptions.map((opt) => (
                                <button key={opt.id} onClick={() => handleChoice(opt)} className="p-4 bg-white rounded-2xl text-left hover:bg-module-echo/50 transition-colors">
                                    {opt.text}
                                </button>
                            ))}
                        </div>
                    </motion.div>
                );
            case 'analysis':
                return state.analysis && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                        <div>
                            <h4 className="font-bold text-textSecondary mb-2">Votre réaction : "{state.userChoice}"</h4>
                            <p className="bg-white p-4 rounded-2xl">{state.analysis.analysis}</p>
                        </div>
                        <div>
                             <h4 className="font-bold text-textSecondary mb-2">Pensée alternative proposée :</h4>
                            <p className="bg-module-psia p-4 rounded-2xl">{state.analysis.alternative}</p>
                        </div>
                    </motion.div>
                );
            default:
                return null;
        }
    };

    return (
        <div className="max-w-2xl mx-auto">
            <div className="flex items-center justify-between mb-8">
                 <button onClick={() => navigate('/')} className="flex items-center gap-2 text-textSecondary hover:text-textPrimary">
                    <ArrowLeft />
                    Retour
                </button>
                <button onClick={handleReset} className="flex items-center gap-2 text-sm text-textSecondary hover:text-textPrimary">
                    <RefreshCw className="w-4 h-4"/>
                    Réinitialiser
                </button>
            </div>
            
            <div className="bg-module-echo/40 p-6 sm:p-10 rounded-4xl min-h-[300px] flex items-center justify-center">
                <AnimatePresence mode="wait">
                    {renderContent()}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default EchoModule;
