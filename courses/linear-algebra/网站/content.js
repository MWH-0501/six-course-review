window.LINEAR_ALGEBRA_CONTENT = {
  course: "线性代数",
  examLabel: "期末考试",
  updatedAt: "2026-12-19",
  explanation:
    "先计算每章在该轮的完成率，再对六章等权平均；最后按 15%、20%、25%、30%、10% 汇总。题库总题数以实际归档的题目为准。",
  rounds: [
    {
      id: "r1",
      name: "一轮",
      label: "手写笔记",
      weight: 15,
      short: "笔记",
      description: "各章手写笔记全部完成并归档。",
      source: "以你上传的各章手写笔记为准"
    },
    {
      id: "r2",
      name: "二轮",
      label: "作业题复盘",
      weight: 20,
      short: "作业题",
      description: "收集并复盘所有作业题，完成订正与归因。",
      source: "以各章已提供的作业题题库为准"
    },
    {
      id: "r3",
      name: "三轮",
      label: "辅导题 / 俗称网课题",
      weight: 25,
      short: "网课题",
      description: "收集并复盘所有辅导题目和俗称网课题目。",
      source: "以各章已提供的辅导题与网课题题库为准"
    },
    {
      id: "r4",
      name: "四轮",
      label: "没咋了强化网课题",
      weight: 30,
      short: "强化题",
      description: "收集并复盘“没咋了”强化网课的全部题目。",
      source: "以各章已提供的强化网课题题库为准"
    },
    {
      id: "r5",
      name: "五轮",
      label: "练习册补充练习",
      weight: 10,
      short: "补充题",
      description: "把练习册上对应章节的补充练习全部刷完。",
      source: "以练习册各章补充练习题题库为准"
    }
  ],
  chapters: [
    {
      id: "ch01",
      number: "第一章",
      name: "行列式",
      scope: "行列式的性质、展开公式、范德蒙德行列式与 Cramer 法则。",
      focus: ["行列式性质与行列变换", "按行 / 按列展开", "特殊结构行列式", "Cramer 法则"],
      tasks: {
        r1: {
          noteFile: "",
          noteLabel: "第一章手写笔记"
        },
        r2: {
          total: 10,
          texFile: "",
          pdfFile: "../题库/第01章_行列式/二轮_所有作业题/行列式_二轮作业题.pdf",
          note: "已录入行列式二轮作业题 10 题，最终只提供 PDF。"
        },
        r3: {
          total: 0,
          texFile: "",
          pdfFile: "",
          note: "题库尚未录入。归档后在此登记实际题数与文件入口。"
        },
        r4: {
          total: 0,
          texFile: "",
          pdfFile: "",
          note: "题库尚未录入。归档后在此登记实际题数与文件入口。"
        },
        r5: {
          total: 10,
          texFile: "",
          pdfFile: "",
          pdfFiles: [
            { label: "填空题", file: "../题库/第01章_行列式/五轮_练习册补充练习/填空题/行列式五轮_填空题.pdf" },
            { label: "计算题", file: "../题库/第01章_行列式/五轮_练习册补充练习/计算题/行列式五轮_计算题.pdf" }
          ],
          note: "五轮练习册题已按题型整理：填空题 5 题、计算题 5 题，只提供 PDF。"
        }
      }
    },
    {
      id: "ch02",
      number: "第二章",
      name: "矩阵代数",
      scope: "矩阵运算、逆矩阵、初等变换、矩阵方程与秩。",
      focus: ["矩阵乘法与转置", "逆矩阵与伴随矩阵", "初等变换", "矩阵方程", "矩阵的秩"],
      tasks: {
        r1: {
          noteFile: "",
          noteLabel: "第二章手写笔记"
        },
        r2: {
          total: 0,
          estimatedPercent: 50,
          texFile: "",
          pdfFile: "",
          note: "题库尚未录入；按你的要求，本章二轮暂按 50% 估算。录入真实题数后会自动改为按题计数。"
        },
        r3: {
          total: 15,
          texFile: "../题库/第02章_矩阵代数/三轮_辅导与网课题/第02章_矩阵代数_三轮题册.tex",
          pdfFile: "../题库/第02章_矩阵代数/三轮_辅导与网课题/第02章_矩阵代数_三轮题册.pdf",
          note: "已录入 15 道三轮题：选择题 5、填空题 4、计算与证明题 6。"
        },
        r4: {
          total: 0,
          texFile: "",
          pdfFile: "",
          note: "题库尚未录入。归档后在此登记实际题数与文件入口。"
        },
        r5: {
          total: 17,
          texFile: "",
          pdfFile: "",
          pdfFiles: [
            { label: "选择题", file: "../题库/第02章_矩阵代数/五轮_练习册补充练习/选择题/矩阵代数五轮_选择题.pdf" },
            { label: "填空题", file: "../题库/第02章_矩阵代数/五轮_练习册补充练习/填空题/矩阵代数五轮_填空题.pdf" },
            { label: "计算题", file: "../题库/第02章_矩阵代数/五轮_练习册补充练习/计算题/矩阵代数五轮_计算题.pdf" }
          ],
          note: "五轮练习册题已按题型整理：选择题 5 题、填空题 5 题、计算题 7 题，只提供 PDF。"
        }
      }
    },
    {
      id: "ch03",
      number: "第三章",
      name: "线性方程组的解法",
      scope: "齐次与非齐次线性方程组的解、解的结构、含参数方程组的解的判定与通解。",
      focus: ["齐次与非齐次方程组", "解的存在性与唯一性", "基础解系与解空间", "含参数方程组讨论", "通解与高斯消元"],
      tasks: {
        r1: {
          noteFile: "",
          noteLabel: "第三章手写笔记"
        },
        r2: {
          total: 0,
          texFile: "",
          pdfFile: "",
          note: "题库尚未录入。归档后在此登记实际题数与文件入口。"
        },
        r3: {
          total: 10,
          texFile: "",
          pdfFile: "../题库/第03章_线性方程组的解法/三轮_辅导与网课题/第03章_线性方程组的解法_三轮题册.pdf",
          note: "已录入 10 道三轮题：选择题 3、计算与讨论题 7，最终只提供 PDF。"
        },
        r4: {
          total: 0,
          texFile: "",
          pdfFile: "",
          note: "题库尚未录入。归档后在此登记实际题数与文件入口。"
        },
        r5: {
          total: 0,
          texFile: "",
          pdfFile: "",
          note: "题库尚未录入。归档后在此登记实际题数与文件入口。"
        }
      }
    },
    {
      id: "ch04",
      number: "第四章",
      name: "向量",
      scope: "线性相关、线性无关、极大无关组、秩、基与维数及向量空间。",
      focus: ["线性相关与线性无关", "极大无关组与秩", "基、维数与坐标", "向量空间"],
      tasks: {
        r1: {
          noteFile: "",
          noteLabel: "第四章手写笔记"
        },
        r2: {
          total: 10,
          texFile: "",
          pdfFile: "../题库/第04章_向量/二轮_所有作业题/向量空间/向量空间_二轮作业题.pdf",
          note: "类型：向量空间。已录入二轮作业题 10 题，最终只提供 PDF。"
        },
        r3: {
          total: 0,
          texFile: "",
          pdfFile: "",
          note: "题库尚未录入。归档后在此登记实际题数与文件入口。"
        },
        r4: {
          total: 0,
          texFile: "",
          pdfFile: "",
          note: "题库尚未录入。归档后在此登记实际题数与文件入口。"
        },
        r5: {
          total: 0,
          texFile: "",
          pdfFile: "",
          note: "题库尚未录入。归档后在此登记实际题数与文件入口。"
        }
      }
    },
    {
      id: "ch05",
      number: "第五章",
      name: "矩阵相似",
      scope: "特征值与特征向量、相似对角化、实对称矩阵与 Jordan 标准形意识。",
      focus: ["特征值与特征向量", "相似矩阵", "可对角化判定", "实对称矩阵", "最小多项式与 Jordan 块"],
      tasks: {
        r1: {
          noteFile: "",
          noteLabel: "第五章手写笔记"
        },
        r2: {
          total: 0,
          texFile: "",
          pdfFile: "",
          note: "题库尚未录入。归档后在此登记实际题数与文件入口。"
        },
        r3: {
          total: 0,
          texFile: "",
          pdfFile: "",
          note: "题库尚未录入。归档后在此登记实际题数与文件入口。"
        },
        r4: {
          total: 0,
          texFile: "",
          pdfFile: "",
          note: "题库尚未录入。归档后在此登记实际题数与文件入口。"
        },
        r5: {
          total: 0,
          texFile: "",
          pdfFile: "",
          note: "题库尚未录入。归档后在此登记实际题数与文件入口。"
        }
      }
    },
    {
      id: "ch06",
      number: "第六章",
      name: "二次型",
      scope: "二次型矩阵、合同变换、标准形、惯性定理与正定性。",
      focus: ["二次型与对称矩阵", "配方法与正交变换", "标准形与规范形", "惯性定理", "正定二次型"],
      tasks: {
        r1: {
          noteFile: "",
          noteLabel: "第六章手写笔记"
        },
        r2: {
          total: 0,
          texFile: "",
          pdfFile: "",
          note: "题库尚未录入。归档后在此登记实际题数与文件入口。"
        },
        r3: {
          total: 0,
          texFile: "",
          pdfFile: "",
          note: "题库尚未录入。归档后在此登记实际题数与文件入口。"
        },
        r4: {
          total: 0,
          texFile: "",
          pdfFile: "",
          note: "题库尚未录入。归档后在此登记实际题数与文件入口。"
        },
        r5: {
          total: 0,
          texFile: "",
          pdfFile: "",
          note: "题库尚未录入。归档后在此登记实际题数与文件入口。"
        }
      }
    }
  ]
};
