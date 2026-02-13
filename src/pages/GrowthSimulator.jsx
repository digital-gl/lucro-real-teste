import React, { useState } from 'react';
import PageHeader from '@/components/PageHeader';
import Card from '@/components/ui/Card';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { formatCurrency } from '@/utils/format';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp } from 'lucide-react';

const GrowthSimulator = () => {
    const [currentRevenue, setCurrentRevenue] = useState(50000);
    const [growthRate, setGrowthRate] = useState(10); // 10% monthly
    const [projectionData, setProjectionData] = useState([]);

    const calculateGrowth = () => {
        let data = [];
        let revenue = currentRevenue;

        for (let i = 0; i <= 12; i++) {
            data.push({
                month: `Mês ${i}`,
                value: Math.round(revenue)
            });
            revenue = revenue * (1 + growthRate / 100);
        }
        setProjectionData(data);
    };

    // Initial calculation
    React.useEffect(() => {
        calculateGrowth();
    }, [currentRevenue, growthRate]);

    return (
        <div className="growth-simulator-page">
            <PageHeader title="Simulador de Crescimento" />

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <Card title="Parâmetros de Crescimento">
                        <Input
                            label="Faturamento Atual (R$)"
                            type="number"
                            value={currentRevenue}
                            onChange={(e) => setCurrentRevenue(parseFloat(e.target.value) || 0)}
                        />
                        <Input
                            label="Taxa de Crescimento Mensal (%)"
                            type="number"
                            value={growthRate}
                            onChange={(e) => setGrowthRate(parseFloat(e.target.value) || 0)}
                        />
                        <Button onClick={calculateGrowth} icon={TrendingUp} style={{ marginTop: '1rem', width: '100%' }}>
                            Atualizar Projeção
                        </Button>
                    </Card>

                    <Card title="Resumo da Projeção">
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                                <span style={{ color: 'var(--text-secondary)' }}>Em 3 Meses</span>
                                <span style={{ fontWeight: 'bold', color: 'var(--text-primary)' }}>
                                    {formatCurrency(projectionData[3]?.value || 0)}
                                </span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                                <span style={{ color: 'var(--text-secondary)' }}>Em 6 Meses</span>
                                <span style={{ fontWeight: 'bold', color: 'var(--text-primary)' }}>
                                    {formatCurrency(projectionData[6]?.value || 0)}
                                </span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span style={{ color: 'var(--text-secondary)' }}>Em 12 Meses</span>
                                <span style={{ fontWeight: 'bold', color: 'var(--success)' }}>
                                    {formatCurrency(projectionData[12]?.value || 0)}
                                </span>
                            </div>
                        </div>
                    </Card>
                </div>

                <Card title="Curva de Crescimento" style={{ minHeight: '400px' }}>
                    <ResponsiveContainer width="100%" height={350}>
                        <AreaChart data={projectionData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                            <defs>
                                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="var(--accent-base)" stopOpacity={0.8} />
                                    <stop offset="95%" stopColor="var(--accent-base)" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" />
                            <XAxis dataKey="month" hide />
                            <YAxis
                                tickFormatter={(value) => `R$${value / 1000}k`}
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: 'var(--text-secondary)', fontSize: 12 }}
                            />
                            <Tooltip
                                formatter={(value) => formatCurrency(value)}
                                contentStyle={{
                                    backgroundColor: 'var(--bg-card)',
                                    borderColor: 'var(--border-color)',
                                    borderRadius: '8px'
                                }}
                            />
                            <Area
                                type="monotone"
                                dataKey="value"
                                stroke="var(--accent-base)"
                                fillOpacity={1}
                                fill="url(#colorValue)"
                                animationDuration={2000}
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </Card>
            </div>
        </div>
    );
};

export default GrowthSimulator;
