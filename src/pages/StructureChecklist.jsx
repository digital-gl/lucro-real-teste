import React, { useState } from 'react';
import PageHeader from '@/components/PageHeader';
import Card from '@/components/ui/Card';
import { CheckSquare, Square } from 'lucide-react';

const StructureChecklist = () => {
    const [items, setItems] = useState([
        { id: 1, label: 'Tenho controle financeiro?', checked: false },
        { id: 2, label: 'Tenho meta definida?', checked: false },
        { id: 3, label: 'Tenho reserva de emergência?', checked: false },
        { id: 4, label: 'Tenho clientes organizados?', checked: false },
        { id: 5, label: 'Separo contas PJ e PF?', checked: false },
        { id: 6, label: 'Sei meu custo por hora?', checked: false },
    ]);

    const toggleItem = (id) => {
        setItems(items.map(item =>
            item.id === id ? { ...item, checked: !item.checked } : item
        ));
    };

    const progress = Math.round((items.filter(i => i.checked).length / items.length) * 100);

    return (
        <div className="checklist-page">
            <PageHeader title="Checklist de Estrutura" />

            <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                <Card title="Sua Estrutura">
                    <div style={{ marginBottom: '2rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                            <span style={{ fontWeight: '600' }}>Progresso</span>
                            <span style={{ fontWeight: 'bold', color: 'var(--accent-base)' }}>{progress}%</span>
                        </div>
                        <div style={{
                            height: '10px',
                            background: 'var(--bg-secondary)',
                            borderRadius: '5px',
                            overflow: 'hidden'
                        }}>
                            <div style={{
                                width: `${progress}%`,
                                height: '100%',
                                background: 'var(--accent-gradient)',
                                transition: 'width 0.5s ease'
                            }}></div>
                        </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {items.map(item => (
                            <div
                                key={item.id}
                                onClick={() => toggleItem(item.id)}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '1rem',
                                    padding: '1rem',
                                    background: 'var(--bg-secondary)',
                                    borderRadius: '10px',
                                    cursor: 'pointer',
                                    border: item.checked ? '1px solid var(--success)' : '1px solid var(--border-color)',
                                    transition: 'all 0.2s'
                                }}
                            >
                                <div style={{
                                    color: item.checked ? 'var(--success)' : 'var(--text-secondary)'
                                }}>
                                    {item.checked ? <CheckSquare size={24} /> : <Square size={24} />}
                                </div>
                                <span style={{
                                    fontSize: '1.1rem',
                                    color: item.checked ? 'var(--text-primary)' : 'var(--text-secondary)',
                                    textDecoration: item.checked ? 'line-through' : 'none'
                                }}>
                                    {item.label}
                                </span>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default StructureChecklist;
