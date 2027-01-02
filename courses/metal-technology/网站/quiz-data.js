window.METAL_REVIEW_QUIZ = {
  "version": "2026-12-31.surface-227",
  "generatedFrom": "离线题库数据（TeX 维护源已按下架要求删除）",
  "pools": {
    "quiz": {
      "label": "小测题",
      "groupSize": 10,
      "tone": "quiz"
    },
    "key": {
      "label": "重点题",
      "groupSize": 10,
      "tone": "key",
      "note": "重点题用红色标识"
    }
  },
  "families": {
    "objective": {
      "label": "小题",
      "groupSize": 10,
      "description": "选择与判断 · 提交后自动判分"
    },
    "subjective": {
      "label": "大题",
      "groupSize": 5,
      "description": "简答 · 对照参考答案自评"
    }
  },
  "types": {
    "single": {
      "label": "单选",
      "family": "objective"
    },
    "multiple": {
      "label": "多选",
      "family": "objective"
    },
    "judgment": {
      "label": "判断",
      "family": "objective"
    },
    "short": {
      "label": "简答",
      "family": "subjective"
    }
  },
  "meta": {
    "total": 283,
    "byPool": {
      "quiz": 104,
      "key": 179
    },
    "byFamily": {
      "objective": 193,
      "subjective": 90
    },
    "byType": {
      "single": 69,
      "multiple": 44,
      "judgment": 80,
      "short": 90
    },
    "sourceHashes": {
      "第02章_铸造/选择题/选择题.tex": "009db483c533f1ddeaa59d3f0a87003f935e32fac86fc621acf460dce54f75fd",
      "第02章_铸造/判断题/判断题.tex": "da4eede0477e26eca3ac8af1f17423ab7868f9dacb7b5c5edc00949caa17142f",
      "第02章_铸造/简答题/简答题.tex": "4e0d090d6a5b7a11b8816813da76ece03a9c6c1f98b516066f96fe9fb193329f",
      "第03章_压力加工/选择题/选择题.tex": "4c3e6e8649bc8e48cc99cd172383ed60f88c1b36248d333dfe155e0340225006",
      "第04章_焊接/选择题/选择题.tex": "6bea8d6e66a344c50db218a7ae5e88563506ab55ada17099794066a2bfe49cce",
      "第05章_切削加工基础/选择题/选择题.tex": "4ddd26dd7bc6f2ad739194a5baec0668bd263eafe53fe0d2e19f1b2cf6eef9ee",
      "第05章_切削加工基础/判断题/判断题.tex": "daf4ec4755ca8e2b245a63dcde19b0b9ee099e09bd6840319bc849deefd83804",
      "第05章_切削加工基础/简答题/简答题.tex": "2b3a60f2888b5490dd5a7ea0d7cfbb1a1ee8f31db35dd32a5dab87d9be2cac99",
      "第08章_特种加工/简答题/简答题.pdf": "0a07163ba6de84ef6aeb835443fb6bcdc55d9490a48271ee29868bc512ad41bc",
      "第七章数控加工是非题合集.txt": "42f34d5caf68cca55918bddea74936c69ad4e69f602a39dc49dd9c1d869e28f0",
      "第九章 机械加工工艺过程.txt": "300632a374b466f5c5d2ec4988cf96e7753b250b2c88081dd26664968ce05bc8",
      "第六章常见表面切削加工简答题.txt": "b7002981fdba251f1e229c7fdbcddb2b99a7652a3fff14ed30c555fda2fd9aa4",
      "第一章工程材料.txt": "aab34669ecb9aec0307069440cd04e8492a73609f5ef5cbbe18233ee69233f5a"
    }
  },
  "questions": [
    {
      "id": "ch02-single-01",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch02",
      "type": "single",
      "typeLabel": "单项选择题",
      "promptHtml": "金属材料的各种力学性能有着密切的联系，通常提高金属材料的强度，其塑性会（）。",
      "options": [
        {
          "label": "A",
          "html": "升高"
        },
        {
          "label": "B",
          "html": "降低"
        },
        {
          "label": "C",
          "html": "不变"
        }
      ],
      "correct": [
        "B"
      ],
      "answerHtml": "B",
      "explanationHtml": "提高金属材料的强度和硬度，通常会使塑性和韧性降低。",
      "solutionBlocks": [],
      "source": {
        "file": "第02章_铸造/选择题/选择题.tex",
        "number": 1
      }
    },
    {
      "id": "ch02-single-02",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch02",
      "type": "single",
      "typeLabel": "单项选择题",
      "promptHtml": "莱氏体是（）的机械混合物。",
      "options": [
        {
          "label": "A",
          "html": "铁素体和渗碳体"
        },
        {
          "label": "B",
          "html": "奥氏体和渗碳体"
        },
        {
          "label": "C",
          "html": "铁素体和奥氏体"
        }
      ],
      "correct": [
        "B"
      ],
      "answerHtml": "B",
      "explanationHtml": "高温下的莱氏体由奥氏体和渗碳体机械混合而成；727 ℃以下的转变产物通常记作变态莱氏体。",
      "solutionBlocks": [],
      "source": {
        "file": "第02章_铸造/选择题/选择题.tex",
        "number": 2
      }
    },
    {
      "id": "ch02-single-03",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch02",
      "type": "single",
      "typeLabel": "单项选择题",
      "promptHtml": "纯铁在常温下是（）晶格类型。",
      "options": [
        {
          "label": "A",
          "html": "体心立方"
        },
        {
          "label": "B",
          "html": "面心立方"
        },
        {
          "label": "C",
          "html": "密排六方"
        }
      ],
      "correct": [
        "A"
      ],
      "answerHtml": "A",
      "explanationHtml": "常温下的纯铁为 <span class=\"math\">α</span>-Fe，具有体心立方晶格；<span class=\"math\">γ</span>-Fe 为面心立方晶格。",
      "solutionBlocks": [],
      "source": {
        "file": "第02章_铸造/选择题/选择题.tex",
        "number": 3
      }
    },
    {
      "id": "ch02-single-04",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch02",
      "type": "single",
      "typeLabel": "单项选择题",
      "promptHtml": "HT200适合（）生产。",
      "options": [
        {
          "label": "A",
          "html": "铸造"
        },
        {
          "label": "B",
          "html": "锻造"
        },
        {
          "label": "C",
          "html": "焊接"
        }
      ],
      "correct": [
        "A"
      ],
      "answerHtml": "A",
      "explanationHtml": "HT200 是灰铸铁牌号，塑性、韧性低，不能锻造，焊接性也差，主要采用铸造生产。",
      "solutionBlocks": [],
      "source": {
        "file": "第02章_铸造/选择题/选择题.tex",
        "number": 4
      }
    },
    {
      "id": "ch02-single-05",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch02",
      "type": "single",
      "typeLabel": "单项选择题",
      "promptHtml": "HT200中石墨的形态为（）。",
      "options": [
        {
          "label": "A",
          "html": "球状"
        },
        {
          "label": "B",
          "html": "片状"
        },
        {
          "label": "C",
          "html": "团絮状"
        }
      ],
      "correct": [
        "B"
      ],
      "answerHtml": "B",
      "explanationHtml": "HT200 为普通灰铸铁，其中的石墨呈片状；球状石墨对应球墨铸铁，团絮状石墨对应可锻铸铁。",
      "solutionBlocks": [],
      "source": {
        "file": "第02章_铸造/选择题/选择题.tex",
        "number": 5
      }
    },
    {
      "id": "ch02-single-06",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch02",
      "type": "single",
      "typeLabel": "单项选择题",
      "promptHtml": "设计铸件的外部形状时，应该尽量避免外部（）。",
      "options": [
        {
          "label": "A",
          "html": "呈斜面"
        },
        {
          "label": "B",
          "html": "呈锥面"
        },
        {
          "label": "C",
          "html": "侧凹"
        }
      ],
      "correct": [
        "C"
      ],
      "answerHtml": "C",
      "explanationHtml": "外部侧凹会增加起模困难，往往需要增加分型面或活块，应尽量改为凸台、筋条等便于起模的结构。",
      "solutionBlocks": [],
      "source": {
        "file": "第02章_铸造/选择题/选择题.tex",
        "number": 6
      }
    },
    {
      "id": "ch02-single-07",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch02",
      "type": "single",
      "typeLabel": "单项选择题",
      "promptHtml": "设计铸件的内腔时，应该尽量简化造型工艺，（）。",
      "options": [
        {
          "label": "A",
          "html": "少用或不用型芯"
        },
        {
          "label": "B",
          "html": "多用型芯"
        },
        {
          "label": "C",
          "html": "多用型芯撑"
        }
      ],
      "correct": [
        "A"
      ],
      "answerHtml": "A",
      "explanationHtml": "内腔越复杂，型芯制作、安放、固定、排气和清理越困难；应尽量少用或不用型芯。",
      "solutionBlocks": [],
      "source": {
        "file": "第02章_铸造/选择题/选择题.tex",
        "number": 7
      }
    },
    {
      "id": "ch02-single-08",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch02",
      "type": "single",
      "typeLabel": "单项选择题",
      "promptHtml": "铸件产生内应力的基本原因是（）。",
      "options": [
        {
          "label": "A",
          "html": "凝固收缩"
        },
        {
          "label": "B",
          "html": "固态收缩"
        },
        {
          "label": "C",
          "html": "液态收缩"
        }
      ],
      "correct": [
        "B"
      ],
      "answerHtml": "B",
      "explanationHtml": "液态和凝固收缩主要引起缩孔、缩松；固态收缩不均匀或受到阻碍，是产生铸造内应力、变形和裂纹的基本原因。",
      "solutionBlocks": [],
      "source": {
        "file": "第02章_铸造/选择题/选择题.tex",
        "number": 8
      }
    },
    {
      "id": "ch02-single-09",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch02",
      "type": "single",
      "typeLabel": "单项选择题",
      "promptHtml": "设计铸件时，铸件壁厚必须大于合金的最小壁厚，否则会出现（）缺陷。",
      "options": [
        {
          "label": "A",
          "html": "缩孔"
        },
        {
          "label": "B",
          "html": "气孔"
        },
        {
          "label": "C",
          "html": "冷隔"
        }
      ],
      "correct": [
        "C"
      ],
      "answerHtml": "C",
      "explanationHtml": "壁厚过小时金属液冷却过快、流动性迅速下降，易产生浇不足或冷隔；本题所列选项中应选冷隔。",
      "solutionBlocks": [],
      "source": {
        "file": "第02章_铸造/选择题/选择题.tex",
        "number": 9
      }
    },
    {
      "id": "ch02-single-10",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch02",
      "type": "single",
      "typeLabel": "单项选择题",
      "promptHtml": "适合生产小型、薄壁、复杂形状低熔点合金铸件的方法是（）。",
      "options": [
        {
          "label": "A",
          "html": "金属型铸造"
        },
        {
          "label": "B",
          "html": "压力铸造"
        },
        {
          "label": "C",
          "html": "低压铸造"
        }
      ],
      "correct": [
        "B"
      ],
      "answerHtml": "B",
      "explanationHtml": "压力铸造以高压、高速将金属液充入金属型，适合大批量生产小型、薄壁、形状复杂的低熔点有色合金铸件。",
      "solutionBlocks": [],
      "source": {
        "file": "第02章_铸造/选择题/选择题.tex",
        "number": 10
      }
    },
    {
      "id": "ch02-single-11",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch02",
      "type": "single",
      "typeLabel": "单项选择题",
      "promptHtml": "适合生产管、套类铸件的方法是（）。",
      "options": [
        {
          "label": "A",
          "html": "熔模铸造"
        },
        {
          "label": "B",
          "html": "离心铸造"
        },
        {
          "label": "C",
          "html": "低压铸造"
        }
      ],
      "correct": [
        "B"
      ],
      "answerHtml": "B",
      "explanationHtml": "离心铸造利用铸型旋转产生的离心力使金属液充型和凝固，特别适合管、套、缸套等圆筒类铸件。",
      "solutionBlocks": [],
      "source": {
        "file": "第02章_铸造/选择题/选择题.tex",
        "number": 11
      }
    },
    {
      "id": "ch02-single-12",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch02",
      "type": "single",
      "typeLabel": "单项选择题",
      "promptHtml": "为防止热应力的形成，其铸造工艺采用（）。",
      "options": [
        {
          "label": "A",
          "html": "顺序凝固"
        },
        {
          "label": "B",
          "html": "同时凝固"
        },
        {
          "label": "C",
          "html": "提高型砂强度"
        },
        {
          "label": "D",
          "html": "提高型砂退让性"
        }
      ],
      "correct": [
        "B"
      ],
      "answerHtml": "B",
      "explanationHtml": "同时凝固通过缩小铸件各部分温差、使冷却和收缩更趋同步来减小热应力；顺序凝固主要用于补缩。",
      "solutionBlocks": [],
      "source": {
        "file": "第02章_铸造/选择题/选择题.tex",
        "number": 12
      }
    },
    {
      "id": "ch02-single-13",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch02",
      "type": "single",
      "typeLabel": "单项选择题",
      "promptHtml": "为防止铸件产生机械应力，其铸造工艺采用（）。",
      "options": [
        {
          "label": "A",
          "html": "提高型砂透气性"
        },
        {
          "label": "B",
          "html": "提高型砂耐火性"
        },
        {
          "label": "C",
          "html": "提高型砂退让性"
        }
      ],
      "correct": [
        "C"
      ],
      "answerHtml": "C",
      "explanationHtml": "机械应力来自铸型或型芯对固态收缩的阻碍；提高型砂和型芯的退让性，可减小这种机械阻碍。",
      "solutionBlocks": [],
      "source": {
        "file": "第02章_铸造/选择题/选择题.tex",
        "number": 13
      }
    },
    {
      "id": "ch02-single-14",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch02",
      "type": "single",
      "typeLabel": "单项选择题",
      "promptHtml": "设计铸件时，其壁不宜过薄是防止出现（）缺陷。",
      "options": [
        {
          "label": "A",
          "html": "缩孔、缩松"
        },
        {
          "label": "B",
          "html": "浇不足、冷隔"
        },
        {
          "label": "C",
          "html": "偏芯"
        },
        {
          "label": "D",
          "html": "错型"
        }
      ],
      "correct": [
        "B"
      ],
      "answerHtml": "B",
      "explanationHtml": "壁厚过薄时，金属液流经薄壁处冷却快、黏度增大并过早失去流动性，容易产生浇不足或冷隔。",
      "solutionBlocks": [],
      "source": {
        "file": "第02章_铸造/选择题/选择题.tex",
        "number": 14
      }
    },
    {
      "id": "ch02-single-15",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch02",
      "type": "single",
      "typeLabel": "单项选择题",
      "promptHtml": "由于铸件壁厚不均匀，冷却时会形成内应力，室温下厚壁受（）。",
      "options": [
        {
          "label": "A",
          "html": "拉应力"
        },
        {
          "label": "B",
          "html": "压应力"
        },
        {
          "label": "C",
          "html": "剪应力"
        },
        {
          "label": "D",
          "html": "扭转应力"
        }
      ],
      "correct": [
        "A"
      ],
      "answerHtml": "A",
      "explanationHtml": "热应力常呈“厚拉薄压”：厚壁冷却较慢，最终收缩受已冷却部分约束而受拉；薄壁受压。",
      "solutionBlocks": [],
      "source": {
        "file": "第02章_铸造/选择题/选择题.tex",
        "number": 15
      }
    },
    {
      "id": "ch02-multiple-16",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch02",
      "type": "multiple",
      "typeLabel": "多项选择题",
      "promptHtml": "下列关于金属材料的晶体结构正确的是（）。",
      "options": [
        {
          "label": "A",
          "html": "室温下纯铁的晶体结构是体心立方"
        },
        {
          "label": "B",
          "html": "铁素体的晶体结构是体心立方"
        },
        {
          "label": "C",
          "html": "奥氏体的晶体结构是面心立方"
        }
      ],
      "correct": [
        "A",
        "B",
        "C"
      ],
      "answerHtml": "A、B、C",
      "explanationHtml": "室温下纯铁为 <span class=\"math\">α</span>-Fe，铁素体也是体心立方晶格；奥氏体为面心立方晶格。三项均正确。",
      "solutionBlocks": [],
      "source": {
        "file": "第02章_铸造/选择题/选择题.tex",
        "number": 16
      }
    },
    {
      "id": "ch02-multiple-17",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch02",
      "type": "multiple",
      "typeLabel": "多项选择题",
      "promptHtml": "下列关于铁碳合金的相描述正确的是（）。",
      "options": [
        {
          "label": "A",
          "html": "珠光体是铁素体和渗碳体的机械混合物"
        },
        {
          "label": "B",
          "html": "莱氏体是奥氏体和渗碳体的机械混合物"
        },
        {
          "label": "C",
          "html": "铁素体和奥氏体是固溶体"
        },
        {
          "label": "D",
          "html": "渗碳体是金属化合物"
        }
      ],
      "correct": [
        "A",
        "B",
        "C",
        "D"
      ],
      "answerHtml": "A、B、C、D",
      "explanationHtml": "珠光体由铁素体和渗碳体组成；高温莱氏体由奥氏体和渗碳体组成；铁素体、奥氏体均为固溶体；渗碳体是金属化合物。",
      "solutionBlocks": [],
      "source": {
        "file": "第02章_铸造/选择题/选择题.tex",
        "number": 17
      }
    },
    {
      "id": "ch02-multiple-18",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch02",
      "type": "multiple",
      "typeLabel": "多项选择题",
      "promptHtml": "下列关于铸铁中石墨形态描述正确的是（）。",
      "options": [
        {
          "label": "A",
          "html": "灰铸铁中的石墨呈片状"
        },
        {
          "label": "B",
          "html": "蠕墨铸铁中的石墨呈蠕虫状"
        },
        {
          "label": "C",
          "html": "可锻铸铁中的石墨呈团絮状"
        },
        {
          "label": "D",
          "html": "球墨铸铁中的石墨呈球状"
        }
      ],
      "correct": [
        "A",
        "B",
        "C",
        "D"
      ],
      "answerHtml": "A、B、C、D",
      "explanationHtml": "四类铸铁的石墨形态依次为片状、蠕虫状、团絮状、球状，四项均正确。",
      "solutionBlocks": [],
      "source": {
        "file": "第02章_铸造/选择题/选择题.tex",
        "number": 18
      }
    },
    {
      "id": "ch02-multiple-19",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch02",
      "type": "multiple",
      "typeLabel": "多项选择题",
      "promptHtml": "关于铸造描述正确的是（）。",
      "options": [
        {
          "label": "A",
          "html": "铸造的实质是液态成形"
        },
        {
          "label": "B",
          "html": "铸造可以成形复杂零件"
        },
        {
          "label": "C",
          "html": "铸造适应范围广"
        },
        {
          "label": "D",
          "html": "铸造生产成本低"
        },
        {
          "label": "E",
          "html": "铸件的力学性能较压力加工件的高"
        }
      ],
      "correct": [
        "A",
        "B",
        "C",
        "D"
      ],
      "answerHtml": "A、B、C、D",
      "explanationHtml": "铸造使液态合金在铸型中冷却凝固成形，适于制造形状复杂、尤其带复杂内腔的毛坯，适应范围广、设备费用相对低。E 错：铸态组织通常较粗大，并可能有缩孔、缩松，力学性能一般不及同材质压力加工件。",
      "solutionBlocks": [],
      "source": {
        "file": "第02章_铸造/选择题/选择题.tex",
        "number": 19
      }
    },
    {
      "id": "ch02-multiple-20",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch02",
      "type": "multiple",
      "typeLabel": "多项选择题",
      "promptHtml": "关于合金的流动性说法正确的是（）。",
      "options": [
        {
          "label": "A",
          "html": "合金的流动性差易产生浇不足和冷隔缺陷"
        },
        {
          "label": "B",
          "html": "合金的流动性好易制造薄壁和形状复杂的铸件"
        },
        {
          "label": "C",
          "html": "共晶成分的合金的流动性好"
        },
        {
          "label": "D",
          "html": "亚、过共晶成分的流动性好"
        }
      ],
      "correct": [
        "A",
        "B",
        "C"
      ],
      "answerHtml": "A、B、C",
      "explanationHtml": "流动性差时，金属液可能在凝固前不能充满型腔，易产生浇不足和冷隔；流动性好则有利于充满薄壁、复杂型腔。共晶成分结晶温度范围最窄，枝晶阻碍小，流动性好；亚共晶、过共晶成分的结晶温度范围较宽，流动性通常较差，D 错。",
      "solutionBlocks": [],
      "source": {
        "file": "第02章_铸造/选择题/选择题.tex",
        "number": 20
      }
    },
    {
      "id": "ch02-multiple-21",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch02",
      "type": "multiple",
      "typeLabel": "多项选择题",
      "promptHtml": "影响合金流动性的主要因素有（）。",
      "options": [
        {
          "label": "A",
          "html": "合金的化学成分"
        },
        {
          "label": "B",
          "html": "浇注温度"
        },
        {
          "label": "C",
          "html": "铸型充填条件"
        }
      ],
      "correct": [
        "A",
        "B",
        "C"
      ],
      "answerHtml": "A、B、C",
      "explanationHtml": "化学成分决定结晶温度范围；浇注温度影响保持液态的时间和黏度；铸型导热、预热、充型压力和型腔阻力等充填条件也会影响实际充型能力。",
      "solutionBlocks": [],
      "source": {
        "file": "第02章_铸造/选择题/选择题.tex",
        "number": 21
      }
    },
    {
      "id": "ch02-multiple-22",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch02",
      "type": "multiple",
      "typeLabel": "多项选择题",
      "promptHtml": "关于铸造缺陷说法正确的是（）。",
      "options": [
        {
          "label": "A",
          "html": "顺序凝固方式可以防止在铸件内产生缩孔和缩松"
        },
        {
          "label": "B",
          "html": "同时凝固方式可以防止在铸件内产生热应力"
        },
        {
          "label": "C",
          "html": "增加铸型或型芯的退让性可以防止在铸件内产生机械应力"
        },
        {
          "label": "D",
          "html": "铸件受残余压应力的部位产生内凹变形"
        },
        {
          "label": "E",
          "html": "铸件受残余压应力的部位产生外凸变形"
        }
      ],
      "correct": [
        "A",
        "B",
        "C",
        "E"
      ],
      "answerHtml": "A、B、C、E",
      "explanationHtml": "顺序凝固建立朝向冒口的补缩通道，防止缩孔、缩松；同时凝固缩小温差，减小热应力；提高退让性可减少机械阻碍。残余压应力区通过拉伸变形而外凸，残余拉应力区则内凹，因此 E 对、D 错。",
      "solutionBlocks": [],
      "source": {
        "file": "第02章_铸造/选择题/选择题.tex",
        "number": 22
      }
    },
    {
      "id": "ch02-multiple-23",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch02",
      "type": "multiple",
      "typeLabel": "多项选择题",
      "promptHtml": "铸件浇注位置的选择应考虑（）原则。",
      "options": [
        {
          "label": "A",
          "html": "铸件的重要加工面朝下或位于侧面"
        },
        {
          "label": "B",
          "html": "铸件的大平面朝下"
        },
        {
          "label": "C",
          "html": "应有利铸件的补缩"
        },
        {
          "label": "D",
          "html": "应有利于充填铸型"
        },
        {
          "label": "E",
          "html": "应能减少型芯的数量，便于型芯的固定和排气"
        }
      ],
      "correct": [
        "A",
        "B",
        "C",
        "D",
        "E"
      ],
      "answerHtml": "A、B、C、D、E",
      "explanationHtml": "五项均为浇注位置选择原则：重要面朝下或侧面以提高质量；大平面朝下可减少上部型砂受热损坏；同时兼顾补缩、充型和减少并稳定、排气型芯。",
      "solutionBlocks": [],
      "source": {
        "file": "第02章_铸造/选择题/选择题.tex",
        "number": 23
      }
    },
    {
      "id": "ch02-multiple-24",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch02",
      "type": "multiple",
      "typeLabel": "多项选择题",
      "promptHtml": "铸型分型面的选择应考虑（）原则。",
      "options": [
        {
          "label": "A",
          "html": "应使铸件全部或大部分置于同一半型内"
        },
        {
          "label": "B",
          "html": "应减少分型面的数目"
        },
        {
          "label": "C",
          "html": "应尽量选用平面"
        },
        {
          "label": "D",
          "html": "应便于下芯、合型及检查型腔尺寸"
        }
      ],
      "correct": [
        "A",
        "B",
        "C",
        "D"
      ],
      "answerHtml": "A、B、C、D",
      "explanationHtml": "四项均为分型面选择原则，目的是减少错型、简化造型与合型，方便安放型芯和检查型腔。",
      "solutionBlocks": [],
      "source": {
        "file": "第02章_铸造/选择题/选择题.tex",
        "number": 24
      }
    },
    {
      "id": "ch02-multiple-25",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch02",
      "type": "multiple",
      "typeLabel": "多项选择题",
      "promptHtml": "下列关于特种铸造说法正确的是（）。",
      "options": [
        {
          "label": "A",
          "html": "金属型铸造又称永久型铸造"
        },
        {
          "label": "B",
          "html": "压力铸造易产生皮下气孔，主要用于低熔点、小型、薄壁有色金属件的铸造"
        },
        {
          "label": "C",
          "html": "低压铸造主要用于质量要求高的铝合金、镁合金件的铸造"
        },
        {
          "label": "D",
          "html": "熔模铸造又称精密铸造"
        },
        {
          "label": "E",
          "html": "离心铸造便于铸造管套、双金属铸件"
        }
      ],
      "correct": [
        "A",
        "B",
        "C",
        "D",
        "E"
      ],
      "answerHtml": "A、B、C、D、E",
      "explanationHtml": "金属型可重复使用，又称永久型；压力铸造高速充型易卷入气体，适合低熔点、小型薄壁有色合金件；低压铸造充型平稳、组织致密，适合高质量铝镁合金件；熔模铸造精度高，又称精密铸造；离心铸造适合管、套、缸套及双金属件。",
      "solutionBlocks": [],
      "source": {
        "file": "第02章_铸造/选择题/选择题.tex",
        "number": 25
      }
    },
    {
      "id": "ch02-multiple-26",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch02",
      "type": "multiple",
      "typeLabel": "多项选择题",
      "promptHtml": "关于铸造工艺对铸件外形设计的要求说法正确的是（）。",
      "options": [
        {
          "label": "A",
          "html": "应避免外部侧凹"
        },
        {
          "label": "B",
          "html": "分型面尽量平直"
        },
        {
          "label": "C",
          "html": "分型面为任意表面"
        },
        {
          "label": "D",
          "html": "改进凸台、筋条结构便于铸造"
        }
      ],
      "correct": [
        "A",
        "B",
        "D"
      ],
      "answerHtml": "A、B、D",
      "explanationHtml": "应避免外部侧凹、使分型面尽量平直，并改进凸台和筋条结构以便起模和简化造型；分型面不能任意选取，C 错。",
      "solutionBlocks": [],
      "source": {
        "file": "第02章_铸造/选择题/选择题.tex",
        "number": 26
      }
    },
    {
      "id": "ch02-multiple-27",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch02",
      "type": "multiple",
      "typeLabel": "多项选择题",
      "promptHtml": "关于铸造工艺对铸件内腔设计的要求说法正确的是（）。",
      "options": [
        {
          "label": "A",
          "html": "尽量多用型芯"
        },
        {
          "label": "B",
          "html": "尽量少用型芯"
        },
        {
          "label": "C",
          "html": "应便于型芯的固定、排气和清理"
        }
      ],
      "correct": [
        "B",
        "C"
      ],
      "answerHtml": "B、C",
      "explanationHtml": "内腔设计应尽量减少或不用型芯，以简化造型、降低成本；确需型芯时，还应便于安放固定、排气和清理，A 错。",
      "solutionBlocks": [],
      "source": {
        "file": "第02章_铸造/选择题/选择题.tex",
        "number": 27
      }
    },
    {
      "id": "ch02-multiple-28",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch02",
      "type": "multiple",
      "typeLabel": "多项选择题",
      "promptHtml": "合金的铸造性能对铸件的壁厚设计要求说法正确的是（）。",
      "options": [
        {
          "label": "A",
          "html": "铸件的壁厚可以任意大小"
        },
        {
          "label": "B",
          "html": "铸件的壁厚不应小于最小壁厚"
        },
        {
          "label": "C",
          "html": "铸件壁厚不应过厚"
        },
        {
          "label": "D",
          "html": "铸件的壁厚应相等"
        },
        {
          "label": "E",
          "html": "铸件的壁厚应均匀"
        }
      ],
      "correct": [
        "B",
        "C",
        "E"
      ],
      "answerHtml": "B、C、E",
      "explanationHtml": "壁太薄易浇不足、冷隔，壁太厚易形成热节和缩孔、缩松，因此不应小于最小壁厚也不应过厚。壁厚均匀指各壁冷却速度相近，并非要求所有壁厚绝对相等，故 E 对、D 错。",
      "solutionBlocks": [],
      "source": {
        "file": "第02章_铸造/选择题/选择题.tex",
        "number": 28
      }
    },
    {
      "id": "ch02-multiple-29",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch02",
      "type": "multiple",
      "typeLabel": "多项选择题",
      "promptHtml": "合金的铸造性能对铸件壁的连接设计要求说法正确的是（）。",
      "options": [
        {
          "label": "A",
          "html": "铸件壁连接处应设计结构内、外圆角"
        },
        {
          "label": "B",
          "html": "铸件壁之间应避免锐角连接和交叉"
        },
        {
          "label": "C",
          "html": "厚壁与薄壁间的连接要逐渐过渡"
        },
        {
          "label": "D",
          "html": "铸件壁连接处可以任意设计"
        }
      ],
      "correct": [
        "A",
        "B",
        "C"
      ],
      "answerHtml": "A、B、C",
      "explanationHtml": "连接处设内外圆角可减小应力集中和热节，避免锐角连接和交叉，厚薄壁之间逐渐过渡可缓和冷却速度与截面刚度突变。连接处不能任意设计，D 错。",
      "solutionBlocks": [],
      "source": {
        "file": "第02章_铸造/选择题/选择题.tex",
        "number": 29
      }
    },
    {
      "id": "ch02-judgment-01",
      "pool": "key",
      "family": "objective",
      "chapterId": "ch02",
      "type": "judgment",
      "typeLabel": "判断题",
      "promptHtml": "合金流动性差时，铸件容易出现浇不足或冷隔的缺陷。",
      "options": [],
      "correct": true,
      "answerHtml": "正确",
      "explanationHtml": "流动性决定液态合金能否在凝固前充满型腔。流动性差时，金属液可能未充满型腔而形成浇不足；两股金属液相遇后未充分熔合，则会形成冷隔。",
      "solutionBlocks": [],
      "source": {
        "file": "第02章_铸造/判断题/判断题.tex",
        "number": 1
      }
    },
    {
      "id": "ch02-judgment-02",
      "pool": "key",
      "family": "objective",
      "chapterId": "ch02",
      "type": "judgment",
      "typeLabel": "判断题",
      "promptHtml": "共晶成分合金流动性最好。",
      "options": [],
      "correct": true,
      "answerHtml": "正确",
      "explanationHtml": "共晶成分的结晶温度范围最窄，凝固时液固两相共存区小，先析出固相和枝晶骨架对液流的阻碍较少，因此流动性最好。",
      "solutionBlocks": [],
      "source": {
        "file": "第02章_铸造/判断题/判断题.tex",
        "number": 2
      }
    },
    {
      "id": "ch02-judgment-03",
      "pool": "key",
      "family": "objective",
      "chapterId": "ch02",
      "type": "judgment",
      "typeLabel": "判断题",
      "promptHtml": "合金液态、凝固收缩越快，缩孔越大。",
      "options": [],
      "correct": true,
      "answerHtml": "正确",
      "explanationHtml": "液态收缩和凝固收缩会减少可补缩的金属体积。收缩量越大且得不到足够补缩时，铸件最后凝固部位形成的缩孔容积越大。",
      "solutionBlocks": [],
      "source": {
        "file": "第02章_铸造/判断题/判断题.tex",
        "number": 3
      }
    },
    {
      "id": "ch02-judgment-04",
      "pool": "key",
      "family": "objective",
      "chapterId": "ch02",
      "type": "judgment",
      "typeLabel": "判断题",
      "promptHtml": "合金固态收缩越快，缩孔越小。",
      "options": [],
      "correct": true,
      "answerHtml": "正确",
      "explanationHtml": "缩孔主要形成于液态收缩和凝固收缩阶段；进入固态后，收缩主要影响铸件尺寸、内应力和裂纹。固态收缩较快时，参与形成缩孔的时间较短，缩孔倾向较小。",
      "solutionBlocks": [],
      "source": {
        "file": "第02章_铸造/判断题/判断题.tex",
        "number": 4
      }
    },
    {
      "id": "ch02-judgment-05",
      "pool": "key",
      "family": "objective",
      "chapterId": "ch02",
      "type": "judgment",
      "typeLabel": "判断题",
      "promptHtml": "液态、凝固收缩是铸件产生缩孔缩松的基本原因。",
      "options": [],
      "correct": true,
      "answerHtml": "正确",
      "explanationHtml": "液态收缩和凝固收缩使金属体积减小；若补缩通道不足或最后凝固区域得不到液态金属补充，就会分别形成集中的缩孔或分散的缩松。",
      "solutionBlocks": [],
      "source": {
        "file": "第02章_铸造/判断题/判断题.tex",
        "number": 5
      }
    },
    {
      "id": "ch02-judgment-06",
      "pool": "key",
      "family": "objective",
      "chapterId": "ch02",
      "type": "judgment",
      "typeLabel": "判断题",
      "promptHtml": "固态收缩是铸件产生内应力、变形和裂纹的基本原因。",
      "options": [],
      "correct": true,
      "answerHtml": "正确",
      "explanationHtml": "固态收缩若受到铸型、型芯或铸件各部分冷却不均的约束，会产生内应力；应力继续作用可导致变形，超过材料承载能力时则形成裂纹。",
      "solutionBlocks": [],
      "source": {
        "file": "第02章_铸造/判断题/判断题.tex",
        "number": 6
      }
    },
    {
      "id": "ch02-judgment-07",
      "pool": "key",
      "family": "objective",
      "chapterId": "ch02",
      "type": "judgment",
      "typeLabel": "判断题",
      "promptHtml": "铸件产生热应力的根本原因是铸件各部分冷却速度不相同。",
      "options": [],
      "correct": true,
      "answerHtml": "正确",
      "explanationHtml": "铸件各部分冷却速度不同，会使各处温度及固态收缩的先后不一致；先冷却部分与后冷却部分相互约束，从而在铸件内部产生热应力。",
      "solutionBlocks": [],
      "source": {
        "file": "第02章_铸造/判断题/判断题.tex",
        "number": 7
      }
    },
    {
      "id": "ch02-judgment-08",
      "pool": "key",
      "family": "objective",
      "chapterId": "ch02",
      "type": "judgment",
      "typeLabel": "判断题",
      "promptHtml": "判断大小：模样 <span class=\"math\">&gt;</span> 零件 <span class=\"math\">&gt;</span> 铸件。",
      "options": [],
      "correct": false,
      "answerHtml": "错误",
      "explanationHtml": "正确的大小关系是模样 <span class=\"math\">&gt;</span> 铸件 <span class=\"math\">&gt;</span> 零件。模样尺寸比铸件多考虑一个收缩率，铸件尺寸比零件多留出机械加工余量，因此模样最大、零件最小。",
      "solutionBlocks": [],
      "source": {
        "file": "第02章_铸造/判断题/判断题.tex",
        "number": 8
      }
    },
    {
      "id": "ch02-judgment-09",
      "pool": "key",
      "family": "objective",
      "chapterId": "ch02",
      "type": "judgment",
      "typeLabel": "判断题",
      "promptHtml": "铸件结构斜度和拔模斜度是同一个概念。",
      "options": [],
      "correct": false,
      "answerHtml": "错误",
      "explanationHtml": "铸件结构斜度在零件图上示出，且斜度值较大，主要用于不加工表面；拔模斜度是在铸造工艺图上，对零件图上没有结构斜度的立壁给予的很小角度，便于起模。二者不是同一概念。",
      "solutionBlocks": [
        {
          "html": "<strong>二轮速记：</strong>流动性差 → 浇不足、冷隔；共晶成分 → 凝固区窄 → 流动性好；液态与凝固收缩 → 缩孔、缩松；固态收缩 → 内应力、变形、裂纹；各部分冷却速度不同 → 热应力；模样 <span class=\"math\">&gt;</span> 铸件 <span class=\"math\">&gt;</span> 零件。结构斜度在零件图、较大、用于不加工表面；拔模斜度在工艺图、较小、便于起模。"
        }
      ],
      "source": {
        "file": "第02章_铸造/判断题/判断题.tex",
        "number": 9
      }
    },
    {
      "id": "ch02-short-01",
      "pool": "key",
      "family": "subjective",
      "chapterId": "ch02",
      "type": "short",
      "typeLabel": "大简答",
      "promptHtml": "【大简答】缩孔、缩松的防止措施是什么？请详细说明顺序凝固的定义、作用以及适用范围。（5 分）",
      "options": [],
      "answerHtml": "",
      "explanationHtml": "",
      "solutionBlocks": [
        {
          "label": "答案",
          "html": "防止缩孔、缩松的主要措施是采用顺序凝固。"
        },
        {
          "label": "定义",
          "html": "在铸件上可能出现缩孔、缩松的厚大部位（称为热节）安放冒口，使远离冒口的部位先凝固，随后靠近冒口的部位凝固，最后让冒口本身凝固。凝固过程中，冒口继续向尚未凝固的区域补充液态金属。"
        },
        {
          "label": "作用",
          "html": "建立从铸件远端朝向冒口的顺序凝固方向，并尽量保持补缩通道畅通，使最后凝固的热节能够持续得到液态金属补充，从而防止铸件内部产生集中的缩孔和分散的缩松。"
        },
        {
          "label": "适用范围",
          "html": "主要用于容易产生缩孔、缩松且需要补缩的铸件，例如铝青铜、铝硅合金等铝合金铸件，以及钢和铸钢件。实际生产中还可配合冷铁调整温度梯度，使远离冒口处先凝、冒口处后凝。"
        }
      ],
      "source": {
        "file": "第02章_铸造/简答题/简答题.tex",
        "number": 1
      }
    },
    {
      "id": "ch02-short-02",
      "pool": "key",
      "family": "subjective",
      "chapterId": "ch02",
      "type": "short",
      "typeLabel": "大简答",
      "promptHtml": "【大简答】铸造热应力的防止措施是什么？请给出其定义、作用以及适用范围。（5 分）",
      "options": [],
      "answerHtml": "",
      "explanationHtml": "",
      "solutionBlocks": [
        {
          "label": "答案",
          "html": "防止铸造热应力的主要措施是采用同时凝固。"
        },
        {
          "label": "定义",
          "html": "采取适当的工艺措施，使铸件在冷却过程中各处的温度尽量一致。例如，将内浇道开设在铸件的薄壁处，以增加薄壁处的热量，减缓其冷却速度；也可以在铸件的厚壁处增设冷铁，以加快厚壁处的冷却速度。"
        },
        {
          "label": "作用",
          "html": "尽量缩小铸件各部分的温度差，使冷却和固态收缩更趋于同步，从而防止铸件内部产生热应力。"
        },
        {
          "label": "适用范围",
          "html": "适用于不易产生缩孔、缩松的铸件，例如普通灰口铸铁件和锡青铜铸件。"
        },
        {
          "html": "<strong>易混提醒：</strong>顺序凝固用于防止缩孔、缩松；同时凝固用于防止热应力，二者的目的和适用范围不能混用。"
        }
      ],
      "source": {
        "file": "第02章_铸造/简答题/简答题.tex",
        "number": 2
      }
    },
    {
      "id": "ch03-single-01",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch03",
      "type": "single",
      "typeLabel": "单项选择题",
      "promptHtml": "关于金属材料塑性变形，说法不正确的是（）。",
      "options": [
        {
          "label": "A",
          "html": "单晶体的塑性变形是位错的滑移"
        },
        {
          "label": "B",
          "html": "多晶体的塑性变形只有晶间变形"
        },
        {
          "label": "C",
          "html": "多晶体的塑性变形既有晶间变形又有晶内变形"
        }
      ],
      "correct": [
        "B"
      ],
      "answerHtml": "B",
      "explanationHtml": "单晶体的塑性变形主要以位错沿滑移面的滑移实现。多晶体中，常温下塑性变形以晶内滑移和孪生为主，高温或特定条件下晶界滑动和晶粒转动的作用增大，因此并不是只有晶间变形。",
      "solutionBlocks": [],
      "source": {
        "file": "第03章_压力加工/选择题/选择题.tex",
        "number": 1
      }
    },
    {
      "id": "ch03-single-02",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch03",
      "type": "single",
      "typeLabel": "单项选择题",
      "promptHtml": "金属材料的加工硬化现象，其有利的一面是（）。",
      "options": [
        {
          "label": "A",
          "html": "提高了塑性、韧性"
        },
        {
          "label": "B",
          "html": "用来强化一些材料"
        },
        {
          "label": "C",
          "html": "不利于进一步压力加工"
        },
        {
          "label": "D",
          "html": "可降低变形抗力"
        }
      ],
      "correct": [
        "B"
      ],
      "answerHtml": "B",
      "explanationHtml": "冷变形时，随变形程度增加，金属的强度和硬度升高、塑性和韧性下降，变形抗力增大。人们可以利用加工硬化提高冷拉钢丝、冷轧板等材料的强度；塑性、韧性下降以及继续变形困难则是不利的一面。",
      "solutionBlocks": [],
      "source": {
        "file": "第03章_压力加工/选择题/选择题.tex",
        "number": 2
      }
    },
    {
      "id": "ch03-single-03",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch03",
      "type": "single",
      "typeLabel": "单项选择题",
      "promptHtml": "关于加工硬化，说法正确的是（）。",
      "options": [
        {
          "label": "A",
          "html": "加工硬化现象与金属的组织变化无关"
        },
        {
          "label": "B",
          "html": "加工硬化后的金属坯料进一步变形变得困难"
        },
        {
          "label": "C",
          "html": "回复可以完全消除金属材料的加工硬化"
        }
      ],
      "correct": [
        "B"
      ],
      "answerHtml": "B",
      "explanationHtml": "冷变形过程中位错增多、晶格畸变加剧，使金属的强度和硬度升高、塑性和韧性下降，继续变形更困难。加工硬化与组织变化密切相关；回复只能部分消除内应力和加工硬化，完全软化通常需再结晶退火。",
      "solutionBlocks": [],
      "source": {
        "file": "第03章_压力加工/选择题/选择题.tex",
        "number": 3
      }
    },
    {
      "id": "ch03-single-04",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch03",
      "type": "single",
      "typeLabel": "单项选择题",
      "promptHtml": "关于再结晶，说法不正确的是（）。",
      "options": [
        {
          "label": "A",
          "html": "再结晶可以完全消除塑性变形引起的组织变化"
        },
        {
          "label": "B",
          "html": "再结晶可以完全消除塑性变形引起的性能变化"
        },
        {
          "label": "C",
          "html": "在再结晶温度以下的变形为热变形"
        }
      ],
      "correct": [
        "C"
      ],
      "answerHtml": "C",
      "explanationHtml": "再结晶时形成新的等轴晶粒，可消除冷变形造成的加工硬化，使组织和性能恢复到变形前状态。再结晶温度以下的变形为冷变形，再结晶温度以上的变形才是热变形。",
      "solutionBlocks": [],
      "source": {
        "file": "第03章_压力加工/选择题/选择题.tex",
        "number": 4
      }
    },
    {
      "id": "ch03-single-05",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch03",
      "type": "single",
      "typeLabel": "单项选择题",
      "promptHtml": "关于再结晶，说法正确的是（）。",
      "options": [
        {
          "label": "A",
          "html": "<span class=\"math\">T<sub>再</sub>=0.4T<sub>熔</sub></span>"
        },
        {
          "label": "B",
          "html": "再结晶组织的晶粒较再结晶前的粗大"
        },
        {
          "label": "C",
          "html": "在再结晶温度以上的变形为热变形"
        }
      ],
      "correct": [
        "C"
      ],
      "answerHtml": "C",
      "explanationHtml": "再结晶温度与熔点有关，工程上常用 <span class=\"math\">T<sub>再</sub>≈0.4T<sub>熔</sub></span> 估算，温度须用热力学温度，不能把该式理解为对所有金属都严格成立的等式。再结晶把被拉长、破碎的变形晶粒替换为新的等轴晶粒；以再结晶温度为界，其上为热变形，其下为冷变形。",
      "solutionBlocks": [],
      "source": {
        "file": "第03章_压力加工/选择题/选择题.tex",
        "number": 5
      }
    },
    {
      "id": "ch03-single-06",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch03",
      "type": "single",
      "typeLabel": "单项选择题",
      "promptHtml": "关于冷、热变形，说法正确的是（）。",
      "options": [
        {
          "label": "A",
          "html": "冷变形组织的塑性、韧性高而强度、硬度低"
        },
        {
          "label": "B",
          "html": "热变形组织的综合力学性能得到提高"
        },
        {
          "label": "C",
          "html": "热变形过程中不产生加工硬化现象"
        }
      ],
      "correct": [
        "B"
      ],
      "answerHtml": "B",
      "explanationHtml": "冷变形后材料存在加工硬化，强度、硬度升高而塑性、韧性降低。热变形过程中加工硬化和再结晶软化同时发生，硬化不会像冷变形那样不断累积；变形后获得再结晶组织，并可细化晶粒、压实缺陷、改善夹杂物分布和形成有利的纤维组织，使综合力学性能提高。",
      "solutionBlocks": [],
      "source": {
        "file": "第03章_压力加工/选择题/选择题.tex",
        "number": 6
      }
    },
    {
      "id": "ch03-single-07",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch03",
      "type": "single",
      "typeLabel": "单项选择题",
      "promptHtml": "关于纤维组织，说法不正确的是（）。",
      "options": [
        {
          "label": "A",
          "html": "纤维组织使金属材料的力学性能出现方向性"
        },
        {
          "label": "B",
          "html": "热处理可以改变纤维组织的方向"
        },
        {
          "label": "C",
          "html": "塑性变形可以改变纤维组织的方向"
        }
      ],
      "correct": [
        "B"
      ],
      "answerHtml": "B",
      "explanationHtml": "热变形时，夹杂物、第二相及晶粒等沿金属流动方向被拉长、排列，形成具有方向性的纤维组织，使纵向与横向的塑性和韧性不同。纤维方向不能靠热处理改变，只能通过后续塑性变形改变。",
      "solutionBlocks": [],
      "source": {
        "file": "第03章_压力加工/选择题/选择题.tex",
        "number": 7
      }
    },
    {
      "id": "ch03-single-08",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch03",
      "type": "single",
      "typeLabel": "单项选择题",
      "promptHtml": "关于纤维组织，说法正确的是（）。",
      "options": [
        {
          "label": "A",
          "html": "尽量使纤维组织的分布与零件轮廓相符且可以被切断"
        },
        {
          "label": "B",
          "html": "最大正应力方向与纤维方向垂直"
        },
        {
          "label": "C",
          "html": "最大切应力方向与纤维方向垂直"
        }
      ],
      "correct": [
        "C"
      ],
      "answerHtml": "C",
      "explanationHtml": "热变形形成的纤维具有方向性。设计锻件时，应尽量使纤维沿零件轮廓连续分布而不被切断，并使最大正应力方向与纤维方向重合（平行），最大切应力方向与纤维方向垂直。",
      "solutionBlocks": [],
      "source": {
        "file": "第03章_压力加工/选择题/选择题.tex",
        "number": 8
      }
    },
    {
      "id": "ch03-single-09",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch03",
      "type": "single",
      "typeLabel": "单项选择题",
      "promptHtml": "关于锻造性能，说法不正确的是（）。",
      "options": [
        {
          "label": "A",
          "html": "塑性和强度是衡量锻造性能的因素"
        },
        {
          "label": "B",
          "html": "塑性和变形抗力是衡量锻造性能的因素"
        },
        {
          "label": "C",
          "html": "塑性越好、变形抗力越小的金属的锻造性能越好"
        }
      ],
      "correct": [
        "A"
      ],
      "answerHtml": "A",
      "explanationHtml": "金属的锻造性能（可锻性）通常用塑性和变形抗力综合衡量。塑性越好，越不易开裂；变形抗力越小，越容易成形，因此综合锻造性能越好。普通强度指标不能代替变形抗力作为这里的衡量因素。",
      "solutionBlocks": [],
      "source": {
        "file": "第03章_压力加工/选择题/选择题.tex",
        "number": 9
      }
    },
    {
      "id": "ch03-single-10",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch03",
      "type": "single",
      "typeLabel": "单项选择题",
      "promptHtml": "金属材料的加工硬化现象，其不利的一面是（）。",
      "options": [
        {
          "label": "A",
          "html": "提高了塑性、韧性"
        },
        {
          "label": "B",
          "html": "用来强化一些材料"
        },
        {
          "label": "C",
          "html": "不利于进一步压力加工"
        },
        {
          "label": "D",
          "html": "可降低变形抗力"
        }
      ],
      "correct": [
        "C"
      ],
      "answerHtml": "C",
      "explanationHtml": "加工硬化使金属的强度、硬度升高，塑性和韧性下降，变形抗力增大，继续塑性变形更困难，常需安排中间退火。利用加工硬化强化材料是其有利的一面；它不会提高塑性、韧性，也不会降低变形抗力。",
      "solutionBlocks": [],
      "source": {
        "file": "第03章_压力加工/选择题/选择题.tex",
        "number": 10
      }
    },
    {
      "id": "ch03-single-11",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch03",
      "type": "single",
      "typeLabel": "单项选择题",
      "promptHtml": "下列钢中，锻造性能最好的是（）。",
      "options": [
        {
          "label": "A",
          "html": "65"
        },
        {
          "label": "B",
          "html": "W18Cr4V"
        },
        {
          "label": "C",
          "html": "45"
        },
        {
          "label": "D",
          "html": "T12"
        }
      ],
      "correct": [
        "C"
      ],
      "answerHtml": "C",
      "explanationHtml": "45 钢的含碳量适中，塑性较好、变形抗力较小，锻造温度范围较宽，锻造性能较好。65 钢和 T12 钢含碳量较高，塑性较差、变形抗力较大；W18Cr4V 为高合金高速钢，合金元素和碳化物多，锻造性能差。",
      "solutionBlocks": [],
      "source": {
        "file": "第03章_压力加工/选择题/选择题.tex",
        "number": 11
      }
    },
    {
      "id": "ch03-single-12",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch03",
      "type": "single",
      "typeLabel": "单项选择题",
      "promptHtml": "绘制锻件图时加上余块的目的是（）。",
      "options": [
        {
          "label": "A",
          "html": "便于起模"
        },
        {
          "label": "B",
          "html": "便于锻造"
        },
        {
          "label": "C",
          "html": "便于计算坯料质量"
        },
        {
          "label": "D",
          "html": "便于计算坯料尺寸"
        }
      ],
      "correct": [
        "B"
      ],
      "answerHtml": "B",
      "explanationHtml": "余块是为简化锻件形状而额外添加的金属。它用金属填补难锻的台阶、凹槽或小孔等，使锻件便于锻造，之后通常由切削加工去除；加工余量才是为保证后续加工而留出的金属层。",
      "solutionBlocks": [],
      "source": {
        "file": "第03章_压力加工/选择题/选择题.tex",
        "number": 12
      }
    },
    {
      "id": "ch03-single-13",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch03",
      "type": "single",
      "typeLabel": "单项选择题",
      "promptHtml": "关于锤上模锻模膛，说法正确的是（）。",
      "options": [
        {
          "label": "A",
          "html": "带有飞边槽的模膛为终锻模膛"
        },
        {
          "label": "B",
          "html": "预锻模膛的斜度和圆角较终锻模膛的小"
        },
        {
          "label": "C",
          "html": "制坯模膛是模锻工艺中不可缺少的结构"
        }
      ],
      "correct": [
        "A"
      ],
      "answerHtml": "A",
      "explanationHtml": "终锻模膛使坯料最终成形，边缘设有飞边槽，以容纳多余金属并促使金属充满模膛。预锻模膛的斜度和圆角较终锻模膛大，且不设飞边槽；制坯模膛是否采用取决于坯料和锻件形状，并非所有模锻工艺都不可缺少。",
      "solutionBlocks": [],
      "source": {
        "file": "第03章_压力加工/选择题/选择题.tex",
        "number": 13
      }
    },
    {
      "id": "ch03-single-14",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch03",
      "type": "single",
      "typeLabel": "单项选择题",
      "promptHtml": "设计冲孔模时，先由制件孔的尺寸确定（）尺寸，且取公差（）。",
      "options": [
        {
          "label": "A",
          "html": "凸模 上限"
        },
        {
          "label": "B",
          "html": "凹模 上限"
        },
        {
          "label": "C",
          "html": "凸模 下限"
        },
        {
          "label": "D",
          "html": "凹模 下限"
        }
      ],
      "correct": [
        "A"
      ],
      "answerHtml": "A",
      "explanationHtml": "冲孔时孔径由凸模刃口决定，因此先以凸模为基准确定其刃口尺寸，再按合理间隙确定凹模尺寸。凸模磨损后尺寸会变小，其基本尺寸应取制件孔的最大极限尺寸（公差上限），制造偏差向凸模本体内分配，以保留磨损余量。",
      "solutionBlocks": [],
      "source": {
        "file": "第03章_压力加工/选择题/选择题.tex",
        "number": 14
      }
    },
    {
      "id": "ch03-single-15",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch03",
      "type": "single",
      "typeLabel": "单项选择题",
      "promptHtml": "关于冲裁和拉深，说法不正确的是（）。",
      "options": [
        {
          "label": "A",
          "html": "冲裁模周边有锋利刃口"
        },
        {
          "label": "B",
          "html": "拉深模周边有锋利的刃口"
        },
        {
          "label": "C",
          "html": "拉深凸凹模的间隙值较冲裁模的大"
        }
      ],
      "correct": [
        "B"
      ],
      "answerHtml": "B",
      "explanationHtml": "冲裁依靠凸、凹模的锋利刃口使板料产生应力集中并分离；拉深依靠金属流动形成空心件，模具工作部分应做成适当圆角，不能采用锋利刃口，否则易擦伤或拉裂板料。拉深凸、凹模间隙也比冲裁模的合理间隙大。",
      "solutionBlocks": [],
      "source": {
        "file": "第03章_压力加工/选择题/选择题.tex",
        "number": 15
      }
    },
    {
      "id": "ch04-multiple-01",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch04",
      "type": "multiple",
      "typeLabel": "多项选择题",
      "promptHtml": "关于焊接电弧的极性说法正确的是（）。",
      "options": [
        {
          "label": "A",
          "html": "采用直流电源时，工件接阳极，焊条接阴极，则为正接"
        },
        {
          "label": "B",
          "html": "工件接阴极，焊条接阳极，则为反接"
        },
        {
          "label": "C",
          "html": "当采用直流电源焊接时，则有正接和反接两种极性接法"
        },
        {
          "label": "D",
          "html": "当采用交流电源焊接时，则有正接和反接两种极性接法"
        },
        {
          "label": "E",
          "html": "直流正接适宜焊接厚大工件"
        },
        {
          "label": "F",
          "html": "直流反接适宜焊接厚大工件"
        }
      ],
      "correct": [
        "A",
        "B",
        "C",
        "E"
      ],
      "answerHtml": "A、B、C、E",
      "explanationHtml": "直流正接又称正极性，工件接正极、焊条接负极；直流反接相反，故 A、B、C 正确。交流焊接时两极极性周期性交替，不作固定的正、反接之分，D 错。直流正接时工件为阳极、受热较多、熔深较大，适宜厚大件；直流反接时焊条受热较多、工件受热较少，适宜薄小件，故 E 对、F 错。",
      "solutionBlocks": [],
      "source": {
        "file": "第04章_焊接/选择题/选择题.tex",
        "number": 1
      }
    },
    {
      "id": "ch04-multiple-02",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch04",
      "type": "multiple",
      "typeLabel": "多项选择题",
      "promptHtml": "关于焊条中焊芯的说法正确的是（）。",
      "options": [
        {
          "label": "A",
          "html": "焊芯可以作为电极导电引弧"
        },
        {
          "label": "B",
          "html": "焊芯熔化可以作为填充金属"
        },
        {
          "label": "C",
          "html": "焊条中没有焊芯也可以引燃电弧"
        }
      ],
      "correct": [
        "A",
        "B"
      ],
      "answerHtml": "A、B",
      "explanationHtml": "焊芯是焊条的金属芯，既传导电流、引燃并维持电弧，又熔化后作为焊缝的填充金属，故 A、B 正确。没有焊芯就没有导电电极和填充金属，不能完成焊条电弧焊，C 错。",
      "solutionBlocks": [],
      "source": {
        "file": "第04章_焊接/选择题/选择题.tex",
        "number": 2
      }
    },
    {
      "id": "ch04-multiple-03",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch04",
      "type": "multiple",
      "typeLabel": "多项选择题",
      "promptHtml": "关于焊条中药皮的说法正确的是（）。",
      "options": [
        {
          "label": "A",
          "html": "药皮可以改善焊接工艺性"
        },
        {
          "label": "B",
          "html": "药皮可以起到冶金处理的作用"
        },
        {
          "label": "C",
          "html": "药皮具有机械保护作用"
        },
        {
          "label": "D",
          "html": "焊条药皮如果有起鼓或剥落现象，这根焊条仍可进行焊接。"
        }
      ],
      "correct": [
        "A",
        "B",
        "C"
      ],
      "answerHtml": "A、B、C",
      "explanationHtml": "药皮主要有三方面作用：稳弧、改善熔滴过渡等工艺性能；燃烧分解形成气体和熔渣，隔绝空气并保护熔池；参与脱氧、去硫、渗合金等冶金处理。药皮起鼓、剥落会破坏保护和工艺性能，应判定为受损焊条，不能照常使用，D 错。",
      "solutionBlocks": [],
      "source": {
        "file": "第04章_焊接/选择题/选择题.tex",
        "number": 3
      }
    },
    {
      "id": "ch04-multiple-04",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch04",
      "type": "multiple",
      "typeLabel": "多项选择题",
      "promptHtml": "关于焊条说法正确的是（）。",
      "options": [
        {
          "label": "A",
          "html": "焊条由焊芯和药皮组成"
        },
        {
          "label": "B",
          "html": "酸性焊条的熔渣中只有酸性氧化物"
        },
        {
          "label": "C",
          "html": "碱性焊条焊接焊缝的力学性能优于酸性焊条焊接的"
        },
        {
          "label": "D",
          "html": "焊接重要结构件应选用碱性焊条"
        },
        {
          "label": "E",
          "html": "碱性焊条一般要求采用直流电源"
        }
      ],
      "correct": [
        "A",
        "C",
        "D",
        "E"
      ],
      "answerHtml": "A、C、D、E",
      "explanationHtml": "焊条由焊芯和药皮组成。酸性焊条熔渣以酸性氧化物为主，并不是只有酸性氧化物，B 错。碱性焊条焊缝的塑性、韧性尤其是冲击韧性和抗裂性较好，重要结构件常选低氢碱性焊条；碱性焊条一般要求直流电源，故 A、C、D、E 正确。",
      "solutionBlocks": [],
      "source": {
        "file": "第04章_焊接/选择题/选择题.tex",
        "number": 4
      }
    },
    {
      "id": "ch04-multiple-05",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch04",
      "type": "multiple",
      "typeLabel": "多项选择题",
      "promptHtml": "关于焊接接头说法正确的是（）。",
      "options": [
        {
          "label": "A",
          "html": "焊接接头由焊缝区、热影响区和熔合区组成"
        },
        {
          "label": "B",
          "html": "焊接接头的热影响区由过热区、正火区和部分相变区组成"
        },
        {
          "label": "C",
          "html": "熔合区和过热区是焊接接头中力学性能差的区域"
        },
        {
          "label": "D",
          "html": "正火区是焊接接头中力学性能好的区域"
        }
      ],
      "correct": [
        "A",
        "B",
        "C",
        "D"
      ],
      "answerHtml": "A、B、C、D",
      "explanationHtml": "低碳钢熔焊接头由焊缝区、熔合区和热影响区组成；热影响区按受热峰值和组织变化分为过热区、正火区、部分相变区。熔合区组织、成分很不均匀，过热区晶粒粗大，都是接头的薄弱区；正火区晶粒细小均匀，力学性能好。",
      "solutionBlocks": [],
      "source": {
        "file": "第04章_焊接/选择题/选择题.tex",
        "number": 5
      }
    },
    {
      "id": "ch04-multiple-06",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch04",
      "type": "multiple",
      "typeLabel": "多项选择题",
      "promptHtml": "下列说法正确的是（）。",
      "options": [
        {
          "label": "A",
          "html": "焊接接头焊缝区组织为铸态组织，力学性能与母材相差不大"
        },
        {
          "label": "B",
          "html": "焊接接头熔合区的组织为铸态组织和过热组织，力学性能最差"
        },
        {
          "label": "C",
          "html": "过热区的组织是过热组织，力学性能较差。"
        },
        {
          "label": "D",
          "html": "正火区组织为正火组织，是焊接接头中力学性能最好的区域。"
        },
        {
          "label": "E",
          "html": "部分相变区组织为部分相变组织，力学性能较母材差。"
        },
        {
          "label": "F",
          "html": "淬火是改善焊接接头性能常用的热处理方法。"
        }
      ],
      "correct": [
        "A",
        "B",
        "C",
        "D",
        "E"
      ],
      "answerHtml": "A、B、C、D、E",
      "explanationHtml": "焊缝区由熔池凝固成铸态组织，课件例中其力学性能与母材相差不大；熔合区兼有铸态组织和过热组织，冷却后组织、性能很不均匀，是最薄弱区；过热区晶粒粗大、性能较差；正火区晶粒细小均匀、力学性能最好；部分相变区仅部分组织转变，晶粒不均匀、性能较差，故 A—E 正确。改善焊接接头性能常用正火等焊后热处理，淬火急冷易产生硬脆组织，不是常用方法，F 错。",
      "solutionBlocks": [],
      "source": {
        "file": "第04章_焊接/选择题/选择题.tex",
        "number": 6
      }
    },
    {
      "id": "ch04-multiple-07",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch04",
      "type": "multiple",
      "typeLabel": "多项选择题",
      "promptHtml": "关于电阻焊说法正确的是（）。",
      "options": [
        {
          "label": "A",
          "html": "点焊和缝焊属于电阻焊"
        },
        {
          "label": "B",
          "html": "点焊件具有密封性"
        },
        {
          "label": "C",
          "html": "缝焊件具有密封性"
        },
        {
          "label": "D",
          "html": "缝焊的点焊分流现象较点焊严重"
        },
        {
          "label": "E",
          "html": "点焊常用于汽车和飞机中的薄板件焊接"
        },
        {
          "label": "F",
          "html": "缝焊常用于油箱及管道的焊接"
        }
      ],
      "correct": [
        "A",
        "C",
        "D",
        "E",
        "F"
      ],
      "answerHtml": "A、C、D、E、F",
      "explanationHtml": "点焊、缝焊均利用电阻热，属于电阻焊。点焊得到彼此离散的熔核，一般不具密封性；缝焊用滚轮电极形成连续重叠的熔核，可得到密封接头。缝焊相邻焊点紧密重叠，已焊部分构成并联分流通道，分流比普通点焊更严重。点焊常用于汽车、飞机等薄板结构，缝焊常用于油箱、薄壁管道等要求密封的接头，故 B 错，其余正确。",
      "solutionBlocks": [],
      "source": {
        "file": "第04章_焊接/选择题/选择题.tex",
        "number": 7
      }
    },
    {
      "id": "ch04-multiple-08",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch04",
      "type": "multiple",
      "typeLabel": "多项选择题",
      "promptHtml": "下列关于钎焊说法正确的是（）。",
      "options": [
        {
          "label": "A",
          "html": "硬、软钎焊是由钎剂熔点高于还是低于450 ℃来区分的"
        },
        {
          "label": "B",
          "html": "硬、软钎焊是由钎料熔点高于还是低于450 ℃来区分的"
        },
        {
          "label": "C",
          "html": "焊接重要工件时应选用硬钎焊"
        },
        {
          "label": "D",
          "html": "软钎焊接头的强度较硬钎焊的高"
        }
      ],
      "correct": [
        "B",
        "C"
      ],
      "answerHtml": "B、C",
      "explanationHtml": "钎焊按钎料的熔化温度分为软钎焊和硬钎焊，通常以约 450 ℃ 为界；分类看钎料，不看钎剂，A 错、B 对。硬钎焊接头强度和耐温性较高，重要或承载要求较高的接头通常选硬钎焊；软钎焊接头强度较低，D 错。",
      "solutionBlocks": [],
      "source": {
        "file": "第04章_焊接/选择题/选择题.tex",
        "number": 8
      }
    },
    {
      "id": "ch04-multiple-09",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch04",
      "type": "multiple",
      "typeLabel": "多项选择题",
      "promptHtml": "关于金属材料的焊接性能说法正确的是（）。",
      "options": [
        {
          "label": "A",
          "html": "金属材料的焊接性能越好，越好焊接。"
        },
        {
          "label": "B",
          "html": "金属材料的含碳量越低越好焊接"
        },
        {
          "label": "C",
          "html": "金属材料的碳当量越低越好焊接"
        },
        {
          "label": "D",
          "html": "金属材料的碳当量超过0.6%时焊接性能良好"
        }
      ],
      "correct": [
        "A",
        "B",
        "C"
      ],
      "answerHtml": "A、B、C",
      "explanationHtml": "焊接性好的材料在给定焊接条件下容易获得无缺陷、满足使用要求的接头，A 正确。对钢而言，含碳量、碳当量越低，淬硬和冷裂倾向通常越小，焊接性越好；碳当量超过 0.60% 时焊接性不好，需较高预热、控制热输入和缓冷等，D 错。",
      "solutionBlocks": [],
      "source": {
        "file": "第04章_焊接/选择题/选择题.tex",
        "number": 9
      }
    },
    {
      "id": "ch04-multiple-10",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch04",
      "type": "multiple",
      "typeLabel": "多项选择题",
      "promptHtml": "下列关于焊缝布置说法正确的是（）。",
      "options": [
        {
          "label": "A",
          "html": "焊缝布置应便于操作。"
        },
        {
          "label": "B",
          "html": "焊缝应避开最大应力部位"
        },
        {
          "label": "C",
          "html": "焊缝应避免密集交叉"
        },
        {
          "label": "D",
          "html": "焊缝应尽量对称"
        },
        {
          "label": "E",
          "html": "焊缝应避开加工部位"
        }
      ],
      "correct": [
        "A",
        "B",
        "C",
        "D",
        "E"
      ],
      "answerHtml": "A、B、C、D、E",
      "explanationHtml": "焊缝布置应便于焊条或焊枪到达并保持合适角度；避开最大应力和应力集中部位；防止多条焊缝密集交叉、热影响叠加；尽量对称布置以减小收缩造成的弯曲变形；一般还应避开机械加工表面，减少变形和加工困难。",
      "solutionBlocks": [],
      "source": {
        "file": "第04章_焊接/选择题/选择题.tex",
        "number": 10
      }
    },
    {
      "id": "ch04-multiple-11",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch04",
      "type": "multiple",
      "typeLabel": "多项选择题",
      "promptHtml": "关于电阻对焊和闪光对焊说法正确的是（）。",
      "options": [
        {
          "label": "A",
          "html": "电阻对焊件的内在质量差，表面质量高"
        },
        {
          "label": "B",
          "html": "闪光对焊件的内在质量高，表面质量差"
        },
        {
          "label": "C",
          "html": "电阻对焊是先通电再加压进行焊接"
        },
        {
          "label": "D",
          "html": "闪光对焊是先加压再通电进行焊接"
        }
      ],
      "correct": [
        "A",
        "B"
      ],
      "answerHtml": "A、B",
      "explanationHtml": "电阻对焊先压紧端面再通电加热，随后顶锻；端面较平整、表面质量好，但端面氧化和加热不均使内在质量较差。闪光对焊先通电，再使端面逐渐接近，借闪光加热清理端面，之后顶锻挤出氧化物；内在质量高，但毛刺和损耗使表面质量较差。C、D 把两种方法的顺序说反。",
      "solutionBlocks": [],
      "source": {
        "file": "第04章_焊接/选择题/选择题.tex",
        "number": 11
      }
    },
    {
      "id": "ch04-multiple-12",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch04",
      "type": "multiple",
      "typeLabel": "多项选择题",
      "promptHtml": "关于气体保护说法正确的是（）。",
      "options": [
        {
          "label": "A",
          "html": "二氧化碳气体保护焊的热源是二氧化碳气体"
        },
        {
          "label": "B",
          "html": "二氧化碳气体保护焊的热源是电弧"
        },
        {
          "label": "C",
          "html": "氩弧焊中气体的保护作用较二氧化碳气体的好"
        },
        {
          "label": "D",
          "html": "氩弧焊适宜焊接有色金属、不锈钢、耐热钢等"
        },
        {
          "label": "E",
          "html": "二氧化碳气体保护焊适宜焊接有色金属"
        }
      ],
      "correct": [
        "B",
        "C",
        "D"
      ],
      "answerHtml": "B、C、D",
      "explanationHtml": "CO<span class=\"math\"><sub>2</sub></span> 气体保护焊仍以电弧为热源，CO<span class=\"math\"><sub>2</sub></span> 是保护气体并参与冶金反应，不是热源，A 错、B 对。氩气为惰性气体，不与熔融金属发生化学作用，保护效果优于活性气体 CO<span class=\"math\"><sub>2</sub></span>；氩弧焊适于铝、镁、铜、钛等有色金属及不锈钢、耐热钢等，C、D 对。CO<span class=\"math\"><sub>2</sub></span> 焊主要适于低碳钢和部分低合金结构钢，不宜有色金属，E 错。",
      "solutionBlocks": [],
      "source": {
        "file": "第04章_焊接/选择题/选择题.tex",
        "number": 12
      }
    },
    {
      "id": "ch04-multiple-13",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch04",
      "type": "multiple",
      "typeLabel": "多项选择题",
      "promptHtml": "下列说法正确的是（）。",
      "options": [
        {
          "label": "A",
          "html": "二氧化碳气体保护焊常用来焊接碳钢"
        },
        {
          "label": "B",
          "html": "埋弧自动焊适宜批量焊接长直的焊缝"
        },
        {
          "label": "C",
          "html": "氩弧焊常用来焊接碳钢"
        },
        {
          "label": "D",
          "html": "软钎焊常用于焊接仪表、电气零部件及导线等"
        }
      ],
      "correct": [
        "A",
        "B",
        "D"
      ],
      "answerHtml": "A、B、D",
      "explanationHtml": "CO<span class=\"math\"><sub>2</sub></span> 气体保护焊成本较低、生产率高，常用于碳钢和部分低合金钢；埋弧自动焊适于平焊位置的长直缝、大直径环缝的批量生产；软钎焊温度较低，适于仪表、电气零件、导线及薄壁小件的连接。氩气成本较高，氩弧焊主要用于不锈钢、耐热钢和有色金属等，一般不用于普通碳钢，C 错。",
      "solutionBlocks": [],
      "source": {
        "file": "第04章_焊接/选择题/选择题.tex",
        "number": 13
      }
    },
    {
      "id": "ch04-multiple-14",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch04",
      "type": "multiple",
      "typeLabel": "多项选择题",
      "promptHtml": "焊条的选用原则是（）。",
      "options": [
        {
          "label": "A",
          "html": "应与母材的化学成分相同或相近"
        },
        {
          "label": "B",
          "html": "应与母材的强度尽量相等，若不等，尽量选用低强度的焊条"
        },
        {
          "label": "C",
          "html": "焊件承受动载荷时尽量选用酸性焊条"
        },
        {
          "label": "D",
          "html": "焊件承受动载荷时尽量选用碱性焊条"
        }
      ],
      "correct": [
        "A",
        "B",
        "D"
      ],
      "answerHtml": "A、B、D",
      "explanationHtml": "选用焊条首先要保证接头满足使用性能：耐热、耐蚀等按等成分原则，选熔敷金属化学成分与母材相同或相近的焊条；普通结构钢按等强度原则，强度尽量与母材匹配，不能完全等强时宁可稍低，避免盲目追求超高强度而损害塑韧性。承受动载荷和冲击载荷的接头应选塑性、韧性好、抗裂性好的碱性低氢焊条，故 C 错。",
      "solutionBlocks": [],
      "source": {
        "file": "第04章_焊接/选择题/选择题.tex",
        "number": 14
      }
    },
    {
      "id": "ch04-multiple-15",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch04",
      "type": "multiple",
      "typeLabel": "多项选择题",
      "promptHtml": "关于氩弧焊说法正确的是（）。",
      "options": [
        {
          "label": "A",
          "html": "钨极氩弧焊的钨电极不熔化只起导电作用"
        },
        {
          "label": "B",
          "html": "钨极氩弧焊一般采用直流正接"
        },
        {
          "label": "C",
          "html": "钨极氩弧焊焊接镁、铝合金时采用直流反接"
        },
        {
          "label": "D",
          "html": "钨极氩弧焊可以焊接高合金钢"
        }
      ],
      "correct": [
        "A",
        "B",
        "C",
        "D"
      ],
      "answerHtml": "A、B、C、D",
      "explanationHtml": "钨熔点高，钨极氩弧焊的钨极不熔化，不作为填充金属，主要导电、发射电子并维持电弧，A 对；通常采用直流正接，使钨极接负、降低其受热，B 对。按本课程小测口径，铝、镁合金用直流反接时工件为阴极，可借阴极清理去除氧化膜，C 对；实际生产常用交流兼顾清理和控制钨极受热。氩气保护适合不锈钢、耐热钢等高合金钢，D 对。",
      "solutionBlocks": [],
      "source": {
        "file": "第04章_焊接/选择题/选择题.tex",
        "number": 15
      }
    },
    {
      "id": "ch05-single-01",
      "pool": "key",
      "family": "objective",
      "chapterId": "ch05",
      "type": "single",
      "typeLabel": "单项选择题",
      "promptHtml": "在下面几个选项中选择材料切削加工性最好的。",
      "options": [
        {
          "label": "A",
          "html": "<span class=\"math\">K<sub>r</sub>=2</span>"
        },
        {
          "label": "B",
          "html": "<span class=\"math\">K<sub>r</sub>=3</span>"
        },
        {
          "label": "C",
          "html": "<span class=\"math\">K<sub>r</sub>=4</span>"
        },
        {
          "label": "D",
          "html": "<span class=\"math\">K<sub>r</sub>=5</span>"
        }
      ],
      "correct": [
        "D"
      ],
      "answerHtml": "D",
      "explanationHtml": "相对加工性 <span class=\"math\">K<sub>r</sub></span> 越高，材料切削加工性越好。",
      "solutionBlocks": [],
      "source": {
        "file": "第05章_切削加工基础/选择题/选择题.tex",
        "number": 1
      }
    },
    {
      "id": "ch05-judgment-01",
      "pool": "key",
      "family": "objective",
      "chapterId": "ch05",
      "type": "judgment",
      "typeLabel": "判断题",
      "promptHtml": "切深抗力（径向力）<span class=\"math\">F<sub>y</sub></span>不做功，不消耗功率。",
      "options": [],
      "correct": true,
      "answerHtml": "正确",
      "explanationHtml": "正确。",
      "solutionBlocks": [],
      "source": {
        "file": "第05章_切削加工基础/判断题/判断题.tex",
        "number": 1
      }
    },
    {
      "id": "ch05-judgment-02",
      "pool": "key",
      "family": "objective",
      "chapterId": "ch05",
      "type": "judgment",
      "typeLabel": "判断题",
      "promptHtml": "刀具材料要求硬度在 HRC 60 以上。",
      "options": [],
      "correct": true,
      "answerHtml": "正确",
      "explanationHtml": "正确。",
      "solutionBlocks": [],
      "source": {
        "file": "第05章_切削加工基础/判断题/判断题.tex",
        "number": 2
      }
    },
    {
      "id": "ch05-judgment-03",
      "pool": "key",
      "family": "objective",
      "chapterId": "ch05",
      "type": "judgment",
      "typeLabel": "判断题",
      "promptHtml": "刀具的后刀面磨损不能避免。",
      "options": [],
      "correct": true,
      "answerHtml": "正确",
      "explanationHtml": "正确。",
      "solutionBlocks": [],
      "source": {
        "file": "第05章_切削加工基础/判断题/判断题.tex",
        "number": 3
      }
    },
    {
      "id": "ch05-judgment-04",
      "pool": "key",
      "family": "objective",
      "chapterId": "ch05",
      "type": "judgment",
      "typeLabel": "判断题",
      "promptHtml": "刀具的前刀面磨损不能避免。",
      "options": [],
      "correct": false,
      "answerHtml": "错误",
      "explanationHtml": "错误。",
      "solutionBlocks": [],
      "source": {
        "file": "第05章_切削加工基础/判断题/判断题.tex",
        "number": 4
      }
    },
    {
      "id": "ch05-judgment-05",
      "pool": "key",
      "family": "objective",
      "chapterId": "ch05",
      "type": "judgment",
      "typeLabel": "判断题",
      "promptHtml": "换刀重磨最好的阶段是正常磨损阶段的后期，急剧磨损阶段之前。",
      "options": [],
      "correct": true,
      "answerHtml": "正确",
      "explanationHtml": "正确。",
      "solutionBlocks": [],
      "source": {
        "file": "第05章_切削加工基础/判断题/判断题.tex",
        "number": 5
      }
    },
    {
      "id": "ch05-judgment-06",
      "pool": "key",
      "family": "objective",
      "chapterId": "ch05",
      "type": "judgment",
      "typeLabel": "判断题",
      "promptHtml": "主切削力 <span class=\"math\">F<sub>z</sub></span> 占总切削力比重最大，约为 80%～90%。",
      "options": [],
      "correct": true,
      "answerHtml": "正确",
      "explanationHtml": "正确。",
      "solutionBlocks": [],
      "source": {
        "file": "第05章_切削加工基础/判断题/判断题.tex",
        "number": 6
      }
    },
    {
      "id": "ch05-short-01",
      "pool": "key",
      "family": "subjective",
      "chapterId": "ch05",
      "type": "short",
      "typeLabel": "简答题",
      "promptHtml": "简述影响积屑瘤的主要因素。",
      "options": [],
      "answerHtml": "",
      "explanationHtml": "",
      "solutionBlocks": [
        {
          "label": "答案",
          "html": "切削速度是影响积屑瘤的主要因素。"
        },
        {
          "number": "1",
          "html": "当低速切削时，切削温度较低，切屑内部分子结合力较大，前刀面与切屑摩擦力较小，不易形成积屑瘤。"
        },
        {
          "number": "2",
          "html": "当高速切削时，切削温度较高，切屑底面金属呈微熔状态，减小了摩擦，因而不会产生积屑瘤。"
        },
        {
          "number": "3",
          "html": "当中速切削时，切削温度较低速切削升高，摩擦加大，易于形成积屑瘤。"
        }
      ],
      "source": {
        "file": "第05章_切削加工基础/简答题/简答题.tex",
        "number": 1
      }
    },
    {
      "id": "ch05-short-02",
      "pool": "key",
      "family": "subjective",
      "chapterId": "ch05",
      "type": "short",
      "typeLabel": "简答题",
      "promptHtml": "切削用量应按什么顺序选择？ （6 分）",
      "options": [],
      "answerHtml": "",
      "explanationHtml": "",
      "solutionBlocks": [
        {
          "label": "答案",
          "html": "首先应选择尽可能大的切削深度，其次选择尽可能大的进给量 <span class=\"math\">f</span>，最后选择尽可能大的切削速度 <span class=\"math\">v</span>。"
        },
        {
          "number": "1",
          "html": "当选择切削深度 <span class=\"math\">a<sub>p</sub></span> 时，在保证半精加工和精加工必要余量的前提下，应当尽量将加工余量一次切掉。"
        },
        {
          "number": "2",
          "html": "当选择进给量 <span class=\"math\">f</span> 时，若是粗加工，一般对工件表面质量要求不太高，进给量主要受机床、刀具和工件所能承受切削力的限制；精加工时，切深较小，进给量不大，依据工件的表面粗糙度来限制进给量大小。"
        },
        {
          "number": "3",
          "html": "当选择切削速度 <span class=\"math\">v</span> 时，可在切深和进给量确定之后，根据合理的刀具耐用度，用计算法或查表法选择切削速度；若是粗加工，由于切削力较大，选择 <span class=\"math\">v</span> 时要考虑机床功率；精加工时，切削力较小，切削速度主要受刀具耐用度限制。"
        }
      ],
      "source": {
        "file": "第05章_切削加工基础/简答题/简答题.tex",
        "number": 2
      }
    },
    {
      "id": "ch05-short-03",
      "pool": "key",
      "family": "subjective",
      "chapterId": "ch05",
      "type": "short",
      "typeLabel": "简答题",
      "promptHtml": "简述车刀前角的作用以及选择。 （5 分）",
      "options": [],
      "answerHtml": "",
      "explanationHtml": "",
      "solutionBlocks": [
        {
          "label": "作用一",
          "html": "影响切削力、切削热和功率。"
        },
        {
          "label": "作用二",
          "html": "影响刀头强度和散热条件。"
        },
        {
          "label": "选用原则",
          "html": "锐字当先，锐中求固。"
        },
        {
          "label": "较大前角",
          "html": "工件材料强度、硬度低，或为塑性材料时，可取较大前角。"
        },
        {
          "label": "减小前角",
          "html": "加工脆性材料或粗加工，特别是加工断续表面时，应适当减小前角。"
        }
      ],
      "source": {
        "file": "第05章_切削加工基础/简答题/简答题.tex",
        "number": 3
      }
    },
    {
      "id": "ch05-short-04",
      "pool": "key",
      "family": "subjective",
      "chapterId": "ch05",
      "type": "short",
      "typeLabel": "简答题",
      "promptHtml": "简述冷加工中加工硬化的定义，不良影响以及相应对策。 （5 分）",
      "options": [],
      "answerHtml": "",
      "explanationHtml": "",
      "solutionBlocks": [
        {
          "label": "定义",
          "html": "切削塑性材料时，工件已加工表面的金属层硬度比原来材料硬度高很多，这种现象叫加工硬化，是表层金属经过反复多次变形和摩擦的结果。"
        },
        {
          "label": "不良影响",
          "html": "会形成残余应力，进而引起微裂纹，使表面粗糙度和疲劳强度变差，影响尺寸、形状精度；刀具磨损增大。"
        },
        {
          "label": "对策",
          "html": "增大前角，减小切削刃圆弧半径，限制刀具后刀面的摩擦，提高切削速度，减小进给量，采用合适的切削液。"
        }
      ],
      "source": {
        "file": "第05章_切削加工基础/简答题/简答题.tex",
        "number": 4
      }
    },
    {
      "id": "ch05-short-05",
      "pool": "key",
      "family": "subjective",
      "chapterId": "ch05",
      "type": "short",
      "typeLabel": "简答题",
      "promptHtml": "对刀具材料的性能有哪些基本要求？常用刀具材料有哪些？各适合于制作什么刀具？ （8 分）",
      "options": [],
      "answerHtml": "",
      "explanationHtml": "",
      "solutionBlocks": [
        {
          "label": "1. 刀具材料性能要求",
          "html": "（1）较高的硬度，刀具硬度应大于工件硬度，且往往满足 HRC60 以上；（2）较高的强度和韧性；（3）较高的耐磨性；（4）良好的耐热性（又称热硬性、红硬性）；（5）良好的工艺性；（6）经济性。"
        },
        {
          "label": "2. 常用刀具材料",
          "html": "（1）碳素工具钢，如 T10A、T12A 等，常用于制作锉刀、手工锯条等；（2）合金工具钢，如 9SiCr，常用于制作丝锥、板牙、铰刀等；（3）高速钢，如 W18Cr4V，常用于制作麻花钻、铣刀、拉刀、齿轮刀具等；（4）硬质合金，YG 类、YT 类等，常制成各种形式的刀片；（5）人造金刚石，制成一般切削工具或砂轮；（6）立方氮化硼（CBN）；（7）陶瓷材料，主要成分为 <span class=\"math\">Al<sub>2</sub>O<sub>3</sub></span>。"
        }
      ],
      "source": {
        "file": "第05章_切削加工基础/简答题/简答题.tex",
        "number": 5
      }
    },
    {
      "id": "ch05-short-06",
      "pool": "key",
      "family": "subjective",
      "chapterId": "ch05",
      "type": "short",
      "typeLabel": "简答题",
      "promptHtml": "简述刀具磨损的形式以及过程。 （5 分）",
      "options": [],
      "answerHtml": "",
      "explanationHtml": "",
      "solutionBlocks": [
        {
          "label": "1. 刀具磨损形式",
          "html": "（1）后刀面磨损；（2）前刀面磨损；（3）前、后刀面同时磨损。"
        },
        {
          "label": "2. 刀具磨损过程",
          "html": "（1）初期磨损阶段：这一阶段磨损较快，这是因为切削刃上应力集中，后刀面上很快被磨出一个窄的面，这样就使压强减小，磨损速度稳定下来；（2）正常磨损阶段：在该阶段里，磨损量随时间均匀增加；（3）急剧磨损阶段：这时，由于刀具变钝，切削力增大，温度升高，使磨损大大加剧。"
        }
      ],
      "source": {
        "file": "第05章_切削加工基础/简答题/简答题.tex",
        "number": 6
      }
    },
    {
      "id": "ch05-short-07",
      "pool": "key",
      "family": "subjective",
      "chapterId": "ch05",
      "type": "short",
      "typeLabel": "简答题",
      "promptHtml": "换刀重磨最好的阶段是什么？ （2 分）",
      "options": [],
      "answerHtml": "",
      "explanationHtml": "",
      "solutionBlocks": [
        {
          "label": "1. 正常磨损阶段后期",
          "html": "换刀重磨应选择在刀具正常磨损阶段的后期。"
        },
        {
          "label": "2. 急剧磨损阶段之前",
          "html": "必须在急剧磨损阶段之前完成换刀重磨。"
        }
      ],
      "source": {
        "file": "第05章_切削加工基础/简答题/简答题.tex",
        "number": 7
      }
    },
    {
      "id": "ch05-short-08",
      "pool": "key",
      "family": "subjective",
      "chapterId": "ch05",
      "type": "short",
      "typeLabel": "简答题",
      "promptHtml": "简述后角的作用以及选择原则。 （4 分）",
      "options": [],
      "answerHtml": "",
      "explanationHtml": "",
      "solutionBlocks": [
        {
          "label": "后角的作用",
          "html": "后角可减小刀具后刀面与工件加工表面之间的摩擦。"
        },
        {
          "label": "增大后角",
          "html": "切削刃圆弧半径更小，切削刃更锋利。"
        },
        {
          "label": "后角过大",
          "html": "会使切削刃和刀头强度削弱，散热体积减小，加速刀具磨损。"
        },
        {
          "label": "选择原则",
          "html": "在保证加工质量和刀具耐用度的前提下，后角宜取较小值。"
        }
      ],
      "source": {
        "file": "第05章_切削加工基础/简答题/简答题.tex",
        "number": 8
      }
    },
    {
      "id": "ch05-short-09",
      "pool": "key",
      "family": "subjective",
      "chapterId": "ch05",
      "type": "short",
      "typeLabel": "简答题",
      "promptHtml": "简述刃倾角的作用以及选择原则。 （4 分）",
      "options": [],
      "answerHtml": "",
      "explanationHtml": "",
      "solutionBlocks": [
        {
          "label": "刃倾角的作用",
          "html": "影响切屑流出方向，影响刀头强度及切削分力。"
        },
        {
          "label": "负刃倾角的有利影响",
          "html": "可增加刀头强度、增大散热体积，有利于提高刀具耐用度。"
        },
        {
          "label": "可能引起振动",
          "html": "负刃倾角会使切深抗力 <span class=\"math\">F<sub>y</sub></span> 增加，可能引起振动。"
        },
        {
          "label": "可能划伤已加工表面",
          "html": "负刃倾角使切屑排向已加工表面，会划伤、拉毛已加工表面。"
        },
        {
          "label": "选择原则",
          "html": "应在保证加工质量的前提下，取中值。"
        }
      ],
      "source": {
        "file": "第05章_切削加工基础/简答题/简答题.tex",
        "number": 9
      }
    },
    {
      "id": "ch05-short-10",
      "pool": "key",
      "family": "subjective",
      "chapterId": "ch05",
      "type": "short",
      "typeLabel": "简答题",
      "promptHtml": "简述主、副偏角的作用以及选择原则。 （6 分）",
      "options": [],
      "answerHtml": "",
      "explanationHtml": "",
      "solutionBlocks": [
        {
          "label": "主偏角的作用",
          "html": "影响切削层截面形状的几何参数，影响切削分力的变化，并与副偏角共同影响已加工表面粗糙度。"
        },
        {
          "label": "副偏角的作用",
          "html": "减少副切削刃、副后刀面与已加工表面之间的摩擦。"
        },
        {
          "label": "主偏角较小的有利影响",
          "html": "当切深和进给量一定时，主偏角越小，切削宽度越大而切削厚度越小，主切削刃单位长度上的负荷较轻，散热条件较好，有利于提高刀具耐用度。"
        },
        {
          "label": "主偏角较小的不利影响",
          "html": "切深抗力 <span class=\"math\">F<sub>y</sub></span> 增大，会使刚性不好的工件产生弯曲变形。"
        },
        {
          "label": "副偏角较小的表面质量影响",
          "html": "副偏角小时，已加工表面残留面积的高度小，表面粗糙度数值减小。"
        },
        {
          "label": "副偏角较小的刀具耐用度影响",
          "html": "刀尖强度和散热条件较好，可提高刀具耐用度。"
        },
        {
          "label": "选择原则",
          "html": "应在不产生振动的条件下，取较小值。"
        }
      ],
      "source": {
        "file": "第05章_切削加工基础/简答题/简答题.tex",
        "number": 10
      }
    },
    {
      "id": "ch05-short-11",
      "pool": "key",
      "family": "subjective",
      "chapterId": "ch05",
      "type": "short",
      "typeLabel": "简答题",
      "promptHtml": "简述积屑瘤的定义，产生原因以及有利点与不利点。 （8 分）",
      "options": [],
      "answerHtml": "",
      "explanationHtml": "",
      "solutionBlocks": [
        {
          "label": "1. 定义",
          "html": "在一定范围的切速下切削塑性金属时，在刀具前刀面靠近切削刃的部位黏附着一小块很硬的金属，这就是切削过程所产生的积屑瘤，或称刀瘤。"
        },
        {
          "label": "2. 产生原因",
          "html": "切屑与刀具发生强烈的摩擦，使切屑底面金属的流动速度变慢而形成“滞流层”；在切削过程中产生的适当温度和压力的作用下，当滞流层金属与前刀面的外摩擦阻力大于切屑内部分子的结合力时，部分滞流层金属就会粘结在前刀面上形成积屑瘤。"
        },
        {
          "label": "3. 有利点",
          "html": "粗加工时，积屑瘤的存在增大了刀具的实际工作前角，使切削轻快；同时因其硬度比工件材料的硬度高，可代替切削刃进行切削，保护切削刃。"
        },
        {
          "label": "4. 不利点",
          "html": "精加工时，积屑瘤是不稳定的，且其切削顶端伸出切削刃之外，使实际切削深度发生变化，降低了加工精度，增大了表面粗糙度。"
        }
      ],
      "source": {
        "file": "第05章_切削加工基础/简答题/简答题.tex",
        "number": 11
      }
    },
    {
      "id": "ch05-short-12",
      "pool": "key",
      "family": "subjective",
      "chapterId": "ch05",
      "type": "short",
      "typeLabel": "简答题",
      "promptHtml": "简述切屑的种类及各自的形态、形成条件、常见材料以及影响。 （9 分）",
      "options": [],
      "answerHtml": "",
      "explanationHtml": "",
      "solutionBlocks": [
        {
          "label": "带状切屑的形态",
          "html": "呈带状，底面光滑，背面呈毛茸状。"
        },
        {
          "label": "带状切屑的形成条件",
          "html": "切削速度较高、切削厚度较小、刀具前角较大时容易形成。"
        },
        {
          "label": "带状切屑的常见材料",
          "html": "常见于塑性材料。"
        },
        {
          "label": "带状切屑的有利影响",
          "html": "产生该切屑的切削过程平稳，已加工表面粗糙度小。"
        },
        {
          "label": "带状切屑的不利影响与处理",
          "html": "带状切屑会妨碍切削加工，应设法进行断屑处理。"
        },
        {
          "label": "节状切屑的形态",
          "html": "呈节状，底面光滑有裂纹，背面呈锯齿状。"
        },
        {
          "label": "节状切屑的形成条件",
          "html": "切削速度较低、进给量较大时容易形成。"
        },
        {
          "label": "节状切屑的常见材料",
          "html": "常见于中等硬度材料。"
        },
        {
          "label": "节状切屑的影响",
          "html": "产生该切屑的切削过程欠平稳，已加工表面粗糙度欠佳。"
        },
        {
          "label": "崩碎切屑的形态",
          "html": "呈不规则碎块状颗粒。"
        },
        {
          "label": "崩碎切屑的形成条件",
          "html": "刀具前角较小、切削厚度较大时容易形成。"
        },
        {
          "label": "崩碎切屑的常见材料",
          "html": "常见于硬脆材料。"
        },
        {
          "label": "崩碎切屑对切削力和冲击的影响",
          "html": "切削过程中切削力波动大，切削过程有冲击。"
        },
        {
          "label": "崩碎切屑对表面质量和刀具的影响",
          "html": "已加工表面粗糙度恶劣，易崩刃。"
        }
      ],
      "source": {
        "file": "第05章_切削加工基础/简答题/简答题.tex",
        "number": 12
      }
    },
    {
      "id": "ch08-short-01",
      "pool": "key",
      "family": "subjective",
      "chapterId": "ch08",
      "type": "short",
      "typeLabel": "简答题",
      "promptHtml": "简述电火花加工的原理、特点及适用范围。 （6 分）",
      "options": [],
      "answerHtml": "",
      "explanationHtml": "",
      "solutionBlocks": [
        {
          "label": "加工原理",
          "html": "通过工具电极与工件电极之间脉冲放电的电腐蚀作用，去除工件材料。"
        },
        {
          "label": "特点 · 工件与工具材料",
          "html": "可以加工各种导电材料，不受硬度、强度等力学性能的限制。工具材料硬度无要求。"
        },
        {
          "label": "特点 · 受力与受热",
          "html": "工件无宏观机械力，无受力变形，易于加工细长、薄片等工件。工件热影响区小，工件无热变形。"
        },
        {
          "label": "特点 · 加工质量与自动化",
          "html": "加工精度高、表面质量好、耐磨。机床结构简单，易于实现自动化。"
        },
        {
          "label": "适用范围 · 穿孔",
          "html": "可用于加工各种型孔、小孔和微孔等。"
        },
        {
          "label": "适用范围 · 成形",
          "html": "主要用于各种截面的直壁盲孔、三维立体型腔及型面的加工。"
        }
      ],
      "source": {
        "file": "第08章_特种加工/简答题/简答题.pdf",
        "number": 1
      }
    },
    {
      "id": "ch08-short-02",
      "pool": "key",
      "family": "subjective",
      "chapterId": "ch08",
      "type": "short",
      "typeLabel": "简答题",
      "promptHtml": "简述超声加工的原理、特点及适用范围。 （6 分）",
      "options": [],
      "answerHtml": "",
      "explanationHtml": "",
      "solutionBlocks": [
        {
          "label": "加工原理",
          "html": "利用刀具端面在磨料悬浮液中的超声频振动，迫使磨粒高速撞击、抛磨被加工表面，使工件材料破碎成细微颗粒。"
        },
        {
          "label": "特点 · 材料",
          "html": "适宜加工各种脆硬材料，可以加工不导电的材料。"
        },
        {
          "label": "特点 · 工具与受力",
          "html": "采用成形工具加工，机床结构简单。工件所受宏观作用力小、热量少。"
        },
        {
          "label": "特点 · 精度与效率",
          "html": "加工精度为0.01～0.02 mm，表面粗糙度 <i>R</i><sub>a</sub>＝0.8～0.08 μm。加工效率低。"
        },
        {
          "label": "适用范围 · 型孔与型腔",
          "html": "主要用于加工玻璃、石英、陶瓷、宝石及金刚石等硬脆材料上的圆孔、型孔、型腔、套料及微细孔等。"
        },
        {
          "label": "适用范围 · 切割与抛磨",
          "html": "切割半导体、陶瓷等硬脆材料。采用超声抛磨去除电火花加工后工件表面的硬脆变质层。"
        }
      ],
      "source": {
        "file": "第08章_特种加工/简答题/简答题.pdf",
        "number": 2
      }
    },
    {
      "id": "ch08-short-03",
      "pool": "key",
      "family": "subjective",
      "chapterId": "ch08",
      "type": "short",
      "typeLabel": "简答题",
      "promptHtml": "简述激光加工的原理、特点及适用范围。 （6 分）",
      "options": [],
      "answerHtml": "",
      "explanationHtml": "",
      "solutionBlocks": [
        {
          "label": "加工原理",
          "html": "利用功率密度极高的激光束照射工件的被加工部位，使其材料瞬间熔化或蒸发，并在冲击波作用下将熔融物质喷射出去。"
        },
        {
          "label": "特点 · 加工工具",
          "html": "直接利用激光光束去除工件多余材料，不需要加工工具。"
        },
        {
          "label": "特点 · 光点大小",
          "html": "激光光束可以聚焦成极小光点，能方便地进行精细加工。"
        },
        {
          "label": "特点 · 能量密度",
          "html": "激光能量密度高，能加工其他方法难以加工的材料。"
        },
        {
          "label": "适用范围 · 打孔",
          "html": "陶瓷、玻璃、宝石及金刚石等非金属材料和硬质合金、不锈钢等金属材料的小孔、微孔加工。"
        },
        {
          "label": "适用范围 · 其他加工",
          "html": "多种材料成形切割及焊接、表面处理等。"
        }
      ],
      "source": {
        "file": "第08章_特种加工/简答题/简答题.pdf",
        "number": 3
      }
    },
    {
      "id": "ch08-short-04",
      "pool": "key",
      "family": "subjective",
      "chapterId": "ch08",
      "type": "short",
      "typeLabel": "简答题",
      "promptHtml": "简述电解加工的原理、特点及适用范围。 （6 分）",
      "options": [],
      "answerHtml": "",
      "explanationHtml": "",
      "solutionBlocks": [
        {
          "label": "加工原理",
          "html": "工件接直流电源正极，工具接电源负极。利用金属材料在电解液中的电化学反应所产生的阳极溶解作用进行加工。"
        },
        {
          "label": "特点 · 加工材料",
          "html": "凡导电的材料都可以加工，不受材料力学性能的影响和限制。"
        },
        {
          "label": "特点 · 表面质量",
          "html": "加工表面质量好，表面无残余应力、加工硬化、刀痕和毛刺。"
        },
        {
          "label": "特点 · 生产率",
          "html": "生产率高，加工可以在大面积上同时进行，无须划分粗精加工。"
        },
        {
          "label": "特点 · 环境与设备",
          "html": "对环境有污染，电解液对设备有腐蚀。"
        },
        {
          "label": "适用范围",
          "html": "主要用于深孔、叶片、锻模型腔、整体叶轮等的加工，以及管件内孔抛光、各种型孔的倒圆和去毛刺等，适用于大批量生产。"
        }
      ],
      "source": {
        "file": "第08章_特种加工/简答题/简答题.pdf",
        "number": 4
      }
    },
    {
      "id": "ch04-single-01",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch04",
      "type": "single",
      "typeLabel": "单项选择题",
      "promptHtml": "手弧焊与埋弧自动焊比较，其（）。",
      "options": [
        {
          "label": "A",
          "html": "焊接质量稳定"
        },
        {
          "label": "B",
          "html": "效率高"
        },
        {
          "label": "C",
          "html": "适合各种位置焊缝"
        }
      ],
      "correct": [
        "C"
      ],
      "answerHtml": "C",
      "explanationHtml": "手弧焊能灵活调整焊条角度，适合平、立、横、仰等位置。埋弧自动焊的优势是效率高、质量稳定。",
      "solutionBlocks": [],
      "source": {
        "file": "第四章焊接小测截图",
        "number": 1,
        "points": 6
      }
    },
    {
      "id": "ch04-single-02",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch04",
      "type": "single",
      "typeLabel": "单项选择题",
      "promptHtml": "焊接电弧的三个区中，（ ）区占电弧热量最多。",
      "options": [
        {
          "label": "A",
          "html": "阴极"
        },
        {
          "label": "B",
          "html": "阳极"
        },
        {
          "label": "C",
          "html": "弧柱"
        }
      ],
      "correct": [
        "B"
      ],
      "answerHtml": "B",
      "explanationHtml": "按常用焊条电弧焊的热量分配，阳极区占比最大。弧柱区温度最高，温度和热量占比要分清。",
      "solutionBlocks": [],
      "source": {
        "file": "第四章焊接小测截图",
        "number": 2,
        "points": 6
      }
    },
    {
      "id": "ch04-single-03",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch04",
      "type": "single",
      "typeLabel": "单项选择题",
      "promptHtml": "CO₂气体保护焊的热源是（）。",
      "options": [
        {
          "label": "A",
          "html": "电阻热"
        },
        {
          "label": "B",
          "html": "电弧热"
        },
        {
          "label": "C",
          "html": "化学热"
        }
      ],
      "correct": [
        "B"
      ],
      "answerHtml": "B",
      "explanationHtml": "焊丝与工件之间的电弧提供热量，CO₂用于保护熔池。",
      "solutionBlocks": [],
      "source": {
        "file": "第四章焊接小测截图",
        "number": 3,
        "points": 7
      }
    },
    {
      "id": "ch04-single-04",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch04",
      "type": "single",
      "typeLabel": "单项选择题",
      "promptHtml": "适合焊接有气密性要求的薄板件的焊接方法是（）。",
      "options": [
        {
          "label": "A",
          "html": "点焊"
        },
        {
          "label": "B",
          "html": "缝焊"
        },
        {
          "label": "C",
          "html": "对焊"
        }
      ],
      "correct": [
        "B"
      ],
      "answerHtml": "B",
      "explanationHtml": "缝焊用滚轮电极形成相互重叠的熔核，构成连续密封焊缝。普通点焊的焊点之间留有间隙。",
      "solutionBlocks": [],
      "source": {
        "file": "第四章焊接小测截图",
        "number": 4,
        "points": 6
      }
    },
    {
      "id": "ch04-single-05",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch04",
      "type": "single",
      "typeLabel": "单项选择题",
      "promptHtml": "电阻焊属于（）。",
      "options": [
        {
          "label": "A",
          "html": "熔焊"
        },
        {
          "label": "B",
          "html": "压焊"
        },
        {
          "label": "C",
          "html": "钎焊"
        }
      ],
      "correct": [
        "B"
      ],
      "answerHtml": "B",
      "explanationHtml": "电阻焊利用电阻热加热接触部位，在压力作用下形成接头。即使局部形成熔核，仍归入压焊。",
      "solutionBlocks": [],
      "source": {
        "file": "第四章焊接小测截图",
        "number": 5,
        "points": 6
      }
    },
    {
      "id": "ch04-single-06",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch04",
      "type": "single",
      "typeLabel": "单项选择题",
      "promptHtml": "下列金属材料焊接性能较好的是（）。",
      "options": [
        {
          "label": "A",
          "html": "20钢"
        },
        {
          "label": "B",
          "html": "35钢"
        },
        {
          "label": "C",
          "html": "45钢"
        }
      ],
      "correct": [
        "A"
      ],
      "answerHtml": "A",
      "explanationHtml": "三种钢的平均含碳量依次约为0.20%、0.35%、0.45%。20钢含碳量最低，淬硬和冷裂倾向较小。",
      "solutionBlocks": [],
      "source": {
        "file": "第四章焊接小测截图",
        "number": 6,
        "points": 7
      }
    },
    {
      "id": "ch04-single-07",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch04",
      "type": "single",
      "typeLabel": "单项选择题",
      "promptHtml": "焊接易氧化的金属材料宜采用（ ）焊接方法。",
      "options": [
        {
          "label": "A",
          "html": "氩弧焊"
        },
        {
          "label": "B",
          "html": "二氧化碳气体保护焊"
        },
        {
          "label": "C",
          "html": "焊条电弧焊"
        }
      ],
      "correct": [
        "A"
      ],
      "answerHtml": "A",
      "explanationHtml": "氩气化学性质稳定，能隔绝空气，适于保护铝、镁等易氧化金属的熔池。",
      "solutionBlocks": [],
      "source": {
        "file": "第四章焊接小测截图",
        "number": 7,
        "points": 7
      }
    },
    {
      "id": "ch04-single-08",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch04",
      "type": "single",
      "typeLabel": "单项选择题",
      "promptHtml": "当钢材的碳当量（ ）时，其焊接性能良好。",
      "options": [
        {
          "label": "A",
          "html": "等于0.4%"
        },
        {
          "label": "B",
          "html": "小于1.4%"
        },
        {
          "label": "C",
          "html": "小于0.4%"
        }
      ],
      "correct": [
        "C"
      ],
      "answerHtml": "C",
      "explanationHtml": "按本题采用的经验界限，碳当量小于0.4%时，钢的淬硬倾向较小，通常焊接性良好。",
      "solutionBlocks": [],
      "source": {
        "file": "第四章焊接小测截图",
        "number": 8,
        "points": 7
      }
    },
    {
      "id": "ch04-single-09",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch04",
      "type": "single",
      "typeLabel": "单项选择题",
      "promptHtml": "焊接接头的（ ）区是力学性能最差的部位。",
      "options": [
        {
          "label": "A",
          "html": "正火区和过热区"
        },
        {
          "label": "B",
          "html": "焊缝区和过热区"
        },
        {
          "label": "C",
          "html": "熔合区和过热区"
        },
        {
          "label": "D",
          "html": "焊缝区和正火区"
        }
      ],
      "correct": [
        "C"
      ],
      "answerHtml": "C",
      "explanationHtml": "熔合区成分和组织不均匀，过热区晶粒粗大、韧性下降。正火区晶粒较细，力学性能较好。",
      "solutionBlocks": [],
      "source": {
        "file": "第四章焊接小测截图",
        "number": 9,
        "points": 7
      }
    },
    {
      "id": "ch04-single-10",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch04",
      "type": "single",
      "typeLabel": "单项选择题",
      "promptHtml": "二氧化碳气体保护焊适于焊接（ ）材料。",
      "options": [
        {
          "label": "A",
          "html": "铜合金和铝合金"
        },
        {
          "label": "B",
          "html": "低碳钢和部分低合金钢"
        },
        {
          "label": "C",
          "html": "不锈钢"
        },
        {
          "label": "D",
          "html": "耐热钢"
        }
      ],
      "correct": [
        "B"
      ],
      "answerHtml": "B",
      "explanationHtml": "CO₂在电弧高温下具有氧化性，配合含锰、硅等脱氧元素的焊丝，常用于低碳钢和部分低合金钢。",
      "solutionBlocks": [],
      "source": {
        "file": "第四章焊接小测截图",
        "number": 10,
        "points": 7
      }
    },
    {
      "id": "ch04-single-11",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch04",
      "type": "single",
      "typeLabel": "单项选择题",
      "promptHtml": "硬钎焊钎料的熔点（）。",
      "options": [
        {
          "label": "A",
          "html": "高于450℃"
        },
        {
          "label": "B",
          "html": "低于450℃"
        },
        {
          "label": "C",
          "html": "高于0℃"
        },
        {
          "label": "D",
          "html": "低于0℃"
        }
      ],
      "correct": [
        "A"
      ],
      "answerHtml": "A",
      "explanationHtml": "软、硬钎焊以钎料的液相线温度450℃为分界。硬钎料的液相线温度高于450℃，钎焊时母材保持固态。",
      "solutionBlocks": [],
      "source": {
        "file": "第四章焊接小测截图",
        "number": 11,
        "points": 7
      }
    },
    {
      "id": "ch04-single-12",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch04",
      "type": "single",
      "typeLabel": "单项选择题",
      "promptHtml": "电阻对焊和闪光对焊相比，其（）。",
      "options": [
        {
          "label": "A",
          "html": "内在质量高，表面质量高"
        },
        {
          "label": "B",
          "html": "内在质量差，表面质量差"
        },
        {
          "label": "C",
          "html": "内在质量高，表面质量差"
        },
        {
          "label": "D",
          "html": "内在质量差，表面质量高"
        }
      ],
      "correct": [
        "D"
      ],
      "answerHtml": "D",
      "explanationHtml": "题干问电阻对焊。它的接头表面较平整，但端面氧化和受热不均会影响内部质量。闪光对焊能排出氧化物，但易产生毛刺。",
      "solutionBlocks": [],
      "source": {
        "file": "第四章焊接小测截图",
        "number": 12,
        "points": 7
      }
    },
    {
      "id": "ch04-single-13",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch04",
      "type": "single",
      "typeLabel": "单项选择题",
      "promptHtml": "关于直流电源说法正确的是（）。",
      "options": [
        {
          "label": "A",
          "html": "采用直流电源时电弧有正接和反接两种极性"
        },
        {
          "label": "B",
          "html": "钨极氩弧焊一般采用直流反接"
        },
        {
          "label": "C",
          "html": "采用酸性焊条焊接时常用直流电源"
        }
      ],
      "correct": [
        "A"
      ],
      "answerHtml": "A",
      "explanationHtml": "直流正接时工件接正极，反接时工件接负极。钨极氩弧焊用直流时通常正接。酸性焊条一般交直流两用，常用交流。",
      "solutionBlocks": [],
      "source": {
        "file": "第四章焊接小测截图",
        "number": 13,
        "points": 7
      }
    },
    {
      "id": "ch04-single-14",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch04",
      "type": "single",
      "typeLabel": "单项选择题",
      "promptHtml": "酸性焊条的主要缺点是（）。",
      "options": [
        {
          "label": "A",
          "html": "成本低"
        },
        {
          "label": "B",
          "html": "酸性焊条焊后的焊缝力学性能差"
        },
        {
          "label": "C",
          "html": "电弧稳定性差"
        }
      ],
      "correct": [
        "B"
      ],
      "answerHtml": "B",
      "explanationHtml": "酸性焊条稳弧性好、操作方便，但与碱性焊条相比，焊缝金属的塑性和冲击韧性通常较低。",
      "solutionBlocks": [],
      "source": {
        "file": "第四章焊接小测截图",
        "number": 14,
        "points": 7
      }
    },
    {
      "id": "ch04-single-15",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch04",
      "type": "single",
      "typeLabel": "单项选择题",
      "promptHtml": "埋弧自动焊应用说法正确的是（）。",
      "options": [
        {
          "label": "A",
          "html": "适用于单件生产"
        },
        {
          "label": "B",
          "html": "适用于薄小工件生产"
        },
        {
          "label": "C",
          "html": "适用于长直焊缝的焊接"
        }
      ],
      "correct": [
        "C"
      ],
      "answerHtml": "C",
      "explanationHtml": "埋弧自动焊能连续送丝和自动行走，适于中厚板的长直焊缝，也适于可转动工件的环形焊缝。",
      "solutionBlocks": [],
      "source": {
        "file": "第四章焊接小测截图",
        "number": 15,
        "points": 6
      }
    },
    {
      "id": "ch03-multiple-01",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch03",
      "type": "multiple",
      "typeLabel": "多项选择题",
      "promptHtml": "关于金属塑性变形说法正确的是（）。",
      "options": [
        {
          "label": "A",
          "html": "单晶体的塑性变形较多晶体的简单"
        },
        {
          "label": "B",
          "html": "多晶体的塑性变形既有晶内变形又有晶间变形"
        },
        {
          "label": "C",
          "html": "多晶体的变形抗力较单晶体的大"
        }
      ],
      "correct": [
        "A",
        "B",
        "C"
      ],
      "answerHtml": "A、B、C",
      "explanationHtml": "单晶体没有晶界约束。多晶体中各晶粒取向不同，变形时彼此制约，还要在晶界处协调变形，因此变形更复杂，抗力通常更大。",
      "solutionBlocks": [],
      "source": {
        "file": "第三章压力加工小测截图",
        "number": 1,
        "points": 6
      }
    },
    {
      "id": "ch03-multiple-02",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch03",
      "type": "multiple",
      "typeLabel": "多项选择题",
      "promptHtml": "关于塑性变形对金属材料组织的影响说法正确的是（）。",
      "options": [
        {
          "label": "A",
          "html": "塑性变形过程中金属材料内部会产生碎晶"
        },
        {
          "label": "B",
          "html": "塑性变形过程中金属材料内部会产生晶格畸变"
        },
        {
          "label": "C",
          "html": "塑性变形过程中金属材料内部会产生内应力"
        }
      ],
      "correct": [
        "A",
        "B",
        "C"
      ],
      "answerHtml": "A、B、C",
      "explanationHtml": "冷塑性变形时晶粒被拉长，内部可分割成取向略有差异的碎晶。位错增殖引起晶格畸变，各部分变形不均又会产生内应力。",
      "solutionBlocks": [],
      "source": {
        "file": "第三章压力加工小测截图",
        "number": 2,
        "points": 6
      }
    },
    {
      "id": "ch03-multiple-03",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch03",
      "type": "multiple",
      "typeLabel": "多项选择题",
      "promptHtml": "关于塑性变形对金属材料性能的影响说法正确的是（）。",
      "options": [
        {
          "label": "A",
          "html": "塑性变形后金属材料的强度和硬度会升高"
        },
        {
          "label": "B",
          "html": "塑性变形后金属材料的塑性和韧性会下降"
        },
        {
          "label": "C",
          "html": "塑性变形后的金属材料会产生加工硬化现象"
        }
      ],
      "correct": [
        "A",
        "B",
        "C"
      ],
      "answerHtml": "A、B、C",
      "explanationHtml": "按冷塑性变形理解。位错相互阻碍，继续滑移更困难，强度和硬度上升，塑性和韧性下降。这组变化称为加工硬化。",
      "solutionBlocks": [],
      "source": {
        "file": "第三章压力加工小测截图",
        "number": 3,
        "points": 6
      }
    },
    {
      "id": "ch03-multiple-04",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch03",
      "type": "multiple",
      "typeLabel": "多项选择题",
      "promptHtml": "下列说法正确的是（）。",
      "options": [
        {
          "label": "A",
          "html": "回复可以部分消除塑性变形后产生的加工硬化现象"
        },
        {
          "label": "B",
          "html": "再结晶可以完全消除塑性变形后产生的加工硬化现象"
        },
        {
          "label": "C",
          "html": "以回复温度确立了冷变形和热变形概念"
        },
        {
          "label": "D",
          "html": "以再结晶温度确立了冷变形和热变形概念"
        },
        {
          "label": "E",
          "html": "以再温度确立了冷变形和热变形概念"
        }
      ],
      "correct": [
        "A",
        "B",
        "D"
      ],
      "answerHtml": "A、B、D",
      "explanationHtml": "回复只能部分消除加工硬化，完全再结晶后新晶粒取代变形晶粒。冷、热变形以再结晶温度区分。D 原作“在结晶温度”，按“再结晶温度”理解。",
      "solutionBlocks": [],
      "source": {
        "file": "第三章压力加工小测截图",
        "number": 4,
        "points": 7
      }
    },
    {
      "id": "ch03-multiple-05",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch03",
      "type": "multiple",
      "typeLabel": "多项选择题",
      "promptHtml": "下列关于冷变形说法正确的是（）。",
      "options": [
        {
          "label": "A",
          "html": "在结晶温度以下进行的塑性变形为冷变形"
        },
        {
          "label": "B",
          "html": "在再结晶温度以下进行的塑性变形为冷变形"
        },
        {
          "label": "C",
          "html": "冷变形过程中无再结晶现象"
        },
        {
          "label": "D",
          "html": "冷变形后的坯料组织为加工硬化组织"
        },
        {
          "label": "E",
          "html": "冷变形后的坯料进一步变形的难度增大，易产生裂纹"
        },
        {
          "label": "F",
          "html": "冷变形后的坯料可通过加热到再结晶温度而进行热变形防止坯料产生裂纹"
        }
      ],
      "correct": [
        "B",
        "C",
        "D",
        "E",
        "F"
      ],
      "answerHtml": "B、C、D、E、F",
      "explanationHtml": "冷变形低于再结晶温度，加工硬化逐渐累积。F 指加热到能充分再结晶的热加工温度范围再变形，可降低开裂风险。A 混淆了结晶与再结晶。",
      "solutionBlocks": [],
      "source": {
        "file": "第三章压力加工小测截图",
        "number": 5,
        "points": 7
      }
    },
    {
      "id": "ch03-multiple-06",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch03",
      "type": "multiple",
      "typeLabel": "多项选择题",
      "promptHtml": "下列关于热变形说法正确的是（）。",
      "options": [
        {
          "label": "A",
          "html": "在结晶温度以上进行的塑性变形为热变形"
        },
        {
          "label": "B",
          "html": "在再结晶温度以上进行的塑性变形为热变形"
        },
        {
          "label": "C",
          "html": "热变形过程中无再结晶现象"
        },
        {
          "label": "D",
          "html": "热变形后的坯料组织为再结晶组织"
        },
        {
          "label": "E",
          "html": "热变形后的坯料进一步变形的难度不大"
        },
        {
          "label": "F",
          "html": "热变形过程中坯料不产生加工硬化现象"
        },
        {
          "label": "G",
          "html": "热变形后坯料组织中无加工硬化痕迹"
        }
      ],
      "correct": [
        "B",
        "D",
        "E",
        "G"
      ],
      "answerHtml": "B、D、E、G",
      "explanationHtml": "热变形过程中仍会发生加工硬化，故 F 错。回复和再结晶能及时软化材料，便于继续变形。按充分再结晶的情况，变形后不保留明显硬化痕迹，故 G 对。",
      "solutionBlocks": [],
      "source": {
        "file": "第三章压力加工小测截图",
        "number": 6,
        "points": 7
      }
    },
    {
      "id": "ch03-multiple-07",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch03",
      "type": "multiple",
      "typeLabel": "多项选择题",
      "promptHtml": "关于纤维组织的说法正确的是（）。",
      "options": [
        {
          "label": "A",
          "html": "纤维组织使金属材料的力学性能出现了方向性"
        },
        {
          "label": "B",
          "html": "金属材料平行纤维组织方向的塑性和韧性高于垂直方向的"
        },
        {
          "label": "C",
          "html": "纤维组织不能被破坏"
        },
        {
          "label": "D",
          "html": "纤维组织分布应与零件轮廓相符"
        },
        {
          "label": "E",
          "html": "零件工作时的最大正应力应和纤维组织的方向平行"
        },
        {
          "label": "F",
          "html": "零件工作时的最大切应力应和纤维组织的方向平行"
        }
      ],
      "correct": [
        "A",
        "B",
        "D",
        "E"
      ],
      "answerHtml": "A、B、D、E",
      "explanationHtml": "纵向塑性和韧性通常较好。应使纤维沿轮廓连续分布，与最大正应力平行、与最大切应力垂直。切削能切断纤维，C 的说法过于绝对。",
      "solutionBlocks": [],
      "source": {
        "file": "第三章压力加工小测截图",
        "number": 7,
        "points": 7
      }
    },
    {
      "id": "ch03-multiple-08",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch03",
      "type": "multiple",
      "typeLabel": "多项选择题",
      "promptHtml": "关于锻造性能影响因素的描述正确的是（）。",
      "options": [
        {
          "label": "A",
          "html": "化学成分和组织结构是影响锻造性能的因素"
        },
        {
          "label": "B",
          "html": "变形温度不是锻造性能的影响因素"
        },
        {
          "label": "C",
          "html": "变形速度越大锻造性能越好"
        },
        {
          "label": "D",
          "html": "压应力提高金属材料的锻造性能"
        },
        {
          "label": "E",
          "html": "拉应力有利于提高金属材料的锻造性能"
        }
      ],
      "correct": [
        "A",
        "D"
      ],
      "answerHtml": "A、D",
      "explanationHtml": "成分和组织是材料因素，温度、速度和应力状态是工艺因素。压应力有助于抑制裂纹扩展，拉应力促使裂纹张开。变形速度并非越快越好。",
      "solutionBlocks": [],
      "source": {
        "file": "第三章压力加工小测截图",
        "number": 8,
        "points": 7
      }
    },
    {
      "id": "ch03-multiple-09",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch03",
      "type": "multiple",
      "typeLabel": "多项选择题",
      "promptHtml": "关于坯料加热说法正确的是（）。",
      "options": [
        {
          "label": "A",
          "html": "始锻温度应控制在不产生过热和过烧的温度"
        },
        {
          "label": "B",
          "html": "终锻温度确定原则是结束锻造前金属具有足够的塑性和锻后获得再结晶组织"
        },
        {
          "label": "C",
          "html": "坯料的锻造温度在始锻温度和终锻温度之间"
        },
        {
          "label": "D",
          "html": "始锻温度不宜过高或过低"
        },
        {
          "label": "E",
          "html": "终锻温度越低越好"
        }
      ],
      "correct": [
        "A",
        "B",
        "C",
        "D"
      ],
      "answerHtml": "A、B、C、D",
      "explanationHtml": "始锻温度过高易过热或过烧，过低则可锻时间短。终锻时仍需有足够塑性并能再结晶。C 原作“终端温度”，按“终锻温度”理解。",
      "solutionBlocks": [],
      "source": {
        "file": "第三章压力加工小测截图",
        "number": 9,
        "points": 6
      }
    },
    {
      "id": "ch03-multiple-10",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch03",
      "type": "multiple",
      "typeLabel": "多项选择题",
      "promptHtml": "关于自由锻说法正确的是（）。",
      "options": [
        {
          "label": "A",
          "html": "自由锻是锻造大型或特大型锻件的方法"
        },
        {
          "label": "B",
          "html": "自由锻件图增加余块的目的是为了美化锻件形状"
        },
        {
          "label": "C",
          "html": "自由锻件结构应避免锥体或斜面"
        },
        {
          "label": "D",
          "html": "自由锻件不同部位的连接处避免出现空间曲线"
        },
        {
          "label": "E",
          "html": "自由锻件不应设计出凸台、加强筋等结构"
        },
        {
          "label": "F",
          "html": "自由锻件的横截面有急剧变化时应设计成几个简单件的组合体"
        }
      ],
      "correct": [
        "A",
        "C",
        "D",
        "E",
        "F"
      ],
      "answerHtml": "A、C、D、E、F",
      "explanationHtml": "自由锻用通用工具局部成形，适于大型锻件。余块用来简化形状，便于锻造。复杂局部结构难成形，截面突变时可分件锻造再组合。",
      "solutionBlocks": [],
      "source": {
        "file": "第三章压力加工小测截图",
        "number": 10,
        "points": 7
      }
    },
    {
      "id": "ch03-multiple-11",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch03",
      "type": "multiple",
      "typeLabel": "多项选择题",
      "promptHtml": "模锻与自由锻相比，说法正确的是（）。",
      "options": [
        {
          "label": "A",
          "html": "模锻是锻造大型或特大型锻件的方法"
        },
        {
          "label": "B",
          "html": "模锻件的形状更复杂"
        },
        {
          "label": "C",
          "html": "模锻件的力学性能更高"
        },
        {
          "label": "D",
          "html": "模锻件的表面粗糙度低、尺寸精度高"
        },
        {
          "label": "E",
          "html": "模锻生产效率高"
        },
        {
          "label": "F",
          "html": "模锻适应中、小型锻件的生产"
        }
      ],
      "correct": [
        "B",
        "C",
        "D",
        "E",
        "F"
      ],
      "answerHtml": "B、C、D、E、F",
      "explanationHtml": "模膛约束金属流动，能形成复杂轮廓，精度和生产率较高。合理模锻可使流线更贴合轮廓，改善力学性能。典型应用是中小型锻件批量生产。",
      "solutionBlocks": [],
      "source": {
        "file": "第三章压力加工小测截图",
        "number": 11,
        "points": 7
      }
    },
    {
      "id": "ch03-multiple-12",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch03",
      "type": "multiple",
      "typeLabel": "多项选择题",
      "promptHtml": "锤上模锻的模膛说法正确的是（）。",
      "options": [
        {
          "label": "A",
          "html": "模膛包括预锻模膛、终锻模膛、制坯模膛"
        },
        {
          "label": "B",
          "html": "终锻模膛结构中设有飞边槽"
        },
        {
          "label": "C",
          "html": "预锻和制坯模膛中设有飞边槽"
        },
        {
          "label": "D",
          "html": "终锻模膛的模锻斜度和圆角比预锻模膛的大"
        }
      ],
      "correct": [
        "A",
        "B"
      ],
      "answerHtml": "A、B",
      "explanationHtml": "制坯分配金属，预锻初步成形，终锻确定最终轮廓。普通开式终锻模膛设飞边槽，预锻和制坯一般不设。预锻的圆角和斜度通常较大。",
      "solutionBlocks": [],
      "source": {
        "file": "第三章压力加工小测截图",
        "number": 12,
        "points": 6
      }
    },
    {
      "id": "ch03-multiple-13",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch03",
      "type": "multiple",
      "typeLabel": "多项选择题",
      "promptHtml": "关于冲裁工序说法正确的是（）。",
      "options": [
        {
          "label": "A",
          "html": "冲裁是板料冲压加工中的分离工序"
        },
        {
          "label": "B",
          "html": "冲裁包括落料和冲孔"
        },
        {
          "label": "C",
          "html": "冲裁是使板料沿任意轮廓的分离工序"
        },
        {
          "label": "D",
          "html": "冲裁凸凹模的边缘带有锋利的刃口，且凸凹模有合适的间隙"
        },
        {
          "label": "E",
          "html": "设计落料模时应以凹模为设计基准，且取落料件公差范围下限"
        },
        {
          "label": "F",
          "html": "设计落料模时应以凸模为设计基准，且取落料件公差范围下限"
        }
      ],
      "correct": [
        "A",
        "B",
        "D",
        "E"
      ],
      "answerHtml": "A、B、D、E",
      "explanationHtml": "按落料、冲孔沿封闭轮廓分离的定义，C 的“任意”不准确。凹模决定落料件外形，磨损后尺寸增大，故初始尺寸靠近公差下限。冲孔才以凸模为基准。",
      "solutionBlocks": [],
      "source": {
        "file": "第三章压力加工小测截图",
        "number": 13,
        "points": 7
      }
    },
    {
      "id": "ch03-multiple-14",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch03",
      "type": "multiple",
      "typeLabel": "多项选择题",
      "promptHtml": "关于拉深工序说法正确的是（）。",
      "options": [
        {
          "label": "A",
          "html": "拉深是板料冲压加工中的分离工序"
        },
        {
          "label": "B",
          "html": "拉深是板料冲压加工中的变形工序"
        },
        {
          "label": "C",
          "html": "拉深凸凹模工作部分是圆角，且凸凹模具有合适的间隙"
        },
        {
          "label": "D",
          "html": "拉深凸凹模的间隙较冲裁模的大"
        },
        {
          "label": "E",
          "html": "拉深件的底部厚度不变，侧壁上部变厚，侧壁下部变薄"
        },
        {
          "label": "F",
          "html": "拉深系数m值越小，拉深变形越严重"
        }
      ],
      "correct": [
        "B",
        "C",
        "D",
        "E",
        "F"
      ],
      "answerHtml": "B、C、D、E、F",
      "explanationHtml": "拉深靠板料流动成形，模具需要圆角和容纳板厚的间隙。普通拉深时底部厚度近似不变，口部增厚，底部圆角附近变薄。拉深系数 m 越小，变形程度越大。",
      "solutionBlocks": [],
      "source": {
        "file": "第三章压力加工小测截图",
        "number": 14,
        "points": 7
      }
    },
    {
      "id": "ch03-multiple-15",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch03",
      "type": "multiple",
      "typeLabel": "多项选择题",
      "promptHtml": "关于弯曲说法正确的是（）。",
      "options": [
        {
          "label": "A",
          "html": "弯曲是板料冲压加工中的变形工序"
        },
        {
          "label": "B",
          "html": "弯曲是板料冲压加工中的分离工序"
        },
        {
          "label": "C",
          "html": "弯曲过程中坯料内侧受压缩而外侧受拉伸"
        },
        {
          "label": "D",
          "html": "弯曲件的弯曲半径不小于最小弯曲半径"
        },
        {
          "label": "E",
          "html": "弯曲模角度小于弯曲件的角度"
        },
        {
          "label": "F",
          "html": "弯曲线应与板料的纤维组织方向平行"
        },
        {
          "label": "G",
          "html": "弯曲线应与板料的纤维组织方向垂直"
        }
      ],
      "correct": [
        "A",
        "C",
        "D",
        "E",
        "G"
      ],
      "answerHtml": "A、C、D、E、G",
      "explanationHtml": "C 原作“受拉深”，按“受拉伸”理解。外层受拉易开裂，需保证最小弯曲半径，弯曲线宜垂直纤维方向。卸载回弹使夹角变大，模具夹角应预先做小。",
      "solutionBlocks": [],
      "source": {
        "file": "第三章压力加工小测截图",
        "number": 15,
        "points": 7
      }
    },
    {
      "id": "ch04-short-01",
      "pool": "key",
      "family": "subjective",
      "chapterId": "ch04",
      "type": "short",
      "typeLabel": "大简答",
      "promptHtml": "【大简答】简述常用焊接方法的选用原则。（8 分）",
      "options": [],
      "answerHtml": "",
      "explanationHtml": "",
      "solutionBlocks": [
        {
          "label": "低碳钢薄板",
          "html": "对于具有良好焊接性的低碳钢、薄板结构，可采用气焊，二氧化碳气体保护焊，缝焊；"
        },
        {
          "label": "无密封要求",
          "html": "无密封要求时，可采用点焊；"
        },
        {
          "label": "中厚板短焊缝或单件生产",
          "html": "中厚板结构的短焊缝或单件生产，可采用焊条电弧焊；"
        },
        {
          "label": "长焊缝或大批量生产",
          "html": "长焊缝或大批量生产，可采用埋弧自动焊，二氧化碳气体保护焊，前者只能进行平焊，后者可进行全位置焊接；"
        },
        {
          "label": "厚板重型结构",
          "html": "厚板重型结构，主要采用电渣焊。"
        },
        {
          "label": "氩弧焊的适用材料",
          "html": "至于氩弧焊，因成本高，一般不用于焊接低碳钢，主要用于焊接焊接性较差的不锈钢、耐热钢和有色金属等。"
        }
      ],
      "source": {
        "file": "第04章_焊接/简答题/简答题.pdf",
        "number": 1
      }
    },
    {
      "id": "ch04-short-02",
      "pool": "key",
      "family": "subjective",
      "chapterId": "ch04",
      "type": "short",
      "typeLabel": "小简答",
      "promptHtml": "【小简答】简述药皮的作用（3 分）",
      "options": [],
      "answerHtml": "",
      "explanationHtml": "",
      "solutionBlocks": [
        {
          "label": "工艺性",
          "html": "改善焊接工艺性"
        },
        {
          "label": "保护",
          "html": "机械保护作用"
        },
        {
          "label": "冶金",
          "html": "冶金处理作用"
        }
      ],
      "source": {
        "file": "第四章焊接简答题.txt",
        "number": 2,
        "originalNumber": 1
      }
    },
    {
      "id": "ch04-short-03",
      "pool": "key",
      "family": "subjective",
      "chapterId": "ch04",
      "type": "short",
      "typeLabel": "小简答",
      "promptHtml": "【小简答】简述焊芯的作用（2 分）",
      "options": [],
      "answerHtml": "",
      "explanationHtml": "",
      "solutionBlocks": [
        {
          "label": "电极",
          "html": "作为电极导电引弧"
        },
        {
          "label": "填充",
          "html": "熔化作为填充金属"
        }
      ],
      "source": {
        "file": "第四章焊接简答题.txt",
        "number": 3,
        "originalNumber": 2
      }
    },
    {
      "id": "ch04-short-04",
      "pool": "key",
      "family": "subjective",
      "chapterId": "ch04",
      "type": "short",
      "typeLabel": "小简答",
      "promptHtml": "【小简答】简述酸性焊条的优缺点（3 分）",
      "options": [],
      "answerHtml": "",
      "explanationHtml": "",
      "solutionBlocks": [
        {
          "label": "优点",
          "html": "优点：电弧稳定，成本低，适用各种电源，可操作性好。"
        },
        {
          "label": "缺点",
          "html": "缺点：不宜焊接要求高强度的重要结构体。"
        }
      ],
      "source": {
        "file": "第四章焊接简答题.txt",
        "number": 4,
        "originalNumber": 3
      }
    },
    {
      "id": "ch04-short-05",
      "pool": "key",
      "family": "subjective",
      "chapterId": "ch04",
      "type": "short",
      "typeLabel": "小简答",
      "promptHtml": "【小简答】简述碱性焊条的优缺点（3 分）",
      "options": [],
      "answerHtml": "",
      "explanationHtml": "",
      "solutionBlocks": [
        {
          "label": "优点",
          "html": "优点：焊缝塑、韧性好，抗冲击能力较强。"
        },
        {
          "label": "缺点",
          "html": "缺点：操作性差，电弧不稳定，价格较高，只适合焊接重要结构体。"
        }
      ],
      "source": {
        "file": "第四章焊接简答题.txt",
        "number": 5,
        "originalNumber": 4
      }
    },
    {
      "id": "ch04-short-06",
      "pool": "key",
      "family": "subjective",
      "chapterId": "ch04",
      "type": "short",
      "typeLabel": "小简答",
      "promptHtml": "【小简答】简述焊条选用原则（3 分）",
      "options": [],
      "answerHtml": "",
      "explanationHtml": "",
      "solutionBlocks": [
        {
          "label": "成分",
          "html": "选用与母材化学成分相同或相近的焊条"
        },
        {
          "label": "强度",
          "html": "选择与母材等强度的焊条"
        },
        {
          "label": "药皮",
          "html": "根据结构的使用条件选择药皮的种类。"
        }
      ],
      "source": {
        "file": "第四章焊接简答题.txt",
        "number": 6,
        "originalNumber": 5
      }
    },
    {
      "id": "ch04-short-07",
      "pool": "key",
      "family": "subjective",
      "chapterId": "ch04",
      "type": "short",
      "typeLabel": "小简答",
      "promptHtml": "【小简答】钨极氩弧焊时在焊接铝镁及其合金时，焊接电流种类是什么？为什么？（3 分）",
      "options": [],
      "answerHtml": "",
      "explanationHtml": "",
      "solutionBlocks": [
        {
          "label": "电源",
          "html": "焊接电流使用直流反接或交流电源"
        },
        {
          "label": "原因",
          "html": "原因：极间正离子撞击工件熔池表面，有“阴极破碎”作用，可使其致密的氧化膜破碎，有利于焊接熔合和保证质量。"
        }
      ],
      "source": {
        "file": "第四章焊接简答题.txt",
        "number": 7,
        "originalNumber": 6
      }
    },
    {
      "id": "ch04-short-08",
      "pool": "key",
      "family": "subjective",
      "chapterId": "ch04",
      "type": "short",
      "typeLabel": "小简答",
      "promptHtml": "【小简答】钨极氩弧焊一般情况采用什么焊接电流种类？为什么？（3 分）",
      "options": [],
      "answerHtml": "",
      "explanationHtml": "",
      "solutionBlocks": [
        {
          "label": "电源",
          "html": "一般采用直流正接"
        },
        {
          "label": "原因",
          "html": "原因：若钨极做阳极，发热量大，钨极烧损严重，电弧不稳定，焊缝易产生夹钨。"
        }
      ],
      "source": {
        "file": "第四章焊接简答题.txt",
        "number": 8,
        "originalNumber": 7
      }
    },
    {
      "id": "ch04-short-09",
      "pool": "key",
      "family": "subjective",
      "chapterId": "ch04",
      "type": "short",
      "typeLabel": "小简答",
      "promptHtml": "【小简答】CO2气体保护焊可以用来焊接铝镁钛等易氧化的金属或合金吗？为什么？（3 分）",
      "options": [],
      "answerHtml": "",
      "explanationHtml": "",
      "solutionBlocks": [
        {
          "label": "结论",
          "html": "不能"
        },
        {
          "label": "原因",
          "html": "原因：CO2气体在电弧高温作用下能分解，有氧化性，会氧化金属，烧损合金元素，因此不能用来焊接易氧化的有色金属。"
        }
      ],
      "source": {
        "file": "第四章焊接简答题.txt",
        "number": 9,
        "originalNumber": 8
      }
    },
    {
      "id": "ch04-short-10",
      "pool": "key",
      "family": "subjective",
      "chapterId": "ch04",
      "type": "short",
      "typeLabel": "小简答",
      "promptHtml": "【小简答】焊接接头中焊缝区力学性能如何？为什么？（3 分）",
      "options": [],
      "answerHtml": "",
      "explanationHtml": "",
      "solutionBlocks": [
        {
          "label": "性能",
          "html": "与母材力学性能相差不大"
        },
        {
          "label": "原因",
          "html": "原因：既有焊芯，也有药皮的优质合金元素"
        }
      ],
      "source": {
        "file": "第四章焊接简答题.txt",
        "number": 10,
        "originalNumber": 9
      }
    },
    {
      "id": "ch04-short-11",
      "pool": "key",
      "family": "subjective",
      "chapterId": "ch04",
      "type": "short",
      "typeLabel": "小简答",
      "promptHtml": "【小简答】简述钎剂的作用（3 分）",
      "options": [],
      "answerHtml": "",
      "explanationHtml": "",
      "solutionBlocks": [
        {
          "label": "表面处理",
          "html": "去除钎料和母材材料表面的氧化物和油污，防止焊件和液态钎料在钎焊过程中氧化"
        },
        {
          "label": "润湿性",
          "html": "改善液态钎料对焊件的润湿性。"
        }
      ],
      "source": {
        "file": "第四章焊接简答题.txt",
        "number": 11,
        "originalNumber": 10
      }
    },
    {
      "id": "ch04-short-12",
      "pool": "key",
      "family": "subjective",
      "chapterId": "ch04",
      "type": "short",
      "typeLabel": "大简答",
      "promptHtml": "【大简答】简述型号为E4303的焊条的组成以及应用场合（5 分）",
      "options": [],
      "answerHtml": "",
      "explanationHtml": "",
      "solutionBlocks": [
        {
          "label": "组成与作用",
          "html": "焊条由焊芯和药皮组成。焊芯具有导电引弧和熔化为填充金属的作用，药皮具有改善焊接工艺性、冶金处理和机械保护的作用。"
        },
        {
          "label": "型号含义",
          "html": "型号含义：E表示焊条，43表示焊缝金属抗拉强度最小值为43kgf/mm2，第三位数字0表示焊条适用于全位置焊接，03药皮为钛钙型药皮，焊接电流种类为交流或直流正、反接。"
        },
        {
          "label": "应用场合",
          "html": "应用场合：焊接低碳钢，强度较低的低合金钢结构。"
        }
      ],
      "source": {
        "file": "第四章焊接简答题.txt",
        "number": 12,
        "originalNumber": 1
      }
    },
    {
      "id": "ch04-short-13",
      "pool": "key",
      "family": "subjective",
      "chapterId": "ch04",
      "type": "short",
      "typeLabel": "大简答",
      "promptHtml": "【大简答】焊条药皮有破损能否进行焊接操作？为什么？（5 分）",
      "options": [],
      "answerHtml": "",
      "explanationHtml": "",
      "solutionBlocks": [
        {
          "label": "结论与作用",
          "html": "焊条药皮破损后，不能用于正式焊接。因为焊条药皮具有稳弧、机械保护和冶金处理等作用。药皮破损后，会导致："
        },
        {
          "label": "电弧",
          "html": "电弧燃烧不稳定，飞溅增多，焊缝成形不良。"
        },
        {
          "label": "保护",
          "html": "保护气体和熔渣不足，空气中的氧、氮易侵入熔池，产生气孔等缺陷。"
        },
        {
          "label": "冶金",
          "html": "脱氧、去硫、去磷及渗合金作用减弱，使焊缝金属的力学性能下降。"
        }
      ],
      "source": {
        "file": "第四章焊接简答题.txt",
        "number": 13,
        "originalNumber": 2
      }
    },
    {
      "id": "ch04-short-14",
      "pool": "key",
      "family": "subjective",
      "chapterId": "ch04",
      "type": "short",
      "typeLabel": "大简答",
      "promptHtml": "【大简答】简述埋弧自动焊的特点以及应用场景（8 分）",
      "options": [],
      "answerHtml": "",
      "explanationHtml": "",
      "solutionBlocks": [
        {
          "label": "特点",
          "html": "特点（1）生产效率高，焊接电流比焊条电弧焊大很多，同时因采用光焊丝，节省了更换焊条的时间。（2）焊接质量好且稳定，（i）焊接电弧和熔池都在焊剂层下形成，提供了良好的焊接保护（ii）焊接参数自动调整控制，焊接过程稳定（3）节省电能和材料。热量集中，较厚工件可不开坡口进行焊接，同时无焊条头，焊丝利用率高，焊剂用量也较小。（4）改善了劳动条件。焊接时看不到弧光，烟尘较少。（5）设备费用较高，焊前准备时间较长。"
        },
        {
          "label": "应用",
          "html": "应用：大量生产的条件下，焊接较厚焊件的长直焊缝或较大直径环形焊缝。"
        }
      ],
      "source": {
        "file": "第四章焊接简答题.txt",
        "number": 14,
        "originalNumber": 3
      }
    },
    {
      "id": "ch04-short-15",
      "pool": "key",
      "family": "subjective",
      "chapterId": "ch04",
      "type": "short",
      "typeLabel": "大简答",
      "promptHtml": "【大简答】简述氩弧焊特点以及应用场景（6 分）",
      "options": [],
      "answerHtml": "",
      "explanationHtml": "",
      "solutionBlocks": [
        {
          "label": "特点",
          "html": "特点（1）机械保护效果优良（2）电弧稳定性好，飞溅小，焊缝致密（3）由于气体保护作用，明弧可见，可操作性好。（4）热量集中，熔池小，热影响较小。（5）价格高，成本高。"
        },
        {
          "label": "应用",
          "html": "应用场景：焊接铝镁钛等易氧化的有色金属及其合金。"
        }
      ],
      "source": {
        "file": "第四章焊接简答题.txt",
        "number": 15,
        "originalNumber": 4
      }
    },
    {
      "id": "ch04-short-16",
      "pool": "key",
      "family": "subjective",
      "chapterId": "ch04",
      "type": "short",
      "typeLabel": "大简答",
      "promptHtml": "【大简答】简述CO2气体保护焊的特点和应用场景（5 分）",
      "options": [],
      "answerHtml": "",
      "explanationHtml": "",
      "solutionBlocks": [
        {
          "label": "特点",
          "html": "特点（1）成本低，采用廉价的CO2气体（2）生产率高，电流密度大，熔深大，焊接速度快，不用清理渣壳。（3）由于气体保护，明弧可见，可操作性好（4）焊缝质量较好，热量集中，热影响区较小"
        },
        {
          "label": "应用",
          "html": "应用：焊接低碳钢和普通低合金钢。"
        }
      ],
      "source": {
        "file": "第四章焊接简答题.txt",
        "number": 16,
        "originalNumber": 5
      }
    },
    {
      "id": "ch04-short-17",
      "pool": "key",
      "family": "subjective",
      "chapterId": "ch04",
      "type": "short",
      "typeLabel": "大简答",
      "promptHtml": "【大简答】简述焊接接头分为哪几个区域，各个区域的组织形态，力学性能如何，改善性能的措施是什么。 （曾经考过大题）（10 分）",
      "options": [],
      "answerHtml": "",
      "explanationHtml": "",
      "solutionBlocks": [
        {
          "label": "焊缝区",
          "html": "焊缝区（i）从液体金属结晶的柱状铸态组织（ii）力学性能与母材相差不大。"
        },
        {
          "label": "熔合区",
          "html": "熔合区（i）铸态组织+粗大的过热组织＋淬硬组织（ii）力学性能是焊接接头里最差的"
        },
        {
          "label": "热影响区",
          "html": "热影响区，热影响区中还有过热区，正火区，部分相变区。（a）过热区：晶粒粗大，甚至产生过热组织，力学性能是热影响区中最差的（b）正火区：晶粒细小的正火组织，正火区力学性能最好，优于母材（c）部分相变区：晶粒粗细不均匀的相变组织，力学性能不如母材。"
        },
        {
          "label": "改善措施",
          "html": "改善力学性能的措施是正火处理，以细化晶粒。"
        }
      ],
      "source": {
        "file": "第四章焊接简答题.txt",
        "number": 17,
        "originalNumber": 6
      }
    },
    {
      "id": "ch04-short-18",
      "pool": "key",
      "family": "subjective",
      "chapterId": "ch04",
      "type": "short",
      "typeLabel": "大简答",
      "promptHtml": "【大简答】简述焊接应力和变形产生的根本原因以及减小/消除焊接应力的措施（6 分）",
      "options": [],
      "answerHtml": "",
      "explanationHtml": "",
      "solutionBlocks": [
        {
          "label": "根本原因",
          "html": "根本原因：焊件不均匀的加热和冷却"
        },
        {
          "label": "措施",
          "html": "措施：（1）选用塑性好的材料，避免焊缝密集交叉，截面过大和过长（2）焊前提前对焊件预热，减小工件温差（3）确定正确的焊接次序，使焊缝能较自由的收缩（4）焊后去应力退火"
        }
      ],
      "source": {
        "file": "第四章焊接简答题.txt",
        "number": 18,
        "originalNumber": 7
      }
    },
    {
      "id": "ch04-short-19",
      "pool": "key",
      "family": "subjective",
      "chapterId": "ch04",
      "type": "short",
      "typeLabel": "大简答",
      "promptHtml": "【大简答】对焊有哪两种？分别叙述两种对焊的特点与应用场景（6 分）",
      "options": [],
      "answerHtml": "",
      "explanationHtml": "",
      "solutionBlocks": [
        {
          "label": "电阻对焊",
          "html": "电阻对焊 （1）特点：（i）操作简单，接头光滑，外表面质量高（ii）高温端面易氧化，内部质量不易保证。（2）应用：用于加工截面积小，强度要求不高的焊件。"
        },
        {
          "label": "闪光对焊",
          "html": "闪光对焊（1）特点：（i）接头中夹渣少，内部质量好，强度高（ii）金属损耗较大，闪光火花易玷污其他设备与环境，焊后有毛刺，表面质量差。（2）应用：用于加工截面积大，强度要求高的焊件。"
        }
      ],
      "source": {
        "file": "第四章焊接简答题.txt",
        "number": 19,
        "originalNumber": 8
      }
    },
    {
      "id": "ch04-short-20",
      "pool": "key",
      "family": "subjective",
      "chapterId": "ch04",
      "type": "short",
      "typeLabel": "大简答",
      "promptHtml": "【大简答】简述钎焊的特点（5 分）",
      "options": [],
      "answerHtml": "",
      "explanationHtml": "",
      "solutionBlocks": [
        {
          "label": "要点 1",
          "html": "接头光滑平整，工件尺寸精确。加热温度较低，组织和力学性能变化小，变形小。"
        },
        {
          "label": "要点 2",
          "html": "可焊性能差异较大的金属，对工件厚度差别也没有严格限制"
        },
        {
          "label": "要点 3",
          "html": "生产率高，可同时钎焊多条焊缝组成的复杂形状构件的工件整体。"
        },
        {
          "label": "要点 4",
          "html": "设备简单，投资费用少，但接头强度较低"
        },
        {
          "label": "要点 5",
          "html": "在恶劣服役过程中，承受动载荷条件下采用硬钎焊。"
        }
      ],
      "source": {
        "file": "第四章焊接简答题.txt",
        "number": 20,
        "originalNumber": 9
      }
    },
    {
      "id": "ch03-short-01",
      "pool": "key",
      "family": "subjective",
      "chapterId": "ch03",
      "type": "short",
      "typeLabel": "小简答",
      "promptHtml": "【小简答】金属的锻造温度应控制在什么区间？变形温度过高会产生什么影响？（2 分）",
      "options": [],
      "answerHtml": "",
      "explanationHtml": "",
      "solutionBlocks": [
        {
          "label": "温度范围",
          "html": "控制在始锻温度和终锻温度的温度区间。"
        },
        {
          "label": "过高的影响",
          "html": "变形温度过高时，容易产生过热，过烧，脱碳和严重氧化等缺陷。"
        }
      ],
      "source": {
        "file": "第三章压力加工简答题.txt",
        "number": 1,
        "originalNumber": 1
      }
    },
    {
      "id": "ch03-short-02",
      "pool": "key",
      "family": "subjective",
      "chapterId": "ch03",
      "type": "short",
      "typeLabel": "小简答",
      "promptHtml": "【小简答】终锻模膛的飞边槽的作用是什么？（2 分）",
      "options": [],
      "answerHtml": "",
      "explanationHtml": "",
      "solutionBlocks": [
        {
          "label": "充型",
          "html": "增加金属流出模膛的阻力，促使金属充满模膛。"
        },
        {
          "label": "容纳余料",
          "html": "容纳多余的金属。"
        }
      ],
      "source": {
        "file": "第三章压力加工简答题.txt",
        "number": 2,
        "originalNumber": 2
      }
    },
    {
      "id": "ch03-short-03",
      "pool": "key",
      "family": "subjective",
      "chapterId": "ch03",
      "type": "short",
      "typeLabel": "小简答",
      "promptHtml": "【小简答】简述冲裁过程中落料模和冲孔模刃口尺寸的选择原则。（4 分）",
      "options": [],
      "answerHtml": "",
      "explanationHtml": "",
      "solutionBlocks": [
        {
          "label": "落料模 · 尺寸",
          "html": "设计落料模时，应先按落料件确定凹模刃口尺寸，然后根据间隙确定凸模尺寸。"
        },
        {
          "label": "落料模 · 公差",
          "html": "落料时取凹模刃口的尺寸靠近落料件公差范围下限。"
        },
        {
          "label": "冲孔模 · 尺寸",
          "html": "设计冲孔模时，应先按冲孔件确定凸模刃口尺寸，然后根据间隙确定凹模尺寸。"
        },
        {
          "label": "冲孔模 · 公差",
          "html": "冲孔时取凸模刃口尺寸靠近孔的公差范围上限。"
        }
      ],
      "source": {
        "file": "第三章压力加工简答题.txt",
        "number": 3,
        "originalNumber": 3
      }
    },
    {
      "id": "ch03-short-05",
      "pool": "key",
      "family": "subjective",
      "chapterId": "ch03",
      "type": "short",
      "typeLabel": "大简答",
      "promptHtml": "【大简答】简述加工硬化的定义，形成原因，优缺点。（5 分）",
      "options": [],
      "answerHtml": "",
      "explanationHtml": "",
      "solutionBlocks": [
        {
          "label": "定义",
          "html": "在冷变形时，随着变形程度的增加，金属材料的强度和硬度都有所提高，但塑性和韧性有所下降，这种现象称为加工硬化。"
        },
        {
          "label": "形成原因",
          "html": "塑性变形时金属的组织发生变化引起的。"
        },
        {
          "label": "优点",
          "html": "金属材料的强度指标和硬度都有所提高。"
        },
        {
          "label": "缺点",
          "html": "使金属材料进一步变形更加困难。"
        }
      ],
      "source": {
        "file": "第三章压力加工简答题.txt",
        "number": 4,
        "originalNumber": 1
      }
    },
    {
      "id": "ch03-short-06",
      "pool": "key",
      "family": "subjective",
      "chapterId": "ch03",
      "type": "short",
      "typeLabel": "大简答",
      "promptHtml": "【大简答】简述始锻温度和终锻温度的选择原则；若终锻温度选择过高/过低，会有什么影响？（5 分）",
      "options": [],
      "answerHtml": "",
      "explanationHtml": "",
      "solutionBlocks": [
        {
          "label": "始锻原则",
          "html": "始锻温度的确定原则：使坯料不发生过热和过烧现象。"
        },
        {
          "label": "终锻原则",
          "html": "终锻温度的确定原则：在结束锻造前，金属具有足够的塑性，而锻后能获得再结晶组织。"
        },
        {
          "label": "终锻过低",
          "html": "若终锻温度过低，很难保证金属再结晶的完整性，会使锻件留有残余应力，容易形成裂纹。"
        },
        {
          "label": "终锻过高",
          "html": "若终锻温度过高，停锻后金属的晶粒还会重新长大，从而降低锻件的力学性能。"
        }
      ],
      "source": {
        "file": "第三章压力加工简答题.txt",
        "number": 5,
        "originalNumber": 2
      }
    },
    {
      "id": "ch03-short-07",
      "pool": "key",
      "family": "subjective",
      "chapterId": "ch03",
      "type": "short",
      "typeLabel": "大简答",
      "promptHtml": "【大简答】简述模锻的优缺点及适用范围。（7 分）",
      "options": [],
      "answerHtml": "",
      "explanationHtml": "",
      "solutionBlocks": [
        {
          "label": "形状",
          "html": "有模膛引导金属流动，锻件的形状可以比较复杂。"
        },
        {
          "label": "纤维组织",
          "html": "锻件内部的纤维组织比较完整，从而提高了零件的力学性能和使用寿命。"
        },
        {
          "label": "精度与用料",
          "html": "锻件表面粗糙度低，尺寸精度高，节省材料和切削加工工时。"
        },
        {
          "label": "生产效率",
          "html": "生产率较高，操作简单，易于实现机械化。"
        },
        {
          "label": "缺点",
          "html": "模锻是整体成形，而且金属流动时，与模膛之间产生很大的摩擦阻力，因此所需设备吨位大，设备费用高，工艺复杂，制造周期长，造价高。"
        },
        {
          "label": "适用范围",
          "html": "中小型锻件大批量生产。"
        }
      ],
      "source": {
        "file": "第三章压力加工简答题.txt",
        "number": 6,
        "originalNumber": 3
      }
    },
    {
      "id": "ch03-short-08",
      "pool": "key",
      "family": "subjective",
      "chapterId": "ch03",
      "type": "short",
      "typeLabel": "大简答",
      "promptHtml": "【大简答】简述拉深工序的特点；若拉深系数过小，可采用何种工艺？并辅以什么额外处理措施？（5 分）",
      "options": [],
      "answerHtml": "",
      "explanationHtml": "",
      "solutionBlocks": [
        {
          "label": "底部",
          "html": "底部金属一般不变形。"
        },
        {
          "label": "直壁",
          "html": "直壁厚度有所减小。"
        },
        {
          "label": "过渡圆角",
          "html": "过渡圆角被拉薄最为严重，是拉深工序的危险区域。"
        },
        {
          "label": "拉深次数",
          "html": "如果拉深系数过小，可采用多次拉深工艺。"
        },
        {
          "label": "辅助措施",
          "html": "此过程中为了消除加工硬化现象，中间应穿插退火处理，同时辅以润滑剂。"
        }
      ],
      "source": {
        "file": "第三章压力加工简答题.txt",
        "number": 7,
        "originalNumber": 4
      }
    },
    {
      "id": "ch02-short-10",
      "pool": "key",
      "family": "subjective",
      "chapterId": "ch02",
      "type": "short",
      "typeLabel": "小简答",
      "promptHtml": "【小简答】铸件收缩包括哪三个阶段？缩松缩孔，铸件内应力分别是哪个阶段产生的？（5 分）",
      "options": [],
      "answerHtml": "",
      "explanationHtml": "",
      "solutionBlocks": [
        {
          "label": "液态收缩",
          "html": "金属从浇铸温度冷却到开始凝固温度时发生的收缩。"
        },
        {
          "label": "凝固收缩",
          "html": "金属从开始凝固温度冷却到凝固终止温度时发生的收缩。"
        },
        {
          "label": "固态收缩",
          "html": "金属从凝固终止温度冷却到室温时发生的收缩。"
        },
        {
          "label": "缩孔与缩松",
          "html": "缩孔、缩松发生在液态收缩和凝固收缩阶段。"
        },
        {
          "label": "铸件内应力",
          "html": "铸件内应力产生于固态收缩阶段。"
        }
      ],
      "source": {
        "file": "第二章铸造简答题.txt",
        "number": 3,
        "originalNumber": 1
      }
    },
    {
      "type": "judgment",
      "typeLabel": "判断题",
      "family": "objective",
      "promptHtml": "数控装置是数控机床的指挥核心",
      "correct": true,
      "answerHtml": "正确",
      "explanationHtml": "数控装置读入并处理程序，向各执行机构发出控制指令。",
      "solutionBlocks": [],
      "id": "ch07-judgment-01",
      "source": {
        "file": "第七章数控加工是非题合集.txt",
        "number": 1
      },
      "chapterId": "ch07",
      "pool": "key",
      "options": []
    },
    {
      "type": "judgment",
      "typeLabel": "判断题",
      "family": "objective",
      "promptHtml": "数控机床的坐标系采用笛卡尔直角坐标系",
      "correct": true,
      "answerHtml": "正确",
      "explanationHtml": "直线坐标轴 X、Y、Z 按右手直角坐标系确定。",
      "solutionBlocks": [],
      "id": "ch07-judgment-02",
      "source": {
        "file": "第七章数控加工是非题合集.txt",
        "number": 2
      },
      "chapterId": "ch07",
      "pool": "key",
      "options": []
    },
    {
      "type": "judgment",
      "typeLabel": "判断题",
      "family": "objective",
      "promptHtml": "数控机床的Z轴与主轴轴线重合",
      "correct": true,
      "answerHtml": "正确",
      "explanationHtml": "按本题给定答案作答。通常以主轴轴线方向确定 Z 轴，严格来说轴线平行并不要求几何重合。",
      "solutionBlocks": [],
      "id": "ch07-judgment-03",
      "source": {
        "file": "第七章数控加工是非题合集.txt",
        "number": 3
      },
      "chapterId": "ch07",
      "pool": "key",
      "options": []
    },
    {
      "type": "judgment",
      "typeLabel": "判断题",
      "family": "objective",
      "promptHtml": "数控机床的Z轴的正方向规定为远离工件的方向",
      "correct": true,
      "answerHtml": "正确",
      "explanationHtml": "以刀具相对工件运动为准，退离工件的方向为正。",
      "solutionBlocks": [],
      "id": "ch07-judgment-04",
      "source": {
        "file": "第七章数控加工是非题合集.txt",
        "number": 4
      },
      "chapterId": "ch07",
      "pool": "key",
      "options": []
    },
    {
      "type": "judgment",
      "typeLabel": "判断题",
      "family": "objective",
      "promptHtml": "数控机床的Z轴的正方向规定为靠近工件的方向",
      "correct": false,
      "answerHtml": "错误",
      "explanationHtml": "靠近工件是相反方向，注意与上一条规定区分。",
      "solutionBlocks": [],
      "id": "ch07-judgment-05",
      "source": {
        "file": "第七章数控加工是非题合集.txt",
        "number": 5
      },
      "chapterId": "ch07",
      "pool": "key",
      "options": []
    },
    {
      "type": "judgment",
      "typeLabel": "判断题",
      "family": "objective",
      "promptHtml": "机床原点和程序原点是相同的概念",
      "correct": false,
      "answerHtml": "错误",
      "explanationHtml": "前者是机床坐标系而言，后者是工件坐标系而言。",
      "solutionBlocks": [],
      "id": "ch07-judgment-06",
      "source": {
        "file": "第七章数控加工是非题合集.txt",
        "number": 6
      },
      "chapterId": "ch07",
      "pool": "key",
      "options": []
    },
    {
      "type": "judgment",
      "typeLabel": "判断题",
      "family": "objective",
      "promptHtml": "数控程序结束用M02或M30",
      "correct": true,
      "answerHtml": "正确",
      "explanationHtml": "",
      "solutionBlocks": [],
      "id": "ch07-judgment-07",
      "source": {
        "file": "第七章数控加工是非题合集.txt",
        "number": 7
      },
      "chapterId": "ch07",
      "pool": "key",
      "options": []
    },
    {
      "type": "judgment",
      "typeLabel": "判断题",
      "family": "objective",
      "promptHtml": "模态指令又称续效指令",
      "correct": true,
      "answerHtml": "正确",
      "explanationHtml": "模态指令一旦执行就一直有效存在于以后的程序段中，直到程序段中出现另一个同组的指令取代它。例如G01，G02，M03等。",
      "solutionBlocks": [],
      "id": "ch07-judgment-08",
      "source": {
        "file": "第七章数控加工是非题合集.txt",
        "number": 8
      },
      "chapterId": "ch07",
      "pool": "key",
      "options": []
    },
    {
      "type": "judgment",
      "typeLabel": "判断题",
      "family": "objective",
      "promptHtml": "非模态指令又称续效指令",
      "correct": false,
      "answerHtml": "错误",
      "explanationHtml": "非模态指令只在所规定的程序段中有效，程序段结束时被注销。如G04、M02等。",
      "solutionBlocks": [],
      "id": "ch07-judgment-09",
      "source": {
        "file": "第七章数控加工是非题合集.txt",
        "number": 9
      },
      "chapterId": "ch07",
      "pool": "key",
      "options": []
    },
    {
      "type": "judgment",
      "typeLabel": "判断题",
      "family": "objective",
      "promptHtml": "绝对编程使用绝对坐标（以工件坐标系原点为基准）读取",
      "correct": true,
      "answerHtml": "正确",
      "explanationHtml": "绝对坐标描述目标点相对于固定原点的位置。",
      "solutionBlocks": [],
      "id": "ch07-judgment-10",
      "source": {
        "file": "第七章数控加工是非题合集.txt",
        "number": 10
      },
      "chapterId": "ch07",
      "pool": "key",
      "options": []
    },
    {
      "type": "judgment",
      "typeLabel": "判断题",
      "family": "objective",
      "promptHtml": "增量编程以刀具当前点的坐标相对前一点的坐标为基准读取的",
      "correct": true,
      "answerHtml": "正确",
      "explanationHtml": "增量用终点坐标减去起点坐标，方向由差值的正负决定。",
      "solutionBlocks": [],
      "id": "ch07-judgment-11",
      "source": {
        "file": "第七章数控加工是非题合集.txt",
        "number": 11
      },
      "chapterId": "ch07",
      "pool": "key",
      "options": []
    },
    {
      "type": "judgment",
      "typeLabel": "判断题",
      "family": "objective",
      "promptHtml": "数控车床的横向进刀量（X轴移动量）由直径值给出时为直径编程",
      "correct": true,
      "answerHtml": "正确",
      "explanationHtml": "通常使用直径编程。",
      "solutionBlocks": [],
      "id": "ch07-judgment-12",
      "source": {
        "file": "第七章数控加工是非题合集.txt",
        "number": 12
      },
      "chapterId": "ch07",
      "pool": "key",
      "options": []
    },
    {
      "type": "judgment",
      "typeLabel": "判断题",
      "family": "objective",
      "promptHtml": "数控车床的横向进刀量（X轴移动量）由半径值给出时为半径编程",
      "correct": true,
      "answerHtml": "正确",
      "explanationHtml": "X 按半径给出时，数值变化直接对应径向位移。",
      "solutionBlocks": [],
      "id": "ch07-judgment-13",
      "source": {
        "file": "第七章数控加工是非题合集.txt",
        "number": 13
      },
      "chapterId": "ch07",
      "pool": "key",
      "options": []
    },
    {
      "type": "judgment",
      "typeLabel": "判断题",
      "family": "objective",
      "promptHtml": "M03/M04为主轴旋转指令",
      "correct": true,
      "answerHtml": "正确",
      "explanationHtml": "前者为顺时针旋转，后者为逆时针旋转。",
      "solutionBlocks": [],
      "id": "ch07-judgment-14",
      "source": {
        "file": "第七章数控加工是非题合集.txt",
        "number": 14
      },
      "chapterId": "ch07",
      "pool": "key",
      "options": []
    },
    {
      "type": "judgment",
      "typeLabel": "判断题",
      "family": "objective",
      "promptHtml": "G00为快速定位指令",
      "correct": true,
      "answerHtml": "正确",
      "explanationHtml": "快速到达定位点用 G00，切削直线进给用 G01。",
      "solutionBlocks": [],
      "id": "ch07-judgment-15",
      "source": {
        "file": "第七章数控加工是非题合集.txt",
        "number": 15
      },
      "chapterId": "ch07",
      "pool": "key",
      "options": []
    },
    {
      "type": "judgment",
      "typeLabel": "判断题",
      "family": "objective",
      "promptHtml": "G01为直线进给指令",
      "correct": true,
      "answerHtml": "正确",
      "explanationHtml": "G01 按给定进给速度作直线插补。",
      "solutionBlocks": [],
      "id": "ch07-judgment-16",
      "source": {
        "file": "第七章数控加工是非题合集.txt",
        "number": 16
      },
      "chapterId": "ch07",
      "pool": "key",
      "options": []
    },
    {
      "type": "judgment",
      "typeLabel": "判断题",
      "family": "objective",
      "promptHtml": "G02/G03为圆弧进给指令",
      "correct": true,
      "answerHtml": "正确",
      "explanationHtml": "前者为顺时针圆弧插补，后者为逆时针圆弧插补。",
      "solutionBlocks": [],
      "id": "ch07-judgment-17",
      "source": {
        "file": "第七章数控加工是非题合集.txt",
        "number": 17
      },
      "chapterId": "ch07",
      "pool": "key",
      "options": []
    },
    {
      "type": "judgment",
      "typeLabel": "判断题",
      "family": "objective",
      "promptHtml": "数控指令中M为辅助功能指令",
      "correct": true,
      "answerHtml": "正确",
      "explanationHtml": "M 指令控制主轴、冷却等辅助动作。",
      "solutionBlocks": [],
      "id": "ch07-judgment-18",
      "source": {
        "file": "第七章数控加工是非题合集.txt",
        "number": 18
      },
      "chapterId": "ch07",
      "pool": "key",
      "options": []
    },
    {
      "type": "judgment",
      "typeLabel": "判断题",
      "family": "objective",
      "promptHtml": "数控指令中G为准备功能指令",
      "correct": true,
      "answerHtml": "正确",
      "explanationHtml": "G 指令用来规定运动方式或其他准备功能。",
      "solutionBlocks": [],
      "id": "ch07-judgment-19",
      "source": {
        "file": "第七章数控加工是非题合集.txt",
        "number": 19
      },
      "chapterId": "ch07",
      "pool": "key",
      "options": []
    },
    {
      "type": "short",
      "typeLabel": "小简答",
      "family": "subjective",
      "promptHtml": "【小简答】数控技术的定义是什么？（3 分）",
      "answerHtml": "",
      "explanationHtml": "",
      "solutionBlocks": [
        {
          "label": "指令形式",
          "html": "数控技术是指用数字、文字和符号组成的数字指令"
        },
        {
          "label": "控制对象与目的",
          "html": "来实现一台或多台机械设备动作控制的技术。"
        }
      ],
      "id": "ch07-short-01",
      "source": {
        "file": "第七章数控加工是非题合集.txt",
        "number": 1
      },
      "chapterId": "ch07",
      "pool": "key",
      "options": []
    },
    {
      "type": "short",
      "typeLabel": "大简答",
      "family": "subjective",
      "promptHtml": "【大简答】简述数控机床的应用范围和加工特点（6 分）",
      "answerHtml": "",
      "explanationHtml": "",
      "solutionBlocks": [
        {
          "label": "加工范围",
          "html": "数控机床能完成多种复杂型面的加工"
        },
        {
          "label": "精度与质量",
          "html": "数控机床的加工精度高，质量稳定"
        },
        {
          "label": "生产率",
          "html": "生产率高，比普通机床效率提高几倍到几十倍"
        },
        {
          "label": "劳动强度",
          "html": "减轻了操作者的体力劳动强度"
        },
        {
          "label": "适应性",
          "html": "更改程序灵活方便，可以适应当今世界产品市场快速多变的需求"
        },
        {
          "label": "生产管理",
          "html": "有利于实现以计算机为基础的现代化生产管理。"
        }
      ],
      "id": "ch07-short-02",
      "source": {
        "file": "第七章数控加工是非题合集.txt",
        "number": 2
      },
      "chapterId": "ch07",
      "pool": "key",
      "options": []
    },
    {
      "type": "judgment",
      "typeLabel": "判断题",
      "family": "objective",
      "promptHtml": "工件的六个自由度都被限定的定位叫做完全定位。",
      "correct": true,
      "answerHtml": "正确",
      "explanationHtml": "工件有三个移动和三个转动自由度。全部被限定后，工件的位置与姿态均确定。",
      "solutionBlocks": [],
      "id": "ch09-judgment-01",
      "source": {
        "file": "第九章 机械加工工艺过程.txt",
        "number": 1
      },
      "chapterId": "ch09",
      "pool": "key",
      "options": []
    },
    {
      "type": "judgment",
      "typeLabel": "判断题",
      "family": "objective",
      "promptHtml": "不完全定位是错误的定位",
      "correct": false,
      "answerHtml": "错误",
      "explanationHtml": "如果工序不要求限制全部六个自由度，只需限制影响加工要求的自由度。例如车削光轴外圆时，可不指定绕自身轴线的初始角度。",
      "solutionBlocks": [],
      "id": "ch09-judgment-02",
      "source": {
        "file": "第九章 机械加工工艺过程.txt",
        "number": 2
      },
      "chapterId": "ch09",
      "pool": "key",
      "options": []
    },
    {
      "type": "judgment",
      "typeLabel": "判断题",
      "family": "objective",
      "promptHtml": "欠定位是可以允许的",
      "correct": false,
      "answerHtml": "错误",
      "explanationHtml": "欠定位漏掉本工序必须限定的自由度，无法可靠保证加工要求。例如钻孔时若未限定影响孔位的横向移动，孔中心就可能偏移。",
      "solutionBlocks": [],
      "id": "ch09-judgment-03",
      "source": {
        "file": "第九章 机械加工工艺过程.txt",
        "number": 3
      },
      "chapterId": "ch09",
      "pool": "key",
      "options": []
    },
    {
      "type": "short",
      "typeLabel": "大简答",
      "family": "subjective",
      "promptHtml": "【大简答】简述六点定则的内容（5 分）",
      "answerHtml": "",
      "explanationHtml": "",
      "solutionBlocks": [
        {
          "label": "定位方式",
          "html": "在机械加工中，一般用支承点与工件上用作定位的基准点、线、面相接触来限定工件的自由度。"
        },
        {
          "label": "单点约束",
          "html": "一个支承点只能限定一个方向上的自由度。"
        },
        {
          "label": "完全定位",
          "html": "因此要使工件完全定位，就必须用六个支承点来限定工件的六个自由度。"
        },
        {
          "label": "支承点布置",
          "html": "而且这六个支承点必须在三个相垂直的坐标平面内按一定规则排列，这一定位原理称为工件定位的“六点定则”"
        }
      ],
      "id": "ch09-short-01",
      "source": {
        "file": "第九章 机械加工工艺过程.txt",
        "number": 1
      },
      "chapterId": "ch09",
      "pool": "key",
      "options": []
    },
    {
      "type": "short",
      "typeLabel": "大简答",
      "family": "subjective",
      "promptHtml": "【大简答】简述粗基准的定义以及选用原则（6 分）",
      "answerHtml": "",
      "explanationHtml": "",
      "solutionBlocks": [
        {
          "label": "定义",
          "html": "毛坯在开始加工时，表面都未经加工，所以第一道工序只能以毛坯表面定位，这种基准面称为粗基准。"
        },
        {
          "label": "相对位置",
          "html": "选择不加工的表面作为粗基准"
        },
        {
          "label": "余量分配",
          "html": "选择要求加工余量均匀的表面作粗基准"
        },
        {
          "label": "定位与夹紧",
          "html": "选择光洁、平整、面积足够大的表面作为粗基准，使定位准确，夹紧可靠"
        },
        {
          "label": "使用次数",
          "html": "粗基准应尽量避免重复使用。"
        }
      ],
      "id": "ch09-short-02",
      "source": {
        "file": "第九章 机械加工工艺过程.txt",
        "number": 2
      },
      "chapterId": "ch09",
      "pool": "key",
      "options": []
    },
    {
      "type": "short",
      "typeLabel": "大简答",
      "family": "subjective",
      "promptHtml": "【大简答】简述精基准的定义以及选用原则（6 分）",
      "answerHtml": "",
      "explanationHtml": "",
      "solutionBlocks": [
        {
          "label": "定义",
          "html": "在工序中使用已加工过的表面定位，这种基准面称为精基准。"
        },
        {
          "label": "基准重合",
          "html": "基准重合原则：尽可能选择设计基准为定位基准，避免因定位基准与设计基准不重合而产生的定位误差。"
        },
        {
          "label": "基准统一",
          "html": "基准统一原则：尽可能让具有相互位置精度要求的多个表面采用同一定位基准，以保证各表面间的相互位置精度。"
        },
        {
          "label": "互为基准",
          "html": "互为基准原则：当两表面间位置精度要求很高时，可能以两表面互为基准反复加工。"
        },
        {
          "label": "装夹要求",
          "html": "尽可能选择精度较高，安装稳定可靠的表面作精基准，而且所选的精基准应使夹具结构简单、安装和加工方便。"
        }
      ],
      "id": "ch09-short-03",
      "source": {
        "file": "第九章 机械加工工艺过程.txt",
        "number": 3
      },
      "chapterId": "ch09",
      "pool": "key",
      "options": []
    },
    {
      "family": "objective",
      "type": "judgment",
      "typeLabel": "判断题",
      "promptHtml": "有色金属的精加工可以采用磨削加工",
      "correct": false,
      "answerHtml": "错误",
      "solutionBlocks": [],
      "explanationHtml": "普通磨削时，软而塑的有色金属切屑容易堵塞砂轮。",
      "id": "ch06-judgment-01",
      "pool": "key",
      "chapterId": "ch06",
      "options": [],
      "source": {
        "number": 1,
        "file": "第六章常见表面切削加工简答题.txt",
        "originalNumber": 1
      }
    },
    {
      "family": "objective",
      "type": "judgment",
      "typeLabel": "判断题",
      "promptHtml": "有色金属的精加工可以采用精车",
      "correct": true,
      "answerHtml": "正确",
      "solutionBlocks": [],
      "explanationHtml": "精车可用于常见有色金属的精加工。",
      "id": "ch06-judgment-02",
      "pool": "key",
      "chapterId": "ch06",
      "options": [],
      "source": {
        "number": 2,
        "file": "第六章常见表面切削加工简答题.txt",
        "originalNumber": 2
      }
    },
    {
      "family": "objective",
      "type": "judgment",
      "typeLabel": "判断题",
      "promptHtml": "磨削过程不需要浇注切削液",
      "correct": false,
      "answerHtml": "错误",
      "solutionBlocks": [],
      "explanationHtml": "常规磨削发热集中，切削液有助于冷却和冲走磨屑。",
      "id": "ch06-judgment-03",
      "pool": "key",
      "chapterId": "ch06",
      "options": [],
      "source": {
        "number": 3,
        "file": "第六章常见表面切削加工简答题.txt",
        "originalNumber": 3
      }
    },
    {
      "family": "objective",
      "type": "judgment",
      "typeLabel": "判断题",
      "promptHtml": "研磨中研具材料的硬度一般高于工件材料硬度",
      "correct": false,
      "answerHtml": "错误",
      "solutionBlocks": [],
      "explanationHtml": "研具材料的硬度一般低于工件材料的硬度，使磨粒容易嵌入研具表面。",
      "id": "ch06-judgment-04",
      "pool": "key",
      "chapterId": "ch06",
      "options": [],
      "source": {
        "number": 4,
        "file": "第六章常见表面切削加工简答题.txt",
        "originalNumber": 4
      }
    },
    {
      "family": "objective",
      "type": "judgment",
      "typeLabel": "判断题",
      "promptHtml": "牛头刨床和龙门刨床上的主运动相同",
      "correct": false,
      "answerHtml": "错误",
      "solutionBlocks": [],
      "explanationHtml": "中小零件加工多在牛头刨床上进行，刀具的往复直线运动是主运动。大型零件的刨削一般再龙门刨床上进行，工件随工作台一起作往复直线运动是主运动。",
      "id": "ch06-judgment-05",
      "pool": "key",
      "chapterId": "ch06",
      "options": [],
      "source": {
        "number": 5,
        "file": "第六章常见表面切削加工简答题.txt",
        "originalNumber": 5
      }
    },
    {
      "family": "objective",
      "type": "judgment",
      "typeLabel": "判断题",
      "promptHtml": "铸铁加工时一般不用切削液",
      "correct": true,
      "answerHtml": "正确",
      "solutionBlocks": [],
      "explanationHtml": "铸铁本身含有大量石墨，能起润滑作用。",
      "id": "ch06-judgment-06",
      "pool": "key",
      "chapterId": "ch06",
      "options": [],
      "source": {
        "number": 6,
        "file": "第六章常见表面切削加工简答题.txt",
        "originalNumber": 6
      }
    },
    {
      "family": "objective",
      "type": "judgment",
      "typeLabel": "判断题",
      "promptHtml": "硬质合金刀具一般不用切削液",
      "correct": true,
      "answerHtml": "正确",
      "solutionBlocks": [],
      "explanationHtml": "硬质合金刀具耐热性和耐磨性较好。",
      "id": "ch06-judgment-07",
      "pool": "key",
      "chapterId": "ch06",
      "options": [],
      "source": {
        "number": 7,
        "file": "第六章常见表面切削加工简答题.txt",
        "originalNumber": 7
      }
    },
    {
      "family": "objective",
      "type": "judgment",
      "typeLabel": "判断题",
      "promptHtml": "铣削要素也和切削要素一样有三个",
      "correct": false,
      "answerHtml": "错误",
      "solutionBlocks": [],
      "explanationHtml": "铣削要素多一个铣削宽度。",
      "id": "ch06-judgment-08",
      "pool": "key",
      "chapterId": "ch06",
      "options": [],
      "source": {
        "number": 8,
        "file": "第六章常见表面切削加工简答题.txt",
        "originalNumber": 8
      }
    },
    {
      "family": "objective",
      "type": "judgment",
      "typeLabel": "判断题",
      "promptHtml": "平面磨削一般利用电磁吸盘安装工件",
      "correct": true,
      "answerHtml": "正确",
      "solutionBlocks": [],
      "explanationHtml": "很好地保证定位基面与加工表面之间的平行度要求。",
      "id": "ch06-judgment-09",
      "pool": "key",
      "chapterId": "ch06",
      "options": [],
      "source": {
        "number": 9,
        "file": "第六章常见表面切削加工简答题.txt",
        "originalNumber": 9
      }
    },
    {
      "family": "objective",
      "type": "judgment",
      "typeLabel": "判断题",
      "promptHtml": "滚压螺纹是一种无屑加工螺纹的方法。",
      "correct": true,
      "answerHtml": "正确",
      "solutionBlocks": [],
      "explanationHtml": "利用材料塑性变形形成螺纹，无需切去金属。",
      "id": "ch06-judgment-10",
      "pool": "key",
      "chapterId": "ch06",
      "options": [],
      "source": {
        "number": 10,
        "file": "第六章常见表面切削加工简答题.txt",
        "originalNumber": 10
      }
    },
    {
      "family": "objective",
      "type": "judgment",
      "typeLabel": "判断题",
      "promptHtml": "光整加工的主要目的是改善精度",
      "correct": false,
      "answerHtml": "错误",
      "solutionBlocks": [],
      "explanationHtml": "光整加工主要目的是获得很小的表面粗糙度，其中有些方法也能在一定程度上提高零件的精度。",
      "id": "ch06-judgment-11",
      "pool": "key",
      "chapterId": "ch06",
      "options": [],
      "source": {
        "number": 11,
        "file": "第六章常见表面切削加工简答题.txt",
        "originalNumber": 11
      }
    },
    {
      "family": "objective",
      "type": "judgment",
      "typeLabel": "判断题",
      "promptHtml": "扩孔钻相比麻花钻没有横刃",
      "correct": true,
      "answerHtml": "正确",
      "solutionBlocks": [],
      "explanationHtml": "扩孔钻沿已有孔加工，无需横刃钻入实心材料。",
      "id": "ch06-judgment-12",
      "pool": "key",
      "chapterId": "ch06",
      "options": [],
      "source": {
        "number": 12,
        "file": "第六章常见表面切削加工简答题.txt",
        "originalNumber": 12
      }
    },
    {
      "family": "objective",
      "type": "judgment",
      "typeLabel": "判断题",
      "promptHtml": "拉孔只有主运动，没有进给运动",
      "correct": true,
      "answerHtml": "正确",
      "solutionBlocks": [],
      "explanationHtml": "拉刀的直线运动为主运动，无进给运动。",
      "id": "ch06-judgment-13",
      "pool": "key",
      "chapterId": "ch06",
      "options": [],
      "source": {
        "number": 13,
        "file": "第六章常见表面切削加工简答题.txt",
        "originalNumber": 13
      }
    },
    {
      "family": "objective",
      "type": "judgment",
      "typeLabel": "判断题",
      "promptHtml": "镗削是加工内成形面、孔内环槽、大型零件上较大的孔的唯一加工方法",
      "correct": true,
      "answerHtml": "正确",
      "solutionBlocks": [],
      "explanationHtml": "按题源判正确。“唯一”是本题的限定表述，不宜推广到所有设备和工况。可加工钢，铸铁和有色金属零件，但不能加工淬硬工件。",
      "id": "ch06-judgment-14",
      "pool": "key",
      "chapterId": "ch06",
      "options": [],
      "source": {
        "number": 14,
        "file": "第六章常见表面切削加工简答题.txt",
        "originalNumber": 14
      }
    },
    {
      "type": "short",
      "typeLabel": "小简答",
      "family": "subjective",
      "promptHtml": "【小简答】磨削外圆面为什么精度高？（3 分）",
      "solutionBlocks": [
        {
          "number": 1,
          "html": "磨床价格昂贵，比其他机床精度高，刚性好；"
        },
        {
          "number": 2,
          "html": "有微进给机构"
        }
      ],
      "id": "ch06-short-01",
      "pool": "key",
      "chapterId": "ch06",
      "options": [],
      "source": {
        "number": 1,
        "file": "第六章常见表面切削加工简答题.txt",
        "originalNumber": 1
      },
      "answerHtml": "",
      "explanationHtml": ""
    },
    {
      "type": "short",
      "typeLabel": "小简答",
      "family": "subjective",
      "promptHtml": "【小简答】磨削外圆面为什么表面粗糙度小？（4 分）",
      "solutionBlocks": [
        {
          "number": 1,
          "html": "磨削速度高，同时进行切削的切削刃多，每个磨刃从工件上切下极小量的金属，工件表面残留面积高度很小，有利于形成光洁表面。"
        },
        {
          "number": 2,
          "html": "磨粒上的切削刃刃口半径极小，磨粒上较锋利的切削刃能加工一层很薄的金属，切削厚度可以小到数微米，这是精密加工必须具备的条件。"
        }
      ],
      "id": "ch06-short-02",
      "pool": "key",
      "chapterId": "ch06",
      "options": [],
      "source": {
        "number": 2,
        "file": "第六章常见表面切削加工简答题.txt",
        "originalNumber": 2
      },
      "answerHtml": "",
      "explanationHtml": ""
    },
    {
      "type": "short",
      "typeLabel": "小简答",
      "family": "subjective",
      "promptHtml": "【小简答】为什么外圆磨削不宜加工塑性较大和硬度较低的有色金属？（2 分）",
      "solutionBlocks": [
        {
          "number": 1,
          "html": "磨料本身硬度高"
        },
        {
          "number": 2,
          "html": "有色金属切屑容易嵌塞砂轮，一般不宜磨削。"
        }
      ],
      "id": "ch06-short-03",
      "pool": "key",
      "chapterId": "ch06",
      "options": [],
      "source": {
        "number": 3,
        "file": "第六章常见表面切削加工简答题.txt",
        "originalNumber": 3
      },
      "answerHtml": "",
      "explanationHtml": ""
    },
    {
      "type": "short",
      "typeLabel": "小简答",
      "family": "subjective",
      "promptHtml": "【小简答】成型面的加工一般有哪几种方式？（4 分）",
      "solutionBlocks": [
        {
          "number": 1,
          "html": "用成形刀具加工成形面。用切削刃形状与工件上成形表面的截面廓形相符合的成形刀具直接加工出成形面。"
        },
        {
          "number": 2,
          "html": "用运动轨迹法加工成形面。用简单刀具，通过刀具与工件之间作特定的相对运动加工出成形面。"
        }
      ],
      "id": "ch06-short-04",
      "pool": "key",
      "chapterId": "ch06",
      "options": [],
      "source": {
        "number": 4,
        "file": "第六章常见表面切削加工简答题.txt",
        "originalNumber": 4
      },
      "answerHtml": "",
      "explanationHtml": ""
    },
    {
      "type": "short",
      "typeLabel": "小简答",
      "family": "subjective",
      "promptHtml": "【小简答】简述端铣法和周铣法的定义（2 分）",
      "solutionBlocks": [
        {
          "number": 1,
          "html": "用圆柱铣刀的圆周刀齿加工平面称为周铣法。"
        },
        {
          "number": 2,
          "html": "用端铣刀的端面刀齿加工平面称为端铣法。"
        }
      ],
      "id": "ch06-short-05",
      "pool": "key",
      "chapterId": "ch06",
      "options": [],
      "source": {
        "number": 5,
        "file": "第六章常见表面切削加工简答题.txt",
        "originalNumber": 5
      },
      "answerHtml": "",
      "explanationHtml": ""
    },
    {
      "type": "short",
      "typeLabel": "小简答",
      "family": "subjective",
      "promptHtml": "【小简答】为什么钻孔精度低？（3 分）",
      "solutionBlocks": [
        {
          "number": 1,
          "html": "钻削时钻头刚性很差"
        },
        {
          "number": 2,
          "html": "钻头切削部分有横刃，给麻花钻切削力更大，容易产生孔径扩大，轴线歪斜等加工误差。"
        }
      ],
      "id": "ch06-short-06",
      "pool": "key",
      "chapterId": "ch06",
      "options": [],
      "source": {
        "number": 6,
        "file": "第六章常见表面切削加工简答题.txt",
        "originalNumber": 6
      },
      "answerHtml": "",
      "explanationHtml": ""
    },
    {
      "type": "short",
      "typeLabel": "小简答",
      "family": "subjective",
      "promptHtml": "【小简答】为什么钻孔表面粗糙度大？（3 分）",
      "solutionBlocks": [
        {
          "number": 1,
          "html": "切削热难以散去"
        },
        {
          "number": 2,
          "html": "切屑排屑困难。"
        }
      ],
      "id": "ch06-short-07",
      "pool": "key",
      "chapterId": "ch06",
      "options": [],
      "source": {
        "number": 7,
        "file": "第六章常见表面切削加工简答题.txt",
        "originalNumber": 7
      },
      "answerHtml": "",
      "explanationHtml": ""
    },
    {
      "type": "short",
      "typeLabel": "大简答",
      "family": "subjective",
      "promptHtml": "【大简答】简述车削外圆面的特点和适用范围（6 分）",
      "solutionBlocks": [
        {
          "number": 1,
          "html": "刀具简单，制造、刃磨、安装方便。"
        },
        {
          "number": 2,
          "html": "切削过程平稳，切削力波动小，有利于采用高的切削速度，提高生产率。"
        },
        {
          "number": 3,
          "html": "机床通用性好，可以在一次装夹中加工出外圆、端面、内孔、螺纹和倒角等，各表面之间的相互位置精度易于保证。"
        },
        {
          "number": 4,
          "html": "适宜于有色金属的精加工。"
        },
        {
          "number": 5,
          "html": "适用范围：粗加工和半精加工各种外圆面的方法，但是不宜加工淬硬工件。"
        }
      ],
      "id": "ch06-short-08",
      "pool": "key",
      "chapterId": "ch06",
      "options": [],
      "source": {
        "number": 8,
        "file": "第六章常见表面切削加工简答题.txt",
        "originalNumber": 1
      },
      "answerHtml": "",
      "explanationHtml": ""
    },
    {
      "type": "short",
      "typeLabel": "大简答",
      "family": "subjective",
      "promptHtml": "【大简答】简述磨削外圆面的特点和适用范围（6 分）",
      "solutionBlocks": [
        {
          "number": 1,
          "html": "精度高，表面粗糙度小。"
        },
        {
          "number": 2,
          "html": "可加工淬硬后的材料和硬质合金材料，但不宜加工塑性较大和硬度较低的铜、铝等有色金属。"
        },
        {
          "number": 3,
          "html": "磨削径向分力大，易引起工件变形"
        },
        {
          "number": 4,
          "html": "磨削温度高，容易使工件表面产生烧伤，磨削钢件过程中，需连续浇注大量的切削液。"
        },
        {
          "number": 5,
          "html": "适用范围：适用于加工淬硬的工件和硬质合金材料，不适合加工有色金属。"
        }
      ],
      "id": "ch06-short-09",
      "pool": "key",
      "chapterId": "ch06",
      "options": [],
      "source": {
        "number": 9,
        "file": "第六章常见表面切削加工简答题.txt",
        "originalNumber": 2
      },
      "answerHtml": "",
      "explanationHtml": ""
    },
    {
      "type": "short",
      "typeLabel": "大简答",
      "family": "subjective",
      "promptHtml": "【大简答】简述刨削平面的特点以及适用范围。（5 分）",
      "solutionBlocks": [
        {
          "number": 1,
          "html": "通用性好：机床和刀具结构简单，可以加工多种零件上的平面和各种截形的直线槽。"
        },
        {
          "number": 2,
          "html": "生产率低：刨削的主运动为往复直线运动，冲击现象严重，限制了刨削速度的提高，加工不连续，回程时刨刀不切削，造成刨削生产率难以提高。"
        },
        {
          "number": 3,
          "html": "刨削多用于粗加工和半精加工，也可宽刃精刨。"
        },
        {
          "number": 4,
          "html": "适用范围：刨削狭长平面。（此时生产率高）"
        }
      ],
      "id": "ch06-short-10",
      "pool": "key",
      "chapterId": "ch06",
      "options": [],
      "source": {
        "number": 10,
        "file": "第六章常见表面切削加工简答题.txt",
        "originalNumber": 3
      },
      "answerHtml": "",
      "explanationHtml": ""
    },
    {
      "type": "short",
      "typeLabel": "大简答",
      "family": "subjective",
      "promptHtml": "【大简答】与刨削相比，铣削平面的特点是什么？（6 分）",
      "solutionBlocks": [
        {
          "number": 1,
          "html": "铣削生产率一般较高，但加工狭长平面时，刨削生产率比铣削高."
        },
        {
          "number": 2,
          "html": "铣削方式很多，铣刀形式多种多样，加工范围较大。"
        },
        {
          "number": 3,
          "html": "铣削加工精度和刨削基本相同。"
        },
        {
          "number": 4,
          "html": "铣床结构复杂，铣刀的制造和刃磨也比刨刀复杂，铣床设备和刀具费用比刨削高。"
        },
        {
          "number": 5,
          "html": "铣削加工适合于一定批量的生产，刨削加工适用于单件小批量的生产。"
        }
      ],
      "id": "ch06-short-11",
      "pool": "key",
      "chapterId": "ch06",
      "options": [],
      "source": {
        "number": 11,
        "file": "第六章常见表面切削加工简答题.txt",
        "originalNumber": 4
      },
      "answerHtml": "",
      "explanationHtml": ""
    },
    {
      "type": "short",
      "typeLabel": "大简答",
      "family": "subjective",
      "promptHtml": "【大简答】简述平面磨削的特点。（5 分）",
      "solutionBlocks": [
        {
          "number": 1,
          "html": "平面磨削能很好地保证定位基面与加工表面之间的平行度要求。"
        },
        {
          "number": 2,
          "html": "平面磨床结构相对比较简单，机床-砂轮-工件系统刚性好。"
        },
        {
          "number": 3,
          "html": "小型零件可以进行多件磨削。"
        },
        {
          "number": 4,
          "html": "平面磨削比外圆和内孔磨削质量好，生产率高。"
        }
      ],
      "id": "ch06-short-12",
      "pool": "key",
      "chapterId": "ch06",
      "options": [],
      "source": {
        "number": 12,
        "file": "第六章常见表面切削加工简答题.txt",
        "originalNumber": 5
      },
      "answerHtml": "",
      "explanationHtml": ""
    },
    {
      "type": "short",
      "typeLabel": "大简答",
      "family": "subjective",
      "promptHtml": "【大简答】简述车螺纹工艺特点，铣螺纹较其优点是什么？（5 分）",
      "solutionBlocks": [
        {
          "number": 1,
          "html": "车螺纹是最常用的螺纹加工方法，使用通用车床，刀具简单通用，适应性广；"
        },
        {
          "number": 2,
          "html": "车螺纹的生产率较低，对工人的技术水平要求较高，主要用于单件小批生产。"
        },
        {
          "number": 3,
          "html": "在成批生产中，为了提高生产率，常采用螺纹梳刀进行车削螺纹。"
        },
        {
          "number": 4,
          "html": "铣螺纹的优点：铣螺纹的生产率较车螺纹高。（但一般只做粗加工）"
        }
      ],
      "id": "ch06-short-13",
      "pool": "key",
      "chapterId": "ch06",
      "options": [],
      "source": {
        "number": 13,
        "file": "第六章常见表面切削加工简答题.txt",
        "originalNumber": 6
      },
      "answerHtml": "",
      "explanationHtml": ""
    },
    {
      "type": "short",
      "typeLabel": "大简答",
      "family": "subjective",
      "promptHtml": "【大简答】简述滚压螺纹的工艺特点。（5 分）",
      "solutionBlocks": [
        {
          "number": 1,
          "html": "生产率高，每分钟可加工数十件。"
        },
        {
          "number": 2,
          "html": "机床简单，但搓丝板和滚丝轮制造较复杂"
        },
        {
          "number": 3,
          "html": "节省材料，因为螺纹是挤压成形，没有切屑。"
        },
        {
          "number": 4,
          "html": "螺纹强度高，金属纤维是连续的，且有塑性变形强化。"
        }
      ],
      "id": "ch06-short-14",
      "pool": "key",
      "chapterId": "ch06",
      "options": [],
      "source": {
        "number": 14,
        "file": "第六章常见表面切削加工简答题.txt",
        "originalNumber": 7
      },
      "answerHtml": "",
      "explanationHtml": ""
    },
    {
      "type": "short",
      "typeLabel": "大简答",
      "family": "subjective",
      "promptHtml": "【大简答】简述铣齿的加工原理，特点和适用范围。（8 分）",
      "solutionBlocks": [
        {
          "number": 1,
          "html": "加工原理：用与齿槽形状相符的成型铣刀每切出一个齿槽后将工件旋转一定角度，再铣下一个齿槽，直到铣出所有齿槽。属于成形法。"
        },
        {
          "number": 2,
          "html": "铣齿精度较低，加工同组内其他齿数的齿轮时，只能获得近似齿形，分度误差会对齿形精度产生影响；"
        },
        {
          "number": 3,
          "html": "铣齿生产率低，每铣一个齿槽，都需要分度，加工不连续，辅助时间长，使生产率难以提高；"
        },
        {
          "number": 4,
          "html": "设备简单、刀具成本低，适应性较广泛。"
        },
        {
          "number": 5,
          "html": "适用范围：适用于单件、小批量生产和修配齿轮。"
        }
      ],
      "id": "ch06-short-15",
      "pool": "key",
      "chapterId": "ch06",
      "options": [],
      "source": {
        "number": 15,
        "file": "第六章常见表面切削加工简答题.txt",
        "originalNumber": 8
      },
      "answerHtml": "",
      "explanationHtml": ""
    },
    {
      "type": "short",
      "typeLabel": "大简答",
      "family": "subjective",
      "promptHtml": "【大简答】简述插齿的加工原理，特点和适用范围。（8 分）",
      "solutionBlocks": [
        {
          "number": 1,
          "html": "加工原理：插齿利用一对齿轮啮合的原理，将其中一个齿轮制成插刀进行加工，属于展成法。"
        },
        {
          "number": 2,
          "html": "齿形精度、分度精度高，插齿不存在铣齿时的齿形原理误差；"
        },
        {
          "number": 3,
          "html": "生产率高，插齿时的分度运动是在切削过程中连续进行的。"
        },
        {
          "number": 4,
          "html": "设备和刀具复杂，费用较高；"
        },
        {
          "number": 5,
          "html": "适用范围：插齿适用于批量加工各种直齿圆柱齿轮，也能加工内齿轮和斜齿圆柱齿轮。"
        }
      ],
      "id": "ch06-short-16",
      "pool": "key",
      "chapterId": "ch06",
      "options": [],
      "source": {
        "number": 16,
        "file": "第六章常见表面切削加工简答题.txt",
        "originalNumber": 9
      },
      "answerHtml": "",
      "explanationHtml": ""
    },
    {
      "type": "short",
      "typeLabel": "大简答",
      "family": "subjective",
      "promptHtml": "【大简答】简述滚齿的加工原理，特点（与插齿相比）和适用范围。（8 分）",
      "solutionBlocks": [
        {
          "number": 1,
          "html": "加工原理：滚齿是用齿轮滚刀在滚齿机上加工齿轮的方法，实质上是按一对螺旋齿轮相啮合的原理进行加工的，也属于展成法。"
        },
        {
          "number": 2,
          "html": "滚齿运动较插齿少，运动精度比插齿高，但插齿刀具的齿形精度比滚齿较高，综合起来，滚齿与插齿精度相近。"
        },
        {
          "number": 3,
          "html": "插齿时刀具作往复运动，滚齿时滚刀为连续的旋转运动，滚齿生产率一般较插齿高。"
        },
        {
          "number": 4,
          "html": "适用范围：滚齿不仅可以加工直齿和斜齿圆柱齿轮，而且可以加工蜗轮。"
        }
      ],
      "id": "ch06-short-17",
      "pool": "key",
      "chapterId": "ch06",
      "options": [],
      "source": {
        "number": 17,
        "file": "第六章常见表面切削加工简答题.txt",
        "originalNumber": 10
      },
      "answerHtml": "",
      "explanationHtml": ""
    },
    {
      "type": "short",
      "typeLabel": "大简答",
      "family": "subjective",
      "promptHtml": "【大简答】简述抛光的工艺特点及应用。（6 分）",
      "solutionBlocks": [
        {
          "number": 1,
          "html": "抛光一般不用特殊设备和工具，方法简单，生产率高，成本低，但劳动条件差；"
        },
        {
          "number": 2,
          "html": "抛光适应面广，能对平面、外圆、孔及各种成形曲面进行光整加工。"
        },
        {
          "number": 3,
          "html": "抛光不能提高工件的精度，主要用于减小表面粗糙度，还可提高工件表面的抗腐蚀性和抗疲劳性。"
        },
        {
          "number": 4,
          "html": "抛光是电镀前的预加工重要方法，也是工具、量具、仪表等产品表面的主要修饰加工方法。"
        }
      ],
      "id": "ch06-short-18",
      "pool": "key",
      "chapterId": "ch06",
      "options": [],
      "source": {
        "number": 18,
        "file": "第六章常见表面切削加工简答题.txt",
        "originalNumber": 11
      },
      "answerHtml": "",
      "explanationHtml": ""
    },
    {
      "type": "short",
      "typeLabel": "大简答",
      "family": "subjective",
      "promptHtml": "【大简答】简述珩磨的工艺特点及应用。（6 分）",
      "solutionBlocks": [
        {
          "number": 1,
          "html": "主要用于圆孔的精密加工，尤其适宜深孔的精密加工。"
        },
        {
          "number": 2,
          "html": "珩磨生产率高，适合各种批量生产。"
        },
        {
          "number": 3,
          "html": "珩磨精度高，同时可提高孔的形状精度，但不能提高孔的位置精度。"
        },
        {
          "number": 4,
          "html": "珩磨表面粗糙度小，耐磨损；"
        },
        {
          "number": 5,
          "html": "适宜加工钢、铸铁、青铜及淬火钢等材料，不适合塑性大的材料。"
        },
        {
          "number": 6,
          "html": "珩磨时要使用充足的切削液。"
        }
      ],
      "id": "ch06-short-19",
      "pool": "key",
      "chapterId": "ch06",
      "options": [],
      "source": {
        "number": 19,
        "file": "第六章常见表面切削加工简答题.txt",
        "originalNumber": 12
      },
      "answerHtml": "",
      "explanationHtml": ""
    },
    {
      "type": "short",
      "typeLabel": "大简答",
      "family": "subjective",
      "promptHtml": "【大简答】简述研磨的工艺特点及应用。（6 分）",
      "solutionBlocks": [
        {
          "number": 1,
          "html": "生产率低。"
        },
        {
          "number": 2,
          "html": "加工灵活方便，一般不需要复杂设备。"
        },
        {
          "number": 3,
          "html": "工件可以获得很高的精度和很低的表面粗糙度。"
        },
        {
          "number": 4,
          "html": "不仅可用于加工金属材料，而且广泛用于加工非金属材料。"
        },
        {
          "number": 5,
          "html": "可用于齿轮齿面，平面，圆柱面，螺纹表面等多种工件表面的精密加工。"
        },
        {
          "number": 6,
          "html": "手动研磨要求操作人员具有较高的操作技术水平。"
        }
      ],
      "id": "ch06-short-20",
      "pool": "key",
      "chapterId": "ch06",
      "options": [],
      "source": {
        "number": 20,
        "file": "第六章常见表面切削加工简答题.txt",
        "originalNumber": 13
      },
      "answerHtml": "",
      "explanationHtml": ""
    },
    {
      "type": "short",
      "typeLabel": "大简答",
      "family": "subjective",
      "promptHtml": "【大简答】简述钻孔的工艺特点。（4 分）",
      "solutionBlocks": [
        {
          "number": 1,
          "html": "钻孔精度低，表面粗糙度大，容易产生孔径扩大，轴线歪斜等加工误差。"
        },
        {
          "number": 2,
          "html": "钻孔生产率低，钻孔时摩擦严重，切削热多，又不易传出，造成切削温度高，刀具容易磨损，限制了切削速度和进给量的提高。"
        }
      ],
      "id": "ch06-short-21",
      "pool": "key",
      "chapterId": "ch06",
      "options": [],
      "source": {
        "number": 21,
        "file": "第六章常见表面切削加工简答题.txt",
        "originalNumber": 14
      },
      "answerHtml": "",
      "explanationHtml": ""
    },
    {
      "type": "short",
      "typeLabel": "大简答",
      "family": "subjective",
      "promptHtml": "【大简答】简述扩孔的工艺特点。（5 分）",
      "solutionBlocks": [
        {
          "number": 1,
          "html": "扩孔钻无横刃，避免了由横刃引起的一些不良影响，切削条件比麻花钻好。"
        },
        {
          "number": 2,
          "html": "扩孔时切削宽度较小，扩孔钻上的容屑槽可作得较浅较窄，故钻心粗大，刀具钢性较好。"
        },
        {
          "number": 3,
          "html": "扩孔钻由于容屑槽较小，可作出较多刀齿，一般有3-4个，这样使得加工时导向性好，切削平稳。"
        }
      ],
      "id": "ch06-short-22",
      "pool": "key",
      "chapterId": "ch06",
      "options": [],
      "source": {
        "number": 22,
        "file": "第六章常见表面切削加工简答题.txt",
        "originalNumber": 15
      },
      "answerHtml": "",
      "explanationHtml": ""
    },
    {
      "type": "short",
      "typeLabel": "大简答",
      "family": "subjective",
      "promptHtml": "【大简答】简述铰孔的工艺特点。（5 分）",
      "solutionBlocks": [
        {
          "number": 1,
          "html": "加工余量小，切削速度较快，铰孔质量比较高。"
        },
        {
          "number": 2,
          "html": "铰刀具有修光部分，进一步提高了加工质量。"
        },
        {
          "number": 3,
          "html": "铰刀为多刃刀具，一般有8-12个刀齿，生产率较高。"
        },
        {
          "number": 4,
          "html": "铰孔尺寸精度主要由铰刀本身制造精度保证。"
        },
        {
          "number": 5,
          "html": "铰刀适应性较差，无法加工淬硬工件孔。"
        }
      ],
      "id": "ch06-short-23",
      "pool": "key",
      "chapterId": "ch06",
      "options": [],
      "source": {
        "number": 23,
        "file": "第六章常见表面切削加工简答题.txt",
        "originalNumber": 16
      },
      "answerHtml": "",
      "explanationHtml": ""
    },
    {
      "type": "short",
      "typeLabel": "大简答",
      "family": "subjective",
      "promptHtml": "【大简答】简述拉孔的工艺特点。（5 分）",
      "solutionBlocks": [
        {
          "number": 1,
          "html": "拉削加工生产率高，一次行程即可完成粗、精加工。"
        },
        {
          "number": 2,
          "html": "拉削加工精度高，表面粗糙度小，拉刀是定尺寸刀具，加工质量稳定可靠。"
        },
        {
          "number": 3,
          "html": "拉削加工孔时，拉到为浮动装夹，因此不能纠正孔的位置误差。"
        },
        {
          "number": 4,
          "html": "拉床简单，但拉刀的制造以及刃磨复杂，成本高，且是专用刀具，一般只用于大批量生产。"
        }
      ],
      "id": "ch06-short-24",
      "pool": "key",
      "chapterId": "ch06",
      "options": [],
      "source": {
        "number": 24,
        "file": "第六章常见表面切削加工简答题.txt",
        "originalNumber": 17
      },
      "answerHtml": "",
      "explanationHtml": ""
    },
    {
      "type": "short",
      "typeLabel": "大简答",
      "family": "subjective",
      "promptHtml": "【大简答】简述磨孔的工艺特点。（5 分）",
      "solutionBlocks": [
        {
          "number": 1,
          "html": "与磨削外圆相比，磨削内孔表面粗糙度大，生产率低。"
        },
        {
          "number": 2,
          "html": "磨孔不仅能保证孔本身的尺寸精度和表面质量，还可提高孔的位置精度和轴线的直线度。"
        },
        {
          "number": 3,
          "html": "用同一个砂轮，可以磨削不同直径的孔，灵活性较大。"
        },
        {
          "number": 4,
          "html": "不能磨削韧性较好，硬度较低的有色金属。"
        }
      ],
      "id": "ch06-short-25",
      "pool": "key",
      "chapterId": "ch06",
      "options": [],
      "source": {
        "number": 25,
        "file": "第六章常见表面切削加工简答题.txt",
        "originalNumber": 18
      },
      "answerHtml": "",
      "explanationHtml": ""
    },
    {
      "family": "objective",
      "type": "judgment",
      "typeLabel": "判断题",
      "promptHtml": "激光加工不能加工真空中的工件。",
      "correct": false,
      "answerHtml": "错误",
      "solutionBlocks": [],
      "explanationHtml": "激光可以在真空中传播，聚焦后能将能量传递给工件，因此可在真空中加工。",
      "id": "ch08-judgment-01",
      "pool": "key",
      "chapterId": "ch08",
      "options": [],
      "source": {
        "number": 1,
        "file": "特种加工补充判断题",
        "originalNumber": 1
      }
    },
    {
      "type": "single",
      "typeLabel": "单项选择题",
      "options": [
        {
          "label": "A",
          "html": "布氏硬度"
        },
        {
          "label": "B",
          "html": "洛氏硬度"
        },
        {
          "label": "C",
          "html": "维氏硬度"
        }
      ],
      "id": "ch01-single-01",
      "chapterId": "ch01",
      "pool": "key",
      "family": "objective",
      "source": {
        "file": "第一章工程材料.txt",
        "number": 1
      },
      "answerHtml": "B",
      "explanationHtml": "按题源选洛氏硬度。洛氏法通过压痕深度差读数，测量快捷。",
      "solutionBlocks": [],
      "promptHtml": "最常用的硬度测定方法是",
      "correct": [
        "B"
      ]
    },
    {
      "type": "single",
      "typeLabel": "单项选择题",
      "options": [
        {
          "label": "A",
          "html": "体心立方晶格"
        },
        {
          "label": "B",
          "html": "面心立方晶格"
        },
        {
          "label": "C",
          "html": "密排六方晶格"
        }
      ],
      "id": "ch01-single-02",
      "chapterId": "ch01",
      "pool": "key",
      "family": "objective",
      "source": {
        "file": "第一章工程材料.txt",
        "number": 2
      },
      "answerHtml": "A",
      "explanationHtml": "α-铁为体心立方晶格，碳溶入其中形成铁素体。",
      "solutionBlocks": [],
      "promptHtml": "α-铁的晶格类型为：",
      "correct": [
        "A"
      ]
    },
    {
      "type": "single",
      "typeLabel": "单项选择题",
      "options": [
        {
          "label": "A",
          "html": "体心立方晶格"
        },
        {
          "label": "B",
          "html": "面心立方晶格"
        },
        {
          "label": "C",
          "html": "密排六方晶格"
        }
      ],
      "id": "ch01-single-03",
      "chapterId": "ch01",
      "pool": "key",
      "family": "objective",
      "source": {
        "file": "第一章工程材料.txt",
        "number": 3
      },
      "answerHtml": "B",
      "explanationHtml": "γ-铁为面心立方晶格，碳溶入其中形成奥氏体。",
      "solutionBlocks": [],
      "promptHtml": "γ-铁的晶格类型为：",
      "correct": [
        "B"
      ]
    },
    {
      "type": "single",
      "typeLabel": "单项选择题",
      "options": [
        {
          "label": "A",
          "html": "Si"
        },
        {
          "label": "B",
          "html": "Mn"
        },
        {
          "label": "C",
          "html": "S"
        },
        {
          "label": "D",
          "html": "P"
        }
      ],
      "id": "ch01-single-04",
      "chapterId": "ch01",
      "pool": "key",
      "family": "objective",
      "source": {
        "file": "第一章工程材料.txt",
        "number": 4
      },
      "answerHtml": "C",
      "explanationHtml": "硫易形成低熔点共晶，高温加工时易沿晶界开裂。",
      "solutionBlocks": [],
      "promptHtml": "下列元素中会使碳钢容易产生热脆性的是",
      "correct": [
        "C"
      ]
    },
    {
      "type": "single",
      "typeLabel": "单项选择题",
      "options": [
        {
          "label": "A",
          "html": "Si"
        },
        {
          "label": "B",
          "html": "Mn"
        },
        {
          "label": "C",
          "html": "S"
        },
        {
          "label": "D",
          "html": "P"
        }
      ],
      "id": "ch01-single-05",
      "chapterId": "ch01",
      "pool": "key",
      "family": "objective",
      "source": {
        "file": "第一章工程材料.txt",
        "number": 5
      },
      "answerHtml": "D",
      "explanationHtml": "磷会降低钢的低温韧性，增加冷脆倾向。",
      "solutionBlocks": [],
      "promptHtml": "下列元素中会使碳钢容易产生冷脆性的是",
      "correct": [
        "D"
      ]
    },
    {
      "type": "single",
      "typeLabel": "单项选择题",
      "options": [
        {
          "label": "A",
          "html": "铁素体＋渗碳体"
        },
        {
          "label": "B",
          "html": "铁素体＋奥氏体"
        },
        {
          "label": "C",
          "html": "奥氏体＋渗碳体"
        },
        {
          "label": "D",
          "html": "珠光体＋渗碳体"
        }
      ],
      "id": "ch01-single-06",
      "chapterId": "ch01",
      "pool": "key",
      "family": "objective",
      "source": {
        "file": "第一章工程材料.txt",
        "number": 6
      },
      "answerHtml": "A",
      "explanationHtml": "珠光体由铁素体和渗碳体组成。",
      "solutionBlocks": [],
      "promptHtml": "珠光体是由下列哪两个成分组成的？",
      "correct": [
        "A"
      ]
    },
    {
      "type": "single",
      "typeLabel": "单项选择题",
      "options": [
        {
          "label": "A",
          "html": "铁素体＋渗碳体"
        },
        {
          "label": "B",
          "html": "铁素体＋奥氏体"
        },
        {
          "label": "C",
          "html": "奥氏体＋渗碳体"
        },
        {
          "label": "D",
          "html": "珠光体＋渗碳体"
        }
      ],
      "id": "ch01-single-07",
      "chapterId": "ch01",
      "pool": "key",
      "family": "objective",
      "source": {
        "file": "第一章工程材料.txt",
        "number": 7
      },
      "answerHtml": "C",
      "explanationHtml": "高温莱氏体是奥氏体与渗碳体的共晶组织。",
      "solutionBlocks": [],
      "promptHtml": "高温莱氏体是由下列哪两个成分组成的？",
      "correct": [
        "C"
      ]
    },
    {
      "type": "single",
      "typeLabel": "单项选择题",
      "options": [
        {
          "label": "A",
          "html": "铁素体＋渗碳体"
        },
        {
          "label": "B",
          "html": "铁素体＋奥氏体"
        },
        {
          "label": "C",
          "html": "奥氏体＋渗碳体"
        },
        {
          "label": "D",
          "html": "珠光体＋渗碳体"
        }
      ],
      "id": "ch01-single-08",
      "chapterId": "ch01",
      "pool": "key",
      "family": "objective",
      "source": {
        "file": "第一章工程材料.txt",
        "number": 8
      },
      "answerHtml": "D",
      "explanationHtml": "冷却后奥氏体发生共析转变，低温莱氏体由珠光体与渗碳体组成。",
      "solutionBlocks": [],
      "promptHtml": "低温莱氏体是由下列哪两个成分组成的？",
      "correct": [
        "D"
      ]
    },
    {
      "type": "short",
      "typeLabel": "小简答",
      "options": [],
      "id": "ch01-short-01",
      "chapterId": "ch01",
      "pool": "key",
      "family": "subjective",
      "source": {
        "file": "第一章工程材料.txt",
        "number": 1
      },
      "answerHtml": "",
      "explanationHtml": "",
      "solutionBlocks": [
        {
          "number": 1,
          "html": "强度是材料在外力作用下，"
        },
        {
          "number": 2,
          "html": "抵抗变形和破坏的能力"
        }
      ],
      "promptHtml": "【小简答】强度的定义是什么？（1 分）"
    },
    {
      "type": "short",
      "typeLabel": "小简答",
      "options": [],
      "id": "ch01-short-02",
      "chapterId": "ch01",
      "pool": "key",
      "family": "subjective",
      "source": {
        "file": "第一章工程材料.txt",
        "number": 2
      },
      "answerHtml": "",
      "explanationHtml": "",
      "solutionBlocks": [
        {
          "number": 1,
          "html": "硬度是材料抵抗"
        },
        {
          "number": 2,
          "html": "硬物压入的能力"
        }
      ],
      "promptHtml": "【小简答】硬度的定义是什么？（1 分）"
    },
    {
      "type": "short",
      "typeLabel": "小简答",
      "options": [],
      "id": "ch01-short-03",
      "chapterId": "ch01",
      "pool": "key",
      "family": "subjective",
      "source": {
        "file": "第一章工程材料.txt",
        "number": 3
      },
      "answerHtml": "",
      "explanationHtml": "",
      "solutionBlocks": [
        {
          "number": 1,
          "html": "塑性是金属材料在外力作用下"
        },
        {
          "number": 2,
          "html": "产生塑性变形而不破坏的能力。"
        }
      ],
      "promptHtml": "【小简答】塑性的定义是什么？（1 分）"
    },
    {
      "type": "short",
      "typeLabel": "小简答",
      "options": [],
      "id": "ch01-short-04",
      "chapterId": "ch01",
      "pool": "key",
      "family": "subjective",
      "source": {
        "file": "第一章工程材料.txt",
        "number": 4
      },
      "answerHtml": "",
      "explanationHtml": "",
      "solutionBlocks": [
        {
          "number": 1,
          "html": "冲击韧性指材料抵抗"
        },
        {
          "number": 2,
          "html": "冲击载荷的能力。"
        }
      ],
      "promptHtml": "【小简答】冲击韧性的定义是什么？（1 分）"
    },
    {
      "type": "short",
      "typeLabel": "小简答",
      "options": [],
      "id": "ch01-short-05",
      "chapterId": "ch01",
      "pool": "key",
      "family": "subjective",
      "source": {
        "file": "第一章工程材料.txt",
        "number": 5
      },
      "answerHtml": "",
      "explanationHtml": "",
      "solutionBlocks": [
        {
          "number": 1,
          "html": "材料在无数次重复交变载荷作用下"
        },
        {
          "number": 2,
          "html": "而不致引起断裂的最大应力。"
        }
      ],
      "promptHtml": "【小简答】疲劳强度的定义是什么？（1 分）"
    },
    {
      "type": "short",
      "typeLabel": "小简答",
      "options": [],
      "id": "ch01-short-06",
      "chapterId": "ch01",
      "pool": "key",
      "family": "subjective",
      "source": {
        "file": "第一章工程材料.txt",
        "number": 6
      },
      "answerHtml": "",
      "explanationHtml": "",
      "solutionBlocks": [
        {
          "number": 1,
          "html": "淬火后"
        },
        {
          "number": 2,
          "html": "高温回火的热处理称为调质处理。"
        }
      ],
      "promptHtml": "【小简答】什么是调质处理？（2 分）"
    },
    {
      "type": "short",
      "typeLabel": "大简答",
      "options": [],
      "id": "ch01-short-07",
      "chapterId": "ch01",
      "pool": "key",
      "family": "subjective",
      "source": {
        "file": "第一章工程材料.txt",
        "number": 7
      },
      "answerHtml": "",
      "explanationHtml": "",
      "solutionBlocks": [
        {
          "number": 1,
          "html": "随含碳量增加，正火态碳钢的抗拉强度先升高后降低，在含碳量约1.0%时达到最大值。硬度持续升高，伸长率、断面收缩率及冲击韧度下降，即塑性、韧性降低。"
        },
        {
          "number": 2,
          "html": "从室温平衡组织看，当0.0218%＜含碳量＜0.77%时，钢的组织为铁素体和珠光体。随含碳量增加，珠光体的质量分数增大，较软的先共析铁素体减少，珠光体起强化作用，故抗拉强度升高。"
        },
        {
          "number": 3,
          "html": "含碳量为0.77%时，组织全部为珠光体。超过0.77%后，组织为珠光体和二次渗碳体。起初二次渗碳体量少，沿晶界不连续分布，能阻碍塑性变形，起强化作用，故抗拉强度继续升高。"
        },
        {
          "number": 4,
          "html": "含碳量超过约1.0%后，二次渗碳体增多，沿晶界呈连续网状分布，分割珠光体基体。渗碳体硬而脆，受力时首先断裂形成微裂纹，裂纹沿脆网扩展，钢提前断裂，故抗拉强度下降。硬质渗碳体增多使压入更困难，故硬度仍升高。"
        }
      ],
      "promptHtml": "【大简答】说明含碳量对正火态碳钢力学性能的影响，并从组织上解释原因。（6 分）"
    },
    {
      "id": "ch08-short-05",
      "pool": "key",
      "family": "subjective",
      "chapterId": "ch08",
      "type": "short",
      "typeLabel": "小简答",
      "promptHtml": "【小简答】什么是特种加工？列举几种常见的特种加工。（4 分）",
      "options": [],
      "answerHtml": "",
      "explanationHtml": "",
      "solutionBlocks": [
        {
          "label": "定义",
          "html": "特种加工是相对传统切削加工而言的，是直接利用电能、光能、声能或电化学能等能量形式对工件进行加工的各种方法的总称。"
        },
        {
          "label": "常见方法",
          "html": "特种加工主要有：电火花加工，超声加工，激光加工，电解加工。"
        }
      ],
      "source": {
        "number": 5,
        "file": "第八章特种加工补充题"
      }
    },
    {
      "id": "ch05-judgment-07",
      "pool": "key",
      "family": "objective",
      "chapterId": "ch05",
      "type": "judgment",
      "typeLabel": "判断题",
      "promptHtml": "硬质合金切削速度低于高速钢",
      "correct": false,
      "answerHtml": "错误",
      "explanationHtml": "硬质合金耐热性较好，允许的切削速度通常高于高速钢。",
      "options": [],
      "solutionBlocks": [],
      "source": {
        "file": "第五章是非题.txt",
        "number": 7,
        "originalNumber": 1
      }
    },
    {
      "id": "ch05-judgment-08",
      "pool": "key",
      "family": "objective",
      "chapterId": "ch05",
      "type": "judgment",
      "typeLabel": "判断题",
      "promptHtml": "硬质合金切削速度远远超过高速钢",
      "correct": true,
      "answerHtml": "正确",
      "explanationHtml": "硬质合金在较高切削温度下仍能保持较高硬度。",
      "options": [],
      "solutionBlocks": [],
      "source": {
        "file": "第五章是非题.txt",
        "number": 8,
        "originalNumber": 2
      }
    },
    {
      "id": "ch05-judgment-09",
      "pool": "key",
      "family": "objective",
      "chapterId": "ch05",
      "type": "judgment",
      "typeLabel": "判断题",
      "promptHtml": "金刚石可以加工铁族金属",
      "correct": false,
      "answerHtml": "错误",
      "explanationHtml": "常规切削中，金刚石在高温下与铁发生作用，刀具磨损快。",
      "options": [],
      "solutionBlocks": [],
      "source": {
        "file": "第五章是非题.txt",
        "number": 9,
        "originalNumber": 3
      }
    },
    {
      "id": "ch05-judgment-10",
      "pool": "key",
      "family": "objective",
      "chapterId": "ch05",
      "type": "judgment",
      "typeLabel": "判断题",
      "promptHtml": "立方氮化硼（CBN）可以加工铁族金属",
      "correct": true,
      "answerHtml": "正确",
      "explanationHtml": "立方氮化硼适于加工淬硬钢等铁族金属材料。",
      "options": [],
      "solutionBlocks": [],
      "source": {
        "file": "第五章是非题.txt",
        "number": 10,
        "originalNumber": 4
      }
    },
    {
      "id": "ch05-judgment-11",
      "pool": "key",
      "family": "objective",
      "chapterId": "ch05",
      "type": "judgment",
      "typeLabel": "判断题",
      "promptHtml": "基面与切削速度方向垂直",
      "correct": true,
      "answerHtml": "正确",
      "explanationHtml": "基面通过切削刃选定点，垂直于该点的切削速度方向。",
      "options": [],
      "solutionBlocks": [],
      "source": {
        "file": "第五章是非题.txt",
        "number": 11,
        "originalNumber": 5
      }
    },
    {
      "id": "ch05-judgment-12",
      "pool": "key",
      "family": "objective",
      "chapterId": "ch05",
      "type": "judgment",
      "typeLabel": "判断题",
      "promptHtml": "切削平面与该点加工表面相切",
      "correct": true,
      "answerHtml": "正确",
      "explanationHtml": "按题源判对。这里指切削过程中正在形成的过渡表面。",
      "options": [],
      "solutionBlocks": [],
      "source": {
        "file": "第五章是非题.txt",
        "number": 12,
        "originalNumber": 6
      }
    },
    {
      "id": "ch05-judgment-13",
      "pool": "key",
      "family": "objective",
      "chapterId": "ch05",
      "type": "judgment",
      "typeLabel": "判断题",
      "promptHtml": "主剖面与主切削刃在基面上的投影垂直",
      "correct": true,
      "answerHtml": "正确",
      "explanationHtml": "主剖面垂直于主切削刃在基面上的投影。",
      "options": [],
      "solutionBlocks": [],
      "source": {
        "file": "第五章是非题.txt",
        "number": 13,
        "originalNumber": 7
      }
    },
    {
      "id": "ch05-judgment-14",
      "pool": "key",
      "family": "objective",
      "chapterId": "ch05",
      "type": "judgment",
      "typeLabel": "判断题",
      "promptHtml": "车削过程中切削热主要由切屑传出",
      "correct": true,
      "answerHtml": "正确",
      "explanationHtml": "车削时，大部分切削热随切屑离开切削区。",
      "options": [],
      "solutionBlocks": [],
      "source": {
        "file": "第五章是非题.txt",
        "number": 14,
        "originalNumber": 8
      }
    },
    {
      "id": "ch05-judgment-15",
      "pool": "key",
      "family": "objective",
      "chapterId": "ch05",
      "type": "judgment",
      "typeLabel": "判断题",
      "promptHtml": "相对加工性Kr=3的优于Kr=1的材料",
      "correct": true,
      "answerHtml": "正确",
      "explanationHtml": "在相同评价条件下，相对加工性指标越大，材料越易切削。",
      "options": [],
      "solutionBlocks": [],
      "source": {
        "file": "第五章是非题.txt",
        "number": 15,
        "originalNumber": 9
      }
    },
    {
      "id": "ch05-judgment-16",
      "pool": "key",
      "family": "objective",
      "chapterId": "ch05",
      "type": "judgment",
      "typeLabel": "判断题",
      "promptHtml": "刨削生产率一直低于铣削",
      "correct": false,
      "answerHtml": "错误",
      "explanationHtml": "加工狭长平面时，刨削生产率比铣削高。",
      "options": [],
      "solutionBlocks": [],
      "source": {
        "file": "第五章是非题.txt",
        "number": 16,
        "originalNumber": 10
      }
    },
    {
      "id": "ch06-judgment-15",
      "pool": "key",
      "family": "objective",
      "chapterId": "ch06",
      "type": "judgment",
      "typeLabel": "判断题",
      "promptHtml": "磨削淬硬工件时，磨料硬度应该提高，砂轮硬度应该减小",
      "correct": true,
      "answerHtml": "正确",
      "explanationHtml": "磨料硬度与砂轮硬度不同。较软的砂轮便于钝化磨粒脱落，露出新的切削刃。",
      "options": [],
      "solutionBlocks": [],
      "source": {
        "file": "第六章常见表面切削加工是非题.txt",
        "number": 15,
        "originalNumber": 1
      }
    },
    {
      "id": "ch06-judgment-16",
      "pool": "key",
      "family": "objective",
      "chapterId": "ch06",
      "type": "judgment",
      "typeLabel": "判断题",
      "promptHtml": "砂轮的硬度指磨料脱落的难易程度。",
      "correct": true,
      "answerHtml": "正确",
      "explanationHtml": "砂轮硬度反映结合剂把持磨粒的能力。",
      "options": [],
      "solutionBlocks": [],
      "source": {
        "file": "第六章常见表面切削加工是非题.txt",
        "number": 16,
        "originalNumber": 2
      }
    },
    {
      "id": "ch06-judgment-17",
      "pool": "key",
      "family": "objective",
      "chapterId": "ch06",
      "type": "judgment",
      "typeLabel": "判断题",
      "promptHtml": "镗床上镗孔适合箱体和支架类大、中型复杂零件上的孔系加工。",
      "correct": true,
      "answerHtml": "正确",
      "explanationHtml": "镗床适合加工大中型复杂零件的孔系。",
      "options": [],
      "solutionBlocks": [],
      "source": {
        "file": "第六章常见表面切削加工是非题.txt",
        "number": 17,
        "originalNumber": 3
      }
    },
    {
      "id": "ch06-judgment-18",
      "pool": "key",
      "family": "objective",
      "chapterId": "ch06",
      "type": "judgment",
      "typeLabel": "判断题",
      "promptHtml": "车床上镗孔适合镗削回转体零件的轴心孔。",
      "correct": true,
      "answerHtml": "正确",
      "explanationHtml": "车床上工件旋转，适合加工回转体的轴心孔。",
      "options": [],
      "solutionBlocks": [],
      "source": {
        "file": "第六章常见表面切削加工是非题.txt",
        "number": 18,
        "originalNumber": 4
      }
    },
    {
      "id": "ch06-judgment-19",
      "pool": "key",
      "family": "objective",
      "chapterId": "ch06",
      "type": "judgment",
      "typeLabel": "判断题",
      "promptHtml": "镗床上镗孔有利于保证箱体、支架类零件上孔与孔，孔与基准面间的相互位置精度。",
      "correct": true,
      "answerHtml": "正确",
      "explanationHtml": "在同一装夹中加工多个孔，有利于保证相互位置精度。",
      "options": [],
      "solutionBlocks": [],
      "source": {
        "file": "第六章常见表面切削加工是非题.txt",
        "number": 19,
        "originalNumber": 5
      }
    },
    {
      "id": "ch06-judgment-20",
      "pool": "key",
      "family": "objective",
      "chapterId": "ch06",
      "type": "judgment",
      "typeLabel": "判断题",
      "promptHtml": "铣齿法属于成形法加工齿轮齿形",
      "correct": true,
      "answerHtml": "正确",
      "explanationHtml": "成形铣刀的刃形与被加工齿槽的轮廓相对应。",
      "options": [],
      "solutionBlocks": [],
      "source": {
        "file": "第六章常见表面切削加工是非题.txt",
        "number": 20,
        "originalNumber": 6
      }
    },
    {
      "id": "ch06-judgment-21",
      "pool": "key",
      "family": "objective",
      "chapterId": "ch06",
      "type": "judgment",
      "typeLabel": "判断题",
      "promptHtml": "插齿法属于成形法加工齿轮齿形",
      "correct": false,
      "answerHtml": "错误",
      "explanationHtml": "插齿靠刀具与工件的相对展成运动形成齿廓。",
      "options": [],
      "solutionBlocks": [],
      "source": {
        "file": "第六章常见表面切削加工是非题.txt",
        "number": 21,
        "originalNumber": 7
      }
    },
    {
      "id": "ch06-judgment-22",
      "pool": "key",
      "family": "objective",
      "chapterId": "ch06",
      "type": "judgment",
      "typeLabel": "判断题",
      "promptHtml": "插齿法属于展成法加工齿轮齿形",
      "correct": true,
      "answerHtml": "正确",
      "explanationHtml": "插齿模拟一对齿轮的啮合运动。",
      "options": [],
      "solutionBlocks": [],
      "source": {
        "file": "第六章常见表面切削加工是非题.txt",
        "number": 22,
        "originalNumber": 8
      }
    },
    {
      "id": "ch06-judgment-23",
      "pool": "key",
      "family": "objective",
      "chapterId": "ch06",
      "type": "judgment",
      "typeLabel": "判断题",
      "promptHtml": "滚齿法属于展成法加工齿轮齿形",
      "correct": true,
      "answerHtml": "正确",
      "explanationHtml": "滚齿模拟蜗杆与齿轮的啮合运动。",
      "options": [],
      "solutionBlocks": [],
      "source": {
        "file": "第六章常见表面切削加工是非题.txt",
        "number": 23,
        "originalNumber": 9
      }
    },
    {
      "id": "ch06-judgment-24",
      "pool": "key",
      "family": "objective",
      "chapterId": "ch06",
      "type": "judgment",
      "typeLabel": "判断题",
      "promptHtml": "滚齿法属于成形法加工齿轮齿形",
      "correct": false,
      "answerHtml": "错误",
      "explanationHtml": "滚齿属于展成法。",
      "options": [],
      "solutionBlocks": [],
      "source": {
        "file": "第六章常见表面切削加工是非题.txt",
        "number": 24,
        "originalNumber": 10
      }
    },
    {
      "id": "ch06-judgment-25",
      "pool": "key",
      "family": "objective",
      "chapterId": "ch06",
      "type": "judgment",
      "typeLabel": "判断题",
      "promptHtml": "内齿轮只能使用插齿法加工",
      "correct": true,
      "answerHtml": "正确",
      "explanationHtml": "按题源判对。这里限定在普通滚齿与插齿的比较中，不表示所有工艺中只有插齿能加工内齿轮。",
      "options": [],
      "solutionBlocks": [],
      "source": {
        "file": "第六章常见表面切削加工是非题.txt",
        "number": 25,
        "originalNumber": 11
      }
    },
    {
      "id": "ch06-judgment-26",
      "pool": "key",
      "family": "objective",
      "chapterId": "ch06",
      "type": "judgment",
      "typeLabel": "判断题",
      "promptHtml": "拉削适用于大批量生产",
      "correct": true,
      "answerHtml": "正确",
      "explanationHtml": "拉削效率高，批量大时可分摊专用拉刀成本。",
      "options": [],
      "solutionBlocks": [],
      "source": {
        "file": "第六章常见表面切削加工是非题.txt",
        "number": 26,
        "originalNumber": 12
      }
    },
    {
      "id": "ch06-judgment-27",
      "pool": "key",
      "family": "objective",
      "chapterId": "ch06",
      "type": "judgment",
      "typeLabel": "判断题",
      "promptHtml": "铣螺纹较车螺纹生产率高",
      "correct": true,
      "answerHtml": "正确",
      "explanationHtml": "按题源判对。铣螺纹可用多刃刀具加工。",
      "options": [],
      "solutionBlocks": [],
      "source": {
        "file": "第六章常见表面切削加工是非题.txt",
        "number": 27,
        "originalNumber": 13
      }
    },
    {
      "id": "ch06-judgment-28",
      "pool": "key",
      "family": "objective",
      "chapterId": "ch06",
      "type": "judgment",
      "typeLabel": "判断题",
      "promptHtml": "顺铣刀齿切入容易，铣削平稳，加工表面粗糙度小，刀具耐用度高",
      "correct": true,
      "answerHtml": "正确",
      "explanationHtml": "顺铣时切削厚度由大变小，刀齿切入时滑擦较少。",
      "options": [],
      "solutionBlocks": [],
      "source": {
        "file": "第六章常见表面切削加工是非题.txt",
        "number": 28,
        "originalNumber": 14
      }
    },
    {
      "type": "short",
      "typeLabel": "大简答",
      "family": "subjective",
      "promptHtml": "【大简答】简述外圆面加工方案及适用范围。（6 分）",
      "solutionBlocks": [
        {
          "number": 1,
          "html": "粗车。除淬硬钢以外，各种零件上精度要求低、表面粗糙度值较大的外圆面都可采用粗车。"
        },
        {
          "number": 2,
          "html": "粗车→半精车。适用于中等精度和中等表面粗糙度要求的未淬硬工件的外圆面。"
        },
        {
          "number": 3,
          "html": "粗车→半精车→磨（粗磨或半精磨）。最适合加工精度要求较高、表面粗糙度值较小且淬硬的钢件外圆面，也广泛用于未淬硬的钢件和铸铁件。"
        },
        {
          "number": 4,
          "html": "粗车→半精车→粗磨→精磨。当钢件或铸铁件外圆面要求的精度更高、表面粗糙度值更小时，须将磨削分为粗磨和精磨。"
        },
        {
          "number": 5,
          "html": "粗车→半精车→粗磨→精磨→超精加工（研磨或超级光磨）。可达到很高的精度和很小的表面粗糙度要求。"
        },
        {
          "number": 6,
          "html": "粗车→精车→精细车。主要适用于有色金属零件的精加工。"
        }
      ],
      "id": "ch06-short-26",
      "pool": "key",
      "chapterId": "ch06",
      "options": [],
      "source": {
        "number": 26,
        "file": "常见表面加工方案.pdf · 教材第40页"
      },
      "answerHtml": "",
      "explanationHtml": ""
    },
    {
      "type": "short",
      "typeLabel": "大简答",
      "family": "subjective",
      "promptHtml": "【大简答】简述孔加工方案及适用范围。（6 分）",
      "solutionBlocks": [
        {
          "number": 1,
          "html": "IT10 以下精度的孔。一般小孔可钻孔，直径较大的孔可采用钻孔后扩孔。"
        },
        {
          "number": 2,
          "html": "IT9 精度的孔。孔径小于 30 mm，可采用钻模钻孔或钻孔后扩孔。孔径大于 30 mm，一般采用钻后镗孔。"
        },
        {
          "number": 3,
          "html": "IT8 精度的孔。孔径小于 20 mm，应采用钻→铰。孔径大于 20 mm，可选用钻→扩→铰、钻→粗镗→精镗或钻→拉。"
        },
        {
          "number": 4,
          "html": "IT7 精度的孔。孔径小于 12 mm，一般采用钻→粗铰→精铰。孔径大于 12 mm，可选用以下四种方案：①钻→扩→粗铰→精铰；②钻→拉→精拉；③钻→扩（或镗）→粗磨→精磨；④钻→粗镗→半精镗→精镗。"
        },
        {
          "number": 5,
          "html": "IT6 精度的孔。可在加工 IT7 精度孔的工序之后再进行精加工，如精细镗、研磨、珩磨等。"
        },
        {
          "number": 6,
          "html": "对于已铸出或锻出的孔，可用扩孔和粗镗代替钻孔粗加工。"
        }
      ],
      "id": "ch06-short-27",
      "pool": "key",
      "chapterId": "ch06",
      "options": [],
      "source": {
        "number": 27,
        "file": "常见表面加工方案.pdf · 教材第48页"
      },
      "answerHtml": "",
      "explanationHtml": ""
    },
    {
      "type": "short",
      "typeLabel": "大简答",
      "family": "subjective",
      "promptHtml": "【大简答】简述平面加工方案及适用范围。（6 分）",
      "solutionBlocks": [
        {
          "number": 1,
          "html": "粗刨（或粗铣）。用于加工低精度的非结合平面。"
        },
        {
          "number": 2,
          "html": "粗刨（或粗铣）→精刨（或精铣）。用于加工有一定精度要求的表面，如箱体盖与箱体的固定连接表面等。"
        },
        {
          "number": 3,
          "html": "粗刨（铣）→精刨（铣）→磨。用于加工精度要求高且淬硬的表面，也广泛用于不淬硬钢件或铸铁件上较大平面的精加工，但不宜加工塑性大的有色金属工件。"
        },
        {
          "number": 4,
          "html": "粗铣→半精铣→高速精铣。最适宜加工高精度的有色金属工件。"
        },
        {
          "number": 5,
          "html": "粗车→精车。主要用于加工轴、套、盘等回转类工件上的端面。淬硬的端面常还需在万能外圆磨床或端面磨床上进行磨削。"
        },
        {
          "number": 6,
          "html": "粗刨→精刨→刮研（或宽刃精刨）。用于精度要求较高且有平面间贴合度要求的配合表面，如车床导轨面等。批量较大时可用宽刃精刨代替刮研，但不适于淬硬的表面。"
        },
        {
          "number": 7,
          "html": "拉削。大批量生产中，加工技术要求较高、面积不大的平面或内平面时，常采用拉削，以保证高的生产率。"
        }
      ],
      "id": "ch06-short-28",
      "pool": "key",
      "chapterId": "ch06",
      "options": [],
      "source": {
        "number": 28,
        "file": "常见表面加工方案.pdf · 教材第54页"
      },
      "answerHtml": "",
      "explanationHtml": ""
    },
    {
      "id": "ch03-short-09",
      "chapterId": "ch03",
      "type": "short",
      "typeLabel": "大简答",
      "family": "subjective",
      "pool": "key",
      "promptHtml": "【大简答】影响金属锻造性能的主要因素有哪些？钢的始锻温度如何控制？（6 分）",
      "options": [],
      "answerHtml": "",
      "explanationHtml": "",
      "solutionBlocks": [
        {
          "label": "金属的本质 · 化学成分",
          "html": "纯金属的锻造性能较好。"
        },
        {
          "label": "金属的本质 · 组织结构",
          "html": "固溶体具有良好的锻造性能。"
        },
        {
          "label": "变形条件 · 温度",
          "html": "高温下，金属的锻造性能显著提高。"
        },
        {
          "label": "变形条件 · 速度",
          "html": "变形速度影响金属的锻造性能。"
        },
        {
          "label": "变形条件 · 应力状态",
          "html": "三个方向中压应力的数目越多，塑性越好。"
        },
        {
          "label": "钢的始锻温度",
          "html": "确定原则是使坯料不发生过热和过烧现象。"
        }
      ],
      "source": {
        "file": "综合卷热加工简答第3题",
        "number": 8,
        "originalNumber": 3
      }
    },
    {
      "id": "ch05-short-13",
      "chapterId": "ch05",
      "pool": "key",
      "family": "subjective",
      "type": "short",
      "typeLabel": "小简答",
      "promptHtml": "【小简答】简述避免形成积屑瘤的措施。（3 分）",
      "options": [],
      "answerHtml": "",
      "explanationHtml": "",
      "solutionBlocks": [
        {
          "number": 1,
          "html": "尽量采用高速切削或低速切削。"
        },
        {
          "number": 2,
          "html": "选用适当的切削液，可有效降低切削温度，减小摩擦，减少或避免积屑瘤的形成。"
        },
        {
          "number": 3,
          "html": "对刀具进行涂层处理。"
        }
      ],
      "source": {
        "file": "第五章补充简答题",
        "number": 13
      }
    },
    {
      "id": "ch05-judgment-17",
      "pool": "key",
      "family": "objective",
      "chapterId": "ch05",
      "type": "judgment",
      "typeLabel": "判断题",
      "promptHtml": "刀尖高于工件的回转轴线时，刀具工作前角变大，后角变小。",
      "correct": true,
      "answerHtml": "正确",
      "explanationHtml": "外圆车削时，刀尖升高，工作前角增大，工作后角减小。",
      "options": [],
      "solutionBlocks": [],
      "source": {
        "file": "第五章补充判断题",
        "number": 17,
        "originalNumber": 1
      }
    },
    {
      "id": "ch05-judgment-18",
      "pool": "key",
      "family": "objective",
      "chapterId": "ch05",
      "type": "judgment",
      "typeLabel": "判断题",
      "promptHtml": "刀尖低于工件的回转轴线时，刀具工作前角减小，后角增大。",
      "correct": true,
      "answerHtml": "正确",
      "explanationHtml": "外圆车削时，刀尖降低，工作前角减小，工作后角增大。",
      "options": [],
      "solutionBlocks": [],
      "source": {
        "file": "第五章补充判断题",
        "number": 18,
        "originalNumber": 2
      }
    },
    {
      "id": "ch05-judgment-19",
      "pool": "key",
      "family": "objective",
      "chapterId": "ch05",
      "type": "judgment",
      "typeLabel": "判断题",
      "promptHtml": "车刀刀杆向右偏移时，主偏角增大，副偏角减小。",
      "correct": true,
      "answerHtml": "正确",
      "explanationHtml": "刀杆向右偏转时，主偏角增大，副偏角等量减小，刀尖角不变。",
      "options": [],
      "solutionBlocks": [],
      "source": {
        "file": "第五章补充判断题",
        "number": 19,
        "originalNumber": 3
      }
    },
    {
      "id": "ch05-judgment-20",
      "pool": "key",
      "family": "objective",
      "chapterId": "ch05",
      "type": "judgment",
      "typeLabel": "判断题",
      "promptHtml": "车刀刀杆向左偏移时，主偏角减小，副偏角增大。",
      "correct": true,
      "answerHtml": "正确",
      "explanationHtml": "刀杆向左偏转时，主偏角减小，副偏角等量增大，刀尖角不变。",
      "options": [],
      "solutionBlocks": [],
      "source": {
        "file": "第五章补充判断题",
        "number": 20,
        "originalNumber": 4
      }
    },
    {
      "id": "ch05-short-14",
      "pool": "key",
      "family": "subjective",
      "type": "short",
      "typeLabel": "小简答",
      "category": "small",
      "chapterId": "ch05",
      "promptHtml": "【小简答】为什么金刚石不适合加工铁族金属？（2 分）",
      "solutionBlocks": [
        {
          "number": 1,
          "label": "原因",
          "html": "铁和碳原子的亲和力较强，"
        },
        {
          "number": 2,
          "label": "结果",
          "html": "易产生粘结作用而加快刀具磨损。"
        }
      ],
      "source": {
        "file": "第五章补充小简答",
        "number": 14
      },
      "options": [],
      "answerHtml": "",
      "explanationHtml": ""
    },
    {
      "id": "ch02-single-16",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch02",
      "type": "single",
      "typeLabel": "单项选择题",
      "promptHtml": "形状复杂的高熔点难切削合金精密铸件的铸造应采用（）。",
      "options": [
        {
          "label": "A",
          "html": "金属型铸造"
        },
        {
          "label": "B",
          "html": "熔模铸造"
        },
        {
          "label": "C",
          "html": "压力铸造"
        },
        {
          "label": "D",
          "html": "离心铸造"
        }
      ],
      "correct": [
        "B"
      ],
      "answerHtml": "B",
      "explanationHtml": "熔模铸造用耐火型壳形成复杂型腔，尺寸精度高，可减少难切削合金的加工量。",
      "solutionBlocks": [],
      "source": {
        "file": "铸造、压力加工与焊接综合单选截图（原题 1）",
        "number": 16
      }
    },
    {
      "id": "ch02-single-17",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch02",
      "type": "single",
      "typeLabel": "单项选择题",
      "promptHtml": "下列易产生集中缩孔的铁碳合金成分是（）。",
      "options": [
        {
          "label": "A",
          "html": "0.77%C"
        },
        {
          "label": "B",
          "html": "球墨铸铁"
        },
        {
          "label": "C",
          "html": "4.3%C"
        }
      ],
      "correct": [
        "C"
      ],
      "answerHtml": "C",
      "explanationHtml": "4.3%C 为共晶成分，恒温凝固，最后凝固处补缩不足时易形成集中缩孔。",
      "solutionBlocks": [],
      "source": {
        "file": "铸造、压力加工与焊接综合单选截图（原题 2）",
        "number": 17
      }
    },
    {
      "id": "ch02-single-18",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch02",
      "type": "single",
      "typeLabel": "单项选择题",
      "promptHtml": "为了消除铸造热应力，在铸造工艺上应保证（）。",
      "options": [
        {
          "label": "A",
          "html": "顺序（定向）凝固"
        },
        {
          "label": "B",
          "html": "同时凝固"
        },
        {
          "label": "C",
          "html": "内浇口开在厚壁处"
        }
      ],
      "correct": [
        "B"
      ],
      "answerHtml": "B",
      "explanationHtml": "同时凝固可减小厚薄部位的温差和收缩差。定向凝固主要用于补缩。",
      "solutionBlocks": [],
      "source": {
        "file": "铸造、压力加工与焊接综合单选截图（原题 3）",
        "number": 18
      }
    },
    {
      "id": "ch02-single-19",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch02",
      "type": "single",
      "typeLabel": "单项选择题",
      "promptHtml": "铸造合金流动性差，不易（）。",
      "options": [
        {
          "label": "A",
          "html": "产生浇不足"
        },
        {
          "label": "B",
          "html": "产生冷隔"
        },
        {
          "label": "C",
          "html": "产生气孔"
        },
        {
          "label": "D",
          "html": "铸造薄壁件"
        }
      ],
      "correct": [
        "D"
      ],
      "answerHtml": "D",
      "explanationHtml": "薄壁型腔散热快，金属液可能在充满前凝固，容易出现浇不足或冷隔。",
      "solutionBlocks": [],
      "source": {
        "file": "铸造、压力加工与焊接综合单选截图（原题 4）",
        "number": 19
      }
    },
    {
      "id": "ch02-single-20",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch02",
      "type": "single",
      "typeLabel": "单项选择题",
      "promptHtml": "下面对于特种铸造的描述错误的是（）。",
      "options": [
        {
          "label": "A",
          "html": "压力铸造容易获得薄壁铸件"
        },
        {
          "label": "B",
          "html": "熔模铸造可以没有分型面"
        },
        {
          "label": "C",
          "html": "离心铸造可以获得双金属件"
        },
        {
          "label": "D",
          "html": "压力铸造时，铸件不易产生气孔"
        }
      ],
      "correct": [
        "D"
      ],
      "answerHtml": "D",
      "explanationHtml": "普通压铸时金属液高速充型，容易卷入气体而产生气孔，故 D 错误。",
      "solutionBlocks": [],
      "source": {
        "file": "铸造、压力加工与焊接综合单选截图（原题 5）",
        "number": 20
      }
    },
    {
      "id": "ch03-single-16",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch03",
      "type": "single",
      "typeLabel": "单项选择题",
      "promptHtml": "下列对自由锻件结构设计说法正确的是（）。",
      "options": [
        {
          "label": "A",
          "html": "锻件上可以有斜面"
        },
        {
          "label": "B",
          "html": "锻件中可以出现空间曲线"
        },
        {
          "label": "C",
          "html": "锻件上不设计出凸台"
        }
      ],
      "correct": [
        "C"
      ],
      "answerHtml": "C",
      "explanationHtml": "自由锻宜简化外形，避免斜面、空间曲线及局部凸台，必要时留余块后切削成形。",
      "solutionBlocks": [],
      "source": {
        "file": "铸造、压力加工与焊接综合单选截图（原题 6）",
        "number": 16
      }
    },
    {
      "id": "ch03-single-17",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch03",
      "type": "single",
      "typeLabel": "单项选择题",
      "promptHtml": "飞边槽主要设在（）。",
      "options": [
        {
          "label": "A",
          "html": "预锻模膛"
        },
        {
          "label": "B",
          "html": "制坯模膛"
        },
        {
          "label": "C",
          "html": "终锻模膛"
        }
      ],
      "correct": [
        "C"
      ],
      "answerHtml": "C",
      "explanationHtml": "终锻时飞边槽容纳多余金属，桥部增加金属外流阻力，促使模膛充满。",
      "solutionBlocks": [],
      "source": {
        "file": "铸造、压力加工与焊接综合单选截图（原题 7）",
        "number": 17
      }
    },
    {
      "id": "ch03-single-18",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch03",
      "type": "single",
      "typeLabel": "单项选择题",
      "promptHtml": "金属材料的锻造性能与材料的化学成分有关，下面材料中（ ）锻造性能最好。",
      "options": [
        {
          "label": "A",
          "html": "15 钢"
        },
        {
          "label": "B",
          "html": "45 钢"
        },
        {
          "label": "C",
          "html": "16Mn 钢"
        },
        {
          "label": "D",
          "html": "40Cr 钢"
        }
      ],
      "correct": [
        "A"
      ],
      "answerHtml": "A",
      "explanationHtml": "15 钢含碳量低，塑性好、变形抗力小。16Mn 钢还含有较多的合金元素锰。",
      "solutionBlocks": [],
      "source": {
        "file": "铸造、压力加工与焊接综合单选截图（原题 8）",
        "number": 18
      }
    },
    {
      "id": "ch03-single-19",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch03",
      "type": "single",
      "typeLabel": "单项选择题",
      "promptHtml": "在板料弯曲变形过程中，弯曲线应与板料中的纤维组织（）。",
      "options": [
        {
          "label": "A",
          "html": "平行"
        },
        {
          "label": "B",
          "html": "垂直"
        },
        {
          "label": "C",
          "html": "相交成任意角度"
        }
      ],
      "correct": [
        "B"
      ],
      "answerHtml": "B",
      "explanationHtml": "弯曲线垂直于轧制纤维方向时，外层沿纤维方向受拉，较不易开裂。",
      "solutionBlocks": [],
      "source": {
        "file": "铸造、压力加工与焊接综合单选截图（原题 9）",
        "number": 19
      }
    },
    {
      "id": "ch03-single-20",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch03",
      "type": "single",
      "typeLabel": "单项选择题",
      "promptHtml": "在板料拉深过程中，拉深系数为（ ），板料更不易被拉穿。",
      "options": [
        {
          "label": "A",
          "html": "0.4"
        },
        {
          "label": "B",
          "html": "0.5"
        },
        {
          "label": "C",
          "html": "0.6"
        },
        {
          "label": "D",
          "html": "0.7"
        }
      ],
      "correct": [
        "D"
      ],
      "answerHtml": "D",
      "explanationHtml": "首次拉深系数 m=d/D。系数越大，直径缩减越少，变形程度越小，故选 0.7。",
      "solutionBlocks": [],
      "source": {
        "file": "铸造、压力加工与焊接综合单选截图（原题 10）",
        "number": 20
      }
    },
    {
      "id": "ch04-single-16",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch04",
      "type": "single",
      "typeLabel": "单项选择题",
      "promptHtml": "二氧化碳气体保护焊的热源是（）。",
      "options": [
        {
          "label": "A",
          "html": "电弧热"
        },
        {
          "label": "B",
          "html": "电阻热"
        },
        {
          "label": "C",
          "html": "化学热"
        }
      ],
      "correct": [
        "A"
      ],
      "answerHtml": "A",
      "explanationHtml": "焊丝与工件之间的电弧供热，二氧化碳起保护作用。",
      "solutionBlocks": [],
      "source": {
        "file": "铸造、压力加工与焊接综合单选截图（原题 11）",
        "number": 16
      }
    },
    {
      "id": "ch04-single-17",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch04",
      "type": "single",
      "typeLabel": "单项选择题",
      "promptHtml": "焊条电弧焊与埋弧自动焊比较，其（）。",
      "options": [
        {
          "label": "A",
          "html": "焊接质量好"
        },
        {
          "label": "B",
          "html": "劳动条件好"
        },
        {
          "label": "C",
          "html": "适合各种位置焊缝"
        }
      ],
      "correct": [
        "C"
      ],
      "answerHtml": "C",
      "explanationHtml": "焊条电弧焊操作灵活，可用于平、立、横、仰焊。埋弧焊受焊剂铺覆条件限制。",
      "solutionBlocks": [],
      "source": {
        "file": "铸造、压力加工与焊接综合单选截图（原题 12）",
        "number": 17
      }
    },
    {
      "id": "ch04-single-18",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch04",
      "type": "single",
      "typeLabel": "单项选择题",
      "promptHtml": "适合焊接有气密性要求的薄板件的压焊焊接方法是（）。",
      "options": [
        {
          "label": "A",
          "html": "焊条电弧焊"
        },
        {
          "label": "B",
          "html": "缝焊"
        },
        {
          "label": "C",
          "html": "对焊"
        },
        {
          "label": "D",
          "html": "软钎焊"
        }
      ],
      "correct": [
        "B"
      ],
      "answerHtml": "B",
      "explanationHtml": "缝焊属于电阻压焊，滚轮电极使相邻熔核重叠，形成密封焊缝。",
      "solutionBlocks": [],
      "source": {
        "file": "铸造、压力加工与焊接综合单选截图（原题 13）",
        "number": 18
      }
    },
    {
      "id": "ch04-single-19",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch04",
      "type": "single",
      "typeLabel": "单项选择题",
      "promptHtml": "下列焊接接头中力学性能最差的区域是（）。",
      "options": [
        {
          "label": "A",
          "html": "熔合区"
        },
        {
          "label": "B",
          "html": "正火区"
        },
        {
          "label": "C",
          "html": "焊缝区"
        },
        {
          "label": "D",
          "html": "部分相变区"
        }
      ],
      "correct": [
        "A"
      ],
      "answerHtml": "A",
      "explanationHtml": "熔合区处在焊缝与母材的交界处，成分和组织不均匀，是所列区域中的薄弱部位。",
      "solutionBlocks": [],
      "source": {
        "file": "铸造、压力加工与焊接综合单选截图（原题 14）",
        "number": 19
      }
    },
    {
      "id": "ch04-single-20",
      "pool": "quiz",
      "family": "objective",
      "chapterId": "ch04",
      "type": "single",
      "typeLabel": "单项选择题",
      "promptHtml": "特别适于焊接易氧化的镁、铝及其合金的焊接方法是（）。",
      "options": [
        {
          "label": "A",
          "html": "直流正接钨极氩弧焊"
        },
        {
          "label": "B",
          "html": "直流反接钨极氩弧焊"
        },
        {
          "label": "C",
          "html": "埋弧自动焊"
        },
        {
          "label": "D",
          "html": "焊条电弧焊"
        }
      ],
      "correct": [
        "B"
      ],
      "answerHtml": "B",
      "explanationHtml": "直流反接时工件接负极，阴极清理作用可破除氧化膜。实际生产中常用交流钨极氩弧焊以兼顾钨极散热。",
      "solutionBlocks": [],
      "source": {
        "file": "铸造、压力加工与焊接综合单选截图（原题 15）",
        "number": 20
      }
    }
  ]
};
