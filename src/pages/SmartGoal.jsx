import React, { useState, useEffect } from 'react';
import PageHeader from '@/components/PageHeader';
import Card from '@/components/ui/Card';
import Input from '@/components/ui/Input';
import { formatCurrency } from '@/utils/format';
import { Target, Calendar, TrendingUp } from 'lucide-react';

const SmartGoal = () => {
    const [targetNet, setTargetNet] = useState(10000);
    const [currentNet, setCurrentNet] = useState(3500);
    const [daysRemaining, setDaysRemaining] = useState(15);

    // Simplified reverse calculation: Assuming 20% margin
    const marginEstimate = 0.20;

    const requiredRevenue = targetNet / marginEstimate;
    const missingNet = Math.max(0, targetNet - currentNet);
    const dailyTarget = missingNet / daysRemaining;

    return (
        <div className="smart-goal-page">
            <PageHeader title="Meta Inteligente" />

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                <Card title="Definir Meta">
                    <Input
                        label="Quanto quero ganhar líquido? (R$)"
                        type="number"
                        value={targetNet}
                        onChange={(e) => setTargetNet(parseFloat(e.target.value) || 0)}
                    />
                    <Input
                        label="Quanto já ganhei líquido este mês? (R$)"
                        type="number"
                        value={currentNet}
                        onChange={(e) => setCurrentNet(parseFloat(e.target.value) || 0)}
                    />
                    <Input
                        label="Dias restantes no mês"
                        type="number"
                        value={daysRemaining}
                        onChange={(e) => setDaysRemaining(parseFloat(e.target.value) || 1)}
                    />
                </Card>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <Card style={{ background: 'var(--bg-secondary)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                            <div style={{
                                padding: '0.8rem',
                                background: 'var(--accent-gradient)',
                                borderRadius: '8px',
                                color: 'white'
                            }}>
                                <Target size={24} />
                            </div>
                            <h3 style={{ fontSize: '1.2rem' }}>Plano de Ação</h3>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <div className="goal-item" style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                                <span style={{ color: 'var(--text-secondary)' }}>Faturamento Necessário (Est. Margem 20%)</span>
                                <span style={{ fontWeight: 'bold' }}>{formatCurrency(requiredRevenue)}</span>
                            </div>
                            <div className="goal-item" style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                                <span style={{ color: 'var(--text-secondary)' }}>Falta para a meta</span>
                                <span style={{ fontWeight: 'bold', color: 'var(--warning)' }}>{formatCurrency(missingNet)}</span>
                            </div>
                            <div className="goal-item" style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span style={{ color: 'var(--text-secondary)' }}>Meta Diária (Restante)</span>
                                <span style={{ fontWeight: 'bold', color: 'var(--success)' }}>{formatCurrency(dailyTarget)}</span>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default SmartGoal;
