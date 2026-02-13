import React from 'react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell
} from 'recharts';
import { ArrowUp, ArrowDown, Activity, DollarSign, Target, TrendingUp } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { useTheme } from '@/context/ThemeContext';

const Dashboard = () => {
    const { theme } = useTheme();

    // Mock Data
    const kpis = [
        { label: 'Receita do Mês', value: 'R$ 45.200', change: '+12%', trend: 'up', icon: DollarSign },
        { label: 'Lucro Líquido', value: 'R$ 32.150', change: '+8%', trend: 'up', icon: TrendingUp },
        { label: 'Meta Atingida', value: '85%', change: '-2%', trend: 'down', icon: Target },
        { label: 'Crescimento', value: '15%', change: '+5%', trend: 'up', icon: Activity },
    ];

    const chartData = [
        { name: 'Set', revenue: 30000, profit: 20000 },
        { name: 'Out', revenue: 35000, profit: 22000 },
        { name: 'Nov', revenue: 32000, profit: 18000 },
        { name: 'Dez', revenue: 48000, profit: 35000 },
        { name: 'Jan', revenue: 42000, profit: 28000 },
        { name: 'Fev', revenue: 45200, profit: 32150 },
    ];

    // Determine chart colors based on theme
    const getBarColors = () => {
        // These calls use CSS variables defined in variables.css via standard CSS logic? 
        // No, Recharts needs hex strings usually, or strict CSS vars support is tricky. 
        // We'll map theme strings to hex setup or use CSS variables if Recharts supports it (it supports 'var(...)').
        return {
            revenue: 'var(--chart-primary)',
            profit: 'var(--chart-secondary)'
        };
    };

    const colors = getBarColors();

    return (
        <div className="dashboard-page">
            <PageHeader title="Dashboard" />

            {/* KPIs Grid */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '1.5rem',
                marginBottom: '2rem'
            }}>
                {kpis.map((kpi, index) => (
                    <Card key={index} delay={index * 0.1} className="kpi-card">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                            <div>
                                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                                    {kpi.label}
                                </p>
                                <h3 style={{ fontSize: '1.8rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>
                                    {kpi.value}
                                </h3>
                            </div>
                            <div style={{
                                background: 'var(--bg-secondary)',
                                padding: '0.5rem',
                                borderRadius: '8px',
                                color: 'var(--accent-base)'
                            }}>
                                <kpi.icon size={20} />
                            </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', marginTop: '1rem', gap: '0.5rem' }}>
                            <span style={{
                                color: kpi.trend === 'up' ? 'var(--success)' : 'var(--danger)',
                                display: 'flex', alignItems: 'center', fontSize: '0.85rem', fontWeight: '600'
                            }}>
                                {kpi.trend === 'up' ? <ArrowUp size={14} /> : <ArrowDown size={14} />}
                                {kpi.change}
                            </span>
                            <span style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>vs mês anterior</span>
                        </div>
                    </Card>
                ))}
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '1.5rem'
            }}>
                {/* Main Chart */}
                <Card title="Receita vs Lucro" className="chart-card" style={{ gridColumn: 'span 2' }}>
                    <div style={{ height: '300px', width: '100%', marginTop: '1rem' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" />
                                <XAxis
                                    dataKey="name"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: 'var(--text-secondary)', fontSize: 12 }}
                                    dy={10}
                                />
                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: 'var(--text-secondary)', fontSize: 12 }}
                                />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: 'var(--bg-card)',
                                        borderColor: 'var(--border-color)',
                                        borderRadius: '8px',
                                        color: 'var(--text-primary)'
                                    }}
                                    cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                                />
                                <Bar dataKey="revenue" fill="var(--chart-primary)" radius={[4, 4, 0, 0]} animationDuration={1500} />
                                <Bar dataKey="profit" fill="var(--chart-secondary)" radius={[4, 4, 0, 0]} animationDuration={1500} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </Card>

                {/* Insights & Health */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <Card title="Saúde do Negócio">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                            <div style={{
                                width: '60px', height: '60px',
                                borderRadius: '50%',
                                background: 'rgba(0, 204, 102, 0.2)',
                                border: '2px solid var(--success)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                boxShadow: '0 0 15px rgba(0, 204, 102, 0.3)'
                            }}>
                                <Activity size={24} color="var(--success)" />
                            </div>
                            <div>
                                <h4 style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--success)' }}>Estável</h4>
                                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Sua operação está saudável.</p>
                            </div>
                        </div>
                        <div className="health-metrics">
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                                <span style={{ color: 'var(--text-secondary)' }}>Margem de Lucro</span>
                                <span style={{ color: 'var(--text-primary)' }}>28%</span>
                            </div>
                            <div style={{ height: '6px', background: 'var(--bg-secondary)', borderRadius: '3px', overflow: 'hidden' }}>
                                <div style={{ width: '70%', height: '100%', background: 'var(--success)' }}></div>
                            </div>
                        </div>
                    </Card>

                    <Card title="Insights Automáticos">
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <div style={{
                                padding: '1rem',
                                background: 'var(--bg-secondary)',
                                borderRadius: '8px',
                                borderLeft: '3px solid var(--accent-base)'
                            }}>
                                <p style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>
                                    Seu lucro cresceu <strong style={{ color: 'var(--success)' }}>12%</strong> comparado ao mês anterior.
                                </p>
                            </div>
                            <div style={{
                                padding: '1rem',
                                background: 'var(--bg-secondary)',
                                borderRadius: '8px',
                                borderLeft: '3px solid var(--warning)'
                            }}>
                                <p style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>
                                    Atenção: Custos variáveis subiram 5%.
                                </p>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
