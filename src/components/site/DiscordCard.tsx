"use client";

import { useRef, useState } from "react";
import { Check, Copy, MessageCircle } from "lucide-react";
import { brand, contact } from "@/config";

/**
 * The one contact channel on the page. The handle comes from src/config.ts
 * and is never invented here: with no handle set it shows an honest setup
 * state instead of a dead copy button.
 */
export function DiscordCard() {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState("");
  const timer = useRef<number | null>(null);
  const username = brand.discord.username.trim();

  const copy = async () => {
    if (!username) return;
    try {
      await navigator.clipboard.writeText(username);
      setCopied(true);
      setStatus(`Copied ${username} to your clipboard.`);
    } catch {
      setStatus(`Copy the handle manually: ${username}`);
    }
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2400);
  };

  return (
    <div className="discord-card">
      <div className="discord-card__info">
        <span className="discord-card__label">
          <MessageCircle aria-hidden="true" />
          {contact.discordLabel}
        </span>
        {username ? (
          <p className="discord-card__value">@{username}</p>
        ) : (
          <p className="discord-card__value discord-card__value--empty">
            Handle not set yet. Add yours in <code>src/config.ts</code> — this
            site never invents a contact.
          </p>
        )}
        <p className="copy-status" role="status" aria-live="polite">
          {status}
        </p>
      </div>

      <div className="discord-card__actions">
        {username ? (
          <button
            type="button"
            className="copy-btn"
            data-copied={copied}
            onClick={copy}
          >
            {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
            <span>{copied ? "Copied" : "Copy handle"}</span>
          </button>
        ) : null}

        {brand.discord.inviteUrl ? (
          <a
            className="copy-btn"
            href={brand.discord.inviteUrl}
            target="_blank"
            rel="noreferrer noopener"
          >
            Open server
          </a>
        ) : null}
      </div>
    </div>
  );
}
