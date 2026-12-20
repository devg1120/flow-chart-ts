import { For, createMemo, createSignal } from 'solid-js';
import { FlowchartSvg } from './components/FlowchartSvg';
import { FLOWCHART_SAMPLES } from './flowchart/samples';

export default function App() {
  const [selectedId, setSelectedId] = createSignal(FLOWCHART_SAMPLES[0].id);
  const [dsl, setDsl] = createSignal(FLOWCHART_SAMPLES[0].code);

  const currentSample = createMemo(
    () => FLOWCHART_SAMPLES.find((s) => s.id === selectedId()) ?? FLOWCHART_SAMPLES[0]
  );

  const handleSelectSample = (nextId: string) => {
    const found = FLOWCHART_SAMPLES.find((s) => s.id === nextId);
    if (!found) return;
    setSelectedId(found.id);
    setDsl(found.code);
  };

  const handleReset = () => {
    setDsl(currentSample().code);
  };

  return (
    <div
      style={{
        display: 'flex',
        'flex-direction': 'column',
        gap: '12px',
        padding: '16px',
        'max-width': '1400px',
        margin: '0 auto',
      }}
    >
      {/* ヘッダー・サンプルセレクタ */}
      <div
        style={{
          display: 'flex',
          'flex-wrap': 'wrap',
          'align-items': 'center',
          gap: '12px',
          padding: '10px 14px',
          background: '#f8fafc',
          border: '1px solid #e2e8f0',
          'border-radius': '8px',
        }}
      >
        <label style={{ display: 'flex', 'align-items': 'center', gap: '8px', 'font-weight': '600' }}>
          <span>サンプル:</span>
          <select
            value={selectedId()}
            onChange={(e) => handleSelectSample(e.currentTarget.value)}
            style={{
              padding: '6px 10px',
              'border-radius': '6px',
              border: '1px solid #cbd5e1',
              background: '#ffffff',
              'font-size': '14px',
            }}
          >
            <For each={FLOWCHART_SAMPLES}>
              {(sample) => <option value={sample.id}>{sample.title}</option>}
            </For>
          </select>
        </label>

        <button
          type="button"
          onClick={handleReset}
          style={{
            padding: '6px 12px',
            'border-radius': '6px',
            border: '1px solid #cbd5e1',
            background: '#ffffff',
            cursor: 'pointer',
            'font-size': '13px',
          }}
        >
          初期状態に戻す
        </button>

        <span style={{ color: '#475569', 'font-size': '13px' }}>
          {currentSample().description}
        </span>
      </div>

      {/* エディタ & プレビュー */}
      <div
        style={{
          display: 'grid',
          'grid-template-columns': 'minmax(320px, 1fr) minmax(400px, 1.4fr)',
          gap: '16px',
          'align-items': 'start',
        }}
      >
        <textarea
          rows={18}
          value={dsl()}
          onInput={(e) => setDsl(e.currentTarget.value)}
          spellcheck={false}
          style={{
            width: '100%',
            'box-sizing': 'border-box',
            padding: '12px',
            'font-family': 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
            'font-size': '13px',
            'line-height': '1.5',
            'border-radius': '8px',
            border: '1px solid #cbd5e1',
            resize: 'vertical',
          }}
        />

        <div
          style={{
            padding: '16px',
            background: '#ffffff',
            border: '1px solid #e2e8f0',
            'border-radius': '8px',
            overflow: 'auto',
          }}
        >
          <FlowchartSvg code={dsl()} />
        </div>
      </div>
    </div>
  );
}

