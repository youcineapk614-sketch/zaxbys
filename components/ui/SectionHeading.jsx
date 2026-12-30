export default function SectionHeading({ id, title, description, align = "left", light = false }) {
  const centered = align === "center";

  return (
    <div className={`mb-10 max-w-3xl ${centered ? "mx-auto text-center" : ""}`}>
      <h2
        id={id}
        className={`text-3xl font-extrabold leading-tight sm:text-4xl ${light ? "text-white" : ""}`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-base leading-relaxed sm:text-lg ${light ? "text-white/75" : "text-ink/70"}`}>
          {description}
        </p>
      )}
    </div>
  );
}
