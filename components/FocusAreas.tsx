const focusAreas = [
  {
    lines: ["Rural & Urban", "Transformation"],
    color: "#681B38",
    img: "/images/Rural Transformation Community Emblem (1).png",
  },
  {
    lines: ["Health & Child", "Welfare"],
    color: "#2e7d6b",
    img: "/images/Caring Doctor and Child Health Badge.png",
  },
  {
    lines: ["Education"],
    color: "#1a5fa8",
    img: "/images/Learning Together, Growing Together.png",
  },
  {
    lines: ["Sports for", "Development"],
    color: "#b05e00",
    img: "/images/Rural Sports for Development Badge.png",
  },
  {
    lines: ["Women", "Empowerment"],
    color: "#8b2252",
    img: "/images/Women Empowerment_ Strength in Unity.png",
  },
  {
    lines: ["Disaster", "Management"],
    color: "#5a3e00",
    img: "/images/Disaster Relief Team Emblem.png",
  },
  {
    lines: ["Arts, Culture", "& Heritage"],
    color: "#4a3080",
    img: "/images/Indian Arts, Culture and Heritage Emblem.png",
  },
  {
    lines: ["Environment", "& Animal Welfare"],
    color: "#2d6a2d",
    img: "/images/Environment & Animal Welfare Emblem.png",
  },
];

export default function FocusAreas() {
  return (
    <section aria-label="Our focus areas" className="focus-strip" lang="en">
      <div className="focus-strip-inner">
        <div className="focus-strip-row">
          {focusAreas.map((area) => (
            <div className="focus-pill" key={area.lines[0]}>
              <div className="focus-pill-icon">
                <img alt="" className="focus-pill-img" src={area.img} />
                <span
                  aria-hidden="true"
                  className="focus-pill-ring"
                  style={{ borderColor: `${area.color}33` }}
                />
              </div>
              <span className="focus-pill-name">
                {area.lines.map((line, index) => (
                  <span key={line}>
                    {line}
                    {index < area.lines.length - 1 && <br />}
                  </span>
                ))}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
