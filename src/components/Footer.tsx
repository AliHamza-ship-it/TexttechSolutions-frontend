"use client";

import React from "react";
import Link from "next/link";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="tt-footer">
      <div className="tt-footer__in">
        <div className="tt-footer__grid">
          <div>
            <Link className="tt-flogo" href="/" aria-label="Text Tech Ai innovations, home">
              <svg
                className="tt-lg"
                viewBox="0 0 163.8 48"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                focusable="false"
              >
                <path
                  fill="currentColor"
                  d="M19.3 47.9C16.5 47.6 14.2 45.7 13.2 42.8C12.9 42.1 12.9 42.1 12.9 26L12.8 9.9L6.7 9.9C1.4 9.8 0.6 9.8 0.4 9.6C0.1 9.3 0.1 0.6 0.4 0.3C0.7 0.1 1 0.1 20.6 0.1L40.4 0.1L40.8 0.4C41.4 0.9 41.5 1 41.5 4.4C41.5 7.9 41.4 8.2 40.7 9.2C40.1 9.9 40.5 9.9 32 9.9L24.2 9.9L23.9 10.1C23.7 10.3 23.5 10.5 23.4 10.6C23.4 10.8 23.3 16.2 23.3 29.3C23.3 40.6 23.2 47.7 23.1 47.8C23 47.9 20.3 48 19.3 47.9ZM36.5 47.7C36.4 47.6 36.1 47.5 35.9 47.4C35.2 47.1 34.1 46.2 33.4 45.4C32.6 44.5 32.3 43.7 32.2 42.8C32.1 42.4 32 42 32 41.9C31.8 41.6 31.8 14.7 32 14.3C32.3 13.4 32.4 13.4 37.1 13.4C41.7 13.4 42 13.5 42.3 14.1C42.4 14.6 42.3 47.5 42.1 47.7C41.9 48 37 48 36.5 47.7ZM72 38.6C71.3 38.4 70.7 37.8 70.8 37.3C70.8 36.8 71.3 36.7 71.8 37.2C72.1 37.5 72.2 37.5 73 37.5C74.1 37.5 74.4 37.3 74.4 36.8C74.4 36.2 74.2 36 73.2 35.7C71.1 34.9 70.3 33.9 71 32.7C71.7 31.4 73.8 31.1 75 32.1C75.7 32.8 75 33.3 74 32.8C73.3 32.4 72.7 32.5 72.2 33C71.6 33.6 72.1 34 73.6 34.6C75.1 35.1 75.7 35.8 75.7 36.9C75.7 37.5 74.7 38.5 74.1 38.6C73.6 38.7 72.4 38.7 72 38.6ZM83.4 38.6C82.4 38.3 81.7 37.8 81.1 36.9C80.5 35.9 80.5 34.1 81 33.3C81.8 32.2 82.4 31.8 83.5 31.6C86.9 31 89.1 34.9 86.8 37.5C86 38.4 84.4 38.9 83.4 38.6ZM93.4 38.5C93.2 38.4 93.2 38.1 93.2 35.5C93.1 32.2 93.1 31.8 93.6 31.7C94.3 31.6 94.3 31.7 94.3 34.6C94.3 36.6 94.3 37.3 94.4 37.4C94.5 37.4 95.2 37.5 95.9 37.5C96.9 37.4 97.3 37.5 97.4 37.6C97.7 37.7 97.7 38.5 97.4 38.6C97 38.8 93.6 38.7 93.4 38.5ZM104.3 38.6C103.8 38.4 102.8 37.4 102.7 36.9C102.5 36.4 102.5 32 102.6 31.8C102.7 31.7 102.9 31.7 103.2 31.7L103.6 31.8L103.7 34.2C103.8 37.2 103.9 37.5 105.4 37.5C106.8 37.5 107 37.1 107 34.1L107 31.8L107.3 31.7C108.1 31.3 108.2 31.6 108.2 34.6L108.1 36.9L107.7 37.4C107 38.5 105.5 39 104.3 38.6ZM124.2 38.6C123.9 38.5 123.9 38.4 123.9 35C123.9 32.1 123.9 31.9 124.1 31.7C124.3 31.5 124.6 31.5 124.8 31.7C125 31.9 125 38.2 124.8 38.4C124.7 38.6 124.5 38.7 124.2 38.6ZM133 38.6C130.4 37.9 129.4 34.4 131.4 32.6C133.2 30.8 135.9 31.3 137 33.5C138.4 36.2 135.9 39.4 133 38.6ZM155.1 38.5C154.1 38 153.7 37.4 154.1 37C154.4 36.8 154.9 36.8 155.2 37.1C155.7 37.8 157.6 37.6 157.7 36.9C157.9 36.4 157.6 36 156.7 35.7C154.9 35 154.3 34.6 154.2 33.7C154 32.9 154.9 31.8 155.9 31.6C157.5 31.2 159.1 32.3 158.3 33.2C158.1 33.4 157.9 33.3 157.2 32.8C156.6 32.3 155.3 32.8 155.3 33.4C155.3 33.7 155.8 34.2 156.2 34.3C158.2 34.9 159 35.5 158.9 36.7C158.8 38 157.9 38.7 156.2 38.7C155.8 38.7 155.4 38.6 155.1 38.5Z"
                />
                <rect fill="#1BB9FD" x="45.1" y="0.1" width="9.6" height="9.8" />
              </svg>
              <span className="tt-sr">Text Tech Ai innovations</span>
            </Link>
            <p>
              Text Tech Ai innovations helps businesses grow, scale and digitize through websites,
              AI-powered automation, language technologies, and custom software products.
            </p>
            <div className="tt-social">
              <a
                href="https://www.facebook.com/people/Text-Tech-Solutions/61560041596890/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Text Tech Ai innovations on Facebook"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
                  <path d="M24 12.07C24 5.41 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.8-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.5c-1.5 0-1.96.93-1.96 1.89v2.26h3.32l-.53 3.5h-2.8V24C19.62 23.1 24 18.1 24 12.07" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/text_tech_solutions/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Text Tech Ai innovations on Instagram"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://wa.me/923053492108?text=Hello%20Text%20Tech%20Solutions%2C%20I%20would%20like%20to%20discuss%20a%20project."
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with Text Tech Ai innovations on WhatsApp"
              >
                <span
                  style={{
                    width: 18,
                    height: 18,
                    background: "currentColor",
                    WebkitMask: "var(--tt-wa-icon) center/contain no-repeat",
                    mask: "var(--tt-wa-icon) center/contain no-repeat",
                  }}
                />
              </a>
            </div>
          </div>

          <div>
            <h2 className="tt-fh">Services</h2>
            <ul>
              <li><Link href="/services/#websites">Digital Business Solutions</Link></li>
              <li><Link href="/services/web-development/">Web development portfolio</Link></li>
              <li><Link href="/services/#automation">AI &amp; Business Automation</Link></li>
              <li><Link href="/language-ai/">Language AI &amp; NLP</Link></li>
              <li><Link href="/services/#software">Custom Software</Link></li>
              <li><Link href="/industries/">Industries we serve</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="tt-fh">Products</h2>
            <ul>
              <li><Link href="/products/petroa/">PetroA</Link></li>
              <li><Link href="/products/martbook-ledger/">MartBook Ledger</Link></li>
              <li><Link href="/products/twinly/">Twinly</Link></li>
              <li><Link href="/products/extracto/">Extracto</Link></li>
              <li><Link href="/products/an1-crm/">AN1 CRM</Link></li>
              <li><Link href="/products/">All products</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="tt-fh">Contact</h2>
            <ul>
              <li>
                <a
                  href="https://wa.me/923053492108?text=Hello%20Text%20Tech%20Solutions%2C%20I%20would%20like%20to%20discuss%20a%20project."
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp: +92 305 3492108
                </a>
              </li>
              <li><Link href="/start-a-project/">Start a project</Link></li>
              <li><Link href="/contact/">Send us a message</Link></li>
              <li><Link href="/feedback/">Client feedback</Link></li>
              <li><Link href="/about/">About us</Link></li>
              <li><Link href="/blog/">Blog</Link></li>
            </ul>
          </div>
        </div>

        <div className="tt-footer__bar">
          <span>&copy; <span>{year}</span> Text Tech Ai innovations. All rights reserved.</span>
          <nav aria-label="Legal">
            <Link href="/privacy-policy/">Privacy Policy</Link>
            <Link href="/terms/">Terms of Use</Link>
            <Link href="/login/">Client Portal</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
