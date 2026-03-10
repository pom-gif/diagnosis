// ============================================================
// DATA: Questions
// ============================================================

const PROFILE_QUESTIONS = [
    {
        id: 'revenue',
        text: '現在の月商レンジは？',
        options: [
            { value: 'zero', label: 'まだ売上がない' },
            { value: '1-10', label: '月1〜10万円' },
            { value: '10-50', label: '月10〜50万円' },
            { value: '50-100', label: '月50〜100万円' },
            { value: '100+', label: '月100万円以上' }
        ]
    },
    {
        id: 'type',
        text: 'ビジネスの種類は？',
        options: [
            { value: 'coach', label: 'コーチ・コンサル・カウンセラー' },
            { value: 'course', label: 'オンライン講座・教材販売' },
            { value: 'service', label: 'サービス提供（デザイン・ライティング等）' },
            { value: 'ec', label: '物販・EC' },
            { value: 'other', label: 'その他' }
        ]
    },
    {
        id: 'experience',
        text: 'ビジネス歴は？',
        options: [
            { value: '<1', label: '1年未満' },
            { value: '1-3', label: '1〜3年' },
            { value: '3-5', label: '3〜5年' },
            { value: '5+', label: '5年以上' }
        ]
    }
];

const SENSORY_QUESTIONS = [
    '「なぜあなたの商品を買うべきか？」に30秒以内で答えられない',
    '先月の売上が良かった（または悪かった）理由を、論理的に説明できない',
    '値上げしたいが「高いと売れなくなる」と思って踏み切れない',
    'SNS投稿のネタを毎日考えるのが苦痛だ',
    'セールスの成約率を数字で把握していない',
    'メルマガやLINEはあるが「何を送ればいいか分からない」状態',
    '「もっとフォロワーを増やさないと売れない」と思っている',
    '新しいノウハウや教材を買ったが最後まで実践できなかった',
    '自分のビジネスの「ボトルネック」がどこか明確に言えない',
    'お客さんが「なぜ買ってくれたか」を直接聞いたことがない',
    '商品・サービスの「競合との違い」を3つ言えない',
    '「とにかくやるしかない」と気合で乗り越えようとしがちだ',
    '毎月の売上見込みが立てられない',
    '集客・セールス・商品改善を全部自分の手作業でやっている',
    '他人の成功を見ると、焦りと自己否定を感じる'
];

const DESIGN_AREAS = [
    {
        key: 'product',
        name: '商品設計',
        desc: '何を売っているか',
        questions: [
            'あなたの商品の「誰の・どんな問題を・どう解決するか」を1文で言えますか？',
            'ターゲットが「今すぐ欲しい」と感じる商品名・商品コンセプトになっていますか？',
            '価格の根拠を構造的に説明できますか？（「相場だから」「安くしないと売れないから」以外で）',
            '競合商品と比較した時の「あなたの商品が選ばれる理由」を3つ言えますか？',
            '過去の購入者に「なぜ買ったか」をヒアリングし、その回答を商品設計に反映したことがありますか？'
        ]
    },
    {
        key: 'offer',
        name: 'オファー設計',
        desc: 'どう提案しているか',
        questions: [
            '「なぜ今買うべきか」の理由を、相手目線で3つ言えますか？',
            '「なぜあなたから買うべきか」を明確に言語化できていますか？',
            'オファーの内容（提案内容・価格・特典・保証・限定性）を文書化していますか？',
            '直近のセールスの成約率を数字で把握していますか？',
            '不成約の理由をヒアリングし、オファー改善に活かしたことがありますか？'
        ]
    },
    {
        key: 'education',
        name: '教育設計',
        desc: '買う前に何を伝えているか',
        questions: [
            '「お客さんがどんな価値観を持てば、あなたの商品を"必要だ"と感じるか」を言語化できていますか？',
            'メルマガ/LINEの配信で「情報提供」と「価値観教育」を明確に区別できていますか？',
            'ステップメール（自動配信の教育シナリオ）を持っていますか？',
            '教育の結果「相手に信じてもらいたいこと」をリストアップし、配信順序を設計していますか？',
            'セールス前に、ターゲットの「買わない理由」を事前にケアできる設計をしていますか？'
        ]
    },
    {
        key: 'copywriting',
        name: '言語化',
        desc: 'どんな言葉で届けているか',
        questions: [
            'あなたのターゲットが日常的に使う「悩みの言葉」を10個以上リストアップできますか？',
            '商品の価値を「相手のBefore → After」の変化で表現できていますか？',
            'SNS投稿・メルマガの文章に「型」や「構造」を持っていますか？（毎回ゼロから書いていない）',
            'セールスページのヘッドラインを「なぜこの表現なのか」根拠を持って説明できますか？',
            '過去に反応が良かったコピーを「なぜ良かったか」構造的に分析したことがありますか？'
        ]
    },
    {
        key: 'funnel',
        name: '導線設計',
        desc: '認知から購入までどう繋がっているか',
        questions: [
            '「認知 → 興味 → 信頼 → 購入」の各ステップが、具体的な施策として繋がっていますか？',
            'SNS投稿の目的を「リスト獲得」と明確に定義して運用していますか？',
            'リスト登録した人が、自動で教育 → オファーに進む仕組み（ステップメール等）がありますか？',
            '自分が1ヶ月休んでも、売上がゼロにならない仕組みがありますか？',
            '導線の各ステップの「数字」（流入数・登録率・開封率・成約率等）を把握していますか？'
        ]
    }
];

const INTEGRATION_QUESTIONS = [
    '教材やコンサルにそれなりの金額を投資してきた',
    '学んだことは「理解」している。でも「実装」できていない',
    '「何から手をつければいいか分からない」状態が続いている',
    '施策が毎回バラバラで、一貫性がない',
    '「当たった理由」も「外れた理由」も構造的に説明できない',
    '「もう十分学んだはずなのに、なぜ結果が出ないんだろう」と感じている',
    'SNS投稿を止めたら売上が止まりそうで怖い',
    '「努力はしている。でも何を努力すべきか分からない」状態',
    '月によって売上の波が激しい',
    '時間はあるはずなのに、なぜか行動に移せない日がある'
];

