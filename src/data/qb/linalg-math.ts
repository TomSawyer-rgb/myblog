// 线性代数公式渲染、数据表格渲染与矩阵/数值填空判分工具（配合自托管 KaTeX）
import { escapeHtml, onKatexReady, parseSimpleNumber, renderMathText } from './prob-math';

export { escapeHtml, onKatexReady, parseSimpleNumber, renderMathText };

export interface BankTable {
  headers: string[];
  rows: string[][];
}

/**
 * 安全渲染综合应用题的数据表格，单元格支持行内 KaTeX 公式。
 */
export function renderTableHtml(table: BankTable): string {
  if (!table || !Array.isArray(table.headers) || !Array.isArray(table.rows)) return '';
  const thead = table.headers
    .map((h) => `<th>${renderMathText(String(h ?? ''))}</th>`)
    .join('');
  const tbody = table.rows
    .map(
      (row) =>
        `<tr>${row.map((cell) => `<td>${renderMathText(String(cell ?? ''))}</td>`).join('')}</tr>`,
    )
    .join('');
  return `<div class="bk-table-wrap"><table class="bk-table"><thead><tr>${thead}</tr></thead><tbody>${tbody}</tbody></table></div>`;
}

/**
 * 归一化线性代数填空答案文本（兼容 LaTeX 常见命令、全角符号与幂次简写）。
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
    .replace(/［/g, '[')
    .replace(/］/g, ']')
    .replace(/＝/g, '=')
    .replace(/－|−/g, '-')
    .replace(/／/g, '/')
    .replace(/×/g, '*')
    .replace(/≠|\\neq|\\ne(?![a-z])/g, '!=')
    .replace(/≤|\\leq|\\le(?![a-z])/g, '<=')
    .replace(/≥|\\geq|\\ge(?![a-z])/g, '>=')
    .replace(/\\cdot/g, '*')
    .replace(/\\times/g, '*')
    .replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, '($1)/($2)')
    .replace(/\\left\s*([()[\]|])/g, '$1')
    .replace(/\\right\s*([()[\]|])/g, '$1')
    .replace(/\^\{\s*-1\s*\}/g, '^-1')
    .replace(/\^\{\s*T\s*\}/gi, '^t')
    .replace(/\^T/g, '^t')
    .replace(/'/g, '^t')
    .replace(/\^\{\s*\*\s*\}/g, '^*')
    .replace(/\\lambda/g, 'λ')
    .replace(/\\alpha/g, 'α')
    .replace(/\\beta/g, 'β')
    .replace(/\\gamma/g, 'γ')
    .replace(/\\xi/g, 'ξ')
    .replace(/\\eta/g, 'η')
    .replace(/\\mu/g, 'μ')
    .replace(/\\sigma/g, 'σ')
    .replace(/\\sqrt\{([^{}]+)\}/g, 'sqrt($1)')
    .replace(/\\det\s*\(?([A-Za-z])\)?/g, '|$1|')
    .replace(/\\text\{([^{}]+)\}/g, '$1')
    .replace(/\\mathrm\{([^{}]+)\}/g, '$1')
    .replace(/\\operatorname\{rank\}/g, 'r')
    .replace(/\s+/g, '')
    .toLowerCase();
}

/**
 * 解析矩阵为二维数值数组；支持：
 * - 行写简写：`1 2; 3 4`、`1,2;3,4`、`-1 1/2 0; 0 3 4`
 * - JSON/方括号：`[[1,2],[3,4]]`
 * - LaTeX 环境：`\begin{pmatrix}1&2\\3&4\end{pmatrix}` / `bmatrix` / `matrix`
 * 非纯数值矩阵或行列不齐时返回 null。
 */
