const fs= require('fs')

fs.writeFile('hey.txt','hey hellow kaise ho',function(err){
    if(err) console.log(err);
    console.log("done")

})