// 概率论与数理统计公式渲染与填空判分工具（纯原生 TS，配合自托管 KaTeX）

declare global {
  interface Window {
    katex?: {
      renderToString: (
        tex: string,
        opts?: { displayMode?: boolean; throwOnError?: boolean; strict?: boolean | string },
      ) => string;
    };
  }
}

export function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderTex(tex: string, displayMode: boolean): string {
  const cleaned = tex.trim();
  if (!cleaned) return '';
  if (typeof window !== 'undefined' && window.katex) {
    try {
      return window.katex.renderToString(cleaned, {
        displayMode,
        throwOnError: false,
        strict: 'ignore',
      });
    } catch {
      return `<span class="katex-error">${escapeHtml(cleaned)}</span>`;
    }
  }
  // KaTeX 尚未加载完成时的占位（待 script onload 后会统一重渲染）
  return displayMode
    ? `<div class="math-pending" data-display="1">${escapeHtml(cleaned)}</div>`
    : `<span class="math-pending">${escapeHtml(cleaned)}</span>`;
}

/**
 * 安全渲染包含 $$...$$ 块级公式和 $...$ 行内公式的中文题目文本。
 * 非公式部分全部做 HTML 转义并保留换行。
 */
export function renderMathText(raw: string): string {
  if (!raw) return '';
  // 先拆分 $$...$$ 块级公式（避免内部换行或单个 $ 干扰）
  const blockParts = raw.split(/(\$\$[\s\S]*?\$\$)/g);
  return blockParts
    .map((part) => {
      if (part.startsWith('$$') && part.endsWith('$$') && part.length >= 4) {
        return renderTex(part.slice(2, -2), true);
      }
      // 先将 $...$ 行内公式替换为占位符，再对纯文本统一做转义、**粗体**（允许内嵌公式）与换行处理
      const mathSlots: string[] = [];
      let textWithSlots = '';
      let i = 0;
      const n = part.length;
      while (i < n) {
        if (part[i] === '\\' && part[i + 1] === '$') {
          textWithSlots += '$';
          i += 2;
          continue;
        }
        if (part[i] === '$') {
          const end = part.indexOf('$', i + 1);
          if (end !== -1 && end > i + 1) {
            const idx = mathSlots.length;
            mathSlots.push(renderTex(part.slice(i + 1, end), false));
            textWithSlots += `\uE000${idx}\uE001`;
            i = end + 1;
            continue;
          }
        }
        let j = i;
        while (j < n && part[j] !== '$' && !(part[j] === '\\' && part[j + 1] === '$')) {
          j++;
        }
        textWithSlots += part.slice(i, j);
        i = j;
      }
      return escapeHtml(textWithSlots)
        .replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>')
        .replace(/\n/g, '<br />')
        .replace(/\uE000(\d+)\uE001/g, (_, idx) => mathSlots[Number(idx)] ?? '');
    })
    .join('');
}

/**
 * 若 KaTeX 使用 defer 加载且首帧尚未就绪，在加载完成后回调一次重渲染。
 */
export function onKatexReady(cb: () => void): void {
  if (typeof window === 'undefined') return;
  if (window.katex) return;
  let tries = 0;
  const timer = window.setInterval(() => {
    tries++;
    if (window.katex) {
      window.clearInterval(timer);
      cb();
    } else if (tries > 60) {
      window.clearInterval(timer);
    }
  }, 80);
}

/**
 * 归一化填空答案文本，支持全角符号、常见数学记号与空白容错。
 */
export function normMathFill(s: string): string {
  return s
    .trim()
    .replace(/^\$+|\$+$/g, '')
    .replace(/；/g, ';')
    .replace(/，/g, ',')
    .replace(/（/g, '(')
    .replace(/）/g, ')')
    .replace(/｛/g, '{')
    .replace(/｝/g, '}')
    .replace(/＝/g, '=')
    .replace(/－|−/g, '-')
    .replace(/／/g, '/')
    .replace(/×/g, '*')
    .replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, '($1)/($2)')
    .replace(/\\overline\{([^{}]+)\}/g, 'bar($1)')
    .replace(/\\bar\{([^{}]+)\}/g, 'bar($1)')
    .replace(/\\cup/g, '∪')
    .replace(/\\cap/g, '∩')
    .replace(/\\emptyset|\\varnothing/g, '∅')
    .replace(/\\sigma/g, 'σ')
    .replace(/\\mu/g, 'μ')
    .replace(/\\lambda/g, 'λ')
    .replace(/\\pi/g, 'π')
    .replace(/\\Phi/g, 'Φ')
    .replace(/\\alpha/g, 'α')
    .replace(/\\beta/g, 'β')
    .replace(/\\rho/g, 'ρ')
    .replace(/\\le/g, '<=')
    .replace(/\\ge/g, '>=')
    .replace(/\\sim/g, '~')
    .replace(/\s+/g, '')
    .toLowerCase();
}

/**
 * 尝试将简单数值/分数/百分数解析为浮点数（如 1/4, (1)/(4), 0.25, 25%, -3/8）。
 */
export function parseSimpleNumber(s: string): number | null {
  let t = s
    .trim()
    .replace(/^\$+|\$+$/g, '')
    .replace(/−|－/g, '-')
    .replace(/／/g, '/')
    .replace(/\s+/g, '');
  if (!t) return null;
  if (t.endsWith('%')) {
    const v = Number(t.slice(0, -1));
    return Number.isFinite(v) ? v / 100 : null;
  }
  const fracLatex = t.match(/^(-?)\\frac\{(-?\d+(?:\.\d+)?)\}\{(-?\d+(?:\.\d+)?)\}$/);
  if (fracLatex) {
    const sign = fracLatex[1] === '-' ? -1 : 1;
    const num = Number(fracLatex[2]);
    const den = Number(fracLatex[3]);
    if (den !== 0 && Number.isFinite(num) && Number.isFinite(den)) return (sign * num) / den;
  }
  const fracPlain = t.match(/^\(?(-?\d+(?:\.\d+)?)\)?\/\(?(-?\d+(?:\.\d+)?)\)?$/);
  if (fracPlain) {
    const num = Number(fracPlain[1]);
    const den = Number(fracPlain[2]);
    if (den !== 0 && Number.isFinite(num) && Number.isFinite(den)) return num / den;
  }
  if (/^-?\d+(?:\.\d+)?$/.test(t)) {
    const v = Number(t);
    return Number.isFinite(v) ? v : null;
  }
  return null;
}

/**
 * 判定用户填空值是否与任一候选标准答案等价（字符串规范化 OR 数值误差 < 1e-4）。
 */
export function isFillBlankMatch(userVal: string, accepted: string[]): boolean {
  const uNorm = normMathFill(userVal);
  if (!uNorm) return false;
  const uNum = parseSimpleNumber(userVal);
  return accepted.some((acc) => {
    if (normMathFill(acc) === uNorm) return true;
    if (uNum !== null) {
      const aNum = parseSimpleNumber(acc);
      if (aNum !== null && Math.abs(uNum - aNum) < 1e-4) return true;
    }
    return false;
  });
}
