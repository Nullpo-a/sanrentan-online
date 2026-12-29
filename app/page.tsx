 "use client";

import { useMemo, useState } from "react";
import { supabase } from "@/lib/supabase";
import { getRandomTopic, topics } from "@/lib/topics";
import { calculateScore, type Ranking } from "@/lib/scoring";

type Player = { id: string; name: string; score: number };

export default function Home() {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [category, setCategory] = useState("ランダム");
  const [roomCode, setRoomCode] = useState("");
  const [players, setPlayers] = useState<Player[]>([]);
  const [topic, setTopic] = useState(getRandomTopic("ランダム"));
  const [ranking, setRanking] = useState<string[]>([]);
  const [result, setResult] = useState("");
  const [notice, setNotice] = useState("まずはニックネームを入力してください。");
  const [mode, setMode] = useState<"home" | "room" | "game">("home");

  const ready = useMemo(() => name.trim().length > 0 && password.length >= 4, [name, password]);

  function createDemoRoom() {
    if (!ready) return setNotice("ニックネームと4文字以上の合言葉を入力してください。");
    const code = Math.random().toString(36).slice(2, 7).toUpperCase();
    setRoomCode(code);
    setPlayers([{ id: "me", name: name.trim(), score: 0 }]);
    setMode("room");
    setNotice("デモルームを作成しました。オンライン共有にはSupabase設定が必要です。");
  }

  function joinDemoRoom() {
    if (!ready || roomCode.trim().length < 4) return setNotice("ニックネーム・合言葉・ルームコードを確認してください。");
    setPlayers([{ id: "me", name: name.trim(), score: 0 }]);
    setMode("room");
    setNotice("デモ参加しました。オンライン共有にはSupabase設定が必要です。");
  }

  function startGame() {
    const next = getRandomTopic(category);
    setTopic(next);
    setRanking([]);
    setResult("");
    setMode("game");
  }

  function toggleChoice(choice: string) {
    setRanking(current => current.includes(choice)
      ? current.filter(x => x !== choice)
      : current.length < 3 ? [...current, choice] : current);
  }

  function demoScore() {
    if (ranking.length !== 3) return setNotice("1位から3位まで選んでください。");
    const demoCorrect = [topic.choices[0], topic.choices[1], topic.choices[2]] as Ranking;
    const predicted = ranking as Ranking;
    const scored = calculateScore(demoCorrect, predicted);
    setResult(`${scored.role}：${scored.points}点（デモ採点。出題者の正解は仮設定です）`);
    setNotice("採点サンプルを表示しました。");
  }

  async function checkConnection() {
    if (!supabase) {
      setNotice("Supabase未設定です。READMEの設定手順を確認してください。");
      return;
    }
    const { error } = await supabase.from("rooms").select("id").limit(1);
    setNotice(error ? `接続確認：${error.message}` : "Supabaseに接続できました。");
  }

  return (
    <main className="wrap">
      <header className="header">
        <div className="mark">3</div>
        <div><h1>サンレンタン <span>ONLINE</span></h1><p>友達と順位を予想して遊ぼう</p></div>
      </header>

      <section className="panel">
        <div className="notice">{notice}</div>
        {mode === "home" && <>
          <h2>ゲームに参加しよう</h2>
          <label>ニックネーム</label>
          <input value={name} onChange={e => setName(e.target.value)} placeholder="例：たろう" maxLength={12}/>
          <label>合言葉（4文字以上）</label>
          <input value={password} onChange={e => setPassword(e.target.value)} placeholder="ルームの合言葉" type="password"/>
          <label>ジャンル</label>
          <select value={category} onChange={e => setCategory(e.target.value)}>
            <option>ランダム</option>
            {topics.map(t => <option key={t.category}>{t.category}</option>)}
          </select>
          <button onClick={createDemoRoom}>ルームを作成（デモ）</button>
          <div className="or">または</div>
          <label>参加するルームコード</label>
          <input value={roomCode} onChange={e => setRoomCode(e.target.value.toUpperCase())} placeholder="例：A7K2P"/>
          <button className="secondary" onClick={joinDemoRoom}>ルームに参加（デモ）</button>
          <button className="textButton" onClick={checkConnection}>Supabase接続を確認</button>
        </>}

        {mode === "room" && <>
          <h2>待機ルーム</h2>
          <div className="roomcode">{roomCode}</div>
          <p className="muted">このコードと合言葉を友達に共有してください。</p>
          <div className="playerlist"><b>参加プレイヤー</b>{players.map(p => <div className="player" key={p.id}>👤 {p.name} {p.id === "me" && "(あなた)"}</div>)}</div>
          <button onClick={startGame}>ゲーム開始（デモ）</button>
          <button className="secondary" onClick={() => setMode("home")}>戻る</button>
        </>}

        {mode === "game" && <>
          <div className="tag">{topic.category}</div>
          <h2>{topic.question}</h2>
          <p className="muted">1位から3位の順番に選んでください。</p>
          <div className="rankbox">{[0,1,2].map(i => <div key={i}><b>{i+1}位</b><span>{ranking[i] ?? "未選択"}</span></div>)}</div>
          <div className="choices">{topic.choices.map(c => <button key={c} className={ranking.includes(c) ? "choice selected" : "choice"} onClick={() => toggleChoice(c)}>{ranking.includes(c) ? `${ranking.indexOf(c)+1}位 · ` : ""}{c}</button>)}</div>
          <button onClick={demoScore}>採点サンプルを見る</button>
          {result && <div className="result">{result}</div>}
          <button className="secondary" onClick={startGame}>別のお題にする</button>
          <button className="textButton" onClick={() => setMode("room")}>ルームに戻る</button>
        </>}
      </section>
      <footer>※現在は画面・操作確認用のデモ版です。複数端末でのオンライン対戦は、Supabase接続設定後に有効化します。</footer>
    </main>
  );
}
