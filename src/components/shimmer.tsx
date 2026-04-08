const Shimmer = () => {
  return (
    <div className="shimmer-container">
      {Array(8)
        .fill("")
        .map((_, i) => (
          <div key={i} className="shimmer-card">
            <div className="shimmer-img"></div>
            <div className="shimmer-line"></div>
            <div className="shimmer-line small"></div>
          </div>
        ))}
    </div>
  );
};

export default Shimmer;
