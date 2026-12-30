// Bundled into dsh-macos27-theme: the My Plugins workbench (adapted from dsh-plugin-stack).
function MyPluginsWorkbench(require) {
    const React = require('react');
    const h = React.createElement;
    const { useEffect, useMemo, useRef, useState, useCallback } = React;

    const CSS = /*__CSS__*/;
    const ZH_COPY = /*__ZH_COPY__*/;
    const NS = 'dsh-plugin-stack';
    const SELF = 'dsh-macos27-theme';
    const PREF_KEY = 'dsh-plugin-stack.prefs.v2';

    const FILTERS = [
      ['all', '全部'],
      ['updates', '可更新'],
      ['latest', '已是最新'],
      ['disabled', '已停用'],
      ['invalid', '异常'],
    ];
    const TILE_TONES = ['#e9e6df', '#e6efe8', '#f1e8de', '#e9eaf6', '#f3e5ea', '#e4eff2'];
    const INSPECT_PROBLEM = {
      'invalid-spec': '地址格式无效',
      'already-installed': '这个包已经安装',
      'not-found': 'registry 里找不到这个包',
      'not-a-package': '不是一个 npm 包',
      'not-a-bundle': '没有声明 DSH 组合包',
      'network': '访问 registry 的网络失败',
      'unknown': '未知错误',
    };

    const ICONS = {
      layers: '<path d="m12 2 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5"/><path d="m3 17 9 5 9-5"/>',
      search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
      plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
      refresh: '<path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/>',
      arrowRight: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
      arrowLeft: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
      arrowUp: '<path d="M12 19V5"/><path d="m5 12 7-7 7 7"/>',
      trash: '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><path d="M10 11v6"/><path d="M14 11v6"/>',
      check: '<path d="M20 6 9 17l-5-5"/>',
      x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
      info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
      shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
      clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
      download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
      alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
      power: '<path d="M18.36 6.64a9 9 0 1 1-12.73 0"/><path d="M12 2v10"/>',
      package: '<path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
    };

    const pad2 = (n) => String(n).padStart(2, '0');
    const sleep = (ms) => new Promise((resolve) => window.setTimeout(resolve, ms));

    function PsIcon(props) {
      const style = props.style ? Object.assign({ width: props.size || 18, height: props.size || 18 }, props.style) : { width: props.size || 18, height: props.size || 18 };
      return h('span', {
        className: 'ps-icon' + (props.className ? ' ' + props.className : ''),
        'aria-hidden': 'true',
        style,
        dangerouslySetInnerHTML: { __html: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + (ICONS[props.name] || ICONS.info) + '</svg>' },
      });
    }

    function pickText(value) {
      if (typeof value === 'string') return value;
      if (value && typeof value === 'object') {
        const keys = Object.keys(value);
        const zh = keys.find((key) => /^zh/i.test(key) && typeof value[key] === 'string' && value[key]);
        if (zh) return value[zh];
        if (typeof value.en === 'string' && value.en) return value.en;
        for (const key of keys) if (typeof value[key] === 'string' && value[key]) return value[key];
      }
      return '';
    }

    function zhCopyOf(bundle) {
      if (!bundle || typeof bundle.name !== 'string') return null;
      const copy = ZH_COPY[bundle.name];
      return copy && copy.chineseName && copy.introZh ? copy : null;
    }

    function hasCjk(value) {
      return /[\u3400-\u9fff]/.test(String(value || ''));
    }

    function baseTitleOf(bundle) {
      return pickText(bundle.meta && bundle.meta.title) || bundle.name;
    }

    function titleOf(bundle) {
      const base = baseTitleOf(bundle);
      const copy = zhCopyOf(bundle);
      if (!copy || hasCjk(base)) return base;
      return base + ' ' + copy.chineseName;
    }

    function descOf(bundle) {
      return pickText(bundle.meta && bundle.meta.description) || bundle.description || '';
    }

    function introOf(bundle) {
      const copy = zhCopyOf(bundle);
      return copy ? copy.introZh : descOf(bundle);
    }

    function tileTone(name) {
      let hash = 0;
      for (let i = 0; i < String(name).length; i += 1) hash = (hash * 31 + String(name).charCodeAt(i)) >>> 0;
      return TILE_TONES[hash % TILE_TONES.length];
    }

    function fmtDate(value) {
      if (!value) return '—';
      const date = new Date(value);
      if (Number.isNaN(date.getTime())) return '—';
      return date.getFullYear() + '.' + pad2(date.getMonth() + 1) + '.' + pad2(date.getDate());
    }

    function fmtChecked(timestamp) {
      if (!timestamp) return '尚未检查';
      const date = new Date(timestamp);
      if (Number.isNaN(date.getTime())) return '尚未检查';
      const now = new Date();
      const time = pad2(date.getHours()) + ':' + pad2(date.getMinutes());
      if (date.toDateString() === now.toDateString()) return '今天 ' + time;
      return pad2(date.getMonth() + 1) + '月' + date.getDate() + '日 ' + time;
    }

    function formatError(error) {
      if (!error) return '未知错误';
      if (typeof error === 'string') return error;
      if (typeof error.message === 'string' && error.message) return error.message;
      try { return JSON.stringify(error); } catch (inner) { return String(error); }
    }

    function issueText(issue) {
      if (!issue) return '';
      return String(issue.code || 'ERROR') + (issue.diagnostic ? '：' + issue.diagnostic : '');
    }

    function changeSummary(result) {
      if (!result) return '完成';
      if (result.error) return '失败（' + issueText(result.error) + '）';
      if (result.changed === false) return '没有变更';
      switch (result.application) {
        case 'applied': return '已生效';
        case 'restart-required': return '已保存，重启 DSH 后生效' + (result.restartReason ? '（' + result.restartReason + '）' : '');
        case 'overridden': return '已保存，但被更高优先级的配置覆盖';
        case 'failed': return '已保存但未生效，请查看左侧「插件」页中的诊断';
        case 'cancelled': return '已取消';
        default: return result.application ? String(result.application) : '完成';
      }
    }

    async function unwrapRemote(call) {
      const answer = await call;
      if (answer && typeof answer === 'object' && answer.ok === false) {
        const info = answer.error || {};
        const message = typeof info.message === 'string' && info.message ? info.message : formatError(info);
        const failure = new Error(message);
        if (info.code) failure.code = info.code;
        throw failure;
      }
      if (answer && typeof answer === 'object' && answer.ok === true) return answer.value;
      return answer;
    }

    function phaseLabel(phase) {
      switch (phase) {
        case 'active': return '运行中';
        case 'failed': return '启动失败';
        case 'loading': return '加载中';
        case 'pending': return '等待启动';
        case 'unloading': return '卸载中';
        case null:
        case undefined: return '未挂载';
        default: return String(phase);
      }
    }

    function availabilityLabel(bundle) {
      if (bundle.availability === 'installation') return '随 DSH 安装';
      if (bundle.availability === 'profile') return 'Profile 依赖';
      return '未安装';
    }

    function issuesOf(bundle, pluginByEntry) {
      const failed = [];
      for (const row of bundle.rows || []) {
        if (!row.entryId) continue;
        const entry = pluginByEntry.get(row.entryId);
        if (entry && entry.fiberPhase === 'failed') failed.push(entry);
      }
      return { error: bundle.error || null, failed };
    }

    function Tile(props) {
      const bundle = props.bundle;
      const size = props.size === 'large' ? 58 : 46;
      const icon = bundle.meta && bundle.meta.icon;
      if (icon) {
        return h('span', { className: 'ps-tile ps-tile-img' + (props.size === 'large' ? ' ps-tile-large' : ''), style: { width: size, height: size } },
          h('img', { src: icon, alt: '', width: size - 16, height: size - 16 }));
      }
      return h('span', { className: 'ps-tile' + (props.size === 'large' ? ' ps-tile-large' : ''), style: { background: tileTone(bundle.name), width: size, height: size } },
        h(PsIcon, { name: 'package', size: props.size === 'large' ? 28 : 23 }));
    }

    function EmptyState(props) {
      return h('div', { className: 'ps-empty' },
        h('span', { className: 'ps-empty-mark' }, h(PsIcon, { name: props.icon || 'layers', size: 24 })),
        h('h2', { className: 'ps-empty-title' }, props.title),
        h('p', { className: 'ps-empty-copy' }, props.copy),
        props.action || null);
    }

    function Dialog(props) {
      const ref = useRef(null);
      useEffect(() => {
        const element = ref.current;
        if (element && !element.open) {
          try { element.showModal(); } catch (error) { /* a detached dialog cannot open */ }
        }
        return () => { if (element && element.open) element.close(); };
      }, []);
      return h('dialog', {
        ref,
        className: 'ps-dialog',
        'aria-modal': 'true',
        'aria-labelledby': props.labelledBy,
        onCancel: (event) => { event.preventDefault(); props.onClose(); },
        onClick: (event) => { if (event.target === event.currentTarget) props.onClose(); },
      }, h('div', { className: 'ps-dialog-inner' }, props.children));
    }

    function ConfirmDialog(props) {
      const modal = props.modal;
      return h(Dialog, { labelledBy: 'ps-confirm-title', onClose: props.onClose },
        h('div', { className: 'ps-dialog-body ps-confirm' },
          h('div', { className: 'ps-confirm-icon' + (modal.tone === 'danger' ? ' is-danger' : '') }, h(PsIcon, { name: modal.tone === 'danger' ? 'trash' : 'info', size: 20 })),
          h('div', { className: 'ps-confirm-copy' },
            h('p', { className: 'ps-eyebrow' }, modal.eyebrow || '确认操作'),
            h('h2', { id: 'ps-confirm-title', className: 'ps-dialog-title' }, modal.title),
            h('p', { className: 'ps-dialog-text' }, modal.copy),
            modal.note ? h('p', { className: 'ps-demo-note' }, h(PsIcon, { name: 'shield', size: 13 }), modal.note) : null),
          h('div', { className: 'ps-dialog-actions' },
            h('button', { type: 'button', className: 'ps-btn ps-btn-ghost', onClick: props.onClose }, '取消'),
            h('button', { type: 'button', className: 'ps-btn ' + (modal.tone === 'danger' ? 'ps-btn-danger' : 'ps-btn-primary'), onClick: props.onConfirm }, modal.confirmLabel || '确认'))));
    }

    function InstallDialog(props) {
      const pm = props.pm;
      const available = props.available || [];
      const [query, setQuery] = useState('');
      const [spec, setSpec] = useState('');
      const [lastSpec, setLastSpec] = useState(null);
      const [inspection, setInspection] = useState(null);
      const [inspecting, setInspecting] = useState(false);
      const [inspectError, setInspectError] = useState(null);
      const [installing, setInstalling] = useState(null);
      const [receipt, setReceipt] = useState(null);
      const [error, setError] = useState(null);
      const searchInput = useRef(null);

      useEffect(() => {
        const timer = window.setTimeout(() => { if (searchInput.current) searchInput.current.focus(); }, 60);
        return () => window.clearTimeout(timer);
      }, []);

      const needle = query.trim().toLowerCase();
      const shown = available.filter((bundle) => !needle || [titleOf(bundle), bundle.name, descOf(bundle), introOf(bundle)].join(' ').toLowerCase().includes(needle));

      async function runInspect() {
        const value = spec.trim();
        if (!value || inspecting || installing) return;
        setInspecting(true); setInspection(null); setInspectError(null); setError(null); setReceipt(null);
        try {
          const result = await unwrapRemote(pm.inspect(value, {}));
          setInspection(result);
        } catch (err) {
          setInspectError(formatError(err));
        } finally {
          setInspecting(false);
        }
      }

      async function runInstall(targetSpec, label, options) {
        if (installing || !targetSpec) return;
        const requestId = (window.crypto && typeof window.crypto.randomUUID === 'function')
          ? window.crypto.randomUUID()
          : ('ps-' + Date.now() + '-' + Math.random().toString(36).slice(2));
        setInstalling({ label, spec: targetSpec, requestId });
        setError(null); setReceipt(null);
        setLastSpec(targetSpec);
        try {
          const result = await unwrapRemote(pm.installBundle(targetSpec, Object.assign({ requestId }, options || {})));
          setReceipt(result);
          if (result && result.application === 'applied' && !result.error) setInspection(null);
          props.onChanged();
        } catch (err) {
          setError(formatError(err));
        } finally {
          setInstalling(null);
        }
      }

      async function cancelInstall() {
        if (!installing) return;
        try { await unwrapRemote(pm.cancelInstall(installing.requestId)); }
        catch (err) { setError(formatError(err)); }
      }

      async function approveBuilds() {
        if (!receipt || !receipt.pendingBuilds || !receipt.pendingBuilds.length || installing || !lastSpec) return;
        await runInstall(lastSpec, '批准构建脚本并重试', { approvedBuilds: receipt.pendingBuilds });
      }

      const receiptHealthy = receipt && !receipt.error && (receipt.application === 'applied' || receipt.application === 'restart-required');

      function renderReceipt() {
        if (!receipt || !receiptHealthy) return null;
        const name = receipt.bundle || lastSpec || '插件';
        return h('div', { className: 'ps-receipt', role: 'status' },
          h('span', { className: 'ps-receipt-check' }, h(PsIcon, { name: 'check', size: 17 })),
          h('div', { className: 'ps-receipt-copy' },
            h('strong', null, '已安装 ' + name + (receipt.version ? ' v' + receipt.version : '')),
            h('span', null, receipt.application === 'applied' ? '已写入 profile 并生效。' : '已写入 profile，重启 DSH 后生效。')));
      }

      function renderFailure() {
        if ((!receipt && !error) || receiptHealthy) return null;
        let detail = error || '';
        if (receipt) {
          if (receipt.error) detail = issueText(receipt.error);
          else if (receipt.application === 'cancelled') detail = '已取消，profile 已恢复。';
          else if (receipt.application === 'failed') detail = '已写入 profile，但应用失败；请查看左侧「插件」页的诊断。';
          else if (receipt.application === 'restart-required') detail = '重启 DSH 后生效。';
          else detail = '没有成功应用。';
        }
        const pending = receipt && Array.isArray(receipt.pendingBuilds) ? receipt.pendingBuilds : [];
        return h('div', { className: 'ps-spec-result is-bad', role: 'status' },
          h('strong', null, '安装未完成'),
          h('div', null, detail),
          pending.length ? h('div', null,
            h('div', null, 'pnpm 拦截了构建脚本：', h('code', null, pending.join(', '))),
            h('div', { style: { marginTop: '7px' } },
              h('button', { type: 'button', className: 'ps-btn ps-btn-danger-soft ps-btn-sm', disabled: Boolean(installing), onClick: approveBuilds }, installing ? '处理中…' : '允许这些构建脚本并重试'))) : null);
      }

      function renderInspection() {
        if (inspectError) return h('div', { className: 'ps-spec-result is-bad' }, '检查失败：' + inspectError);
        if (!inspection) return null;
        if (inspection.status !== 'accepted') {
          return h('div', { className: 'ps-spec-result is-bad' },
            h('strong', null, '不能安装：' + (INSPECT_PROBLEM[inspection.problem] || inspection.problem || '未知问题')),
            h('div', null, inspection.reason || ''));
        }
        const canInstall = inspection.bundle !== false;
        return h('div', { className: 'ps-spec-result ' + (canInstall ? 'is-good' : 'is-bad') },
          h('strong', null, (inspection.name || spec.trim()) + (inspection.version ? ' v' + inspection.version : '')),
          inspection.description ? h('div', null, inspection.description) : null,
          h('div', null, '类型：' + (inspection.kind || 'unknown') + ' · ' +
            (inspection.bundle === true ? '声明了 DSH 组合包' : inspection.bundle === false ? '没有声明 DSH 组合包' : '安装后才知道是否为组合包') +
            (inspection.registry ? ' · registry：' + inspection.registry : '')),
          canInstall ? h('div', { style: { marginTop: '8px' } },
            h('button', { type: 'button', className: 'ps-btn ps-btn-primary ps-btn-sm', disabled: Boolean(installing), onClick: () => runInstall(spec.trim(), inspection.name || spec.trim()) },
              h(PsIcon, { name: 'download', size: 14 }), installing ? '安装中…' : '安装这个包'))
            : h('div', { style: { marginTop: '6px' } }, '这个包没有 dsh.bundle 声明，不能作为 DSH 插件安装。'));
      }

      return h(Dialog, { labelledBy: 'ps-install-title', onClose: props.onClose },
        h('div', { className: 'ps-dialog-scroll' },
          h('div', { className: 'ps-install-head' },
            h('div', null,
              h('p', { className: 'ps-eyebrow' }, 'ADD PLUGINS / ' + pad2(available.length) + ' AVAILABLE'),
              h('h2', { id: 'ps-install-title', className: 'ps-dialog-title ps-dialog-title-lg' }, '给插件库添件新工具。'),
              h('p', { className: 'ps-dialog-text' }, '从官方按需目录一键安装，或输入 npm 包名 / Git 地址 / 本地目录，交给 DSH 插件管理器安装。安装会真实写入当前 profile。')),
            h('button', { type: 'button', className: 'ps-dialog-close', 'aria-label': '关闭获取插件窗口', onClick: props.onClose }, h(PsIcon, { name: 'x', size: 18 }))),
          installing ? h('div', { className: 'ps-localize-hint' },
            h(PsIcon, { name: 'download', size: 17 }),
            h('span', null, '正在安装 ' + installing.label + '，请稍候…'),
            h('button', { type: 'button', className: 'ps-btn ps-btn-ghost ps-btn-sm', onClick: cancelInstall }, '取消安装')) : null,
          renderReceipt(),
          renderFailure(),
          h('div', { className: 'ps-spec-panel' },
            h('p', { className: 'ps-eyebrow' }, 'INSTALL FROM SPEC'),
            h('p', { className: 'ps-dialog-text', style: { margin: '3px 0 8px' } }, '支持 npm 包名（可带 @版本）、GitHub / Git 地址、本地绝对路径与 tarball。先检查再安装，或直接安装已检查通过的包。'),
            h('div', { className: 'ps-spec-row' },
              h('input', {
                className: 'ps-spec-input', type: 'text', value: spec, placeholder: '例如 my-dsh-plugin 或 github:owner/repo',
                'aria-label': '包名或安装地址', onChange: (event) => { setSpec(event.target.value); setInspection(null); setInspectError(null); },
                onKeyDown: (event) => { if (event.key === 'Enter') { event.preventDefault(); runInspect(); } },
              }),
              h('button', { type: 'button', className: 'ps-btn ps-btn-ghost', disabled: !spec.trim() || inspecting || Boolean(installing), onClick: runInspect }, inspecting ? '检查中…' : '检查'),
              h('button', { type: 'button', className: 'ps-btn ps-btn-primary', disabled: !spec.trim() || inspecting || Boolean(installing), onClick: () => runInstall(spec.trim(), spec.trim()) }, h(PsIcon, { name: 'download', size: 15 }), installing ? '安装中…' : '直接安装')),
            renderInspection()),
          h('div', { className: 'ps-install-tools' },
            h('label', { className: 'ps-searchbox ps-install-search' },
              h(PsIcon, { name: 'search', size: 16 }),
              h('input', { ref: searchInput, type: 'text', value: query, onChange: (event) => setQuery(event.target.value), placeholder: '搜索官方按需插件', 'aria-label': '搜索官方按需插件' }),
              query ? h('button', { type: 'button', className: 'ps-search-clear', 'aria-label': '清除搜索', onClick: () => setQuery('') }, h(PsIcon, { name: 'x', size: 13 })) : null),
            h('span', { className: 'ps-install-count' }, shown.length + ' 个可安装')),
          shown.length ? h('div', { className: 'ps-install-grid' }, shown.map((bundle) => {
            const targetSpec = bundle.installTarget ? bundle.installTarget.spec : null;
            const busy = Boolean(installing) && installing.spec === targetSpec;
            return h('article', { key: bundle.name, className: 'ps-catalog-card' + (busy ? ' is-busy' : '') },
              h('div', { className: 'ps-catalog-head' },
                h(Tile, { bundle }),
                h('div', { className: 'ps-catalog-copy' },
                  h('div', { className: 'ps-catalog-name' }, titleOf(bundle)),
                  h('div', { className: 'ps-catalog-meta' }, (bundle.version ? 'v' + bundle.version + ' · ' : '') + bundle.name))),
              h('div', { className: 'ps-catalog-localize ps-catalog-native' }, introOf(bundle) || '官方按需插件'),
              h('div', { className: 'ps-catalog-foot' },
                h('span', { className: 'ps-catalog-category' }, bundle.official ? '官方按需' : '可安装'),
                h('button', {
                  type: 'button', className: 'ps-btn ps-btn-primary ps-btn-sm', disabled: Boolean(installing) || !targetSpec,
                  onClick: () => runInstall(targetSpec, titleOf(bundle)),
                }, busy ? h('span', { className: 'ps-spinner ps-spinner-light' }) : h(PsIcon, { name: 'download', size: 15 }), busy ? '安装中…' : '安装')));
          })) : h('div', { className: 'ps-install-empty' }, query ? '没有找到匹配的官方按需插件。' : '当前没有可一键安装的官方按需插件。'),
          error ? h('div', { className: 'ps-spec-result is-bad' }, h('strong', null, '调用失败'), h('div', null, error)) : null),
        h('div', { className: 'ps-dialog-foot' },
          h('span', null, '真实安装 · 由 DSH 插件管理器执行 pnpm 并应用 profile 变更'),
          h('span', { className: 'ps-dialog-foot-right' }, h(PsIcon, { name: 'shield', size: 13 }), '可能弹出构建脚本批准')));
    }

    function PluginStackPage(props) {
      const pm = props.pm;
      const [bundles, setBundles] = useState([]);
      const [plugins, setPlugins] = useState([]);
      const [loading, setLoading] = useState(true);
      const [refreshing, setRefreshing] = useState(false);
      const [loadError, setLoadError] = useState(null);
      const [loadedAt, setLoadedAt] = useState(null);
      const [versions, setVersions] = useState({});
      const [checking, setChecking] = useState(false);
      const [lastCheckedAt, setLastCheckedAt] = useState(null);
      const [autoCheck, setAutoCheck] = useState(() => {
        try { const raw = window.localStorage.getItem(PREF_KEY); if (raw) { const parsed = JSON.parse(raw); return parsed.autoCheck !== false; } } catch (error) { /* ignore */ }
        return true;
      });
      const [view, setView] = useState({ name: 'list' });
      const [filter, setFilter] = useState('all');
      const [query, setQuery] = useState('');
      const [sort, setSort] = useState('priority');
      const [modal, setModal] = useState(null);
      const [toast, setToast] = useState(null);
      const [busy, setBusy] = useState(null);
      const rootRef = useRef(null);
      const searchRef = useRef(null);
      const toastTimer = useRef(null);
      const autoTimer = useRef(null);
      const checkingRef = useRef(false);
      const bundlesRef = useRef(bundles);
      bundlesRef.current = bundles;

      useEffect(() => {
        try { window.localStorage.setItem(PREF_KEY, JSON.stringify({ autoCheck })); } catch (error) { /* ignore */ }
      }, [autoCheck]);

      useEffect(() => () => { window.clearTimeout(toastTimer.current); window.clearTimeout(autoTimer.current); }, []);

      const showToast = useCallback((text) => {
        window.clearTimeout(toastTimer.current);
        setToast({ id: Date.now(), text });
        toastTimer.current = window.setTimeout(() => setToast(null), 9000);
      }, []);

      const refresh = useCallback(async () => {
        setRefreshing(true);
        try {
          const [nextBundles, nextPlugins] = await Promise.all([unwrapRemote(pm.listBundles({})), unwrapRemote(pm.listPlugins())]);
          setBundles(Array.isArray(nextBundles) ? nextBundles : []);
          setPlugins(Array.isArray(nextPlugins) ? nextPlugins : []);
          setLoadError(null);
          setLoadedAt(Date.now());
        } catch (error) {
          setLoadError(formatError(error));
        } finally {
          setLoading(false);
          setRefreshing(false);
        }
      }, [pm]);

      useEffect(() => { refresh(); }, [refresh]);

      const library = useMemo(() => bundles.filter((bundle) => bundle.availability !== 'missing'), [bundles]);
      const available = useMemo(() => bundles.filter((bundle) => bundle.availability === 'missing' && bundle.installTarget && !bundle.installed), [bundles]);
      const pluginByEntry = useMemo(() => {
        const map = new Map();
        for (const plugin of plugins) map.set(plugin.entryId, plugin);
        return map;
      }, [plugins]);

      const analysis = useMemo(() => {
        const issuesByBundle = new Map();
        const invalidNames = new Set();
        const referencedEntries = new Set();
        for (const bundle of library) {
          for (const row of bundle.rows || []) if (row.entryId) referencedEntries.add(row.entryId);
          const issues = issuesOf(bundle, pluginByEntry);
          issuesByBundle.set(bundle.name, issues);
          if (issues.error || issues.failed.length) invalidNames.add(bundle.name);
        }
        const orphanFailed = plugins.filter((plugin) => plugin.fiberPhase === 'failed' && !referencedEntries.has(plugin.entryId));
        return { issuesByBundle, invalidNames, orphanFailed };
      }, [library, pluginByEntry, plugins]);
      const issuesByBundle = analysis.issuesByBundle;
      const invalidNames = analysis.invalidNames;
      const orphanFailed = analysis.orphanFailed;

      function statusInfo(bundle) {
        if (invalidNames.has(bundle.name)) return 'invalid';
        if (!bundle.enabled) return 'disabled';
        if (bundle.update === 'registry') {
          const info = versions[bundle.name];
          if (!info) return 'unknown';
          if (info.status === 'update') return 'update';
          if (info.status === 'latest') return 'latest';
          if (info.status === 'error') return 'error';
          return 'checking';
        }
        if (bundle.update === 'git') return 'git';
        return 'local';
      }

      const counts = useMemo(() => {
        const result = { installed: library.length, enabled: 0, updates: 0, latest: 0, disabled: 0, invalid: invalidNames.size };
        for (const bundle of library) {
          if (bundle.enabled) result.enabled += 1;
          const status = statusInfo(bundle);
          if (status === 'update') result.updates += 1;
          else if (status === 'latest') result.latest += 1;
          else if (status === 'disabled') result.disabled += 1;
        }
        return result;
      }, [library, invalidNames, versions]);

      async function checkVersions() {
        if (checkingRef.current) return;
        const targets = bundlesRef.current.filter((bundle) => bundle.update === 'registry' && bundle.availability !== 'missing' && !bundle.error);
        if (!targets.length) { setLastCheckedAt(Date.now()); return; }
        checkingRef.current = true;
        setChecking(true);
        setVersions((prev) => {
          const next = Object.assign({}, prev);
          for (const bundle of targets) next[bundle.name] = { status: 'checking' };
          return next;
        });
        let cursor = 0;
        async function worker() {
          while (cursor < targets.length) {
            const bundle = targets[cursor];
            cursor += 1;
            try {
              const answer = await unwrapRemote(pm.listVersions(bundle.name, {}));
              setVersions((prev) => {
                const next = Object.assign({}, prev);
                if (answer && answer.status === 'listed') {
                  const pick = (answer.versions || []).find((version) => version.bundle && !version.incompatible);
                  if (pick) next[bundle.name] = { status: 'update', latest: pick.version, registry: answer.registry || null, checkedAt: Date.now() };
                  else next[bundle.name] = { status: 'latest', checkedAt: Date.now() };
                } else {
                  next[bundle.name] = { status: 'error', reason: (answer && (answer.reason || answer.problem)) || '未知原因', checkedAt: Date.now() };
                }
                return next;
              });
            } catch (error) {
              setVersions((prev) => Object.assign({}, prev, { [bundle.name]: { status: 'error', reason: formatError(error), checkedAt: Date.now() } }));
            }
          }
        }
        const workers = [];
        for (let i = 0; i < Math.min(3, targets.length); i += 1) workers.push(worker());
        await Promise.all(workers);
        checkingRef.current = false;
        setChecking(false);
        setLastCheckedAt(Date.now());
      }

      useEffect(() => {
        if (!autoCheck || lastCheckedAt || checkingRef.current) return;
        if (!library.length) return;
        autoTimer.current = window.setTimeout(() => { checkVersions(); }, 700);
        return () => window.clearTimeout(autoTimer.current);
      }, [autoCheck, library.length, lastCheckedAt]);

      function toggleAutoCheck() {
        const next = !autoCheck;
        setAutoCheck(next);
        if (next && !lastCheckedAt) checkVersions();
      }

      function scrollTop() {
        const element = rootRef.current;
        if (element) element.scrollTop = 0;
      }

      function openDetail(name, from) {
        setView({ name: 'detail', id: name, from: from || 'list' });
        scrollTop();
      }

      function goBack() {
        if (view.from === 'invalid') setView({ name: 'invalid' });
        else setView({ name: 'list' });
        scrollTop();
      }

      function badgeFor(bundle, status) {
        if (status === 'invalid') return { tone: 'invalid', icon: 'alert', text: '加载异常' };
        if (status === 'disabled') return { tone: 'muted', icon: 'power', text: '已停用' };
        if (status === 'update') return { tone: 'update', icon: 'arrowUp', text: '可更新至 v' + versions[bundle.name].latest };
        if (status === 'latest') return { tone: 'latest', icon: 'check', text: '已是最新' };
        if (status === 'checking') return { tone: 'checking', icon: 'refresh', text: '检查中…' };
        if (status === 'error') return { tone: 'invalid', icon: 'alert', text: '版本检查失败' };
        if (status === 'git') return { tone: 'muted', icon: 'package', text: 'Git 固定提交' };
        if (status === 'local') return { tone: 'muted', icon: 'package', text: bundle.availability === 'installation' ? '随 DSH 安装' : '本地链接' };
        return { tone: 'muted', icon: 'clock', text: '未检查版本' };
      }

      function statusCopy(bundle, status) {
        const info = versions[bundle.name];
        if (status === 'latest') return '已是最新：上次 registry 检查没有更新的兼容版本。';
        if (status === 'update') return '发现新版本 v' + info.latest + '，来自 ' + (info.registry || 'pnpm 默认 registry') + '。';
        if (status === 'checking') return '正在查询 registry 新版本。';
        if (status === 'error') return '版本检查失败：' + (info.reason || '未知原因');
        if (status === 'git') return 'Git 固定提交安装，不提供自动版本列表；请在左侧「插件」页中更新。';
        if (status === 'local') return bundle.availability === 'installation' ? '随 DSH 安装或内置，由 DSH 自身版本管理，没有独立更新通道。' : '本地链接 / 文件安装，没有远端版本可比。';
        if (status === 'invalid') return '组合包处于异常状态，详见上方诊断。';
        if (status === 'disabled') return '组合包已停用，它贡献的插件行不会运行。';
        return '尚未检查。点击「立即检查」查询 registry 上的新版本。';
      }

      async function toggleBundle(bundle) {
        if (busy || bundle.name === SELF || bundle.readOnlyReason) return;
        const verb = bundle.enabled ? '停用' : '启用';
        setBusy({ kind: 'toggle', name: bundle.name });
        try {
          const result = await unwrapRemote(pm.setBundleEnabled(bundle.name, !bundle.enabled));
          await refresh();
          showToast(verb + '「' + titleOf(bundle) + '」：' + changeSummary(result));
        } catch (error) {
          showToast(verb + '失败：' + formatError(error));
        } finally {
          setBusy(null);
        }
      }

      async function removeBundle(bundle) {
        if (busy || bundle.name === SELF || !bundle.removable) return;
        setBusy({ kind: 'remove', name: bundle.name });
        try {
          const result = await unwrapRemote(pm.removeBundle(bundle.name));
          await refresh();
          if (view.name === 'detail' && view.id === bundle.name) setView({ name: 'list' });
          showToast('卸载「' + titleOf(bundle) + '」：' + changeSummary(result));
        } catch (error) {
          showToast('卸载失败：' + formatError(error));
        } finally {
          setBusy(null);
        }
      }

      async function updateBundle(bundle) {
        const info = versions[bundle.name];
        if (!info || info.status !== 'update' || busy) return;
        setBusy({ kind: 'update', name: bundle.name });
        try {
          const result = await unwrapRemote(pm.updateBundle(bundle.name, info.latest, { registry: info.registry || undefined }));
          await refresh();
          const inner = result && result.result;
          let text = '更新「' + titleOf(bundle) + '」到 v' + info.latest + '：';
          if (result && result.step === 'check') text += '目标版本检查未通过（' + (inner && inner.error ? issueText(inner.error) : changeSummary(inner)) + '）';
          else if (inner && inner.error) text += '失败（' + issueText(inner.error) + '）';
          else text += changeSummary(inner);
          if (result && result.restore) text += '；已回滚到 v' + result.from + '（' + changeSummary(result.restore) + '）';
          setVersions((prev) => Object.assign({}, prev, {
            [bundle.name]: (inner && inner.application === 'applied' && !inner.error) ? { status: 'latest', checkedAt: Date.now() } : (prev[bundle.name] || { status: 'unknown' }),
          }));
          showToast(text);
        } catch (error) {
          showToast('更新失败：' + formatError(error));
        } finally {
          setBusy(null);
        }
      }

      async function removeMany(targets) {
        if (busy || !targets.length) return;
        setBusy({ kind: 'remove', name: '*' });
        let ok = 0;
        const failures = [];
        for (const bundle of targets) {
          try {
            const result = await unwrapRemote(pm.removeBundle(bundle.name));
            if (result && result.error) failures.push(titleOf(bundle) + '：' + issueText(result.error));
            else ok += 1;
          } catch (error) {
            failures.push(titleOf(bundle) + '：' + formatError(error));
          }
        }
        await refresh();
        setBusy(null);
        showToast(failures.length ? ('已卸载 ' + ok + ' 个，' + failures.length + ' 个失败：' + failures.join('；')) : ('已卸载 ' + ok + ' 个异常组合包。'));
      }

      function askRemove(bundle) {
        setModal({
          type: 'confirm', tone: 'danger', eyebrow: '卸载组合包',
          title: '卸载「' + titleOf(bundle) + '」？',
          copy: '将从当前 profile 停止并卸载这个组合包（会执行 pnpm remove）。它贡献的插件行会立即停止工作；你写的配置覆盖会保留。',
          note: '这是真实操作：组合包的依赖和文件会被移除，之后可在「获取插件」中重新安装。',
          confirmLabel: '卸载',
          onConfirm: () => { removeBundle(bundle); },
        });
      }

      function requestRemoveAllInvalid() {
        const targets = library.filter((bundle) => invalidNames.has(bundle.name) && bundle.removable && bundle.name !== SELF);
        if (!targets.length) return;
        setModal({
          type: 'confirm', tone: 'danger', eyebrow: '批量清理',
          title: '卸载全部 ' + targets.length + ' 个异常组合包？',
          copy: '将依次卸载：' + targets.map((bundle) => titleOf(bundle)).join('、') + '。它们已经无法正常加载，卸载会移除对应的 profile 依赖。',
          note: '这是真实操作；不可卸载或异常来自个别插件行的组合包会留在列表里。',
          confirmLabel: '全部卸载',
          onConfirm: () => { removeMany(targets); },
        });
      }

      function refreshVersions() {
        if (checking) return;
        setLastCheckedAt(null);
        checkVersions();
      }

      function handleRootKeyDown(event) {
        const target = event.target;
        const typing = target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT' || target.isContentEditable);
        if ((event.metaKey || event.ctrlKey) && String(event.key).toLowerCase() === 'k') {
          event.preventDefault();
          if (searchRef.current) { searchRef.current.focus(); searchRef.current.select(); }
        } else if (event.key === '/' && !typing && !modal) {
          event.preventDefault();
          if (searchRef.current) searchRef.current.focus();
        }
      }

      function visibleBundles() {
        let list = library.slice();
        if (filter === 'updates') list = list.filter((bundle) => statusInfo(bundle) === 'update');
        else if (filter === 'latest') list = list.filter((bundle) => statusInfo(bundle) === 'latest');
        else if (filter === 'disabled') list = list.filter((bundle) => statusInfo(bundle) === 'disabled');
        else if (filter === 'invalid') list = list.filter((bundle) => statusInfo(bundle) === 'invalid');
        const needle = query.trim().toLowerCase();
        if (needle) {
          list = list.filter((bundle) => {
            const haystack = [titleOf(bundle), bundle.name, descOf(bundle), introOf(bundle), bundle.source || '', availabilityLabel(bundle)]
              .concat((bundle.rows || []).map((row) => row.rowId + ' ' + row.moduleName + ' ' + pickText(row.meta && row.meta.title)))
              .join(' ').toLowerCase();
            return haystack.includes(needle);
          });
        }
        const priority = (bundle) => {
          const status = statusInfo(bundle);
          if (status === 'invalid') return 0;
          if (status === 'update') return 1;
          if (status === 'disabled') return 3;
          return 2;
        };
        const order = (bundle) => library.findIndex((item) => item.name === bundle.name);
        list.sort((left, right) => {
          if (sort === 'priority') return priority(left) - priority(right) || order(left) - order(right);
          if (sort === 'name') return titleOf(left).localeCompare(titleOf(right), 'zh-Hans-CN') || left.name.localeCompare(right.name);
          return left.name.localeCompare(right.name);
        });
        return list;
      }

      function renderTopbar() {
        return h('header', { className: 'ps-topbar' },
          h('div', { className: 'ps-brand' },
            h('span', { className: 'ps-brand-mark' }, h(PsIcon, { name: 'layers', size: 21 })),
            h('div', null,
              h('div', { className: 'ps-brand-name' }, '我的插件'),
              h('div', { className: 'ps-brand-sub' }, 'MY PLUGINS'))),
          h('span', { className: 'ps-demo-pill', title: '数据来自正在运行的 DSH 插件管理器，操作会写入当前 profile。' }, '真实数据 · Profile'),
          h('label', { className: 'ps-searchbox ps-main-search' },
            h(PsIcon, { name: 'search', size: 16 }),
            h('input', {
              ref: searchRef, type: 'text', value: query,
              placeholder: view.name === 'list' ? '搜索组合包、插件行或包名' : '搜索组合包，按回车查看',
              'aria-label': '搜索组合包、插件行或包名',
              onChange: (event) => setQuery(event.target.value),
              onKeyDown: (event) => {
                if (event.key === 'Enter') {
                  if (view.name !== 'list') { setFilter('all'); setView({ name: 'list' }); scrollTop(); }
                  event.currentTarget.blur();
                } else if (event.key === 'Escape' && query) {
                  event.preventDefault(); event.stopPropagation(); setQuery('');
                }
              },
            }),
            query ? h('button', { type: 'button', className: 'ps-search-clear', 'aria-label': '清除搜索', onClick: () => { setQuery(''); if (searchRef.current) searchRef.current.focus(); } }, h(PsIcon, { name: 'x', size: 13 })) : null,
            h('span', { className: 'ps-kbd' }, '⌘K')),
          h('button', { type: 'button', className: 'ps-btn ps-btn-primary ps-top-cta', onClick: () => setModal({ type: 'install' }) }, h(PsIcon, { name: 'plus', size: 16 }), '获取插件'),
          h('button', { type: 'button', className: 'ps-btn ps-btn-ghost ps-top-reset', title: '重新读取 profile', 'aria-label': '重新读取 profile', disabled: refreshing, onClick: () => refresh() }, h(PsIcon, { name: 'refresh', size: 15 })));
      }

      function renderHero() {
        let suggestion;
        if (counts.invalid > 0) {
          suggestion = { tone: 'danger', eyebrow: '整理建议 / 01', title: '先看 ' + counts.invalid + ' 个异常组合包', copy: '加载失败或被拒绝，先查明原因再决定是否启用或卸载。', cta: '查看异常', go: () => { setView({ name: 'invalid' }); scrollTop(); } };
        } else if (counts.updates > 0) {
          suggestion = { tone: 'warn', eyebrow: '整理建议 / 01', title: '还有 ' + counts.updates + ' 个组合包可更新', copy: '更新会先停用旧版本再安装新版本，期间相关插件会短暂停止。', cta: '去更新', go: () => { setFilter('updates'); setView({ name: 'list' }); scrollTop(); } };
        } else if (counts.installed > 0) {
          suggestion = { tone: 'ok', eyebrow: '整理建议 / 00', title: '插件库没有待处理的更新', copy: '版本检查覆盖可更新的 registry 组合包；本地链接与内置包不参与远端比对。', cta: '获取插件', go: () => setModal({ type: 'install' }) };
        } else {
          suggestion = { tone: 'brand', eyebrow: '整理建议 / 00', title: '先读取当前 profile', copy: '点击重新读取，从 DSH 插件管理器拉取组合包与插件行。', cta: '重新读取', go: () => refresh() };
        }
        return h('section', { className: 'ps-hero' },
          h('div', { className: 'ps-hero-copy' },
            h('p', { className: 'ps-eyebrow' }, 'PLUGIN LIBRARY / ' + pad2(counts.installed) + ' BUNDLES'),
            h('h1', { className: 'ps-h1' }, '插件库', h('span', { className: 'ps-dot' }, '.')),
            h('p', { className: 'ps-lede' }, '已从当前 DSH profile 读取 ' + counts.installed + ' 个组合包：' + counts.enabled + ' 个已启用、' + counts.updates + ' 个可更新、' + counts.invalid + ' 个异常。列表与下面的每个操作都来自真实的插件管理器。')),
          h('aside', { className: 'ps-suggest ps-suggest-' + (suggestion.tone === 'ok' ? 'brand' : suggestion.tone) },
            h('p', { className: 'ps-suggest-eyebrow' }, suggestion.eyebrow),
            h('h2', { className: 'ps-suggest-title' }, suggestion.title),
            h('p', { className: 'ps-suggest-copy' }, suggestion.copy),
            h('button', { type: 'button', className: 'ps-suggest-cta', onClick: suggestion.go }, suggestion.cta, h(PsIcon, { name: 'arrowRight', size: 14 }))));
      }

      function renderStats() {
        const cells = [
          ['组合包', counts.installed, '当前 profile 可读'],
          ['已启用', counts.enabled, '正在贡献插件行'],
          ['可更新', counts.updates, 'registry 上的新版本'],
          ['异常', counts.invalid, '加载或启动失败'],
        ];
        return h('section', { className: 'ps-stats', 'aria-label': '插件状态概览' }, cells.map((cell, index) => h('div', { key: cell[0], className: 'ps-stat' + (index === 3 && counts.invalid > 0 ? ' is-danger' : '') },
          h('span', { className: 'ps-stat-label' }, h('span', { className: 'ps-stat-dot' }), cell[0]),
          h('div', { className: 'ps-stat-num' }, String(cell[1]), h('small', null, '个')),
          h('span', { className: 'ps-stat-sub' }, cell[2]))));
      }

      function renderToolbar() {
        const labels = { all: counts.installed, updates: counts.updates, latest: counts.latest, disabled: counts.disabled, invalid: counts.invalid };
        return h('div', { className: 'ps-toolbar' },
          h('div', { className: 'ps-tabs', role: 'group', 'aria-label': '按状态筛选' }, FILTERS.map((entry) => h('button', {
            key: entry[0], type: 'button', className: 'ps-tab' + (filter === entry[0] ? ' is-active' : ''), 'aria-pressed': filter === entry[0],
            onClick: () => { setFilter(entry[0]); setView({ name: 'list' }); scrollTop(); },
          }, entry[1], h('span', { className: 'ps-tab-count' }, String(labels[entry[0]]))))),
          h('div', { className: 'ps-toolbar-right' },
            h('label', { className: 'ps-sort' }, h('span', { className: 'ps-sr-only' }, '排序方式'),
              h('select', { 'aria-label': '排序方式', value: sort, onChange: (event) => setSort(event.target.value) },
                h('option', { value: 'priority' }, '优先处理'), h('option', { value: 'name' }, '名称 A–Z'), h('option', { value: 'package' }, '包名 A–Z')))));
      }

      function renderCheckline() {
        const checkInfo = checking ? '正在查询 registry 新版本…'
          : lastCheckedAt ? (autoCheck ? '自动检查' : '上次检查') + ' · ' + fmtChecked(lastCheckedAt)
            : autoCheck ? '自动检查 · 稍候开始' : '自动检查已关闭';
        return h('div', { className: 'ps-checkline' },
          h('span', { className: 'ps-checkinfo' }, h(PsIcon, { name: 'clock', size: 14 }), checkInfo + ' · 读取于 ' + fmtChecked(loadedAt)),
          h('div', { className: 'ps-check-actions' },
            h('button', {
              type: 'button', role: 'switch', 'aria-checked': autoCheck, 'aria-label': '自动版本检查', title: '自动版本检查',
              className: 'ps-switch' + (autoCheck ? ' is-on' : ''), onClick: toggleAutoCheck,
            }, h('span', { className: 'ps-switch-thumb' })),
            h('span', { className: 'ps-switch-label' }, '自动版本检查'),
            h('button', { type: 'button', className: 'ps-btn ps-btn-ghost ps-btn-sm', disabled: checking || refreshing, onClick: refreshVersions },
              h(PsIcon, { name: 'refresh', size: 14 }), checking ? '检查中…' : '立即检查')));
      }

      function renderCard(bundle) {
        const status = statusInfo(bundle);
        const issues = issuesByBundle.get(bundle.name);
        const badge = badgeFor(bundle, status);
        const busyHere = busy && busy.name === bundle.name;
        const rows = bundle.rows || [];
        let errorLine = null;
        if (status === 'invalid' && issues) {
          errorLine = issues.error ? '加载失败 · ' + issueText(issues.error)
            : '插件行启动失败 · ' + ((issues.failed[0] && issues.failed[0].diagnostic) || '无诊断信息');
        }
        return h('article', {
          key: bundle.name,
          className: 'ps-card' + (status === 'invalid' ? ' is-invalid' : status === 'update' ? ' is-update' : ''),
          onClick: (event) => { if (event.target.closest('button, a, select, input, label')) return; openDetail(bundle.name, 'list'); },
        },
          h('div', { className: 'ps-card-top' },
            h(Tile, { bundle }),
            h('div', { className: 'ps-card-top-right' }, h('span', { className: 'ps-badge ps-badge-' + badge.tone }, h(PsIcon, { name: badge.icon, size: 13 }), badge.text))),
          h('button', { type: 'button', className: 'ps-card-title-btn', onClick: (event) => { event.stopPropagation(); openDetail(bundle.name, 'list'); } }, titleOf(bundle)),
          h('p', { className: 'ps-card-intro' }, introOf(bundle) || '这个组合包没有提供简介。'),
          errorLine ? h('p', { className: 'ps-card-error' }, h(PsIcon, { name: 'alert', size: 14 }), errorLine) : null,
          h('div', { className: 'ps-card-chips' },
            h('span', { className: 'ps-chip' }, bundle.version ? 'v' + bundle.version : '版本未知'),
            rows.length ? h('span', { className: 'ps-chip' }, rows.length + ' 个插件行') : null,
            h('span', { className: 'ps-chip' }, bundle.official ? '官方' : '第三方'),
            bundle.availability === 'installation' ? h('span', { className: 'ps-chip' }, '随 DSH 安装') : null,
            bundle.update === 'registry' ? h('span', { className: 'ps-chip' }, 'registry') : null,
            bundle.name === SELF ? h('span', { className: 'ps-chip' }, '本面板') : null),
          h('div', { className: 'ps-card-foot' },
            h('span', { className: 'ps-card-version' }, bundle.name),
            h('div', { className: 'ps-card-actions' },
              status === 'update' && bundle.name !== SELF ? h('button', { type: 'button', className: 'ps-btn ps-btn-primary ps-btn-sm', disabled: Boolean(busy), onClick: (event) => { event.stopPropagation(); updateBundle(bundle); } },
                busyHere && busy.kind === 'update' ? h('span', { className: 'ps-spinner ps-spinner-light' }) : h(PsIcon, { name: 'arrowUp', size: 14 }), busyHere && busy.kind === 'update' ? '更新中…' : '更新') : null,
              status !== 'invalid' && bundle.name !== SELF && !bundle.readOnlyReason ? h('button', {
                type: 'button', className: 'ps-btn ps-btn-ghost ps-btn-sm', disabled: Boolean(busy),
                onClick: (event) => { event.stopPropagation(); toggleBundle(bundle); },
              }, bundle.enabled ? '停用' : '启用') : null,
              status === 'invalid' && bundle.removable && bundle.name !== SELF ? h('button', {
                type: 'button', className: 'ps-btn ps-btn-danger-soft ps-btn-sm', disabled: Boolean(busy),
                onClick: (event) => { event.stopPropagation(); askRemove(bundle); },
              }, h(PsIcon, { name: 'trash', size: 14 }), '卸载') : null,
              h('button', { type: 'button', className: 'ps-linkbtn ps-card-detail', onClick: (event) => { event.stopPropagation(); openDetail(bundle.name, 'list'); } }, '查看详情', h(PsIcon, { name: 'arrowRight', size: 14 })))));
      }

      function renderList() {
        const list = visibleBundles();
        if (loading) {
          return h('div', { className: 'ps-view', key: 'list' },
            h(EmptyState, { icon: 'refresh', title: '正在读取 DSH profile…', copy: '从插件管理器获取组合包与插件行。' }));
        }
        if (loadError && !bundles.length) {
          return h('div', { className: 'ps-view', key: 'list' },
            h(EmptyState, {
              icon: 'alert', title: '读取插件状态失败', copy: loadError,
              action: h('button', { type: 'button', className: 'ps-btn ps-btn-primary', onClick: () => refresh() }, '重试'),
            }));
        }
        return h('div', { className: 'ps-view', key: 'list' },
          renderHero(),
          renderStats(),
          renderCheckline(),
          renderToolbar(),
          list.length ? h('section', { className: 'ps-grid', 'aria-label': '插件列表' }, list.map((bundle) => renderCard(bundle))) : h(EmptyState, {
            icon: 'search', title: '这里没有符合条件的组合包', copy: query ? '换个关键词，或者清除搜索再看看。' : '这个状态下暂时没有需要处理的组合包。',
            action: h('div', { className: 'ps-empty-actions' },
              query ? h('button', { type: 'button', className: 'ps-btn ps-btn-primary', onClick: () => setQuery('') }, '清除搜索') : null,
              filter !== 'all' ? h('button', { type: 'button', className: 'ps-btn ps-btn-ghost', onClick: () => setFilter('all') }, '查看全部') : null),
          }));
      }

      function renderRowItem(row) {
        const entry = row.entryId ? pluginByEntry.get(row.entryId) : null;
        const phase = entry ? entry.fiberPhase : null;
        const tone = phase === 'failed' ? 'bad' : phase === 'active' ? 'ok' : 'muted';
        return h('div', { key: row.rowId, className: 'ps-rowitem' },
          h('div', { className: 'ps-rowitem-copy' },
            h('span', { className: 'ps-rowitem-name' }, pickText(row.meta && row.meta.title) || row.rowId),
            h('span', { className: 'ps-rowitem-mod' }, row.moduleName),
            entry && entry.diagnostic ? h('span', { className: 'ps-rowitem-mod', style: { color: 'var(--ps-error-ink)' } }, entry.diagnostic) : null),
          h('span', { className: 'ps-chip ps-rowitem-status ps-status-' + tone }, phaseLabel(phase)));
      }

      function renderDetail() {
        const bundle = library.find((item) => item.name === view.id) || bundles.find((item) => item.name === view.id);
        if (!bundle) {
          return h('div', { className: 'ps-view', key: 'detail' },
            h('button', { type: 'button', className: 'ps-back', onClick: goBack }, h(PsIcon, { name: 'arrowLeft', size: 15 }), '返回'),
            h(EmptyState, { icon: 'layers', title: '这个组合包已经不在插件库中', copy: '它可能已被卸载，或者不在当前 profile 中。', action: h('button', { type: 'button', className: 'ps-btn ps-btn-primary', onClick: () => setView({ name: 'list' }) }, '回到插件库') }));
        }
        const status = statusInfo(bundle);
        const issues = issuesByBundle.get(bundle.name) || { error: null, failed: [] };
        const badge = badgeFor(bundle, status);
        const info = versions[bundle.name];
        const busyHere = busy && busy.name === bundle.name;
        const rows = bundle.rows || [];
        const isSelf = bundle.name === SELF;
        return h('div', { className: 'ps-view', key: 'detail' },
          h('button', { type: 'button', className: 'ps-back', onClick: goBack }, h(PsIcon, { name: 'arrowLeft', size: 15 }), view.from === 'invalid' ? '返回异常列表' : '返回插件库'),
          h('header', { className: 'ps-detail-head' },
            h(Tile, { bundle, size: 'large' }),
            h('div', { className: 'ps-detail-heading' },
              h('div', { className: 'ps-detail-tags' },
                h('span', { className: 'ps-chip' }, bundle.official ? '官方' : '第三方'),
                h('span', { className: 'ps-chip' }, availabilityLabel(bundle)),
                h('span', { className: 'ps-chip' }, bundle.enabled ? '已启用' : '已停用'),
                isSelf ? h('span', { className: 'ps-chip' }, '本面板') : null),
              h('h1', { className: 'ps-detail-title' }, titleOf(bundle)),
              introOf(bundle) ? h('p', { className: 'ps-intro-line' }, h('span', { className: 'ps-intro-text' }, introOf(bundle))) : null),
            h('div', { className: 'ps-detail-badge' }, h('span', { className: 'ps-badge ps-badge-' + badge.tone }, h(PsIcon, { name: badge.icon, size: 13 }), badge.text))),
          status === 'invalid' ? h('div', { className: 'ps-alert', role: 'alert' },
            h('span', { className: 'ps-alert-icon' }, h(PsIcon, { name: 'alert', size: 21 })),
            h('div', { className: 'ps-alert-copy' },
              h('strong', null, '组合包加载异常'),
              issues.error ? h('p', null, issueText(issues.error)) : null,
              issues.failed.map((entry) => h('p', { key: entry.entryId }, entry.moduleName + '：' + (entry.diagnostic || '插件行启动失败'))),
              h('code', null, (issues.error && issues.error.code) || 'PLUGIN_ROW_FAILED')),
            bundle.removable && !isSelf ? h('button', { type: 'button', className: 'ps-btn ps-btn-danger ps-btn-sm', disabled: Boolean(busy), onClick: () => askRemove(bundle) }, h(PsIcon, { name: 'trash', size: 14 }), '卸载组合包') : null) : null,
          h('div', { className: 'ps-detail-layout' },
            h('div', { className: 'ps-detail-main' },
              h('section', { className: 'ps-panel' },
                h('p', { className: 'ps-panel-eyebrow' }, h('span', { className: 'ps-mini-dot' }), '简介'),
                h('h2', { className: 'ps-panel-title' }, '这个组合包是什么'),
                h('p', { className: 'ps-description ps-short-desc' }, introOf(bundle) || '这个组合包没有提供简介。'),
                zhCopyOf(bundle) && descOf(bundle) && descOf(bundle) !== introOf(bundle)
                  ? h('p', { className: 'ps-origin-desc' }, h('span', { className: 'ps-origin-label' }, '原始说明'), descOf(bundle))
                  : null,
                bundle.meta && bundle.meta.error ? h('p', { className: 'ps-card-error', style: { marginTop: '8px' } }, h(PsIcon, { name: 'alert', size: 14 }), '展示元数据有问题：' + bundle.meta.error) : null,
                h('div', { className: 'ps-perms' },
                  h('span', { className: 'ps-perms-label' }, h(PsIcon, { name: 'shield', size: 14 }), '来源'),
                  h('span', { className: 'ps-perm' }, bundle.name),
                  bundle.version ? h('span', { className: 'ps-perm' }, 'v' + bundle.version) : null,
                  bundle.source ? h('span', { className: 'ps-perm' }, bundle.source) : null)),
              h('section', { className: 'ps-panel' },
                h('p', { className: 'ps-panel-eyebrow' }, h('span', { className: 'ps-mini-dot' }), '插件行'),
                h('h2', { className: 'ps-panel-title' }, '它贡献了什么'),
                rows.length ? h('div', { className: 'ps-rowlist' }, rows.map(renderRowItem))
                  : h('p', { className: 'ps-description' }, '这个组合包没有声明插件行（可能是纯配置补丁）。'),
                bundle.overrides && bundle.overrides.length ? h('div', { className: 'ps-chips-list', style: { marginTop: '12px' } },
                  h('span', { className: 'ps-description', style: { marginRight: '5px' } }, '覆盖的内置行'),
                  bundle.overrides.map((id) => h('span', { key: id, className: 'ps-chip' }, id))) : null),
              ),
            h('aside', { className: 'ps-detail-side' },
              h('section', { className: 'ps-panel ps-version-panel' },
                h('p', { className: 'ps-panel-eyebrow' }, h('span', { className: 'ps-mini-dot' }), '版本状态'),
                h('div', { className: 'ps-version-head' },
                  h('span', { className: 'ps-version-orb is-' + (status === 'update' ? 'update' : status === 'invalid' ? 'invalid' : 'latest') }, h(PsIcon, { name: badge.icon, size: 18 })),
                  h('div', null,
                    h('h2', { className: 'ps-panel-title' }, bundle.version ? 'v' + bundle.version : '版本未知'),
                    h('p', { className: 'ps-description ps-version-copy' }, statusCopy(bundle, status)))),
                h('dl', { className: 'ps-rows' },
                  h('div', { className: 'ps-row' }, h('dt', null, '已安装版本'), h('dd', null, bundle.version ? 'v' + bundle.version : '—')),
                  h('div', { className: 'ps-row' }, h('dt', null, '最新版本'), h('dd', null, info && info.latest ? 'v' + info.latest : (status === 'latest' ? '已是最新' : '—'))),
                  h('div', { className: 'ps-row' }, h('dt', null, '更新通道'), h('dd', null, bundle.update === 'registry' ? 'registry (npm)' : bundle.update === 'git' ? 'git 固定提交' : '无')),
                  h('div', { className: 'ps-row' }, h('dt', null, '上次检查'), h('dd', null, fmtChecked(lastCheckedAt))),
                  h('div', { className: 'ps-row' }, h('dt', null, '检查方式'), h('dd', null, autoCheck ? '自动检查' : '手动检查'))),
                status === 'update' ? h('button', { type: 'button', className: 'ps-btn ps-btn-primary ps-btn-wide', disabled: Boolean(busy) || checking, onClick: () => updateBundle(bundle) },
                  busyHere && busy.kind === 'update' ? h('span', { className: 'ps-spinner ps-spinner-light' }) : h(PsIcon, { name: 'arrowUp', size: 15 }), busyHere && busy.kind === 'update' ? '更新中…' : '更新到 v' + info.latest) : null,
                status === 'latest' ? h('p', { className: 'ps-version-note' }, h(PsIcon, { name: 'check', size: 13 }), '已校验，无需手动操作。') : null,
                status === 'error' ? h('p', { className: 'ps-version-note is-danger' }, h(PsIcon, { name: 'alert', size: 13 }), '下次检查会再试一次。') : null,
                status === 'unknown' ? h('button', { type: 'button', className: 'ps-btn ps-btn-ghost ps-btn-wide', disabled: checking, onClick: refreshVersions }, h(PsIcon, { name: 'refresh', size: 14 }), checking ? '检查中…' : '立即检查版本') : null),
              h('section', { className: 'ps-panel ps-info-panel' },
                h('p', { className: 'ps-panel-eyebrow' }, h('span', { className: 'ps-mini-dot' }), '组合包信息'),
                h('dl', { className: 'ps-rows' },
                  h('div', { className: 'ps-row' }, h('dt', null, '包名'), h('dd', null, bundle.name)),
                  h('div', { className: 'ps-row' }, h('dt', null, '来源'), h('dd', null, availabilityLabel(bundle))),
                  h('div', { className: 'ps-row' }, h('dt', null, '官方'), h('dd', null, bundle.official ? '是' : '否')),
                  h('div', { className: 'ps-row' }, h('dt', null, '已在 profile 声明'), h('dd', null, bundle.installed ? '是' : '否')),
                  h('div', { className: 'ps-row' }, h('dt', null, '可卸载'), h('dd', null, bundle.removable ? '是' : '否')),
                  bundle.source ? h('div', { className: 'ps-row' }, h('dt', null, '安装来源'), h('dd', null, bundle.source)) : null,
                  loadedAt ? h('div', { className: 'ps-row' }, h('dt', null, '读取时间'), h('dd', null, fmtDate(loadedAt))) : null)),
              h('section', { className: 'ps-panel ps-manage' },
                h('p', { className: 'ps-panel-eyebrow' }, h('span', { className: 'ps-mini-dot' }), '管理'),
                isSelf ? h('p', { className: 'ps-description' }, '「我的插件」随 macOS 27 玻璃主题一起提供。要停用或卸载它，请到左侧「插件」页操作主题。')
                  : bundle.readOnlyReason ? h('p', { className: 'ps-description' }, '只读：' + (bundle.readOnlyReason === 'management-required' ? 'DSH 管理组件，不允许修改' : '无法定位该条目') + '。')
                    : h('div', null,
                      h('p', { className: 'ps-description' }, '以下操作会立即作用于当前 DSH profile：启停立即重组装载；卸载会执行 pnpm remove；更新先停用旧版本。'),
                      h('div', { className: 'ps-detail-actions' },
                        h('button', { type: 'button', className: 'ps-btn ps-btn-ghost ps-btn-sm', disabled: Boolean(busy), onClick: () => toggleBundle(bundle) },
                          h(PsIcon, { name: 'power', size: 14 }), busyHere && busy.kind === 'toggle' ? '处理中…' : (bundle.enabled ? '停用组合包' : '启用组合包')),
                        bundle.removable ? h('button', { type: 'button', className: 'ps-btn ps-btn-danger-soft ps-btn-sm', disabled: Boolean(busy), onClick: () => askRemove(bundle) },
                          h(PsIcon, { name: 'trash', size: 14 }), '卸载组合包') : null),
                      !bundle.removable ? h('p', { className: 'ps-version-note' }, h(PsIcon, { name: 'info', size: 13 }), '随 DSH 安装的官方 / 内置组合包不能卸载，只能启停。') : null)))));
      }

      function renderInvalid() {
        const invalidBundles = library.filter((bundle) => invalidNames.has(bundle.name));
        const removable = invalidBundles.filter((bundle) => bundle.removable && bundle.name !== SELF);
        const rows = invalidBundles.map((bundle) => {
          const issues = issuesByBundle.get(bundle.name) || { error: null, failed: [] };
          return h('article', { key: bundle.name, className: 'ps-invalid-row' },
            h(Tile, { bundle }),
            h('div', { className: 'ps-invalid-copy' },
              h('div', { className: 'ps-invalid-name-line' }, h('h3', null, titleOf(bundle)), h('span', { className: 'ps-badge ps-badge-invalid' }, '异常')),
              h('p', { className: 'ps-invalid-intro' }, introOf(bundle) || bundle.name),
              issues.error ? h('div', { className: 'ps-invalid-error' }, h(PsIcon, { name: 'alert', size: 14 }), h('span', null, issues.error.diagnostic || '组合包加载失败'), h('code', null, issues.error.code || 'ERROR')) : null,
              issues.failed.map((entry) => h('div', { key: entry.entryId, className: 'ps-invalid-error' },
                h(PsIcon, { name: 'alert', size: 14 }), h('span', null, entry.moduleName + '：' + (entry.diagnostic || '插件行启动失败')), h('code', null, entry.fiberPhase || 'FAILED')))),
            h('div', { className: 'ps-invalid-actions' },
              h('button', { type: 'button', className: 'ps-btn ps-btn-ghost ps-btn-sm', onClick: () => openDetail(bundle.name, 'invalid') }, '查看详情'),
              bundle.removable && bundle.name !== SELF ? h('button', { type: 'button', className: 'ps-btn ps-btn-danger ps-btn-sm', disabled: Boolean(busy), onClick: () => askRemove(bundle) }, h(PsIcon, { name: 'trash', size: 14 }), '卸载组合包') : null));
        });
        return h('div', { className: 'ps-view', key: 'invalid' },
          h('button', { type: 'button', className: 'ps-back', onClick: () => setView({ name: 'list' }) }, h(PsIcon, { name: 'arrowLeft', size: 15 }), '返回插件库'),
          h('header', { className: 'ps-review-head' },
            h('div', null,
              h('p', { className: 'ps-eyebrow' }, 'BROKEN BUNDLES / ' + pad2(invalidBundles.length + orphanFailed.length) + ' FOUND'),
              h('h1', { className: 'ps-h1' }, '异常清理', h('span', { className: 'ps-dot' }, '.')),
              h('p', { className: 'ps-lede' }, invalidBundles.length + orphanFailed.length ? '这些组合包或插件行加载 / 启动失败。先看诊断；确实不再需要的组合包可以卸载。' : '没有发现加载失败或启动失败的组合包与插件行。')),
            removable.length ? h('aside', { className: 'ps-clear-card' },
              h('p', { className: 'ps-suggest-eyebrow' }, '建议立即处理'),
              h('h2', { className: 'ps-suggest-title' }, removable.length + ' 个可卸载'),
              h('p', { className: 'ps-suggest-copy' }, '卸载会执行 pnpm remove 并从 profile 依赖中移除。'),
              h('button', { type: 'button', className: 'ps-suggest-cta', disabled: Boolean(busy), onClick: requestRemoveAllInvalid }, h(PsIcon, { name: 'trash', size: 14 }), '全部卸载')) : null),
          invalidBundles.length ? h('section', { className: 'ps-invalid-list', 'aria-label': '异常组合包' }, rows) : null,
          orphanFailed.length ? h('section', { className: 'ps-panel', style: { marginBottom: '12px' } },
            h('p', { className: 'ps-panel-eyebrow' }, h('span', { className: 'ps-mini-dot' }), '未归属组合包的失败插件行'),
            orphanFailed.map((entry) => h('div', { key: entry.entryId, className: 'ps-invalid-error' },
              h(PsIcon, { name: 'alert', size: 14 }),
              h('span', null, (pickText(entry.meta && entry.meta.title) || entry.entryId) + ' · ' + entry.moduleName + '：' + (entry.diagnostic || '启动失败'))))) : null,
          (!invalidBundles.length && !orphanFailed.length) ? h(EmptyState, {
            icon: 'shield', title: '插件库一切正常', copy: '没有需要清理的异常组合包。',
            action: h('button', { type: 'button', className: 'ps-btn ps-btn-primary', onClick: () => setView({ name: 'list' }) }, '回到插件库'),
          }) : null,
          h('div', { className: 'ps-invalid-note' }, h(PsIcon, { name: 'shield', size: 16 }), h('span', null, '卸载是真实操作：会从 profile 依赖里移除该组合包；随 DSH 安装的官方 / 内置组合包只能启停，无法卸载。')));
      }

      let body;
      if (view.name === 'detail') body = renderDetail();
      else if (view.name === 'invalid') body = renderInvalid();
      else body = renderList();

      return h('div', { ref: rootRef, className: 'ps-root' + (modal ? ' ps-modal-open' : ''), onKeyDown: handleRootKeyDown },
        h('style', null, CSS),
        h('div', { className: 'ps-shell' },
          renderTopbar(),
          body,
          h('footer', { className: 'ps-footer' },
            h('span', null, '真实数据 · 由 DSH 插件管理器读写当前 profile：安装、启停、更新与卸载都会立即作用于你的 DSH。'),
            h('span', { className: 'ps-footer-right' }, '我的插件 · 内置于 macOS 27 玻璃主题'))),
        toast ? h('div', { className: 'ps-toast', role: 'status', 'aria-live': 'polite' },
          h(PsIcon, { name: 'check', size: 15 }),
          h('span', { className: 'ps-toast-text' }, toast.text)) : null,
        modal && modal.type === 'install' ? h(InstallDialog, {
          pm, available, onClose: () => setModal(null), onChanged: () => { refresh(); },
        }) : null,
        modal && modal.type === 'confirm' ? h(ConfirmDialog, {
          modal, onClose: () => setModal(null), onConfirm: () => { const callback = modal.onConfirm; setModal(null); if (callback) callback(); },
        }) : null);
    }

    function SidebarGlyph(props) {
      const size = props && typeof props.size === 'number' ? props.size : 16;
      return h('svg', { width: size, height: size, viewBox: '0 0 16 16', fill: 'none', xmlns: 'http://www.w3.org/2000/svg', 'aria-hidden': 'true', style: { display: 'block' } },
        h('path', { d: 'M8 1.8 14 5 8 8.2 2 5 8 1.8Z', fill: 'currentColor', fillOpacity: 0.95 }),
        h('path', { d: 'M2 7.8 8 11l6-3.2', stroke: 'currentColor', strokeWidth: 1.35, strokeLinecap: 'round', strokeLinejoin: 'round' }),
        h('path', { d: 'M2 10.6 8 13.8l6-3.2', stroke: 'currentColor', strokeWidth: 1.35, strokeLinecap: 'round', strokeLinejoin: 'round', opacity: 0.65 }));
    }

    const DICTIONARIES = {
      zh: { nav: '我的插件' },
      en: { nav: 'My plugins' },
    };

    return {
      inject: ['slots', 'locale', 'remote', 'remote.pluginManager'],
      apply(ctx) {
        const t = ctx.locale.bind(NS);
        ctx.effect(() => ctx.locale.register(NS, DICTIONARIES), 'dsh-plugin-stack: dictionaries');
        ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
          name: 'sidebar.panellist', id: 'plugin-stack', order: 7, label: () => t('nav'), locale: NS,
        }, SidebarGlyph));
        ctx.slots.inject('main', () => ctx.slots.register({
          name: 'main', key: 'plugin-stack', locale: NS, inject: () => ({ pm: ctx.remote.pluginManager }),
        }, PluginStackPage));
      },
    };
}
