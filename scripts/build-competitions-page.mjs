import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const source = readFileSync(path.join(root, 'index.html'), 'utf8');

const content = String.raw`
<main class="competition-page">
  <section class="competition-hero">
    <div class="competition-hero-inner">
      <p class="competition-eyebrow">Student builders, bigger stages</p>
      <h1>Find student AI competitions</h1>
      <p class="competition-hero-copy">Discover the challenges, showcases, and programs helping students turn their ideas into projects with AI.</p>
      <a class="competition-hero-link" href="#competition-directory">Explore the directory <span aria-hidden="true">↘</span></a>
    </div>
    <div class="competition-hero-mark" aria-hidden="true"><span>BUILD</span><span>SHARE</span><span>IMPACT</span></div>
  </section>

  <section class="competition-intro" aria-labelledby="competition-directory-title">
    <div class="competition-intro-copy">
      <p class="competition-eyebrow">A field guide for student makers</p>
      <h2 id="competition-directory-title">Places to test an idea, find a team, and make an impact.</h2>
      <p>Some are formal competitions. Others are showcases, challenges, and programs that give young builders a bigger audience. We’re collecting them all in one place.</p>
    </div>
    <div class="competition-intro-note"><strong data-competition-count>0</strong><span>opportunities connected to the projects we’re following</span></div>
  </section>

  <section class="competition-directory" id="competition-directory" aria-label="Student AI competition directory">
    <div class="competition-directory-head"><p class="competition-eyebrow">The directory</p><div class="competition-filters" role="group" aria-label="Filter competitions"><button class="is-active" data-filter="all">All opportunities</button><button data-filter="competition">Competitions</button><button data-filter="showcase">Showcases & programs</button></div></div>
    <div class="competition-grid" data-competition-grid></div>
  </section>

  <section class="competition-cta">
    <div><p class="competition-eyebrow">Keep building</p><h2>Know a student challenge we should add?</h2></div>
    <a href="mailto:hello@edtechinsiders.org" class="competition-cta-link">Tell us about it <span aria-hidden="true">↗</span></a>
  </section>
</main>
<script src="/assets/see-the-good/projects-data.js" defer></script>
<script src="/assets/student-ai-competitions.js" defer></script>
<style>
  .competition-page{background:#f7f8fc;color:#170854;--competition-deep:#150440;--competition-blue:#2700f4;--competition-mint:#d8fbef;--competition-line:#d9ddec}
  .competition-eyebrow{margin:0;color:#2c19f4;font:600 12px/1 "DM Mono",monospace;letter-spacing:.14em;text-transform:uppercase}
  .competition-hero{position:relative;display:grid;grid-template-columns:minmax(0,1fr) minmax(250px,.55fr);min-height:510px;overflow:hidden;background:var(--competition-deep);color:#fff;padding:clamp(4rem,9vw,8rem) max(1.5rem,calc((100vw - 1160px)/2))}
  .competition-hero-inner{position:relative;z-index:1;max-width:760px;align-self:center}
  .competition-hero .competition-eyebrow{color:#aeb8ff}
  .competition-hero h1{max-width:11ch;margin:24px 0 26px;color:#fff;font:500 clamp(3.4rem,8vw,7.8rem)/.88 Lora,Georgia,serif;letter-spacing:-.065em}
  .competition-hero-copy{max-width:620px;color:#d7d8f3;font:400 clamp(1.1rem,1.8vw,1.45rem)/1.45 'DM Sans',sans-serif}
  .competition-hero-link{display:inline-flex;gap:12px;align-items:center;margin-top:42px;padding-bottom:8px;border-bottom:1px solid #fff;color:#fff;font:700 16px/1 'DM Sans',sans-serif}
  .competition-hero-mark{align-self:center;justify-self:end;display:flex;flex-direction:column;align-items:flex-start;transform:rotate(-4deg);font:700 clamp(2.7rem,6vw,5.6rem)/.78 'DM Sans',sans-serif;letter-spacing:.02em}
  .competition-hero-mark span{padding:4px 10px;background:#617ac3;color:#fff}.competition-hero-mark span:nth-child(2){margin-left:-35px;background:#8587d5}.competition-hero-mark span:nth-child(3){margin-left:5px;background:#45a9da}
  .competition-intro{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(260px,.6fr);gap:5rem;align-items:end;padding:clamp(4rem,8vw,7rem) max(1.5rem,calc((100vw - 1160px)/2));background:#fff}
  .competition-intro-copy{max-width:750px}.competition-intro h2{margin:18px 0;color:var(--competition-deep);font:500 clamp(2.5rem,5vw,5rem)/.98 Lora,Georgia,serif;letter-spacing:-.06em}.competition-intro-copy>p:last-child{max-width:650px;color:#5b6078;font:400 18px/1.55 'DM Sans',sans-serif}
  .competition-intro-note{border-left:1px solid var(--competition-line);padding:0 0 4px 28px;color:#5b6078;font:500 15px/1.45 'DM Sans',sans-serif}.competition-intro-note strong{display:block;color:var(--competition-blue);font:500 5rem/.85 Lora,Georgia,serif;letter-spacing:-.08em}.competition-intro-note span{display:block;margin-top:12px;max-width:190px}
  .competition-directory{padding:clamp(3rem,6vw,5rem) max(1.5rem,calc((100vw - 1160px)/2)) 7rem;background:#f7f8fc}.competition-directory-head{display:flex;align-items:end;justify-content:space-between;gap:2rem;margin-bottom:28px}.competition-filters{display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end}.competition-filters button{border:1px solid var(--competition-line);border-radius:0;background:#fff;color:var(--competition-deep);padding:11px 15px;font:600 13px/1 'DM Sans',sans-serif;cursor:pointer}.competition-filters button.is-active,.competition-filters button:hover{border-color:var(--competition-blue);color:var(--competition-blue);box-shadow:inset 0 -4px var(--competition-blue)}
  .competition-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}.competition-card{display:flex;flex-direction:column;min-height:285px;padding:26px;background:#fff;border:1px solid var(--competition-line)}.competition-card-type{color:var(--competition-blue);font:600 11px/1 'DM Mono',monospace;letter-spacing:.12em;text-transform:uppercase}.competition-card h3{margin:18px 0 12px;color:var(--competition-deep);font:500 28px/1.02 Lora,Georgia,serif;letter-spacing:-.035em}.competition-card p{color:#5b6078;font:400 14px/1.45 'DM Sans',sans-serif}.competition-card-projects{display:flex;flex-wrap:wrap;gap:6px;margin-top:auto;padding-top:20px}.competition-project{padding:6px 8px;background:var(--competition-mint);color:var(--competition-deep);font:700 11px/1.2 'DM Sans',sans-serif}.competition-card-count{margin-top:20px;color:var(--competition-blue);font:600 11px/1 'DM Mono',monospace;letter-spacing:.1em;text-transform:uppercase}.competition-card[hidden]{display:none}
  .competition-cta{display:flex;align-items:center;justify-content:space-between;gap:2rem;padding:clamp(3.5rem,7vw,6rem) max(1.5rem,calc((100vw - 1160px)/2));background:var(--competition-deep);color:#fff}.competition-cta .competition-eyebrow{color:#aeb8ff}.competition-cta h2{max-width:13ch;margin:18px 0 0;color:#fff;font:500 clamp(2.4rem,5vw,4.8rem)/.98 Lora,Georgia,serif;letter-spacing:-.06em}.competition-cta-link{flex:none;padding-bottom:8px;border-bottom:1px solid #fff;color:#fff;font:700 16px/1 'DM Sans',sans-serif}
  @media(max-width:800px){.competition-hero{display:block;min-height:0;padding:5rem 1.25rem 6rem}.competition-hero-mark{position:absolute;right:1.25rem;bottom:3.5rem;transform:scale(.58) rotate(-4deg);transform-origin:right bottom}.competition-intro{grid-template-columns:1fr;gap:2.5rem;padding:4rem 1.25rem}.competition-intro-note{border-left:0;border-top:1px solid var(--competition-line);padding:24px 0 0}.competition-directory{padding:3.5rem 1.25rem 5rem}.competition-directory-head{display:block}.competition-filters{justify-content:flex-start;margin-top:22px}.competition-grid{grid-template-columns:1fr}.competition-cta{display:block;padding:4rem 1.25rem}.competition-cta-link{display:inline-block;margin-top:28px}}
</style>`;

const title = 'Student AI Competitions | Edtech Insiders';
const description = 'Explore competitions, showcases, and programs helping students build meaningful projects with AI.';
const metadata = `<meta name="description" content="${description}">
<link rel="canonical" href="https://www.edtechinsiders.org/student-ai-competitions">
<meta property="og:type" content="website">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="https://www.edtechinsiders.org/student-ai-competitions">
<meta property="og:site_name" content="Edtech Insiders">`;
const page = source.replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>\n${metadata}`).replace(/<main>[\s\S]*?<\/main>/, content);
const destination = path.join(root, 'student-ai-competitions');
mkdirSync(destination, { recursive: true });
writeFileSync(path.join(destination, 'index.html'), page);
console.log('Built /student-ai-competitions.');
