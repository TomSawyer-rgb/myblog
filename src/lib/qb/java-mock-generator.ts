// 《面向对象程序设计（JAVA）》高质量无限随机模拟考场组卷引擎
// 支持 8 大章节分层均衡抽样、编程题难度梯度配对、跨卷避重、错题强化、避开固定卷 A/B 与确定性种子复现

export type MockMode = 'balanced' | 'weakness' | 'fresh';
export type MockScale = 'full' | 'half';
export type SectionKey = 'single' | 'multiple' | 'fill' | 'judge' | 'programming';
export type ChapterId =
  | 'basics'
  | 'control_array'
  | 'oop_class'
  | 'oop_poly'
  | 'exception_api'
  | 'collection'
  | 'io'
  | 'thread_net';

export interface ChapterDef {
  id: ChapterId;
  label: string;
  shortLabel: string;
}

export const CHAPTER_DEFS: readonly ChapterDef[] = [
  { id: 'basics', label: 'Java 基础与语法', shortLabel: 'Java基础' },
  { id: 'control_array', label: '流程控制与数组算法', shortLabel: '流程/数组' },
  { id: 'oop_class', label: '类、对象与封装', shortLabel: '类与封装' },
  { id: 'oop_poly', label: '继承、多态与接口', shortLabel: '继承/多态' },
  { id: 'exception_api', label: '异常处理与常用类', shortLabel: '异常/常用类' },
  { id: 'collection', label: '集合框架与泛型', shortLabel: '集合/泛型' },
  { id: 'io', label: '文件操作与 IO 流', shortLabel: 'IO流' },
  { id: 'thread_net', label: '多线程、网络与 GC', shortLabel: '线程/网络/GC' },
] as const;

export const CHAPTER_MAP: Record<ChapterId, ChapterDef> = Object.fromEntries(
  CHAPTER_DEFS.map((c) => [c.id, c]),
) as Record<ChapterId, ChapterDef>;

export interface ScaleSectionConfig {
  key: SectionKey;
  label: string;
  count: number;
  perScore: number;
  total: number;
  range: string;
}

export interface ScaleConfig {
  id: MockScale;
  label: string;
  shortLabel: string;
  totalQuestions: number;
  totalScore: number;
  timeLimitSec: number;
  sections: ScaleSectionConfig[];
}

export const MOCK_SCALES: Record<MockScale, ScaleConfig> = {
  full: {
    id: 'full',
    label: '标准期末全真（72 题 · 100 分）',
    shortLabel: '全真 72 题',
    totalQuestions: 72,
    totalScore: 100,
    timeLimitSec: 120 * 60,
    sections: [
      { key: 'single', label: '一、单选题', count: 20, perScore: 1, total: 20, range: '1–20' },
      { key: 'multiple', label: '二、多选题', count: 30, perScore: 1, total: 30, range: '21–50' },
      { key: 'fill', label: '三、填空题', count: 5, perScore: 3, total: 15, range: '51–55' },
      { key: 'judge', label: '四、判断题', count: 15, perScore: 1, total: 15, range: '56–70' },
      { key: 'programming', label: '五、程序题', count: 2, perScore: 10, total: 20, range: '71–72' },
    ],
  },
  half: {
    id: 'half',
    label: '半卷快速冲刺（35 题 · 50 分）',
    shortLabel: '半卷 35 题',
    totalQuestions: 35,
    totalScore: 50,
    timeLimitSec: 60 * 60,
    sections: [
      { key: 'single', label: '一、单选题', count: 10, perScore: 1, total: 10, range: '1–10' },
      { key: 'multiple', label: '二、多选题', count: 15, perScore: 1, total: 15, range: '11–25' },
      { key: 'fill', label: '三、填空题', count: 3, perScore: 3, total: 9, range: '26–28' },
      { key: 'judge', label: '四、判断题', count: 6, perScore: 1, total: 6, range: '29–34' },
      { key: 'programming', label: '五、程序题', count: 1, perScore: 10, total: 10, range: '35' },
    ],
  },
};

