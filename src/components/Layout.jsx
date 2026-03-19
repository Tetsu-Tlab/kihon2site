import React from 'react';
import { NavLink } from 'react-router-dom';
import { Music, User, Video, BookOpen, Home, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import logo from '../assets/tlab-logo.png';

export function Layout({ children }) {
    const navItems = [
        { path: '/', label: 'ホーム', icon: Home },
        { path: '/suno', label: 'SUNO 使い方ガイド', icon: Music },
        { path: '/avatar', label: 'アバター動画生成ルート', icon: User },
        { path: '/veo', label: 'Veo 3.1 活用術', icon: Video },
        { path: '/consistency', label: 'キャラクターと画風の一貫性', icon: ShieldCheck },
        { path: '/terms', label: '超使えるプロンプト用語集', icon: BookOpen }
    ];

    return (
        <div className="layout-container">
            <aside className="sidebar">
                <div className="sidebar-logo" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '1rem', marginBottom: '1rem' }}>
                    <div style={{ width: '75px', height: '75px', borderRadius: '50%', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 15px rgba(59, 130, 246, 0.4)' }}>
                        <img src={logo} alt="T-Lab Logo" style={{ width: '105%', height: '105%', objectFit: 'cover' }} />
                    </div>
                    <span style={{ fontSize: '1.15rem' }}>T-Lab基本講座Ⅱ <span className="badge">Pro</span></span>
                </div>

                <nav className="sidebar-nav">
                    <div className="nav-label">カリキュラム</div>
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                            end={item.path === '/'}
                        >
                            <item.icon size={18} />
                            {item.label}
                        </NavLink>
                    ))}
                </nav>
            </aside>

            <main className="main-content">
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                >
                    {children}
                </motion.div>
            </main>
        </div>
    );
}