export function parseMatrixNumbers(raw: string): number[][] | null {
  let s = raw
    .trim()
    .replace(/^\$+|\$+$/g, '')
    .replace(/；/g, ';')
    .replace(/，/g, ',')
    .replace(/－|−/g, '-')
    .replace(/／/g, '/')
    .replace(/\\left\s*[([\]]/g, '')
    .replace(/\\right\s*[)\]]/g, '')
    .replace(/\\begin\{[pbvB]?matrix\}/g, '')
    .replace(/\\end\{[pbvB]?matrix\}/g, '')
    .trim();

  if (!s) return null;

  // 把 JSON 风格的 `], [` 替换为 `;`，并去掉外层括号
  if (s.includes('],[') || /\],\s*\[/.test(s)) {
    s = s.replace(/\],\s*\[/g, ';').replace(/^\s*\[\s*\[\s*/, '').replace(/\s*\]\s*\]\s*$/, '');
  } else if (s.startsWith('[') && s.endsWith(']')) {
    s = s.slice(1, -1).trim();
  }

  // 把 `\\` 或换行统一为 `;`
  s = s.replace(/\\\\/g, ';').replace(/\r?\n+/g, ';');
  const rowStrs = s
    .split(';')
    .map((r) => r.trim())
    .filter((r) => r.length > 0);
  if (rowStrs.length === 0) return null;

  const matrix: number[][] = [];
  for (const rStr of rowStrs) {
    const cleaned = rStr.replace(/^\[|\]$/g, '').trim();
    const tokens =
      cleaned.includes('&')
        ? cleaned.split('&')
        : cleaned.includes(',')
          ? cleaned.split(',')
          : cleaned.split(/\s+/);
    const nums: number[] = [];
    for (const tok of tokens) {
      const t = tok.trim();
      if (!t) continue;
      const n = parseSimpleNumber(t);
      if (n === null) return null;
      nums.push(n);
    }
    if (nums.length === 0) return null;
    matrix.push(nums);
  }

  const cols = matrix[0].length;
  if (!matrix.every((row) => row.length === cols)) return null;
  return matrix;
}

/**
 * 归一化矩阵为标准字符串表示，供快速等值比对（数值保留 4 位小数）。
 */
export function normMatrixAnswer(raw: string): string | null {
  const mat = parseMatrixNumbers(raw);
  if (!mat) return null;
  return mat
    .map((row) =>
      row
        .map((v) => {
          const rounded = Math.abs(v) < 1e-9 ? 0 : Number(v.toFixed(4));
          return String(rounded);
        })
        .join(','),
    )
    .join(';');
}

function matricesEqual(a: number[][], b: number[][], tol = 1e-3): boolean {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) {
    if (a[i].length !== b[i].length) return false;
    for (let j = 0; j < a[i].length; j++) {
      if (Math.abs(a[i][j] - b[i][j]) > tol) return false;
    }
  }
  return true;
}

/**
 * 判定用户填空值是否与任一候选标准答案等价：
 * 1. 当为矩阵填空（或候选/输入能解析为矩阵）时，逐元素按数值容差比对；
 * 2. 字符串归一化全等比对；
 * 3. 单一数值/分数/百分数数值容差比对（< 1e-4）。
 */
export function isFillBlankMatch(
  userVal: string,
  accepted: string[],
  fillMode?: 'matrix' | 'default',
): boolean {
  const uTrim = userVal.trim();
  if (!uTrim) return false;

  if (fillMode === 'matrix') {
    const uMat = parseMatrixNumbers(uTrim);
    if (uMat) {
      for (const acc of accepted) {
        const aMat = parseMatrixNumbers(acc);
        if (aMat && matricesEqual(uMat, aMat)) return true;
      }
    }
  }

  const uNorm = normMathFill(uTrim);
  const uNum = parseSimpleNumber(uTrim);
  const uLooksMatrix =
    fillMode === 'matrix' ||
    uTrim.includes(';') ||
    uTrim.includes('；') ||
    uTrim.includes('\\\\') ||
    uTrim.includes('\\begin{') ||
    uTrim.includes('],[');
  const uMatFallback = uLooksMatrix ? parseMatrixNumbers(uTrim) : null;

  return accepted.some((acc) => {
    if (normMathFill(acc) === uNorm) return true;
    if (uNum !== null) {
      const aNum = parseSimpleNumber(acc);
      if (aNum !== null && Math.abs(uNum - aNum) < 1e-4) return true;
    }
    if (uMatFallback) {
      const aMat = parseMatrixNumbers(acc);
      if (aMat && matricesEqual(uMatFallback, aMat)) return true;
    }
    return false;
  });
}
