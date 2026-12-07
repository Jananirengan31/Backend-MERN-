const Fetch = () => {


    const [products,setProducts] = useState([])

    const FetchDatas = async () => {
        
    try{
    const res = fetch("https://dummyjson.com/products")
    const change = await res.json()
    const key = Object.key(change).find((e)=>Array.isArray(change[e]))
    setProducts((e)=>)


    const datas = useCallback(()=>{

        
    })

      }catch(e){
            console.log(error);
    
      }

    }
  return (
    <>
      <div>
        <h1>{products.map((e,i)=>{
            <List/>
            
            
        })}</h1>
      </div>
    </>
  );
};

export default Fetch;