    const ASSET = 'assets/minigames/crops/';
    const SPRITE = 'assets/minigames/transparent/';
    const IDOL = 'assets/title-idols/backgrounds/';
    const CHIBI = 'assets/chibis/';
    const GAMES = {
      runner: {
        name: '数学クイズラン',
        mark: '走',
        description: '10秒以内に、答えが大きい数式を左右ボタンから選ぶゲーム。',
        coachName: '海崎リナ',
        coachLine: '「大きいのは？」を見て、10秒以内に右か左を押して。',
        coach: `${IDOL}rina.png`,
        chibi: `${CHIBI}rina-game.png`,
        bg: 'assets/minigames/runner-manga/math-quiz-run-ground-v1.png',
        hero: `${SPRITE}idol-run.png`,
        howto: 'assets/minigames/runner-manga/math-quiz-run-ground-v1.png',
        stageLabel: '数式モード / 計算モード',
        stageNames: ['数式', '計算'],
        startLabel: 'モードを選ぶ',
        steps: [
          '問題を見る',
          '右か左',
          '10秒以内',
          'ゴール'
        ],
        assets: ['idol-run.png', 'runner-boss.png', 'item-blue-dumbbell.png', 'item-pink-dumbbell.png', 'item-lollipop.png', 'item-candy.png']
      },
      jump: {
        name: 'ジャンプリズム',
        mark: '跳',
        description: '長押しジャンプで障害物と穴をよけ、ゴールテープまで走り抜ける。穴は一発アウト。',
        coachName: '西園寺レイカ',
        coachLine: '胸を張って、優雅に飛び越えてみせますわ。',
        coach: `${IDOL}reika.png`,
        chibi: `${CHIBI}reika-literature.png`,
        bg: 'assets/minigames/jump/jump-athletic-panorama-v2.png',
        hero: 'assets/minigames/jump/jump-jump-reika-v1.png',
        howto: 'assets/minigames/jump/jump-howto-gameplay-v2.png',
        steps: [
          '右へ走る',
          '長押しでジャンプ',
          '障害物・穴をよける',
          'テープを切る'
        ],
        assets: [
          'assets/minigames/jump/jump-run-reika-chibi-v1.png',
          'assets/minigames/jump/jump-obstacle-hurdle.png',
          'assets/minigames/jump/jump-obstacle-blocks.png',
          'assets/minigames/jump/jump-obstacle-roller.png'
        ]
      },
      reflex: {
        name: '電場コネクト',
        mark: '電',
        description: '正負の点電荷を置いて電場を作り、試験電荷や照射電子をターゲットへ導く物理パズル。',
        coachName: '黒瀬ミオ',
        coachLine: '最初は電場を見ながら実験。正電荷と電子で動く向きが逆になることを確かめましょう。',
        coach: `${IDOL}mio.png`,
        chibi: `${CHIBI}mio-manual.png`,
        bg: 'assets/minigames/electric-field-preview.svg',
        hero: `${CHIBI}mio-manual.png`,
        howto: 'assets/minigames/electric-field-preview.svg',
        steps: [
          '＋か−の点電荷を選ぶ',
          'チャンバー内へ配置',
          '電場の矢印を観察',
          'RUNで粒子を導く'
        ],
        stageLabel: '3 CHAPTER / 30 STAGE',
        stageNames: ['第1章 電場', '第2章 原子軌道', '第3章 分子形状'],
        startLabel: '章を選ぶ',
        assets: []
      },
      memory: {
        name: '四色記憶',
        mark: '色',
        description: '動きの変わる色列を覚え、各ステージ3回答える記憶ゲーム。',
        coachName: '白瀬ルナ',
        coachLine: '一列ずつ落ち着いて。後半は二列、最後は三列を同時に覚えます。',
        coach: `${IDOL}luna.png`,
        chibi: `${CHIBI}luna-sim.png`,
        bg: `${ASSET}memory-bg.png`,
        hero: `${SPRITE}idol-memory.png`,
        howto: `${ASSET}memory-howto.png`,
        steps: [
          '動きを見る',
          '列ごとに覚える',
          '3回答える',
          '最大3列'
        ],
        assets: ['idol-memory.png', 'orb-red.png', 'orb-blue.png', 'orb-green.png', 'orb-yellow.png']
      },
      starshot: {
        name: 'スターショット・サバイバーズ',
        mark: '星',
        description: '海崎リナと出撃。敵を倒してEXPを集め、大幅強化を選びながら3体のボスへ挑むオートシューティング。',
        coachName: '海崎リナ',
        coachLine: '動くのは任せた！ ショットは自動でいくよ。',
        coach: `${IDOL}rina.png`,
        chibi: `${CHIBI}rina-game.png`,
        bg: 'assets/minigames/starshot/card.svg',
        hero: 'assets/menu/idol-training-idle.png',
        howto: 'assets/minigames/starshot/card.svg',
        stageLabel: '全3ステージ / 各ステージにボス',
        stageNames: ['ネオン', 'ミラージュ', 'リアクター'],
        startLabel: 'STAGE 1から開始',
        href: 'starshot-survivors.html',
        steps: ['移動', 'AUTO SHOT', 'EXP回収', 'LEVEL UP'],
        assets: ['assets/menu/idol-training-idle.png', 'assets/minigames/starshot/card.svg']
      }
    };

    const IDEAS = {
      climb: {
        name: 'スピードクライム',
        bg: `${IDOL}hinata.png`,
        coachName: '小羽ひなた',
        copy: 'タイミングよく左右を押して、壁を駆け上がる連打アクション。焦るほど落ちやすい。',
        points: ['左右交互タップ', '落下ゲージつき', '短時間でかなり熱い']
      },
      spotlight: {
        name: 'スポットライト',
        bg: `${IDOL}reika.png`,
        coachName: '西園寺レイカ',
        copy: '移動するスポットライトにキャラを入れ続ける集中ゲーム。光の中心ほどスコアが伸びる。',
        points: ['ドラッグ操作', 'ステージ感が強い', 'スマホでも直感的']
      },
      slide: {
        name: 'スライドダンス',
        bg: `${IDOL}mio.png`,
        coachName: '黒瀬ミオ',
        copy: '画面に出る短い軌跡をなぞるゲーム。きれいになぞれるほどコンボが伸びる。',
        points: ['タッチ向き', '見た目が派手', '短時間で遊べる']
      },
      balance: {
        name: 'バランスレッスン',
        bg: `${IDOL}luna.png`,
        coachName: '白瀬ルナ',
        copy: '揺れるバーを中心に保つゲーム。ゆっくりした操作で落ち着いて遊べる。',
        points: ['集中系', '難易度調整しやすい', '色数を抑えて上品に作れる']
      }
    };

    const SCORE_KEY = 'nvDftMinigameScores.v2';
    const PLAY_LOG_KEY = 'nvDftMinigameDaily.v2';
    const RUNNER_PROGRESS_KEY = 'nvDftRunnerProgress.v2';
    const lastRunnerRoundSignatures = {};

    function runnerRandomInt(min, max) {
      return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    function runnerShuffle(items) {
      const shuffled = items.map(item => item);
      for (let index = shuffled.length - 1; index > 0; index -= 1) {
        const swapIndex = runnerRandomInt(0, index);
        [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
      }
      return shuffled;
    }

    function runnerCalculationExpression(level) {
      const kinds = level === 0
        ? ['add', 'multiply']
        : ['add', 'multiply', 'subtract', 'divide', 'parentheses'];
      const kind = kinds[runnerRandomInt(0, kinds.length - 1)];
      if (kind === 'add') {
        const left = level ? runnerRandomInt(18, 68) : runnerRandomInt(5, 19);
        const right = level ? runnerRandomInt(11, 49) : runnerRandomInt(4, 17);
        return { text: `${left} + ${right}`, value: left + right };
      }
      if (kind === 'multiply') {
        const left = level ? runnerRandomInt(6, 13) : runnerRandomInt(2, 8);
        const right = level ? runnerRandomInt(4, 9) : runnerRandomInt(2, 7);
        return { text: `${left} × ${right}`, value: left * right };
      }
      if (kind === 'subtract') {
        const right = runnerRandomInt(11, 42);
        const value = runnerRandomInt(24, 82);
        return { text: `${value + right} − ${right}`, value };
      }
      if (kind === 'divide') {
        const divisor = runnerRandomInt(2, 9);
        const value = runnerRandomInt(16, 72);
        return { text: `${value * divisor} ÷ ${divisor}`, value };
      }
      const left = runnerRandomInt(7, 24);
      const right = runnerRandomInt(4, 18);
      const multiplier = runnerRandomInt(2, 4);
      return { text: `(${left} + ${right}) × ${multiplier}`, value: (left + right) * multiplier };
    }

    function runnerExpressionForValue(value) {
      const kinds = ['add', 'subtract', 'divide'];
      const factors = [];
      for (let factor = 2; factor <= 12; factor += 1) {
        if (value % factor === 0) factors.push(factor);
      }
      if (factors.length) kinds.push('multiply');
      if (value % 2 === 0 || value % 3 === 0) kinds.push('parentheses');
      const kind = kinds[runnerRandomInt(0, kinds.length - 1)];
      if (kind === 'add') {
        const left = runnerRandomInt(Math.max(10, Math.floor(value * .28)), Math.max(18, Math.floor(value * .72)));
        return { text: `${left} + ${value - left}`, value };
      }
      if (kind === 'subtract') {
        const right = runnerRandomInt(Math.max(12, Math.floor(value * .12)), Math.max(24, Math.floor(value * .48)));
        return { text: `${value + right} − ${right}`, value };
      }
      if (kind === 'divide') {
        const divisor = runnerRandomInt(2, 9);
        return { text: `${value * divisor} ÷ ${divisor}`, value };
      }
      if (kind === 'parentheses') {
        const multipliers = [2, 3].filter(multiplier => value % multiplier === 0);
        const multiplier = multipliers[runnerRandomInt(0, multipliers.length - 1)];
        const subtotal = value / multiplier;
        const left = runnerRandomInt(Math.max(5, Math.floor(subtotal * .3)), Math.max(8, Math.floor(subtotal * .7)));
        return { text: `(${left} + ${subtotal - left}) × ${multiplier}`, value };
      }
      const factor = factors[runnerRandomInt(0, factors.length - 1)];
      return { text: `${factor} × ${value / factor}`, value };
    }

    function runnerComparisonValues(minimum, maximum, gapRange, roundIndex) {
      const [gapMin, gapMax] = gapRange;
      const pattern = roundIndex % 3;
      for (let attempt = 0; attempt < 80; attempt += 1) {
        let gap = runnerRandomInt(gapMin, gapMax);
        if (pattern === 0) {
          const firstMultiple = Math.ceil(gapMin / 10) * 10;
          const lastMultiple = Math.floor(gapMax / 10) * 10;
          if (firstMultiple <= lastMultiple) {
            gap = runnerRandomInt(firstMultiple / 10, lastMultiple / 10) * 10;
          }
        }
        const larger = runnerRandomInt(minimum, maximum);
        const smaller = larger - gap;
        if (smaller <= 0) continue;
        const sameLastDigit = larger % 10 === smaller % 10;
        const misleadingLastDigit = larger % 10 < smaller % 10;
        if (pattern === 0 && !sameLastDigit) continue;
        if (pattern === 1 && !misleadingLastDigit) continue;
        return { larger, smaller };
      }
      const larger = runnerRandomInt(minimum, maximum);
      return { larger, smaller: Math.max(1, larger - runnerRandomInt(gapMin, gapMax)) };
    }

    function generateRunnerCalculationRounds(stageIndex) {
      const key = `calculation-${stageIndex}`;
      let rounds = [];
      let signature = '';
      for (let attempt = 0; attempt < 12; attempt += 1) {
        rounds = Array.from({ length: 5 }, (_, roundIndex) => {
          const valueRanges = stageIndex === 0
            ? [[28, 72], [42, 110], [64, 160], [90, 220], [130, 320]]
            : stageIndex === 1
              ? [[90, 240], [140, 380], [240, 680], [420, 1100], [680, 1800]]
              : [[320, 980], [480, 1600], [1800, 9800], [4200, 28000], [18000, 98000]];
          const gapRanges = stageIndex === 0
            ? [[6, 12], [8, 18], [10, 24], [12, 30], [15, 36]]
            : stageIndex === 1
              ? [[10, 24], [14, 36], [18, 54], [26, 72], [35, 110]]
              : [[20, 70], [30, 120], [120, 520], [240, 980], [1200, 5200]];
          const [minimum, maximum] = valueRanges[roundIndex];
          const { larger, smaller } = runnerComparisonValues(minimum, maximum, gapRanges[roundIndex], roundIndex);
          const pair = [runnerExpressionForValue(larger), runnerExpressionForValue(smaller)];
          return Math.random() < .5 ? pair : [pair[1], pair[0]];
        });
        signature = rounds.flat().map(item => item.text).join('|');
        if (signature !== lastRunnerRoundSignatures[key]) break;
      }
      lastRunnerRoundSignatures[key] = signature;
      return rounds;
    }

    function buildRunnerRounds(modeKey, stageIndex, stage) {
      if (modeKey === 'calculation') return generateRunnerCalculationRounds(stageIndex);
      const rounds = runnerShuffle(stage.rounds).map(pair => pair.map(item => ({ ...item })));
      const invalidPair = rounds.find(pair => Math.abs(pair[0].value - pair[1].value) < 3);
      if (invalidPair) throw new Error(`数式モードの結果差が3未満です: ${invalidPair[0].text} / ${invalidPair[1].text}`);
      return rounds;
    }

    const RUNNER_MODES = {
      formula: {
        name: '数式モード',
        short: '数式',
        note: 'π・微積・ラプラス変換などを比較',
        stages: [
          {
            name: '有名な数', difficulty: 1,
            rounds: [
              [{ text: 'π + 6', value: Math.PI + 6 }, { text: 'ln(10) + 1', value: Math.log(10) + 1 }],
              [{ text: '√50 + π', value: Math.sqrt(50) + Math.PI }, { text: 'e² − 1', value: Math.E ** 2 - 1 }],
              [{ text: '5! ÷ 10', value: 12 }, { text: '2π', value: Math.PI * 2 }],
              [{ text: '|3 + 4i| + 2', value: 7 }, { text: 'π', value: Math.PI }],
              [{ text: '30 sin(50°)', value: 30 * Math.sin(50 * Math.PI / 180) }, { text: '30 cos(50°)', value: 30 * Math.cos(50 * Math.PI / 180) }],
            ],
          },
          {
            name: '微分・積分', difficulty: 2,
            rounds: [
              [{ text: '2∫₀³ x dx', value: 9 }, { text: '∫₀² x² dx', value: 8 / 3 }],
              [{ text: 'd/dx (x³) │ₓ₌₂', value: 12 }, { text: 'd/dx (x²+3x) │ₓ₌₂', value: 7 }],
              [{ text: '3∫₀^π sin(x) dx', value: 6 }, { text: '∫₀¹ eˣ dx', value: Math.E - 1 }],
              [{ text: '4√3', value: 4 * Math.sqrt(3) }, { text: 'ln(5)', value: Math.log(5) }],
              [{ text: 'Σ₁⁴ n', value: 10 }, { text: 'Γ(4)', value: 6 }],
            ],
          },
          {
            name: '変換・応用', difficulty: 3,
            rounds: [
              [{ text: '4ζ(2) = 2π²/3', value: 2 * Math.PI ** 2 / 3 }, { text: 'φ = (1+√5)/2', value: (1 + Math.sqrt(5)) / 2 }],
              [{ text: '5√3', value: 5 * Math.sqrt(3) }, { text: '∫₀¹ eˣ dx', value: Math.E - 1 }],
              [{ text: '3ℒ{t²}(1)', value: 6 }, { text: 'ln(7)', value: Math.log(7) }],
              [{ text: 'Γ(5) ÷ 3', value: 8 }, { text: 'ln(10)', value: Math.log(10) }],
              [{ text: '4(|e^(iπ)| + π/5)', value: 4 * (1 + Math.PI / 5) }, { text: 'φ', value: (1 + Math.sqrt(5)) / 2 }],
            ],
          },
        ],
      },
      calculation: {
        name: '計算モード',
        short: '計算',
        note: '足し算・掛け算を解いてタイム勝負',
        stages: [
          { name: '基本計算', difficulty: 1, rounds: [
            [{ text: '8 + 7', value: 15 }, { text: '4 × 3', value: 12 }],
            [{ text: '6 × 4', value: 24 }, { text: '15 + 7', value: 22 }],
            [{ text: '19 + 8', value: 27 }, { text: '5 × 5', value: 25 }],
            [{ text: '7 × 6', value: 42 }, { text: '18 + 19', value: 37 }],
            [{ text: '24 + 23', value: 47 }, { text: '8 × 5', value: 40 }],
          ]},
          { name: '二桁計算', difficulty: 2, rounds: [
            [{ text: '18 + 27', value: 45 }, { text: '7 × 6', value: 42 }],
            [{ text: '9 × 7', value: 63 }, { text: '34 + 26', value: 60 }],
            [{ text: '28 + 39', value: 67 }, { text: '8 × 8', value: 64 }],
            [{ text: '12 × 6', value: 72 }, { text: '38 + 31', value: 69 }],
            [{ text: '46 + 35', value: 81 }, { text: '9 × 8', value: 72 }],
          ]},
          { name: '多桁比較（3〜5桁）', difficulty: 3, rounds: [
            [{ text: '36 + 29', value: 65 }, { text: '8 × 8', value: 64 }],
            [{ text: '9 × 9', value: 81 }, { text: '43 + 37', value: 80 }],
            [{ text: '47 + 38', value: 85 }, { text: '12 × 7', value: 84 }],
            [{ text: '11 × 8', value: 88 }, { text: '49 + 38', value: 87 }],
            [{ text: '13 × 7', value: 91 }, { text: '46 + 44', value: 90 }],
          ]},
        ],
      },
    };
    const viewIds = ['selectView', 'lobbyView', 'howtoView', 'playView'];
    let selectedGame = 'runner';
    let cleanupGame = () => {};
    let restartGame = () => startSelectedGame();

    const RESULT_COMMENTS = {
      runner: {
        PERFECT: '全問正解で高速ゴール。判断も計算も完璧。',
        GREAT: 'いい判断。左右の答えをしっかり比べられてる。',
        GOOD: 'ゴール成功。次は式の答えまで落ち着いて見よう。',
        CLEAR: '完走できたよ。10秒あるから焦らず計算しよう。',
        MISS: '判断が遅い！ 大きい方を10秒以内に押そう。'
      },
      jump: {
        PERFECT: '完走すごい。長押しの高さ調整、かなり上手い。',
        GREAT: 'いい跳び方。難しい障害物もかなり抜けてる。',
        GOOD: 'ちゃんと避けられてる。次は押す長さをもっと細かく。',
        HIT: '障害物に当たったので被弾あり。次はノーミスを狙おう。',
        CLEAR: '走りはじめとしては十分。障害物の高さを見よう。',
        MISS: '惜しい。高いのは長押し、低いのは短くでいこう。'
      },
      reflex: {
        PERFECT: '一度で成功。電場の向きを正確に読めています。',
        GREAT: '点電荷の組み合わせがうまく働きました。',
        GOOD: '粒子の軌道を観察できています。',
        CLEAR: '電荷と電場の関係を確認できました。',
        MISS: '白い軌跡と電場の矢印を見て、点電荷の位置を変えてみましょう。'
      },
      memory: {
        PERFECT: '記憶力ばっちり。色の流れを掴めてる。',
        GREAT: 'かなり覚えられてる。テンポが上がってもいけそう。',
        GOOD: '順番の見方は合ってる。もう少し集中。',
        CLEAR: 'ここから伸びる。短い列から安定させよう。',
        MISS: '一回深呼吸。見た順番を声に出すと覚えやすい。'
      }
    };

    function japanDayKey(date = new Date()) {
      const parts = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Asia/Tokyo',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
      }).formatToParts(date);
      const map = Object.fromEntries(parts.map(part => [part.type, part.value]));
      return `${map.year}-${map.month}-${map.day}`;
    }

    function researchXpApiPath() {
      const isLocal = location.protocol === 'file:' || ['127.0.0.1', 'localhost'].includes(location.hostname);
      if (isLocal) return '/__research-xp';
      const marker = '/Qresearch/';
      const markerIndex = location.pathname.indexOf(marker);
      const root = markerIndex >= 0 ? location.pathname.slice(0, markerIndex + marker.length) : '/';
      return `${root}api.php?route=${encodeURIComponent('/__research-xp')}`;
    }

    async function awardGameCompletion(gameKey) {
      try {
        const response = await fetch(researchXpApiPath(), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'same-origin',
          body: JSON.stringify({ action: 'game_complete', reference: gameKey }),
        });
        const payload = await response.json();
        return response.ok && payload.ok !== false ? payload : null;
      } catch {
        return null;
      }
    }

    const GAME_WARDROBE_IDOLS = [
      { id: 'luna', name: '白瀬ルナ', short: 'ルナ', research: 'assets/menu/idols/luna-research.png', stage: 'assets/menu/idols/outfits/luna-stage.png', offday: 'assets/menu/idols/outfits/luna-offday.png', cafe: 'assets/menu/idols/outfits/luna-cafe.png', science: 'assets/menu/idols/outfits/luna-science.png', summer: 'assets/menu/idols/outfits/luna-summer.png', animal: 'assets/menu/idols/outfits/luna-animal.png', animalName: 'ホッキョクギツネ', festival: 'assets/menu/idols/outfits/luna-festival.png', festivalNote: '金魚すくい', mechanic: 'assets/menu/idols/outfits/luna-mechanic.png' },
      { id: 'hinata', name: '小羽ひなた', short: 'ひなた', research: 'assets/menu/idols/hinata-research.png', stage: 'assets/menu/idols/outfits/hinata-stage.png', offday: 'assets/menu/idols/outfits/hinata-offday.png', cafe: 'assets/menu/idols/outfits/hinata-cafe.png', science: 'assets/menu/idols/outfits/hinata-science.png', summer: 'assets/menu/idols/outfits/hinata-summer.png', animal: 'assets/menu/idols/outfits/hinata-animal.png', animalName: 'レッサーパンダ', festival: 'assets/menu/idols/outfits/hinata-festival.png', festivalNote: 'りんご飴ダッシュ', mechanic: 'assets/menu/idols/outfits/hinata-mechanic.png' },
      { id: 'reika', name: '西園寺レイカ', short: 'レイカ', research: 'assets/menu/idols/reika-research.png', stage: 'assets/menu/idols/outfits/reika-stage.png', offday: 'assets/menu/idols/outfits/reika-offday.png', cafe: 'assets/menu/idols/outfits/reika-cafe.png', science: 'assets/menu/idols/outfits/reika-science.png', summer: 'assets/menu/idols/outfits/reika-summer.png', animal: 'assets/menu/idols/outfits/reika-animal.png', animalName: 'ロップイヤー', festival: 'assets/menu/idols/outfits/reika-festival.png', festivalNote: '綿あめ振り返り', mechanic: 'assets/menu/idols/outfits/reika-mechanic.png' },
      { id: 'mio', name: '黒瀬ミオ', short: 'ミオ', research: 'assets/menu/idols/mio-research.png', stage: 'assets/menu/idols/outfits/mio-stage.png', offday: 'assets/menu/idols/outfits/mio-offday.png', cafe: 'assets/menu/idols/outfits/mio-cafe.png', science: 'assets/menu/idols/outfits/mio-science.png', summer: 'assets/menu/idols/outfits/mio-summer.png', animal: 'assets/menu/idols/outfits/mio-animal.png', animalName: 'コウテイペンギン', festival: 'assets/menu/idols/outfits/mio-festival.png', festivalNote: '射的チャレンジ', mechanic: 'assets/menu/idols/outfits/mio-mechanic.png' },
      { id: 'rina', name: '海崎リナ', short: 'リナ', research: 'assets/menu/idols/rina-research.png', stage: 'assets/menu/idols/outfits/rina-stage.png', offday: 'assets/menu/idols/outfits/rina-offday.png', cafe: 'assets/menu/idols/outfits/rina-cafe.png', science: 'assets/menu/idols/outfits/rina-science.png', summer: 'assets/menu/idols/outfits/rina-summer.png', animal: 'assets/menu/idols/outfits/rina-animal.png', animalName: 'ゴールデンライオン', festival: 'assets/menu/idols/outfits/rina-festival.png', festivalNote: 'たこ焼きキャッチ', mechanic: 'assets/menu/idols/outfits/rina-mechanic.png' },
    ];
    const GAME_CHARACTER_SELECT_ART = {
      luna: 'assets/minigames/wardrobe/character-select/character-select-luna-v2.webp',
      hinata: 'assets/minigames/wardrobe/character-select/character-select-hinata-v2.webp',
      reika: 'assets/minigames/wardrobe/character-select/character-select-reika-v2.webp',
      mio: 'assets/minigames/wardrobe/character-select/character-select-mio-v2.webp',
      rina: 'assets/minigames/wardrobe/character-select/character-select-rina-v2.webp',
    };
    const GAME_OUTFIT_DEFINITIONS = [
      { kind: 'research', name: '研究レッスン', note: '最初から使用可能', cost: 0 },
      { kind: 'offday', name: 'オフデイ', note: '私服スタイル', cost: 200 },
      { kind: 'stage', name: 'スターライト', note: 'ライブ衣装', cost: 200 },
      { kind: 'cafe', name: '星空喫茶', note: 'レトロ制服', cost: 200 },
      { kind: 'science', name: 'サイエンス', note: '近未来研究服', cost: 200 },
      { kind: 'summer', name: 'サマー・スプラッシュ', note: '真夏の限定水着', cost: 200 },
      { kind: 'animal', name: 'アニマルスターズ', note: '全身着ぐるみ', cost: 200 },
      { kind: 'festival', name: '彩華・夏祭り', note: 'カラフル現代和装', cost: 200 },
      { kind: 'mechanic', name: 'メカニック・ワークス', note: '力強い整備士スタイル', cost: 200 },
    ];
    const GAME_TITLE_DEFINITIONS = [
      { id: 'classroom', name: '研究室の日常', kind: '', image: 'assets/title-idols/qresearch-group-daily-wide.png' },
      { id: 'summer', name: 'サマー・スプラッシュ', kind: 'summer', image: 'assets/title-idols/qresearch-summer-beach-wide.png' },
      { id: 'cafe', name: '星空喫茶', kind: 'cafe', image: 'assets/title-idols/qresearch-cafe-wide.png' },
      { id: 'practice', name: 'レッスンルーム', kind: 'stage', image: 'assets/title-idols/qresearch-practice-wide.png' },
      { id: 'festival', name: '彩華・夏祭り', kind: 'festival', image: 'assets/title-idols/qresearch-festival-date-wide.png' },
      { id: 'animal', name: 'アニマル運動会', kind: 'animal', image: 'assets/title-idols/qresearch-animal-sports-wide.png' },
    ];
    let gameWardrobeIdol = 'luna';
    let gameWardrobeSection = 'outfits';
    let gameWardrobeStep = 'select';
    let gameWardrobePreviewKind = null;
    let gameWardrobeLoggedIn = false;
    let gameWardrobeState = { totalXp: 0, availableXp: 0, unlockedOutfits: [], equippedOutfits: {}, selectedIdol: 'luna', outfitDisplayMode: 'fixed', favoriteOutfits: [], unlockedTitles: ['classroom'], selectedTitle: 'classroom' };

    function gameWardrobeIdolData(id) {
      return GAME_WARDROBE_IDOLS.find(idol => idol.id === id) || GAME_WARDROBE_IDOLS[0];
    }

    function gameOutfitUnlocked(idolId, kind) {
      return kind === 'research' || gameWardrobeState.unlockedOutfits?.includes(`${idolId}:${kind}`);
    }

    function gameEquippedKind(idolId) {
      const saved = gameWardrobeState.equippedOutfits?.[idolId] || `${idolId}:research`;
      const kind = saved.split(':')[1] || 'research';
      return GAME_OUTFIT_DEFINITIONS.some(item => item.kind === kind) && gameOutfitUnlocked(idolId, kind) ? kind : 'research';
    }

    function gameOutfitFavorite(idolId, kind) {
      return gameWardrobeState.favoriteOutfits?.includes(`${idolId}:${kind}`);
    }

    function setGameWardrobeStatus(message = '') {
      const status = document.getElementById('gameWardrobeStatus');
      if (status) status.textContent = message;
    }

    function gameTitleOutfitCount(kind) {
      if (!kind) return GAME_WARDROBE_IDOLS.length;
      return GAME_WARDROBE_IDOLS.filter(idol => gameOutfitUnlocked(idol.id, kind)).length;
    }

    function renderGameTitles() {
      const body = document.getElementById('gameTitleBody');
      if (!body) return;
      const unlockedTitles = new Set(gameWardrobeState.unlockedTitles || ['classroom']);
      unlockedTitles.add('classroom');
      body.replaceChildren(...GAME_TITLE_DEFINITIONS.map(item => {
        const unlocked = unlockedTitles.has(item.id);
        const selected = (gameWardrobeState.selectedTitle || 'classroom') === item.id;
        const outfitCount = gameTitleOutfitCount(item.kind);
        const eligible = item.id !== 'classroom' && outfitCount === GAME_WARDROBE_IDOLS.length;
        const card = document.createElement('article');
        card.className = `game-title-card ${unlocked ? 'unlocked' : 'locked'}`;
        const note = item.id === 'classroom'
          ? '最初から使用可能'
          : `対応衣装 ${outfitCount}/${GAME_WARDROBE_IDOLS.length}人解放`;
        const label = selected
          ? '使用中'
          : unlocked
            ? 'このタイトルを使う'
            : eligible
              ? '1000 EXPで解放'
              : `衣装をあと${GAME_WARDROBE_IDOLS.length - outfitCount}人分解放`;
        card.innerHTML = `<img src="${item.image}" alt="${item.name}"><div class="game-title-card-copy"><strong>${item.name}</strong><span>${note}</span><button class="game-title-action ${!unlocked && eligible ? 'buy' : ''}" type="button" data-title-action="${item.id}" ${!gameWardrobeLoggedIn || selected || (!unlocked && !eligible) ? 'disabled' : ''}>${label}</button></div>`;
        return card;
      }));
    }

    async function researchXpRequest(body = null) {
      const response = await fetch(researchXpApiPath(), {
        method: body ? 'POST' : 'GET',
        headers: body ? { 'Content-Type': 'application/json' } : {},
        credentials: 'same-origin',
        body: body ? JSON.stringify(body) : undefined,
      });
      let payload = {};
      try { payload = await response.json(); } catch { payload = {}; }
      if (!response.ok || payload.ok === false) throw new Error(payload.error || `HTTP ${response.status}`);
      return payload;
    }

    function renderGameWardrobe() {
      const selectingCharacter = gameWardrobeStep === 'select';
      const shell = document.querySelector('.game-wardrobe-shell');
      shell?.classList.toggle('character-selecting', selectingCharacter);
      shell?.classList.toggle('wardrobe-detail', !selectingCharacter);
      if (shell) shell.dataset.wardrobeIdol = gameWardrobeIdol;
      const heading = document.getElementById('gameWardrobeTitle');
      if (heading) heading.textContent = selectingCharacter
        ? 'アイドル・衣装'
        : gameWardrobeSection === 'titles'
          ? 'タイトル画面を選択'
          : `${gameWardrobeIdolData(gameWardrobeIdol).name}・衣装`;
      const characterSelect = document.getElementById('gameWardrobeCharacterSelect');
      const sectionMode = document.getElementById('gameWardrobeSectionMode');
      const status = document.getElementById('gameWardrobeStatus');
      if (characterSelect) characterSelect.hidden = !selectingCharacter;
      if (sectionMode) sectionMode.hidden = selectingCharacter;
      if (status) status.hidden = selectingCharacter;
      const characterList = document.getElementById('gameCharacterSelectList');
      if (characterList && !characterList.children.length) {
        const romanNames = { luna: 'SHIRASE LUNA', hinata: 'KOHANE HINATA', reika: 'SAIONJI REIKA', mio: 'KUROSE MIO', rina: 'KAIZAKI RINA' };
        characterList.replaceChildren(...GAME_WARDROBE_IDOLS.map((item, index) => {
          const button = document.createElement('button');
          button.type = 'button';
          button.className = `game-character-button ${item.id}`;
          button.dataset.wardrobeEntryIdol = item.id;
          const selectArt = GAME_CHARACTER_SELECT_ART[item.id] || item.research;
          button.style.setProperty('--character-art', `url('${selectArt}')`);
          button.innerHTML = `<img src="${selectArt}" alt=""><span class="game-character-number">0${index + 1}</span><span class="game-character-name"><small>${romanNames[item.id]}</small><strong>${item.name}</strong></span><span class="game-character-enter">SELECT <b>›</b></span>`;
          return button;
        }));
      }
      const outfitsActive = gameWardrobeSection === 'outfits';
      document.querySelectorAll('[data-wardrobe-section]').forEach(button => {
        button.classList.toggle('active', button.dataset.wardrobeSection === gameWardrobeSection);
      });
      const outfitControls = document.getElementById('gameOutfitControls');
      const wardrobeBody = document.getElementById('gameWardrobeBody');
      const titleBody = document.getElementById('gameTitleBody');
      if (outfitControls) outfitControls.hidden = selectingCharacter || !outfitsActive;
      if (wardrobeBody) wardrobeBody.hidden = selectingCharacter || !outfitsActive;
      if (titleBody) titleBody.hidden = selectingCharacter || outfitsActive;
      renderGameTitles();
      const idol = gameWardrobeIdolData(gameWardrobeIdol);
      const equipped = gameEquippedKind(idol.id);
      const balance = document.getElementById('gameWardrobeBalance');
      if (balance) balance.textContent = `${Number(gameWardrobeState.availableXp || 0)} EXP`;
      const tabs = document.getElementById('gameIdolTabs');
      if (tabs && !tabs.children.length) {
        tabs.replaceChildren(...GAME_WARDROBE_IDOLS.map(item => {
          const button = document.createElement('button');
          button.type = 'button';
          button.dataset.wardrobeIdol = item.id;
          button.textContent = item.name;
          return button;
        }));
      }
      tabs?.querySelectorAll('button').forEach(button => {
        button.classList.toggle('active', button.dataset.wardrobeIdol === idol.id);
        button.classList.toggle('selected', gameWardrobeState.outfitDisplayMode === 'fixed' && button.dataset.wardrobeIdol === gameWardrobeState.selectedIdol);
      });
      document.querySelectorAll('#gameDisplayMode [data-display-mode]').forEach(button => {
        button.classList.toggle('active', button.dataset.displayMode === gameWardrobeState.outfitDisplayMode);
        button.disabled = !gameWardrobeLoggedIn;
      });
      const preview = document.getElementById('gameIdolPreview');
      const image = document.getElementById('gameIdolPreviewImage');
      const equippedDefinition = GAME_OUTFIT_DEFINITIONS.find(item => item.kind === equipped) || GAME_OUTFIT_DEFINITIONS[0];
      const previewKind = GAME_OUTFIT_DEFINITIONS.some(item => item.kind === gameWardrobePreviewKind) ? gameWardrobePreviewKind : equipped;
      const previewDefinition = GAME_OUTFIT_DEFINITIONS.find(item => item.kind === previewKind) || equippedDefinition;
      const previewUnlocked = gameOutfitUnlocked(idol.id, previewKind);
      if (preview) {
        preview.classList.toggle('stage', previewKind !== 'research');
        preview.classList.toggle('previewing-locked', !previewUnlocked);
      }
      if (image) {
        image.src = idol[previewKind] || idol.research;
        image.alt = `${idol.name}の${previewDefinition.name}衣装`;
        image.animate?.([
          { opacity: .28, transform: 'translateX(12px) scale(.985)' },
          { opacity: 1, transform: 'translateX(0) scale(1)' },
        ], { duration: 260, easing: 'cubic-bezier(.2,.8,.2,1)' });
      }
      const name = document.getElementById('gameIdolPreviewName');
      const outfitName = document.getElementById('gameIdolPreviewOutfit');
      if (name) name.textContent = idol.name;
      if (outfitName) outfitName.textContent = `${previewDefinition.name}・${previewKind === equipped ? '着用中' : previewUnlocked ? 'プレビュー' : '未解放プレビュー'}`;
      const selectButton = document.getElementById('gameSelectIdolBtn');
      if (selectButton) {
        const selected = gameWardrobeState.selectedIdol === idol.id;
        selectButton.disabled = !gameWardrobeLoggedIn || selected;
        selectButton.textContent = selected ? 'メニューに表示中' : 'このアイドルをメニューに表示';
      }
      const rows = document.getElementById('gameOutfitRows');
      if (!rows) return;
      const definitions = GAME_OUTFIT_DEFINITIONS.map(item => ({
        ...item,
        image: idol[item.kind] || idol.research,
        note: item.kind === 'animal' ? `${idol.animalName}着ぐるみ` : item.kind === 'festival' ? idol.festivalNote : item.note,
      }));
      rows.replaceChildren(...definitions.map(item => {
        const unlocked = gameOutfitUnlocked(idol.id, item.kind);
        const isEquipped = equipped === item.kind;
        const row = document.createElement('article');
        row.className = `game-outfit-row ${item.kind} ${unlocked ? 'unlocked' : 'locked'} ${isEquipped ? 'equipped' : ''} ${previewKind === item.kind ? 'previewing' : ''}`;
        const favorite = gameOutfitFavorite(idol.id, item.kind);
        row.innerHTML = `<button class="game-outfit-visual" type="button" data-preview-outfit-kind="${item.kind}" aria-label="${item.name}をプレビュー"><img src="${item.image}" alt="${idol.name}の${item.name}"><div class="game-outfit-copy"><small>${idol.name}</small><strong>${item.name}</strong><span>${item.note}</span></div></button><button class="game-outfit-favorite ${favorite ? 'active' : ''}" type="button" data-favorite-outfit="${idol.id}:${item.kind}" aria-label="${favorite ? 'お気に入りから外す' : 'お気に入りに追加'}" title="${favorite ? 'お気に入りから外す' : 'お気に入りに追加'}" ${!gameWardrobeLoggedIn || !unlocked ? 'disabled' : ''}>${favorite ? '★' : '☆'}</button><button class="game-outfit-action ${!unlocked ? 'buy' : ''}" type="button" data-outfit-kind="${item.kind}" ${!gameWardrobeLoggedIn || isEquipped ? 'disabled' : ''}>${isEquipped ? '着用中' : unlocked ? 'この衣装を着る' : `${item.cost} EXPで解放`}</button>`;
        return row;
      }));
    }

    async function openGameWardrobe() {
      const dialog = document.getElementById('gameWardrobe');
      if (dialog) dialog.hidden = false;
      gameWardrobeStep = 'select';
      renderGameWardrobe();
      setGameWardrobeStatus('読み込み中…');
      try {
        gameWardrobeState = { ...gameWardrobeState, ...(await researchXpRequest()) };
        gameWardrobeLoggedIn = true;
        gameWardrobeIdol = GAME_WARDROBE_IDOLS.some(idol => idol.id === gameWardrobeState.selectedIdol) ? gameWardrobeState.selectedIdol : 'luna';
        setGameWardrobeStatus('');
      } catch {
        gameWardrobeLoggedIn = false;
        setGameWardrobeStatus('購入・着用・メニュー表示の変更にはログインが必要です');
      }
      renderGameWardrobe();
    }

    async function updateGameWardrobe(action, reference) {
      if (!gameWardrobeLoggedIn) return;
      setGameWardrobeStatus('保存しています…');
      try {
        gameWardrobeState = { ...gameWardrobeState, ...(await researchXpRequest({ action, reference })) };
        setGameWardrobeStatus(action === 'outfit_purchase'
          ? '衣装を解放して着用し、★お気に入りに追加しました'
          : action === 'title_purchase'
            ? 'タイトル画面を解放しました'
            : '変更しました');
      } catch (error) {
        setGameWardrobeStatus(error.message === 'insufficient XP'
          ? '使用可能EXPが足りません'
          : error.message === 'title prerequisites incomplete'
            ? '対応する5人全員の衣装を先に解放してください'
            : `変更できません: ${error.message}`);
      }
      renderGameWardrobe();
    }

    function loadScores() {
      try {
        const scores = JSON.parse(localStorage.getItem(SCORE_KEY) || '{}');
        if (Number(scores.runner) > 99) scores.runner = 99;
        return scores;
      } catch {
        return {};
      }
    }

    function loadPlayLog() {
      try {
        const parsed = JSON.parse(localStorage.getItem(PLAY_LOG_KEY) || '{}');
        if (!parsed.days) parsed.days = {};
        return parsed;
      } catch {
        return { days: {} };
      }
    }

    function saveScore(gameKey, value) {
      const scores = loadScores();
      const nextBest = Math.max(Number(scores[gameKey] || 0), value);
      scores[gameKey] = gameKey === 'runner' ? Math.min(99, nextBest) : nextBest;
      localStorage.setItem(SCORE_KEY, JSON.stringify(scores));
      updateGameCards();
    }

    function recordPlay(gameKey, score, rank) {
      const log = loadPlayLog();
      const today = japanDayKey();
      if (!log.days[today]) log.days[today] = {};
      const entry = log.days[today][gameKey] || { plays: 0, best: 0, last: 0, rank: 'CLEAR' };
      entry.plays += 1;
      entry.last = score;
      const nextBest = Math.max(Number(entry.best || 0), score);
      entry.best = gameKey === 'runner' ? Math.min(99, nextBest) : nextBest;
      entry.rank = rank;
      entry.updatedAt = new Date().toISOString();
      log.days[today][gameKey] = entry;
      localStorage.setItem(PLAY_LOG_KEY, JSON.stringify(log));
      updateGameCards();
      return entry;
    }

    function updateGameCards() {
      const scores = loadScores();
      document.querySelectorAll('[data-best]').forEach(label => {
        const key = label.dataset.best;
        label.textContent = String(Number(scores[key] || 0));
      });
      renderDailySummary();
    }

    function renderDailySummary() {
      const wrap = document.getElementById('dailySummary');
      if (!wrap) return;
      const today = japanDayKey();
      const day = loadPlayLog().days[today] || {};
      wrap.innerHTML = Object.entries(GAMES).map(([key, game]) => {
        const entry = day[key];
        const score = entry ? entry.best : '-';
        return `<div class="daily-card"><b>${game.mark || game.name}</b><span>${score}</span></div>`;
      }).join('');
    }

    function rankByScore(score, thresholds) {
      if (score >= thresholds.perfect) return 'PERFECT';
      if (score >= thresholds.great) return 'GREAT';
      if (score >= thresholds.good) return 'GOOD';
      return 'CLEAR';
    }

    function resultComment(gameKey, rank) {
      return RESULT_COMMENTS[gameKey]?.[rank] || RESULT_COMMENTS[gameKey]?.CLEAR || 'いい感じ。もう一回いこう。';
    }

    function floatText(arena, text, x = 50, y = 50, tone = '') {
      const el = document.createElement('div');
      el.className = `float-text ${tone}`.trim();
      el.style.setProperty('--float-x', `${x}%`);
      el.style.setProperty('--float-y', `${y}%`);
      el.textContent = text;
      arena.appendChild(el);
      window.setTimeout(() => el.remove(), 760);
    }

    function showView(id) {
      viewIds.forEach(viewId => document.getElementById(viewId).classList.toggle('active', viewId === id));
      document.body.classList.toggle('playing', id === 'playView');
      document.body.classList.toggle('lobby-open', id === 'lobbyView');
      const topBack = document.getElementById('topBack');
      const isGameCollection = id === 'selectView';
      topBack.textContent = isGameCollection ? 'GitHubへ' : 'ゲーム集へ戻る';
      topBack.href = isGameCollection ? 'https://github.com/kyasshu' : '#selectView';
      topBack.setAttribute('aria-label', topBack.textContent);
      if (id === 'selectView') updateGameCards();
    }

    function stopGame() {
      cleanupGame();
      cleanupGame = () => {};
    }

    function imageSrc(src, prefix = SPRITE) {
      return /^(?:\.\.\/|\.\/|assets\/|https?:|data:)/.test(src) ? src : `${prefix}${src}`;
    }

    function assetList(game) {
      return game.assets.map(name => `<img src="${imageSrc(name)}" alt="" />`).join('');
    }

    function coachBadge(game) {
      return `
        <aside class="coach-badge">
          <img src="${game.chibi || game.coach}" alt="" />
          <div>
            <b>${game.coachName}</b>
          </div>
        </aside>
      `;
    }

    function showGameTitle(key) {
      stopGame();
      selectedGame = key;
      const game = GAMES[key];
      document.getElementById('howtoView').innerHTML = '';
      document.getElementById('playView').innerHTML = '';
      const titleMeta = {
        runner: { en: 'MATH QUIZ RUN', lead: '大きい答えを選び、ゴールへ。', action: 'モード・ステージ選択', accent: '#33c7ff', accent2: '#ff4f68' },
        jump: { en: 'JUMP RHYTHM', lead: '跳んで、かわして、テープを切れ。', action: 'ステージ選択', accent: '#ffcf3f', accent2: '#ff638f' },
        reflex: { en: 'ELECTRIC FIELD CONNECT', lead: '電場から原子へ。操作して化学の基礎をつかめ。', action: '章を選ぶ', accent: '#38e4ff', accent2: '#795bff' },
        memory: { en: 'FOUR COLOR MEMORY', lead: '流れる色を、目に焼きつけろ。', action: 'ゲーム開始', accent: '#ffe25c', accent2: '#ff4fb3' },
      }[key] || { en: 'MINI GAME', lead: '', action: game.startLabel || 'ゲーム開始', accent: '#35c7ff', accent2: '#ff4fb3' };
      document.getElementById('lobbyView').innerHTML = `
        <section class="game-title-screen game-title-${key}"
          style="--title-bg:url('${game.bg}');--title-accent:${titleMeta.accent};--title-accent-2:${titleMeta.accent2}">
          <div class="game-title-atmosphere" aria-hidden="true"></div>
          <div class="game-title-copy">
            <small>Q-RESEARCH MINI GAME</small>
            <span class="game-title-en">${titleMeta.en}</span>
            <h1>${game.name}</h1>
            <p>${titleMeta.lead}</p>
          </div>
          <img class="game-title-hero" src="${game.hero || game.chibi}" alt="" />
          <div class="game-title-controls">
            <span class="game-title-stage">${game.stageLabel || 'CHALLENGE'}</span>
            <button class="game-title-start" type="button" data-action="start"><small>PLAY</small><b>${titleMeta.action}</b></button>
            <button class="game-title-back" type="button" data-action="select">ゲーム一覧へ</button>
          </div>
        </section>
      `;
      showView('lobbyView');
    }

    function showIdea(key) {
      stopGame();
      const idea = IDEAS[key];
      if (!idea) return;
      document.getElementById('howtoView').innerHTML = '';
      document.getElementById('playView').innerHTML = '';
      document.getElementById('lobbyView').innerHTML = `
        <div class="lobby-layout">
          <section class="preview-panel" style="--preview-bg: url('${idea.bg}')">
            <h2 class="preview-title">${idea.name}</h2>
          </section>
          <aside class="choice-list">
            <div class="choice-card" style="--card-bg: url('assets/minigames/asset-sheet.png')" data-action="select"><span class="card-title">ゲーム一覧</span></div>
          </aside>
        </div>
      `;
      showView('lobbyView');
    }

    function showHowto() {
      stopGame();
      const game = GAMES[selectedGame];
      document.getElementById('lobbyView').innerHTML = '';
      document.getElementById('playView').innerHTML = '';
      document.getElementById('howtoView').innerHTML = `
        <div class="howto-layout">
          <article class="howto-panel">
            <img class="howto-image" src="${game.howto}" alt="${game.name}のあそびかた" />
            <div class="howto-copy">
              <ol>${game.steps.map(step => `<li>${step}</li>`).join('')}</ol>
            </div>
          </article>
          <aside class="choice-list">
            <div class="choice-card" style="--card-bg: url('${game.bg}')" data-action="start"><span class="card-title">スタート</span></div>
            <div class="choice-card" style="--card-bg: url('assets/minigames/asset-sheet.png')" data-action="lobby"><span class="card-title">戻る</span></div>
          </aside>
        </div>
      `;
      showView('howtoView');
    }

    function showSelect() {
      stopGame();
      document.getElementById('lobbyView').innerHTML = '';
      document.getElementById('howtoView').innerHTML = '';
      document.getElementById('playView').innerHTML = '';
      updateGameCards();
      showView('selectView');
    }

    function renderHud(title, metrics, status, assets) {
      return `
        <aside class="stage-hud">
          <h2>${title}</h2>
          <div class="game-progress" aria-hidden="true"><span id="gameProgressFill"></span></div>
          <div class="metric-grid">
            ${metrics.map(metric => `<div class="metric">${metric.label}<span id="${metric.id}">${metric.value}</span></div>`).join('')}
          </div>
          <div id="gameStatus" class="status">${status}</div>
          <div class="mini-asset-grid">${assets.map(name => `<img src="${imageSrc(name)}" alt="" />`).join('')}</div>
        </aside>
      `;
    }

    function setGameProgress(value) {
      const fill = document.getElementById('gameProgressFill');
      if (!fill) return;
      const percent = Math.max(0, Math.min(100, Number(value) || 0));
      fill.style.width = `${percent}%`;
    }

    function startSelectedGame() {
      stopGame();
      const game = GAMES[selectedGame];
      if (game?.href) {
        location.href = game.href;
        return;
      }
      document.getElementById('lobbyView').innerHTML = '';
      document.getElementById('howtoView').innerHTML = '';
      restartGame = () => startSelectedGame();
      if (selectedGame === 'runner') startRunner();
      if (selectedGame === 'jump') startJump();
      if (selectedGame === 'reflex') showElectricChapterSelect();
      if (selectedGame === 'memory') startMemory();
      showView('playView');
    }

    function stageNav() {
      return '<div class="floating-nav"><span class="mini-chip" data-action="select" aria-label="ゲーム一覧">ゲーム一覧</span></div>';
    }

    function showLessonStart(arena, title, subtitle, done, duration = 1180) {
      const overlay = document.createElement('div');
      overlay.className = 'lesson-overlay';
      overlay.style.setProperty('--lesson-ms', `${duration}ms`);
      overlay.innerHTML = `
        <div class="lesson-card">
          <div class="lesson-main">${title}</div>
          ${subtitle ? `<div class="lesson-sub">${subtitle}</div>` : ''}
        </div>
      `;
      arena.appendChild(overlay);
      window.setTimeout(() => {
        overlay.remove();
        done?.();
      }, duration);
    }

    function showResult(arena, options) {
      const {
        gameKey = selectedGame,
        rank = 'CLEAR',
        lines = [],
        sprite = 'idol-win.png',
        comment = resultComment(gameKey, rank),
        judgementTitle = '判定中',
        judgementSub = '結果を確認',
        judgementMs = 1180,
        cleared = false,
        victoryArt = '',
        resultArt = '',
        resultArtAlt = '',
        artMessage = '',
        resultClass = '',
        explanation = null,
        actions = [
          { action: 'restart', label: 'もう一度' },
          { action: 'select', label: 'ゲーム一覧' }
        ],
      } = options || {};
      const displayArt = resultArt || victoryArt;
      const render = async () => {
        const overlay = document.createElement('div');
        overlay.className = `result-overlay${displayArt ? ' has-result-art' : ''}${artMessage ? ' has-art-message' : ''}${resultClass ? ` ${resultClass}` : ''}`;
        overlay.innerHTML = `
          ${displayArt ? `<img class="result-scene-art" src="${displayArt}" alt="${resultArtAlt}" />` : ''}
          ${artMessage ? `<div class="result-art-message">${artMessage}</div>` : ''}
          ${explanation ? `
            <div class="result-explanation" aria-label="不正解の解説">
              <span>
                <small>正解の計算</small>
                <strong>${explanation.correctText}</strong>
                <p>${explanation.correctDetail || ''}</p>
                <em>＝ ${explanation.correctValue}</em>
              </span>
              <b>＞</b>
              <span class="chosen">
                <small>選んだ式の計算</small>
                <strong>${explanation.chosenText}</strong>
                <p>${explanation.chosenDetail || ''}</p>
                <em>＝ ${explanation.chosenValue}</em>
              </span>
              ${explanation.difference ? `<p class="result-explanation-conclusion">${explanation.correctValue} は ${explanation.chosenValue} より ${explanation.difference} 大きい</p>` : ''}
            </div>
          ` : ''}
          <div class="result-panel">
            <div class="result-rank">${rank}</div>
            ${displayArt ? '' : `<img class="result-idol" src="${imageSrc(sprite)}" alt="" />`}
            <p class="result-comment">${comment}</p>
            <p class="result-lines">${lines.map(line => `<span>${line}</span>`).join('')}</p>
            <div class="result-actions">
              ${actions.map(item => `<span class="mini-chip" data-action="${item.action}" aria-label="${item.label}">${item.label}</span>`).join('')}
            </div>
          </div>
        `;
        arena.appendChild(overlay);
        if (cleared) {
          const payload = await awardGameCompletion(gameKey);
          if (payload) {
            const xp = document.createElement('span');
            xp.className = 'result-xp';
            xp.textContent = payload.awardedPoints ? `クリア報酬 +${payload.awardedPoints} EXP` : '本日のクリアEXP獲得済み';
            overlay.querySelector('.result-lines')?.appendChild(xp);
          }
        }
      };
      if (judgementMs > 0) {
        showLessonStart(arena, judgementTitle, judgementSub, render, judgementMs);
      } else {
        render();
      }
    }

    function pulseArena(arena, className, ms = 420) {
      arena.classList.remove(className);
      void arena.offsetWidth;
      arena.classList.add(className);
      window.setTimeout(() => arena.classList.remove(className), ms);
    }

    function loadRunnerProgress() {
      try {
        const saved = JSON.parse(localStorage.getItem(RUNNER_PROGRESS_KEY) || '{}');
        return {
          cleared: saved.cleared && typeof saved.cleared === 'object' ? saved.cleared : {},
        };
      } catch {
        return { cleared: {} };
      }
    }

    function runnerStageKey(modeKey, stageIndex) {
      return `${modeKey}-${stageIndex}`;
    }

    function saveRunnerStageClear(modeKey, stageIndex, timeMs = 0) {
      const saved = loadRunnerProgress();
      const key = runnerStageKey(modeKey, stageIndex);
      const previous = saved.cleared[key];
      saved.cleared[key] = {
        updatedAt: new Date().toISOString(),
        bestTimeMs: timeMs ? Math.min(Number(previous?.bestTimeMs) || Infinity, timeMs) : 0,
      };
      localStorage.setItem(RUNNER_PROGRESS_KEY, JSON.stringify(saved));
    }

    function showRunnerStageSelect() {
      const saved = loadRunnerProgress();
      const clearCount = Object.keys(saved.cleared).length;
      document.getElementById('playView').innerHTML = `
        <section class="jump-stage-select runner-stage-select">
          ${stageNav()}
          <div class="jump-select-panel">
            <div class="jump-select-head">
              <h2>数学クイズラン</h2>
              <span>2モード ${clearCount}/6 CLEAR</span>
            </div>
            ${Object.entries(RUNNER_MODES).map(([modeKey, mode]) => `
              <div class="jump-select-head"><h2>${mode.name}</h2><span>${mode.note}</span></div>
              <div class="jump-stage-grid runner-stage-grid">
                ${mode.stages.map((stage, index) => {
                  const clear = saved.cleared[runnerStageKey(modeKey, index)];
                  const best = clear?.bestTimeMs ? ` / ${(clear.bestTimeMs / 1000).toFixed(2)}秒` : '';
                  return `
                    <button class="jump-stage-button ${clear ? 'cleared' : ''}" type="button"
                      data-action="runner-stage" data-mode="${modeKey}" data-stage="${index}">
                      <strong>${mode.short} STAGE ${index + 1}</strong>
                      <b>${stage.name}</b>
                      <small>難易度 ${'★'.repeat(stage.difficulty)}${best}</small>
                    </button>
                  `;
                }).join('')}
              </div>
            `).join('')}
          </div>
        </section>
      `;
      cleanupGame = () => {};
    }

    function startRunner(requestedStage = null, requestedMode = 'formula') {
      const game = GAMES.runner;
      if (requestedStage === null) {
        showRunnerStageSelect();
        return;
      }
      const modeKey = RUNNER_MODES[requestedMode] ? requestedMode : 'formula';
      const mode = RUNNER_MODES[modeKey];
      const stageIndex = Math.max(0, Math.min(mode.stages.length - 1, Number(requestedStage) || 0));
      const stage = mode.stages[stageIndex];
      const rounds = buildRunnerRounds(modeKey, stageIndex, stage);
      document.getElementById('playView').innerHTML = `
        <div class="play-layout">
          <section id="runnerArena" class="arena runner-stage">
            ${stageNav()}
            ${coachBadge(game)}
            <div id="runnerHorizon" class="runner-horizon">第1問 / 全${rounds.length}問</div>
            <div class="runner-floor"></div>
            <div class="runner-road-lines"></div>
            <div id="runnerApproach" class="runner-approach" aria-hidden="true">
              <div id="runnerBluePanel" class="runner-answer-panel blue"><span>―</span></div>
              <div id="runnerRedPanel" class="runner-answer-panel red"><span>―</span></div>
            </div>
            <div class="runner-question">大きいのは？</div>
            <div id="runnerCountdown" class="runner-countdown">10</div>
            <img id="runnerPlayer" class="runner-player" style="left:calc(50% - 80px)" src="${SPRITE}idol-run.png" alt="" />
            <div class="runner-choice-controls" aria-label="左右の答え">
              <button id="runnerLeft" class="runner-metal-button blue" type="button" data-runner-choice="0"><small>左 / BLUE</small><strong>―</strong></button>
              <button id="runnerRight" class="runner-metal-button red" type="button" data-runner-choice="1"><small>右 / RED</small><strong>―</strong></button>
            </div>
            <div id="runnerManga" class="runner-manga single-frame" hidden aria-live="assertive">
              <div id="runnerMangaFrame" class="runner-manga-frame dark">
                <img id="runnerMangaImage" alt="" />
                <b id="runnerMangaCaption" class="runner-manga-caption">暗転……</b>
              </div>
            </div>
            ${renderHud(game.name, [
              { label: 'MODE', id: 'runnerMode', value: mode.short },
              { label: '正解', id: 'runnerCorrect', value: `0/${rounds.length}` },
              { label: '問題', id: 'runnerRound', value: `1/${rounds.length}` },
              { label: 'TIME', id: 'runnerTime', value: '0.00秒' }
            ], game.description, game.assets)}
          </section>
        </div>
      `;
      const arena = document.getElementById('runnerArena');
      const horizon = document.getElementById('runnerHorizon');
      const countdown = document.getElementById('runnerCountdown');
      const leftButton = document.getElementById('runnerLeft');
      const rightButton = document.getElementById('runnerRight');
      const bluePanel = document.getElementById('runnerBluePanel');
      const redPanel = document.getElementById('runnerRedPanel');
      const manga = document.getElementById('runnerManga');
      const mangaFrame = document.getElementById('runnerMangaFrame');
      const mangaImage = document.getElementById('runnerMangaImage');
      const mangaCaption = document.getElementById('runnerMangaCaption');
      const mangaAsset = 'assets/minigames/runner-manga/';
      const mangaImages = {
        dive: `${mangaAsset}math-quiz-run-dive-v1.png`,
        swallow: `${mangaAsset}math-quiz-run-swallow-v1.png`,
        correct: `${mangaAsset}math-quiz-run-correct-v1.png`,
        wrong: `${mangaAsset}math-quiz-run-wrong-v1.png`,
        'timeout-brake': `${mangaAsset}math-quiz-run-timeout-brake-v1.png`,
        'timeout-bonk': `${mangaAsset}math-quiz-run-timeout-bonk-v1.png`,
        'timeout-piyo': `${mangaAsset}math-quiz-run-timeout-piyo-v1.png`
      };
      Object.values(mangaImages).forEach(src => {
        const preload = new Image();
        preload.src = src;
      });
      let round = 0;
      let correctCount = 0;
      let currentPair = [];
      let roundStartedAt = 0;
      let decisionTimeMs = 0;
      let active = false;
      let raf = 0;
      let finished = false;
      let mangaTimers = [];
      let lastChoiceIndex = -1;

      function formatRunnerAnswer(value) {
        if (Number.isInteger(value)) return value.toLocaleString('ja-JP');
        return Number(value.toPrecision(5)).toLocaleString('ja-JP', { maximumFractionDigits: 4 });
      }

      function runnerAnswerDetail(item) {
        const formulaDetails = {
          'π + 6': 'π ≈ 3.1416。3.1416 + 6 ≈ 9.1416',
          'ln(10) + 1': 'ln(10) ≈ 2.3026。2.3026 + 1 ≈ 3.3026',
          '√50 + π': '√50 = 5√2 ≈ 7.0711。そこへ π を足して約10.2127',
          'e²': 'e ≈ 2.7183。2.7183² ≈ 7.3891',
          'e² − 1': 'e ≈ 2.7183。e² ≈ 7.3891 なので、1を引いて約6.3891',
          '5! ÷ 10': '5! = 5×4×3×2×1 = 120。120 ÷ 10 = 12',
          '2π': 'π ≈ 3.1416。2 × 3.1416 ≈ 6.2832',
          '|3 + 4i|': '複素数の絶対値は √(3²+4²)。√25 = 5',
          '|3 + 4i| + 2': '複素数の絶対値は √(3²+4²)=5。そこへ2を足して7',
          'π': '円周率 π ≈ 3.1416',
          '10 sin(50°)': 'sin(50°) ≈ 0.7660。10倍して約7.6604',
          '10 cos(50°)': 'cos(50°) ≈ 0.6428。10倍して約6.4279',
          '30 sin(50°)': 'sin(50°) ≈ 0.7660。30倍して約22.9813',
          '30 cos(50°)': 'cos(50°) ≈ 0.6428。30倍して約19.2836',
          '∫₀³ x dx': '原始関数は x²/2。0から3なので 3²/2 = 4.5',
          '2∫₀³ x dx': '∫₀³x dx = [x²/2]₀³ = 4.5。全体を2倍して9',
          '∫₀² x² dx': '原始関数は x³/3。0から2なので 2³/3 = 8/3 ≈ 2.6667',
          'd/dx (x³) │ₓ₌₂': 'x³を微分すると3x²。x=2を代入して 3×2² = 12',
          'd/dx (x²+3x) │ₓ₌₂': '微分すると2x+3。x=2を代入して 4+3 = 7',
          '∫₀^π sin(x) dx': '原始関数は−cos(x)。−cos(π)−(−cos(0)) = 2',
          '3∫₀^π sin(x) dx': '∫₀^π sin(x)dx = 2。全体を3倍して6',
          '∫₀¹ eˣ dx': '原始関数もeˣ。e¹−e⁰ = e−1 ≈ 1.7183',
          '√3': '√3 ≈ 1.7321',
          '4√3': '√3 ≈ 1.7321。4倍して約6.9282',
          '5√3': '√3 ≈ 1.7321。5倍して約8.6603',
          'ln(5)': '自然対数 ln(5) ≈ 1.6094',
          'Σ₁⁴ n': '1+2+3+4 = 10',
          'Γ(4)': 'Γ(4) = (4−1)! = 3! = 6',
          'ζ(2) = π²/6': 'π² ≈ 9.8696。9.8696 ÷ 6 ≈ 1.6449',
          '4ζ(2) = 2π²/3': 'ζ(2)=π²/6。4倍すると2π²/3となり、約6.5797',
          'φ = (1+√5)/2': '√5 ≈ 2.2361。(1+2.2361)÷2 ≈ 1.6180',
          'φ': '黄金比 φ = (1+√5)/2。√5 ≈ 2.2361 なので約1.6180',
          'ℒ{t²}(1)': 'ℒ{t²}(s) = 2/s³。s=1なので 2/1³ = 2',
          '3ℒ{t²}(1)': 'ℒ{t²}(s)=2/s³。s=1では2なので、3倍して6',
          'ln(7)': '自然対数 ln(7) ≈ 1.9459',
          'Γ(5) ÷ 10': 'Γ(5) = 4! = 24。24 ÷ 10 = 2.4',
          'Γ(5) ÷ 3': 'Γ(5)=4!=24。24÷3=8',
          'ln(10)': '自然対数 ln(10) ≈ 2.3026',
          '|e^(iπ)| + π/5': 'e^(iπ)=−1なので絶対値は1。1+π/5 ≈ 1.6283',
          '4(|e^(iπ)| + π/5)': 'e^(iπ)=−1なので絶対値は1。1+π/5≈1.6283。全体を4倍して約6.5133'
        };
        if (formulaDetails[item.text]) return formulaDetails[item.text];
        let match = item.text.match(/^(\d+) \+ (\d+)$/);
        if (match) {
          const left = Number(match[1]);
          const right = Number(match[2]);
          const high = right - (right % 10);
          const ones = right % 10;
          if (high && ones) return `${left} + ${high} = ${left + high}、さらに +${ones} = ${item.value}`;
          return `${left} + ${right} = ${item.value}`;
        }
        match = item.text.match(/^(\d+) − (\d+)$/);
        if (match) {
          const left = Number(match[1]);
          const right = Number(match[2]);
          const high = right - (right % 10);
          const ones = right % 10;
          if (high && ones) return `${left} − ${high} = ${left - high}、さらに −${ones} = ${item.value}`;
          return `${left} − ${right} = ${item.value}`;
        }
        match = item.text.match(/^(\d+) × (\d+)$/);
        if (match) {
          const left = Number(match[1]);
          const right = Number(match[2]);
          return `${left}を${right}倍すると ${left} × ${right} = ${item.value}`;
        }
        match = item.text.match(/^(\d+) ÷ (\d+)$/);
        if (match) {
          const dividend = Number(match[1]);
          const divisor = Number(match[2]);
          return `${divisor} × ${item.value} = ${dividend} なので、${dividend} ÷ ${divisor} = ${item.value}`;
        }
        match = item.text.match(/^\((\d+) \+ (\d+)\) × (\d+)$/);
        if (match) {
          const left = Number(match[1]);
          const right = Number(match[2]);
          const multiplier = Number(match[3]);
          return `先に括弧内：${left}+${right}=${left + right}。次に ${left + right}×${multiplier}=${item.value}`;
        }
        return `${item.text} を計算すると ${formatRunnerAnswer(item.value)}`;
      }

      function runnerExpressionKind(text) {
        if (modeKey === 'calculation') return '計算';
        if (text.startsWith('∫')) return '積分';
        if (text.startsWith('d/dx')) return '微分';
        if (text.startsWith('ℒ')) return 'ラプラス変換';
        if (text.startsWith('Σ')) return '総和';
        if (text.startsWith('Γ')) return 'ガンマ関数';
        if (text.startsWith('ln')) return '対数';
        if (text.includes('sin') || text.includes('cos')) return '三角関数';
        return '数式';
      }

      function setStatus(text) {
        document.getElementById('gameStatus').textContent = text;
      }

      function updateHud() {
        document.getElementById('runnerCorrect').textContent = `${correctCount}/${rounds.length}`;
        document.getElementById('runnerRound').textContent = `${Math.min(round + 1, rounds.length)}/${rounds.length}`;
        document.getElementById('runnerTime').textContent = `${(decisionTimeMs / 1000).toFixed(2)}秒`;
        setGameProgress((round / rounds.length) * 100);
      }

      function clearMangaTimers() {
        mangaTimers.forEach(clearTimeout);
        mangaTimers = [];
      }

      function showMangaFrame(kind, caption, duration, onDone) {
        mangaFrame.className = `runner-manga-frame ${kind}`;
        mangaImage.src = kind === 'dark' ? '' : mangaImages[kind];
        mangaImage.alt = kind === 'dark' ? '' : caption;
        mangaCaption.textContent = caption;
        void mangaFrame.offsetWidth;
        mangaFrame.classList.add('show');
        mangaTimers.push(window.setTimeout(() => {
          mangaFrame.classList.remove('show');
          mangaFrame.classList.add('leave');
        }, Math.max(250, duration - 170)));
        mangaTimers.push(window.setTimeout(() => {
          mangaFrame.classList.remove('leave');
          onDone();
        }, duration));
      }

      function playManga(outcome, chosenText, onDone) {
        clearMangaTimers();
        manga.hidden = false;
        const frames = outcome === 'timeout'
          ? [
              { kind: 'timeout-brake', caption: '', duration: 350 },
              { kind: 'timeout-bonk', caption: '', duration: 300 },
              { kind: 'timeout-piyo', caption: '', duration: 700 }
            ]
          : [
              { kind: 'dark', caption: '', duration: 260 },
              { kind: 'dive', caption: '', duration: 650 },
              { kind: 'swallow', caption: '', duration: 460 },
              { kind: outcome, caption: outcome === 'correct' ? '正解！' : '', duration: 920 }
            ];
        let frameIndex = 0;
        const advance = () => {
          if (frameIndex >= frames.length) {
            manga.hidden = true;
            onDone();
            return;
          }
          const frame = frames[frameIndex++];
          showMangaFrame(frame.kind, frame.caption, frame.duration, advance);
        };
        advance();
      }

      function startRound() {
        if (finished || round >= rounds.length) {
          finish(true);
          return;
        }
        const sourcePair = rounds[round].map(item => ({ ...item }));
        currentPair = (round + stageIndex) % 2 ? [sourcePair[1], sourcePair[0]] : sourcePair;
        const leftKind = runnerExpressionKind(currentPair[0].text);
        const rightKind = runnerExpressionKind(currentPair[1].text);
        leftButton.querySelector('small').textContent = `左 / BLUE　${leftKind}`;
        rightButton.querySelector('small').textContent = `右 / RED　${rightKind}`;
        leftButton.querySelector('strong').textContent = currentPair[0].text;
        rightButton.querySelector('strong').textContent = currentPair[1].text;
        bluePanel.querySelector('span').textContent = currentPair[0].text;
        redPanel.querySelector('span').textContent = currentPair[1].text;
        bluePanel.dataset.mathKind = leftKind;
        redPanel.dataset.mathKind = rightKind;
        arena.style.setProperty('--runner-panel-scale', '.28');
        arena.style.setProperty('--runner-panel-y', '-180px');
        leftButton.disabled = false;
        rightButton.disabled = false;
        countdown.textContent = '10';
        countdown.classList.remove('danger');
        horizon.textContent = `第${round + 1}問 / 全${rounds.length}問`;
        active = true;
        roundStartedAt = performance.now();
        setStatus(`問題 ${round + 1}/${rounds.length}。「大きいのは？」左か右を10秒以内に押して。`);
        updateHud();
        raf = requestAnimationFrame(tick);
      }

      function resolveChoice(index = -1) {
        if (!active || finished) return;
        active = false;
        cancelAnimationFrame(raf);
        leftButton.disabled = true;
        rightButton.disabled = true;
        const timedOut = index < 0;
        lastChoiceIndex = index;
        const elapsedForRound = Math.min(10000, performance.now() - roundStartedAt);
        decisionTimeMs += elapsedForRound;
        const bestValue = Math.max(...currentPair.map(item => item.value));
        const correct = !timedOut && currentPair[index].value === bestValue;
        if (correct) correctCount += 1;
        updateHud();
        setStatus(timedOut ? '判断が遅い！ 10秒以内に選ぼう。' : correct ? '正解！ マットへ飛び込む！' : '不正解！ 泥へ飛び込む！');
        playManga(timedOut ? 'timeout' : correct ? 'correct' : 'wrong', timedOut ? '' : currentPair[index].text, () => {
          if (timedOut || !correct) {
            finish(false, timedOut ? 'timeout' : 'wrong');
            return;
          }
          round += 1;
          if (round >= rounds.length) finish(true);
          else startRound();
        });
      }

      function finish(reachedGoal, failReason = '') {
        if (finished) return;
        finished = true;
        active = false;
        cancelAnimationFrame(raf);
        clearMangaTimers();
        const timeSec = decisionTimeMs / 1000;
        const cleared = reachedGoal;
        const rank = !cleared ? 'MISS' : correctCount === rounds.length && timeSec <= 18 ? 'PERFECT' : correctCount >= rounds.length - 1 ? 'GREAT' : correctCount >= 3 ? 'GOOD' : 'CLEAR';
        const score = cleared ? Math.max(1, 100000 - Math.round(decisionTimeMs)) : correctCount * 1000;
        if (cleared) saveRunnerStageClear(modeKey, stageIndex, modeKey === 'calculation' ? decisionTimeMs : 0);
        saveScore('runner', score);
        const today = recordPlay('runner', score, rank);
        const correctItem = currentPair.find(item => item.value === Math.max(...currentPair.map(candidate => candidate.value)));
        const chosenItem = lastChoiceIndex >= 0 ? currentPair[lastChoiceIndex] : null;
        const wrongExplanation = failReason === 'wrong' && correctItem && chosenItem
          ? {
              correctText: correctItem.text,
              correctValue: formatRunnerAnswer(correctItem.value),
              correctDetail: runnerAnswerDetail(correctItem),
              chosenText: chosenItem.text,
              chosenValue: formatRunnerAnswer(chosenItem.value),
              chosenDetail: runnerAnswerDetail(chosenItem),
              difference: formatRunnerAnswer(Math.abs(correctItem.value - chosenItem.value))
            }
          : null;
        setStatus(cleared ? `ゴール！ 計算時間 ${timeSec.toFixed(2)}秒。` : failReason === 'wrong' ? '不正解。泥へ落ちたので、ここで終了。' : '判断が遅くて転倒。ゴール失敗。');
        showResult(arena, {
          gameKey: 'runner',
          rank,
          cleared,
          comment: !cleared && failReason === 'wrong' ? '不正解。泥へ落ちたので、ここで終了。' : resultComment('runner', rank),
          resultArt: cleared
            ? 'assets/minigames/runner-manga/math-quiz-run-goal-v1.png'
            : failReason === 'wrong'
              ? 'assets/minigames/runner-manga/math-quiz-run-mud-result-v1.png'
              : failReason === 'timeout'
                ? 'assets/minigames/runner-manga/math-quiz-run-timeout-piyo-v1.png'
                : '',
          resultArtAlt: cleared
            ? 'ゴールを祝う5人のアイドル'
            : failReason === 'wrong'
              ? '泥まみれで残念がるアイドル'
              : failReason === 'timeout'
                ? '中央ポールへぶつかって目を回すアイドル'
                : '',
          artMessage: cleared ? `TIME ${timeSec.toFixed(2)}秒` : failReason === 'timeout' ? '判断が遅い！' : '',
          resultClass: cleared ? 'runner-goal-result' : '',
          explanation: wrongExplanation,
          sprite: game.chibi,
          judgementSub: `${mode.name} / ${stage.name}`,
          judgementMs: 0,
          lines: cleared
            ? [`正解 ${correctCount}/${rounds.length}`, `面 ${stageIndex + 1}/3`, `★ ${today.best}`]
            : [`TIME ${timeSec.toFixed(2)}秒`, `正解 ${correctCount}/${rounds.length}`, `面 ${stageIndex + 1}/3`, `★ ${today.best}`],
          actions: [
            { action: 'runner-stage-select', label: 'ステージ選択' },
            { action: 'runner-retry', label: 'もう一度' }
          ]
        });
      }

      leftButton.addEventListener('click', () => resolveChoice(0));
      rightButton.addEventListener('click', () => resolveChoice(1));
      const keyHandler = event => {
        if (event.key === 'ArrowLeft') resolveChoice(0);
        if (event.key === 'ArrowRight') resolveChoice(1);
      };
      window.addEventListener('keydown', keyHandler);
      updateHud();
      restartGame = () => startRunner(stageIndex, modeKey);
      showLessonStart(arena, mode.name, '大きいのは？ 10秒で左右を押す', startRound, 1900);

      function tick(now) {
        if (!active || finished) return;
        const remain = Math.max(0, 10000 - (now - roundStartedAt));
        const liveTimeMs = decisionTimeMs + Math.min(10000, now - roundStartedAt);
        document.getElementById('runnerTime').textContent = `${(liveTimeMs / 1000).toFixed(2)}秒`;
        const approach = 1 - remain / 10000;
        arena.style.setProperty('--runner-panel-scale', String(.28 + approach * .78));
        arena.style.setProperty('--runner-panel-y', `${-180 + approach * 210}px`);
        countdown.textContent = String(Math.max(0, Math.ceil(remain / 1000)));
        countdown.classList.toggle('danger', remain <= 3000);
        if (remain <= 0) {
          resolveChoice(-1);
          return;
        }
        raf = requestAnimationFrame(tick);
      }

      cleanupGame = () => {
        active = false;
        finished = true;
        cancelAnimationFrame(raf);
        clearMangaTimers();
        window.removeEventListener('keydown', keyHandler);
      };
    }

    function startJump(requestedStage = null) {
      const game = GAMES.jump;
      const jumpAsset = 'assets/minigames/jump/';
      const heartAsset = `${jumpAsset}life-heart.svg`;
      const stages = Array.isArray(window.JUMP_RHYTHM_STAGES) ? window.JUMP_RHYTHM_STAGES : [];
      const progressKey = 'qresearch_jump_rhythm_progress_v2';

      function loadJumpProgress() {
        try {
          const saved = JSON.parse(localStorage.getItem(progressKey) || '{}');
          return {
            unlocked: Math.max(1, Math.min(stages.length, Number(saved.unlocked || 1))),
            cleared: saved.cleared && typeof saved.cleared === 'object' ? saved.cleared : {}
          };
        } catch {
          return { unlocked: 1, cleared: {} };
        }
      }

      function saveStageClear(index, perfect) {
        const saved = loadJumpProgress();
        saved.unlocked = Math.min(stages.length, Math.max(saved.unlocked, index + 2));
        saved.cleared[index] = { perfect: Boolean(perfect), updatedAt: new Date().toISOString() };
        localStorage.setItem(progressKey, JSON.stringify(saved));
      }

      function showJumpStageSelect() {
        const saved = loadJumpProgress();
        document.getElementById('playView').innerHTML = `
          <section class="jump-stage-select">
            ${stageNav()}
            <div class="jump-select-panel">
              <div class="jump-select-head">
                <h2>ジャンプリズム</h2>
                <span>ステージ選択 ${Object.keys(saved.cleared).length}/${stages.length}</span>
              </div>
              <div class="jump-stage-grid">
                ${stages.map((stage, index) => {
                  const unlocked = index < saved.unlocked;
                  const clear = saved.cleared[index];
                  return `
                    <button class="jump-stage-button ${clear ? 'cleared' : ''}" type="button"
                      data-action="jump-stage" data-stage="${index}" ${unlocked ? '' : 'disabled'}>
                      <strong>STAGE ${index + 1}</strong>
                      <b>${stage.name}</b>
                      <small class="jump-stage-theme">${stage.theme || 'ジャンプ攻略'}</small>
                      <small>難易度 ${'★'.repeat(Math.min(5, Math.ceil((index + 1) / 2)))}</small>
                    </button>
                  `;
                }).join('')}
              </div>
            </div>
          </section>
        `;
        cleanupGame = () => {};
      }

      if (!stages.length) {
        document.getElementById('playView').innerHTML = '<p>ステージデータを読み込めませんでした。</p>';
        return;
      }
      if (requestedStage === null) {
        showJumpStageSelect();
        return;
      }
      const selectedStageIndex = Math.max(0, Math.min(stages.length - 1, Number(requestedStage) || 0));
      const savedProgress = loadJumpProgress();
      if (selectedStageIndex >= savedProgress.unlocked) {
        showJumpStageSelect();
        return;
      }

      document.getElementById('playView').innerHTML = `
        <div class="play-layout">
          <section id="jumpArena" class="arena jump-stage">
            ${stageNav()}
            ${coachBadge(game)}
            <div id="jumpStageLabel" class="jump-stage-label"></div>
            <div id="jumpWarning" class="jump-warning">長押しで高くジャンプ。穴は落ちたら一発アウト。</div>
            <div class="jump-charge"><div id="jumpChargeFill" class="jump-charge-fill"></div></div>
            <div class="jump-ground-band"></div>
            <div id="jumpCourseLayer" class="jump-course-layer"></div>
            <div id="jumpHearts" class="jump-hearts"></div>
            <img id="jumpPlayer" class="jump-player" src="${jumpAsset}jump-run-reika-chibi-v1.png" alt="" />
            <div id="jumpCutin" class="jump-cutin" hidden>
              <img id="jumpCutinImage" src="" alt="" />
              <b id="jumpCutinLabel"></b>
            </div>
            ${renderHud(game.name, [
              { label: 'ステージ', id: 'jumpStageNo', value: `${selectedStageIndex + 1}/${stages.length}` },
              { label: '残り', id: 'jumpLife', value: '3' },
              { label: '速さ', id: 'jumpSpeed', value: '1.0' },
              { label: '跳躍', id: 'jumpCount', value: '0' }
            ], game.description, game.assets)}
          </section>
        </div>
      `;

      const arena = document.getElementById('jumpArena');
      const player = document.getElementById('jumpPlayer');
      const chargeFill = document.getElementById('jumpChargeFill');
      const charge = chargeFill.parentElement;
      const courseLayer = document.getElementById('jumpCourseLayer');
      const hearts = document.getElementById('jumpHearts');
      const stageLabel = document.getElementById('jumpStageLabel');
      const jumpWarning = document.getElementById('jumpWarning');
      const jumpCutin = document.getElementById('jumpCutin');
      const jumpCutinImage = document.getElementById('jumpCutinImage');
      const jumpCutinLabel = document.getElementById('jumpCutinLabel');
      const groundBottom = Math.round(Math.max(146, Math.min(210, arena.clientHeight * .28)));
      arena.style.setProperty('--jump-ground-bottom', `${groundBottom}px`);
      const playerXRatio = 0.16;
      let active = false;
      let ended = false;
      let last = performance.now();
      let life = 3;
      let jumps = 0;
      let stageIndex = selectedStageIndex;
      let progress = 0;
      let y = 0;
      let previousY = 0;
      let vy = 0;
      let hold = false;
      let holdMs = 0;
      let grounded = true;
      let onPlatform = null;
      let speed = stages[0].speed;
      let tickTimer = 0;
      let invulnerableUntil = 0;
      let stageNodes = [];
      let lastStageText = '';
      let hitCount = 0;
      let stageMisses = 0;
      let falling = false;
      let fallStartedAt = 0;
      let goalNode = null;
      let cutinTimer = 0;

      const jumpCutinImages = {
        fall: `${jumpAsset}jump-cutin-fall-reika-v1.png`,
        goal: `${jumpAsset}jump-cutin-goal-reika-v1.png`,
        miss: `${jumpAsset}jump-cutin-miss-reika-v1.png`
      };
      Object.values(jumpCutinImages).forEach(src => {
        const preload = new Image();
        preload.src = src;
      });

      function setStatus(text) {
        document.getElementById('gameStatus').textContent = text;
      }

      function playJumpCutin(kind, label, duration, done) {
        active = false;
        clearTimeout(tickTimer);
        clearTimeout(cutinTimer);
        jumpCutinImage.src = jumpCutinImages[kind];
        jumpCutinImage.alt = kind === 'goal' ? 'ゴールテープを切って走り抜けるレイカ' : label;
        jumpCutinLabel.textContent = label;
        jumpCutinLabel.hidden = !label;
        jumpCutin.hidden = false;
        jumpCutin.className = `jump-cutin ${kind}`;
        void jumpCutin.offsetWidth;
        jumpCutin.classList.add('show');
        cutinTimer = window.setTimeout(() => {
          jumpCutin.classList.remove('show');
          jumpCutin.hidden = true;
          done?.();
        }, duration);
      }

      function setHud() {
        document.getElementById('jumpStageNo').textContent = `${stageIndex + 1}/${stages.length}`;
        document.getElementById('jumpLife').textContent = life;
        document.getElementById('jumpSpeed').textContent = `${(speed / stages[0].speed).toFixed(1)}`;
        document.getElementById('jumpCount').textContent = jumps;
        const finishDistance = stages[stageIndex].length + arena.clientWidth - playerX();
        setGameProgress((progress / finishDistance) * 100);
        hearts.innerHTML = Array.from({ length: life }, () => `<img src="${heartAsset}" alt="" />`).join('');
      }

      function startPress(event) {
        if (!active || ended || falling || event.target.closest('[data-action]')) return;
        hold = true;
        holdMs = 0;
        if (grounded) {
          grounded = false;
          onPlatform = null;
          vy = 10.2;
          jumps += 1;
          player.src = `${jumpAsset}jump-jump-reika-chibi-v1.png`;
          setStatus('長押しで高度を伸ばす。台の上にも着地できる。');
        }
        setHud();
      }

      function endPress() {
        hold = false;
        holdMs = 0;
      }

      function playerX() {
        return Math.max(28, Math.min(148, arena.clientWidth * playerXRatio));
      }

      function loadStage(index) {
        stageIndex = index;
        progress = 0;
        y = 0;
        previousY = 0;
        vy = 0;
        grounded = true;
        onPlatform = null;
        stageMisses = 0;
        falling = false;
        fallStartedAt = 0;
        speed = stages[index].speed;
        courseLayer.innerHTML = '';
        stageNodes = stages[index].items.map((item, itemIndex) => {
          const node = item.type === 'obstacle' ? document.createElement('img') : document.createElement('div');
          node.className = item.type === 'platform'
            ? `jump-platform ${item.color || ''}`.trim()
            : item.type === 'pit'
              ? 'jump-pit'
              : 'jump-hazard jump-obstacle';
          if (item.type === 'obstacle') node.src = item.src;
          node.dataset.index = String(itemIndex);
          node.dataset.type = item.type;
          node.dataset.hit = 'false';
          node.dataset.passed = 'false';
          if (item.type === 'platform') {
            node.style.setProperty('--platform-w', `${item.w}px`);
            node.style.setProperty('--platform-w-mobile', `${Math.round(item.w * 0.76)}px`);
            node.style.setProperty('--platform-h', `${item.h}px`);
            node.style.setProperty('--platform-h-mobile', `${Math.round(item.h * 0.9)}px`);
          }
          if (item.type === 'pit') {
            node.style.setProperty('--pit-w', `${item.w}px`);
            node.style.setProperty('--pit-w-mobile', `${Math.round(item.w * 0.74)}px`);
          }
          if (item.type === 'obstacle') {
            node.style.setProperty('--obstacle-w', `${item.w}px`);
            node.style.setProperty('--obstacle-w-mobile', `${Math.round(item.w * 0.78)}px`);
          }
          courseLayer.appendChild(node);
          return { item, node };
        });
        goalNode = document.createElement('div');
        goalNode.className = 'jump-goal-gate';
        goalNode.innerHTML = `
          <i class="jump-goal-post left"></i>
          <div class="jump-goal-header"><strong>GOAL</strong></div>
          <b class="jump-goal-tape left"></b>
          <span class="jump-goal-ribbon"></span>
          <b class="jump-goal-tape right"></b>
          <i class="jump-goal-post right"></i>
        `;
        courseLayer.appendChild(goalNode);
        showStageLabel(`${stages[index].name} ${index + 1}/${stages.length}`);
        jumpWarning.textContent = `${stages[index].theme || 'ジャンプ攻略'}｜穴は一発アウト`;
        setStatus(stages[index].copy);
        setHud();
        renderScene(performance.now());
      }

      function startStagePlay() {
        showLessonStart(arena, stages[stageIndex].name, `${stages[stageIndex].theme || 'ジャンプ攻略'} / ${stageIndex + 1}/${stages.length} START`, () => {
          active = true;
          last = performance.now();
          tickTimer = window.setTimeout(() => tick(performance.now()), 16);
        }, 1580);
      }

      function showStageLabel(text) {
        lastStageText = text;
        stageLabel.textContent = text;
        stageLabel.classList.add('show');
        window.setTimeout(() => {
          if (stageLabel.textContent === lastStageText) stageLabel.classList.remove('show');
        }, 1000);
      }

      function playerHitbox() {
        const r = player.getBoundingClientRect();
        const a = arena.getBoundingClientRect();
        return {
          left: r.left - a.left + r.width * 0.36,
          right: r.right - a.left - r.width * 0.30,
          top: r.top - a.top + r.height * 0.22,
          bottom: r.bottom - a.top - r.height * 0.08,
          width: r.width,
          height: r.height
        };
      }

      function nodeHitbox(node, shrink = 0.18) {
        const r = node.getBoundingClientRect();
        const a = arena.getBoundingClientRect();
        return {
          left: r.left - a.left + r.width * shrink,
          right: r.right - a.left - r.width * shrink,
          top: r.top - a.top + r.height * shrink,
          bottom: r.bottom - a.top - r.height * shrink,
          width: r.width
        };
      }

      function syncCharge() {
        const p = player.getBoundingClientRect();
        const a = arena.getBoundingClientRect();
        charge.style.left = `${Math.round(p.left - a.left + p.width * 0.34)}px`;
        charge.style.bottom = `${Math.round(groundBottom + y + p.height + 10)}px`;
        hearts.style.left = `${Math.round(p.left - a.left + p.width * 0.34)}px`;
        hearts.style.bottom = `${Math.round(groundBottom + y + p.height + 34)}px`;
      }

      function damage(text) {
        const now = performance.now();
        if (now < invulnerableUntil || ended) return;
        life -= 1;
        hitCount += 1;
        stageMisses += 1;
        invulnerableUntil = now + 950;
        player.classList.remove('hit');
        hearts.classList.remove('hit');
        void player.offsetWidth;
        player.classList.add('hit');
        hearts.classList.add('hit');
        pulseArena(arena, 'miss-shake', 280);
        showStageLabel('MISS!');
        floatText(arena, 'MISS', 42, 40, 'bad');
        setStatus(`MISS: ${text}`);
        setHud();
        if (life <= 0) {
          setStatus('体力がなくなった。MISS。');
          playJumpCutin('miss', 'MISS', 1650, () => finish('MISS', 'life'));
        }
      }

      function finish(forceRank = '', failReason = '') {
        if (ended) return;
        ended = true;
        active = false;
        clearTimeout(tickTimer);
        window.removeEventListener('pointerup', endPress);
        window.removeEventListener('pointercancel', endPress);
        courseLayer.innerHTML = '';
        stageNodes = [];
        const clearedStage = forceRank !== 'MISS';
        const clearCount = clearedStage ? stageIndex + 1 : stageIndex;
        const score = Math.max(0, clearCount * 1000 + life * 240 + jumps * 12 - hitCount * 80);
        const rank = forceRank || (hitCount > 0 ? 'HIT' : life === 3 ? 'PERFECT' : life >= 2 ? 'GREAT' : 'GOOD');
        if (clearedStage) saveStageClear(stageIndex, hitCount === 0);
        saveScore('jump', score);
        const today = recordPlay('jump', score, rank);
        showResult(arena, {
          gameKey: 'jump',
          rank,
          cleared: clearedStage,
          sprite: game.chibi,
          comment: failReason === 'pit' ? '穴へ落下。ここで終了。' : resultComment('jump', rank),
          resultArt: clearedStage
            ? `${jumpAsset}jump-cutin-goal-reika-v1.png`
            : failReason === 'pit'
              ? `${jumpAsset}jump-cutin-fall-reika-v1.png`
              : `${jumpAsset}jump-cutin-miss-reika-v1.png`,
          resultArtAlt: clearedStage
            ? 'ゴールテープを切って走り抜ける等身大キャラ'
            : failReason === 'pit'
              ? '暗い穴へ落ちながら助けを求める等身大キャラ'
              : '体力がなくなって座り込む等身大キャラ',
          artMessage: clearedStage ? '' : 'MISS',
          resultClass: `jump-cutin-result${failReason === 'pit' ? ' jump-fall-result' : ''}`,
          judgementSub: `MISS ${hitCount} / STAGE ${stageIndex + 1}/${stages.length}`,
          judgementMs: 0,
          lines: [`ステージ ${stageIndex + 1}/${stages.length}`, `MISS ${hitCount}`, `♡ ${life}`, `★ ${today.best}`],
          actions: [
            { action: 'jump-stage-select', label: 'ステージ選択' },
            { action: 'jump-retry', label: 'もう一度' }
          ]
        });
      }

      function stageToScreenX(item) {
        return arena.clientWidth + item.x - progress;
      }

      function renderScene(now) {
        const px = playerX();
        player.style.left = `${px}px`;
        stageNodes.forEach(({ item, node }) => {
          const x = stageToScreenX(item);
          node.style.left = `${x}px`;
          if (item.type === 'platform') {
            node.style.bottom = `${groundBottom + item.y - item.h}px`;
          } else if (item.type === 'obstacle') {
            node.style.bottom = `${groundBottom + item.y}px`;
          }
        });
        if (goalNode) goalNode.style.left = `${stageToScreenX({ x: stages[stageIndex].length }) - 130}px`;

        player.style.bottom = `${groundBottom + y}px`;
        const runCycle = now / 100;
        const runBob = grounded ? Math.sin(runCycle) * 3.5 : 0;
        const runTilt = grounded ? Math.sin(runCycle + 0.55) * 1.5 - 1.2 : Math.max(-10, Math.min(12, -vy * 0.7));
        const stretchX = grounded ? 1 + Math.sin(runCycle) * 0.014 : 1.03;
        const stretchY = grounded ? 1 - Math.sin(runCycle) * 0.012 : 1.02;
        player.style.transform = `translateY(${runBob}px) rotate(${runTilt}deg) scaleX(-1) scale(${stretchX}, ${stretchY})`;
        arena.style.setProperty('--jump-bg-shift', `${-Math.min(480, progress * 0.075)}px`);
        syncCharge();
      }

      function tick(now) {
        if (!active || ended) return;
        const delta = Math.min(48, now - last);
        last = now;
        const stage = stages[stageIndex];

        if (falling) {
          const fallElapsed = now - fallStartedAt;
          if (fallElapsed < 240) {
            y = -Math.min(10, fallElapsed * .04);
            renderScene(now);
            setHud();
            tickTimer = window.setTimeout(() => tick(performance.now()), 16);
            return;
          }
          player.classList.remove('pit-stumble');
          y += vy;
          vy -= 0.72;
          renderScene(now);
          setHud();
          if (y < -player.offsetHeight - groundBottom) {
            falling = false;
            playJumpCutin('fall', '落下！', 1650, () => finish('MISS', 'pit'));
            return;
          }
          tickTimer = window.setTimeout(() => tick(performance.now()), 16);
          return;
        }

        progress += delta * speed;

        if (hold && !grounded) {
          holdMs = Math.min(420, holdMs + delta);
          if (holdMs < 360 && y < 250) vy += 0.30;
          chargeFill.style.width = `${Math.min(100, Math.round((holdMs / 360) * 100))}%`;
        } else {
          chargeFill.style.width = '0%';
        }

        previousY = y;
        if (grounded && onPlatform) {
          const platformX = stageToScreenX(onPlatform);
          const playerCenter = playerX() + player.offsetWidth * 0.5;
          if (playerCenter < platformX + 10 || playerCenter > platformX + onPlatform.w - 10) {
            grounded = false;
            onPlatform = null;
            vy = -1.8;
          } else {
            y = onPlatform.y;
          }
        }

        if (!grounded) {
          y += vy;
          vy -= 0.46;
        }

        const p = playerHitbox();
        for (const { item, node } of stageNodes) {
          if (item.type !== 'platform') continue;
          const x = stageToScreenX(item);
          const overlap = p.right > x + 16 && p.left < x + item.w - 16;
          if (!grounded && vy <= 0 && overlap && previousY >= item.y - 20 && y <= item.y + 18) {
            y = item.y;
            vy = 0;
            grounded = true;
            onPlatform = item;
            player.src = `${jumpAsset}jump-run-reika-chibi-v1.png`;
            if (node.dataset.passed === 'false') {
              node.dataset.passed = 'true';
              floatText(arena, '着地', 44, 40, 'good');
              setStatus('台に着地。次の足場へ乗り継ごう。');
            }
          }
          const landedOnThisPlatform = grounded && onPlatform === item;
          const platformBottom = item.y - item.h;
          const playerReachesPlatformBody = y + p.height * .68 > platformBottom + 6;
          const hitsPlatformSide = !landedOnThisPlatform
            && overlap
            && y < item.y - 18
            && playerReachesPlatformBody;
          if (hitsPlatformSide && node.dataset.hit === 'false') {
            node.dataset.hit = 'true';
            node.classList.add('hit');
            damage('足場の側面に衝突。上から着地しよう。');
          }
        }

        if (!grounded && y <= 0) {
          y = 0;
          vy = 0;
          grounded = true;
          onPlatform = null;
          player.src = `${jumpAsset}jump-run-reika-chibi-v1.png`;
        }

        stageNodes.forEach(({ item, node }) => {
          if (item.type === 'obstacle') {
            const h = nodeHitbox(node, 0.24);
            const horizontalOverlap = h.left < p.right && h.right > p.left;
            const requiredY = item.y + item.clear;
            if (horizontalOverlap && y < requiredY && node.dataset.hit === 'false') {
              node.dataset.hit = 'true';
              node.classList.add('hit');
              damage(`障害物に接触。必要高度 ${Math.round(requiredY)} より低い。`);
            }
          }
          if (item.type === 'pit') {
            const h = nodeHitbox(node, 0.08);
            const playerCenter = p.left + (p.right - p.left) * 0.5;
            if (y <= 4 && playerCenter > h.left && playerCenter < h.right && node.dataset.hit === 'false') {
              node.dataset.hit = 'true';
              falling = true;
              fallStartedAt = now;
              hold = false;
              life = 0;
              hitCount += 1;
              stageMisses += 1;
              vy = -2.4;
              grounded = false;
              onPlatform = null;
              player.src = `${jumpAsset}jump-jump-reika-chibi-v1.png`;
              player.classList.add('falling', 'pit-stumble');
              showStageLabel('落下！');
              floatText(arena, '一発アウト', 44, 42, 'bad');
              setStatus('穴に落下。一発アウト。');
            }
          }
        });

        const nextSrc = grounded ? `${jumpAsset}jump-run-reika-chibi-v1.png` : `${jumpAsset}jump-jump-reika-chibi-v1.png`;
        if (player.getAttribute('src') !== nextSrc) player.src = nextSrc;
        renderScene(now);
        setHud();
        const finishDistance = stage.length + arena.clientWidth - playerX();
        if (progress >= finishDistance) {
          active = false;
          const cleanStage = stageMisses === 0;
          goalNode?.classList.add('cut');
          player.src = `${jumpAsset}jump-run-reika-chibi-v1.png`;
          player.style.setProperty('--jump-goal-start', `${playerX()}px`);
          player.classList.add('goal-run');
          showStageLabel('GOAL!');
          floatText(arena, 'GOAL!', 50, 36, 'good');
          setStatus('ゴールテープを切った！ そのまま走り抜ける！');
          window.setTimeout(() => {
            playJumpCutin('goal', '', 1800, () => finish());
          }, 1180);
          return;
        }
        tickTimer = window.setTimeout(() => tick(performance.now()), 16);
      }

      arena.addEventListener('pointerdown', startPress);
      window.addEventListener('pointerup', endPress);
      window.addEventListener('pointercancel', endPress);
      restartGame = () => startJump(stageIndex);
      loadStage(selectedStageIndex);
      startStagePlay();
      cleanupGame = () => {
        active = false;
        ended = true;
        clearTimeout(tickTimer);
        clearTimeout(cutinTimer);
        window.removeEventListener('pointerup', endPress);
        window.removeEventListener('pointercancel', endPress);
        stageNodes = [];
        courseLayer.innerHTML = '';
      };
    }

    function electricProgress(key, maximum = 9) {
      try { return Math.max(0, Math.min(maximum, Number(localStorage.getItem(key) || 0))); } catch { return 0; }
    }

    function showElectricChapterSelect() {
      stopGame();
      const fieldProgress = electricProgress('nvDftElectricChapterProgress.v2');
      const atomProgress = electricProgress('nvDftAtomChapterProgress.v1');
      const moleculeProgress = electricProgress('nvDftMoleculeChapterProgress.v1');
      document.getElementById('playView').innerHTML = `
        <div class="play-layout">
          <section class="arena electric-chapter-select">
            <button class="field-back-button" type="button" data-action="select" aria-label="ゲーム一覧へ戻る">←</button>
            <div class="electric-chapter-heading">
              <small>ELECTRIC FIELD CONNECT</small>
              <h2>章を選ぶ</h2>
              <p>電場から原子軌道へ進み、電子領域の釣り合いから分子の形を作ります。</p>
            </div>
            <div class="electric-chapter-grid">
              <button type="button" class="electric-chapter-card field" data-action="electric-chapter-field">
                <span>CHAPTER 1</span><strong>電場と電子ビーム</strong>
                <p>点電荷を配置し、粒子をGOALへ導く。</p><small>${fieldProgress + 1}/10 到達</small>
              </button>
              <button type="button" class="electric-chapter-card atom" data-action="electric-chapter-atom">
                <span>CHAPTER 2</span><strong>原子とイオン</strong>
                <p>電子を増減させ、中性原子・イオン・励起を作る。</p><small>${atomProgress + 1}/10 到達</small>
              </button>
              <button type="button" class="electric-chapter-card molecule" data-action="electric-chapter-molecule">
                <span>CHAPTER 3</span><strong>分子の形と釣り合い</strong>
                <p>結合と孤立電子対を置き、CO₂やH₂Oの形を作る。</p><small>${moleculeProgress + 1}/10 到達</small>
              </button>
            </div>
          </section>
        </div>`;
      restartGame = showElectricChapterSelect;
      cleanupGame = () => {};
      showView('playView');
    }

    function showFieldStageSelect() {
      stopGame();
      const progressKey = 'nvDftElectricChapterProgress.v2';
      const unlocked = electricProgress(progressKey);
      const stages = [
        { name: '電場チュートリアル', concept: '反発・吸引・合力', hint: '操作不要。＋の反発、−の吸引、二つの電荷で曲がる軌道を自動で見る。' },
        { name: '正電荷で押す', concept: '同符号は反発する', hint: '＋を粒子の後ろへ置き、GOAL方向へ押し出す。' },
        { name: '電場を重ねる', concept: '電場のベクトル加算', hint: '＋と−を組み合わせ、中央の障害物を斜めに避ける。' },
        { name: '電子は逆向き', concept: '電子は負電荷', hint: '白い矢印は電子に働く力。＋電荷へ引き寄せられる。' },
        { name: '電子を曲げる', concept: '電子ビームの偏向', hint: '2個の点電荷で軌道を曲げ、障害物の上側を通す。' },
        { name: '試料へ照射', concept: '細い開口を通す', hint: '壁の開口へ電子を集め、右側の試料まで届ける。' },
        { name: '固定電荷', concept: '固定電場との合成', hint: '動かせない＋電荷の力を読み、追加電荷で右上へ補正する。' },
        { name: '双極子', concept: '正負一対の電場', hint: '固定された＋と−が作る曲がった電場へ、別の電場を重ねる。' },
        { name: '二つの開口', concept: 'S字偏向', hint: '上下にずれた2個の開口を順番に通る軌道を作る。' },
        { name: '照射点へ集束', concept: '電子ビームの集束', hint: '固定電荷と壁を利用し、右上の小さな試料へ電子を集める。' }
      ];
      const localPreview = ['127.0.0.1', 'localhost'].includes(location.hostname)
        ? Number(new URLSearchParams(location.search).get('electricStage') || 0)
        : 0;
      if (Number.isInteger(localPreview) && localPreview >= 1 && localPreview <= stages.length) {
        startReflex(localPreview - 1);
        return;
      }
      document.getElementById('playView').innerHTML = `
        <div class="play-layout">
          <section class="arena field-stage-select">
            <button class="field-back-button" type="button" data-action="electric-chapters" aria-label="章選択へ戻る">←</button>
            <div class="field-stage-select-heading">
              <span>CHAPTER 1</span><h2>電場と電子ビーム</h2>
              <p>ステージを選ぶ　${unlocked + 1}/10 到達</p>
            </div>
            <div class="field-stage-select-grid">
              ${stages.map((stage, index) => {
                const isUnlocked = index <= unlocked;
                return `<button type="button" class="field-stage-card ${isUnlocked ? 'unlocked' : 'locked'}" data-action="electric-stage" data-stage="${index}" ${isUnlocked ? '' : 'disabled'}>
                  <span>STAGE ${index + 1}${isUnlocked ? '' : '　LOCK'}</span>
                  <strong>${stage.name}</strong>
                  <small>${stage.concept}</small>
                  <p><b>HINT</b>${isUnlocked ? stage.hint : '前のステージをクリアすると解放されます。'}</p>
                </button>`;
              }).join('')}
            </div>
          </section>
        </div>`;
      restartGame = showFieldStageSelect;
      cleanupGame = () => {};
      showView('playView');
    }

    function moleculeChapterStages() {
      return [
        { formula: 'CO₂', name: 'CO₂はなぜ直線？', central: 'C', ligand: 'O', bonds: 2, lonePairs: 0, bondOrder: 2, geometry: '直線形', electronGeometry: '直線形', angle: '180°', hint: 'Cの周囲は二重結合2領域。最も離れる向きは一直線です。', explanation: '2個の結合電子領域が互いに最大限離れるため、O=C=Oは180°の直線になります。', bondPositions: [{ x: 17, y: 50 }, { x: 83, y: 50 }], lonePositions: [] },
        { formula: 'H₂O', name: 'H₂Oはなぜ曲がる？', central: 'O', ligand: 'H', bonds: 2, lonePairs: 2, bondOrder: 1, geometry: '折れ線形', electronGeometry: '正四面体形', angle: '約104.5°', hint: 'Oの周囲は結合2領域＋孤立電子対2領域。孤立電子対の反発が結合角を狭めます。', explanation: '4電子領域は正四面体方向へ避けます。見える原子はHの2方向だけで、強い孤立電子対反発により約104.5°へ曲がります。', bondPositions: [{ x: 26.3, y: 68.4 }, { x: 73.7, y: 68.4 }], lonePositions: [{ x: 29, y: 22 }, { x: 71, y: 22 }] },
        { formula: 'BeCl₂', name: '2領域なら直線', central: 'Be', ligand: 'Cl', bonds: 2, lonePairs: 0, bondOrder: 1, geometry: '直線形', electronGeometry: '直線形', angle: '180°', hint: '中心Beの電子領域は結合2個だけです。', explanation: 'CO₂と結合次数は違っても、中心原子の電子領域が2個なら180°の直線形になります。', bondPositions: [{ x: 16, y: 50 }, { x: 84, y: 50 }], lonePositions: [] },
        { formula: 'BF₃', name: '3領域の釣り合い', central: 'B', ligand: 'F', bonds: 3, lonePairs: 0, bondOrder: 1, geometry: '平面三角形', electronGeometry: '平面三角形', angle: '120°', hint: '3個の結合領域を同じ平面で均等に離します。', explanation: '3電子領域は互いに120°離れ、BF₃は平面三角形になります。', bondPositions: [{ x: 50, y: 13 }, { x: 18, y: 72 }, { x: 82, y: 72 }], lonePositions: [] },
        { formula: 'CH₄', name: '4領域の釣り合い', central: 'C', ligand: 'H', bonds: 4, lonePairs: 0, bondOrder: 1, geometry: '正四面体形', electronGeometry: '正四面体形', angle: '109.5°', hint: '4領域は平面ではなく、三次元で正四面体方向へ離れます。', explanation: '4電子領域が三次元で最大限離れる配置が正四面体で、H–C–H角は109.5°です。', bondPositions: [{ x: 50, y: 12 }, { x: 20, y: 68 }, { x: 80, y: 68 }, { x: 50, y: 88 }], lonePositions: [] },
        { formula: 'NH₃', name: '孤立電子対が1個', central: 'N', ligand: 'H', bonds: 3, lonePairs: 1, bondOrder: 1, geometry: '三角錐形', electronGeometry: '正四面体形', angle: '約107°', hint: '結合3領域＋孤立電子対1領域。孤立電子対は結合より強く押します。', explanation: '4電子領域の正四面体配置から、孤立電子対1個を除いた原子の形が三角錐形です。結合角は約107°へ狭まります。', bondPositions: [{ x: 20, y: 70 }, { x: 80, y: 70 }, { x: 50, y: 88 }], lonePositions: [{ x: 50, y: 15 }] },
        { formula: 'SO₂', name: '3領域でも曲がる', central: 'S', ligand: 'O', bonds: 2, lonePairs: 1, bondOrder: 2, geometry: '折れ線形', electronGeometry: '平面三角形', angle: '約119°', hint: '結合2領域＋孤立電子対1領域。電子領域は3個です。', explanation: '3電子領域は平面三角形方向へ釣り合いますが、原子は結合2方向だけなのでSO₂は折れ線形になります。', bondPositions: [{ x: 24, y: 66 }, { x: 76, y: 66 }], lonePositions: [{ x: 50, y: 14 }] },
        { formula: 'PCl₅', name: '5領域の釣り合い', central: 'P', ligand: 'Cl', bonds: 5, lonePairs: 0, bondOrder: 1, geometry: '三方両錐形', electronGeometry: '三方両錐形', angle: '90° / 120°', hint: '3個を赤道面へ、2個を上下の軸方向へ分けます。', explanation: '5電子領域は赤道方向120°の3個と、軸方向の2個に分かれて三方両錐形になります。', bondPositions: [{ x: 50, y: 10 }, { x: 50, y: 90 }, { x: 15, y: 55 }, { x: 78, y: 26 }, { x: 82, y: 73 }], lonePositions: [] },
        { formula: 'SF₆', name: '6領域の釣り合い', central: 'S', ligand: 'F', bonds: 6, lonePairs: 0, bondOrder: 1, geometry: '正八面体形', electronGeometry: '正八面体形', angle: '90°', hint: '6領域は直交する3本の軸の正負方向へ離れます。', explanation: '6電子領域はすべて90°で隣り合う正八面体形へ釣り合います。', bondPositions: [{ x: 50, y: 9 }, { x: 50, y: 91 }, { x: 12, y: 50 }, { x: 88, y: 50 }, { x: 27, y: 25 }, { x: 73, y: 75 }], lonePositions: [] },
        { formula: 'XeF₄', name: '孤立電子対も釣り合う', central: 'Xe', ligand: 'F', bonds: 4, lonePairs: 2, bondOrder: 1, geometry: '正方形平面形', electronGeometry: '正八面体形', angle: '90°', hint: '6領域のうち孤立電子対2個を互いに反対側へ置きます。', explanation: '6電子領域は正八面体方向へ並び、孤立電子対2個が反対側を占めるため、4個のFは正方形平面形になります。', bondPositions: [{ x: 50, y: 10 }, { x: 50, y: 90 }, { x: 13, y: 50 }, { x: 87, y: 50 }], lonePositions: [{ x: 29, y: 24 }, { x: 71, y: 76 }] }
      ];
    }

    function showMoleculeStageSelect() {
      stopGame();
      const stages = moleculeChapterStages();
      const unlocked = electricProgress('nvDftMoleculeChapterProgress.v1');
      const localPreview = ['127.0.0.1', 'localhost'].includes(location.hostname)
        ? Number(new URLSearchParams(location.search).get('moleculeStage') || 0)
        : 0;
      if (Number.isInteger(localPreview) && localPreview >= 1 && localPreview <= stages.length) {
        startMoleculeChapter(localPreview - 1);
        return;
      }
      document.getElementById('playView').innerHTML = `
        <div class="play-layout"><section class="arena field-stage-select molecule-stage-select">
          <button class="field-back-button" type="button" data-action="electric-chapters" aria-label="章選択へ戻る">←</button>
          <div class="field-stage-select-heading"><span>CHAPTER 3</span><h2>分子の形と釣り合い</h2><p>ステージを選ぶ　${unlocked + 1}/10 到達</p></div>
          <div class="field-stage-select-grid">
            ${stages.map((stage, index) => {
              const isUnlocked = index <= unlocked;
              return `<button type="button" class="field-stage-card ${isUnlocked ? 'unlocked' : 'locked'}" data-action="molecule-stage" data-stage="${index}" ${isUnlocked ? '' : 'disabled'}>
                <span>STAGE ${index + 1}${isUnlocked ? '' : '　LOCK'}</span><strong>${stage.formula}　${stage.geometry}</strong>
                <small>${stage.name}</small><p><b>HINT</b>${isUnlocked ? stage.hint : '前のステージをクリアすると解放されます。'}</p>
              </button>`;
            }).join('')}
          </div>
        </section></div>`;
      restartGame = showMoleculeStageSelect;
      cleanupGame = () => {};
      showView('playView');
    }

    function startMoleculeChapter(requestedStage = null) {
      const game = GAMES.reflex;
      const stages = moleculeChapterStages();
      const progressKey = 'nvDftMoleculeChapterProgress.v1';
      const unlocked = electricProgress(progressKey);
      const localPreview = ['127.0.0.1', 'localhost'].includes(location.hostname)
        ? Number(new URLSearchParams(location.search).get('moleculeStage') || 0)
        : 0;
      const stageIndex = Number.isInteger(localPreview) && localPreview >= 1 && localPreview <= stages.length
        ? localPreview - 1
        : requestedStage === null ? unlocked : Math.max(0, Math.min(unlocked, Number(requestedStage) || 0));
      const stage = stages[stageIndex];
      let domains = [];
      let domainSerial = 0;
      let history = [];
      let attempts = 0;
      let balanced = false;
      let finished = false;
      let resultTimer = 0;
      let dragGhost = null;
      let suppressSourceClick = false;

      document.getElementById('playView').innerHTML = `
        <div class="play-layout"><section id="moleculeArena" class="arena molecule-chapter-stage">
          <button class="field-back-button" type="button" data-action="molecule-stages" aria-label="ステージ選択へ戻る">←</button>
          <div class="molecule-layout">
            <div class="molecule-mission"><div><span>CHAPTER 3　STAGE ${stageIndex + 1}</span><strong>${stage.formula}</strong></div><h2>${stage.name}</h2><p>${stage.hint}</p></div>
            <section class="molecule-board" aria-label="${stage.formula}の電子領域配置">
              <div class="molecule-rule"><b>電子領域は互いに避ける</b><span>反発が最小＝全電子エネルギーが低い形へ釣り合う<br>孤立電子対の反発 ＞ 結合電子領域の反発</span></div>
              <svg id="moleculeBondLayer" class="molecule-bond-layer" viewBox="0 0 100 100" preserveAspectRatio="none"></svg>
              <div class="molecule-center-atom"><strong>${stage.central}</strong><small>中心原子</small></div>
              <div id="moleculeDomainLayer" class="molecule-domain-layer"></div>
              <div id="moleculeAngle" class="molecule-angle" hidden></div>
              <div class="molecule-readout"><span>結合領域<strong id="moleculeBondCount">0 / ${stage.bonds}</strong></span><span>孤立電子対<strong id="moleculeLoneCount">0 / ${stage.lonePairs}</strong></span><span>分子形<strong id="moleculeGeometry">未決定</strong></span></div>
            </section>
            <div class="molecule-controls">
              <button type="button" class="molecule-source bond" data-molecule-source="bond"><b>—</b><span>結合を置く</span></button>
              <button type="button" class="molecule-source lone" data-molecule-source="lone"><b>••</b><span>孤立電子対を置く</span></button>
              <button id="moleculeUndo" type="button" class="atom-edit-button" disabled>↶<span>一手戻る</span></button>
              <button id="moleculeReset" type="button" class="atom-edit-button" disabled>⟳<span>最初に戻す</span></button>
              <button id="moleculeBalance" type="button" class="molecule-balance-button">◎<span>釣り合わせる</span></button>
            </div>
            <div id="moleculeStatus" class="atom-status" role="status" aria-live="polite">結合領域と孤立電子対を盤面へドラッグしてください。</div>
          </div>
        </section></div>`;

      const arena = document.getElementById('moleculeArena');
      const board = arena.querySelector('.molecule-board');
      const domainLayer = document.getElementById('moleculeDomainLayer');
      const bondLayer = document.getElementById('moleculeBondLayer');
      const bondCount = document.getElementById('moleculeBondCount');
      const loneCount = document.getElementById('moleculeLoneCount');
      const geometryValue = document.getElementById('moleculeGeometry');
      const angleValue = document.getElementById('moleculeAngle');
      const status = document.getElementById('moleculeStatus');
      const undoButton = document.getElementById('moleculeUndo');
      const resetButton = document.getElementById('moleculeReset');
      const balanceButton = document.getElementById('moleculeBalance');
      const sourceButtons = [...arena.querySelectorAll('[data-molecule-source]')];

      function counts() {
        return { bond: domains.filter(domain => domain.type === 'bond').length, lone: domains.filter(domain => domain.type === 'lone').length };
      }

      function balancedDomains() {
        const bonds = domains.filter(domain => domain.type === 'bond').map((domain, index) => ({ ...domain, ...stage.bondPositions[index], label: stage.ligand }));
        const lonePairs = domains.filter(domain => domain.type === 'lone').map((domain, index) => ({ ...domain, ...stage.lonePositions[index] }));
        return [...bonds, ...lonePairs];
      }

      function bondLines() {
        if (!balanced) return '';
        return stage.bondPositions.map(position => {
          const main = `<line x1="50" y1="50" x2="${position.x}" y2="${position.y}" />`;
          if (stage.bondOrder !== 2) return main;
          return `${main}<line class="double" x1="50.8" y1="50.8" x2="${position.x + .8}" y2="${position.y + .8}" />`;
        }).join('');
      }

      function renderMolecule(message = '') {
        const current = counts();
        const visibleDomains = balanced ? balancedDomains() : domains;
        bondLayer.innerHTML = bondLines();
        domainLayer.innerHTML = visibleDomains.map(domain => domain.type === 'bond'
          ? `<button type="button" class="molecule-domain bond ${balanced ? 'balanced' : ''}" data-molecule-domain="${domain.id}" style="--x:${domain.x}%;--y:${domain.y}%"><span>${balanced ? domain.label : '結合'}</span></button>`
          : `<button type="button" class="molecule-domain lone ${balanced ? 'balanced' : ''}" data-molecule-domain="${domain.id}" style="--x:${domain.x}%;--y:${domain.y}%"><span>••</span><small>${balanced ? '孤立電子対' : ''}</small></button>`).join('');
        bondCount.textContent = `${current.bond} / ${stage.bonds}`;
        loneCount.textContent = `${current.lone} / ${stage.lonePairs}`;
        geometryValue.textContent = balanced ? stage.geometry : '未決定';
        angleValue.hidden = !balanced;
        angleValue.textContent = balanced ? `${stage.geometry}　結合角 ${stage.angle}` : '';
        status.textContent = message || (balanced ? stage.explanation : '置いた位置は初期状態です。「釣り合わせる」で反発が最小の配置へ動きます。');
        sourceButtons.forEach(button => { button.disabled = finished || balanced || domains.length >= 6; });
        undoButton.disabled = finished || balanced || history.length === 0;
        resetButton.disabled = finished || balanced || history.length === 0;
        balanceButton.disabled = finished || balanced;
      }

      function addDomain(type, x = 26 + domains.length * 9, y = 34 + domains.length % 3 * 18) {
        if (finished || balanced || domains.length >= 6) return;
        history.push(domains.map(domain => ({ ...domain })));
        domains.push({ id: ++domainSerial, type, x: Math.max(8, Math.min(92, x)), y: Math.max(12, Math.min(88, y)) });
        renderMolecule();
      }

      sourceButtons.forEach(button => {
        button.addEventListener('click', () => {
          if (suppressSourceClick) { suppressSourceClick = false; return; }
          addDomain(button.dataset.moleculeSource);
        });
        button.addEventListener('pointerdown', event => {
          if (button.disabled) return;
          event.preventDefault();
          const type = button.dataset.moleculeSource;
          dragGhost = document.createElement('div');
          dragGhost.className = `molecule-drag-ghost ${type}`;
          dragGhost.textContent = type === 'bond' ? '結合' : '••';
          document.body.append(dragGhost);
          const move = moveEvent => {
            moveEvent.preventDefault();
            if (!dragGhost) return;
            dragGhost.style.left = `${moveEvent.clientX}px`;
            dragGhost.style.top = `${moveEvent.clientY}px`;
          };
          const drop = upEvent => {
            window.removeEventListener('pointermove', move);
            window.removeEventListener('pointerup', drop);
            window.removeEventListener('pointercancel', drop);
            dragGhost?.remove();
            dragGhost = null;
            const rect = board.getBoundingClientRect();
            if (upEvent.clientX >= rect.left && upEvent.clientX <= rect.right && upEvent.clientY >= rect.top && upEvent.clientY <= rect.bottom) {
              suppressSourceClick = true;
              window.setTimeout(() => { suppressSourceClick = false; }, 250);
              addDomain(type, (upEvent.clientX - rect.left) / rect.width * 100, (upEvent.clientY - rect.top) / rect.height * 100);
            }
          };
          move(event);
          window.addEventListener('pointermove', move, { passive: false });
          window.addEventListener('pointerup', drop, { once: true });
          window.addEventListener('pointercancel', drop, { once: true });
        });
      });

      domainLayer.addEventListener('click', event => {
        if (balanced || finished) return;
        const target = event.target.closest('[data-molecule-domain]');
        if (!target) return;
        history.push(domains.map(domain => ({ ...domain })));
        domains = domains.filter(domain => String(domain.id) !== target.dataset.moleculeDomain);
        renderMolecule('置いた電子領域を取り除きました。');
      });
      undoButton.addEventListener('click', () => {
        if (!history.length || balanced || finished) return;
        domains = history.pop();
        renderMolecule('一手前の配置へ戻しました。');
      });
      resetButton.addEventListener('click', () => {
        if (balanced || finished) return;
        domains = [];
        history = [];
        renderMolecule('全て外しました。最初から配置できます。');
      });
      balanceButton.addEventListener('click', () => {
        if (balanced || finished) return;
        attempts += 1;
        const current = counts();
        if (current.bond !== stage.bonds || current.lone !== stage.lonePairs) {
          const bondHint = current.bond < stage.bonds ? `結合領域があと${stage.bonds - current.bond}個必要です。` : current.bond > stage.bonds ? `結合領域が${current.bond - stage.bonds}個多いです。` : '';
          const loneHint = current.lone < stage.lonePairs ? `孤立電子対があと${stage.lonePairs - current.lone}個必要です。` : current.lone > stage.lonePairs ? `孤立電子対が${current.lone - stage.lonePairs}個多いです。` : '';
          renderMolecule(`${bondHint}${loneHint}`);
          pulseArena(arena, 'atom-wrong');
          return;
        }
        balanced = true;
        renderMolecule(stage.explanation);
        arena.classList.add('molecule-balanced');
        resultTimer = window.setTimeout(() => {
          finished = true;
          const nextUnlocked = Math.min(stages.length - 1, Math.max(unlocked, stageIndex + 1));
          try { localStorage.setItem(progressKey, String(nextUnlocked)); } catch {}
          const score = 2200 + stageIndex * 100 + Math.max(0, 20 - attempts);
          saveScore('reflex', score);
          const rank = attempts === 1 ? 'PERFECT' : 'CLEAR';
          const today = recordPlay('reflex', score, rank);
          showResult(arena, { gameKey: 'reflex', rank, cleared: true, judgementMs: 0, sprite: game.chibi, comment: stage.explanation,
            lines: [`${stage.formula} ${stage.geometry}`, `結合角 ${stage.angle}`, `BEST ${today.best}`],
            actions: [{ action: 'restart', label: stageIndex < stages.length - 1 ? '次の分子' : '章選択へ' }, { action: 'molecule-stages', label: 'ステージ選択' }, { action: 'electric-chapters', label: '章選択' }] });
          restartGame = () => stageIndex < stages.length - 1 ? startMoleculeChapter(stageIndex + 1) : showElectricChapterSelect();
        }, 1350);
      });

      restartGame = () => startMoleculeChapter(stageIndex);
      renderMolecule();
      cleanupGame = () => {
        finished = true;
        if (resultTimer) clearTimeout(resultTimer);
        dragGhost?.remove();
        dragGhost = null;
      };
    }

    function startAtomChapter(requestedStage = null) {
      const game = GAMES.reflex;
      const progressKey = 'nvDftAtomChapterProgress.v1';
      const stages = [
        { name: '水素の1s軌道', symbol: 'H', element: '水素', protons: 1, neutrons: 0, initialElectrons: 0, goalElectrons: 1, mission: '電子を自然な位置から投入し、1s電子雲を作る', hint: '陽子の＋電荷が作るクーロンポテンシャル中で、電子の波は最低エネルギーの1s軌道へ落ち着きます。' },
        { name: 'ヘリウムの1s²', symbol: 'He', element: 'ヘリウム', protons: 2, neutrons: 2, initialElectrons: 1, goalElectrons: 2, mission: '2個目の電子を投入し、1s軌道を満たす', hint: '1個の原子軌道には、逆向きスピンの電子が2個まで入ります。' },
        { name: 'リチウムの2s', symbol: 'Li', element: 'リチウム', protons: 3, neutrons: 4, initialElectrons: 2, goalElectrons: 3, mission: '3個目の電子を投入し、2s軌道を作る', hint: '1sが2個で満たされると、次の電子はより外側の2s軌道へ入ります。' },
        { name: 'ナトリウムイオン', symbol: 'Na', element: 'ナトリウム', protons: 11, neutrons: 12, initialElectrons: 11, goalElectrons: 10, mission: '電子を1個外して、Na⁺を作る', hint: '陽子より電子が1個少ないと、電荷は＋1です。' },
        { name: '塩化物イオン', symbol: 'Cl', element: '塩素', protons: 17, neutrons: 18, initialElectrons: 17, goalElectrons: 18, mission: '電子を1個入れて、Cl⁻を作る', hint: '陽子より電子が1個多いと、電荷は−1です。' },
        { name: '酸化物イオン', symbol: 'O', element: '酸素', protons: 8, neutrons: 8, initialElectrons: 8, goalElectrons: 10, mission: '電子を2個入れて、O²⁻を作る', hint: '電子を2個受け取るので、全体の電荷は−2になります。' },
        { name: '電子雲の励起', symbol: 'H', element: '水素', protons: 1, neutrons: 0, initialElectrons: 1, goalElectrons: 1, initialLevel: 1, goalLevel: 2, energy: true, mission: '電子雲へエネルギーを与え、n=2へ励起する', hint: '電子を小球のまま外へ動かすのではなく、波動関数全体が広い2s状態へ変化します。' },
        { name: '1s基底状態へ', symbol: 'H', element: '水素', protons: 1, neutrons: 0, initialElectrons: 1, goalElectrons: 1, initialLevel: 2, goalLevel: 1, energy: true, mission: '光を放出させ、1s基底状態へ戻す', hint: '低い準位へ戻るとき、電子雲の形が変わり、エネルギー差が光として出ます。' },
        { name: '電離', symbol: 'H', element: '水素', protons: 1, neutrons: 0, initialElectrons: 1, goalElectrons: 0, mission: '電子を原子から外し、H⁺へ電離する', hint: '電子が0個になると、陽子の＋1だけが残ります。' },
        { name: 'マグネシウムイオン', symbol: 'Mg', element: 'マグネシウム', protons: 12, neutrons: 12, initialElectrons: 12, goalElectrons: 10, mission: '電子を2個外して、Mg²⁺を作る', hint: '陽子12個、電子10個なので、全体の電荷は＋2です。' }
      ];
      const unlocked = electricProgress(progressKey);
      const localPreview = ['127.0.0.1', 'localhost'].includes(location.hostname)
        ? Number(new URLSearchParams(location.search).get('atomStage') || 0)
        : 0;
      const stageIndex = Number.isInteger(localPreview) && localPreview >= 1 && localPreview <= stages.length
        ? localPreview - 1
        : requestedStage === null
          ? unlocked
          : Math.max(0, Math.min(unlocked, Number(requestedStage) || 0));
      const stage = stages[stageIndex];
      let electrons = stage.initialElectrons;
      let energyLevel = stage.initialLevel || 1;
      let history = [];
      let attempts = 0;
      let finished = false;

      document.getElementById('playView').innerHTML = `
        <div class="play-layout">
          <section id="atomArena" class="arena atom-chapter-stage">
            <button class="field-back-button" type="button" data-action="electric-chapters" aria-label="章選択へ戻る">←</button>
            <div class="atom-layout">
              <div class="atom-mission" role="group" aria-label="ステージの目的">
                <div><span>CHAPTER 2　STAGE ${stageIndex + 1}</span><strong>${stage.name}</strong></div>
                <h2>${stage.mission}</h2>
                <p>${stage.hint}</p>
              </div>
              <section class="atom-board" aria-label="${stage.element}の原子模型">
                <div class="atom-potential-note"><b>原子核の＋電荷</b>が電子を束縛するクーロンポテンシャルを作る<br><span>陽子 p⁺：正電荷　／　中性子 n⁰：電荷0</span></div>
                <div class="atom-nucleus"><strong>${stage.symbol}</strong><small>${stage.protons} p⁺<br>${stage.neutrons} n⁰</small></div>
                <div id="atomElectronLayer" class="atom-orbital-layer" aria-label="電子の存在確率を表す原子軌道"></div>
                <div class="atom-readout">
                  <span>陽子<strong>${stage.protons}</strong></span>
                  <span>電子<strong id="atomElectronCount">${electrons}</strong></span>
                  <span>全体の電荷<strong id="atomChargeValue">0</strong></span>
                  <span>電子配置<strong id="atomConfigValue">—</strong></span>
                </div>
              </section>
              <div class="atom-controls" aria-label="電子操作">
                <button id="atomAdd" type="button" class="atom-electron-button add" data-atom-electron-source><b>e⁻</b><span>盤面へドラッグ</span></button>
                <button id="atomRemove" type="button" class="atom-electron-button remove"><b>−</b><span>電子を外す</span></button>
                ${stage.energy ? '<button id="atomExcite" type="button" class="atom-energy-button"><b>↑</b><span>エネルギーを与える</span></button><button id="atomGround" type="button" class="atom-energy-button"><b>↓</b><span>光を出して戻す</span></button>' : ''}
                <button id="atomUndo" type="button" class="atom-edit-button" disabled>↶<span>一手戻る</span></button>
                <button id="atomReset" type="button" class="atom-edit-button" disabled>⟳<span>最初に戻す</span></button>
                <button id="atomCheck" type="button" class="atom-check-button">✓<span>これで決定</span></button>
              </div>
              <div id="atomStatus" class="atom-status" role="status" aria-live="polite"></div>
            </div>
          </section>
        </div>`;

      const arena = document.getElementById('atomArena');
      const electronLayer = document.getElementById('atomElectronLayer');
      const electronCount = document.getElementById('atomElectronCount');
      const chargeValue = document.getElementById('atomChargeValue');
      const configValue = document.getElementById('atomConfigValue');
      const status = document.getElementById('atomStatus');
      const addButton = document.getElementById('atomAdd');
      const removeButton = document.getElementById('atomRemove');
      const undoButton = document.getElementById('atomUndo');
      const resetButton = document.getElementById('atomReset');
      const checkButton = document.getElementById('atomCheck');
      const exciteButton = document.getElementById('atomExcite');
      const groundButton = document.getElementById('atomGround');

      function chargeLabel(value) {
        if (value === 0) return '0　中性';
        return `${value > 0 ? '+' : '−'}${Math.abs(value)}　${value > 0 ? '陽イオン' : '陰イオン'}`;
      }

      function orbitalConfiguration() {
        if (electrons === 1 && stage.energy && energyLevel > 1) return [{ name: `${energyLevel}s`, kind: 's', count: 1 }];
        let remaining = electrons;
        return [
          { name: '1s', kind: 's', capacity: 2 },
          { name: '2s', kind: 's', capacity: 2 },
          { name: '2p', kind: 'p', capacity: 6 },
          { name: '3s', kind: 's', capacity: 2 },
          { name: '3p', kind: 'p', capacity: 6 }
        ].map(orbital => {
          const count = Math.min(orbital.capacity, remaining);
          remaining -= count;
          return { ...orbital, count };
        }).filter(orbital => orbital.count > 0);
      }

      function orbitalMarkup(orbital) {
        const key = orbital.name.replace(/[^a-z0-9]/gi, '');
        if (orbital.kind === 'p') return `<div class="orbital-cloud orbital-${key} p-cloud" data-orbital="${orbital.name}"><i class="p-lobe px"></i><i class="p-lobe py"></i><i class="p-lobe pz"></i><b>${orbital.name}<sup>${orbital.count}</sup></b></div>`;
        return `<div class="orbital-cloud orbital-${key} s-cloud" data-orbital="${orbital.name}"><i></i><b>${orbital.name}<sup>${orbital.count}</sup></b></div>`;
      }

      function stateDescription() {
        if (stage.energy && electrons === 1) return `電子の波は n=${energyLevel} の${energyLevel}s軌道にあります。`;
        const charge = stage.protons - electrons;
        const configuration = orbitalConfiguration().map(orbital => `${orbital.name}${orbital.count}`).join(' ');
        return `${stage.protons}個の陽子 − ${electrons}個の電子 = ${chargeLabel(charge)}。電子配置は ${configuration || '電子なし'} です。`;
      }

      function renderAtom(message = '') {
        const orbitals = orbitalConfiguration();
        electronLayer.innerHTML = orbitals.slice().reverse().map(orbitalMarkup).join('');
        electronLayer.classList.remove('settling');
        void electronLayer.offsetWidth;
        electronLayer.classList.add('settling');
        electronCount.textContent = String(electrons);
        chargeValue.textContent = chargeLabel(stage.protons - electrons);
        configValue.textContent = orbitals.map(orbital => `${orbital.name}${orbital.count}`).join(' ') || '電子なし';
        status.textContent = message || stateDescription();
        addButton.disabled = finished || electrons >= 18;
        removeButton.disabled = finished || electrons <= 0;
        undoButton.disabled = finished || history.length === 0;
        resetButton.disabled = finished || history.length === 0;
        checkButton.disabled = finished;
        if (exciteButton) exciteButton.disabled = finished || electrons !== 1 || energyLevel >= 3;
        if (groundButton) groundButton.disabled = finished || electrons !== 1 || energyLevel <= 1;
      }

      function rememberAnd(change) {
        if (finished) return;
        history.push({ electrons, energyLevel });
        change();
        renderAtom();
      }

      let suppressElectronClick = false;
      let electronDragGhost = null;

      function addElectron() {
        rememberAnd(() => { electrons = Math.min(18, electrons + 1); energyLevel = 1; });
      }

      function animateElectronCapture(clientX, clientY) {
        const rect = arena.querySelector('.atom-board').getBoundingClientRect();
        const transient = document.createElement('i');
        transient.className = 'atom-capture-electron';
        transient.textContent = '−';
        transient.style.setProperty('--x', `${(clientX - rect.left) / rect.width * 100}%`);
        transient.style.setProperty('--y', `${(clientY - rect.top) / rect.height * 100}%`);
        arena.querySelector('.atom-board').append(transient);
        window.setTimeout(() => transient.remove(), 720);
      }

      addButton.addEventListener('click', () => {
        if (suppressElectronClick) { suppressElectronClick = false; return; }
        addElectron();
      });
      addButton.addEventListener('pointerdown', event => {
        if (finished || addButton.disabled) return;
        event.preventDefault();
        electronDragGhost = document.createElement('div');
        electronDragGhost.className = 'atom-electron-drag-ghost';
        electronDragGhost.textContent = 'e⁻';
        document.body.append(electronDragGhost);
        const move = moveEvent => {
          moveEvent.preventDefault();
          if (!electronDragGhost) return;
          electronDragGhost.style.left = `${moveEvent.clientX}px`;
          electronDragGhost.style.top = `${moveEvent.clientY}px`;
        };
        const drop = upEvent => {
          window.removeEventListener('pointermove', move);
          window.removeEventListener('pointerup', drop);
          window.removeEventListener('pointercancel', drop);
          electronDragGhost?.remove();
          electronDragGhost = null;
          const rect = arena.querySelector('.atom-board').getBoundingClientRect();
          if (upEvent.clientX >= rect.left && upEvent.clientX <= rect.right && upEvent.clientY >= rect.top && upEvent.clientY <= rect.bottom) {
            suppressElectronClick = true;
            window.setTimeout(() => { suppressElectronClick = false; }, 250);
            addElectron();
            animateElectronCapture(upEvent.clientX, upEvent.clientY);
            renderAtom('投入した電子の波が広がり、空いている最低エネルギー軌道へ落ち着きました。');
          }
        };
        move(event);
        window.addEventListener('pointermove', move, { passive: false });
        window.addEventListener('pointerup', drop, { once: true });
        window.addEventListener('pointercancel', drop, { once: true });
      });
      removeButton.addEventListener('click', () => rememberAnd(() => { electrons = Math.max(0, electrons - 1); energyLevel = 1; }));
      exciteButton?.addEventListener('click', () => rememberAnd(() => { energyLevel = Math.min(3, energyLevel + 1); }));
      groundButton?.addEventListener('click', () => rememberAnd(() => { energyLevel = Math.max(1, energyLevel - 1); }));
      undoButton.addEventListener('click', () => {
        const previous = history.pop();
        if (!previous || finished) return;
        electrons = previous.electrons;
        energyLevel = previous.energyLevel;
        renderAtom('一手前の状態へ戻しました。');
      });
      resetButton.addEventListener('click', () => {
        if (finished) return;
        electrons = stage.initialElectrons;
        energyLevel = stage.initialLevel || 1;
        history = [];
        renderAtom('ステージ開始時の状態へ戻しました。');
      });
      checkButton.addEventListener('click', () => {
        if (finished) return;
        attempts += 1;
        const countCorrect = electrons === stage.goalElectrons;
        const levelCorrect = !stage.goalLevel || energyLevel === stage.goalLevel;
        if (!countCorrect || !levelCorrect) {
          const countHint = electrons < stage.goalElectrons ? `電子があと${stage.goalElectrons - electrons}個必要です。` : electrons > stage.goalElectrons ? `電子が${electrons - stage.goalElectrons}個多いです。` : '';
          const levelHint = !levelCorrect ? `電子を n=${stage.goalLevel} にしてください。` : '';
          renderAtom(`${countHint}${levelHint}`);
          pulseArena(arena, 'atom-wrong');
          return;
        }
        finished = true;
        renderAtom('正しい状態です。');
        const nextUnlocked = Math.min(stages.length - 1, Math.max(unlocked, stageIndex + 1));
        try { localStorage.setItem(progressKey, String(nextUnlocked)); } catch {}
        const score = 1100 + stageIndex * 100 + Math.max(0, 20 - attempts);
        saveScore('reflex', score);
        const rank = attempts === 1 ? 'PERFECT' : 'CLEAR';
        const today = recordPlay('reflex', score, rank);
        showResult(arena, {
          gameKey: 'reflex', rank, cleared: true, judgementMs: 0, sprite: game.chibi,
          comment: `${stage.mission}。${stateDescription()}`,
          lines: [`陽子 ${stage.protons}`, `電子 ${electrons}`, `BEST ${today.best}`],
          actions: [
            { action: 'restart', label: stageIndex < stages.length - 1 ? '次の原子' : '章選択へ' },
            { action: 'electric-chapters', label: '章選択' }
          ]
        });
        restartGame = () => stageIndex < stages.length - 1 ? startAtomChapter(stageIndex + 1) : showElectricChapterSelect();
      });

      restartGame = () => startAtomChapter(stageIndex);
      renderAtom();
      cleanupGame = () => {
        finished = true;
        electronDragGhost?.remove();
        electronDragGhost = null;
      };
    }

    function startReflex(requestedStage = 0) {
      const game = GAMES.reflex;
      const progressKey = 'nvDftElectricChapterProgress.v2';
      const stages = [
        {
          name: '電場チュートリアル', concept: '反発・吸引・合力を観察', particleCharge: 1, tutorial: true,
          hint: '操作は不要です。＋だけ、−だけ、＋と−の合力を順番に自動実演します。',
          start: { x: 17, y: 68 }, goal: { x: 86, y: 28, r: 7 }, velocity: { x: .08, y: 0 },
          allowed: [1, -1], budget: 2, obstacles: [], forceScale: 145
        },
        {
          name: '正電荷で押す', concept: '同符号は反発する', particleCharge: 1,
          hint: '＋の点電荷をボールの後ろへ置き、右方向へ押し出します。',
          start: { x: 20, y: 50 }, goal: { x: 86, y: 50, r: 7 }, velocity: { x: .08, y: 0 },
          allowed: [1], budget: 1, obstacles: [], forceScale: 145
        },
        {
          name: '電場を重ねる', concept: '電場はベクトルとして加算される', particleCharge: 1,
          hint: '＋と−を1個ずつ置き、中央の障害物を避けて斜め上のゴールへ曲げます。',
          start: { x: 15, y: 72 }, goal: { x: 85, y: 28, r: 7 }, velocity: { x: .14, y: -.02 },
          allowed: [1, -1], budget: 2, obstacles: [{ x: 43, y: 43, w: 15, h: 24 }], forceScale: 145
        },
        {
          name: '電子は逆向き', concept: '電子は負電荷', particleCharge: -1,
          hint: '白い矢印は電子に働く力の向きです。負電荷なので電場とは逆向きに表示されます。',
          start: { x: 18, y: 50 }, goal: { x: 85, y: 50, r: 7 }, velocity: { x: .1, y: 0 },
          allowed: [1], budget: 1, obstacles: [], forceScale: 155
        },
        {
          name: '電子を曲げる', concept: '電子ビームの偏向', particleCharge: -1,
          hint: '2個の点電荷で照射電子の軌道を曲げ、障害物の上側を通します。',
          start: { x: 14, y: 70 }, goal: { x: 86, y: 30, r: 6 }, velocity: { x: .18, y: -.01 },
          allowed: [1, -1], budget: 2, obstacles: [{ x: 45, y: 50, w: 14, h: 27 }], forceScale: 138
        },
        {
          name: '試料へ照射', concept: '電子ビームを狙った位置へ集束', particleCharge: -1,
          hint: '3個までの点電荷を使い、細い開口を通して電子を試料へ届けます。',
          start: { x: 12, y: 67 }, goal: { x: 88, y: 49, r: 5 }, velocity: { x: .2, y: -.015 },
          allowed: [1, -1], budget: 3, sampleGoal: true,
          obstacles: [{ x: 51, y: 0, w: 5, h: 39 }, { x: 51, y: 61, w: 5, h: 39 }], forceScale: 132
        },
        {
          name: '固定電荷', concept: '固定された電荷も電場をつくる', particleCharge: 1,
          hint: '中央の固定＋電荷を避けながら、追加した点電荷で右上へ曲げます。',
          start: { x: 12, y: 72 }, goal: { x: 88, y: 28, r: 6 }, velocity: { x: .17, y: -.01 },
          allowed: [1, -1], budget: 3, fixedCharges: [{ q: 1, x: 50, y: 61 }],
          obstacles: [{ x: 43, y: 18, w: 14, h: 24 }], forceScale: 136
        },
        {
          name: '双極子', concept: '正負一対の電荷が曲がった電場をつくる', particleCharge: 1,
          hint: '固定された＋と−の間にできる電場へ、点電荷の電場を重ねます。',
          start: { x: 11, y: 50 }, goal: { x: 89, y: 50, r: 6.5 }, velocity: { x: .2, y: 0 },
          allowed: [1, -1], budget: 3,
          fixedCharges: [{ q: 1, x: 43, y: 28 }, { q: -1, x: 57, y: 72 }],
          obstacles: [], forceScale: 120
        },
        {
          name: '二つの開口', concept: '複数の偏向を順番に設計する', particleCharge: -1,
          hint: '上下にずれた二つの開口を通るよう、電子をS字に偏向させます。',
          start: { x: 10, y: 25 }, goal: { x: 90, y: 72, r: 6 }, velocity: { x: .23, y: .01 },
          allowed: [1, -1], budget: 4, obstacles: [
            { x: 34, y: 0, w: 5, h: 46 }, { x: 34, y: 72, w: 5, h: 28 },
            { x: 65, y: 0, w: 5, h: 25 }, { x: 65, y: 53, w: 5, h: 47 }
          ], forceScale: 118
        },
        {
          name: '照射点へ集束', concept: '複雑な電場で電子ビームを一点へ集束', particleCharge: -1,
          hint: '固定電荷と壁がつくる電場を読み、狭い照射点へ電子を導きます。',
          start: { x: 10, y: 75 }, goal: { x: 90, y: 25, r: 6.5 }, velocity: { x: .27, y: -.01 },
          allowed: [1, -1], budget: 4, sampleGoal: true,
          fixedCharges: [{ q: -1, x: 38, y: 84 }, { q: 1, x: 72, y: 16 }],
          obstacles: [{ x: 42, y: 34, w: 12, h: 20 }, { x: 62, y: 48, w: 12, h: 20 }], forceScale: 116
        }
      ];
      let unlocked = 0;
      try { unlocked = Math.max(0, Math.min(stages.length - 1, Number(localStorage.getItem(progressKey) || 0))); } catch { unlocked = 0; }
      const localStagePreview = ['127.0.0.1', 'localhost'].includes(location.hostname)
        ? Number(new URLSearchParams(location.search).get('electricStage') || 0)
        : 0;
      const stageIndex = Number.isInteger(localStagePreview) && localStagePreview >= 1 && localStagePreview <= stages.length
        ? localStagePreview - 1
        : Math.max(0, Math.min(unlocked, Number(requestedStage) || 0));
      const stage = stages[stageIndex];
      const assistSpots = [
        { q: -1, x: 92, y: 50 }, { q: 1, x: 8, y: 50 }, { q: -1, x: 88, y: 18 },
        { q: 1, x: 92, y: 50 }, { q: 1, x: 86, y: 24 }, { q: 1, x: 92, y: 49 },
        { q: -1, x: 91, y: 22 }, { q: -1, x: 92, y: 50 }, { q: 1, x: 92, y: 78 },
        { q: 1, x: 91, y: 20 }
      ];
      const assistSpot = assistSpots[stageIndex];
      const assistProgressKey = 'nvDftElectricAssistFails.v1';
      let assistFailures = {};
      try { assistFailures = JSON.parse(localStorage.getItem(assistProgressKey) || '{}') || {}; } catch { assistFailures = {}; }
      let stageFailCount = Math.max(0, Number(assistFailures[stageIndex] || 0));
      const showDirectAssist = stageFailCount >= 3;
      let charges = [];
      let chargeSerial = 0;
      let draggingCharge = 0;
      let dragGhost = null;
      let attempts = 0;
      let running = false;
      let ended = false;
      let particle = { ...stage.start };
      let velocity = { ...stage.velocity };
      let ticks = 0;
      let simulationTimer = 0;
      let goalAnimationTimer = 0;
      let suppressChargeClick = false;
      const tutorialTimers = [];

      document.getElementById('playView').innerHTML = `
        <div class="play-layout">
          <section id="electricArena" class="arena electric-stage mono-chamber-stage point-field-stage minimal-field-stage${stage.tutorial ? ' field-tutorial-mode' : ''}">
            <button class="field-back-button" type="button" data-action="electric-field-stages" aria-label="ステージ選択へ戻る">←</button>
            <div class="electric-layout">
              <div class="field-mission" role="group" aria-label="ステージの目的">
                <div class="field-mission-title"><span>STAGE ${stageIndex + 1}</span><strong>${stage.tutorial ? '電場を見てみよう' : stage.sampleGoal ? '電子を試料へ導く' : '粒子をGOALへ導く'}</strong></div>
                <p>${stage.tutorial ? 'AUTO DEMO　触らなくても、反発・吸引・合力を順番に再生します。' : '赤い＋／黄色い−を盤面へドラッグして電場を作り、緑の▶で動かします。'}</p>
                <small>${stage.hint}</small>
              </div>
              <section class="electric-board" aria-label="点電荷と電場の実験チャンバー">
                <svg id="fieldOverlay" class="field-overlay" viewBox="0 0 100 100" preserveAspectRatio="none" aria-label="粒子に働く力の予測矢印"></svg>
                ${stage.tutorial ? '<svg class="field-live-trajectory" viewBox="0 0 100 100" preserveAspectRatio="none" aria-label="実時間計算された連続軌跡"><polyline id="fieldTutorialTrajectory" points=""></polyline></svg>' : ''}
                <div id="ghostTrail" class="ghost-trail" aria-hidden="true"></div>
                ${stage.obstacles.map((obstacle, index) => `<div class="field-obstacle" data-obstacle="${index}" style="--x:${obstacle.x}%;--y:${obstacle.y}%;--w:${obstacle.w}%;--h:${obstacle.h}%"></div>`).join('')}
                <div class="particle-port" style="--x:${stage.start.x}%;--y:${stage.start.y}%">IN</div>
                <div class="chamber-goal ${stage.sampleGoal ? 'sample-goal' : ''}" style="--x:${stage.goal.x}%;--y:${stage.goal.y}%;--r:${stage.goal.r * 2}%" aria-label="${stage.sampleGoal ? '照射試料' : 'ゴール'}"><span>${stage.sampleGoal ? '試料' : 'GOAL'}</span></div>
                ${stage.tutorial ? `<aside class="field-force-formula" aria-label="クーロン力の式"><small>COULOMB FORCE / LIVE</small><strong>F = k |q₁q₂| / r²</strong><span>距離 r が 1/2 → 力 F は 4倍</span><div class="field-force-meter"><i id="fieldForceBar"></i></div><output id="fieldForceReadout">力を毎フレーム計算</output></aside><div id="fieldTutorialCaption" class="field-tutorial-caption" role="status">自動実演を開始します</div>` : ''}
                ${showDirectAssist && !stage.tutorial ? `<div class="field-assist-marker ${assistSpot.q > 0 ? 'positive' : 'negative'}" style="--x:${assistSpot.x}%;--y:${assistSpot.y}%" role="note" aria-label="正解位置。${assistSpot.q > 0 ? '正' : '負'}の点電荷をここへ置く"><small>正解位置</small><b>${assistSpot.q > 0 ? '＋' : '−'}</b><span>ここだよ</span></div>` : ''}
                <div id="chargeLayer" class="point-charge-layer"></div>
                <div id="chargeBall" class="charge-ball ${stage.particleCharge < 0 ? 'electron' : 'positive-test'}" style="--x:${particle.x}%;--y:${particle.y}%" aria-label="${stage.particleCharge < 0 ? '照射電子' : '正の試験電荷'}"><span>${stage.particleCharge < 0 ? '−' : '＋'}</span></div>
              </section>
              <div class="field-control-dock" aria-label="電場操作">
                <button type="button" class="drag-charge-source positive" data-drag-charge="1" aria-label="正の点電荷をドラッグ"><span>＋</span></button>
                <button type="button" class="drag-charge-source negative" data-drag-charge="-1" aria-label="負の点電荷をドラッグ"><span>−</span></button>
                <button id="undoCharge" type="button" class="field-edit-button" aria-label="一手戻る" disabled><span>↶</span><small>一手戻る</small></button>
                <button id="resetCharges" type="button" class="field-edit-button" aria-label="全て再配置" disabled><span>⟳</span><small>全て再配置</small></button>
                <button id="launchCharge" type="button" class="field-play-button" aria-label="実験を再生" disabled>▶</button>
              </div>
              <div id="electricStatus" class="field-screen-reader-status" role="status" aria-live="polite">${stage.tutorial ? '電場の自動実演を開始します。' : showDirectAssist ? '点線の丸が正解位置です。表示された符号を丸の中心へ置いてください。' : '点電荷の丸をチャンバーへドラッグしてください。'}</div>
            </div>
          </section>
        </div>`;

      const arena = document.getElementById('electricArena');
      const board = arena.querySelector('.electric-board');
      const ballNode = document.getElementById('chargeBall');
      const chargeLayer = document.getElementById('chargeLayer');
      const fieldOverlay = document.getElementById('fieldOverlay');
      const trailNode = document.getElementById('ghostTrail');
      const goalNode = board.querySelector('.chamber-goal');
      const statusNode = document.getElementById('electricStatus');
      const launchButton = document.getElementById('launchCharge');
      const undoButton = document.getElementById('undoCharge');
      const resetButton = document.getElementById('resetCharges');
      const assistMarker = board.querySelector('.field-assist-marker');

      function setStatus(text, tone = '') {
        statusNode.textContent = text;
        statusNode.dataset.tone = tone;
      }

      function fieldSources() {
        return [...(stage.fixedCharges || []), ...charges];
      }

      function electricFieldAt(position) {
        return fieldSources().reduce((field, source) => {
          const dx = position.x - source.x;
          const dy = position.y - source.y;
          const distanceSquared = Math.max(16, dx * dx + dy * dy);
          const distance = Math.sqrt(distanceSquared);
          const scalar = source.q / (distanceSquared * distance);
          field.x += dx * scalar;
          field.y += dy * scalar;
          return field;
        }, { x: 0, y: 0 });
      }

      function renderField() {
        const sources = fieldSources();
        if (!sources.length) {
          fieldOverlay.innerHTML = '';
          return;
        }
        const forceDirection = stage.particleCharge < 0 ? -1 : 1;
        const vectors = [];
        for (let y = 14; y <= 86; y += 12) {
          for (let x = 10; x <= 90; x += 10) {
            if (sources.some(source => Math.hypot(source.x - x, source.y - y) < 7)) continue;
            const field = electricFieldAt({ x, y });
            const strength = Math.hypot(field.x, field.y);
            if (strength < .00001) continue;
            const length = 2.5 + Math.min(3.8, strength * 500);
            const opacity = Math.min(.88, .28 + strength * 180);
            vectors.push(`<line x1="${x}" y1="${y}" x2="${x + field.x / strength * length * forceDirection}" y2="${y + field.y / strength * length * forceDirection}" style="--field-opacity:${opacity}" />`);
          }
        }
        fieldOverlay.innerHTML = `<defs><marker id="fieldArrowHead" markerWidth="4" markerHeight="4" refX="3" refY="2" orient="auto"><path d="M0,0 L4,2 L0,4 Z" /></marker></defs>${vectors.join('')}`;
      }

      function renderCharges() {
        const fixed = (stage.fixedCharges || []).map(source => `<div class="point-charge fixed ${source.q > 0 ? 'positive' : 'negative'}" style="--x:${source.x}%;--y:${source.y}%" aria-label="固定された${source.q > 0 ? '正' : '負'}の点電荷"><span>${source.q > 0 ? '＋' : '−'}</span></div>`).join('');
        const placed = charges.map(source => `<button type="button" class="point-charge ${source.q > 0 ? 'positive' : 'negative'}${source.demo ? ' tutorial-charge' : ''}" data-point-charge="${source.id}" style="--x:${source.x}%;--y:${source.y}%" aria-label="${source.q > 0 ? '正' : '負'}の点電荷${source.demo ? 'の自動実演' : '。ドラッグで移動、クリックで削除'}"><span>${source.q > 0 ? '＋' : '−'}</span></button>`).join('');
        chargeLayer.innerHTML = fixed + placed;
        launchButton.disabled = running || charges.length === 0;
        undoButton.disabled = running || charges.length === 0;
        resetButton.disabled = running || charges.length === 0;
        if (assistMarker) {
          const matched = charges.some(source => source.q === assistSpot.q && Math.hypot(source.x - assistSpot.x, source.y - assistSpot.y) <= 6);
          assistMarker.classList.toggle('matched', matched);
          const assistLabel = assistMarker.querySelector('span');
          if (assistLabel) assistLabel.textContent = matched ? '配置OK' : 'ここだよ';
          assistMarker.setAttribute('aria-label', matched
            ? 'ヒントの正解位置へ点電荷を配置できました'
            : `正解位置。${assistSpot.q > 0 ? '正' : '負'}の点電荷をここへ置く`);
        }
        renderField();
      }

      function addTrailDot(position) {
        const dot = document.createElement('i');
        dot.style.setProperty('--x', `${position.x}%`);
        dot.style.setProperty('--y', `${position.y}%`);
        trailNode.append(dot);
      }

      function hitsObstacle(position, margin = 1.7) {
        return stage.obstacles.some(obstacle => position.x > obstacle.x - margin && position.x < obstacle.x + obstacle.w + margin && position.y > obstacle.y - margin && position.y < obstacle.y + obstacle.h + margin);
      }

      function resetParticle() {
        if (simulationTimer) clearInterval(simulationTimer);
        simulationTimer = 0;
        running = false;
        ended = false;
        particle = { ...stage.start };
        velocity = { ...stage.velocity };
        ticks = 0;
        ballNode.className = `charge-ball ${stage.particleCharge < 0 ? 'electron' : 'positive-test'}`;
        ballNode.style.setProperty('--x', `${particle.x}%`);
        ballNode.style.setProperty('--y', `${particle.y}%`);
        trailNode.innerHTML = '';
        renderCharges();
      }

      function finishRun(cleared, reason = '') {
        if (simulationTimer) clearInterval(simulationTimer);
        simulationTimer = 0;
        running = false;
        ended = true;
        const score = stageIndex * 100 + (cleared ? 100 : 0) + Math.max(0, stage.budget - charges.length) * 10 + Math.max(0, 10 - attempts);
        saveScore('reflex', score);
        const rank = cleared ? 'CLEAR' : 'MISS';
        const today = recordPlay('reflex', score, rank);
        if (cleared) {
          const nextUnlocked = Math.min(stages.length - 1, Math.max(unlocked, stageIndex + 1));
          try { localStorage.setItem(progressKey, String(nextUnlocked)); } catch {}
          delete assistFailures[stageIndex];
          try { localStorage.setItem(assistProgressKey, JSON.stringify(assistFailures)); } catch {}
        } else {
          stageFailCount += 1;
          assistFailures[stageIndex] = stageFailCount;
          try { localStorage.setItem(assistProgressKey, JSON.stringify(assistFailures)); } catch {}
        }
        showResult(arena, {
          gameKey: 'reflex', rank, cleared, judgementMs: 0,
          resultClass: `electric-retro-result${cleared ? '' : ' electric-retro-miss'}`,
          sprite: game.chibi,
          comment: cleared ? `${stage.concept}。実験成功です。` : reason || '通過した白い軌跡と力の予測矢印を見て、点電荷の位置を変えてみましょう。',
          lines: [`配置 ${charges.length}/${stage.budget}`, `試行 ${attempts}回`, `BEST ${today.best}`],
          actions: [
            { action: 'restart', label: cleared ? (stageIndex < stages.length - 1 ? '次の実験' : 'もう一度実験') : (stageFailCount >= 3 ? 'ヒントを表示して再配置' : '再配置') },
            { action: 'electric-field-stages', label: 'ステージ選択' },
            { action: 'electric-chapters', label: '章選択' }
          ]
        });
        restartGame = () => startReflex(cleared && stageIndex < stages.length - 1 ? stageIndex + 1 : stageIndex);
      }

      function completeGoal() {
        if (simulationTimer) clearInterval(simulationTimer);
        simulationTimer = 0;
        running = false;
        ended = true;
        ballNode.classList.remove('moving', 'tutorial-demo-ball');
        ballNode.classList.add('escaped', 'goal-sucked');
        goalNode?.classList.add('absorbing');
        void ballNode.offsetWidth;
        ballNode.style.setProperty('--x', `${stage.goal.x}%`);
        ballNode.style.setProperty('--y', `${stage.goal.y}%`);
        setStatus('GOAL　粒子を回収しました。', 'cleared');
        const clearFlash = document.createElement('div');
        clearFlash.className = 'field-retro-clear';
        clearFlash.setAttribute('role', 'status');
        clearFlash.innerHTML = `<small>STAGE ${String(stageIndex + 1).padStart(2, '0')}</small><strong>CLEAR</strong><span>GOAL CAPTURED</span>`;
        board.appendChild(clearFlash);
        goalAnimationTimer = window.setTimeout(() => {
          clearFlash.classList.add('visible');
          goalAnimationTimer = window.setTimeout(() => finishRun(true), 1350);
        }, 620);
      }

      function simulationStep() {
        if (!running) return;
        const field = electricFieldAt(particle);
        velocity.x = (velocity.x + field.x * stage.particleCharge * stage.forceScale) * .994;
        velocity.y = (velocity.y + field.y * stage.particleCharge * stage.forceScale) * .994;
        const speed = Math.hypot(velocity.x, velocity.y);
        if (speed > 1.65) {
          velocity.x = velocity.x / speed * 1.65;
          velocity.y = velocity.y / speed * 1.65;
        }
        particle.x += velocity.x;
        particle.y += velocity.y;
        ticks += 1;
        ballNode.style.setProperty('--x', `${particle.x}%`);
        ballNode.style.setProperty('--y', `${particle.y}%`);
        if (ticks % 4 === 0) addTrailDot(particle);

        if (Math.hypot(stage.goal.x - particle.x, stage.goal.y - particle.y) <= stage.goal.r) {
          completeGoal();
          return;
        }
        if (hitsObstacle(particle)) {
          ballNode.classList.add('shorted');
          finishRun(false, '障害物へ接触しました。電場を曲げて迂回してください。');
          return;
        }
        if (fieldSources().some(source => Math.hypot(source.x - particle.x, source.y - particle.y) < 2.8)) {
          ballNode.classList.add('shorted');
          finishRun(false, '点電荷へ衝突しました。少し離れた位置から力を働かせてください。');
          return;
        }
        if (particle.x < 2 || particle.x > 98 || particle.y < 3 || particle.y > 97) {
          ballNode.classList.add('shorted');
          finishRun(false, 'チャンバーの壁へ接触しました。点電荷の位置を調整してください。');
          return;
        }
        if (ticks >= 260 || speed < .008 && ticks > 80) finishRun(false, '粒子がターゲットへ届きませんでした。点電荷を近づけるか、反対側から押してください。');
      }

      function startFieldTutorial() {
        const caption = document.getElementById('fieldTutorialCaption');
        const trajectory = document.getElementById('fieldTutorialTrajectory');
        const forceBar = document.getElementById('fieldForceBar');
        const forceReadout = document.getElementById('fieldForceReadout');
        let trajectoryPoints = [];
        const schedule = (callback, delay) => {
          const timer = window.setTimeout(callback, delay);
          tutorialTimers.push(timer);
          return timer;
        };
        const showPhase = (sources, position, text) => {
          if (simulationTimer) clearInterval(simulationTimer);
          simulationTimer = 0;
          charges = sources.map((source, index) => ({ ...source, id: index + 1, demo: true }));
          chargeSerial = charges.length;
          particle = { ...position };
          trailNode.innerHTML = '';
          trajectoryPoints = [`${particle.x},${particle.y}`];
          trajectory.setAttribute('points', trajectoryPoints.join(' '));
          forceBar.style.width = '0%';
          forceReadout.textContent = '力を毎フレーム計算';
          ballNode.className = 'charge-ball positive-test';
          ballNode.style.setProperty('--x', `${particle.x}%`);
          ballNode.style.setProperty('--y', `${particle.y}%`);
          caption.textContent = text;
          setStatus(text, 'running');
          renderCharges();
        };
        const runPhysics = (initialVelocity, frameLimit, forceScale, stopAtGoal = false) => {
          velocity = { ...initialVelocity };
          let frame = 0;
          ballNode.classList.add('moving');
          simulationTimer = window.setInterval(() => {
            const field = electricFieldAt(particle);
            const forceMagnitude = Math.hypot(field.x, field.y) * forceScale;
            const nearestDistance = Math.min(...fieldSources().map(source => Math.hypot(source.x - particle.x, source.y - particle.y)));
            velocity.x = (velocity.x + field.x * stage.particleCharge * forceScale) * .994;
            velocity.y = (velocity.y + field.y * stage.particleCharge * forceScale) * .994;
            const speed = Math.hypot(velocity.x, velocity.y);
            if (speed > 1.65) {
              velocity.x = velocity.x / speed * 1.65;
              velocity.y = velocity.y / speed * 1.65;
            }
            particle.x += velocity.x;
            particle.y += velocity.y;
            frame += 1;
            ballNode.style.setProperty('--x', `${particle.x}%`);
            ballNode.style.setProperty('--y', `${particle.y}%`);
            trajectoryPoints.push(`${particle.x.toFixed(2)},${particle.y.toFixed(2)}`);
            trajectory.setAttribute('points', trajectoryPoints.join(' '));
            forceBar.style.width = `${Math.min(100, forceMagnitude * 75)}%`;
            forceReadout.textContent = `最短距離 r = ${nearestDistance.toFixed(1)}　|F| = ${forceMagnitude.toFixed(2)}（相対値）`;
            if (stopAtGoal && Math.hypot(stage.goal.x - particle.x, stage.goal.y - particle.y) <= stage.goal.r) {
              completeGoal();
              return;
            }
            if (frame >= frameLimit) {
              clearInterval(simulationTimer);
              simulationTimer = 0;
              ballNode.classList.remove('moving');
            }
          }, 45);
        };

        attempts = 1;
        running = true;
        ended = false;
        showPhase([{ q: 1, x: 9, y: 50 }], { x: 22, y: 50 }, '1 / 3　＋と＋は反発する。同じ符号は押し合います。');
        runPhysics({ x: .05, y: 0 }, 34, 145);

        schedule(() => {
          showPhase([{ q: -1, x: 48, y: 50 }], { x: 20, y: 50 }, '2 / 3　＋と−は引き合う。近づくほど加速が急に大きくなります。');
          runPhysics({ x: 0, y: 0 }, 34, 145);
        }, 1800);

        schedule(() => {
          showPhase([{ q: 1, x: 8.48, y: 90.62 }, { q: -1, x: 90.93, y: 24.54 }], stage.start, '3 / 3　毎フレーム二つの力を足し、計算された合力だけでGOALへ曲がります。');
          runPhysics({ x: .694, y: -.072 }, 90, stage.forceScale, true);
        }, 3600);
      }

      function chargePositionFromClient(clientX, clientY) {
        const rect = board.getBoundingClientRect();
        if (clientX < rect.left || clientX > rect.right || clientY < rect.top || clientY > rect.bottom) return null;
        return { x: (clientX - rect.left) / rect.width * 100, y: (clientY - rect.top) / rect.height * 100 };
      }

      function chargePositionAllowed(position) {
        if (!position) return false;
        return !(position.x < 5 || position.x > 95 || position.y < 6 || position.y > 94 || hitsObstacle(position, 3)
          || Math.hypot(stage.start.x - position.x, stage.start.y - position.y) < 6
          || (stage.fixedCharges || []).some(source => Math.hypot(source.x - position.x, source.y - position.y) < 7));
      }

      function placeDraggedCharge(charge, clientX, clientY) {
        if (running || ended || charges.length >= stage.budget) return false;
        const position = chargePositionFromClient(clientX, clientY);
        if (!chargePositionAllowed(position)) {
          setStatus('壁・障害物・粒子の開始位置から少し離して置いてください。');
          return false;
        }
        charges.push({ id: ++chargeSerial, q: charge, x: position.x, y: position.y });
        renderCharges();
        const matchedAssist = showDirectAssist && charge === assistSpot.q && Math.hypot(position.x - assistSpot.x, position.y - assistSpot.y) <= 6;
        setStatus(matchedAssist ? '正解位置へ置けました。配置OKです。緑の再生ボタンを押してください。' : `${charge > 0 ? '＋' : '−'}の点電荷を配置しました。`);
        return true;
      }

      board.addEventListener('click', event => {
        if (running || ended) return;
        if (suppressChargeClick) {
          suppressChargeClick = false;
          return;
        }
        const point = event.target.closest('[data-point-charge]');
        if (!point) return;
        charges = charges.filter(source => String(source.id) !== point.dataset.pointCharge);
        resetParticle();
        setStatus('点電荷を取り除きました。');
      });

      undoButton.addEventListener('click', () => {
        if (running || ended || !charges.length) return;
        charges.pop();
        resetParticle();
        setStatus('最後に置いた点電荷を一手戻しました。');
      });

      resetButton.addEventListener('click', () => {
        if (running || ended || !charges.length) return;
        charges = [];
        resetParticle();
        setStatus('点電荷を全て外しました。最初から配置できます。');
      });

      arena.addEventListener('pointerdown', event => {
        const placedPoint = event.target.closest('[data-point-charge]');
        if (placedPoint && !running && !ended) {
          const pointId = Number(placedPoint.dataset.pointCharge);
          const point = charges.find(source => source.id === pointId);
          if (!point) return;
          const startX = event.clientX;
          const startY = event.clientY;
          let moved = false;
          const movePlacedPoint = moveEvent => {
            if (Math.hypot(moveEvent.clientX - startX, moveEvent.clientY - startY) < 5 && !moved) return;
            moveEvent.preventDefault();
            moved = true;
            const position = chargePositionFromClient(moveEvent.clientX, moveEvent.clientY);
            if (!chargePositionAllowed(position)) return;
            point.x = position.x;
            point.y = position.y;
            renderCharges();
          };
          const dropPlacedPoint = () => {
            window.removeEventListener('pointermove', movePlacedPoint);
            window.removeEventListener('pointerup', dropPlacedPoint);
            window.removeEventListener('pointercancel', dropPlacedPoint);
            if (!moved) return;
            suppressChargeClick = true;
            window.setTimeout(() => { suppressChargeClick = false; }, 0);
            resetParticle();
            setStatus(`${point.q > 0 ? '＋' : '−'}の点電荷を移動しました。予測矢印も更新されています。`);
          };
          window.addEventListener('pointermove', movePlacedPoint, { passive: false });
          window.addEventListener('pointerup', dropPlacedPoint, { once: true });
          window.addEventListener('pointercancel', dropPlacedPoint, { once: true });
          return;
        }
        const source = event.target.closest('[data-drag-charge]');
        if (!source || running || ended || charges.length >= stage.budget) return;
        event.preventDefault();
        draggingCharge = Number(source.dataset.dragCharge);
        dragGhost = document.createElement('div');
        dragGhost.className = `drag-charge-ghost ${draggingCharge > 0 ? 'positive' : 'negative'}`;
        dragGhost.textContent = draggingCharge > 0 ? '＋' : '−';
        document.body.append(dragGhost);
        const moveGhost = moveEvent => {
          if (!dragGhost) return;
          moveEvent.preventDefault();
          dragGhost.style.left = `${moveEvent.clientX}px`;
          dragGhost.style.top = `${moveEvent.clientY}px`;
        };
        const dropGhost = upEvent => {
          window.removeEventListener('pointermove', moveGhost);
          window.removeEventListener('pointerup', dropGhost);
          window.removeEventListener('pointercancel', dropGhost);
          dragGhost?.remove();
          dragGhost = null;
          placeDraggedCharge(draggingCharge, upEvent.clientX, upEvent.clientY);
          draggingCharge = 0;
        };
        moveGhost(event);
        window.addEventListener('pointermove', moveGhost, { passive: false });
        window.addEventListener('pointerup', dropGhost, { once: true });
        window.addEventListener('pointercancel', dropGhost, { once: true });
      });
      launchButton.addEventListener('click', () => {
        if (running || launchButton.disabled) return;
        attempts += 1;
        resetParticle();
        running = true;
        launchButton.disabled = true;
        undoButton.disabled = true;
        resetButton.disabled = true;
        ballNode.classList.add('moving');
        addTrailDot(particle);
        setStatus('RUN　白い予測矢印が、この粒子に働く力の向きです。', 'running');
        simulationTimer = setInterval(simulationStep, 45);
      });

      restartGame = () => startReflex(stageIndex);
      renderCharges();
      if (stage.tutorial) startFieldTutorial();
      cleanupGame = () => {
        ended = true;
        running = false;
        if (simulationTimer) clearInterval(simulationTimer);
        if (goalAnimationTimer) clearTimeout(goalAnimationTimer);
        tutorialTimers.forEach(clearTimeout);
        dragGhost?.remove();
        dragGhost = null;
      };
    }

    function startMemory() {
      const game = GAMES.memory;
      const orb = {
        red: `${SPRITE}orb-red.png`,
        blue: `${SPRITE}orb-blue.png`,
        green: `${SPRITE}orb-green.png`,
        yellow: `${SPRITE}orb-yellow.png`
      };
      const decoyImages = [
        `${ASSET}item-candy.png`,
        `${ASSET}item-lollipop.png`,
        `${ASSET}item-blue-dumbbell.png`,
        `${ASSET}memory-pink.png`
      ];
      const stages = [
        { name: '基本', feature: '1列・右から左・一定速度', lanes: 1, length: 3, motions: ['rtl'], interval: 720, speed: [1050, 1050], decoyChance: 0 },
        { name: '速度変化', feature: '同じ1列で速さが変化', lanes: 1, length: 3, motions: ['rtl'], interval: 690, speed: [760, 1220], decoyChance: 0 },
        { name: '2列と縦移動', feature: '2列同時・上から下を追加', lanes: 2, length: 3, motions: ['rtl', 'ttb'], interval: 720, speed: [760, 1080], decoyChance: 0 },
        { name: '旋回とダミー', feature: 'その場で旋回・別画像を追加', lanes: 2, length: 4, motions: ['rtl', 'ttb', 'spin'], interval: 690, speed: [650, 1100], decoyChance: 0.24 },
        { name: '最終ミックス', feature: '3列・フェイント・速度変化', lanes: 3, length: 4, motions: ['rtl', 'ttb', 'spin', 'feint'], interval: 720, speed: [520, 1050], decoyChance: 0.38 }
      ];
      document.getElementById('playView').innerHTML = `
        <div class="play-layout">
          <section id="memoryArena" class="arena memory-stage">
            ${stageNav()}
            ${coachBadge(game)}
            <div class="light-rig">
              <span class="stage-light" style="--orb: url('${orb.red}')" data-light="red"></span>
              <span class="stage-light" style="--orb: url('${orb.blue}')" data-light="blue"></span>
              <span class="stage-light" style="--orb: url('${orb.green}')" data-light="green"></span>
              <span class="stage-light" style="--orb: url('${orb.yellow}')" data-light="yellow"></span>
            </div>
            <img class="memory-idol" src="${game.chibi}" alt="" />
            <div id="stream" class="stream"></div>
            <section id="memoryStageClear" class="memory-stage-clear" aria-live="polite" hidden>
              <small>STAGE CLEAR</small>
              <strong id="memoryStageClearTitle">STAGE 1 CLEAR</strong>
              <p id="memoryStageClearText"></p>
              <button id="memoryStageNextBtn" type="button">次のステージ</button>
            </section>
            <div class="memory-control-zone">
              <div id="memoryLaneTabs" class="memory-lane-tabs" aria-label="回答する列"></div>
              <div id="memoryAnswerRows" class="memory-answer-rows"></div>
            </div>
            ${renderHud(game.name, [
              { label: 'STAGE', id: 'memoryRound', value: '1/5' },
              { label: 'CLEAR', id: 'memoryScore', value: '0/3' },
              { label: '列×数', id: 'memoryLength', value: '1×3' },
              { label: '入力', id: 'memoryInput', value: '列1' }
            ], game.description, game.assets)}
          </section>
        </div>
      `;
      const colors = Object.keys(orb);
      const stream = document.getElementById('stream');
      const laneTabs = document.getElementById('memoryLaneTabs');
      const answerRows = document.getElementById('memoryAnswerRows');
      const arena = document.getElementById('memoryArena');
      const stageClearPanel = document.getElementById('memoryStageClear');
      const stageClearTitle = document.getElementById('memoryStageClearTitle');
      const stageClearText = document.getElementById('memoryStageClearText');
      const stageNextButton = document.getElementById('memoryStageNextBtn');
      const lights = Object.fromEntries([...document.querySelectorAll('[data-light]')].map(light => [light.dataset.light, light]));
      const localStagePreview = ['127.0.0.1', 'localhost'].includes(location.hostname)
        ? Number(new URLSearchParams(location.search).get('memoryStage') || 0)
        : 0;
      let stageIndex = Number.isInteger(localStagePreview) && localStagePreview >= 1 && localStagePreview <= stages.length
        ? localStagePreview - 1
        : 0;
      let stageCorrect = 0;
      let totalCorrect = 0;
      let misses = 0;
      let sequences = [];
      let inputs = [];
      let showing = false;
      let ended = false;
      let timers = [];

      function setStatus(text) {
        document.getElementById('gameStatus').textContent = text;
      }

      function renderInput() {
        const config = stages[stageIndex];
        answerRows.querySelectorAll('[data-lane-history]').forEach((history, lane) => {
          history.innerHTML = '';
          (inputs[lane] || []).forEach(color => {
            const dot = document.createElement('span');
            dot.className = 'history-dot';
            dot.dataset.color = color;
            dot.style.setProperty('--orb', `url('${orb[color]}')`);
            history.appendChild(dot);
          });
        });
        const completed = inputs.filter(laneInput => laneInput.length >= config.length).length;
        document.getElementById('memoryInput').textContent = `${completed}/${config.lanes}列`;
        [...laneTabs.querySelectorAll('[data-memory-lane]')].forEach((badge, lane) => {
          badge.classList.toggle('complete', (inputs[lane] || []).length >= config.length);
        });
      }

      function setHud() {
        const config = stages[Math.min(stageIndex, stages.length - 1)];
        document.getElementById('memoryRound').textContent = `${Math.min(stageIndex + 1, stages.length)}/${stages.length}`;
        document.getElementById('memoryScore').textContent = `${stageCorrect}/3`;
        document.getElementById('memoryLength').textContent = `${config.lanes}×${config.length}`;
        document.getElementById('memoryInput').textContent = `0/${config.lanes}列`;
        setGameProgress((((stageIndex * 3) + stageCorrect) / (stages.length * 3)) * 100);
      }

      function randomBetween([min, max]) {
        return Math.round(min + (Math.random() * (max - min)));
      }

      function renderLanes(config) {
        stream.dataset.lanes = String(config.lanes);
        stream.innerHTML = Array.from({ length: config.lanes }, (_, lane) => `
          <div class="memory-stream-lane" data-stream-lane="${lane}">
            <span class="memory-lane-label">列${lane + 1}</span>
          </div>
        `).join('');
        laneTabs.innerHTML = Array.from({ length: config.lanes }, (_, lane) => `
          <span data-memory-lane="${lane}">列${lane + 1}</span>
        `).join('');
        answerRows.innerHTML = Array.from({ length: config.lanes }, (_, lane) => `
          <div class="memory-answer-row" data-answer-lane="${lane}">
            <div class="memory-answer-row-head">
              <strong>列${lane + 1}</strong>
              <div class="sequence-history" data-lane-history="${lane}"></div>
            </div>
            <div class="color-pad-row">
              ${colors.map(color => `
                <button class="color-pad" type="button" style="--orb: url('${orb[color]}')" data-color="${color}" data-memory-lane="${lane}" aria-label="列${lane + 1} ${color}"></button>
              `).join('')}
            </div>
          </div>
        `).join('');
      }

      function spawnMovingItem(laneIndex, color, motion, duration, decoy = false) {
        const lane = stream.querySelector(`[data-stream-lane="${laneIndex}"]`);
        if (!lane) return;
        const shell = document.createElement('span');
        const laneWidth = Math.max(240, lane.clientWidth);
        const laneHeight = Math.max(80, lane.clientHeight);
        shell.className = `memory-orb-shell motion-${motion}${decoy ? ' is-decoy' : ''}`;
        shell.style.setProperty('--orb-duration', `${duration}ms`);
        shell.style.setProperty('--start-x', `${(laneWidth / 2) + 76}px`);
        shell.style.setProperty('--end-x', `${(-laneWidth / 2) - 76}px`);
        shell.style.setProperty('--start-y', `${(-laneHeight / 2) - 70}px`);
        shell.style.setProperty('--end-y', `${(laneHeight / 2) + 70}px`);
        shell.style.setProperty('--spin-x', `${Math.round((Math.random() - 0.5) * Math.min(180, laneWidth * 0.34))}px`);
        const image = document.createElement('img');
        image.src = decoy ? decoyImages[Math.floor(Math.random() * decoyImages.length)] : orb[color];
        image.alt = '';
        image.className = decoy ? 'memory-decoy-image' : 'memory-orb-image';
        shell.appendChild(image);
        lane.appendChild(shell);
        timers.push(setTimeout(() => shell.remove(), duration + 180));
      }

      function showSequence() {
        if (ended) return;
        timers.forEach(clearTimeout);
        timers = [];
        const config = stages[stageIndex];
        inputs = Array.from({ length: config.lanes }, () => []);
        sequences = Array.from({ length: config.lanes }, () => (
          Array.from({ length: config.length }, () => colors[Math.floor(Math.random() * colors.length)])
        ));
        renderLanes(config);
        renderInput();
        setHud();
        showing = true;
        arena.classList.remove('inputting');
        arena.classList.add('listening');
        setStatus(`STAGE ${stageIndex + 1}「${config.name}」：${config.feature}`);
        Array.from({ length: config.length }, (_, index) => {
          timers.push(setTimeout(() => {
            sequences.forEach((laneSequence, laneIndex) => {
              const color = laneSequence[index];
              const motion = config.motions[Math.floor(Math.random() * config.motions.length)];
              const duration = randomBetween(config.speed);
              lights[color]?.classList.add('lit');
              spawnMovingItem(laneIndex, color, motion, duration);
              if (Math.random() < config.decoyChance) {
                const decoyMotion = config.motions[Math.floor(Math.random() * config.motions.length)];
                timers.push(setTimeout(() => spawnMovingItem(
                  laneIndex,
                  color,
                  decoyMotion,
                  Math.max(480, randomBetween(config.speed) - 100),
                  true
                ), Math.round(config.interval * 0.24)));
              }
              timers.push(setTimeout(() => lights[color]?.classList.remove('lit'), Math.min(420, duration * 0.46)));
            });
          }, index * config.interval));
        });
        timers.push(setTimeout(() => {
          showing = false;
          arena.classList.remove('listening');
          arena.classList.add('inputting');
          setStatus(`${config.lanes}列へ入力。各列${config.length}色です。`);
          renderInput();
        }, config.length * config.interval + Math.max(...config.speed) + 220));
      }

      function judgeIfReady() {
        const config = stages[stageIndex];
        const allReady = inputs.every(laneInput => laneInput.length >= config.length);
        if (!allReady) return;
        const ok = sequences.every((sequence, lane) => (
          sequence.every((color, index) => color === inputs[lane][index])
        ));
        showing = true;
        if (ok) {
          totalCorrect += 1;
          stageCorrect += 1;
          saveScore('memory', totalCorrect);
          pulseArena(arena, 'combo-pulse');
          floatText(arena, 'OK', 50, 46, 'good');
          if (stageCorrect >= 3) {
            floatText(arena, 'STAGE CLEAR', 50, 34, 'good');
            setStatus(`STAGE ${stageIndex + 1} CLEAR。3回答えました。`);
            arena.classList.remove('listening', 'inputting');
            const nextStage = stages[stageIndex + 1];
            stageClearTitle.textContent = `STAGE ${stageIndex + 1} CLEAR`;
            stageClearText.textContent = nextStage
              ? `次は「${nextStage.name}」：${nextStage.feature}`
              : '全5ステージをクリアしました。';
            stageNextButton.textContent = nextStage ? '次のステージ' : '結果を見る';
            stageClearPanel.hidden = false;
            return;
          }
          setStatus(`正解。ステージクリアまであと${3 - stageCorrect}回。`);
        } else {
          misses += 1;
          pulseArena(arena, 'miss-shake', 260);
          floatText(arena, 'MISS', 50, 46, 'bad');
          setStatus(`不正解。もう一度同じステージに挑戦。MISS ${misses}/5`);
          if (misses >= 5) {
            timers.push(setTimeout(() => finishMemory('MISS'), 720));
            return;
          }
        }
        setHud();
        timers.push(setTimeout(showSequence, 1250));
      }

      function finishMemory(forceRank = '') {
        if (ended) return;
        ended = true;
        timers.forEach(clearTimeout);
        showing = true;
        const rank = forceRank || (misses === 0 ? 'PERFECT' : misses <= 2 ? 'GREAT' : 'GOOD');
        saveScore('memory', totalCorrect);
        const today = recordPlay('memory', totalCorrect, rank);
        showResult(arena, {
          gameKey: 'memory',
          rank,
          cleared: !forceRank && stageIndex >= stages.length,
          sprite: game.chibi,
          lines: [`STAGE ${Math.min(stageIndex + 1, stages.length)}/${stages.length}`, `正解 ${totalCorrect}/15`, `MISS ${misses}`, `BEST ${today.best}`]
        });
      }

      stageNextButton.addEventListener('click', () => {
        if (ended || stageCorrect < 3) return;
        stageClearPanel.hidden = true;
        stageIndex += 1;
        stageCorrect = 0;
        if (stageIndex >= stages.length) {
          finishMemory();
          return;
        }
        const nextStage = stages[stageIndex];
        setHud();
        floatText(arena, `STAGE ${stageIndex + 1}`, 50, 38, 'good');
        setStatus(`次は「${nextStage.name}」：${nextStage.feature}`);
        timers.push(setTimeout(showSequence, 850));
      });

      answerRows.addEventListener('pointerdown', event => {
        const pad = event.target.closest('.color-pad');
        if (!pad) return;
        event.preventDefault();
        if (ended || showing || !sequences.length) return;
        const config = stages[stageIndex];
        const lane = Number(pad.dataset.memoryLane);
        if (!Number.isInteger(lane) || lane < 0 || lane >= config.lanes) return;
        if ((inputs[lane] || []).length >= config.length) return;
        const color = pad.dataset.color;
        pad.classList.add('hit');
        lights[color]?.classList.add('lit');
        setTimeout(() => pad.classList.remove('hit'), 150);
        setTimeout(() => lights[color]?.classList.remove('lit'), 180);
        inputs[lane].push(color);
        renderInput();
        judgeIfReady();
      });

      setHud();
      showLessonStart(arena, `STAGE ${stageIndex + 1}/${stages.length}`, '3回答えるとCLEAR', showSequence, 1650);
      cleanupGame = () => {
        ended = true;
        timers.forEach(clearTimeout);
      };
    }

    document.addEventListener('click', event => {
      if (event.target.closest('[data-open-game-wardrobe]')) {
        openGameWardrobe();
        return;
      }
      if (event.target.closest('[data-close-game-wardrobe]') || event.target.id === 'gameWardrobe') {
        document.getElementById('gameWardrobe').hidden = true;
        return;
      }
      const wardrobeEntryIdol = event.target.closest('[data-wardrobe-entry-idol]')?.dataset.wardrobeEntryIdol;
      if (wardrobeEntryIdol) {
        gameWardrobeIdol = wardrobeEntryIdol;
        gameWardrobePreviewKind = null;
        gameWardrobeStep = 'detail';
        gameWardrobeSection = 'outfits';
        setGameWardrobeStatus('');
        renderGameWardrobe();
        return;
      }
      if (event.target.closest('[data-wardrobe-character-list]')) {
        gameWardrobeStep = 'select';
        setGameWardrobeStatus('');
        renderGameWardrobe();
        return;
      }
      if (event.target.closest('[data-wardrobe-title-list]')) {
        gameWardrobeStep = 'detail';
        gameWardrobeSection = 'titles';
        setGameWardrobeStatus('');
        renderGameWardrobe();
        return;
      }
      const wardrobeSection = event.target.closest('[data-wardrobe-section]')?.dataset.wardrobeSection;
      if (wardrobeSection) {
        gameWardrobeSection = wardrobeSection === 'titles' ? 'titles' : 'outfits';
        setGameWardrobeStatus('');
        renderGameWardrobe();
        return;
      }
      const titleId = event.target.closest('[data-title-action]')?.dataset.titleAction;
      if (titleId) {
        const unlocked = (gameWardrobeState.unlockedTitles || []).includes(titleId) || titleId === 'classroom';
        updateGameWardrobe(unlocked ? 'title_select' : 'title_purchase', titleId);
        return;
      }
      const wardrobeIdol = event.target.closest('[data-wardrobe-idol]')?.dataset.wardrobeIdol;
      if (wardrobeIdol) {
        gameWardrobeIdol = wardrobeIdol;
        gameWardrobePreviewKind = null;
        setGameWardrobeStatus('');
        renderGameWardrobe();
        return;
      }
      const previewOutfitKind = event.target.closest('[data-preview-outfit-kind]')?.dataset.previewOutfitKind;
      if (previewOutfitKind) {
        gameWardrobePreviewKind = previewOutfitKind;
        setGameWardrobeStatus(gameOutfitUnlocked(gameWardrobeIdol, previewOutfitKind) ? '' : '未解放衣装をプレビュー中です');
        renderGameWardrobe();
        return;
      }
      const displayMode = event.target.closest('[data-display-mode]')?.dataset.displayMode;
      if (displayMode) {
        updateGameWardrobe('outfit_display_mode', displayMode);
        return;
      }
      const favoriteOutfit = event.target.closest('[data-favorite-outfit]')?.dataset.favoriteOutfit;
      if (favoriteOutfit) {
        updateGameWardrobe('outfit_favorite_toggle', favoriteOutfit);
        return;
      }
      if (event.target.closest('#gameSelectIdolBtn')) {
        updateGameWardrobe('idol_select', gameWardrobeIdol);
        return;
      }
      const outfitKind = event.target.closest('[data-outfit-kind]')?.dataset.outfitKind;
      if (outfitKind) {
        const unlocked = gameOutfitUnlocked(gameWardrobeIdol, outfitKind);
        updateGameWardrobe(unlocked ? 'outfit_equip' : 'outfit_purchase', `${gameWardrobeIdol}:${outfitKind}`);
        return;
      }
      const topBack = event.target.closest('[data-top-back]');
      if (topBack && !document.getElementById('selectView').classList.contains('active')) {
        event.preventDefault();
        showSelect();
        return;
      }
      const select = event.target.closest('[data-select-game]');
      if (select) {
        selectedGame = select.dataset.selectGame;
        const game = GAMES[selectedGame];
        if (game?.href) {
          location.href = game.href;
          return;
        }
        showGameTitle(selectedGame);
        return;
      }
      const idea = event.target.closest('[data-select-idea]');
      if (idea) {
        showIdea(idea.dataset.selectIdea);
        return;
      }
      const action = event.target.closest('[data-action]')?.dataset.action;
      if (!action) return;
      if (action === 'start') startSelectedGame();
      if (action === 'howto') showHowto();
      if (action === 'select') showSelect();
      if (action === 'lobby') showGameTitle(selectedGame);
      if (action === 'restart') restartGame();
      if (action === 'runner-stage') {
        const stageButton = event.target.closest('[data-stage]');
        startRunner(Number(stageButton?.dataset.stage || 0), stageButton?.dataset.mode || 'formula');
      }
      if (action === 'runner-stage-select') startRunner();
      if (action === 'runner-retry') restartGame();
      if (action === 'jump-stage') startJump(Number(event.target.closest('[data-stage]')?.dataset.stage || 0));
      if (action === 'jump-stage-select') startJump();
      if (action === 'jump-retry') restartGame();
      if (action === 'electric-chapters') showElectricChapterSelect();
      if (action === 'electric-chapter-field') showFieldStageSelect();
      if (action === 'electric-chapter-atom') startAtomChapter();
      if (action === 'electric-chapter-molecule') showMoleculeStageSelect();
      if (action === 'electric-field-stages') showFieldStageSelect();
      if (action === 'electric-stage') startReflex(Number(event.target.closest('[data-stage]')?.dataset.stage || 0));
      if (action === 'molecule-stages') showMoleculeStageSelect();
      if (action === 'molecule-stage') startMoleculeChapter(Number(event.target.closest('[data-stage]')?.dataset.stage || 0));
    });
    updateGameCards();
