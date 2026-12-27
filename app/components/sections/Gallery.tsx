import Image from "next/image";
import { galleryPhotos } from "../../data/gallery";

export default function Gallery() {
  return (
    <section id="gallery" className="flex flex-col gap-10 pt-22 dsk:pt-32">
      <h2 className="display-2 text-center">Gallery</h2>

      <div
        tabIndex={0}
        role="region"
        aria-label="Gallery photos"
        className="
          flex snap-x snap-mandatory gap-1 overflow-x-auto [scrollbar-width:none]
          dsk:grid dsk:grid-cols-5 dsk:overflow-visible
        "
      >
        {galleryPhotos.map((photo) => (
          <div
            key={photo.src}
            className={`relative h-[380px] w-[72%] flex-[0_0_72%] snap-start dsk:h-[540px] dsk:w-full dsk:flex-auto ${photo.tint}`}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(max-width: 760px) 72vw, 20vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
