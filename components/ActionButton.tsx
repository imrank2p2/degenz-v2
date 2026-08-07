
"use client";

export default function ActionButton() {
  return (
    <div className="flex flex-col items-center gap-3">
      <p className="text-sm text-zinc-400">
        Mint Price: 0.0025 ETH
      </p>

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