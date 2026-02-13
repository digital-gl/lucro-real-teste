import React, { useState } from 'react';
import { Sparkles, X } from 'lucide-react';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import { motion, AnimatePresence } from 'framer-motion';

const PageHeader = ({ title, children }) => {
    const [showAI, setShowAI] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleAIRequest = () => {
        if (showAI) {
            setShowAI(false);
            return;
        }

        setLoading(true);
        setShowAI(true);
        // Mock loading delay
        setTimeout(() => {
            setLoading(false);
        }, 1500);
    };

    return (
        <div className="page-header" style={{ marginBottom: '2rem' }}>
            <div className="header-top" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h1 style={{ fontSize: '2rem', fontWeight: 'bold' }}>{title}</h1>
                <div className="header-actions">
                    {children}
                </div>
            </div>

            {/* AI Analysis Trigger */}
            <div className="ai-analysis-trigger" style={{ marginBottom: showAI ? '1.5rem' : '0' }}>
                <Button
                    variant="secondary"
                    size="small"
                    icon={showAI ? X : Sparkles}
                    onClick={handleAIRequest}
                    className="ai-btn"
                    style={{
                        borderColor: '#FFD700',
                        color: '#FFD700',
                        background: showAI ? 'rgba(255, 215, 0, 0.1)' : 'rgba(255, 215, 0, 0.05)',
                        boxShadow: showAI ? '0 0 10px rgba(255, 215, 0, 0.2)' : 'none'
                    }}
                >
                    {showAI ? 'Fechar Análise' : 'Pedir análise da IA'}
                </Button>
            </div>

            <AnimatePresence>
                {showAI && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        style={{ overflow: 'hidden' }}
                    >
                        {loading ? (
                            <div style={{ padding: '1rem', color: 'var(--text-secondary)', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                                <Sparkles size={16} className="spin-animation" /> Analisando dados...
                            </div>
                        ) : (
                            <div style={{ display: 'grid', gap: '1rem', marginTop: '0.5rem' }}>
                                <Card style={{
                                    border: '1px solid #FFD700',
                                    background: 'linear-gradient(135deg, rgba(255, 215, 0, 0.05) 0%, rgba(0,0,0,0) 100%)'
                                }}>
                                    <div style={{ display: 'flex', gap: '0.8rem', alignItems: 'start' }}>
                                        <Sparkles size={20} color="#FFD700" style={{ marginTop: '3px' }} />
                                        <div>
                                            <h4 style={{ color: '#FFD700', fontWeight: 'bold', marginBottom: '0.5rem' }}>Insight Estratégico</h4>
                                            <p style={{ fontSize: '0.95rem', color: 'var(--text-primary)' }}>
                                                Identificamos uma oportunidade de aumentar sua margem em <strong>5%</strong> reduzindo custos variáveis.
                                                Sua receita está estável, mas o lucro pode ser otimizado renegociando fornecedores.
                                            </p>
                                        </div>
                                    </div>
                                </Card>

                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem' }}>
                                    <Card style={{ borderLeft: '3px solid #FFD700' }}>
                                        <h5 style={{ color: '#FFD700', fontWeight: 'bold', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Recomendação 1</h5>
                                        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                                            Revise a precificação do serviço de "Consultoria", pois está 10% abaixo da média do mercado.
                                        </p>
                                    </Card>
                                    <Card style={{ borderLeft: '3px solid #FFD700' }}>
                                        <h5 style={{ color: '#FFD700', fontWeight: 'bold', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Recomendação 2</h5>
                                        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                                            Aumente o investimento em reinvestimento para 25% no próximo mês para acelerar o crescimento.
                                        </p>
                                    </Card>
                                </div>
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
            <style>{`
        .spin-animation {
          animation: spin 2s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
        </div>
    );
};

export default PageHeader;
