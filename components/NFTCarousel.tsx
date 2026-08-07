"use client";

type Props = {
  onSelect: (id: number) => void;
};

const TOTAL_NFTS = 568;

export default function NFTCarousel({ onSelect }: Props) {
  const images = Array.from(
    { length: TOTAL_NFTS },
    (_, i) => i + 1
  );

  return (
    <div className="slider">
      <div className="slide-track">

        {images.map((id) => (
          <button
            key={`first-${id}`}
            type="button"
            className="nft-button"
            onClick={() => onSelect(id)}
          >
            <img
              src={`/nfts/${id}.png`}
              className="nft"
              alt={`NFT ${id}`}
              draggable={false}
            />
          </button>
        ))}

        {images.map((id) => (
          <button
            key={`second-${id}`}
            type="button"
            className="nft-button"
            onClick={() => onSelect(id)}
          >
            <img
              src={`/nfts/${id}.png`}
              className="nft"
              alt={`NFT ${id}`}
              draggable={false}
            />
          </button>
        ))}

      </div>
    </div>
  );
}