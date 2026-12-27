const points = [
  "Sterilized, single-use tools and stations wiped down between every guest.",
  "Technicians trained in the latest sanitation practices, so you can relax.",
  "Family-owned and operated on Mall Rd — every guest is treated like family.",
];

export default function OurCare() {
  return (
    <section className="mx-auto flex max-w-[1240px] flex-col gap-10 px-5 pt-22 text-center dsk:px-12 dsk:pt-32">
      <h2 className="display-2">Our care</h2>
      <div className="grid grid-cols-1 gap-x-14 gap-y-6 text-[20px] dsk:grid-cols-3">
        {points.map((point) => (
          <p key={point}>{point}</p>
        ))}
      </div>
    </section>
  );
}
