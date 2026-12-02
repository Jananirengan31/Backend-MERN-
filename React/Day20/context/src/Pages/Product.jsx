const Product = () => {

  const [datas,setDatas] =useState({})



  return (
    <>
      <input type="text" name="ProductName" placeholder="Enter the ProductName" />
      <input type="text" name="Category" placeholder="Enter the Category" />
      <input type="text" name="Price" placeholder="Enter the Price" />
      <button onclick="handle"></button>
    </>
  );
};

export default Product;