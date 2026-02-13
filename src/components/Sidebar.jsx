import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    Calculator,
    PieChart,
    Target,
    Users,
    CheckSquare,
    TrendingUp,
    DollarSign,
    FileText,
    Settings,
    Zap,
    LogOut
} from 'lucide-react';
import '@/styles/sidebar.css'; // We'll create this or use inline styles with variables

const Sidebar = ({ isOpen, toggleSidebar }) => {
    const navItems = [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
        { icon: Calculator, label: 'Lucro Real', path: '/lucro-real' },
        { icon: Target, label: 'Meta Inteligente', path: '/meta-inteligente' },
        { icon: PieChart, label: 'Separador', path: '/separador-receita' },
        { icon: Users, label: 'Clientes', path: '/controle-clientes' },
        { icon: CheckSquare, label: 'Checklist', path: '/checklist' },
        { icon: TrendingUp, label: 'Crescimento', path: '/crescimento' },
        { icon: DollarSign, label: 'Precificação', path: '/precificacao' },
        { icon: FileText, label: 'Anotações', path: '/anotacoes' },
    ];

    const bottomItems = [
        { icon: Zap, label: 'Upgrade', path: '/plans', highlight: true },
        { icon: Settings, label: 'Configurações', path: '/settings' },
    ];

    return (
        <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
            <div className="sidebar-header">
                <div className="logo-container">
                    <div className="logo-icon">
                        <TrendingUp size={24} color="white" />
                    </div>
                    <span className="logo-text">Lucro Real</span>
                </div>
            </div>

            <nav className="sidebar-nav">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                    >
                        <item.icon size={20} />
                        <span>{item.label}</span>
                    </NavLink>
                ))}
            </nav>

            <div className="sidebar-footer">
                {bottomItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''} ${item.highlight ? 'highlight-item' : ''}`}
                    >
                        <item.icon size={20} />
                        <span>{item.label}</span>
                    </NavLink>
                ))}
                <button className="nav-item logout-btn">
                    <LogOut size={20} />
                    <span>Sair</span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
