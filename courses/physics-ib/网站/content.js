window.PHYSICS_IB_CONTENT = {
  course: "大学物理 IB",
  examLabel: "期末考试",
  updatedAt: "2026-12-13",
  explanation:
    "一轮笔记按完成打卡；二、三、四轮优先按真实题数计算。没有登记题库时，可直接保存该部分的完成百分比。最后按 25%、35%、30%、10% 汇总。",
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
