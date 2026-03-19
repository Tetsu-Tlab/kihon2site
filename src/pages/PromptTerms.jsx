import React from 'react';
import { motion } from 'framer-motion';

export function PromptTerms() {
    const terms = [
        {
            category: '🎸 【音楽生成】 SUNO等で使える！', items: [
                { name: 'Epic (エピック)', desc: '【映画のクライマックスのような壮大さにしたい時】オーケストラや強烈なコーラスが響く大迫力の音楽になります。' },
                { name: 'Synthwave (シンセウェイヴ)', desc: '【夜のドライブや、レトロ×未来感を出したい時】80年代風のピコピコ＆重低音がカッコいいシンセ音楽。' },
                { name: 'Lo-Fi / Chill (ローファイ / チル)', desc: '【ゆったり落ち着く、作業用BGMを作りたい時】ノイズ交じりの心地よいビート。勉強やリラックス動画に最適。' },
                { name: 'Cyberpunk (サイバーパンク)', desc: '【近未来・ハイテク・ネオン街のようなかっこよさが欲しい時】バキバキの電子音とハードなビートが特徴。' },
                { name: 'Cinematic (シネマティック)', desc: '【映像に合わせる「劇伴（サントラ）」を作りたい時】映像を引き立てる、感情豊かでスケールの大きい音楽。' },
                { name: 'Upbeat (アップビート)', desc: '【明るく元気で、テンポの速いノリノリの曲にしたい時】ポジティブなVlogやプロモーション動画にぴったり。' },
                { name: 'A cappella (ア・カペラ)', desc: '【人間の声の美しさだけで勝負したい時】楽器を使わず、ボーカルとコーラスだけで構成された音楽になります。' },
                { name: 'Acoustic (アコースティック)', desc: '【アコギやピアノの温かみのある生音感が欲しい時】電子音を使わない、カフェのBGMのような優しい響き。' },
                { name: 'Female Vocal / Male Vocal (女性ボーカル / 男性ボーカル)', desc: '【歌い手の性別を明確に指定したい時】これを入れないとAIがランダムで決定するため、狙った声があるなら必須！' },
                { name: 'Deep Bass (ディープ・ベース)', desc: '【腹にズンズン響く低音が欲しい時】クラブミュージックや、迫力のあるエフェクト動画によく合います。' },
                { name: 'Bossa Nova (ボサノヴァ)', desc: '【おしゃれなカフェや休日の朝のような雰囲気にしたい時】軽快なギターとリズムが特徴の人気ジャンル。' },
                { name: 'EDM (イー・ディー・エム)', desc: '【フェスのように最高に盛り上がる曲にしたい時】強烈なダンスビートとドロップ（サビでの爆発）が特徴。' },
                { name: '[Intro] (イントロ)', desc: '【曲の始まり（前奏）をしっかり作りたい時】歌詞の先頭にこのタグをつけると歌い出し前に自然な伴奏を作ります。' },
                { name: '[Verse] (Aメロ / 平歌)', desc: '【物語の始まり、静かな歌い出しを指定したい時】曲のメインメッセージを語る部分として認識されます。' },
                { name: '[Pre-Chorus] (Bメロ)', desc: '【サビに向かって徐々に盛り上がる助走を作りたい時】ここでテンションを上げ、サビへ繋げます。' },
                { name: '[Chorus] (サビ)', desc: '【曲の一番の爆発・盛り上がりを作りたい時】このタグの直後から、楽器もボーカルも一番派手になります！' },
                { name: '[Bridge] (Cメロ / 大サビ前)', desc: '【曲の雰囲気をガラッと変えてアクセントをつけたい時】2番のサビの後に挟むと、マンネリを防ぎエモくなります。' },
                { name: '[Guitar Solo] (ギターソロ)', desc: '【間奏で、かっこいい楽器のソロパートを入れたい時】歌手が休む間奏部分を指定の楽器で埋めることができます。' },
                { name: '[Drop] (ドロップ)', desc: '【EDM等で、サビの代わりに重低音が爆発するパートを作りたい時】歌ではなく、音の力で「ブチ上がる」瞬間。' },
                { name: '[Outro] (アウトロ)', desc: '【曲の終わり（後奏）を綺麗に締めくくりたい時】AIが突然ブツッと曲を終わらせるのを防ぐ必須タグ。' },
                { name: '[Fade Out] (フェードアウト)', desc: '【音がだんだん小さくなって終わる演出にしたい時】動画のエンディングBGMなどにそのまま使えて便利です。' }
            ]
        },
        {
            category: '🖼️ 【画像生成】 NanobananaやMidjourney等で使える！', items: [
                { name: 'Photorealistic (フォトレアリスティック)', desc: '【実写のような生々しさが欲しい時】写真と見間違うほどのリアルな質感をAIに要求します。' },
                { name: 'Anime style (アニメスタイル)', desc: '【日本の2Dアニメのような可愛い・かっこいいイラストにしたい時】キャラを生成する際、実写化を防ぎます。' },
                { name: 'Studio Ghibli style (スタジオジブリ・スタイル)', desc: '【ジブリ映画のような温かくノスタルジックな風景が欲しい時】自然豊かで繊細なタッチになります。' },
                { name: 'Watercolor (ウォーターカラー / 水彩画)', desc: '【絵本のような、淡く優しいタッチにしたい時】色鮮やかで、滲んだようなアーティスティックな仕上がり。' },
                { name: 'Oil painting (オイル・ペインティング / 油絵)', desc: '【美術館に飾られているような重厚感を出したい時】筆のタッチが残り、クラシックな高級感が出ます。' },
                { name: 'Vector art / Flat design (ベクターアート / フラットデザイン)', desc: '【ロゴやアイコン、シンプルなWebサイト用素材が欲しい時】グラデーションが少ない、パキッとしたイラストに。' },
                { name: 'Isometric (アイソメトリック)', desc: '【箱庭ゲームのように斜め上から見下ろした図解が欲しい時】プレゼン資料の挿絵や、街の全体図などに超便利！' },
                { name: 'Cinematic lighting (シネマティックライティング)', desc: '【映画のワンシーンのようにドラマチックな陰影をつけたい時】とりあえず迷ったらコレ！最高の雰囲気が出ます。' },
                { name: 'Volumetric light / God rays (ボリュメトリック / ゴッドレイ)', desc: '【森の中や教会などで、光の筋（天使の階段）を表現したい時】神々しさMAXで圧倒的な美しさを作れます。' },
                { name: 'Neon lighting (ネオンライティング)', desc: '【サイバーパンク感あふれる、カラフルで強い光が欲しい時】ピンク×青の光の組み合わせで未来感を出します。' },
                { name: 'Golden hour (ゴールデンアワー)', desc: '【ノスタルジックでエモい雰囲気にしたい時】日の出後や日没前のオレンジ色の暖かい光が差し込みます。' },
                { name: 'Rembrandt lighting (レンブラントライティング)', desc: '【人物の顔を美しく、かつ立体的に見せたい時】顔の片側に逆三角形の光を作る、古典絵画のような陰影テクニック。' },
                { name: 'Rim lighting / Backlighting (リムライト / バックライト)', desc: '【被写体の「輪郭」を輝かせて立体感を出したい時】背後から光を当て、背景からキャラを際立たせます。' },
                { name: 'Depth of field / Bokeh (被写界深度 / ボケ)', desc: '【主役（被写体）以外を綺麗にぼかしてプロっぽくしたい時】スマホカメラのポートレートモードのような効果。' },
                { name: 'Macro photography (マクロ撮影)', desc: '【水滴、瞳、昆虫の羽など、ごく小さなものを極限まで拡大したい時】顕微鏡のように緻密で美しい世界を描きます。' },
                { name: '35mm lens / 85mm lens (35ミリ / 85ミリ レンズ)', desc: '【カメラのレンズを指定してリアルな歪みや構図を作りたい時】ポートレートなら85mmを指定すると美しいです。' },
                { name: 'Unreal Engine 5 render (アンリアルエンジン5 レンダー)', desc: '【最新の高画質ゲームのような、超リアルなCGを作りたい時】光の反射や金属の質感が極限まで高められます。' },
                { name: '8k resolution / Masterpiece (8K解像度 / マスターピース)', desc: '【とにかく最高画質・最高傑作を出力させたい時のおまじない】AIの「手抜き」を防ぐためのお約束のタグ。' },
                { name: 'Minimalist (ミニマリスト)', desc: '【余白が多く、ごちゃごちゃしていない洗練された絵が欲しい時】要素を減らし、スタイリッシュにします。' },
                { name: 'Double exposure (多重露光)', desc: '【人物のシルエットの中に風景が透けて見えるなど、芸術的にしたい時】2つの画像を重ね合わせたようなアート表現。' },
                { name: 'Knolling (ノーリング)', desc: '【物を真上から見て、綺麗に等間隔で並べた写真にしたい時】分解図や、アイテムの陳列などオシャレなデザインに。' },
                { name: 'Concept art (コンセプトアート)', desc: '【映画の制作初期に描かれるような、想像力を掻き立てる背景が欲しい時】壮大で作り込まれた世界観。' }
            ]
        },
        {
            category: '🎬 【動画生成】 Veo 3.1やLuma等で使える！', items: [
                { name: 'Pan / Panning (パン / パンニング)', desc: '【広い風景や横長のものを連続で見せたい時】カメラの位置は固定し、レンズを左右に首振りする動き。' },
                { name: 'Tilt (チルト)', desc: '【巨大な建物や、足元から顔へ目線を動かしたい時】カメラの位置は固定し、レンズを上下に振る動き。' },
                { name: 'Tracking / Dolly (トラッキング / ドリー)', desc: '【走っている人物などに並走し、没入感や疾走感を出したい時】被写体と一緒にカメラ自体が前後に移動します。' },
                { name: 'Zoom in / out (ズーム イン / アウト)', desc: '【特定のモノに注目させる（イン）、または全体の状況を明かす（アウト）時】緊張感や孤独感を演出できます。' },
                { name: 'Drone shot / FPV (ドローンショット / 一人称ドローン視点)', desc: '【鳥のように空を飛んだり、高速で建物内をすり抜けたい時】圧倒的なスケール感とスリルを味わえます！' },
                { name: 'Handheld (手持ちカメラ)', desc: '【ドキュメンタリーや、逃走などの緊迫感・リアルさを出したい時】あえて手ブレを発生させるプロンプト。' },
                { name: 'Crane shot (クレーンショット)', desc: '【下から上へ大きく空間を舐め回し、フィナーレ感を出したい時】クレーンを使った壮大で感動的な視点。' },
                { name: 'Close-up (クローズアップ)', desc: '【登場人物の「感情」をダイレクトに伝えたい時】顔や物にグッと寄るショット。涙や笑顔の描写が際立ちます。' },
                { name: 'Wide Shot / Long Shot (ワイドショット)', desc: '【「ここはどこか？」という状況や世界観を最初に説明したい時】被写体と背景全体を入れた引きの構図。' },
                { name: 'Low Angle (ローアングル)', desc: '【ボスキャラや新商品を「強そうに、権威的に」見せたい時】下から見上げて撮ることで威圧感やカリスマ性を！' },
                { name: 'High Angle (ハイアングル)', desc: '【無力さや孤独感、あるいは客観的な状況を示したい時】上から見下ろす俯瞰の構図。' },
                { name: 'Dutch Angle (ダッチアングル)', desc: '【狂気、不安、サイコホラーのような「異常な雰囲気」を出したい時】カメラを意図的に斜めに傾けた構図。' },
                { name: 'Over the Shoulder (肩越しショット / なめショット)', desc: '【対話シーンや、人物が見ているものを視聴者にも見せたい時】誰かの肩越しに被写体を撮る構図。' },
                { name: 'Rule of Thirds (三分割法)', desc: '【映像をとにかくプロっぽく、美しく安定させたい時】画面を縦横三分割し、交点に主役を置く王道テクニック。' },
                { name: 'Slow motion (スローモーション)', desc: '【水しぶきやスポーツの決定的瞬間をエモく感情的に見せたい時】動きをゆっくりにし、流れる涙や雨の美しさを際立たせます。' },
                { name: 'Timelapse (タイムラプス)', desc: '【雲の流れや星の動き、夜の街を数秒で表現したい時】早送りで時間が経過するダイナミックな効果。' },
                { name: 'Wind blowing hair (風になびく髪)', desc: '【単なる静止画ではなく「動画としての動き」を動画AIに強制したい時】AIにちゃんと動かすことを認識させるズルい指定。' },
                { name: 'Smoke rising slowly (ゆっくり立ち昇る煙)', desc: '【コーヒーの湯気や歓楽街など、環境のリアリティを上げたい時】これを足すだけで息遣いが感じられ、空気感が一気に増します。' },
                { name: 'Rain droplets on screen (レンズにつく水滴)', desc: '【雨のシーンで、より現場にいるような臨場感や悲壮感を出したい時】カメラのレンズ側に水滴や泥をつける表現。' },
                { name: 'Motion blur (モーションブラー / 被写体ブレ)', desc: '【F1カーや走る人など、尋常じゃない「スピード感」を作りたい時】素早い動きで残像が発生します。' },
                { name: 'Hyperlapse (ハイパーラプス)', desc: '【早送り(タイムラプス)しながら「カメラが移動」する、ワープしているような映像にしたい時】Vlogの場面転換に超人気のテクニック。' }
            ]
        }
    ];

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div style={{ marginBottom: '3rem' }}>
                <span className="badge" style={{ marginBottom: '1rem', background: 'rgba(16, 185, 129, 0.2)', color: '#10b981' }}>Prompt Dictionary</span>
                <h1 className="page-title">クリエイター必須プロンプト用語大全 ✨</h1>
                <p className="page-description">
                    「音楽」「画像」「動画」の生成それぞれで、これだけは知っておきたい超重要プロンプトを体系的にまとめました！<br />
                    <strong>「どんな生成をしたいのか」</strong>という目的ベースで解説をしているので、欲しい結果に合わせてコピペして使ってくださいね🎮
                </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
                {terms.map((category, idx) => (
                    <div key={idx} className="glass-panel" style={{ padding: '2.5rem', borderTop: `5px solid ${['#f59e0b', '#3b82f6', '#ef4444'][idx]}` }}>
                        <h2 style={{ fontSize: '1.6rem', marginBottom: '1.5rem', color: '#fff', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.8rem' }}>
                            {category.category}
                        </h2>
                        <div className="term-table-wrapper" style={{ border: 'none', background: 'none' }}>
                            <table className="term-table">
                                <thead>
                                    <tr>
                                        <th style={{ width: '40%', background: 'rgba(0,0,0,0.5)', fontSize: '1rem' }}>英語プロンプト (読み方)</th>
                                        <th style={{ background: 'rgba(0,0,0,0.5)', fontSize: '1rem' }}>どんな時に使う？・具体的な効果</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {category.items.map((item, itemIdx) => {
                                        const [enPrompt, ...kanaRest] = item.name.split(' (');
                                        const kana = kanaRest.length > 0 ? `(${kanaRest.join(' (')}` : '';

                                        return (
                                            <tr key={itemIdx}>
                                                <td className="term-name" style={{ verticalAlign: 'top', padding: '1.5rem 1rem' }}>
                                                    <span style={{ display: 'block', fontSize: '1.2rem', marginBottom: '0.4rem', color: ['#f59e0b', '#3b82f6', '#ef4444'][idx] }}>{enPrompt}</span>
                                                    {kana && <span style={{ fontSize: '0.9rem', color: '#aaa', fontWeight: 'normal' }}>{kana}</span>}
                                                </td>
                                                <td className="term-desc" style={{ verticalAlign: 'top', lineHeight: '1.7', padding: '1.5rem 1rem', fontSize: '0.95rem' }}>
                                                    {/* Highlight the purpose part */}
                                                    {item.desc.split('】').map((part, i) => i === 0 ? <span key={i} style={{ color: '#fff', fontWeight: 'bold', display: 'block', marginBottom: '0.3rem' }}>{part}】</span> : <span key={i} style={{ color: '#ccc' }}>{part}</span>)}
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </div>
                ))}
            </div>
        </motion.div>
    );
}