// ============================================================
// DATA: Feedback Content
// ============================================================

const SENSORY_FEEDBACK = {
    high: {
        level: '完全な感覚型',
        levelClass: 'level-low',
        body: `<p>「はい」が10個以上。<strong>あなたのビジネスは今、完全に感覚型で動いている状態</strong>です。</p>
<p>ぶっちゃけこの結果が出ていること自体は全く悪いことじゃない。ほとんどの起業家がここからスタートしてます。僕自身もそうだった。何が当たったか分からない、何を改善すべきか分からない、"なんとなく"でセールスしたり集客したりしていた。</p>
<p>問題は<strong>感覚型のまま「努力量」で解決しようとすること</strong>です。投稿を増やす、ローンチする、キャンペーンを打つ、紹介をお願いする──それは「設計の穴」を「労働」で埋めようとしている状態。穴は埋まらないし、疲弊するだけです。</p>
<div class="fb-metaphor">再現性100は誰かに教えると理論上は単純作業以外不可能ですが、自分だけでいいなら可能です。あなただけの勝ちパターンを構築してください。</div>
<p>ここから先の診断結果で「設計の穴」がどこにあるかが見えてきます。じっくり読み進めてください。</p>`
    },
    mid: {
        level: '感覚型寄り',
        levelClass: 'level-mid',
        body: `<p>「はい」が6〜9個。<strong>感覚型寄りだけど、部分的に設計の芽がある状態</strong>です。</p>
<p>全くのゼロじゃない。何かしらの「うまくいくパターン」が見えている部分もあるはず。でも、それが言語化されていない。だから再現できない部分が残ってる。</p>
<p>これ、めちゃくちゃ惜しい状態なんですよ。<strong>あと一歩「なぜうまくいったか」を構造的に理解すれば、売上の波がグッと安定する</strong>ところまで来てる。</p>
<p>下の設計領域別の診断で、<strong>具体的にどの穴を埋めれば一気に変わるか</strong>が見えてきます。</p>`
    },
    low: {
        level: '設計型の素養あり',
        levelClass: 'level-high',
        body: `<p>「はい」が5個以下。<strong>設計型の素養がしっかりあります</strong>。</p>
<p>ビジネスの基本構造を理解している、もしくは無意識に設計できている部分が多い。あとは<strong>特定の穴を見つけて集中的に埋めれば、売上は安定に向かう</strong>段階です。</p>
<p>下の詳細診断で、低スコアの領域がないかチェックしてください。全体が高くても1つの穴が全体を引っ張るケースはめちゃくちゃ多いので。</p>`
    }
};

