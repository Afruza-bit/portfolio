function VideoCard ({video}){
  return (
  <div
  style={{
    border:"1px solid #ccc",
    padding:"10px",
    borderRadius:"10px",
  }}
  >
  <img
  src={video.img}
  alt={video.title}
  style={{width:"100%", borderRadius:"10px"}}
  />
  <h4>{video.title}</h4>
  </div>
);
}
export default VideoCard;