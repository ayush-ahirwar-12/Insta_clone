const mongoose = require("mongoose")

function connecDb(){
try {
        mongoose.connect(process.env.MONGOOSE_URI).then(()=>{
        console.log("Database connected");
        
    })
} catch (error) {
    console.log("error in database connection->",error);
    
}
}

module.exports=connecDb;