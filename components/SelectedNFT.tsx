"use client";

type Props = {
  id: number;
};

export default function SelectedNFT({ id }: Props) {
  return (
    <div className="selected">
      <img
        src={`/nfts/${id}.png`}
        alt={`DEGENZ #${id}`}
        className="selected-image"
        draggable={false}
      />

      <p>DEGENZ #{id}</p>

      <p className="mint-price">Mint Price: 0.0025 ETH</p>

      <a
        href="https://robinhoodchain.blockscout.com/address/0x678ce49aa7d43e01a86f8c8dc329c5c9ebb31cd3"
        target="_blank"
        rel="noopener noreferrer"
        className="mint-btn"
      >
        Mint
      </a>
    </div>
  );
}