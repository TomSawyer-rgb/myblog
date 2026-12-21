// 《概率论与数理统计》期末模拟试卷数据（严格对标课程代码 27110250-4 期末考试大纲）
// 结构：填空 8×2(16%) + 单选 12×1(12%) + 判断 12×1(12%) + 计算 4×7(28%) + 应用 4×8(32%) = 40 题 / 100 分
// 卷 A 与卷 B 共 80 题，严格零重复、零超纲，均源自精简后总题库 public/QB/prob/bank.json

export interface ChoiceOption {
  key: string;
  text: string;
}

export interface ProbSingleQuestion {
  no: number;
  origUid: string;
  chapter: number;
  tag: string;
  stem: string;
  options: ChoiceOption[];
  answer: string;
  explanation: string;
  image?: string;
}

export interface ProbFillQuestion {
  no: number;
  origUid: string;
  chapter: number;
  tag: string;
  stem: string;
  blanks: string[][];
  displayAnswer: string;
  explanation: string;
  image?: string;
}

export interface ProbJudgeQuestion {
  no: number;
  origUid: string;
  chapter: number;
  tag: string;
  stem: string;
  answer: boolean;
  explanation: string;
  image?: string;
}

export interface ProbLongQuestion {
  no: number;
  origUid: string;
  chapter: number;
  tag: string;
  stem: string;
  answer: string;
  explanation: string;
  image?: string;
}

export interface ProbExamPaper {
  id: 'paper-a' | 'paper-b';
  title: string;
  subtitle: string;
  focus: string;
  totalScore: number;
  totalQuestions: number;
  fills: ProbFillQuestion[];
  singles: ProbSingleQuestion[];
  judges: ProbJudgeQuestion[];
  calcs: ProbLongQuestion[];
  apps: ProbLongQuestion[];
}

export const PROB_SECTION_META = [
  { key: 'fill', label: '一、填空题', count: 8, perScore: 2, total: 16, range: '1–8' },
  { key: 'single', label: '二、单项选择题', count: 12, perScore: 1, total: 12, range: '9–20' },
  { key: 'judge', label: '三、判断题', count: 12, perScore: 1, total: 12, range: '21–32' },
  { key: 'calc', label: '四、计算题', count: 4, perScore: 7, total: 28, range: '33–36' },
  { key: 'app', label: '五、应用题', count: 4, perScore: 8, total: 32, range: '37–40' },
] as const;

