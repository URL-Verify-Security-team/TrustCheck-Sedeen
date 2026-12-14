import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { tips } from "../data/checklistItems";

function Home() {
  const navigate = useNavigate();
  const [link, setLink] = useState("");
  const [tipIndex, setTipIndex] = useState(0);

  function handleSubmit(e) {
    e.preventDefault();

    if (link.trim() === "") {
      navigate("/check");
    } else {
      navigate("/check?link=" + encodeURIComponent(link.trim()));
    }
  }

  function nextTip() {
    setTipIndex((tipIndex + 1) % tips.length);
  }

  return (
    <div>
      {/* hero */}
      <section className="hero">
        <div className="hero-text">
          <h1>Smells fishy? Check it before you tap it.</h1>
          <p className="hero-sub">
            Paste a link, a message or a seller page. TrustCheck tells you how risky it is,
            and explains why in simple words.
          </p>

          <form className="hero-form" onSubmit={handleSubmit}>
            <input
              type="text"
              value={link}
              onChange={(e) => setLink(e.target.value)}
              placeholder="Paste a link here"
            />
            <button className="btn btn-pink" type="submit">Check it</button>
          </form>
        </div>

        {/* a fake example card, only for decoration */}
        <div className="demo-card">
          <p className="demo-link">http://paypal-secure-login.xyz/verify</p>
          <div className="meter">
            <span className="block filled"></span>
            <span className="block filled"></span>
            <span className="block filled"></span>
            <span className="block filled"></span>
            <span className="block filled"></span>
            <span className="block filled"></span>
            <span className="block filled"></span>
            <span className="block filled"></span>
            <span className="block filled"></span>
            <span className="block"></span>
          </div>
          <p className="demo-reason">The name paypal is in the link, but this is not paypal.com</p>
          <div className="stamp demo-stamp">Scam alert</div>
        </div>
      </section>

      {/* how it works */}
      <section className="section">
        <h2>How it works</h2>
        <div className="steps">
          <div className="step-card">
            <span className="step-number">1</span>
            <h3>Paste it</h3>
            <p>Copy the link or the message that looks strange.</p>
          </div>
          <div className="step-card">
            <span className="step-number">2</span>
            <h3>We look for red flags</h3>
            <p>The domain, the words, the price, the seller and more.</p>
          </div>
          <div className="step-card">
            <span className="step-number">3</span>
            <h3>You get the reasons</h3>
            <p>Not only "scam". We explain why, so next time you can spot it alone.</p>
          </div>
        </div>
      </section>

      {/* shortcuts */}
      <section className="section">
        <h2>Pick your tool</h2>
        <div className="shortcut-grid">
          <Link to="/check" className="shortcut sun">
            <h3>Check something</h3>
            <p>Links, messages, products and screenshots.</p>
          </Link>
          <Link to="/verify" className="shortcut mint">
            <h3>Verify a claim</h3>
            <p>Is that news or health tip really true?</p>
          </Link>
          <Link to="/quiz" className="shortcut pink">
            <h3>Play the quiz</h3>
            <p>8 real looking messages. Can you spot the scams?</p>
          </Link>
          <Link to="/learn" className="shortcut violet">
            <h3>Learn the tricks</h3>
            <p>The 6 most common scams and what to do.</p>
          </Link>
        </div>
      </section>

      {/* random tip */}
      <section className="section">
        <div className="tip-box">
          <p className="tip-title">Tip of the moment</p>
          <p className="tip-text">{tips[tipIndex]}</p>
          <button className="btn btn-light" onClick={nextTip}>Another tip</button>
        </div>
      </section>
    </div>
  );
}

export default Home;
