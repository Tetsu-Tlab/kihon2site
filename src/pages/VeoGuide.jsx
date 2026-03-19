import React from 'react';
import { motion } from 'framer-motion';

export function VeoGuide() {
    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div style={{ marginBottom: '3rem' }}>
                <span className="badge" style={{ marginBottom: '1rem', background: 'rgba(239, 68, 68, 0.2)', color: '#ef4444' }}>Realistic Video Generation</span>
                <h1 className="page-title">Veo 3.1 圧倒的リアル動画生成 🎬</h1>
                <p className="page-description">
                    プロの映像クリエイターすら見間違えるほどの「実写レベルの超高画質動画」を叩き出す「<a href="https://deepmind.google/technologies/veo/" target="_blank" rel="noopener noreferrer" style={{ color: '#ef4444', textDecoration: 'underline' }}>Veo 3.1（Google DeepMind）</a>」。
                    CMや映画のような映像美をコントロールするための活用メソッドを紹介します。
                </p>
            </div>

            <div className="card-grid" style={{ marginBottom: '3rem' }}>
                <div className="card" style={{ padding: '2rem' }}>
                    <h3 style={{ color: '#fff', marginBottom: '1rem', fontSize: '1.2rem' }}>1. プロンプトの基本構造</h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                        Veo 3.1は「被写体」「アクション」「環境・照明」「カメラ機材/レンズ」を忠実に反映します。<br /><br />
                        <strong>例：</strong><br />
                        <span style={{ color: '#aaa', fontStyle: 'italic' }}>
                            "A cinematic close-up shot, shot on 35mm lens, an old wise man walking in a neon-lit cyberpunk city, rain droplets on screen, high details, 4k"
                        </span>
                    </p>
                </div>

                <div className="card" style={{ padding: '2rem' }}>
                    <h3 style={{ color: '#fff', marginBottom: '1rem', fontSize: '1.2rem' }}>2. 「モーション」の制御</h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                        映像が静止画っぽくなってしまう場合は、具体的な物理法則を指示しましょう。<br /><br />
                        「wind blowing hair」「smoke rising slowly」「camera panning left」など、動き（モーション）のキーワードを含めることで圧倒的にリアルな映像になります。
                    </p>
                </div>
            </div>

            <div className="glass-panel" style={{ padding: '2rem', borderLeft: '4px solid #ef4444' }}>
                <h3 style={{ color: '#fff', marginBottom: '0.5rem' }}>🔥 遊び心・ワクワクポイント</h3>
                <p style={{ color: 'var(--text-secondary)' }}>
                    「Cinematic macro shot（映画のような接写）」や「Drone shot（ドローンからの俯瞰）」などのカメラアングルを指定するだけで、まるでハリウッドの巨匠が撮ったかのようなカットになります。色々なレンズや構図を試して遊んでみてくださいね！
                </p>
            </div>
        </motion.div>
    );
}
