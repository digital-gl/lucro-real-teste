import React, { useState } from 'react';
import PageHeader from '@/components/PageHeader';
import Card from '@/components/ui/Card';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { Search, Filter, Plus } from 'lucide-react';

const ClientControl = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [filter, setFilter] = useState('all');

    // Mock Data
    const [clients] = useState([
        { id: 1, name: 'Empresa ABC', service: 'Consultoria', value: 'R$ 2.500', status: 'active' },
        { id: 2, name: 'João Silva', service: 'Design', value: 'R$ 800', status: 'pending' },
        { id: 3, name: 'Google Inc', service: 'Desenvolvimento', value: 'R$ 15.000', status: 'active' },
        { id: 4, name: 'Padaria Central', service: 'Social Media', value: 'R$ 1.200', status: 'late' },
        { id: 5, name: 'Tech Startup', service: 'Mentoria', value: 'R$ 5.000', status: 'active' },
    ]);

    const filteredClients = clients.filter(client => {
        const matchesSearch = client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            client.service.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesFilter = filter === 'all' || client.status === filter;
        return matchesSearch && matchesFilter;
    });

    const getStatusBadge = (status) => {
        switch (status) {
            case 'active': return <Badge variant="success">Ativo</Badge>;
            case 'pending': return <Badge variant="warning">Pendente</Badge>;
            case 'late': return <Badge variant="danger">Atrasado</Badge>;
            default: return <Badge variant="neutral">Desconhecido</Badge>;
        }
    };

    return (
        <div className="client-control-page">
            <PageHeader title="Controle de Clientes">
                <Button icon={Plus}>Novo Cliente</Button>
            </PageHeader>

            <div style={{ marginBottom: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <div style={{ flex: 1, minWidth: '200px' }}>
                    <Input
                        placeholder="Buscar por nome ou serviço..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        style={{ marginBottom: 0 }}
                    />
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <Button
                        variant={filter === 'all' ? 'primary' : 'secondary'}
                        size="small"
                        onClick={() => setFilter('all')}
                    >
                        Todos
                    </Button>
                    <Button
                        variant={filter === 'active' ? 'primary' : 'secondary'}
                        size="small"
                        onClick={() => setFilter('active')}
                    >
                        Ativos
                    </Button>
                    <Button
                        variant={filter === 'pending' ? 'primary' : 'secondary'}
                        size="small"
                        onClick={() => setFilter('pending')}
                    >
                        Pendentes
                    </Button>
                </div>
            </div>

            <div className="clients-list" style={{ display: 'grid', gap: '1rem' }}>
                {filteredClients.map((client, index) => (
                    <Card key={client.id} className="client-card" delay={index * 0.05}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <div style={{
                                    width: '40px', height: '40px',
                                    borderRadius: '50%',
                                    background: 'var(--bg-secondary)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    fontWeight: 'bold', border: '1px solid var(--border-color)'
                                }}>
                                    {client.name.charAt(0)}
                                </div>
                                <div>
                                    <h4 style={{ fontWeight: '600', color: 'var(--text-primary)' }}>{client.name}</h4>
                                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{client.service}</p>
                                </div>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', minWidth: '200px', justifyContent: 'flex-end' }}>
                                <span style={{ fontWeight: 'bold' }}>{client.value}</span>
                                {getStatusBadge(client.status)}
                            </div>
                        </div>
                    </Card>
                ))}

                {filteredClients.length === 0 && (
                    <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>
                        Nenhum cliente encontrado.
                    </div>
                )}
            </div>
        </div>
    );
};

export default ClientControl;
