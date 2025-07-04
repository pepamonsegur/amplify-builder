import type { InfoBlock as InfoBlockType } from '../types';

type InfoBlockProps = {
  infoBlocks: InfoBlockType[];
};

export function InfoBlock({ infoBlocks }: InfoBlockProps) {
  return (
    <div className="info-blocks-wrapper">
      {infoBlocks?.map((block, index) => (
        <div key={index} className="info-block">
          <h3 className="info-title">{block.title}</h3>
          <p className="info-content">{block.content}</p>
          <div className="spacer-md" />
        </div>
      ))}
    </div>
  );
}