const AREA_FEEDBACK = {
    product: {
        low: {
            body: `<p>商品設計、正直に言います。<strong>「自分目線」になってる可能性がかなり高い</strong>。</p>
<p>多くの人が見落としてること、1つだけ伝えます。<strong>「良い商品」と「売れる商品」は別物</strong>なんですよ。</p>
<p>良い商品＝あなたが提供できる価値を詰め込んだもの。売れる商品＝相手の頭の中にある問題を、相手の言葉で定義し、相手が欲しい形で届けているもの。</p>
<div class="fb-metaphor">あなたが最高の料理を作れるとしても、お客さんが「今すぐラーメンが食べたい」と思っている時にフランス料理のフルコースを出しても売れません。料理の質の問題ではなく「相手が今すぐ欲しいもの」と「自分が提供しているもの」がズレているのです。</div>
<p>オンラインビジネスでめちゃくちゃよく目にするのは<strong>「あなたの周りやあなたをよく知っている人だけ欲しがっている」商品</strong>。身内が褒めて「売れるよ」と言うから走り始めるけど、一般市場だとニーズがなかったり、そもそも興味すら持ってもらえない。</p>`,
            actions: [
                '「誰の・どんな問題を・どう解決するか」を1文で書き出す',
                'ターゲット5人に「今すぐ解決したいこと」を直接聞く',
                '商品名を「相手の悩みの言葉」で再定義する'
            ]
        },
        mid: {
            body: `<p>商品設計の基礎はある。<strong>でも「穴」が残ってる</strong>。</p>
<p>特に見直してほしいのは<strong>「価格の根拠」と「競合との違い」</strong>。この2つが曖昧だと、値上げができないし、「なんであなたから買うの？」に答えられない。</p>
<p>商品の改善って「中身を増やす」ことじゃないんですよ。<strong>ターゲットの解像度を上げること</strong>です。相手が何に困っていて、何を望んでいるか。その解像度が上がれば、同じ商品でも「あ、これ私のためのやつだ」って感じてもらえるようになる。</p>`,
            actions: [
                '過去の購入者に「なぜ買ったか」をヒアリングする',
                '競合3社の商品と比較して「選ばれる理由」を明文化する',
                '価格の根拠を「提供価値」から逆算して再設計する'
            ]
        },
        high: {
            body: `<p>商品設計はしっかりしてる。<strong>この強みは大きい</strong>。</p>
<p>ここが高い人は「何を売ってるか」が明確で、ターゲットの課題も見えている。あとは<strong>この強みを活かして、他の設計領域（特にオファーと導線）を強化する</strong>段階です。</p>
<p>定期的に購入者の声を構造的に分析して、商品をさらに磨き続けてください。市場は動くので、ターゲットの「今すぐ欲しいもの」も変わっていきます。</p>`,
            actions: [
                '購入者の声を四半期ごとに分析する仕組みを作る',
                '商品ラインナップの階段設計を検討する',
                '低スコアの領域に集中してリソースを振る'
            ]
        }
    },
    offer: {
        low: {
            body: `<p>オファー設計、<strong>ほぼ「ない」状態</strong>に近い。</p>
<p>これ、セールスが苦手だと感じてる人のほとんどがここに引っかかってます。オファーが設計されていないから「良かったら買ってください」というお願いになる。断られると自分が否定された気持ちになる。</p>
<p><strong>オファー＝「何を・誰に・いくらで・なぜ今・なぜあなたから」の設計</strong>です。この5つが明確に設計されていれば、セールスは「お願い」から「提案」に変わる。</p>
<div class="fb-metaphor">体調不良で病院に行ったとします。医者が一言も説明せずに「はい、この薬飲んで」と渡してきたら飲みたくないですよね。でも「あなたの症状は○○です。この薬は△△という成分で3日で改善します。副作用はほぼありません」と言われたら飲む気になる。──薬＝商品は変わっていない。「なぜ必要か」の説明（オファー設計）が変わっただけです。</div>
<p>値下げや特典の大量追加は<strong>オファー設計じゃなくて「オファーの放棄」</strong>。コンビニ袋のまま包装してプレゼントを2個に増やしてるようなもので、渡し方が変わってないから効果を発揮しない。</p>`,
            actions: [
                'オファーの5要素を紙に書き出して言語化する',
                '「なぜ今買うべきか」の理由を3つ用意する',
                '断られた理由をデータとして記録し始める'
            ]
        },
        mid: {
            body: `<p>オファー設計、<strong>部分的にはできてるけど「磨き」が足りない</strong>。</p>
<p>「何を・誰に」は見えてるかもしれない。でも<strong>「なぜ今・なぜあなたから」が弱い</strong>可能性が高い。この2つが曖昧だと、見込み客は「いいな」と思っても「今じゃなくていいか」で離脱する。</p>
<p>あと、成約率を数字で把握していない場合は要注意。数字がなければ改善のしようがない。感覚で「うまくいった気がする」は再現性ゼロなんですよ。</p>`,
            actions: [
                '成約率を計測する仕組みを導入する',
                '不成約者に「買わなかった理由」を聞く',
                'オファーの5要素を文書化してテスト→計測→改善を回す'
            ]
        },
        high: {
            body: `<p>オファー設計、<strong>かなりしっかりしてる</strong>。</p>
<p>ここが高い人は「提案」ができている。断られても「オファーの改善点」として捉えられる。この視点がある限り、セールスに対するメンタルは安定する。</p>
<p>さらに伸ばすなら、<strong>オファーのA/Bテストと保証・リスクリバーサルの強化</strong>。「合わなかったらどうしよう」という不安を取り除く設計が入ると、成約率はさらに跳ねます。</p>`,
            actions: [
                'オファーのバリエーションをA/Bテストする',
                '保証やリスクリバーサルを強化する',
                '成功事例を数字で蓄積して説得力を増す'
            ]
        }
    },
    education: {
        low: {
            body: `<p>教育設計、<strong>ここが一番見落とされがちな領域</strong>です。</p>
<p>超大切な事実を伝えます。<strong>「いきなり売る」と「教育してから売る」では成約率が5〜10倍違う</strong>。</p>
<p>多くの人が「有益な情報を出せば、いつか買ってくれる」と思ってる。でもそれは、レストランの前でメニュー表を見せ続けて「いつか入ってくれるはず」と待っているのと同じなんですよ。</p>
<p><strong>教育＝「相手の価値観を、あなたの商品が必要だと感じる状態に変えること」</strong>。有益な情報の提供とは全く別物。</p>
<div class="fb-metaphor">どんなに良い種（商品）を持っていても、土壌が準備されていなければ芽は出ない。教育とは「土壌を耕す」作業。相手の価値観という土を、あなたの商品が根を張れる状態に整えてから初めて種を蒔く。この順番を飛ばして種だけ蒔いても芽は出ない。</div>
<p>「フォロワー数を増やせば売上が上がる」と信じている人に導線設計の講座を売っても響かない。<strong>まず「フォロワー数と売上は比例しない」という価値観に変わってもらう必要がある。それが教育</strong>です。</p>`,
            actions: [
                '「相手がどんな価値観を持てば商品が必要だと感じるか」をリスト化する',
                'ステップメール（教育シナリオ）の骨子を設計する',
                '「有益な情報」と「価値観を変える教育」を明確に分ける'
            ]
        },
        mid: {
            body: `<p>教育設計、<strong>やっている意識はあるけど「設計」になりきっていない</strong>。</p>
<p>メルマガやLINEで配信はしてる。でもそれが「日記・近況報告・有益情報の配信」になっていないか振り返ってみてください。</p>
<p>教育設計で一番大事なのは<strong>「何を信じてもらえれば買いたくなるか」から逆算すること</strong>。そしてその信念の変化を順番に設計すること（ステップメール）。セールスの前の教育で勝負はついてるんですよ。</p>`,
            actions: [
                '「信じてもらいたいこと」をリストアップして配信順序を設計する',
                'ステップメールを14日間の教育シナリオとして整備する',
                '「買わない理由」を事前にケアする教育コンテンツを追加する'
            ]
        },
        high: {
            body: `<p>教育設計、<strong>しっかり機能している</strong>。</p>
<p>ここが高い人は「売り込み」をしなくても「欲しい」と言われる状態に近い。教育設計が正しくできていれば、同じ商品でも売上が桁違いに変わる。</p>
<p>さらに磨くなら、<strong>各ステップのメール開封率・クリック率を計測して、離脱ポイントを特定する</strong>こと。数字で改善を回せば、教育→オファーの転換率がさらに上がります。</p>`,
            actions: [
                '教育メールの各ステップの開封率・クリック率を分析する',
                '離脱ポイントに追加の教育コンテンツを配置する',
                '教育完了→オファーの転換率を定点観測する'
            ]
        }
    },
    copywriting: {
        low: {
            body: `<p>言語化、<strong>ここが弱いと他の全てがもったいないことになる</strong>。</p>
<p>どんなに素晴らしい商品を作っても、どんなに最高のサービスを提供できても、<strong>それが言葉で伝わらなければ存在しないのと同じ</strong>。</p>
<p>ここで一番多い勘違い。「言語化」＝「自分の言いたいことを上手に書くこと」じゃないんですよ。<strong>「相手の頭の中にある言葉で、相手の問題と解決策を表現する技術」</strong>です。</p>
<div class="fb-metaphor">言語化＝翻訳。あなたの商品の価値は、あなたの頭の中では完璧に理解できている。でもそれは「あなたの言語」で書かれた状態。お客さんが読めるのは「お客さんの言語」だけ。売れる言語化とは、あなたの商品の価値を「相手の頭の中にある言語」に翻訳する技術です。</div>
<p>この違いは<strong>技術であり知識の差</strong>。知っているか、知らないか。シンプルにそれだけ。ありきたりな表現でもターゲットにとって伝わりやすければ問題ないし、変わった表現でも読み手に理解できなければ意味がない。</p>`,
            actions: [
                'ターゲットが日常的に使う「悩みの言葉」を10個リストアップする',
                '商品の価値を「Before → After」で書き直す',
                '過去に反応が良かった言葉を構造的に分析する'
            ]
        },
        mid: {
            body: `<p>言語化、<strong>基礎はあるけど「型」がまだ弱い</strong>。</p>
<p>毎回ゼロから書いている状態なら、それは「言語化の設計」ができていない証拠。反応が良いコピーには必ず構造がある。その構造を「型」として持っているかどうかで、言語化のスピードと精度が全然変わる。</p>
<p><strong>「心と感情が動く文章」を設計する</strong>のが目標。「上手い文章」を目指す必要はない。</p>`,
            actions: [
                'SNS投稿やメルマガの「型」をテンプレート化する',
                'ヘッドラインの表現を「なぜこの表現か」言語化する',
                '反応が良かったコピーをストックして共通パターンを分析する'
            ]
        },
        high: {
            body: `<p>言語化力、<strong>かなり高い水準</strong>。</p>
<p>相手の言葉で書けている。型も持っている。これだけで競合の大半より有利。</p>
<p>さらに上を目指すなら、<strong>「なぜこの表現が効くのか」を構造的に言語化して再現パターンにする</strong>こと。そうすると属人的な「センス」から「仕組み」に変わって、他の人にも教えられるようになります。</p>`,
            actions: [
                '効果的なコピーの「なぜ効くか」を構造分析して蓄積する',
                'A/Bテストでデータに基づくコピー改善を回す',
                '言語化の型をチームやVAにも展開できる形にする'
            ]
        }
    },
    funnel: {
        low: {
            body: `<p>導線設計、<strong>ここが弱いと全部手動になる</strong>。</p>
<p>「投稿しないと売上が止まる」──この状態は仕組みがないことの証拠です。ビジネスには「認知 → 興味 → 信頼 → 購入」という流れがある。この各ステップが具体的な施策として繋がっているのが導線設計。</p>
<p>多くの人は、この流れのどこかが「断絶」してる。SNS投稿はしているけどリストに繋がっていない。リストはあるけど教育のステップがない。セールスはしてるけどオファーが設計されていない。</p>
<div class="fb-metaphor">これは穴の空いたバケツに水を注いでいるようなもの。SNS投稿という「水」をどれだけ注いでも、リストに繋がらない穴、教育がない穴、オファーがない穴から流れ出ていく。「もっと水を注げ（もっと投稿しろ）」ではなく、まず穴を塞ぐこと。</div>
<p><strong>「あなたが手を動かすこと」でしか売上が発生しない構造になっている</strong>。これを「仕組み」に変えるのが導線設計です。飲食店で例えるなら、あなた自身が現場に立ち続けないと店が回らず利益が出ない状態。</p>`,
            actions: [
                '「認知→リスト→教育→オファー」の流れを図に書く',
                'どこが「断絶」しているかを特定する',
                'まず1本だけ「自動で動く導線」を作ることを目標にする'
            ]
        },
        mid: {
            body: `<p>導線設計、<strong>「点」はあるのに「線」になっていない</strong>状態。</p>
<p>個々のパーツはある。SNSもメルマガもやっている。でも全体が1本の線として繋がっていない。だから「この投稿がいくらの売上に繋がったか」が見えない。</p>
<p>一番インパクトが大きいのは<strong>ステップメール（教育→オファーの自動化）</strong>。一度書けば以後ずっと自動で動く。24時間365日、教育が動き続ける。ここから手をつけてください。</p>`,
            actions: [
                '全体の導線を図にして「繋がっていない部分」を可視化する',
                'ステップメール14日間を最優先で整備する',
                '各ステップの数字（登録率・開封率・成約率）の計測を始める'
            ]
        },
        high: {
            body: `<p>導線設計、<strong>仕組みがしっかり動いている</strong>。</p>
<p>ここが高い人は「自分が休んでも売上がゼロにならない」状態に近い。これはビジネスとしてめちゃくちゃ強い。</p>
<p>さらに伸ばすなら、<strong>各ステップの数字を見て「ボトルネック」を定量的に特定する</strong>こと。登録率が低いのか、成約率が低いのか。数字が見えれば、どこに手を打てば売上が上がるかクリアになります。</p>`,
            actions: [
                '各ステップの転換率を定点観測する仕組みを整える',
                'ボトルネックの改善をPDCAで回す',
                'コンテンツ資産（Udemy/Kindle/YouTube等）で自動集客の入口を増やす'
            ]
        }
    }
};

