"""Fresh synthetic intent examples, not original 321-utterance model."""
import json,re
from pathlib import Path
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
examples={
'plan':['make a home plan','what should I maintain','organise my house care','what is next for my home','plan the next 90 days','ghar ka maintenance plan','help me plan house chores','home upkeep checklist'],
'aftercare':['job finished what next','service completed today','what to watch after repair','after pest treatment tips','ac service done','cleaning finished','kaam ho gaya ab kya','aftercare instructions'],
'triage':['tap dripping','sink blocked','paani tapak raha hai','ac not cooling','ro water tastes odd','washer making noise','cockroaches appeared','something is broken'],
'next_due':['when should I service AC','how often clean filter','when is it due','kab service karu','next geyser service date','maintenance interval','when to clean sofa','how frequently pest control'],
'season':['prepare for monsoon','before winter','summer checklist','diwali preparation','rainy season home prep','barsaat ke pehle','festival cleaning','seasonal advice'],
'reminders':['remind me later','add calendar reminder','save a date','set a reminder','yaad dila dena','calendar entry please','remind me about filter','download calendar event'],
'profile':['we live in Pune','I have two ACs','my home is a flat','no geyser in my house','change my city','add appliances','ghar mein RO hai','update my details'],
'out_of_scope':['book a plumber','cancel service','how much does it cost','give me a discount','message the professional','pay for me','what is the weather','schedule electrician'],
'smalltalk':['hello','hi there','thank you','what can you do','good morning','privacy question','namaste','how are you']}
x=[]; y=[]
for k,v in examples.items():
 for t in v:x.append(t);y.append(k)
# Explicit tokenizer mirrored by JavaScript; word 1–2 grams and character 3–4 grams.
def features(s):
 s=re.sub(r'[^a-z0-9 ]',' ',s.lower());w=s.split();s=' '.join(w);return ['w:'+a for a in w]+['w:'+a+' '+b for a,b in zip(w,w[1:])]+['c:'+s[i:i+n] for n in [3,4] for i in range(len(s)-n+1)]
v=TfidfVectorizer(analyzer=features);X=v.fit_transform(x);m=LogisticRegression(max_iter=500,C=8).fit(X,y)
data={'classes':m.classes_.tolist(),'vocab':v.vocabulary_,'idf':v.idf_.tolist(),'coef':m.coef_.tolist(),'intercept':m.intercept_.tolist(),'n':len(x)}
Path(__file__).parent.joinpath('assets/model.js').write_text('const MODEL='+json.dumps(data,separators=(',',':'))+';\n'+'''function predictIntent(s){let w=s.toLowerCase().replace(/[^a-z0-9 ]/g,' ').trim().split(/\\s+/).filter(Boolean);s=w.join(' ');let fs=w.map(a=>'w:'+a);for(let i=1;i<w.length;i++)fs.push('w:'+w[i-1]+' '+w[i]);for(let n of [3,4])for(let i=0;i<=s.length-n;i++)fs.push('c:'+s.slice(i,i+n));let counts={};for(let f of fs){let j=MODEL.vocab[f];if(j!==undefined)counts[j]=(counts[j]||0)+1;}let a=Object.entries(counts).map(([j,c])=>[+j,c*MODEL.idf[j]]),norm=Math.sqrt(a.reduce((z,[j,c])=>z+c*c,0))||1;let z=MODEL.coef.map((r,i)=>MODEL.intercept[i]+a.reduce((s,[j,c])=>s+r[j]*c/norm,0));let mx=Math.max(...z),ex=z.map(t=>Math.exp(t-mx)),sum=ex.reduce((a,b)=>a+b,0),idx=z.indexOf(mx);return {intent:MODEL.classes[idx],confidence:ex[idx]/sum};}''')
print(f'Trained fresh model on {len(x)} synthetic examples; no holdout claim.')
