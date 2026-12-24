// 《线性代数》期末模拟试卷数据（源自《线性代数高频考点精选与详细解析》89 题精选库）
// 结构：单选 10×2(20) + 填空 10×2(20) + 判断 10×1(10) + 计算 6×6(36) + 证明 1×6(6) + 应用 1×8(8) = 38 题 / 100 分
import type { BankTable } from './linalg-math';

export type LinalgSectionKey = 'single' | 'fill' | 'judge' | 'calc' | 'proof' | 'app';

export interface LinalgChoiceOption {
  key: string;
  text: string;
}

export interface LinalgSingleQuestion {
  no: number;
  origUid: string;
  source: string;
  tag: string;
  stem: string;
  options: LinalgChoiceOption[];
  answer: string;
  explanation: string;
}

export interface LinalgFillQuestion {
  no: number;
  origUid: string;
  source: string;
  tag: string;
  stem: string;
  blanks: string[][];
  fillMode?: 'matrix' | 'default';
  displayAnswer: string;
  explanation: string;
}

export interface LinalgJudgeQuestion {
  no: number;
  origUid: string;
  source: string;
  tag: string;
  stem: string;
  answer: boolean;
  explanation: string;
}

export interface LinalgLongQuestion {
  no: number;
  origUid: string;
  source: string;
  tag: string;
  stem: string;
  table?: BankTable;
  answer: string;
  explanation: string;
}

export interface LinalgExamPaper {
  id: 'paper-a' | 'paper-b';
  title: string;
  subtitle: string;
  focus: string;
  totalScore: number;
  totalQuestions: number;
  singles: LinalgSingleQuestion[];
  fills: LinalgFillQuestion[];
  judges: LinalgJudgeQuestion[];
  calcs: LinalgLongQuestion[];
  proofs: LinalgLongQuestion[];
  apps: LinalgLongQuestion[];
}

export const LINALG_SECTION_META = [
  {
    "key": "single",
    "label": "一、单项选择题",
    "count": 10,
    "perScore": 2,
    "total": 20,
    "range": "1–10"
  },
  {
    "key": "fill",
    "label": "二、填空题",
    "count": 10,
    "perScore": 2,
    "total": 20,
    "range": "11–20"
  },
  {
    "key": "judge",
    "label": "三、判断题",
    "count": 10,
    "perScore": 1,
    "total": 10,
    "range": "21–30"
  },
  {
    "key": "calc",
    "label": "四、计算题",
    "count": 6,
    "perScore": 6,
    "total": 36,
    "range": "31–36"
  },
  {
    "key": "proof",
    "label": "五、证明题",
    "count": 1,
    "perScore": 6,
    "total": 6,
    "range": "37"
  },
  {
    "key": "app",
    "label": "六、综合应用题",
    "count": 1,
    "perScore": 8,
    "total": 8,
    "range": "38"
  }
] as const;

