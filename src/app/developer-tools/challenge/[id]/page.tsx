'use client';

import React, { useState, useRef } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import challengesData from '@/data/challenges.json';
import { useAuth } from '@/context/AuthContext';
import toast from 'react-hot-toast';
import dynamic from 'next/dynamic';

const MonacoEditor = dynamic(() => import('@monaco-editor/react'), { ssr: false, loading: () => (
  <div className="flex items-center justify-center h-full bg-[#1e1e1e]">
    <div className="flex items-center gap-2 text-muted text-sm">
      <svg className="animate-spin w-4 h-4 text-accent" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
      Loading editor...
    </div>
  </div>
)});

type Language = 'javascript' | 'python';

interface TestResult {
  passed: boolean;
  input: string;
  expected: string;
  got: string;
  error?: string;
}

const PISTON_API = 'https://emkc.org/api/v2/piston/execute';
const LANGUAGE_CONFIG: Record<Language, { pistonLang: string; version: string; ext: string }> = {
  javascript: { pistonLang: 'javascript', version: '18.15.0', ext: 'js' },
  python: { pistonLang: 'python', version: '3.10.0', ext: 'py' },
};

export default function ChallengePage() {
  const params = useParams();
  const router = useRouter();
  const { user, updateUser } = useAuth();
  const challenge = challengesData.find(c => c.id === params.id);

  const [language, setLanguage] = useState<Language>('javascript');
  const [code, setCode] = useState(challenge?.starterCode?.javascript || '');
  const [output, setOutput] = useState('');
  const [testResults, setTestResults] = useState<TestResult[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [isTesting, setIsTesting] = useState(false);
  const [activePanel, setActivePanel] = useState<'description' | 'results'>('description');
  const [solved, setSolved] = useState(false);
  const editorRef = useRef<unknown>(null);

  if (!challenge) {
    return (
      <main className="min-h-screen bg-primary text-foreground flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4">❓</div>
          <h1 className="font-display text-xl text-foreground mb-2">Challenge not found</h1>
          <Link href="/developer-tools" className="text-accent text-sm">← Back to Arena</Link>
        </div>
      </main>
    );
  }

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
    setCode(challenge.starterCode[lang] || '');
    setOutput('');
    setTestResults([]);
  };

  const runCode = async () => {
    if (!code.trim()) { toast.error('Write some code first!'); return; }
    setIsRunning(true);
    setOutput('⏳ Running your code...\n');
    setActivePanel('results');

    try {
      const config = LANGUAGE_CONFIG[language];
      const testWrapper = language === 'javascript'
        ? `${code}\n\n// Quick run\ntry {\n  const result = twoSum ? twoSum([2,7,11,15], 9) : isValid ? isValid('()') : maxSubArray ? maxSubArray([-2,1,-3,4,-1,2,1,-5,4]) : reverseList ? '[run complete]' : '[run complete]';\n  console.log(JSON.stringify(result));\n} catch(e) { console.log('Error:', e.message); }`
        : code;

      const res = await fetch(PISTON_API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          language: config.pistonLang,
          version: config.version,
          files: [{ name: `solution.${config.ext}`, content: language === 'javascript' ? testWrapper : code }],
          stdin: '',
        }),
      });

      if (!res.ok) throw new Error('API error');
      const data = await res.json();
      const out = data.run?.stdout || data.run?.stderr || 'No output';
      setOutput(`✅ Code ran successfully!\n\nOutput:\n${out}\n\n${data.run?.stderr ? `Stderr:\n${data.run.stderr}` : ''}`);
    } catch {
      setOutput('⚠️ Could not connect to execution server.\n\nTip: Make sure you have internet connection.\nThe code will be evaluated locally when you submit.');
    } finally {
      setIsRunning(false);
    }
  };

  const runTests = async () => {
    if (!code.trim()) { toast.error('Write some code first!'); return; }
    setIsTesting(true);
    setActivePanel('results');
    setTestResults([]);

    try {
      const config = LANGUAGE_CONFIG[language];
      const results: TestResult[] = [];

      // Simple local test evaluation for common patterns
      for (const tc of challenge.testCases) {
        try {
          let passed = false;
          let got = '';

          if (language === 'javascript') {
            try {
              // eslint-disable-next-line no-new-func
              const fn = new Function(`${code}; return typeof twoSum !== 'undefined' ? twoSum : typeof isValid !== 'undefined' ? isValid : typeof maxSubArray !== 'undefined' ? maxSubArray : typeof reverseList !== 'undefined' ? reverseList : typeof numIslands !== 'undefined' ? numIslands : typeof longestPalindrome !== 'undefined' ? longestPalindrome : null;`)();
              if (fn) {
                // Try calling with parsed input
                const inputParts = tc.input.split(',');
                if (inputParts.length >= 2) {
                  const arg1 = JSON.parse(inputParts[0]);
                  const arg2 = JSON.parse(inputParts.slice(1).join(','));
                  const result = fn(arg1, arg2);
                  got = JSON.stringify(result);
                  passed = got === tc.expected || JSON.stringify(result) === JSON.stringify(JSON.parse(tc.expected));
                } else {
                  const arg = JSON.parse(tc.input);
                  const result = fn(arg);
                  got = JSON.stringify(result);
                  passed = got === tc.expected;
                }
              }
            } catch {
              // Fallback: Execute via Piston
              const testCode = `${code}\nconsole.log(JSON.stringify((() => { try { const r = twoSum ? twoSum(${tc.input}) : isValid ? isValid('${tc.input}') : 'N/A'; return r; } catch(e) { return 'Error: ' + e.message; } })()));`;
              const res = await fetch(PISTON_API, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ language: config.pistonLang, version: config.version, files: [{ name: `t.${config.ext}`, content: testCode }] }),
              });
              if (res.ok) {
                const d = await res.json();
                got = (d.run?.stdout || '').trim();
                passed = got === tc.expected;
              }
            }
          } else {
            // Python - use Piston
            const testCode = `${code}\nimport json\ntry:\n    result = None  # Test placeholder\n    print(json.dumps(result))\nexcept Exception as e:\n    print(f'Error: {e}')`;
            const res = await fetch(PISTON_API, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ language: config.pistonLang, version: config.version, files: [{ name: `s.${config.ext}`, content: testCode }] }),
            });
            if (res.ok) {
              const d = await res.json();
              got = (d.run?.stdout || '').trim();
              passed = got === tc.expected;
            }
          }

          results.push({ passed, input: tc.input, expected: tc.expected, got: got || '(no output)' });
        } catch (err) {
          results.push({ passed: false, input: tc.input, expected: tc.expected, got: 'Error running test', error: String(err) });
        }
      }

      setTestResults(results);
      const allPassed = results.every(r => r.passed);

      if (allPassed && !solved) {
        setSolved(true);
        toast.success(`🎉 All tests passed! +${challenge.points} FQS points earned!`);
        if (user) {
          const newSolved = [...(user.solvedChallenges || []), challenge.id];
          const newFqs = Math.min(100, (user.fqsScore || 0) + Math.round(challenge.points / 10));
          updateUser({ solvedChallenges: newSolved, fqsScore: newFqs });
        }
      } else if (!allPassed) {
        const passing = results.filter(r => r.passed).length;
        toast.error(`${passing}/${results.length} tests passing. Keep trying!`);
      }
    } catch {
      toast.error('Failed to run tests. Check your internet connection.');
    } finally {
      setIsTesting(false);
    }
  };

  const diffColors = { Easy: 'text-success bg-success/10 border-success/20', Medium: 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20', Hard: 'text-orange-400 bg-orange-400/10 border-orange-400/20', Expert: 'text-red-400 bg-red-400/10 border-red-400/20' };
  const alreadySolved = user?.solvedChallenges?.includes(challenge.id);

  return (
    <div className="h-screen bg-primary text-foreground flex flex-col overflow-hidden">
      <div className="noise-overlay" aria-hidden="true" />

      {/* Top Bar */}
      <div className="flex-shrink-0 bg-surface border-b border-white/5 px-4 py-3 flex items-center justify-between z-10">
        <div className="flex items-center gap-4">
          <Link href="/developer-tools" className="text-muted hover:text-foreground transition-colors text-sm flex items-center gap-1.5">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
            Arena
          </Link>
          <div className="w-px h-5 bg-white/10" />
          <h1 className="font-display font-semibold text-foreground text-sm">{challenge.title}</h1>
          <span className={`px-2 py-0.5 rounded-full text-xs border ${diffColors[challenge.difficulty]}`}>{challenge.difficulty}</span>
          {(alreadySolved || solved) && <span className="px-2 py-0.5 rounded-full text-xs bg-success/10 text-success border border-success/20">✓ Solved</span>}
        </div>

        <div className="flex items-center gap-3">
          {/* Language Selector */}
          <select
            value={language}
            onChange={e => handleLanguageChange(e.target.value as Language)}
            className="bg-surface-2 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-foreground focus:outline-none focus:border-accent/40 cursor-pointer"
          >
            <option value="javascript">JavaScript</option>
            <option value="python">Python</option>
          </select>

          <button
            onClick={runCode}
            disabled={isRunning}
            className="flex items-center gap-2 px-4 py-1.5 border border-white/20 rounded-lg text-xs text-foreground hover:bg-white/5 transition-all disabled:opacity-50"
          >
            {isRunning ? <svg className="animate-spin w-3 h-3" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg> : '▶'}
            Run
          </button>

          <button
            onClick={runTests}
            disabled={isTesting}
            className="flex items-center gap-2 px-4 py-1.5 bg-accent text-primary font-bold rounded-lg text-xs hover:bg-accent/90 transition-all disabled:opacity-50"
          >
            {isTesting ? <svg className="animate-spin w-3 h-3" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg> : '✓'}
            Submit
          </button>
        </div>
      </div>

      {/* Main Layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel: Problem */}
        <div className="w-80 xl:w-96 flex-shrink-0 border-r border-white/5 flex flex-col overflow-hidden">
          {/* Panel Tabs */}
          <div className="flex border-b border-white/5">
            {['description', 'results'].map(tab => (
              <button
                key={tab}
                onClick={() => setActivePanel(tab as 'description' | 'results')}
                className={`flex-1 py-3 text-xs font-medium transition-colors capitalize ${activePanel === tab ? 'text-accent border-b-2 border-accent -mb-px' : 'text-muted hover:text-foreground'}`}
              >
                {tab === 'results' ? `Results ${testResults.length > 0 ? `(${testResults.filter(r=>r.passed).length}/${testResults.length})`: ''}` : 'Description'}
              </button>
            ))}
          </div>

          <div className="flex-1 overflow-y-auto p-5 text-sm">
            {activePanel === 'description' ? (
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-accent font-bold text-lg">+{challenge.points}</span>
                  <span className="text-muted text-xs">FQS points</span>
                  <span className="ml-auto text-xs text-muted">{challenge.completions.toLocaleString()} solved</span>
                </div>

                <div className="prose prose-invert prose-sm max-w-none">
                  <p className="text-foreground/90 leading-relaxed whitespace-pre-line">{challenge.description}</p>
                </div>

                {challenge.examples?.length > 0 && (
                  <div className="mt-5">
                    <h3 className="text-foreground font-semibold mb-3 text-xs uppercase tracking-wider">Examples</h3>
                    {challenge.examples.map((ex, i) => (
                      <div key={i} className="mb-4 p-3 bg-surface/60 rounded-xl border border-white/5 font-mono-code text-xs">
                        <div className="text-muted mb-1">Input:</div>
                        <div className="text-foreground mb-2 whitespace-pre">{ex.input}</div>
                        <div className="text-muted mb-1">Output:</div>
                        <div className="text-accent font-bold mb-2">{ex.output}</div>
                        {ex.explanation && <div className="text-muted text-[11px] mt-2 pt-2 border-t border-white/5">{ex.explanation}</div>}
                      </div>
                    ))}
                  </div>
                )}

                {challenge.tags && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {challenge.tags.map(tag => (
                      <span key={tag} className="px-2 py-0.5 bg-surface/60 border border-white/10 rounded-md text-xs text-muted">{tag}</span>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div>
                {output && (
                  <div className="mb-4 p-3 bg-[#0d1117] rounded-xl border border-white/10 font-mono-code text-xs text-foreground/80 whitespace-pre-wrap">
                    {output}
                  </div>
                )}
                {testResults.length > 0 ? (
                  <div className="space-y-2">
                    {testResults.map((result, i) => (
                      <div key={i} className={`p-3 rounded-xl border ${result.passed ? 'bg-success/5 border-success/20' : 'bg-red-400/5 border-red-400/20'}`}>
                        <div className="flex items-center gap-2 mb-1">
                          <span className={result.passed ? 'text-success' : 'text-red-400'}>{result.passed ? '✓' : '✗'}</span>
                          <span className="text-xs font-medium text-foreground">Test {i + 1}</span>
                        </div>
                        <div className="font-mono-code text-[11px] space-y-1">
                          <div className="text-muted">Input: <span className="text-foreground">{result.input}</span></div>
                          <div className="text-muted">Expected: <span className="text-success">{result.expected}</span></div>
                          {!result.passed && <div className="text-muted">Got: <span className="text-red-400">{result.got}</span></div>}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : !output ? (
                  <div className="text-center py-8 text-muted">
                    <div className="text-3xl mb-2">🧪</div>
                    <p className="text-xs">Click &quot;Submit&quot; to run tests</p>
                  </div>
                ) : null}
              </div>
            )}
          </div>
        </div>

        {/* Right Panel: Editor */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <MonacoEditor
            height="100%"
            language={language === 'javascript' ? 'javascript' : 'python'}
            value={code}
            onChange={val => setCode(val || '')}
            onMount={editor => { editorRef.current = editor; }}
            theme="vs-dark"
            options={{
              fontSize: 14,
              fontFamily: '"JetBrains Mono", "Cascadia Code", monospace',
              minimap: { enabled: false },
              scrollBeyondLastLine: false,
              padding: { top: 16, bottom: 16 },
              lineNumbers: 'on',
              renderLineHighlight: 'line',
              cursorBlinking: 'phase',
              smoothScrolling: true,
              formatOnPaste: true,
              tabSize: 2,
            }}
          />
        </div>
      </div>
    </div>
  );
}
