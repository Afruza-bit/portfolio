function VideoCard ({video}) {
  return (
    <div
    style={{
      backgroundColor:"#1c1c1c",
      borderRadius: "12px",
      overflow: "hidden",
      cursor: "pointer",
      transition: "0.2s",
    }}
    onMouseOver={(e) =>
      (e.currentTarget.style.transform =
        "scale(1.03)" )
      }
      onMouseOut={(e) =>
        (e.currentTarget.style.transform =
          "scale(1)")
        }
        >
          <img
          src={video.image}
          alt={video.title}
          style={{
            width:"100%",
            height:"200px",
            objectFit: "cover",
          }}
          />
          <div
          style={{ padding:"15px"}} >
            <h3>{video.title}</h3>
            <p
            style={{
              color:"gray",
              marginTop:"10px",
            }}
              >
                {video.channel}
              </p>
              <p
              style={{color:"gray"}}>
              {video.views} views
              </p>
        </div>
        </div>
  );
}

    export default VideoCard;