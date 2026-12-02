import sys,re,gzip,collections,math
# feed rate histogram (mm/s) of extrusion moves by feature, weighted by length: python3 speeds.py file [feature]
f=sys.argv[1]
op=gzip.open if f.endswith('.gz') else open
feat='';F=0;x=y=0;h=collections.defaultdict(lambda: collections.defaultdict(float));tm=collections.defaultdict(float)
for l in op(f,'rt'):
    m=re.match(r'; ?(?:FEATURE|TYPE): ?(.*)',l)
    if m: feat=m.group(1).strip().lower()
    if not re.match(r'G[0123] ',l): continue
    a=dict(re.findall(r'([XYZEFIJ])(-?\d*\.?\d+)',l.split(';')[0]))
    if 'F' in a: F=float(a['F'])
    nx=float(a.get('X',x));ny=float(a.get('Y',y))
    ln=math.hypot(nx-x,ny-y)
    if 'E' in a and float(a['E'])>0 and ln>0:
        h[feat][round(F/60)]+=ln; tm[feat]+=ln/(F/60)
    x,y=nx,ny
for ft in h:
    if len(sys.argv)>2 and sys.argv[2] not in ft: continue
    tot=sum(h[ft].values())
    top=sorted(h[ft].items(),key=lambda kv:-kv[1])[:6]
    print(ft.ljust(20),round(tot),'mm  time',round(tm[ft]),'s  ',[(k,round(v/tot*100)) for k,v in top])
