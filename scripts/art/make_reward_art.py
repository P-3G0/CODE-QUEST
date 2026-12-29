"""Original 32×32 pixel inventory icons, one per reward. No external artwork."""
from PIL import Image, ImageDraw
from pathlib import Path
import json
O='#242137'; L='#e7e8d8'; C='#60dfff'; B='#3187c5'; N='#244c79'; G='#91e887'; F='#3f9f71'; D='#296052'; Y='#ffe28b'; A='#d5a047'; T='#926131'; R='#f47b7d'; Q='#b54465'; P='#c49aff'; V='#7954bc'; K='#565b7d'; W='#fbf6e5'; X='#a4b2c5'
ids=['python:variables','python:conditions','python:cycles','python:io','python:arithmetic','python:while-loops','python:strings','python:lists','python:collections','python:functions','python:exceptions','python:files','python:modules','python:objects','python:project','python:comprehensions','python:functional','python:json','python:regex','python:datetime','python:oop-advanced','python:inheritance','python:logging','python:testing','python:http-api','python:sqlite','python:environments','python:iterators','python:decorators','python:typing','python:async','python:supermarket','python:python-final','python:exam-intermediate','python:exam-advanced','python:exam-expert','python:exam-general','python:lord-python-1','python:lord-python-2','python:lord-python-3','python:lord-python-4','sql:select','sql:where','sql:order','sql:functions','sql:groups','sql:having','sql:inner','sql:left','sql:case','sql:subquery','sql:cte','sql:window','sql:certificate','sql:barone']
sheet=Image.new('RGBA',(8*32,7*32)); imgs=[]
def box(x1,y1,x2,y2,c,outline=O):
 d.rectangle((x1,y1,x2,y2),fill=c,outline=outline)
def poly(p,c,outline=O):d.polygon(p,fill=c,outline=outline)
def line(p,c,w=1):d.line(p,fill=c,width=w)
def oval(x1,y1,x2,y2,c,outline=O):d.ellipse((x1,y1,x2,y2),fill=c,outline=outline)
def dot(x,y,c):d.point((x,y),fill=c)
def glint(x,y,c=W):line([(x-2,y),(x+2,y)],c);line([(x,y-2),(x,y+2)],c)
def book(c,edge,mark):
 box(6,5,25,26,c);box(8,7,23,23,edge);line([(9,25),(24,25)],W);line([(6,7),(6,25)],O,2);mark()
def key(c,inner,diag=False):
 oval(4,4,16,16,c);oval(8,8,12,12,inner);poly([(13,12),(27,22),(27,27),(22,27),(22,24),(18,24),(18,21),(11,16)],c);line([(15,15),(24,23)],W)
def gear(c,core):
 p=[(12,2),(19,2),(20,6),(24,7),(27,5),(30,12),(26,15),(26,18),(30,21),(27,27),(23,25),(20,26),(19,30),(12,30),(11,26),(7,25),(4,27),(1,21),(5,18),(5,15),(1,12),(4,5),(8,7),(11,6)];poly(p,c);oval(9,9,23,23,core);oval(12,12,20,20,O);line([(12,5),(18,5)],W,2)
def gem(c,shade,light):
 poly([(16,2),(27,9),(30,17),(16,30),(2,17),(5,9)],c);poly([(16,2),(16,17),(5,9)],light);poly([(16,17),(30,17),(16,30)],shade);line([(5,9),(16,17),(27,9)],O);line([(2,17),(30,17)],O)
def medal(c,ribbon,mark):
 poly([(7,2),(14,2),(18,13),(13,19)],ribbon);poly([(18,2),(25,2),(19,19),(14,13)],ribbon);oval(5,12,26,30,c);oval(8,15,23,27,A);mark()
def star(x=16,y=20,c=Y):poly([(x,y-7),(x+2,y-2),(x+7,y-2),(x+3,y+1),(x+4,y+6),(x,y+3),(x-4,y+6),(x-3,y+1),(x-7,y-2),(x-2,y-2)],c)
def paper(c=W):
 poly([(7,3),(20,3),(26,9),(26,29),(7,29)],c);poly([(20,3),(20,9),(26,9)],X)
def check(x,y,c=G):line([(x,y+3),(x+3,y+6),(x+9,y-1)],c,3)
def cross(x,y,c=R):line([(x,y),(x+7,y+7)],c,2);line([(x+7,y),(x,y+7)],c,2)
def lines(y=12,c=K): 
 for j in range(3): line([(10,y+j*4),(22-(j%2)*3,y+j*4)],c,2)
