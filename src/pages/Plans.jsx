import React from 'react';
import PageHeader from '@/components/PageHeader';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { Check, Star, Zap } from 'lucide-react';

const Plans = () => {
    const plans = [
        {
            name: 'Starter',
            price: 'R$ 14',
            features: ['Dashboard Básico', 'Lucro Real', '10 Clientes'],
            highlight: false,
            icon: Star
        },
        {
            name: 'Essencial',
            price: 'R$ 29',
            features: ['Tudo do Starter', 'Separador de Receita', 'Meta Inteligente', '50 Clientes'],
            highlight: false,
            icon: Star
        },
        {
            name: 'Pro',
            price: 'R$ 49',
            features: ['Tudo do Essencial', 'Simuladores Avançados', 'Anotações', 'Clientes Ilimitados', 'Análise IA'],
            highlight: true,
            icon: Zap
        }
    ];

    return (
        <div className="plans-page">
            <PageHeader title="Planos & Upgrade" />

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', padding: '1rem 0' }}>
                {plans.map((plan, index) => (
                    <Card
                        key={index}
                        className={`plan-card ${plan.highlight ? 'plan-highlight' : ''}`}
                        style={{
                            borderColor: plan.highlight ? 'var(--accent-base)' : 'var(--border-color)',
                            boxShadow: plan.highlight ? 'var(--accent-glow)' : 'none',
                            position: 'relative',
                            display: 'flex',
                            flexDirection: 'column'
                        }}
                    >
                        {plan.highlight && (
                            <div style={{
                                position: 'absolute', top: -12, left: '50%', transform: 'translateX(-50%)',
                                background: 'var(--accent-base)', color: 'white', padding: '0.2rem 1rem',
                                borderRadius: '20px', fontSize: '0.8rem', fontWeight: 'bold'
                            }}>
                                MAIS POPULAR
                            </div>
                        )}

                        <div style={{ textAlign: 'center', marginBottom: '2rem', marginTop: '1rem' }}>
                            <plan.icon size={32} style={{ color: plan.highlight ? 'var(--accent-base)' : 'var(--text-secondary)', marginBottom: '1rem' }} />
                            <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{plan.name}</h3>
                            <div style={{ fontSize: '2.5rem', fontWeight: 'bold', margin: '0.5rem 0' }}>
                                {plan.price}
                                <span style={{ fontSize: '1rem', color: 'var(--text-secondary)', fontWeight: 'normal' }}>/mês</span>
                            </div>
                        </div>

                        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
                            {plan.features.map((feature, i) => (
                                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                                    <div style={{
                                        background: plan.highlight ? 'rgba(37, 99, 235, 0.2)' : 'var(--bg-secondary)',
                                        borderRadius: '50%', padding: '4px', display: 'flex'
                                    }}>
                                        <Check size={12} color={plan.highlight ? 'var(--accent-base)' : 'var(--text-secondary)'} />
                                    </div>
                                    <span style={{ fontSize: '0.9rem' }}>{feature}</span>
                                </div>
                            ))}
                        </div>

                        <Button
                            variant={plan.highlight ? 'primary' : 'secondary'}
                            style={{ width: '100%', marginTop: 'auto' }}
                        >
                            {plan.highlight ? 'Fazer Upgrade' : 'Escolher Plano'}
                        </Button>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default Plans;
