import React, { useState, useMemo } from 'react';
import { Copy, Check, Volume2, Info, RotateCcw } from 'lucide-react';

// ====================
// PHONOLOGICAL RULE ENGINE
// ====================

const DelcoTransformer = {
  // Core transformation functions
  applyWooderRule: (text, intensity) => {
    if (intensity === 0) return text;
    
    const replacements = {
      'water': 'wooder',
      'Water': 'Wooder',
      'daughter': 'dawter',
      'Daughter': 'Dawter',
      'coffee': 'cawfee',
      'Coffee': 'Cawfee',
      'talk': 'tawk',
      'Talk': 'Tawk',
      'walk': 'wawk',
      'Walk': 'Wawk',
      'caught': 'cawt',
      'Caught': 'Cawt',
      'thought': 'thawt',
      'Thought': 'Thawt',
      'bought': 'bawt',
      'Bought': 'Bawt',
      'dog': 'dawg',
      'Dog': 'Dawg',
      'on': 'awn',
      'On': 'Awn',
    };
    
    return Object.entries(replacements).reduce((acc, [key, val]) => {
      const regex = new RegExp(`\\b${key}\\b`, 'g');
      return acc.replace(regex, val);
    }, text);
  },

  applyTtoD: (text, intensity) => {
    if (intensity < 2) return text;
    
    const replacements = {
      'better': 'bedder',
      'Better': 'Bedder',
      'little': 'liddle',
      'Little': 'Liddle',
      'getting': 'gedding',
      'Getting': 'Gedding',
      'butter': 'budder',
      'Butter': 'Budder',
      'bottle': 'boddle',
      'Bottle': 'Boddle',
      'getting': 'geddin',
      'gotta': 'gotta',
    };
    
    return Object.entries(replacements).reduce((acc, [key, val]) => {
      const regex = new RegExp(`\\b${key}\\b`, 'g');
      return acc.replace(regex, val);
    }, text);
  },

  applyThStopping: (text, intensity) => {
    if (intensity < 2) return text;
    
    const replacements = {
      'three': 'tree',
      'Three': 'Tree',
      'think': 'tink',
      'Think': 'Tink',
      'brother': 'brudder',
      'Brother': 'Brudder',
      'mother': 'mudder',
      'Mother': 'Mudder',
      'with': 'wit',
      'With': 'Wit',
      'the': 'da',
      'The': 'Da',
      'that': 'dat',
      'That': 'Dat',
      'this': 'dis',
      'This': 'Dis',
      'them': 'dem',
      'Them': 'Dem',
    };
    
    return Object.entries(replacements).reduce((acc, [key, val]) => {
      const regex = new RegExp(`\\b${key}\\b`, 'g');
      return acc.replace(regex, val);
    }, text);
  },

  applyIgglesEffect: (text, intensity) => {
    if (intensity === 0) return text;
    
    const replacements = {
      'Eagles': 'Iggles',
      'eagles': 'iggles',
      'bagel': 'beggle',
      'Bagel': 'Beggle',
      'league': 'lig',
      'League': 'Lig',
    };
    
    return Object.entries(replacements).reduce((acc, [key, val]) => {
      const regex = new RegExp(`\\b${key}\\b`, 'g');
      return acc.replace(regex, val);
    }, text);
  },

  applyGDropping: (text, intensity) => {
    if (intensity < 1) return text;
    
    // Replace -ing with -in
    return text.replace(/ing\b/g, 'in').replace(/Ing\b/g, 'In');
  },

  applyShortASplit: (text, intensity) => {
    if (intensity === 0) return text;
    
    const replacements = {
      'man': 'me-an',
      'Man': 'Me-an',
      'can': 'ce-an',
      'Can': 'Ce-an',
      'ham': 'he-am',
      'Ham': 'He-am',
      'bad': 'be-ad',
      'Bad': 'Be-ad',
      'mad': 'me-ad',
      'Mad': 'Me-ad',
      'sad': 'se-ad',
      'Sad': 'Se-ad',
    };
    
    return Object.entries(replacements).reduce((acc, [key, val]) => {
      const regex = new RegExp(`\\b${key}\\b`, 'g');
      return acc.replace(regex, val);
    }, text);
  },

  applySTRtoSHTR: (text, intensity) => {
    if (intensity < 2) return text;
    
    const replacements = {
      'street': 'shtreet',
      'Street': 'Shtreet',
      'strong': 'shtrong',
      'Strong': 'Shtrong',
      'stripe': 'shtripe',
      'Stripe': 'Shtripe',
      'stream': 'shtream',
      'Stream': 'Shtream',
    };
    
    return Object.entries(replacements).reduce((acc, [key, val]) => {
      const regex = new RegExp(`\\b${key}\\b`, 'g');
      return acc.replace(regex, val);
    }, text);
  },

  applyRaisedThought: (text, intensity) => {
    if (intensity === 0) return text;
    
    const replacements = {
      'off': 'awf',
      'Off': 'Awf',
      'long': 'lawng',
      'Long': 'Lawng',
      'wrong': 'rawng',
      'Wrong': 'Rawng',
    };
    
    return Object.entries(replacements).reduce((acc, [key, val]) => {
      const regex = new RegExp(`\\b${key}\\b`, 'g');
      return acc.replace(regex, val);
    }, text);
  },

  // Common Delco vocabulary
  applyDelcoVocab: (text) => {
    const vocabReplacements = {
      'you guys': 'youse',
      'You guys': 'Youse',
      'sandwich': 'hoagie',
      'Sandwich': 'Hoagie',
      'thing': 'jawn',
      'That thing': 'Dat jawn',
    };
    
    return Object.entries(vocabReplacements).reduce((acc, [key, val]) => {
      const regex = new RegExp(`\\b${key}\\b`, 'g');
      return acc.replace(regex, val);
    }, text);
  },

  // Master transform function
  transform: (text, features, intensity) => {
    let result = text;
    
    if (features.wooder) result = DelcoTransformer.applyWooderRule(result, intensity);
    if (features.shortA) result = DelcoTransformer.applyShortASplit(result, intensity);
    if (features.iggles) result = DelcoTransformer.applyIgglesEffect(result, intensity);
    if (features.thStopping) result = DelcoTransformer.applyThStopping(result, intensity);
    if (features.tToD) result = DelcoTransformer.applyTtoD(result, intensity);
    if (features.strToShtr) result = DelcoTransformer.applySTRtoSHTR(result, intensity);
    if (features.gDropping) result = DelcoTransformer.applyGDropping(result, intensity);
    if (features.raisedThought) result = DelcoTransformer.applyRaisedThought(result, intensity);
    
    // Always apply vocab
    result = DelcoTransformer.applyDelcoVocab(result);
    
    return result;
  },

  // Generate TTS-optimized output with stress marking
  toTTSFormat: (text) => {
    // Add stress marks to key syllables
    const stressReplacements = {
      'wooder': 'WUH-der',
      'Wooder': 'WUH-der',
      'cawfee': 'CAW-fee',
      'Cawfee': 'CAW-fee',
      'youse': 'YOOZ',
      'Youse': 'YOOZ',
      'hoagie': 'HOH-gee',
      'Hoagie': 'HOH-gee',
      'jawn': 'JAWN',
      'Jawn': 'JAWN',
    };
    
    return Object.entries(stressReplacements).reduce((acc, [key, val]) => {
      const regex = new RegExp(`\\b${key}\\b`, 'g');
      return acc.replace(regex, val);
    }, text);
  },

  // Generate IPA transcription
  toIPA: (text) => {
    const ipaMap = {
      'wooder': 'ˈwʊdər',
      'Wooder': 'ˈwʊdər',
      'cawfee': 'ˈkɔfi',
      'Cawfee': 'ˈkɔfi',
      'dawg': 'dɔɡ',
      'Dawg': 'dɔɡ',
      'iggles': 'ˈɪɡəlz',
      'Iggles': 'ˈɪɡəlz',
      'youse': 'juz',
      'Youse': 'juz',
      'hoagie': 'ˈhoʊɡi',
      'Hoagie': 'ˈhoʊɡi',
      'jawn': 'dʒɔn',
      'Jawn': 'dʒɔn',
    };
    
    let result = text.toLowerCase();
    
    Object.entries(ipaMap).forEach(([key, val]) => {
      const regex = new RegExp(`\\b${key.toLowerCase()}\\b`, 'g');
      result = result.replace(regex, val);
    });
    
    return `/${result}/`;
  },
};

