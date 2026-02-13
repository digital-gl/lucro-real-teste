import React, { useState } from 'react';
import PageHeader from '@/components/PageHeader';
import Card from '@/components/ui/Card';
import Input from '@/components/ui/Input';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { formatCurrency } from '@/utils/format';

const RevenueSeparator = () => {
    const [revenue, setRevenue] = useState(10000); // Default value

    // Fixed allocation percentages logic (simplified for mvp, could be editable)
    const allocation = {
        costs: 0.40, // 40%
        reserve: 0.20, // 20%
        reinvestment: 0.20, // 20%
        profit: 0.20 // 20%
    };

    const data = [
        { name: 'Custos', value: revenue * allocation.costs, color: '#f43f5e' },
        { name: 'Reserva', value: revenue * allocation.reserve, color: '#eab308' },
        { name: 'Reinvestimento', value: revenue * allocation.reinvestment, color: '#3b82f6' },
        { name: 'Lucro Pessoal', value: revenue * allocation.profit, color: '#10b981' },
    ];

    return (
        <div className="revenue-separator-page">
            <PageHeader title="Separador de Receita" />

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <Card title="Definir Receita">
                        <Input
                            label="Receita Total (R$)"
                            type="number"
                            value={revenue}
                            onChange={(e) => setRevenue(parseFloat(e.target.value) || 0)}
                        />
                        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '1rem' }}>
                            Baseado no método de divisão proporcional para saúde financeira.
                        </p>
                    </Card>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        {data.map((item, index) => (
                            <Card key={index} className="allocation-card" style={{ borderColor: item.color }}>
                                <p style={{ color: item.color, fontWeight: '600', fontSize: '0.9rem' }}>{item.name}</p>
                                <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{formatCurrency(item.value)}</h3>
                            </Card>
                        ))}
                    </div>
                </div>

                <Card title="Distribuição Visual" style={{ minHeight: '400px' }}>
                    <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie
                                data={data}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={80}
                                paddingAngle={5}
                                dataKey="value"
                            >
                                {data.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                                ))}
                            </Pie>
                            <Tooltip
                                formatter={(value) => formatCurrency(value)}
                                contentStyle={{
                                    backgroundColor: 'var(--bg-card)',
                                    borderColor: 'var(--border-color)',
                                    borderRadius: '8px'
                                }}
                            />
                            <Legend verticalAlign="bottom" height={36} />
                        </PieChart>
                    </ResponsiveContainer>
                </Card>
            </div>
        </div>
    );
};

export default RevenueSeparator;
