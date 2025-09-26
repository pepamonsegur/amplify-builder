import type { InfoBlock as InfoBlockType } from '../types';

type InfoBlockProps = {
  infoBlocks: InfoBlockType[];
};

export function InfoBlock({ infoBlocks }: InfoBlockProps) {
  return (
    <div 
      className="info-blocks-wrapper"
      role="region"
      aria-label="Information blocks"
    >
      {infoBlocks?.map((block, index) => (
        <div 
          key={index} 
          className="info-block"
          role="article"
          aria-labelledby={`info-title-${index}`}
        >
          <h3 
            className="info-title"
            id={`info-title-${index}`}
          >
            {block.title}
          </h3>
          <p 
            className="info-content"
            aria-describedby={`info-title-${index}`}
          >
            {block.content}
          </p>
          <div className="spacer-md" />
        </div>
      ))}
    </div>
  );
}
