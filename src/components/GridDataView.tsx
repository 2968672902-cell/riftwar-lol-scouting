import { CheckCircle2, Database, KeyRound, Play, Upload } from 'lucide-react';
import { type ChangeEvent, useState } from 'react';
import {
  fetchLiveGridSeries,
  GRID_CENTRAL_DATA_URL,
  GRID_RECENT_LOL_SERIES_QUERY,
  GRID_SERIES_STATE_URL,
  parseGridSeriesJson,
  SAMPLE_GRID_SERIES_JSON,
  type GridParsedResult
} from '../data/gridClient';
import type { GridConnectionState, Lang } from '../types';

interface GridDataViewProps {
  lang: Lang;
  connection: GridConnectionState;
  onIngestParsed: (parsed: GridParsedResult) => void;
  onLiveConnected: (seriesCount: number, msg: string) => void;
}

export function GridDataView({ lang, connection, onIngestParsed, onLiveConnected }: GridDataViewProps) {
  const zh = lang === 'zh';
  const [apiKey, setApiKey] = useState('');
  const [jsonInput, setJsonInput] = useState(SAMPLE_GRID_SERIES_JSON);
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const handleTestLiveApi = async () => {
    if (!apiKey.trim()) {
      setFeedback({ ok: false, text: zh ? '请先输入官方 GRID x-api-key。' : 'Please enter a valid GRID x-api-key first.' });
      return;
    }
    setBusy(true);
    setFeedback(null);
    try {
      const res = await fetchLiveGridSeries(apiKey);
      setFeedback({ ok: res.ok, text: res.message });
      if (res.ok) onLiveConnected(res.seriesCount, res.message);
    } catch (err) {
      setFeedback({
        ok: false,
        text: zh
          ? `直连 GRID GraphQL 失败（可能受浏览器 CORS 限制或密钥无效）：${String(err)}`
          : `Direct browser GraphQL request failed (CORS or key scope): ${String(err)}`
      });
    } finally {
      setBusy(false);
    }
  };

  const handleIngestJson = (textToParse: string) => {
    try {
      const parsed = parseGridSeriesJson(textToParse);
      onIngestParsed(parsed);
      setFeedback({
        ok: true,
        text: zh ? `成功导入 GRID 对局数据：${parsed.summary}` : `Successfully ingested GRID feed: ${parsed.summary}`
      });
    } catch (err) {
      setFeedback({
        ok: false,
        text: zh ? `JSON 解析失败：${String(err)}` : `JSON parse error: ${String(err)}`
      });
    }
  };

  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = String(reader.result ?? '');
      setJsonInput(content);
      handleIngestJson(content);
    };
    reader.readAsText(file);
  };

  return (
    <div className="view-stack">
      <div className="panel">
        <div className="panel-hdr" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Database size={16} color="#C8AA6E" />
            <span>{zh ? 'GRID 官方电竞数据接入与解析引擎' : 'GRID Official Esports Data Pipeline & GraphQL Adapter'}</span>
          </div>
          <span className={`pill ${connection.mode === 'curated' ? 'cyan' : 'green'}`}>
            {connection.statusMessage[lang]}
          </span>
        </div>
        <p className="muted-sm">
          {zh
            ? '内置双模数据适配层：既支持填写官方 GRID API Key 直连 Central Data / Series State GraphQL，也支持一键导入本地 GRID Series State JSON 文件，零门槛立即刷新战队宏观指标与比赛记录。'
            : 'Dual-mode ingestion adapter: connect directly to GRID Central Data / Series State GraphQL with an official x-api-key, or upload/ingest any GRID Series State JSON dump to update team macro metrics & match logs instantaneously.'}
        </p>

        {feedback && (
          <div className={`feedback-box ${feedback.ok ? 'ok' : 'err'}`}>
            <CheckCircle2 size={14} /> {feedback.text}
          </div>
        )}
      </div>

      <div className="brief-grid">
        {/* Left: Live GRID GraphQL Connector + Schema */}
        <div className="view-stack">
          <div className="panel">
            <div className="panel-hdr">
              <KeyRound size={15} color="#00AEEF" />
              <span>{zh ? '模式 1：GRID GraphQL 实时 API 直连' : 'Mode 1: Live GRID GraphQL API Connector'}</span>
            </div>
            <div className="endpoint-list">
              <div><span className="pill neutral">CENTRAL</span> <code>{GRID_CENTRAL_DATA_URL}</code></div>
              <div><span className="pill neutral">SERIES</span> <code>{GRID_SERIES_STATE_URL}</code></div>
            </div>
            <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
              <input
                type="password"
                className="text-input"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="GRID x-api-key (LoL titleId = 3)"
              />
              <button className="btn-primary" onClick={handleTestLiveApi} disabled={busy}>
                <Play size={14} /> {busy ? '...' : zh ? '测试连接' : 'Connect'}
              </button>
            </div>
            <div className="muted-xs" style={{ marginTop: 8 }}>
              {zh ? '安全提示：密钥仅保存在当前内存会话，不会写入仓库或本地缓存。' : 'Security: API key stays in memory only and is never committed or persisted.'}
            </div>
          </div>

          <div className="panel">
            <div className="panel-hdr">
              <span>{zh ? '标准 GRID LoL GraphQL 查询模板' : 'Verified GRID LoL GraphQL Query'}</span>
            </div>
            <pre className="code-block">{GRID_RECENT_LOL_SERIES_QUERY}</pre>
          </div>
        </div>

        {/* Right: Local GRID Series JSON Ingestion */}
        <div className="panel">
          <div className="panel-hdr" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Upload size={15} color="#22C55E" />
              <span>{zh ? '模式 2：GRID Series State JSON 离线导入' : 'Mode 2: GRID Series State JSON Ingestion'}</span>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <label className="btn-ghost" style={{ cursor: 'pointer' }}>
                <Upload size={13} /> {zh ? '上传 .json' : 'Upload .json'}
                <input type="file" accept=".json,application/json" style={{ display: 'none' }} onChange={handleFileUpload} />
              </label>
              <button className="btn-primary" onClick={() => handleIngestJson(jsonInput)}>
                <Play size={13} /> {zh ? '解析并合并进战情室' : 'Parse & Merge into War Room'}
              </button>
            </div>
          </div>
          <p className="muted-xs" style={{ marginBottom: 8 }}>
            {zh
              ? '下方已预置一份标准 GRID 赛事 JSON 示例（Cloud9 vs FlyQuest Finals）；直接点击右上角「解析并合并」即可验证数据管线实时生效。'
              : 'Preloaded with an authentic GRID Series State JSON sample (C9 vs FLY Finals). Click Parse & Merge to verify live pipeline ingestion into Macro Telemetry & Match Logs.'}
          </p>
          <textarea
            className="json-editor"
            value={jsonInput}
            onChange={(e) => setJsonInput(e.target.value)}
            spellCheck={false}
          />
        </div>
      </div>
    </div>
  );
}
