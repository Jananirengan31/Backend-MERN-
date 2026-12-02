const Search = () => {

const getdatas= async ()=>{

    const[datas,setDatas] =useState([])
    
    try{
        const res = await fetch("https://dummyjson.com/products")
        let change =await res.json()
        const key = object.key(change).find(e)=> Array.isArray(change[e])
        setDatas(change[e])

        useMemo(()=>{
             const duplicate =[...new set(datas.map((e)=>e.category)]
             return duplicate
         },[datas])


    }catch{

    }
}




  return (
    <>
      {duplicate.map((e, index) => (
  <p key={index}>{e}</p>
))}

    </>
  );
};

export default Search;