const TYPE_DATA = {
    A: {
        badge: 'TYPE A',
        title: '商品力はあるが「伝える力」が弱い',
        description: 'あなたの商品やサービスの質は高い可能性があります。しかし、その価値が言葉で伝わっていない。そして購入までの導線が設計されていない。「良いものを作れば売れる」──この信念が、ボトルネックになっています。',
        action: '<strong>最優先で取り組むべきこと：</strong><br>① 言語化 → 商品の価値を「相手の言葉」で再定義する<br>② 導線設計 → 認知から購入までの「流れ」を一本の線にする'
    },
    B: {
        badge: 'TYPE B',
        title: '発信はしているが「教育」が抜けている',
        description: 'SNS投稿やメルマガはやっている。導線らしきものもある。でも成約に繋がらない。それは「認知 → 購入」の間にある「教育」のステップが抜けているからです。どんなに良いオファーも、「なぜこの商品が必要なのか」が伝わっていない相手には響きません。',
        action: '<strong>最優先で取り組むべきこと：</strong><br>教育設計 → 「何を信じてもらえれば買いたくなるか」を設計する'
    },
    C: {
        badge: 'TYPE C',
        title: '全体的に「なんとなく」で動いている',
        description: '各設計領域に明確な構造がなく、感覚と努力量で回している状態。最も疲弊しやすく、同時に最も改善余地が大きいタイプです。「何から手をつければいいか分からない」のは、全てを一度に解決しようとしているから。まずは土台から。',
        action: '<strong>最優先で取り組むべきこと：</strong><br>① 商品設計 → 「誰の・何を・どう解決するか」を明確にする<br>② オファー設計 → 「何を・誰に・いくらで・なぜ今・なぜあなたから」を設計する'
    },
    D: {
        badge: 'TYPE D',
        title: '部分的に設計できているが「つながり」がない',
        description: '個々の要素は悪くない。でも全体が一貫して連動していない。「点」はあるのに「線」になっていない状態です。高いスコアの領域と低い領域の差が大きく、低い部分が全体の足を引っ張っています。',
        action: '<strong>最優先で取り組むべきこと：</strong><br>導線設計 → 5つの設計を「1本の線」として接続する。低スコアの領域を集中的に改善すれば、一気にビジネス全体が回り始めます。'
    }
};

