(function () {
  'use strict';

  const A = '../assets/minigames/jump/';
  const hurdle = `${A}jump-obstacle-hurdle.png`;
  const roller = `${A}jump-obstacle-roller.png`;
  const blocks = `${A}jump-obstacle-blocks.png`;
  const cone = `${A}jump-obstacle-cone.png`;

  // 配置を直すときは items の x（スタートからの距離）を変更します。
  // platform: y=高さ、w=横幅、h=厚さ / pit: w=穴の幅
  // obstacle: y=設置面の高さ、w=画像幅、clear=越えるのに必要なジャンプ高度
  window.JUMP_RHYTHM_STAGES = [
    {
      name: '床と穴のきほん', theme: '基本：床と広い穴', level: 1, speed: 0.28, length: 4800,
      copy: '床を走り、広い穴だけを確実に越える基本ステージ。',
      items: [
        { type: 'obstacle', x: 620, y: 0, w: 88, src: hurdle, clear: 44 },
        { type: 'platform', x: 1120, y: 72, w: 340, h: 48, color: 'gold' },
        { type: 'pit', x: 1720, w: 190 },
        { type: 'platform', x: 1870, y: 82, w: 330, h: 50, color: 'blue' },
        { type: 'obstacle', x: 2580, y: 0, w: 86, src: cone, clear: 48 },
        { type: 'platform', x: 3190, y: 94, w: 320, h: 50, color: 'gold' },
        { type: 'pit', x: 3830, w: 210 },
        { type: 'obstacle', x: 4320, y: 0, w: 92, src: hurdle, clear: 48 }
      ]
    },
    {
      name: '二段リズム', theme: '交互：二段の足場', level: 2, speed: 0.30, length: 5200,
      copy: '低い足場と高い足場を交互に着地するステージ。',
      items: [
        { type: 'platform', x: 520, y: 78, w: 300, h: 48, color: 'blue' },
        { type: 'pit', x: 1060, w: 210 },
        { type: 'platform', x: 1200, y: 118, w: 280, h: 50, color: 'pink' },
        { type: 'obstacle', x: 1540, y: 118, w: 88, src: hurdle, clear: 54 },
        { type: 'platform', x: 2050, y: 74, w: 330, h: 48, color: 'gold' },
        { type: 'pit', x: 2640, w: 230 },
        { type: 'obstacle', x: 3180, y: 0, w: 96, src: roller, clear: 62 },
        { type: 'platform', x: 3680, y: 126, w: 290, h: 52, color: 'blue' },
        { type: 'pit', x: 4250, w: 220 },
        { type: 'obstacle', x: 4760, y: 0, w: 92, src: cone, clear: 52 }
      ]
    },
    {
      name: '足場わたり', theme: '着地：足場を渡る', level: 3, speed: 0.32, length: 5600,
      copy: '高さの違う足場へ着地し続ける、着地集中ステージ。',
      items: [
        { type: 'pit', x: 480, w: 220 },
        { type: 'platform', x: 620, y: 92, w: 280, h: 50, color: 'gold' },
        { type: 'platform', x: 1080, y: 148, w: 250, h: 52, color: 'pink' },
        { type: 'obstacle', x: 1390, y: 148, w: 90, src: roller, clear: 58 },
        { type: 'platform', x: 1840, y: 88, w: 300, h: 50, color: 'blue' },
        { type: 'pit', x: 2370, w: 250 },
        { type: 'platform', x: 2540, y: 158, w: 250, h: 52, color: 'pink' },
        { type: 'obstacle', x: 3160, y: 0, w: 104, src: blocks, clear: 86 },
        { type: 'platform', x: 3680, y: 106, w: 280, h: 50, color: 'gold' },
        { type: 'pit', x: 4210, w: 250 },
        { type: 'platform', x: 4400, y: 168, w: 240, h: 52, color: 'blue' },
        { type: 'obstacle', x: 5050, y: 0, w: 94, src: hurdle, clear: 58 }
      ]
    },
    {
      name: '三連ハードル', theme: '連続：三つの障害', level: 4, speed: 0.34, length: 6000,
      copy: '三つの障害を連続ジャンプで抜けるリズムステージ。',
      items: [
        { type: 'obstacle', x: 520, y: 0, w: 90, src: hurdle, clear: 48 },
        { type: 'obstacle', x: 940, y: 0, w: 96, src: roller, clear: 62 },
        { type: 'obstacle', x: 1390, y: 0, w: 100, src: blocks, clear: 88 },
        { type: 'platform', x: 1900, y: 116, w: 290, h: 50, color: 'gold' },
        { type: 'pit', x: 2420, w: 260 },
        { type: 'platform', x: 2590, y: 176, w: 230, h: 52, color: 'pink' },
        { type: 'obstacle', x: 2880, y: 176, w: 90, src: cone, clear: 52 },
        { type: 'platform', x: 3370, y: 96, w: 270, h: 50, color: 'blue' },
        { type: 'pit', x: 3900, w: 270 },
        { type: 'obstacle', x: 4470, y: 0, w: 102, src: roller, clear: 70 },
        { type: 'obstacle', x: 4930, y: 0, w: 96, src: hurdle, clear: 56 },
        { type: 'platform', x: 5360, y: 132, w: 280, h: 52, color: 'gold' }
      ]
    },
    {
      name: '高低差コース', theme: '高さ：短押しと長押し', level: 5, speed: 0.36, length: 6400,
      copy: '短押しと長押しだけに集中して高低差を攻略するステージ。',
      items: [
        { type: 'platform', x: 430, y: 76, w: 280, h: 48, color: 'blue' },
        { type: 'platform', x: 880, y: 154, w: 250, h: 52, color: 'pink' },
        { type: 'platform', x: 1310, y: 220, w: 220, h: 52, color: 'gold' },
        { type: 'obstacle', x: 1580, y: 220, w: 92, src: hurdle, clear: 60 },
        { type: 'pit', x: 2090, w: 280 },
        { type: 'platform', x: 2250, y: 132, w: 260, h: 50, color: 'blue' },
        { type: 'obstacle', x: 2930, y: 0, w: 108, src: blocks, clear: 96 },
        { type: 'platform', x: 3470, y: 202, w: 225, h: 52, color: 'pink' },
        { type: 'pit', x: 3950, w: 290 },
        { type: 'platform', x: 4140, y: 118, w: 260, h: 50, color: 'gold' },
        { type: 'obstacle', x: 4700, y: 118, w: 96, src: roller, clear: 68 },
        { type: 'platform', x: 5260, y: 226, w: 220, h: 52, color: 'blue' },
        { type: 'pit', x: 5740, w: 280 },
        { type: 'obstacle', x: 6120, y: 0, w: 92, src: cone, clear: 54 }
      ]
    },
    {
      name: 'リズムチェンジ', theme: '間隔：緩急リズム', level: 6, speed: 0.38, length: 6800,
      copy: '広い間隔と狭い間隔の切り替えを読むステージ。',
      items: [
        { type: 'obstacle', x: 460, y: 0, w: 94, src: roller, clear: 68 },
        { type: 'obstacle', x: 790, y: 0, w: 90, src: hurdle, clear: 52 },
        { type: 'pit', x: 1370, w: 270 },
        { type: 'platform', x: 1540, y: 162, w: 245, h: 52, color: 'pink' },
        { type: 'platform', x: 2050, y: 94, w: 280, h: 50, color: 'blue' },
        { type: 'obstacle', x: 2380, y: 94, w: 98, src: blocks, clear: 88 },
        { type: 'pit', x: 2920, w: 300 },
        { type: 'platform', x: 3120, y: 210, w: 220, h: 52, color: 'gold' },
        { type: 'obstacle', x: 3410, y: 210, w: 90, src: cone, clear: 54 },
        { type: 'platform', x: 3870, y: 126, w: 250, h: 50, color: 'blue' },
        { type: 'pit', x: 4460, w: 310 },
        { type: 'obstacle', x: 5020, y: 0, w: 106, src: roller, clear: 76 },
        { type: 'obstacle', x: 5400, y: 0, w: 100, src: blocks, clear: 96 },
        { type: 'platform', x: 5900, y: 188, w: 230, h: 52, color: 'pink' },
        { type: 'pit', x: 6370, w: 270 }
      ]
    },
    {
      name: '空中回廊', theme: '空中：床より足場', level: 7, speed: 0.40, length: 7200,
      copy: '床より空中足場が中心。着地点選びに集中するステージ。',
      items: [
        { type: 'pit', x: 380, w: 300 },
        { type: 'platform', x: 540, y: 112, w: 250, h: 50, color: 'gold' },
        { type: 'platform', x: 960, y: 186, w: 220, h: 52, color: 'pink' },
        { type: 'platform', x: 1360, y: 118, w: 230, h: 50, color: 'blue' },
        { type: 'obstacle', x: 1640, y: 118, w: 92, src: hurdle, clear: 60 },
        { type: 'pit', x: 2070, w: 330 },
        { type: 'platform', x: 2280, y: 224, w: 205, h: 52, color: 'pink' },
        { type: 'platform', x: 2670, y: 144, w: 225, h: 50, color: 'gold' },
        { type: 'obstacle', x: 2960, y: 144, w: 96, src: roller, clear: 72 },
        { type: 'pit', x: 3380, w: 330 },
        { type: 'platform', x: 3580, y: 206, w: 210, h: 52, color: 'blue' },
        { type: 'platform', x: 3970, y: 126, w: 230, h: 50, color: 'gold' },
        { type: 'obstacle', x: 4260, y: 126, w: 100, src: blocks, clear: 92 },
        { type: 'pit', x: 4700, w: 340 },
        { type: 'platform', x: 4910, y: 230, w: 200, h: 52, color: 'pink' },
        { type: 'platform', x: 5300, y: 154, w: 220, h: 50, color: 'blue' },
        { type: 'pit', x: 5780, w: 320 },
        { type: 'obstacle', x: 6260, y: 0, w: 108, src: roller, clear: 78 },
        { type: 'platform', x: 6680, y: 176, w: 230, h: 52, color: 'gold' }
      ]
    },
    {
      name: 'ノンストップ', theme: '速度：止まらず判断', level: 8, speed: 0.42, length: 7600,
      copy: '高速のまま止まらず次を判断するスピードステージ。',
      items: [
        { type: 'obstacle', x: 420, y: 0, w: 90, src: cone, clear: 50 },
        { type: 'obstacle', x: 730, y: 0, w: 96, src: hurdle, clear: 58 },
        { type: 'pit', x: 1110, w: 260 },
        { type: 'platform', x: 1260, y: 142, w: 230, h: 50, color: 'blue' },
        { type: 'obstacle', x: 1540, y: 142, w: 96, src: roller, clear: 72 },
        { type: 'platform', x: 1910, y: 210, w: 205, h: 52, color: 'pink' },
        { type: 'pit', x: 2390, w: 300 },
        { type: 'obstacle', x: 2870, y: 0, w: 104, src: blocks, clear: 98 },
        { type: 'obstacle', x: 3260, y: 0, w: 94, src: hurdle, clear: 60 },
        { type: 'platform', x: 3650, y: 166, w: 220, h: 52, color: 'gold' },
        { type: 'pit', x: 4100, w: 310 },
        { type: 'platform', x: 4280, y: 226, w: 195, h: 52, color: 'pink' },
        { type: 'obstacle', x: 4540, y: 226, w: 90, src: cone, clear: 56 },
        { type: 'platform', x: 4930, y: 132, w: 225, h: 50, color: 'blue' },
        { type: 'pit', x: 5400, w: 320 },
        { type: 'obstacle', x: 5860, y: 0, w: 108, src: roller, clear: 82 },
        { type: 'obstacle', x: 6210, y: 0, w: 102, src: blocks, clear: 100 },
        { type: 'platform', x: 6620, y: 198, w: 210, h: 52, color: 'gold' },
        { type: 'pit', x: 7060, w: 300 }
      ]
    },
    {
      name: '精密ジャンプ', theme: '精密：狭い着地点', level: 9, speed: 0.44, length: 8000,
      copy: '狭い足場への正確な着地だけを求める精密ステージ。',
      items: [
        { type: 'pit', x: 360, w: 320 },
        { type: 'platform', x: 550, y: 138, w: 205, h: 50, color: 'gold' },
        { type: 'platform', x: 920, y: 218, w: 180, h: 52, color: 'pink' },
        { type: 'obstacle', x: 1140, y: 218, w: 88, src: cone, clear: 56 },
        { type: 'platform', x: 1480, y: 126, w: 195, h: 50, color: 'blue' },
        { type: 'pit', x: 1880, w: 350 },
        { type: 'platform', x: 2090, y: 238, w: 175, h: 52, color: 'pink' },
        { type: 'obstacle', x: 2310, y: 238, w: 90, src: hurdle, clear: 64 },
        { type: 'platform', x: 2650, y: 148, w: 190, h: 50, color: 'gold' },
        { type: 'pit', x: 3050, w: 360 },
        { type: 'obstacle', x: 3540, y: 0, w: 110, src: blocks, clear: 104 },
        { type: 'platform', x: 3960, y: 226, w: 180, h: 52, color: 'blue' },
        { type: 'platform', x: 4300, y: 142, w: 190, h: 50, color: 'gold' },
        { type: 'pit', x: 4710, w: 360 },
        { type: 'platform', x: 4920, y: 244, w: 170, h: 52, color: 'pink' },
        { type: 'obstacle', x: 5140, y: 244, w: 94, src: roller, clear: 78 },
        { type: 'platform', x: 5480, y: 148, w: 190, h: 50, color: 'blue' },
        { type: 'pit', x: 5900, w: 350 },
        { type: 'obstacle', x: 6400, y: 0, w: 108, src: blocks, clear: 106 },
        { type: 'platform', x: 6820, y: 232, w: 180, h: 52, color: 'gold' },
        { type: 'pit', x: 7230, w: 340 },
        { type: 'obstacle', x: 7700, y: 0, w: 100, src: roller, clear: 82 }
      ]
    },
    {
      name: 'ファイナルライブ', theme: '総合：全ギミック', level: 10, speed: 0.46, length: 8600,
      copy: '全テーマを順番に復習する最終総合ステージ。',
      items: [
        { type: 'obstacle', x: 380, y: 0, w: 96, src: hurdle, clear: 58 },
        { type: 'obstacle', x: 700, y: 0, w: 106, src: blocks, clear: 100 },
        { type: 'pit', x: 1080, w: 310 },
        { type: 'platform', x: 1260, y: 168, w: 215, h: 52, color: 'pink' },
        { type: 'obstacle', x: 1520, y: 168, w: 94, src: roller, clear: 76 },
        { type: 'platform', x: 1880, y: 236, w: 185, h: 52, color: 'gold' },
        { type: 'pit', x: 2290, w: 350 },
        { type: 'platform', x: 2500, y: 136, w: 205, h: 50, color: 'blue' },
        { type: 'obstacle', x: 2750, y: 136, w: 90, src: cone, clear: 58 },
        { type: 'obstacle', x: 3120, y: 0, w: 108, src: blocks, clear: 106 },
        { type: 'pit', x: 3520, w: 370 },
        { type: 'platform', x: 3740, y: 248, w: 175, h: 52, color: 'pink' },
        { type: 'platform', x: 4080, y: 158, w: 190, h: 50, color: 'gold' },
        { type: 'obstacle', x: 4320, y: 158, w: 96, src: hurdle, clear: 66 },
        { type: 'pit', x: 4680, w: 360 },
        { type: 'obstacle', x: 5170, y: 0, w: 112, src: roller, clear: 86 },
        { type: 'obstacle', x: 5500, y: 0, w: 108, src: blocks, clear: 108 },
        { type: 'platform', x: 5900, y: 224, w: 185, h: 52, color: 'blue' },
        { type: 'pit', x: 6320, w: 380 },
        { type: 'platform', x: 6540, y: 146, w: 190, h: 50, color: 'gold' },
        { type: 'obstacle', x: 6780, y: 146, w: 94, src: roller, clear: 82 },
        { type: 'platform', x: 7140, y: 244, w: 175, h: 52, color: 'pink' },
        { type: 'pit', x: 7540, w: 370 },
        { type: 'obstacle', x: 8030, y: 0, w: 112, src: blocks, clear: 110 },
        { type: 'obstacle', x: 8330, y: 0, w: 98, src: hurdle, clear: 64 }
      ]
    }
  ];

  // 穴の直前には必ず床上の助走を240px以上残す。
  window.JUMP_RHYTHM_STAGES.forEach(stage => {
    let previousEnd = 0;
    stage.items.forEach(item => {
      if (item.type === 'pit' && item.x - previousEnd < 240) item.x = previousEnd + 240;
      previousEnd = item.x + (item.w || 0);
    });
  });
})();