// ====================
// SAMPLE SENTENCES
// ====================

const SAMPLE_SENTENCES = [
  "I need to get some water and coffee from the store.",
  "The Eagles are playing on Sunday, so I'm getting a hoagie.",
  "My brother and I are going to walk down the street.",
  "Did you see that thing? It was so cool!",
  "I'm thinking about getting a bagel for breakfast.",
];

// ====================
// AUDIO SAMPLES DATA
// ====================

const AUDIO_SAMPLES = [
  {
    id: 'pa1',
    location: 'Havertown/Upper Darby',
    speaker: 'Female, 30s',
    audioUrl: 'https://www.dialectsarchive.com/wp-content/uploads/2011/08/pennsylvania1.mp3',
    pageUrl: 'https://www.dialectsarchive.com/pennsylvania-1',
  },
  {
    id: 'pa9',
    location: 'Clifton Heights/Swarthmore',
    speaker: 'Male, 59',
    audioUrl: 'https://www.dialectsarchive.com/wp-content/uploads/2011/08/pennsylvania9.mp3',
    pageUrl: 'https://www.dialectsarchive.com/pennsylvania-9',
  },
  {
    id: 'pa10',
    location: 'Drexel Hill/Swarthmore',
    speaker: 'Male, 29',
    audioUrl: 'https://www.dialectsarchive.com/wp-content/uploads/2014/09/pennsylvania10.mp3',
    pageUrl: 'https://www.dialectsarchive.com/pennsylvania-10',
  },
];