const INTEGRATION_FEEDBACK = {
    high: {
        level: '統合度：要注意',
        levelClass: 'level-low',
        body: `<p>「はい」が5個以上。<strong>あなたのビジネスにも「統合の問題」が起きている可能性が高い</strong>。</p>
<p>これ、僕が1000人以上を指導してきた中で何十回と見てきた構造です。知識はある。教材も買った。コンサルも受けた。でも結果が出ない。</p>
<p>共通してるのは「知識がない」ことじゃなくて、<strong>「知識がバラバラのまま繋がっていない」</strong>こと。</p>
<div class="fb-metaphor">パズルのピースは全部持ってるんですよ。でも完成図（箱の表面の絵）がないから組み立てられない。で、「もっとピースが必要なんだ」って思ってまた教材買う。──違う違う。足りないのはピースじゃなくて完成図の方。</div>
<p>知識が「使える」状態になるには3つの条件がいる。<strong>①「いつ使うか」が分かっている ②「他の知識とどう繋がるか」が見えている ③「何のために使うのか」が明確</strong>。この3つが揃って初めて「不活性知識」が「使える知識」に変わる。</p>
<p>今まで学んできたことは一切無駄になっていません。<strong>まだ統合されていなかっただけ</strong>。正しい設計図を手に入れた瞬間、全てが繋がります。手札が揃っている人ほど、構造を手に入れた瞬間の変化がエグいですよ。</p>`
    },
    mid: {
        level: '統合度：改善余地あり',
        levelClass: 'level-mid',
        body: `<p>「はい」が3〜4個。<strong>完全に同じ構造ではないかもしれないけど、感覚型ビジネスのどこかに片足を突っ込んでる</strong>状態。</p>
<p>放置すると、気づいたら両足ハマってることになる。早めに設計側に回るのが吉です。</p>
<p>特に「施策がバラバラ」「当たった理由が分からない」あたりに心当たりがあるなら、<strong>今ある知識を「1つの事業設計図」として統合する作業</strong>が先決。新しい教材を買う前に、今の手札を線で繋ぐことから始めてください。</p>`
    },
    low: {
        level: '統合度：良好',
        levelClass: 'level-high',
        body: `<p>「はい」が2個以下。<strong>知識の統合がかなりできている状態</strong>。</p>
<p>学んだことが「理解」だけでなく「実装」に繋がっている。これは大きな強み。あとは低スコアの設計領域に集中してリソースを振れば、ビジネス全体がさらに加速します。</p>`
    }
};

// ============================================================
// STATE
// ============================================================

let currentScreen = 'landing';
let profileAnswers = {};
let sensoryAnswers = new Array(SENSORY_QUESTIONS.length).fill(null);
let designAnswers = {};
let currentDesignArea = 0;
let integrationAnswers = new Array(INTEGRATION_QUESTIONS.length).fill(null);

DESIGN_AREAS.forEach(area => {
    designAnswers[area.key] = new Array(area.questions.length).fill(null);
});

// ============================================================
// UI: Screen Navigation
// ============================================================

function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const target = document.getElementById('screen-' + screenId);
    if (target) {
        target.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    currentScreen = screenId;
    updateProgress();
}

function updateProgress() {
    const container = document.getElementById('progress-container');
    const bar = document.getElementById('progress-bar');
    const text = document.getElementById('progress-text');

    if (currentScreen === 'landing' || currentScreen === 'results') {
        container.classList.remove('visible');
        return;
    }

    container.classList.add('visible');

    const totalQuestions = 3 + SENSORY_QUESTIONS.length + 25 + INTEGRATION_QUESTIONS.length;
    let answered = 0;

    answered += Object.keys(profileAnswers).length;
    answered += sensoryAnswers.filter(a => a !== null).length;
    Object.values(designAnswers).forEach(arr => {
        answered += arr.filter(a => a !== null).length;
    });
    answered += integrationAnswers.filter(a => a !== null).length;

    const pct = Math.round((answered / totalQuestions) * 100);
    bar.style.width = pct + '%';
    text.textContent = `${answered} / ${totalQuestions} 問回答済み`;
}

