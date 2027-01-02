(()=>{
const qs=[["适合大批量生产小型、薄壁、形状复杂的低熔点合金铸件的方法是",["金属型铸造","压力铸造","低压铸造"],1,"小型、薄壁、复杂、低熔点，四个条件合起来指向压铸。"],["适合生产大口径铸铁管的方法是",["离心铸造","熔模铸造","低压铸造"],0,"离心铸造是大口径铸铁管的主要生产方法。"],["主要用于生产冷冲模具及大型铸件的方法是",["压力铸造","离心铸造","消失模铸造"],2,"大型铸件和冷冲模具是消失模铸造的典型应用。"],["生产质量要求高的铝、镁合金气缸体，宜采用",["离心铸造","低压铸造","消失模铸造"],1,"低压铸造充型平稳，适合质量要求高的铝、镁合金铸件。"],["制造形状复杂、难以切削的高熔点合金小型精密叶片，宜采用",["熔模铸造","压力铸造","金属型铸造"],0,"熔模铸造可生产复杂薄壁精密件，尤其适合难切削合金。"],["大批生产形状不复杂的中小型铜合金铸件，宜采用",["消失模铸造","熔模铸造","金属型铸造"],2,"铜、铝合金，不复杂的中小件，大批量生产，选金属型。"],["下列铸件中，最适宜采用离心铸造的是",["气缸体","气缸盖","气缸套"],2,"气缸套属于管套类。注意区别气缸体、气缸盖。"],["同一铸件内外层采用不同金属制造的双金属轴承，宜采用",["离心铸造","低压铸造","熔模铸造"],0,"离心铸造便于分层浇注两种金属。"],["大批生产带镶嵌件的小型薄壁锌合金壳体，宜采用",["熔模铸造","压力铸造","离心铸造"],1,"压铸适合高效生产带镶嵌件的小型复杂薄壁件。"],["生产长度较大的铸铁管，宜采用",["立式离心铸造","卧式离心铸造","热压室压铸"],1,"卧式绕水平轴旋转，适合长管，铸件壁厚均匀。"],["又称永久型铸造的是",["金属型铸造","熔模铸造","消失模铸造"],0,"金属型可以反复使用，又称永久型。"],["又称精密铸造的是",["低压铸造","压力铸造","熔模铸造"],2,"按课程用语，熔模铸造又称精密铸造。"],["又称实型铸造、绿色铸造的是",["熔模铸造","消失模铸造","金属型铸造"],1,"消失模铸造又称实型铸造、绿色铸造。"],["利用自由表面形成圆筒形铸件内孔，可省去型芯和浇注系统的是",["离心铸造","低压铸造","压力铸造"],0,"离心铸造圆筒件时，金属液贴壁形成自由内表面。"],["铸件内表面呈抛物线形的铸造方法是",["卧式离心铸造","金属型铸造","立式离心铸造"],2,"立式绕垂直轴旋转，内表面呈抛物线形。"],["铸件易产生皮下气孔，通常不宜用热处理提高性能的是",["低压铸造","压力铸造","离心铸造"],1,"常规压铸高速充型易卷气，受热时气体膨胀可能使表面鼓泡。"],["压室与金属液接触时间短，适合较高熔点合金的压铸方法是",["冷压室压铸","热压室压铸","低压铸造"],0,"冷压室与金属液接触时间短。"],["金属液沿升液管进入铸型，施加压力为 20～70 kPa 的方法是",["压力铸造","离心铸造","低压铸造"],2,"升液管、低气压、平稳充型是低压铸造的识别条件。"],["下面对于特种铸造的描述错误的是",["压力铸造容易获得薄壁铸件","熔模铸造可以没有分型面","离心铸造可以获得双金属件","压力铸造时，铸件不易产生气孔"],3,"压铸件容易产生皮下气孔，故“不易产生气孔”错误。"],["下列有关离心铸造的说法，错误的是",["铸件由外向内顺序凝固","内表面尺寸容易控制","便于制造双金属铸件","铸件易产生偏析"],1,"离心铸件内表面较粗糙，内表面尺寸不易控制。"],["下列铸造方法与典型应用搭配错误的是",["压力铸造与薄壁锌合金壳体","低压铸造与优质铝合金缸盖","熔模铸造与大口径铸铁管","消失模铸造与大型冷冲模具"],2,"大口径铸铁管主要采用离心铸造。"],["下列关于低压铸造的说法，错误的是",["只能采用金属型","充型压力和充型速度便于控制","能减少铝合金铸件的针孔缺陷","可省去补缩冒口"],0,"低压铸造通常采用金属型，但可适应多种铸型。"],["下列关于消失模铸造的说法，错误的是",["可直接铸出孔、槽","铸件清理简单","尺寸精度接近熔模铸造","浇注时泡沫塑料不会产生热解缺陷"],3,"泡沫塑料高温热解可能导致铸件缺陷。"],["下列关于特种铸造的说法，错误的是",["金属型铸造可一型多铸","熔模铸造只适于大批量生产","压铸高熔点合金时压型寿命低","卧式离心铸造的铸件壁厚均匀"],1,"熔模铸造生产批量不受限制。"]];
const panel=document.querySelector('#panel-quiz');
const box=document.createElement('details');
box.id='casting-drill';
panel.querySelector('.quiz-heading').after(box);
box.innerHTML='<summary><strong>特种铸造专项</strong>　24 道单选 · 额外进度最高 +2% <b>展开练习</b></summary><section></section>';
const css=document.createElement('style');
css.textContent=`
#casting-drill{margin:16px 0;border:1px solid #bdd7ce;border-radius:16px;background:#fffefa;color:#183841;overflow:hidden}
#casting-drill summary{cursor:pointer;background:#edf6ef;padding:18px;color:#085f56;font-size:14px}
#casting-drill summary strong{font-size:18px}
#casting-drill summary b{float:right}
#casting-drill section{padding:clamp(12px,3vw,28px)}
#casting-drill button{font:inherit;cursor:pointer;border:1px solid #cadad6;padding:9px 14px;border-radius:10px;background:white;color:#183841;margin:3px}
#casting-drill button:hover{border-color:#007268}
#casting-drill button:disabled{cursor:default;opacity:1}
#casting-drill button.y{background:#d9f4e8;color:#005f49}
#casting-drill button.n{background:#ffebdf;color:#963913}
#casting-drill button.sel{outline:2px solid #153b54}
#casting-drill button.go{background:#08675f;color:white}
#casting-drill article button{display:block;width:100%;text-align:left;margin:8px 0;padding:13px}
#casting-drill h3{line-height:1.6;margin:18px 0;font-size:18px}
#casting-drill aside{background:#f4f3e9;padding:15px;line-height:1.8;margin:14px 0}
#casting-drill footer{display:flex;flex-wrap:wrap;align-items:center;gap:5px;margin:12px 0}
#casting-drill nav{display:flex;flex-wrap:wrap;margin-top:15px}
#casting-drill nav button{width:37px;padding:7px 0;font-size:14px}
@media(max-width:600px){#casting-drill summary b{display:none}#casting-drill summary strong{display:block}}
`;
document.head.append(css);
const body=box.querySelector('section'),abc='ABCD';
let key,s;
const account=()=>localStorage.getItem('metalworking-review-2026-active-account-v1');
const fresh=()=>({i:0,a:{},retry:false});
function earned(record){
 const ids=new Set(record.earned||[]);
 return qs.map((q,i)=>i).filter(i=>ids.has(i)||record.a[i]===qs[i][2]);
}
window.castingBonus=id=>{
 const record=JSON.parse(localStorage.getItem('cast226:'+id)||'null')||fresh();
 return earned(record).length*2/qs.length;
};
function load(){key=account();s=JSON.parse(localStorage.getItem('cast226:'+key)||'null')||fresh();s.earned=earned(s);render()}
function render(){
 const {i,a}=s,[title,opts,answer,why]=qs[i],picked=a[i],done=picked!=null;
 const count=Object.keys(a).length,wrong=qs.map((q,k)=>k).filter(k=>a[k]!=null&&a[k]!==qs[k][2]);
 const btn=(id,label,cl='')=>'<button type="button" data-cast="'+id+'" class="'+cl+'">'+label+'</button>';
 const status=k=>a[k]==null?'':a[k]===qs[k][2]?'y':'n';
 body.innerHTML=`<div>累计答对 ${earned(s).length} / 24　额外进度 +${Number((earned(s).length*2/qs.length).toFixed(2))}%（上限 2%，重练不重复加分）<br>本轮已答 ${count} / 24　答对 ${count-wrong.length}　错题 ${wrong.length}　<a href="assets/casting226.pdf" target="_blank" rel="noopener">查看笔记 ↗</a></div>
 <h3>第 ${i+1} 题　${title}（　）</h3><article>${opts.map((v,k)=>'<button type="button" data-cast="a'+k+'" '+(done?'disabled':'')+' class="'+(done&&k===answer?'y':picked===k?'n':'')+'">'+abc[k]+'　'+v+(done&&k===answer?'　✓ 正确':picked===k?'　× 你的选择':'')+'</button>').join('')}</article>
 <div aria-live="polite">${done?'<aside><strong>'+(picked===answer?'答对了':'正确答案为 '+abc[answer])+'</strong>　'+why+'</aside>':''}</div>
 <footer>${btn('prev','上一题')}${btn('next',count<24?'下一道未答':'下一题','go')}${status(i)==='n'?btn('redo','重做本题'):''}${wrong.length?btn('wrong','错题重练（'+wrong.length+'）'):''}${btn('reset','重新开始')}</footer>
 <nav aria-label="专项题号">${qs.map((q,k)=>btn(k,k+1,status(k)+(k===i?' sel':''))).join('')}</nav>`;
}
box.ontoggle=()=>{box.querySelector('summary b').textContent=box.open?'收起练习':'展开练习';if(box.open)load()};
body.onclick=e=>{
 let id=e.target.closest('button')?.dataset.cast;if(id==null)return;
 if(key!==account())return load();
 const {i,a}=s;
 if(id==='reset'){if(!confirm('清空本轮作答，保留已得额外进度，重新开始？'))return;s={...fresh(),earned:earned(s)}}
 else if(id==='redo')delete a[i];
 else if(id==='wrong'){s.i=qs.findIndex((q,k)=>a[k]!=null&&a[k]!==q[2]);delete a[s.i]}
 else if(id==='next'){s.i=(i+1)%24;for(let j=1;j<=24;j++){let k=(i+j)%24;if(a[k]==null){s.i=k;break}}}
 else if(id==='prev')s.i=(i+23)%24;
 else if(id.startsWith('a')){if(a[i]!=null)return;a[i]=Number(id[1])}
 else s.i=Number(id);
 const previous=s.earned.length;s.earned=earned(s);localStorage.setItem('cast226:'+key,JSON.stringify(s));render();if(previous!==s.earned.length)window.dispatchEvent(new Event('casting-progress'))
};
new MutationObserver(()=>{if(box.open&&key!==account()){box.open=false;body.innerHTML=''}}).observe(document.querySelector('#appShell'),{attributes:true,attributeFilter:['hidden']});
window.dispatchEvent(new Event('casting-progress'));
})();
