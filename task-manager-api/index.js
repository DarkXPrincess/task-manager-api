const express =require('express');
const app = express();

app.use(express.json());

const PORT =3000;

app.get ('/', (req,res)=>{
    res.send('API funcionando');
});

app.listen(PORT, ()=>{
    console.log('Servidor corriendo en http://localhost:${PORT}');
});

let tasks= [];
let id=1;

app.post('/tasks',(req, res)=>{
    const {title}= req.body;
    const newTask = {
        id: id++,
        title,
        completed:false
    };

    tasks.push(newTask);
    res.jason(newTask);
});

app.get('/tasks',(req,res)=>{
    res.json(tasks);
});
