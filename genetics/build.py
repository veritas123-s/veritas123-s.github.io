"""Rebuild the self-contained HTML and syllabus index with Python 3."""
from pathlib import Path
import json, re, subprocess
from collections import Counter
root = Path(__file__).resolve().parent
def read(name):
    return (root / name).read_text(encoding="utf-8")
src = read("index.html")
src = src.replace('<link rel="stylesheet" href="atlas.css">', "<style>" + read("atlas.css") + "</style>")
scripts = re.findall(r'<script src="(.*?)"></script>',src)
pages = {k: read(k) for k in ['operons.html','translation.html']}
inline = json.dumps(pages,ensure_ascii=False).replace("<",r"\u003c")
src = src.replace('<script src="core.js"></script>', '<script>window.ATLAS_PAGES='+inline+';</script>\n<script src="core.js"></script>')
for f in scripts:
    script = read(f)
    assert "</script" not in script.lower()
    src = src.replace('<script src="'+f+'"></script>', "<script>\n" + script + "\n</script>")
(root / 'genetics-offline.html').write_text(src,encoding='utf-8',newline='\n')
# Read the lesson metadata in exactly the order loaded by the entry page.
check = """const fs=require('fs'), vm=require('vm'),c=vm.createContext({});
for(const f of %s)vm.runInContext(fs.readFileSync(f,'utf8'),c,{filename:f});
const data=vm.runInContext('catalogue',c);if(new Set(data.map(x=>x.id)).size!==data.length)throw Error('Duplicate ID');
for(const item of data){
  if(item.embed){if(!fs.existsSync(item.embed.split('#')[0]))throw Error(item.embed);continue}
  for(let m=0;m<(item.modes?.length||1);m++){
   const n=(item.variants?.[m]?.steps||item.steps).length;
   for(let j=0;j<=n*8;j++){let s=item.draw(j/8,m);if(!s||/NaN|undefined|Infinity/.test(s))throw Error(item.id+' '+m+' '+j)}
  }
}
process.stdout.write(JSON.stringify(data))""" % json.dumps([f for f in scripts if f!='app.js'])
items=json.loads(subprocess.check_output(['node','-e',check],cwd=root).decode('utf8'))
chapters={101:'遗传与疾病',102:'人类基因组',103:'DNA 复制与修复',104:'转录与 RNA 加工',105:'蛋白质翻译',106:'基因表达调控',107:'人类胚胎早期发育',108:'染色体与染色体病',109:'单基因遗传',110:'多基因遗传',111:'群体遗传',113:'线粒体遗传',115:'表观遗传',114:'肿瘤遗传',116:'临床遗传'}
assert all(item["ch"] in chapters for item in items)
url='https://veritas123-s.github.io/genetics/'
codes=set(k for item in items for k in re.findall(r'\d{5}(?:\.\d+)?',item['code']))
rows=['# 医学遗传与胚胎发育 · 过程动画图谱','',f'[进入动画图谱]({url}) · [下载离线版]({url}genetics-offline.html) · [复制叉]({url}#dna-fork) · [原肠胚]({url}#gastrulation) · [双轨翻译]({url}#translation) · [乳糖操纵子]({url}#lac)','',f'按教学大纲整理为 {len(chapters)} 章、{len(items)} 节，对应 {len(codes)} 个大纲编号。一个过程可对应多个编号，同一节的不同演示条件合并计数。名词、疾病表现与其他静态条目按需在相关动画中解释。','',
'在目录搜索编号、分子名或阶段。使用空格切换播放状态，方向键逐步查看，拖动进度条定位中间画面。切换条件可对照同一过程。普通动画可打印分步图，操纵子与翻译对照页使用各自的播放控件。进度与收藏只存于本机浏览器。','',
'## 本地使用和构建','',
'离线使用时，下载并用浏览器打开 `genetics-offline.html` 即可。分模块版本以 `index.html` 为入口，无需安装前端依赖。使用 Python 3.10+ 与 Node.js 18+ 执行 `python build.py` 可检查所有动画情景，重新生成离线版与下方目录。','',
'图形比例、时间和计算例子为教学示意。内容用于课程复习，不作为诊疗依据。参考资料可在页面右上角查看。','',
'## 章节索引','', '| 章节 | 动画节数 |', '| --- | ---: |']
for k,title in chapters.items():
    entries=[i for i in items if i['ch']==k]
    rows.append(f"| {k}　[{title}]({url}#{entries[0]['id']}) | {len(entries)} |")
for k,title in chapters.items():
    rows+=['',f'## {k}　{title}','','| 大纲编号 | 点击播放 |','| --- | --- |']
    for item in items:
        if item['ch']==k:rows.append(f"| {item['code']} | [{item['title']}]({url}#{item['id']}) |")
(root/'README.md').write_text('\n'.join(rows)+'\n',encoding='utf-8',newline='\n')
print(len(items),len(codes),len(src.encode('utf8')),Counter(x['ch'] for x in items))

