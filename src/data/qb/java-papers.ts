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
  explanation?: string;
}

export interface MultipleQuestion {
  no: number;
  origId: number;
  tag: string;
  stem: string;
  code?: string;
  options: ChoiceOption[];
  answer: string[];
  explanation?: string;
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
  explanation?: string;
}

export interface JudgeQuestion {
  no: number;
  origId: number;
  tag: string;
  stem: string;
  answer: boolean;
  explanation?: string;
}

export interface ProgrammingQuestion {
  no: number;
  origId: number;
  tag: string;
  title: string;
  stem: string;
  answerCode: string;
  explanation?: string;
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
        "answer": "C",
        "explanation": "考点：JVM、JRE 与 JDK 的包含关系。三者的正确包含关系是 JDK 包含 JRE，JRE 包含 JVM 和核心类库。C 项将包含关系说反了，JVM 只是 Java 虚拟机，并不包含 JRE，因此该说法错误（选 C）。A、B、D 三项对 JVM 的执行作用、JRE 的运行时环境定位以及 JDK 的开发工具包组成描述均准确无误。"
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
        "answer": "C",
        "explanation": "本题考查 Java 标识符命名规则。标识符只能由字母、数字、下划线 `_` 和美元符 `$` 组成，且不能以数字开头，也不能是关键字。C 选项 `3name` 以数字 `3` 开头，违反命名规则，故错误。A、B 仅包含字母（分别符合小驼峰和大驼峰命名），D 以 `$` 和 `_` 开头，均合法。"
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
        "code": "byte b = 127;\nb++;",
        "explanation": "本题考查 `byte` 的取值范围与自增溢出。`byte` 占 1 字节（8 位有符号补码），取值范围为 -128 到 127。初始 `b` 为 127（二进制补码 `0111 1111`），`b++` 自增带隐式类型转换，加 1 后补码变为 `1000 0000`，即最小值 -128，发生向上溢出，因此选 B。结果不会变为 128（A 错误），也不是 0 或保持 127。"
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
        "answer": "D",
        "explanation": "本题考查三大循环的语法特性（选错题）。Java 中 `for(初始化; 条件; 迭代)` 的三个表达式均是可选的，可以省略部分甚至全部省略（如 `for(;;)` 表示无限循环，仅两个分号不可省），因此 D 说“缺一不可”是错误的，选 D。A、B、C 对 `for`、`while`、`do-while` 的适用场景与执行顺序描述均正确。"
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
        "code": "for (int i = 1; i <= 10; i++) {\n    if (i % 3 == 0) {\n        continue;\n    }\n    System.out.println(\"java基础班\");\n}",
        "explanation": "【考点】`for` 循环与 `continue` 关键字的执行流程。\n【解析】变量 `i` 从 `1` 循环到 `10`，共 10 次迭代。当 `i % 3 == 0`（即 `i` 取 `3`、`6`、`9`）时执行 `continue`，跳过本次循环体中后续的打印语句并直接进入下一次循环；其余 7 次迭代（`i` 为 `1, 2, 4, 5, 7, 8, 10`）均正常执行 `System.out.println`，因此共打印 7 次。\n【干扰项分析】A（5）、B（6）少算了正常打印的次数，D（8）误判了跳过的次数；正确答案选 C。"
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
        "answer": "D",
        "explanation": "考点为 Java 数组的基本特性。D 正确，数组通过 `数组名.length` 属性获取长度。A 错误，数组一旦创建长度即固定，不可动态修改；B 错误，同一数组只能存储相同类型（或兼容子类型）的数据；C 错误，Java 数组下标从 `0` 开始而非 `1`，故选 D。"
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
        "code": "public class ForEachTest {\n    public static void main(String[] args) {\n        int[] arr = {1, 2, 3, 4, 5};\n        int sum = 0;\n        for (int num : arr) {\n            if (num % 2 == 0) {\n                sum += num;\n            }\n        }\n        System.out.println(sum);\n    }\n}",
        "explanation": "考点为增强 `for` 循环（for-each）与条件累加。程序遍历 `arr` 中的每个元素 `num`：`num` 为 `1`、`3`、`5` 时 `num % 2 == 0` 为假，跳过；`num` 为 `2` 时 `sum` 变为 `0 + 2 = 2`；`num` 为 `4` 时 `sum` 变为 `2 + 4 = 6`。最终输出 `6`。A、B 只计入了单个偶数，D 误将所有元素相加（`15`），故选 C。"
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
        "code": "public class StringTest {\n    public static void main(String[] args) {\n        String s1 = \"abc\";\n        String s2 = new String(\"abc\");\n        String s3 = s2.intern();\n        System.out.println(s1 == s2);\n        System.out.println(s1 == s3);\n    }\n}",
        "explanation": "考点：`String` 常量池、`intern()` 方法与 `==` 比较。执行时：`s1` 指向字符串常量池中的 `\"abc\"`；`s2` 通过 `new` 在堆中创建新对象，故 `s1 == s2` 比较地址为 `false`。调用 `s2.intern()` 会返回常量池中已存在的 `\"abc\"` 引用赋给 `s3`，因此 `s1` 与 `s3` 指向同一池对象，`s1 == s3` 为 `true`，故答案选 B。"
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
        "answer": "C",
        "explanation": "考点为构造方法的语法特征。一个类可以定义多个参数列表（个数、类型或顺序）不同的构造方法，即构造方法重载，以满足不同的初始化需求，故 C 正确。A 错误，构造方法不能声明任何返回值类型（连 `void` 也不能写）；B 错误，构造方法名必须与类名完全一致；D 错误，构造方法可以用 `private` 修饰（常用于单例模式），故选 C。"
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
        "answer": "B",
        "explanation": "考点为 `static` 关键字的语义限制。`static` 方法属于类而非具体对象实例，在没有创建对象时即可通过类名调用，因此静态方法内部不存在当前对象引用，不能使用 `this` 或 `super` 关键字，B 说法错误。A、C、D 均符合静态成员的特性（属于类、可通过类名调用、静态代码块在类加载时执行），故选 B。"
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
        "answer": "A",
        "explanation": "本题考查 `Object` 类中 `toString()` 的默认实现。`Object.toString()` 源码默认返回 `getClass().getName() + \"@\" + Integer.toHexString(hashCode())`，即“全类名@十六进制哈希值”的形式，常被视为对象地址信息，故 A 正确。B 需要子类重写 `toString()` 才会返回属性字符串；C 和 D 均不是默认返回值。"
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
        "code": "class A {\n    public void show() {\n        System.out.println(\"数字\");\n    }\n}\n\nclass B extends A {\n    @Override\n    public void show() {\n        System.out.println(\"技术\");\n    }\n}\n\nclass C extends A {\n    @Override\n    public void show() {\n        System.out.println(\"产业\");\n    }\n}\n\nclass D extends A {\n    @Override\n    public void show() {\n        System.out.println(\"学院\");\n    }\n}\n\npublic class Test {\n    public static void main(String[] args) {\n        A a = new B();\n        a.show();\n    }\n}",
        "explanation": "本题考查多态的动态绑定执行结果。代码中 `B`、`C`、`D` 均继承 `A` 并重写了 `show()`。`main` 方法执行 `A a = new B();` 实现向上转型，引用类型为 `A`、实际对象为 `B`；调用 `a.show()` 时发生运行时动态绑定，执行子类 `B` 的 `show()` 方法，输出`技术`，故 B 正确。A 为父类输出，C、D 对应未实例化的其他子类。"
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
        "answer": "C",
        "explanation": "本题考查抽象类与接口的区别。Java 中的类只能单继承，一个类最多只能用 `extends` 继承一个抽象类，不能“实现多个抽象类”，因此 C 说法错误，选 C。A 正确，抽象类可有构造方法而接口不能；B 符合传统考查要点（注：JDK 8+ 接口还可含 `static` 方法，JDK 9+ 可含 `private` 方法）；D 正确，一个类可同时实现多个接口。"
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
        "code": "public class Test {\n    public static void main(String[] args) {\n        Object o = new Object();\n        String d = (String) o;\n    }\n}",
        "explanation": "本题考查强制类型转换与常见运行时异常。程序中 `Object o = new Object()` 创建的是 `Object` 实例，执行 `(String) o` 试图将其向下转型为 `String`；由于运行时对象实际类型并非 `String` 或其子类，JVM 会抛出类型转换异常 `ClassCastException`，故 D 正确。A 为算术异常，B 为数组越界，C 为字符串索引越界。"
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
        "answer": "B",
        "explanation": "考点：受检异常（Checked Exception）与非受检异常的区分。`FileNotFoundException` 继承自 `IOException`（非 `RuntimeException` 子类），属于受检异常，编译器要求必须显式捕获或用 `throws` 声明。其余三项均继承自 `RuntimeException`，属于运行时异常（Unchecked Exception），故答案选 B。"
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
        "answer": "C",
        "explanation": "本题考查 `ArrayList` 与 `LinkedList` 的核心区别。`ArrayList` 底层采用动态数组，支持通过下标直接寻址，随机查询效率高，但中间增删需移动元素；`LinkedList` 底层采用双向链表，增删节点只需修改指针，首尾增删效率高，但按索引查询需遍历节点，因此 C 正确。A、B 将两者的底层结构说反了；D 错误，因为两者均非线程安全。故选 C。"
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
        "code": "Set<String> set = new HashSet<>();\nset.add(\"abc\");\nset.add(\"abc\");\nset.add(\"def\");\nSystem.out.println(set.size());",
        "explanation": "本题考查 `HashSet` 的去重机制。执行过程：第 1 次 `set.add(\"abc\")` 成功存入 `\"abc\"`，`size` 为 1；第 2 次 `set.add(\"abc\")` 因 `String` 重写了 `hashCode()` 和 `equals()`，判定内容重复而被忽略，`size` 仍为 1；第 3 次存入 `\"def\"` 后 `size` 变为 2。最终输出 `2`，不会出现编译错误。故选 B。"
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
        "answer": "D",
        "explanation": "本题考查字节输入流 `InputStream` 中 `read()` 方法的结束标志。调用无参 `read()` 每次从流中读取 1 个字节的数据并转为 `0`~`255` 的 `int` 值返回；当到达流的末尾（没有更多可用字节）时，该方法固定返回 `-1` 作为结束标志，D 正确。`true`、`false` 类型不匹配，`0` 属于合法的字节数据值而非结束标志。故选 D。"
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
        "answer": "C",
        "explanation": "本题考查 `Thread` 类中 `start()` 与 `run()` 方法的区别。调用 `start()` 会向 JVM 注册并开启新线程，线程进入就绪状态，待获取 CPU 时间片后由 JVM 自动回调 `run()` 方法，故 C 正确。若直接调用 `run()`，则只是在当前线程中普通调用一个成员方法，并不会启动新线程，因此 A、B、D 均错误。故本题选 C。"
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
        "answer": "B",
        "explanation": "本题考查 UDP 协议的核心特点。UDP 是一种无连接的传输层协议（A 对），不建立连接也不提供确认重传机制，因此传输开销小、效率高（C 对），非常适合传输少量数据或音视频等实时性要求高的场景（D 对）。“可靠传输”是 TCP 协议的特征，不属于 UDP，故本题选 B。"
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
        ],
        "explanation": "本题考查 Java 关键字的特性。Java 关键字由语言预先保留并赋予特定语法含义（B 对），因此开发者不能将其用作类名、变量名等标识符（A 对）；在 IDE 等高级编辑器中，关键字通常会有特殊颜色高亮（C 对）。D 错误，`System` 是 `java.lang` 包下的一个系统类，并非 Java 关键字。"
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
        ],
        "explanation": "本题考查复合语句的识别。复合语句（结构化控制语句）可包含并控制一组子语句的执行。`if` 分支语句（A）、`while` 循环语句（B）和 `for` 循环语句（D）均可引导语句块进行流程控制，属于复合语句；而 C 项赋值语句仅执行单一赋值表达式，属于简单语句，故不选 C，答案选 A、B、D。"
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
        ],
        "explanation": "本题考查循环控制中的跳转语句。在 Java 循环结构中，专用于控制循环跳转的关键字包括 `break`（立即终止当前循环，A 对）和 `continue`（跳过本次循环剩余代码并进入下一次判断，B 对）。C 错误，`goto` 虽是 Java 保留字但不可使用；D 错误，`return` 用于结束当前方法并返回调用方，并非专用于循环内部的跳转控制。"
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
        ],
        "explanation": "本题考查不同循环结构的最少执行次数。先判断条件再执行循环体的结构可能一次都不执行：使用 `for` 循环遍历空列表时，因没有元素可迭代，循环体执行 0 次（A 对）；`while` 循环若初始条件为 `false`，直接跳过循环体，执行 0 次（B 对）。C 错误，`do-while` 先执行后判断，至少执行 1 次；D 错误，遍历含 1 个元素的列表会执行 1 次。（注：题干 `False` 与列表表述偏 Python 风格，循环次数结论通用。）"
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
        ],
        "explanation": "本题考查 Java 数组的基本特性。在 Java 中，数组属于引用类型，其本身就是一个存储在堆内存中的对象（A 对）；数组既可以存放 `int`、`double` 等基本数据类型元素（B 对），也可以存放各种类的对象引用（C 对）。D 错误，Java 数组一旦创建，其长度便固定不可变，若需动态扩容需新建数组或改用集合类。"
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
        ],
        "explanation": "本题考查 Java 数组的声明与初始化语法。A 为标准一维数组动态初始化；B 为省略 `new` 的静态初始化，`int arr[]` 写法合法；D 为二维数组规则动态初始化；E 为带 `new String[]{...}` 的显式静态初始化，以上均正确。C 错误，Java 声明数组类型时不可在类型括号中指定长度 `int[5]`，且动态创建数组必须指定右端维度大小。"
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
        ],
        "explanation": "本题考查 Java 方法重载（Overload）的判定条件。方法重载要求在同一个类中（或继承体系下）**方法名必须相同**，且**参数列表必须不同**，具体表现为参数个数不同（B 对）、参数类型不同（C 对）或参数类型顺序不同。A 错误，方法名不同就是两个完全独立的方法；D 错误，仅返回值类型不同不能区分重载调用，编译会报错。"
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
        ],
        "explanation": "本题考查 `String` 类及字符串相关核心知识。A 正确，`String` 是不可变类，`concat()`、`substring()` 等操作均返回新对象；B 正确，Java 支持使用 `+` 运算符拼接字符串；C 正确，`String` 重写了 `equals()` 用于比较字符内容，而 `==` 比较对象内存地址；D 正确，`StringBuffer` 与 `StringBuilder` 内容可变，适合频繁修改拼接的场景。正确答案为 A、B、C、D。"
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
        ],
        "explanation": "本题考查 `final` 修饰符的适用范围。`final` 可修饰类（A，表示该类不可被继承）、成员变量（B，表示只读常量且必须初始化）、成员方法（C，表示该方法不可被子类重写）以及局部变量（D，包含形参，表示赋值后不能更改其值或引用指向）。因此 A、B、C、D 四个选项全部正确。"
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
        ],
        "explanation": "本题考查 Java 静态方法（`static`）的调用规则。静态方法属于类而不属于某个对象，可以直接通过“类名.方法名()”调用（D 对）；执行静态方法时可能还没有创建任何对象，因此不能直接调用依赖对象实例的非静态方法（B 对）。A 错误，非静态方法可以直接调用本类的静态方法；C 错误，`this` 代表当前对象实例，静态方法中不能使用 `this`。"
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
        "code": "public class Check extends Base {\n    public Check() {}\n    public Check(int j) { super(j); }\n    public Check(int j, int k) { super(j, k); }\n}",
        "explanation": "本题考查继承中子类对父类构造方法的调用。`Check()` 未显式调用 `super(...)`，编译器会默认插入无参 `super()`，因此 `Base` 类必须提供 `Base()`（A 对）；`Check(int j)` 显式调用 `super(j)`，需父类提供单参构造 `Base(int i)`（B 对）；`Check(int j, int k)` 调用 `super(j, k)`，需父类提供双参构造 `Base(int j, int k)`（C 对）。代码中未调用三参构造，故无需 D。"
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
        ],
        "explanation": "本题考查 `super` 关键字的作用与限制。子类中可用 `super(...)` 调用父类构造方法（A 对），也可用 `super.方法名()` 调用父类普通方法（B 对）。C 正确、D 错误：在构造方法中，构造器调用 `super(...)` 与 `this(...)` 都必须位于第一行，因此两者不能同时出现在同一个构造方法中完成构造链调用。"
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
        ],
        "explanation": "本题考查方法重写（Override）的语法规则。子类重写父类方法需满足“两同两小一大”原则：方法名必须相同（A 对），参数列表必须相同（B 对），返回值类型与父类相同或是父类返回值类型的子类即协变返回类型（C 对，基本类型须完全一致），访问权限必须大于等于父类被重写方法的权限（D 对）。因此 A、B、C、D 全选。"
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
        ],
        "explanation": "本题考查面向对象编程（OOP）的三大基本特征。传统面向对象编程公认的三大核心特征为：封装（A，隐藏实现细节、提供受控接口）、继承（B，复用已有类并扩展功能）和多态（C，同一行为在不同子类对象上表现不同形态）。D 项“抽象”虽也是面向对象的重要思想，但通常不列入“三大特征”的经典表述中。"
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
        ],
        "explanation": "本题考查接口与抽象类的区别。B 正确，接口不能实例化且不包含实例状态字段，因此没有构造方法；C 正确，Java 类只支持单继承，一个子类只能继承一个抽象类。A 错误，抽象类可以有构造方法，用于被子类通过 `super()` 调用以初始化父类成员；D 错误，Java 8 之前接口中的方法均为抽象方法，不能有方法体，直到 Java 8 引入 `default` 和 `static` 方法后才允许有方法体。正确答案为 B、C。"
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
        ],
        "explanation": "本题考查 Java 异常体系与处理方式。B 正确，程序中可通过 `try { } catch (Exception e) { }` 结构捕获并处理异常；C 正确，继承自 `RuntimeException` 的异常属于非受检异常，编译器不强制捕获或声明。A 错误，所有异常和错误的顶层基类是 `Throwable`，而非 `Exception`；D 错误，方法内不处理受检异常时，还可以通过 `throws` 向上层调用者抛出。正确答案为 B、C。"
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
        ],
        "explanation": "注意本题要求选出“错误”的排列说法。A 错误（应选），若父类异常在前、子类异常在后，子类异常会被父类 `catch` 提前截获，导致后续子类 `catch` 不可达并编译报错；C 错误（应选），有继承关系的异常可以在同一 `try` 后分别捕获，只需满足先子后父；D 错误（应选），`catch` 按顺序匹配，先后顺序有严格要求。B 说法正确（不选），应“先子类、后父类”排列。正确答案为 A、C、D。"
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
        ],
        "explanation": "本题考查 `try-with-resources` 自动资源管理机制。B、C、D 均正确，`FileReader`、`FileOutputStream` 与 `ServerSocket` 均实现了 `AutoCloseable` 接口且直接占用文件句柄或网络端口，使用完毕必须自动关闭释放。A 不选，虽然 `Scanner` 实现了 `AutoCloseable`，但封装控制台 `System.in` 时若自动关闭会导致整个程序标准输入流被关闭，后续无法再读取控制台输入。正确答案为 B、C、D。"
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
        ],
        "explanation": "本题考查 Java 泛型的声明位置。A 正确，可在类上定义泛型（泛型类，如 `class Box<T>`）；B 正确，可在普通成员方法上独立定义泛型参数；C 正确，可在静态方法上声明泛型参数（如 `public static <T> void fn(T t)`）；E 正确，可在接口上定义泛型（泛型接口）。D 错误，成员变量本身不能定义新的泛型类型参数，只能使用类已声明的泛型类型。正确答案为 A、B、C、E。"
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
        ],
        "explanation": "本题考查 Java 集合框架的核心接口体系。A 正确，`java.util.Collection` 是单列集合的根接口；B 正确，`java.util.List` 继承自 `Collection`，表示有序可重复集合；C 正确，`java.util.Set` 继承自 `Collection`，表示元素不可重复集合；D 正确，`java.util.Map` 是键值对双列集合的根接口，与 `Collection` 并列构成集合框架主体。正确答案为 A、B、C、D。"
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
        ],
        "explanation": "本题考查常见集合实现类的底层特性。A 正确，`ArrayList` 和 `LinkedList` 均实现了 `List` 接口；B 正确，`ArrayList` 基于连续数组支持 O(1) 随机下标访问，查询速度通常快于需遍历链表的 `LinkedList`；D 正确，`HashMap` 实现 `Map` 接口，支持任意引用类型键值并允许 `null` 键和 `null` 值。C 错误，中间增删元素时 `ArrayList` 需搬移大量元素，性能通常不如只需修改指针的 `LinkedList`。正确答案为 A、B、D。"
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
        ],
        "explanation": "本题考查 Java I/O 字节流与字符流的对比。A 正确，`InputStream` 和 `OutputStream` 是所有字节输入、输出流的抽象基类；B 正确，字符流内部会按指定或默认字符集执行字节与字符间的编码解码转换；D 正确，字节流以 8 位字节为单位操作原始数据，适用于文本和二进制等各类文件。C 错误，`FileReader`/`FileWriter` 按字符编码转换，读写图片等二进制文件会损坏数据。正确答案为 A、B、D。"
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
        ],
        "explanation": "本题考查 `java.io.File` 类的核心功能。A 正确，`File` 对象既可以表示文件路径，也可以表示目录路径；D 正确，`listFiles()` 可返回目录下所有子文件及子目录组成的 `File[]` 数组。B 错误，`File` 仅操作路径和元数据，读写文件内容必须通过 I/O 流；C 错误，`delete()` 只能删除文件或空目录，不能直接删除非空目录。正确答案为 A、D。"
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
        ],
        "explanation": "本题考查 Java I/O 流中的缓冲流分类。A 正确，`BufferedInputStream` 是字节缓冲输入流；B 正确，`BufferedReader` 是字符缓冲输入流；D 正确，`BufferedWriter` 是字符缓冲输出流，三者均通过内置内存缓冲区减少底层 I/O 次数。C 错误，`DataInputStream` 属于数据输入流（用于读写基本数据类型），不属于缓冲流。正确答案为 A、B、D。"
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
        ],
        "explanation": "本题考查 `FileOutputStream` 与 `FileWriter` 写数据的特点。A 正确，`FileOutputStream` 是字节输出流，以字节或字节数组为单位写数据；B 正确，`FileWriter` 是字符输出流，以字符或字符数组为单位写数据；C 正确，二者的 `write()` 方法均支持单个、数组及部分区间等重载形式；D 正确，用数组批量写出能显著减少底层 I/O 调用次数，效率远高于逐个写出。正确答案为 A、B、C、D。"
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
        ],
        "explanation": "本题考查 `Thread` 类的常用核心方法。A `start()` 用于启动新线程并触发执行；B `run()` 用于定义线程执行体逻辑；C `sleep(long millis)` 为静态方法，使当前线程休眠指定毫秒数；D `currentThread()` 为静态方法，获取当前正在运行的线程引用；E `getName()` 用于获取线程名称。五项均为 `Thread` 类常用方法。正确答案为 A、B、C、D、E。"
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
        ],
        "explanation": "本题考查解决多线程安全问题的同步手段。A 同步代码块、B 同步方法、C 静态同步方法均基于 `synchronized` 关键字实现互斥访问；D `Lock` 接口（如 `ReentrantLock`）通过显式加锁与解锁控制临界区并发安全。E 错误，`Thread.yield()` 只是建议调度器让出当前 CPU 时间片，不提供互斥保障，无法解决线程安全问题。正确答案为 A、B、C、D。"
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
        ],
        "explanation": "本题考查线程间通信（等待-唤醒机制）方法。A `wait()` 使当前线程释放锁并进入等待；B `notify()` 唤醒在此锁上等待的单个线程；C `notifyAll()` 唤醒在此锁上等待的所有线程，三者共同实现线程间协作通信。D `sleep()` 仅让当前线程休眠且不释放锁；E `join()` 用于等待目标线程执行结束，二者属于线程控制而非线程通信方法。正确答案为 A、B、C。"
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
        ],
        "explanation": "本题考查 Java `InetAddress` 类的常用 API。A 正确，`getByName(String host)` 可根据域名或 IP 字符串解析并获取 `InetAddress` 实例；B 正确，`getHostAddress()` 返回标准字符串形式的 IP 地址；C 正确，`getHostName()` 用于获取对应的主机名；D 正确，`isReachable(int timeout)` 用于测试在指定毫秒超时内是否能连通该主机。四个方法均属于 `InetAddress` 常用方法，故全选 A、B、C、D。"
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
        ],
        "explanation": "本题考查 UDP 协议的核心特点。A 正确，UDP 是无连接协议，发送数据报前不需要建立连接；B 正确，UDP 不提供确认、重传与顺序控制机制，传输过程中可能丢包或乱序；C 正确，UDP 报文首部仅 8 字节，协议开销小、传输效率高；D 正确，由于延迟低且实时性强，非常适合视频通话、语音聊天等能容忍少量丢包的实时业务。故全选 A、B、C、D。"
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
        "displayAnswer": "(1) 无参",
        "explanation": "(1) 本题考查默认构造方法的生成规则。若开发者在类中未显式定义任何构造方法，Java 编译器会自动为该类生成一个默认的不带任何参数的“无参”构造方法；若已显式定义至少一个构造方法，编译器则不再自动生成。"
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
        "displayAnswer": "(1) 封装",
        "explanation": "(1) 本题考查面向对象的三大特性之一。将对象的内部属性（如设为 `private`）和实现细节隐藏起来，仅对外暴露公共的访问方法（如 getter/setter），以控制合法访问并保护数据安全，这种机制称为“封装”。"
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
        "code": "public class Student {\n    private String name;\n    private int age;\n\n    // 构造方法，初始化姓名和年龄\n    public Student(String n, int a) {\n        ____; // (1) 初始化 name\n        ____; // (2) 初始化 age\n    }\n\n    public static void main(String[] args) {\n        Student s = new Student(\"张三\", 18);\n    }\n}",
        "explanation": "(1) 构造方法用于初始化对象成员，将形参 `n` 赋值给成员变量 `name`，此处成员与形参不同名，填写 `name = n` 或 `this.name = n` 均可（模板末尾已有分号）。\n(2) 同理，将形参 `a` 赋值给成员变量 `age`，填写 `age = a` 或 `this.age = a` 即可。（注：题干注释与代码换行有轻微排版粘连，按两空各自语句补全即可。）"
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
        "afterCode": "以上代码运行的结果为：",
        "explanation": "(1) 本题考查 `for` 循环与 `continue` 语句。变量 `i` 从 `1` 遍历至 `100`，当 `i % 2 == 0`（偶数）时执行 `continue` 跳过当前迭代，不执行 `sum += i`，因此实际累加的是 1 到 100 的所有奇数（1+3+5+...+99）。共 50 个奇数，和为 `(1 + 99) * 50 / 2 = 2500`，拼接前缀后输出 `sum = 2500`。"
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
        "afterCode": "以上代码运行的结果为：",
        "explanation": "(1) 本题考查二维数组的下标访问。Java 二维数组行、列索引均从 `0` 开始，`arr[0]` 指向第一行 `{1, 2, 3}`，`arr[1]` 指向第二行 `{4, 5, 6}`；再取列下标 `[1]`（即该行的第二个元素），对应数值为 `5`，因此程序运行输出 `5`。"
      }
    ],
    "judges": [
      {
        "no": 56,
        "origId": 1,
        "tag": "Java基础",
        "stem": "在 Java 中，语法错误会在程序运行时被检测出来。",
        "answer": false,
        "explanation": "Java 语法错误（如缺少分号、括号不匹配、关键字拼写错误等）是在代码**编译阶段**由编译器（`javac`）检测出来的，无法通过编译；在程序运行时才被检测出来的是运行时异常（如空指针、数组越界等）或逻辑错误。"
      },
      {
        "no": 57,
        "origId": 5,
        "tag": "流程控制",
        "stem": "顺序结构中，语句按照书写顺序依次执行，不能跳越执行。",
        "answer": true,
        "explanation": "顺序结构是程序设计中最基本的流程结构，其中的语句严格按照代码中书写的先后顺序从上到下依次执行，前一条语句执行完毕后紧接着执行下一条，不会出现分支跳过或循环跳转。"
      },
      {
        "no": 58,
        "origId": 9,
        "tag": "数组",
        "stem": "下标是用于指出数组中某个元素位置的数字。",
        "answer": true,
        "explanation": "在 Java 中，数组下标（也称索引）是一个用于标识元素位置的数字，通过在数组名后的方括号内指定下标（如 `arr[i]`），即可精确访问或修改数组中对应位置上的元素。"
      },
      {
        "no": 59,
        "origId": 17,
        "tag": "数组",
        "stem": "数组中有length()这个方法，如array.length()表示数组array中元素的个数",
        "answer": false,
        "explanation": "获取 Java 数组元素个数应访问数组的 **`length` 属性**（如 `array.length`），其后**不带括号**，数组并没有 `length()` 方法；带有括号的 `length()` 是 `String` 等类用来获取字符长度的方法。"
      },
      {
        "no": 60,
        "origId": 57,
        "tag": "字符串",
        "stem": "Java中的String类是不可变的。",
        "answer": true,
        "explanation": "`String` 类由 `final` 修饰无法被继承，且内部存储字符数据的数组被 `private final` 修饰，对外也不提供修改内部数组元素的方法，因此 `String` 对象一经创建，其内容就无法改变；所有看似修改的操作实际都会返回新的 `String` 对象。"
      },
      {
        "no": 61,
        "origId": 19,
        "tag": "面向对象",
        "stem": "类和对象的关系是抽象与具体的关系，对象是类的实例。",
        "answer": true,
        "explanation": "在面向对象编程中，类是对一类具有相同属性和行为的事物的抽象描述与蓝图，而对象则是根据类模板实例化出来的具体个体，两者正是抽象与具体的对应关系。"
      },
      {
        "no": 62,
        "origId": 20,
        "tag": "变量作用域",
        "stem": "成员变量和局部变量可以重名，在方法中访问时，默认访问局部变量。",
        "answer": true,
        "explanation": "Java 允许方法内的局部变量与类的成员变量重名。在方法体内部访问该变量名时遵循“就近原则”，默认访问局部变量；若需要访问被遮蔽的同名成员变量，则须使用 `this.变量名` 显式指定。"
      },
      {
        "no": 63,
        "origId": 27,
        "tag": "构造方法",
        "stem": "构造方法可以被继承。",
        "answer": false,
        "explanation": "构造方法**不能被子类继承**。构造方法用于初始化本类的对象且名称必须与类名一致，子类无法直接继承父类的构造方法，只能在自身构造方法中通过 `super(...)` 语句去调用父类的构造方法。"
      },
      {
        "no": 64,
        "origId": 34,
        "tag": "接口",
        "stem": "接口中定义的变量默认是public static final型,且必须赋初值。",
        "answer": true,
        "explanation": "在 Java 接口中定义的变量实质上是全局常量，编译器会默认加上 `public static final` 修饰符。因为有 `final` 和 `static` 约束，所以接口变量属于接口自身且不可更改，定义时必须显式赋初值。"
      },
      {
        "no": 65,
        "origId": 43,
        "tag": "异常处理",
        "stem": "若异常发生时，它没有捕获，后续的程序不受任何影响，依然能正常执行。",
        "answer": false,
        "explanation": "题干说法错误。当异常发生且在当前方法及调用链中都未被 `try-catch` 捕获处理时，异常会不断向上抛出直至 `main` 方法或线程顶层，最终导致当前线程终止运行并打印异常堆栈信息，异常发生点之后的后续代码不会继续执行。"
      },
      {
        "no": 66,
        "origId": 47,
        "tag": "异常处理",
        "stem": "在异常处理中，有try语句就必须出现catch语句。",
        "answer": false,
        "explanation": "题干说法错误。Java 的异常处理结构可以是 `try-catch`、`try-catch-finally`，也可以是省略 `catch` 的 `try-finally` 组合，此外 JDK 7 起还支持单独的 `try-with-resources` 语句。因此有 `try` 时不一定必须出现 `catch`。"
      },
      {
        "no": 67,
        "origId": 65,
        "tag": "集合框架",
        "stem": "HashSet中的元素是有序的。",
        "answer": false,
        "explanation": "【考点】`HashSet` 集合的存储与顺序特性。\n【解析】`HashSet` 底层基于 `HashMap` 实现，元素按照哈希值散列分布存储，既不保证元素按插入顺序排列，也不保证按自然大小排序（即无序）。若需维护插入顺序应使用 `LinkedHashSet`，若需按键值自动排序应使用 `TreeSet`。"
      },
      {
        "no": 68,
        "origId": 71,
        "tag": "集合框架",
        "stem": "使用foreach循环遍历集合时，可以安全地删除集合中的元素。",
        "answer": false,
        "explanation": "题干说法错误。增强 `for` 循环（`foreach`）底层是通过 `Iterator` 迭代器实现的。在遍历过程中如果直接调用集合的 `remove()` 方法删除元素，会导致集合的修改次数 `modCount` 与迭代器记录的 `expectedModCount` 不一致，从而抛出 `ConcurrentModificationException`。"
      },
      {
        "no": 69,
        "origId": 76,
        "tag": "多线程",
        "stem": "实现Runnable接口创建线程，避免了继承Thread类的单继承局限性，更为常用。",
        "answer": true,
        "explanation": "Java 类只支持单继承，若继承 `Thread` 类就无法再继承其他父类；而实现 `Runnable` 接口后，该类仍可自由继承其他类并实现多个接口，同时还更便于多个线程共享同一个任务实例与数据，因此实际开发中更为常用。"
      },
      {
        "no": 70,
        "origId": 86,
        "tag": "网络编程",
        "stem": "在 TCP 通信中，当客户端与服务器断开连接时，会进行四次挥手操作，以确保双方都能正确释放资源。",
        "answer": true,
        "explanation": "TCP 是面向连接的全双工协议，断开连接时双方都需要独立关闭各自方向的数据流，因此必须经过四次挥手（FIN 与 ACK 报文交互），确保两端已发送的数据都处理完毕并安全释放连接资源。"
      }
    ],
    "programmings": [
      {
        "no": 71,
        "origId": 16,
        "tag": "流程控制 · switch",
        "title": "月份天数判断（switch 分支与输入校验）",
        "stem": "编写一个 Java 程序，从键盘上获取用户输入的一个月份（1 - 12），然后使用 switch 语句判断该月份对应的天数并输出。\n\n输入要求：\n程序运行时直接输入一个整数表示月份；若输入无效（如非整数、小于 1 或大于 12 的数），程序需要给出相应的错误提示。\n\n输出要求：\n1. 月份有效时输出该月天数（2 月默认按平年 28 天处理），格式如：3月有31天。\n2. 月份无效时输出：输入的月份不合法，请输入 1 - 12 之间的整数\n\n示例运行：\n输入：3   → 输出：3月有31天\n输入：2   → 输出：2月有28天\n输入：13  → 输出：输入的月份不合法，请输入 1 - 12 之间的整数",
        "answerCode": "import java.util.Scanner;\n\npublic class MonthDays {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        if (!scanner.hasNextInt()) {\n            System.out.println(\"输入的月份不合法，请输入 1 - 12 之间的整数\");\n            scanner.close();\n            return;\n        }\n        int month = scanner.nextInt();\n        scanner.close();\n        if (month >= 1 && month <= 12) {\n            int day;\n            switch (month) {\n                case 1:\n                case 3:\n                case 5:\n                case 7:\n                case 8:\n                case 10:\n                case 12:\n                    day = 31;\n                    break;\n                case 2:\n                    day = 28;\n                    break;\n                default:\n                    day = 30;\n            }\n            System.out.println(month + \"月有\" + day + \"天\");\n        } else {\n            System.out.println(\"输入的月份不合法，请输入 1 - 12 之间的整数\");\n        }\n    }\n}",
        "explanation": "核心考点：`switch` 语句的 `case` 穿透合并技巧与输入范围校验。\n解题思路：读取月份整数后先判断 `month >= 1 && month <= 12`，合法时用 `switch` 将 31 天的大月合并穿透处理，`2` 月单独设为 `28` 天，其余小月走 `default` 设为 `30` 天并按格式输出；不合法则输出错误提示。\n易错细节：合理利用无 `break` 的 `case` 穿透简化大月分支，并在各组结尾补全 `break`；输出文案与空格需严格对照题目示例。"
      },
      {
        "no": 72,
        "origId": 41,
        "tag": "抽象类与多态",
        "title": "形状面积计算（抽象类与多态）",
        "stem": "创建一个 Shape 抽象类作为父类，包含计算面积的抽象方法 getArea()；再创建 Rectangle 类和 Circle 类继承 Shape 类，分别实现各自的面积计算。\n\n要求：\n1. Shape 类定义抽象方法 double getArea()；\n2. Rectangle 类包含 length 和 width 属性（分别为 5.0 和 3.0），面积 = 长 × 宽；\n3. Circle 类包含 radius 属性（值为 2.0），面积 = π × 半径²（π 取 3.14）；\n4. 在 main 方法中利用多态创建对象并输出面积。\n\n输入样例：无\n输出样例：\n矩形面积: 15.0\n圆形面积: 12.56",
        "answerCode": "abstract class Shape {\n    public abstract double getArea();\n}\n\nclass Rectangle extends Shape {\n    private double length = 5.0;\n    private double width = 3.0;\n\n    @Override\n    public double getArea() {\n        return length * width;\n    }\n}\n\nclass Circle extends Shape {\n    private double radius = 2.0;\n\n    @Override\n    public double getArea() {\n        return 3.14 * radius * radius;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Shape rect = new Rectangle();\n        Shape circle = new Circle();\n        System.out.println(\"矩形面积: \" + rect.getArea());\n        System.out.println(\"圆形面积: \" + circle.getArea());\n    }\n}",
        "explanation": "核心考点：抽象类（`abstract`）、抽象方法重写与多态应用。\n解题思路：定义抽象父类 `Shape` 并声明抽象方法 `getArea()`；分别定义 `Rectangle` 和 `Circle` 继承 `Shape`，各自维护尺寸属性并重写 `getArea()`；在 `main` 中利用父类引用指向子类对象分别输出矩形和圆形面积。\n易错细节：包含抽象方法的类必须声明为 `abstract`，且抽象类不能直接 `new` 实例化；子类必须完整实现所有抽象方法并核对输出冒号及空格格式。"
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
        "answer": "B",
        "explanation": "考点：Java 跨平台（“一次编译，到处运行”）的实现原理。Java 源码先被编译成统一的 `.class` 字节码文件，再由不同操作系统上对应的 JVM 将字节码解释或编译为本地机器指令执行，因此跨平台的核心是字节码文件和 JVM（选 B）。A 项 JDK、C 项 JRE 和 D 项 `javac` 均是开发或运行工具集，并非跨平台机制本身。"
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
        "answer": "C",
        "explanation": "考点：Java 基本数据类型的字节长度、精度与取值范围。`float` 为单精度浮点型（占 4 字节，约 6–7 位有效数字），`double` 为双精度浮点型（占 8 字节，约 15 位有效数字），因此 `double` 的精度高于 `float`，C 项说法错误（选 C）。A 项 `int` 范围、B 项 `char` 占 2 字节可存汉字、D 项 `boolean` 不能用 0 或 1 表示均正确。"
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
        "code": "short s = 1;\ns = s + 1;",
        "explanation": "本题考查整数运算中的自动类型提升。`short`、`byte`、`char` 在参与算术运算时会自动提升为 `int` 类型，因此 `s + 1` 的结果类型为 `int`；将 `int` 直接赋回 `short` 变量 `s` 可能丢失精度，必须强转为 `(short)(s + 1)`，否则编译报错（若用 `s += 1` 则会隐式强转），故 B 正确，A、C、D 均错误。"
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
        "code": "System.out.println(10 + 20 + \"Java\");",
        "explanation": "本题考查 `+` 运算符的多义性与从左到右的结合性。`+` 号在两边都是数字时做加法，遇到字符串时做拼接。表达式从左向右计算：先计算 `10 + 20` 得整数 `30`，再计算 `30 + \"Java\"` 触发字符串拼接，最终输出 `\"30Java\"`，选 B。若字符串在最前面（如 `\"Java\" + 10 + 20`），才会拼接成 `\"Java1020\"`。"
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
        "code": "public class Demo {\n    public static void main(String[] args) {\n        char ch = 'c';\n        switch (ch) {\n            case 'a':\n                System.out.print(\"a\");\n                break;\n            case 'b':\n                System.out.print(\"ab\");\n            case 'c':\n                System.out.print(\"c\");\n            default:\n                System.out.print(\"d\");\n        }\n    }\n}",
        "explanation": "本题考查 `switch` 语句的穿透（fall-through）特性。`ch` 为 `'c'`，匹配到 `case 'c':` 后输出 `\"c\"`；由于该分支末尾没有 `break;` 语句，程序不会跳出 `switch`，而是继续向下穿透执行 `default:` 分支，再输出 `\"d\"`，最终连续输出 `\"cd\"`，选 A。若在 `case 'c'` 后加上 `break;`，才会只输出 `\"c\"`（B 项）。"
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
        "answer": "C",
        "explanation": "考点为 Java 二维数组的声明与静态初始化。Java 支持不规则二维数组（各行长度可不同），且声明数组变量时方括号内不能指定维度大小，因此 C 合法。A、B、D 都在声明处的方括号内写了具体长度（如 `a[2][]`、`a[2][2]`），且 B、D 还错误用一维大括号列表初始化二维数组，均无法通过编译，故选 C。"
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
        "code": "public static void main(String[] args) {\n    int x = 30;\n    int[] numbers = new int[x];\n    x = 60;\n    System.out.println(numbers.length);\n}",
        "explanation": "考点为数组长度的不可变性。执行 `int x = 30;` 后，`new int[x]` 根据当时 `x` 的值 `30` 在堆中分配了长度为 `30` 的数组对象；随后 `x = 60;` 仅改变了基本类型变量 `x` 的值，不会影响已创建数组的长度，因此 `numbers.length` 仍为 `30`。A 误认为修改 `x` 会动态改变数组长度，B、D 为无关干扰值，故选 C。"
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
        "code": "String s = \"ABCabc\";\ns.toUpperCase();\nSystem.out.println(s);",
        "explanation": "考点：`String` 类的不可变性（Immutability）。`String` 对象一旦创建其内容不可更改，`toUpperCase()` 方法会返回一个全大写的新字符串 `\"ABCABC\"`，但原题并未将返回值重新赋给 `s`。因此变量 `s` 依然指向原字符串 `\"ABCabc\"`，最终输出 `ABCabc`，故答案选 B。"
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
        "answer": "C",
        "explanation": "考点为类成员变量的默认值规则。未显式初始化的成员变量中，`int` 默认为 `0`，`long` 默认为 `0L`（数值 0），`double` 默认为 `0.0`，而布尔类型 `boolean` 的默认值是 `false`（不是 `0`，且 Java 中布尔值与数值不能混用）。A、B、D 的默认值在数值上均为 `0`，故选 C。"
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
        "answer": "D",
        "explanation": "考点为成员变量与局部变量的修饰符限制。`static` 用于声明属于类的成员，只能修饰成员变量和成员方法，不能修饰方法体或代码块内的局部变量（否则编译报错），因此 D 说法错误。A、B、C 分别准确描述了两者在定义位置、默认值和作用域上的区别，故选 D。"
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
        "answer": "C",
        "explanation": "本题考查方法重写（Override）的规则。子类重写父类方法时，方法名和参数列表必须与父类被重写的方法完全一致，故 C 正确。A 错在子类重写方法的访问权限不能低于父类；B 错在返回值类型必须相同或为父类返回值的子类型；D 错在静态方法属于类，无法被重写，子类同名静态方法仅构成隐藏。"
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
        "answer": "D",
        "explanation": "本题考查 `this` 与 `super` 的使用规则（选错误项）。`this` 指代当前对象，`super` 指代父类（A、B 正确）；在构造方法中通过 `this()` 调用本类其他构造方法时必须放在首行（C 正确）。`super()` 在子类构造方法中调用父类构造器时同样必须放在第一行，而非最后一行，故 D 错误。"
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
        "code": "public static void main(String[] args) {\n    try {\n        int a = 10 / 0;\n        System.out.println(\"try block\");\n    } catch (ArithmeticException e) {\n        System.out.println(\"catch block\");\n        return;\n    } finally {\n        System.out.println(\"finally block\");\n    }\n}",
        "explanation": "本题考查 `finally` 块与 `return` 的执行顺序。运行 `try` 块时，`10 / 0` 触发 `ArithmeticException`，跳过 `\"try block\"` 输出并进入 `catch` 块；打印 `\"catch block\"` 后遇到 `return`，在方法真正返回退出前，JVM 会先执行 `finally` 块并打印 `\"finally block\"`，随后再返回，故 B 正确，A、C、D 错误。"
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
        "code": "List<String> list = Arrays.asList(\"a\", \"b\", \"c\");\nlist.add(\"d\");",
        "explanation": "本题考查 `Arrays.asList()` 返回集合的特性。`Arrays.asList(\"a\", \"b\", \"c\")` 返回的是 `Arrays` 内部实现的固定长度 `ArrayList` 视图，不支持增删元素改变长度；调用 `list.add(\"d\")` 时会触发父类 `AbstractList` 的默认实现并抛出 `UnsupportedOperationException`，故 C 正确。A、B、D 均不是该调用抛出的异常。"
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
        "answer": "C",
        "explanation": "本题考查 Java 集合框架的体系结构。Java 集合主要分为两大顶层接口体系：单列集合 `Collection` 和双列键值对集合 `Map`。`Set`、`List` 和 `Queue` 都是 `Collection` 的子接口，而 `Map` 独立于 `Collection` 之外，与 `Collection` 并列（注：接口之间在语法上称为“继承”而非“实现”）。因此选 C。"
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
        "code": "Map<String, Integer> map = new HashMap<>();\nmap.put(\"a\", 1);\nmap.put(\"b\", 2);\nmap.put(\"a\", 3);\nSystem.out.println(map.get(\"a\"));",
        "explanation": "本题考查 `HashMap` 的 `put()` 覆盖机制。`Map` 中键（key）不可重复：执行 `map.put(\"a\", 1)` 存入 `\"a\" -> 1`；`map.put(\"b\", 2)` 存入 `\"b\" -> 2`；再次执行 `map.put(\"a\", 3)` 时，由于键 `\"a\"` 已存在，新值 `3` 会覆盖原值 `1`。因此 `map.get(\"a\")` 返回 `3`，不会返回 `1` 或 `null`。故选 B。"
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
        "code": "import java.io.*;\n\npublic class Test {\n    public static void main(String[] args) {\n        try {\n            String s = \"ABCDE\";\n            byte[] b = s.getBytes();\n            FileOutputStream file = new FileOutputStream(\"test.txt\", true);\n            file.write(b);\n            file.close();\n        } catch (IOException e) {\n            System.out.println(e.toString());\n        }\n    }\n}",
        "explanation": "本题考查 `FileOutputStream` 构造方法中追加模式的作用。代码中 `new FileOutputStream(\"test.txt\", true)` 的第二个参数 `true` 表示以追加模式打开文件：第 1 次运行程序时，当前目录无 `test.txt` 则自动创建并写入 `\"ABCDE\"`；第 2、3 次运行时，均不会覆盖原内容，而是在文件末尾继续追加 `\"ABCDE\"`。最终文件包含 3 次写入的拼接结果 `\"ABCDEABCDEABCDE\"`。故选 D。"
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
        "answer": "D",
        "explanation": "本题考查 `Thread.sleep()` 与 `Thread.yield()` 的行为差异。`sleep()` 使线程进入阻塞状态并在指定时间内必定暂停，而 `yield()` 仅建议调度器让出 CPU，使当前线程回到就绪状态（无其他等待执行线程时可马上继续运行），A、B、C 均符合题意。D 项说法有误，`sleep()` 让出 CPU 后不限制只让优先级相同或更高的线程运行，低优先级线程也有机会被调度（且 `yield()` 也只是调度提示）。故本题选 D。"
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
        "answer": "B",
        "explanation": "本题考查 TCP 三次握手的作用与流程。TCP 建立连接时通过三次握手交换同步序号与确认信息，其核心目的是确认客户端与服务器双方的发送和接收能力均正常，从而保障后续可靠传输，故 B 正确。A 错在三次握手是建立连接的过程而非连接之后；C 错在客户端和服务端均会发送 ACK 确认信息；D 随之排除。"
      },
      {
        "no": 20,
        "origId": 95,
        "tag": "流程控制",
        "stem": "现有如下一段 Java 代码，该代码的运行结果是（ ）",
        "options": [
          {
            "key": "A",
            "text": "146"
          },
          {
            "key": "B",
            "text": "有编译错误"
          },
          {
            "key": "C",
            "text": "246"
          },
          {
            "key": "D",
            "text": "123"
          }
        ],
        "answer": "A",
        "code": "public static void main(String[] args) {\n    for (int i = 1; i <= 3; i++) {\n        switch (i) {\n            case 1:\n                System.out.print(i);\n                break;\n            default:\n                System.out.print(i * 2);\n                break;\n        }\n    }\n}",
        "explanation": "本题考查循环嵌套 `switch` 的执行流程，注意 `switch` 中的 `break` 只跳出 `switch` 本身，不会终止外层 `for` 循环。当 `i=1` 时匹配 `case 1`，打印 `1`；`i=2` 时进入 `default`，打印 `2*2=4`；`i=3` 时进入 `default`，打印 `3*2=6`。三次循环均调用不换行的 `print`，连续输出 `146`，选 A。"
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
        ],
        "explanation": "本题考查 Java 字符数组的合法初始化方式（要求选出错误语句）。A 和 B 错误，Java 不允许直接将字符串字面量 `\"hello\"` 赋值给 `char[]` 数组，且 B 在声明数组名后 `str[100]` 指定长度也违反了 Java 语法；D 错误，单引号 `''` 仅用于表示单个字符，`'hello'` 为非法字符字面量。C 正确，通过花括号列出字符常量元素初始化 `char[]` 完全合法，故不选 C，答案选 A、B、D。"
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
        ],
        "explanation": "本题考查分支结构的基本语法规则。单分支 `if` 语句可以没有 `else` 部分（A 对）；当所有 `if` 与 `else if` 条件都不满足时，才会执行 `else` 分支（C 对）；分支内部还可以嵌套其他分支结构（D 对）。B 错误，同一个多分支链中各条件互斥，最多只会执行其中一个分支，不会出现多个 `elif`（题干借用了 Python 关键字写法）同时执行的情况。"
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
        ],
        "explanation": "本题考查递归算法的特点。递归每次调用都会向调用栈压入栈帧，层次过深或缺少终止条件容易引发 `StackOverflowError` 栈溢出（A 对）；任何递归算法在理论上都可以借助循环和显式栈转化为非递归算法（B 对）；递归结构贴合问题定义，代码通常简洁易懂、可读性较好（D 对）。C 错误，递归伴随着额外的方法调用与栈空间开销，执行效率通常低于等价的迭代算法。"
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
        ],
        "explanation": "本题考查 `java.util.Scanner` 类的常用输入读取方法。A 正确，`next()` 读取下一个以空白符分隔的字符串；B 正确，`nextInt()` 读取并解析下一个 `int` 整数；C 正确，`nextLine()` 读取当前行剩余的整行字符串内容。D 错误，`Scanner` 类中并不存在 `nextString()` 方法，读取字符串需使用 `next()` 或 `nextLine()`。正确答案为 A、B、C。"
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
        ],
        "explanation": "本题考查 Java 数组的 `length` 属性。数组自带只读的 `length` 属性，表示创建时分配的元素容量（A 对）；多维数组本质上是“数组的数组”，因此 `arr.length` 返回其第一维的长度（D 对）。B 错误，数组创建后长度固定，不能修改 `length` 属性；C 错误，Java 数组使用 `arr.length` 属性而非集合的 `size()` 方法获取长度。"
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
        ],
        "explanation": "本题考查 Java 多维数组的底层结构。Java 中的多维数组本质上是“数组的数组”，即外层数组元素存放的是内层数组的引用（A 对）；因此各内层数组可以独立分配不同长度，从而形成不规则（锯齿）数组（C 对）；二维数组通过双下标 `arr[i][j]` 访问指定元素（D 对）。B 错误，多维数组不要求每行长度必须相同。"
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
        ],
        "explanation": "本题考查控制台换行输出语句的用法。A 正确，`System.out.println()` 在输出后会自动换行（无参调用直接输出一个换行）；C 正确，`System.out.print(\"\\n\")` 通过打印换行转义字符 `\\n` 实现换行。B 错误，`PrintStream` 的 `print()` 没有无参重载方法，直接调用会编译报错；D 错误，`\"\\t\"` 是水平制表符，只产生缩进空格效果而不换行。正确答案为 A、C。"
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
        ],
        "explanation": "本题考查 `String` 与 `StringBuffer` 的特性。A 正确，`String` 为不可变类；B 正确，`StringBuffer` 方法加了 `synchronized` 同步锁，线程安全；C 正确，字符串拼接会得到新的 `String` 对象（注：纯字面量常量相加在编译期会优化折叠为常量池中的结果对象，题目重在考察不可变与拼接生成新值）；E 正确，比较字符串内容应使用 `equals()`。D 错误，`String` 由 `final` 修饰，不可被继承。正确答案为 A、B、C、E。"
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
        ],
        "explanation": "本题考查匿名内部类对象（题干简称为匿名对象）的特点。匿名内部类在定义时只能继承一个父类或实现一个接口，不可多继承（A 对）；因其没有显式类名且在定义处直接实例化，无法在其他地方重复构造（C 对）；编译器会为每个匿名类生成独立的匿名子类类型（D 对）。B 错误，因为匿名类没有类名，无法编写构造方法（可改用实例初始化块）。"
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
        ],
        "explanation": "本题考查 Java 四种访问控制修饰符的权限大小关系。权限从高到低依次为：`public`（所有类可见）> `protected`（同包及不同包子类可见）> `default`（缺省，同包可见）> `private`（仅本类可见）。A 按从高到低排列，正确；C 用 `<` 号按从低到高写出了等价的正确权限顺序，因此按本题答案包含 A、C。B、D、E 均将 `protected` 与 `default` 等顺序排错。"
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
        ],
        "explanation": "本题考查继承中重名属性隐藏与方法重写的表现。当子类定义了与父类同名的属性时，子类属性会隐藏父类属性，通过子类对象访问该属性时体现的是子类的属性值（B 对，A 错）；当子类重写（覆盖）了父类方法时，通过子类对象调用该方法会触发动态绑定，执行的是子类重写后的方法体（D 对，C 错）。"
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
        ],
        "explanation": "本题考查子类对象实例化过程与重名属性的内存分布。创建子类对象时，子类构造方法会先调用父类构造方法完成父类成员初始化，再执行子类自身构造方法体（A 对，B 错）。继承中的重名属性并非覆盖而是隐藏，子类对象内存中会同时为父类的属性和子类的属性分配各自独立的空间并保存各自的值（C 对，D 错）。"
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
        ],
        "explanation": "本题考查多态的优势与作用。借助继承保证代码的复用与维护性（A 对），在此基础上多态极大提高了程序的扩展性，新增子类无需修改已有调用逻辑（C 对）；同时父类引用作为方法形参可以接收任意子类对象实参，使代码更通用（B 对）。D 错在“不能访问子类特有属性和方法”属于父类引用多态下的使用限制（需向下转型解决），而非多态的好处。"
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
        ],
        "explanation": "本题考查 `abstract` 与 `final` 修饰符的规则（要求选出不正确的说法）。A 错误，抽象类虽有构造方法（供子类通过 `super()` 初始化），但不能直接用来实例化对象；B 错误，`abstract` 要求类被继承，`final` 禁止类被继承，二者语义冲突不能同时修饰一个类；D 错误，抽象类中可以不包含任何抽象方法。C 正确，被 `final` 修饰的类不能被继承，确实没有子类，故不选 C，答案选 A、B、D。"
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
        ],
        "explanation": "本题考查 Java 接口的核心语法特性。A 正确，接口中普通方法默认由 `public abstract` 修饰（Java 8 起新增 `default`/`static` 方法，Java 9 起支持 `private` 方法）；C 正确，一个类可以通过 `implements` 同时实现多个接口；D 正确，接口之间可通过 `extends` 实现继承且支持多继承。B 错误，接口不能被直接实例化，语法上不允许定义构造方法。正确答案为 A、C、D。"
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
        ],
        "explanation": "注意本题要求选出“说法错误”的选项。A 错误（应选），`try` 块后可以只接 `finally` 块，不要求必须有 `catch`；B 错误（应选），`finally` 块是可选的，`try-catch` 可单独使用；D 错误（应选），异常处理逻辑应写在 `catch` 块中，而非 `try` 块内。C 说法正确（不选），可能抛出异常的代码应放入 `try` 块中监控。正确答案为 A、B、D。"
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
        ],
        "explanation": "本题考查必检异常（受检异常，Checked Exception）的处理规则。受检异常必须在编译期显式应对：B 正确，可在方法内部使用 `try-catch` 捕获并处理；C 正确，可在方法声明处使用 `throws` 向上抛出交由调用者处理；D 正确，准确概括了“捕获或声明”二选一的强制规则。A 错误，对受检异常不做任何处理会导致编译不通过。正确答案为 B、C、D。"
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
        ],
        "explanation": "本题考查 `java.lang.Exception` 类的定义与继承结构。A 正确，其类声明为 `public class Exception`，是公共类；B 正确，`Exception` 直接继承自 `java.lang.Throwable` 类；D 正确，因为父类 `Throwable` 实现了 `java.io.Serializable` 接口，所以 `Exception` 也可序列化。C 错误，`Throwable` 是类而不是接口，`Exception` 使用 `extends` 继承它。正确答案为 A、B、D。"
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
        ],
        "explanation": "本题考查 Java 集合框架常用类的识别。A 正确，`ArrayList` 是 `List` 接口的动态数组实现类；B 正确，`HashMap` 是 `Map` 接口的哈希表实现类，二者均位于 `java.util` 包中，属于容器类。C 错误，`String` 是 `java.lang` 下的字符串类；D 错误，`Thread` 是 `java.lang` 下的线程类，两者均不属于集合容器框架。正确答案为 A、B。"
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
        ],
        "explanation": "本题考查 `FileInputStream` 类的常用方法。B 正确，`read()` 方法用于从 `FileInputStream` 输入流中读取字节；D 正确，`FileInputStream` 实现了 `Closeable`，使用完毕可调用 `close()` 方法关闭释放资源。A 错误，`FileInputStream` 是顺序字节流，没有 `seek()` 方法（`seek()` 属于 `RandomAccessFile`）；C 错误，`FileInputStream` 不存在 `get()` 方法。正确答案为 B、D。"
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
        ],
        "explanation": "本题考查 Java 垃圾回收（GC）的触发时机。JVM 自动管理内存回收：A 正确，当堆内存中可用空间不足以分配新对象时会触发 GC；B 正确，程序执行处于空闲时段时，后台 GC 线程可能调度清理垃圾对象；D 正确，程序执行收尾或对象生命周期结束时可能发生回收（注：JVM 进程直接退出时通常由操作系统回收进程内存，此处按题库既定口径理解）。C 错误，系统资源繁忙时通常不会主动抢占 CPU 触发 GC。故答案选 A、B、D。"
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
        ],
        "explanation": "本题考查节点流与处理流（包装流）的区分。B 正确，`BufferedReader` 是字符缓冲流，需包装在 `Reader` 节点流上提供缓冲和 `readLine()` 功能；C 正确，`ObjectOutputStream` 是对象序列化流，需依附 `OutputStream` 节点流完成写出。A `FileInputStream` 与 D `FileWriter` 均直接连接底层文件数据源，属于节点流。正确答案为 B、C。"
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
        ],
        "explanation": "本题考查 Java 对象序列化的作用与规则。A 正确，序列化可将对象转为字节流存入文件或磁盘实现持久化；B 正确，序列化后的字节流可在网络中传输并在对端还原；D 正确，`ObjectInputStream` 的 `readObject()` 可从文件输入流中反序列化还原对象。C 错误，`static` 修饰的静态变量属于类而非对象实例，不会被序列化（`transient` 修饰的字段同样不参与默认序列化）。正确答案为 A、B、D。"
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
        ],
        "explanation": "本题考查高效文件读写的流组合方式。C 正确，使用 `BufferedReader` 包装 `FileReader` 组成带缓冲的字符流组合，大幅减少磁盘读写次数；D 正确，使用 `BufferedInputStream` 包装 `FileInputStream` 组成带缓冲的字节流组合，提升读写吞吐率。A 和 B 均只是成对的基础节点流，本身不具备内存缓冲机制，频繁读写效率较低。正确答案为 C、D。"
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
        "code": "public int read() throws IOException\npublic int read(byte[] b) throws IOException\npublic int read(byte[] b, int off, int len) throws IOException",
        "explanation": "本题考查 `FileInputStream` 三种 `read()` 重载方法的语义。A 正确，无参 `read()` 每次读取并返回一个字节数据（末尾返回 `-1`）；B 正确，`read(byte[] b)` 将读取字节放入数组 `b` 并返回实际读取字节数；C 正确，`read(byte[] b, int off, int len)` 从 `b[off]` 起最多存入 `len` 个字节并返回实际读取数量；D 正确，利用字节数组批量读取可大幅减少系统调用，效率显著更高。正确答案为 A、B、C、D。"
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
        ],
        "explanation": "本题考查实现 `Runnable` 接口创建线程的优势。A 正确，避免 Java 单继承局限，实现类仍可继承其他类；B 正确，将线程控制对象与任务体解耦，符合面向对象思想；C 正确，任务逻辑独立封装，便于多条线程共享同一任务实例；D 正确，可灵活为不同线程分配不同的任务对象。E 错误，底层线程调度运行机制相同，并不比继承 `Thread` 效率更高。正确答案为 A、B、C、D。"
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
        ],
        "explanation": "本题考查多线程死锁的概念与预防。A 正确，死锁表现为多个线程互相持有对方所需资源而陷入无限等待；B 正确，同步嵌套且存在多把锁时，若加锁顺序不一致极易引发死锁；C 正确，统一所有线程获取锁的顺序可打破循环等待条件从而避免死锁。D、E 错误，死锁会导致程序卡死甚至崩溃，属于严重的并发故障而非正常现象。正确答案为 A、B、C。"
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
        ],
        "explanation": "本题考查 Java 多线程的生命周期与控制操作。A 启动对应调用 `start()` 使线程进入就绪态；B 暂停可通过 `sleep()` 休眠、`wait()` 等待或 `yield()` 礼让实现；C 唤醒对应 `notify()` / `notifyAll()` 唤醒等待池中的线程；D 加入对应 `join()` 等待目标线程执行结束；E 终止指线程任务正常结束或通过中断标记、控制变量优雅退出（早期 `stop()` 方法已废弃）。以上均属于线程操作，故全选 A、B、C、D、E。"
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
        ],
        "explanation": "本题考查网络编程中的端口号分类与特性。A 正确，端口号为 16 位无符号整数，取值范围为 0~65535；B 正确，0~1023 为知名（公认）端口号，分配给 HTTP（80）等常见网络服务；D 正确，在同一传输协议下，一个端口号同一时间只能被一个进程绑定占用，否则会引发端口冲突。C 错误，1024~49151 属于注册端口号，而 49152~65535 才是动态/私有端口号。故答案选 A、B、D。"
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
        ],
        "explanation": "本题考查 TCP 协议的核心特性。A 正确，TCP 面向连接，正式收发数据前必须通过“三次握手”建立连接；B 正确，TCP 提供可靠传输，借助确认应答（ACK）、超时重传及序列号机制确保数据不丢失、不重复且有序；C 正确，TCP 面向字节流传输，无固定报文边界；D 正确，断开连接时需通过“四次挥手”完整释放双工通道。故全选 A、B、C、D。"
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
        "displayAnswer": "(1) 本类",
        "explanation": "(1) 本题考查访问权限修饰符 `private` 的作用范围。`private` 表示私有访问权限，被其修饰的成员变量或成员方法只能在定义它的“本类”内部直接访问，外部类或其他包中的类无法直接存取，从而保障数据封装性与安全性。"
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
        "displayAnswer": "(1) Lock",
        "explanation": "(1) 在 `java.util.concurrent.locks` 包中，`Lock` 接口定义了比 `synchronized` 更灵活的显式锁操作（如手动 `lock()` 与 `unlock()`、尝试获取锁、可中断锁等），题目中提到的 `ReentrantLock` 正是 `Lock` 接口最常用的可重入锁实现类。"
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
        "code": "import java.io.File;\n\npublic class FileTest {\n    public static void main(String[] args) {\n        File file = new File(\"test.txt\");\n        // (1) 判断文件是否存在\n        if (file.___________()) {\n            System.out.println(\"文件存在！\");\n            // (2) 输出文件的绝对路径\n            System.out.println(\"文件的绝对路径是: \" + file.___________());\n        } else {\n            System.out.println(\"文件不存在！\");\n        }\n    }\n}",
        "explanation": "(1) 本题考查 `java.io.File` 类的常用文件检测方法。判断指定路径对应的文件或目录是否存在，应调用 `exists()` 方法（结合题干模板已在 `file.` 后留有空格，注意避免重复括号或按标准答案补全方法名与括号）。\n(2) 获取该 `File` 对象所表示文件的绝对路径字符串，应调用 `getAbsolutePath()` 方法。"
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
        "afterCode": "以上代码运行后，x 的值为：",
        "explanation": "(1) 本题考查 `do-while` 循环执行流程。`do-while` 先执行循环体再判断条件。初始 `x = 1`：第 1 次执行 `x++` 后 `x = 2`（`2 <= 4` 成立）；第 2 次后 `x = 3`（`3 <= 4` 成立）；第 3 次后 `x = 4`（`4 <= 4` 成立）；第 4 次执行 `x++` 后 `x = 5`，此时 `5 <= 4` 为 `false` 循环终止。故 `x` 最终值为 `5`。"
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
        "afterCode": "以上代码运行输出的两行结果依次为：",
        "explanation": "(1) 执行 `try` 块中的 `2 / 0` 会触发 `ArithmeticException` 异常，后续 `println` 不会执行，控制流立即跳转至匹配的 `catch (Exception e)` 块，首先打印 `进入catch代码块`。\n(2) 无论是否抛出或捕获异常，`finally` 块中的代码都会执行，因此接着打印 `进入finally代码块`。"
      }
    ],
    "judges": [
      {
        "no": 56,
        "origId": 3,
        "tag": "Java基础",
        "stem": "Java 源程序编译后生成的是机器码，可直接在任意操作系统运行。",
        "answer": false,
        "explanation": "Java 源程序（`.java`）经编译后生成的是与平台无关的**字节码**文件（`.class`），而不是直接生成特定 CPU 的机器码；字节码需要依赖不同操作系统上的 Java 虚拟机（JVM）解释或即时编译为本地机器码后才能运行。"
      },
      {
        "no": 57,
        "origId": 8,
        "tag": "递归",
        "stem": "递归算法中必须要有递归终止条件，否则会导致无限递归。",
        "answer": true,
        "explanation": "递归算法通过方法直接或间接调用自身来分解问题，必须至少包含一个明确的递归终止条件（基准情形）并确保每次递归都能向其逼近；否则方法会无限调用自身，最终耗尽调用栈空间并抛出 `StackOverflowError`。"
      },
      {
        "no": 58,
        "origId": 10,
        "tag": "数组",
        "stem": "一个数组可以存放许多不同类型的数值。",
        "answer": false,
        "explanation": "Java 数组是同构数据结构，声明数组时就确定了元素类型，一个数组**只能存放相同数据类型**（或其子类）的数值；它不能像某些动态语言列表那样直接混存任意互不兼容类型的元素。"
      },
      {
        "no": 59,
        "origId": 18,
        "tag": "数组",
        "stem": "数组声明后其大小固定。",
        "answer": true,
        "explanation": "Java 数组一旦创建分配好内存空间后，其长度（元素容量）就固定不可再改变，无法像 `ArrayList` 那样动态扩容或缩容（注：严格语法上“声明”仅定义引用，“创建”时确定长度，此处按常规题意肯定数组定长特性）。"
      },
      {
        "no": 60,
        "origId": 55,
        "tag": "字符串",
        "stem": "Java String 类是不可变类，调用 concat () 方法修改字符串时，会创建新的 String 对象，原对象不变。",
        "answer": true,
        "explanation": "`String` 内部通过 `final` 修饰的字符（JDK 9+ 为字节）数组保存数据，对象一旦创建其内容便不可改变。调用 `concat()` 拼接字符串时，会在底层创建并返回一个包含拼接结果的新 `String` 对象，原有 `String` 对象的内容保持不变。"
      },
      {
        "no": 61,
        "origId": 26,
        "tag": "封装",
        "stem": "封装就是隐藏对象的属性和实现细节,仅对外提供公有的方法。",
        "answer": true,
        "explanation": "封装是面向对象的核心特征之一，其做法正是将对象的内部属性和实现细节隐藏起来（通常设为 `private`），仅对外提供受控的公有方法作为访问入口，从而保证数据安全性并降低模块耦合度。"
      },
      {
        "no": 62,
        "origId": 31,
        "tag": "多态",
        "stem": "父类的引用指向自己子类的对象是多态的一种体现形式。",
        "answer": true,
        "explanation": "父类引用指向子类对象（即向上转型）是多态的经典体现形式。运行时通过该父类引用调用被子类重写的方法时，JVM 会根据实际指向的子类对象动态绑定并执行对应的子类实现，从而呈现不同行为。"
      },
      {
        "no": 63,
        "origId": 32,
        "tag": "面向对象",
        "stem": "面向对象的特点主要可以概括为封装性、继承性和重载性。",
        "answer": false,
        "explanation": "面向对象编程的三大核心特征是**封装性、继承性和多态性**，并不包含“重载性”。方法重载只是同一类中同名不同参的语法机制（常视为编译时多态的表现形式之一），并非面向对象三大基本特点。"
      },
      {
        "no": 64,
        "origId": 36,
        "tag": "接口",
        "stem": "一个类如果实现了接口，就必须重写接口中的所有抽象方法，否则该类必须声明为abstract。",
        "answer": true,
        "explanation": "普通类实现接口时，必须重写该接口及其父接口中所有的抽象方法（Java 8 起接口中的 `default` 和 `static` 方法无需强制重写）；若不全部重写，则该类仍包含未实现的方法，因此必须使用 `abstract` 修饰为抽象类，交给子类继续实现。"
      },
      {
        "no": 65,
        "origId": 46,
        "tag": "异常处理",
        "stem": "如果父类中的方法没有声明异常，那么就不能在子类中对其重写时声明异常。",
        "answer": true,
        "explanation": "根据 Java 方法重写的规则（针对受检异常），子类重写父类方法时，抛出的受检异常范围不能大于父类方法声明的异常范围。若父类方法未声明任何异常，子类重写时便不能新增受检异常声明（但可以抛出非受检的 `RuntimeException` 及其子类）。"
      },
      {
        "no": 66,
        "origId": 53,
        "tag": "异常处理",
        "stem": "RuntimeException 是必须显式捕获的异常类型。",
        "answer": false,
        "explanation": "题干说法错误。`RuntimeException` 及其子类属于非受检异常（运行时异常），如 `NullPointerException`、`ArrayIndexOutOfBoundsException` 等。编译器不会强制要求显式用 `try-catch` 捕获或 `throws` 声明，通常应通过规范编码逻辑来避免。"
      },
      {
        "no": 67,
        "origId": 68,
        "tag": "集合框架",
        "stem": "ArrayList插入和删除操作比LinkedList快。",
        "answer": false,
        "explanation": "【考点】`ArrayList` 与 `LinkedList` 在插入、删除操作上的性能差异。\n【解析】`ArrayList` 底层基于连续数组，在头部或中间位置插入、删除元素时需要移动大量后续元素（时间复杂度为 `O(n)`），通常比仅需修改节点指针的 `LinkedList` 更慢；`ArrayList` 的优势在于按索引随机访问及尾部操作，不能一概而论其插入和删除比 `LinkedList` 快。"
      },
      {
        "no": 68,
        "origId": 69,
        "tag": "集合框架",
        "stem": "HashMap可以存储重复的键。",
        "answer": false,
        "explanation": "【考点】`HashMap` 键（Key）的唯一性约束。\n【解析】`HashMap` 不允许存储重复的键，所有键在集合中必须唯一。当调用 `put()` 插入一个已存在的键时，新值会直接覆盖该键原有的旧值，而不会产生两条重复键的记录；不过不同的键可以对应相同的值（Value）。"
      },
      {
        "no": 69,
        "origId": 79,
        "tag": "多线程",
        "stem": "同步代码块中的锁对象可以是任意对象，但多个线程时，要使用同一个锁对象才能保证线程安全。",
        "answer": true,
        "explanation": "`synchronized (锁对象)` 可以使用任意非空引用类型对象作为监视器锁（Monitor）。但只有当需要互斥访问共享资源的多个线程持有并竞争“同一个锁对象”时，才能实现同一时刻只有一个线程进入同步代码块，从而保障线程安全。"
      },
      {
        "no": 70,
        "origId": 85,
        "tag": "网络编程",
        "stem": "UDP 协议是面向连接的，因此在发送数据之前需要先与对方建立连接。",
        "answer": false,
        "explanation": "题干混淆了 UDP 与 TCP 的连接特性。UDP（用户数据报协议）是无连接的传输层协议，发送数据前无需通过握手建立连接，直接将数据封装成数据报发送即可；面向连接、需先建立连接的是 TCP 协议。"
      }
    ],
    "programmings": [
      {
        "no": 71,
        "origId": 49,
        "tag": "字符串解析",
        "title": "图书价格汇总（字符串分割与解析）",
        "stem": "假设某图书馆中图书记录的输入格式为：“Java程序设计：34；Web程序设计：56；JSP程序设计：20”（每本书的价格为整数，书名与价格之间为中文冒号“：”，图书之间为中文分号“；”）。\n\n编写一个 Java 程序，接收键盘录入的符合上述格式的图书记录字符串，逐行打印每条图书记录并计算输出所有书目的总价格。\n\n输入样例：\nJava程序设计：34；Web程序设计：56；JSP程序设计：20\n\n输出样例：\nJava程序设计：34\nWeb程序设计：56\nJSP程序设计：20\n总价格为110",
        "answerCode": "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scan = new Scanner(System.in);\n        String line = scan.nextLine();\n        scan.close();\n\n        String[] books = line.split(\"；\");\n        int totalPrice = 0;\n        for (String book : books) {\n            System.out.println(book);\n            int price = Integer.parseInt(book.split(\"：\")[1].trim());\n            totalPrice += price;\n        }\n        System.out.println(\"总价格为\" + totalPrice);\n    }\n}",
        "explanation": "【核心考点】`String.split()` 字符串分割、`Integer.parseInt()` 类型转换及循环累加。\n【解题思路】通过 `Scanner.nextLine()` 读取整行图书记录，先以中文分号 `\"；\"` 拆分为多条图书字符串；遍历数组逐行输出各书记录，再对每条记录以中文冒号 `\"：\"` 分割取出下标 `1` 的价格文本，经 `Integer.parseInt()` 转为整型并累加得到总价后打印。\n【易错细节】输入串中的分隔符均为中文全角 `\"；\"` 和 `\"：\"`，不可误用英文半角字符导致分割失败；读取整行应使用 `nextLine()` 而非 `next()`，避免被内容中的潜在空白截断。"
      },
      {
        "no": 72,
        "origId": 43,
        "tag": "接口与多态",
        "title": "计算器接口（接口与多态实现）",
        "stem": "创建一个 Calculator 接口，只包含一个抽象方法 int calculate(int a, int b)；再创建 Adder 类和 Multiplier 类分别实现该接口。\n\n要求：\n1. Calculator 接口定义 int calculate(int a, int b)；\n2. Adder 类实现两数相加，Multiplier 类实现两数相乘；\n3. 从控制台输入两个整数，利用接口引用调用实现类，输出两数的和与积。\n\n输入样例：\n5 3\n\n输出样例：\n相加为8\n相乘为15",
        "answerCode": "import java.util.Scanner;\n\ninterface Calculator {\n    int calculate(int a, int b);\n}\n\nclass Adder implements Calculator {\n    @Override\n    public int calculate(int a, int b) {\n        return a + b;\n    }\n}\n\nclass Multiplier implements Calculator {\n    @Override\n    public int calculate(int a, int b) {\n        return a * b;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scan = new Scanner(System.in);\n        int first = scan.nextInt();\n        int second = scan.nextInt();\n        scan.close();\n\n        Calculator adder = new Adder();\n        Calculator multiplier = new Multiplier();\n        System.out.println(\"相加为\" + adder.calculate(first, second));\n        System.out.println(\"相乘为\" + multiplier.calculate(first, second));\n    }\n}",
        "explanation": "【核心考点】接口的定义与实现（`interface` / `implements`）、多态及 `Scanner` 控制台输入。\n【解题思路】先定义包含 `int calculate(int a, int b)` 的 `Calculator` 接口，再分别编写 `Adder` 与 `Multiplier` 类实现该接口并重写加法、乘法逻辑；在主类中用 `Scanner` 读入两个整数，通过 `Calculator` 接口引用指向实现类对象调用 `calculate()` 输出和与积。\n【易错细节】接口中方法默认为 `public abstract`，实现类重写时访问权限必须显式写为 `public`；注意输出格式为 `相加为` 和 `相乘为` 紧跟结果，不要多加空格或换行。"
      }
    ]
  }
];
