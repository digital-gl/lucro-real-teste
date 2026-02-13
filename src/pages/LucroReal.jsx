import React, { useState, useEffect } from 'react';
import PageHeader from '@/components/PageHeader';
import Card from '@/components/ui/Card';
import Input from '@/components/ui/Input';
import { formatCurrency, formatPercentage } from '@/utils/format';
import { TrendingDown, TrendingUp, DollarSign } from 'lucide-react';

const LucroReal = () => {
    const [values, setValues] = useState({
        revenue: 0,
        fixedCosts: 0,
        variableCosts: 0,
        taxes: 0
    });

    const [results, setResults] = useState({
        netProfit: 0,
        margin: 0
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        // Simple parsing, in production use a better mask
        setValues(prev => ({ ...prev, [name]: parseFloat(value) || 0 }));
    };

    useEffect(() => {
        const totalCosts = values.fixedCosts + values.variableCosts + values.taxes;
        const net = values.revenue - totalCosts;
        const margin = values.revenue > 0 ? (net / values.revenue) * 100 : 0;

        setResults({ netProfit: net, margin });
    }, [values]);

    return (
        <div className="lucro-real-page">
            <PageHeader title="Lucro Real" />

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                <Card title="Entrada de Dados">
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <Input
                            label="Receita Mensal (R$)"
                            name="revenue"
                            type="number"
                            placeholder="0.00"
                            onChange={handleChange}
                        />
                        <Input
                            label="Custos Fixos (R$)"
                            name="fixedCosts"
                            type="number"
                            placeholder="0.00"
                            onChange={handleChange}
                        />
                        <Input
                            label="Custos Variáveis (R$)"
                            name="variableCosts"
                            type="number"
                            placeholder="0.00"
                            onChange={handleChange}
                        />
                        <Input
                            label="Impostos (R$)"
                            name="taxes"
                            type="number"
                            placeholder="0.00"
                            onChange={handleChange}
                        />
                    </div>
                </Card>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <Card className="result-card" style={{ background: 'var(--accent-gradient)', borderColor: 'transparent' }}>
                        <div style={{ textAlign: 'center', color: 'white' }}>
                            <p style={{ opacity: 0.8, marginBottom: '0.5rem' }}>Lucro Líquido</p>
                            <h2 style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>
                                {formatCurrency(results.netProfit)}
                            </h2>
                        </div>
                    </Card>

                    <Card title="Indicadores">
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <div style={{
                                padding: '1rem',
                                background: 'var(--bg-secondary)',
                                borderRadius: '8px',
                                textAlign: 'center'
                            }}>
                                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Margem de Lucro</p>
                                <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: results.margin > 0 ? 'var(--success)' : 'var(--danger)' }}>
                                    {results.margin.toFixed(1)}%
                                </p>
                            </div>
                            <div style={{
                                padding: '1rem',
                                background: 'var(--bg-secondary)',
                                borderRadius: '8px',
                                textAlign: 'center'
                            }}>
                                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Custo Total</p>
                                <p style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>
                                    {formatCurrency(values.fixedCosts + values.variableCosts + values.taxes)}
                                </p>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default LucroReal;
