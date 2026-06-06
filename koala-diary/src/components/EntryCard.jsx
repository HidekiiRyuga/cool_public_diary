function EntryCard({ entry }) {
  return (
    <div className="entry-card">

      <p className="entry-date">
        {entry.date}
      </p>

      <h2 className="entry-title">
        {entry.title}
      </h2>

      <p className="entry-mood">
        {entry.mood}
      </p>

      <p className="entry-content">
        {entry.content}
      </p>

    </div>
  );
}

export default EntryCard;