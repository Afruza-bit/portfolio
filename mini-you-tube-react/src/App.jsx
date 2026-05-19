import { useState } from "react";
import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import VideoCard from "./components/VideoCard";

function App () {
  const [search, setSearch] = useState("");
  const videos = [
    {
      id: 1,
      title: "React darslari",
      channel: "Frontend Ustoz",
      views:"120 ming",
      image:
      "https://i.ytimg.com/vi/w7ejDZ8SWv8/maxresdefault.jpg",
    },

    {
      id: 2,
      title: "Javascript tutorial",
      channel: "Code Academy",
      views:"98 ming",
      image:
      "https://i.ytimg.com/vi/PkZNo7MFNFg/maxresdefault.jpg",
    },

    {
      id: 3,
      title: "CSS animation",
      channel: "Web Dev",
      views:"45 ming",
      image:
      "https://i.ytimg.com/vi/YszONjKpgg4/maxresdefault.jpg",
    },
  ];
  const filteredVideos = videos.filter((v) =>
    v.title.toLowerCase().includes(search.toLowerCase())
);

return(
  <div
  style={{
    backgroundColor: "#0f0f0f",
    minHeight:"100vh",
    color: "white",
  }}
  >
  <Navbar/>
  <SearchBar
  search={search}
  setSearch={setSearch}
  />

  <div
  style={{
    display:"grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "20px",
    padding: "20px",
  }}
  >
  {filteredVideos.map((video) =>(
    <VideoCard
    key={video.id}
    video={video}
    />
  ))}
  </div>
  </div>
);
}

export default App;