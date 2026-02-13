import React, { useState } from 'react';
import PageHeader from '@/components/PageHeader';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { Plus, Trash2, Edit2 } from 'lucide-react';
import Input from '@/components/ui/Input';

const Notes = () => {
    const [notes, setNotes] = useState([
        { id: 1, title: 'Ideia de negócio', content: 'Criar um SaaS para gestão de pets.' },
        { id: 2, title: 'Reunião Segunda', content: 'Falar com fornecedores sobre novos prazos.' },
    ]);
    const [newNote, setNewNote] = useState({ title: '', content: '' });
    const [isAdding, setIsAdding] = useState(false);

    const addNote = () => {
        if (!newNote.title) return;
        setNotes([...notes, { id: Date.now(), ...newNote }]);
        setNewNote({ title: '', content: '' });
        setIsAdding(false);
    };

    const deleteNote = (id) => {
        setNotes(notes.filter(n => n.id !== id));
    };

    return (
        <div className="notes-page">
            <PageHeader title="Minhas Anotações">
                <Button icon={Plus} onClick={() => setIsAdding(!isAdding)}>Nova Nota</Button>
            </PageHeader>

            {isAdding && (
                <Card className="new-note-form" style={{ marginBottom: '2rem', borderColor: 'var(--accent-base)' }}>
                    <Input
                        placeholder="Título"
                        value={newNote.title}
                        onChange={(e) => setNewNote({ ...newNote, title: e.target.value })}
                    />
                    <textarea
                        placeholder="Escreva sua anotação..."
                        value={newNote.content}
                        onChange={(e) => setNewNote({ ...newNote, content: e.target.value })}
                        style={{
                            width: '100%',
                            minHeight: '100px',
                            background: 'var(--bg-secondary)',
                            border: '1px solid var(--border-color)',
                            borderRadius: '8px',
                            padding: '1rem',
                            color: 'var(--text-primary)',
                            marginBottom: '1rem',
                            resize: 'vertical'
                        }}
                    />
                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                        <Button variant="ghost" onClick={() => setIsAdding(false)}>Cancelar</Button>
                        <Button onClick={addNote}>Salvar Nota</Button>
                    </div>
                </Card>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
                {notes.map((note) => (
                    <Card key={note.id} className="note-card">
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                            <h3 style={{ fontWeight: 'bold' }}>{note.title}</h3>
                            <button
                                onClick={() => deleteNote(note.id)}
                                style={{ color: 'var(--text-secondary)', cursor: 'pointer' }}
                            >
                                <Trash2 size={16} />
                            </button>
                        </div>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', whiteSpace: 'pre-wrap' }}>
                            {note.content}
                        </p>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default Notes;
