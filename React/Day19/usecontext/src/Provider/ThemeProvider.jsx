const ThemeProvider = ({children}) => {

    const [theme,setTheme] =useState(true)

    const handleclick =()
  return (
    <>
      <ThemeProvider.Provider>
        {children}
        </ThemeProvider.Provider>
    </>
  );
};

export default ThemeProvider;