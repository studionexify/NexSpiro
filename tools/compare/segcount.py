import sys,re,gzip,math,collections
# extrusion move count and mean length per feature
f=sys.argv[1]
op=gzip.open if f.endswith('.gz') else open
feat='';x=y=0;n=collections.Counter();d=collections.Counter()
for l in op(f,'rt'):
    m=re.match(r'; ?(?:FEATURE|TYPE): ?(.*)',l)
    if m: feat=m.group(1).strip().lower()
    c=l.split(';')[0].strip()
    if not re.match(r'G[0123] ',c): continue
    a=dict(re.findall(r'([XYZEFIJ])(-?\d*\.?\d+)',c))
    nx=float(a.get('X',x));ny=float(a.get('Y',y));ln=math.hypot(nx-x,ny-y)
    if 'E' in a and float(a['E'])>0 and ln>0: n[feat]+=1;d[feat]+=ln
    x,y=nx,ny
for k in n: print(k.ljust(22),n[k],round(d[k]/n[k],2))