export interface BankItemInput {
  uid: string;
  type: 'single' | 'multiple' | 'fill' | 'judge' | 'programming' | 'short';
  num: number;
  stem: string;
  options?: { key: string; text: string }[];
  blanks?: string[][];
  answer: string | string[] | boolean;
  explanation?: string;
}

export interface MockSingleQuestion {
  no: number;
  uid: string;
  origId: number;
  chapter: ChapterId;
  tag: string;
  stem: string;
  code?: string;
  options: { key: string; text: string }[];
  answer: string;
  explanation: string;
}

export interface MockMultipleQuestion {
  no: number;
  uid: string;
  origId: number;
  chapter: ChapterId;
  tag: string;
  stem: string;
  code?: string;
  options: { key: string; text: string }[];
  answer: string[];
  explanation: string;
}

export interface MockFillQuestion {
  no: number;
  uid: string;
  origId: number;
  chapter: ChapterId;
  tag: string;
  stem: string;
  code?: string;
  blanks: string[][];
  displayAnswer: string;
  explanation: string;
}

export interface MockJudgeQuestion {
  no: number;
  uid: string;
  origId: number;
  chapter: ChapterId;
  tag: string;
  stem: string;
  answer: boolean;
  explanation: string;
}

export interface MockProgrammingQuestion {
  no: number;
  uid: string;
  origId: number;
  chapter: ChapterId;
  tag: string;
  title: string;
  stem: string;
  answerCode: string;
  explanation: string;
}

export interface MockExamPaper {
  seed: string;
  mode: MockMode;
  scale: MockScale;
  title: string;
  timeLimitSec: number;
  totalScore: number;
  totalQuestions: number;
  sections: ScaleSectionConfig[];
  notices: string[];
  singles: MockSingleQuestion[];
  multiples: MockMultipleQuestion[];
  fills: MockFillQuestion[];
  judges: MockJudgeQuestion[];
  programmings: MockProgrammingQuestion[];
}

export interface GenerateMockOptions {
  seed?: string;
  scale: MockScale;
  mode: MockMode;
  recentUids?: Iterable<string>;
  wrongUids?: Iterable<string>;
  doneUids?: Iterable<string>;
  fixedPaperUids?: ReadonlySet<string>;
}

const CHAPTER_ORDER: Record<ChapterId, number> = {
  basics: 0,
  control_array: 1,
  oop_class: 2,
  oop_poly: 3,
  exception_api: 4,
  collection: 5,
  io: 6,
  thread_net: 7,
};

// 极简编程入门题（降低抽中权重，提高试卷区分度）
const TRIVIAL_PROG_UIDS = new Set(['P-001', 'P-008', 'P-012', 'P-013', 'P-019', 'P-021', 'P-026']);
const SIMPLE_PROG_UIDS = new Set(['P-003', 'P-004', 'P-020', 'P-024']);

// 确定性哈希与 Mulberry32 伪随机数生成器
function fnv1aHash(str: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

function mulberry32(seedNum: number): () => number {
  let a = seedNum >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function normalizeSeed(raw: string, scale: MockScale): string {
  const cleaned = raw
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9-]/g, '')
    .slice(0, 16);
  if (!cleaned) return createRandomSeed(scale);
  return cleaned;
}

export function createRandomSeed(scale: MockScale): string {
  const prefix = scale === 'half' ? 'JVH' : 'JV';
  let n = 0;
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    const buf = new Uint32Array(1);
    crypto.getRandomValues(buf);
    n = 10000 + (buf[0] % 90000);
  } else {
    n = 10000 + Math.floor(Math.random() * 90000);
  }
  return `${prefix}-${n}`;
}

