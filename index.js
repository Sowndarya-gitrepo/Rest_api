const express = require('express');
// const http = require('http');
const port = 8000;
const app = express();
const users = require('./MOCK_DATA.json');
const fs = require('fs');

// app.use(express.urlencoded ({extended :false})); //middleware to handle urlencoded data 
app.use((req,res,next) =>{
    console.log('Middleware 1')
    next()
});
app.use((req,res,next)=>{
    console.log('Middleware 2')
    next()
});



//below code is not needed as we are using express framework which has inbuilt methods to handle json data 
// app.get('/',(req,res) =>{
//    return res.send('This is home page')
// })
// app.get('/about',(req,res) =>{
//    return res.send('This is about page')
// })
// app.get('/contact',(req,res) =>{
//    return res.send('This is contact page')
// })
app.get('/user', (req, res) => {
    return res.json(users)
})
app.get('/user/:id', (req, res) => {
    // console.log(req.params.id)
    const Id = Number(req.params.id);
    console.log(Id)
    const user = users.find(user => user.id === Id);
    if (!user) {
        return res.json("User not found")
    }
    return res.json(user);
})
app.post('/user', (req, res) => {
    console.log(req.body) //undefined so we need to use middleware
    const Nbody = req.body;
    // users.push(Nbody); //id will be missing so we need to add id also
    users.push({ ...Nbody, id: users.length + 1 });
    fs.writeFile('./MOCK_DATA.json', JSON.stringify(users), (err, result) => {
        if (err) {
            console.log(err)
        }
        else {
            console.log(result)
            return res.json({ status: "Success" })
        }
    })
    // return res.send('This is post request')
})
app.patch('/user/:id', (req, res) => {
    return res.send('This is patch request')
})
app.delete('/user/:id', (req, res) => {
    const ID = Number(req.params.id);
    const index = users.findIndex(user => user.id === ID);
    if(index == -1)
        return res.send('This is delete request')
    users.splice(index,1);
    fs.writeFile('./MOCK_DATA.json',JSON.stringify(users),(err,result) =>{
        if(err){
            console.log(err)
        }
        else{
            return res.json({msg :"Deleted successfully"} )

        }
    })
})
// below code is not needed as we are using express framework which has inbuilt methods to create server
// const myserver = http.createServer(app);
// myserver.listen(port,()=>{console.log(`server is running on port ${port}`)});

app.listen(port, () => { console.log(`server is running on port ${port}`) });
//express is a framework built on top of node js which makes the server side coding easier and faster
//nodemon is a package which helps in auto reloading the server whenever we make changes in the code


