importScripts('baduk-rules.js','baduk-ai.js');
self.onmessage=e=>{const {id,state,level,budget}=e.data;try{self.postMessage({id,p:BVBadukAI.choose(state,level,budget)});}catch(err){self.postMessage({id,error:String(err)});}};