def clock(c=C):
 oval(4,5,27,28,c);oval(7,8,24,25,O);line([(16,11),(16,17),(21,20)],W,2);dot(16,23,Y);dot(10,17,Y);dot(22,17,Y)
def screen(c=B):
 box(3,5,28,24,c);box(6,8,25,20,O);box(13,25,18,28,K);box(9,28,22,29,X)
def badge(c,mark):
 poly([(16,2),(27,7),(27,19),(16,30),(5,19),(5,7)],c);poly([(16,5),(24,9),(24,18),(16,26),(8,18),(8,9)],O);mark()
def bolt(c=Y):
 poly([(17,3),(8,17),(15,17),(11,29),(25,13),(18,13),(22,3)],c)
def seal(c,mark):
 oval(3,3,28,28,c);oval(7,7,24,24,O);mark();glint(8,7)
def circuitry(c):
 line([(6,24),(12,24),(12,16),(20,16),(20,8),(26,8)],c,2)
 for x,y in [(6,24),(12,16),(20,16),(26,8)]:box(x-1,y-1,x+1,y+1,Y)
def serpent(c):
 line([(9,23),(15,23),(20,18),(20,11),(15,7),(9,9),(10,13),(15,13)],c,5);box(13,5,19,10,c);dot(17,7,O)
