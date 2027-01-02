(() => {
  "use strict";

  const content = window.METAL_REVIEW_CONTENT;
  if (!content || !Array.isArray(content.chapters) || !Array.isArray(content.exams)) {
    document.body.textContent = "复习站内容配置加载失败，请检查 content.js。";
    return;
  }

  const chapters = content.chapters;
  const exams = content.exams;
  const paperPoints = {
    exam01: [Array(10).fill(1), [6,6,6,6,6,5,15], [20,20]],
    exam02: [Array(10).fill(1), Array(10).fill(1), Array(5).fill(6), Array(10).fill(1), [5,5,5,5,5,15]]
  };
  for (const exam of exams) {
    exam.points = paperPoints[exam.id];
    exam.keys = exam.groups.flatMap(([label,n],i)=>Array.from({length:n},(_,j)=>i+"-"+(j+1)));
  }
  function restoreQuestions(exam,source) {
    return exam.keys.filter(key => Array.isArray(source.questions) ? source.questions.includes(key) : source.done);
  }
  const questionTypes = content.round2Types;
  const smallQuestionTypes = questionTypes.filter((type) => type.id !== "short");
  const quizBank = window.METAL_REVIEW_QUIZ || { questions: [], pools: {}, families: {}, types: {}, meta: {} };
  const quizQuestions = Array.isArray(quizBank.questions) ? quizBank.questions : [];
  const smallQuestions = quizQuestions.filter((question) => question.family === "objective" && question.type !== "short");
  const shortAnswerQuestions = quizQuestions.filter((question) => question.pool === "key" && question.type === "short" && Array.isArray(question.solutionBlocks) && question.solutionBlocks.length > 1);
  const quizQuestionById = new Map(quizQuestions.map((question) => [question.id, question]));
  const COLLECTION_NAME = "metalworking-review-2026";
  const ACCOUNTS_KEY = `${COLLECTION_NAME}-accounts-v1`;
  const ACTIVE_ACCOUNT_KEY = `${COLLECTION_NAME}-active-account-v1`;
  const STATE_VERSION = 3;
  const QUIZ_RECORD_KEY_VERSION = 2;
  const EXAM_DATE = parseCalendarDate(content.examDate);
  const ROUND_INFO = {
    r1: { label: "一轮", detail: "重点知识", weight: 0.2, tone: "r1" },
    r2: { label: "二轮", detail: "小题刷题", weight: 0.2, tone: "r2" },
    r3: { label: "三轮", detail: "两套真题", weight: 0.15, tone: "r3" },
    r4: { label: "四轮", detail: "大题专项", weight: 0.45, tone: "r4" }
  };

  const ui = {
    activePanel: "dashboard",
    questionChapter: "all",
    questionType: "all",
    quiz: createQuizUi(),
    recite: createReciteUi()
  };

  function createReciteUi() {
    return {
      chapter: "all",
      mode: "setup",
      session: null
    };
  }

  function createQuizUi() {
    return {
      pool: "quiz",
      family: "objective",
      chapter: "all",
      type: "all",
      mode: "setup",
      session: null,
      result: null
    };
  }

  let accounts = loadAccounts();
  let activeStudentId = "";
  let state = null;
  const weights=[12.5,12.5,12.5,12.5,10,10,5,5,20];
  const weight=c=>weights[chapters.indexOf(c)];
  const hot=id=>Number(id.slice(2))<=4;
  const examType=q=>q.type===(hot(q.chapterId)?"single":"judgment");
  const topics=["小简答","大简答","冷加工工艺卡片","热加工工艺分析"];
  const cases=window.METAL_CASES||[];
  let track=0, practice="exam", currentCase="";
  const kind=q=>q.category==="small"||/【小简答】/.test(q.promptHtml)?0:q.category==="large"||/【大简答】/.test(q.promptHtml)?1:Number(shortAnswerPoints(q)>4);
  const subset=()=>shortAnswerQuestions.filter(q=>kind(q)===track);
  const sum=a=>a.reduce((s,n)=>s+n,0);
  function weighted(list,fn){
    const pairs=list.map(c=>[weight(c),fn(c)]).filter(x=>x[1]!=null);
    return pairs.length?sum(pairs.map(([w,v])=>w*v))/sum(pairs.map(x=>x[0])):null;
  }
  function metric(c,i){
    if(i===0)return c.r1.excluded?null:state.r1[c.id]?100:0;
    if(i===2)return null; // 真题只在全书统计
    const list=(i===1?smallQuestions.filter(examType):i===3?shortAnswerQuestions:cases).filter(q=>q.chapterId===c.id);
    if(!list.length)return null;
    const points=q=>i===3?shortAnswerPoints(q):i===4?sum(q.rules.map(r=>r.points)):1;
    return 100*sum(list.map(q=>i===4?Math.min(points(q),Number(state.process?.[q.id]?.score)||0):isQuizMastered(q.id)?points(q):0))/sum(list.map(points));
  }
  function blend(a,b){return a==null?b:b==null?a:.75*a+.25*b}
  function group(cs,i){return weighted(cs,c=>metric(c,i))}
  function sideRound(h,i){const cs=chapters.filter(c=>hot(c.id)===h);return (i===3?blend(group(cs,3),group(cs,4)):group(cs,i))??0}
  function roundMetric(i){
    return average([true,false].map(h=>sideRound(h,i)));
  }
  function board(){
    const fmt=n=>Number(n.toFixed(1));
    let total=0,cap=0;
    const panels=[true,false].map(h=>{
      const cs=chapters.filter(c=>hot(c.id)===h);
      let value=0,max=0;
      const rows=[1,3,4].map((i,k)=>{
        const n=[10,30,10][k],v=group(cs,i),covered=cs.filter(c=>metric(c,i)!=null);
        const limit=n*(k===2?Number(v!=null):sum(covered.map(weight))/50);
        value+=(v||0)*limit/100;max+=limit;
        return `<div class="metal-row"><span>${[h?'单选':'判断','简答',h?'工艺分析':'工艺卡片'][k]} · ${n} 分</span><span class="metal-track"><i style="width:${v||0}%"></i></span><b>${v==null?'待补题':fmt(v*limit/100)+' / '+fmt(limit)}</b></div>`;
      }).join('');
      total+=value;cap+=max;
      return `<article><header><strong>${h?'热':'冷'}加工 <small>50 分</small></strong><b>复习 ${fmt(sectionProgress(i=>sideRound(h,i)))}%</b></header>${rows}</article>`;
    }).join('');
    $("#metalBoard").innerHTML=`<header><h2>考试掌握度</h2><strong>${fmt(total)} / ${fmt(cap)} <small>已覆盖分值</small></strong></header><div class="metal-grid">${panels}</div><details><summary>题库覆盖 ${fmt(cap)} / 100 分 · 查看折算规则</summary>冷热各 50 分，暂按小题 10、简答 30、工艺 10 分。小题和简答按章节权重折算，工艺按专项评分折算。空缺不计入分母，非预测成绩。复习进度按轮次加权，三轮真题仅计入全书总进度（15%），章节和冷热加工分区只统计一、二、四轮。四轮简答与工艺按 3∶1 分配，缺项时按已开放内容计算。新增题目后进度可能变化。<p>${chapters.map(c=>`${c.name} ${weight(c)}%`).join(' · ')}</p></details>`;
  }
  function tabs(){
    $("#metalTabs").innerHTML=topics.map((name,i)=>{
      const list=i<2?shortAnswerQuestions.filter(q=>kind(q)===i):cases.filter(q=>hot(q.chapterId)===(i===3));
      return `<button type="button" data-track="${i}" aria-pressed="${i===track}"><small>0${i+1}　${list.length?list.filter(q=>i<2?isQuizMastered(q.id):state.process?.[q.id]?.score!=null).length+' / '+list.length+(i<2?' 已掌握':' 已评分'):'待补题'}</small>${name}</button>`;
    }).join('');
    const log=$("#reciteAppReviews");if(log)log.hidden=track>1;
  }
  const safe=x=>escapeHtml(String(x??""));
  function gradeCase(q,d){
    const rows=d.rows||[];
    return q.rules.map(r=>{
      const match=text=>r.groups?.every(group=>group.some(word=>text.includes(word)))&&!r.reject?.some(word=>text.includes(word));
      if(r.field==="choice")return d.choice===q.correct;
      if(r.field==="order"){
        let n=-1;
        return r.steps.every(words=>(n=rows.findIndex((row,i)=>i>n&&words.some(w=>row.join(" ").includes(w))))>=0);
      }
      return r.field==="row"?rows.some(row=>match(row.join(" "))&&(!r.base||r.base.some(w=>row[2].includes(w)))):match((d.text||"").replace(/\s/g,""));
    });
  }
  function cardRows(rows,locked){
    return `<div class="metal-table"><table><thead><tr><th>工序号</th><th>工种</th><th>工序内容</th><th>定位基准</th></tr></thead><tbody>${rows.map((row,i)=>`<tr><td>${i+1}</td>${[0,1,2].map(j=>`<td>${locked?safe(row[j]):`<textarea aria-label="第${i+1}行${['工种','工序内容','定位基准'][j]}" data-cell="${i},${j}">${safe(row[j])}</textarea>`}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  }
  function renderCase(root){
    const heat=track===3;
    const bank=cases.filter(q=>hot(q.chapterId)===heat);
    if(heat){
      state.process??={};
      root.innerHTML='<iframe title="热加工工艺分析" style="width:100%;min-width:0;height:85vh;border:0;border-radius:16px"></iframe>';
      const frame=root.querySelector('iframe');
      frame.heatRead=()=>Object.fromEntries(bank.filter(x=>state.process[x.id]?.answer!=null).map(x=>[x.id.slice(8),state.process[x.id].answer]));
      frame.heatWrite=(values,keys)=>{
        for(const x of bank){
          const id=x.id.slice(8);
          if(!keys.includes(id))continue;
          if(values[id]==null)delete state.process[x.id];
          else state.process[x.id]={answer:values[id],score:Number(values[id]===x.answer)};
        }
        saveState(true);refreshComputedViews();
      };
      frame.src='heat170.html?v=217';frame.style.scrollMarginTop='94px';requestAnimationFrame(()=>frame.scrollIntoView({block:'start'}));
      return;
    }
    const q=currentCase==="preview2"?null:bank.find(q=>q.id===currentCase)||bank[0];
    state.process??={};
    const key=q?.id||"preview"+track;
    currentCase=key;
    const d=state.process[key]??={text:"",rows:Array.from({length:q?.lines||10},()=>["","",""]),order:heat&&q?shuffledIndexes(2):[0,1]};
    const locked=d.score!=null;
    const order=d.order;
    const images=heat?order:[0];
    const panel=q?.id==="cold211-disc"?"":q?`<select id="metalPick" aria-label="选择工艺题">${bank.map((item,i)=>`<option value="${safe(item.id)}" ${item===q?"selected":""}>${i+1} · ${safe(item.title)}</option>`).join("")}</select><p>${safe(q.prompt)}</p>`:`<h3>${topics[track]} · 作答预览</h3><p>正式题目待补充。可试填，草稿仅保存在本机，不计入进度。</p>`;
    if(!q?.code&&q?.id!=="cold211-disc")root.innerHTML=`<div class="metal-case">${panel}<div class="${heat?'metal-grid':''}">${images.map((n,i)=>`<div>${q?`<a href="${safe(q.images[n])}" target="_blank" rel="noopener"><img alt="${heat?'方案 '+ 'AB'[i]:'零件图'}，点击查看原图" src="${safe(q.images[n])}"></a>`:`<div class="metal-empty">${heat?'方案 '+'AB'[i]:'零件图'} · 待配图</div>`}${heat?`<label><input type="radio" name="metalChoice" value="${n}" ${d.choice===n?'checked':''} ${locked?'disabled':''}> 方案 ${'AB'[i]} 更合理</label>`:''}</div>`).join('')}</div>
    <label>${heat?'说明选择理由':'工艺分析'}<textarea id="metalText" ${locked?'readonly':''}>${safe(d.text)}</textarea></label>
    ${heat?'':cardRows(d.rows,locked)}<div class="metal-tools">${!heat&&!locked?'<button data-do="add">＋ 添加工序</button>':''}<button data-do="reset">重新作答</button>${!locked&&q?'<button data-do="grade">提交判分</button>':''}<small>本机自动保存</small></div>
    ${locked?`<section class="metal-feedback"><h3>得分 ${d.score} / ${sum(q.rules.map(r=>r.points))}</h3><p>按要点初判，请对照答案勾选或取消得分点。</p>${q.rules.map((r,i)=>`<label><input type="checkbox" data-rule="${i}" ${d.checks[i]?'checked':''}> ${safe(r.label)} · ${r.points} 分</label>`).join("")}<h3>参考答案 ${heat?'· 方案 '+'AB'[order.indexOf(q.correct)]:''}</h3><p>${safe(q.answer)}</p>${heat?'':cardRows(q.card,true)}</section>`:''}</div>`;
    if(q?.code||q?.id==="cold211-disc"){
      const paper=papers[0].find(x=>x.img===(q.code||"disc"));
      const steps=q.code==="shaft"?shaft:q.steps;
      const imageUrl=paper?"assets/"+paper.img+"158.jpg":"assets/"+q.code+"214.png";
      const caption=paper?.title||"试拟定图示零件的机械加工工艺过程。";
      const reference=()=>paper?explain(paper):'<div class="metal-table"><table><thead><tr><th>工序</th><th>工种</th><th>工序内容</th><th>定位基准</th></tr></thead><tbody>'+steps.map((r,i)=>'<tr><td>'+(i+1)+'</td>'+r.map(t=>'<td>'+t+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
      const select='<select id="metalPick" style="max-width:100%;width:100%" aria-label="冷加工题目">'+bank.map((t,n)=>'<option value="'+t.id+'" '+(t===q?'selected':'')+'>'+(n+1)+' / '+bank.length+'　'+t.title+(state.process[t.id]?.score!=null?' · '+state.process[t.id].score+' 分':'')+'</option>').join('')+'</select>';
      const blocks=steps?steps.map(([job,text,datum],j)=>({label:"第 "+(j+1)+" 道工序",html:"<strong>"+job+"</strong>　"+text.replace(/<br>/g,"　").replace(/\d+\. /g,"")+(datum?"<br>定位基准　"+datum.replace(/<br>/g,"　").trim():"")})):[
        "厚 20 mm，两面 Ra 0.8 μm，右端面对基准 A 的平行度为 0.02 mm。",
        "半精车 → 精车。先加工基准面 A，再以 A 定位加工另一端面。",
        "φ40 mm，上偏差 +0.025 mm，下偏差 0，Ra 3.2 μm。",
        "钻孔 → 粗镗 → 精镗。实心毛坯先钻出底孔。",
        "4 × φ10 mm，均布在 φ66 mm 分度圆上，相邻孔间隔 90°，Ra 1.6 μm。",
        "以端面和中心孔定位，分度加工。钻孔 → 粗铰 → 精铰。",
        "φ90 mm，上偏差 0，下偏差 −0.033 mm，Ra 0.8 μm。",
        "以中心孔和端面定位，半精车 → 精车外圆。"
      ].map((html,i)=>({label:q.rules[i].label,html}));
      const question={solutionBlocks:blocks};
      const r=d.selection??={order:shuffledIndexes(blocks.length),filled:[],activeSlot:0,mistakesBySlot:{},errors:0,status:"active"};
      const i=r.activeSlot;
      const available=r.order.filter(n=>n>=i);
      const slot=n=>renderReciteAnswerSlot(question,r,n);
      const legacy=!d.selectionStarted&&d.score!=null;
      root.innerHTML=`<div class="metal-case" id="disc211">${select}
      <div class="metal-tools"><h3>${q.title} · 20 分</h3><button data-do="blank">空白工序卡</button></div>
      <p>${caption}</p>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,360px),1fr));gap:16px;align-items:start">
      <a href="${imageUrl}" target="_blank" rel="noopener"><img style="width:100%;max-height:420px;object-fit:contain" src="${imageUrl}" alt="零件原图，点击放大"></a>
      <section><div class="sa-board-heading"><h3>${locked?'本次得分':'已填 '+i+' / 8'}</h3><span>${locked?d.score:20-r.errors} / 20 分</span></div>
      ${locked?'':'<p>选对自动填入，选错扣 1 分。按参考答案顺序填写。</p>'}
      ${locked?'':`<ol class="sa-answer-board" aria-live="polite">${slot(i)}</ol>`}
      ${i?`<details ${locked?'open':''}><summary style="cursor:pointer">已填答案（${i}）</summary><ol class="sa-answer-board">${r.filled.map(slot).join('')}</ol></details>`:''}
      ${legacy?'<p>已保留此前的自评分，重新作答可使用选块填空。</p>':''}
      </section></div>
      ${locked?`<section class="metal-feedback">${reference()}</section>`:`<div class="sa-bank-wrap"><div class="sa-bank-heading"><h3>选择答案块</h3><span>${blocks[i].label} · 第 ${i+1} 空</span></div>
      <div class="sa-answer-bank">${available.map(n=>{const wrong=r.lastWrong?.choice===n;return `<button type="button" class="sa-answer-choice ${wrong?'is-wrong':''}" data-disc-choice="${n}"><span class="${wrong?'sa-choice-x':'sa-choice-mark'}">${wrong?'×':'选'}</span><span class="sa-choice-copy">${blocks[n].html}</span></button>`}).join('')}</div></div>`}
      <div class="metal-tools"><button data-do="reset">重新作答</button><small>本机自动保存</small></div></div>`;
      root.querySelector("#metalPick").onchange=e=>{currentCase=e.target.value;renderRecitePanel()};
      root.onclick=e=>{
        const b=e.target.closest('button');if(!b)return;
        if(b.dataset.do==="blank"){currentCase="preview2";renderRecitePanel();return}
        if(b.dataset.do==="reset"){if(!confirm("重新作答并清空本题得分？"))return;delete state.process[key]}
        else{
          const n=Number(b.dataset.discChoice);if(locked||!available.includes(n))return;
          d.selectionStarted=true;
          if(n===i){r.filled.push(i);r.activeSlot++;r.lastWrong=null}
          else{r.errors++;r.mistakesBySlot[i]=(r.mistakesBySlot[i]||0)+1;r.lastWrong={slot:i,choice:n}}
          if(r.errors>=20||r.activeSlot===blocks.length){d.score=Math.max(0,20-r.errors);r.status=d.score?'done':'failed'}
        }
        saveState(true);renderRecitePanel();refreshComputedViews();
        const focus=root.querySelector('.sa-answer-slot.is-active,.metal-feedback');
        if(focus)focus.scrollIntoView({block:"nearest"});
      };
      return;
    } else if(!heat&&!q)root.insertAdjacentHTML("afterbegin",'<div class="metal-tools"><button data-do="disc">返回圆盘真题</button></div>');

    root.oninput=e=>{
      const t=e.target;
      if(t.id==="metalText")d.text=t.value;
      else if(t.name==="metalChoice")d.choice=Number(t.value);
      else if(t.dataset.cell){const [i,j]=t.dataset.cell.split(",");d.rows[i][j]=t.value}
      else return;
      saveState(true);
    };
    function update(){
      if(d.checks)d.score=sum(q.rules.map((r,i)=>d.checks[i]?r.points:0));
      saveState(true);renderRecitePanel();refreshComputedViews();
    }
    root.onchange=e=>{
      const t=e.target;
      if(t.id==="metalPick"){currentCase=t.value;renderRecitePanel()}
      if(t.dataset.rule!=null){d.checks[t.dataset.rule]=t.checked;update()}
    };
    root.onclick=e=>{
      const action=e.target.dataset.do;
      if(!action)return;
      if(action==="blank"||action==="disc"){currentCase=action==="blank"?"preview2":"cold211-disc";renderRecitePanel();return}
      if(action==="reset"){if(!confirm("清空本次作答及评分？"))return;delete state.process[key];delete d.checks}
      if(action==="add")d.rows.push(["","",""]);
      if(action==="grade"){
        if(heat&&(d.choice==null||!d.text.trim())||!heat&&!d.rows.some(row=>row.some(v=>v.trim())))return showToast("请先完成作答");
        d.checks=gradeCase(q,d);
      }
      update();
      if(action==="add")root.querySelectorAll("[data-cell]")[3*d.rows.length-3].focus();
      if(action==="grade")$(".metal-feedback").scrollIntoView({block:"nearest"});
    };
  }
  document.addEventListener("click",e=>{
    const t=e.target.closest("[data-track],[data-practice],[data-key-chapter]");
    if(!t)return;
    if(t.dataset.keyChapter){
      practice="exam";
      ui.quiz={...createQuizUi(),pool:"key",chapter:t.dataset.keyChapter,type:"single"};
      renderQuizPanel();
      return;
    }
    if(t.dataset.practice){practice=t.dataset.practice;ui.quiz={...createQuizUi(),pool:ui.quiz.pool,chapter:ui.quiz.chapter};renderQuizPanel();return}
    if(+t.dataset.track===track)return;
    if(ui.recite.session&&!ui.recite.session.finished&&!confirm("切换专项会结束当前抽背，继续吗？"))return;
    track=+t.dataset.track;currentCase="";ui.recite=createReciteUi();renderRecitePanel();
  });

  let saveTimer = null;
  let toastTimer = null;

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  function quizIdentityText(html) {
    return String(html || "")
      .replace(/<[^>]*>/g, "")
      .replace(/&nbsp;|&#160;/gi, " ")
      .replace(/&[a-z]+;|&#\d+;/gi, "")
      .replace(/[（(]\s*\d+(?:\.\d+)?\s*分\s*[）)]/g, "")
      .replace(/[\s\u3000]+/g, "")
      .replace(/[，。；：、？！,.!?;:'"“”‘’（）()【】\[\]—\-]/g, "")
      .toLowerCase();
  }

  function stableQuizTextHash(text) {
    let left = 0x811c9dc5;
    let right = 0x9e3779b9;
    for (let index = 0; index < text.length; index += 1) {
      const code = text.charCodeAt(index);
      left = Math.imul(left ^ code, 0x01000193);
      right ^= code + Math.imul(right << 6, 0x9e3779b1) + (right >>> 2);
      right = Math.imul(right, 0x85ebca6b);
      right ^= right >>> 13;
    }
    return `${(left >>> 0).toString(36).padStart(7, "0")}${(right >>> 0).toString(36).padStart(7, "0")}`;
  }

  function quizRecordKey(questionOrId) {
    const question = typeof questionOrId === "string" ? quizQuestionById.get(questionOrId) : questionOrId;
    if (!question) return String(questionOrId || "");
    if (typeof question.progressKey === "string" && question.progressKey) return question.progressKey;
    if (question.type === "short") {
      return `short-v1:${question.chapterId}:${stableQuizTextHash(quizIdentityText(question.promptHtml))}`;
    }
    return question.id;
  }

  function normaliseQuizRecord(record) {
    const attempts = Math.max(0, Math.round(Number(record.attempts) || 0));
    const correct = clamp(Math.round(Number(record.correct) || 0), 0, attempts);
    const wrong = clamp(Math.round(Number(record.wrong) || 0), 0, attempts);
    const weak = Boolean(record.weak) && attempts > 0;
    return {
      attempts,
      correct,
      wrong,
      weak,
      retryStreak: weak ? clamp(Math.round(Number(record.retryStreak) || 0), 0, 2) : 0,
      lastCorrect: typeof record.lastCorrect === "boolean" ? record.lastCorrect : null,
      lastAttemptAt: typeof record.lastAttemptAt === "string" ? record.lastAttemptAt : "",
      masteredAt: typeof record.masteredAt === "string" ? record.masteredAt : "",
      clearedAt: typeof record.clearedAt === "string" ? record.clearedAt : ""
    };
  }

  function stateKey(studentId) {
    return `${COLLECTION_NAME}-progress-v1-${studentId}`;
  }

  function loadAccounts() {
    try {
      const parsed = JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || "{}");
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch {
      return {};
    }
  }

  function persistAccounts() {
    localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
  }

  function normalizeStudentId(value) {
    return String(value || "").trim().toUpperCase();
  }

  function isValidStudentId(studentId) {
    return /^[A-Z0-9_-]{4,24}$/.test(studentId);
  }

  function defaultNickname(studentId) {
    return `金属工艺·${studentId.slice(-4)}`;
  }

  function renderSavedAccounts() {
    const wrap = $("#savedAccountsWrap");
    const list = $("#savedAccountList");
    if (!wrap || !list) return;

    const saved = Object.values(accounts).sort((a, b) => {
      return String(b.lastSeenAt || "").localeCompare(String(a.lastSeenAt || ""));
    });

    wrap.hidden = saved.length === 0;
    list.innerHTML = "";
    saved.forEach((account) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "saved-account";
      button.textContent = `${account.nickname} · ${maskedStudentId(account.studentId)}`;
      button.title = `学号 ${account.studentId}`;
      button.addEventListener("click", () => enterAccount(account.studentId));
      list.appendChild(button);
    });
  }

  function maskedStudentId(studentId) {
    if (studentId.length <= 6) return studentId;
    return `${studentId.slice(0, 3)}…${studentId.slice(-3)}`;
  }

  function renderAccountIdentity() {
    const account = accounts[activeStudentId];
    if (!account) return;
    $("#accountNickname").textContent = account.nickname;
    $("#accountStudentId").textContent = account.studentId;
    $("#accountAvatar").textContent = Array.from(account.nickname)[0] || "金";
  }

  function showAccountGate(message = "") {
    $("#accountGate").hidden = false;
    $("#appShell").hidden = true;
    const error = $("#accountError");
    if (error) error.textContent = message;
    renderSavedAccounts();
  }

  function createOrOpenAccount(rawId) {
    const studentId = normalizeStudentId(rawId);
    const error = $("#accountError");

    if (!isValidStudentId(studentId)) {
      error.textContent = "学号需为 4—24 位数字或字母，可包含下划线和短横线。";
      $("#studentIdInput").focus();
      return;
    }

    error.textContent = "";
    if (!accounts[studentId]) {
      accounts[studentId] = {
        studentId,
        nickname: defaultNickname(studentId),
        createdAt: new Date().toISOString(),
        lastSeenAt: new Date().toISOString()
      };
      persistAccounts();
    }
    enterAccount(studentId);
  }

  function enterAccount(studentId) {
    const account = accounts[studentId];
    if (!account) return;

    activeStudentId = studentId;
    account.lastSeenAt = new Date().toISOString();
    persistAccounts();
    localStorage.setItem(ACTIVE_ACCOUNT_KEY, studentId);

    $("#accountGate").hidden = true;
    $("#appShell").hidden = false;
    $("#accountError").textContent = "";
    $("#studentIdInput").value = "";

    track=0;practice="exam";currentCase="";ui.recite=createReciteUi();state = loadProgressState();
    ui.quiz = createQuizUi();
    saveState(true);
    renderAccountIdentity();
    renderApplication();

    const requestedPanel = location.hash.replace("#", "");
    const keyChapter = new URLSearchParams(location.search).get("keyChapter");
    if (requestedPanel === "quiz" && /^ch0[234]$/.test(keyChapter)) {
      Object.assign(ui.quiz, { pool: "key", chapter: keyChapter, type: "single" });
    }
    switchPanel(Object.prototype.hasOwnProperty.call(ROUND_INFO, requestedPanel) || requestedPanel === "dashboard" || requestedPanel === "announcements" || requestedPanel === "chapters" || requestedPanel === "quiz" || requestedPanel === "questions" || requestedPanel === "exams" || requestedPanel === "recite"
      ? requestedPanel
      : "dashboard", false);
  }

  function logoutAccount() {
    if (activeStudentId) saveState(true);
    activeStudentId = "";
    state = null;
    ui.quiz = createQuizUi();
    localStorage.removeItem(ACTIVE_ACCOUNT_KEY);
    closeAccountMenu();
    showAccountGate("");
    $("#studentIdInput").focus();
  }

  function createDefaultState() {
    const r1 = {};
    const r2 = {};
    const r4 = {};
    const r4Key = {};

    chapters.forEach((chapter) => {
      r1[chapter.id] = false;
      r4[chapter.id] = 0;
      r4Key[chapter.id] = 0;
      r2[chapter.id] = {};
      questionTypes.forEach((type) => {
        r2[chapter.id][type.id] = 0;
      });
    });

    const r3 = {};
    exams.forEach((exam) => {
      r3[exam.id] = { questions: [], done: false, score: "", total: "", completedAt: "" };
    });

    return {
      version: STATE_VERSION,
      r1,
      r2,
      r3,
      r4,
      r4Key,
      reviews: {},
      quiz: { records: {}, recordKeyVersion: QUIZ_RECORD_KEY_VERSION },
      history: {},
      updatedAt: ""
    };
  }

  function loadProgressState() {
    const fallback = createDefaultState();
    try {
      const raw = localStorage.getItem(stateKey(activeStudentId));
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      const merged = mergeProgressState(parsed, fallback);
      if (!(Number(parsed && parsed.quiz && parsed.quiz.recordKeyVersion) >= QUIZ_RECORD_KEY_VERSION)) {
        // Persist the one-time key migration immediately. Otherwise closing before
        // any other edit would leave only legacy keys and a later bank update
        // could not connect them to the renamed questions.
        localStorage.setItem(stateKey(activeStudentId), JSON.stringify(merged));
      }
      return merged;
    } catch {
      return fallback;
    }
  }

  function mergeProgressState(raw, fallback = createDefaultState()) {
    if (!raw || typeof raw !== "object") return fallback;

    const merged = createDefaultState();
    const sourceVersion = Number(raw.version) || 1;
    chapters.forEach((chapter) => {
      const wasCompleted = Boolean(raw.r1 && raw.r1[chapter.id]);
      // 只应用旧存档尚未经历过的默认勾选，保留其余章节的手动选择。
      const completedSince = Number(chapter.r1.completedSince) || 2;
      merged.r1[chapter.id] = wasCompleted || (sourceVersion < completedSince && Boolean(chapter.r1.completed));
      merged.r4[chapter.id] = clamp(Number(raw.r4 && raw.r4[chapter.id]) || 0, 0, 100);
      merged.r4Key[chapter.id] = clamp(Number(raw.r4Key && raw.r4Key[chapter.id]) || 0, 0, 100);

      questionTypes.forEach((type) => {
        const total = chapter.r2[type.id].total;
        const key = chapter.id + "-" + type.id;
        const count = raw.reviews?.[key];
        if (Number.isSafeInteger(count) && count > 0) merged.reviews[key] = count;
        const rawValue = raw.r2 && raw.r2[chapter.id] && raw.r2[chapter.id][type.id];
        merged.r2[chapter.id][type.id] = Math.round(clamp(Number(rawValue) || 0, 0, total));
      });
    });

    exams.forEach((exam) => {
      const source = raw.r3 && raw.r3[exam.id] ? raw.r3[exam.id] : {};
      const questions = restoreQuestions(exam,source);
      merged.r3[exam.id] = { questions,
        done: questions.length === exam.keys.length,
        score: source.score === 0 || source.score ? String(source.score) : "",
        total: source.total === 0 || source.total ? String(source.total) : "",
        completedAt: typeof source.completedAt === "string" ? source.completedAt : ""
      };
    });

    if (raw.history && typeof raw.history === "object") {
      Object.entries(raw.history).forEach(([dateKey, entry]) => {
        if (!isDateKey(dateKey) || !entry || typeof entry !== "object") return;
        const values = {};
        chapters.forEach((chapter) => {
          values[chapter.id] = clamp(Number(entry.values && entry.values[chapter.id]) || 0, 0, 100);
        });
        const bigValues = {};
        const keyValues = {};
        chapters.forEach((chapter) => {
          bigValues[chapter.id] = clamp(Number(entry.bigValues && entry.bigValues[chapter.id]) || 0, 0, 100);
          keyValues[chapter.id] = clamp(Number(entry.keyValues && entry.keyValues[chapter.id]) || 0, 0, 100);
        });
        merged.history[dateKey] = {
          values,
          bigValues,
          keyValues,
          average: clamp(Number(entry.average) || 0, 0, 100),
          at: typeof entry.at === "string" ? entry.at : ""
        };
      });
    }

    if (raw.quiz && raw.quiz.records && typeof raw.quiz.records === "object") {
      Object.entries(raw.quiz.records).forEach(([recordKey, record]) => {
        if (!recordKey || !record || typeof record !== "object") return;
        // Keep records even when the current bank no longer contains that question.
        merged.quiz.records[recordKey] = normaliseQuizRecord(record);
      });
    }
    merged.quiz.recordKeyVersion = QUIZ_RECORD_KEY_VERSION;

    // One-time migration from ordinal IDs to content-based keys. Later bank edits
    // use the stable key directly, so an old ordinal alias can never be reassigned.
    if (!(Number(raw.quiz && raw.quiz.recordKeyVersion) >= QUIZ_RECORD_KEY_VERSION)) {
      shortAnswerQuestions.forEach((question) => {
        const legacyRecord = merged.quiz.records[question.id];
        if (!legacyRecord) return;
        const stableKey = quizRecordKey(question);
        const currentRecord = merged.quiz.records[stableKey];
        if (!currentRecord || String(legacyRecord.lastAttemptAt || "") > String(currentRecord.lastAttemptAt || "")) {
          merged.quiz.records[stableKey] = { ...legacyRecord };
        }
      });
    }

    merged.paper158=raw.paper158||{};merged.process=raw.process && typeof raw.process==="object"?raw.process:{};
    merged.updatedAt = typeof raw.updatedAt === "string" ? raw.updatedAt : "";
    return merged;
  }

  function saveState(immediate = false) {
    if (!state || !activeStudentId) return;
    clearTimeout(saveTimer);

    const commit = () => {
      state.updatedAt = new Date().toISOString();
      localStorage.setItem(stateKey(activeStudentId), JSON.stringify(state));
    };

    if (immediate) {
      commit();
    } else {
      saveTimer = setTimeout(commit, 150);
    }
  }

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, Number(value) || 0));
  }

  function average(values) {
    if (!values.length) return 0;
    return values.reduce((sum, value) => sum + Number(value || 0), 0) / values.length;
  }

  function formatPercent(value) {
    return `${Math.round(clamp(value, 0, 100))}%`;
  }

  function round1Progress() {
    return roundMetric(0);
  }

  function questionPointConfig(typeConfig, typeId, total) {
    if (Array.isArray(typeConfig.pointsByQuestion)) {
      const rawPoints = typeConfig.pointsByQuestion.slice(0, total);
      const points = rawPoints.map((value) => {
        if (value === null || value === undefined || value === "") return null;
        const number = Number(value);
        return Number.isFinite(number) && number >= 0 ? number : null;
      });
      const configuredCount = points.filter((value) => value !== null).length;
      const configured = points.length === total && configuredCount === total;
      return {
        pointsEach: null,
        pointsByQuestion: configuredCount > 0 ? points : null,
        configuredCount,
        maxPoints: points.reduce((sum, value) => sum + (value === null ? 0 : value), 0),
        configured
      };
    }

    const raw = typeConfig.pointsEach !== undefined
      ? typeConfig.pointsEach
      : content.round2Scoring && content.round2Scoring[typeId];
    if (raw === null || raw === undefined || raw === "") {
      return { pointsEach: null, pointsByQuestion: null, maxPoints: 0, configured: false };
    }
    const value = Number(raw);
    const configured = Number.isFinite(value) && value >= 0;
    return {
      pointsEach: configured ? value : null,
      pointsByQuestion: null,
      maxPoints: configured ? total * value : 0,
      configured
    };
  }

  function formatPoints(value) {
    const rounded = Math.round(Number(value || 0) * 100) / 100;
    return Number.isInteger(rounded)
      ? String(rounded)
      : rounded.toFixed(2).replace(/0+$/, "").replace(/\.$/, "");
  }

  function questionStatsForType(chapter, type) {
    const typeConfig = chapter.r2[type.id];
    const total = Number(typeConfig.total) || 0;
    const solved = quizMasteredCount(chapter.id, type.id);
    const pointConfig = questionPointConfig(typeConfig, type.id, total);
    const earnedPoints = type.id === "short"
      ? shortAnswerQuestions
        .filter((question) => question.chapterId === chapter.id && isQuizMastered(question.id))
        .reduce((sum, question) => sum + shortAnswerPoints(question), 0)
      : total ? pointConfig.maxPoints * solved / total : 0;
    return {
      total,
      solved,
      pointsEach: pointConfig.pointsEach,
      pointsByQuestion: pointConfig.pointsByQuestion,
      pointsConfigured: pointConfig.configured,
      maxPoints: pointConfig.maxPoints,
      earnedPoints
    };
  }

  function quizRecordFor(questionId) {
    return state.quiz.records[quizRecordKey(questionId)] || null;
  }

  function isQuizMastered(questionId) {
    const record = quizRecordFor(questionId);
    return Boolean(record && record.attempts > 0 && !record.weak);
  }

  function shortAnswerPoints(question) {
    const configured = chapters.find((chapter) => chapter.id === question.chapterId)?.r2.short.pointsByQuestion;
    const sourceNumber = Number(question.source?.number) || 1;
    const configuredPoints = Array.isArray(configured) ? Number(configured[sourceNumber - 1]) : Number.NaN;
    if (configuredPoints > 0) return configuredPoints;
    const promptPoints = Number((String(question.promptHtml || "").match(/(\d+)\s*分/) || [])[1]);
    return promptPoints > 0 ? promptPoints : 5;
  }

  function shortAnswerStats(chapterId = "all",source=shortAnswerQuestions) {
    const scoped = chapterId === "all"
      ? source
      : source.filter((question) => question.chapterId === chapterId);
    const stats = scoped.reduce((result, question) => {
      const record = quizRecordFor(question.id);
      const points = shortAnswerPoints(question);
      result.maxPoints += points;
      if (!record || record.attempts === 0) {
        result.unseen += 1;
      } else if (record.weak) {
        result.weak += 1;
      } else {
        result.mastered += 1;
        result.earnedPoints += points;
      }
      result.total += 1;
      return result;
    }, { total: 0, mastered: 0, weak: 0, unseen: 0, maxPoints: 0, earnedPoints: 0 });
    stats.progress = stats.total ? stats.mastered / stats.total * 100 : 0;
    return stats;
  }

  function smallQuestionPoints(question) {
    const chapter = chapters.find((item) => item.id === question.chapterId);
    const typeId = quizCatalogType(question.type);
    const typeConfig = chapter?.r2?.[typeId];
    const raw = typeConfig?.pointsEach ?? content.round2Scoring?.[typeId];
    const points = Number(raw);
    return Number.isFinite(points) && points >= 0 ? points : 0;
  }

  function quizCatalogType(typeId) {
    return typeId === "single" || typeId === "multiple" ? "choice" : typeId;
  }

  function quizMasteredCount(chapterId, typeId) {
    return quizQuestions.filter((question) => (
      question.chapterId === chapterId &&
      quizCatalogType(question.type) === typeId &&
      isQuizMastered(question.id)
    )).length;
  }

  function questionTotalsForChapter(chapter) {
    let total = 0;
    let solved = 0;
    let maxPoints = 0;
    let earnedPoints = 0;
    let hasUnconfiguredPoints = false;
    smallQuestionTypes.forEach((type) => {
      const stats = questionStatsForType(chapter, type);
      total += stats.total;
      solved += stats.solved;
      maxPoints += stats.maxPoints;
      earnedPoints += stats.earnedPoints;
      if (stats.total > 0 && !stats.pointsConfigured) hasUnconfiguredPoints = true;
    });
    return { total, solved, maxPoints, earnedPoints, hasUnconfiguredPoints };
  }

  function questionTotals() {
    return chapters.reduce((sum, chapter) => {
      const chapterStats = questionTotalsForChapter(chapter);
      sum.total += chapterStats.total;
      sum.solved += chapterStats.solved;
      sum.maxPoints += chapterStats.maxPoints;
      sum.earnedPoints += chapterStats.earnedPoints;
      sum.hasUnconfiguredPoints ||= chapterStats.hasUnconfiguredPoints;
      return sum;
    }, { total: 0, solved: 0, maxPoints: 0, earnedPoints: 0, hasUnconfiguredPoints: false });
  }

  function round2Progress() {
    return roundMetric(1);
  }

  function completedPoints(exam) {
    const checked = new Set(state.r3[exam.id].questions);
    return exam.points.reduce((sum, group, i) =>
      sum + group.reduce((s, points, j) => s + (checked.has(i+"-"+(j+1)) ? points : 0), 0), 0);
  }
  function examPercent(value) { return Number(value.toFixed(1)) + "%"; }
  function round3Progress() {
    return 100 * exams.reduce((sum, exam) => sum + completedPoints(exam), 0) / 200;
  }

  function round4BigProgress() {
    return shortAnswerStats().progress;
  }

  function round4Progress() {
    return roundMetric(3);
  }

  function chapterRecitationProgress(chapter) {
    return blend(metric(chapter,3),metric(chapter,4))??0;
  }

  function sectionProgress(getScore) {
    let total = 0, weight = 0;
    for (const [i, round] of [[0, ROUND_INFO.r1], [1, ROUND_INFO.r2], [3, ROUND_INFO.r4]]) {
      const score = getScore(i);
      if (score == null) continue;
      total += score * round.weight;
      weight += round.weight;
    }
    return weight ? total / weight : 0;
  }

  function chapterProgress(chapter) {
    return sectionProgress(i=>i===3 ? blend(metric(chapter,3),metric(chapter,4)) : metric(chapter,i));
  }

  function questionChapterProgress(chapter) {
    return metric(chapter,1)??0;
  }

  function reviewRows() {
    const rows = [];
    for (const chapter of chapters) for (const type of questionTypes) {
      const big = type.id === "short";
      const questions = (big ? shortAnswerQuestions : smallQuestions).filter(q =>
        q.chapterId === chapter.id && quizCatalogType(q.type) === type.id);
      if (!questions.length) continue;
      const key = chapter.id + "-" + type.id;
      const floor = Number(questions.every(q => isQuizMastered(q.id)));
      const count = Math.max(floor, state.reviews[key] || 0);
      const bonus = Math.max(0, count - 1) * (big ? 1 : 0.5);
      rows.push({ key, big, floor, count, bonus, size: questions.length,
        label: chapter.id.slice(2) + " " + chapter.name + " · " + type.label });
    }
    return rows;
  }

  function renderReviews(rows, base, bonus, casting) {
    let line = $("#repeatSummary");
    if (!line) {
      line = document.createElement("div");
      line.id = "repeatSummary";
      $("#progressDetail").after(line);
      $(".sidebar-rule p").textContent = "总进度 = 一轮 20% + 二轮 20% + 三轮 15% + 四轮 45% + 复刷奖励";
    }
    line.textContent = "基础 " + base + "%　复刷 +" + bonus + "%　特种铸造 +" + Number(casting.toFixed(2)) + "%（已计入总进度）";
    for (const big of [false, true]) {
      const root = $(big ? "#reciteApp" : "#quizApp");
      let box = $("#" + root.id + "Reviews");
      if (!box) {
        box = document.createElement("details");
        box.className = "repeat-log";
        box.id = root.id + "Reviews";
        box.innerHTML = '<summary>资料回顾 · 复刷打卡 <strong></strong></summary><p></p><div aria-live="polite"></div>';
        root.before(box);
        box.addEventListener("click", event => {
          const btn = event.target.closest("button[data-repeat]");
          if (!btn || !state) return;
          const row = reviewRows().find(r => r.key === btn.dataset.repeat);
          if (!row) return;
          state.reviews[row.key] = Math.max(row.floor, row.count + Number(btn.value));
          saveState(true);
          refreshComputedViews();
          const buttons = box.querySelectorAll('[data-repeat="' + row.key + '"]');
          (btn.value === "-1" && !buttons[0].disabled ? buttons[0] : buttons[1]).focus({preventScroll:true});
        });
      }
      const list = rows.filter(r => r.big === big);
      box.hidden = !list.length;
      $("strong", box).textContent = "本轮已加 " + list.reduce((sum,r) => sum+r.bonus,0) + "%";
      $("p", box).textContent = "按章、按题型记录。全部掌握算首刷，纸质练习可手动记。此后每刷完一遍，点“再刷一次”，总进度加 " + (big ? 1 : 0.5) + " 个百分点。总进度可超过 100%，每遍都加，不影响原题得分。";
      $("div", box).innerHTML = list.map(r =>
        '<div class="repeat-row"><div><b>' + r.label + '</b><small>' + r.size + ' 题 · 已刷 ' + r.count + ' 遍 · +' + r.bonus +
        '%</small></div><button type="button" data-repeat="'+r.key+'" value="-1" aria-label="撤销一次 '+r.label+'" '+(r.count<=r.floor?'disabled':'')+'>撤销</button><button type="button" data-repeat="'+r.key+'" value="1" aria-label="'+r.label+' 打卡">'+(r.count?'再刷一次':'记首刷')+'</button></div>'
      ).join("");
    }
  }



  function overallProgress() {
    return (
      round1Progress() * ROUND_INFO.r1.weight +
      round2Progress() * ROUND_INFO.r2.weight +
      round3Progress() * ROUND_INFO.r3.weight +
      round4Progress() * ROUND_INFO.r4.weight
    );
  }

  function dateKey(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  function isDateKey(value) {
    return /^\d{4}-\d{2}-\d{2}$/.test(value);
  }

  function offsetDate(days) {
    const date = new Date();
    date.setHours(12, 0, 0, 0);
    date.setDate(date.getDate() + days);
    return date;
  }

  function parseCalendarDate(value) {
    const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(value || ""));
    if (!match) return null;
    return new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]), 12, 0, 0, 0);
  }

  function daysUntilExam(now = new Date()) {
    if (!EXAM_DATE) return null;
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12, 0, 0, 0);
    return Math.round((EXAM_DATE - today) / 86400000);
  }

  function renderExamCountdown(now) {
    const value = $("#examCountdownValue");
    const kicker = $("#examCountdownKicker");
    const label = $("#examCountdownLabel");
    const container = $("#examCountdown");
    if (!value || !kicker || !label || !container) return;

    container.classList.remove("is-urgent", "is-past");
    if (!EXAM_DATE) {
      kicker.textContent = "FINAL EXAM";
      value.textContent = "未设置";
      label.textContent = "请配置考试日期";
      return;
    }

    kicker.textContent = `FINAL EXAM · ${[
      EXAM_DATE.getFullYear(),
      String(EXAM_DATE.getMonth() + 1).padStart(2, "0"),
      String(EXAM_DATE.getDate()).padStart(2, "0")
    ].join(".")}`;

    const days = daysUntilExam(now);
    if (days > 0) {
      value.textContent = `D-${days}`;
      label.textContent = `距离期末考试 ${days} 天`;
      container.classList.toggle("is-urgent", days <= 14);
    } else if (days === 0) {
      value.textContent = "D-DAY";
      label.textContent = "今天期末考试，稳住节奏";
      container.classList.add("is-urgent");
    } else {
      value.textContent = "已结束";
      label.textContent = `考试日期已过去 ${Math.abs(days)} 天`;
      container.classList.add("is-past");
    }
  }

  function historyEntriesDescending() {
    return Object.entries(state.history)
      .sort(([dateA], [dateB]) => dateB.localeCompare(dateA));
  }

  function checkinStreak() {
    let cursor = 0;
    if (!state.history[dateKey()]) cursor = -1;
    let streak = 0;

    while (state.history[dateKey(offsetDate(cursor))]) {
      streak += 1;
      cursor -= 1;
    }
    return streak;
  }

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function resourceLink(path, label) {
    if (!path) return '<span class="resource-pending">待录入</span>';
    return `<a class="resource-link" href="${escapeHtml(path)}" target="_blank" rel="noopener">${escapeHtml(label)} ↗</a>`;
  }

  function miniResource(path, label) {
    if (!path) return "";
    if (path.endsWith("/第03章_压力加工/选择题/选择题.pdf")) {
      const folder = path.slice(0, path.lastIndexOf("/") + 1);
      return [["多选15题.pdf", "多选 PDF"], ["单选15题.pdf", "单选 PDF"], ["选择题.pdf?v=press15", "合订 PDF"]]
        .map(([file, title]) => miniResource(folder + file, title)).join(" ");
    }
    if (path.endsWith("/第04章_焊接/选择题/选择题.pdf")) {
      const folder = path.slice(0, path.lastIndexOf("/") + 1);
      return [["单选15题.pdf", "单选 PDF"], ["多选15题.pdf", "多选 PDF"], ["选择题.pdf?v=a5c429f", "合订 PDF"]]
        .map(([file, title]) => miniResource(folder + file, title)).join(" ");
    }
    return `<a class="mini-resource" href="${escapeHtml(path)}" target="_blank" rel="noopener">${escapeHtml(label)}</a>`;
  }

  function renderApplication() {
    const now = new Date();
    renderExamCountdown(now);
    $("#todayDate").textContent = new Intl.DateTimeFormat("zh-CN", {
      year: "numeric",
      month: "long",
      day: "numeric",
      weekday: "long"
    }).format(now);
    renderDashboard();
    renderChapterList();
    renderQuestionFiltersAndCards();
    renderExamCards();mountPaper();
    renderRecitePanel();
    renderQuizPanel();
    applyQuestionFilters();
    refreshComputedViews();
  }

  function renderDashboard() {
    $("#roundOverviewList").innerHTML = Object.entries(ROUND_INFO).map(([round, info]) => `
      <div class="round-row">
        <div class="round-row-label">
          <strong>${info.label} · ${info.detail}</strong>
          <span>权重 ${Math.round(info.weight * 100)}%</span>
        </div>
        <div class="round-track"><div class="round-fill ${info.tone}" data-round-fill="${round}"></div></div>
        <div class="round-value" data-round-value="${round}">0%</div>
      </div>
    `).join("");
  }

  function renderChapterList() {
    const grid = $("#chapterGrid");
    grid.innerHTML = chapters.filter(c=>!c.r1.excluded).map((chapter, index) => {
      const typeCards = smallQuestionTypes.map((type) => {
        const total = chapter.r2[type.id].total;
        const typeStats = questionStatsForType(chapter, type);
        const current = typeStats.solved;
        const percent = total ? current / total * 100 : 0;
        const texLink = miniResource(chapter.r2[type.id].texFile, "TeX");
        const pdfLink = miniResource(chapter.r2[type.id].pdfFile, "PDF");
        const pointRule = total === 0
          ? "尚未收录题目"
          : !typeStats.pointsConfigured
            ? typeStats.maxPoints > 0
              ? `已配置 ${formatPoints(typeStats.maxPoints)} 分 · 待补齐`
              : "分值待设置"
            : typeStats.pointsByQuestion
              ? `题分：${typeStats.pointsByQuestion.map(formatPoints).join(" + ")} 分`
              : `${formatPoints(typeStats.pointsEach)} 分/题`;
        const maxPointText = total === 0
          ? "共 0 分"
          : !typeStats.pointsConfigured
            ? typeStats.maxPoints > 0
              ? `已知 ${formatPoints(typeStats.maxPoints)} 分`
              : "—"
            : `共 ${formatPoints(typeStats.maxPoints)} 分`;
        const linkBlock = texLink || pdfLink
          ? `<div class="question-type-links">${texLink}${pdfLink}</div>`
          : "";

        return `
          <div class="type-progress-card" data-chapter-type="${chapter.id}-${type.id}">
            <div class="type-progress-head">
              <b><i class="type-dot" style="background:${type.color}"></i>${type.label}</b>
              <span class="type-count" data-chapter-type-count="${chapter.id}-${type.id}">0 / ${total} 题</span>
            </div>
            <div class="thin-track">
              <div class="thin-fill" style="width:${percent}%;background:${type.color}" data-chapter-type-fill="${chapter.id}-${type.id}"></div>
            </div>
            <div class="type-progress-bottom">
              <span data-chapter-type-percent="${chapter.id}-${type.id}">${formatPercent(percent)}</span>
              <span class="auto-count-note">刷题后自动统计</span>
            </div>
            <div class="type-point-summary">
              <span data-type-point-rule="${chapter.id}-${type.id}">${pointRule}</span>
              <b data-type-max-points="${chapter.id}-${type.id}">${maxPointText}</b>
            </div>
            ${linkBlock}
          </div>
        `;
      }).join("");
      const recitationStats = shortAnswerStats(chapter.id);

      return `
        <details class="chapter-card" data-chapter-card="${chapter.id}" data-search="${escapeHtml(`${chapter.number} ${chapter.name} ${chapter.focus.join(" ")}`.toLowerCase())}" ${index === 0 ? "open" : ""}>
          <summary class="chapter-summary">
            <span class="chapter-number">${chapter.number}</span>
            <div>
              <h2>${escapeHtml(chapter.name)}</h2>
              <p>${escapeHtml(chapter.kicker)}</p>
            </div>
            <div class="chapter-progress-box">
              <strong data-chapter-progress="${chapter.id}">0%</strong>
              <span>综合进度</span>
            </div>
            <span class="chevron" aria-hidden="true">+</span>
          </summary>
          <div class="chapter-body">
            <div class="chapter-guide">
              <div>
                <p>${escapeHtml(chapter.guide)}</p>
                <div class="focus-chips">${chapter.focus.map((item) => `<span>${escapeHtml(item)}</span>`).join("")}</div>
              </div>
              <span class="micro-note">${chapter.focus.length} 个重点线索</span>
            </div>

            <section class="chapter-round">
              <div class="chapter-round-head">
                <h3>一轮 · 重点知识总结</h3>
                <span>权重 20%</span>
              </div>
              <div class="note-task">
                <div class="note-task-copy">
                  <b>本章重点总结与手写笔记</b>
                  ${chapter.id==="ch06" ? `<span style="color:#99441b;font-weight:700">笔记不全，主要看第六章简答题部分背诵</span><a class="resource-link" href="assets/ch06-short.pdf" target="_blank" rel="noopener">第六章简答题 ↗</a>` : `<span>${chapter.r1.noteFile ? "笔记附件已归档，可随时打开复习。" : "附件入口已预留，收到手写笔记后会附在这里。"}</span>`}
                </div>
                <div class="task-actions">
                  ${resourceLink(chapter.r1.noteFile, chapter.r1.noteLabel || "打开笔记")}
                  ${chapter.r1.supplement ? resourceLink(chapter.r1.supplement, "特种铸造补充笔记") : ""}
                  ${chapter.id==="ch02" ? resourceLink("assets/casting226.pdf","特种铸造手写笔记（课件版）") : ""}
                  <label class="check-label">
                    <input type="checkbox" data-r1-chapter="${chapter.id}" ${state.r1[chapter.id] ? "checked" : ""}>
                    本章完成
                  </label>
                </div>
              </div>
            </section>

            <section class="chapter-round">
              <div class="chapter-round-head">
                <h3>二轮 · 小题刷题掌握度</h3>
                <span>权重 20% · 按本章考试题型统计</span>
              </div>
              <div class="type-progress-grid">${typeCards}</div>
            </section>

            <section class="chapter-round">
              <div class="chapter-round-head">
                <h3>四轮 · 本章简答题</h3>
                <span>权重 45% · 简答与工艺专项</span>
              </div>
              <div class="chapter-dual-recite">
                <div><span>重点简答题</span><strong>${recitationStats.total} 道</strong></div>
                <div><span>已积累分值</span><strong>${formatPoints(recitationStats.earnedPoints)} / ${formatPoints(recitationStats.maxPoints)} 分</strong></div>
                <div><span>已掌握</span><strong>${recitationStats.mastered} 道</strong></div>
                <div><span>本章抽背进度</span><strong data-recite-value="${chapter.id}">${Math.round(chapterRecitationProgress(chapter))}%</strong></div>
              </div>
            </section>
          </div>
        </details>
      `;
    }).join("");

  }

  function renderQuestionFiltersAndCards() {
    const select = $("#questionChapterFilter");
    select.innerHTML = `
      <option value="all">全部九章</option>
      ${chapters.map((chapter) => `<option value="${chapter.id}">${chapter.number} · ${escapeHtml(chapter.name)}</option>`).join("")}
    `;
    select.value = ui.questionChapter;

    $("#questionGrid").innerHTML = chapters.map((chapter) => {
      const rows = smallQuestionTypes.map((type) => {
        const total = chapter.r2[type.id].total;
        const typeStats = questionStatsForType(chapter, type);
        const current = typeStats.solved;
        const percent = total ? current / total * 100 : 0;
        const pointsText = total === 0
          ? "尚未收录题目"
          : !typeStats.pointsConfigured
            ? typeStats.maxPoints > 0
              ? `已配置题分合计 ${formatPoints(typeStats.maxPoints)} 分 · 其余待补齐`
              : "分值待设置"
            : typeStats.pointsByQuestion
              ? `题分：${typeStats.pointsByQuestion.map(formatPoints).join(" + ")} 分 · 共 ${formatPoints(typeStats.maxPoints)} 分`
              : `${formatPoints(typeStats.pointsEach)} 分/题 · 共 ${formatPoints(typeStats.maxPoints)} 分`;
        const links = miniResource(chapter.r2[type.id].texFile, "TeX") + miniResource(chapter.r2[type.id].pdfFile, "PDF");
        return `
          <div class="question-type-row" data-question-type-row="${chapter.id}-${type.id}" data-type="${type.id}">
            <div class="question-type-main">
              <span class="question-type-label"><i class="type-dot" style="background:${type.color}"></i>${type.label}</span>
              <div class="thin-track">
                <div class="thin-fill" style="width:${percent}%;background:${type.color}" data-page-type-fill="${chapter.id}-${type.id}"></div>
              </div>
              <span class="question-type-count" data-page-type-count="${chapter.id}-${type.id}">0 / ${total} 题</span>
            </div>
            <div class="question-type-points" data-page-type-points="${chapter.id}-${type.id}">${pointsText}</div>
            ${links ? `<div class="question-type-links">${links}</div>` : ""}
          </div>
        `;
      }).join("");

      const stats = questionTotalsForChapter(chapter);
      return `
        <article class="question-chapter-card" data-question-chapter-card="${chapter.id}">
          <div class="question-chapter-head">
            <div>
              <span>${chapter.number}</span>
              <h3>${escapeHtml(chapter.name)}</h3>
            </div>
            <span class="question-chapter-total" data-chapter-question-total="${chapter.id}">${stats.solved} / ${stats.total} 题 · ${formatPoints(stats.earnedPoints)} / ${formatPoints(stats.maxPoints)} 分</span>
          </div>
          ${rows}
        </article>
      `;
    }).join("");
  }

  function renderExamCards() {
    $("#examGrid").innerHTML = exams.map((exam) => {
      const examState = state.r3[exam.id];
      const paperLink = exam.file
        ? `<a class="resource-link" href="${escapeHtml(exam.file)}" target="_blank" rel="noopener">打开试卷 ↗</a>`
        : '<span class="resource-pending">试卷待录入</span>';
      const answerLink = exam.answerFile
        ? `<a class="resource-link" href="${escapeHtml(exam.answerFile)}" target="_blank" rel="noopener">参考答案 ↗</a>`
        : "";

      return `
        <article class="exam-card ${examState.done ? "is-done" : ""}" data-exam-card="${exam.id}">
          <div class="exam-card-head">
            <span class="exam-card-index">${exam.number}</span>
            <span class="exam-status" data-exam-status="${exam.id}">${examState.done ? "已完成" : "未完成"}</span>
          </div>
          <h3>${escapeHtml(exam.title)}</h3>
          <p>${escapeHtml(exam.subtitle)}</p>
          <div class="exam-file-row">${paperLink}${answerLink}</div>
          <div style="margin:16px 0">
            ${exam.groups.map(([label,n],i)=>`<div style="margin:12px 0"><strong>${label}</strong>
              <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px">
              ${Array.from({length:n},(_,j)=>`<label style="display:flex;align-items:center;gap:4px;padding:8px;border:1px solid #819aab66;border-radius:8px;cursor:pointer">
              <input type="checkbox" aria-label="${label}第${j+1}题，${exam.points[i][j]}分" data-paper="${exam.id}" value="${i}-${j+1}" style="width:17px;height:17px;accent-color:#08796c" ${examState.questions.includes(i+"-"+(j+1))?"checked":""}>${j+1} <small>· ${exam.points[i][j]}分</small></label>`).join("")}
              </div></div>`).join("")}
          </div>
          <div class="exam-fields">
            <div class="exam-field">
              <label for="score-${exam.id}">得分</label>
              <input id="score-${exam.id}" type="number" min="0" step="1" value="${escapeHtml(examState.score)}" placeholder="—" data-exam-score="${exam.id}">
            </div>
            <div class="exam-field">
              <label for="total-${exam.id}">满分</label>
              <input id="total-${exam.id}" type="number" min="1" step="1" value="${escapeHtml(examState.total)}" placeholder="100" data-exam-total="${exam.id}">
            </div>
          </div>
          <div class="exam-done-row">
            <span data-exam-date="${exam.id}">${examState.completedAt ? `完成于 ${examState.completedAt}` : "勾选即保存，再点可取消"}</span>
            <label class="check-label">
              <input type="checkbox" data-exam-done="${exam.id}" ${examState.done ? "checked" : ""}>
              标记完成
            </label>
          </div>
        </article>
      `;
    }).join("");
  }

  window.addEventListener('casting-progress', () => {if(state && activeStudentId) refreshComputedViews()});
  function refreshComputedViews() {
    if (!state) return;

    const rows = reviewRows();
    const base = Math.round(overallProgress() * 10) / 10;
    const bonus = rows.reduce((sum, row) => sum + row.bonus, 0);
    const casting = window.castingBonus?.(activeStudentId) || 0;
    const overall = Math.round((base + bonus + casting) * 100) / 100; board();
    renderReviews(rows, base, bonus, casting);tabs();
    const roundValues = {
      r1: round1Progress(),
      r2: round2Progress(),
      r3: round3Progress(),
      r4: round4Progress()
    };

    $("#overallDial").style.setProperty("--progress", Math.min(100, overall));
    $("#overallDial").setAttribute("aria-label", `总进度 ${overall}%`);
    $("#overallPercent").textContent = overall + "%";
    document.documentElement.dataset.hubProgress = String(overall);
    $("#overallPercent").style.fontSize = overall >= 100 ? "22px" : "";

    Object.entries(roundValues).forEach(([round, value]) => {
      const fill = $(`[data-round-fill="${round}"]`);
      const label = $(`[data-round-value="${round}"]`);
      if (fill) fill.style.width = `${value}%`;
      if (label) label.textContent = round === "r3" ? examPercent(value) : formatPercent(value);
    });

    refreshProgressNarrative(overall, roundValues);
    renderChapterMatrix();

    $$('[data-chapter-progress]').forEach((element) => {
      const chapter = chapters.find((item) => item.id === element.dataset.chapterProgress);
      if (chapter) element.textContent = formatPercent(chapterProgress(chapter));
    });

    refreshQuestionViews();
    refreshExamViews();
    refreshReciteViews(roundValues.r4);
  }

  function refreshProgressNarrative(overall, roundValues) {
    let headline = "从第一章开始复习";
    let detail = `一轮 ${formatPercent(roundValues.r1)} · 二轮 ${formatPercent(roundValues.r2)} · 三轮 ${formatPercent(roundValues.r3)} · 四轮 ${formatPercent(roundValues.r4)}`;

    if (overall >= 85) {
      headline = "查漏补缺，把节奏保持到考前";
    } else if (overall >= 60) {
      headline = "结合真题巩固简答";
    } else if (overall >= 30) {
      headline = "进入题型强化与真题校验";
    } else if (overall > 0) {
      headline = "继续本轮复习";
    }

    $("#progressHeadline").textContent = headline;
    $("#progressDetail").textContent = detail;

    const shortStats = shortAnswerStats();
    const remainingDays = daysUntilExam();
    const countdownLead = remainingDays === null
      ? ""
      : remainingDays > 0
        ? `距期末 ${remainingDays} 天 · `
        : remainingDays === 0
          ? "今天期末考试 · "
          : "";
    $("#todayHeadline").textContent =
      `${countdownLead}一轮 ${formatPercent(roundValues.r1)} · 二轮 ${formatPercent(roundValues.r2)} · 简答错题待销账 ${shortStats.weak} 道`;
  }

  function renderChapterMatrix() {
    $("#chapterMatrixBody").innerHTML = chapters.map((chapter) => `
      <tr>
        <td class="matrix-name"><span class="matrix-chapter">${chapter.number}</span>${escapeHtml(chapter.name)} · ${weight(chapter)}%</td>
        <td>${chapter.r1.excluded ? "不设一轮" : state.r1[chapter.id] ? "已完成" : "待完成"}</td>
        <td>${metric(chapter,1)==null?"待补题":formatPercent(questionChapterProgress(chapter))}</td>
        <td>${metric(chapter,3)==null&&metric(chapter,4)==null?"待补题":formatPercent(chapterRecitationProgress(chapter))}</td>
        <td class="matrix-overall">${formatPercent(chapterProgress(chapter))}</td>
      </tr>
    `).join("");
  }

  function refreshQuestionViews() {
    const allStats = questionTotals();
    const quizPoolStats = quizStats(smallQuestions.filter((question) => question.pool === "quiz"));
    const keyPoolStats = quizStats(smallQuestions.filter((question) => question.pool === "key"));
    const r2 = round2Progress();
    $("#questionTotalCount").textContent = allStats.total;
    $("#questionSolvedCount").textContent = allStats.solved;
    $("#questionRoundPercent").textContent = formatPercent(r2);
    $("#questionMaxPoints").textContent = formatPoints(allStats.maxPoints);
    $("#questionEarnedPoints").textContent = `${formatPoints(allStats.earnedPoints)} 分`;
    $("#questionPendingPoints").textContent = `${formatPoints(allStats.maxPoints - allStats.earnedPoints)} 分`;
    $("#questionScoreStatus").textContent = allStats.total === 0
      ? "待录入"
      : allStats.hasUnconfiguredPoints
        ? "分值待补齐"
        : "全部已配置";
    $("#questionEmptyGuide").hidden = allStats.total > 0;
    $("#dashboardSmallEarned").textContent = `${formatPoints(allStats.earnedPoints)} / ${formatPoints(allStats.maxPoints)} 分`;
    $("#dashboardSmallMastered").textContent = `已掌握 ${allStats.solved} / ${allStats.total} 题`;
    $("#dashboardQuizPoolEarned").textContent = `${formatPoints(quizPoolStats.earnedPoints)} / ${formatPoints(quizPoolStats.maxPoints)} 分`;
    $("#dashboardQuizPoolMastered").textContent = `已掌握 ${quizPoolStats.mastered} / ${quizPoolStats.total} 题`;
    $("#dashboardKeyPoolEarned").textContent = `${formatPoints(keyPoolStats.earnedPoints)} / ${formatPoints(keyPoolStats.maxPoints)} 分`;
    $("#dashboardKeyPoolMastered").textContent = `已掌握 ${keyPoolStats.mastered} / ${keyPoolStats.total} 题`;

    chapters.forEach((chapter) => {
      const chapterStats = questionTotalsForChapter(chapter);
      questionTypes.forEach((type) => {
        const total = chapter.r2[type.id].total;
        const current = questionStatsForType(chapter, type).solved;
        const percent = total ? current / total * 100 : 0;
        const key = `${chapter.id}-${type.id}`;
        const count = $(`[data-chapter-type-count="${key}"]`);
        const chapterFill = $(`[data-chapter-type-fill="${key}"]`);
        const chapterPercent = $(`[data-chapter-type-percent="${key}"]`);
        const pageCount = $(`[data-page-type-count="${key}"]`);
        const pageFill = $(`[data-page-type-fill="${key}"]`);

        if (count) count.textContent = `${current} / ${total} 题`;
        if (chapterFill) chapterFill.style.width = `${percent}%`;
        if (chapterPercent) chapterPercent.textContent = formatPercent(percent);
        if (pageCount) pageCount.textContent = `${current} / ${total} 题`;
        if (pageFill) pageFill.style.width = `${percent}%`;
      });

      const totalLabel = $(`[data-chapter-question-total="${chapter.id}"]`);
      if (totalLabel) {
        totalLabel.textContent = `${chapterStats.solved} / ${chapterStats.total} 题 · ${formatPoints(chapterStats.earnedPoints)} / ${formatPoints(chapterStats.maxPoints)} 分`;
      }
    });
  }

  function refreshExamViews() {
    const r3 = round3Progress();
    const doneCount = exams.filter((exam) => state.r3[exam.id].done).length;
    $("#examProgressPercent").textContent = examPercent(r3);
    $("#examProgressTitle").textContent = `已完成 ${r3*2} / 200 分 · 完成 ${doneCount} 套`;

    exams.forEach((exam) => {
      const card = $(`[data-exam-card="${exam.id}"]`);
      const status = $(`[data-exam-status="${exam.id}"]`);
      const date = $(`[data-exam-date="${exam.id}"]`);
      const examState = state.r3[exam.id];
      if (card) card.classList.toggle("is-done", examState.done);
      if (status) status.textContent = `${examState.questions.length} / ${exam.keys.length} 题 · ${completedPoints(exam)} / 100 分`;
      if (date) {
        date.textContent = examState.done
          ? `完成于 ${examState.completedAt || dateKey()}`
          : "勾选即保存，再点可取消";
      }
    });
  }

  function refreshReciteViews(roundValue) {
    const stats = shortAnswerStats();
    $("#dashboardMasteredBadge").textContent = `${stats.mastered} / ${stats.total} 已掌握`;
    $("#dashboardMasteredCount").textContent = stats.mastered;
    $("#dashboardWeakCount").textContent = stats.weak;
    $("#dashboardReciteAverage").textContent = `${formatPoints(stats.earnedPoints)} / ${formatPoints(stats.maxPoints)} 分`;
    $("#dashboardShortEarned").textContent = `${formatPoints(stats.earnedPoints)} / ${formatPoints(stats.maxPoints)} 分`;
    $("#dashboardShortMastered").textContent = `${stats.mastered} / ${stats.total} 题`;
    $("#dashboardShortWeak").textContent = `${stats.weak} 题`;
    $("#dashboardShortScope").textContent = `重点题 ${stats.total} 道 · 小测题 0 道`;
    chapters.forEach((chapter) => {
      $(`[data-recite-value="${chapter.id}"]`)?.replaceChildren(document.createTextNode(`${Math.round(chapterRecitationProgress(chapter))}%`));
    });
  }

  function switchPanel(panelName, updateHash = true) {
    ui.activePanel = panelName;
    $$(".nav-item").forEach((button) => {
      button.classList.toggle("is-active", button.dataset.panel === panelName);
    });
    $$("[data-panel-view]").forEach((panel) => {
      const active = panel.dataset.panelView === panelName;
      panel.hidden = !active;
      panel.classList.toggle("is-visible", active);
    });
    if (updateHash) {
      history.replaceState(null, "", `#${panelName}`);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    if (panelName === "quiz") renderQuizPanel();
    if (panelName === "recite") renderRecitePanel();
    closeAccountMenu();
  }

  function applyQuestionFilters() {
    $$("[data-question-chapter-card]").forEach((card) => {
      const chapterMatch = ui.questionChapter === "all" || card.dataset.questionChapterCard === ui.questionChapter;
      card.hidden = !chapterMatch;
    });

    $$("[data-question-type-row]").forEach((row) => {
      const typeMatch = ui.questionType === "all" || row.dataset.type === ui.questionType;
      row.hidden = !typeMatch;
    });
  }

  function toggleAccountMenu(force) {
    const menu = $("#accountMenu");
    const button = $("#accountMenuButton");
    const next = typeof force === "boolean" ? force : menu.hidden;
    menu.hidden = !next;
    button.setAttribute("aria-expanded", String(next));
  }

  function closeAccountMenu() {
    toggleAccountMenu(false);
  }

  function showNicknameDialog() {
    closeAccountMenu();
    const account = accounts[activeStudentId];
    if (!account) return;
    $("#nicknameInput").value = account.nickname;
    $("#nicknameError").textContent = "";
    $("#nicknameDialog").showModal();
    $("#nicknameInput").focus();
    $("#nicknameInput").select();
  }

  function saveNickname(event) {
    event.preventDefault();
    const nickname = $("#nicknameInput").value.trim();
    const error = $("#nicknameError");
    if (nickname.length < 2 || nickname.length > 20) {
      error.textContent = "昵称长度需为 2—20 个字符。";
      return;
    }
    accounts[activeStudentId].nickname = nickname;
    persistAccounts();
    renderAccountIdentity();
    $("#nicknameDialog").close();
    showToast("昵称已更新。");
  }

  function exportProgress() {
    saveState(true);
    const payload = {
      app: COLLECTION_NAME,
      version: 1,
      exportedAt: new Date().toISOString(),
      account: accounts[activeStudentId],
      progress: state
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const filenameDate = dateKey().replaceAll("-", "");
    link.href = url;
    link.download = `金属工艺学复习进度_${activeStudentId}_${filenameDate}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showToast("进度备份已导出。");
  }

  async function importProgress(file) {
    if (!file) return;
    try {
      const payload = JSON.parse(await file.text());
      const progress = payload.progress || payload.state || payload;
      if (!progress || typeof progress !== "object" || !progress.r1 || !progress.r2 || !progress.r4) {
        throw new Error("invalid progress schema");
      }
      state = mergeProgressState(progress);
      saveState(true);
      renderApplication();
      showToast("进度已导入当前账户。");
    } catch {
      showToast("导入失败：文件不是有效的复习进度备份。");
    } finally {
      $("#importInput").value = "";
    }
  }

  function showToast(message) {
    const toast = $("#toast");
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2400);
  }

  const QUIZ_POOL_LABELS = { quiz: "小测题", key: "重点题" };
  const QUIZ_FAMILY_LABELS = { objective: "小题", subjective: "大题" };
  const QUIZ_TYPE_LABELS = { all: "全部混合", single: "单选", multiple: "多选", judgment: "判断", short: "简答" };

  function quizQuestionsFor(filters, onlyWeak = false) {
    return quizQuestions.filter((question) => {
      if (question.family !== "objective" || question.type === "short") return false;
      if ((practice==="exam")!==examType(question)) return false;
      if (filters.pool && question.pool !== filters.pool) return false;
      if (filters.family && question.family !== filters.family) return false;
      if (filters.chapter && filters.chapter !== "all" && question.chapterId !== filters.chapter) return false;
      if (filters.type && filters.type !== "all" && question.type !== filters.type) return false;
      if (onlyWeak && !quizRecordFor(question.id)?.weak) return false;
      return true;
    });
  }

  function quizFilterState() {
    return {
      pool: ui.quiz.pool,
      family: ui.quiz.family,
      chapter: ui.quiz.chapter,
      type: ui.quiz.type
    };
  }

  function normaliseQuizFilters() {
    if (!quizBank.pools[ui.quiz.pool]) ui.quiz.pool = "quiz";
    const families = Object.keys(quizBank.families || {});
    const familiesInPool = families.filter((family) => quizQuestionsFor({ pool: ui.quiz.pool, family }).length > 0);
    if (!familiesInPool.includes(ui.quiz.family)) ui.quiz.family = familiesInPool[0] || "objective";
    if (ui.quiz.chapter !== "all" && !chapters.some((chapter) => chapter.id === ui.quiz.chapter)) ui.quiz.chapter = "all";
    const scoped = quizQuestionsFor({ pool: ui.quiz.pool, family: ui.quiz.family, chapter: ui.quiz.chapter });
    if (ui.quiz.type !== "all" && !scoped.some((question) => question.type === ui.quiz.type)) ui.quiz.type = "all";
  }

  function quizStats(questions) {
    return questions.reduce((stats, question) => {
      const record = quizRecordFor(question.id);
      const points = question.type === "short" ? shortAnswerPoints(question) : smallQuestionPoints(question);
      stats.maxPoints += points;
      if (!record || record.attempts === 0) {
        stats.unseen += 1;
      } else if (record.weak) {
        stats.weak += 1;
      } else {
        stats.mastered += 1;
        stats.earnedPoints += points;
      }
      stats.total += 1;
      return stats;
    }, { total: 0, mastered: 0, weak: 0, unseen: 0, maxPoints: 0, earnedPoints: 0 });
  }

  function shuffleQuestions(items) {
    const copy = items.slice();
    for (let index = copy.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(Math.random() * (index + 1));
      [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
    }
    return copy;
  }

  function quizGroupSize() {
    return ui.quiz.family === "subjective" ? 5 : 10;
  }

  function pickQuizQuestions(questions, retryMode) {
    const size = quizGroupSize();
    const randomOrder = shuffleQuestions(questions);
    randomOrder.sort((left, right) => {
      const leftRecord = quizRecordFor(left.id);
      const rightRecord = quizRecordFor(right.id);
      if (retryMode) {
        const streakDifference = (rightRecord?.retryStreak || 0) - (leftRecord?.retryStreak || 0);
        if (streakDifference) return streakDifference;
      } else {
        const leftSeen = leftRecord?.attempts ? 1 : 0;
        const rightSeen = rightRecord?.attempts ? 1 : 0;
        if (leftSeen !== rightSeen) return leftSeen - rightSeen;
      }
      return String(leftRecord?.lastAttemptAt || "").localeCompare(String(rightRecord?.lastAttemptAt || ""));
    });
    return shuffleQuestions(randomOrder.slice(0, size));
  }

  function startQuizSession(retryMode = false) {
    normaliseQuizFilters();
    const scoped = quizQuestionsFor(quizFilterState(), retryMode);
    const eligible = retryMode ? scoped : scoped.filter((question) => !quizRecordFor(question.id)?.weak);
    if (!eligible.length) {
      showToast(retryMode ? "当前筛选下没有待销账错题。" : "当前筛选下没有可开始的新题或已销账题。");
      return;
    }
    const selected = pickQuizQuestions(eligible, retryMode);
    ui.quiz.mode = "session";
    ui.quiz.session = {
      retryMode,
      pool: ui.quiz.pool,
      family: ui.quiz.family,
      chapter: ui.quiz.chapter,
      type: ui.quiz.type,
      ids: selected.map((question) => question.id),
      answers: {},
      drafts: {},
      revealed: {},
      ratings: {},
      submitted: false,
      outcomes: {},
      startedAt: new Date().toISOString()
    };
    renderQuizPanel();
  }

  function quizCardMeta(question) {
    const chapter = chapters.find((item) => item.id === question.chapterId);
    return `${chapter?.number || ""} 章 · ${question.typeLabel}`;
  }

  function renderSolutionBlocks(question) {
    return `<div class="quiz-solution-blocks">${(question.solutionBlocks || []).map((block) => {
      if (block.label) return `<div class="quiz-solution-block"><strong>${escapeHtml(block.label)}</strong><p>${block.html}</p></div>`;
      if (block.number) return `<p class="quiz-solution-item"><b>${escapeHtml(block.number)}.</b><span>${block.html}</span></p>`;
      return `<p class="quiz-solution-note">${block.html}</p>`;
    }).join("")}</div>`;
  }

  function renderQuizReference(question) {
    if (question.family === "subjective") return renderSolutionBlocks(question);
    return `
      <div class="quiz-reference-answer">
        <p><span>正确答案</span><strong>${question.answerHtml}</strong></p>
        ${question.explanationHtml ? `<div><span>解析</span><p>${question.explanationHtml}</p></div>` : ""}
      </div>
    `;
  }

  function renderQuizQuestionCard(question, index, session) {
    const id = question.id;
    const answer = session.answers[id];
    let response = "";
    if (question.family === "objective") {
      const choices = question.type === "judgment"
        ? [{ value: "true", label: "正确", html: "正确" }, { value: "false", label: "错误", html: "错误" }]
        : question.options.map((option) => ({ value: option.label, label: option.label, html: option.html }));
      const inputType = question.type === "multiple" ? "checkbox" : "radio";
      response = `
        <div class="quiz-options ${question.type === "judgment" ? "is-judgment" : ""}">
          ${choices.map((choice) => {
            const checked = Array.isArray(answer) ? answer.includes(choice.value) : answer === choice.value;
            return `
              <label class="quiz-option ${checked ? "is-selected" : ""}">
                <input type="${inputType}" name="quiz-${id}" value="${choice.value}"
                  data-quiz-choice="${id}" ${checked ? "checked" : ""}>
                <span class="quiz-option-mark">${question.type === "judgment" ? (choice.value === "true" ? "✓" : "×") : escapeHtml(choice.label)}</span>
                <span>${choice.html}</span>
              </label>
            `;
          }).join("")}
        </div>
      `;
    } else {
      const draft = session.drafts[id] || "";
      const revealed = Boolean(session.revealed[id]);
      const rating = session.ratings[id];
      response = `
        <div class="quiz-written-response">
          <label for="quiz-draft-${id}">先写下你的答题要点</label>
          <textarea id="quiz-draft-${id}" rows="4" data-quiz-draft="${id}" placeholder="在这里作答，再对照参考答案自评…">${escapeHtml(draft)}</textarea>
          <button class="ghost-button quiz-reveal-button" type="button" data-quiz-reveal="${id}">${revealed ? "收起参考答案" : "显示参考答案并自评"}</button>
          ${revealed ? `
            <div class="quiz-reference">
              <span class="section-kicker">REFERENCE ANSWER</span>
              ${renderSolutionBlocks(question)}
              <div class="quiz-self-rating">
                <p>对照得分点，如实判断：</p>
                <button type="button" class="${rating === true ? "is-selected is-correct" : ""}" data-quiz-rate="${id}" data-rate="correct">掌握</button>
                <button type="button" class="${rating === false ? "is-selected is-wrong" : ""}" data-quiz-rate="${id}" data-rate="wrong">没掌握</button>
              </div>
            </div>
          ` : ""}
        </div>
      `;
    }
    return `
      <article class="quiz-question-card ${question.pool === "key" ? "is-key-question" : "is-quiz-question"}" data-quiz-question-card="${id}">
        <div class="quiz-question-head">
          <div><span class="quiz-question-number">${String(index + 1).padStart(2, "0")}</span><strong>${quizCardMeta(question)}</strong></div>
          <div class="quiz-question-badges">
            <span class="quiz-pool-badge is-${question.pool}">${QUIZ_POOL_LABELS[question.pool]}</span>
            <span>${question.typeLabel}</span>
          </div>
        </div>
        <div class="quiz-prompt">${question.promptHtml}</div>
        ${response}
      </article>
    `;
  }

  function quizSessionProgress(session) {
    let complete = 0;
    session.ids.forEach((id) => {
      const question = quizQuestionById.get(id);
      if (!question) return;
      if (question.family === "objective") {
        const answer = session.answers[id];
        if (Array.isArray(answer) ? answer.length > 0 : Boolean(answer)) complete += 1;
      } else if (typeof session.ratings[id] === "boolean") {
        complete += 1;
      }
    });
    return { complete, total: session.ids.length };
  }

  function quizProgressText(session) {
    const progress = quizSessionProgress(session);
    return session.family === "subjective"
      ? `已自评 ${progress.complete} / ${progress.total} 题`
      : `已作答 ${progress.complete} / ${progress.total} 题`;
  }

  function updateQuizSessionProgress() {
    const session = ui.quiz.session;
    if (!session) return;
    const text = $("[data-quiz-session-progress]");
    const fill = $("[data-quiz-session-fill]");
    if (text) text.textContent = quizProgressText(session);
    if (fill) {
      const progress = quizSessionProgress(session);
      fill.style.width = `${progress.total ? progress.complete / progress.total * 100 : 0}%`;
    }
  }

  function renderQuizSession(session) {
    const questions = session.ids.map((id) => quizQuestionById.get(id)).filter(Boolean);
    const scope = session.chapter === "all" ? "全部章节" : chapters.find((chapter) => chapter.id === session.chapter)?.name || "指定章节";
    const typeText = QUIZ_TYPE_LABELS[session.type] || "全部混合";
    const progress = quizSessionProgress(session);
    return `
      <div class="quiz-session-top">
        <button class="text-button" type="button" data-quiz-exit>← 退出本组</button>
        <div>
          <span class="section-kicker">${session.retryMode ? "WRONG-ANSWER RETRY · 连续答对 3 次销账" : "PRACTICE SESSION"}</span>
          <h2>${QUIZ_POOL_LABELS[session.pool]} · ${QUIZ_FAMILY_LABELS[session.family]} ${session.retryMode ? "错题重刷" : "练习"}</h2>
          <p>${scope} · ${typeText} · 本轮 ${questions.length} 题</p>
        </div>
        <div class="quiz-session-count"><strong>${progress.complete}</strong><span>/ ${progress.total} 已完成</span></div>
      </div>
      <div class="quiz-session-progress"><div><i data-quiz-session-fill style="width:${progress.total ? progress.complete / progress.total * 100 : 0}%"></i></div><span data-quiz-session-progress>${quizProgressText(session)}</span></div>
      ${session.retryMode ? '<div class="quiz-retry-note"><strong>销账规则</strong><span>错题必须在本模式中连续答对 3 次；中途答错会从 0/3 重新计数。</span></div>' : ""}
      <div class="quiz-question-list">${questions.map((question, index) => renderQuizQuestionCard(question, index, session)).join("")}</div>
      <div class="quiz-submit-bar">
        <div><strong data-quiz-submit-title>${session.family === "subjective" ? "先自评每一道大题" : "完成整组后再统一交卷"}</strong><span>${session.family === "subjective" ? "评分以自评结果为准，参考答案不会自动替代你的判断。" : "提交后一次性判分并显示答案与解析。"}</span></div>
        <button class="primary-button" type="button" data-quiz-submit>${session.family === "subjective" ? "提交本组自评" : "提交本组并判分"} <span>→</span></button>
      </div>
    `;
  }

  function selectedAnswerText(question, session) {
    const answer = session.answers[question.id];
    if (question.type === "judgment") return answer === "true" ? "正确" : answer === "false" ? "错误" : "未作答";
    return Array.isArray(answer) ? (answer.length ? answer.sort().join("、") : "未作答") : answer || "未作答";
  }

  function isObjectiveCorrect(question, session) {
    const answer = session.answers[question.id];
    if (question.type === "judgment") return (answer === "true") === question.correct;
    const selected = Array.isArray(answer) ? answer.slice().sort() : answer ? [answer] : [];
    return selected.length === question.correct.length && selected.every((letter, index) => letter === question.correct[index]);
  }

  function applyQuizOutcome(question, correct, retryMode) {
    const now = new Date().toISOString();
    const records = state.quiz.records;
    const recordKey = quizRecordKey(question);
    const record = records[recordKey] || {
      attempts: 0,
      correct: 0,
      wrong: 0,
      weak: false,
      retryStreak: 0,
      lastCorrect: null,
      lastAttemptAt: "",
      masteredAt: "",
      clearedAt: ""
    };
    const wasWeak = record.weak;
    record.attempts += 1;
    record.lastAttemptAt = now;
    record.lastCorrect = correct;
    let message = "";
    let cleared = false;

    if (!correct) {
      record.wrong += 1;
      record.weak = true;
      record.retryStreak = 0;
      record.masteredAt = "";
      record.clearedAt = "";
      message = retryMode
        ? "本次仍未掌握，错题重刷进度重置为 0 / 3。"
        : "本题已进入错题重刷；需在错题重刷中连续答对 3 次才算销账。";
    } else {
      record.correct += 1;
      if (wasWeak && retryMode) {
        record.retryStreak = Math.min(3, record.retryStreak + 1);
        if (record.retryStreak >= 3) {
          record.weak = false;
          record.retryStreak = 0;
          record.clearedAt = now;
          record.masteredAt = now;
          cleared = true;
          message = "连续答对 3 次，错题已经销账并计入本章掌握度。";
        } else {
          message = `错题重刷答对，连续答对进度 ${record.retryStreak} / 3。`;
        }
      } else if (wasWeak) {
        message = "本次答对，但错题销账只认“错题重刷”中的连续 3 次答对；当前进度不变。";
      } else if (record.masteredAt) {
        record.masteredAt ||= now;
        message = "保持掌握，已计入本章进度并更新最近练习时间。";
      } else {
        record.masteredAt = now;
        message = "本题已掌握，已计入本章掌握度。";
      }
    }
    records[recordKey] = record;
    // Keep the current ordinal alias for backup/older-site compatibility. Reads
    // always use recordKey, so reusing this ordinal for another question is safe.
    if (recordKey !== question.id) records[question.id] = record;
    return {
      correct,
      retryMode,
      weak: record.weak,
      retryStreak: record.retryStreak,
      cleared,
      message
    };
  }

  function submitQuizSession() {
    const session = ui.quiz.session;
    if (!session || session.submitted) return;
    const progress = quizSessionProgress(session);
    if (progress.complete !== progress.total) {
      showToast(session.family === "subjective" ? `还有 ${progress.total - progress.complete} 道大题没有自评。` : `还有 ${progress.total - progress.complete} 道题没有作答。`);
      return;
    }
    session.ids.forEach((id) => {
      const question = quizQuestionById.get(id);
      const correct = question.family === "objective" ? isObjectiveCorrect(question, session) : session.ratings[id] === true;
      session.outcomes[id] = applyQuizOutcome(question, correct, session.retryMode);
    });
    session.submitted = true;
    session.finishedAt = new Date().toISOString();
    saveState(true);
    refreshComputedViews();
    renderQuizPanel();
  }

  function renderQuizResult(session) {
    const questions = session.ids.map((id) => quizQuestionById.get(id)).filter(Boolean);
    const correctCount = session.ids.filter((id) => session.outcomes[id]?.correct).length;
    const weakNow = quizQuestionsFor({}).filter((question) => quizRecordFor(question.id)?.weak).length;
    const scope = session.chapter === "all" ? "全部章节" : chapters.find((chapter) => chapter.id === session.chapter)?.name || "指定章节";
    const resultTitle = session.retryMode
      ? `错题重刷完成：${correctCount} / ${questions.length} 题答对`
      : session.family === "subjective"
        ? `本组大题完成：自评掌握 ${correctCount} / ${questions.length} 题`
        : `本组得分：${correctCount} / ${questions.length}`;
    return `
      <div class="quiz-result-hero">
        <div>
          <span class="section-kicker">${session.retryMode ? "RETRY RESULT" : "SESSION COMPLETE"}</span>
          <h2>${resultTitle}</h2>
          <p>${scope} · ${QUIZ_POOL_LABELS[session.pool]} · ${QUIZ_FAMILY_LABELS[session.family]}。当前全站还有 <strong>${weakNow}</strong> 道错题待销账。</p>
        </div>
        <div class="quiz-result-score"><strong>${correctCount}</strong><span>/ ${questions.length}</span></div>
      </div>
      <div class="quiz-result-actions">
        <button class="primary-button" type="button" data-quiz-next>${session.retryMode ? "再刷一组错题" : "再来一组"}</button>
        <button class="ghost-button" type="button" data-quiz-home>返回刷题设置</button>
      </div>
      <div class="quiz-question-list is-review">
        ${questions.map((question, index) => {
          const outcome = session.outcomes[question.id];
          let reviewAnswer = "";
          if (question.family === "objective") {
            const selected = Array.isArray(session.answers[question.id]) ? session.answers[question.id] : session.answers[question.id] ? [session.answers[question.id]] : [];
            reviewAnswer = `
              <div class="quiz-review-options">
                ${(question.type === "judgment"
                  ? [{ label: "正确", value: "true", html: "正确" }, { label: "错误", value: "false", html: "错误" }]
                  : question.options).map((option) => {
                    const isAnswer = question.type === "judgment" ? (option.value === "true") === question.correct : question.correct.includes(option.label);
                    const chosen = selected.includes(option.value || option.label);
                    return `<div class="${isAnswer ? "is-answer" : ""} ${chosen && !isAnswer ? "is-wrong-choice" : ""}"><b>${escapeHtml(option.label)}</b><span>${option.html}</span>${chosen ? '<em>你的选择</em>' : ""}</div>`;
                  }).join("")}
              </div>
              <p class="quiz-review-given">你的答案：<strong>${selectedAnswerText(question, session)}</strong>　正确答案：<strong>${question.answerHtml}</strong></p>
            `;
          }
          return `
            <article class="quiz-result-card ${outcome.correct ? "is-correct" : "is-wrong"}">
              <div class="quiz-result-card-head"><span>第 ${index + 1} 题 · ${quizCardMeta(question)}</span><strong>${outcome.correct ? "本次正确" : "本次错误"}</strong></div>
              <div class="quiz-prompt">${question.promptHtml}</div>
              ${reviewAnswer}
              ${question.family === "subjective" ? `<div class="quiz-reference is-always-open">${renderSolutionBlocks(question)}</div>` : `<div class="quiz-reference is-always-open">${renderQuizReference(question)}</div>`}
              <div class="quiz-outcome-message ${outcome.weak ? "is-weak" : "is-mastered"}">${escapeHtml(outcome.message)}</div>
            </article>
          `;
        }).join("")}
      </div>
    `;
  }

  function renderQuizSetup() {
    normaliseQuizFilters();
    const allStats = quizStats(quizQuestionsFor({}));
    const poolQuestions = quizQuestionsFor({ pool: ui.quiz.pool });
    const poolStats = quizStats(poolQuestions);
    const familyQuestions = quizQuestionsFor({ pool: ui.quiz.pool, family: ui.quiz.family });
    const scoped = quizQuestionsFor(quizFilterState());
    const scopedStats = quizStats(scoped);
    const eligible = scoped.filter((question) => !quizRecordFor(question.id)?.weak);
    const normalCount = Math.min(quizGroupSize(), eligible.length);
    const wrongCount = Math.min(quizGroupSize(), scopedStats.weak);
    const availableTypes = Object.keys(QUIZ_TYPE_LABELS).filter((type) => type === "all" || familyQuestions.some((question) => question.type === type));
    const poolTabs = Object.entries(quizBank.pools).map(([poolId, pool]) => {
      const stats = quizStats(quizQuestionsFor({ pool: poolId }));
      return `
        <button type="button" class="${ui.quiz.pool === poolId ? "is-active" : ""} is-${poolId}" data-quiz-pool="${poolId}" aria-pressed="${ui.quiz.pool === poolId}">
          <span>${pool.label}</span><strong>${stats.mastered} / ${stats.total}</strong><small>${poolId === "key" ? "红色标识 · 与小测题不重合" : "小测专用 · 不与重点题重合"}</small>
          <b>已积累 ${formatPoints(stats.earnedPoints)} / ${formatPoints(stats.maxPoints)} 分</b>
        </button>
      `;
    }).join("");
    const typeButtons = availableTypes.map((typeId) => {
      const count = familyQuestions.filter((question) => typeId === "all" || question.type === typeId).length;
      return `<button type="button" class="${ui.quiz.type === typeId ? "is-active" : ""}" data-quiz-type="${typeId}">${QUIZ_TYPE_LABELS[typeId]} <span>${count}</span></button>`;
    }).join("");
    const chapterOptions = chapters.map((chapter) => {
      const count = quizQuestionsFor({ pool: ui.quiz.pool, family: ui.quiz.family, chapter: chapter.id }).length;
      return `<option value="${chapter.id}" ${ui.quiz.chapter === chapter.id ? "selected" : ""}>${chapter.number} · ${escapeHtml(chapter.name)}（${count} 题）</option>`;
    }).join("");
    return `
      <div class="metal-tabs duo"><button data-practice="exam" aria-pressed="${practice==='exam'}">考试题型 · 热单选 / 冷判断</button><button data-practice="extra" aria-pressed="${practice==='extra'}">扩展练习 · 不计考试掌握度</button></div><div class="quiz-pool-switch" aria-label="选择题池">${poolTabs}</div>
      <div class="quiz-type-filter" aria-label="铸锻焊重点单选"><strong>重点单选</strong><button type="button" data-key-chapter="ch02">铸造 · 5题</button><button type="button" data-key-chapter="ch03">压力加工 · 5题</button><button type="button" data-key-chapter="ch04">焊接 · 5题</button></div>
      <div class="quiz-overall-strip">
        <div><span>当前模式已掌握</span><strong>${allStats.mastered} / ${allStats.total}</strong></div>
        <div><span>二轮已积累分值</span><strong>${formatPoints(allStats.earnedPoints)} / ${formatPoints(allStats.maxPoints)} 分</strong></div>
        <div><span>${escapeHtml(QUIZ_POOL_LABELS[ui.quiz.pool])}已积累</span><strong>${formatPoints(poolStats.earnedPoints)} / ${formatPoints(poolStats.maxPoints)} 分</strong></div>
        <div><span>错题待销账</span><strong>${allStats.weak}</strong></div>
      </div>
      <div class="quiz-scope-banner">
        <div><span class="section-kicker">ROUND 02 SCOPE</span><strong>二轮只练选择、判断小题</strong><p>小测题与重点小题分开统计分值，每组 10 题；简答题不计入二轮，统一在四轮按重点题抽背。</p></div>
        <button class="ghost-button" type="button" data-go-panel="recite">前往四轮 · 重点简答 →</button>
      </div>
      <div class="quiz-config-card">
        <div class="quiz-config-heading"><div><span class="section-kicker">FILTER & START</span><h2>${availableTypes.length > 1 ? "选择章节与题型" : "当前题型"}</h2></div><span class="micro-note">随机抽题，优先安排未练题</span></div>
        <div class="quiz-filter-row">
          <label class="quiz-chapter-select"><span>章节</span><select id="quizChapterFilter"><option value="all" ${ui.quiz.chapter === "all" ? "selected" : ""}>全部九章（${familyQuestions.length} 题）</option>${chapterOptions}</select></label>
          <div class="quiz-type-filter" aria-label="按题型筛选">${typeButtons}</div>
        </div>
        <div class="quiz-start-panel">
          <div class="quiz-start-summary">
            <span>当前筛选共 <strong>${scopedStats.total}</strong> 题</span>
            <span>已掌握 <strong>${scopedStats.mastered}</strong></span>
            <span>待销账错题 <strong>${scopedStats.weak}</strong></span>
            <span>可正常刷题 <strong>${eligible.length}</strong></span>
          </div>
          <div class="quiz-start-actions">
            <button class="primary-button" type="button" data-quiz-start ${normalCount ? "" : "disabled"}>开始刷题 <span>${normalCount ? `${normalCount} 题` : "暂无可用题"}</span></button>
            <button class="ghost-button quiz-wrong-button" type="button" data-quiz-start-wrong ${wrongCount ? "" : "disabled"}>错题重刷 <span>${wrongCount ? `${wrongCount} 题待销账` : "暂无错题"}</span></button>
          </div>
          <p class="quiz-start-rule">${ui.quiz.family === "subjective" ? "大题每轮 5 道，提交前先对照参考答案逐题自评。标记“没掌握”的题会进入错题重刷。" : "小题每轮 10 道，必须完成整组后统一交卷。答错会进入错题重刷，并暂时退出本章已掌握数量。"}${wrongCount ? " 本组错题完成销账后才算重新掌握。" : ""}</p>
        </div>
      </div>
      <div class="quiz-archive-link"><span>二轮题库附件仅列选择、判断小题；简答题统一在四轮。</span><button class="text-button" type="button" data-go-panel="questions">查看二轮小题汇总与附件 →</button></div>
    `;
  }

  function renderQuizPanel() {
    const root = $("#quizApp");
    if (!root || !state) return;
    if (!quizQuestions.length) {
      root.innerHTML = '<div class="empty-state">题库数据加载失败，请检查 quiz-data.js。</div>';
      return;
    }
    if (ui.quiz.mode === "session" && ui.quiz.session) {
      root.innerHTML = ui.quiz.session.submitted ? renderQuizResult(ui.quiz.session) : renderQuizSession(ui.quiz.session);
    } else {
      root.innerHTML = renderQuizSetup();
    }
  }

  function handleQuizClick(event) {
    const launch = event.target.closest("[data-quiz-launch]");
    if (launch) {
      practice="exam";
      ui.quiz = createQuizUi();
      ui.quiz.pool = launch.dataset.quizLaunch === "key" ? "key" : "quiz";
      normaliseQuizFilters();
      switchPanel("quiz");
      renderQuizPanel();
      return true;
    }
    if (!event.target.closest("#quizApp")) return false;
    const poolButton = event.target.closest("[data-quiz-pool]");
    if (poolButton) {
      ui.quiz.pool = poolButton.dataset.quizPool;
      ui.quiz.type = "all";
      normaliseQuizFilters();
      renderQuizPanel();
      return true;
    }
    const familyButton = event.target.closest("[data-quiz-family]");
    if (familyButton && !familyButton.disabled) {
      ui.quiz.family = familyButton.dataset.quizFamily;
      ui.quiz.type = "all";
      normaliseQuizFilters();
      renderQuizPanel();
      return true;
    }
    const typeButton = event.target.closest("[data-quiz-type]");
    if (typeButton) {
      ui.quiz.type = typeButton.dataset.quizType;
      normaliseQuizFilters();
      renderQuizPanel();
      return true;
    }
    if (event.target.closest("[data-quiz-start]")) {
      startQuizSession(false);
      return true;
    }
    if (event.target.closest("[data-quiz-start-wrong]")) {
      startQuizSession(true);
      return true;
    }
    if (event.target.closest("[data-quiz-exit], [data-quiz-home]")) {
      ui.quiz.mode = "setup";
      ui.quiz.session = null;
      renderQuizPanel();
      return true;
    }
    if (event.target.closest("[data-quiz-submit]")) {
      submitQuizSession();
      return true;
    }
    if (event.target.closest("[data-quiz-next]")) {
      const retryMode = Boolean(ui.quiz.session?.retryMode);
      startQuizSession(retryMode);
      return true;
    }
    const revealButton = event.target.closest("[data-quiz-reveal]");
    if (revealButton && ui.quiz.session) {
      const id = revealButton.dataset.quizReveal;
      ui.quiz.session.revealed[id] = !ui.quiz.session.revealed[id];
      renderQuizPanel();
      return true;
    }
    const rateButton = event.target.closest("[data-quiz-rate]");
    if (rateButton && ui.quiz.session) {
      ui.quiz.session.ratings[rateButton.dataset.quizRate] = rateButton.dataset.rate === "correct";
      updateQuizSessionProgress();
      renderQuizPanel();
      return true;
    }
    return false;
  }

  function handleQuizChange(event) {
    const target = event.target;
    if (target.matches("#quizChapterFilter")) {
      ui.quiz.chapter = target.value;
      normaliseQuizFilters();
      renderQuizPanel();
      return;
    }
    if (target.matches("[data-quiz-choice]") && ui.quiz.session) {
      const id = target.dataset.quizChoice;
      const question = quizQuestionById.get(id);
      if (!question) return;
      if (question.type === "multiple") {
        const selected = new Set(ui.quiz.session.answers[id] || []);
        if (target.checked) selected.add(target.value);
        else selected.delete(target.value);
        ui.quiz.session.answers[id] = Array.from(selected).sort();
      } else {
        ui.quiz.session.answers[id] = target.value;
      }
      target.closest(".quiz-options")?.querySelectorAll(".quiz-option").forEach((label) => {
        label.classList.toggle("is-selected", Boolean(label.querySelector("input")?.checked));
      });
      updateQuizSessionProgress();
    }
  }

  function handleQuizInput(event) {
    const target = event.target;
    if (target.matches("[data-quiz-draft]") && ui.quiz.session) {
      ui.quiz.session.drafts[target.dataset.quizDraft] = target.value;
    }
  }

  function shortAnswerQuestionPoints(question) {
    return shortAnswerPoints(question);
  }

  function shortAnswerChapterName(question) {
    return chapters.find((chapter) => chapter.id === question.chapterId)?.name || question.chapterId;
  }

  function shortAnswerSlotTitle(question, index) {
    const block = question.solutionBlocks[index];
    if (block.label) return block.label;
    if (block.number) return `要点 ${block.number}`;
    if (/易混提醒/.test(block.html)) return "易混提醒";
    return `要点 ${index + 1}`;
  }

  function normaliseReciteChapter() {
    if (ui.recite.chapter !== "all" && !subset().some((question) => question.chapterId === ui.recite.chapter)) {
      ui.recite.chapter = "all";
    }
  }

  function shortAnswerQuestionsForChapter(chapterId) {
    return subset().filter((question) => chapterId === "all" || question.chapterId === chapterId);
  }

  function shuffledIndexes(length) {
    const indexes = Array.from({ length }, (_, index) => index);
    for (let index = indexes.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(Math.random() * (index + 1));
      [indexes[index], indexes[swapIndex]] = [indexes[swapIndex], indexes[index]];
    }
    return indexes;
  }

  function pickShortAnswerQuestions(questions, retryMode) {
    const ordered = shuffleQuestions(questions).sort((left, right) => {
      const leftRecord = quizRecordFor(left.id);
      const rightRecord = quizRecordFor(right.id);
      if (retryMode) {
        const streakDifference = (rightRecord?.retryStreak || 0) - (leftRecord?.retryStreak || 0);
        if (streakDifference) return streakDifference;
      } else {
        const leftSeen = leftRecord?.attempts ? 1 : 0;
        const rightSeen = rightRecord?.attempts ? 1 : 0;
        if (leftSeen !== rightSeen) return leftSeen - rightSeen;
      }
      return String(leftRecord?.lastAttemptAt || "").localeCompare(String(rightRecord?.lastAttemptAt || ""));
    });
    return shuffleQuestions(ordered.slice(0, 5));
  }

  function startReciteSession(retryMode = false) {
    normaliseReciteChapter();
    const scoped = shortAnswerQuestionsForChapter(ui.recite.chapter);
    const eligible = retryMode
      ? scoped.filter((question) => quizRecordFor(question.id)?.weak)
      : scoped.filter((question) => !quizRecordFor(question.id)?.weak);
    if (!eligible.length) {
      showToast(retryMode ? "当前章节没有待销账的简答错题。" : "当前章节没有可抽的新题；请改用错题重刷。");
      return;
    }
    const selected = pickShortAnswerQuestions(eligible, retryMode);
    const responses = {};
    selected.forEach((question) => {
      const points = shortAnswerQuestionPoints(question);
      responses[question.id] = {
        maxPoints: points,
        remainingPoints: points,
        mistakes: 0,
        mistakesBySlot: {},
        filled: [],
        activeSlot: 0,
        bankOrder: shuffledIndexes(question.solutionBlocks.length),
        lastWrong: null,
        status: "active",
        score: points,
        outcome: null
      };
    });
    ui.recite.mode = "session";
    ui.recite.session = {
      retryMode,
      chapter: ui.recite.chapter,
      ids: selected.map((question) => question.id),
      currentIndex: 0,
      responses,
      startedAt: new Date().toISOString(),
      finished: false
    };
    renderRecitePanel();
  }

  function finishReciteQuestion(question, response) {
    const perfect = response.mistakes === 0 && response.filled.length === question.solutionBlocks.length;
    response.score = Math.max(0, response.remainingPoints);
    response.status = perfect ? "passed" : response.filled.length === question.solutionBlocks.length ? "partial" : "failed";
    response.outcome = applyQuizOutcome(question, perfect, ui.recite.session.retryMode);
    response.finishedAt = new Date().toISOString();
    saveState(true);
    refreshComputedViews();
  }

  function chooseReciteAnswer(choiceIndex) {
    const session = ui.recite.session;
    if (!session || session.finished) return;
    const question = quizQuestionById.get(session.ids[session.currentIndex]);
    const response = question && session.responses[question.id];
    if (!response || response.status !== "active") return;
    const activeSlot = response.activeSlot;
    if (choiceIndex === activeSlot) {
      response.filled.push(choiceIndex);
      response.activeSlot += 1;
      response.lastWrong = null;
      if (response.filled.length === question.solutionBlocks.length) {
        finishReciteQuestion(question, response);
      }
    } else {
      response.mistakes += 1;
      response.remainingPoints = Math.max(0, response.remainingPoints - 1);
      response.mistakesBySlot[activeSlot] = (response.mistakesBySlot[activeSlot] || 0) + 1;
      response.lastWrong = { slot: activeSlot, choice: choiceIndex, at: Date.now() };
      if (response.remainingPoints === 0) {
        finishReciteQuestion(question, response);
      }
    }
    renderRecitePanel();
  }

  function renderReciteSetup() {
    normaliseReciteChapter();
    const stats = shortAnswerStats("all",subset());
    const chapterCounts = chapters.map((chapter) => ({
      chapter,
      count: subset().filter((question) => question.chapterId === chapter.id).length
    })).filter((item) => item.count > 0);
    const scoped = shortAnswerQuestionsForChapter(ui.recite.chapter);
    const eligible = scoped.filter((question) => !quizRecordFor(question.id)?.weak);
    const weak = scoped.filter((question) => quizRecordFor(question.id)?.weak);
    const printDocs = chapters.map((chapter) => ({
      chapter,
      pdfFile: chapter.r2.short.pdfFile,
      stats: shortAnswerStats(chapter.id)
    })).filter((item) => item.pdfFile && item.stats.total > 0);
    const chapterOptions = chapterCounts.map(({ chapter, count }) => `
      <option value="${chapter.id}" ${ui.recite.chapter === chapter.id ? "selected" : ""}>${chapter.number} · ${escapeHtml(chapter.name)}（${count} 题）</option>
    `).join("");
    return `
      <div class="sa-hero">
        <div>
          <span class="section-kicker">FILL IN THE ANSWER BLOCKS</span>
          <h2>选答案块，把参考答案一块一块拼完整</h2>
          <p>当前按所选简答专项抽题，打印资料包含本章全部简答。每轮最多随机抽 5 题；当前章节不足 5 题时全抽。每个空只有选对才填入，选错立刻显示红叉并扣 1 分。</p>
        </div>
        <div class="sa-hero-score">
          <strong>${formatPoints(stats.earnedPoints)} / ${formatPoints(stats.maxPoints)}</strong>
          <span>简答已积累分值</span>
        </div>
      </div>
      <div class="sa-overall-grid">
        <div><span>重点简答</span><strong>${stats.total} 题</strong></div>
        <div><span>已积累分值</span><strong>${formatPoints(stats.earnedPoints)} / ${formatPoints(stats.maxPoints)} 分</strong></div>
        <div><span>已掌握</span><strong>${stats.mastered} 题</strong></div>
        <div><span>错题待销账</span><strong>${stats.weak} 题</strong></div>
      </div>
      <section class="sa-print-library" aria-labelledby="recitePrintTitle">
        <div class="sa-print-heading">
          <div><span class="section-kicker">DOWNLOAD · PRINT · RECITE</span><h2 id="recitePrintTitle">简答题 PDF · 预览与打印</h2><p>四轮全部简答重点题按章成册，题干与参考答案均已排版为 A4 打印版。</p></div>
          <span class="sa-print-pill">${printDocs.length} 份 PDF · ${stats.total} 题 · ${formatPoints(stats.maxPoints)} 分</span>
        </div>
        <div class="sa-print-grid">
          ${printDocs.map(({ chapter, pdfFile, stats: chapterStats }) => `
            <div style="display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;align-items:center"><a class="sa-print-card is-${chapter.id}" href="${escapeHtml(pdfFile)}" target="_blank" rel="noopener">
              <span class="sa-print-index">${chapter.number}</span>
              <span class="sa-print-copy"><small>第${chapter.number}章 · 重点简答</small><strong>${escapeHtml(chapter.name)} · 简答题</strong><em>${chapterStats.total} 道题 · 共 ${formatPoints(chapterStats.maxPoints)} 分 · 含参考答案</em></span>
              <b>预览 PDF <i>↗</i></b>
            </a><a class="mini-resource" href="${escapeHtml(pdfFile)}" download="第${chapter.number}章_${escapeHtml(chapter.name)}_简答题.pdf">下载</a></div>
          `).join("")}
        </div>
        <p class="sa-print-note">点击章节卡片在新标签页预览，点击右侧「下载」保存 PDF。</p>
      </section>
      <section class="sa-setup-card">
        <div class="sa-setup-heading">
          <div><span class="section-kicker">CHAPTER & DRAW</span><h2>选择章节，开始抽背</h2></div>
          <span class="sa-rule-chip">每错扣 1 分</span>
        </div>
        <div class="sa-filter-row">
          <label for="reciteChapterSelect"><span>背诵章节</span>
            <select id="reciteChapterSelect">
              <option value="all" ${ui.recite.chapter === "all" ? "selected" : ""}>全部有题章节（${subset().length} 题）</option>
              ${chapterOptions}
            </select>
          </label>
          <div class="sa-draw-summary">
            <span>本轮可抽 <strong>${Math.min(5, eligible.length)}</strong> / 5 题</span>
            <span>待销账 <strong>${weak.length}</strong> 题</span>
          </div>
        </div>
        <div class="sa-start-actions">
          <button class="primary-button" type="button" data-recite-start ${eligible.length ? "" : "disabled"}>随机抽题 <span>${eligible.length ? `${Math.min(5, eligible.length)} 题` : "暂无可抽题"}</span></button>
          <button class="ghost-button sa-wrong-button" type="button" data-recite-start-wrong ${weak.length ? "" : "disabled"}>错题重刷 <span>${weak.length ? `${Math.min(5, weak.length)} 题待销账` : "暂无错题"}</span></button>
        </div>
        <div class="sa-rules">
          <div><b>01</b><span><strong>先看题干</strong>每题开始时只展示题干与答案结构。</span></div>
          <div><b>02</b><span><strong>选块填空</strong>选中答案块后自动填入当前空；选错标红叉并扣 1 分。</span></div>
          <div><b>03</b><span><strong>结算规则</strong>填完所有空或分值归零即结束；只有满分才算本次答对。</span></div>
        </div>
      </section>
      <div class="sa-weak-note"><strong>仅重点简答题 · 小测题 0 道</strong><span>只有已掌握的简答题才累计对应分值；非满分进入错题本，必须在“错题重刷”中连续 3 次满分销账后才重新计分。</span></div>
    `;
  }

  function renderReciteAnswerSlot(question, response, index) {
    const block = question.solutionBlocks[index];
    const title = shortAnswerSlotTitle(question, index);
    const isFilled = index < response.filled.length;
    const isActive = response.status === "active" && index === response.activeSlot;
    const wrongHere = response.lastWrong?.slot === index ? response.lastWrong : null;
    const mistakeCount = response.mistakesBySlot[index] || 0;
    let body = "";
    if (isFilled) {
      body = `<div class="sa-slot-filled">${block.html}</div>`;
    } else if (wrongHere) {
      const wrongBlock = question.solutionBlocks[wrongHere.choice];
      body = `
        <div class="sa-slot-wrong" role="status">
          <span class="sa-red-x" aria-label="填错">×</span>
          <div><strong>填错了，扣 1 分</strong><p>${wrongBlock.html}</p><small>这个空还没有填上，请继续选择。</small></div>
        </div>
      `;
    } else if (isActive) {
      body = '<div class="sa-slot-waiting"><span></span>从下方选择答案块填入这里</div>';
    } else {
      body = '<div class="sa-slot-locked">按顺序继续填写</div>';
    }
    return `
      <li class="sa-answer-slot ${isFilled ? "is-filled" : ""} ${isActive ? "is-active" : ""} ${wrongHere ? "is-wrong" : ""}" data-recite-slot="${index}">
        <div class="sa-slot-label">
          <span>${escapeHtml(title)}</span>
          ${isFilled ? `<em>${mistakeCount ? `<b class="sa-slot-x">×</b> 曾错 ${mistakeCount} 次` : "<b>✓</b> 已填入"}</em>` : isActive ? "<em>当前空</em>" : ""}
        </div>
        ${body}
      </li>
    `;
  }

  function renderReciteReference(question) {
    return `
      <div class="sa-reference">
        <span class="section-kicker">COMPLETE REFERENCE</span>
        <div class="sa-reference-list">${question.solutionBlocks.map((block, index) => `
          <div><strong>${escapeHtml(shortAnswerSlotTitle(question, index))}</strong><p>${block.html}</p></div>
        `).join("")}</div>
      </div>
    `;
  }

  function renderReciteQuestion(session) {
    const question = quizQuestionById.get(session.ids[session.currentIndex]);
    const response = session.responses[question.id];
    const total = session.ids.length;
    const resolved = response.status !== "active";
    const availableChoices = response.bankOrder.filter((choice) => !response.filled.includes(choice));
    const feedback = response.status === "passed"
      ? `<div class="sa-feedback is-passed"><b>✓</b><div><strong>全部填对，本题得分 ${formatPoints(response.score)} / ${formatPoints(response.maxPoints)}</strong><span>${escapeHtml(response.outcome.message)}</span></div></div>`
      : response.status === "partial"
        ? `<div class="sa-feedback is-wrong"><b>×</b><div><strong>答案已填完，但扣了 ${response.mistakes} 分：本题得分 ${formatPoints(response.score)} / ${formatPoints(response.maxPoints)}</strong><span>${escapeHtml(response.outcome.message)}</span></div></div>`
        : response.status === "failed"
          ? `<div class="sa-feedback is-wrong"><b>×</b><div><strong>本题 ${formatPoints(response.maxPoints)} 分已扣完</strong><span>${escapeHtml(response.outcome.message)}</span></div></div>`
          : `<div class="sa-feedback ${response.lastWrong ? "is-wrong" : ""}"><b>${response.lastWrong ? "×" : "−"}</b><div><strong>${response.lastWrong ? `刚才填错，已扣 1 分；本题还剩 ${response.remainingPoints} 分` : `本题还有 ${response.remainingPoints} 分，当前填第 ${response.activeSlot + 1} 空`}</strong><span>${response.lastWrong ? "当前空保持不变，从下方换一个答案块继续。" : "选中答案块后会立即判定并自动填入当前空。"}</span></div></div>`;
    return `
      <div class="sa-session-top">
        <button class="text-button" type="button" data-recite-exit>← 退出本组</button>
        <div>
          <span class="section-kicker">${session.retryMode ? "WRONG-ANSWER RETRY · 连续满分 3 次销账" : "SHORT-ANSWER RECITATION"}</span>
          <h2>${ui.recite.chapter === "all" ? "全部有题章节" : shortAnswerChapterName(question)} · ${session.retryMode ? "错题重刷" : "简答抽背"}</h2>
          <p>本组随机抽到 ${total} 题 · 当前第 ${session.currentIndex + 1} / ${total} 题 · 每错扣 1 分</p>
        </div>
        <div class="sa-session-count"><strong>${session.currentIndex + 1}</strong><span>/ ${total} 题</span></div>
      </div>
      <div class="sa-step-strip" aria-label="本组答题进度">
        ${session.ids.map((id, index) => {
          const stateName = session.responses[id].status === "active" ? index === session.currentIndex ? "current" : "pending" : session.responses[id].status;
          return `<i class="${stateName}"></i>`;
        }).join("")}
      </div>
      <article class="sa-question-card ${resolved ? `is-${response.status}` : ""}" data-recite-question="${question.id}">
        <div class="sa-question-meta">
          <div><span class="sa-question-no">${String(session.currentIndex + 1).padStart(2, "0")}</span><span>${escapeHtml(shortAnswerChapterName(question))} · 简答题</span></div>
          <div class="sa-points"><span>本题</span><strong>${formatPoints(response.remainingPoints)}</strong><small>/ ${formatPoints(response.maxPoints)} 分</small></div>
        </div>
        <div class="sa-stem"><span>题干</span><div>${question.promptHtml}</div></div>
        <div class="sa-board-heading"><div><span class="section-kicker">ANSWER BLOCKS</span><h3>参考答案填空</h3></div><span>共 ${question.solutionBlocks.length} 个空</span></div>
        <ol class="sa-answer-board">
          ${question.solutionBlocks.map((_, index) => renderReciteAnswerSlot(question, response, index)).join("")}
        </ol>
        ${feedback}
        ${resolved
          ? `<div class="sa-next-row">${response.status === "failed" ? '<span>分值已扣完，先对照完整答案复习一遍。</span>' : `<span>${session.currentIndex + 1 === total ? "本组题目已全部完成。" : "结算已写入错题系统，继续下一题。"}</span>`}<button class="primary-button" type="button" data-recite-next>${session.currentIndex + 1 === total ? "查看本组结果" : "下一题"} <span>→</span></button></div>${response.status === "failed" ? renderReciteReference(question) : ""}`
          : `<div class="sa-bank-wrap">
              <div class="sa-bank-heading"><div><span class="section-kicker">CHOOSE A BLOCK</span><h3>选择答案块</h3></div><span>已打乱顺序 · 选对自动填入</span></div>
              <div class="sa-answer-bank">
                ${availableChoices.map((choice) => {
                  const wrong = response.lastWrong?.choice === choice && response.lastWrong?.slot === response.activeSlot;
                  return `<button type="button" class="sa-answer-choice ${wrong ? "is-wrong" : ""}" data-recite-choice="${choice}" aria-label="${wrong ? "刚才选错的答案块：" : "选择这个答案块："}${escapeHtml(question.solutionBlocks[choice].html.replace(/<[^>]+>/g, ""))}">${wrong ? '<span class="sa-choice-x">×</span>' : '<span class="sa-choice-mark">选</span>'}<span class="sa-choice-copy">${question.solutionBlocks[choice].html}</span></button>`;
                }).join("")}
              </div>
            </div>`}
      </article>
    `;
  }

  function renderReciteResult(session) {
    const questions = session.ids.map((id) => quizQuestionById.get(id)).filter(Boolean);
    const responses = questions.map((question) => session.responses[question.id]);
    const perfect = responses.filter((response) => response.status === "passed").length;
    const score = responses.reduce((sum, response) => sum + response.score, 0);
    const maxScore = responses.reduce((sum, response) => sum + response.maxPoints, 0);
    const weakNow = subset().filter((question) => quizRecordFor(question.id)?.weak).length;
    return `
      <div class="sa-result-hero">
        <div>
          <span class="section-kicker">${session.retryMode ? "RETRY RESULT" : "RECITATION COMPLETE"}</span>
          <h2>本组简答完成：全对 ${perfect} / ${questions.length} 题</h2>
          <p>${session.chapter === "all" ? "全部有题章节" : chapters.find((chapter) => chapter.id === session.chapter)?.name} · 本组得分 <strong>${formatPoints(score)} / ${formatPoints(maxScore)} 分</strong>。全站还有 <strong>${weakNow}</strong> 道简答错题待销账。</p>
        </div>
        <div class="sa-result-score"><strong>${formatPoints(score)}</strong><span>/ ${formatPoints(maxScore)} 分</span></div>
      </div>
      <div class="sa-result-actions">
        <button class="primary-button" type="button" data-recite-again>${session.retryMode ? "再刷一组错题" : "再抽一组"} <span>→</span></button>
        <button class="ghost-button" type="button" data-recite-home>返回抽背设置</button>
      </div>
      <div class="sa-result-list">
        ${questions.map((question, index) => {
          const response = session.responses[question.id];
          return `
            <article class="sa-result-card ${response.status === "passed" ? "is-passed" : "is-wrong"}">
              <div class="sa-result-card-head"><span>第 ${index + 1} 题 · ${escapeHtml(shortAnswerChapterName(question))}</span><strong>${response.status === "passed" ? "全对" : response.status === "partial" ? "已填完 · 有扣分" : "分值扣完"} · ${formatPoints(response.score)} / ${formatPoints(response.maxPoints)} 分</strong></div>
              <div class="sa-result-prompt">${question.promptHtml}</div>
              <div class="sa-result-message">${escapeHtml(response.outcome.message)}</div>
            </article>
          `;
        }).join("")}
      </div>
    `;
  }

  function renderRecitePanel() {
    const root = $("#reciteApp");
    if (!root || !state) return;
    tabs();root.oninput=root.onclick=root.onchange=null;if(track>1)return renderCase(root);
    if (!subset().length) {
      root.innerHTML = '<div class="empty-state">该专项暂时没有可练习的题目。</div>';
      return;
    }
    if (ui.recite.mode === "session" && ui.recite.session) {
      root.innerHTML = ui.recite.session.finished ? renderReciteResult(ui.recite.session) : renderReciteQuestion(ui.recite.session);
    } else {
      root.innerHTML = renderReciteSetup();
    }
  }

  function handleReciteClick(event) {
    if (!event.target.closest("#reciteApp")) return false;
    if (event.target.closest("[data-recite-start]")) {
      startReciteSession(false);
      return true;
    }
    if (event.target.closest("[data-recite-start-wrong]")) {
      startReciteSession(true);
      return true;
    }
    const choice = event.target.closest("[data-recite-choice]");
    if (choice) {
      chooseReciteAnswer(Number(choice.dataset.reciteChoice));
      return true;
    }
    if (event.target.closest("[data-recite-exit], [data-recite-home]")) {
      ui.recite.mode = "setup";
      ui.recite.session = null;
      renderRecitePanel();
      return true;
    }
    if (event.target.closest("[data-recite-next]")) {
      const session = ui.recite.session;
      if (!session) return true;
      if (session.currentIndex + 1 >= session.ids.length) session.finished = true;
      else session.currentIndex += 1;
      renderRecitePanel();
      return true;
    }
    if (event.target.closest("[data-recite-again]")) {
      startReciteSession(Boolean(ui.recite.session?.retryMode));
      return true;
    }
    return false;
  }

  function handleReciteChange(event) {
    if (event.target.matches("#reciteChapterSelect")) {
      ui.recite.chapter = event.target.value;
      normaliseReciteChapter();
      renderRecitePanel();
      return true;
    }
    return false;
  }

  function handleDocumentClick(event) {
    if (handleReciteClick(event)) return;
    if (handleQuizClick(event)) return;
    const navItem = event.target.closest("[data-panel]");
    if (navItem) {
      switchPanel(navItem.dataset.panel);
      return;
    }

    const goPanel = event.target.closest("[data-go-panel]");
    if (goPanel) {
      switchPanel(goPanel.dataset.goPanel);
      return;
    }

    if (!event.target.closest("#accountMenu") && !event.target.closest("#accountMenuButton")) {
      closeAccountMenu();
    }
  }

  function handleDocumentInput(event) {
    const target = event.target;

    if (target.matches("[data-r1-chapter]")) {
      state.r1[target.dataset.r1Chapter] = target.checked;
      saveState();
      refreshComputedViews();
      return;
    }

    if (target.matches("[data-question-input]")) {
      const chapterId = target.dataset.chapterId;
      const typeId = target.dataset.typeId;
      const chapter = chapters.find((item) => item.id === chapterId);
      const total = chapter?.r2[typeId].total || 0;
      const value = Math.round(clamp(Number(target.value) || 0, 0, total));
      if (String(value) !== target.value) target.value = String(value);
      state.r2[chapterId][typeId] = value;
      saveState();
      refreshComputedViews();
      return;
    }

    if (target.matches("[data-exam-score]")) {
      state.r3[target.dataset.examScore].score = target.value;
      saveState();
      return;
    }

    if (target.matches("[data-exam-total]")) {
      state.r3[target.dataset.examTotal].total = target.value;
      saveState();
      return;
    }

    if (target.matches("[data-paper], [data-exam-done]")) {
      const id = target.dataset.paper || target.dataset.examDone;
      const rec = state.r3[id];
      const boxes = Array.from(document.querySelectorAll(`[data-paper="${id}"]`));
      if (target.dataset.examDone) boxes.forEach(box=>box.checked=target.checked);
      rec.questions = boxes.filter(box=>box.checked).map(box=>box.value);
      rec.done = rec.questions.length === boxes.length;
      document.querySelector(`[data-exam-done="${id}"]`).checked = rec.done;
      rec.completedAt = rec.done ? dateKey() : "";
      
      saveState();
      refreshComputedViews();
    }
  }

  function initialize() {
    renderSavedAccounts();

    $("#accountForm").addEventListener("submit", (event) => {
      event.preventDefault();
      createOrOpenAccount($("#studentIdInput").value);
    });

    $("#logoutButton").addEventListener("click", logoutAccount);
    $("#editNicknameButton").addEventListener("click", showNicknameDialog);
    $("#accountMenuButton").addEventListener("click", () => toggleAccountMenu());
    $("#exportButton").addEventListener("click", exportProgress);
    $("#importButton").addEventListener("click", () => $("#importInput").click());
    $("#importInput").addEventListener("change", (event) => importProgress(event.target.files[0]));

    $("#nicknameForm").addEventListener("submit", saveNickname);
    $("#closeNicknameDialog").addEventListener("click", () => $("#nicknameDialog").close());
    $("#cancelNicknameButton").addEventListener("click", () => $("#nicknameDialog").close());
    $("#chapterSearch").addEventListener("input", (event) => {
      const query = event.target.value.trim().toLowerCase();
      $$("[data-chapter-card]").forEach((card) => {
        card.hidden = Boolean(query) && !card.dataset.search.includes(query);
      });
    });

    $("#questionChapterFilter").addEventListener("change", (event) => {
      ui.questionChapter = event.target.value;
      applyQuestionFilters();
    });

    $("#questionTypeFilter").addEventListener("click", (event) => {
      const button = event.target.closest("[data-type-filter]");
      if (!button) return;
      ui.questionType = button.dataset.typeFilter;
      $$("#questionTypeFilter button").forEach((item) => {
        item.classList.toggle("is-active", item === button);
      });
      applyQuestionFilters();
    });

    document.addEventListener("click", handleDocumentClick);
    document.addEventListener("input", handleDocumentInput);
    document.addEventListener("change", handleQuizChange);
    document.addEventListener("change", handleReciteChange);
    document.addEventListener("input", handleQuizInput);

    const savedSession = localStorage.getItem(ACTIVE_ACCOUNT_KEY);
    if (savedSession && accounts[savedSession]) {
      enterAccount(savedSession);
    } else {
      showAccountGate("");
    }
  }

const shaft=[["车","下料",""],["热","正火",""],["车","1. 粗车端面，钻中心孔<br>2. 粗车外圆<br>3. 半精车外圆<br>4. 切槽<br>5. 倒角","轴端毛坯外圆面<br>中心孔<br><br><br>　"],["铣","1. 粗铣键槽<br>2. 精铣键槽","中心孔"],["热","调质处理 HRC 30～35",""],["钳","修研中心孔",""],["磨","1. 粗磨外圆<br>2. 精磨外圆","中心孔"],["检","按图纸要求检验",""]];
const papers=window.paperBank.map((rows,i)=>rows.map((row,j)=>{
 const [title,ans,detail,note,img,opts]=row.split('|'),exam=exams[i],key=exam.keys[j],[g,n]=key.split('-');
 return {title,ans,detail,note,img,opts:opts?.split('/')||['正确','错误'],codes:opts?'ABCD':'√×',key,id:exam.id+'_'+key,points:exam.points[g][n-1],group:exam.groups[g][0],n}
}));
const figure=q=>q.img?`<a target="_blank" href="assets/${q.img}158.jpg"><img alt="原卷题图，点击放大" src="assets/${q.img}158.jpg"></a>`:'';
const explain=q=>q.img==="shaft"?`<section class="explain"><h3>传动轴机械加工工艺过程</h3><table style="font-size:15px;line-height:1.65"><thead><tr><th>工序</th><th>工种</th><th>工序内容</th><th>定位基准</th></tr></thead><tbody>${shaft.map((r,i)=>`<tr><td>${i+1}</td>${r.map(x=>`<td style="vertical-align:top">${x}</td>`).join('')}</tr>`).join('')}</tbody></table></section>`:`<section class="explain"><small>参考解答　/　${q.ans?'判题依据':'作答要点'}</small><h3>${q.ans? q.ans+'　'+q.opts[q.codes.indexOf(q.ans)]:'分步解析'}</h3>${q.detail.split(/\/(?=[^/]{1,14}｜)/).map((v,i)=>{let [k,x]=v.split('｜');return x?`<p><b>0${i+1}　${k}</b>${x}</p>`:`<p>${k}</p>`}).join('')}<aside><b>解题提醒</b>${q.note}</aside></section>`;
function mountPaper(){
 const root=$("#paper158"),store=state.paper158??={};
 let p=store.p===1?1:0,book=false;
 function draw(){
 const list=papers[p],e=exams[p],idx=+store['i'+p]||0,q=list[idx]||list[0],d=store[q.id]??={},score=x=>store[x.id]?.score;
 const wrong=list.filter(x=>score(x)!=null&&score(x)<x.points);
 const total=list.reduce((n,x)=>n+(+score(x)||0),0);
 const btn=(k,v,on=false)=>`<button type="button" data-p158="${k}" aria-pressed="${on}">${v}</button>`;
 const options=(x,read)=>x.ans?`<div class="choices">${x.opts.map((t,j)=>read?`<span>${x.codes[j]}　${t}</span>`:btn('o'+j,x.codes[j]+'　'+t,d.text===x.codes[j])).join('')}</div>`:'';
 const title=x=>`<small>${x.group}　/　第 ${x.n} 题　·　${x.points} 分</small><h3>${x.title}</h3>${figure(x)}`;
 root.innerHTML=`<header><small>2022 秋　 /　 真题研习</small><h2>${e.title}</h2><div>${btn('p0','冷加工卷',!p)}${btn('p1','综合卷',!!p)}${btn('book',book?'返回作答':'全卷精讲',book)}${book?btn('print','打印解析'):btn('wrong','复练错题 · '+wrong.length)}</div></header><div class="sheet"><small>参考解析由题面推导，非官方答案。${book?'':'提交后同步打卡，主观题对照要点自评。'}</small>${book?list.map(x=>`<article>${title(x)}${options(x,true)}${explain(x)}</article>`).join(''):`<p>已评分 ${list.filter(x=>score(x)!=null).length} / ${list.length} 题　·　累计 ${total} / 100 分</p><details><summary>答题卡　·　当前第 ${idx+1} / ${list.length} 题</summary>${e.groups.map(([label],g)=>`<p>${label}</p>${list.map((x,i)=>x.key.startsWith(g+'-')?btn('j'+i,x.n+(score(x)==null?'':score(x)===x.points?' ✓':' ✕'),idx===i):'').join('')}`).join('')}</details><article>${title(q)}${d.sent?`<p class="mine">我的答案　${escapeHtml(d.text)}　·　${d.score??'待评'} / ${q.points} 分</p>${options(q,true)}${explain(q)}${q.ans?'':`<label>自评得分 <select id="mark158"><option value="">请选择</option>${Array.from({length:q.points+1},(_,i)=>`<option ${d.score===i?'selected':''}>${i}</option>`).join('')}</select></label>`}${btn('retry','重新练习')}`: (q.ans?options(q,false):`<textarea aria-label="我的答案" placeholder="按要点作答，自动保存草稿…" rows="6">${escapeHtml(d.text||'')}</textarea>`)+btn('send','提交并看解析',true)}</article>${idx?btn('prev','← 上一题'):''}${idx<list.length-1?btn('next','下一题 →'):btn('book','查看全卷精讲')}</div>`}</div>`;
 root.oninput=ev=>{if(ev.target.tagName==='TEXTAREA'){d.text=ev.target.value;saveState(true)}};
 root.onchange=ev=>{if(ev.target.id==='mark158'&&ev.target.value!==''){d.score=+ev.target.value;saveState(true);draw()}};
 root.onclick=ev=>{
 const k=ev.target.closest('[data-p158]')?.dataset.p158;if(!k)return;
 if(k==='print'){document.body.classList.add('printing158');window.print();document.body.classList.remove('printing158');return}
 let jump=true;
 if(k==='book')book=!book;
 else if(k==='p0'||k==='p1')store.p=p=+k[1];
 else if(k==='wrong'){if(!wrong.length)return showToast('暂无已评分的错题');store['i'+p]=list.indexOf(wrong.find(x=>list.indexOf(x)>idx)||wrong[0]);store[list[store['i'+p]].id].sent=false}
 else if(k==='retry'){d.sent=false;d.text='';}
 else if(k[0]==='o'){d.text=q.codes[+k[1]];jump=false}
 else if(k==='send'){
 if(!d.text?.trim())return showToast('请先填写答案');
 d.sent=true;d.score=q.ans?Number(q.ans===d.text):null;
 const box=document.querySelector(`[data-paper="${e.id}"][value="${q.key}"]`);if(!box.checked)box.click();
 }else store['i'+p]=k[0]==='j'?+k.slice(1):idx+(k==='next'?1:-1);
 saveState(true);draw();if(jump)root.scrollIntoView({block:'start'});
 };
 }
 draw()
}

  initialize();
})();