function startDiagnosis() {
    showScreen('step1');
    renderProfileQuestions();
}

function nextStep() {
    if (currentScreen === 'step1') {
        showScreen('step2');
        renderSensoryQuestions();
    } else if (currentScreen === 'step2') {
        showScreen('step3');
        currentDesignArea = 0;
        renderDesignQuestions();
    } else if (currentScreen === 'step3') {
        showScreen('step4');
        renderIntegrationQuestions();
    }
}

function prevStep() {
    if (currentScreen === 'step1') {
        showScreen('landing');
    } else if (currentScreen === 'step2') {
        showScreen('step1');
    } else if (currentScreen === 'step3') {
        if (currentDesignArea > 0) {
            currentDesignArea--;
            renderDesignQuestions();
        } else {
            showScreen('step2');
        }
    } else if (currentScreen === 'step4') {
        showScreen('step3');
        currentDesignArea = DESIGN_AREAS.length - 1;
        renderDesignQuestions();
    }
}

function restartDiagnosis() {
    profileAnswers = {};
    sensoryAnswers = new Array(SENSORY_QUESTIONS.length).fill(null);
    DESIGN_AREAS.forEach(area => {
        designAnswers[area.key] = new Array(area.questions.length).fill(null);
    });
    integrationAnswers = new Array(INTEGRATION_QUESTIONS.length).fill(null);
    currentDesignArea = 0;
    showScreen('landing');
}

// ============================================================
// UI: Step 1 - Profile
// ============================================================

function renderProfileQuestions() {
    const container = document.getElementById('profile-questions');
    container.innerHTML = PROFILE_QUESTIONS.map((q, qi) => `
        <div class="profile-question fade-in fade-in-delay-${qi + 1}">
            <span class="q-label">${q.text}</span>
            <div class="option-grid">
                ${q.options.map(opt => `
                    <button class="option-btn ${profileAnswers[q.id] === opt.value ? 'selected' : ''}"
                        onclick="selectProfile('${q.id}', '${opt.value}', this)">
                        ${opt.label}
                    </button>
                `).join('')}
            </div>
        </div>
    `).join('');
    checkStep1Complete();
}

function selectProfile(qId, value, el) {
    profileAnswers[qId] = value;
    const parent = el.closest('.option-grid');
    parent.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
    el.classList.add('selected');
    checkStep1Complete();
    updateProgress();
}

function checkStep1Complete() {
    const btn = document.getElementById('btn-step1-next');
    btn.disabled = Object.keys(profileAnswers).length < PROFILE_QUESTIONS.length;
}

// ============================================================
// UI: Step 2 - Sensory Check
// ============================================================

function renderSensoryQuestions() {
    const container = document.getElementById('sensory-questions');
    container.innerHTML = SENSORY_QUESTIONS.map((q, i) => `
        <div class="yn-question ${sensoryAnswers[i] !== null ? 'answered' : ''}" id="sensory-q-${i}">
            <div class="q-text"><span class="q-number">${i + 1}.</span>${q}</div>
            <div class="yn-buttons">
                <button class="yn-btn ${sensoryAnswers[i] === true ? 'selected-yes' : ''}"
                    onclick="answerSensory(${i}, true)">はい</button>
                <button class="yn-btn ${sensoryAnswers[i] === false ? 'selected-no' : ''}"
                    onclick="answerSensory(${i}, false)">いいえ</button>
            </div>
        </div>
    `).join('');
    checkStep2Complete();
}

function answerSensory(index, value) {
    sensoryAnswers[index] = value;
    const qEl = document.getElementById('sensory-q-' + index);
    qEl.classList.add('answered');
    qEl.querySelectorAll('.yn-btn').forEach(b => {
        b.classList.remove('selected-yes', 'selected-no');
    });
    if (value) {
        qEl.querySelector('.yn-btn:first-child').classList.add('selected-yes');
    } else {
        qEl.querySelector('.yn-btn:last-child').classList.add('selected-no');
    }
    checkStep2Complete();
    updateProgress();
}

function checkStep2Complete() {
    const btn = document.getElementById('btn-step2-next');
    btn.disabled = sensoryAnswers.some(a => a === null);
}

// ============================================================
// UI: Step 3 - Design Areas
// ============================================================

function renderDesignQuestions() {
    const area = DESIGN_AREAS[currentDesignArea];

    const tabsContainer = document.getElementById('design-area-tabs');
    tabsContainer.innerHTML = DESIGN_AREAS.map((a, i) => {
        const isComplete = designAnswers[a.key].every(v => v !== null);
        const isActive = i === currentDesignArea;
        let cls = 'area-tab';
        if (isActive) cls += ' active';
        else if (isComplete) cls += ' completed';
        return `<button class="${cls}" onclick="jumpToDesignArea(${i})">${a.name}</button>`;
    }).join('');

    const container = document.getElementById('design-questions');
    container.innerHTML = `
        <div class="design-area-header fade-in">
            <div class="area-name">${area.name}</div>
            <div class="area-desc">${area.desc}</div>
        </div>
        ${area.questions.map((q, i) => `
            <div class="rating-question ${designAnswers[area.key][i] !== null ? 'answered' : ''}" id="design-q-${i}">
                <div class="q-text"><span class="q-number">Q${i + 1}.</span> ${q}</div>
                <div class="rating-buttons">
                    ${[1, 2, 3, 4, 5].map(v => `
                        <button class="rating-btn ${designAnswers[area.key][i] === v ? 'selected' : ''}"
                            onclick="answerDesign('${area.key}', ${i}, ${v})">${v}</button>
                    `).join('')}
                </div>
                <div class="rating-labels">
                    <span>できていない</span>
                    <span>完全にできている</span>
                </div>
            </div>
        `).join('')}
    `;

    const prevBtn = document.getElementById('btn-design-prev');
    const nextBtn = document.getElementById('btn-design-next');

    prevBtn.textContent = currentDesignArea === 0 ? '← 戻る' : '← 前の領域';
    prevBtn.onclick = currentDesignArea === 0 ? () => { showScreen('step2'); } : () => prevDesignArea();

    if (currentDesignArea === DESIGN_AREAS.length - 1) {
        nextBtn.textContent = '次へ →';
        nextBtn.onclick = () => {
            showScreen('step4');
            renderIntegrationQuestions();
        };
    } else {
        nextBtn.textContent = '次の領域へ →';
        nextBtn.onclick = () => nextDesignArea();
    }

    checkDesignComplete();
}

