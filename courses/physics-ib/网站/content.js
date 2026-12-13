window.PHYSICS_IB_CONTENT = {
  course: "大学物理 IB",
  examLabel: "期末考试",
  updatedAt: "2026-12-13",
  explanation:
    "一轮笔记按完成打卡；二、三、四轮优先按真实题数计算。没有登记题库时，可直接保存该部分的完成百分比。最后按 25%、35%、30%、10% 汇总。",
  examIntel: {
    title: "期末考试考卷情报",
    totalPoints: 100,
    infoDate: "2026-12-13",
    disclaimer: "以下信息按目前已知的考卷情报整理，用于安排复习优先级；最终题型与范围仍以老师正式通知为准。",
    sections: [
      {
        id: "choice",
        label: "单项选择题",
        count: 15,
        pointsEach: 3,
        total: 45,
        detail: "15 × 3 分",
        note: "覆盖五个部分，恒定磁场大概率主要在这里出现。"
      },
      {
        id: "blank",
        label: "填空题",
        count: 3,
        pointsEach: 5,
        total: 15,
        detail: "每题 2 空 · 共 3 题",
        note: "每个大题号 5 分；两空都要处理，不能只准备单一结论。"
      },
      {
        id: "long",
        label: "计算大题",
        count: 4,
        pointsEach: 10,
        total: 40,
        detail: "4 × 10 分",
        note: "静电学、电磁感应、相对论、近代物理各一道。"
      }
    ],
    bigQuestions: [
      {
        number: "01",
        topic: "静电学",
        difficulty: "较难",
        style: "综合推导 / 多步计算",
        action: "预留整块时间，练从电荷分布到电场、电势、导体或电容的连续推导。"
      },
      {
        number: "02",
        topic: "电磁感应",
        difficulty: "作业风格",
        style: "与作业题相近",
        action: "优先把全部作业题重做到脱稿，重点练方向判断、符号和积分过程。"
      },
      {
        number: "03",
        topic: "相对论",
        difficulty: "重点大题",
        style: "公式选择 + 参照系判断",
        action: "固定练洛伦兹变换、同时性、时间膨胀、长度收缩和能量关系的标准流程。"
      },
      {
        number: "04",
        topic: "近代物理",
        difficulty: "原题改数",
        style: "作业题换数据",
        action: "必须逐题独立重算，掌握模型和单位，不能只背作业答案。"
      }
    ],
    smallQuestionFocus: [
      "恒定磁场主要作为小题：单选题要练方向判断、场强叠加和高频结论。",
      "三道填空题每题两空，复习时必须同时准备公式、方向、单位或极限条件。",
      "近代物理大题存在“作业原题改数”风格，作业题不能只看懂，必须能重新代入计算。",
      "电磁感应大题与作业题风格相似，作业题原题及同类变式应作为最高优先级。",
      "静电学大题较难，单独安排推导演算时间，避免只复习零散结论。"
    ],
    prepActions: [
      {
        label: "先保客观题",
        value: "60 分",
        note: "单选 45 分 + 填空 15 分。基础结论、方向、单位和两空填写需要稳定拿分。"
      },
      {
        label: "再攻四大题",
        value: "40 分",
        note: "每题 10 分，按静电学、电磁感应、相对论、近代物理分块专项训练。"
      },
      {
        label: "作业题优先",
        value: "最高收益",
        note: "电磁感应对应作业风格，近代物理为原题改数；二轮作业复盘直接决定大题表现。"
      },
      {
        label: "恒定磁场补漏",
        value: "小题稳分",
        note: "不按大题投入，但要把选择、填空中的方向题、叠加题和典型模型练熟。"
      }
    ]
  },
  rounds: [
    {
      id: "r1",
      name: "一轮",
      label: "整理各部分笔记",
      weight: 25,
      short: "笔记",
      description: "整理并完成五个部分的笔记，形成可复习、可回查的知识框架。",
      source: "以各部分已整理笔记和课堂内容为准"
    },
    {
      id: "r2",
      name: "二轮",
      label: "弄懂所有作业题",
      weight: 35,
      short: "作业题",
      description: "收集五个部分的全部作业题，完成独立重做、订正和错误归因。",
      source: "以老师布置及实际归档的作业题为准"
    },
    {
      id: "r3",
      name: "三轮",
      label: "弄懂所有工大物理题目",
      weight: 30,
      short: "工大物理题",
      description: "覆盖工大物理题目，按题型总结入口、模型、公式和易错边界。",
      source: "以实际取得的工大物理题目为准"
    },
    {
      id: "r4",
      name: "四轮",
      label: "电磁学与相对论课本题",
      weight: 10,
      short: "课本题",
      description: "弄懂电磁学和相对论相关课本题，量子物理不参加本轮加权。",
      source: "以课本对应章节习题及老师指定范围为准"
    }
  ],
  chapters: [
    {
      id: "ch01",
      number: "第一部分",
      name: "静电学",
      scope: "从电荷、电场到电势、导体、电介质、电容与静电场能量。",
      focus: ["库仑定律与场强叠加", "高斯定理与对称性", "电势与电势能", "导体、电介质与电容", "静电场能量"],
      tasks: {
        r1: {
          noteFile: "",
          noteLabel: "静电学笔记整理"
        },
        r2: {
          total: 0,
          texFile: "",
          pdfFile: "",
          note: "作业题题库待归档；当前可直接记录本部分作业题的完成百分比。"
        },
        r3: {
          total: 0,
          texFile: "",
          pdfFile: "",
          note: "工大物理题目待归档；当前可直接记录本部分完成百分比。"
        },
        r4: {
          total: 0,
          texFile: "",
          pdfFile: "",
          note: "电磁学课本题：登记真实题数后按题计数，否则按完成百分比记录。"
        }
      }
    },
    {
      id: "ch02",
      number: "第二部分",
      name: "恒定磁场",
      scope: "电流产生磁场、磁场高斯定理、安培环路定理、磁场力与磁介质。",
      focus: ["毕奥—萨伐尔定律", "磁通与磁场高斯定理", "安培环路定理", "洛伦兹力与安培力", "磁矩与磁介质"],
      tasks: {
        r1: {
          noteFile: "",
          noteLabel: "恒定磁场笔记整理"
        },
        r2: {
          total: 0,
          texFile: "",
          pdfFile: "",
          note: "作业题题库待归档；当前可直接记录本部分作业题的完成百分比。"
        },
        r3: {
          total: 0,
          texFile: "",
          pdfFile: "",
          note: "工大物理题目待归档；当前可直接记录本部分完成百分比。"
        },
        r4: {
          total: 0,
          texFile: "",
          pdfFile: "",
          note: "电磁学课本题：登记真实题数后按题计数，否则按完成百分比记录。"
        }
      }
    },
    {
      id: "ch03",
      number: "第三部分",
      name: "电磁感应",
      scope: "磁通变化、法拉第电磁感应定律、楞次定律、动生与感生电动势、自感与互感。",
      focus: ["磁通量与感应电流", "法拉第定律与楞次定律", "动生电动势", "感生电场", "自感、互感与磁能"],
      tasks: {
        r1: {
          noteFile: "",
          noteLabel: "电磁感应笔记整理"
        },
        r2: {
          total: 0,
          texFile: "",
          pdfFile: "",
          note: "作业题题库待归档；当前可直接记录本部分作业题的完成百分比。"
        },
        r3: {
          total: 0,
          texFile: "",
          pdfFile: "",
          note: "工大物理题目待归档；当前可直接记录本部分完成百分比。"
        },
        r4: {
          total: 0,
          texFile: "",
          pdfFile: "",
          note: "电磁学课本题：登记真实题数后按题计数，否则按完成百分比记录。"
        }
      }
    },
    {
      id: "ch04",
      number: "第四部分",
      name: "相对论",
      scope: "狭义相对论基本假设、洛伦兹变换、时空观、相对论动量与能量。",
      focus: ["相对性原理与光速不变", "洛伦兹变换", "同时性的相对性", "时间膨胀与长度收缩", "相对论动量、能量与质能关系"],
      tasks: {
        r1: {
          noteFile: "",
          noteLabel: "相对论笔记整理"
        },
        r2: {
          total: 0,
          texFile: "",
          pdfFile: "",
          note: "作业题题库待归档；当前可直接记录本部分作业题的完成百分比。"
        },
        r3: {
          total: 0,
          texFile: "",
          pdfFile: "",
          note: "工大物理题目待归档；当前可直接记录本部分完成百分比。"
        },
        r4: {
          total: 0,
          texFile: "",
          pdfFile: "",
          note: "相对论课本题：登记真实题数后按题计数，否则按完成百分比记录。"
        }
      }
    },
    {
      id: "ch05",
      number: "第五部分",
      name: "量子物理",
      scope: "黑体辐射、光电效应、康普顿散射、波粒二象性、不确定关系与量子力学初步。",
      focus: ["黑体辐射", "光电效应与光子", "康普顿散射", "德布罗意波与不确定关系", "波函数与量子数初步"],
      tasks: {
        r1: {
          noteFile: "",
          noteLabel: "量子物理笔记整理"
        },
        r2: {
          total: 0,
          texFile: "",
          pdfFile: "",
          note: "作业题题库待归档；当前可直接记录本部分作业题的完成百分比。"
        },
        r3: {
          total: 0,
          texFile: "",
          pdfFile: "",
          note: "工大物理题目待归档；当前可直接记录本部分完成百分比。"
        },
        r4: {
          applicable: false,
          total: 0,
          texFile: "",
          pdfFile: "",
          note: "第四轮只统计电磁学与相对论课本题，量子物理本部分不适用。"
        }
      }
    }
  ]
};
