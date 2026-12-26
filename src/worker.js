import { CHRISTMAS_TRACKS } from "./christmas-tracks.js";
const API="https://nazriya.cv";
const CHRISTMAS_VERSION="CHRISTMAS_CHART_2026_V1";
const audioResolveCache=new Map();
const C={"access-control-allow-origin":"*","access-control-allow-methods":"GET,POST,OPTIONS","access-control-allow-headers":"content-type,x-refresh-token","x-content-type-options":"nosniff","referrer-policy":"strict-origin-when-cross-origin"};
const j=(d,s=200)=>new Response(JSON.stringify(d),{status:s,headers:{"content-type":"application/json; charset=utf-8",...C}});
const HOME = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#fbf7f4">
<meta name="description" content="VELORA Christmas Edition — a hundred songs for the most wonderful time of the year.">
<title>VELORA — Christmas Edition</title>
<style>
:root{color-scheme:light;--paper:#f8f6f2;--surface:#fffdfa;--ink:#302b33;--muted:#837b86;--line:#e9e3e8;--rose:#c45d82;--rose-dark:#a9476d;--rose-pale:#f8e8ee;--lavender:#eeeaf6;--shadow:0 18px 50px rgba(53,39,52,.08);font-synthesis:none}
*{box-sizing:border-box}html{scroll-behavior:smooth;scroll-padding-top:90px}
body{margin:0;min-height:100vh;background:var(--paper);color:var(--ink);font:15px/1.55 Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;padding:0 0 calc(142px + env(safe-area-inset-bottom));overflow-x:hidden}
button,input{font:inherit}button{cursor:pointer;color:inherit}button:focus-visible,a:focus-visible,input:focus-visible{outline:3px solid #c45d8266;outline-offset:3px}a{color:inherit;text-decoration:none}
header{position:sticky;top:0;z-index:20;background:#f8f6f2ed;border-bottom:1px solid var(--line);backdrop-filter:blur(18px)}
.wrap{width:min(1160px,100% - 56px);margin:0 auto}.nav{height:78px;display:flex;align-items:center;justify-content:space-between;gap:22px}
.brand{display:flex;align-items:center;gap:12px;flex-shrink:0}.brand-mark{width:42px;height:42px;border-radius:13px;background:var(--ink);color:#fff;display:grid;place-items:center;font:italic 26px/1 Georgia,serif}
.brand-name{font-size:18px;letter-spacing:2.3px;font-weight:800;line-height:1.2}.brand-name span{font-size:9px;vertical-align:top;color:var(--rose)}.brand-sub{font-size:8px;letter-spacing:2px;color:var(--muted);margin-top:4px}
.nav-links{display:flex;align-items:center;gap:28px;color:#655d68;font-size:12px;font-weight:650}.nav-links a:hover,.nav-links button:hover{color:var(--rose-dark)}.nav-links button{border:0;background:transparent;color:inherit;font-size:inherit;font-weight:inherit;padding:8px 0}
.season-pill{border:1px solid #e8cbd7;background:#fff5f8;color:var(--rose-dark);border-radius:99px;padding:8px 13px;font-size:9px;letter-spacing:1.2px;font-weight:800;white-space:nowrap}
main.wrap{padding-top:28px}.hero{position:relative;isolation:isolate;overflow:hidden;display:grid;grid-template-columns:minmax(0,1.1fr) minmax(320px,.9fr);align-items:center;gap:35px;min-height:420px;padding:52px 62px;border:1px solid #eee5e9;border-radius:7px 34px 7px 34px;background:linear-gradient(112deg,#fffdfa 0%,#fff5f6 58%,#f0edf7 100%);box-shadow:var(--shadow)}
.hero:after{content:"";position:absolute;z-index:-1;width:360px;height:360px;border:1px solid #fff9;border-radius:50%;right:-145px;top:-180px}.hero-copy{max-width:540px}
.eyebrow,.kicker{display:inline-block;color:var(--rose-dark);font-size:9px;font-weight:800;letter-spacing:2px}
.hero h1{margin:18px 0 15px;font:500 clamp(58px,7vw,88px)/.91 Georgia,"Times New Roman",serif;letter-spacing:-3.5px;color:var(--ink)}.hero h1 em{color:var(--rose);font-weight:500}.hero p{max-width:440px;color:#776e79;font-size:14px;line-height:1.8;margin:0}
.hero-actions{display:flex;flex-wrap:wrap;gap:11px;margin-top:26px}.btn-gold,.btn-glass{min-height:44px;display:inline-flex;align-items:center;justify-content:center;border-radius:5px;padding:0 17px;font-size:10px;letter-spacing:.7px;font-weight:800;transition:transform .2s,background .2s,box-shadow .2s}
.btn-gold{border:1px solid var(--ink);background:var(--ink);color:white;box-shadow:0 7px 18px #302b3320}.btn-gold:hover{background:var(--rose-dark);border-color:var(--rose-dark);transform:translateY(-2px)}.btn-glass{border:1px solid #ded5df;background:#ffffffa8;color:#5f5663}.btn-glass:hover{background:#fff;border-color:#d6b5c5}
.hero-note{margin-top:29px;color:#9b929c;font-size:8px;letter-spacing:1.7px;font-weight:700}.hero-art{min-height:300px;display:grid;place-items:center;overflow:visible}
.record-sleeve{position:relative;width:min(300px,78%);aspect-ratio:1;background:linear-gradient(145deg,#e99ab1 0%,#c16e98 48%,#786d9d 100%);box-shadow:0 25px 55px #6b456b2e;display:flex;align-items:center;overflow:visible;isolation:isolate;transform:rotate(2deg);transition:transform .35s}.record-sleeve:hover{transform:rotate(0) translateY(-4px)}
.record-sleeve:before{content:"";position:absolute;inset:13px;border:1px solid #ffffff70;pointer-events:none}.sleeve-label{position:relative;z-index:2;padding:24px;color:#fff;width:66%;display:flex;flex-direction:column;align-items:flex-start}
.sleeve-label span{font-size:9px;letter-spacing:2.3px;font-weight:800}.sleeve-label strong{font:500 28px/1.05 Georgia,serif;margin-top:26px}.sleeve-label small{font-size:8px;letter-spacing:1.6px;margin-top:18px;color:#fffc}
.vinyl{position:absolute;z-index:1;right:-48px;width:68%;aspect-ratio:1;border-radius:50%;background:repeating-radial-gradient(circle,#27242d 0 2px,#37323d 3px 4px,#24212a 5px 7px);box-shadow:0 12px 28px #27212b55;display:grid;place-items:center}.vinyl:before{content:"";position:absolute;width:36%;aspect-ratio:1;border-radius:50%;background:#d98aa8;border:5px solid #302b35}.vinyl-label{position:relative;z-index:2;color:#fff;font:700 20px Georgia,serif}
.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:20px 0 60px}.stat{min-height:82px;display:flex;align-items:center;gap:14px;padding:16px 19px;background:var(--surface);border:1px solid var(--line);border-radius:5px}
.stat-icon{width:42px;height:42px;flex:0 0 42px;display:grid;place-items:center;border-radius:50%;background:var(--rose-pale);color:var(--rose-dark);font-size:10px;font-weight:850;letter-spacing:.4px}.stat strong,.stat small{display:block}.stat strong{font:500 17px Georgia,serif;color:var(--ink)}.stat small{margin-top:3px;color:var(--muted);font-size:10px}
.section{margin:0 0 58px;scroll-margin-top:100px}.section-head{display:flex;align-items:end;justify-content:space-between;gap:20px;margin-bottom:20px}.section-head h2{margin:7px 0 4px;font:500 clamp(29px,4vw,39px)/1.1 Georgia,serif;letter-spacing:-.7px;color:var(--ink)}.section-head p{margin:0;color:var(--muted);font-size:12px}
.featured-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:13px}.feature-card{position:relative;overflow:hidden;min-height:174px;padding:22px;border:1px solid #e9e3e8;border-radius:5px;background:var(--surface);transition:transform .2s,border-color .2s,box-shadow .2s}.feature-card:nth-child(2){background:#fff7fa}.feature-card:nth-child(3){background:#f6f3fa}.feature-card:hover{transform:translateY(-3px);border-color:#dfbdcc;box-shadow:0 12px 25px #392b3d0b}
.feature-card .big{color:var(--rose-dark);font-size:9px;letter-spacing:1.6px;font-weight:850}.feature-card h3{margin:23px 0 5px;font:500 22px Georgia,serif;color:var(--ink)}.feature-card p{margin:0;color:var(--muted);font-size:11px;max-width:240px}
.count{padding:7px 11px;border:1px solid #ead8e0;border-radius:99px;background:#fff8fa;color:var(--rose-dark);font-size:9px;font-weight:800;letter-spacing:1px;white-space:nowrap}
.search-panel{display:flex;align-items:center;gap:12px;padding:8px 9px 8px 15px;margin:22px 0 14px;border:1px solid var(--line);border-radius:5px;background:#fff;box-shadow:0 5px 18px #392b3d06}.search-panel>span{font-size:21px;color:var(--rose)}.search-panel input{min-width:0;flex:1;border:0;outline:0;background:transparent;color:var(--ink);font-size:12px}.search-panel input::placeholder{color:#a49aa9}
.search-panel button{min-height:38px;padding:0 17px;border:0;border-radius:4px;background:var(--ink);color:#fff;font-size:9px;letter-spacing:1px;font-weight:800}.search-panel button:hover{background:var(--rose-dark)}.search-panel button:disabled{opacity:.55;cursor:wait}
.filters{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 20px}.filter{padding:8px 13px;border:1px solid #e8e1e8;border-radius:99px;background:#fff;color:#766d79;font-size:10px;font-weight:700;transition:all .18s}.filter.active,.filter:hover{background:var(--rose-pale);color:var(--rose-dark);border-color:#dfb7c8}
.search-results{margin:0 0 25px}.search-results[hidden]{display:none}.track-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.track{min-width:0;display:flex;align-items:center;gap:12px;padding:10px 12px;border:1px solid #eee8ee;border-radius:5px;background:#fff;transition:background .18s,border-color .18s,transform .18s}.track:hover{background:#fff9fb;border-color:#e3c3d1;transform:translateY(-1px)}
.rank{width:22px;flex:0 0 22px;color:#a49aa6;text-align:center;font-size:10px;font-variant-numeric:tabular-nums}.cover{width:45px;height:45px;flex:0 0 45px;display:grid;place-items:center;border-radius:3px;color:#fff;font:600 11px Georgia,serif;letter-spacing:1px}
.cover.red{background:linear-gradient(145deg,#dc829b,#a94c70)}.cover.green{background:linear-gradient(145deg,#8eb7a5,#477d69)}.cover.gold{background:linear-gradient(145deg,#d9b67e,#a47a43)}.cover.ice{background:linear-gradient(145deg,#a7a0c6,#71678f)}
.track-info{min-width:0;flex:1}.track-info strong,.track-info small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.track-info strong{color:#342d38;font-size:11px;font-weight:750}.track-info small{margin-top:3px;color:#918794;font-size:9px}
.track-actions{display:flex;align-items:center;gap:5px}.icon-btn,.play-btn{width:32px;height:32px;flex:0 0 32px;display:grid;place-items:center;border-radius:50%;font-size:12px;transition:all .18s}.icon-btn{border:1px solid transparent;background:transparent;color:#958a98}.icon-btn:hover{color:var(--rose-dark);background:#fff0f5;border-color:#f0d6e0}.icon-btn.fav{color:#d65d87}.play-btn{border:0;background:var(--ink);color:#fff;box-shadow:0 4px 12px #302b3318}.play-btn:hover{background:var(--rose-dark);transform:scale(1.04)}
.empty{grid-column:1/-1;padding:26px;border:1px dashed #dfd4df;border-radius:5px;color:#857b8d;background:#ffffffa8;text-align:center;font-size:12px}.footer{display:flex;justify-content:space-between;gap:14px;padding:23px 0 8px;border-top:1px solid var(--line);color:#918797;font-size:9px;letter-spacing:.6px}.footer b{color:var(--rose-dark);letter-spacing:1.5px}
.player{position:fixed;z-index:30;left:0;right:0;bottom:0;padding:10px 0 calc(10px + env(safe-area-inset-bottom));background:#fffdfbf2;border-top:1px solid #e9e1e9;box-shadow:0 -12px 38px #392b3d13;backdrop-filter:blur(22px)}.player-inner{width:min(1160px,100% - 56px);margin:0 auto;display:grid;grid-template-columns:minmax(180px,1fr) minmax(260px,1.25fr) minmax(100px,.55fr);align-items:center;gap:22px}
.now{min-width:0;display:flex;align-items:center;gap:11px}.now-cover{width:44px;height:44px;flex:0 0 44px;position:relative;overflow:hidden;border-radius:4px;background:linear-gradient(145deg,#e88eaa,#a86c9e 58%,#6e719e);box-shadow:0 7px 16px #9a5aa622}.now-info{min-width:0}.now-info strong,.now-info small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.now-info strong{font-size:11px;color:var(--ink)}.now-info small{margin-top:3px;color:#918794;font-size:8px;letter-spacing:.8px}
.player-center{min-width:0}.controls{display:flex;justify-content:center;align-items:center;gap:17px;margin-bottom:4px}.controls button{width:31px;height:29px;border:0;border-radius:50%;background:transparent;color:#6d6471;font-size:12px}.controls button:hover{background:#f5eaf4;color:var(--rose-dark)}.controls .main-play{width:34px;height:34px;background:var(--ink);color:#fff;font-size:13px;box-shadow:0 4px 13px #302b3326}.controls .main-play:hover{background:var(--rose-dark)}
.timeline{display:flex;align-items:center;gap:9px}.timeline span{width:31px;color:#938995;font-size:8px;font-variant-numeric:tabular-nums;text-align:center}.timeline input,.volume input{width:100%;height:4px;appearance:none;border-radius:9px;background:linear-gradient(90deg,#e6a1ba,#c45d82,#8c7ab0);cursor:pointer}.timeline input::-webkit-slider-thumb,.volume input::-webkit-slider-thumb{width:11px;height:11px;appearance:none;border-radius:50%;background:#fff;border:2px solid var(--rose);box-shadow:0 2px 7px #79518a33}
.volume{display:flex;align-items:center;gap:10px;color:var(--rose-dark);font-size:15px}.volume input{max-width:110px}.status-line{min-height:14px;margin-top:3px;color:#938995;font-size:8px;text-align:center;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.player.is-playing .now-cover:after{content:"";position:absolute;inset:0;border:2px solid #ffffff8a;border-radius:4px;animation:playing-pulse 1.8s ease-in-out infinite}@keyframes playing-pulse{50%{opacity:.25;transform:scale(.94)}}
.mini-wave{position:absolute;inset:auto 0 7px;display:flex;justify-content:center;align-items:center;gap:2px;height:12px;opacity:0;transition:opacity .2s}.mini-wave i{display:block;width:2px;height:4px;border-radius:3px;background:#fff}.player.is-playing .mini-wave{opacity:1}.player.is-playing .mini-wave i{animation:velora-wave .7s ease-in-out infinite alternate}.player.is-playing .mini-wave i:nth-child(2){animation-delay:.16s}.player.is-playing .mini-wave i:nth-child(3){animation-delay:.32s}.player.is-playing .mini-wave i:nth-child(4){animation-delay:.08s}@keyframes velora-wave{from{height:3px}to{height:12px}}
.toast{position:fixed;z-index:50;left:50%;bottom:calc(115px + env(safe-area-inset-bottom));transform:translateX(-50%);max-width:min(90vw,520px);border:1px solid #e6d3dd;border-radius:8px;background:#fff;color:#443946;padding:11px 15px;font-size:11px;box-shadow:0 18px 45px #55365b22;opacity:0;pointer-events:none;transition:opacity .2s}.toast.show{opacity:1}
@media(max-width:850px){.wrap{width:min(100% - 36px,720px)}.nav{height:70px}.nav-links{gap:16px}.hero{padding:40px 35px;grid-template-columns:1fr .8fr}.hero h1{font-size:64px}.record-sleeve{width:250px}.player-inner{width:calc(100% - 36px);gap:14px}}
@media(max-width:650px){body{padding-bottom:calc(166px + env(safe-area-inset-bottom))}.wrap{width:calc(100% - 30px)}.nav{height:64px;gap:8px}.brand{gap:9px}.brand-mark{width:36px;height:36px;border-radius:11px;font-size:23px}.brand-name{font-size:16px}.brand-sub{font-size:7px;letter-spacing:1.4px}.nav-links{display:none}.season-pill{font-size:8px;padding:7px 9px;letter-spacing:.7px}main.wrap{padding-top:14px}
.hero{grid-template-columns:1fr;gap:4px;min-height:0;padding:27px 22px 18px;border-radius:5px 22px 5px 22px}.hero h1{font-size:59px;letter-spacing:-2.5px;margin:15px 0 11px}.hero p{font-size:12px;line-height:1.7}.hero-actions{gap:8px;margin-top:19px}.btn-gold,.btn-glass{min-height:40px;padding:0 12px;font-size:8px}.hero-note{margin-top:18px;font-size:7px}
.hero-art{min-height:185px;margin-top:4px}.record-sleeve{width:200px}.sleeve-label{padding:17px}.sleeve-label span{font-size:7px;letter-spacing:1.5px}.sleeve-label strong{font-size:21px;margin-top:17px}.sleeve-label small{font-size:6px;margin-top:11px}.vinyl{right:-30px;width:68%}.vinyl:before{border-width:4px}
.stats{gap:7px;margin:12px 0 42px}.stat{min-height:72px;padding:9px 8px;gap:7px;align-items:center}.stat-icon{width:29px;height:29px;flex-basis:29px;font-size:7px}.stat strong{font-size:12px}.stat small{font-size:8px;line-height:1.3}
.section{margin-bottom:42px}.section-head{align-items:start;gap:8px;margin-bottom:15px}.section-head h2{font-size:29px}.section-head p{font-size:10px}.kicker{font-size:8px;letter-spacing:1.5px}.count{font-size:7px;padding:6px 8px;margin-top:9px}.featured-grid{grid-template-columns:1fr;gap:8px}.feature-card{min-height:0;padding:16px 17px}.feature-card h3{font-size:18px;margin:9px 0 3px}.feature-card p{font-size:10px}.feature-card .big{font-size:8px}
.search-panel{gap:8px;padding:7px 7px 7px 11px;margin:16px 0 12px}.search-panel>span{font-size:18px}.search-panel input{font-size:11px}.search-panel button{min-height:35px;padding:0 11px;font-size:8px}.filters{gap:6px;margin-bottom:14px;flex-wrap:nowrap;overflow-x:auto;padding:0 0 5px;scrollbar-width:none}.filters::-webkit-scrollbar{display:none}.filter{flex:0 0 auto;padding:7px 10px;font-size:9px}
.track-grid{grid-template-columns:minmax(0,1fr)!important;gap:6px}.track{padding:8px;gap:8px;border-radius:4px}.rank{width:18px;flex-basis:18px;font-size:9px}.cover{width:40px;height:40px;flex-basis:40px}.track-info strong{font-size:10px}.track-info small{font-size:8px}.track-actions{gap:1px}.icon-btn,.play-btn{width:29px;height:29px;flex-basis:29px;font-size:11px}
.footer{font-size:8px;flex-wrap:wrap}.player{padding:8px 0 calc(8px + env(safe-area-inset-bottom))}.player-inner{width:calc(100% - 24px);grid-template-columns:minmax(0,1fr) auto;gap:5px 10px}.now{grid-column:1;grid-row:1;gap:8px}.now-cover{width:36px;height:36px;flex-basis:36px}.now-info strong{font-size:10px}.now-info small{font-size:7px}.player-center{grid-column:1/-1;grid-row:2}.controls{gap:17px;margin:0 0 2px}.controls button{height:27px}.controls .main-play{width:31px;height:31px}.timeline{gap:6px}.timeline span{font-size:7px;width:27px}.status-line{font-size:7px;min-height:12px}.volume{grid-column:2;grid-row:1;gap:6px;font-size:13px}.volume input{width:58px}.toast{bottom:calc(150px + env(safe-area-inset-bottom));font-size:10px}}
@media(prefers-reduced-motion:reduce){*,*:before,*:after{scroll-behavior:auto!important;animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}}
</style>
</head>
<body>
<header>
  <div class="wrap nav">
    <a class="brand" href="#">
      <div class="brand-mark">V</div>
      <div><div class="brand-name">VELORA<span>®</span></div><div class="brand-sub">YOUR SOUND. YOUR WORLD.</div></div>
    </a>
    <nav class="nav-links" aria-label="Main navigation">
      <a href="#home">Home</a><a href="#holiday-hits">Holiday Hits</a><a href="#top-100">Top 100</a>
      <button id="favoritesNav" type="button">♥ Favorites</button>
    </nav>
    <span class="season-pill">CHRISTMAS EDITION 2026</span>
  </div>
</header>
<main class="wrap" id="home">
  <section class="hero">
    <div class="hero-copy">
      <span class="eyebrow">THE MOST WONDERFUL SOUND OF THE YEAR</span>
      <h1>Let the<br><em>season</em> sing.</h1>
      <p>From timeless carols to the biggest festive hits — press play and let a little Christmas magic find its way in.</p>
      <div class="hero-actions">
        <button class="btn-gold" id="playCollection" type="button">▶ &nbsp; PLAY CHRISTMAS TOP 100</button>
        <a class="btn-glass" href="#top-100">Explore the collection &nbsp; ↓</a>
      </div>
      <div class="hero-note">A LITTLE MAGIC. A LOT OF MUSIC. ALL SEASON LONG.</div>
    </div>
    <div class="hero-art" aria-hidden="true">
      <div class="record-sleeve"><div class="sleeve-label"><span>VELORA RECORDS</span><strong>Christmas<br>Collection</strong><small>2026 / VOL. 01</small></div><div class="vinyl"><div class="vinyl-label">V</div></div></div>
    </div>
  </section>

  <section class="stats" aria-label="Collection details">
    <div class="stat"><div class="stat-icon">100</div><div><strong id="songCount">100</strong><small>Christmas songs</small></div></div>
    <div class="stat"><div class="stat-icon">24/7</div><div><strong>All season</strong><small>Festive favourites</small></div></div>
    <div class="stat"><div class="stat-icon">PLAY</div><div><strong>Made to play</strong><small>Your holiday soundtrack</small></div></div>
  </section>

  <section class="section" id="holiday-hits">
    <div class="section-head"><div><span class="kicker">HAND-PICKED FOR THE HOLIDAYS</span><h2>Holiday moods</h2><p>Pick a little Christmas feeling.</p></div></div>
    <div class="featured-grid">
      <article class="feature-card"><div class="big">01 / CLASSICS</div><h3>Christmas Classics</h3><p>Golden oldies and songs that never get old.</p></article>
      <article class="feature-card"><div class="big">02 / POP</div><h3>Modern Holiday Pop</h3><p>Fresh festive energy for your December nights.</p></article>
      <article class="feature-card"><div class="big">03 / CAROLS</div><h3>Winter & Carols</h3><p>Beautiful melodies for a quieter moment.</p></article>
    </div>
  </section>

  <section class="section" id="top-100">
    <div class="section-head">
      <div><span class="kicker">THE FESTIVE CHART</span><h2>Christmas Top 100</h2><p>One hundred songs. One very merry playlist.</p></div>
      <span class="count" id="chartCount">100 TRACKS</span>
    </div>
    <form class="search-panel" id="searchForm">
      <span aria-hidden="true">⌕</span><input id="query" type="search" placeholder="Find a Christmas song or artist…" autocomplete="off">
      <button type="submit" id="searchButton">SEARCH</button>
    </form>
    <div class="filters" id="filters">
      <button class="filter active" data-filter="all" type="button">All 100</button>
      <button class="filter" data-filter="classic" type="button">Classics</button>
      <button class="filter" data-filter="pop" type="button">Holiday Pop</button>
      <button class="filter" data-filter="classical" type="button">Carols</button>
      <button class="filter" data-filter="jazz-soul" type="button">Jazz & Soul</button>
      <button class="filter" data-filter="favorites" type="button">♥ Favorites</button>
    </div>
    <div id="searchResults" class="search-results" hidden>
      <div class="section-head"><div><span class="kicker">YOUR SEARCH</span><h2 id="searchHeading">Search results</h2></div><span class="count" id="searchCount"></span></div>
      <div class="track-grid" id="searchTracks"></div>
    </div>
    <div class="track-grid" id="tracks"><div class="empty">Loading your Christmas soundtrack…</div></div>
  </section>
  <footer class="footer"><span><b>VELORA</b> &nbsp; YOUR SOUND. YOUR WORLD.</span><span>Made for the season.</span></footer>
</main>

<div class="player">
  <div class="player-inner">
    <div class="now"><div class="now-cover" id="nowCover" aria-hidden="true"><span class="mini-wave"><i></i><i></i><i></i><i></i></span></div><div class="now-info"><strong id="nowTitle">Choose your Christmas song</strong><small id="nowArtist">VELORA HOLIDAY PLAYER</small></div></div>
    <div class="player-center">
      <div class="controls"><button id="previous" type="button" aria-label="Previous track">|◀</button><button id="togglePlay" class="main-play" type="button" aria-label="Play">▶</button><button id="next" type="button" aria-label="Next track">▶|</button></div>
      <div class="timeline"><span id="currentTime">0:00</span><input id="seek" type="range" min="0" max="1000" value="0" aria-label="Seek"><span id="duration">0:00</span></div>
      <div class="status-line" id="playerStatus" role="status" aria-live="polite" title="Playback status">Ready for a little Christmas magic.</div>
    </div>
    <div class="volume"><span>♫</span><input id="volume" type="range" min="0" max="1" step="0.01" value="0.85" aria-label="Volume"></div>
    <audio id="audio" preload="metadata" playsinline></audio>
  </div>
</div>
<div class="toast" id="toast" role="status" aria-live="polite"></div>

<script>
"use strict";
const $ = (selector) => document.querySelector(selector);
const audio = $("#audio");
let allTracks = [];
let visibleTracks = [];
let searchTracks = [];
let queue = [];
let currentIndex = -1;
let activeFilter = "all";
let toastTimer = null;
let favorites = new Set();
try { favorites = new Set(JSON.parse(localStorage.getItem("velora:christmas:favorites") || "[]")); } catch (e) {}

function escapeHTML(value) {
  return String(value == null ? "" : value).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");
}
function showToast(message) {
  const box = $("#toast");
  box.textContent = message;
  box.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => box.classList.remove("show"), 2600);
}
function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  return Math.floor(seconds / 60) + ":" + String(Math.floor(seconds % 60)).padStart(2,"0");
}
function coverClass(index) {
  return ["red","green","gold","ice"][index % 4];
}
function trackCard(track,index,source) {
  const isFav = favorites.has(String(track.id));
  const title = escapeHTML(track.title || "Untitled");
  const artist = escapeHTML(track.artist || "Christmas collection");
  const id = escapeHTML(track.id || "");
  const rank = track.position || index + 1;
  return '<article class="track">' +
    '<span class="rank">' + String(rank).padStart(2,"0") + '</span>' +
    '<div class="cover ' + coverClass(index) + '"><span>' + String(rank).padStart(2,"0") + '</span></div>' +
    '<div class="track-info"><strong title="' + title + '">' + title + '</strong><small title="' + artist + '">' + artist + '</small></div>' +
    '<div class="track-actions">' +
    '<button class="icon-btn ' + (isFav ? "fav" : "") + '" data-action="favorite" data-id="' + id + '" type="button" aria-label="Toggle favorite">' + (isFav ? "♥" : "♡") + '</button>' +
    '<button class="icon-btn play-btn" data-action="play" data-source="' + source + '" data-index="' + index + '" type="button" aria-label="Play ' + title + '">▶</button>' +
    '</div></article>';
}
function renderTracks(items,target,source) {
  const box = $(target);
  if (!items.length) {
    box.innerHTML = '<div class="empty">No tracks found in this collection.</div>';
    return;
  }
  box.innerHTML = items.map((track,index) => trackCard(track,index,source)).join("");
}
function setFilter(filter) {
  activeFilter = filter;
  document.querySelectorAll(".filter").forEach(button => button.classList.toggle("active",button.dataset.filter === filter));
  let list = allTracks;
  if (filter === "favorites") list = allTracks.filter(track => favorites.has(String(track.id)));
  else if (filter === "jazz-soul") list = allTracks.filter(track => ["jazz","soul","r&b","hip-hop","rock"].includes(track.category));
  else if (filter !== "all") list = allTracks.filter(track => track.category === filter);
  visibleTracks = list;
  renderTracks(visibleTracks,"#tracks","chart");
  $("#chartCount").textContent = list.length + (list.length === 1 ? " TRACK" : " TRACKS");
}
function saveFavorites() {
  try { localStorage.setItem("velora:christmas:favorites",JSON.stringify(Array.from(favorites))); } catch (e) {}
}
async function loadChart() {
  try {
    const response = await fetch("/api/trending?limit=100",{cache:"no-store"});
    const data = await response.json();
    if (!response.ok || !data.success) throw new Error(data.error || "Chart unavailable");
    allTracks = Array.isArray(data.results) ? data.results : [];
    $("#songCount").textContent = allTracks.length;
    setFilter(activeFilter);
    $("#playerStatus").textContent = allTracks.length === 100 ? "Your Christmas Top 100 is ready." : "Loaded " + allTracks.length + " festive tracks.";
  } catch (error) {
    $("#tracks").innerHTML = '<div class="empty">Christmas chart could not load. ' + escapeHTML(error.message) + '</div>';
    $("#playerStatus").textContent = "Chart connection unavailable.";
  }
}
let playbackToken=0;
let currentTrack=null;
let activeAudioFailure=null;
function describePlaybackError(error){
  if(error&&error.message)return (error.name?error.name+": ":"")+error.message;
  const media=audio.error;
  if(!media)return "Unknown playback error (no browser media detail)";
  const messages={1:"Playback aborted by the browser (MEDIA_ERR_ABORTED)",2:"Network error while loading the audio stream (MEDIA_ERR_NETWORK)",3:"The browser could not decode this audio stream (MEDIA_ERR_DECODE)",4:"The audio source is missing or unsupported (MEDIA_ERR_SRC_NOT_SUPPORTED)"};
  return messages[media.code]||("Unknown media error (code "+media.code+")");
}
function playTrack(track,list,index) {
  if (!track) return;
  const token=++playbackToken;
  currentTrack=track; queue=list.slice(); currentIndex=index;
  $("#nowTitle").textContent=track.title||"Christmas song";
  $("#nowArtist").textContent=track.artist||"VELORA";
  const title=(track.title||"").trim(), artist=(track.artist||"").trim();
  const queries=Array.from(new Set([title+" "+artist,title,title+" official audio"].map(q=>q.trim()).filter(Boolean)));
  let attempt=0, failed=false, lastError="Unknown playback error";
  const fail=(error)=>{
    if(failed||token!==playbackToken)return;
    failed=true;lastError=describePlaybackError(error);
    if(attempt<queries.length-1){
      const next=attempt+2;
      setStatus("Attempt "+(attempt+1)+" failed: "+lastError+". Trying fallback "+next+"/"+queries.length+"…");
      attempt++;loadAttempt();return;
    }
    activeAudioFailure=null;$("#togglePlay").textContent="▶";
    document.querySelector(".player").classList.remove("is-playing");
    setStatus("Playback failed: "+lastError);
    showToast("Could not play "+title+": "+lastError);
  };
  const loadAttempt=()=>{
    failed=false;audio.pause();audio.removeAttribute("src");
    audio.src="/api/audio?q="+encodeURIComponent(queries[attempt]);audio.load();
    audio.play().catch(error=>fail(error));
  };
  activeAudioFailure=()=>fail();
  setStatus("Loading "+title+"…");loadAttempt();
}
function setStatus(message) { const status=$("#playerStatus");status.textContent=message;status.title=message; }
function moveQueue(step) {
  if (!queue.length) return;
  const nextIndex = currentIndex + step;
  if (nextIndex < 0 || nextIndex >= queue.length) return;
  playTrack(queue[nextIndex],queue,nextIndex);
}
document.addEventListener("click",event => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const action = button.dataset.action;
  if (action === "favorite") {
    const id = String(button.dataset.id);
    if (favorites.has(id)) favorites.delete(id); else favorites.add(id);
    saveFavorites();
    setFilter(activeFilter);
    if (searchTracks.length) renderTracks(searchTracks,"#searchTracks","search");
    showToast(favorites.has(id) ? "Added to your favourites ♥" : "Removed from favourites");
  }
  if (action === "play") {
    const source = button.dataset.source;
    const index = Number(button.dataset.index);
    const list = source === "search" ? searchTracks : visibleTracks;
    if (list[index]) playTrack(list[index],list,index);
  }
});
$("#filters").addEventListener("click",event => {
  const button = event.target.closest("button[data-filter]");
  if (button) setFilter(button.dataset.filter);
});
$("#searchForm").addEventListener("submit",async event => {
  event.preventDefault();
  const query = $("#query").value.trim();
  if (!query) return;
  $("#searchButton").disabled = true;
  $("#searchButton").textContent = "…";
  $("#searchResults").hidden = false;
  $("#searchHeading").textContent = query;
  $("#searchCount").textContent = "SEARCHING";
  $("#searchTracks").innerHTML = '<div class="empty">Finding festive tracks…</div>';
  try {
    const response = await fetch("/api/search?q=" + encodeURIComponent(query),{cache:"no-store"});
    const data = await response.json();
    if (!response.ok || !data.success) throw new Error(data.error || "Search failed");
    searchTracks = Array.isArray(data.results) ? data.results : [];
    $("#searchCount").textContent = searchTracks.length + " RESULTS";
    renderTracks(searchTracks,"#searchTracks","search");
  } catch (error) {
    searchTracks = [];
    $("#searchCount").textContent = "UNAVAILABLE";
    $("#searchTracks").innerHTML = '<div class="empty">' + escapeHTML(error.message) + '</div>';
  } finally {
    $("#searchButton").disabled = false;
    $("#searchButton").textContent = "SEARCH";
  }
});
$("#favoritesNav").addEventListener("click",() => {
  setFilter("favorites");
  location.hash = "top-100";
});
$("#playCollection").addEventListener("click",() => {
  if (allTracks.length) playTrack(allTracks[0],allTracks,0);
  else showToast("Christmas chart is still loading.");
});
$("#togglePlay").addEventListener("click",() => {
  if (!audio.src) { showToast("Choose a song first."); return; }
  if (audio.paused) audio.play().catch(() => setStatus("Tap play again to resume."));
  else audio.pause();
});
$("#previous").addEventListener("click",() => moveQueue(-1));
$("#next").addEventListener("click",() => moveQueue(1));
$("#seek").addEventListener("input",() => {
  if (Number.isFinite(audio.duration) && audio.duration > 0) audio.currentTime = Number($("#seek").value) / 1000 * audio.duration;
});
$("#volume").addEventListener("input",() => { audio.volume = Number($("#volume").value); });
audio.volume = 0.85;
function syncPlayer() {
  $("#currentTime").textContent = formatTime(audio.currentTime);
  $("#duration").textContent = formatTime(audio.duration);
  $("#seek").value = audio.duration ? Math.round(audio.currentTime / audio.duration * 1000) : 0;
  $("#togglePlay").textContent = audio.paused ? "▶" : "Ⅱ";
  $("#togglePlay").setAttribute("aria-label",audio.paused ? "Play" : "Pause");
}
audio.addEventListener("timeupdate",syncPlayer);
audio.addEventListener("durationchange",syncPlayer);
audio.addEventListener("playing",()=>{syncPlayer();activeAudioFailure=null;if(currentTrack)setStatus("Now playing · "+(currentTrack.title||"Christmas song"));});
audio.addEventListener("playing",()=>document.querySelector(".player").classList.add("is-playing"));
audio.addEventListener("pause",()=>document.querySelector(".player").classList.remove("is-playing"));
audio.addEventListener("pause",syncPlayer);
audio.addEventListener("ended",() => moveQueue(1));
audio.addEventListener("waiting",syncPlayer);
audio.addEventListener("error",()=>{syncPlayer();if(activeAudioFailure)activeAudioFailure();});
loadChart();
</script>
</body>
</html>`;

async function callProvider(path,env){if(!env.NAZRIYA_API_KEY)throw Error("NAZRIYA_API_KEY is not configured");const r=await fetch(API+path,{headers:{"x-api-key":env.NAZRIYA_API_KEY,"accept":"application/json"}});const d=await r.json().catch(()=>({}));if(!r.ok||d.success===false){const e=Error(d.error||"Nazriya HTTP "+r.status);e.status=r.status;throw e;}return d;}
function findTrackList(root){const priority=["results","trending","tracks","songs","items","data","result","videos","music","list"];const seen=new Set();function walk(v,depth){if(!v||depth>5||typeof v!=="object"||seen.has(v))return null;seen.add(v);if(Array.isArray(v)){if(v.length&&v.some(x=>x&&typeof x==="object"&&(x.title||x.name||x.track||x.song||x.videoTitle)))return v;for(const x of v){const got=walk(x,depth+1);if(got)return got;}return null;}for(const k of priority){if(k in v){const got=walk(v[k],depth+1);if(got)return got;}}for(const [k,x] of Object.entries(v)){if(!priority.includes(k)){const got=walk(x,depth+1);if(got)return got;}}return null;}return walk(root,0);}
async function seedChristmas(env){
  const now=new Date().toISOString();
  const batch=[env.DB.prepare("DELETE FROM trending_tracks")];
  for(const track of CHRISTMAS_TRACKS){
    batch.push(env.DB.prepare("INSERT INTO trending_tracks(track_id,title,artist,duration,thumbnail,source_url,position,updated_at) VALUES(?,?,?,?,?,?,?,?)").bind(track.id,track.title,track.artist,track.duration,track.thumbnail,track.source_url,track.position,now));
  }
  batch.push(env.DB.prepare("UPDATE refresh_state SET refreshed_at=?,track_count=?,last_error=? WHERE id=1").bind(now,CHRISTMAS_TRACKS.length,CHRISTMAS_VERSION));
  await env.DB.batch(batch);
  return {count:CHRISTMAS_TRACKS.length,refreshed_at:now,source:"Christmas Top 100"};
}
export default {async fetch(req,env){if(req.method==="OPTIONS")return new Response(null,{headers:C});const u=new URL(req.url);try{if(u.pathname==="/"||u.pathname==="/index.html")return new Response(HOME,{headers:{"content-type":"text/html; charset=utf-8","cache-control":"no-store, no-cache, must-revalidate","x-content-type-options":"nosniff","x-frame-options":"DENY","referrer-policy":"strict-origin-when-cross-origin","permissions-policy":"camera=(), microphone=(), geolocation=()"}});if(u.pathname==="/api/health")return j({ok:true,service:"VELORA",database:!!env.DB});if(u.pathname==="/api/resolve"){
  const q=(u.searchParams.get("q")||"").trim();
  if(!q)return j({success:false,error:"Missing q"},400);
  const cached=audioResolveCache.get(q);
  if(cached&&cached.expires>Date.now())return j({success:true,audio:cached.url,cached:true});
  const d=await callProvider("/api/audio?q="+encodeURIComponent(q),env);
  const media=d.audio||d.audio_url||d.stream||d.stream_url||d.url||d.data?.audio||d.data?.audio_url||d.result?.audio||d.result?.audio_url;
  const mediaUrl=typeof media==="string"?media:(media&&typeof media==="object"?(media.url||media.href||media.link):null);
  if(!mediaUrl)return j({success:false,error:"Nazriya returned no playable URL"},502);
  let target;try{target=new URL(mediaUrl,API);}catch(e){return j({success:false,error:"Invalid media URL"},502);}
  if(target.protocol!=="https:")return j({success:false,error:"Unsupported media URL"},502);
  audioResolveCache.set(q,{url:target.href,expires:Date.now()+6*60*1000});
  return j({success:true,audio:target.href,cached:false});
}if(u.pathname==="/api/search/saved"){const n=Math.min(200,Math.max(1,Number(u.searchParams.get("limit")||100)));const q=(u.searchParams.get("q")||"").trim();const r=q?await env.DB.prepare("SELECT query,track_id AS id,title,artist,duration,thumbnail,source_url AS url,searched_at FROM search_results WHERE query=? ORDER BY searched_at DESC LIMIT ?").bind(q,n).all():await env.DB.prepare("SELECT query,track_id AS id,title,artist,duration,thumbnail,source_url AS url,searched_at FROM search_results ORDER BY searched_at DESC LIMIT ?").bind(n).all();return j({success:true,results:r.results||[]});}if(u.pathname==="/api/trending"){  const n=Math.min(100,Math.max(1,Number(u.searchParams.get("limit")||100)));  let meta=await env.DB.prepare("SELECT refreshed_at,track_count,last_error FROM refresh_state WHERE id=1").first();  if(meta?.last_error!==CHRISTMAS_VERSION||Number(meta?.track_count)!==CHRISTMAS_TRACKS.length){    await seedChristmas(env);    meta=await env.DB.prepare("SELECT refreshed_at,track_count,last_error FROM refresh_state WHERE id=1").first();  }  const r=await env.DB.prepare("SELECT track_id AS id,title,artist,duration,thumbnail,position,updated_at FROM trending_tracks ORDER BY position LIMIT ?").bind(n).all();  const results=r.results||[];  return j({success:true,results,meta:{...meta,source:"christmas-2026",track_count:results.length}});}if(u.pathname==="/api/admin/refresh"&&req.method==="POST"){if(!env.REFRESH_SECRET||req.headers.get("x-refresh-token")!==env.REFRESH_SECRET)return j({success:false,error:"Unauthorized"},401);return j({success:true,...await seedChristmas(env)});}if(u.pathname==="/api/audio"){const q=(u.searchParams.get("q")||"").trim();if(!q)return j({success:false,error:"Missing q"},400);const upstream=await fetch(API+"/api/audio?q="+encodeURIComponent(q),{headers:{"x-api-key":env.NAZRIYA_API_KEY||"","accept":"application/json,audio/*,application/octet-stream"}});const ct=(upstream.headers.get("content-type")||"").toLowerCase();const streamAudioResponse=res=>{const h={...C,"content-type":res.headers.get("content-type")||"audio/mpeg","cache-control":"no-store"};for(const k of ["content-length","content-range","accept-ranges"]) {const v=res.headers.get(k);if(v)h[k]=v;}return new Response(res.body,{status:res.status,headers:h});};if(!upstream.ok){const body=await upstream.text().catch(()=>"");return j({success:false,error:"Nazriya audio request failed",upstream_status:upstream.status,upstream_content_type:ct,upstream_preview:body.slice(0,300)},502);}if(ct.startsWith("audio/")||ct.includes("octet-stream"))return streamAudioResponse(upstream);const rawBody=await upstream.text();let d;try{d=JSON.parse(rawBody);}catch(e){return j({success:false,error:"Nazriya returned an unsupported audio response",upstream_status:upstream.status,upstream_content_type:ct,upstream_preview:rawBody.slice(0,300)},502);}if(d.success===false)return j({success:false,error:d.error||"Nazriya audio request failed"},502);const media=d.audio||d.audio_url||d.stream||d.stream_url||d.url||d.data?.audio||d.data?.audio_url||d.result?.audio||d.result?.audio_url;const mediaUrl=typeof media==="string"?media:(media&&typeof media==="object"?(media.url||media.href||media.link):null);if(!mediaUrl)return j({success:false,error:"Nazriya JSON did not contain an audio URL",response_keys:Object.keys(d||{}),upstream_content_type:ct},502);let target;try{target=new URL(mediaUrl,API);}catch(e){return j({success:false,error:"Nazriya returned an invalid audio URL"},502);}if(!["https:","http:"].includes(target.protocol))return j({success:false,error:"Nazriya returned an unsupported audio URL"},502);const mediaHeaders={};const range=req.headers.get("range");if(range)mediaHeaders.Range=range;const mediaResponse=await fetch(target.href,{headers:mediaHeaders,redirect:"follow"});if(!mediaResponse.ok){const preview=await mediaResponse.text().catch(()=>"");return j({success:false,error:"Audio media host returned HTTP "+mediaResponse.status,media_status:mediaResponse.status,media_preview:preview.slice(0,200)},502);}return streamAudioResponse(mediaResponse);}if(["/api/search","/api/video"].includes(u.pathname)){const q=(u.searchParams.get("q")||"").trim();if(!q)return j({success:false,error:"Missing q"},400);const d=await callProvider(u.pathname+"?q="+encodeURIComponent(q),env);if(u.pathname==="/api/search"){const list=findTrackList(d)||[];if(!list.length)return j({success:false,error:"Search provider returned no recognizable track list. Response keys: "+Object.keys(d||{}).join(",")},502);const searchedAt=new Date().toISOString();const rows=list.slice(0,50).map((t,i)=>{const title=String(t.title||t.name||t.track||t.song||t.videoTitle||"Unknown title").slice(0,500);const id=String(t.id||t.videoId||t.video_id||t.url||title+"-"+i).slice(0,500);const artist=String(Array.isArray(t.artists)?t.artists.join(", "):(t.artist||t.author||t.uploader||t.channel||t.creator||"")).slice(0,500);const duration=String(t.duration||t.length||"").slice(0,100);const thumbnail=String(t.thumbnail||t.image||t.cover||t.artwork||(Array.isArray(t.thumbnails)?(t.thumbnails[t.thumbnails.length-1]?.url||t.thumbnails[t.thumbnails.length-1]||""):"")).slice(0,2000);const sourceUrl=String(t.url||t.link||t.videoUrl||t.watchUrl||"").slice(0,2000);return{t,id,title,artist,duration,thumbnail,sourceUrl};});if(rows.length){await env.DB.batch(rows.map(x=>env.DB.prepare("INSERT INTO search_results(query,track_id,title,artist,duration,thumbnail,source_url,searched_at) VALUES(?,?,?,?,?,?,?,?) ON CONFLICT(query,track_id) DO UPDATE SET title=excluded.title,artist=excluded.artist,duration=excluded.duration,thumbnail=excluded.thumbnail,source_url=excluded.source_url,searched_at=excluded.searched_at").bind(q,x.id,x.title,x.artist,x.duration,x.thumbnail,x.sourceUrl,searchedAt)));}return j({success:true,results:rows.map(x=>({...x.t,title:x.title,id:x.id,artist:x.artist,duration:x.duration,thumbnail:x.thumbnail,url:x.sourceUrl})),saved_count:rows.length});}const media=d.audio||d.audio_url||d.stream||d.stream_url||d.url||d.data?.audio||d.data?.audio_url;const mediaUrl=typeof media==="string"?media:(media&&typeof media==="object"?(media.url||media.href||media.link):null);if(!mediaUrl)return j({success:false,error:"Audio provider returned no playable URL",response_keys:Object.keys(d||{})},502);return j({success:true,title:d.title||d.data?.title||q,audio:mediaUrl});}return j({success:false,error:"Not found"},404);}catch(e){return j({success:false,error:e.message||"Upstream error"},[401,403,429].includes(e.status)?e.status:502);}},async scheduled(_e,env,ctx){ctx.waitUntil(seedChristmas(env).catch(e=>env.DB.prepare("UPDATE refresh_state SET last_error=? WHERE id=1").bind(String(e.message).slice(0,500)).run()));}};