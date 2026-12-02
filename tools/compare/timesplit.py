import sys,re,gzip,math,collections
# plain (distance / feed) time by category: python3 timesplit.py file
f=sys.argv[1]
op=gzip.open if f.endswith('.gz') else open
F=1800;x=y=z=0;t=collections.defaultdict(float);n=collections.defaultdict(int);d=collections.defaultdict(float);rel=True
for l in op(f,'rt'):
    c=l.split(';')[0].strip()
    if c.startswith('M83'): rel=True
    if c.startswith('M82'): rel=False
    if not re.match(r'G[0123] ',c):
        m=re.match(r'G4 [PS]?(\d+)',c)
        continue
    a=dict(re.findall(r'([XYZEFIJP])(-?\d*\.?\d+)',c))
    if 'F' in a: F=float(a['F'])
    nx=float(a.get('X',x));ny=float(a.get('Y',y));nz=float(a.get('Z',z))
    ln=math.sqrt((nx-x)**2+(ny-y)**2+(nz-z)**2)
    e=float(a['E']) if 'E' in a else 0
    if ln==0 and e<0: k='retract'; ln=abs(e); ff=F
    elif ln==0 and e>0: k='deretract'; ln=abs(e); ff=F
    elif e>0: k='extrude'; ff=F
    elif e<0: k='wipe'; ff=F
    elif nz!=z and nx==x and ny==y: k='zmove'; ff=F
    else: k='travel'; ff=F
    t[k]+=ln/(ff/60) if ff>0 else 0; n[k]+=1; d[k]+=ln
    x,y,z=nx,ny,nz
tot=0
for k in t:
    print(k.ljust(10),n[k],round(d[k]),'mm',round(t[k]),'s'); tot+=t[k]
print('plain total',round(tot))
