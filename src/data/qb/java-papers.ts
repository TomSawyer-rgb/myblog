// 《面向对象程序设计（JAVA）》期末模拟题库数据
// 严格对标超星期末模拟卷题型分布：单选 20×1 + 多选 30×1 + 填空 5×3 + 判断 15×1 + 程序 2×10 = 72题 / 100分
// 卷 A 与卷 B 共 144 题，两套之间零重复

export interface ChoiceOption {
  key: string;
  text: string;
}

export interface SingleQuestion {
  no: number;
  origId: number;
  tag: string;
  stem: string;
  code?: string;
  options: ChoiceOption[];
  answer: string;
}

export interface MultipleQuestion {
  no: number;
  origId: number;
  tag: string;
  stem: string;
  code?: string;
  options: ChoiceOption[];
  answer: string[];
}

export interface FillQuestion {
  no: number;
  origId: number;
  tag: string;
  stem: string;
  code?: string;
  afterCode?: string;
  blanks: string[][];
  displayAnswer: string;
}

export interface JudgeQuestion {
  no: number;
  origId: number;
  tag: string;
  stem: string;
  answer: boolean;
}

export interface ProgrammingQuestion {
  no: number;
  origId: number;
  tag: string;
  title: string;
  stem: string;
  answerCode: string;
}

export interface ExamPaper {
  id: 'paper-a' | 'paper-b';
  title: string;
  subtitle: string;
  focus: string;
  totalScore: number;
  totalQuestions: number;
  singles: SingleQuestion[];
  multiples: MultipleQuestion[];
  fills: FillQuestion[];
  judges: JudgeQuestion[];
  programmings: ProgrammingQuestion[];
}

export const SECTION_META = [
  { key: 'single', label: '一、单选题', count: 20, perScore: 1, total: 20, range: '1–20' },
  { key: 'multiple', label: '二、多选题', count: 30, perScore: 1, total: 30, range: '21–50' },
  { key: 'fill', label: '三、填空题', count: 5, perScore: 3, total: 15, range: '51–55' },
  { key: 'judge', label: '四、判断题', count: 15, perScore: 1, total: 15, range: '56–70' },
  { key: 'programming', label: '五、程序题', count: 2, perScore: 10, total: 20, range: '71–72' },
] as const;

