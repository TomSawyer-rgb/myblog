// 《概率论与数理统计》期末模拟试卷数据
// 结构：10 单选×3 + 10 填空×3 + 10 判断×1 + 3 计算与证明×10 = 33 题 / 100 分
// 卷 A 与卷 B 共 66 题，严格零重复，均源自去重后的总题库 public/QB/prob/bank.json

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

export interface ProbCalcQuestion {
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
  singles: ProbSingleQuestion[];
  fills: ProbFillQuestion[];
  judges: ProbJudgeQuestion[];
  calcs: ProbCalcQuestion[];
}

export const PROB_SECTION_META = [
  { key: 'single', label: '一、单选题', count: 10, perScore: 3, total: 30, range: '1–10' },
  { key: 'fill', label: '二、填空题', count: 10, perScore: 3, total: 30, range: '11–20' },
  { key: 'judge', label: '三、判断题', count: 10, perScore: 1, total: 10, range: '21–30' },
  { key: 'calc', label: '四、计算与证明题', count: 3, perScore: 10, total: 30, range: '31–33' },
] as const;

export const PROB_PAPERS: ProbExamPaper[] = [
  {
    "id": "paper-a",
    "title": "期末模拟卷 A",
    "subtitle": "基础通法 · 高频核心",
    "focus": "严格按 10单选×3 + 10填空×3 + 10判断×1 + 3计算与证明×10 = 33题 / 100分编排，覆盖第 1–7 章核心通法与经典高频题型。",
    "totalScore": 100,
    "totalQuestions": 33,
    "singles": [
      {
        "no": 1,
        "origUid": "C1-S29",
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
        "no": 2,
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
        "no": 3,
        "origUid": "C2-S07",
        "chapter": 2,
        "tag": "分布函数性质",
        "stem": "设随机变量 $X$ 的分布函数为 $F(x) = a + \\frac{1}{\\pi}\\arctan x$，$-\\infty < x < +\\infty$，则常数 $a =$（ ）。",
        "options": [
          {
            "key": "A",
            "text": "$0.5$"
          },
          {
            "key": "B",
            "text": "$1$"
          },
          {
            "key": "C",
            "text": "$2$"
          },
          {
            "key": "D",
            "text": "$\\pi$"
          }
        ],
        "answer": "A",
        "explanation": "由 $F(-\\infty) = a + \\frac{1}{\\pi}\\left(-\\frac{\\pi}{2}\\right) = a - \\frac{1}{2} = 0$（或 $F(+\\infty) = a + \\frac{1}{2} = 1$），解得 $a = 0.5$。"
      },
      {
        "no": 4,
        "origUid": "C3-S07",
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
        "no": 5,
        "origUid": "C3-S25",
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
        "no": 6,
        "origUid": "C4-S15",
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
        "no": 7,
        "origUid": "C4-S17",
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
        "no": 8,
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
        "no": 9,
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
        "no": 10,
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
      }
    ],
    "fills": [
      {
        "no": 11,
        "origUid": "C1-F15",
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
        "no": 12,
        "origUid": "C1-F24",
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
        "no": 13,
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
        "no": 14,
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
        "no": 15,
        "origUid": "C3-F17",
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
        "no": 16,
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
        "no": 17,
        "origUid": "C4-F14",
        "chapter": 4,
        "tag": "二项分布二阶矩",
        "stem": "设 $X\\sim B\\left(4,\\frac{1}{2}\\right)$，则 $E(X^2)=$ ______。",
        "blanks": [
          [
            "5"
          ]
        ],
        "displayAnswer": "$5$",
        "explanation": "$E(X)=np=4\\times\\frac{1}{2}=2$，$D(X)=np(1-p)=1$，故 $E(X^2)=D(X)+[E(X)]^2=1+4=5$。"
      },
      {
        "no": 18,
        "origUid": "C5-F01",
        "chapter": 5,
        "tag": "切比雪夫不等式",
        "stem": "设随机变量 $X$ 的方差是 $1$，由切比雪夫不等式有 $P\\{|X - E(X)| \\ge 2\\} \\le$ ______。",
        "blanks": [
          [
            "\\frac{1}{4}",
            "1/4",
            "0.25"
          ]
        ],
        "displayAnswer": "$\\frac{1}{4}$",
        "explanation": "由切比雪夫不等式 $P\\{|X-E(X)|\\ge \\varepsilon\\} \\le \\frac{D(X)}{\\varepsilon^2}$，代入 $D(X)=1,\\ \\varepsilon=2$，得上界 $\\frac{1}{2^2}=\\frac{1}{4}$。"
      },
      {
        "no": 19,
        "origUid": "C6-F06",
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
        "no": 20,
        "origUid": "C7-F03",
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
    "judges": [
      {
        "no": 21,
        "origUid": "C1-J04",
        "chapter": 1,
        "tag": "概率公理化定义",
        "stem": "不可能事件的概率为 $0$，所以概率为 $0$ 的事件一定是不可能事件。",
        "answer": false,
        "explanation": "逆命题不成立。例如在 $[0,1]$ 上随机取一点，取到某个指定点 $0.5$ 的概率为 $0$，但它仍可能发生。"
      },
      {
        "no": 22,
        "origUid": "C1-J27",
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
        "origUid": "C2-J13",
        "chapter": 2,
        "tag": "正态分布性质",
        "stem": "正态分布 $N(\\mu, \\sigma^2)$ 的概率密度函数在 $x = \\sigma$ 处取得最大值。",
        "answer": false,
        "explanation": "错误。正态分布密度函数在 $x = \\mu$（而非 $x = \\sigma$）处取得最大值 $\\frac{1}{\\sqrt{2\\pi}\\sigma}$。"
      },
      {
        "no": 25,
        "origUid": "C3-J02",
        "chapter": 3,
        "tag": "协方差与相关系数",
        "stem": "若随机变量 $X$ 和 $Y$ 的协方差为 $0$，则 $X$ 和 $Y$ 一定相互独立。",
        "answer": false,
        "explanation": "协方差为 $0$ 只表示不相关，一般不能推出独立。反例：设 $X\\sim U(-1,1)$，$Y=X^2$，则 $\\mathrm{Cov}(X,Y)=0$ 但明显不独立。"
      },
      {
        "no": 26,
        "origUid": "C3-J26",
        "chapter": 3,
        "tag": "随机变量函数的分布",
        "stem": "对于独立同分布的指数随机变量 $X$ 和 $Y$，$Z=\\min(X,Y)$ 仍服从指数分布。",
        "answer": true,
        "explanation": "若 $X,Y\\stackrel{\\text{i.i.d.}}{\\sim} E(\\lambda)$，则 $P\\{\\min(X,Y)>z\\}=e^{-\\lambda z}\\cdot e^{-\\lambda z}=e^{-2\\lambda z}\\,(z>0)$，故 $Z\\sim E(2\\lambda)$。"
      },
      {
        "no": 27,
        "origUid": "C4-J02",
        "chapter": 4,
        "tag": "期望的性质",
        "stem": "对于任意两个随机变量 $X$ 和 $Y$，$E(X+Y)=E(X)+E(Y)$ 恒成立。",
        "answer": true,
        "explanation": "正确（在教材默认 $E(X),E(Y)$ 均存在的前提下，期望的可加性不要求 $X,Y$ 相互独立）。"
      },
      {
        "no": 28,
        "origUid": "C4-J25",
        "chapter": 4,
        "tag": "方差的性质",
        "stem": "$\\operatorname{Var}(X-Y)=\\operatorname{Var}(X)-\\operatorname{Var}(Y)$。",
        "answer": false,
        "explanation": "错误。一般有 $\\operatorname{Var}(X-Y)=\\operatorname{Var}(X)+\\operatorname{Var}(Y)-2\\operatorname{Cov}(X,Y)$；即使相互独立，也是相加而非相减。"
      },
      {
        "no": 29,
        "origUid": "C6-J02",
        "chapter": 6,
        "tag": "卡方分布",
        "stem": "设 $X \\sim N(0,1)$，$Y \\sim N(0,1)$，且 $X$ 与 $Y$ 相互独立，则 $X^2+Y^2$ 服从自由度为 $2$ 的卡方分布。",
        "answer": true,
        "explanation": "根据卡方分布定义，$n$ 个相互独立标准正态随机变量的平方和服从 $\\chi^2(n)$，此处 $n=2$。"
      },
      {
        "no": 30,
        "origUid": "C7-J03",
        "chapter": 7,
        "tag": "置信区间",
        "stem": "在计算正态总体均值的置信区间时，使用 $z$ 值还是 $t$ 值取决于总体方差是否已知。",
        "answer": true,
        "explanation": "对正态总体均值做精确区间估计时，总体方差已知用 $z$ 分布，总体方差未知用 $t$ 分布。（注：大样本方差未知时实践中也常用 $z$ 分布作近似。）"
      }
    ],
    "calcs": [
      {
        "no": 31,
        "origUid": "C1-C19",
        "chapter": 1,
        "tag": "全概率与贝叶斯",
        "stem": "有两箱同种类的零件，第一箱装 $50$ 只，其中 $10$ 只一等品；第二箱装 $30$ 只，其中 $18$ 只一等品。今从两箱中任挑出一箱，然后从该箱中取零件两次，每次任取一只，作不放回抽样。求：\n(1) 第一次取到的零件是一等品的概率；\n(2) 在第一次取到的零件是一等品的条件下，第二次取到的也是一等品的概率。",
        "answer": "设 $B_i=$“选中第 $i$ 箱”（$i=1,2$），$A_j=$“第 $j$ 次取到一等品”（$j=1,2$）。则 $P(B_1)=P(B_2)=\\frac{1}{2}$。\n(1) 由全概率公式：\n$$P(A_1)=P(B_1)P(A_1|B_1)+P(B_2)P(A_1|B_2)=\\frac{1}{2}\\left(\\frac{10}{50}+\\frac{18}{30}\\right)=\\frac{1}{2}\\left(\\frac{1}{5}+\\frac{3}{5}\\right)=\\frac{2}{5}=0.4$$\n(2) 先由全概率公式求 $P(A_1 A_2)$：\n$$P(A_1 A_2)=P(B_1)P(A_1 A_2|B_1)+P(B_2)P(A_1 A_2|B_2)=\\frac{1}{2}\\left(\\frac{10}{50}\\cdot\\frac{9}{49}+\\frac{18}{30}\\cdot\\frac{17}{29}\\right)=\\frac{1}{2}\\left(\\frac{9}{245}+\\frac{51}{145}\\right)=\\frac{276}{1421}$$\n再由条件概率公式：\n$$P(A_2|A_1)=\\frac{P(A_1 A_2)}{P(A_1)}=\\frac{276/1421}{2/5}=\\frac{690}{1421}\\approx 0.4856$$",
        "explanation": "注意第 (2) 问**不能**直接当成同一箱取样，因为已知 $A_1$ 会更新“来自第二箱”的后验概率（$P(B_2|A_1)=\\frac{3}{4}$），再用 $P(B_1|A_1)\\cdot\\frac{9}{49}+P(B_2|A_1)\\cdot\\frac{17}{29}=\\frac{1}{4}\\cdot\\frac{9}{49}+\\frac{3}{4}\\cdot\\frac{17}{29}=\\frac{690}{1421}$ 计算更简明。"
      },
      {
        "no": 32,
        "origUid": "C3-C09",
        "chapter": 3,
        "tag": "边缘分布",
        "stem": "设二维随机变量 $(X,Y)$ 的概率密度为 $f(x,y)=\\begin{cases}e^{-y}, & 0<x<y,\\\\0, & \\text{其他},\\end{cases}$ 求边缘概率密度 $f_X(x)$ 和 $f_Y(y)$。",
        "answer": "解：求 $f_X(x)$：固定 $x>0$，$y$ 的范围为 $(x,+\\infty)$，故\n$$f_X(x)=\\int_x^{+\\infty}e^{-y}\\,\\mathrm{d}y=e^{-x}\\,(x>0),$$\n即 $f_X(x)=\\begin{cases}e^{-x}, & x>0,\\\\0, & x\\le 0.\\end{cases}$\n\n求 $f_Y(y)$：固定 $y>0$，$x$ 的范围为 $(0,y)$，故\n$$f_Y(y)=\\int_0^y e^{-y}\\,\\mathrm{d}x=ye^{-y}\\,(y>0),$$\n即 $f_Y(y)=\\begin{cases}ye^{-y}, & y>0,\\\\0, & y\\le 0.\\end{cases}$",
        "explanation": "注意无界三角域 $0<x<y$：先对 $y$ 积分下限是 $x$、上限是 $+\\infty$；先对 $x$ 积分下限是 $0$、上限是 $y$。可知 $X\\sim E(1)$，$Y\\sim\\Gamma(2,1)$。"
      },
      {
        "no": 33,
        "origUid": "C4-C21",
        "chapter": 4,
        "tag": "二维连续型期望与协方差",
        "stem": "设随机变量 $(X,Y)$ 具有概率密度 $$f(x,y)=\\begin{cases} 1, & |y|<x,\\, 0<x<1,\\\\ 0, & \\text{其他}. \\end{cases}$$ 求 $E(X),\\, E(Y),\\, \\operatorname{Cov}(X,Y)$。",
        "answer": "解：区域 $D=\\{(x,y):0<x<1,\\, -x<y<x\\}$ 面积为 $1$。\n(1) 求 $X$ 的边缘密度与期望：对 $0<x<1$，\n$$f_X(x)=\\int_{-x}^{x}1\\,dy=2x,$$\n故：\n$$E(X)=\\int_0^1 x\\cdot 2x\\,dx=\\left.\\frac{2}{3}x^3\\right|_0^1=\\frac{2}{3}.$$\n(2) 求 $E(Y)$ 与 $E(XY)$：因区域 $D$ 关于 $x$ 轴对称，被积函数 $y$ 和 $xy$ 均为关于 $y$ 的奇函数，故：\n$$E(Y)=\\int_0^1 dx\\int_{-x}^{x}y\\,dy=0,$$\n$$E(XY)=\\int_0^1 x\\,dx\\int_{-x}^{x}y\\,dy=0.$$\n(3) 求协方差：\n$$\\operatorname{Cov}(X,Y)=E(XY)-E(X)E(Y)=0-\\frac{2}{3}\\times 0=0.$$",
        "explanation": "利用区域关于 $x$ 轴的对称性，$y$ 与 $xy$ 内层积分为 $0$，立刻得到 $E(Y)=0$ 与 $\\operatorname{Cov}(X,Y)=0$（注意此处 $X,Y$ 并不独立）。"
      }
    ]
  },
  {
    "id": "paper-b",
    "title": "期末模拟卷 B",
    "subtitle": "综合变式 · 高频易错",
    "focus": "与模拟卷 A 66 题严格零重复，侧重条件分布、不相关与独立性辨析、抽样分布构造、中心极限定理近似与区间估计。",
    "totalScore": 100,
    "totalQuestions": 33,
    "singles": [
      {
        "no": 1,
        "origUid": "C1-S20",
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
        "no": 2,
        "origUid": "C1-S35",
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
        "no": 3,
        "origUid": "C2-S18",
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
        "no": 4,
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
        "no": 5,
        "origUid": "C3-S18",
        "chapter": 3,
        "tag": "条件分布",
        "stem": "设 $(X,Y)$ 的联合概率密度为 $f(x,y)=\\begin{cases}2, & 0\\le x\\le y\\le 1,\\\\0, & \\text{其他},\\end{cases}$ 则 $f_{X|Y}(x|y)$（当 $0<y\\le 1$）非零部分为（ ）。",
        "options": [
          {
            "key": "A",
            "text": "$\\frac{1}{y},\\,(0\\le x\\le y)$"
          },
          {
            "key": "B",
            "text": "$\\frac{2}{y},\\,(0\\le x\\le y)$"
          },
          {
            "key": "C",
            "text": "$\\frac{1}{1-y},\\,(0\\le x\\le y)$"
          },
          {
            "key": "D",
            "text": "$\\frac{2}{1-y},\\,(0\\le x\\le y)$"
          }
        ],
        "answer": "A",
        "explanation": "当 $0<y\\le 1$ 时，$f_Y(y)=\\int_0^y 2\\,\\mathrm{d}x=2y$，故 $f_{X|Y}(x|y)=\\frac{f(x,y)}{f_Y(y)}=\\frac{2}{2y}=\\frac{1}{y}\\,(0\\le x\\le y)$。"
      },
      {
        "no": 6,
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
        "no": 7,
        "origUid": "C4-S09",
        "chapter": 4,
        "tag": "泊松分布方差",
        "stem": "设 $X$ 服从参数为 $\\lambda=3$ 的泊松分布，则 $D\\left(\\dfrac{X}{3}-3\\right)=$（ ）。",
        "options": [
          {
            "key": "A",
            "text": "$-2$"
          },
          {
            "key": "B",
            "text": "$\\frac{1}{9}$"
          },
          {
            "key": "C",
            "text": "$\\frac{1}{3}$"
          },
          {
            "key": "D",
            "text": "$-\\frac{8}{3}$"
          }
        ],
        "answer": "C",
        "explanation": "$D(X)=\\lambda=3$，故 $D\\left(\\frac{X}{3}-3\\right)=\\left(\\frac{1}{3}\\right)^2 D(X)=\\frac{1}{9}\\times 3=\\frac{1}{3}$。"
      },
      {
        "no": 8,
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
        "no": 9,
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
        "no": 10,
        "origUid": "C7-S10",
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
      }
    ],
    "fills": [
      {
        "no": 11,
        "origUid": "C1-F19",
        "chapter": 1,
        "tag": "事件独立性",
        "stem": "设事件 $A、B$ 相互独立，$P(A\\cup B)=0.7$，$P(A)=0.4$，则 $P(B)=$______。",
        "blanks": [
          [
            "0.5",
            "1/2",
            "\\frac{1}{2}"
          ]
        ],
        "displayAnswer": "$0.5$",
        "explanation": "由加法公式和独立性：$0.7=P(A)+P(B)-P(A)P(B)=0.4+0.6P(B)$，解得 $P(B)=0.5$。"
      },
      {
        "no": 12,
        "origUid": "C1-F21",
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
        "no": 13,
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
        "no": 14,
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
        "no": 15,
        "origUid": "C3-F02",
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
        "no": 16,
        "origUid": "C3-F18",
        "chapter": 3,
        "tag": "随机变量函数的分布",
        "stem": "若 $X\\sim U(0,1)$，$Y\\sim U(0,1)$ 且相互独立，则 $P\\{\\max(X,Y)\\le 0.5\\}=$ ______。",
        "blanks": [
          [
            "0.25",
            "1/4",
            "\\frac{1}{4}",
            "$0.25$"
          ]
        ],
        "displayAnswer": "$0.25$（或 $\\frac{1}{4}$）",
        "explanation": "$P\\{\\max(X,Y)\\le 0.5\\}=P\\{X\\le 0.5,Y\\le 0.5\\}=P\\{X\\le 0.5\\}P\\{Y\\le 0.5\\}=0.5\\times 0.5=0.25$。"
      },
      {
        "no": 17,
        "origUid": "C4-F13",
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
        "no": 18,
        "origUid": "C4-F21",
        "chapter": 4,
        "tag": "正态分布线性组合",
        "stem": "设 $X\\sim N(-1,4),\\, Y\\sim N(1,9)$，且 $X$ 与 $Y$ 相互独立，则 $2X-Y\\sim$ ______。",
        "blanks": [
          [
            "N(-3,25)",
            "N(-3, 25)",
            "N(-3,5^2)",
            "N(-3, 5^2)",
            "N(-3,5^{2})"
          ]
        ],
        "displayAnswer": "$N(-3,25)$",
        "explanation": "独立正态随机变量的线性组合仍服从正态分布：$E(2X-Y)=2(-1)-1=-3$，$D(2X-Y)=4\\times 4+9=25$，故 $2X-Y\\sim N(-3,25)$。"
      },
      {
        "no": 19,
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
        "no": 20,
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
    "judges": [
      {
        "no": 21,
        "origUid": "C1-J20",
        "chapter": 1,
        "tag": "概率性质与加法公式",
        "stem": "若 $A、B$ 为任意两个事件，则 $P(A-B)=P(A)-P(B)$。",
        "answer": false,
        "explanation": "正确公式为 $P(A-B)=P(A)-P(AB)$，仅当 $B\\subset A$ 时才等于 $P(A)-P(B)$。"
      },
      {
        "no": 22,
        "origUid": "C1-J32",
        "chapter": 1,
        "tag": "事件独立性",
        "stem": "若事件 $A$ 与自身独立，则 $P(A)=0$ 或 $P(A)=1$。",
        "answer": true,
        "explanation": "由独立性得 $P(A)=P(AA)=P(A)^2$，解得 $P(A)=0$ 或 $P(A)=1$。"
      },
      {
        "no": 23,
        "origUid": "C2-J09",
        "chapter": 2,
        "tag": "二项分布与几何分布",
        "stem": "若 $X$ 服从参数为 $p$ 的二项分布，则 $P\\{X = k\\} = (1-p)^k p$，$k = 0, 1, 2, \\dots$。",
        "answer": false,
        "explanation": "错误。$P\\{X=k\\} = (1-p)^k p$（$k=0,1,2,\\dots$）是几何分布（失败次数）的分布律；二项分布 $B(n,p)$ 的分布律应为 $P\\{X=k\\} = C_n^k p^k (1-p)^{n-k}$（$k=0,1,\\dots,n$）。"
      },
      {
        "no": 24,
        "origUid": "C3-J27",
        "chapter": 3,
        "tag": "二维均匀分布",
        "stem": "二维均匀分布的边缘分布一定是均匀分布。",
        "answer": false,
        "explanation": "反例：圆盘或三角形区域上的均匀分布，其边缘密度分别呈现半圆弧形或线性三角形，都不是均匀分布。"
      },
      {
        "no": 25,
        "origUid": "C3-J32",
        "chapter": 3,
        "tag": "联合概率密度",
        "stem": "对于二维连续型随机变量 $(X,Y)$，$P\\{X=Y\\}=0$。",
        "answer": true,
        "explanation": "直线 $y=x$ 的二维面积为 $0$，联合概率密度在该直线上的二重积分为 $0$。"
      },
      {
        "no": 26,
        "origUid": "C4-J01",
        "chapter": 4,
        "tag": "期望与二阶矩存在性",
        "stem": "若随机变量 $X$ 的期望 $E(X)$ 存在，则 $E(X^2)$ 也一定存在。",
        "answer": false,
        "explanation": "错误。反之成立（$E(X^2)$ 存在可推 $E(X)$ 存在），但 $E(X)$ 存在不能保证 $E(X^2)$ 存在。例如 $P(X=2^k)=2^{-k}\\,(k=1,2,\\dots)$ 期望不存在，而 $P(X=k)=\\frac{c}{k^3}\\,(k\\ge 1)$ 满足 $E(X)<\\infty$ 但 $E(X^2)=\\infty$。"
      },
      {
        "no": 27,
        "origUid": "C4-J19",
        "chapter": 4,
        "tag": "不相关与独立性",
        "stem": "若 $Y=X^2$，且 $X$ 服从标准正态分布 $N(0,1)$，则 $\\operatorname{Cov}(X,Y)=0$。",
        "answer": true,
        "explanation": "正确。由标准正态分布的对称性知 $E(X)=0,\\, E(X^3)=0$，故 $\\operatorname{Cov}(X,Y)=E(X^3)-E(X)E(X^2)=0$。"
      },
      {
        "no": 28,
        "origUid": "C5-J01",
        "chapter": 5,
        "tag": "辛钦大数定律",
        "stem": "设 $X_1, X_2, \\dots, X_n, \\dots$ 独立同分布，且 $X_i$ 服从指数分布 $E(3)$，则当 $n \\to \\infty$ 时，$Y_n = \\dfrac{1}{n}\\sum_{i=1}^{n} X_i$ 依概率收敛于 $3$。",
        "answer": false,
        "explanation": "按国内主流教材（如浙大版）记号，指数分布 $E(\\lambda)$ 的概率密度为 $f(x)=\\lambda e^{-\\lambda x}\\ (x>0)$，其数学期望为 $E(X_i)=\\frac{1}{\\lambda}$。故 $X_i \\sim E(3)$ 时 $E(X_i)=\\frac{1}{3}$，由辛钦大数定律 $Y_n \\xrightarrow{P} \\frac{1}{3}$，而非 $3$。（注：若个别教材以均值作参数，则结论不同，解题时须核对记号约定。）"
      },
      {
        "no": 29,
        "origUid": "C6-J03",
        "chapter": 6,
        "tag": "卡方分布可加性",
        "stem": "设 $X \\sim \\chi^2(m)$，$Y \\sim \\chi^2(n)$，则 $X+Y \\sim \\chi^2(m+n)$。",
        "answer": false,
        "explanation": "卡方分布的可加性要求 $X$ 与 $Y$ 相互独立，题干未给出独立性条件。"
      },
      {
        "no": 30,
        "origUid": "C7-J02",
        "chapter": 7,
        "tag": "双总体置信区间",
        "stem": "两个正态总体均值差的置信区间总是使用 $z$ 分布。",
        "answer": false,
        "explanation": "只有当两个正态总体的方差均已知时（或大样本近似时）才使用 $z$ 分布；方差未知时通常使用 $t$ 分布（两方差相等时用合并方差 $t$ 统计量，不等时用 Welch 近似 $t$ 分布）。"
      }
    ],
    "calcs": [
      {
        "no": 31,
        "origUid": "C2-C10",
        "chapter": 2,
        "tag": "概率密度与分布函数",
        "stem": "设随机变量 $X$ 具有概率密度 $$f(x) = \\begin{cases} kx, & 0 \\le x < 3, \\\\ 2 - \\frac{x}{2}, & 3 \\le x \\le 4, \\\\ 0, & \\text{其他}. \\end{cases}$$ 求：(1) 确定常数 $k$；(2) $X$ 的分布函数 $F(x)$；(3) $P\\{1 < X \\le 2\\}$。",
        "answer": "(1) 由归一性 $\\int_{-\\infty}^{+\\infty} f(x)\\,\\mathrm{d}x = 1$ 得：\n$$\\int_0^3 kx\\,\\mathrm{d}x + \\int_3^4 \\left(2 - \\frac{x}{2}\\right)\\mathrm{d}x = \\frac{9}{2}k + \\left.\\left(2x - \\frac{x^2}{4}\\right)\\right|_3^4 = \\frac{9}{2}k + \\left(4 - \\frac{15}{4}\\right) = \\frac{9}{2}k + \\frac{1}{4} = 1$$\n解得 $\\frac{9}{2}k = \\frac{3}{4}$，故 $k = \\frac{1}{6}$。\n\n(2) 分段计算 $F(x) = \\int_{-\\infty}^x f(t)\\,\\mathrm{d}t$：\n- 当 $x < 0$ 时，$F(x) = 0$；\n- 当 $0 \\le x < 3$ 时，$F(x) = \\int_0^x \\frac{t}{6}\\,\\mathrm{d}t = \\frac{x^2}{12}$；\n- 当 $3 \\le x < 4$ 时，$F(x) = F(3) + \\int_3^x \\left(2 - \\frac{t}{2}\\right)\\mathrm{d}t = \\frac{3}{4} + \\left(2x - \\frac{x^2}{4} - \\frac{15}{4}\\right) = -\\frac{x^2}{4} + 2x - 3$；\n- 当 $x \\ge 4$ 时，$F(x) = 1$。\n\n综上：\n$$F(x) = \\begin{cases} 0, & x < 0, \\\\ \\frac{x^2}{12}, & 0 \\le x < 3, \\\\ -\\frac{x^2}{4} + 2x - 3, & 3 \\le x < 4, \\\\ 1, & x \\ge 4. \\end{cases}$$\n\n(3) $P\\{1 < X \\le 2\\} = F(2) - F(1) = \\frac{4}{12} - \\frac{1}{12} = \\frac{3}{12} = \\frac{1}{4}$。",
        "explanation": "分段积分求分布函数时务必累加前面各段的总概率，并检查衔接点连续性：$F(0)=0$、$F(3^-)=F(3^+)=\\frac{3}{4}$、$F(4^-)=1$。"
      },
      {
        "no": 32,
        "origUid": "C4-C19",
        "chapter": 4,
        "tag": "不相关但不独立证明",
        "stem": "设二维随机变量 $(X,Y)$ 的概率密度为 $$f(x,y)=\\begin{cases} \\dfrac{1}{\\pi}, & x^2+y^2\\le 1,\\\\[6pt] 0, & \\text{其他}. \\end{cases}$$ 验证 $X$ 和 $Y$ 是不相关的，但 $X$ 和 $Y$ 不是相互独立的。",
        "answer": "证：(1) 验证不相关：由区域 $D=\\{(x,y):x^2+y^2\\le 1\\}$ 关于 $x$ 轴、$y$ 轴均对称，被积函数 $x,y,xy$ 分别为关于 $x$ 或 $y$ 的奇函数，故：\n$$E(X)=\\iint_D \\frac{x}{\\pi}\\,dxdy=0,\\qquad E(Y)=\\iint_D \\frac{y}{\\pi}\\,dxdy=0,\\qquad E(XY)=\\iint_D \\frac{xy}{\\pi}\\,dxdy=0.$$\n因此 $\\operatorname{Cov}(X,Y)=E(XY)-E(X)E(Y)=0$（且 $D(X)=D(Y)=\\frac{1}{4}>0$，故 $\\rho_{XY}=0$），即 $X$ 与 $Y$ 不相关。\n\n(2) 验证不独立：边缘概率密度为：\n$$f_X(x)=\\begin{cases} \\frac{2}{\\pi}\\sqrt{1-x^2}, & |x|<1,\\\\ 0, & \\text{其他}, \\end{cases}\\qquad f_Y(y)=\\begin{cases} \\frac{2}{\\pi}\\sqrt{1-y^2}, & |y|<1,\\\\ 0, & \\text{其他}. \\end{cases}$$\n在点 $(0,0)$ 处 $f_X(0)f_Y(0)=\\frac{4}{\\pi^2}\\ne\\frac{1}{\\pi}=f(0,0)$（或注意到支撑集是单位圆而非矩形，在 $x=0.8,y=0.8$ 附近 $f(x,y)=0$ 但 $f_X(x)f_Y(y)>0$），故 $X$ 与 $Y$ 不是相互独立的。",
        "explanation": "经典反例：单位圆上均匀分布对称导致期望和协方差为 0（不相关），但边缘密度乘积不等于联合密度（非矩形支撑集必不独立）。"
      },
      {
        "no": 33,
        "origUid": "C5-C04",
        "chapter": 5,
        "tag": "棣莫弗—拉普拉斯定理",
        "stem": "有一批建筑房屋用的木柱，其中 $80\\%$ 的长度不小于 $3\\text{ m}$，现从这批木柱中随机地取 $100$ 根，求其中至少有 $30$ 根短于 $3\\text{ m}$ 的概率。",
        "answer": "设 $X$ 为取出的 $100$ 根木柱中短于 $3\\text{ m}$ 的根数。每根木柱短于 $3\\text{ m}$ 的概率为 $p = 1 - 0.8 = 0.2$，近似服从二项分布 $X \\sim B(100,\\, 0.2)$，则\n$$E(X) = np = 20,\\qquad D(X) = np(1-p) = 100 \\times 0.2 \\times 0.8 = 16,\\qquad \\sqrt{D(X)} = 4.$$\n由棣莫弗—拉普拉斯中心极限定理（不加连续性修正）：\n$$P\\{X \\ge 30\\} = 1 - P\\{X < 30\\} \\approx 1 - \\Phi\\!\\left(\\frac{30 - 20}{4}\\right) = 1 - \\Phi(2.5) \\approx 1 - 0.9938 = 0.0062.$$\n（补充参考：若加连续性修正，则 $P\\{X \\ge 29.5\\} \\approx 1 - \\Phi(2.375) \\approx 0.0088$；二项分布精确概率为 $0.0112$。）",
        "explanation": "核心：注意题目先给“不小于 $3\\text{ m}$”占比 $80\\%$，所求是“短于 $3\\text{ m}$”的根数，故 $p=0.2$，再用 $B(n,p)$ 的正态近似。"
      }
    ]
  }
];
