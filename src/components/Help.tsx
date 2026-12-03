export function Help({ onClose }: { onClose: () => void }) {
  return (
    <div id="help" className="overlay" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="card modal" role="dialog" aria-label="How to play">
        <button className="alt x" onClick={onClose} aria-label="Close">&times;</button>
        <h2>How to play</h2>
        <p>Fake Artist combines Scribble and Imposter.</p>
        <ol>
          <li>Vote on a category. Everyone gets the secret word except the <b>fake artist</b>.</li>
          <li>Take turns adding to one drawing. Show you know the word without giving it away.</li>
          <li>Vote for the fake.</li>
          <li>The fake wins by escaping (ties count) or by guessing the word if caught. Otherwise the artists win.</li>
        </ol>
      </div>
    </div>
  );
}
