import http from "http"
const port = 3000
const app = http.createServer()
app.listen (port,()=>{
    console.log(`Server running at http://localhost:${port}`);
    
}) 