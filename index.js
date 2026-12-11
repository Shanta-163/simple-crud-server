const express = require('express');
const app = express();
const {MongoClient,ServerApiVersion, ObjectId} = require('mongodb')
const port = process.env.PORT||5000;
const cors = require('cors');
const uri = `mongodb+srv://simpleCrudUser:ZZD99JkqeGE6TCjz@cluster0.5eaxgj8.mongodb.net/`
//simpleCrudUser
//ZZD99JkqeGE6TCjz
//mongodb+srv://<db_username>:<db_password>@cluster0.5eaxgj8.mongodb.net/
const client = new MongoClient(uri,{
    serverApi:{
        version:ServerApiVersion.v1,
        strict:true,
        deprecationErrors:true
    }
})
app.use(cors());
app.use(express.json());
const run = async () =>{
       try{
        await client.connect();
        const db = client.db('simpleCrud')
        const userCollection = db.collection('users');
        app.get('/users',async(req,res)=>{
            const cursor = userCollection.find();
            const result = await cursor.toArray();
            res.send(result)
        })
        app.get('/users/:id',async(req,res)=>{
            const id = req.params.id;
            console.log('user id',id);
            const query = {
                _id:new ObjectId(id)
            }
            const user = await userCollection.findOne(query);
            res.send(user);
        })
        app.post('/users',async(req,res)=>{
            const newUser = req.body;
            console.log("user to be inserted",newUser);
            const result = await userCollection.insertOne(newUser);
            res.send(result);
        })
        app.patch('/users/:id',async(req,res)=>{
            const id = req.params.id;
            const filter = {
                _id:new ObjectId(id)
            }
            const modifiedUser = req.body;
            const updatedDocument = {
                $set:{
                    name:modifiedUser.name,
                    email:modifiedUser.email,
                    role:modifiedUser.role
                }
            }
            const result = await userCollection.updateOne(filter,updatedDocument);
            res.send(result)
        })
        app.delete('/users/:id',async(req,res)=>{
            const id = req.params.id;
            const query = {
                _id:new ObjectId(id)
            }
            const user = await userCollection.deleteOne(query);
            res.send(user)
        })
        await client.db('admin').command({ping:1});
        console.log("Pinged your deployment.You successfully connected to MongoDB!");
       }
       finally{
         //await client.close();
       }
}

app.get('/',(req,res)=>{
    res.send("simple crud server is serving")
})
run().catch(console.dir)
app.listen(port,()=>{
    console.log(`simple crud server is running on port ${port}`);
})
