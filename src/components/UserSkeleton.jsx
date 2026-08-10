function UserSkeleton() {
  return (
    <div className="user-grid">
      {Array.from({ length: 6 }).map((_, index) => (
        <div className="user-card skeleton-card" key={index}>
          <div className="skeleton title"></div>
          <div className="skeleton text"></div>
          <div className="skeleton text"></div>

          <div className="skeleton-buttons">
            <div className="skeleton button"></div>
            <div className="skeleton button"></div>
            <div className="skeleton button"></div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default UserSkeleton;