// 按题干关键词 + 编号区间双重规则对题目归类到 8 大章节
export function classifyBankItem(item: BankItemInput): ChapterId {
  const text = `${item.stem}\n${(item.options ?? []).map((o) => o.text).join(' ')}`;

  // 1. 多线程、网络与 GC（特征最鲜明，优先判断；短缩写加词边界防误伤）
  if (
    /(synchronized|Runnable|Callable|Thread|线程池|死锁|wait\s*\(|notify|ReentrantLock|Lock接口|守护线程|进程与线程|多线程|并发|Socket|ServerSocket|Datagram|\bTCP\b|\bUDP\b|InetAddress|IP地址|端口号|网络编程|\bURL\b|网页下载|垃圾回收|Garbage|\bGC\b|System\.gc)/i.test(
      text,
    )
  ) {
    return 'thread_net';
  }

  // 2. IO 流与文件操作
  if (
    /(FileInputStream|FileOutputStream|BufferedReader|BufferedWriter|BufferedInputStream|BufferedOutputStream|FileReader|FileWriter|InputStream|OutputStream|ObjectInputStream|ObjectOutputStream|Serializable|序列化|字节流|字符流|缓冲流|转换流|文件拷贝|new File\(|exists\(\)|getAbsolutePath|createNewFile|listFiles)/i.test(
      text,
    ) ||
    /(IO流|I\/O|读文件|写文件|文件路径|文件夹)/.test(text)
  ) {
    return 'io';
  }

  // 3. 集合与泛型
  if (
    /(ArrayList|LinkedList|HashSet|TreeSet|LinkedHashSet|HashMap|TreeMap|LinkedHashMap|Hashtable|ConcurrentHashMap|Vector|Iterator|迭代器|Collections\.|Collection接口|List接口|Set接口|Map接口|泛型|键值对|Entry|comparable|comparator)/i.test(
      text,
    )
  ) {
    return 'collection';
  }

  // 4. 异常与常用类
  if (
    /(Exception|try\s*\{|try\s*-?\s*catch|finally|throw\b|throws\b|异常|NullPointer|Arithmetic|ArrayIndexOutOfBounds|ClassCast|StringBuffer|StringBuilder|Integer|包装类|自动装箱|拆箱|equals\s*\(|hashCode|String常量池|substring|indexOf|split\(|toString|Math\.|Random|Date|LocalDate|Scanner|System\.out\.printf|正则表达式|Pattern|Matcher)/i.test(
      text,
    )
  ) {
    return 'exception_api';
  }

  // 5. 继承、多态与接口
  if (
    /(extends|implements|interface|abstract|抽象类|抽象方法|接口|多态|继承|重写|Override|instanceof|向上转型|向下转型|super\(|super\.|final\s*类|final修饰)/i.test(
      text,
    )
  ) {
    return 'oop_poly';
  }

  // 6. 类与对象封装
  if (
    /(构造方法|构造器|重载|overload|this\(|this\.|private|protected|封装|setter|getter|static\s*变量|static\s*方法|static代码块|静态变量|静态方法|静态代码块|成员变量|局部变量|类与对象|创建对象|实例化|对象数组|标准类|JavaBean|类是对|Car c = new)/i.test(
      text,
    )
  ) {
    return 'oop_class';
  }

  // 7. 流程控制与数组算法
  if (
    /(switch|while|do-while|for\s*\(|增强for|break|continue|循环|分支|条件语句|if\s*\(|else\s*if|二维数组|一维数组|数组|array|Arrays\.|冒泡排序|选择排序|插入排序|递推|递归|查找|九九乘法|闰年|素数|阶乘|最大值|最小值|星星|图形|猜数字|密码|月份|星期|成绩等级)/i.test(
      text,
    )
  ) {
    return 'control_array';
  }

  // 8. 题号区间兜底（适配原复习题库的章节顺序）
  const n = item.num;
  if (item.type === 'single') {
    if (n <= 75) return 'basics';
    if (n <= 116) return 'control_array';
    if (n <= 178) return 'oop_class';
    if (n <= 220) return 'oop_poly';
    if (n <= 258) return 'exception_api';
    if (n <= 318) return 'collection';
    if (n <= 338) return 'io';
    return 'thread_net';
  }
  if (item.type === 'multiple') {
    if (n <= 8) return 'basics';
    if (n <= 14) return 'control_array';
    if (n <= 20) return 'oop_class';
    if (n <= 28) return 'oop_poly';
    if (n <= 38) return 'exception_api';
    if (n <= 47) return 'io';
    if (n <= 58) return 'collection';
    return 'thread_net';
  }
  if (item.type === 'fill') {
    if (n <= 10) return 'control_array';
    if (n <= 22) return 'oop_class';
    if (n <= 24) return 'oop_poly';
    if (n <= 28) return 'exception_api';
    if (n <= 33) return 'io';
    if (n <= 37) return 'thread_net';
    return 'control_array';
  }
  if (item.type === 'judge') {
    if (n <= 10) return 'basics';
    if (n <= 24) return 'control_array';
    if (n <= 40) return 'oop_class';
    if (n <= 48) return 'oop_poly';
    if (n <= 55) return 'exception_api';
    if (n <= 60) return 'io';
    if (n <= 74) return 'collection';
    return 'thread_net';
  }
  if (item.type === 'programming') {
    if (n <= 29) return 'control_array';
    if (n <= 39) return 'oop_class';
    if (n <= 43) return 'oop_poly';
    if (n <= 50) return 'exception_api';
    if (n <= 57) return 'collection';
    if (n <= 59) return 'io';
    if (n <= 62) return 'thread_net';
    return 'control_array';
  }

  return 'basics';
}

function isTierBProgramming(item: BankItemInput, chapter: ChapterId): boolean {
  if (item.uid === 'P-005' || item.uid === 'P-017') return true;
  return (
    chapter === 'oop_class' ||
    chapter === 'oop_poly' ||
    chapter === 'exception_api' ||
    chapter === 'collection' ||
    chapter === 'io' ||
    chapter === 'thread_net'
  );
}

// 题面文本与代码段智能分离
export function splitStemAndCode(stem: string): { stem: string; code?: string } {
  if (!stem.includes('\n')) return { stem: stem.trim() };
  const hasCodeLike =
    /(public class|public static|void main|System\.out|import java\.|interface |extends |for\s*\(|while\s*\(|try\s*\{|switch\s*\(|int\s+\w+\s*=|String\s+\w+\s*=|byte\s+\w+\s*=|class\s+\w+)/.test(
      stem,
    );
  if (!hasCodeLike) return { stem: stem.trim() };

  const lines = stem.split('\n');
  const codeStart = lines.findIndex((l) =>
    /^\s*(public\s+|class\s+|interface\s+|import\s+java|static\s+|int\s+|byte\s+|short\s+|long\s+|double\s+|float\s+|char\s+|boolean\s+|String\s+|for\s*\(|while\s*\(|do\s*\{|if\s*\(|switch\s*\(|try\s*\{|Set<|Map<|List<|File\s+|main\s*\()/.test(
      l,
    ),
  );
  if (codeStart < 0) return { stem: stem.trim() };
  if (codeStart === 0) return { stem: '阅读下列程序，回答问题：', code: stem.trim() };

  const head = lines.slice(0, codeStart).join('\n').trim();
  const rest = lines.slice(codeStart).join('\n').trim();
  if (rest.length < 12) return { stem: stem.trim() };
  return { stem: head, code: rest };
}

function extractProgrammingTitle(stem: string): string {
  const lines = stem
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l.length > 0);
  let chosen = '';
  for (const line of lines) {
    const cleaned = line
      .replace(/^(【[^】]+】\s*)+/g, '')
      .replace(/^题目[：:]\s*/, '')
      .replace(/^例题\s*[\d.]+\s*/, '')
      .replace(/（OJ版）|\(OJ版\)|（训练题[^）]*）|\(训练题[^)]*\)|（接快排）|\(接快排\)/g, '')
      .trim();
    if (cleaned && cleaned !== '题目描述') {
      chosen = cleaned;
      break;
    }
  }
  if (!chosen) return 'Java 编程综合题';
  return chosen.length > 42 ? `${chosen.slice(0, 42)}…` : chosen;
}

function stemFingerprint(stem: string): string {
  const stripped = stem
    .replace(/【[^】]+】/g, '')
    .replace(/[（()）\s、，。？！：:；;.,?!'"“”‘’]/g, '')
    .toLowerCase();
  return stripped.slice(0, 26);
}

// 按权重无放回抽取单个元素
function weightedPick<T>(pool: T[], weights: number[], rand: () => number): number {
  let sum = 0;
  for (let i = 0; i < weights.length; i++) sum += Math.max(0.0001, weights[i]);
  let target = rand() * sum;
  for (let i = 0; i < pool.length; i++) {
    target -= Math.max(0.0001, weights[i]);
    if (target <= 0) return i;
  }
  return pool.length - 1;
}

// 依据最大余额法按各章节池规模分配目标配额，尽量保证有题章节都有覆盖
function allocateChapterQuotas(
  buckets: Map<ChapterId, BankItemInput[]>,
  target: number,
): Map<ChapterId, number> {
  const quotas = new Map<ChapterId, number>();
  const active = [...buckets.entries()].filter(([, arr]) => arr.length > 0);
  if (active.length === 0 || target <= 0) return quotas;

  const totalAvail = active.reduce((acc, [, arr]) => acc + arr.length, 0);
  if (totalAvail <= target) {
    for (const [ch, arr] of active) quotas.set(ch, arr.length);
    return quotas;
  }

  let assigned = 0;
  const remainders: { ch: ChapterId; rem: number; cap: number }[] = [];

  for (const [ch, arr] of active) {
    const exact = (arr.length / totalAvail) * target;
    let base = Math.floor(exact);
    // 当目标数量充足且章节非空时，至少保证 1 题覆盖
    if (base === 0 && target >= active.length && arr.length >= 1) {
      base = 1;
    }
    base = Math.min(base, arr.length);
    quotas.set(ch, base);
    assigned += base;
    remainders.push({ ch, rem: exact - base, cap: arr.length });
  }

  // 如果因为“保底 1 题”超出了 target，从配额最多的章节依次收回
  while (assigned > target) {
    const candidates = [...quotas.entries()].filter(([, q]) => q > 1).sort((a, b) => b[1] - a[1]);
    if (candidates.length === 0) break;
    const [ch, q] = candidates[0];
    quotas.set(ch, q - 1);
    assigned--;
  }

  // 补齐剩余名额（按小数余数降序）
  remainders.sort((a, b) => b.rem - a.rem);
  while (assigned < target) {
    let added = false;
    for (const r of remainders) {
      const cur = quotas.get(r.ch) ?? 0;
      if (cur < r.cap) {
        quotas.set(r.ch, cur + 1);
        assigned++;
        added = true;
        if (assigned >= target) break;
      }
    }
    if (!added) break;
  }

  return quotas;
}

export function generateMockPaper(
  bankItems: BankItemInput[],
  options: GenerateMockOptions,
): MockExamPaper {
  const scaleCfg = MOCK_SCALES[options.scale];
  const seed = normalizeSeed(options.seed || createRandomSeed(options.scale), options.scale);
  const mode = options.mode;
  const rand = mulberry32(fnv1aHash(`${seed}|${options.scale}|${mode}`));

  const recentSet = new Set(options.recentUids ?? []);
  const wrongSet = new Set(options.wrongUids ?? []);
  const doneSet = new Set(options.doneUids ?? []);
  const fixedSet = options.fixedPaperUids ?? new Set<string>();

  const notices: string[] = [];
  if (mode === 'weakness' && wrongSet.size === 0) {
    notices.push('当前暂无错题记录，已自动优先抽取未做题目，做完交卷后将自动沉淀错题池。');
  }

  // 预计算章节映射
  const chapterOf = new Map<string, ChapterId>();
  const byType: Record<SectionKey, BankItemInput[]> = {
    single: [],
    multiple: [],
    fill: [],
    judge: [],
    programming: [],
  };

  for (const it of bankItems) {
    if (it.type === 'short') continue;
    chapterOf.set(it.uid, classifyBankItem(it));
    byType[it.type].push(it);
  }

  function weightOf(item: BankItemInput): number {
    let w = 1;
    if (recentSet.has(item.uid)) w *= 0.08;

    if (mode === 'balanced') {
      if (!doneSet.has(item.uid)) w *= 1.4;
      else if (!wrongSet.has(item.uid)) w *= 0.7;
    } else if (mode === 'weakness') {
      if (wrongSet.has(item.uid)) w *= 12.0;
      else if (!doneSet.has(item.uid)) w *= 2.2;
      else w *= 0.35;
    }

    // 填空题 F-019 有 8 空过长，降权处理避免过于繁重
    if (item.uid === 'F-019') w *= 0.35;

    // 极简编程题降权，保证模拟卷区分度
    if (item.type === 'programming') {
      if (TRIVIAL_PROG_UIDS.has(item.uid)) w *= 0.1;
      else if (SIMPLE_PROG_UIDS.has(item.uid)) w *= 0.25;
    }

    // 微小随机扰动打破平票
    w *= 0.92 + rand() * 0.16;
    return w;
  }

  function drawFromPool(
    pool: BankItemInput[],
    target: number,
    usedUids: Set<string>,
    usedFingerprints: Set<string>,
    strictFresh: boolean,
  ): BankItemInput[] {
    const avail = pool.filter((it) => !usedUids.has(it.uid));
    if (avail.length === 0 || target <= 0) return [];

    // 按章节分桶
    const buckets = new Map<ChapterId, BankItemInput[]>();
    for (const def of CHAPTER_DEFS) buckets.set(def.id, []);
    for (const it of avail) {
      const ch = chapterOf.get(it.uid) ?? 'basics';
      buckets.get(ch)!.push(it);
    }

    const quotas = allocateChapterQuotas(buckets, target);
    const chosen: BankItemInput[] = [];

    for (const def of CHAPTER_DEFS) {
      const need = quotas.get(def.id) ?? 0;
      const list = [...(buckets.get(def.id) ?? [])];
      let pickedHere = 0;
      while (pickedHere < need && list.length > 0) {
        // 先尽量避免同卷内题干高度同质
        const nonDupIndices = list
          .map((it, idx) => ({ idx, fp: stemFingerprint(it.stem) }))
          .filter((x) => !x.fp || !usedFingerprints.has(x.fp))
          .map((x) => x.idx);

        const candidateIdxList =
          nonDupIndices.length > 0 ? nonDupIndices : list.map((_, idx) => idx);
        const candidates = candidateIdxList.map((i) => list[i]);
        const weights = candidates.map(weightOf);
        const localIdx = weightedPick(candidates, weights, rand);
        const realIdx = candidateIdxList[localIdx];
        const picked = list.splice(realIdx, 1)[0];

        chosen.push(picked);
        usedUids.add(picked.uid);
        const fp = stemFingerprint(picked.stem);
        if (fp) usedFingerprints.add(fp);
        pickedHere++;
      }
    }

    // 兜底补齐未达到的目标数量（如遇同质过滤或保底调整）
    if (chosen.length < target && !strictFresh) {
      const rest = avail.filter((it) => !usedUids.has(it.uid));
      while (chosen.length < target && rest.length > 0) {
        const idx = weightedPick(rest, rest.map(weightOf), rand);
        const picked = rest.splice(idx, 1)[0];
        chosen.push(picked);
        usedUids.add(picked.uid);
      }
    }

    return chosen;
  }

  function selectSection(key: SectionKey, target: number, label: string): BankItemInput[] {
    const pool = byType[key];
    const usedUids = new Set<string>();
    const usedFps = new Set<string>();

    let picked: BankItemInput[] = [];
    if (mode === 'fresh' && fixedSet.size > 0) {
      const nonFixed = pool.filter((it) => !fixedSet.has(it.uid));
      if (nonFixed.length >= target) {
        picked = drawFromPool(nonFixed, target, usedUids, usedFps, false);
      } else {
        // 先全部纳入非 A/B 题目，再按章节缺口从固定卷补齐
        picked = [...nonFixed];
        picked.forEach((it) => {
          usedUids.add(it.uid);
          const fp = stemFingerprint(it.stem);
          if (fp) usedFps.add(fp);
        });
        const deficit = target - picked.length;
        const fallback = pool.filter((it) => fixedSet.has(it.uid));
        const extra = drawFromPool(fallback, deficit, usedUids, usedFps, false);
        picked.push(...extra);
        if (extra.length > 0) {
          notices.push(
            `${label}中未在卷 A/B 出现的母库题仅余 ${nonFixed.length} 题，已全部纳入并智能补齐 ${extra.length} 题。`,
          );
        }
      }
    } else {
      picked = drawFromPool(pool, target, usedUids, usedFps, false);
    }

    // 同一大题内按章节顺序排列，卷面结构更像正式考试
    picked.sort((a, b) => {
      const ca = CHAPTER_ORDER[chapterOf.get(a.uid) ?? 'basics'];
      const cb = CHAPTER_ORDER[chapterOf.get(b.uid) ?? 'basics'];
      return ca - cb;
    });
    return picked;
  }

  function selectProgramming(target: number): BankItemInput[] {
    const pool = byType.programming;
    const basePool =
      mode === 'fresh' && fixedSet.size > 0
        ? pool.filter((it) => !fixedSet.has(it.uid))
        : pool;
    const usable = basePool.length >= target ? basePool : pool;

    const tierA = usable.filter((it) => !isTierBProgramming(it, chapterOf.get(it.uid) ?? 'control_array'));
    const tierB = usable.filter((it) => isTierBProgramming(it, chapterOf.get(it.uid) ?? 'oop_class'));

    const picked: BankItemInput[] = [];
    const usedUids = new Set<string>();

    const pickOne = (arr: BankItemInput[]): BankItemInput | null => {
      const cand = arr.filter((it) => !usedUids.has(it.uid));
      if (cand.length === 0) return null;
      const idx = weightedPick(cand, cand.map(weightOf), rand);
      const item = cand[idx];
      usedUids.add(item.uid);
      return item;
    };

    if (target === 1) {
      // 半卷冲刺优先抽 Tier B 综合题
      const b = pickOne(tierB) ?? pickOne(usable);
      if (b) picked.push(b);
    } else {
      // 全真卷：第 1 题基础/数组/算法（Tier A），第 2 题 OOP/异常/集合/IO/线程（Tier B）
      const a = pickOne(tierA) ?? pickOne(usable);
      if (a) picked.push(a);
      const b = pickOne(tierB) ?? pickOne(usable);
      if (b) picked.push(b);
      while (picked.length < target) {
        const extra = pickOne(usable);
        if (!extra) break;
        picked.push(extra);
      }
    }

    return picked;
  }

  const singleCnt = scaleCfg.sections.find((s) => s.key === 'single')!.count;
  const multiCnt = scaleCfg.sections.find((s) => s.key === 'multiple')!.count;
  const fillCnt = scaleCfg.sections.find((s) => s.key === 'fill')!.count;
  const judgeCnt = scaleCfg.sections.find((s) => s.key === 'judge')!.count;
  const progCnt = scaleCfg.sections.find((s) => s.key === 'programming')!.count;

  const rawSingles = selectSection('single', singleCnt, '单选题');
  const rawMultiples = selectSection('multiple', multiCnt, '多选题');
  const rawFills = selectSection('fill', fillCnt, '填空题');
  const rawJudges = selectSection('judge', judgeCnt, '判断题');
  const rawProgs = selectProgramming(progCnt);

  let noCursor = 1;

  const singles: MockSingleQuestion[] = rawSingles.map((it) => {
    const ch = chapterOf.get(it.uid) ?? 'basics';
    const split = splitStemAndCode(it.stem);
    return {
      no: noCursor++,
      uid: it.uid,
      origId: it.num,
      chapter: ch,
      tag: CHAPTER_MAP[ch].shortLabel,
      stem: split.stem,
      code: split.code,
      options: it.options ?? [],
      answer: String(it.answer),
      explanation: it.explanation ?? '',
    };
  });

  const multiples: MockMultipleQuestion[] = rawMultiples.map((it) => {
    const ch = chapterOf.get(it.uid) ?? 'basics';
    const split = splitStemAndCode(it.stem);
    return {
      no: noCursor++,
      uid: it.uid,
      origId: it.num,
      chapter: ch,
      tag: CHAPTER_MAP[ch].shortLabel,
      stem: split.stem,
      code: split.code,
      options: it.options ?? [],
      answer: Array.isArray(it.answer) ? [...it.answer].sort() : [String(it.answer)],
      explanation: it.explanation ?? '',
    };
  });

  const fills: MockFillQuestion[] = rawFills.map((it) => {
    const ch = chapterOf.get(it.uid) ?? 'basics';
    const split = splitStemAndCode(it.stem);
    const blanks = it.blanks && it.blanks.length > 0 ? it.blanks : [[String(it.answer)]];
    return {
      no: noCursor++,
      uid: it.uid,
      origId: it.num,
      chapter: ch,
      tag: CHAPTER_MAP[ch].shortLabel,
      stem: split.stem,
      code: split.code,
      blanks,
      displayAnswer: String(it.answer),
      explanation: it.explanation ?? '',
    };
  });

  const judges: MockJudgeQuestion[] = rawJudges.map((it) => {
    const ch = chapterOf.get(it.uid) ?? 'basics';
    return {
      no: noCursor++,
      uid: it.uid,
      origId: it.num,
      chapter: ch,
      tag: CHAPTER_MAP[ch].shortLabel,
      stem: it.stem.trim(),
      answer: Boolean(it.answer),
      explanation: it.explanation ?? '',
    };
  });

  const programmings: MockProgrammingQuestion[] = rawProgs.map((it) => {
    const ch = chapterOf.get(it.uid) ?? 'control_array';
    return {
      no: noCursor++,
      uid: it.uid,
      origId: it.num,
      chapter: ch,
      tag: CHAPTER_MAP[ch].shortLabel,
      title: extractProgrammingTitle(it.stem),
      stem: it.stem.trim(),
      answerCode: String(it.answer),
      explanation: it.explanation ?? '',
    };
  });

  const actualTotal = singles.length + multiples.length + fills.length + judges.length + programmings.length;

  return {
    seed,
    mode,
    scale: options.scale,
    title: options.scale === 'half' ? `随机半卷冲刺 · ${seed}` : `随机模拟卷 · ${seed}`,
    timeLimitSec: scaleCfg.timeLimitSec,
    totalScore: scaleCfg.totalScore,
    totalQuestions: actualTotal,
    sections: scaleCfg.sections,
    notices,
    singles,
    multiples,
    fills,
    judges,
    programmings,
  };
}
