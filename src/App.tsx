import { useEffect, useState } from 'react'

function App() {
  const [hasStarted, setHasStarted] = useState(false)

  useEffect(() => {
    if (hasStarted) {
      window.scrollTo({ top: 0 })
    }
  }, [hasStarted])

  if (hasStarted) {
    return (
      <main className="construction" aria-live="polite">
        <div>
          <p className="site-name">ミリしらソード</p>
          <h1>構築中</h1>
          <p>ゲーム本編は現在準備中です。</p>
        </div>
      </main>
    )
  }

  return (
    <main>
      <section className="hero" aria-labelledby="game-title">
        <div>
          <p className="hero__label">WEB謎解きゲーム</p>
          <h1 id="game-title">ミリしらソード</h1>
        </div>
        <p className="scroll-guide">SCROLL</p>
      </section>

      <section className="guide" aria-labelledby="guide-title">
        <h2 id="guide-title">はじめに</h2>
        <p className="guide__intro">
          謎解きゲーム
          <br />
          「ミリしらソード」へようこそ。
        </p>
        <p>
          画面に表示される情報をもとに、
          <br />
          物語に隠された謎を解き明かしてください。
        </p>

        <div className="how-to-play">
          <h3>遊び方</h3>
          <p>画面の指示に沿ってお進みください。</p>
          <p>必要に応じてメモをご用意ください。</p>
        </div>

        <p className="guide__ready">
          準備ができたら、下のボタンを押してください。
        </p>

        <button className="start-button" type="button" onClick={() => setHasStarted(true)}>
          ゲーム開始
        </button>
      </section>
    </main>
  )
}

export default App