export const JAVA_PAPERS: ExamPaper[] = [
  {
    "id": "paper-a",
    "title": "期末模拟卷 A",
    "subtitle": "标准仿真 · 基础与面向对象综合",
    "focus": "严格对标期末考试题型分布（20单选 + 30多选 + 5填空 + 15判断 + 2程序 = 72题 / 100分），重点覆盖 JVM 基础、循环控制、数组字符串、OOP 继承多态、集合 IO 与多线程核心高频考点。",
    "totalScore": 100,
    "totalQuestions": 72,
    "singles": [
      {
        "no": 1,
        "origId": 2,
        "tag": "Java基础",
        "stem": "下列关于JVM、JRE、JDK说法错误的是.( )",
        "options": [
          {
            "key": "A",
            "text": "JVM是Java虚拟机，是运行所有Java程序的"
          },
          {
            "key": "B",
            "text": "JRE是Java程序的运行时环境，包含运行时所需要的核心类库"
          },
          {
            "key": "C",
            "text": "JVM是Java的运行环境，包含了JRE"
          },
          {
            "key": "D",
            "text": "JDK是Java程序开发工具包，包含了JRE和开发人员使用的编译和执行工具"
          }
        ],
        "answer": "C"
      },
      {
        "no": 2,
        "origId": 56,
        "tag": "Java基础",
        "stem": "下列变量命名错误的( )",
        "options": [
          {
            "key": "A",
            "text": "userName"
          },
          {
            "key": "B",
            "text": "UserName"
          },
          {
            "key": "C",
            "text": "3name"
          },
          {
            "key": "D",
            "text": "$_name"
          }
        ],
        "answer": "C"
      },
      {
        "no": 3,
        "origId": 55,
        "tag": "数据类型",
        "stem": "以下代码的执行结果中，变量 b 的值是（ ）",
        "options": [
          {
            "key": "A",
            "text": "128"
          },
          {
            "key": "B",
            "text": "-128"
          },
          {
            "key": "C",
            "text": "0"
          },
          {
            "key": "D",
            "text": "127"
          }
        ],
        "answer": "B",
        "code": "byte b = 127;\nb++;"
      },
      {
        "no": 4,
        "origId": 88,
        "tag": "流程控制",
        "stem": "下列关于 Java循环结构的说法，错误的是( )",
        "options": [
          {
            "key": "A",
            "text": "for 循环适合已知循环次数的场景"
          },
          {
            "key": "B",
            "text": "while 循环先判断条件，再执行循环体"
          },
          {
            "key": "C",
            "text": "do-while 循环先执行循环体，再判断条件(至少执行一次)"
          },
          {
            "key": "D",
            "text": "for 循环的初始化、条件判断、迭代语句缺一不可"
          }
        ],
        "answer": "D"
      },
      {
        "no": 5,
        "origId": 92,
        "tag": "流程控制",
        "stem": "阅读下面程序，在屏幕上共打印几次 \"java基础班\"？（ ）",
        "options": [
          {
            "key": "A",
            "text": "5"
          },
          {
            "key": "B",
            "text": "6"
          },
          {
            "key": "C",
            "text": "7"
          },
          {
            "key": "D",
            "text": "8"
          }
        ],
        "answer": "C",
        "code": "for (int i = 1; i <= 10; i++) {\n    if (i % 3 == 0) {\n        continue;\n    }\n    System.out.println(\"java基础班\");\n}"
      },
      {
        "no": 6,
        "origId": 109,
        "tag": "数组",
        "stem": "以下关于 Java 数组的说法，正确的是( )",
        "options": [
          {
            "key": "A",
            "text": "数组的长度在创建后可以动态修改"
          },
          {
            "key": "B",
            "text": "数组可以存储不同类型的数据"
          },
          {
            "key": "C",
            "text": "数组的下标从 1 开始"
          },
          {
            "key": "D",
            "text": "可以通过 \"数组名.length\" 获取数组的长度"
          }
        ],
        "answer": "D"
      },
      {
        "no": 7,
        "origId": 115,
        "tag": "数组",
        "stem": "以下代码执行后，输出结果是（ ）",
        "options": [
          {
            "key": "A",
            "text": "2"
          },
          {
            "key": "B",
            "text": "4"
          },
          {
            "key": "C",
            "text": "6"
          },
          {
            "key": "D",
            "text": "15"
          }
        ],
        "answer": "C",
        "code": "public class ForEachTest {\n    public static void main(String[] args) {\n        int[] arr = {1, 2, 3, 4, 5};\n        int sum = 0;\n        for (int num : arr) {\n            if (num % 2 == 0) {\n                sum += num;\n            }\n        }\n        System.out.println(sum);\n    }\n}"
      },
      {
        "no": 8,
        "origId": 240,
        "tag": "字符串",
        "stem": "以下代码执行后，输出结果是（ ）",
        "options": [
          {
            "key": "A",
            "text": "false、false"
          },
          {
            "key": "B",
            "text": "false、true"
          },
          {
            "key": "C",
            "text": "true、false"
          },
          {
            "key": "D",
            "text": "true、true"
          }
        ],
        "answer": "B",
        "code": "public class StringTest {\n    public static void main(String[] args) {\n        String s1 = \"abc\";\n        String s2 = new String(\"abc\");\n        String s3 = s2.intern();\n        System.out.println(s1 == s2);\n        System.out.println(s1 == s3);\n    }\n}"
      },
      {
        "no": 9,
        "origId": 121,
        "tag": "面向对象",
        "stem": "下列关于构造方法的说法，正确的是( )",
        "options": [
          {
            "key": "A",
            "text": "构造方法必须有返回值"
          },
          {
            "key": "B",
            "text": "构造方法的名称可以和类名不同"
          },
          {
            "key": "C",
            "text": "一个类可以有多个构造方法(重载)"
          },
          {
            "key": "D",
            "text": "构造方法不能被 private 修饰"
          }
        ],
        "answer": "C"
      },
      {
        "no": 10,
        "origId": 128,
        "tag": "面向对象",
        "stem": "以下关于static关键字的说法，错误的是( )",
        "options": [
          {
            "key": "A",
            "text": "static变量属于类，不属于实例"
          },
          {
            "key": "B",
            "text": "static 修饰的方法中可以使用 this"
          },
          {
            "key": "C",
            "text": "static方法可以直接通过类名调用"
          },
          {
            "key": "D",
            "text": "static代码块在类加载时执行"
          }
        ],
        "answer": "B"
      },
      {
        "no": 11,
        "origId": 157,
        "tag": "面向对象",
        "stem": "Object中toString( )默认实现的返回值是( )",
        "options": [
          {
            "key": "A",
            "text": "对象地址信息:类名@哈希十六进制"
          },
          {
            "key": "B",
            "text": "对象属性字符串"
          },
          {
            "key": "C",
            "text": "\"null\""
          },
          {
            "key": "D",
            "text": "空字符串"
          }
        ],
        "answer": "A"
      },
      {
        "no": 12,
        "origId": 180,
        "tag": "面向对象",
        "stem": "以下代码的运行结果是（ ）",
        "options": [
          {
            "key": "A",
            "text": "数字"
          },
          {
            "key": "B",
            "text": "技术"
          },
          {
            "key": "C",
            "text": "产业"
          },
          {
            "key": "D",
            "text": "学院"
          }
        ],
        "answer": "B",
        "code": "class A {\n    public void show() {\n        System.out.println(\"数字\");\n    }\n}\n\nclass B extends A {\n    @Override\n    public void show() {\n        System.out.println(\"技术\");\n    }\n}\n\nclass C extends A {\n    @Override\n    public void show() {\n        System.out.println(\"产业\");\n    }\n}\n\nclass D extends A {\n    @Override\n    public void show() {\n        System.out.println(\"学院\");\n    }\n}\n\npublic class Test {\n    public static void main(String[] args) {\n        A a = new B();\n        a.show();\n    }\n}"
      },
      {
        "no": 13,
        "origId": 207,
        "tag": "抽象类与接口",
        "stem": "以下关于抽象类和接口的区别，说法错误的是( )",
        "options": [
          {
            "key": "A",
            "text": "抽象类可以有构造方法，接口不能"
          },
          {
            "key": "B",
            "text": "抽象类可以包含非抽象方法，接口默认都是抽象方法(default方法除外)"
          },
          {
            "key": "C",
            "text": "一个类可以实现多个抽象类"
          },
          {
            "key": "D",
            "text": "一个类可以实现多个接口"
          }
        ],
        "answer": "C"
      },
      {
        "no": 14,
        "origId": 227,
        "tag": "异常处理",
        "stem": "如下程序运行时会抛出（ ）类型的异常？",
        "options": [
          {
            "key": "A",
            "text": "ArithmeticException"
          },
          {
            "key": "B",
            "text": "ArrayIndexOutOfBoundsException"
          },
          {
            "key": "C",
            "text": "StringIndexOutOfBoundsException"
          },
          {
            "key": "D",
            "text": "ClassCastException"
          }
        ],
        "answer": "D",
        "code": "public class Test {\n    public static void main(String[] args) {\n        Object o = new Object();\n        String d = (String) o;\n    }\n}"
      },
      {
        "no": 15,
        "origId": 232,
        "tag": "异常处理",
        "stem": "下列哪个异常是检查型异常(Checked Exception)?",
        "options": [
          {
            "key": "A",
            "text": "NullPointerException"
          },
          {
            "key": "B",
            "text": "FileNotFoundException"
          },
          {
            "key": "C",
            "text": "ArithmeticException"
          },
          {
            "key": "D",
            "text": "IndexOutOfBoundsException"
          }
        ],
        "answer": "B"
      },
      {
        "no": 16,
        "origId": 279,
        "tag": "集合框架",
        "stem": "下列关于 Java ArrayList 和 LinkedList 的区别，正确的是( )",
        "options": [
          {
            "key": "A",
            "text": "ArrayList 底层是链表结构，查询效率高"
          },
          {
            "key": "B",
            "text": "LinkedList 底层是数组结构，增删效率高"
          },
          {
            "key": "C",
            "text": "ArrayList 查询效率高(随机访问)，LinkedList 增删效率高(链表节点操作)"
          },
          {
            "key": "D",
            "text": "两者都支持线程安全"
          }
        ],
        "answer": "C"
      },
      {
        "no": 17,
        "origId": 282,
        "tag": "集合框架",
        "stem": "以下代码的输出结果是什么？（ ）",
        "options": [
          {
            "key": "A",
            "text": "1"
          },
          {
            "key": "B",
            "text": "2"
          },
          {
            "key": "C",
            "text": "3"
          },
          {
            "key": "D",
            "text": "编译错误"
          }
        ],
        "answer": "B",
        "code": "Set<String> set = new HashSet<>();\nset.add(\"abc\");\nset.add(\"abc\");\nset.add(\"def\");\nSystem.out.println(set.size());"
      },
      {
        "no": 18,
        "origId": 314,
        "tag": "IO流",
        "stem": "使用read()方法，从字节流中读入一个字节时，若流结束（没有可用字节），返回的值是（ ）。",
        "options": [
          {
            "key": "A",
            "text": "true"
          },
          {
            "key": "B",
            "text": "false"
          },
          {
            "key": "C",
            "text": "0"
          },
          {
            "key": "D",
            "text": "-1"
          }
        ],
        "answer": "D"
      },
      {
        "no": 19,
        "origId": 332,
        "tag": "多线程",
        "stem": "下列关于Thread类的start()方法和run()方法的说法，正确的是（ ）",
        "options": [
          {
            "key": "A",
            "text": "调用run()方法会开启新线程"
          },
          {
            "key": "B",
            "text": "调用start()方法仅相当于对象调用方法，不会开启新线程"
          },
          {
            "key": "C",
            "text": "调用start()方法会开启新线程，并让JVM调用run()方法"
          },
          {
            "key": "D",
            "text": "调用run()方法和start()方法效果一样"
          }
        ],
        "answer": "C"
      },
      {
        "no": 20,
        "origId": 361,
        "tag": "网络编程",
        "stem": "下列不属于 UDP 协议特点的是( )",
        "options": [
          {
            "key": "A",
            "text": "无连接"
          },
          {
            "key": "B",
            "text": "可靠传输"
          },
          {
            "key": "C",
            "text": "传输效率高"
          },
          {
            "key": "D",
            "text": "适合传输少量数据或实时性要求高的数据"
          }
        ],
        "answer": "B"
      }
    ],
    "multiples": [
      {
        "no": 21,
        "origId": 1,
        "tag": "Java基础",
        "stem": "下列关于Java关键字的说法，正确的是( )",
        "options": [
          {
            "key": "A",
            "text": "程序员不能使用Java关键字来命名"
          },
          {
            "key": "B",
            "text": "Java关键字有特定的含义"
          },
          {
            "key": "C",
            "text": "Java关键字在高级编辑器中有特殊颜色标记"
          },
          {
            "key": "D",
            "text": "System是Java的关键字"
          }
        ],
        "answer": [
          "A",
          "B",
          "C"
        ]
      },
      {
        "no": 22,
        "origId": 3,
        "tag": "流程控制",
        "stem": "下列属于复合语句的有( )",
        "options": [
          {
            "key": "A",
            "text": "if语句"
          },
          {
            "key": "B",
            "text": "while语句"
          },
          {
            "key": "C",
            "text": "赋值语句"
          },
          {
            "key": "D",
            "text": "for语句"
          }
        ],
        "answer": [
          "A",
          "B",
          "D"
        ]
      },
      {
        "no": 23,
        "origId": 5,
        "tag": "流程控制",
        "stem": "循环结构中可以使用的跳转语句有( )",
        "options": [
          {
            "key": "A",
            "text": "break"
          },
          {
            "key": "B",
            "text": "continue"
          },
          {
            "key": "C",
            "text": "goto"
          },
          {
            "key": "D",
            "text": "return"
          }
        ],
        "answer": [
          "A",
          "B"
        ]
      },
      {
        "no": 24,
        "origId": 7,
        "tag": "流程控制",
        "stem": "下列循环中，可能执行0次的有( )",
        "options": [
          {
            "key": "A",
            "text": "for循环遍历空列表"
          },
          {
            "key": "B",
            "text": "while循环条件初始为False"
          },
          {
            "key": "C",
            "text": "do-while循环(假设存在)"
          },
          {
            "key": "D",
            "text": "for循环遍历包含一个元素的列表"
          }
        ],
        "answer": [
          "A",
          "B"
        ]
      },
      {
        "no": 25,
        "origId": 8,
        "tag": "数组",
        "stem": "关于Java数组的特性，以下哪些说法是正确的？",
        "options": [
          {
            "key": "A",
            "text": "数组是对象"
          },
          {
            "key": "B",
            "text": "数组可以存储基本数据类型"
          },
          {
            "key": "C",
            "text": "数组可以存储对象"
          },
          {
            "key": "D",
            "text": "数组的大小在创建后可以改变"
          }
        ],
        "answer": [
          "A",
          "B",
          "C"
        ]
      },
      {
        "no": 26,
        "origId": 10,
        "tag": "数组",
        "stem": "关于Java数组的声明和初始化，以下哪些是正确的？",
        "options": [
          {
            "key": "A",
            "text": "int[] arr = new int[5];"
          },
          {
            "key": "B",
            "text": "int arr[] = {1, 2, 3, 4, 5};"
          },
          {
            "key": "C",
            "text": "int[5] arr = new int[];"
          },
          {
            "key": "D",
            "text": "int[][] matrix = new int[3][3];"
          },
          {
            "key": "E",
            "text": "String[] names = new String[]{\"Alice\", \"Bob\", \"Charlie\"};"
          }
        ],
        "answer": [
          "A",
          "B",
          "D",
          "E"
        ]
      },
      {
        "no": 27,
        "origId": 12,
        "tag": "方法重载",
        "stem": "Java中方法重载的条件是",
        "options": [
          {
            "key": "A",
            "text": "方法名不同,参数不同"
          },
          {
            "key": "B",
            "text": "方法名相同,参数个数不同"
          },
          {
            "key": "C",
            "text": "方法名相同,参数类型不同"
          },
          {
            "key": "D",
            "text": "方法名相同,返回值类型不同"
          }
        ],
        "answer": [
          "B",
          "C"
        ]
      },
      {
        "no": 28,
        "origId": 38,
        "tag": "字符串",
        "stem": "关于 Java 字符串(String 类)，下列说法正确的有( )",
        "options": [
          {
            "key": "A",
            "text": "String 是不可变类，修改字符串会创建新对象(如 concat ()、substring ())"
          },
          {
            "key": "B",
            "text": "可以使用 “+” 运算符拼接字符串"
          },
          {
            "key": "C",
            "text": "String 类的 equals () 方法用于比较字符串内容，== 用于比较地址"
          },
          {
            "key": "D",
            "text": "StringBuffer 和 StringBuilder 是可变字符串类，适合频繁修改场景"
          }
        ],
        "answer": [
          "A",
          "B",
          "C",
          "D"
        ]
      },
      {
        "no": 29,
        "origId": 13,
        "tag": "面向对象",
        "stem": "final修饰符可以修饰的元素包括：（ ）。",
        "options": [
          {
            "key": "A",
            "text": "类"
          },
          {
            "key": "B",
            "text": "成员变量"
          },
          {
            "key": "C",
            "text": "成员方法"
          },
          {
            "key": "D",
            "text": "局部变量"
          }
        ],
        "answer": [
          "A",
          "B",
          "C",
          "D"
        ]
      },
      {
        "no": 30,
        "origId": 16,
        "tag": "面向对象",
        "stem": "在Java中关于静态方法，以下说法中正确的是( )。",
        "options": [
          {
            "key": "A",
            "text": "非静态方法中不能直接调用静态方法"
          },
          {
            "key": "B",
            "text": "静态方法中不能直接调用非静态方法"
          },
          {
            "key": "C",
            "text": "静态方法中可以使用this"
          },
          {
            "key": "D",
            "text": "静态方法可以用类名直接调用"
          }
        ],
        "answer": [
          "B",
          "D"
        ]
      },
      {
        "no": 31,
        "origId": 18,
        "tag": "继承与构造",
        "stem": "给出以下代码，请问 Base 类需要实现哪些构造方法？（ ）",
        "options": [
          {
            "key": "A",
            "text": "Base()"
          },
          {
            "key": "B",
            "text": "Base(int i)"
          },
          {
            "key": "C",
            "text": "Base(int j,int k)"
          },
          {
            "key": "D",
            "text": "Base(int j,int k,int l)"
          }
        ],
        "answer": [
          "A",
          "B",
          "C"
        ],
        "code": "public class Check extends Base {\n    public Check() {}\n    public Check(int j) { super(j); }\n    public Check(int j, int k) { super(j, k); }\n}"
      },
      {
        "no": 32,
        "origId": 19,
        "tag": "面向对象",
        "stem": "关于super关键字，以下说法哪些是正确的?()",
        "options": [
          {
            "key": "A",
            "text": "super关键字可以调用父类的构造方法"
          },
          {
            "key": "B",
            "text": "super关键字可以调用父类的普通方法"
          },
          {
            "key": "C",
            "text": "super关键字与this不能同时存在于同一个构造方法中"
          },
          {
            "key": "D",
            "text": "super关键字与this可以同时存在于同一个构造方法中"
          }
        ],
        "answer": [
          "A",
          "B",
          "C"
        ]
      },
      {
        "no": 33,
        "origId": 22,
        "tag": "方法重写",
        "stem": "子类重写父类方法时，哪些规则是正确的?",
        "options": [
          {
            "key": "A",
            "text": "方法名相同"
          },
          {
            "key": "B",
            "text": "参数相同"
          },
          {
            "key": "C",
            "text": "返回类型与父类定义相同或是父类返回类型的子类"
          },
          {
            "key": "D",
            "text": "访问权限>=父类被重写的方法定义的访问权限"
          }
        ],
        "answer": [
          "A",
          "B",
          "C",
          "D"
        ]
      },
      {
        "no": 34,
        "origId": 24,
        "tag": "面向对象",
        "stem": "以下属于面向对象三大特征的是( )",
        "options": [
          {
            "key": "A",
            "text": "封装"
          },
          {
            "key": "B",
            "text": "继承"
          },
          {
            "key": "C",
            "text": "多态"
          },
          {
            "key": "D",
            "text": "抽象"
          }
        ],
        "answer": [
          "A",
          "B",
          "C"
        ]
      },
      {
        "no": 35,
        "origId": 26,
        "tag": "抽象类与接口",
        "stem": "Java语言中关于接口和抽象类描述正确的有?",
        "options": [
          {
            "key": "A",
            "text": "抽象类没有构造函数"
          },
          {
            "key": "B",
            "text": "接口没有构造函数"
          },
          {
            "key": "C",
            "text": "抽象类不允许多继承"
          },
          {
            "key": "D",
            "text": "Java 8 之前接口中的方法可以有方法体"
          }
        ],
        "answer": [
          "B",
          "C"
        ]
      },
      {
        "no": 36,
        "origId": 31,
        "tag": "异常处理",
        "stem": "关于异常(Exception)，下列描述正确的是？",
        "options": [
          {
            "key": "A",
            "text": "异常的基类为Exception，所有异常都必须直接或者间接继承它"
          },
          {
            "key": "B",
            "text": "异常可以用try{ }catch(Exception e){ }来捕获并进行处理"
          },
          {
            "key": "C",
            "text": "如果某异常继承RuntimeException，则该异常可以不处理"
          },
          {
            "key": "D",
            "text": "异常必须在内部自己处理，不能抛给外层的程序进行处理"
          }
        ],
        "answer": [
          "B",
          "C"
        ]
      },
      {
        "no": 37,
        "origId": 34,
        "tag": "异常处理",
        "stem": "关于try语句对应的多个catch子句中，若捕获的异常类型有父子类关系时，它们的排列下列哪种是错误的？",
        "options": [
          {
            "key": "A",
            "text": "异常父类在先，异常子类在后"
          },
          {
            "key": "B",
            "text": "异常子类在先，异常父类在后"
          },
          {
            "key": "C",
            "text": "有继承关系的异常不能同时出现在同一个try程序段之后"
          },
          {
            "key": "D",
            "text": "先后顺序无所谓"
          }
        ],
        "answer": [
          "A",
          "C",
          "D"
        ]
      },
      {
        "no": 38,
        "origId": 36,
        "tag": "异常处理",
        "stem": "以下哪些情况需要使用 try-with-resources 语句来自动管理资源?",
        "options": [
          {
            "key": "A",
            "text": "当使用 Scanner 读取控制台输入时。"
          },
          {
            "key": "B",
            "text": "当使用 FileReader 读取文件时。"
          },
          {
            "key": "C",
            "text": "当使用 FileOutputStream 写入文件时。"
          },
          {
            "key": "D",
            "text": "当使用 ServerSocket 创建服务器套接字时。"
          }
        ],
        "answer": [
          "B",
          "C",
          "D"
        ]
      },
      {
        "no": 39,
        "origId": 51,
        "tag": "泛型",
        "stem": "Java中，泛型可以定义的。",
        "options": [
          {
            "key": "A",
            "text": "类上"
          },
          {
            "key": "B",
            "text": "普通方法上"
          },
          {
            "key": "C",
            "text": "静态方法上"
          },
          {
            "key": "D",
            "text": "成员变量上"
          },
          {
            "key": "E",
            "text": "接口上"
          }
        ],
        "answer": [
          "A",
          "B",
          "C",
          "E"
        ]
      },
      {
        "no": 40,
        "origId": 52,
        "tag": "集合框架",
        "stem": "Java的集合框架是数据结构的重要体现，以下哪些接口是Java集合框架中的主要组成部分？",
        "options": [
          {
            "key": "A",
            "text": "java.util.Collection"
          },
          {
            "key": "B",
            "text": "java.util.List"
          },
          {
            "key": "C",
            "text": "java.util.Set"
          },
          {
            "key": "D",
            "text": "java.util.Map"
          }
        ],
        "answer": [
          "A",
          "B",
          "C",
          "D"
        ]
      },
      {
        "no": 41,
        "origId": 54,
        "tag": "集合框架",
        "stem": "下列关于集合类描述正确的是()",
        "options": [
          {
            "key": "A",
            "text": "ArrayList和LinkedList均实现了List接口"
          },
          {
            "key": "B",
            "text": "ArrayList的查询速度比LinkedList快"
          },
          {
            "key": "C",
            "text": "添加和删除元素时,ArrayList的表现更佳"
          },
          {
            "key": "D",
            "text": "HashMap实现Map接口,它允许任何类型的键和值对象,并允许将null用作键或值"
          }
        ],
        "answer": [
          "A",
          "B",
          "D"
        ]
      },
      {
        "no": 42,
        "origId": 42,
        "tag": "IO流",
        "stem": "关于 Java I/O 字节流与字符流，以下描述正确的有:",
        "options": [
          {
            "key": "A",
            "text": "InputStream 和 OutputStream 是所有字节输入输出流的抽象基类。"
          },
          {
            "key": "B",
            "text": "字符流处理文本数据时，内部会进行字节到字符的转换。"
          },
          {
            "key": "C",
            "text": "FileReader 和 FileWriter 可以直接读写二进制文件。"
          },
          {
            "key": "D",
            "text": "字节流适用于处理所有类型的文件，包括文本和二进制。"
          }
        ],
        "answer": [
          "A",
          "B",
          "D"
        ]
      },
      {
        "no": 43,
        "origId": 44,
        "tag": "File类",
        "stem": "关于 Java 中的 File 类，以下哪些说法是正确的?",
        "options": [
          {
            "key": "A",
            "text": "File 对象可以表示文件或目录。"
          },
          {
            "key": "B",
            "text": "File 类可以直接用于读写文件内容。"
          },
          {
            "key": "C",
            "text": "File 类的 delete() 方法可以删除非空目录。"
          },
          {
            "key": "D",
            "text": "File 类的 listFiles() 方法可以返回一个文件和目录数组。"
          }
        ],
        "answer": [
          "A",
          "D"
        ]
      },
      {
        "no": 44,
        "origId": 45,
        "tag": "IO流",
        "stem": "以下哪些属于 Java I/O 流中的缓冲流?",
        "options": [
          {
            "key": "A",
            "text": "BufferedInputStream"
          },
          {
            "key": "B",
            "text": "BufferedReader"
          },
          {
            "key": "C",
            "text": "DataInputStream"
          },
          {
            "key": "D",
            "text": "BufferedWriter"
          }
        ],
        "answer": [
          "A",
          "B",
          "D"
        ]
      },
      {
        "no": 45,
        "origId": 57,
        "tag": "IO流",
        "stem": "关于Java中利用FileOutputStream类和FileWriter类写数据，哪些说法是正确的？（ ）",
        "options": [
          {
            "key": "A",
            "text": "FileOutputStream是字节流，以字节或字节数组为单位写出数据"
          },
          {
            "key": "B",
            "text": "FileWriter是字符流，以字符或字符数组为单位写出数据"
          },
          {
            "key": "C",
            "text": "它们的write方法都有多种重载形式"
          },
          {
            "key": "D",
            "text": "用数组写出数据的效率比单个字符（节）写出数据，效率要高得多。"
          }
        ],
        "answer": [
          "A",
          "B",
          "C",
          "D"
        ]
      },
      {
        "no": 46,
        "origId": 61,
        "tag": "多线程",
        "stem": "下列属于Thread类的常用方法的有（ ）",
        "options": [
          {
            "key": "A",
            "text": "start()"
          },
          {
            "key": "B",
            "text": "run()"
          },
          {
            "key": "C",
            "text": "sleep(long millis)"
          },
          {
            "key": "D",
            "text": "currentThread()"
          },
          {
            "key": "E",
            "text": "getName()"
          }
        ],
        "answer": [
          "A",
          "B",
          "C",
          "D",
          "E"
        ]
      },
      {
        "no": 47,
        "origId": 64,
        "tag": "多线程同步",
        "stem": "解决线程安全问题的线程同步方式包括（ ）",
        "options": [
          {
            "key": "A",
            "text": "同步代码块"
          },
          {
            "key": "B",
            "text": "同步方法"
          },
          {
            "key": "C",
            "text": "静态同步方法"
          },
          {
            "key": "D",
            "text": "Lock接口"
          },
          {
            "key": "E",
            "text": "yield()方法"
          }
        ],
        "answer": [
          "A",
          "B",
          "C",
          "D"
        ]
      },
      {
        "no": 48,
        "origId": 67,
        "tag": "线程通信",
        "stem": "下列属于线程通讯方法的有（ ）",
        "options": [
          {
            "key": "A",
            "text": "wait()"
          },
          {
            "key": "B",
            "text": "notify()"
          },
          {
            "key": "C",
            "text": "notifyAll()"
          },
          {
            "key": "D",
            "text": "sleep()"
          },
          {
            "key": "E",
            "text": "join()"
          }
        ],
        "answer": [
          "A",
          "B",
          "C"
        ]
      },
      {
        "no": 49,
        "origId": 72,
        "tag": "网络编程",
        "stem": "Java 中InetAddress类的常用方法有( )",
        "options": [
          {
            "key": "A",
            "text": "getByName(String host):根据主机名或 IP 地址字符串获取InetAddress对象"
          },
          {
            "key": "B",
            "text": "getHostAddress():返回 IP 地址的字符串形式"
          },
          {
            "key": "C",
            "text": "getHostName():返回主机名"
          },
          {
            "key": "D",
            "text": "isReachable(int timeout):测试是否能在指定超时时间内到达该 IP 地址对应的主机"
          }
        ],
        "answer": [
          "A",
          "B",
          "C",
          "D"
        ]
      },
      {
        "no": 50,
        "origId": 73,
        "tag": "网络编程",
        "stem": "下列属于 UDP 协议特点的有( )",
        "options": [
          {
            "key": "A",
            "text": "无连接，发送数据前无需建立连接"
          },
          {
            "key": "B",
            "text": "传输过程中不保证数据的可靠性(可能丢失、乱序)"
          },
          {
            "key": "C",
            "text": "传输效率高，开销小"
          },
          {
            "key": "D",
            "text": "适合传输实时性要求高的数据(如视频通话、语音聊天)"
          }
        ],
        "answer": [
          "A",
          "B",
          "C",
          "D"
        ]
      }
    ],
    "fills": [
      {
        "no": 51,
        "origId": 14,
        "tag": "构造方法",
        "stem": "当一个类中没有定义任何构造方法时，Java 编译器会自动生成一个 ____ 构造方法。",
        "blanks": [
          [
            "无参",
            "默认无参",
            "缺省",
            "默认"
          ]
        ],
        "displayAnswer": "(1) 无参"
      },
      {
        "no": 52,
        "origId": 17,
        "tag": "封装",
        "stem": "____ 是面向对象的三大特性之一，指将对象的属性和行为隐藏起来，仅对外提供公共的访问方式，以保护数据的安全性。",
        "blanks": [
          [
            "封装",
            "封装性"
          ]
        ],
        "displayAnswer": "(1) 封装"
      },
      {
        "no": 53,
        "origId": 11,
        "tag": "程序填空 · OOP",
        "stem": "以下程序定义了一个 Student 类，包含姓名和年龄属性，请补全构造方法中的两处空位：",
        "blanks": [
          [
            "name = n",
            "this.name = n",
            "name=n",
            "this.name=n",
            "name = n;",
            "this.name = n;"
          ],
          [
            "age = a",
            "this.age = a",
            "age=a",
            "this.age=a",
            "age = a;",
            "this.age = a;"
          ]
        ],
        "displayAnswer": "(1) name = n（或 this.name = n）；(2) age = a（或 this.age = a）",
        "code": "public class Student {\n    private String name;\n    private int age;\n\n    // 构造方法，初始化姓名和年龄\n    public Student(String n, int a) {\n        ____; // (1) 初始化 name\n        ____; // (2) 初始化 age\n    }\n\n    public static void main(String[] args) {\n        Student s = new Student(\"张三\", 18);\n    }\n}"
      },
      {
        "no": 54,
        "origId": 7,
        "tag": "代码阅读 · 循环",
        "stem": "阅读下面的程序，写出运行结果：",
        "blanks": [
          [
            "sum = 2500",
            "sum=2500",
            "2500"
          ]
        ],
        "displayAnswer": "(1) sum = 2500",
        "code": "public class Test {\n    public static void main(String[] args) {\n        int sum = 0;\n        for (int i = 1; i <= 100; i++) {\n            if (i % 2 == 0) {\n                continue;\n            }\n            sum += i;\n        }\n        System.out.println(\"sum = \" + sum);\n    }\n}",
        "afterCode": "以上代码运行的结果为："
      },
      {
        "no": 55,
        "origId": 9,
        "tag": "代码阅读 · 数组",
        "stem": "阅读下面的程序，写出运行结果：",
        "blanks": [
          [
            "5"
          ]
        ],
        "displayAnswer": "(1) 5",
        "code": "public class Test {\n    public static void main(String[] args) {\n        int[][] arr = { { 1, 2, 3 }, { 4, 5, 6 } };\n        System.out.println(arr[1][1]);\n    }\n}",
        "afterCode": "以上代码运行的结果为："
      }
    ],
    "judges": [
      {
        "no": 56,
        "origId": 1,
        "tag": "Java基础",
        "stem": "在 Java 中，语法错误会在程序运行时被检测出来。",
        "answer": false
      },
      {
        "no": 57,
        "origId": 5,
        "tag": "流程控制",
        "stem": "顺序结构中，语句按照书写顺序依次执行，不能跳越执行。",
        "answer": true
      },
      {
        "no": 58,
        "origId": 9,
        "tag": "数组",
        "stem": "下标是用于指出数组中某个元素位置的数字。",
        "answer": true
      },
      {
        "no": 59,
        "origId": 17,
        "tag": "数组",
        "stem": "数组中有length()这个方法，如array.length()表示数组array中元素的个数",
        "answer": false
      },
      {
        "no": 60,
        "origId": 57,
        "tag": "字符串",
        "stem": "Java中的String类是不可变的。",
        "answer": true
      },
      {
        "no": 61,
        "origId": 19,
        "tag": "面向对象",
        "stem": "类和对象的关系是抽象与具体的关系，对象是类的实例。",
        "answer": true
      },
      {
        "no": 62,
        "origId": 20,
        "tag": "变量作用域",
        "stem": "成员变量和局部变量可以重名，在方法中访问时，默认访问局部变量。",
        "answer": true
      },
      {
        "no": 63,
        "origId": 27,
        "tag": "构造方法",
        "stem": "构造方法可以被继承。",
        "answer": false
      },
      {
        "no": 64,
        "origId": 34,
        "tag": "接口",
        "stem": "接口中定义的变量默认是public static final型,且必须赋初值。",
        "answer": true
      },
      {
        "no": 65,
        "origId": 43,
        "tag": "异常处理",
        "stem": "若异常发生时，它没有捕获，后续的程序不受任何影响，依然能正常执行。",
        "answer": false
      },
      {
        "no": 66,
        "origId": 47,
        "tag": "异常处理",
        "stem": "在异常处理中，有try语句就必须出现catch语句。",
        "answer": false
      },
      {
        "no": 67,
        "origId": 65,
        "tag": "集合框架",
        "stem": "HashSet中的元素是有序的。",
        "answer": false
      },
      {
        "no": 68,
        "origId": 71,
        "tag": "集合框架",
        "stem": "使用foreach循环遍历集合时，可以安全地删除集合中的元素。",
        "answer": false
      },
      {
        "no": 69,
        "origId": 76,
        "tag": "多线程",
        "stem": "实现Runnable接口创建线程，避免了继承Thread类的单继承局限性，更为常用。",
        "answer": true
      },
      {
        "no": 70,
        "origId": 86,
        "tag": "网络编程",
        "stem": "在 TCP 通信中，当客户端与服务器断开连接时，会进行四次挥手操作，以确保双方都能正确释放资源。",
        "answer": true
      }
    ],
    "programmings": [
      {
        "no": 71,
        "origId": 16,
        "tag": "流程控制 · switch",
        "title": "月份天数判断（switch 分支与输入校验）",
        "stem": "编写一个 Java 程序，从键盘上获取用户输入的一个月份（1 - 12），然后使用 switch 语句判断该月份对应的天数并输出。\n\n输入要求：\n程序运行时直接输入一个整数表示月份；若输入无效（如非整数、小于 1 或大于 12 的数），程序需要给出相应的错误提示。\n\n输出要求：\n1. 月份有效时输出该月天数（2 月默认按平年 28 天处理），格式如：3月有31天。\n2. 月份无效时输出：输入的月份不合法，请输入 1 - 12 之间的整数\n\n示例运行：\n输入：3   → 输出：3月有31天\n输入：2   → 输出：2月有28天\n输入：13  → 输出：输入的月份不合法，请输入 1 - 12 之间的整数",
        "answerCode": "import java.util.Scanner;\n\npublic class MonthDays {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        if (!scanner.hasNextInt()) {\n            System.out.println(\"输入的月份不合法，请输入 1 - 12 之间的整数\");\n            scanner.close();\n            return;\n        }\n        int month = scanner.nextInt();\n        scanner.close();\n        if (month >= 1 && month <= 12) {\n            int day;\n            switch (month) {\n                case 1:\n                case 3:\n                case 5:\n                case 7:\n                case 8:\n                case 10:\n                case 12:\n                    day = 31;\n                    break;\n                case 2:\n                    day = 28;\n                    break;\n                default:\n                    day = 30;\n            }\n            System.out.println(month + \"月有\" + day + \"天\");\n        } else {\n            System.out.println(\"输入的月份不合法，请输入 1 - 12 之间的整数\");\n        }\n    }\n}"
      },
      {
        "no": 72,
        "origId": 41,
        "tag": "抽象类与多态",
        "title": "形状面积计算（抽象类与多态）",
        "stem": "创建一个 Shape 抽象类作为父类，包含计算面积的抽象方法 getArea()；再创建 Rectangle 类和 Circle 类继承 Shape 类，分别实现各自的面积计算。\n\n要求：\n1. Shape 类定义抽象方法 double getArea()；\n2. Rectangle 类包含 length 和 width 属性（分别为 5.0 和 3.0），面积 = 长 × 宽；\n3. Circle 类包含 radius 属性（值为 2.0），面积 = π × 半径²（π 取 3.14）；\n4. 在 main 方法中利用多态创建对象并输出面积。\n\n输入样例：无\n输出样例：\n矩形面积: 15.0\n圆形面积: 12.56",
        "answerCode": "abstract class Shape {\n    public abstract double getArea();\n}\n\nclass Rectangle extends Shape {\n    private double length = 5.0;\n    private double width = 3.0;\n\n    @Override\n    public double getArea() {\n        return length * width;\n    }\n}\n\nclass Circle extends Shape {\n    private double radius = 2.0;\n\n    @Override\n    public double getArea() {\n        return 3.14 * radius * radius;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Shape rect = new Rectangle();\n        Shape circle = new Circle();\n        System.out.println(\"矩形面积: \" + rect.getArea());\n        System.out.println(\"圆形面积: \" + circle.getArea());\n    }\n}"
      }
    ]
  },
  {
    "id": "paper-b",
    "title": "期末模拟卷 B",
    "subtitle": "进阶提分 · 易错辨析与接口实战",
    "focus": "与卷 A 144 题全程零重复，同样严格按 72 题 / 100 分结构组卷，强化类型转换陷阱、switch 穿透、finally 执行顺序、序列化与缓冲流、死锁、TCP 三次握手及接口多态编程。",
    "totalScore": 100,
    "totalQuestions": 72,
    "singles": [
      {
        "no": 1,
        "origId": 14,
        "tag": "Java基础",
        "stem": "Java 实现跨平台特性的核心是( )",
        "options": [
          {
            "key": "A",
            "text": "JDK(Java 开发工具包)"
          },
          {
            "key": "B",
            "text": "字节码(.class 文件)和 JVM(Java 虚拟机)"
          },
          {
            "key": "C",
            "text": "JRE(Java 运行环境)"
          },
          {
            "key": "D",
            "text": "Java 编译器(javac)"
          }
        ],
        "answer": "B"
      },
      {
        "no": 2,
        "origId": 46,
        "tag": "数据类型",
        "stem": "以下关于 Java 数据类型的说法，错误的是( )",
        "options": [
          {
            "key": "A",
            "text": "int类型占 4 个字节，取值范围是-2^31到2^31-1"
          },
          {
            "key": "B",
            "text": "char类型占 2 个字节，可以存储汉字"
          },
          {
            "key": "C",
            "text": "float类型的精度比double类型高"
          },
          {
            "key": "D",
            "text": "boolean类型只有true和false两个值，不能用 0 或 1 表示"
          }
        ],
        "answer": "C"
      },
      {
        "no": 3,
        "origId": 60,
        "tag": "数据类型",
        "stem": "下列代码编译时会（ ）",
        "options": [
          {
            "key": "A",
            "text": "正常运行s=2"
          },
          {
            "key": "B",
            "text": "编译报错"
          },
          {
            "key": "C",
            "text": "运行异常"
          },
          {
            "key": "D",
            "text": "s=1"
          }
        ],
        "answer": "B",
        "code": "short s = 1;\ns = s + 1;"
      },
      {
        "no": 4,
        "origId": 64,
        "tag": "运算符",
        "stem": "下列代码执行后的输出结果是（ ）",
        "options": [
          {
            "key": "A",
            "text": "1020Java"
          },
          {
            "key": "B",
            "text": "30Java"
          },
          {
            "key": "C",
            "text": "Java30"
          },
          {
            "key": "D",
            "text": "编译报错"
          }
        ],
        "answer": "B",
        "code": "System.out.println(10 + 20 + \"Java\");"
      },
      {
        "no": 5,
        "origId": 93,
        "tag": "流程控制",
        "stem": "阅读下列 Java 代码，分析其执行的结果是（ ）",
        "options": [
          {
            "key": "A",
            "text": "cd"
          },
          {
            "key": "B",
            "text": "c"
          },
          {
            "key": "C",
            "text": "b"
          },
          {
            "key": "D",
            "text": "a"
          }
        ],
        "answer": "A",
        "code": "public class Demo {\n    public static void main(String[] args) {\n        char ch = 'c';\n        switch (ch) {\n            case 'a':\n                System.out.print(\"a\");\n                break;\n            case 'b':\n                System.out.print(\"ab\");\n            case 'c':\n                System.out.print(\"c\");\n            default:\n                System.out.print(\"d\");\n        }\n    }\n}"
      },
      {
        "no": 6,
        "origId": 102,
        "tag": "数组",
        "stem": "下面哪一项是合法的 Java 二维数组初始化语句()",
        "options": [
          {
            "key": "A",
            "text": "int a[2][] = {{1, 2}, {3, 4}};"
          },
          {
            "key": "B",
            "text": "float a[2][2] = {0};"
          },
          {
            "key": "C",
            "text": "int a[][] = {{1, 2}, {3, 4}, {1}, {4, 5, 6, 7}};"
          },
          {
            "key": "D",
            "text": "float b[2][2] = {1.12, 3.45, 8.36, 0.4};"
          }
        ],
        "answer": "C"
      },
      {
        "no": 7,
        "origId": 103,
        "tag": "数组",
        "stem": "下面程序的运行结果是（ ）",
        "options": [
          {
            "key": "A",
            "text": "60"
          },
          {
            "key": "B",
            "text": "20"
          },
          {
            "key": "C",
            "text": "30"
          },
          {
            "key": "D",
            "text": "50"
          }
        ],
        "answer": "C",
        "code": "public static void main(String[] args) {\n    int x = 30;\n    int[] numbers = new int[x];\n    x = 60;\n    System.out.println(numbers.length);\n}"
      },
      {
        "no": 8,
        "origId": 248,
        "tag": "字符串",
        "stem": "下列代码的输出结果是（ ）",
        "options": [
          {
            "key": "A",
            "text": "ABCABC"
          },
          {
            "key": "B",
            "text": "ABCabc"
          },
          {
            "key": "C",
            "text": "abcABC"
          },
          {
            "key": "D",
            "text": "abcabc"
          }
        ],
        "answer": "B",
        "code": "String s = \"ABCabc\";\ns.toUpperCase();\nSystem.out.println(s);"
      },
      {
        "no": 9,
        "origId": 122,
        "tag": "面向对象",
        "stem": "类的成员变量如果未手动初始化，会被赋予默认值。下列类型的默认值不是 0 的是( )",
        "options": [
          {
            "key": "A",
            "text": "int"
          },
          {
            "key": "B",
            "text": "double"
          },
          {
            "key": "C",
            "text": "boolean"
          },
          {
            "key": "D",
            "text": "long"
          }
        ],
        "answer": "C"
      },
      {
        "no": 10,
        "origId": 134,
        "tag": "面向对象",
        "stem": "下列关于 Java 中成员变量和局部变量的区别，说法错误的是( )",
        "options": [
          {
            "key": "A",
            "text": "成员变量定义在类中，局部变量定义在方法或代码块中"
          },
          {
            "key": "B",
            "text": "成员变量有默认初始值，局部变量没有默认初始值"
          },
          {
            "key": "C",
            "text": "成员变量的作用域是整个类，局部变量的作用域仅限于定义它的方法或代码块"
          },
          {
            "key": "D",
            "text": "成员变量和局部变量都可以用static关键字修饰"
          }
        ],
        "answer": "D"
      },
      {
        "no": 11,
        "origId": 187,
        "tag": "面向对象",
        "stem": "在 Java 中，关于方法重写(Override)的规则，下列说法正确的是( )",
        "options": [
          {
            "key": "A",
            "text": "子类重写的方法的访问权限可以比父类中被重写的方法的访问权限低"
          },
          {
            "key": "B",
            "text": "子类重写的方法的返回值类型可以与父类中被重写的方法的返回值类型任意不同"
          },
          {
            "key": "C",
            "text": "子类重写的方法的参数列表必须与父类中被重写的方法的参数列表完全一致"
          },
          {
            "key": "D",
            "text": "父类中的静态方法可以被子类重写为非静态方法"
          }
        ],
        "answer": "C"
      },
      {
        "no": 12,
        "origId": 188,
        "tag": "面向对象",
        "stem": "下列关于 Java 中this和super关键字的用法，说法错误的是( )",
        "options": [
          {
            "key": "A",
            "text": "this关键字可以用于指代当前对象，访问当前对象的成员变量和成员方法"
          },
          {
            "key": "B",
            "text": "super关键字可以用于指代父类对象，访问父类的成员变量和成员方法"
          },
          {
            "key": "C",
            "text": "this()可以用于在一个构造方法中调用当前类的另一个构造方法，必须放在构造方法的第一行"
          },
          {
            "key": "D",
            "text": "super()可以用于在子类构造方法中调用父类的构造方法，必须放在子类构造方法的最后一行"
          }
        ],
        "answer": "D"
      },
      {
        "no": 13,
        "origId": 228,
        "tag": "异常处理",
        "stem": "以下代码中，finally 块的执行情况是（ ）",
        "options": [
          {
            "key": "A",
            "text": "finally 块不会执行"
          },
          {
            "key": "B",
            "text": "finally 块会执行，并且在 catch 块返回前执行"
          },
          {
            "key": "C",
            "text": "finally 块会执行，并且在 catch 块返回后执行"
          },
          {
            "key": "D",
            "text": "编译错误"
          }
        ],
        "answer": "B",
        "code": "public static void main(String[] args) {\n    try {\n        int a = 10 / 0;\n        System.out.println(\"try block\");\n    } catch (ArithmeticException e) {\n        System.out.println(\"catch block\");\n        return;\n    } finally {\n        System.out.println(\"finally block\");\n    }\n}"
      },
      {
        "no": 14,
        "origId": 229,
        "tag": "集合与异常",
        "stem": "以下代码会抛出什么异常？（ ）",
        "options": [
          {
            "key": "A",
            "text": "NullPointerException"
          },
          {
            "key": "B",
            "text": "ArrayIndexOutOfBoundsException"
          },
          {
            "key": "C",
            "text": "UnsupportedOperationException"
          },
          {
            "key": "D",
            "text": "ConcurrentModificationException"
          }
        ],
        "answer": "C",
        "code": "List<String> list = Arrays.asList(\"a\", \"b\", \"c\");\nlist.add(\"d\");"
      },
      {
        "no": 15,
        "origId": 276,
        "tag": "集合框架",
        "stem": "以下哪个接口没有实现Collection接口？",
        "options": [
          {
            "key": "A",
            "text": "Set"
          },
          {
            "key": "B",
            "text": "List"
          },
          {
            "key": "C",
            "text": "Map"
          },
          {
            "key": "D",
            "text": "Queue"
          }
        ],
        "answer": "C"
      },
      {
        "no": 16,
        "origId": 283,
        "tag": "集合框架",
        "stem": "以下代码的输出结果是什么？（ ）",
        "options": [
          {
            "key": "A",
            "text": "1"
          },
          {
            "key": "B",
            "text": "3"
          },
          {
            "key": "C",
            "text": "null"
          },
          {
            "key": "D",
            "text": "编译错误"
          }
        ],
        "answer": "B",
        "code": "Map<String, Integer> map = new HashMap<>();\nmap.put(\"a\", 1);\nmap.put(\"b\", 2);\nmap.put(\"a\", 3);\nSystem.out.println(map.get(\"a\"));"
      },
      {
        "no": 17,
        "origId": 315,
        "tag": "IO流",
        "stem": "下面的 Java 程序创建了一个文件输出流对象，用来向文件 test.txt 中输出数据。假设程序当前目录下不存在文件 test.txt，编译后将该程序运行 3 次，则文件 test.txt 最后的内容是？（ ）",
        "options": [
          {
            "key": "A",
            "text": "运行错误"
          },
          {
            "key": "B",
            "text": "ABCDE"
          },
          {
            "key": "C",
            "text": "ABCDEABCDE"
          },
          {
            "key": "D",
            "text": "ABCDEABCDEABCDE"
          }
        ],
        "answer": "D",
        "code": "import java.io.*;\n\npublic class Test {\n    public static void main(String[] args) {\n        try {\n            String s = \"ABCDE\";\n            byte[] b = s.getBytes();\n            FileOutputStream file = new FileOutputStream(\"test.txt\", true);\n            file.write(b);\n            file.close();\n        } catch (IOException e) {\n            System.out.println(e.toString());\n        }\n    }\n}"
      },
      {
        "no": 18,
        "origId": 335,
        "tag": "多线程",
        "stem": "下列关于sleep()方法和yield()方法的区别，说法错误的是（ ）",
        "options": [
          {
            "key": "A",
            "text": "sleep()使当前线程进入被阻塞状态，yield()将当前线程转入暂停执行状态"
          },
          {
            "key": "B",
            "text": "即使没有其他等待运行的线程，sleep()的线程也会等待指定时间"
          },
          {
            "key": "C",
            "text": "如果没有其他等待执行的线程，yield()的线程会马上恢复执行"
          },
          {
            "key": "D",
            "text": "sleep()和yield()都会将优先级相同或更高的线程运行"
          }
        ],
        "answer": "D"
      },
      {
        "no": 19,
        "origId": 365,
        "tag": "网络编程",
        "stem": "下列关于 TCP 三次握手的说法，正确的是( )",
        "options": [
          {
            "key": "A",
            "text": "三次握手是在客户端和服务器建立连接之后进行的"
          },
          {
            "key": "B",
            "text": "三次握手的目的是确保双方都能正确接收和发送数据"
          },
          {
            "key": "C",
            "text": "三次握手过程中，只有服务器会发送确认信息"
          },
          {
            "key": "D",
            "text": "以上说法都错误"
          }
        ],
        "answer": "B"
      },
      {
        "no": 20,
        "origId": 414,
        "tag": "数组与算法",
        "stem": "【动态规划】关于下列程序，哪一项叙述是正确的？（ ）",
        "options": [
          {
            "key": "A",
            "text": "print方法是静态方法，方法体内不能用new int[n]动态创建数组"
          },
          {
            "key": "B",
            "text": "因为形参n的值不确定，所以int ah[ ] = new int[n];语句有编译错误"
          },
          {
            "key": "C",
            "text": "程序无编译错误，功能是输出n行的杨辉三角形"
          },
          {
            "key": "D",
            "text": "程序无编译错误，功能是输出n行的下三角矩阵，每行从第一个数是1，第二个数开始每个数是前两个数之和"
          }
        ],
        "answer": "C",
        "code": "static void print(int n) {\n    int[] ah = new int[n];\n    ah[0] = 1;\n    System.out.println(ah[0]);\n    for (int i = 2; i <= n; i++) {\n        ah[i - 1] = 1;\n        for (int j = i - 2; j > 0; j--)\n            ah[j] = ah[j] + ah[j - 1];\n        for (int j = 0; j < i; j++)\n            System.out.print(ah[j] + \" \");\n        System.out.println();\n    }\n}"
      }
    ],
    "multiples": [
      {
        "no": 21,
        "origId": 2,
        "tag": "数组与初始化",
        "stem": "下面错误的初始化语句是()",
        "options": [
          {
            "key": "A",
            "text": "char str[]=\"hello\";"
          },
          {
            "key": "B",
            "text": "char str[100]=\"hello\";"
          },
          {
            "key": "C",
            "text": "char str[]={'h','e','l','l','o'};"
          },
          {
            "key": "D",
            "text": "char str[]={'hello'};"
          }
        ],
        "answer": [
          "A",
          "B",
          "D"
        ]
      },
      {
        "no": 22,
        "origId": 4,
        "tag": "流程控制",
        "stem": "关于分支结构，以下说法正确的有( )",
        "options": [
          {
            "key": "A",
            "text": "if语句可以没有else部分"
          },
          {
            "key": "B",
            "text": "多个elif可以同时被执行"
          },
          {
            "key": "C",
            "text": "else部分总是在所有条件都不满足时执行"
          },
          {
            "key": "D",
            "text": "分支结构可以嵌套使用"
          }
        ],
        "answer": [
          "A",
          "C",
          "D"
        ]
      },
      {
        "no": 23,
        "origId": 6,
        "tag": "递归",
        "stem": "以下关于递归的说法，正确的有( )",
        "options": [
          {
            "key": "A",
            "text": "递归可能会导致栈溢出"
          },
          {
            "key": "B",
            "text": "所有递归算法都可以转换为非递归算法"
          },
          {
            "key": "C",
            "text": "递归算法通常比迭代算法更高效"
          },
          {
            "key": "D",
            "text": "递归算法的可读性通常较好"
          }
        ],
        "answer": [
          "A",
          "B",
          "D"
        ]
      },
      {
        "no": 24,
        "origId": 41,
        "tag": "输入输出",
        "stem": "Java中，Scanner类中获取下一个输入信息的方法有",
        "options": [
          {
            "key": "A",
            "text": "next()"
          },
          {
            "key": "B",
            "text": "nextInt()"
          },
          {
            "key": "C",
            "text": "nextLine()"
          },
          {
            "key": "D",
            "text": "nextString()"
          }
        ],
        "answer": [
          "A",
          "B",
          "C"
        ]
      },
      {
        "no": 25,
        "origId": 9,
        "tag": "数组",
        "stem": "关于Java数组的长度和属性，以下哪些说法是正确的？",
        "options": [
          {
            "key": "A",
            "text": "数组的length属性表示数组中元素的数量"
          },
          {
            "key": "B",
            "text": "数组创建后，其length属性可以改变"
          },
          {
            "key": "C",
            "text": "可以使用arr.size()方法获取数组长度"
          },
          {
            "key": "D",
            "text": "多维数组的length属性返回第一维的长度"
          }
        ],
        "answer": [
          "A",
          "D"
        ]
      },
      {
        "no": 26,
        "origId": 11,
        "tag": "数组",
        "stem": "关于Java中的多维数组，以下哪些说法是正确的？",
        "options": [
          {
            "key": "A",
            "text": "多维数组实际上是数组的数组"
          },
          {
            "key": "B",
            "text": "多维数组的每一行必须有相同的长度"
          },
          {
            "key": "C",
            "text": "可以创建不规则数组（每行长度不同）"
          },
          {
            "key": "D",
            "text": "二维数组可以使用arr[i][j]的方式访问元素"
          }
        ],
        "answer": [
          "A",
          "C",
          "D"
        ]
      },
      {
        "no": 27,
        "origId": 39,
        "tag": "Java基础",
        "stem": "下面那些可以实现换行输出()",
        "options": [
          {
            "key": "A",
            "text": "System.out.println();"
          },
          {
            "key": "B",
            "text": "System.out.print();"
          },
          {
            "key": "C",
            "text": "System.out.print(\"\\n\");"
          },
          {
            "key": "D",
            "text": "System.out.print(\"\\t\");"
          }
        ],
        "answer": [
          "A",
          "C"
        ]
      },
      {
        "no": 28,
        "origId": 40,
        "tag": "字符串",
        "stem": "关于String类的描述，正确的有( )",
        "options": [
          {
            "key": "A",
            "text": "String是不可变类"
          },
          {
            "key": "B",
            "text": "StringBuffer是线程安全的"
          },
          {
            "key": "C",
            "text": "\"abc\" + \"def\" 会创建新的String对象"
          },
          {
            "key": "D",
            "text": "String可以被继承"
          },
          {
            "key": "E",
            "text": "使用equals()方法比较字符串内容"
          }
        ],
        "answer": [
          "A",
          "B",
          "C",
          "E"
        ]
      },
      {
        "no": 29,
        "origId": 14,
        "tag": "面向对象",
        "stem": "下列有关匿名对象的说法，正确的有()",
        "options": [
          {
            "key": "A",
            "text": "匿名对象只能继承一个类或实现一个接口"
          },
          {
            "key": "B",
            "text": "匿名对象可以有构造函数"
          },
          {
            "key": "C",
            "text": "匿名对象不能被重复构造"
          },
          {
            "key": "D",
            "text": "每个匿名对象都具有独一无二的类型"
          }
        ],
        "answer": [
          "A",
          "C",
          "D"
        ]
      },
      {
        "no": 30,
        "origId": 17,
        "tag": "访问修饰符",
        "stem": "下列关于访问修饰符的权限从高到低排序，正确的有( )",
        "options": [
          {
            "key": "A",
            "text": "public > protected > default > private"
          },
          {
            "key": "B",
            "text": "public > default > protected > private"
          },
          {
            "key": "C",
            "text": "private < default < protected < public"
          },
          {
            "key": "D",
            "text": "protected < public < default < private"
          },
          {
            "key": "E",
            "text": "private < protected < default < public"
          }
        ],
        "answer": [
          "A",
          "C"
        ]
      },
      {
        "no": 31,
        "origId": 20,
        "tag": "继承与多态",
        "stem": "在类的继承关系中，下列说法正确的是:()",
        "options": [
          {
            "key": "A",
            "text": "子类属性与父类属性重名，子类对象调用该属性体现的是父类的属性值。"
          },
          {
            "key": "B",
            "text": "子类属性与父类属性重名，子类对象调用该属性体现的是子类的属性值。"
          },
          {
            "key": "C",
            "text": "子类方法覆盖父类方法，子类对象调用该方法时执行的是父类的方法体。"
          },
          {
            "key": "D",
            "text": "子类方法覆盖父类方法，子类对象调用该方法时执行的是子类的方法体。"
          }
        ],
        "answer": [
          "B",
          "D"
        ]
      },
      {
        "no": 32,
        "origId": 21,
        "tag": "继承与构造",
        "stem": "关于子类对象的创建过程及使用，下列说法正确的是:()",
        "options": [
          {
            "key": "A",
            "text": "先执行父类的构造方法，再执行子类的构造方法。"
          },
          {
            "key": "B",
            "text": "不执行父类的构造方法，只执行子类的构造方法。"
          },
          {
            "key": "C",
            "text": "子类和父类中有重名的属性时，在子类对象里拥有它们各自的内存空间和属性值。"
          },
          {
            "key": "D",
            "text": "子类和父类中有重名的属性时，在子类对象里对该属性只拥有一份内存空间。"
          }
        ],
        "answer": [
          "A",
          "C"
        ]
      },
      {
        "no": 33,
        "origId": 23,
        "tag": "多态",
        "stem": "在Java中，关于多态的好处有的说法正确的是( )",
        "options": [
          {
            "key": "A",
            "text": "提高了代码的维护性(维护性是由继承保证的)"
          },
          {
            "key": "B",
            "text": "可以当做形式参数，可以接受任意子类对象"
          },
          {
            "key": "C",
            "text": "提高了代码的扩展性(由多态保证)"
          },
          {
            "key": "D",
            "text": "不能访问子类特有的属性和方法"
          }
        ],
        "answer": [
          "A",
          "B",
          "C"
        ]
      },
      {
        "no": 34,
        "origId": 25,
        "tag": "面向对象",
        "stem": "下面关于abstract、final的说法中，不正确的是()。",
        "options": [
          {
            "key": "A",
            "text": "抽象类可以直接调用它的构造方法去实例化一个对象"
          },
          {
            "key": "B",
            "text": "abstract和final可以同时修饰一个类"
          },
          {
            "key": "C",
            "text": "被final修饰的类没有子类"
          },
          {
            "key": "D",
            "text": "抽象类中一定有抽象方法"
          }
        ],
        "answer": [
          "A",
          "B",
          "D"
        ]
      },
      {
        "no": 35,
        "origId": 28,
        "tag": "接口",
        "stem": "以下关于 Java 接口的描述正确的是( )",
        "options": [
          {
            "key": "A",
            "text": "接口中的方法默认是public abstract"
          },
          {
            "key": "B",
            "text": "接口中可以定义构造方法"
          },
          {
            "key": "C",
            "text": "一个类可以实现多个接口"
          },
          {
            "key": "D",
            "text": "接口可以继承另一个接口"
          }
        ],
        "answer": [
          "A",
          "C",
          "D"
        ]
      },
      {
        "no": 36,
        "origId": 33,
        "tag": "异常处理",
        "stem": "下面关于try块的说法错误的是?",
        "options": [
          {
            "key": "A",
            "text": "try块后至少应有一个catch块"
          },
          {
            "key": "B",
            "text": "try块后必须有finally块"
          },
          {
            "key": "C",
            "text": "可能抛出异常的语句应放在try块中"
          },
          {
            "key": "D",
            "text": "对抛出的异常的处理应放在try块中"
          }
        ],
        "answer": [
          "A",
          "B",
          "D"
        ]
      },
      {
        "no": 37,
        "origId": 35,
        "tag": "异常处理",
        "stem": "如果一个方法会产生必检异常，下列说法正确的是?",
        "options": [
          {
            "key": "A",
            "text": "可以不做任何处理"
          },
          {
            "key": "B",
            "text": "可以在方法内部用try-catch语句捕获并处理"
          },
          {
            "key": "C",
            "text": "可以用throws语句声明异常"
          },
          {
            "key": "D",
            "text": "必须在方法内部用try - catch语句捕获并处理，或者用throws语句声明异常"
          }
        ],
        "answer": [
          "B",
          "C",
          "D"
        ]
      },
      {
        "no": 38,
        "origId": 37,
        "tag": "异常处理",
        "stem": "以下有关java.lang.Exception异常类的描述中，正确的是？",
        "options": [
          {
            "key": "A",
            "text": "该类是一个公共类"
          },
          {
            "key": "B",
            "text": "该类是Throwable类的子类"
          },
          {
            "key": "C",
            "text": "该类实现了Throwable接口"
          },
          {
            "key": "D",
            "text": "该类可以序列化"
          }
        ],
        "answer": [
          "A",
          "B",
          "D"
        ]
      },
      {
        "no": 39,
        "origId": 53,
        "tag": "集合框架",
        "stem": "下列属于 Java 容器类(集合框架)的有( )",
        "options": [
          {
            "key": "A",
            "text": "ArrayList"
          },
          {
            "key": "B",
            "text": "HashMap"
          },
          {
            "key": "C",
            "text": "String"
          },
          {
            "key": "D",
            "text": "Thread"
          }
        ],
        "answer": [
          "A",
          "B"
        ]
      },
      {
        "no": 40,
        "origId": 56,
        "tag": "IO流",
        "stem": "在Java中，请判断下列哪些陈述是正确的？",
        "options": [
          {
            "key": "A",
            "text": "FileInputStream类的 seek()方法将用于设置文件的位置"
          },
          {
            "key": "B",
            "text": "FileInputStream类的read()方法用于从一个 FileInputStream流中读取字节"
          },
          {
            "key": "C",
            "text": "FileInputStream类的get()方法用于从一个 FileInputStream流中读取字节"
          },
          {
            "key": "D",
            "text": "一个FileInputStream流对象能使用 close()方法关闭"
          }
        ],
        "answer": [
          "B",
          "D"
        ]
      },
      {
        "no": 41,
        "origId": 83,
        "tag": "JVM与GC",
        "stem": "Java的垃圾自动回收可能发生在什么时候（ ）？",
        "options": [
          {
            "key": "A",
            "text": "内存资源不足"
          },
          {
            "key": "B",
            "text": "程序执行空闲时"
          },
          {
            "key": "C",
            "text": "系统资源占用繁忙时"
          },
          {
            "key": "D",
            "text": "程序执行结束"
          }
        ],
        "answer": [
          "A",
          "B",
          "D"
        ]
      },
      {
        "no": 42,
        "origId": 43,
        "tag": "IO流",
        "stem": "在文件读写操作中，以下哪些流是处理流(也称包装流)，需要依附于节点流才能工作?",
        "options": [
          {
            "key": "A",
            "text": "FileInputStream"
          },
          {
            "key": "B",
            "text": "BufferedReader"
          },
          {
            "key": "C",
            "text": "ObjectOutputStream"
          },
          {
            "key": "D",
            "text": "FileWriter"
          }
        ],
        "answer": [
          "B",
          "C"
        ]
      },
      {
        "no": 43,
        "origId": 46,
        "tag": "对象序列化",
        "stem": "关于 Java 中的对象序列化，以下哪些说法是正确的?",
        "options": [
          {
            "key": "A",
            "text": "序列化可以用于实现对象的持久化存储。"
          },
          {
            "key": "B",
            "text": "序列化可以用于在网络中传输对象。"
          },
          {
            "key": "C",
            "text": "被 static 修饰的成员变量可以被序列化。"
          },
          {
            "key": "D",
            "text": "ObjectInputStream 可以用于从文件中反序列化一个对象。"
          }
        ],
        "answer": [
          "A",
          "B",
          "D"
        ]
      },
      {
        "no": 44,
        "origId": 49,
        "tag": "IO流",
        "stem": "在 Java 中，为了实现文件内容的高效读写，以下哪些流的组合是推荐的?",
        "options": [
          {
            "key": "A",
            "text": "FileReader + FileWriter"
          },
          {
            "key": "B",
            "text": "FileInputStream + FileOutputStream"
          },
          {
            "key": "C",
            "text": "FileReader + BufferedReader"
          },
          {
            "key": "D",
            "text": "FileInputStream + BufferedInputStream"
          }
        ],
        "answer": [
          "C",
          "D"
        ]
      },
      {
        "no": 45,
        "origId": 58,
        "tag": "IO流",
        "stem": "FileInputStream 类的读取数据方法 read 有三种重载形式，关于上述三种读取数据方法，说法正确的是：（ ）",
        "options": [
          {
            "key": "A",
            "text": "read()：返回读取一次得到的字节"
          },
          {
            "key": "B",
            "text": "read(byte[] b)：读取的字节数据放入b数组，返回实际读取到的字节数量"
          },
          {
            "key": "C",
            "text": "read(byte[] b,int off,int len)，从此输入流中读取len个字节到字节数组b中，在目标数组b的偏移量off位置开始存放，返回实际读取到的字节数量"
          },
          {
            "key": "D",
            "text": "后两种利用数组存储读取数据的方式比一个字节一个字节读取数据，读取效率要高很多。"
          }
        ],
        "answer": [
          "A",
          "B",
          "C",
          "D"
        ],
        "code": "public int read() throws IOException\npublic int read(byte[] b) throws IOException\npublic int read(byte[] b, int off, int len) throws IOException"
      },
      {
        "no": 46,
        "origId": 62,
        "tag": "多线程",
        "stem": "实现Runnable接口创建线程的好处包括（ ）",
        "options": [
          {
            "key": "A",
            "text": "避免单继承的局限性"
          },
          {
            "key": "B",
            "text": "符合面向对象思想，将线程对象和线程任务解耦"
          },
          {
            "key": "C",
            "text": "线程任务单独分离出来封装成对象"
          },
          {
            "key": "D",
            "text": "可以方便地实现每个线程执行不同的线程任务操作"
          },
          {
            "key": "E",
            "text": "比继承Thread类效率更高"
          }
        ],
        "answer": [
          "A",
          "B",
          "C",
          "D"
        ]
      },
      {
        "no": 47,
        "origId": 65,
        "tag": "多线程死锁",
        "stem": "下列关于死锁的说法，正确的有（ ）",
        "options": [
          {
            "key": "A",
            "text": "死锁是程序出现无限等待的现象"
          },
          {
            "key": "B",
            "text": "当线程任务中出现多个同步（多个锁），且同步中嵌套其他同步时容易引发死锁"
          },
          {
            "key": "C",
            "text": "死锁可以通过合理的锁顺序避免"
          },
          {
            "key": "D",
            "text": "死锁不会影响程序的正常运行"
          },
          {
            "key": "E",
            "text": "死锁是线程安全的一种正常现象"
          }
        ],
        "answer": [
          "A",
          "B",
          "C"
        ]
      },
      {
        "no": 48,
        "origId": 69,
        "tag": "多线程",
        "stem": "线程的操作包括（ ）",
        "options": [
          {
            "key": "A",
            "text": "启动"
          },
          {
            "key": "B",
            "text": "暂停"
          },
          {
            "key": "C",
            "text": "唤醒"
          },
          {
            "key": "D",
            "text": "加入"
          },
          {
            "key": "E",
            "text": "终止"
          }
        ],
        "answer": [
          "A",
          "B",
          "C",
          "D",
          "E"
        ]
      },
      {
        "no": 49,
        "origId": 71,
        "tag": "网络编程",
        "stem": "关于网络编程中的端口号，下列描述正确的有( )",
        "options": [
          {
            "key": "A",
            "text": "端口号的取值范围是 0-65535"
          },
          {
            "key": "B",
            "text": "0-1023 端口号属于知名端口号，用于标识常用网络服务(如 HTTP 用 80 端口)"
          },
          {
            "key": "C",
            "text": "1024-49151 端口号为动态端口号，可临时分配给客户端应用"
          },
          {
            "key": "D",
            "text": "一个端口号在同一时间只能被一个应用程序的一个进程占用"
          }
        ],
        "answer": [
          "A",
          "B",
          "D"
        ]
      },
      {
        "no": 50,
        "origId": 75,
        "tag": "网络编程",
        "stem": "关于 TCP 协议的特点，下列说法正确的有( )",
        "options": [
          {
            "key": "A",
            "text": "面向连接，通信前需通过 “三次握手” 建立连接"
          },
          {
            "key": "B",
            "text": "可靠传输，通过确认机制、重传机制确保数据不丢失、不重复、有序"
          },
          {
            "key": "C",
            "text": "面向字节流，数据以字节流形式传输"
          },
          {
            "key": "D",
            "text": "通信结束后需通过 “四次挥手” 释放连接"
          }
        ],
        "answer": [
          "A",
          "B",
          "C",
          "D"
        ]
      }
    ],
    "fills": [
      {
        "no": 51,
        "origId": 16,
        "tag": "访问权限",
        "stem": "若类的成员变量被 private 修饰，则只能在 ____ 中直接访问。",
        "blanks": [
          [
            "本类",
            "当前类",
            "该类",
            "此类"
          ]
        ],
        "displayAnswer": "(1) 本类"
      },
      {
        "no": 52,
        "origId": 37,
        "tag": "多线程同步",
        "stem": "在 Java 多线程并发编程中，要确保线程安全，可以使用 synchronized 关键字来修饰方法或代码块；此外，Java 标准库中也提供了更灵活的 ____ 接口及其实现类（如 ReentrantLock），用于实现显式的同步控制。",
        "blanks": [
          [
            "Lock",
            "java.util.concurrent.locks.Lock"
          ]
        ],
        "displayAnswer": "(1) Lock"
      },
      {
        "no": 53,
        "origId": 29,
        "tag": "程序填空 · File",
        "stem": "补全以下程序，使其能够判断指定路径的 test.txt 文件是否存在，如果存在则输出其绝对路径：",
        "blanks": [
          [
            "exists",
            "exists()"
          ],
          [
            "getAbsolutePath",
            "getAbsolutePath()"
          ]
        ],
        "displayAnswer": "(1) exists；(2) getAbsolutePath",
        "code": "import java.io.File;\n\npublic class FileTest {\n    public static void main(String[] args) {\n        File file = new File(\"test.txt\");\n        // (1) 判断文件是否存在\n        if (file.___________()) {\n            System.out.println(\"文件存在！\");\n            // (2) 输出文件的绝对路径\n            System.out.println(\"文件的绝对路径是: \" + file.___________());\n        } else {\n            System.out.println(\"文件不存在！\");\n        }\n    }\n}"
      },
      {
        "no": 54,
        "origId": 6,
        "tag": "代码阅读 · 循环",
        "stem": "阅读下面的程序，写出运行后 x 的值：",
        "blanks": [
          [
            "5",
            "x = 5",
            "x=5"
          ]
        ],
        "displayAnswer": "(1) 5",
        "code": "public class Example {\n    public static void main(String[] args) {\n        int x = 1;\n        do {\n            x++;\n        } while (x <= 4);\n        System.out.println(\"x = \" + x);\n    }\n}",
        "afterCode": "以上代码运行后，x 的值为："
      },
      {
        "no": 55,
        "origId": 25,
        "tag": "代码阅读 · 异常",
        "stem": "阅读下面的程序，依次写出控制台输出的两行结果：",
        "blanks": [
          [
            "进入catch代码块"
          ],
          [
            "进入finally代码块"
          ]
        ],
        "displayAnswer": "(1) 进入catch代码块；(2) 进入finally代码块",
        "code": "public class Test01 {\n    public static void main(String[] args) {\n        try {\n            int x = 2 / 0;\n            System.out.println(x);\n        } catch (Exception e) {\n            System.out.println(\"进入catch代码块\");\n        } finally {\n            System.out.println(\"进入finally代码块\");\n        }\n    }\n}",
        "afterCode": "以上代码运行输出的两行结果依次为："
      }
    ],
    "judges": [
      {
        "no": 56,
        "origId": 3,
        "tag": "Java基础",
        "stem": "Java 源程序编译后生成的是机器码，可直接在任意操作系统运行。",
        "answer": false
      },
      {
        "no": 57,
        "origId": 8,
        "tag": "递归",
        "stem": "递归算法中必须要有递归终止条件，否则会导致无限递归。",
        "answer": true
      },
      {
        "no": 58,
        "origId": 10,
        "tag": "数组",
        "stem": "一个数组可以存放许多不同类型的数值。",
        "answer": false
      },
      {
        "no": 59,
        "origId": 18,
        "tag": "数组",
        "stem": "数组声明后其大小固定。",
        "answer": true
      },
      {
        "no": 60,
        "origId": 55,
        "tag": "字符串",
        "stem": "Java String 类是不可变类，调用 concat () 方法修改字符串时，会创建新的 String 对象，原对象不变。",
        "answer": true
      },
      {
        "no": 61,
        "origId": 26,
        "tag": "封装",
        "stem": "封装就是隐藏对象的属性和实现细节,仅对外提供公有的方法。",
        "answer": true
      },
      {
        "no": 62,
        "origId": 31,
        "tag": "多态",
        "stem": "父类的引用指向自己子类的对象是多态的一种体现形式。",
        "answer": true
      },
      {
        "no": 63,
        "origId": 32,
        "tag": "面向对象",
        "stem": "面向对象的特点主要可以概括为封装性、继承性和重载性。",
        "answer": false
      },
      {
        "no": 64,
        "origId": 36,
        "tag": "接口",
        "stem": "一个类如果实现了接口，就必须重写接口中的所有抽象方法，否则该类必须声明为abstract。",
        "answer": true
      },
      {
        "no": 65,
        "origId": 46,
        "tag": "异常处理",
        "stem": "如果父类中的方法没有声明异常，那么就不能在子类中对其重写时声明异常。",
        "answer": true
      },
      {
        "no": 66,
        "origId": 53,
        "tag": "异常处理",
        "stem": "RuntimeException 是必须显式捕获的异常类型。",
        "answer": false
      },
      {
        "no": 67,
        "origId": 68,
        "tag": "集合框架",
        "stem": "ArrayList插入和删除操作比LinkedList快。",
        "answer": false
      },
      {
        "no": 68,
        "origId": 69,
        "tag": "集合框架",
        "stem": "HashMap可以存储重复的键。",
        "answer": false
      },
      {
        "no": 69,
        "origId": 79,
        "tag": "多线程",
        "stem": "同步代码块中的锁对象可以是任意对象，但多个线程时，要使用同一个锁对象才能保证线程安全。",
        "answer": true
      },
      {
        "no": 70,
        "origId": 85,
        "tag": "网络编程",
        "stem": "UDP 协议是面向连接的，因此在发送数据之前需要先与对方建立连接。",
        "answer": false
      }
    ],
    "programmings": [
      {
        "no": 71,
        "origId": 49,
        "tag": "字符串解析",
        "title": "图书价格汇总（字符串分割与解析）",
        "stem": "假设某图书馆中图书记录的输入格式为：“Java程序设计：34；Web程序设计：56；JSP程序设计：20”（每本书的价格为整数，书名与价格之间为中文冒号“：”，图书之间为中文分号“；”）。\n\n编写一个 Java 程序，接收键盘录入的符合上述格式的图书记录字符串，逐行打印每条图书记录并计算输出所有书目的总价格。\n\n输入样例：\nJava程序设计：34；Web程序设计：56；JSP程序设计：20\n\n输出样例：\nJava程序设计：34\nWeb程序设计：56\nJSP程序设计：20\n总价格为110",
        "answerCode": "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scan = new Scanner(System.in);\n        String line = scan.nextLine();\n        scan.close();\n\n        String[] books = line.split(\"；\");\n        int totalPrice = 0;\n        for (String book : books) {\n            System.out.println(book);\n            int price = Integer.parseInt(book.split(\"：\")[1].trim());\n            totalPrice += price;\n        }\n        System.out.println(\"总价格为\" + totalPrice);\n    }\n}"
      },
      {
        "no": 72,
        "origId": 43,
        "tag": "接口与多态",
        "title": "计算器接口（接口与多态实现）",
        "stem": "创建一个 Calculator 接口，只包含一个抽象方法 int calculate(int a, int b)；再创建 Adder 类和 Multiplier 类分别实现该接口。\n\n要求：\n1. Calculator 接口定义 int calculate(int a, int b)；\n2. Adder 类实现两数相加，Multiplier 类实现两数相乘；\n3. 从控制台输入两个整数，利用接口引用调用实现类，输出两数的和与积。\n\n输入样例：\n5 3\n\n输出样例：\n相加为8\n相乘为15",
        "answerCode": "import java.util.Scanner;\n\ninterface Calculator {\n    int calculate(int a, int b);\n}\n\nclass Adder implements Calculator {\n    @Override\n    public int calculate(int a, int b) {\n        return a + b;\n    }\n}\n\nclass Multiplier implements Calculator {\n    @Override\n    public int calculate(int a, int b) {\n        return a * b;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scan = new Scanner(System.in);\n        int first = scan.nextInt();\n        int second = scan.nextInt();\n        scan.close();\n\n        Calculator adder = new Adder();\n        Calculator multiplier = new Multiplier();\n        System.out.println(\"相加为\" + adder.calculate(first, second));\n        System.out.println(\"相乘为\" + multiplier.calculate(first, second));\n    }\n}"
      }
    ]
  }
];
