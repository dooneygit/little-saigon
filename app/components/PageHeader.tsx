import Lotus from "./Lotus";

/** The hero band at the top of an inner page. */
export default function PageHeader({
  title,
  intro,
}: {
  title: string;
  intro?: string;
}) {
  return (
    <section className="flex flex-col items-center gap-7 px-5 pt-14 pb-12 text-center dsk:px-12 dsk:pb-18">
      <Lotus />
      <h1 className="display-2">{title}</h1>
      {intro ? <p className="max-w-[640px] text-[20px]">{intro}</p> : null}
    </section>
  );
}
