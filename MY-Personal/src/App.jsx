import { useEffect, useState } from 'react'
import './App.css'

const translations = {
  en: {
    wordmark: 'Love, always',
    navLabel: 'Main navigation',
    languageLabel: 'Choose language',
    home: 'Home',
    story: 'My heart',
    questionNav: 'The question',
    cardLabel: 'A question for you',
    cardDate: 'With love',
    localTime: 'Your local time',
    dear: 'To the one who makes ordinary days feel like magic',
    titleStart: 'I have a',
    titleEnd: 'little question...',
    storyText:
      'Of all the stories in the world, the one I want most is the one I get to write with you.',
    question: 'Will you be mine?',
    yesButton: 'Yes, with all my heart',
    noButton: 'No, thank you',
    yesTitle: 'That is the answer I was hoping for!',
    yesMessage: 'You just made my whole world a little brighter.',
    noTitle: 'Thank you for being honest.',
    noMessages: [
      'No pressure; I just wanted you to know how special you are.',
      'That is okay. I am still glad I got to ask.',
      'Thank you for being honest. You are still wonderful.',
    ],
    askAgain: 'Back to my question',
    forever: 'Whatever your answer, you are wonderful',
    sideLeft: <>Some feelings<br />are too lovely<br />to keep secret.</>,
    sideRight: <>You and me<br />sounds like<br />a lovely story.</>,
    footerStart: 'Made with a whole lot of love',
    footerEnd: 'And a little courage',
    introTitle: 'A little love is on its way',
    introMessage: 'A heartwarming note is being prepared just for you.',
    introHeaderNote: 'A LITTLE MOMENT, JUST FOR YOU',
    introWait: 'Your love note opens in',
    seconds: 'seconds',
    introOrbitLove: 'I Love You',
    introOrbitForever: 'Forever & Always',
    introOrbitOnly: 'Only You',
    introOrbitWish: 'My Favorite Person',
    dedicationButton: 'Dedicated',
    dedicationLabel: 'A little note, dedicated to you',
    dedicationTitle: 'My heart, dedicated to you',
    dedicationText:
      'You are my favorite hello, my safest place, my sweetest dream, and the love I choose, today and every tomorrow.',
    dedicationCount: '20 words, all for you',
    dedicationBack: 'Back to our love note',
    proposalScene: 'A boy kneels and offers a ring to his beloved',
    imageCaption: 'One little moment, forever in my heart',
  },
  kn: {
    wordmark: 'ಪ್ರೀತಿಯಿಂದ',
    navLabel: 'ಮುಖ್ಯ ಸಂಚಾರ',
    languageLabel: 'ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ',
    home: 'ಮುಖಪುಟ',
    story: 'ನನ್ನ ಮನದ ಮಾತು',
    questionNav: 'ಪ್ರಶ್ನೆ',
    cardLabel: 'ನಿನಗೊಂದು ಪ್ರಶ್ನೆ',
    cardDate: 'ಪ್ರೀತಿಯಿಂದ',
    localTime: 'ನಿಮ್ಮ ಸ್ಥಳೀಯ ಸಮಯ',
    dear: 'ನನ್ನ ಸಾಮಾನ್ಯ ದಿನಗಳನ್ನೂ ಸುಂದರವಾಗಿಸುವ ಪ್ರೀತಿಯೇ',
    titleStart: 'ನಿನಗೊಂದು',
    titleEnd: 'ಚಿಕ್ಕ ಪ್ರಶ್ನೆ...',
    storyText:
      'ಜಗತ್ತಿನ ಎಲ್ಲಾ ಕಥೆಗಳಲ್ಲಿ, ನಿನ್ನ ಜೊತೆ ಸೇರಿ ಬರೆಯುವ ಕಥೆಯೇ ನನಗೆ ತುಂಬಾ ಇಷ್ಟ.',
    question: 'ನನ್ನ ಪ್ರೀತಿಯಾಗುತ್ತೀಯಾ?',
    yesButton: 'ಹೌದು, ಮನಸಾರೆ',
    noButton: 'ಬೇಡ, ಧನ್ಯವಾದ',
    yesTitle: 'ಇದೇ ನನ್ನ ಕನಸಿನ ಉತ್ತರ!',
    yesMessage: 'ನಿನ್ನಿಂದ ನನ್ನ ಜಗತ್ತು ಇನ್ನೂ ಸುಂದರವಾಗಿದೆ.',
    noTitle: 'ಪ್ರಾಮಾಣಿಕವಾಗಿ ಹೇಳಿದ್ದಕ್ಕೆ ಧನ್ಯವಾದ.',
    noMessages: [
      'ಯಾವ ಒತ್ತಡವೂ ಇಲ್ಲ; ನೀನು ನನಗೆ ಎಷ್ಟು ವಿಶೇಷ ಎಂದು ಹೇಳಬೇಕೆನಿಸಿತು.',
      'ಪರವಾಗಿಲ್ಲ. ಕೇಳಿದ್ದಕ್ಕೇ ನನಗೆ ಸಂತೋಷವಾಗಿದೆ.',
      'ನಿನ್ನ ಪ್ರಾಮಾಣಿಕತೆಗೆ ಧನ್ಯವಾದ. ನೀನು ಯಾವಾಗಲೂ ಅದ್ಭುತ.',
    ],
    askAgain: 'ನನ್ನ ಪ್ರಶ್ನೆಗೆ ಹಿಂತಿರುಗಿ',
    forever: 'ನಿನ್ನ ಉತ್ತರ ಏನೇ ಇರಲಿ, ನೀನು ಅದ್ಭುತ',
    sideLeft: <>ಕೆಲವು ಭಾವನೆಗಳನ್ನು<br />ಮನದೊಳಗೆ ಮಾತ್ರ<br />ಬಚ್ಚಿಡಲು ಆಗುವುದಿಲ್ಲ.</>,
    sideRight: <>ನೀನು ಮತ್ತು ನಾನು<br />ಒಂದು ಸುಂದರ<br />ಕಥೆಯಂತಿದ್ದೇವೆ.</>,
    footerStart: 'ತುಂಬು ಪ್ರೀತಿಯಿಂದ',
    footerEnd: 'ಸ್ವಲ್ಪ ಧೈರ್ಯದೊಂದಿಗೆ',
    introTitle: 'ಪ್ರೀತಿಯ ಪುಟ್ಟ ಸಂದೇಶ ಬರುತ್ತಿದೆ',
    introMessage: 'ನಿನಗಾಗಿ ಒಂದು ಹೃದಯಸ್ಪರ್ಶಿ ಪತ್ರ ಸಿದ್ಧವಾಗುತ್ತಿದೆ.',
    introHeaderNote: 'ನಿನಗಾಗಿ ಒಂದು ಪುಟ್ಟ ವಿಶೇಷ ಕ್ಷಣ',
    introWait: 'ನಿನ್ನ ಪ್ರೇಮಪತ್ರ ತೆರೆಯಲು ಇನ್ನು',
    seconds: 'ಸೆಕೆಂಡುಗಳು',
    introOrbitLove: 'ನಿನ್ನನ್ನು ಪ್ರೀತಿಸುತ್ತೇನೆ',
    introOrbitForever: 'ಎಂದೆಂದಿಗೂ ನಿನ್ನೊಂದಿಗೆ',
    introOrbitOnly: 'ನೀನೇ ನನ್ನ ಪ್ರೀತಿ',
    introOrbitWish: 'ನನ್ನ ಹೃದಯ ನಿನ್ನದು',
    dedicationButton: 'ನಿನಗಾಗಿ ಸಮರ್ಪಣೆ',
    dedicationLabel: 'ನಿನಗಾಗಿ ಒಂದು ಪುಟ್ಟ ಪ್ರೀತಿಯ ಪತ್ರ',
    dedicationTitle: 'ನನ್ನ ಹೃದಯ ನಿನಗೇ ಸಮರ್ಪಣೆ',
    dedicationText:
      'ನಿನ್ನ ನಗು ನನ್ನ ಬೆಳಗಿನ ಬೆಳಕು, ನಿನ್ನ ಧೈರ್ಯ ನನ್ನ ನೆಮ್ಮದಿ, ನಿನ್ನ ಪ್ರೀತಿ ನನ್ನ ಮನೆ; ಪ್ರತಿದಿನವೂ ನಿನ್ನನ್ನೇ ಆಯ್ಕೆಮಾಡುತ್ತೇನೆ, ನನ್ನ ಪ್ರೀತಿಯೇ, ಕನಸಿನ ಸಂಗಾತಿಯೇ.',
    dedicationCount: 'ನಿನಗಾಗಿ 20 ಪದಗಳು',
    dedicationBack: 'ನಮ್ಮ ಪ್ರೇಮಪತ್ರಕ್ಕೆ ಹಿಂತಿರುಗಿ',
    proposalScene: 'ಒಬ್ಬ ಯುವಕ ಮೊಣಕಾಲೂರಿ ತನ್ನ ಪ್ರೀತಿಗೆ ಉಂಗುರ ನೀಡುತ್ತಿದ್ದಾನೆ',
    imageCaption: 'ನನ್ನ ಹೃದಯದೊಳಗಿನ ಅಮರ ಕ್ಷಣ',
  },
}

