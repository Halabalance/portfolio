import "./Thumbnail.css";

function normalizeTags(tags, tag, tagColor) {
  const list = tags ?? (tag ? [tag] : []);
  return list.map((t) =>
    typeof t === "string"
      ? { label: t, color: tagColor }
      : { color: tagColor, ...t },
  );
}

function normalizeLinks(links, link, linkLabel) {
  const list = links ?? (link ? [link] : []);
  return list.map((l) =>
    typeof l === "string" ? { href: l, label: linkLabel } : l,
  );
}

function Thumbnail({
  title,
  imgUrl,
  description,
  tags = [],
  reverse,
  logo,
  links = [],
  tag,
  tagColor,
  link,
  linkLabel,
}) {
  const tagList = normalizeTags(tags, tag, tagColor);
  const linkList = normalizeLinks(links, link, linkLabel);
  const primary = linkList[0];
  const image = <img className="thumbnail-image" src={imgUrl} alt={title} />;

  return (
    <article
      className={`thumbnail${reverse ? " thumbnail--reverse" : ""}`}
      style={tagColor ? { "--tag-color": tagColor } : undefined}
    >
      <div
        className={`thumbnail-image-wrap${logo ? " thumbnail-image-wrap--logo" : ""}`}
      >
        {primary ? (
          <a
            className="thumbnail-image-link"
            href={primary.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {image}
          </a>
        ) : (
          image
        )}

        {tagList.length > 0 && (
          <div className="thumbnail-tags">
            {tagList.map(({ label, color }) => (
              <span
                key={label}
                className="thumbnail-tag"
                style={color ? { "--tag-color": color } : undefined}
              >
                {label}
              </span>
            ))}
          </div>
        )}
      </div>
      <div className="thumbnail-body">
        <h2 className="thumbnail-title">{title}</h2>
        <hr className="thumbnail-divider" />
        <p className="thumbnail-description">{description}</p>
        {linkList.length > 0 && (
          <div className="thumbnail-links">
            {linkList.map(({ href, label }) => (
              <a
                key={href}
                className="thumbnail-link"
                href={href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {label || "Visit site"}
                <span className="thumbnail-link-arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

export default Thumbnail;