// ====================
// MAIN APP COMPONENT
// ====================

export default function DelcoTTSTool() {
  const [inputText, setInputText] = useState('');
  const [intensity, setIntensity] = useState(1); // 0=Subtle, 1=Moderate, 2=Strong, 3=Exaggerated
  const [features, setFeatures] = useState({
    wooder: true,
    shortA: true,
    iggles: true,
    thStopping: false,
    tToD: true,
    strToShtr: false,
    gDropping: true,
    raisedThought: true,
  });
  const [copiedTab, setCopiedTab] = useState(null);
  const [activeTab, setActiveTab] = useState('readable');

  // Generate outputs
  const outputs = useMemo(() => {
    if (!inputText.trim()) return { readable: '', tts: '', ipa: '' };
    
    const readable = DelcoTransformer.transform(inputText, features, intensity);
    const tts = DelcoTransformer.toTTSFormat(readable);
    const ipa = DelcoTransformer.toIPA(readable);
    
    return { readable, tts, ipa };
  }, [inputText, features, intensity]);

  const handleCopy = async (text, tab) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedTab(tab);
      setTimeout(() => setCopiedTab(null), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleFeatureToggle = (feature) => {
    setFeatures(prev => ({ ...prev, [feature]: !prev[feature] }));
  };

  const loadSample = () => {
    const randomSample = SAMPLE_SENTENCES[Math.floor(Math.random() * SAMPLE_SENTENCES.length)];
    setInputText(randomSample);
  };

  const resetAll = () => {
    setInputText('');
    setIntensity(1);
    setFeatures({
      wooder: true,
      shortA: true,
      iggles: true,
      thStopping: false,
      tToD: true,
      strToShtr: false,
      gDropping: true,
      raisedThought: true,
    });
  };

  const intensityLabels = ['Subtle', 'Moderate', 'Strong', 'Exaggerated'];

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #1a2332 0%, #2d3e50 100%)',
      color: 'var(--text)',
      fontFamily: '"Instrument Sans", -apple-system, BlinkMacSystemFont, system-ui, sans-serif',
      '--text': '#f0f4f8',
      '--text-secondary': '#b0c4d4',
      '--accent': '#00b894',
      '--accent-hover': '#00a882',
      '--bg-card': 'rgba(255, 255, 255, 0.08)',
      '--bg-card-hover': 'rgba(255, 255, 255, 0.12)',
      '--border': 'rgba(255, 255, 255, 0.15)',
      '--shadow': '0 8px 32px rgba(0, 0, 0, 0.3)',
    }}>
      
      {/* Header */}
      <header style={{
        padding: '1.5rem 1rem',
        borderBottom: '1px solid var(--border)',
        background: 'rgba(0, 0, 0, 0.2)',
        backdropFilter: 'blur(10px)',
      }}>
        <div style={{
          maxWidth: '1400px',
          margin: '0 auto',
        }}>
          <h1 style={{
            fontSize: 'clamp(1.75rem, 5vw, 2.5rem)',
            fontWeight: '800',
            margin: 0,
            background: 'linear-gradient(135deg, #00b894 0%, #55efc4 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            letterSpacing: '-0.02em',
          }}>
            Delco Accent TTS Tool
          </h1>
          <p style={{
            margin: '0.5rem 0 0 0',
            color: 'var(--text-secondary)',
            fontSize: 'clamp(0.9rem, 2.5vw, 1.1rem)',
          }}>
            Transform text into authentic Delaware County dialect
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main style={{
        maxWidth: '1400px',
        margin: '0 auto',
        padding: 'clamp(1rem, 3vw, 2rem) clamp(0.75rem, 2vw, 1.5rem)',
      }}>
        <div className="main-grid">
          
          {/* Input Section */}
          <div className="input-section">
            <section style={{
              background: 'var(--bg-card)',
              borderRadius: '16px',
              padding: 'clamp(1rem, 3vw, 1.5rem)',
              border: '1px solid var(--border)',
              boxShadow: 'var(--shadow)',
            }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '1rem',
              }}>
                <h2 style={{
                  margin: 0,
                  fontSize: 'clamp(1.1rem, 3vw, 1.25rem)',
                  fontWeight: '700',
                }}>
                  Input Text
                </h2>
                <button
                  onClick={resetAll}
                  style={{
                    background: 'transparent',
                    border: '1px solid var(--border)',
                    borderRadius: '8px',
                    padding: '0.5rem 0.75rem',
                    color: 'var(--text-secondary)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    fontSize: '0.9rem',
                    transition: 'all 0.2s',
                  }}
                  onMouseEnter={e => {
                    e.target.style.background = 'var(--bg-card-hover)';
                    e.target.style.borderColor = 'var(--accent)';
                  }}
                  onMouseLeave={e => {
                    e.target.style.background = 'transparent';
                    e.target.style.borderColor = 'var(--border)';
                  }}
                >
                  <RotateCcw size={16} />
                  Reset
                </button>
              </div>
              
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Enter standard English text..."
                maxLength={5000}
                style={{
                  width: '100%',
                  minHeight: 'clamp(150px, 25vh, 200px)',
                  background: 'rgba(0, 0, 0, 0.3)',
                  border: '1px solid var(--border)',
                  borderRadius: '12px',
                  padding: '1rem',
                  color: 'var(--text)',
                  fontSize: 'clamp(0.9rem, 2.5vw, 1rem)',
                  fontFamily: 'inherit',
                  resize: 'vertical',
                  outline: 'none',
                  transition: 'border-color 0.2s',
                  boxSizing: 'border-box',
                }}
                onFocus={e => e.target.style.borderColor = 'var(--accent)'}
                onBlur={e => e.target.style.borderColor = 'var(--border)'}
              />
              
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginTop: '0.75rem',
                flexWrap: 'wrap',
                gap: '0.5rem',
              }}>
                <span style={{
                  fontSize: 'clamp(0.8rem, 2vw, 0.9rem)',
                  color: 'var(--text-secondary)',
                }}>
                  {inputText.length} / 5000 characters
                </span>
                <button
                  onClick={loadSample}
                  style={{
                    background: 'var(--accent)',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '0.5rem 1rem',
                    color: '#fff',
                    cursor: 'pointer',
                    fontSize: 'clamp(0.85rem, 2vw, 0.9rem)',
                    fontWeight: '600',
                    transition: 'all 0.2s',
                  }}
                  onMouseEnter={e => e.target.style.background = 'var(--accent-hover)'}
                  onMouseLeave={e => e.target.style.background = 'var(--accent)'}
                >
                  Try Example
                </button>
              </div>

              {/* Intensity Slider - Combined */}
              <div style={{
                marginTop: '1.5rem',
                paddingTop: '1.5rem',
                borderTop: '1px solid var(--border)',
              }}>
                <h3 style={{
                  margin: '0 0 1rem 0',
                  fontSize: 'clamp(1rem, 2.5vw, 1.1rem)',
                  fontWeight: '600',
                  color: 'var(--text)',
                }}>
                  Accent Intensity
                </h3>
                
                <div style={{ position: 'relative' }}>
                  <input
                    type="range"
                    min="0"
                    max="3"
                    step="1"
                    value={intensity}
                    onChange={(e) => setIntensity(parseInt(e.target.value))}
                    style={{
                      width: '100%',
                      height: '8px',
                      borderRadius: '4px',
                      background: `linear-gradient(to right, var(--accent) 0%, var(--accent) ${(intensity / 3) * 100}%, rgba(255,255,255,0.2) ${(intensity / 3) * 100}%, rgba(255,255,255,0.2) 100%)`,
                      outline: 'none',
                      cursor: 'pointer',
                      appearance: 'none',
                      WebkitAppearance: 'none',
                    }}
                  />
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginTop: '0.75rem',
                    gap: '0.25rem',
                  }}>
                    {intensityLabels.map((label, i) => (
                      <span
                        key={label}
                        style={{
                          fontSize: 'clamp(0.7rem, 2vw, 0.85rem)',
                          color: i === intensity ? 'var(--accent)' : 'var(--text-secondary)',
                          fontWeight: i === intensity ? '700' : '400',
                          transition: 'all 0.2s',
                          textAlign: 'center',
                        }}
                      >
                        {label}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* Output Section */}
          <div className="output-section">
            <section style={{
              background: 'var(--bg-card)',
              borderRadius: '16px',
              padding: 'clamp(1rem, 3vw, 1.5rem)',
              border: '1px solid var(--border)',
              boxShadow: 'var(--shadow)',
              minHeight: 'clamp(300px, 40vh, 500px)',
              display: 'flex',
              flexDirection: 'column',
            }}>
              <h2 style={{
                margin: '0 0 1.25rem 0',
                fontSize: 'clamp(1.1rem, 3vw, 1.25rem)',
                fontWeight: '700',
              }}>
                Output
              </h2>

              {/* Tabs */}
              <div style={{
                display: 'flex',
                gap: '0.5rem',
                marginBottom: '1.5rem',
                borderBottom: '1px solid var(--border)',
                paddingBottom: '0.5rem',
                overflowX: 'auto',
                WebkitOverflowScrolling: 'touch',
              }}>
                {[
                  { id: 'readable', label: 'Readable' },
                  { id: 'tts', label: 'TTS-Optimized' },
                  { id: 'ipa', label: 'IPA' },
                ].map(({ id, label }) => (
                  <button
                    key={id}
                    onClick={() => setActiveTab(id)}
                    style={{
                      background: activeTab === id ? 'var(--accent)' : 'transparent',
                      border: 'none',
                      borderRadius: '8px',
                      padding: 'clamp(0.6rem, 2vw, 0.75rem) clamp(0.75rem, 3vw, 1.25rem)',
                      color: activeTab === id ? '#fff' : 'var(--text-secondary)',
                      cursor: 'pointer',
                      fontSize: 'clamp(0.85rem, 2vw, 0.95rem)',
                      fontWeight: activeTab === id ? '700' : '500',
                      transition: 'all 0.2s',
                      whiteSpace: 'nowrap',
                      flexShrink: 0,
                    }}
                    onMouseEnter={e => {
                      if (activeTab !== id) e.target.style.background = 'rgba(255,255,255,0.05)';
                    }}
                    onMouseLeave={e => {
                      if (activeTab !== id) e.target.style.background = 'transparent';
                    }}
                  >
                    {label}
                  </button>
                ))}
              </div>

              {/* Output Content */}
              <div style={{
                flex: 1,
                background: 'rgba(0, 0, 0, 0.3)',
                borderRadius: '12px',
                padding: 'clamp(0.75rem, 2vw, 1.25rem)',
                position: 'relative',
                minHeight: 'clamp(200px, 30vh, 250px)',
              }}>
                {!inputText.trim() ? (
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    height: '100%',
                    color: 'var(--text-secondary)',
                    fontSize: 'clamp(0.9rem, 2vw, 1rem)',
                  }}>
                    Enter text to see the conversion...
                  </div>
                ) : (
                  <>
                    <pre style={{
                      margin: 0,
                      fontFamily: activeTab === 'ipa' ? 'Noto Sans, sans-serif' : 'inherit',
                      fontSize: activeTab === 'ipa' ? 'clamp(1rem, 2.5vw, 1.1rem)' : 'clamp(0.9rem, 2vw, 1rem)',
                      lineHeight: '1.7',
                      whiteSpace: 'pre-wrap',
                      wordBreak: 'break-word',
                      color: 'var(--text)',
                    }}>
                      {activeTab === 'readable' && outputs.readable}
                      {activeTab === 'tts' && outputs.tts}
                      {activeTab === 'ipa' && outputs.ipa}
                    </pre>
                    
                    <button
                      onClick={() => handleCopy(
                        activeTab === 'readable' ? outputs.readable :
                        activeTab === 'tts' ? outputs.tts :
                        outputs.ipa,
                        activeTab
                      )}
                      style={{
                        position: 'absolute',
                        top: '1rem',
                        right: '1rem',
                        background: copiedTab === activeTab ? 'var(--accent)' : 'rgba(255,255,255,0.1)',
                        border: '1px solid var(--border)',
                        borderRadius: '8px',
                        padding: '0.5rem 0.75rem',
                        color: '#fff',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        fontSize: 'clamp(0.8rem, 2vw, 0.85rem)',
                        fontWeight: '600',
                        transition: 'all 0.2s',
                      }}
                      onMouseEnter={e => {
                        if (copiedTab !== activeTab) {
                          e.target.style.background = 'rgba(255,255,255,0.2)';
                        }
                      }}
                      onMouseLeave={e => {
                        if (copiedTab !== activeTab) {
                          e.target.style.background = 'rgba(255,255,255,0.1)';
                        }
                      }}
                    >
                      {copiedTab === activeTab ? (
                        <>
                          <Check size={16} />
                          Copied!
                        </>
                      ) : (
                        <>
                          <Copy size={16} />
                          Copy
                        </>
                      )}
                    </button>
                  </>
                )}
              </div>
            </section>
          </div>

          {/* Feature Toggles Section */}
          <div className="features-section">
            <section style={{
              background: 'var(--bg-card)',
              borderRadius: '16px',
              padding: 'clamp(1rem, 3vw, 1.5rem)',
              border: '1px solid var(--border)',
              boxShadow: 'var(--shadow)',
            }}>
              <h2 style={{
                margin: '0 0 1.25rem 0',
                fontSize: 'clamp(1.1rem, 3vw, 1.25rem)',
                fontWeight: '700',
              }}>
                Phonetic Features
              </h2>
              
              <div className="feature-grid" style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 'clamp(0.75rem, 2vw, 1rem)',
              }}>
                {[
                  { key: 'wooder', label: 'Wooder transformation' },
                  { key: 'shortA', label: 'Short-a split' },
                  { key: 'iggles', label: 'Iggles effect' },
                  { key: 'thStopping', label: 'TH-stopping' },
                  { key: 'tToD', label: 'T→D substitution' },
                  { key: 'strToShtr', label: 'STR→SHTR' },
                  { key: 'gDropping', label: 'G-dropping (-in)' },
                  { key: 'raisedThought', label: 'Raised THOUGHT' },
                ].map(({ key, label }) => (
                  <label
                    key={key}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 'clamp(0.5rem, 2vw, 0.75rem)',
                      cursor: 'pointer',
                      padding: 'clamp(0.6rem, 2vw, 0.75rem)',
                      borderRadius: '8px',
                      transition: 'background 0.2s',
                      background: features[key] ? 'rgba(0, 184, 148, 0.15)' : 'transparent',
                    }}
                    onMouseEnter={e => {
                      if (!features[key]) e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                    }}
                    onMouseLeave={e => {
                      if (!features[key]) e.currentTarget.style.background = 'transparent';
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={features[key]}
                      onChange={() => handleFeatureToggle(key)}
                      style={{
                        width: '20px',
                        height: '20px',
                        cursor: 'pointer',
                        accentColor: 'var(--accent)',
                        flexShrink: 0,
                      }}
                    />
                    <span style={{
                      fontSize: 'clamp(0.85rem, 2vw, 0.95rem)',
                      color: features[key] ? 'var(--accent)' : 'var(--text)',
                      fontWeight: features[key] ? '600' : '400',
                    }}>
                      {label}
                    </span>
                  </label>
                ))}
              </div>
            </section>
          </div>

          {/* Audio References Section */}
          <div className="audio-section">
            <section style={{
              background: 'var(--bg-card)',
              borderRadius: '16px',
              padding: 'clamp(1rem, 3vw, 1.5rem)',
              border: '1px solid var(--border)',
              boxShadow: 'var(--shadow)',
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: 'clamp(0.5rem, 2vw, 0.75rem)',
                marginBottom: '1.25rem',
                flexWrap: 'wrap',
              }}>
                <Volume2 size={24} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                <h2 style={{
                  margin: 0,
                  fontSize: 'clamp(1.1rem, 3vw, 1.25rem)',
                  fontWeight: '700',
                }}>
                  Listen to Authentic Delco Speakers
                </h2>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(0.75rem, 2vw, 1rem)' }}>
                {AUDIO_SAMPLES.map(sample => (
                  <div
                    key={sample.id}
                    style={{
                      background: 'rgba(0, 0, 0, 0.2)',
                      borderRadius: '10px',
                      padding: 'clamp(0.75rem, 2vw, 1rem)',
                      border: '1px solid var(--border)',
                    }}
                  >
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      marginBottom: '0.5rem',
                      gap: '0.5rem',
                      flexWrap: 'wrap',
                    }}>
                      <div style={{ flex: '1', minWidth: '150px' }}>
                        <div style={{
                          fontWeight: '600',
                          fontSize: 'clamp(0.9rem, 2vw, 1rem)',
                          marginBottom: '0.25rem',
                        }}>
                          {sample.speaker}
                        </div>
                        <div style={{
                          fontSize: 'clamp(0.8rem, 2vw, 0.9rem)',
                          color: 'var(--text-secondary)',
                        }}>
                          {sample.location}
                        </div>
                      </div>
                      <a
                        href={sample.pageUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          background: 'transparent',
                          border: '1px solid var(--border)',
                          borderRadius: '6px',
                          padding: '0.4rem 0.75rem',
                          color: 'var(--accent)',
                          textDecoration: 'none',
                          fontSize: 'clamp(0.8rem, 2vw, 0.85rem)',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.5rem',
                          transition: 'all 0.2s',
                          flexShrink: 0,
                        }}
                        onMouseEnter={e => e.target.style.background = 'rgba(0,184,148,0.1)'}
                        onMouseLeave={e => e.target.style.background = 'transparent'}
                      >
                        <Info size={14} />
                        Details
                      </a>
                    </div>
                    <audio
                      controls
                      src={sample.audioUrl}
                      style={{
                        width: '100%',
                        height: 'clamp(32px, 8vw, 36px)',
                        marginTop: '0.5rem',
                      }}
                    />
                  </div>
                ))}
              </div>
              
              <div style={{
                marginTop: 'clamp(0.75rem, 2vw, 1rem)',
                padding: 'clamp(0.75rem, 2vw, 1rem)',
                background: 'rgba(0, 184, 148, 0.1)',
                borderRadius: '8px',
                border: '1px solid rgba(0, 184, 148, 0.3)',
              }}>
                <p style={{
                  margin: 0,
                  fontSize: 'clamp(0.8rem, 2vw, 0.9rem)',
                  color: 'var(--text-secondary)',
                  lineHeight: '1.5',
                }}>
                  <strong style={{ color: 'var(--accent)' }}>Note:</strong> These recordings are from the International Dialects of English Archive (IDEA) and feature authentic Delaware County native speakers.
                </p>
              </div>
            </section>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer style={{
        marginTop: '3rem',
        padding: '2rem 1.5rem',
        borderTop: '1px solid var(--border)',
        background: 'rgba(0, 0, 0, 0.2)',
        textAlign: 'center',
      }}>
        <p style={{
          margin: 0,
          color: 'var(--text-secondary)',
          fontSize: '0.9rem',
        }}>
          Based on linguistic research by William Labov • Audio samples from <a 
            href="https://www.dialectsarchive.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: 'var(--accent)',
              textDecoration: 'none',
            }}
          >IDEA</a>
        </p>
      </footer>

      {/* Custom CSS for range input styling + MOBILE RESPONSIVE */}
      <style>{`
        /* Global Box Sizing Fix */
        *, *::before, *::after {
          box-sizing: border-box;
        }

        /* Range Input Styling */
        input[type="range"]::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: var(--accent);
          cursor: pointer;
          box-shadow: 0 2px 8px rgba(139, 92, 246, 0.5);
          transition: all 0.2s;
        }
        
        input[type="range"]::-webkit-slider-thumb:hover {
          transform: scale(1.15);
          box-shadow: 0 4px 12px rgba(139, 92, 246, 0.7);
        }
        
        input[type="range"]::-moz-range-thumb {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: var(--accent);
          cursor: pointer;
          border: none;
          box-shadow: 0 2px 8px rgba(139, 92, 246, 0.5);
          transition: all 0.2s;
        }
        
        input[type="range"]::-moz-range-thumb:hover {
          transform: scale(1.15);
          box-shadow: 0 4px 12px rgba(139, 92, 246, 0.7);
        }
        
        audio::-webkit-media-controls-panel {
          background-color: rgba(0, 0, 0, 0.3);
        }

        /* Mobile Responsive Grid */
        .main-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: clamp(1.25rem, 3vw, 2rem);
          grid-template-areas:
            "input output"
            "features audio";
        }

        .input-section {
          grid-area: input;
        }

        .output-section {
          grid-area: output;
        }

        .features-section {
          grid-area: features;
        }

        .audio-section {
          grid-area: audio;
        }

        /* Tablet and below - stack layout with proper mobile order */
        @media (max-width: 1024px) {
          .main-grid {
            grid-template-columns: 1fr;
            gap: clamp(1rem, 2vw, 1.5rem);
            grid-template-areas:
              "input"
              "output"
              "features"
              "audio";
          }
        }

        /* Mobile - smaller spacing and optimizations */
        @media (max-width: 640px) {
          .main-grid {
            gap: 1rem;
          }
          
          /* Smaller headers on mobile */
          h1 {
            font-size: 1.75rem !important;
          }
          
          h2 {
            font-size: 1.1rem !important;
          }
          
          /* Better touch targets */
          button {
            min-height: 44px;
            min-width: 44px;
          }
          
          input[type="checkbox"] {
            width: 24px !important;
            height: 24px !important;
          }
          
          /* Feature toggles - stack on mobile */
          .feature-grid {
            grid-template-columns: 1fr !important;
          }

          /* Optimize tab scrolling on mobile */
          .output-section [style*="overflowX"] {
            scrollbar-width: none;
            -ms-overflow-style: none;
          }
          
          .output-section [style*="overflowX"]::-webkit-scrollbar {
            display: none;
          }
        }

        /* Very small mobile screens */
        @media (max-width: 400px) {
          .main-grid {
            gap: 0.75rem;
          }
        }
      `}</style>
    </div>
  );
}