function answerDesign(areaKey, index, value) {
    designAnswers[areaKey][index] = value;
    const qEl = document.getElementById('design-q-' + index);
    qEl.classList.add('answered');
    qEl.querySelectorAll('.rating-btn').forEach(b => b.classList.remove('selected'));
    qEl.querySelectorAll('.rating-btn')[value - 1].classList.add('selected');
    checkDesignComplete();
    updateProgress();
}

function nextDesignArea() {
    if (currentDesignArea < DESIGN_AREAS.length - 1) {
        currentDesignArea++;
        renderDesignQuestions();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function prevDesignArea() {
    if (currentDesignArea > 0) {
        currentDesignArea--;
        renderDesignQuestions();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function jumpToDesignArea(index) {
    currentDesignArea = index;
    renderDesignQuestions();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function checkDesignComplete() {
    const area = DESIGN_AREAS[currentDesignArea];
    const nextBtn = document.getElementById('btn-design-next');
    nextBtn.disabled = designAnswers[area.key].some(v => v === null);
}

// ============================================================
// UI: Step 4 - Integration Check
// ============================================================

function renderIntegrationQuestions() {
    const container = document.getElementById('integration-questions');
    container.innerHTML = INTEGRATION_QUESTIONS.map((q, i) => `
        <div class="yn-question ${integrationAnswers[i] !== null ? 'answered' : ''}" id="int-q-${i}">
            <div class="q-text"><span class="q-number">${i + 1}.</span>${q}</div>
            <div class="yn-buttons">
                <button class="yn-btn ${integrationAnswers[i] === true ? 'selected-yes' : ''}"
                    onclick="answerIntegration(${i}, true)">はい</button>
                <button class="yn-btn ${integrationAnswers[i] === false ? 'selected-no' : ''}"
                    onclick="answerIntegration(${i}, false)">いいえ</button>
            </div>
        </div>
    `).join('');
    checkStep4Complete();
}

function answerIntegration(index, value) {
    integrationAnswers[index] = value;
    const qEl = document.getElementById('int-q-' + index);
    qEl.classList.add('answered');
    qEl.querySelectorAll('.yn-btn').forEach(b => {
        b.classList.remove('selected-yes', 'selected-no');
    });
    if (value) {
        qEl.querySelector('.yn-btn:first-child').classList.add('selected-yes');
    } else {
        qEl.querySelector('.yn-btn:last-child').classList.add('selected-no');
    }
    checkStep4Complete();
    updateProgress();
}

function checkStep4Complete() {
    const btn = document.getElementById('btn-step4-next');
    btn.disabled = integrationAnswers.some(a => a === null);
}

// ============================================================
// SCORING
// ============================================================

function calcSensoryScore() {
    return sensoryAnswers.filter(a => a === true).length;
}

function calcDesignScores() {
    const scores = {};
    DESIGN_AREAS.forEach(area => {
        scores[area.key] = designAnswers[area.key].reduce((sum, v) => sum + (v || 0), 0);
    });
    return scores;
}

function calcDesignTotal(scores) {
    return Object.values(scores).reduce((sum, v) => sum + v, 0);
}

function calcIntegrationScore() {
    return integrationAnswers.filter(a => a === true).length;
}

function determineType(scores) {
    const { product, offer, education, copywriting, funnel } = scores;
    const values = Object.values(scores);
    const avg = values.reduce((a, b) => a + b, 0) / values.length;
    const max = Math.max(...values);
    const min = Math.min(...values);
    const spread = max - min;

    if (values.every(v => v <= 15)) return 'C';
    if (product >= 18 && (copywriting <= 15 || funnel <= 15)) return 'A';
    if (funnel >= 13 && education <= 12) return 'B';
    if (spread >= 10) return 'D';
    if (avg <= 13) return 'C';
    if (copywriting <= 13 || funnel <= 13) return 'A';
    if (education <= 13) return 'B';
    return 'D';
}

function getScoreLevel(score, max) {
    const pct = score / max;
    if (pct <= 0.4) return 'low';
    if (pct <= 0.72) return 'mid';
    return 'high';
}

// ============================================================
// RESULTS
// ============================================================

function showResults() {
    const sensoryScore = calcSensoryScore();
    const designScores = calcDesignScores();
    const designTotal = calcDesignTotal(designScores);
    const integrationScore = calcIntegrationScore();
    const type = determineType(designScores);

    showScreen('results');

    document.getElementById('sensory-score').textContent = sensoryScore;
    const sensoryLevelKey = sensoryScore >= 10 ? 'high' : sensoryScore >= 6 ? 'mid' : 'low';
    document.getElementById('sensory-level').textContent =
        `/ 15　${SENSORY_FEEDBACK[sensoryLevelKey].level}`;

    document.getElementById('design-total-score').textContent = designTotal;
    document.getElementById('integration-score').textContent = integrationScore;

    const intLevelKey = integrationScore >= 5 ? 'high' : integrationScore >= 3 ? 'mid' : 'low';
    document.getElementById('integration-level').textContent =
        `/ 10　${INTEGRATION_FEEDBACK[intLevelKey].level}`;

    renderRadarChart(designScores);
    renderAreaScoreList(designScores);
    renderTypeCard(type);
    renderSensoryFeedback(sensoryLevelKey);
    renderAreaFeedbacks(designScores);
    renderIntegrationFeedback(intLevelKey);
    renderNextSteps(type, designScores);
    renderFinalMessage();
}

function renderRadarChart(scores) {
    const ctx = document.getElementById('radar-chart').getContext('2d');
    const labels = DESIGN_AREAS.map(a => a.name);
    const data = DESIGN_AREAS.map(a => scores[a.key]);

    if (window.radarChartInstance) {
        window.radarChartInstance.destroy();
    }

    window.radarChartInstance = new Chart(ctx, {
        type: 'radar',
        data: {
            labels: labels,
            datasets: [{
                label: 'あなたのスコア',
                data: data,
                backgroundColor: 'rgba(201, 168, 76, 0.2)',
                borderColor: 'rgba(201, 168, 76, 0.8)',
                borderWidth: 2,
                pointBackgroundColor: '#c9a84c',
                pointBorderColor: '#c9a84c',
                pointRadius: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            scales: {
                r: {
                    min: 0,
                    max: 25,
                    ticks: {
                        stepSize: 5,
                        color: '#6a6a7a',
                        backdropColor: 'transparent',
                        font: { size: 10 }
                    },
                    grid: {
                        color: 'rgba(255,255,255,0.08)'
                    },
                    angleLines: {
                        color: 'rgba(255,255,255,0.08)'
                    },
                    pointLabels: {
                        color: '#e8e8f0',
                        font: { size: 13, weight: '500', family: "'Noto Sans JP', sans-serif" }
                    }
                }
            },
            plugins: {
                legend: { display: false }
            }
        }
    });
}

function renderAreaScoreList(scores) {
    const container = document.getElementById('area-score-list');
    container.innerHTML = DESIGN_AREAS.map(area => {
        const score = scores[area.key];
        const level = getScoreLevel(score, 25);
        const cls = level === 'low' ? 'score-low' : level === 'mid' ? 'score-mid' : 'score-high';
        return `
            <div class="area-score-item">
                <span class="area-label">${area.name}</span>
                <span class="area-value ${cls}">${score} / 25</span>
            </div>
        `;
    }).join('');
}

function renderTypeCard(type) {
    const data = TYPE_DATA[type];
    document.getElementById('type-card').innerHTML = `
        <span class="type-badge">${data.badge}</span>
        <h4>${data.title}</h4>
        <div class="type-description">${data.description}</div>
        <div class="type-action">${data.action}</div>
    `;
}

function renderSensoryFeedback(levelKey) {
    const fb = SENSORY_FEEDBACK[levelKey];
    document.getElementById('sensory-feedback').innerHTML = `
        <span class="fb-level ${fb.levelClass}">${fb.level}</span>
        <div class="fb-body">${fb.body}</div>
    `;
}

function renderAreaFeedbacks(scores) {
    const container = document.getElementById('area-feedbacks');
    container.innerHTML = DESIGN_AREAS.map(area => {
        const score = scores[area.key];
        const level = getScoreLevel(score, 25);
        const fb = AREA_FEEDBACK[area.key][level];
        const levelLabel = level === 'low' ? '要改善' : level === 'mid' ? '改善余地あり' : '良好';
        const levelClass = level === 'low' ? 'level-low' : level === 'mid' ? 'level-mid' : 'level-high';

        return `
            <div class="feedback-card fade-in">
                <div class="fb-title">
                    ${area.name}
                    <span class="fb-score">${score} / 25</span>
                </div>
                <span class="fb-level ${levelClass}">${levelLabel}</span>
                <div class="fb-body">${fb.body}</div>
                <div class="fb-action">
                    <div class="fb-action-title">▶ まずやるべきこと</div>
                    <ul>
                        ${fb.actions.map(a => `<li>${a}</li>`).join('')}
                    </ul>
                </div>
            </div>
        `;
    }).join('');
}

function renderIntegrationFeedback(levelKey) {
    const fb = INTEGRATION_FEEDBACK[levelKey];
    document.getElementById('integration-feedback').innerHTML = `
        <span class="fb-level ${fb.levelClass}">${fb.level}</span>
        <div class="fb-body">${fb.body}</div>
    `;
}

function renderNextSteps(type, scores) {
    const lowestArea = DESIGN_AREAS.reduce((min, area) =>
        scores[area.key] < scores[min.key] ? area : min
    , DESIGN_AREAS[0]);

    document.getElementById('next-steps').innerHTML = `
        <div class="step-item">
            <div class="step-num">1</div>
            <div class="step-content">
                <h4>最大のボトルネックに集中する</h4>
                <p>あなたの最大のボトルネックは<strong>「${lowestArea.name}」</strong>（${scores[lowestArea.key]}点）。他の領域をどれだけ改善しても、ここが足を引っ張り続けます。ここを最優先で着手してください。</p>
            </div>
        </div>
        <div class="step-item">
            <div class="step-num">2</div>
            <div class="step-content">
                <h4>「1本の導線」を作る</h4>
                <p>フロント商品 → メルマガ登録 → ステップメール → オファー。まずこの1本が自動で動く状態を作ることが、安定収入への第一歩です。</p>
            </div>
        </div>
        <div class="step-item">
            <div class="step-num">3</div>
            <div class="step-content">
                <h4>設計を学び、仕組みにする</h4>
                <p>「何を・どの順番で・なぜやるか」が見えた時、ビジネスは根っこから変わります。感覚型から設計型へ。この転換が全ての始まりです。</p>
            </div>
        </div>
    `;
}

function renderFinalMessage() {
    document.getElementById('final-message').innerHTML = `
        <p>売上が安定しない原因は、才能がないからでも、フォロワーが少ないからでも、努力が足りないからでもありません。</p>
        <p><strong>ビジネスの「設計」がまだされていなかっただけ</strong>です。</p>
        <p>問題が見えれば、解決策は設計できる。<br>これが、感覚型と設計型の最大の違いです。</p>
        <p>あなたのビジネスには、設計されていない可能性がまだ眠っています。</p>
        <div class="final-quote">マーケを学べ。自動化しろ。資産家側に回れ。</div>
    `;
}
