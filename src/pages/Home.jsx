import React from 'react';
import { motion } from 'framer-motion';
import { Music, User, Video, BookOpen, ArrowRight, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import logo from '../assets/tlab-logo.png';

export function Home() {
    const modules = [
        {
            title: "AI音楽生成「SUNO」",
            description: "一瞬でプロ級のBGM・ボーカル曲を作り出す「SUNO」の基本設定と実践的な使い方をマスター。",
            icon: Music,
            path: "/suno",
            color: "#f59e0b"
        },
        {
            title: "アバター動画生成ルート",
            description: "Nanobanana2, Fish Audio, D-ID, Vrewを組み合わせ、完全自動で動くアバター動画を制作する最強ルート。",
            icon: User,
            path: "/avatar",
            color: "#3b82f6"
        },
        {
            title: "リアル動画「Veo 3.1」",
            description: "圧倒的なリアル感！Veo 3.1を活用した実写レベルの動画生成メソッドを完全公開。",
            icon: Video,
            path: "/veo",
            color: "#ef4444"
        },
        {
            title: "キャラクターと画風の『一貫性』攻略法",
            description: "Veo3.1やMidjourneyで「顔や服がコロコロ変わる問題」を完全に防ぐ、AIマスター必須のテクニック術。",
            icon: ShieldCheck,
            path: "/consistency",
            color: "#8b5cf6"
        },
        {
            title: "動画プロンプト用語集ベスト60",
            description: "カメラワーク、構図、配色などクリエイターなら必須の「あのプロンプト」を厳選30個紹介。",
            icon: BookOpen,
            path: "/terms",
            color: "#10b981"
        }
    ];

    return (
        <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className="glass-panel" style={{ padding: '3rem', marginBottom: '3rem', border: '1px solid rgba(255, 255, 255, 0.1)', background: 'linear-gradient(to right bottom, rgba(30, 30, 30, 0.6), rgba(0, 0, 0, 0.8))' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
                    <div style={{ width: '130px', height: '130px', borderRadius: '50%', boxShadow: '0 0 30px rgba(59, 130, 246, 0.6) inset, 0 0 40px rgba(59, 130, 246, 0.7)', padding: 0, overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <img src={logo} alt="T-Lab Logo" style={{ width: '105%', height: '105%', objectFit: 'cover' }} />
                    </div>
                    <h1 className="page-title" style={{ marginBottom: 0, fontSize: '3rem' }}><span className="text-gradient">T-Lab基本講座Ⅱ</span> にようこそ！✨</h1>
                </div>
                <p className="page-description" style={{ marginBottom: '1.5rem', maxWidth: '800px', fontSize: '1.2rem', color: '#aaa' }}>
                    ここは受講者限定の特別なポータルサイトです。画像、音声、アバター、そして究極の動画生成まで、
                    最新AIを組み合わせた「圧倒的なコンテンツ制作のルート」をいつでも復習できます。<br />
                    さあ、クリエイターとしての可能性を無限に広げましょう！🚀
                </p>
            </div>

            <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', fontWeight: '600', color: '#fff' }}>収録カリキュラム</h2>

            <div className="card-grid">
                {modules.map((mod, index) => (
                    <Link to={mod.path} key={index} style={{ textDecoration: 'none' }}>
                        <motion.div
                            className="card"
                            whileHover={{ scale: 1.02 }}
                            transition={{ type: "spring", stiffness: 300 }}
                        >
                            <div className="card-icon" style={{ color: mod.color, background: `${mod.color}15` }}>
                                <mod.icon size={24} />
                            </div>
                            <h3 className="card-title">{mod.title}</h3>
                            <p className="card-description">{mod.description}</p>

                            <div style={{ marginTop: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-accent)', fontSize: '0.9rem', fontWeight: 500 }}>
                                学習をはじめる <ArrowRight size={16} />
                            </div>
                        </motion.div>
                    </Link>
                ))}
            </div>
        </motion.div>
    );
}