function App() {
  const [language, setLanguage] = useState('en')
  const [answer, setAnswer] = useState(null)
  const [noCount, setNoCount] = useState(0)
  const [now, setNow] = useState(() => new Date())
  const [introSeconds, setIntroSeconds] = useState(60)
  const [introComplete, setIntroComplete] = useState(false)
  const [showDedication, setShowDedication] = useState(
    () => window.location.hash === '#dedicated',
  )
  const content = translations[language]
  const locale = language === 'en' ? 'en-US' : 'kn-IN'
  const clockTime = new Intl.DateTimeFormat(locale, {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  }).format(now)
  const clockDate = new Intl.DateTimeFormat(locale, {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  }).format(now)

  useEffect(() => {
    const timerId = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(timerId)
  }, [])

  useEffect(() => {
    if (introComplete) return undefined

    const intervalId = window.setInterval(() => {
      setIntroSeconds((seconds) => Math.max(seconds - 1, 0))
    }, 1000)
    const timeoutId = window.setTimeout(() => {
      setIntroSeconds(0)
      setIntroComplete(true)
    }, 60000)

    return () => {
      window.clearInterval(intervalId)
      window.clearTimeout(timeoutId)
    }
  }, [introComplete])

  useEffect(() => {
    const handlePopState = () => {
      setShowDedication(window.location.hash === '#dedicated')
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const handleNo = () => {
    setAnswer('no')
    setNoCount((count) => count + 1)
  }

  const handleCardPointerMove = (event) => {
    if (event.pointerType !== 'mouse') return

    const bounds = event.currentTarget.getBoundingClientRect()
    const pointerX = (event.clientX - bounds.left) / bounds.width
    const pointerY = (event.clientY - bounds.top) / bounds.height
    const rotateX = (0.5 - pointerY) * 10
    const rotateY = (pointerX - 0.5) * 12

    event.currentTarget.style.setProperty('--rotate-x', `${rotateX}deg`)
    event.currentTarget.style.setProperty('--rotate-y', `${rotateY}deg`)
    event.currentTarget.style.setProperty('--shine-x', `${pointerX * 100}%`)
    event.currentTarget.style.setProperty('--shine-y', `${pointerY * 100}%`)
  }

  const handleCardPointerLeave = (event) => {
    event.currentTarget.style.setProperty('--rotate-x', '0deg')
    event.currentTarget.style.setProperty('--rotate-y', '0deg')
    event.currentTarget.style.setProperty('--shine-x', '50%')
    event.currentTarget.style.setProperty('--shine-y', '50%')
  }

  const navigateToDedicated = () => {
    window.history.pushState(null, '', `${window.location.pathname}${window.location.search}#dedicated`)
    setShowDedication(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const navigateToHome = () => {
    window.history.pushState(null, '', `${window.location.pathname}${window.location.search}#home`)
    setShowDedication(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (!introComplete) {
    const progress = ((60 - introSeconds) / 60) * 100
    const ringCircumference = 2 * Math.PI * 54

    return (
      <main className="love-intro" lang={language}>
        <div className="intro-orb intro-orb-one" aria-hidden="true" />
        <div className="intro-orb intro-orb-two" aria-hidden="true" />
        <span className="intro-floating-heart intro-heart-one" aria-hidden="true">♥</span>
        <span className="intro-floating-heart intro-heart-two" aria-hidden="true">♥</span>
        <span className="intro-floating-heart intro-heart-three" aria-hidden="true">♥</span>
        <header className="intro-header">
          <span className="intro-wordmark">
            <span aria-hidden="true">♥</span> {content.wordmark}
          </span>
          <span className="intro-header-note">{content.introHeaderNote}</span>
          <span className="intro-header-seal" aria-hidden="true">♥</span>
        </header>
        <div className="intro-floating-words" aria-hidden="true">
          <span className="intro-floating-word intro-word-left">{content.introOrbitLove}</span>
          <span className="intro-floating-word intro-word-right">{content.introOrbitForever}</span>
          <span className="intro-floating-word intro-word-top">{content.introOrbitOnly}</span>
          <span className="intro-floating-word intro-word-bottom">{content.introOrbitWish}</span>
        </div>

        <section className="intro-card" role="dialog" aria-modal="true" aria-labelledby="intro-title">
          <div className="intro-copy-panel">
            <p className="intro-eyebrow">
              <span className="intro-live-dot" aria-hidden="true" />
              {content.cardLabel}
            </p>
            <h1 id="intro-title">{content.introTitle}</h1>
            <p className="intro-message">{content.introMessage}</p>

            <div
              className="intro-countdown"
              role="progressbar"
              aria-label={content.introWait}
              aria-valuemin={0}
              aria-valuemax={60}
              aria-valuenow={60 - introSeconds}
              aria-valuetext={`${introSeconds} ${content.seconds}`}
            >
              <span className="intro-count">{String(introSeconds).padStart(2, '0')}</span>
              <span>{content.introWait}<br /><strong>{content.seconds}</strong></span>
            </div>
            <div className="intro-progress-track" aria-hidden="true">
              <span style={{ width: `${progress}%` }} />
            </div>
            <p className="intro-signoff">
              <span className="intro-signoff-heart" aria-hidden="true">♥</span>
              {content.footerEnd}
            </p>
          </div>

          <div className="intro-art-panel">
            <span className="intro-art-label">{content.introOrbitLove}</span>
            <div className="intro-heart-stage" aria-hidden="true">
              <span className="intro-heart-orbit intro-heart-orbit-one" />
              <span className="intro-heart-orbit intro-heart-orbit-two" />
              <span className="intro-orbit-sparkle intro-orbit-sparkle-one">✦</span>
              <span className="intro-orbit-sparkle intro-orbit-sparkle-two">✧</span>
              <div className="arrow-launcher arrow-launcher-left">
                <span className="arrow-launch-box">✦</span>
                <span className="arrow-projectile">➤</span>
              </div>
              <div className="arrow-launcher arrow-launcher-right">
                <span className="arrow-launch-box">✦</span>
                <span className="arrow-projectile">➤</span>
              </div>
              <svg className="intro-heart-ring" viewBox="0 0 120 120">
                <circle className="intro-ring-track" cx="60" cy="60" r="54" />
                <circle
                  className="intro-ring-progress"
                  cx="60"
                  cy="60"
                  r="54"
                  style={{ strokeDashoffset: (ringCircumference * introSeconds) / 60 }}
                />
              </svg>
              <svg className="intro-heart-drawing" viewBox="0 0 120 110">
                <path d="M60 101 14 57C-8 35 25 1 60 34 95 1 128 35 106 57Z" />
              </svg>
              <span className="heart-impact impact-left" />
              <span className="heart-impact impact-right" />
              <span className="intro-heart-sparkle sparkle-top">✦</span>
              <span className="intro-heart-sparkle sparkle-left">✧</span>
              <span className="intro-heart-sparkle sparkle-right">✦</span>
            </div>
            <span className="intro-art-caption">{content.introOrbitForever}</span>
          </div>
        </section>
      </main>
    )
  }

  if (showDedication) {
    return (
      <main className="love-page dedicated-page" lang={language}>
        <div className="ambient ambient-one" aria-hidden="true" />
        <div className="ambient ambient-two" aria-hidden="true" />
        <div className="floating-heart heart-one" aria-hidden="true">♥</div>
        <div className="floating-heart heart-two" aria-hidden="true">♥</div>
        <div className="floating-heart heart-three" aria-hidden="true">♥</div>
        <header className="site-header">
          <a className="wordmark" href="#home" onClick={(event) => {
            event.preventDefault()
            navigateToHome()
          }}>
            <span className="wordmark-heart" aria-hidden="true">♥</span>
            {content.wordmark}
          </a>
          <div className="language-switcher" role="group" aria-label={content.languageLabel}>
            <button
              className={language === 'en' ? 'language-button active' : 'language-button'}
              type="button"
              aria-pressed={language === 'en'}
              onClick={() => setLanguage('en')}
            >
              English
            </button>
            <button
              className={language === 'kn' ? 'language-button active' : 'language-button'}
              type="button"
              aria-pressed={language === 'kn'}
              onClick={() => setLanguage('kn')}
            >
              ಕನ್ನಡ
            </button>
          </div>
        </header>

        <section className="dedication-layout">
          <article className="dedication-card">
            <span className="dedication-corner dedication-corner-one" aria-hidden="true">✦</span>
            <span className="dedication-corner dedication-corner-two" aria-hidden="true">✧</span>
            <div className="dedication-heart" aria-hidden="true">♥</div>
            <p className="dedication-label">{content.dedicationLabel}</p>
            <h1>{content.dedicationTitle}</h1>
            <p className="dedication-text">{content.dedicationText}</p>
            <p className="dedication-count">{content.dedicationCount}</p>
            <button className="dedication-back" type="button" onClick={navigateToHome}>
              <span aria-hidden="true">←</span>
              {content.dedicationBack}
            </button>
          </article>
        </section>

        <footer className="site-footer">
          <span>{content.footerStart}</span>
          <span className="footer-heart" aria-hidden="true">♥</span>
          <span>{content.footerEnd}</span>
        </footer>
      </main>
    )
  }

  return (
    <main className="love-page" lang={language}>
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />
      <div className="floating-heart heart-one" aria-hidden="true">♥</div>
      <div className="floating-heart heart-two" aria-hidden="true">♥</div>
      <div className="floating-heart heart-three" aria-hidden="true">♥</div>
      <div className="floating-heart heart-four" aria-hidden="true">♥</div>
      <div className="floating-heart heart-five" aria-hidden="true">♥</div>

      <header className="site-header">
        <a className="wordmark" href="#home">
          <span className="wordmark-heart" aria-hidden="true">♥</span>
          {content.wordmark}
        </a>

        <nav className="main-navigation" aria-label={content.navLabel}>
          <a href="#home">{content.home}</a>
          <a href="#story">{content.story}</a>
          <a href="#question">{content.questionNav}</a>
        </nav>

        <div className="language-switcher" role="group" aria-label={content.languageLabel}>
          <button
            className={language === 'en' ? 'language-button active' : 'language-button'}
            type="button"
            aria-pressed={language === 'en'}
            onClick={() => setLanguage('en')}
          >
            English
          </button>
          <button
            className={language === 'kn' ? 'language-button active' : 'language-button'}
            type="button"
            aria-pressed={language === 'kn'}
            onClick={() => setLanguage('kn')}
          >
            ಕನ್ನಡ
          </button>
        </div>
      </header>

      <section className="proposal-layout" id="home">
        <aside className="side-note" aria-label={content.story}>
          <span className="side-note-line" />
          <p>{content.sideLeft}</p>
          <span className="side-note-sparkle" aria-hidden="true">✳</span>
        </aside>

        <article
          className="proposal-card"
          onPointerMove={handleCardPointerMove}
          onPointerLeave={handleCardPointerLeave}
          style={{
            '--rotate-x': '0deg',
            '--rotate-y': '0deg',
            '--shine-x': '50%',
            '--shine-y': '50%',
          }}
        >
          <div className="card-topline">
            <span className="card-label">{content.cardLabel}</span>
            <span className="card-date">{content.cardDate}</span>
            <time className="live-clock" dateTime={now.toISOString()} aria-label={content.localTime}>
              <span className="live-indicator" aria-hidden="true" />
              <span>{clockTime}</span>
              <span className="live-clock-date">{clockDate}</span>
            </time>
          </div>

          <div className="proposal-story" id="story">
            <div className="heart-art">
              <span className="scene-sparkle scene-sparkle-one" aria-hidden="true">✦</span>
              <span className="scene-sparkle scene-sparkle-two" aria-hidden="true">✧</span>
              <img
                className="proposal-illustration"
                src="/proposal-scene.png"
                alt={content.proposalScene}
              />
              <span className="scene-heart-float" aria-hidden="true">♥</span>
            </div>

            <p className="proposal-image-caption">
              <span aria-hidden="true">✦</span>
              {content.imageCaption}
              <span aria-hidden="true">✦</span>
            </p>
            <p className="dear-line">{content.dear}</p>
            <h1>
              {content.titleStart}
              <br />
              <span>{content.titleEnd}</span>
            </h1>
            <p className="proposal-copy">{content.storyText}</p>
          </div>

          <section className="proposal-question" id="question" aria-labelledby="proposal-question">
            <div className="divider" aria-hidden="true">
              <span />
              <span className="divider-heart">♥</span>
              <span />
            </div>

            <h2 className="question" id="proposal-question">{content.question}</h2>

            {answer === 'yes' ? (
              <div className="answer-message answer-yes" role="status">
                <span className="answer-icon" aria-hidden="true">💌</span>
                <p>{content.yesTitle}</p>
                <span>{content.yesMessage}</span>
                <div className="heart-burst" aria-hidden="true">
                  <span>♥</span>
                  <span>♥</span>
                  <span>♥</span>
                  <span>♥</span>
                  <span>♥</span>
                  <span>♥</span>
                </div>
              </div>
            ) : answer === 'no' ? (
              <div className="answer-message answer-no" role="status">
                <span className="answer-icon" aria-hidden="true">🌷</span>
                <p>{content.noTitle}</p>
                <span>{content.noMessages[(noCount - 1) % content.noMessages.length]}</span>
                <button className="ask-again" type="button" onClick={() => setAnswer(null)}>
                  {content.askAgain}
                </button>
              </div>
            ) : (
              <div className="button-row">
                <button className="yes-button" type="button" onClick={() => setAnswer('yes')}>
                  <span>{content.yesButton}</span>
                  <span className="button-heart" aria-hidden="true">♥</span>
                </button>
                <button className="no-button" type="button" onClick={handleNo}>
                  {content.noButton}
                </button>
              </div>
            )}

            <p className="forever-note">
              <span aria-hidden="true">✧</span>
              {content.forever}
              <span aria-hidden="true">✧</span>
            </p>
          </section>
        </article>

        <aside className="side-note side-note-right" aria-label={content.questionNav}>
          <span className="side-note-sparkle" aria-hidden="true">✳</span>
          <p>{content.sideRight}</p>
          <span className="side-note-line" />
        </aside>
      </section>

      <section className="dedication-entry">
        <span className="dedication-entry-line" aria-hidden="true" />
        <button className="dedication-button" type="button" onClick={navigateToDedicated}>
          <span>{content.dedicationButton}</span>
          <span className="dedication-button-heart" aria-hidden="true">♥</span>
          <span className="dedication-button-arrow" aria-hidden="true">↗</span>
        </button>
      </section>

      <footer className="site-footer">
        <span>{content.footerStart}</span>
        <span className="footer-heart" aria-hidden="true">♥</span>
        <span>{content.footerEnd}</span>
      </footer>
    </main>
  )
}

export default App
