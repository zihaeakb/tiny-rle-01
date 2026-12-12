k=require('fs'),[j]=k.readdirSync('/input'),k.writeFileSync('/output/'+j.replace('in','out'),(k.readFileSync('/input/'+j)+'').replace(/\d+\s+|(.)\1*/g,(i,o)=>o?i.length+o:''))
//z9q