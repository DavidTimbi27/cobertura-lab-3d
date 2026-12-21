from pathlib import Path
import csv, json, sys, shutil, pickle, hashlib
import numpy as np

root=Path(__file__).resolve().parents[1]
dirs='1.2_Filtro 1.3_Malla 1.4_Control 2.1_LogDistance 2.2_ESP32 2.3_Matriz 3.1_Modelo 3.2_Validacion 3.3_Pipeline 3.4_Mapas 4.1_Protocolo 4.3_Escenario'.split()
F,M,C,L,E,D,T,V,P,H,A,B=[root/i for i in dirs]
for folder in (F,M,C,L,E,D,T,V,P,H,A,B): folder.mkdir(exist_ok=True)
sys.path.insert(0,str(L))
from base import ajustar

def write(path,s):
    path.write_text(s,encoding='utf8')
def table(path,header,rows):
    with path.open('w',newline='',encoding='utf8') as f:
        w=csv.writer(f)
        w.writerow(header.split())
        w.writerows(rows)

assert len(list(F.rglob('*.ply')))==21
dim=json.loads((M/'geometria.json').read_text())['dimensions_m']
tape={}
if (C/'cinta_plantilla.csv').exists():
    with (C/'cinta_plantilla.csv').open(encoding='utf-8-sig') as f:
        tape={r['dimension']:r['cinta_m'] for r in csv.DictReader(f)}
checks=[]
for k,ref in zip(['largo','ancho','alto'],[8,4,None]):
    obs=dim[k]
    err=abs(float(tape[k])-obs) if tape.get(k) else None
    checks.append([k,obs,ref,round(abs(obs-ref)*100,2) if ref else '',tape.get(k),None if err is None else err*100,'pendiente' if err is None else ('cumple' if err<=.05 else 'no cumple')])
table(C/'control.csv','dimension observado_m nominal_m diferencia_nominal_cm cinta_m error_cinta_cm criterio_5cm',checks)

def mesh(path,x):
    boxes=[('piso',0,0,-.05,8,4,.05),('sur',0,-.05,0,8,.05,3),('norte',0,4,0,8,.05,3),('este',8,0,0,.05,4,3),('oeste',-.05,0,0,.05,4,3),('meson_A',1,.5,0,2,.8,.75),('meson_B',5,2.7,0,2,.8,.75),('equipo',x,1.7,0,.6,.6,1.5)]
    s='# metros XYZ, Z vertical\n'
    for i,(name,a,b,c,w,h,t) in enumerate(boxes):
        s+='o '+name+'\n'
        for z in [c,c+t]:
            for u,v in [(a,b),(a+w,b),(a+w,b+h),(a,b+h)]: s+=f'v {u:g} {v:g} {z:g}\n'
        for face in ['4321','5678','1265','2376','3487','4158']:
            s+='f '+' '.join(str(8*i+int(j)) for j in face)+'\n'
    write(path,s)
mesh(M/'plano_A.obj',1)
mesh(B/'propuesta_B.obj',4)
def read(pattern):
    path=next(E.glob(pattern))
    with path.open(encoding='utf-8-sig') as f:return list(csv.DictReader(f))
raw=read('base*crudos*.csv')
cal=read('base*calibrados*.csv')
assert len(raw)==len(cal)==len(set(r['sample_id'] for r in raw))==525
def xyz(r,p=''):
    return np.array([float(r[p+i+'_m']) for i in 'xyz'])
def features(q):
    x,y,z=q.T
    return np.c_[q,np.linalg.norm(q-[0,0,2.8],axis=1),np.minimum(x,8-x),np.minimum(y,4-y)]
rows=[]
for r,c in zip(raw,cal):
    assert all(r[k]==c[k] for k in ['sample_id','point_id','repetition','rssi_dbm'])
    assert np.allclose(xyz(c,'ap_'),[0,0,2.8])
    q=xyz(c)
    assert np.allclose(q[:2],[float(r['x_m']),.8*float(r['y_m'])-.4])
    rows.append([r['sample_id'],r['point_id'],r['node_id'],*xyz(r),*features(q[None])[0],r['rssi_dbm']])
header='x_m y_m z_m d_m pared_x_m pared_y_m'
table(D/'matriz.csv','id punto nodo x_original_m y_original_m z_original_m '+header+' rssi_dbm',rows)
points=[]
for key in sorted(set(r[1] for r in rows)):
    a=np.array([r[6:] for r in rows if r[1]==key],float)
    assert len(a)==15 and np.all(a[:,:6]==a[0,:6])
    points.append([*a[0,:6],a[:,-1].mean(),a[:,-1].var(ddof=1)])
table(D/'puntos.csv',header+' media_dbm var_db2',points)
X=np.array(points)[:,:6]
Y=np.array(points)[:,6]
var=np.array(points)[:,7]
def kernel(a,b,h):
    return np.exp(-np.sum((a[:,None]-b)**2,axis=2)/(2*h*h))
