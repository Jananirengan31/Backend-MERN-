

const ProductProvider = ({children}) => {
  return (
    <>
      <ProductContext.Provider>
        {children}
      </ProductContext.Provider>
    </>
  );
};

export default ProductProvider;