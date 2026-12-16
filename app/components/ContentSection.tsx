import Image from "next/image";
import { ContentSectionData } from "../utils/types";

interface ContentSectionProps {
  section: ContentSectionData;
  imageOnLeft: boolean;
}

function ContentSection({ section, imageOnLeft }: ContentSectionProps) {
  const images = (
    <div className="w-0 lg:w-3/12 hidden lg:flex flex-col gap-4">
      {section.sectionImage.map((block) => {
        if (!block.image) return null;

        const image = (
          <Image
            src={block.image.url}
            alt={block.image.alt ?? section.sectionTitle ?? ""}
            width={block.image.width ?? 800}
            height={block.image.height ?? 600}
            className="w-full rounded-full aspect-square object-cover"
          />
        );

        return block.imagelink ? (
          <a key={block.id} href={block.imagelink} target="_blank" rel="noopener noreferrer">
            {image}
          </a>
        ) : (
          <div key={block.id}>{image}</div>
        );
      })}
    </div>
  );
  const placeholder = <div className="w-0 lg:w-3/12" />;

  return (
    <section className="flex items-center lg:justify-between">
      {imageOnLeft ? images : placeholder}

      <div className="lg:w-5/12 flex flex-col gap-4 lg:gap-14">
        {section.sectionTitle && (
          <h3 className="text-2xl lg:text-[34px] font-bold">{section.sectionTitle}</h3>
        )}
        {section.sectionText && (
          <p className="lg:text-[20px] font-light whitespace-pre-line">{section.sectionText}</p>
        )}
      </div>

      {imageOnLeft ? placeholder : images}
    </section>
  );
}

export default ContentSection;
