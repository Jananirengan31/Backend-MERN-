import { useEffect, useState } from "react";
import useFetchDatas from "../hooks/useFetchDatas";

const FetchDatas = () => {

    const [showDatas,setShowDatas] = useState([])

    const { saveData } = useFetchDatas("https://dummyjson.com/products")
    
    console.log('Datas', saveData.products);
    
    //let datas = saveData.products

    useEffect(() => {
        setShowDatas(saveData.products)
    },[])
    
    
 

  return (
    <>
          <div>
              {showDatas.map((e) => (
                  <div key={e.id}>
                      <h2>{e.title}</h2>
                      <p>{ e.price}</p>
                  </div>

              ))}
      </div>
      <button ></button>
    </>
  );
};

export default FetchDatas;



