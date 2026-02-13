import React from 'react';
import PageHeader from '@/components/PageHeader';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { useTheme } from '@/context/ThemeContext';
import { Monitor, Moon, Sun, Smartphone } from 'lucide-react';

const Settings = () => {
    const { theme, setTheme } = useTheme();

    return (
        <div className="settings-page">
            <PageHeader title="Configurações" />

            <div style={{ maxWidth: '800px' }}>
                <Card title="Aparência" style={{ marginBottom: '2rem' }}>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                        Escolha o tema que melhor se adapta ao seu estilo de trabalho.
                    </p>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '1rem' }}>
                        {[
                            { id: 'blue-dark', label: 'Blue Dark', icon: Moon },
                            { id: 'blue-light', label: 'Blue Light', icon: Sun },
                            { id: 'pink-dark', label: 'Pink Dark', icon: Moon },
                            { id: 'pink-light', label: 'Pink Light', icon: Sun },
                        ].map(t => (
                            <button
                                key={t.id}
                                onClick={() => setTheme(t.id)}
                                style={{
                                    padding: '1.5rem',
                                    borderRadius: '12px',
                                    border: theme === t.id ? '2px solid var(--accent-base)' : '1px solid var(--border-color)',
                                    background: 'var(--bg-secondary)',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    gap: '1rem',
                                    cursor: 'pointer',
                                    transition: 'all 0.2s'
                                }}
                            >
                                <div style={{
                                    width: '40px', height: '40px', borderRadius: '50%',
                                    background: theme === t.id ? 'var(--accent-gradient)' : 'var(--bg-card)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    color: theme === t.id ? 'white' : 'var(--text-secondary)'
                                }}>
                                    <t.icon size={20} />
                                </div>
                                <span style={{ fontWeight: theme === t.id ? '600' : '400' }}>{t.label}</span>
                            </button>
                        ))}
                    </div>
                </Card>

                <Card title="Conta">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                        <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}></div>
                        <div>
                            <h4 style={{ fontWeight: 'bold' }}>Usuário Exemplo</h4>
                            <p style={{ color: 'var(--text-secondary)' }}>usuario@exemplo.com</p>
                        </div>
                        <Button variant="secondary" size="small" style={{ marginLeft: 'auto' }}>Editar</Button>
                    </div>

                    <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
                        <Button variant="ghost" style={{ color: 'var(--danger)' }}>Sair da conta</Button>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default Settings;
