import React, { useState } from 'react';
import PageHeader from '@/components/PageHeader';
import Card from '@/components/ui/Card';
import Input from '@/components/ui/Input';
import { formatCurrency } from '@/utils/format';
import { DollarSign } from 'lucide-react';

const PricingSimulator = () => {
    const [cost, setCost] = useState(0);
    const [margin, setMargin] = useState(30);

    const price = cost / (1 - (margin / 100));
    const profit = price - cost;

    return (
        <div className="pricing-simulator-page">
            <PageHeader title="Simulador de Precificação" />

            <div style={{ maxWidth: '600px', margin: '0 auto' }}>
                <Card title="Calculadora de Preço Ideal">
                    <Input
                        label="Custo do Produto/Serviço (R$)"
                        type="number"
                        value={cost}
                        onChange={(e) => setCost(parseFloat(e.target.value) || 0)}
                        placeholder="0.00"
                    />
                    <Input
                        label="Margem de Lucro Desejada (%)"
                        type="number"
                        value={margin}
                        onChange={(e) => setMargin(parseFloat(e.target.value) || 0)}
                        placeholder="30"
                    />

                    <div style={{ marginTop: '2rem', paddingTop: '2rem', borderTop: '1px solid var(--border-color)' }}>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', textAlign: 'center' }}>
                            <div>
                                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Preço de Venda</p>
                                <h2 style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>
                                    {formatCurrency(price || 0)}
                                </h2>
                            </div>
                            <div>
                                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Lucro Unitário</p>
                                <h2 style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--success)' }}>
                                    {formatCurrency(profit || 0)}
                                </h2>
                            </div>
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default PricingSimulator;
