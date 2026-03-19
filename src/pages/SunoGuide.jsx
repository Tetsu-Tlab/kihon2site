import React from 'react';
import { motion } from 'framer-motion';

export function SunoGuide() {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="page-container"
        >
            <div style={{ marginBottom: '3rem' }}>
                <span className="badge" style={{ marginBottom: '1rem', background: 'rgba(245, 158, 11, 0.2)', color: '#f59e0b' }}>AI Music Generation</span>
                <h1 className="page-title">AI音楽生成「SUNO」活用ガイド 🎸</h1>
                <p className="page-description">
                    ゼロからプロ顔負けの楽曲を作成するAI「<a href="https://suno.com/" target="_blank" rel="noopener noreferrer" style={{ color: '#3b82f6', textDecoration: 'underline' }}>SUNO公式サイト</a>」のポテンシャルを最大限に引き出す手法を解説します。
                    さらに、Gem（Gemini）などの言語AIと組み合わせることで、アイデア出しから完成までの工程を一瞬で終わらせ、圧倒的効率化で楽曲を生み出せます！
                </p>
            </div>

            <div className="step-container">

                {/* NEW STEP 1 */}
                <div className="step">
                    <div className="step-number" style={{ background: '#8b5cf6', color: '#fff' }}>1</div>
                    <div className="step-content" style={{ width: '100%' }}>
                        <h3 style={{ fontSize: '1.2rem', color: '#fff', marginBottom: '0.5rem' }}>最強の下準備！Gem(Gemini)で歌詞＆雰囲気を丸投げ生成 💎</h3>
                        <p style={{ marginBottom: '1rem', color: 'var(--text-secondary)' }}>
                            最初からSUNOを開いてウンウンと悩むのではなく、まずは<a href="https://gemini.google.com/" target="_blank" rel="noopener noreferrer" style={{ color: '#8b5cf6', textDecoration: 'underline' }}>Gemini</a>やChatGPTなどの文章AIを開きましょう！**「どんな雰囲気の曲にするか（Style of Music）」**と**「歌詞（Lyrics）」**の両方を事前にAIに構築させるのが、一番制作がラクになる裏ワザです。
                        </p>
                        <div className="glass-panel" style={{ padding: '1rem', marginBottom: '1rem', background: '#111', border: '1px solid #444' }}>
                            <div style={{ fontSize: '0.85rem', color: '#8b5cf6', marginBottom: '0.5rem', fontWeight: 'bold' }}>✍️ 超使える雛形（コピペ用プロンプト・Geminiへ入力）</div>
                            <div style={{ background: '#222', padding: '0.8rem', borderRadius: '8px', border: '1px solid #333', color: '#ddd', fontSize: '0.9rem', lineHeight: '1.7' }}>
                                「〇〇（対象・テーマ）」を解説する講座動画用のBGMを作りたいです。<br />
                                以下の条件で、SUNOに入力するための『音楽のジャンル（英語の単語羅列）』と、各セクションにタグが付いた『歌詞』を作成してください。<br />
                                ・動画の雰囲気：ワクワク感、未来への期待、スタイリッシュ<br />
                                ・ジャンル：サイバーパンク・J-POP路線でアップテンポ
                            </div>
                        </div>
                        <div className="glass-panel" style={{ padding: '1rem', background: 'rgba(139, 92, 246, 0.05)', borderLeft: '4px solid #8b5cf6' }}>
                            <strong>💡 ワクワクポイント:</strong> 自分ではなかなか出ない「Epic, Synthwave, Female Vocal」といった専門的な音楽用語の組み合わせも、Gemが提案してくれます！あとはこれをSUNOに丸写しするだけ。
                        </div>
                    </div>
                </div>

                <div className="step">
                    <div className="step-number" style={{ background: '#f59e0b', color: '#fff' }}>2</div>
                    <div className="step-content" style={{ width: '100%' }}>
                        <h3 style={{ fontSize: '1.2rem', color: '#fff', marginBottom: '0.5rem' }}>基本設定：カスタムモードにコピペする</h3>
                        <p style={{ marginBottom: '1rem', color: 'var(--text-secondary)' }}>
                            Geminiが作成してくれた歌詞とスタイルを、SUNOの「Custom Mode（カスタムモード）」にそのまま貼り付けます。
                        </p>

                        {/* UI Mockup for Custom Mode */}
                        <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '1rem', background: '#111', border: '1px solid #333' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', borderBottom: '1px solid #333', paddingBottom: '0.5rem' }}>
                                <span style={{ fontWeight: 600, color: '#fff' }}>Create a Song</span>
                                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', background: '#222', padding: '0.2rem 0.5rem', borderRadius: '20px' }}>
                                    <span style={{ fontSize: '0.8rem', color: '#aaa' }}>Custom</span>
                                    <div style={{ width: '30px', height: '16px', background: '#f59e0b', borderRadius: '10px', position: 'relative' }}>
                                        <div style={{ width: '12px', height: '12px', background: '#fff', borderRadius: '50%', position: 'absolute', right: '2px', top: '2px' }}></div>
                                    </div>
                                </div>
                            </div>
                            <p style={{ fontSize: '0.8rem', color: '#f59e0b', marginBottom: '0.5rem' }}>▲ここを必ずONに！</p>

                            <div style={{ marginBottom: '1rem' }}>
                                <div style={{ fontSize: '0.85rem', color: '#aaa', marginBottom: '0.5rem' }}>Lyrics (Geminiが作った歌詞をここにコピペ！)</div>
                                <div style={{ background: '#222', padding: '0.8rem', borderRadius: '8px', border: '1px solid #444', minHeight: '80px', color: '#fff', fontSize: '0.9rem', fontFamily: 'monospace' }}>
                                    [Intro]<br />
                                    (Synthesizer melody builds up)<br /><br />
                                    [Verse 1]<br />
                                    ネオン輝く 秘密基地<br />
                                    ...
                                </div>
                            </div>

                            <div>
                                <div style={{ fontSize: '0.85rem', color: '#aaa', marginBottom: '0.5rem' }}>Style of Music (Geminiが考えたジャンルをここにコピペ！)</div>
                                <div style={{ background: '#222', padding: '0.8rem', borderRadius: '8px', border: '1px solid #444', color: '#fff', fontSize: '0.9rem' }}>
                                    J-POP, Cyberpunk, Female Vocal, Upbeat
                                </div>
                            </div>
                        </div>

                    </div>
                </div>

                <div className="step">
                    <div className="step-number" style={{ background: '#3b82f6', color: '#fff' }}>3</div>
                    <div className="step-content">
                        <h3 style={{ fontSize: '1.2rem', color: '#fff', marginBottom: '0.5rem' }}>プロンプトのコツとメタタグ活用</h3>
                        <p style={{ color: 'var(--text-secondary)' }}>
                            楽曲の構成（イントロ、Aメロ、サビなど）を指定する「メタタグ」を歌詞テキスト内に含めるのがコツです。<br />
                            <code>[Intro]</code> <code>[Verse 1]</code> <code>[Chorus]</code> <code>[Guitar Solo]</code> <code>[Outro]</code> のように括弧で囲むことで、AIが曲の展開を理解してくれます。（※これもGeminiに指示しておけば自動でタグ付けしてくれます！）
                        </p>
                    </div>
                </div>

                <div className="step">
                    <div className="step-number" style={{ background: '#10b981', color: '#fff' }}>4</div>
                    <div className="step-content">
                        <h3 style={{ fontSize: '1.2rem', color: '#fff', marginBottom: '0.5rem' }}>拡張（Extend）で曲をフルサイズに</h3>
                        <p style={{ color: 'var(--text-secondary)' }}>
                            気に入ったフレーズが生成されたら、曲のメニュー（...）から「Extend（拡張）」を使ってフルコーラスの楽曲に仕上げます。不自然に途切れないよう、適切なタイムスタンプ（例: 01:23）から拡張機能を使いましょう。
                        </p>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