export const LINALG_PAPERS: LinalgExamPaper[] = [
{
  "id": "paper-a",
  "title": "期末模拟卷 A",
  "subtitle": "高频考点全覆盖 · 源自 89 题精选库",
  "focus": "从《线性代数高频考点精选与详细解析》（89 题）中精准抽取 38 道核心代表题，100% 覆盖全部高频知识点（单选 10×2 + 填空 10×2 + 判断 10×1 + 计算 6×6 + 证明 1×6 + 综合应用 1×8 = 100 分）。",
  "totalScore": 100,
  "totalQuestions": 38,
  "singles": [
    {
      "no": 1,
      "origUid": "HP-02",
      "source": "高频精选 #02 · 原题库第 8 题",
      "tag": "行列式的定义",
      "stem": "五阶行列式中含有因子 $a_{24}a_{31}a_{43}a_{55}$ 的项是（　）。",
      "options": [
        {
          "key": "A",
          "text": "$a_{11}a_{24}a_{31}a_{43}a_{55}$"
        },
        {
          "key": "B",
          "text": "$a_{12}a_{24}a_{31}a_{43}a_{55}$"
        },
        {
          "key": "C",
          "text": "$-a_{12}a_{24}a_{31}a_{43}a_{55}$"
        },
        {
          "key": "D",
          "text": "$a_{12}a_{24}a_{31}a_{55}a_{43}$"
        }
      ],
      "answer": "C",
      "explanation": "**第一步：确定缺失因子。** 已知 $a_{24}a_{31}a_{43}a_{55}$ 的行标为 $2,3,4,5$（缺行标 $1$），列标为 $4,1,3,5$（缺列标 $2$），因此所缺元素为 $a_{12}$，排除 A。\n**第二步：按行标升序计算符号。** 排为 $a_{12}a_{24}a_{31}a_{43}a_{55}$，列标排列为 $24135$。逐位统计前面比它大的数字个数：\n- $2$ 前面：$0$ 个；$4$ 前面：$0$ 个；\n- $1$ 前面比它大的有 $2,4$：共 $2$ 个；\n- $3$ 前面比它大的有 $4$：共 $1$ 个；\n- $5$ 前面：$0$ 个。\n总逆序数 $\\tau(24135) = 0 + 0 + 2 + 1 + 0 = 3$，为奇排列，故符号为 $(-1)^3 = -1$，该项为 $-a_{12}a_{24}a_{31}a_{43}a_{55}$。选 **C**。"
    },
    {
      "no": 2,
      "origUid": "HP-04",
      "source": "高频精选 #04 · 原题库第 13 题",
      "tag": "行列式的余子式",
      "stem": "已知 $4$ 阶行列式 $D_4$ 的第三行元素依次为 $1, 1, 1, 1$，它们的余子式依次为 $2, 1, 0, 2$，则 $D_4$ 的值为（　）。",
      "options": [
        {
          "key": "A",
          "text": "$4$"
        },
        {
          "key": "B",
          "text": "$-3$"
        },
        {
          "key": "C",
          "text": "$-1$"
        },
        {
          "key": "D",
          "text": "$5$"
        }
      ],
      "answer": "C",
      "explanation": "**核心考点**：拉普拉斯按行展开公式 $D = \\sum_{j=1}^n a_{ij}A_{ij} = \\sum_{j=1}^n a_{ij}(-1)^{i+j}M_{ij}$。\n已知第 $3$ 行（$i=3$）元素为 $a_{31}=a_{32}=a_{33}=a_{34}=1$，对应余子式为 $M_{31}=2,\\ M_{32}=1,\\ M_{33}=0,\\ M_{34}=2$。先转化为代数余子式 $A_{3j}=(-1)^{3+j}M_{3j}$：\n- $A_{31} = (-1)^{3+1}\\cdot 2 = 2$；\n- $A_{32} = (-1)^{3+2}\\cdot 1 = -1$；\n- $A_{33} = (-1)^{3+3}\\cdot 0 = 0$；\n- $A_{34} = (-1)^{3+4}\\cdot 2 = -2$。\n按第 $3$ 行展开得：$D_4 = 1\\cdot 2 + 1\\cdot(-1) + 1\\cdot 0 + 1\\cdot(-2) = -1$。\n**易错提示**：题干给的是“余子式”而非“代数余子式”，务必补上正负号 $(-1)^{i+j}$。选 **C**。"
    },
    {
      "no": 3,
      "origUid": "HP-07",
      "source": "高频精选 #07 · 原题库第 14 题",
      "tag": "行列式性质的相关计算",
      "stem": "计算行列式 $\\begin{vmatrix} 4 & 1 & 2 & 1 \\\\ 3 & 0 & 3 & 3 \\\\ 2 & 0 & 0 & 3 \\\\ 1 & 0 & 0 & 1 \\end{vmatrix} = $（　）。",
      "options": [
        {
          "key": "A",
          "text": "$0$"
        },
        {
          "key": "B",
          "text": "$-3$"
        },
        {
          "key": "C",
          "text": "$9$"
        },
        {
          "key": "D",
          "text": "$27$"
        }
      ],
      "answer": "B",
      "explanation": "**核心考点**：优先按零元素最密集的行/列展开降阶。\n第 $2$ 列仅有 $a_{12}=1$ 非零，按第 $2$ 列展开为三阶行列式（符号 $(-1)^{1+2}=-1$）：\n$$D = (-1)^{1+2}\\cdot 1\\cdot\\begin{vmatrix} 3 & 3 & 3 \\\\ 2 & 0 & 3 \\\\ 1 & 0 & 1 \\end{vmatrix} = -\\begin{vmatrix} 3 & 3 & 3 \\\\ 2 & 0 & 3 \\\\ 1 & 0 & 1 \\end{vmatrix}$$\n再按三阶行列式的第 $2$ 列展开（仅有第 $1$ 行元素 $3$ 非零，符号 $(-1)^{1+2}=-1$）：\n$$D = -\\left[(-1)^{1+2}\\cdot 3\\cdot\\begin{vmatrix} 2 & 3 \\\\ 1 & 1 \\end{vmatrix}\\right] = 3\\cdot(2\\times 1 - 3\\times 1) = 3\\times(-1) = -3$$\n故选 **B**。"
    },
    {
      "no": 4,
      "origUid": "HP-09",
      "source": "高频精选 #09 · 原题库第 4 题",
      "tag": "矩阵的运算",
      "stem": "若 $A$ 为 $n$ 阶可逆方阵，则 $(A^*)^{-1} = $（　）。",
      "options": [
        {
          "key": "A",
          "text": "$\\dfrac{1}{|A|}A^*$"
        },
        {
          "key": "B",
          "text": "$\\dfrac{1}{|A|}A$"
        },
        {
          "key": "C",
          "text": "$|A^{-1}|A^{-1}$"
        },
        {
          "key": "D",
          "text": "$\\dfrac{1}{|A^*|}A$"
        }
      ],
      "answer": "B",
      "explanation": "**核心考点**：伴随矩阵基本恒等式 $AA^* = A^*A = |A|E$。\n因为 $A$ 为 $n$ 阶可逆方阵，所以 $|A|\\ne 0$。将 $A^*A = AA^* = |A|E$ 两边同时除以非零常数 $|A|$，得：\n$$A^*\\left(\\frac{1}{|A|}A\\right) = \\left(\\frac{1}{|A|}A\\right)A^* = E$$\n由逆矩阵定义可知 $(A^*)^{-1} = \\dfrac{1}{|A|}A$（也可写成 $|A^{-1}|A$）。故选 **B**。"
    },
    {
      "no": 5,
      "origUid": "HP-15",
      "source": "高频精选 #15 · 原题库第 12 题",
      "tag": "线性方程组的解",
      "stem": "设 $A$ 是 $m\\times n$ 矩阵，且 $R(A) = m < n$，则非齐次线性方程组 $Ax = b$（　）。",
      "options": [
        {
          "key": "A",
          "text": "有无穷多解"
        },
        {
          "key": "B",
          "text": "有唯一解"
        },
        {
          "key": "C",
          "text": "无解"
        },
        {
          "key": "D",
          "text": "无法判断解的情况"
        }
      ],
      "answer": "A",
      "explanation": "**核心考点**：行满秩矩阵（$R(A) = m$）必保证增广矩阵秩 $R(\\overline{A}) = m = R(A)$。\n增广矩阵 $\\overline{A} = (A, b)$ 有 $m$ 行，其秩不可能超过行数 $m$，且总有 $R(A) \\le R(\\overline{A}) \\le m$。\n已知 $R(A) = m$，故由夹逼得到 $R(\\overline{A}) = R(A) = m$，方程组一定有解；又因为 $R(A) = m < n$（未知数个数），自由变量个数为 $n - m > 0$，所以方程组**有无穷多解**。选 **A**。"
    },
    {
      "no": 6,
      "origUid": "HP-17",
      "source": "高频精选 #17 · 原题库第 7 题",
      "tag": "向量由向量组线性表示",
      "stem": "设向量 $\\alpha_1 = (2, 0, 1, 1)^T,\\ \\alpha_2 = (1, 1, 0, 2)^T,\\ \\alpha_3 = (3, -1, 2, 0)^T,\\ \\beta = (1, -1, 1, -1)^T$，则 $\\beta = x\\alpha_1 + y\\alpha_2 + z\\alpha_3$，其中 $x, y, z$ 分别等于（　）。",
      "options": [
        {
          "key": "A",
          "text": "$x = 1,\\ y = -1,\\ z = 0$"
        },
        {
          "key": "B",
          "text": "$x = -1,\\ y = 1,\\ z = 0$"
        },
        {
          "key": "C",
          "text": "$x = 2,\\ y = 1,\\ z = 1$"
        },
        {
          "key": "D",
          "text": "$x = 1,\\ y = 1,\\ z = 2$"
        }
      ],
      "answer": "A",
      "explanation": "将 $\\beta = x\\alpha_1 + y\\alpha_2 + z\\alpha_3$ 写成增广矩阵 $(\\alpha_1, \\alpha_2, \\alpha_3 \\mid \\beta)$ 并作初等行变换：\n$$\\left(\\begin{array}{ccc|c} 2 & 1 & 3 & 1 \\\\ 0 & 1 & -1 & -1 \\\\ 1 & 0 & 2 & 1 \\\\ 1 & 2 & 0 & -1 \\end{array}\\right) \\xrightarrow{r_1 \\leftrightarrow r_3} \\left(\\begin{array}{ccc|c} 1 & 0 & 2 & 1 \\\\ 0 & 1 & -1 & -1 \\\\ 2 & 1 & 3 & 1 \\\\ 1 & 2 & 0 & -1 \\end{array}\\right) \\xrightarrow{\\substack{r_3 - 2r_1 \\\\ r_4 - r_1}} \\left(\\begin{array}{ccc|c} 1 & 0 & 2 & 1 \\\\ 0 & 1 & -1 & -1 \\\\ 0 & 1 & -1 & -1 \\\\ 0 & 2 & -2 & -2 \\end{array}\\right) \\xrightarrow{\\substack{r_3 - r_2 \\\\ r_4 - 2r_2}} \\left(\\begin{array}{ccc|c} 1 & 0 & 2 & 1 \\\\ 0 & 1 & -1 & -1 \\\\ 0 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 0 \\end{array}\\right)$$\n得通解 $x = 1 - 2z,\\ y = -1 + z$（$z$ 为自由变量）。取 $z = 0$ 得特解 $x = 1,\\ y = -1,\\ z = 0$。\n验证：$\\alpha_1 - \\alpha_2 = (2-1,\\ 0-1,\\ 1-0,\\ 1-2)^T = (1,-1,1,-1)^T = \\beta$。故选 **A**。"
    },
    {
      "no": 7,
      "origUid": "HP-18",
      "source": "高频精选 #18 · 原题库第 7 题",
      "tag": "线性方程组的解向量",
      "stem": "已知向量 $\\alpha_1 = (1, 0, 3)^T,\\ \\alpha_2 = (2, 7, 5)^T$ 是三元非齐次线性方程组 $Ax = b$ 的两个解向量，那么可以得到其对应的齐次线性方程组 $Ax = 0$ 的一个解向量是（　）。",
      "options": [
        {
          "key": "A",
          "text": "$(1, 7, 2)^T$"
        },
        {
          "key": "B",
          "text": "$(1, 2, 3)^T$"
        },
        {
          "key": "C",
          "text": "$(3, 7, 8)^T$"
        },
        {
          "key": "D",
          "text": "$(1, 1, 1)^T$"
        }
      ],
      "answer": "A",
      "explanation": "**核心考点**：非齐次线性方程组的两个解之差 $\\alpha_2 - \\alpha_1$（或 $\\alpha_1 - \\alpha_2$）必是对应齐次方程组 $Ax = 0$ 的解。\n因为 $A\\alpha_1 = b$ 且 $A\\alpha_2 = b$，两式相减得 $A(\\alpha_2 - \\alpha_1) = b - b = 0$。\n计算得 $\\alpha_2 - \\alpha_1 = (2-1,\\ 7-0,\\ 5-3)^T = (1, 7, 2)^T$。\n**易错提示**：选项 C 为 $\\alpha_1 + \\alpha_2 = (3,7,8)^T$，它满足 $A(\\alpha_1+\\alpha_2) = 2b \\ne 0$，不是齐次方程组的解。选 **A**。"
    },
    {
      "no": 8,
      "origUid": "HP-23",
      "source": "高频精选 #23 · 原题库第 10 题",
      "tag": "向量的内积、长度及正交性",
      "stem": "若 $x_1, x_2, x_3$ 为三维空间的标准正交基，则下列可作为该标准正交基的是（　）。",
      "options": [
        {
          "key": "A",
          "text": "$\\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\end{pmatrix},\\ \\begin{pmatrix} 0 \\\\ 1 \\\\ 1 \\end{pmatrix},\\ \\begin{pmatrix} 0 \\\\ -1 \\\\ 1 \\end{pmatrix}$"
        },
        {
          "key": "B",
          "text": "$\\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\end{pmatrix},\\ \\begin{pmatrix} 0 \\\\ 1 \\\\ 1 \\end{pmatrix},\\ \\begin{pmatrix} 0 \\\\ 0 \\\\ 1 \\end{pmatrix}$"
        },
        {
          "key": "C",
          "text": "$\\begin{pmatrix} \\frac{1}{\\sqrt{2}} \\\\ \\frac{1}{\\sqrt{2}} \\\\ 0 \\end{pmatrix},\\ \\begin{pmatrix} 0 \\\\ \\frac{1}{\\sqrt{2}} \\\\ \\frac{1}{\\sqrt{2}} \\end{pmatrix},\\ \\begin{pmatrix} -\\frac{1}{\\sqrt{2}} \\\\ 0 \\\\ -\\frac{1}{\\sqrt{2}} \\end{pmatrix}$"
        },
        {
          "key": "D",
          "text": "$\\begin{pmatrix} \\frac{1}{\\sqrt{2}} \\\\ \\frac{1}{\\sqrt{2}} \\\\ 0 \\end{pmatrix},\\ \\begin{pmatrix} -\\frac{1}{\\sqrt{2}} \\\\ \\frac{1}{\\sqrt{2}} \\\\ 0 \\end{pmatrix},\\ \\begin{pmatrix} 0 \\\\ 0 \\\\ 1 \\end{pmatrix}$"
        }
      ],
      "answer": "D",
      "explanation": "**核心考点**：标准正交基需同时满足：① 每个向量为单位向量（模长为 $1$）；② 任意两不同向量两两正交（内积为 $0$）。\n- **A 项**：$\\|(0,1,1)^T\\| = \\sqrt{2} \\ne 1$，未单位化，排除；\n- **B 项**：$\\|(0,1,1)^T\\| = \\sqrt{2} \\ne 1$ 且 $(0,1,1)\\cdot(0,0,1) = 1 \\ne 0$，排除；\n- **C 项**：虽然三个向量模长都为 $1$，但第 $1$ 与第 $3$ 个向量内积为 $\\frac{1}{\\sqrt{2}}\\cdot(-\\frac{1}{\\sqrt{2}}) + 0 + 0 = -\\frac{1}{2} \\ne 0$（不正交），排除；\n- **D 项**：模长分别为 $\\sqrt{\\frac{1}{2}+\\frac{1}{2}+0}=1,\\ \\sqrt{\\frac{1}{2}+\\frac{1}{2}+0}=1,\\ \\sqrt{0+0+1}=1$；两两内积 $v_1^Tv_2 = -\\frac{1}{2}+\\frac{1}{2}+0 = 0,\\ v_1^Tv_3 = 0,\\ v_2^Tv_3 = 0$，既单位化又两两正交。\n故选 **D**。"
    },
    {
      "no": 9,
      "origUid": "HP-24",
      "source": "高频精选 #24 · 原题库第 17 题",
      "tag": "矩阵的特征值",
      "stem": "矩阵 $A = \\begin{pmatrix} -1 & 1 & 0 \\\\ -4 & 3 & 0 \\\\ 1 & 0 & 2 \\end{pmatrix}$ 的特征值之和是（　）。",
      "options": [
        {
          "key": "A",
          "text": "$3$"
        },
        {
          "key": "B",
          "text": "$4$"
        },
        {
          "key": "C",
          "text": "$5$"
        },
        {
          "key": "D",
          "text": "$6$"
        }
      ],
      "answer": "B",
      "explanation": "**核心考点**：矩阵所有特征值之和等于主对角线元素之和（即矩阵的迹 $\\operatorname{tr}(A)$）。\n无需解特征方程，直接相加得：$\\lambda_1 + \\lambda_2 + \\lambda_3 = \\operatorname{tr}(A) = (-1) + 3 + 2 = 4$。\n（拓展验算：按第 $3$ 列展开 $|A-\\lambda E| = (2-\\lambda)[(-1-\\lambda)(3-\\lambda)+4] = (2-\\lambda)(\\lambda-1)^2$，特征值为 $1, 1, 2$，其和亦为 $4$。）故选 **B**。"
    },
    {
      "no": 10,
      "origUid": "HP-27",
      "source": "高频精选 #27 · 原题库第 6 题",
      "tag": "正交矩阵",
      "stem": "下列结论不适用于正交矩阵的是（　）。",
      "options": [
        {
          "key": "A",
          "text": "正交变换保持向量长度不变"
        },
        {
          "key": "B",
          "text": "正交矩阵的行列式为 $1$"
        },
        {
          "key": "C",
          "text": "正交矩阵的列向量是单位正交的"
        },
        {
          "key": "D",
          "text": "正交变换保持向量间的角度不变"
        }
      ],
      "answer": "B",
      "explanation": "**核心考点**：正交矩阵的行列式为 $+1$ **或** $-1$（不一定为 $1$）。\n由 $A^TA = E$ 两边取行列式得 $|A^T|\\,|A| = |E| \\Rightarrow |A|^2 = 1 \\Rightarrow |A| = \\pm 1$。\n例如反射矩阵 $\\begin{pmatrix} 1 & 0 \\\\ 0 & -1 \\end{pmatrix}$ 是正交矩阵，但其行列式为 $-1$，并非一定等于 $1$。而 A、C、D 均为正交矩阵（正交变换）的标准性质。故选 **B**。"
    }
  ],
  "fills": [
    {
      "no": 11,
      "origUid": "HP-30",
      "source": "高频精选 #30 · 原题库第 2 题",
      "tag": "排列的逆序数",
      "stem": "排列 $24351$ 的逆序数是 ______。",
      "blanks": [
        [
          "5"
        ]
      ],
      "displayAnswer": "$5$",
      "explanation": "从左到右逐个统计每个数字前面比它大的数字个数：\n- $2$ 前面：$0$ 个；\n- $4$ 前面：$0$ 个；\n- $3$ 前面比它大的有 $4$：共 $1$ 个；\n- $5$ 前面：$0$ 个；\n- $1$ 前面比它大的有 $2,4,3,5$：共 $4$ 个。\n累加得 $\\tau(24351) = 0 + 0 + 1 + 0 + 4 = 5$。"
    },
    {
      "no": 12,
      "origUid": "HP-31",
      "source": "高频精选 #31 · 原题库第 1 题",
      "tag": "三阶行列式的计算",
      "stem": "行列式 $\\begin{vmatrix} 1 & 1 & 1 \\\\ 2 & 3 & 4 \\\\ 4 & 9 & 16 \\end{vmatrix} = $ ______。",
      "blanks": [
        [
          "2"
        ]
      ],
      "displayAnswer": "$2$",
      "explanation": "**方法一（范德蒙德行列式）**：该行列式恰好是 $x_1=2,\\ x_2=3,\\ x_3=4$ 的三阶范德蒙德行列式：\n$$D = \\prod_{1\\le i<j\\le 3}(x_j - x_i) = (3-2)(4-2)(4-3) = 1\\times 2\\times 1 = 2$$\n**方法二（行变换化上三角）**：\n$$\\begin{vmatrix} 1 & 1 & 1 \\\\ 2 & 3 & 4 \\\\ 4 & 9 & 16 \\end{vmatrix} \\xrightarrow{\\substack{r_2-2r_1 \\\\ r_3-4r_1}} \\begin{vmatrix} 1 & 1 & 1 \\\\ 0 & 1 & 2 \\\\ 0 & 5 & 12 \\end{vmatrix} \\xrightarrow{r_3-5r_2} \\begin{vmatrix} 1 & 1 & 1 \\\\ 0 & 1 & 2 \\\\ 0 & 0 & 2 \\end{vmatrix} = 1\\times 1\\times 2 = 2$$"
    },
    {
      "no": 13,
      "origUid": "HP-33",
      "source": "高频精选 #33 · 原题库第 12 题",
      "tag": "三阶行列式元素的代数余子式",
      "stem": "三阶行列式 $D = \\begin{vmatrix} 1 & 2 & 3 \\\\ 2 & 2 & 2 \\\\ 4 & 5 & 1 \\end{vmatrix}$，则 $-M_{21} + M_{22} - M_{23}$ 的值为 ______。",
      "blanks": [
        [
          "5"
        ]
      ],
      "displayAnswer": "$5$",
      "explanation": "**方法一（转化为代数余子式替换第 2 行）**：注意到 $A_{21} = -M_{21},\\ A_{22} = M_{22},\\ A_{23} = -M_{23}$，因此原式等于将 $D$ 的第 $2$ 行替换为 $(1,1,1)$ 后的新行列式：\n$$-M_{21} + M_{22} - M_{23} = A_{21} + A_{22} + A_{23} = \\begin{vmatrix} 1 & 2 & 3 \\\\ 1 & 1 & 1 \\\\ 4 & 5 & 1 \\end{vmatrix} \\xrightarrow{\\substack{r_1-r_2 \\\\ r_3-4r_2}} \\begin{vmatrix} 0 & 1 & 2 \\\\ 1 & 1 & 1 \\\\ 0 & 1 & -3 \\end{vmatrix} = (-1)\\begin{vmatrix} 1 & 2 \\\\ 1 & -3 \\end{vmatrix} = -(-3-2) = 5$$\n**方法二（直接计算核验）**：$M_{21} = -13,\\ M_{22} = -11,\\ M_{23} = -3$，故 $-(-13) + (-11) - (-3) = 13 - 11 + 3 = 5$。"
    },
    {
      "no": 14,
      "origUid": "HP-36",
      "source": "高频精选 #36 · 原题库第 14 题",
      "tag": "二阶（三阶）方阵的逆矩阵",
      "stem": "若矩阵 $A$ 可逆，且 $A^2 = 2A - E$，则 $A^{-1} = $ ______。",
      "blanks": [
        [
          "2E-A",
          "-A+2E",
          "2I-A",
          "-A+2I"
        ]
      ],
      "displayAnswer": "$2E - A$",
      "explanation": "**方法一（等式两边左乘 $A^{-1}$）**：因为 $A$ 可逆，在 $A^2 = 2A - E$ 两边同时左乘 $A^{-1}$：\n$$A^{-1}A^2 = 2A^{-1}A - A^{-1}E \\implies A = 2E - A^{-1} \\implies A^{-1} = 2E - A$$\n**方法二（移项凑单位阵）**：$2A - A^2 = E \\implies A(2E - A) = E$，由逆矩阵定义即得 $A^{-1} = 2E - A$。"
    },
    {
      "no": 15,
      "origUid": "HP-37",
      "source": "高频精选 #37 · 原题库第 8 题",
      "tag": "方阵的伴随矩阵",
      "stem": "设矩阵 $A = \\begin{pmatrix} 2 & -1 \\\\ 3 & 0 \\end{pmatrix}$，则矩阵 $A$ 的伴随矩阵 $A^* = $ ______。",
      "blanks": [
        [
          "\\begin{pmatrix} 0 & 1 \\\\ -3 & 2 \\end{pmatrix}",
          "0 1; -3 2"
        ]
      ],
      "fillMode": "matrix",
      "displayAnswer": "$\\begin{pmatrix} 0 & 1 \\\\ -3 & 2 \\end{pmatrix}$",
      "explanation": "**核心考点**：二阶伴随口诀“主对换，副变号”—— $\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}^* = \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$。\n逐个计算代数余子式并注意**转置**位置（$A^*$ 的第 $(i,j)$ 元是 $A_{ji}$）：\n$A_{11} = 0,\\ A_{12} = -3,\\ A_{21} = 1,\\ A_{22} = 2$，故 $A^* = \\begin{pmatrix} A_{11} & A_{21} \\\\ A_{12} & A_{22} \\end{pmatrix} = \\begin{pmatrix} 0 & 1 \\\\ -3 & 2 \\end{pmatrix}$。\n验证：$AA^* = \\begin{pmatrix} 2 & -1 \\\\ 3 & 0 \\end{pmatrix}\\begin{pmatrix} 0 & 1 \\\\ -3 & 2 \\end{pmatrix} = \\begin{pmatrix} 3 & 0 \\\\ 0 & 3 \\end{pmatrix} = |A|E$。"
    },
    {
      "no": 16,
      "origUid": "HP-40",
      "source": "高频精选 #40 · 原题库第 4 题",
      "tag": "行最简形矩阵",
      "stem": "对于矩阵 $A = \\begin{pmatrix} 1 & 2 & 3 \\\\ 2 & 4 & 6 \\\\ 1 & 3 & 5 \\end{pmatrix}$，它的行最简形矩阵是 ______。",
      "blanks": [
        [
          "\\begin{pmatrix} 1 & 0 & -1 \\\\ 0 & 1 & 2 \\\\ 0 & 0 & 0 \\end{pmatrix}",
          "1 0 -1; 0 1 2; 0 0 0"
        ]
      ],
      "fillMode": "matrix",
      "displayAnswer": "$\\begin{pmatrix} 1 & 0 & -1 \\\\ 0 & 1 & 2 \\\\ 0 & 0 & 0 \\end{pmatrix}$",
      "explanation": "先化行阶梯形，再把每个主元化为 $1$ 并消去主元上方元素：\n$$A = \\begin{pmatrix} 1 & 2 & 3 \\\\ 2 & 4 & 6 \\\\ 1 & 3 & 5 \\end{pmatrix} \\xrightarrow{\\substack{r_2-2r_1 \\\\ r_3-r_1}} \\begin{pmatrix} 1 & 2 & 3 \\\\ 0 & 0 & 0 \\\\ 0 & 1 & 2 \\end{pmatrix} \\xrightarrow{r_2 \\leftrightarrow r_3} \\begin{pmatrix} 1 & 2 & 3 \\\\ 0 & 1 & 2 \\\\ 0 & 0 & 0 \\end{pmatrix} \\xrightarrow{r_1-2r_2} \\begin{pmatrix} 1 & 0 & -1 \\\\ 0 & 1 & 2 \\\\ 0 & 0 & 0 \\end{pmatrix}$$\n检查：两非零行主元均为 $1$，位于 $(1,1)$ 与 $(2,2)$，且所在列其余元素全为 $0$，零行在最下方。"
    },
    {
      "no": 17,
      "origUid": "HP-42",
      "source": "高频精选 #42 · 原题库第 19 题",
      "tag": "矩阵的秩",
      "stem": "若矩阵 $K$ 是一个 $m\\times n$ 的矩阵，并且 $m \\le n$，那么矩阵 $K$ 的秩的最大值为 ______。",
      "blanks": [
        [
          "m"
        ]
      ],
      "displayAnswer": "$m$",
      "explanation": "任何 $m\\times n$ 矩阵的秩满足 $0 \\le R(K) \\le \\min(m, n)$。已知 $m \\le n$，故 $\\min(m, n) = m$，当 $K$ 行满秩时达到最大值 $m$。"
    },
    {
      "no": 18,
      "origUid": "HP-43",
      "source": "高频精选 #43 · 原题库第 3 题",
      "tag": "向量线性相关",
      "stem": "设向量 $\\alpha = (2, -1, 3)^T,\\ \\beta = (-2, a, -3)^T$ 线性相关，则 $a = $ ______。",
      "blanks": [
        [
          "1"
        ]
      ],
      "displayAnswer": "$1$",
      "explanation": "两个非零向量线性相关等价于对应分量成比例（存在非零常数 $k$ 使 $\\beta = k\\alpha$）：\n$$\\frac{-2}{2} = \\frac{a}{-1} = \\frac{-3}{3} = -1 \\implies a = (-1)\\times(-1) = 1$$"
    },
    {
      "no": 19,
      "origUid": "HP-45",
      "source": "高频精选 #45 · 原题库第 2 题",
      "tag": "齐次线性方程组的基础解系",
      "stem": "四元齐次线性方程组系数矩阵为 $A$，且 $R(A) = 1$，则解向量的秩为 ______。",
      "blanks": [
        [
          "3"
        ]
      ],
      "displayAnswer": "$3$",
      "explanation": "“四元”说明未知数个数 $n = 4$。由齐次线性方程组解的结构定理，基础解系所含解向量个数（即解向量的秩）为：\n$$n - R(A) = 4 - 1 = 3$$"
    },
    {
      "no": 20,
      "origUid": "HP-47",
      "source": "高频精选 #47 · 原题库第 1 题",
      "tag": "给定二次型写出其对应的矩阵",
      "stem": "写出二次型 $f = -x_1^2 + 2x_1x_2 - 4x_2x_3 + 2x_3^2$ 的矩阵 $A = $ ______。",
      "blanks": [
        [
          "\\begin{pmatrix} -1 & 1 & 0 \\\\ 1 & 0 & -2 \\\\ 0 & -2 & 2 \\end{pmatrix}",
          "-1 1 0; 1 0 -2; 0 -2 2"
        ]
      ],
      "fillMode": "matrix",
      "displayAnswer": "$\\begin{pmatrix} -1 & 1 & 0 \\\\ 1 & 0 & -2 \\\\ 0 & -2 & 2 \\end{pmatrix}$",
      "explanation": "二次型矩阵必为实对称矩阵（$A^T = A$）：平方项系数直接放主对角线，交叉项系数除以 $2$ 对称填入非对角位置（缺项记为 $0$）：\n- 主对角线：$a_{11} = -1$（$x_1^2$），$a_{22} = 0$（无 $x_2^2$ 项），$a_{33} = 2$（$x_3^2$）；\n- 非对角线：$a_{12}=a_{21}=\\frac{2}{2}=1$，$a_{13}=a_{31}=0$，$a_{23}=a_{32}=\\frac{-4}{2}=-2$。\n故 $A = \\begin{pmatrix} -1 & 1 & 0 \\\\ 1 & 0 & -2 \\\\ 0 & -2 & 2 \\end{pmatrix}$。"
    }
  ],
  "judges": [
    {
      "no": 21,
      "origUid": "HP-49",
      "source": "高频精选 #49 · 原题库第 2 题",
      "tag": "行列式的性质",
      "stem": "互换行列式的两列，行列式变号。",
      "answer": true,
      "explanation": "**正确**。由行列式的性质（转置不变 $D = D^T$ 以及互换两行变号）可知，互换行列式的任意两列（或任意两行），行列式的值反号（乘以 $-1$）。"
    },
    {
      "no": 22,
      "origUid": "HP-51",
      "source": "高频精选 #51 · 原题库第 11 题",
      "tag": "矩阵乘法零因子",
      "stem": "若矩阵 $A$ 满足 $A^2 = 0$，则 $A$ 为零矩阵。",
      "answer": false,
      "explanation": "**错误**。矩阵乘法不满足数的“无零因子律”，存在非零矩阵满足 $A^2 = O$。\n**反例**：取非零矩阵 $A = \\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix} \\ne O$，则 $A^2 = \\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}\\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix} = \\begin{pmatrix} 0 & 0 \\\\ 0 & 0 \\end{pmatrix} = O$。"
    },
    {
      "no": 23,
      "origUid": "HP-53",
      "source": "高频精选 #53 · 原题库第 6 题",
      "tag": "矩阵与行列式的概念辨析",
      "stem": "所有零矩阵对应的行列式都为 $0$。",
      "answer": false,
      "explanation": "**错误**。概念辨析陷阱：零矩阵可以是任意 $m\\times n$ 型矩阵（如 $2\\times 3$ 零矩阵），而**只有方阵（$m=n$）才拥有对应的行列式**。严格表述应为“所有零**方阵**对应的行列式都为 $0$”。"
    },
    {
      "no": 24,
      "origUid": "HP-56",
      "source": "高频精选 #56 · 原题库第 18 题",
      "tag": "逆矩阵的性质",
      "stem": "若矩阵 $A$ 可逆，则 $A^{-1}$ 亦可逆，且 $(A^{-1})^{-1} = A$。",
      "answer": true,
      "explanation": "**正确**。由 $A$ 可逆知 $A^{-1}A = AA^{-1} = E$。对比逆矩阵定义，矩阵 $A$ 恰好满足作为 $A^{-1}$ 逆矩阵的条件，且逆矩阵唯一，因此 $A^{-1}$ 必然可逆且 $(A^{-1})^{-1} = A$。"
    },
    {
      "no": 25,
      "origUid": "HP-57",
      "source": "高频精选 #57 · 原题库第 6 题",
      "tag": "对角矩阵的运算",
      "stem": "两个对角矩阵相加所得矩阵一定是对角矩阵。",
      "answer": true,
      "explanation": "**正确**（按常规默认同阶可相加前提）。设两同阶对角矩阵为 $A=\\operatorname{diag}(a_1,\\ldots,a_n)$ 与 $B=\\operatorname{diag}(b_1,\\ldots,b_n)$，则 $A+B=\\operatorname{diag}(a_1+b_1,\\ldots,a_n+b_n)$，所有非主对角元仍为 $0+0=0$。"
    },
    {
      "no": 26,
      "origUid": "HP-60",
      "source": "高频精选 #60 · 原题库第 12 题",
      "tag": "线性方程组解的判定",
      "stem": "如果线性方程组 $Ax = b$ 中，$A$ 是方阵且行列式为零，那么方程组一定无解。",
      "answer": false,
      "explanation": "**错误**。$A$ 为 $n$ 阶方阵且 $|A|=0$ 仅能推出 $R(A)<n$，无法确定 $R(\\overline{A})$ 是否等于 $R(A)$：若 $R(A)<R(\\overline{A})$ 则无解；若 $R(A)=R(\\overline{A})<n$ 则有**无穷多解**！\n**反例**：$\\begin{cases} x+y=1, \\\\ 2x+2y=2, \\end{cases}$ 系数行列式为 $0$，但有无穷多解。"
    },
    {
      "no": 27,
      "origUid": "HP-61",
      "source": "高频精选 #61 · 原题库第 3 题",
      "tag": "向量组的线性组合",
      "stem": "向量 $\\gamma^T = (2, 3, 5)$ 不是向量 $\\alpha^T = (1, 1, 1)$ 和向量 $\\beta^T = (0, 1, 1)$ 的线性组合。",
      "answer": true,
      "explanation": "**正确**。设 $x\\alpha + y\\beta = \\gamma$，列出分量方程：$\\begin{cases} x = 2, \\\\ x + y = 3, \\\\ x + y = 5. \\end{cases}$\n第 $2$ 式 $x+y=3$ 与第 $3$ 式 $x+y=5$ 直接矛盾，方程组无解（即 $R(\\alpha,\\beta)=2<3=R(\\alpha,\\beta,\\gamma)$），故 $\\gamma$ 确实不是 $\\alpha,\\beta$ 的线性组合。"
    },
    {
      "no": 28,
      "origUid": "HP-64",
      "source": "高频精选 #64 · 原题库第 20 题",
      "tag": "向量组线性相关性",
      "stem": "设向量组 $\\alpha_1, \\alpha_2, \\alpha_3$ 线性相关，$\\alpha_2, \\alpha_3, \\alpha_4$ 线性无关，则 $\\alpha_4$ 不能由 $\\alpha_1, \\alpha_2, \\alpha_3$ 线性表示。",
      "answer": true,
      "explanation": "**正确**。\n- **第一步**：因为 $\\alpha_2,\\alpha_3,\\alpha_4$ 线性无关，所以部分组 $\\alpha_2,\\alpha_3$ 也线性无关。又 $\\alpha_1,\\alpha_2,\\alpha_3$ 线性相关，由定理知 $\\alpha_1$ 可由 $\\alpha_2,\\alpha_3$ 线性表示。\n- **第二步（反证法）**：假设 $\\alpha_4$ 能由 $\\alpha_1,\\alpha_2,\\alpha_3$ 线性表示，按传递性 $\\alpha_4$ 可由 $\\alpha_2,\\alpha_3$ 线性表示，这与“$\\alpha_2,\\alpha_3,\\alpha_4$ 线性无关”矛盾！故 $\\alpha_4$ 不能由 $\\alpha_1,\\alpha_2,\\alpha_3$ 线性表示。"
    },
    {
      "no": 29,
      "origUid": "HP-65",
      "source": "高频精选 #65 · 原题库第 16 题",
      "tag": "向量组的秩和向量空间",
      "stem": "向量组的最大无关组是唯一的。",
      "answer": false,
      "explanation": "**错误**。向量组的最大线性无关组一般**不唯一**，但其所含向量个数（秩）唯一且各最大无关组两两等价。\n**反例**：在 $\\alpha_1=(1,0)^T,\\ \\alpha_2=(2,0)^T$ 中，$\\{\\alpha_1\\}$ 与 $\\{\\alpha_2\\}$ 都是最大线性无关组。"
    },
    {
      "no": 30,
      "origUid": "HP-67",
      "source": "高频精选 #67 · 原题库第 8 题",
      "tag": "特征值与行列式",
      "stem": "设 $A$ 为 $3$ 阶方阵，其特征值分别为 $2, 3, 4$，则 $|2A| = 96$。",
      "answer": false,
      "explanation": "**错误**。由 $|A| = \\prod \\lambda_i = 2\\times 3\\times 4 = 24$，又 $A$ 为 **$3$ 阶**方阵，故：\n$$|2A| = 2^3|A| = 8\\times 24 = 192 \\ne 96$$\n**易错点**：切忌漏掉 $n$ 次方把 $|2A|$ 误算成 $2|A| = 48$ 或 $4|A| = 96$。（也可看作 $2A$ 的特征值为 $4,6,8$，其积为 $192$。）"
    }
  ],
  "calcs": [
    {
      "no": 31,
      "origUid": "HP-70",
      "source": "高频精选 #70 · 原题库第 16 题",
      "tag": "计算四阶行列式",
      "stem": "计算行列式 $\\begin{vmatrix} 0 & 2 & -2 & 2 \\\\ 1 & 3 & 0 & 4 \\\\ -2 & -11 & 3 & -16 \\\\ 0 & -7 & 3 & 1 \\end{vmatrix}$。",
      "answer": "**解：**\n**第一步**：交换第 $1, 2$ 行（行列式变号）让 $a_{11}=1$，再用 $r_3 + 2r_1$ 将第 $1$ 列消成仅含一个 $1$：\n$$D = -\\begin{vmatrix} 1 & 3 & 0 & 4 \\\\ 0 & 2 & -2 & 2 \\\\ -2 & -11 & 3 & -16 \\\\ 0 & -7 & 3 & 1 \\end{vmatrix} \\xrightarrow{r_3 + 2r_1} -\\begin{vmatrix} 1 & 3 & 0 & 4 \\\\ 0 & 2 & -2 & 2 \\\\ 0 & -5 & 3 & -8 \\\\ 0 & -7 & 3 & 1 \\end{vmatrix}$$\n**第二步**：按第 $1$ 列展开降为三阶行列式，并从第 $1$ 行提出公因子 $2$：\n$$D = -\\begin{vmatrix} 2 & -2 & 2 \\\\ -5 & 3 & -8 \\\\ -7 & 3 & 1 \\end{vmatrix} = -2\\begin{vmatrix} 1 & -1 & 1 \\\\ -5 & 3 & -8 \\\\ -7 & 3 & 1 \\end{vmatrix}$$\n**第三步**：作行变换 $r_2 + 5r_1,\\ r_3 + 7r_1$：\n$$D = -2\\begin{vmatrix} 1 & -1 & 1 \\\\ 0 & -2 & -3 \\\\ 0 & -4 & 8 \\end{vmatrix} = -2\\begin{vmatrix} -2 & -3 \\\\ -4 & 8 \\end{vmatrix} = -2\\big[(-16) - 12\\big] = -2\\times(-28) = 56$$",
      "explanation": "**核心考点**：通过换行把 $1$ 调至左上主元位置，避免分数运算；提出行公因子 $2$ 可显著降低数字规模。\n**易错点**：交换前两行别漏最前面的负号，展开时 $(-1)^{1+1}=+1$ 保持原负号。"
    },
    {
      "no": 32,
      "origUid": "HP-73",
      "source": "高频精选 #73 · 原题库第 4 题",
      "tag": "矩阵的加法、转置、乘法运算",
      "stem": "计算矩阵 $A = \\begin{pmatrix} 1 & 1 & 1 \\\\ 1 & 2 & 1 \\end{pmatrix}^T \\begin{pmatrix} 1 & 2 \\\\ 1 & 2 \\end{pmatrix} + \\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\\\ 5 & 6 \\end{pmatrix} \\begin{pmatrix} 1 & 2 \\\\ 1 & 2 \\end{pmatrix}$。",
      "answer": "**解：**\n先转置第一项左矩阵：\n$$\\begin{pmatrix} 1 & 1 & 1 \\\\ 1 & 2 & 1 \\end{pmatrix}^T = \\begin{pmatrix} 1 & 1 \\\\ 1 & 2 \\\\ 1 & 1 \\end{pmatrix}$$\n发现两项右侧都乘有相同的矩阵 $\\begin{pmatrix} 1 & 2 \\\\ 1 & 2 \\end{pmatrix}$，运用矩阵乘法右分配律 $(M+N)C = MC + NC$：\n$$A = \\left[\\begin{pmatrix} 1 & 1 \\\\ 1 & 2 \\\\ 1 & 1 \\end{pmatrix} + \\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\\\ 5 & 6 \\end{pmatrix}\\right]\\begin{pmatrix} 1 & 2 \\\\ 1 & 2 \\end{pmatrix} = \\begin{pmatrix} 2 & 3 \\\\ 4 & 6 \\\\ 6 & 7 \\end{pmatrix}\\begin{pmatrix} 1 & 2 \\\\ 1 & 2 \\end{pmatrix}$$\n执行 $3\\times 2$ 与 $2\\times 2$ 矩阵相乘：\n$$A = \\begin{pmatrix} 2+3 & 4+6 \\\\ 4+6 & 8+12 \\\\ 6+7 & 12+14 \\end{pmatrix} = \\begin{pmatrix} 5 & 10 \\\\ 10 & 20 \\\\ 13 & 26 \\end{pmatrix}$$",
      "explanation": "**巧算技巧**：提取右侧公因子 $\\begin{pmatrix} 1&2\\\\1&2 \\end{pmatrix}$ 可把两次矩阵乘法合并为一次，且注意第二列恰好是第一列的 $2$ 倍，便于口算验算！"
    },
    {
      "no": 33,
      "origUid": "HP-75",
      "source": "高频精选 #75 · 原题库第 4 题",
      "tag": "判断三阶方阵是否可逆并求逆",
      "stem": "判断方阵 $A = \\begin{pmatrix} 1 & 2 & -1 \\\\ 3 & 4 & -2 \\\\ 5 & -4 & 1 \\end{pmatrix}$ 是否可逆并求其逆矩阵。",
      "answer": "**解：**\n**第一步：判断是否可逆。** 计算行列式 $|A|$：\n$$|A| = \\begin{vmatrix} 1 & 2 & -1 \\\\ 3 & 4 & -2 \\\\ 5 & -4 & 1 \\end{vmatrix} \\xrightarrow{\\substack{r_2-3r_1 \\\\ r_3-5r_1}} \\begin{vmatrix} 1 & 2 & -1 \\\\ 0 & -2 & 1 \\\\ 0 & -14 & 6 \\end{vmatrix} = (-2)\\cdot 6 - 1\\cdot(-14) = -12 + 14 = 2 \\ne 0$$\n故方阵 $A$ **可逆**。\n**第二步：初等行变换求逆矩阵。** 构造增广矩阵 $(A\\mid E)$：\n$$\\left(\\begin{array}{ccc|ccc} 1 & 2 & -1 & 1 & 0 & 0 \\\\ 3 & 4 & -2 & 0 & 1 & 0 \\\\ 5 & -4 & 1 & 0 & 0 & 1 \\end{array}\\right) \\xrightarrow{\\substack{r_2-3r_1 \\\\ r_3-5r_1}} \\left(\\begin{array}{ccc|ccc} 1 & 2 & -1 & 1 & 0 & 0 \\\\ 0 & -2 & 1 & -3 & 1 & 0 \\\\ 0 & -14 & 6 & -5 & 0 & 1 \\end{array}\\right)$$\n$$\\xrightarrow{r_3 - 7r_2} \\left(\\begin{array}{ccc|ccc} 1 & 2 & -1 & 1 & 0 & 0 \\\\ 0 & -2 & 1 & -3 & 1 & 0 \\\\ 0 & 0 & -1 & 16 & -7 & 1 \\end{array}\\right) \\xrightarrow{r_1 + r_2} \\left(\\begin{array}{ccc|ccc} 1 & 0 & 0 & -2 & 1 & 0 \\\\ 0 & -2 & 1 & -3 & 1 & 0 \\\\ 0 & 0 & -1 & 16 & -7 & 1 \\end{array}\\right)$$\n$$\\xrightarrow{\\substack{r_2 + r_3 \\\\ -r_3}} \\left(\\begin{array}{ccc|ccc} 1 & 0 & 0 & -2 & 1 & 0 \\\\ 0 & -2 & 0 & 13 & -6 & 1 \\\\ 0 & 0 & 1 & -16 & 7 & -1 \\end{array}\\right) \\xrightarrow{-\\frac{1}{2}r_2} \\left(\\begin{array}{ccc|ccc} 1 & 0 & 0 & -2 & 1 & 0 \\\\ 0 & 1 & 0 & -\\frac{13}{2} & 3 & -\\frac{1}{2} \\\\ 0 & 0 & 1 & -16 & 7 & -1 \\end{array}\\right)$$\n因此：\n$$A^{-1} = \\begin{pmatrix} -2 & 1 & 0 \\\\ -\\frac{13}{2} & 3 & -\\frac{1}{2} \\\\ -16 & 7 & -1 \\end{pmatrix}$$",
      "explanation": "**验算要点**：先判 $|A|=2\\ne 0$ 再求逆，可保证得分步骤完整；算完后抽查 $AA^{-1}$ 的主对角元：$(1)(-2)+2(-\\frac{13}{2})+(-1)(-16) = -2-13+16=1$，$(3)(1)+4(3)+(-2)(7)=3+12-14=1$，$(5)(0)+(-4)(-\\frac{1}{2})+1(-1)=2-1=1$，精准无误。"
    },
    {
      "no": 34,
      "origUid": "HP-77",
      "source": "高频精选 #77 · 原题库第 6 题",
      "tag": "求向量组的秩和最大线性无关组",
      "stem": "设向量组 $\\alpha_1 = \\begin{pmatrix} 1 \\\\ -2 \\\\ 5 \\end{pmatrix},\\ \\alpha_2 = \\begin{pmatrix} 3 \\\\ 2 \\\\ -1 \\end{pmatrix},\\ \\alpha_3 = \\begin{pmatrix} 1 \\\\ 1 \\\\ -1 \\end{pmatrix}$，求向量组极大线性无关组并将其余向量用极大向量组线性表示。",
      "answer": "**解：**\n将三个列向量组成矩阵 $A = (\\alpha_1, \\alpha_2, \\alpha_3)$，作初等行变换化为行最简形：\n$$A = \\begin{pmatrix} 1 & 3 & 1 \\\\ -2 & 2 & 1 \\\\ 5 & -1 & -1 \\end{pmatrix} \\xrightarrow{\\substack{r_2+2r_1 \\\\ r_3-5r_1}} \\begin{pmatrix} 1 & 3 & 1 \\\\ 0 & 8 & 3 \\\\ 0 & -16 & -6 \\end{pmatrix} \\xrightarrow{r_3+2r_2} \\begin{pmatrix} 1 & 3 & 1 \\\\ 0 & 8 & 3 \\\\ 0 & 0 & 0 \\end{pmatrix}$$\n$$\\xrightarrow{\\frac{1}{8}r_2} \\begin{pmatrix} 1 & 3 & 1 \\\\ 0 & 1 & \\frac{3}{8} \\\\ 0 & 0 & 0 \\end{pmatrix} \\xrightarrow{r_1-3r_2} \\begin{pmatrix} 1 & 0 & -\\frac{1}{8} \\\\ 0 & 1 & \\frac{3}{8} \\\\ 0 & 0 & 0 \\end{pmatrix}$$\n主元位于第 $1, 2$ 列，故向量组的秩为 **$2$**，**$\\{\\alpha_1, \\alpha_2\\}$** 是一个极大线性无关组。\n因初等行变换不改变列向量之间的线性关系，由行最简形第 $3$ 列直接读出：\n$$\\alpha_3 = -\\frac{1}{8}\\alpha_1 + \\frac{3}{8}\\alpha_2$$",
      "explanation": "**验算**：$-\\frac{1}{8}(1,-2,5)^T + \\frac{3}{8}(3,2,-1)^T = \\left(\\frac{-1+9}{8},\\ \\frac{2+6}{8},\\ \\frac{-5-3}{8}\\right)^T = (1,1,-1)^T = \\alpha_3$。"
    },
    {
      "no": 35,
      "origUid": "HP-80",
      "source": "高频精选 #80 · 原题库第 13 题",
      "tag": "求非齐次线性方程组的解",
      "stem": "求解非齐次线性方程组 $\\begin{cases} x_1 - x_2 - x_3 + x_4 = 0, \\\\ x_1 - x_2 + x_3 - 3x_4 = 1, \\\\ x_1 - x_2 + x_3 + 3x_4 = -\\dfrac{1}{2}. \\end{cases}$",
      "answer": "**解：**\n写出增广矩阵 $\\overline{A}$ 并作初等行变换化为行最简形：\n$$\\overline{A} = \\left(\\begin{array}{cccc|c} 1 & -1 & -1 & 1 & 0 \\\\ 1 & -1 & 1 & -3 & 1 \\\\ 1 & -1 & 1 & 3 & -\\frac{1}{2} \\end{array}\\right) \\xrightarrow{\\substack{r_2-r_1 \\\\ r_3-r_2}} \\left(\\begin{array}{cccc|c} 1 & -1 & -1 & 1 & 0 \\\\ 0 & 0 & 2 & -4 & 1 \\\\ 0 & 0 & 0 & 6 & -\\frac{3}{2} \\end{array}\\right)$$\n$$\\xrightarrow{\\frac{1}{6}r_3} \\left(\\begin{array}{cccc|c} 1 & -1 & -1 & 1 & 0 \\\\ 0 & 0 & 2 & -4 & 1 \\\\ 0 & 0 & 0 & 1 & -\\frac{1}{4} \\end{array}\\right) \\xrightarrow{\\substack{r_2+4r_3 \\\\ r_1-r_3}} \\left(\\begin{array}{cccc|c} 1 & -1 & -1 & 0 & \\frac{1}{4} \\\\ 0 & 0 & 2 & 0 & 0 \\\\ 0 & 0 & 0 & 1 & -\\frac{1}{4} \\end{array}\\right)$$\n$$\\xrightarrow{\\substack{\\frac{1}{2}r_2 \\\\ r_1+r_2}} \\left(\\begin{array}{cccc|c} 1 & -1 & 0 & 0 & \\frac{1}{4} \\\\ 0 & 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 & -\\frac{1}{4} \\end{array}\\right)$$\n此时 $R(A) = R(\\overline{A}) = 3 < 4$，有无穷多解，自由变量为 $x_2$。同解方程组为：\n$$\\begin{cases} x_1 = \\frac{1}{4} + x_2, \\\\ x_3 = 0, \\\\ x_4 = -\\frac{1}{4}. \\end{cases}$$\n令 $x_2 = 0$ 得特解 $\\eta^* = \\left(\\frac{1}{4}, 0, 0, -\\frac{1}{4}\\right)^T$；齐次方程组基础解系 $\\xi = (1, 1, 0, 0)^T$。故通解为：\n$$x = \\begin{pmatrix} \\frac{1}{4} \\\\ 0 \\\\ 0 \\\\ -\\frac{1}{4} \\end{pmatrix} + k\\begin{pmatrix} 1 \\\\ 1 \\\\ 0 \\\\ 0 \\end{pmatrix} \\qquad (k \\in \\mathbb{R})$$",
      "explanation": "**易错点**：主元列分别是第 $1, 3, 4$ 列，自由变量是第 $2$ 列 **$x_2$**（而非习惯上的 $x_4$）！作答完可将 $\\eta^*$ 代回原方程组验证：第 1 式 $\\frac{1}{4}-\\frac{1}{4}=0$，第 2 式 $\\frac{1}{4}+\\frac{3}{4}=1$，第 3 式 $\\frac{1}{4}-\\frac{3}{4}=-\\frac{1}{2}$。"
    },
    {
      "no": 36,
      "origUid": "HP-83",
      "source": "高频精选 #83 · 原题库第 4 题",
      "tag": "求方阵的特征值和特征向量",
      "stem": "求矩阵 $A = \\begin{pmatrix} 4 & -1 & 6 \\\\ 2 & 1 & 6 \\\\ 2 & -1 & 8 \\end{pmatrix}$ 的特征值与特征向量。",
      "answer": "**解：**\n**第一步：求特征值。** 利用 $r_1 - r_3$ 产生因子 $2 - \\lambda$：\n$$|A - \\lambda E| = \\begin{vmatrix} 4-\\lambda & -1 & 6 \\\\ 2 & 1-\\lambda & 6 \\\\ 2 & -1 & 8-\\lambda \\end{vmatrix} \\xrightarrow{r_1 - r_3} \\begin{vmatrix} 2-\\lambda & 0 & \\lambda-2 \\\\ 2 & 1-\\lambda & 6 \\\\ 2 & -1 & 8-\\lambda \\end{vmatrix} \\xrightarrow{c_3 + c_1} \\begin{vmatrix} 2-\\lambda & 0 & 0 \\\\ 2 & 1-\\lambda & 8 \\\\ 2 & -1 & 10-\\lambda \\end{vmatrix}$$\n按第 $1$ 行展开：\n$$= (2-\\lambda)\\big[(1-\\lambda)(10-\\lambda)+8\\big] = (2-\\lambda)(\\lambda^2 - 11\\lambda + 18) = (2-\\lambda)(\\lambda-2)(\\lambda-9) = -(\\lambda-9)(\\lambda-2)^2 = 0$$\n解得特征值 $\\lambda_1 = 9$（单根），$\\lambda_2 = \\lambda_3 = 2$（二重根）。（核验迹：$4+1+8=13=9+2+2$。）\n**第二步：求对应特征向量。**\n（1）当 $\\lambda_1 = 9$ 时，解 $(A - 9E)x = 0$：\n$$A - 9E = \\begin{pmatrix} -5 & -1 & 6 \\\\ 2 & -8 & 6 \\\\ 2 & -1 & -1 \\end{pmatrix} \\longrightarrow \\begin{pmatrix} 1 & 0 & -1 \\\\ 0 & 1 & -1 \\\\ 0 & 0 & 0 \\end{pmatrix} \\implies x_1 = x_3,\\ x_2 = x_3$$\n取 $p_1 = (1, 1, 1)^T$，故属于 $\\lambda_1 = 9$ 的全部特征向量为 $k_1(1, 1, 1)^T\\ (k_1 \\ne 0)$。\n（2）当 $\\lambda_2 = \\lambda_3 = 2$ 时，解 $(A - 2E)x = 0$：\n$$A - 2E = \\begin{pmatrix} 2 & -1 & 6 \\\\ 2 & -1 & 6 \\\\ 2 & -1 & 6 \\end{pmatrix} \\longrightarrow \\begin{pmatrix} 2 & -1 & 6 \\\\ 0 & 0 & 0 \\\\ 0 & 0 & 0 \\end{pmatrix}$$\n得方程 $2x_1 - x_2 + 6x_3 = 0 \\Rightarrow x_2 = 2x_1 + 6x_3$（$x_1, x_3$ 为自由变量）。分别取 $(x_1,x_3)=(1,0)$ 与 $(0,1)$，得两个线性无关特征向量 $p_2 = (1, 2, 0)^T,\\ p_3 = (0, 6, 1)^T$。\n故属于 $\\lambda = 2$ 的全部特征向量为 $k_2(1, 2, 0)^T + k_3(0, 6, 1)^T$（$k_2, k_3$ 不全为零）。",
      "explanation": "**速验技巧**：原矩阵每行元素之和都等于 $9$，立即验证 $A(1,1,1)^T = 9(1,1,1)^T$；且重特征值 $\\lambda=2$ 满足 $R(A-2E)=1$，几何重数为 $3-1=2$，故 $A$ 可对角化。"
    }
  ],
  "proofs": [
    {
      "no": 37,
      "origUid": "HP-84",
      "source": "高频精选 #84 · 原题库第 3 题",
      "tag": "证明向量组的线性无关性",
      "stem": "设向量组 $\\alpha_1, \\alpha_2, \\alpha_3$ 线性无关，$\\beta_1 = 2\\alpha_1 + 3\\alpha_2,\\ \\beta_2 = \\alpha_2 + 4\\alpha_3,\\ \\beta_3 = \\alpha_1 + 5\\alpha_3$，试证明向量组 $\\beta_1, \\beta_2, \\beta_3$ 也线性无关。",
      "answer": "**证法一（定义法，最通用稳妥）：**\n设存在实数 $k_1, k_2, k_3$，使得 $k_1\\beta_1 + k_2\\beta_2 + k_3\\beta_3 = 0$。代入表达式并按 $\\alpha_1, \\alpha_2, \\alpha_3$ 合并同类项：\n$$(2k_1 + k_3)\\alpha_1 + (3k_1 + k_2)\\alpha_2 + (4k_2 + 5k_3)\\alpha_3 = 0$$\n因为 $\\alpha_1, \\alpha_2, \\alpha_3$ 线性无关，故各系数必同时为零：\n$$\\begin{cases} 2k_1 + k_3 = 0, \\\\ 3k_1 + k_2 = 0, \\\\ 4k_2 + 5k_3 = 0. \\end{cases}$$\n计算其系数行列式：\n$$D = \\begin{vmatrix} 2 & 0 & 1 \\\\ 3 & 1 & 0 \\\\ 0 & 4 & 5 \\end{vmatrix} = 2\\begin{vmatrix} 1 & 0 \\\\ 4 & 5 \\end{vmatrix} + 1\\begin{vmatrix} 3 & 1 \\\\ 0 & 4 \\end{vmatrix} = 2\\times 5 + 1\\times 12 = 22 \\ne 0$$\n由于 $D \\ne 0$，该齐次线性方程组只有零解 $k_1 = k_2 = k_3 = 0$。因此向量组 $\\beta_1, \\beta_2, \\beta_3$ 线性无关。证毕。$\\square$\n**证法二（过渡矩阵法，简洁高效）：**\n写成 $(\\beta_1, \\beta_2, \\beta_3) = (\\alpha_1, \\alpha_2, \\alpha_3)K$，其中过渡矩阵 $K = \\begin{pmatrix} 2 & 0 & 1 \\\\ 3 & 1 & 0 \\\\ 0 & 4 & 5 \\end{pmatrix}$。由 $|K| = 22 \\ne 0$ 知 $K$ 可逆，故 $R(\\beta_1,\\beta_2,\\beta_3) = R(\\alpha_1,\\alpha_2,\\alpha_3) = 3$，即 $\\beta_1, \\beta_2, \\beta_3$ 线性无关。$\\square$",
      "explanation": "**核心考点**：证明线性无关通用两法——定义法（设 $k_1\\beta_1+k_2\\beta_2+k_3\\beta_3=0$ 证 $k_1=k_2=k_3=0$）与过渡矩阵法（$|K|\\ne 0$）。阅卷时两种证法均为满分写法，注意矩阵 $K$ 必须**按列**填入 $\\beta_j$ 的坐标。"
    }
  ],
  "apps": [
    {
      "no": 38,
      "origUid": "HP-87",
      "source": "高频精选 #87 · 原题库第 1 题",
      "tag": "销售定价线性方程组",
      "stem": "某电器公司的三个销售之星小邓、小王和小李，一周内销售甲、乙、丙三种电器的数量及总价见下表，问甲、乙、丙 $3$ 种电器的售价各多少元？",
      "table": {
        "headers": [
          "销售员 \\ 类型",
          "甲",
          "乙",
          "丙",
          "总价（千元）"
        ],
        "rows": [
          [
            "小邓",
            "1",
            "1",
            "2",
            "40"
          ],
          [
            "小王",
            "3",
            "2",
            "3",
            "77"
          ],
          [
            "小李",
            "2",
            "3",
            "4",
            "90"
          ]
        ]
      },
      "answer": "**解：**\n**第一步：建立数学模型。** 设甲、乙、丙三种电器的单价分别为 $x_1, x_2, x_3$（单位：**千元**），根据表格列出线性方程组：\n$$\\begin{cases} x_1 + x_2 + 2x_3 = 40, \\\\ 3x_1 + 2x_2 + 3x_3 = 77, \\\\ 2x_1 + 3x_2 + 4x_3 = 90. \\end{cases}$$\n**第二步：增广矩阵化行最简形。**\n$$\\overline{A} = \\left(\\begin{array}{ccc|c} 1 & 1 & 2 & 40 \\\\ 3 & 2 & 3 & 77 \\\\ 2 & 3 & 4 & 90 \\end{array}\\right) \\xrightarrow{\\substack{r_2-3r_1 \\\\ r_3-2r_1}} \\left(\\begin{array}{ccc|c} 1 & 1 & 2 & 40 \\\\ 0 & -1 & -3 & -43 \\\\ 0 & 1 & 0 & 10 \\end{array}\\right) \\xrightarrow{\\substack{r_1-r_3 \\\\ r_2+r_3}} \\left(\\begin{array}{ccc|c} 1 & 0 & 2 & 30 \\\\ 0 & 0 & -3 & -33 \\\\ 0 & 1 & 0 & 10 \\end{array}\\right)$$\n$$\\xrightarrow{\\substack{r_2 \\leftrightarrow r_3 \\\\ -\\frac{1}{3}r_3}} \\left(\\begin{array}{ccc|c} 1 & 0 & 2 & 30 \\\\ 0 & 1 & 0 & 10 \\\\ 0 & 0 & 1 & 11 \\end{array}\\right) \\xrightarrow{r_1-2r_3} \\left(\\begin{array}{ccc|c} 1 & 0 & 0 & 8 \\\\ 0 & 1 & 0 & 10 \\\\ 0 & 0 & 1 & 11 \\end{array}\\right)$$\n**第三步：还原单位作答。** 解得 $x_1 = 8,\\ x_2 = 10,\\ x_3 = 11$（千元）。\n**答**：甲、乙、丙三种电器的售价分别为 **$8000$ 元、$10000$ 元、$11000$ 元**。",
      "explanation": "**易错提示**：表格中“总价”的单位是**千元**，题目问的是“各多少**元**”，得出 $8, 10, 11$ 后务必乘以 $1000$ 换算为元！代回验算：小邓 $8+10+22=40$，小王 $24+20+33=77$，小李 $16+30+44=90$。"
    }
  ]
}
];
