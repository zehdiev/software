import pathlib
S=pathlib.Path(__file__).parent/'src'
O=pathlib.Path(__file__).parent/'out'
css=(S/'style.css').read_text()
js='\n'.join((S/f).read_text() for f in ['core.js','win.js','word.js','excel.js','ppt.js','net.js','biz.js','ikt.js','sched.js','tour.js','tours.js'])
html=(S/'shell.html').read_text().replace('/*CSS*/',css).replace('/*JS*/',js)
import sys
out=O if len(sys.argv)<2 else pathlib.Path(sys.argv[1])
out.mkdir(exist_ok=True)
(out/'index.html').write_text(html)
print(len(html))
