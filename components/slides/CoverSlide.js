export default function CoverSlide({ data, theme, onEdit }) {
  if (!data) return null;

  return (
    <div style={{
      height: "100%",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      textAlign: "center"
    }}>
      {data.logo && (
        <img
          src={data.logo}
          alt="Logo"
          style={{
            width: data.logoSize,
            marginBottom: data.logoSpacing,
            objectFit: "contain",
          }}
        />
      )}

      <h1
        className="title-gradient"
        style={{ marginBottom: data.titleSpacing, cursor: 'pointer', fontFamily: theme?.font }}
        onClick={() => onEdit && onEdit('title')}
      >
        {data.startupName}
      </h1>

      <p
        className="subtitle"
        style={{ cursor: 'pointer', fontFamily: theme?.font }}
        onClick={() => onEdit && onEdit('subtitle')}
      >
        {data.slogan}
      </p>
    </div>
  );
}
