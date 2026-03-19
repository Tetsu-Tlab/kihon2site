import React from 'react';
import { motion } from 'framer-motion';

export function ConsistencyGuide() {
    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div style={{ marginBottom: '3rem' }}>
                <span className="badge" style={{ marginBottom: '1rem', background: 'rgba(139, 92, 246, 0.2)', color: '#8b5cf6' }}>Character & Style Consistency</span>
                <h1 className="page-title">【超重要】キャラクターと画風の「一貫性」維持テクニック完全版 🛡️</h1>
                <p className="page-description">
                    漫画や映画を作ろうとした時、カットごとに「主人公の顔が変わる」「服装が変わる」「画風が変わる」…これは違和感の塊ですよね。<br />
                    このページでは、AIクリエイターの最大の壁である**「一貫性の維持（Consistency）」**を突破するための具体的な対策と裏ワザを大公開します！
                </p>
            </div>

            <div style={{ display: 'grid', gap: '3rem' }}>

                {/* 画像生成セクション */}
                <div className="glass-panel" style={{ padding: '2.5rem', borderLeft: '5px solid #3b82f6' }}>
                    <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: '#fff', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ fontSize: '2rem' }}>🖼️</span> 画像生成での一貫性維持（Midjourney / Nanobanana等）
                    </h2>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <div style={{ background: '#111', padding: '1.5rem', borderRadius: '12px', border: '1px solid #333' }}>
                            <h3 style={{ color: '#3b82f6', marginBottom: '0.5rem', fontSize: '1.1rem' }}>① 最強の魔法「キャラクターリファレンス (--cref)」</h3>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.6' }}>
                                Midjourney等に実装されている「参照画像と全く同じ顔・服装で別のポーズを出力する」機能です。<br />
                                **対策：** 最初に「このキャラ！」という完璧な基準画像を1枚作り保存します。以後のすべての生成で、その画像を「Reference（参照）」として読み込ませます。（Midjourneyの場合は `プロンプト --cref [画像URL] --cw 100` と打ちます）
                            </p>
                        </div>

                        <div style={{ background: '#111', padding: '1.5rem', borderRadius: '12px', border: '1px solid #333' }}>
                            <h3 style={{ color: '#3b82f6', marginBottom: '0.5rem', fontSize: '1.1rem' }}>② スタイルリファレンス (--sref) で絵のタッチを完全固定</h3>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.6' }}>
                                キャラクターの顔だけでなく「絵のタッチ（水彩画風、アニメ風、色使い）」を統一する機能です。<br />
                                **対策：** 基準となる「好みの画風の画像」を読み込ませることで、何十枚出力しても**『同じ作者が描いたような統一感』**を強制できます。漫画や絵本を作るなら必須の技術です。
                            </p>
                        </div>

                        <div style={{ background: '#111', padding: '1.5rem', borderRadius: '12px', border: '1px solid #333' }}>
                            <h3 style={{ color: '#3b82f6', marginBottom: '0.5rem', fontSize: '1.1rem' }}>③ キャラクターシート（三面図）の生成</h3>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.6' }}>
                                AIは顔の向きが変わると別人と認識しがちです。<br />
                                **対策：** プロンプトに `character sheet, multiple poses, front profile, side profile`（キャラクターシート、複数のポーズ、正面顔、横顔）と入力して**「1枚の画像に同じキャラのあらゆる角度」**を出力させます。これを基準画像にするとAIがキャラを立体的に理解し、顔崩れが激減します。
                            </p>
                        </div>
                    </div>
                </div>

                {/* 動画生成セクション */}
                <div className="glass-panel" style={{ padding: '2.5rem', borderLeft: '5px solid #ef4444' }}>
                    <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: '#fff', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ fontSize: '2rem' }}>🎬</span> 動画生成での一貫性維持（Veo 3.1 / Luma等）
                    </h2>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <div style={{ background: '#220000', padding: '1.5rem', borderRadius: '12px', border: '1px solid #ef4444' }}>
                            <h3 style={{ color: '#ef4444', marginBottom: '0.5rem', fontSize: '1.1rem' }}>① 絶対法則：「T2V (テキストから動画)」は使わない！「I2V (画像から動画)」を使う！</h3>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.6' }}>
                                Veo3.1等で文字だけで「走る男」と打つたびに、男の顔はランダムに変わります（違和感の元凶）。<br />
                                **最重要対策：** 先に説明した「画像生成（Midjourney等）」で登場人物の画像を生成し、**その静止画を動画AIに読み込ませて動かす「I2V（Image to Video）」**のアプローチを徹底してください。これにより「1フレーム目」が完全固定され、顔が変わる事故を90%防げます。
                            </p>
                        </div>

                        <div style={{ background: '#111', padding: '1.5rem', borderRadius: '12px', border: '1px solid #333' }}>
                            <h3 style={{ color: '#ef4444', marginBottom: '0.5rem', fontSize: '1.1rem' }}>② モーションを最小限に抑える（カメラワークの活用）</h3>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.6' }}>
                                AI動画最大の弱点は「後ろを振り返る」「激しく動く」などの大きな変化が起きると、AIの推測が追いつかず顔が溶けたり変わったりすることです。<br />
                                **対策：** キャラクター自体を激しく動かす（踊る等）のではなく、**被写体は静止か微動（瞬きや風で髪が揺れる程度）にとどめ、カメラワーク（PanやDollyなど）で映像に動きをつける**のがプロのテクニックです。
                            </p>
                        </div>

                        <div style={{ background: '#111', padding: '1.5rem', borderRadius: '12px', border: '1px solid #333' }}>
                            <h3 style={{ color: '#ef4444', marginBottom: '0.5rem', fontSize: '1.1rem' }}>③ 開始と終了のキーフレーム固定（First & Last Frame）</h3>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.6' }}>
                                最新のVeo3.1などでは、「動画の最初の画像（First Frame）」と「動画の最後の画像（Last Frame）」を2枚アップロードできます。<br />
                                **対策：** これにより、途中経過（動画）をAIが自動補間します。**最初と最後を同じキャラクターの画像でガチガチに固定する**ことで、動画中に「勝手に別人に変身する」現象を完全に封じ込めることができます。
                            </p>
                        </div>
                    </div>
                </div>

                {/* 共通セクション */}
                <div className="glass-panel" style={{ padding: '2.5rem', borderLeft: '5px solid #10b981' }}>
                    <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: '#fff', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ fontSize: '2rem' }}>📝</span> 共通：プロンプトでの固定化ワザ
                    </h2>
                    <div style={{ background: '#111', padding: '1.5rem', borderRadius: '12px', border: '1px solid #333' }}>
                        <h3 style={{ color: '#10b981', marginBottom: '0.5rem', fontSize: '1.1rem' }}>抽象的な指示はNG。「固有の名前」と「詳細な服装」をコピペし続ける</h3>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.6' }}>
                            × 悪い例：「かわいい女の子」<br />
                            〇 良い例：「**"Elara", a 20-year-old Japanese girl, short black bob hair, wearing a red leather jacket, silver necklace**」<br /><br />
                            **対策：** 一度決めた「服装（色＋素材＋アイテム）」「髪型」「名前」を、**メモ帳に保存して毎回すべてのプロンプトに必ずコピペ**してください。特にAIは「架空の名前」を付けると、なんとなくその名前の統一された顔（AIの深層学習内での平均顔）を出力しやすくなる性質があります。
                        </p>
                    </div>
                </div>

            </div>
        </motion.div>
    );
}
