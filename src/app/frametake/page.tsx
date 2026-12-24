import type { Metadata } from "next"
import Image from "next/image"
import Reveal from "@/components/Reveal"
import StyleStage from "./StyleStage"
import { DOWNLOAD, GITHUB, RELEASE, VERSION } from "./links"
import s from "./frametake.module.css"

const URL = "https://akshay.life/frametake"
const TITLE = "FrameTake: a free, offline screen recorder for Mac"
const DESCRIPTION =
  "Record a screen or window with your webcam, a backdrop and a built-in teleprompter. Free, open source, and every recording stays on your Mac."

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, siteName: "Krama", type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, creator: "@AkshayExplores" },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "FrameTake",
  description: DESCRIPTION,
  url: URL,
  downloadUrl: DOWNLOAD,
  softwareVersion: VERSION,
  operatingSystem: "macOS 15 or later",
  applicationCategory: "MultimediaApplication",
  license: "https://opensource.org/license/mit",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  author: { "@type": "Person", name: "Akshay Sajeev", url: "https://akshay.life" },
}

const details = [
  ["Capture", "A full display or a single window, with or without the pointer."],
  ["Webcam", "A circle or rounded square in any corner. Resize it, mirror it or leave it off."],
  ["Sound", "Your microphone, app or system audio, or both mixed into one track."],
  ["Video", "MP4 at 720p, 1080p or 4K, with a target of 30 or 60 frames per second."],
  ["Controls", "Pause, resume or stop and save from the menu bar."],
  ["Files", "Saved to Movies/FrameTake, or any folder you choose."],
]

function Actions() {
  return (
    <div className={s.actions}>
      <a className={s.primary} href={DOWNLOAD}>
        Download for Mac
      </a>
      <a className={s.secondary} href={GITHUB} target="_blank" rel="noopener noreferrer">
        View on GitHub
      </a>
    </div>
  )
}

export default function FrameTakePage() {
  return (
    <main className={s.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className={`sheet ${s.hero}`}>
        <div className={s.brand}>
          <Image src="/frametake/icon.png" alt="" width={52} height={52} priority />
          <span>FrameTake</span>
        </div>
        <h1>Record your screen. Keep the file.</h1>
        <p className={s.lede}>
          A free Mac recorder for walkthroughs, tutorials and demos. Add your webcam and a backdrop, read from the
          built-in teleprompter, and save a finished MP4 on your Mac.
        </p>
        <Actions />
        <p className={s.req}>Version {VERSION} for macOS 15 or later, on Apple silicon and Intel. 2.6 MB.</p>
      </section>

      <div className={s.heroArt}>
        <div className={s.appWindow}>
          <Image
            src="/frametake/studio.webp"
            alt="FrameTake's studio window, with a recording canvas on a painted sunset and a panel of backdrops"
            width={2440}
            height={1440}
            sizes="(max-width: 760px) 720px, (max-width: 1240px) 88vw, 1080px"
            priority
          />
        </div>
      </div>

      <section className={`sheet ${s.block}`}>
        <Reveal className={s.intro}>
          <h2>Set the frame before you press record</h2>
          <p>
            The backdrop, padding and webcam are part of the recording, so the video is ready to share when you stop.
            Try the app&rsquo;s own backdrops here.
          </p>
        </Reveal>
        <StyleStage />
      </section>

      <section className={s.prompter}>
        <div className={`sheet ${s.prompterGrid}`}>
          <Reveal>
            <h2>Read your script without showing it</h2>
            <p>
              Paste a script, set the text size and scroll speed, and rehearse. The reader floats over your work, starts
              scrolling when you record, and stays out of the finished video.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <Image
              className={s.reader}
              src="/frametake/reader.webp"
              alt="FrameTake's floating teleprompter showing a script in large white text"
              width={1060}
              height={540}
              sizes="(max-width: 820px) 90vw, 560px"
            />
          </Reveal>
        </div>
      </section>

      <section className={`sheet ${s.block}`}>
        <Reveal className={s.intro}>
          <h2>What you can record</h2>
        </Reveal>
        <dl className={s.details}>
          {details.map(([term, text]) => (
            <div key={term}>
              <dt>{term}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={`sheet ${s.block} ${s.split}`}>
        <Reveal>
          <h2>Your recordings stay with you</h2>
          <p>
            FrameTake works offline. There is no account and nothing is uploaded. The code is open source under the MIT
            license, so you can{" "}
            <a className="link" href={GITHUB} target="_blank" rel="noopener noreferrer">
              read all of it
            </a>
            .
          </p>
        </Reveal>
        <Reveal delay={80}>
          <h2>Install it</h2>
          <ol className={s.steps}>
            <li>
              <a className="link" href={DOWNLOAD}>
                Download the ZIP
              </a>{" "}
              and open it.
            </li>
            <li>Move FrameTake to Applications, then open it.</li>
            <li>Allow Screen Recording when macOS asks, plus the camera and microphone if you want them.</li>
          </ol>
          <p className={s.small}>
            The app is signed and notarized by Apple. The{" "}
            <a className="link" href={RELEASE} target="_blank" rel="noopener noreferrer">
              release page
            </a>{" "}
            has the checksum.
          </p>
        </Reveal>
      </section>

      <section className={s.closing}>
        <h2>Make your next walkthrough</h2>
        <Actions />
      </section>
    </main>
  )
}
