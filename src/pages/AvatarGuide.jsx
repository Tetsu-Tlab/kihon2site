import React from 'react';
import { motion } from 'framer-motion';

export function AvatarGuide() {
    const standardRoute = [
        { title: "1. 画像生成", tool: "Nanobanana / Midjourney", link: "https://nanobanana.org/", desc: "ベースとなるアバター画像を生成。「Mid Shot, looking straight at camera（胸から上、カメラ目線）」が口パク（リップシンク）の成功の秘訣です。" },
        { title: "2. 音声生成", tool: "Fish Audio", link: "https://fish.audio/", desc: "台本を用意し、感情豊かなAIボイスで音声を書き出します。抑揚や間を調整し、人間らしいトーンを作ります。" },
        { title: "3. リップシンク", tool: "D-ID", link: "https://www.d-id.com/", desc: "画像と音声をインポートして合成。顔の豊かな表情とともに、完璧な口パク動画ファイル（背景あり/グリーンバック）として生成されます。" },
        { title: "4. スライド構成", tool: "Gemini / NotebookLM", link: "https://gemini.google.com/", desc: "AIを使ってトーク内容に基づく背景スライドや要約テキストを高速で作成します。" },
        { title: "5. テロップ＆編集", tool: "Vrew", link: "https://vrew.voyagerx.com/", desc: "動画ソフト（Vrew）にすべてを読み込み、自動でフルテロップを追加＆装飾して完成です。" }
    ];

    const optimizedRoute = [
        { title: "1. 画像・台本準備", tool: "Gemini / 画像AI", link: "#", desc: "文章と画像を準備します。" },
        { title: "2. D-ID内での完全生成", tool: "D-ID Text-to-Speech", link: "https://www.d-id.com/", desc: "D-IDには文字読み上げ機能が内蔵されています。急いでいる場合はFish Audioを使わず、D-IDに直接台本（Text）を打ち込むだけで十分高品質な音声が同時に作れます！" },
        { title: "3. Canva D-ID拡張機能", tool: "Canva + D-ID", link: "https://www.canva.com/", desc: "Canva内のアプリ画面から「D-ID」を検索。作成したスライド上に直接アバターを召喚し、その場で喋らせることで、動画編集ソフトでの合成（クロマキー合成等）の手間を完全にカットできます。" }
    ];

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div style={{ marginBottom: '3rem' }}>
                <span className="badge" style={{ marginBottom: '1rem', background: 'rgba(59, 130, 246, 0.2)', color: '#3b82f6' }}>Avatar Video Workflow</span>
                <h1 className="page-title">アバター生成 黄金ルート 🌟</h1>
                <p className="page-description">
                    たった1枚の画像から、流暢に喋るアバター解説動画を生み出すための完全フローです。
                    目的やスピードに合わせて、「確実な標準ルート」と「爆速の効率化ルート」を使い分けましょう。
                </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '3rem' }}>
                {/* 標準ルート */}
                <div>
                    <h2 style={{ fontSize: '1.4rem', borderBottom: '2px solid #3b82f6', paddingBottom: '0.5rem', marginBottom: '1.5rem', color: '#fff' }}>
                        A. 最高品質・確実ルート
                    </h2>
                    <div className="step-container" style={{ position: 'relative', marginTop: 0 }}>
                        <div style={{ position: 'absolute', left: '20px', top: '0', bottom: '0', width: '2px', background: 'var(--border-color)', zIndex: 0 }}></div>
                        {standardRoute.map((step, idx) => (
                            <div className="step" key={idx} style={{ background: 'var(--bg-secondary)', padding: '1.5rem', borderRadius: '16px', border: '1px solid var(--border-color)', marginLeft: '1rem', zIndex: 1, position: 'relative' }}>
                                <div className="step-number" style={{ background: '#3b82f6', color: '#fff' }}>{idx + 1}</div>
                                <div className="step-content" style={{ width: '100%' }}>
                                    <h3 style={{ color: '#fff', fontSize: '1.1rem', marginBottom: '0.25rem' }}>{step.title}</h3>
                                    <a href={step.link} target="_blank" rel="noreferrer" style={{ display: 'inline-block', fontSize: '0.85rem', color: '#3b82f6', marginBottom: '0.75rem', textDecoration: 'underline' }}>{step.tool}</a>
                                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>{step.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* 効率化ルート（追加要素） */}
                <div>
                    <h2 style={{ fontSize: '1.4rem', borderBottom: '2px solid #10b981', paddingBottom: '0.5rem', marginBottom: '1.5rem', color: '#fff' }}>
                        B. 超効率・爆速ルート（おすすめ！）
                    </h2>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '1.5rem' }}>
                        ツールの行ったり来たり（無駄や遠回り）を省き、最小限の手間でアバター動画を完成させる最適化されたルートです。
                    </p>
                    <div className="step-container" style={{ position: 'relative', marginTop: 0 }}>
                        {optimizedRoute.map((step, idx) => (
                            <div className="step" key={idx} style={{ background: 'rgba(16, 185, 129, 0.05)', padding: '1.5rem', borderRadius: '16px', border: '1px solid rgba(16, 185, 129, 0.3)' }}>
                                <div className="step-number" style={{ background: '#10b981', color: '#fff' }}>{idx + 1}</div>
                                <div className="step-content" style={{ width: '100%' }}>
                                    <h3 style={{ color: '#fff', fontSize: '1.1rem', marginBottom: '0.25rem' }}>{step.title}</h3>
                                    <a href={step.link} target="_blank" rel="noreferrer" style={{ display: 'inline-block', fontSize: '0.85rem', color: '#10b981', marginBottom: '0.75rem', textDecoration: 'underline' }}>{step.tool}</a>
                                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>{step.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* D-ID Mockup */}
                    <div className="glass-panel" style={{ padding: '1.5rem', marginTop: '2rem', background: '#111', border: '1px solid #333' }}>
                        <h4 style={{ color: '#fff', marginBottom: '1rem', fontSize: '1rem' }}>📷 D-IDの直感的な操作画面（シミュレーター）</h4>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <div style={{ flex: 1, background: '#222', padding: '1rem', borderRadius: '8px', border: '1px solid #444', textAlign: 'center', color: '#666' }}>
                                <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>👤</div>
                                + Add Image<br />
                                <span style={{ fontSize: '0.7rem' }}>（ここにNanobanana等の画像をアップ）</span>
                            </div>
                            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <div style={{ background: '#222', padding: '0.5rem', borderRadius: '4px', color: '#fff', fontSize: '0.8rem', display: 'flex', gap: '1rem' }}>
                                    <span style={{ color: '#10b981', fontWeight: 'bold', borderBottom: '2px solid #10b981' }}>Script</span>
                                    <span>Audio</span>
                                </div>
                                <div style={{ background: '#222', padding: '0.5rem', borderRadius: '4px', color: '#aaa', fontSize: '0.8rem', flex: 1, border: '1px solid #444' }}>
                                    こんにちは、本日はAIについて...
                                </div>
                                <div style={{ fontSize: '0.75rem', color: '#10b981' }}>▲ Audio(FishAudio)を使わず、Scriptに直接入力するだけで時短！</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