export const PROB_PAPERS: ProbExamPaper[] = [
  {
    "id": "paper-a",
    "title": "期末模拟卷 A",
    "subtitle": "基础通法 · 严格对标大纲 27110250-4",
    "focus": "严格按官方考试大纲结构（8填空×2 + 12单选×1 + 12判断×1 + 4计算×7 + 4应用×8 = 40题 / 100分）编排，零超纲、覆盖第 1–7 章基础高频考点。",
    "totalScore": 100,
    "totalQuestions": 40,
    "fills": [
      {
        "no": 1,
        "origUid": "C1-F08",
        "chapter": 1,
        "tag": "全概率公式",
        "stem": "本周日郑州市金水区下雨的概率为 $0.3$，下雨时堵车的概率为 $0.8$，不下雨时堵车的概率为 $0.2$，该地区堵车的概率为______。",
        "blanks": [
          [
            "0.38",
            "19/50",
            "\\frac{19}{50}"
          ]
        ],
        "displayAnswer": "$0.38$",
        "explanation": "由全概率公式：$P(\\text{堵车})=0.3\\times 0.8+(1-0.3)\\times 0.2=0.24+0.14=0.38$。"
      },
      {
        "no": 2,
        "origUid": "C1-F12",
        "chapter": 1,
        "tag": "贝叶斯公式",
        "stem": "甲、乙两人独立地对同一目标射击一次，其命中率分别为 $0.6$ 和 $0.5$，现已知目标被命中，则它是甲射中的概率为______。",
        "blanks": [
          [
            "\\frac{3}{4}",
            "3/4",
            "0.75"
          ]
        ],
        "displayAnswer": "$\\frac{3}{4}$",
        "explanation": "目标被命中的概率为 $P(B)=1-0.4\\times 0.5=0.8$，设 $A$ 为“甲射中”，由于 $A\\subset B$，故 $P(A|B)=\\frac{P(A)}{P(B)}=\\frac{0.6}{0.8}=\\frac{3}{4}=0.75$。"
      },
      {
        "no": 3,
        "origUid": "C2-F06",
        "chapter": 2,
        "tag": "概率密度归一性",
        "stem": "已知随机变量 $X$ 的概率密度为 $f(x) = Ae^{-|x|}$，$|x| < +\\infty$，则 $A =$ ______.",
        "blanks": [
          [
            "1/2",
            "0.5",
            "\\frac{1}{2}"
          ]
        ],
        "displayAnswer": "$\\frac{1}{2}$",
        "explanation": "利用偶函数对称性与归一性：$\\int_{-\\infty}^{+\\infty} Ae^{-|x|}\\,\\mathrm{d}x = 2A \\int_0^{+\\infty} e^{-x}\\,\\mathrm{d}x = 2A \\cdot 1 = 1$，解得 $A = \\frac{1}{2}$。"
      },
      {
        "no": 4,
        "origUid": "C2-F07",
        "chapter": 2,
        "tag": "二项分布",
        "stem": "设随机变量 $X \\sim b(2, p)$，且 $P\\{X \\ge 1\\} = \\frac{5}{9}$，则 $p =$ ______.",
        "blanks": [
          [
            "1/3",
            "\\frac{1}{3}"
          ]
        ],
        "displayAnswer": "$\\frac{1}{3}$",
        "explanation": "由对立事件得 $1 - P\\{X=0\\} = 1 - (1-p)^2 = \\frac{5}{9}$，故 $(1-p)^2 = \\frac{4}{9}$。因 $0 \\le p \\le 1$，得 $1-p = \\frac{2}{3}$，从而 $p = \\frac{1}{3}$。"
      },
      {
        "no": 5,
        "origUid": "C3-F09",
        "chapter": 3,
        "tag": "随机变量函数的分布",
        "stem": "若 $X\\sim U(0,1)$，$Y\\sim U(0,1)$ 且相互独立，则 $P\\{X+Y\\le 1\\}=$ ______。",
        "blanks": [
          [
            "1/2",
            "0.5",
            "\\frac{1}{2}",
            "$\\frac{1}{2}$"
          ]
        ],
        "displayAnswer": "$\\frac{1}{2}$",
        "explanation": "$(X,Y)$ 在单位正方形 $[0,1]^2$ 上服从均匀分布，区域 $\\{x+y\\le 1\\}$ 与单位正方形交集为面积 $\\frac{1}{2}$ 的直角三角形，故概率为 $\\frac{1}{2}$。"
      },
      {
        "no": 6,
        "origUid": "C4-F01",
        "chapter": 4,
        "tag": "方差的性质",
        "stem": "已知 $D(X)=2,\\, D(Y)=1$，且 $X$ 和 $Y$ 相互独立，则 $D(X-2Y)=$ ______。",
        "blanks": [
          [
            "6"
          ]
        ],
        "displayAnswer": "$6$",
        "explanation": "因 $X,Y$ 相互独立，故 $D(X-2Y)=D(X)+(-2)^2 D(Y)=2+4\\times 1=6$。"
      },
      {
        "no": 7,
        "origUid": "C6-F04",
        "chapter": 6,
        "tag": "卡方分布数字特征",
        "stem": "$\\chi^2(10)$ 的数学期望为 ______，方差为 ______。",
        "blanks": [
          [
            "10"
          ],
          [
            "20"
          ]
        ],
        "displayAnswer": "$10$；$20$",
        "explanation": "若 $X \\sim \\chi^2(n)$，则 $E(X)=n$，$D(X)=2n$。代入 $n=10$ 得期望为 $10$，方差为 $20$。"
      },
      {
        "no": 8,
        "origUid": "C7-F02",
        "chapter": 7,
        "tag": "矩估计",
        "stem": "设总体 $X \\sim U(0, \\theta)$，$X_1, X_2, \\dots, X_n$ 是取自总体 $X$ 的样本，$\\bar{X}$ 为样本均值，则 $\\theta$ 的矩估计量为 ______。",
        "blanks": [
          [
            "2\\bar{X}"
          ]
        ],
        "displayAnswer": "$2\\bar{X}$",
        "explanation": "均匀分布 $U(0,\\theta)$ 的数学期望为 $E(X)=\\frac{\\theta}{2}$，令 $\\frac{\\theta}{2}=\\bar{X}$，解得矩估计量 $\\hat{\\theta}=2\\bar{X}$。"
      }
    ],
    "singles": [
      {
        "no": 9,
        "origUid": "C1-S07",
        "chapter": 1,
        "tag": "概率性质与加法公式",
        "stem": "设事件 $A、B$ 满足 $P(A)=0.5$，$P(B)=0.4$，$P(A\\cup B)=0.7$，则 $P(\\overline{A}B)$ 等于（ ）。",
        "options": [
          {
            "key": "A",
            "text": "$0.1$"
          },
          {
            "key": "B",
            "text": "$0.2$"
          },
          {
            "key": "C",
            "text": "$0.3$"
          },
          {
            "key": "D",
            "text": "$0.4$"
          }
        ],
        "answer": "B",
        "explanation": "$\\overline{A}B=B-AB=(A\\cup B)-A$，因 $A\\subset A\\cup B$，故 $P(\\overline{A}B)=P(A\\cup B)-P(A)=0.7-0.5=0.2$。"
      },
      {
        "no": 10,
        "origUid": "C1-S15",
        "chapter": 1,
        "tag": "贝叶斯公式",
        "stem": "已知某产品由三个车间生产，甲车间产量占 $25\\%$，次品率为 $5\\%$；乙车间产量占 $35\\%$，次品率为 $4\\%$；丙车间产量占 $40\\%$，次品率为 $2\\%$。现从产品中任取一件是次品，则它是甲车间生产的概率为（ ）。",
        "options": [
          {
            "key": "A",
            "text": "$\\frac{25}{69}$"
          },
          {
            "key": "B",
            "text": "$\\frac{35}{69}$"
          },
          {
            "key": "C",
            "text": "$\\frac{40}{69}$"
          },
          {
            "key": "D",
            "text": "$\\frac{15}{69}$"
          }
        ],
        "answer": "A",
        "explanation": "由贝叶斯公式：$P=\\frac{0.25\\times 0.05}{0.25\\times 0.05+0.35\\times 0.04+0.40\\times 0.02}=\\frac{0.0125}{0.0345}=\\frac{25}{69}$。"
      },
      {
        "no": 11,
        "origUid": "C2-S01",
        "chapter": 2,
        "tag": "泊松分布",
        "stem": "设随机变量 $X$ 服从参数为 $\\lambda$ 的泊松分布，则 $P\\{X > 1\\}$ 的值为（ ）。",
        "options": [
          {
            "key": "A",
            "text": "$\\lambda e^{-\\lambda}$"
          },
          {
            "key": "B",
            "text": "$e^{-\\lambda}$"
          },
          {
            "key": "C",
            "text": "$\\frac{\\lambda^k}{k!}e^{-\\lambda}$"
          },
          {
            "key": "D",
            "text": "$1 - e^{-\\lambda} - \\lambda e^{-\\lambda}$"
          }
        ],
        "answer": "D",
        "explanation": "由对立事件，$P\\{X > 1\\} = 1 - P\\{X=0\\} - P\\{X=1\\} = 1 - e^{-\\lambda} - \\lambda e^{-\\lambda}$。"
      },
      {
        "no": 12,
        "origUid": "C2-S10",
        "chapter": 2,
        "tag": "均匀分布",
        "stem": "设 $X$ 服从 $2$ 到 $5$ 上的均匀分布，则 $P\\{3 \\le X \\le 4\\} =$（ ）。",
        "options": [
          {
            "key": "A",
            "text": "$1$"
          },
          {
            "key": "B",
            "text": "$\\frac{1}{2}$"
          },
          {
            "key": "C",
            "text": "$\\frac{1}{3}$"
          },
          {
            "key": "D",
            "text": "$\\frac{1}{4}$"
          }
        ],
        "answer": "C",
        "explanation": "$X \\sim U(2,5)$，故 $P\\{3 \\le X \\le 4\\} = \\frac{4 - 3}{5 - 2} = \\frac{1}{3}$。"
      },
      {
        "no": 13,
        "origUid": "C3-S06",
        "chapter": 3,
        "tag": "边缘分布",
        "stem": "设二维随机变量 $(X,Y)$ 的概率密度为 $f(x,y)=\\begin{cases}e^{-y}, & 0<x<y,\\\\0, & \\text{其他},\\end{cases}$ 则 $X$ 的边缘概率密度非零部分为（ ）。",
        "options": [
          {
            "key": "A",
            "text": "$f_X(x)=e^{-x},\\,0<x<1$"
          },
          {
            "key": "B",
            "text": "$f_X(x)=e^{-x},\\,x>0$"
          },
          {
            "key": "C",
            "text": "$f_X(x)=xe^{-x},\\,0<x<1$"
          },
          {
            "key": "D",
            "text": "$f_X(x)=xe^{-x},\\,x>0$"
          }
        ],
        "answer": "B",
        "explanation": "固定 $x>0$，由 $0<x<y$ 知 $y$ 的积分区间为 $(x,+\\infty)$，故 $f_X(x)=\\int_x^{+\\infty} e^{-y}\\,\\mathrm{d}y=e^{-x}\\,(x>0)$。"
      },
      {
        "no": 14,
        "origUid": "C3-S12",
        "chapter": 3,
        "tag": "随机变量函数的分布",
        "stem": "设 $X\\sim N(2,2)$，$Y\\sim N(1,3)$，且相互独立，则 $Z=2X-Y\\sim$（ ）。",
        "options": [
          {
            "key": "A",
            "text": "$N(3,1)$"
          },
          {
            "key": "B",
            "text": "$N(5,1)$"
          },
          {
            "key": "C",
            "text": "$N(3,7)$"
          },
          {
            "key": "D",
            "text": "$N(3,11)$"
          }
        ],
        "answer": "D",
        "explanation": "$E(Z)=2E(X)-E(Y)=2\\times 2-1=3$；因 $X,Y$ 独立，$D(Z)=4D(X)+D(Y)=4\\times 2+3=11$，故 $Z\\sim N(3,11)$。"
      },
      {
        "no": 15,
        "origUid": "C4-S04",
        "chapter": 4,
        "tag": "正态分布期望与方差",
        "stem": "设随机变量 $X$ 和 $Y$ 相互独立，且 $X\\sim N(2,4^2),\\, Y\\sim N(3,3^2)$，则 $E(X+Y),\\, D(X+Y)$ 分别是（ ）。",
        "options": [
          {
            "key": "A",
            "text": "$5,\\, 7$"
          },
          {
            "key": "B",
            "text": "$6,\\, 5$"
          },
          {
            "key": "C",
            "text": "$5,\\, 5$"
          },
          {
            "key": "D",
            "text": "$5,\\, 25$"
          }
        ],
        "answer": "D",
        "explanation": "$E(X+Y)=2+3=5$；由独立性得 $D(X+Y)=D(X)+D(Y)=4^2+3^2=16+9=25$。"
      },
      {
        "no": 16,
        "origUid": "C4-S11",
        "chapter": 4,
        "tag": "均匀分布期望与方差",
        "stem": "设随机变量 $X$ 服从区间 $[a,b]$ 上的均匀分布，已知 $E(X)=1,\\, D(X)=\\dfrac{1}{3}$，则 $a$ 和 $b$ 的值分别为（ ）。",
        "options": [
          {
            "key": "A",
            "text": "$a=0,\\, b=2$"
          },
          {
            "key": "B",
            "text": "$a=-1,\\, b=3$"
          },
          {
            "key": "C",
            "text": "$a=1,\\, b=3$"
          },
          {
            "key": "D",
            "text": "$a=0,\\, b=3$"
          }
        ],
        "answer": "A",
        "explanation": "由 $\\frac{a+b}{2}=1$ 得 $a+b=2$；由 $\\frac{(b-a)^2}{12}=\\frac{1}{3}$ 得 $(b-a)^2=4$，因 $b>a$ 故 $b-a=2$。联立解得 $a=0,\\, b=2$。"
      },
      {
        "no": 17,
        "origUid": "C5-S02",
        "chapter": 5,
        "tag": "伯努利大数定律",
        "stem": "设 $f_A$ 是 $n$ 次独立重复试验中事件 $A$ 发生的次数，$p$ 是事件 $A$ 在每次试验中发生的概率，则 $\\dfrac{f_A}{n}$ 依概率收敛于（　　）。",
        "options": [
          {
            "key": "A",
            "text": "$\\dfrac{1}{p}$"
          },
          {
            "key": "B",
            "text": "$2p$"
          },
          {
            "key": "C",
            "text": "$p$"
          },
          {
            "key": "D",
            "text": "$1-p$"
          }
        ],
        "answer": "C",
        "explanation": "由伯努利大数定律，对任意 $\\varepsilon > 0$，有 $\\lim\\limits_{n\\to\\infty} P\\!\\left\\{\\left|\\frac{f_A}{n}-p\\right|<\\varepsilon\\right\\}=1$，即频率 $\\frac{f_A}{n} \\xrightarrow{P} p$。"
      },
      {
        "no": 18,
        "origUid": "C6-S01",
        "chapter": 6,
        "tag": "抽样分布",
        "stem": "设总体 $X \\sim N(\\mu, \\sigma^2)$，$X_1, X_2, \\dots, X_n$ 是来自该总体的样本，样本均值为 $\\bar{X}$，则（　　）。",
        "options": [
          {
            "key": "A",
            "text": "$\\bar{X} - \\mu \\sim N(0,1)$"
          },
          {
            "key": "B",
            "text": "$\\dfrac{\\bar{X} - \\mu}{\\sigma^2 / \\sqrt{n}} \\sim N(0,1)$"
          },
          {
            "key": "C",
            "text": "$\\dfrac{\\bar{X} - \\mu}{\\sigma} \\sim N(0,1)$"
          },
          {
            "key": "D",
            "text": "$\\dfrac{\\bar{X} - \\mu}{\\sigma / \\sqrt{n}} \\sim N(0,1)$"
          }
        ],
        "answer": "D",
        "explanation": "注：原卷误将第二个选项的标号印作 A，现已修正为 B。因为 $\\bar{X} \\sim N\\!\\left(\\mu, \\frac{\\sigma^2}{n}\\right)$，其标准差为 $\\frac{\\sigma}{\\sqrt{n}}$，所以标准化后 $\\frac{\\bar{X}-\\mu}{\\sigma/\\sqrt{n}} \\sim N(0,1)$。"
      },
      {
        "no": 19,
        "origUid": "C7-S02",
        "chapter": 7,
        "tag": "最大似然估计",
        "stem": "设总体 $X$ 服从参数为 $\\lambda$ 的泊松分布，$\\bar{X}$ 为样本均值，则 $\\lambda$ 的最大似然估计量为（　　）。",
        "options": [
          {
            "key": "A",
            "text": "$\\bar{X}$"
          },
          {
            "key": "B",
            "text": "$\\lambda$"
          },
          {
            "key": "C",
            "text": "$S^2$"
          },
          {
            "key": "D",
            "text": "$\\sqrt{\\bar{X}}$"
          }
        ],
        "answer": "A",
        "explanation": "泊松分布对数似然函数为 $\\ln L(\\lambda)=\\left(\\sum_{i=1}^n x_i\\right)\\ln\\lambda - n\\lambda - \\sum_{i=1}^n \\ln(x_i!)$，求导置零得 $\\frac{\\sum x_i}{\\lambda} - n = 0$，故 $\\hat{\\lambda} = \\bar{X}$。"
      },
      {
        "no": 20,
        "origUid": "C7-S06",
        "chapter": 7,
        "tag": "置信区间",
        "stem": "正态总体方差未知时，$\\mu$ 的置信区间使用（　　）。",
        "options": [
          {
            "key": "A",
            "text": "$z$ 分布"
          },
          {
            "key": "B",
            "text": "$t$ 分布"
          },
          {
            "key": "C",
            "text": "$\\chi^2$ 分布"
          },
          {
            "key": "D",
            "text": "$F$ 分布"
          }
        ],
        "answer": "B",
        "explanation": "正态总体方差未知时，用样本标准差 $S$ 替代 $\\sigma$，枢轴量 $\\frac{\\bar{X}-\\mu}{S/\\sqrt{n}}$ 服从自由度为 $n-1$ 的 $t$ 分布。"
      }
    ],
    "judges": [
      {
        "no": 21,
        "origUid": "C1-J02",
        "chapter": 1,
        "tag": "概率公理化定义",
        "stem": "不可能事件的概率为 $0$，所以概率为 $0$ 的事件一定是不可能事件。",
        "answer": false,
        "explanation": "逆命题不成立。例如在 $[0,1]$ 上随机取一点，取到某个指定点 $0.5$ 的概率为 $0$，但它仍可能发生。"
      },
      {
        "no": 22,
        "origUid": "C1-J10",
        "chapter": 1,
        "tag": "事件独立性",
        "stem": "若事件 $A$ 与事件 $B$ 相互独立，那么 $A$ 与 $\\overline{B}$，$\\overline{A}$ 与 $B$，$\\overline{A}$ 与 $\\overline{B}$ 也相互独立。",
        "answer": true,
        "explanation": "两事件独立时，把任意一个或两个换成对立事件后仍相互独立。"
      },
      {
        "no": 23,
        "origUid": "C2-J02",
        "chapter": 2,
        "tag": "连续型随机变量",
        "stem": "若 $X$ 是一个连续型随机变量，则 $P\\{X = a\\} = 0$ 对于任意实数 $a$ 都成立。",
        "answer": true,
        "explanation": "正确。连续型随机变量在任意单个点处的概率均为 $0$，即 $P\\{X=a\\} = \\int_a^a f(x)\\,\\mathrm{d}x = 0$。"
      },
      {
        "no": 24,
        "origUid": "C2-J07",
        "chapter": 2,
        "tag": "正态分布性质",
        "stem": "正态分布 $N(\\mu, \\sigma^2)$ 的概率密度函数在 $x = \\sigma$ 处取得最大值。",
        "answer": false,
        "explanation": "错误。正态分布密度函数在 $x = \\mu$（而非 $x = \\sigma$）处取得最大值 $\\frac{1}{\\sqrt{2\\pi}\\sigma}$。"
      },
      {
        "no": 25,
        "origUid": "C3-J04",
        "chapter": 3,
        "tag": "二维正态分布",
        "stem": "设 $(X,Y)$ 服从二维正态分布，则 $X$ 和 $Y$ 一定相互独立。",
        "answer": false,
        "explanation": "只有当相关系数 $\\rho=0$ 时，二维正态分布的两个分量才相互独立。"
      },
      {
        "no": 26,
        "origUid": "C3-J11",
        "chapter": 3,
        "tag": "随机变量函数的分布",
        "stem": "对于独立同分布的指数随机变量 $X$ 和 $Y$，$Z=\\min(X,Y)$ 仍服从指数分布。",
        "answer": true,
        "explanation": "若 $X,Y\\stackrel{\\text{i.i.d.}}{\\sim} E(\\lambda)$，则 $P\\{\\min(X,Y)>z\\}=e^{-\\lambda z}\\cdot e^{-\\lambda z}=e^{-2\\lambda z}\\,(z>0)$，故 $Z\\sim E(2\\lambda)$。"
      },
      {
        "no": 27,
        "origUid": "C4-J01",
        "chapter": 4,
        "tag": "期望的性质",
        "stem": "对于任意两个随机变量 $X$ 和 $Y$，$E(X+Y)=E(X)+E(Y)$ 恒成立。",
        "answer": true,
        "explanation": "正确（在教材默认 $E(X),E(Y)$ 均存在的前提下，期望的可加性不要求 $X,Y$ 相互独立）。"
      },
      {
        "no": 28,
        "origUid": "C4-J07",
        "chapter": 4,
        "tag": "不相关与独立性",
        "stem": "若 $\\operatorname{Cov}(X,Y)=0$，则随机变量 $X$ 和 $Y$ 一定相互独立。",
        "answer": false,
        "explanation": "错误。不相关只能说明无线性相关关系，如 $X\\sim N(0,1),\\, Y=X^2$ 满足 $\\operatorname{Cov}(X,Y)=0$ 但显然不独立。"
      },
      {
        "no": 29,
        "origUid": "C4-J13",
        "chapter": 4,
        "tag": "方差的性质",
        "stem": "$\\operatorname{Var}(X-Y)=\\operatorname{Var}(X)-\\operatorname{Var}(Y)$。",
        "answer": false,
        "explanation": "错误。一般有 $\\operatorname{Var}(X-Y)=\\operatorname{Var}(X)+\\operatorname{Var}(Y)-2\\operatorname{Cov}(X,Y)$；即使相互独立，也是相加而非相减。"
      },
      {
        "no": 30,
        "origUid": "C5-J02",
        "chapter": 5,
        "tag": "伯努利大数定律",
        "stem": "伯努利大数定理表明当试验次数很大时，便可以用事件的频率来代替事件的概率。",
        "answer": true,
        "explanation": "伯努利大数定律说明在独立重复试验中事件频率 $\\frac{f_A}{n}$ 依概率收敛于概率 $p$，为实际应用中以频率估计概率提供了理论依据。"
      },
      {
        "no": 31,
        "origUid": "C6-J02",
        "chapter": 6,
        "tag": "卡方分布",
        "stem": "设 $X \\sim N(0,1)$，$Y \\sim N(0,1)$，且 $X$ 与 $Y$ 相互独立，则 $X^2+Y^2$ 服从自由度为 $2$ 的卡方分布。",
        "answer": true,
        "explanation": "根据卡方分布定义，$n$ 个相互独立标准正态随机变量的平方和服从 $\\chi^2(n)$，此处 $n=2$。"
      },
      {
        "no": 32,
        "origUid": "C7-J02",
        "chapter": 7,
        "tag": "置信区间",
        "stem": "在计算正态总体均值的置信区间时，使用 $z$ 值还是 $t$ 值取决于总体方差是否已知。",
        "answer": true,
        "explanation": "对正态总体均值做精确区间估计时，总体方差已知用 $z$ 分布，总体方差未知用 $t$ 分布。（注：大样本方差未知时实践中也常用 $z$ 分布作近似。）"
      }
    ],
    "calcs": [
      {
        "no": 33,
        "origUid": "C2-C03",
        "chapter": 2,
        "tag": "概率密度与分布函数",
        "stem": "设随机变量 $X$ 具有概率密度 $$f(x) = \\begin{cases} kx, & 0 \\le x < 3, \\\\ 2 - \\frac{x}{2}, & 3 \\le x \\le 4, \\\\ 0, & \\text{其他}. \\end{cases}$$ 求：(1) 确定常数 $k$；(2) $X$ 的分布函数 $F(x)$；(3) $P\\{1 < X \\le 2\\}$。",
        "answer": "(1) 由归一性 $\\int_{-\\infty}^{+\\infty} f(x)\\,\\mathrm{d}x = 1$ 得：\n$$\\int_0^3 kx\\,\\mathrm{d}x + \\int_3^4 \\left(2 - \\frac{x}{2}\\right)\\mathrm{d}x = \\frac{9}{2}k + \\left.\\left(2x - \\frac{x^2}{4}\\right)\\right|_3^4 = \\frac{9}{2}k + \\left(4 - \\frac{15}{4}\\right) = \\frac{9}{2}k + \\frac{1}{4} = 1$$\n解得 $\\frac{9}{2}k = \\frac{3}{4}$，故 $k = \\frac{1}{6}$。\n\n(2) 分段计算 $F(x) = \\int_{-\\infty}^x f(t)\\,\\mathrm{d}t$：\n- 当 $x < 0$ 时，$F(x) = 0$；\n- 当 $0 \\le x < 3$ 时，$F(x) = \\int_0^x \\frac{t}{6}\\,\\mathrm{d}t = \\frac{x^2}{12}$；\n- 当 $3 \\le x < 4$ 时，$F(x) = F(3) + \\int_3^x \\left(2 - \\frac{t}{2}\\right)\\mathrm{d}t = \\frac{3}{4} + \\left(2x - \\frac{x^2}{4} - \\frac{15}{4}\\right) = -\\frac{x^2}{4} + 2x - 3$；\n- 当 $x \\ge 4$ 时，$F(x) = 1$。\n\n综上：\n$$F(x) = \\begin{cases} 0, & x < 0, \\\\ \\frac{x^2}{12}, & 0 \\le x < 3, \\\\ -\\frac{x^2}{4} + 2x - 3, & 3 \\le x < 4, \\\\ 1, & x \\ge 4. \\end{cases}$$\n\n(3) $P\\{1 < X \\le 2\\} = F(2) - F(1) = \\frac{4}{12} - \\frac{1}{12} = \\frac{3}{12} = \\frac{1}{4}$。",
        "explanation": "分段积分求分布函数时务必累加前面各段的总概率，并检查衔接点连续性：$F(0)=0$、$F(3^-)=F(3^+)=\\frac{3}{4}$、$F(4^-)=1$。"
      },
      {
        "no": 34,
        "origUid": "C3-C01",
        "chapter": 3,
        "tag": "联合分布律",
        "stem": "将一硬币抛掷三次，以 $X$ 表示在三次中出现正面的次数，以 $Y$ 表示三次中出现正面次数与出现反面次数之差的绝对值。试写出 $X$ 和 $Y$ 的联合分布律。",
        "answer": "解：$X$ 的可能取值为 $0,1,2,3$；当 $X=k$ 时，反面次数为 $3-k$，故 $Y=|k-(3-k)|=|2k-3|$，因此 $Y$ 的可能取值为 $1,3$。\n\n由于每次抛出正反面概率均为 $\\frac{1}{2}$，各非零联合概率为：\n- $P\\{X=0,Y=3\\}=C_3^0\\left(\\frac{1}{2}\\right)^3=\\frac{1}{8}$；\n- $P\\{X=1,Y=1\\}=C_3^1\\left(\\frac{1}{2}\\right)^3=\\frac{3}{8}$；\n- $P\\{X=2,Y=1\\}=C_3^2\\left(\\frac{1}{2}\\right)^3=\\frac{3}{8}$；\n- $P\\{X=3,Y=3\\}=C_3^3\\left(\\frac{1}{2}\\right)^3=\\frac{1}{8}$。\n其余组合概率均为 $0$。联合分布律如下表：\n$$\\begin{array}{c|cc} X \\backslash Y & 1 & 3 \\\\ \\hline 0 & 0 & \\frac{1}{8} \\\\ 1 & \\frac{3}{8} & 0 \\\\ 2 & \\frac{3}{8} & 0 \\\\ 3 & 0 & \\frac{1}{8} \\end{array}$$",
        "explanation": "先确定 $X,Y$ 的取值范围及函数关系 $Y=|2X-3|$，再按二项分布计算 $P\\{X=k\\}$ 并填入对应单元格；检验概率总和为 $\\frac{1+3+3+1}{8}=1$。"
      },
      {
        "no": 35,
        "origUid": "C4-C07",
        "chapter": 4,
        "tag": "二维连续型数字特征综合",
        "stem": "设随机变量 $(X,Y)$ 具有概率密度 $$f(x,y)=\\begin{cases} \\dfrac{1}{8}(x+y), & 0\\le x\\le 2,\\, 0\\le y\\le 2,\\\\[6pt] 0, & \\text{其他}. \\end{cases}$$ 求 $E(X),\\, E(Y),\\, \\operatorname{Cov}(X,Y),\\, \\rho_{XY},\\, D(X+Y)$。",
        "answer": "解：(1) 求边缘密度：由 $x,y$ 对称性，对 $0\\le x\\le 2$ 有：\n$$f_X(x)=\\int_0^2 \\frac{1}{8}(x+y)\\,dy=\\frac{1}{8}\\left[xy+\\frac{y^2}{2}\\right]_0^2=\\frac{x+1}{4},$$\n同理对 $0\\le y\\le 2$ 有 $f_Y(y)=\\dfrac{y+1}{4}$。\n\n(2) 求期望与方差：\n$$E(X)=E(Y)=\\int_0^2 x\\cdot\\frac{x+1}{4}\\,dx=\\frac{1}{4}\\left[\\frac{x^3}{3}+\\frac{x^2}{2}\\right]_0^2=\\frac{1}{4}\\left(\\frac{8}{3}+2\\right)=\\frac{7}{6},$$\n$$E(X^2)=E(Y^2)=\\int_0^2 x^2\\cdot\\frac{x+1}{4}\\,dx=\\frac{1}{4}\\left[\\frac{x^4}{4}+\\frac{x^3}{3}\\right]_0^2=\\frac{1}{4}\\left(4+\\frac{8}{3}\\right)=\\frac{5}{3},$$\n$$D(X)=D(Y)=\\frac{5}{3}-\\left(\\frac{7}{6}\\right)^2=\\frac{60-49}{36}=\\frac{11}{36}.$$\n\n(3) 求 $E(XY)$、协方差与相关系数：\n$$E(XY)=\\frac{1}{8}\\int_0^2\\int_0^2 (x^2y+xy^2)\\,dxdy=\\frac{1}{8}\\cdot 2\\left(\\int_0^2 x^2\\,dx\\right)\\left(\\int_0^2 y\\,dy\\right)=\\frac{1}{4}\\cdot\\frac{8}{3}\\cdot 2=\\frac{4}{3},$$\n$$\\operatorname{Cov}(X,Y)=E(XY)-E(X)E(Y)=\\frac{4}{3}-\\left(\\frac{7}{6}\\right)^2=\\frac{48-49}{36}=-\\frac{1}{36},$$\n$$\\rho_{XY}=\\frac{\\operatorname{Cov}(X,Y)}{\\sqrt{D(X)D(Y)}}=\\frac{-1/36}{11/36}=-\\frac{1}{11}.$$\n\n(4) 求和的方差：\n$$D(X+Y)=D(X)+D(Y)+2\\operatorname{Cov}(X,Y)=\\frac{11}{36}+\\frac{11}{36}+2\\left(-\\frac{1}{36}\\right)=\\frac{20}{36}=\\frac{5}{9}.$$",
        "explanation": "联合密度关于 $x,y$ 对称，只需算一遍 $E(X),D(X)$；也可直接算 $E[(X+Y)^2]=6$ 来交叉核验 $D(X+Y)=6-(7/3)^2=5/9$。"
      },
      {
        "no": 36,
        "origUid": "C7-C01",
        "chapter": 7,
        "tag": "矩估计与最大似然估计",
        "stem": "设总体 $X$ 服从参数为 $\\lambda>0$ 的指数分布，其概率密度为\n$$f(x;\\lambda)=\\begin{cases} \\lambda e^{-\\lambda x}, & x>0,\\\\ 0, & x\\le 0, \\end{cases}$$\n设 $X_1,X_2,\\dots,X_n$ 是来自总体 $X$ 的简单随机样本，求参数 $\\lambda$ 的矩估计量与最大似然估计量。",
        "answer": "解：（1）**求矩估计量**：\n总体数学期望为 $E(X)=\\int_0^{+\\infty} x\\lambda e^{-\\lambda x}\\,\\mathrm{d}x=\\dfrac{1}{\\lambda}$。\n令总体一阶矩等于样本一阶矩，即 $\\dfrac{1}{\\lambda}=\\bar{X}$，解得 $\\lambda$ 的矩估计量为\n$$\\hat{\\lambda}_{\\mathrm{M}}=\\frac{1}{\\bar{X}}=\\frac{n}{\\sum_{i=1}^n X_i}.$$\n（2）**求最大似然估计量**：\n当观测值 $x_i>0\\,(i=1,2,\\dots,n)$ 时，似然函数为\n$$L(\\lambda)=\\prod_{i=1}^n \\lambda e^{-\\lambda x_i}=\\lambda^n \\exp\\left(-\\lambda\\sum_{i=1}^n x_i\\right).$$\n取对数得对数似然函数\n$$\\ln L(\\lambda)=n\\ln\\lambda-\\lambda\\sum_{i=1}^n x_i.$$\n对 $\\lambda$ 求导并令导数为 $0$：\n$$\\frac{\\mathrm{d}\\ln L(\\lambda)}{\\mathrm{d}\\lambda}=\\frac{n}{\\lambda}-\\sum_{i=1}^n x_i=0\\implies \\lambda=\\frac{n}{\\sum_{i=1}^n x_i}=\\frac{1}{\\bar{x}}.$$\n又因为 $\\dfrac{\\mathrm{d}^2\\ln L(\\lambda)}{\\mathrm{d}\\lambda^2}=-\\dfrac{n}{\\lambda^2}<0$，该驻点为唯一最大值点，故 $\\lambda$ 的最大似然估计量为\n$$\\hat{\\lambda}_{\\mathrm{L}}=\\frac{1}{\\bar{X}}=\\frac{n}{\\sum_{i=1}^n X_i}.$$",
        "explanation": "注意指数分布参数化的两种常见写法：本题为速率参数 $\\lambda$（$E(X)=1/\\lambda$）；若教材写作尺度参数 $\\theta$（$f(x;\\theta)=\\frac{1}{\\theta}e^{-x/\\theta}$），则矩估计量与最大似然估计量均为 $\\hat{\\theta}=\\bar{X}$。求解后务必写出驻点为最大值点（如二阶导小于 $0$）。"
      }
    ],
    "apps": [
      {
        "no": 37,
        "origUid": "C1-A03",
        "chapter": 1,
        "tag": "全概率与贝叶斯",
        "stem": "有两箱同种类的零件，第一箱装 $50$ 只，其中 $10$ 只一等品；第二箱装 $30$ 只，其中 $18$ 只一等品。今从两箱中任挑出一箱，然后从该箱中取零件两次，每次任取一只，作不放回抽样。求：\n(1) 第一次取到的零件是一等品的概率；\n(2) 在第一次取到的零件是一等品的条件下，第二次取到的也是一等品的概率。",
        "answer": "设 $B_i=$“选中第 $i$ 箱”（$i=1,2$），$A_j=$“第 $j$ 次取到一等品”（$j=1,2$）。则 $P(B_1)=P(B_2)=\\frac{1}{2}$。\n(1) 由全概率公式：\n$$P(A_1)=P(B_1)P(A_1|B_1)+P(B_2)P(A_1|B_2)=\\frac{1}{2}\\left(\\frac{10}{50}+\\frac{18}{30}\\right)=\\frac{1}{2}\\left(\\frac{1}{5}+\\frac{3}{5}\\right)=\\frac{2}{5}=0.4$$\n(2) 先由全概率公式求 $P(A_1 A_2)$：\n$$P(A_1 A_2)=P(B_1)P(A_1 A_2|B_1)+P(B_2)P(A_1 A_2|B_2)=\\frac{1}{2}\\left(\\frac{10}{50}\\cdot\\frac{9}{49}+\\frac{18}{30}\\cdot\\frac{17}{29}\\right)=\\frac{1}{2}\\left(\\frac{9}{245}+\\frac{51}{145}\\right)=\\frac{276}{1421}$$\n再由条件概率公式：\n$$P(A_2|A_1)=\\frac{P(A_1 A_2)}{P(A_1)}=\\frac{276/1421}{2/5}=\\frac{690}{1421}\\approx 0.4856$$",
        "explanation": "注意第 (2) 问**不能**直接当成同一箱取样，因为已知 $A_1$ 会更新“来自第二箱”的后验概率（$P(B_2|A_1)=\\frac{3}{4}$），再用 $P(B_1|A_1)\\cdot\\frac{9}{49}+P(B_2|A_1)\\cdot\\frac{17}{29}=\\frac{1}{4}\\cdot\\frac{9}{49}+\\frac{3}{4}\\cdot\\frac{17}{29}=\\frac{690}{1421}$ 计算更简明。"
      },
      {
        "no": 38,
        "origUid": "C2-A01",
        "chapter": 2,
        "tag": "二项分布",
        "stem": "一大楼装有 $5$ 台同类型的供水设备，设各台设备是否被使用相互独立。调查表明在任一时刻 $t$ 每台设备被使用的概率为 $0.1$，问在同一时刻：\n(1) 恰有 $2$ 台设备被使用的概率是多少？\n(2) 至少有 $3$ 台设备被使用的概率是多少？\n(3) 至多有 $3$ 台设备被使用的概率是多少？",
        "answer": "设同一时刻 $t$ 被使用的设备数为 $X$，则 $X \\sim B(5, 0.1)$，即 $P\\{X=k\\} = C_5^k (0.1)^k (0.9)^{5-k}$（$k=0,1,\\dots,5$）。\n\n(1) 恰有 $2$ 台设备被使用：\n$$P\\{X = 2\\} = C_5^2 (0.1)^2 (0.9)^3 = 10 \\times 0.01 \\times 0.729 = 0.0729$$\n\n(2) 至少有 $3$ 台设备被使用：\n$$\\begin{aligned} P\\{X \\ge 3\\} &= P\\{X=3\\} + P\\{X=4\\} + P\\{X=5\\} \\\\ &= C_5^3 (0.1)^3 (0.9)^2 + C_5^4 (0.1)^4 (0.9) + C_5^5 (0.1)^5 \\\\ &= 0.0081 + 0.00045 + 0.00001 = 0.00856 \\end{aligned}$$\n\n(3) 至多有 $3$ 台设备被使用：\n$$P\\{X \\le 3\\} = 1 - P\\{X=4\\} - P\\{X=5\\} = 1 - 0.00045 - 0.00001 = 0.99954$$",
        "explanation": "独立重复观察 $5$ 台设备是否使用属于二项分布 $B(5, 0.1)$；第 (3) 问利用对立事件 $1 - P\\{X \\ge 4\\}$ 最简便。"
      },
      {
        "no": 39,
        "origUid": "C4-A02",
        "chapter": 4,
        "tag": "正态分布应用",
        "stem": "五家商店联营，它们每两周售出的某种农产品的数量（以 $\\text{kg}$ 计）分别为 $X_1,X_2,X_3,X_4,X_5$。已知 $X_1\\sim N(200,225),\\, X_2\\sim N(240,240),\\, X_3\\sim N(180,225),\\, X_4\\sim N(260,265),\\, X_5\\sim N(320,270)$，且相互独立。\n(1) 求五家商店两周的总销售量的均值和方差；\n(2) 商店每隔两周进货一次，为了使新的供货到达前商店不会脱销的概率大于 $0.99$，问商店的仓库应至少储存多少千克该产品？",
        "answer": "解：(1) 设五家商店两周总销售量为 $X=\\sum_{i=1}^5 X_i$。因各变量相互独立且均服从正态分布，故 $X$ 也服从正态分布：\n$$E(X)=200+240+180+260+320=1200\\text{ (kg)},$$\n$$D(X)=225+240+225+265+270=1225=35^2\\text{ (kg}^2\\text{)}.$$\n即 $X\\sim N(1200,35^2)$。\n\n(2) 设仓库至少储存 $M\\text{ kg}$，要求：\n$$P\\{X\\le M\\}=\\Phi\\left(\\frac{M-1200}{35}\\right)>0.99.$$\n查标准正态分布表得 $z_{0.01}\\approx 2.3263$（常取 $2.33$，此时 $\\Phi(2.33)\\approx 0.9901>0.99$），故：\n$$\\frac{M-1200}{35}\\ge 2.33\\implies M\\ge 1200+35\\times 2.33=1281.55\\text{ (kg)}.$$\n（若用精确分位点 $2.3263$，得 $M>1281.42\\text{ kg}$；按整数千克取整，至少储存 $1282\\text{ kg}$。）",
        "explanation": "独立正态变量之和仍为正态，$1225=35^2$ 恰好开方为整数；查表确定 $0.99$ 分位点 $2.33$（精确 $2.3263$）反解储存量。"
      },
      {
        "no": 40,
        "origUid": "C7-A02",
        "chapter": 7,
        "tag": "单正态总体均值置信区间",
        "stem": "某型号电池的寿命近似服从正态分布 $N(\\mu,\\sigma^2)$，其中 $\\mu,\\sigma^2$ 均未知。现随机抽取 $n=16$ 节电池进行测试，测得样本均值 $\\bar{x}=502.4\\,\\mathrm{h}$，样本标准差 $s=8.0\\,\\mathrm{h}$。求该型号电池平均寿命 $\\mu$ 的置信度为 $95\\%$ 的置信区间（已知 $t_{0.025}(15)=2.1315$）。",
        "answer": "解：总体方差 $\\sigma^2$ 未知，置信度 $1-\\alpha=0.95\\implies \\alpha=0.05$，自由度 $n-1=15$，应选用 $t$ 枢轴量\n$$T=\\frac{\\bar{X}-\\mu}{S/\\sqrt{n}}\\sim t(n-1).$$\n$\\mu$ 的置信度为 $95\\%$ 的置信区间为\n$$\\left(\\bar{x}-t_{0.025}(15)\\frac{s}{\\sqrt{n}},\\; \\bar{x}+t_{0.025}(15)\\frac{s}{\\sqrt{n}}\\right).$$\n代入 $n=16,\\ \\bar{x}=502.4,\\ s=8.0,\\ t_{0.025}(15)=2.1315$：\n$$t_{0.025}(15)\\frac{s}{\\sqrt{n}}=2.1315\\times\\frac{8.0}{\\sqrt{16}}=2.1315\\times 2=4.263.$$\n故平均寿命 $\\mu$ 的 $95\\%$ 置信区间为\n$$(498.137,\\; 506.663)\\,\\mathrm{h}\\approx (498.14,\\; 506.66)\\,\\mathrm{h}.$$",
        "explanation": "方差未知求正态均值置信区间是大纲第 V 部分最常考题型之一，易错点：自由度是 $n-1$（本题为 $15$）而非 $n$；分位数是双侧 $\\alpha/2=0.025$。"
      }
    ]
  },
  {
    "id": "paper-b",
    "title": "期末模拟卷 B",
    "subtitle": "综合变式 · 严格对标大纲 27110250-4",
    "focus": "与模拟卷 A 80 题严格零重复、零超纲，侧重函数分布、二维连续边缘与独立性、三大抽样分布、幂函数估计及正态总体均值与方差双置信区间。",
    "totalScore": 100,
    "totalQuestions": 40,
    "fills": [
      {
        "no": 1,
        "origUid": "C1-F05",
        "chapter": 1,
        "tag": "古典概型",
        "stem": "从 $5$ 名男生和 $3$ 名女生中任选 $2$ 人，至少选到 $1$ 名女生的概率为______。",
        "blanks": [
          [
            "\\frac{9}{14}",
            "9/14"
          ]
        ],
        "displayAnswer": "$\\frac{9}{14}$",
        "explanation": "利用对立事件（全是男生）：$P=1-\\frac{C_5^2}{C_8^2}=1-\\frac{10}{28}=\\frac{9}{14}$。"
      },
      {
        "no": 2,
        "origUid": "C1-F11",
        "chapter": 1,
        "tag": "事件独立性",
        "stem": "设 $A、B、C$ 两两独立，且 $ABC=\\varnothing$，$P(A)=P(B)=P(C)<0.5$，$P(A\\cup B\\cup C)=\\frac{9}{16}$，则 $P(A)=$______。",
        "blanks": [
          [
            "\\frac{1}{4}",
            "1/4",
            "0.25"
          ]
        ],
        "displayAnswer": "$\\frac{1}{4}$",
        "explanation": "记 $p=P(A)$，由两两独立与 $ABC=\\varnothing$ 得 $P(A\\cup B\\cup C)=3p-3p^2=\\frac{9}{16}$，即 $16p^2-16p+3=(4p-1)(4p-3)=0$。又 $p<0.5$，故 $p=\\frac{1}{4}$。"
      },
      {
        "no": 3,
        "origUid": "C2-F01",
        "chapter": 2,
        "tag": "分布函数性质",
        "stem": "设随机变量 $X$ 满足 $P\\{X > x_1\\} = \\alpha$，$P\\{X \\le x_2\\} = \\beta$，其中 $x_1 < x_2$，则 $P\\{x_1 < X \\le x_2\\} =$ ______.",
        "blanks": [
          [
            "\\alpha+\\beta-1",
            "\\alpha + \\beta - 1",
            "α+β-1",
            "\\beta+\\alpha-1",
            "β+α-1"
          ]
        ],
        "displayAnswer": "$\\alpha + \\beta - 1$",
        "explanation": "由分布函数性质，$P\\{x_1 < X \\le x_2\\} = P\\{X \\le x_2\\} - P\\{X \\le x_1\\} = \\beta - (1 - \\alpha) = \\alpha + \\beta - 1$。（注：若条件改为 $P\\{X>x_1\\}=1-\\alpha, P\\{X\\le x_2\\}=1-\\beta$，则结果为 $1-\\alpha-\\beta$，二者同源。）"
      },
      {
        "no": 4,
        "origUid": "C2-F02",
        "chapter": 2,
        "tag": "泊松分布",
        "stem": "设随机变量 $X \\sim \\pi(2)$，则 $P\\left\\{\\frac{1}{2} \\le X \\le \\frac{5}{2}\\right\\} =$ ______.",
        "blanks": [
          [
            "4e^{-2}",
            "4e^(-2)",
            "\\frac{4}{e^2}",
            "4/e^2",
            "0.5413"
          ]
        ],
        "displayAnswer": "$4e^{-2}$",
        "explanation": "泊松分布只取非负整数，故 $P\\left\\{\\frac{1}{2} \\le X \\le \\frac{5}{2}\\right\\} = P\\{X=1\\} + P\\{X=2\\} = \\frac{2^1}{1!}e^{-2} + \\frac{2^2}{2!}e^{-2} = 2e^{-2} + 2e^{-2} = 4e^{-2}$。"
      },
      {
        "no": 5,
        "origUid": "C3-F01",
        "chapter": 3,
        "tag": "联合分布函数",
        "stem": "若 $(X,Y)$ 的联合分布函数为 $F(x,y)$，则 $P\\{a<X\\le b,\\,c<Y\\le d\\}=$ ______。",
        "blanks": [
          [
            "F(b,d)-F(a,d)-F(b,c)+F(a,c)",
            "F(b,d)-F(b,c)-F(a,d)+F(a,c)",
            "$F(b,d)-F(a,d)-F(b,c)+F(a,c)$"
          ]
        ],
        "displayAnswer": "$F(b,d)-F(a,d)-F(b,c)+F(a,c)$",
        "explanation": "由联合分布函数的矩形概率公式，对左下角 $(a,c)$ 被减了两次，因此需加回 $F(a,c)$。"
      },
      {
        "no": 6,
        "origUid": "C4-F09",
        "chapter": 4,
        "tag": "相关系数与期望方差",
        "stem": "设随机变量 $X$ 和 $Y$ 的相关系数为 $0.5$，$E(X)=E(Y)=0,\\, E(X^2)=E(Y^2)=2$，则 $E[(X+Y)^2]=$ ______。",
        "blanks": [
          [
            "6"
          ]
        ],
        "displayAnswer": "$6$",
        "explanation": "因 $E(X)=E(Y)=0$，故 $D(X)=E(X^2)=2,\\, D(Y)=E(Y^2)=2$，$E(XY)=\\operatorname{Cov}(X,Y)=\\rho_{XY}\\sqrt{D(X)D(Y)}=0.5\\times 2=1$，所以 $E[(X+Y)^2]=E(X^2)+2E(XY)+E(Y^2)=2+2+2=6$。"
      },
      {
        "no": 7,
        "origUid": "C6-F02",
        "chapter": 6,
        "tag": "F分布构造",
        "stem": "设 $X_1, X_2, \\dots, X_n\\ (n>5)$ 是来自总体 $X \\sim N(0,1)$ 的样本，则 $Y = \\dfrac{\\frac{n-5}{5}\\sum\\limits_{i=1}^{5} X_i^2}{\\sum\\limits_{i=6}^{n} X_i^2} \\sim$ ______（需标出参数）。",
        "blanks": [
          [
            "F(5,n-5)",
            "F(5, n-5)"
          ]
        ],
        "displayAnswer": "$F(5, n-5)$",
        "explanation": "将 $Y$ 改写为 $\\dfrac{\\frac{1}{5}\\sum_{i=1}^5 X_i^2}{\\frac{1}{n-5}\\sum_{i=6}^n X_i^2}$。分子、分母所用样本互不重叠故相互独立，且 $\\sum_{i=1}^5 X_i^2 \\sim \\chi^2(5)$、$\\sum_{i=6}^n X_i^2 \\sim \\chi^2(n-5)$，所以 $Y \\sim F(5, n-5)$。"
      },
      {
        "no": 8,
        "origUid": "C7-F01",
        "chapter": 7,
        "tag": "无偏估计",
        "stem": "设 $X_1, X_2$ 是来自总体 $X$ 的样本，$\\hat{\\mu} = \\dfrac{1}{3}X_1 + \\lambda X_2$ 是 $E(X)=\\mu$ 的无偏估计，则 $\\lambda =$ ______。",
        "blanks": [
          [
            "\\frac{2}{3}",
            "2/3"
          ]
        ],
        "displayAnswer": "$\\frac{2}{3}$",
        "explanation": "由无偏性 $E(\\hat{\\mu}) = \\left(\\frac{1}{3}+\\lambda\\right)\\mu = \\mu$ 对任意 $\\mu$ 成立，得 $\\frac{1}{3}+\\lambda = 1$，故 $\\lambda = \\frac{2}{3}$。"
      }
    ],
    "singles": [
      {
        "no": 9,
        "origUid": "C1-S11",
        "chapter": 1,
        "tag": "古典概型",
        "stem": "从 $0\\sim 9$ 这 $10$ 个数字中任取 $3$ 个组成没有重复数字的三位数，这个三位数是偶数的概率为（ ）。",
        "options": [
          {
            "key": "A",
            "text": "$\\frac{41}{81}$"
          },
          {
            "key": "B",
            "text": "$\\frac{40}{81}$"
          },
          {
            "key": "C",
            "text": "$\\frac{4}{9}$"
          },
          {
            "key": "D",
            "text": "$\\frac{5}{9}$"
          }
        ],
        "answer": "A",
        "explanation": "无重复三位数总数 $9\\times 9\\times 8=648$。偶数分两类：末位为 $0$ 有 $9\\times 8=72$ 个；末位为 $2,4,6,8$ 有 $4\\times 8\\times 8=256$ 个，共 $328$ 个，故概率为 $\\frac{328}{648}=\\frac{41}{81}$。"
      },
      {
        "no": 10,
        "origUid": "C1-S18",
        "chapter": 1,
        "tag": "事件独立性",
        "stem": "若事件 $A$ 与 $B$ 满足 $P(A|B)=P(A|\\overline{B})$（设 $0<P(B)<1$），则（ ）。",
        "options": [
          {
            "key": "A",
            "text": "$A$ 与 $B$ 互斥"
          },
          {
            "key": "B",
            "text": "$A$ 与 $B$ 对立"
          },
          {
            "key": "C",
            "text": "$A$ 与 $B$ 独立"
          },
          {
            "key": "D",
            "text": "$P(A)=P(B)$"
          }
        ],
        "answer": "C",
        "explanation": "由全概率公式 $P(A)=P(B)P(A|B)+P(\\overline{B})P(A|\\overline{B})=P(A|B)$，故 $P(AB)=P(A)P(B)$，即 $A$ 与 $B$ 相互独立。"
      },
      {
        "no": 11,
        "origUid": "C2-S03",
        "chapter": 2,
        "tag": "分布律归一性",
        "stem": "设随机变量 $X$ 的分布律为 $P\\{X=k\\} = \\frac{a}{2^k}$，$k = 0, 1, 2, \\dots$，则 $a =$（ ）。",
        "options": [
          {
            "key": "A",
            "text": "$1/4$"
          },
          {
            "key": "B",
            "text": "$1/2$"
          },
          {
            "key": "C",
            "text": "$1$"
          },
          {
            "key": "D",
            "text": "$2$"
          }
        ],
        "answer": "B",
        "explanation": "注意下标从 $k=0$ 开始，由归一性 $\\sum_{k=0}^{\\infty} \\frac{a}{2^k} = a \\cdot \\frac{1}{1 - \\frac{1}{2}} = 2a = 1$，故 $a = \\frac{1}{2}$。"
      },
      {
        "no": 12,
        "origUid": "C2-S11",
        "chapter": 2,
        "tag": "正态分布标准化",
        "stem": "设 $X \\sim N(\\mu, \\sigma^2)$（$\\sigma > 0$），则 $P\\{|X - \\mu| < 1\\} =$（ ）。",
        "options": [
          {
            "key": "A",
            "text": "$\\Phi\\left(\\frac{1}{\\sigma}\\right)$"
          },
          {
            "key": "B",
            "text": "$\\Phi\\left(-\\frac{1}{\\sigma}\\right)$"
          },
          {
            "key": "C",
            "text": "$\\Phi\\left(\\frac{1}{\\sigma}\\right) - \\Phi\\left(-\\frac{1}{\\sigma}\\right)$"
          },
          {
            "key": "D",
            "text": "以上均不正确"
          }
        ],
        "answer": "C",
        "explanation": "标准化得 $Z = \\frac{X-\\mu}{\\sigma} \\sim N(0,1)$，故 $P\\{|X-\\mu| < 1\\} = P\\left\\{-\\frac{1}{\\sigma} < Z < \\frac{1}{\\sigma}\\right\\} = \\Phi\\left(\\frac{1}{\\sigma}\\right) - \\Phi\\left(-\\frac{1}{\\sigma}\\right)$。"
      },
      {
        "no": 13,
        "origUid": "C3-S05",
        "chapter": 3,
        "tag": "随机变量函数的分布",
        "stem": "设随机变量 $X$ 和 $Y$ 相互独立，且都服从参数为 $\\lambda$ 的指数分布，则 $P\\{X>Y\\}=$（ ）。",
        "options": [
          {
            "key": "A",
            "text": "$\\frac{1}{2}$"
          },
          {
            "key": "B",
            "text": "$\\frac{1}{3}$"
          },
          {
            "key": "C",
            "text": "$\\frac{1}{4}$"
          },
          {
            "key": "D",
            "text": "$\\frac{1}{5}$"
          }
        ],
        "answer": "A",
        "explanation": "$X,Y$ 独立同分布且连续，故 $P\\{X=Y\\}=0$，且由对称性 $P\\{X>Y\\}=P\\{X<Y\\}=\\frac{1}{2}$。"
      },
      {
        "no": 14,
        "origUid": "C3-S13",
        "chapter": 3,
        "tag": "随机变量函数的分布",
        "stem": "设 $X\\sim U(0,1)$，$Y\\sim U(0,1)$ 且相互独立，则 $P\\{X+Y\\le 1.5\\}=$（ ）。",
        "options": [
          {
            "key": "A",
            "text": "$0.75$"
          },
          {
            "key": "B",
            "text": "$0.875$"
          },
          {
            "key": "C",
            "text": "$0.5$"
          },
          {
            "key": "D",
            "text": "$1$"
          }
        ],
        "answer": "B",
        "explanation": "对立事件 $\\{X+Y>1.5\\}$ 在单位正方形 $[0,1]^2$ 内是两直角边均为 $0.5$ 的等腰直角三角形，面积为 $\\frac{1}{2}\\times 0.5\\times 0.5=0.125$，故 $P\\{X+Y\\le 1.5\\}=1-0.125=0.875$。"
      },
      {
        "no": 15,
        "origUid": "C4-S08",
        "chapter": 4,
        "tag": "常见分布数字特征",
        "stem": "当随机变量 $X$ 服从（ ）分布时，有 $D(X)=[E(X)]^2$。",
        "options": [
          {
            "key": "A",
            "text": "均匀"
          },
          {
            "key": "B",
            "text": "指数"
          },
          {
            "key": "C",
            "text": "泊松"
          },
          {
            "key": "D",
            "text": "两点"
          }
        ],
        "answer": "B",
        "explanation": "指数分布满足 $E(X)=\\theta,\\, D(X)=\\theta^2$（或 $\\frac{1}{\\lambda}$ 与 $\\frac{1}{\\lambda^2}$），总有 $D(X)=[E(X)]^2$。"
      },
      {
        "no": 16,
        "origUid": "C4-S12",
        "chapter": 4,
        "tag": "相关系数计算",
        "stem": "设二维随机变量 $(X,Y)$ 的协方差 $\\operatorname{Cov}(X,Y)=2,\\, D(X)=4,\\, D(Y)=9$，则相关系数 $\\rho_{XY}$ 为（ ）。",
        "options": [
          {
            "key": "A",
            "text": "$\\frac{1}{3}$"
          },
          {
            "key": "B",
            "text": "$\\frac{1}{6}$"
          },
          {
            "key": "C",
            "text": "$\\frac{2}{3}$"
          },
          {
            "key": "D",
            "text": "$\\frac{2}{9}$"
          }
        ],
        "answer": "A",
        "explanation": "$\\rho_{XY}=\\frac{\\operatorname{Cov}(X,Y)}{\\sqrt{D(X)D(Y)}}=\\frac{2}{\\sqrt{4\\times 9}}=\\frac{2}{6}=\\frac{1}{3}$。"
      },
      {
        "no": 17,
        "origUid": "C5-S01",
        "chapter": 5,
        "tag": "中心极限定理",
        "stem": "随机变量 $X_1, X_2, \\dots, X_n, \\dots$ 是独立同分布的随机变量序列，且 $X_i$ 服从 $0\\text{--}1$ 分布（$P\\{X_i=0\\}=P\\{X_i=1\\}=\\frac{1}{2}$，即 $p=\\frac{1}{2}$；一般地 $0<p<1$），$i=1,2,\\dots$，令 $Y_n = \\sum_{i=1}^{n} X_i$，则 $\\lim\\limits_{n\\to\\infty} P\\!\\left\\{\\dfrac{Y_n - np}{\\sqrt{np(1-p)}} \\le 1\\right\\} =$（　　）。",
        "options": [
          {
            "key": "A",
            "text": "$0$"
          },
          {
            "key": "B",
            "text": "$\\Phi(1)$"
          },
          {
            "key": "C",
            "text": "$1 - \\Phi(1)$"
          },
          {
            "key": "D",
            "text": "$1$"
          }
        ],
        "answer": "B",
        "explanation": "注：原卷右侧表格给出 $p=\\frac{1}{2}$，左侧文字又写 $0<p<1$，略有排版不统一；实际上无论 $p=\\frac{1}{2}$ 还是任意 $p\\in(0,1)$，由棣莫弗—拉普拉斯中心极限定理（或列维—林德伯格定理），$Y_n \\sim B(n,p)$，标准化变量 $\\frac{Y_n-np}{\\sqrt{np(1-p)}}$ 依分布收敛于 $N(0,1)$，故极限为 $\\Phi(1)$。"
      },
      {
        "no": 18,
        "origUid": "C6-S03",
        "chapter": 6,
        "tag": "t分布与F分布关系",
        "stem": "设随机变量 $X \\sim t(n)$，其中 $n>1$，令 $Y = X^2$，则（　　）。",
        "options": [
          {
            "key": "A",
            "text": "$Y \\sim \\chi^2(n)$"
          },
          {
            "key": "B",
            "text": "$Y \\sim \\chi^2(n-1)$"
          },
          {
            "key": "C",
            "text": "$Y \\sim F(n, 1)$"
          },
          {
            "key": "D",
            "text": "$Y \\sim F(1, n)$"
          }
        ],
        "answer": "D",
        "explanation": "注：原卷选项 A、B 把 $\\chi^2$ 误印作 $X^2$，现已修正。由定义 $X = \\frac{Z}{\\sqrt{V/n}}$（$Z\\sim N(0,1),\\ V\\sim\\chi^2(n)$ 独立），故 $Y = X^2 = \\frac{Z^2/1}{V/n} \\sim F(1,n)$。"
      },
      {
        "no": 19,
        "origUid": "C7-S07",
        "chapter": 7,
        "tag": "置信区间计算",
        "stem": "从正态总体抽取样本，$n=25,\\ \\bar{x}=50,\\ s=10$，则均值 $\\mu$ 的 $95\\%$ 置信区间为（已知 $t_{0.025}(24)=2.064$）（　　）。",
        "options": [
          {
            "key": "A",
            "text": "$(45.87,\\, 54.13)$"
          },
          {
            "key": "B",
            "text": "$(47.50,\\, 52.50)$"
          },
          {
            "key": "C",
            "text": "$(45.00,\\, 55.00)$"
          },
          {
            "key": "D",
            "text": "$(48.27,\\, 51.73)$"
          }
        ],
        "answer": "A",
        "explanation": "注：原卷选项 A 误印为 $(46.34,53.66)$，四个原选项均与题设数据不符，已将选项 A 修正为正确计算值。计算过程：$\\bar{x} \\pm t_{0.025}(24)\\frac{s}{\\sqrt{n}} = 50 \\pm 2.064 \\times \\frac{10}{\\sqrt{25}} = 50 \\pm 4.128 \\approx (45.87, 54.13)$。"
      },
      {
        "no": 20,
        "origUid": "C7-S08",
        "chapter": 7,
        "tag": "置信区间计算",
        "stem": "从正态总体抽取样本，$n=9,\\ s^2=36$，则方差 $\\sigma^2$ 的 $95\\%$ 置信区间为（已知 $\\chi^2_{0.025}(8)\\approx 17.535,\\ \\chi^2_{0.975}(8)=2.180$）（　　）。",
        "options": [
          {
            "key": "A",
            "text": "$(16.42,\\, 132.11)$"
          },
          {
            "key": "B",
            "text": "$(20.00,\\, 100.00)$"
          },
          {
            "key": "C",
            "text": "$(18.24,\\, 120.50)$"
          },
          {
            "key": "D",
            "text": "$(22.50,\\, 90.00)$"
          }
        ],
        "answer": "A",
        "explanation": "使用 $\\chi^2$ 枢轴量：$(n-1)s^2 = 8 \\times 36 = 288$，置信区间为 $\\left(\\frac{288}{17.535},\\, \\frac{288}{2.180}\\right) \\approx (16.4243,\\, 132.1101) \\approx (16.42,\\, 132.11)$。"
      }
    ],
    "judges": [
      {
        "no": 21,
        "origUid": "C1-J08",
        "chapter": 1,
        "tag": "概率性质与加法公式",
        "stem": "若 $A、B$ 为任意两个事件，则 $P(A-B)=P(A)-P(B)$。",
        "answer": false,
        "explanation": "正确公式为 $P(A-B)=P(A)-P(AB)$，仅当 $B\\subset A$ 时才等于 $P(A)-P(B)$。"
      },
      {
        "no": 22,
        "origUid": "C1-J14",
        "chapter": 1,
        "tag": "事件独立性",
        "stem": "若事件 $A$ 与自身独立，则 $P(A)=0$ 或 $P(A)=1$。",
        "answer": true,
        "explanation": "由独立性得 $P(A)=P(AA)=P(A)^2$，解得 $P(A)=0$ 或 $P(A)=1$。"
      },
      {
        "no": 23,
        "origUid": "C2-J01",
        "chapter": 2,
        "tag": "分布函数性质",
        "stem": "随机变量的分布函数 $F(x)$ 是一个单调递减的函数。",
        "answer": false,
        "explanation": "错误。分布函数 $F(x) = P\\{X \\le x\\}$ 是单调不减函数，即当 $x_1 < x_2$ 时有 $F(x_1) \\le F(x_2)$。"
      },
      {
        "no": 24,
        "origUid": "C2-J11",
        "chapter": 2,
        "tag": "正态分布对称性",
        "stem": "若 $X \\sim N(\\mu, \\sigma^2)$，则 $P\\{X < \\mu\\} \\ne P\\{X \\ge \\mu\\}$。",
        "answer": false,
        "explanation": "错误。由正态分布关于 $x=\\mu$ 的对称性及连续性，有 $P\\{X < \\mu\\} = P\\{X \\ge \\mu\\} = 0.5$。"
      },
      {
        "no": 25,
        "origUid": "C3-J06",
        "chapter": 3,
        "tag": "联合分布函数",
        "stem": "设 $(X,Y)$ 的联合分布函数为 $F(x,y)$，则 $F(-\\infty,+\\infty)=1$。",
        "answer": false,
        "explanation": "应为 $F(-\\infty,+\\infty)=0$；满足 $F(+\\infty,+\\infty)=1$。"
      },
      {
        "no": 26,
        "origUid": "C3-J12",
        "chapter": 3,
        "tag": "二维均匀分布",
        "stem": "二维均匀分布的边缘分布一定是均匀分布。",
        "answer": false,
        "explanation": "反例：圆盘或三角形区域上的均匀分布，其边缘密度分别呈现半圆弧形或线性三角形，都不是均匀分布。"
      },
      {
        "no": 27,
        "origUid": "C4-J02",
        "chapter": 4,
        "tag": "方差的性质",
        "stem": "$\\operatorname{Var}(C)=C$，其中 $C$ 是常数。",
        "answer": false,
        "explanation": "错误。常数的方差恒为 $0$，即 $\\operatorname{Var}(C)=0$。"
      },
      {
        "no": 28,
        "origUid": "C4-J11",
        "chapter": 4,
        "tag": "不相关与独立性",
        "stem": "若 $Y=X^2$，且 $X$ 服从标准正态分布 $N(0,1)$，则 $\\operatorname{Cov}(X,Y)=0$。",
        "answer": true,
        "explanation": "正确。由标准正态分布的对称性知 $E(X)=0,\\, E(X^3)=0$，故 $\\operatorname{Cov}(X,Y)=E(X^3)-E(X)E(X^2)=0$。"
      },
      {
        "no": 29,
        "origUid": "C5-J01",
        "chapter": 5,
        "tag": "辛钦大数定律",
        "stem": "设 $X_1, X_2, \\dots, X_n, \\dots$ 独立同分布，且 $X_i$ 服从指数分布 $E(3)$，则当 $n \\to \\infty$ 时，$Y_n = \\dfrac{1}{n}\\sum_{i=1}^{n} X_i$ 依概率收敛于 $3$。",
        "answer": false,
        "explanation": "按国内主流教材（如浙大版）记号，指数分布 $E(\\lambda)$ 的概率密度为 $f(x)=\\lambda e^{-\\lambda x}\\ (x>0)$，其数学期望为 $E(X_i)=\\frac{1}{\\lambda}$。故 $X_i \\sim E(3)$ 时 $E(X_i)=\\frac{1}{3}$，由辛钦大数定律 $Y_n \\xrightarrow{P} \\frac{1}{3}$，而非 $3$。（注：若个别教材以均值作参数，则结论不同，解题时须核对记号约定。）"
      },
      {
        "no": 30,
        "origUid": "C6-J01",
        "chapter": 6,
        "tag": "卡方分布",
        "stem": "设 $X \\sim N(0,1)$，$Y \\sim N(0,1)$，则 $X^2+Y^2$ 服从自由度为 $2$ 的卡方分布。",
        "answer": false,
        "explanation": "缺少“$X$ 与 $Y$ 相互独立”的前提条件。例如若 $Y=X$，则 $X^2+Y^2=2X^2$ 并不服从 $\\chi^2(2)$。"
      },
      {
        "no": 31,
        "origUid": "C6-J03",
        "chapter": 6,
        "tag": "卡方分布可加性",
        "stem": "设 $X \\sim \\chi^2(m)$，$Y \\sim \\chi^2(n)$，则 $X+Y \\sim \\chi^2(m+n)$。",
        "answer": false,
        "explanation": "卡方分布的可加性要求 $X$ 与 $Y$ 相互独立，题干未给出独立性条件。"
      },
      {
        "no": 32,
        "origUid": "C7-J01",
        "chapter": 7,
        "tag": "估计量有效性",
        "stem": "对于同一参数，有两个无偏估计量，方差较小的估计量更有效。",
        "answer": true,
        "explanation": "估计量有效性的定义：无偏估计量中方差越小，估计值越集中于真值附近，故更有效。"
      }
    ],
    "calcs": [
      {
        "no": 33,
        "origUid": "C2-C05",
        "chapter": 2,
        "tag": "连续型随机变量函数分布",
        "stem": "设随机变量 $X$ 的概率密度为 $$f(x) = \\begin{cases} e^{-x}, & x > 0, \\\\ 0, & \\text{其他}, \\end{cases}$$ 求 $Y = X^2$ 的概率密度 $f_Y(y)$。",
        "answer": "使用分布函数法求 $F_Y(y) = P\\{Y \\le y\\} = P\\{X^2 \\le y\\}$：\n\n- 当 $y \\le 0$ 时，因 $X^2 \\ge 0$ 且 $P\\{X=0\\}=0$，故 $F_Y(y) = 0$；\n- 当 $y > 0$ 时：\n$$F_Y(y) = P\\left\\{-\\sqrt{y} \\le X \\le \\sqrt{y}\\right\\} = \\int_0^{\\sqrt{y}} e^{-x}\\,\\mathrm{d}x = 1 - e^{-\\sqrt{y}}$$\n\n对 $F_Y(y)$ 求导，得 $Y = X^2$ 的概率密度为：\n$$f_Y(y) = \\begin{cases} \\frac{1}{2\\sqrt{y}} e^{-\\sqrt{y}}, & y > 0, \\\\ 0, & y \\le 0. \\end{cases}$$",
        "explanation": "因为 $X$ 只取正值（$x>0$ 时密度非零），在 $(0,+\\infty)$ 上 $y=x^2$ 严格单调递增，反函数为 $x=\\sqrt{y}$，求导得 $\\frac{\\mathrm{d}}{\\mathrm{d}y}\\left(1 - e^{-\\sqrt{y}}\\right) = \\frac{1}{2\\sqrt{y}}e^{-\\sqrt{y}}$。换元 $u=\\sqrt{y}$ 可验算 $\\int_0^{+\\infty} f_Y(y)\\,\\mathrm{d}y = \\int_0^{+\\infty} e^{-u}\\,\\mathrm{d}u = 1$。"
      },
      {
        "no": 34,
        "origUid": "C3-C04",
        "chapter": 3,
        "tag": "边缘分布",
        "stem": "设随机变量 $(X,Y)$ 的概率密度为 $f(x,y)=\\begin{cases}be^{-(x+y)}, & 0<x<1,\\,0<y<+\\infty,\\\\0, & \\text{其他}.\\end{cases}$\n求：（1）常数 $b$；（2）边缘概率密度 $f_X(x)$ 和 $f_Y(y)$。",
        "answer": "解：（1）由归一性：\n$$1=\\int_0^1\\mathrm{d}x\\int_0^{+\\infty}be^{-(x+y)}\\,\\mathrm{d}y = b\\int_0^1 e^{-x}\\,\\mathrm{d}x\\int_0^{+\\infty}e^{-y}\\,\\mathrm{d}y = b(1-e^{-1})\\cdot 1,$$\n故 $b=\\frac{1}{1-e^{-1}}$。\n\n（2）求边缘概率密度：\n当 $0<x<1$ 时，$f_X(x)=\\int_0^{+\\infty}be^{-(x+y)}\\,\\mathrm{d}y=\\frac{e^{-x}}{1-e^{-1}}$；其他为 $0$，即\n$$f_X(x)=\\begin{cases}\\frac{e^{-x}}{1-e^{-1}}, & 0<x<1,\\\\0, & \\text{其他}.\\end{cases}$$\n当 $y>0$ 时，$f_Y(y)=\\int_0^1 be^{-(x+y)}\\,\\mathrm{d}x=b(1-e^{-1})e^{-y}=e^{-y}$；其他为 $0$，即\n$$f_Y(y)=\\begin{cases}e^{-y}, & y>0,\\\\0, & y\\le 0.\\end{cases}$$",
        "explanation": "支集为半无穷矩形且被积函数可分离为 $e^{-x}e^{-y}$，二重积分可直接拆成两个一元积分的乘积，极大简化计算。"
      },
      {
        "no": 35,
        "origUid": "C4-C03",
        "chapter": 4,
        "tag": "二维离散型期望",
        "stem": "设随机变量 $(X,Y)$ 的分布律为 $$\\begin{array}{c|ccc} Y\\backslash X & 1 & 2 & 3 \\\\ \\hline -1 & 0.2 & 0.1 & 0.0 \\\\ 0 & 0.1 & 0.0 & 0.3 \\\\ 1 & 0.1 & 0.1 & 0.1 \\end{array}$$\n(1) 求 $E(X),\\, E(Y)$；\n(2) 设 $Z=Y/X$，求 $E(Z)$；\n(3) 设 $Z=(X-Y)^2$，求 $E(Z)$。",
        "answer": "解：(1) 先求边缘分布律：\n$P(X=1)=0.4,\\, P(X=2)=0.2,\\, P(X=3)=0.4$；\n$P(Y=-1)=0.3,\\, P(Y=0)=0.4,\\, P(Y=1)=0.3$。\n故：\n$$E(X)=1\\times 0.4+2\\times 0.2+3\\times 0.4=2,$$\n$$E(Y)=(-1)\\times 0.3+0\\times 0.4+1\\times 0.3=0.$$\n(2) 当 $Z=Y/X$ 时，由二维随机变量函数期望公式：\n$$\\begin{aligned} E(Z)&=\\sum_{i,j}\\frac{y_j}{x_i}p_{ij} \\\\ &=\\frac{-1}{1}(0.2)+\\frac{-1}{2}(0.1)+0+\\frac{1}{1}(0.1)+\\frac{1}{2}(0.1)+\\frac{1}{3}(0.1) \\\\ &=-0.2-0.05+0.1+0.05+\\frac{1}{30}=-\\frac{1}{10}+\\frac{1}{30}=-\\frac{1}{15}. \\end{aligned}$$\n(3) 当 $Z=(X-Y)^2$ 时：\n$$\\begin{aligned} E(Z)&=\\sum_{i,j}(x_i-y_j)^2 p_{ij} \\\\ &=(1-(-1))^2(0.2)+(2-(-1))^2(0.1)+(1-0)^2(0.1)+(3-0)^2(0.3) \\\\ &\\quad+(1-1)^2(0.1)+(2-1)^2(0.1)+(3-1)^2(0.1) \\\\ &=0.8+0.9+0.1+2.7+0+0.1+0.4=5. \\end{aligned}$$",
        "explanation": "直接利用二维函数期望公式 $E[g(X,Y)]=\\sum_{i,j} g(x_i,y_j)p_{ij}$，无需合并分布律即可高效准确求解（也可合并检验：$Z=Y/X$ 取值 $-1,-\\frac{1}{2},0,\\frac{1}{3},\\frac{1}{2},1$）。"
      },
      {
        "no": 36,
        "origUid": "C7-C02",
        "chapter": 7,
        "tag": "矩估计与最大似然估计",
        "stem": "设总体 $X$ 的概率密度为\n$$f(x;\\theta)=\\begin{cases} \\theta x^{\\theta-1}, & 0<x<1,\\\\ 0, & \\text{其他}, \\end{cases}$$\n其中未知参数 $\\theta>0$。设 $X_1,X_2,\\dots,X_n$ 是来自总体 $X$ 的简单随机样本，求 $\\theta$ 的矩估计量与最大似然估计量。",
        "answer": "解：（1）**求矩估计量**：\n计算总体数学期望：\n$$E(X)=\\int_0^1 x\\cdot\\theta x^{\\theta-1}\\,\\mathrm{d}x=\\theta\\int_0^1 x^{\\theta}\\,\\mathrm{d}x=\\frac{\\theta}{\\theta+1}.$$\n令 $\\dfrac{\\theta}{\\theta+1}=\\bar{X}$，解得 $\\theta=\\theta\\bar{X}+\\bar{X}$，故 $\\theta$ 的矩估计量为\n$$\\hat{\\theta}_{\\mathrm{M}}=\\frac{\\bar{X}}{1-\\bar{X}}.$$\n（2）**求最大似然估计量**：\n当观测值 $0<x_i<1\\,(i=1,2,\\dots,n)$ 时，似然函数为\n$$L(\\theta)=\\prod_{i=1}^n \\theta x_i^{\\theta-1}=\\theta^n \\left(\\prod_{i=1}^n x_i\\right)^{\\theta-1}.$$\n取对数得\n$$\\ln L(\\theta)=n\\ln\\theta+(\\theta-1)\\sum_{i=1}^n \\ln x_i.$$\n求导并令其为 $0$：\n$$\\frac{\\mathrm{d}\\ln L(\\theta)}{\\mathrm{d}\\theta}=\\frac{n}{\\theta}+\\sum_{i=1}^n \\ln x_i=0\\implies \\theta=-\\frac{n}{\\sum_{i=1}^n \\ln x_i}.$$\n因 $0<x_i<1$ 有 $\\ln x_i<0$，故解得 $\\theta>0$，且 $\\dfrac{\\mathrm{d}^2\\ln L(\\theta)}{\\mathrm{d}\\theta^2}=-\\dfrac{n}{\\theta^2}<0$，为唯一最大值点。因此 $\\theta$ 的最大似然估计量为\n$$\\hat{\\theta}_{\\mathrm{L}}=-\\frac{n}{\\sum_{i=1}^n \\ln X_i}.$$",
        "explanation": "本题是矩估计与最大似然估计结果**不同**的经典考题：牢记 $0<X_i<1$ 保证了 $\\ln X_i<0$，所以最大似然估计量前面的负号不可漏掉；同时答案需写成随机变量（大写 $X_i,\\bar{X}$）形式的估计量。"
      }
    ],
    "apps": [
      {
        "no": 37,
        "origUid": "C1-A05",
        "chapter": 1,
        "tag": "全概率与贝叶斯",
        "stem": "仓库中有十箱同样规格的产品，已知其中有五箱、三箱、二箱依次为甲、乙、丙厂生产的，且甲厂、乙厂、丙厂生产的这种产品的次品率依次为 $\\frac{1}{10}$、$\\frac{1}{15}$、$\\frac{1}{20}$。从这十箱产品中任取一件产品：\n(1) 求取得正品的概率；\n(2) 若已知取到的产品是正品，求该正品是由丙工厂生产的概率。",
        "answer": "设 $A_1,A_2,A_3$ 分别表示取到甲、乙、丙厂产品，$B$ 表示取到正品。\n已知 $P(A_1)=\\frac{5}{10}$，$P(A_2)=\\frac{3}{10}$，$P(A_3)=\\frac{2}{10}$；正品率分别为 $P(B|A_1)=\\frac{9}{10}$，$P(B|A_2)=\\frac{14}{15}$，$P(B|A_3)=\\frac{19}{20}$。\n(1) 由全概率公式：\n$$P(B)=\\frac{5}{10}\\cdot\\frac{9}{10}+\\frac{3}{10}\\cdot\\frac{14}{15}+\\frac{2}{10}\\cdot\\frac{19}{20}=0.45+0.28+0.19=0.92=\\frac{23}{25}$$\n(2) 由贝叶斯公式：\n$$P(A_3|B)=\\frac{P(A_3)P(B|A_3)}{P(B)}=\\frac{0.19}{0.92}=\\frac{19}{92}\\approx 0.2065$$",
        "explanation": "注意题干给的是“次品率”，而所求是“正品”，先用 $1-$ 次品率转为正品率再代入全概率/贝叶斯公式。"
      },
      {
        "no": 38,
        "origUid": "C2-A03",
        "chapter": 2,
        "tag": "二项分布",
        "stem": "设某一份试卷上有 $5$ 道判断题，求：\n(1) 某考生完全凭猜测而答对题数 $X$ 的分布律；\n(2) 该考生至少答对 $3$ 题的概率。",
        "answer": "(1) 每道判断题猜对的概率为 $\\frac{1}{2}$，各题相互独立，故 $X \\sim B\\left(5, \\frac{1}{2}\\right)$：\n$$P\\{X = k\\} = C_5^k \\left(\\frac{1}{2}\\right)^5 = \\frac{C_5^k}{32}, \\quad k = 0, 1, 2, 3, 4, 5$$\n分布律表格为：\n$$\\begin{array}{c|cccccc} X & 0 & 1 & 2 & 3 & 4 & 5 \\\\ \\hline P & \\frac{1}{32} & \\frac{5}{32} & \\frac{10}{32} & \\frac{10}{32} & \\frac{5}{32} & \\frac{1}{32} \\end{array}$$\n\n(2) 至少答对 $3$ 题的概率：\n$$P\\{X \\ge 3\\} = P\\{X=3\\} + P\\{X=4\\} + P\\{X=5\\} = \\frac{10 + 5 + 1}{32} = \\frac{16}{32} = \\frac{1}{2}$$",
        "explanation": "每道判断题对错等可能且相互独立，服从 $B(5, 0.5)$；也可利用二项分布 $p=0.5$ 的对称性直接得出 $P\\{X\\ge 3\\} = \\frac{1}{2}$。"
      },
      {
        "no": 39,
        "origUid": "C3-A02",
        "chapter": 3,
        "tag": "随机变量函数的分布",
        "stem": "设某种型号电子管的寿命（以小时计）近似服从 $N(160,20^2)$，且各电子管寿命相互独立。随机选取 $4$ 只，求其中没有一只寿命小于 $180\\,\\text{h}$ 的概率。",
        "answer": "解：设这 $4$ 只电子管的寿命分别为 $X_1,X_2,X_3,X_4\\stackrel{\\text{i.i.d.}}{\\sim} N(160,20^2)$。所求事件即 $\\{\\min(X_1,X_2,X_3,X_4)\\ge 180\\}$。\n\n由独立同分布性：\n$$\\begin{aligned} P\\{\\min(X_1,X_2,X_3,X_4)\\ge 180\\} &= \\prod_{i=1}^4 P\\{X_i\\ge 180\\} = \\left[1-P\\{X_1<180\\}\\right]^4 \\\\ &= \\left[1-\\Phi\\!\\left(\\frac{180-160}{20}\\right)\\right]^4 = \\left[1-\\Phi(1)\\right]^4. \\end{aligned}$$\n查标准正态分布表得 $\\Phi(1)\\approx 0.8413$，故：\n$$P\\{\\min(X_1,X_2,X_3,X_4)\\ge 180\\}\\approx (1-0.8413)^4 = 0.1587^4 \\approx 0.000634.$$",
        "explanation": "$\\min(X_1,\\dots,X_n)\\ge a$ 等价于所有 $X_i\\ge a$。（注：原解答将 $1-\\Phi(1)$ 截断为 $0.158$，实际 $0.1587^4\\approx 0.000634$，精确值约为 $0.0006336$。）"
      },
      {
        "no": 40,
        "origUid": "C7-A03",
        "chapter": 7,
        "tag": "单正态总体均值与方差置信区间",
        "stem": "某机床加工的轴径服从正态分布 $N(\\mu,\\sigma^2)$（$\\mu,\\sigma^2$ 均未知）。现随机抽取 $n=10$ 件测量，算得样本均值 $\\bar{x}=20.05\\,\\mathrm{mm}$，样本方差 $s^2=0.04\\,\\mathrm{mm}^2$。求总体均值 $\\mu$ 与总体方差 $\\sigma^2$ 的置信度均为 $95\\%$ 的置信区间（已知 $t_{0.025}(9)=2.2622,\\ \\chi^2_{0.025}(9)=19.0228,\\ \\chi^2_{0.975}(9)=2.7004$）。",
        "answer": "解：置信度 $1-\\alpha=0.95\\implies \\alpha=0.05$，自由度 $n-1=9$，样本标准差 $s=\\sqrt{0.04}=0.2\\,\\mathrm{mm}$。\n（1）**求总体均值 $\\mu$ 的 $95\\%$ 置信区间**：\n采用枢轴量 $T=\\dfrac{\\bar{X}-\\mu}{S/\\sqrt{n}}\\sim t(9)$，置信区间为\n$$\\left(\\bar{x}-t_{0.025}(9)\\frac{s}{\\sqrt{10}},\\; \\bar{x}+t_{0.025}(9)\\frac{s}{\\sqrt{10}}\\right).$$\n误差限为 $2.2622\\times\\dfrac{0.2}{\\sqrt{10}}\\approx 0.1431$，故 $\\mu$ 的 $95\\%$ 置信区间为\n$$(19.9069,\\; 20.1931)\\,\\mathrm{mm}\\approx (19.91,\\; 20.19)\\,\\mathrm{mm}.$$\n（2）**求总体方差 $\\sigma^2$ 的 $95\\%$ 置信区间**：\n采用枢轴量 $\\chi^2=\\dfrac{(n-1)S^2}{\\sigma^2}\\sim \\chi^2(9)$，由\n$$P\\left\\{\\chi^2_{0.975}(9)<\\frac{(n-1)S^2}{\\sigma^2}<\\chi^2_{0.025}(9)\\right\\}=0.95,$$\n解得 $\\sigma^2$ 的 $95\\%$ 置信区间为\n$$\\left(\\frac{(n-1)s^2}{\\chi^2_{0.025}(9)},\\; \\frac{(n-1)s^2}{\\chi^2_{0.975}(9)}\\right)=\\left(\\frac{9\\times 0.04}{19.0228},\\; \\frac{9\\times 0.04}{2.7004}\\right)$$\n$$=\\left(\\frac{0.36}{19.0228},\\; \\frac{0.36}{2.7004}\\right)\\approx (0.0189,\\; 0.1333)\\,\\mathrm{mm}^2.$$",
        "explanation": "方差置信区间最易踩坑处：**下限分母放较大的上侧分位数 $\\chi^2_{\\alpha/2}(n-1)$，上限分母放较小的下侧分位数 $\\chi^2_{1-\\alpha/2}(n-1)$**，切忌写反！若题目同时要求标准差 $\\sigma$ 的置信区间，直接对上下限开平方即可。"
      }
    ]
  }
];