for idx,id in enumerate(ids):
 im=Image.new('RGBA',(32,32));d=ImageDraw.Draw(im);k=id.split(':')[1];course=id.split(':')[0]
 # each object is built from original raster primitives at native pixel resolution.
 if course=='python':
  if k=='variables':
   for i in [8,13,18,23]:
    box(i,2,i+2,29,Y);box(2,i,29,i+2,Y)
   box(5,5,26,26,D);box(8,8,23,23,N);circuitry(C)
  elif k=='conditions':key(P,N);glint(7,5)
  elif k=='cycles':gear(G,F)
  elif k=='io':
   box(11,3,20,14,A);box(7,13,24,19,T);box(4,19,27,26,R);box(8,27,23,29,O);line([(13,5),(13,12)],Y,2)
  elif k=='arithmetic':
   box(5,2,26,30,B);box(8,5,23,11,G)
   for y in (15,20,25):
    for x in (9,15,21):box(x-1,y-1,x+2,y+2,Y if x==21 else X)
  elif k=='while-loops':
   oval(3,3,28,28,R);oval(7,7,24,24,Q);box(10,10,21,21,W);box(12,12,19,19,R)
  elif k=='strings':
   poly([(4,7),(28,7),(28,12),(4,12)],P)
   for x in range(5,27,4):box(x,13,x+2,26,P)
   line([(6,9),(25,9)],W)
  elif k=='lists':
   box(3,10,28,27,T);poly([(3,10),(9,4),(22,4),(28,10)],A);box(12,13,19,19,Y);line([(4,12),(27,12)],Y,2)
  elif k=='collections':
   box(5,3,26,17,B);box(8,6,23,12,O);line([(9,9),(22,9)],R,2);poly([(13,17),(21,17),(18,28),(11,28)],N);box(15,18,18,23,G);glint(24,7)
  elif k=='functions':
   poly([(7,5),(24,5),(27,11),(23,16),(27,22),(24,27),(7,27),(3,21),(8,16),(3,10)],V);box(11,10,20,21,P);line([(13,17),(18,17)],W,2)
  elif k=='exceptions':
   poly([(3,21),(3,14),(7,6),(15,3),(23,6),(28,14),(28,21),(23,24),(19,21),(5,24)],Y);box(5,20,27,24,A);line([(15,5),(15,16)],W,2);box(12,17,18,19,O)
  elif k=='files':
   poly([(3,7),(12,7),(15,11),(29,11),(26,27),(3,27)],A);box(6,4,22,18,W);lines(8);poly([(4,14),(28,14),(25,27),(4,27)],Y)
  elif k=='modules':
   box(3,11,28,27,B);box(10,5,21,10,X);box(5,14,26,18,N);box(13,16,18,21,Y);line([(6,12),(25,12)],C)
  elif k=='objects':
   poly([(16,3),(27,9),(27,23),(16,29),(5,23),(5,9)],V);poly([(16,3),(27,9),(16,15),(5,9)],P);poly([(16,15),(27,9),(27,23),(16,29)],N);key(Y,O)
  elif k=='project':
   medal(Y,R,lambda:star(16,21,W))
  elif k=='comprehensions':
   oval(3,20,13,30,V);oval(19,20,29,30,V);oval(6,23,10,27,O);oval(22,23,26,27,O);poly([(8,22),(24,3),(25,12),(13,24)],X);poly([(24,22),(8,3),(7,12),(19,24)],L);oval(14,15,18,19,Y)
  elif k=='functional':
   oval(4,3,19,17,T);oval(7,6,16,14,O);poly([(12,15),(20,12),(27,25),(23,29),(16,26)],A);glint(8,5)
  elif k=='json':
   paper();box(7,3,26,7,R);box(10,11,22,23,N);line([(16,13),(16,21)],R,3);line([(12,17),(20,17)],R,3)
  elif k=='regex':
   oval(2,2,23,23,A);oval(6,6,19,19,C);line([(20,20),(29,29)],O,7);line([(20,20),(28,28)],T,4);line([(9,7),(7,10)],W,2);glint(15,13)
  elif k=='datetime':
   box(4,5,27,28,W);box(4,5,27,11,R);box(9,2,11,7,K);box(20,2,22,7,K)
   for x in [9,15,21]:
    for y in [16,22]:box(x-1,y-1,x+2,y+2,A if x==15 and y==22 else B)
  elif k=='oop-advanced':
   poly([(16,3),(25,9),(26,21),(16,29),(6,21),(7,9)],Y);gem(P,V,W);box(12,9,19,22,Y);box(8,12,23,16,Y)
  elif k=='inheritance':
   gear(X,N);poly([(16,8),(22,14),(19,14),(19,23),(13,23),(13,14),(10,14)],C)
  elif k=='logging':
   book(T,A,lambda:lines(9,O));poly([(23,5),(28,7),(17,26),(14,28),(14,23)],R);dot(25,7,Y)
  elif k=='testing':
   box(6,5,25,28,F);box(9,7,22,25,W);box(12,3,19,8,Y);check(12,12,F);line([(11,23),(20,23)],K)
  elif k=='http-api':
   oval(2,2,27,27,B);oval(7,2,22,27,None,C);line([(2,14),(27,14)],C);line([(3,7),(25,7)],C);line([(3,21),(25,21)],C);poly([(19,19),(30,19),(30,23),(26,23),(26,29),(22,29),(22,23),(19,23)],Y)
  elif k=='sqlite':
   box(5,8,26,25,B);oval(5,19,26,29,N);oval(5,11,26,20,C);oval(5,3,26,13,X);line([(7,17),(24,17)],W);box(14,21,17,25,Y)
  elif k=='environments':
   box(3,3,28,28,A);box(7,7,24,24,N);box(10,10,21,21,O);box(12,12,19,19,G);glint(16,15,W)
  elif k=='iterators':
   box(2,19,29,25,K);oval(3,18,10,26,N);oval(21,18,28,26,N)
   for x in [5,13,21]:box(x,8,x+6,17,A);line([(x+1,9),(x+5,9)],Y)
   line([(3,29),(28,29)],X)
  elif k=='decorators':
   poly([(7,15),(24,15),(16,30)],A);line([(10,18),(19,24)],T);line([(21,18),(14,24)],T);oval(5,3,26,20,C);oval(9,2,22,13,P);glint(11,7)
  elif k=='typing':
   poly([(4,4),(21,4),(28,11),(28,26),(4,26)],G);oval(21,8,24,11,O);line([(7,12),(19,12)],O,2);line([(7,18),(23,18)],O,2);line([(7,23),(16,23)],F,2)
  elif k=='async':
   oval(6,3,25,15,P);line([(7,10),(5,18),(2,23),(7,28),(10,25)],V,4);line([(13,13),(13,25),(17,29),(20,26)],P,4);line([(20,13),(25,20),(29,18)],V,4);dot(12,8,O);dot(19,8,O)
  elif k=='supermarket':
   medal(Y,V,lambda:bolt(W))
  elif k=='python-final':
   seal(Y,lambda:serpent(G))
  elif k=='exam-intermediate':
   medal(X,B,lambda:check(11,19,C))
  elif k=='exam-advanced':
   medal(A,R,lambda:line([(10,25),(16,15),(22,25)],W,3))
  elif k=='exam-expert':
   medal(P,V,lambda:circuitry(G))
  elif k=='exam-general':
   poly([(4,10),(8,3),(14,10),(16,2),(20,10),(26,3),(28,22),(25,27),(7,27)],Y);box(7,22,25,26,A);poly([(16,11),(21,16),(16,21),(11,16)],C);glint(16,16,W)
  elif k.startswith('lord-python-'):
   n=int(k[-1]); 
   if n==1:seal(P,lambda:serpent(G))
   elif n==2:badge(C,lambda:(oval(9,12,23,20,P),oval(13,13,19,19,O),glint(16,16,C)))
   elif n==3:gem(G,D,C);serpent(O)
   else:poly([(16,1),(29,8),(27,25),(16,31),(4,25),(2,8)],V);badge(Y,lambda:serpent(G))
 else:
  if k=='select':
   poly([(5,3),(26,4),(29,9),(26,28),(5,29),(2,23),(3,8)],A);box(7,7,23,23,T)
   for y in [9,14,19]:line([(9,y),(20,y)],Y,2)
   glint(24,7,W)
  elif k=='where':
   poly([(3,4),(28,4),(20,15),(18,18),(18,27),(13,30),(13,18),(11,15)],C);line([(6,7),(24,7)],W,2);line([(13,16),(18,16)],N)
  elif k=='order':
   box(4,5,27,27,K);poly([(4,5),(27,1),(28,7),(5,11)],W);box(5,12,26,17,O);line([(8,18),(23,18)],Y,2);line([(8,22),(19,22)],X)
  elif k=='functions':
   box(14,5,17,25,A);box(7,25,24,28,T);line([(4,8),(27,8)],Y,2);line([(5,9),(2,18),(12,18),(9,9)],X);line([(23,9),(20,18),(30,18),(27,9)],X);poly([(2,18),(12,18),(10,23),(4,23)],Y);poly([(20,18),(30,18),(28,23),(22,23)],Y)
  elif k=='groups':
   book(T,Y,lambda:lines(10,K));box(18,16,22,21,R);box(11,20,15,24,G)
  elif k=='having':
   seal(R,lambda:check(11,12,Y))
  elif k=='inner':
   oval(3,8,19,24,None,C);oval(12,8,28,24,None,Y);line([(14,11),(17,14),(17,20)],G,3);box(12,24,19,28,A)
  elif k=='left':
   oval(3,3,28,28,N);oval(6,6,25,25,O);oval(10,10,21,21,None,G);line([(16,16),(25,7)],G,2);box(9,17,10,18,C);box(20,20,21,21,R)
  elif k=='case':
   box(4,4,27,27,D);circuitry(C);box(12,5,17,10,Y);box(19,21,24,26,R);glint(25,6)
  elif k=='subquery':
   clock(Y);box(12,2,19,5,K);box(22,4,27,8,X)
  elif k=='cte':
   box(3,3,18,18,B);box(13,13,28,28,V);box(6,6,15,15,C);box(16,16,25,25,P);line([(7,20),(7,25),(13,25)],Y,2)
  elif k=='window':
   box(4,3,27,28,A);box(7,6,24,25,N);line([(15,6),(15,25)],Y,2);line([(7,15),(24,15)],Y,2);box(9,18,12,23,G);box(18,9,21,13,C)
  elif k=='certificate':
   paper();line([(10,8),(22,8)],B,2);lines(12,K);oval(18,21,28,30,R);star(23,25,Y)
  elif k=='barone':
   poly([(16,2),(27,6),(29,16),(23,28),(9,28),(3,16),(5,6)],T);oval(7,6,24,23,Y);box(10,9,21,20,N);line([(12,13),(19,13)],C,2);line([(12,17),(19,17)],C,2);glint(24,5)
 sheet.paste(im,((idx%8)*32,(idx//8)*32));imgs.append(im)
root=Path(__file__).resolve().parents[2]/'public'/'assets'/'rewards'
root.mkdir(parents=True,exist_ok=True)
sheet.save(root/'reward-art.png')
# A labelled preview is for visual QA, not included in the live game.
from PIL import ImageFont
preview=Image.new('RGB',(8*126,7*94),'#14223d')
dd=ImageDraw.Draw(preview)
for i,(id,im) in enumerate(zip(ids,imgs)):
 x=(i%8)*126;y=(i//8)*94
 icon=im.resize((64,64),Image.Resampling.NEAREST);preview.paste(icon,(x+31,y),icon);dd.text((x+3,y+66),id.split(':')[1][:19],fill='white')
if '--preview' in __import__('sys').argv: preview.save(Path('/tmp')/'codequest-reward-preview.png')
print(len(ids),len(set(ids)),sheet.size)
