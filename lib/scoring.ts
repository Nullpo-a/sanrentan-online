export type Ranking = [string, string, string];

export function calculateScore(correct: Ranking, predicted: Ranking) {
  const exact = predicted.map((item, index) => item === correct[index]);
  const matched = predicted.filter(item => correct.includes(item)).length;

  if (exact.every(Boolean)) return { role: "サンレンタン", points: 6 };
  if (matched === 3) return { role: "サンレンプク", points: 4 };
  if (exact[0] && exact[1]) return { role: "ニレンタン", points: 3 };
  if (matched === 2) return { role: "プクプク", points: 2 };
  if (exact[0]) return { role: "タン", points: 1 };
  return { role: "ハズレ", points: 0 };
}