def fit(i,param):
    h,l=param
    x=X[i]
    p,n=ajustar(x[:,3],Y[i])
    w=np.linalg.solve(kernel(x,x,h)+l*np.eye(len(x)),Y[i]-p+10*n*np.log10(x[:,3]))
    return dict(p=p,n=n,x=x,h=h,lam=l,w=w)
def predict(m,x):
    base=m['p']-10*m['n']*np.log10(x[:,3])
    return np.c_[base,base+kernel(x,m['x'],m['h'])@m['w']]
def folds(i):
    for u in np.unique(X[i,0]):
        mask=X[i,0]==u
        yield i[~mask],i[mask]
def select(i):
    scores=[]
    for h in [.5,1,2,4]:
        for l in [.01,.1,1,10]:
            e=np.concatenate([predict(fit(a,(h,l)),X[b])[:,1]-Y[b] for a,b in folds(i)])
            scores.append((float(np.sqrt(np.mean(e**2))),h,l))
    return sorted(scores)
ids=np.arange(len(Y))
cv=np.zeros((len(Y),2))
log=[]
for a,b in folds(ids):
    _,h,l=select(a)[0]
    m=fit(a,(h,l))
    cv[b]=predict(m,X[b])
    log.append([X[b[0],0],h,l,m['n'],*np.sqrt(np.mean((cv[b]-Y[b,None])**2,axis=0))])
table(V/'pliegues.csv','x_excluida_m h lambda n rmse_base rmse_hibrido',log)
table(V/'contraste.csv','x y z observado base hibrido',np.c_[X[:,:3],Y,cv])
scores=select(ids)
table(V/'busqueda.csv','rmse_db h lambda',scores)
m=fit(ids,scores[0][1:])
m.update(sha256=hashlib.sha256((D/'puntos.csv').read_bytes()).hexdigest(),variables=header,numpy=np.__version__)
file=T/'residuo.pkl'
file.write_bytes(pickle.dumps(m))
loaded=pickle.loads(file.read_bytes())
assert np.allclose(predict(m,X),predict(loaded,X))
def metrics(y):
    e=y-Y
    return dict(RMSE=np.sqrt(np.mean(e**2)),MAE=np.mean(abs(e)),R2=1-e@e/np.sum((Y-Y.mean())**2))
stats=dict(P1=m['p'],n=m['n'],h=m['h'],regularizacion=m['lam'],base=metrics(cv[:,0]),hibrido=metrics(cv[:,1]),ajuste_base=metrics(predict(m,X)[:,0]))
write(V/'metricas.json',json.dumps(stats,indent=2))
print(stats)
xx,yy=np.meshgrid(np.linspace(0,8,81),np.linspace(0,4,41))
g=features(np.c_[xx.ravel(),yy.ravel(),np.ones(xx.size)])
# Conserva la corrección residual del recinto y cambia la distancia del enlace.
ap_simulado = [4.0, 2.0, 2.8]
distancia_simulada = np.linalg.norm(g[:, :3] - ap_simulado, axis=1)
r = predict(loaded, g)[:, 1] - 10 * loaded['n'] * np.log10(distancia_simulada / g[:, 3])
weights=kernel(g[:,:2],X[:,:2],.8)
maps=[r,15-r,weights@var/weights.sum(1)]
table(H/'superficies.csv','x_m y_m z_m rssi_dbm perdida_db var_db2',np.column_stack([g[:,:3],*maps]))
write(root/'datos.js','const data='+json.dumps(dict(ap=ap_simulado,maps=[v.round(4).tolist() for v in maps],points=points,stats=stats)))
for j,(title,v) in enumerate(zip(['RSSI (dBm)','Pérdida aparente (dB)','Varianza local (dB²)'],maps)):
    s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 930 570" font-family="Arial" fill="#14344a"><rect width="100%" height="100%" fill="white"/>'
    def label(x,y,t):return f'<text x="{x}" y="{y}">{t}</text>'
    s+=label(60,28,title+' · z = 1 m · AP simulado ('+', '.join(f'{coord:g}' for coord in ap_simulado)+') m · Ptx supuesta 15 dBm · paso 0.1 m')
    def color(t):return f'hsl({232-192*t:.1f},70%,47%)'
    for x,y,t in zip(*g[:,:2].T,(v-v.min())/np.ptp(v)):
        s+=f'<rect x="{55+100*x:.0f}" y="{445-100*y:.0f}" width="10.1" height="10.1" fill="{color(t)}"/>'
    for i in range(9):s+=label(56+i*100,478,i)
    for i in range(5):s+=label(32,455-i*100,i)
    s+=label(880,478,'x/m')+label(6,32,'y/m')
    for i in range(101):s+=f'<rect x="{60+i*8}" y="500" width="8" height="16" fill="{color(i/100)}"/>'
    for i in range(6):s+=label(48+i*160,541,round(v.min()+np.ptp(v)*i/5,2))
    write(H/(['RSSI','Perdida','Varianza'][j]+'.svg'),s+'</svg>')

