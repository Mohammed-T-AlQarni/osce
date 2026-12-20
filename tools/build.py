"""Build the single-file site: src/ -> ../index.html (served by GitHub Pages).
Usage: python3 tools/build.py   (from anywhere)"""
import os,glob,datetime
REPO=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); SRC=os.path.join(REPO,'src')
t=open(SRC+'/index.template.html').read(); css=open(SRC+'/app.css').read()
datafiles=sorted(glob.glob(SRC+'/data/*.js'))
data=''.join(f'<script>/* {os.path.basename(f)} */\n{{\n'+open(f).read().replace('</script','<\\/script')+'\n}\n</script>\n' for f in datafiles)
js=open(SRC+'/app.js').read().replace('</script','<\\/script')
BUILD=datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%S')
t=t.replace('<head>','<head>\n<meta name="osce-build" content="'+BUILD+'">\n<script>window.OSCE_BUILD="'+BUILD+'";</script>',1)
html=t.replace('<!--CSS-->','<style>\n'+css+'\n</style>').replace('<!--DATA-->',data).replace('<!--APP-->','<script>\n'+js+'\n</script>')
open(os.path.join(REPO,'index.html'),'w').write(html)
print('built',len(html)//1024,'KB',len(datafiles),'data files ->',os.path.join(REPO,'index.html'))
