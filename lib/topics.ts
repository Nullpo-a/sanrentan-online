export type Topic = { category: string; question: string; choices: string[] };

export const topics: Topic[] = [
  { category: "食べ物", question: "好きな人が多そうな日本の食べ物は？", choices: ["寿司", "ラーメン", "カレー", "焼肉", "唐揚げ", "うどん", "お好み焼き"] },
  { category: "旅行", question: "旅行先で楽しみにしていることは？", choices: ["ご当地グルメ", "絶景を見る", "温泉", "買い物", "歴史・文化", "テーマパーク", "ホテルでのんびり"] },
  { category: "日常", question: "休日にしたいことは？", choices: ["旅行", "映画鑑賞", "ゲーム", "読書", "スポーツ", "料理", "昼寝"] },
  { category: "趣味", question: "始めやすい趣味といえば？", choices: ["散歩", "写真", "筋トレ", "料理", "楽器", "ガーデニング", "絵を描く"] },
  { category: "恋愛", question: "デートで大切だと思うことは？", choices: ["会話", "食事", "景色", "相手への気遣い", "一緒に体験すること", "サプライズ", "自然体でいられること"] },
  { category: "仕事", question: "働くうえで大切にしたいことは？", choices: ["給与", "人間関係", "やりがい", "休みの多さ", "成長できること", "勤務地", "働く時間の自由さ"] },
  { category: "価値観", question: "もらって嬉しいプレゼントは？", choices: ["手紙", "旅行", "食べ物", "実用品", "花", "体験ギフト", "趣味のもの"] },
  { category: "おもしろ", question: "一日だけなれるなら嬉しい能力は？", choices: ["空を飛ぶ", "瞬間移動", "透明になる", "動物と話す", "時間を止める", "未来を知る", "どんな言語も話せる"] }
];

export function getRandomTopic(category: string): Topic {
  const pool = category === "ランダム" ? topics : topics.filter(t => t.category === category);
  return pool[Math.floor(Math.random() * pool.length)] ?? topics[0];
}
