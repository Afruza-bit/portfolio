function SearchBar({search, setSearch }){
  return (
  <div style= {{padding:"20px"}}>
    <input
    type="text"
    placeholder="Video qidirish..."
    value={search}
    onChange={(e)=>
    setSearch(e.target.value)}
      style={{
        width:"100%",
        padding:"12px",
        borderRadius:"10px",
        border:"none",
        fontSize:"16px",
        outline:"none",
      }}
/>
</div>
);
}
export default SearchBar;