const f=require('fs'),i=process.env.MAKEFUN_INPUT_DIR||'/input',o=process.env.MAKEFUN_OUTPUT_DIR||'/output',n=f.readdirSync(i)[0]
f.writeFileSync(o+'/'+n.slice(0,-2)+'out',f.readFileSync(i+'/'+n,'utf8').replace(/^\d+\n|(.)\1*/g,(m,c)=>c?m.length+c:''))
