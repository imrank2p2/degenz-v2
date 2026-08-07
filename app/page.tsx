"use client";

import { useState } from "react";
import NFTCarousel from "../components/NFTCarousel";

export default function Home() {
  const [selectedNFT, setSelectedNFT] = useState(1);

  return (
    <main className="page">

      {/* Logo */}
      <header className="hero">
        <img
          src="/logo.png"
          alt="DEGENZ"
          className="logo"
          draggable={false}
        />
      </header>

      {/* NFT Carousel */}
      <section className="carousel-section">
        <NFTCarousel onSelect={setSelectedNFT} />
      </section>

      {/* Selected NFT */}
      <section className="selected">
        <img
          src={`/nfts/${selectedNFT}.png`}
          alt={`DEGENZ #${selectedNFT}`}
          className="selected-image"
          draggable={false}
        />

        <p>DEGENZ #{selectedNFT}</p>

        <p className="mint-price">
          Mint Price: 0.0025 ETH
        </p>

        <a
          href="https://opensea.io/collection/degenz-4663"
          target="_blank"
          rel="noopener noreferrer"
          className="mint-btn"
        >
          Mint
        </a>
      </section>

      {/* Social Buttons */}
      <footer className="footer">
        <a
          href="https://x.com/GlowPunkNFT"
          target="_blank"
          rel="noopener noreferrer"
        >
          Follow X
        </a>

        <a
          href="https://opensea.io/collection/degenz-4663"
          target="_blank"
          rel="noopener noreferrer"
        >
          OpenSea
        </a>
      </footer>

    </main>
  );
}