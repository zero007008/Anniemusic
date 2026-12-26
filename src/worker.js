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
:root{color-scheme:dark;--bg:#071711;--panel:#0e241c;--panel2:#142c22;--green:#1e7650;--mint:#a6d7b4;--red:#a82f3d;--red2:#6f1e2c;--gold:#e9c77e;--cream:#fff4df;--muted:#a5b6a8;--line:#ffffff17;--shadow:0 24px 70px #0008}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;min-height:100vh;background:radial-gradient(ellipse at 75% -5%,#24543b77,transparent 36%),radial-gradient(ellipse at 0 45%,#5b182633,transparent 34%),var(--bg);color:var(--cream);font:15px/1.5 Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;padding-bottom:132px;overflow-x:hidden}
button,input{font:inherit}button{cursor:pointer;color:inherit}
a{color:inherit;text-decoration:none}
.snow-layer{pointer-events:none;position:fixed;inset:0;z-index:40;overflow:hidden}
.snowflake{position:absolute;top:-25px;color:#fff9;text-shadow:0 0 12px #fff9;animation:snowfall linear infinite;will-change:transform}
@keyframes snowfall{to{transform:translate3d(35px,110vh,0) rotate(360deg)}}
@keyframes shimmer{0%,100%{opacity:.55;transform:scale(.98)}50%{opacity:1;transform:scale(1.04)}}
@keyframes glow{0%,100%{box-shadow:0 0 16px #e9c77e22}50%{box-shadow:0 0 36px #e9c77e55}}
@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-9px)}}
.lights{height:13px;position:absolute;top:0;left:0;right:0;z-index:3;opacity:.9;background:radial-gradient(circle at 4% 50%,#f4d47c 0 4px,transparent 5px),radial-gradient(circle at 13% 50%,#d94a55 0 4px,transparent 5px),radial-gradient(circle at 22% 50%,#8ac79a 0 4px,transparent 5px),radial-gradient(circle at 31% 50%,#f4d47c 0 4px,transparent 5px),radial-gradient(circle at 40% 50%,#d94a55 0 4px,transparent 5px),radial-gradient(circle at 49% 50%,#8ac79a 0 4px,transparent 5px),radial-gradient(circle at 58% 50%,#f4d47c 0 4px,transparent 5px),radial-gradient(circle at 67% 50%,#d94a55 0 4px,transparent 5px),radial-gradient(circle at 76% 50%,#8ac79a 0 4px,transparent 5px),radial-gradient(circle at 85% 50%,#f4d47c 0 4px,transparent 5px),radial-gradient(circle at 94% 50%,#d94a55 0 4px,transparent 5px)}
.wrap{max-width:1240px;margin:auto;padding:0 30px}
header{position:sticky;top:0;z-index:20;background:#071711df;backdrop-filter:blur(22px);border-bottom:1px solid var(--line)}
.nav{height:76px;display:flex;align-items:center;justify-content:space-between;gap:20px}
.brand{display:flex;align-items:center;gap:12px;min-width:0}
.brand-mark{width:43px;height:43px;display:grid;place-items:center;border-radius:14px;background:linear-gradient(145deg,#e7c77e,#a82f3d);color:#29180f;font-size:23px;box-shadow:0 7px 25px #d6a34b33}
.brand-name{font-size:20px;font-weight:900;letter-spacing:2.7px;line-height:1}
.brand-name span{color:var(--gold)}
.brand-sub{font-size:9px;letter-spacing:2px;color:var(--muted);margin-top:6px}
.nav-links{display:flex;align-items:center;gap:26px;color:#c0cdbf;font-size:13px}
.nav-links a:hover,.nav-links button:hover{color:var(--gold)}
.nav-links button{background:none;border:0;padding:0}
.season-pill{border:1px solid #d9bb7155;background:#d9bb7114;color:var(--gold);border-radius:99px;padding:8px 13px;font-size:11px;letter-spacing:1px;white-space:nowrap}
main{padding-top:28px}
.hero{position:relative;isolation:isolate;overflow:hidden;min-height:420px;border:1px solid #e8c77e35;border-radius:30px;background:linear-gradient(105deg,#102c20f5 0%,#122a20ed 48%,#441b29e8 100%);box-shadow:var(--shadow);display:grid;grid-template-columns:1.2fr .8fr;align-items:center;padding:48px 54px}
.hero:before{content:"";position:absolute;inset:0;z-index:-1;background:radial-gradient(circle at 80% 42%,#e5bf7333,transparent 30%),radial-gradient(circle at 98% 0,#b73a4a55,transparent 30%),linear-gradient(130deg,transparent 50%,#0002)}
.hero-copy{position:relative;z-index:2;max-width:650px}
.eyebrow{display:inline-flex;align-items:center;gap:9px;color:var(--gold);font-size:10px;letter-spacing:3px;font-weight:800}
.eyebrow:before{content:"";width:24px;height:1px;background:var(--gold)}
.hero h1{font-family:Georgia,"Times New Roman",serif;font-size:clamp(48px,7vw,82px);line-height:.98;letter-spacing:-2.8px;font-weight:500;margin:19px 0 17px}
.hero h1 em{font-style:italic;color:var(--gold)}
.hero p{color:#c0cbbf;max-width:450px;font-size:14px;line-height:1.8}
.hero-actions{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-top:27px}
.btn-gold,.btn-glass{border-radius:13px;padding:13px 20px;font-weight:800;font-size:12px;letter-spacing:.4px;transition:transform .2s,box-shadow .2s}
.btn-gold{border:0;background:linear-gradient(130deg,#f2d995,#d7a64e);color:#281b0c;box-shadow:0 9px 26px #d8a84d35}
.btn-glass{border:1px solid #ffffff35;background:#ffffff0c;color:var(--cream)}
.btn-gold:hover,.btn-glass:hover{transform:translateY(-3px);box-shadow:0 12px 28px #0004}
.hero-note{margin-top:18px;color:#aab9a8;font-size:10px;letter-spacing:1px}
.hero-art{position:relative;min-height:315px;display:grid;place-items:center}
.album-glow{position:absolute;width:270px;height:270px;border-radius:50%;background:#c83f4930;filter:blur(42px);animation:shimmer 5s ease-in-out infinite}
.album-card{position:relative;width:220px;height:275px;border:1px solid #f2d99577;border-radius:20px;transform:rotate(5deg);background:linear-gradient(155deg,#23543b,#0d211a 55%,#641e2d);box-shadow:0 25px 65px #0008,0 0 35px #e9c77e22;display:flex;flex-direction:column;align-items:center;justify-content:center;overflow:hidden;animation:float 6s ease-in-out infinite}
.album-card:before,.album-card:after{content:"";position:absolute;border:1px solid #e9c77e55;border-radius:50%;width:170px;height:170px}
.album-card:before{top:-75px;right:-60px}.album-card:after{bottom:-100px;left:-70px;width:230px;height:230px}
.album-star{font-size:52px;color:var(--gold);text-shadow:0 0 24px #f4d58c77}
.album-title{font-family:Georgia,serif;font-size:22px;text-align:center;line-height:1.1;margin-top:10px}
.album-caption{font-size:8px;letter-spacing:3px;color:#e8d5a3;margin-top:12px}
.ornament{position:absolute;border-radius:50%;border:2px solid #f3d58b;background:radial-gradient(circle at 30% 25%,#fff8,#c13c4c 24%,#701d2b 70%);box-shadow:0 10px 25px #0006}
.ornament.one{width:53px;height:53px;top:26px;right:8%}.ornament.two{width:32px;height:32px;bottom:23px;left:8%;background:radial-gradient(circle at 30% 25%,#fff8,#e5c77a 24%,#94702c 70%)}
.spark{position:absolute;color:var(--gold);font-size:20px;animation:shimmer 3s infinite}
.spark.a{top:12%;left:13%}.spark.b{right:4%;bottom:17%;animation-delay:1s}.spark.c{left:2%;bottom:33%;font-size:13px}
.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:19px 0 38px}
.stat{border:1px solid var(--line);background:linear-gradient(140deg,#ffffff09,#ffffff03);border-radius:17px;padding:16px 19px;display:flex;align-items:center;gap:12px}
.stat-icon{width:36px;height:36px;border-radius:11px;display:grid;place-items:center;background:#e9c77e18;color:var(--gold);font-size:17px}
.stat strong{display:block;font-size:16px}.stat small{display:block;color:var(--muted);font-size:10px;margin-top:2px}
.section{margin:38px 0}
.section-head{display:flex;align-items:end;justify-content:space-between;gap:15px;margin-bottom:18px}
.kicker{font-size:9px;letter-spacing:2.5px;color:var(--gold);font-weight:800}
.section-head h2{font-family:Georgia,serif;font-weight:500;font-size:32px;line-height:1.1;margin:6px 0 0}
.section-head p{font-size:12px;color:var(--muted);margin:7px 0 0}
.count{border:1px solid #e9c77e44;border-radius:99px;padding:7px 12px;color:var(--gold);font-size:10px;white-space:nowrap}
.search-panel{display:flex;gap:10px;align-items:center;padding:9px;border:1px solid var(--line);border-radius:16px;background:#ffffff08;max-width:560px;width:100%}
.search-panel input{min-width:0;flex:1;background:transparent;border:0;outline:0;color:var(--cream);padding:9px 11px;font-size:13px}
.search-panel input::placeholder{color:#829486}
.search-panel button{border:0;border-radius:11px;background:var(--gold);color:#2b1c0d;padding:10px 16px;font-size:11px;font-weight:900}
.filters{display:flex;gap:8px;flex-wrap:wrap;margin:16px 0 18px}
.filter{border:1px solid var(--line);background:#ffffff08;color:#aebdae;border-radius:99px;padding:8px 13px;font-size:10px;transition:all .2s}
.filter.active,.filter:hover{border-color:#d8bb7180;background:#d8bb711a;color:var(--gold)}
.track-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.track{position:relative;display:flex;align-items:center;gap:12px;min-width:0;padding:10px 12px;border:1px solid transparent;border-radius:15px;background:linear-gradient(100deg,#ffffff08,#ffffff03);transition:background .2s,border-color .2s,transform .2s}
.track:hover{background:linear-gradient(100deg,#1b4933aa,#ffffff08);border-color:#d9bb713b;transform:translateY(-2px)}
.rank{width:22px;text-align:center;color:#829587;font-size:11px;font-variant-numeric:tabular-nums}
.cover{width:49px;height:49px;flex:0 0 49px;border-radius:11px;display:grid;place-items:center;font-size:20px;color:#fff8;box-shadow:inset 0 0 22px #0003}
.cover.red{background:linear-gradient(145deg,#c14c52,#5e1b2b)}
.cover.green{background:linear-gradient(145deg,#47845c,#143b2b)}
.cover.gold{background:linear-gradient(145deg,#c5a05b,#65471f)}
.cover.ice{background:linear-gradient(145deg,#709d9d,#27444a)}
.track-info{flex:1;min-width:0}
.track-info strong,.track-info small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.track-info strong{font-size:12px;font-weight:750;color:#fff7e9}
.track-info small{font-size:10px;color:#9eae9f;margin-top:4px}
.track-actions{display:flex;align-items:center;gap:5px}
.icon-btn{width:32px;height:32px;border:1px solid transparent;border-radius:50%;background:transparent;color:#a8b7a8;font-size:14px;transition:all .2s}
.icon-btn:hover{color:var(--gold);background:#e9c77e18;border-color:#e9c77e33}
.icon-btn.fav{color:#f28b92}
.play-btn{background:#e9c77e;color:#24190c;font-size:12px;font-weight:900}
.play-btn:hover{background:#ffdfa0;color:#24190c}
.empty{grid-column:1/-1;text-align:center;padding:35px 16px;border:1px dashed var(--line);border-radius:16px;color:var(--muted);font-size:12px}
.search-results{margin-top:18px}
.search-results .track-grid{margin-top:12px}
.featured-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:13px}
.feature-card{position:relative;overflow:hidden;min-height:150px;padding:19px;border:1px solid var(--line);border-radius:19px;background:linear-gradient(135deg,#1a4a32,#10271e 70%);transition:transform .25s,border-color .25s}
.feature-card:nth-child(2){background:linear-gradient(135deg,#672633,#2c1721 75%)}
.feature-card:nth-child(3){background:linear-gradient(135deg,#6d552c,#2e2818 75%)}
.feature-card:hover{transform:translateY(-4px);border-color:#e9c77e66}
.feature-card .big{font-size:29px}.feature-card h3{font-family:Georgia,serif;font-size:21px;font-weight:500;margin:12px 0 4px}.feature-card p{font-size:10px;color:#d1d6c8;margin:0}.feature-card:after{content:"✦";position:absolute;right:15px;bottom:-25px;font-size:100px;color:#ffffff0b}
.footer{margin:54px 0 20px;padding:24px 0;border-top:1px solid var(--line);display:flex;justify-content:space-between;gap:12px;color:#839486;font-size:10px}
.footer b{color:var(--gold);letter-spacing:2px}
.player{position:fixed;z-index:30;left:0;right:0;bottom:0;padding:12px 24px calc(12px + env(safe-area-inset-bottom));background:#0a1b14ed;backdrop-filter:blur(24px);border-top:1px solid #e9c77e3b;box-shadow:0 -15px 50px #0008}
.player-inner{max-width:1240px;margin:auto;display:grid;grid-template-columns:minmax(150px,1fr) minmax(200px,1.4fr) minmax(100px,1fr);align-items:center;gap:20px}
.now{display:flex;align-items:center;gap:11px;min-width:0}
.now-cover{width:46px;height:46px;border-radius:11px;display:grid;place-items:center;background:linear-gradient(140deg,#b33b49,#1e6542);font-size:20px;flex:0 0 46px}
.now-info{min-width:0}.now-info strong,.now-info small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.now-info strong{font-size:11px}.now-info small{font-size:9px;color:var(--muted);margin-top:3px}
.player-center{min-width:0}.controls{display:flex;justify-content:center;align-items:center;gap:15px}
.controls button{width:30px;height:30px;border:0;border-radius:50%;background:transparent;color:#d7e0d2;font-size:14px}
.controls .main-play{width:38px;height:38px;background:var(--gold);color:#25190c;font-weight:900;font-size:15px;box-shadow:0 0 22px #e9c77e35}
.timeline{display:flex;align-items:center;gap:8px;margin-top:6px}
.timeline span{font-size:9px;color:#9bac9c;min-width:27px;font-variant-numeric:tabular-nums}
.timeline input,.volume input{appearance:none;height:4px;border-radius:8px;background:linear-gradient(90deg,#e9c77e,#6eac7d);outline:0;min-width:0}
.timeline input{flex:1}
.timeline input::-webkit-slider-thumb,.volume input::-webkit-slider-thumb{appearance:none;width:10px;height:10px;border-radius:50%;background:#fff0c4;border:1px solid #d2aa57}
.volume{display:flex;align-items:center;justify-content:flex-end;gap:8px;color:var(--gold);font-size:12px}
.volume input{width:85px}
#audio{display:none}
.status-line{font-size:9px;color:#a7b8a5;text-align:center;margin-top:2px;min-height:13px}
.toast{position:fixed;z-index:60;left:50%;bottom:118px;transform:translateX(-50%);border:1px solid #e9c77e55;border-radius:12px;background:#13291f;padding:11px 15px;color:var(--cream);font-size:11px;box-shadow:var(--shadow);opacity:0;pointer-events:none;transition:opacity .2s}
.toast.show{opacity:1}
@media(max-width:850px){.hero{padding:38px 34px;min-height:380px}.hero-art{transform:scale(.86)}.nav-links{gap:15px}.wrap{padding:0 22px}}
@media(max-width:650px){body{padding-bottom:150px}.wrap{padding:0 15px}.nav{height:66px}.brand-mark{width:38px;height:38px}.brand-name{font-size:17px}.brand-sub{font-size:8px}.nav-links{display:none}.season-pill{font-size:9px;padding:7px 10px}.hero{grid-template-columns:1fr;min-height:0;padding:30px 23px 18px;border-radius:23px}.hero h1{font-size:55px}.hero p{font-size:12px}.hero-art{min-height:190px;transform:none;margin-top:2px}.album-card{width:138px;height:170px;border-radius:15px}.album-card:before,.album-card:after{width:120px;height:120px}.album-star{font-size:35px}.album-title{font-size:17px}.album-caption{font-size:6px}.ornament.one{width:37px;height:37px;top:6px;right:14%}.ornament.two{width:24px;height:24px;bottom:10px;left:14%}.stats{gap:7px;margin:13px 0 30px}.stat{padding:11px 9px;gap:7px}.stat-icon{width:29px;height:29px;font-size:13px}.stat strong{font-size:13px}.stat small{font-size:8px}.section{margin:30px 0}.section-head h2{font-size:27px}.section-head p{font-size:10px}.search-panel{max-width:none}.track-grid{grid-template-columns:1fr;gap:6px}.track{padding:9px}.cover{width:45px;height:45px;flex-basis:45px}.featured-grid{grid-template-columns:1fr}.feature-card{min-height:120px}.footer{font-size:9px}.player{padding:10px 12px calc(10px + env(safe-area-inset-bottom))}.player-inner{grid-template-columns:minmax(0,1fr) auto;gap:6px 10px}.now{grid-column:1;grid-row:1}.player-center{grid-column:1/-1;grid-row:2}.volume{display:none}.controls{gap:17px}.timeline{margin-top:2px}.toast{bottom:138px}}
@media(prefers-reduced-motion:reduce){*,*:before,*:after{scroll-behavior:auto!important;animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}}

/* VELORA editorial light refresh — colorful, layered, motion-led */
:root{color-scheme:light;--bg:#fbf7f4;--panel:#fff;--panel2:#f5efff;--green:#28765f;--mint:#3e9677;--red:#d45172;--red2:#9d3c64;--gold:#b77c32;--cream:#302b39;--muted:#81798a;--line:#30233b16;--shadow:0 24px 70px #46304c18}
html{scroll-behavior:smooth;scroll-padding-top:92px}
body{background:radial-gradient(ellipse at 7% 8%,#ffd9e7a6,transparent 28%),radial-gradient(ellipse at 91% 16%,#ddd3ffad,transparent 29%),radial-gradient(ellipse at 70% 76%,#d9f0e5a0,transparent 31%),var(--bg);color:var(--cream)}
header{background:#fffaf5d9;border-bottom:1px solid #5b3a5b18;box-shadow:0 8px 32px #44304a08}
.brand-name{color:#30283b}.brand-name span{color:#d45172}.brand-sub{color:#8b8290}
.nav-links{color:#655d6c}.nav-links a:hover,.nav-links button:hover{color:#c64d73}
.season-pill{border-color:#d4517240;background:linear-gradient(110deg,#ffe5ec,#f0e8ff);color:#a83f68}
.lights{opacity:.72;filter:drop-shadow(0 2px 6px #df9b7c55)}
.snowflake{color:#c9b5e8;text-shadow:0 0 12px #c9b5e877}
.hero{border:1px solid #ffffffc9;background:linear-gradient(112deg,#fffdf9 0%,#fff0f5 47%,#eeeaff 100%);box-shadow:0 28px 80px #6a456c1b}
.hero:before{background:radial-gradient(circle at 78% 43%,#f7b8d966,transparent 29%),radial-gradient(circle at 98% 0,#bba9ff66,transparent 31%),linear-gradient(130deg,transparent 50%,#ffffff50)}
.hero:after{content:"";position:absolute;z-index:-1;width:330px;height:330px;right:13%;top:-210px;border-radius:50%;background:linear-gradient(135deg,#ffb6d1aa,#b9aaff88);filter:blur(20px);pointer-events:none}
.hero h1{color:#332b3d}.hero h1 em{color:#c84e78;text-shadow:0 8px 30px #e5a1c344}
.hero p{color:#746b7b}.hero-note{color:#887d8c}
.eyebrow,.kicker{color:#bd5276}.eyebrow:before{background:#bd5276}
.btn-gold{background:linear-gradient(115deg,#e85e8c,#bd6de0 58%,#8d82eb);color:#fff;box-shadow:0 12px 28px #cf6caa3b}
.btn-gold:hover{box-shadow:0 16px 34px #c35d9a55}
.btn-glass{border:1px solid #d8c9e7;background:#ffffffbd;color:#51445f;box-shadow:0 8px 22px #60436c0c}
.btn-glass:hover{background:#fff;color:#a44878}
.album-glow{background:linear-gradient(135deg,#f5a6c9a8,#a89af5a8);filter:blur(48px)}
.album-card{border:1px solid #ffffffa6;background:linear-gradient(150deg,#f06e9a 0%,#a35bd2 48%,#4858a7 100%);box-shadow:0 28px 70px #72518b55,0 0 0 10px #ffffff55;transition:filter .4s,box-shadow .4s}
.album-card:before,.album-card:after{border-color:#ffffff55}
.album-star{color:#fff4d5;text-shadow:0 0 24px #fff8}.album-title{color:#fff}.album-caption{color:#ffe3ed}
.ornament{border-color:#fff;background:radial-gradient(circle at 30% 25%,#fff,#ff8caf 24%,#b84270 70%);box-shadow:0 14px 30px #8d467344}
.ornament.two{background:radial-gradient(circle at 30% 25%,#fff,#f8d68c 24%,#c17b3a 70%)}
.spark{color:#cf8d47}
.stats{gap:14px}.stat{border:1px solid #fff;background:#ffffffc9;box-shadow:0 12px 32px #49334e0b;backdrop-filter:blur(12px)}
.stat-icon{background:linear-gradient(135deg,#ffe1ec,#e9e2ff);color:#bb5481}
.stat strong{color:#342d3d}.stat small{color:#898091}
.section-head h2{color:#342d3d}.section-head p{color:#857c8c}
.count{border-color:#d4517240;background:#fff4f7;color:#b44d72}
.search-panel{border:1px solid #e9dfeb;background:#ffffffd9;box-shadow:0 10px 28px #45334c0a}
.search-panel input{color:#332c3b}.search-panel input::placeholder{color:#a49aa9}
.search-panel button{background:linear-gradient(120deg,#e85e8c,#b66ce0);color:#fff;box-shadow:0 6px 15px #d36b9c33}
.filter{border-color:#e9e0ed;background:#ffffffb8;color:#756b7e}
.filter.active,.filter:hover{border-color:#d98bad;background:linear-gradient(110deg,#ffe7ef,#f0eaff);color:#b44772}
.track{border-color:#eee7f0;background:linear-gradient(115deg,#ffffffed,#fffafc);box-shadow:0 7px 20px #46304c08}
.track:hover{background:linear-gradient(110deg,#fff0f5,#f3efff);border-color:#e7b2c9;transform:translateY(-3px);box-shadow:0 15px 30px #64436d13}
.rank{color:#9b91a0}.track-info strong{color:#342d3d}.track-info small{color:#8b8292}
.icon-btn{color:#8a8192}.icon-btn:hover{color:#bd4f7b;background:#fff0f5;border-color:#edc3d5}.icon-btn.fav{color:#df557f}
.play-btn{background:linear-gradient(135deg,#ec6d98,#b36fe1);color:#fff;box-shadow:0 5px 14px #c76b9d33}
.play-btn:hover{background:linear-gradient(135deg,#f27ba4,#a77aee);color:#fff}
.empty{border-color:#e8dce9;color:#857b8d;background:#ffffffa8}
.feature-card,.feature-card:nth-child(2),.feature-card:nth-child(3){border-color:#ffffff;background:linear-gradient(135deg,#e4f4ec,#d3eae3 62%,#e9f5ef);box-shadow:0 15px 35px #45334c0b}
.feature-card:nth-child(2){background:linear-gradient(135deg,#ffe5ed,#f8d7e5 62%,#f0e2fb)}
.feature-card:nth-child(3){background:linear-gradient(135deg,#fff0d9,#f8e2bd 62%,#f3e6ff)}
.feature-card:hover{border-color:#e8b2cc;box-shadow:0 20px 42px #59406417}
.feature-card h3{color:#382e41}.feature-card p{color:#786d80}.feature-card:after{color:#ffffff80}
.footer{border-color:#e8dfe9;color:#918797}.footer b{color:#c45179}
.player{background:#fffaf5ed;border-top:1px solid #eadce9;box-shadow:0 -12px 45px #44304a16;backdrop-filter:blur(28px)}
.now-cover{position:relative;overflow:hidden;background:linear-gradient(145deg,#ed7099,#ad70df 58%,#6275d4);box-shadow:0 8px 20px #9a5aa633}
.now-info strong{color:#342d3d}.now-info small{color:#8d8293}
.controls button{color:#716779}.controls button:hover{background:#f5eaf4;color:#b34e79}
.controls .main-play{background:linear-gradient(135deg,#e85e8c,#b66ce0);color:#fff;box-shadow:0 0 22px #d36b9c44}
.timeline span{color:#8d8292}
.timeline input,.volume input{background:linear-gradient(90deg,#e65f91,#b76ee0,#7c8ce9)}
.timeline input::-webkit-slider-thumb,.volume input::-webkit-slider-thumb{background:#fff;border:2px solid #c45d93;box-shadow:0 2px 8px #79518a33}
.volume{color:#bb5481}.status-line{color:#8a8090}
.toast{border-color:#edc4d7;background:linear-gradient(120deg,#fff9fc,#f3edff);color:#44354e;box-shadow:0 18px 45px #55365b22}
.mini-wave{position:absolute;inset:auto 0 7px;display:flex;justify-content:center;align-items:center;gap:2px;height:12px;opacity:0;transition:opacity .2s}
.mini-wave i{display:block;width:2px;height:4px;border-radius:3px;background:#fff}
.player.is-playing .mini-wave{opacity:1}
.player.is-playing .mini-wave i{animation:velora-wave .7s ease-in-out infinite alternate}
.player.is-playing .mini-wave i:nth-child(2){animation-delay:.16s}
.player.is-playing .mini-wave i:nth-child(3){animation-delay:.32s}
.player.is-playing .mini-wave i:nth-child(4){animation-delay:.08s}
@keyframes velora-wave{from{height:3px}to{height:12px}}
.reveal{opacity:0;transform:translateY(18px);transition:opacity .7s cubic-bezier(.2,.7,.2,1),transform .7s cubic-bezier(.2,.7,.2,1);transition-delay:var(--reveal-delay,0ms)}
.reveal.is-visible{opacity:1;transform:translateY(0)}
@media(max-width:650px){.hero{background:linear-gradient(145deg,#fffdf9,#fff0f5 58%,#f0ebff)}.feature-card,.feature-card:nth-child(2),.feature-card:nth-child(3){min-height:122px}.player{background:#fffaf5f5}}
@media(prefers-reduced-motion:reduce){.reveal{opacity:1!important;transform:none!important;transition:none!important}.mini-wave i{animation:none!important}}


/* VELORA editorial art direction */
:root{color-scheme:light;--bg:#faf8f5;--cream:#302a35;--muted:#817986;--line:#e9e2e9;--gold:#b77c83;--shadow:0 18px 55px #3b2a3d12}
body{background:#faf8f5;color:#302a35}.lights,.snow-layer{display:none!important}
header{background:#faf8f5ed;border-bottom:1px solid #e9e2e9;box-shadow:none}
.brand-mark{background:#302a35;color:#fff}.brand-name{color:#302a35}.brand-name span{color:#d65d87}
.nav-links{color:#655e69}.season-pill{background:#fff1f5;color:#a74c70;border-color:#e6c8d5}
.hero{background:linear-gradient(112deg,#fff 0%,#fff5f6 55%,#f0ecf8 100%);border:1px solid #eee3e9;box-shadow:0 18px 55px #3b2a3d12}
.hero h1{color:#302a35}.hero h1 em{color:#c65d84}.hero p{color:#766e7a}.eyebrow,.kicker{color:#b45479}
.btn-gold{background:#302a35;color:#fff;box-shadow:0 8px 20px #302a3520}.btn-gold:hover{background:#c3547e}
.btn-glass{background:#ffffffb8;border:1px solid #ded4df;color:#554b5a}
.record-sleeve{position:relative;width:300px;height:300px;border-radius:5px;background:linear-gradient(145deg,#e88eaa,#c16b9a 45%,#7866a7);box-shadow:0 25px 55px #6b456b30;display:flex;align-items:center;overflow:visible;isolation:isolate}
.record-sleeve:before{content:"";position:absolute;inset:14px;border:1px solid #ffffff6b;pointer-events:none}
.sleeve-label{position:relative;z-index:2;padding:25px;color:#fff;width:65%;display:flex;flex-direction:column;align-items:flex-start}
.sleeve-label span{font-size:10px;letter-spacing:3px;font-weight:800}.sleeve-label strong{font:500 28px/1.05 Georgia,serif;margin-top:28px}
.sleeve-label small{font-size:8px;letter-spacing:1.7px;margin-top:18px;color:#fffc}
.vinyl{position:absolute;z-index:1;right:-48px;width:205px;height:205px;border-radius:50%;background:repeating-radial-gradient(circle,#27242d 0 2px,#37323d 3px 4px,#24212a 5px 7px);box-shadow:0 12px 28px #27212b55;display:grid;place-items:center}
.vinyl:before{content:"";position:absolute;width:74px;height:74px;border-radius:50%;background:#d98aa8;border:5px solid #302b35}
.vinyl-label{position:relative;z-index:2;color:#fff;font:700 20px Georgia,serif}
.album-glow,.ornament,.spark,.album-star,.album-card{display:none!important}
.stats{gap:12px}.stat{background:#fff;border:1px solid #e9e2e9;box-shadow:0 5px 18px #392b3d06}.stat-icon{background:#f8e9ef;color:#b65379}
.section-head h2{color:#302a35}.section-head p{color:#817986}
.search-panel{background:#fff;border:1px solid #e6dfe7;box-shadow:0 5px 18px #392b3d06}.search-panel input{color:#302a35}
.search-panel button,.play-btn,.controls .main-play{background:#302a35;color:#fff}
.filter{background:#fff;color:#766d79;border-color:#e6dfe7}.filter.active,.filter:hover{background:#fff0f5;color:#a84e72;border-color:#d9a8bc}
.track{background:#fff;border-color:#eee8ee;box-shadow:none}.track:hover{background:#fff9fb;border-color:#e3c3d1;box-shadow:0 8px 20px #392b3d0b}
.rank{color:#a49aa6}.track-info strong{color:#342d38}.track-info small{color:#918794}
.cover{font:600 11px Georgia,serif;color:#fff;letter-spacing:1px}
.cover.red{background:linear-gradient(145deg,#dc829b,#a94c70)}.cover.green{background:linear-gradient(145deg,#8eb7a5,#477d69)}.cover.gold{background:linear-gradient(145deg,#d9b67e,#a47a43)}.cover.ice{background:linear-gradient(145deg,#a7a0c6,#71678f)}
.icon-btn{color:#958a98}.icon-btn:hover{color:#b54f77;background:#fff0f5;border-color:#f0d6e0}.icon-btn.fav{color:#d65d87}
.feature-card,.feature-card:nth-child(2),.feature-card:nth-child(3){background:#fff;border-color:#e8e0e8;box-shadow:none}
.feature-card:nth-child(2){background:#fff7fa}.feature-card:nth-child(3){background:#f6f4fb}
.feature-card h3{color:#382f3b}.feature-card p{color:#817885}.feature-card .big{color:#b85b7f}
.player{background:#fffdfbf2;border-top:1px solid #e9e1e9;box-shadow:0 -12px 38px #392b3d13}
.now-cover{background:#302a35;color:#fff}.now-info strong{color:#342d38}.now-info small{color:#918794}
.controls button{color:#6d6471}.controls .main-play{background:#302a35;color:#fff}
.timeline span,.status-line{color:#938995}.toast{background:#fff;color:#443946;border-color:#e6d3dd}
.reveal{opacity:1!important;transform:none!important}
@media(max-width:650px){
 .record-sleeve{width:235px;height:190px}.sleeve-label{padding:18px}.sleeve-label strong{font-size:23px;margin-top:14px}.sleeve-label small{margin-top:10px}
 .vinyl{width:150px;height:150px;right:-25px}.vinyl:before{width:57px;height:57px}
 .track-grid{grid-template-columns:minmax(0,1fr)!important}
 .track{padding:9px 8px;gap:8px}.rank{width:19px;flex-basis:19px}.cover{width:42px;height:42px;flex-basis:42px}
 .track-info strong{font-size:11px}.track-info small{font-size:9px}.track-actions{gap:2px}.icon-btn{width:29px;height:29px}
}
@media(prefers-reduced-motion:reduce){.mini-wave i{animation:none!important}}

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
      <div class="status-line" id="playerStatus">Ready for a little Christmas magic.</div>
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
function playTrack(track,list,index) {
  if (!track) return;
  const token=++playbackToken;
  currentTrack=track; queue=list.slice(); currentIndex=index;
  $("#nowTitle").textContent=track.title||"Christmas song";
  $("#nowArtist").textContent=track.artist||"VELORA";
  const title=(track.title||"").trim(), artist=(track.artist||"").trim();
  const queries=Array.from(new Set([title+" "+artist,title,title+" official audio"].map(q=>q.trim()).filter(Boolean)));
  let attempt=0, failed=false;
  const fail=()=>{
    if(failed||token!==playbackToken)return;
    failed=true;
    if(attempt<queries.length-1){attempt++;setStatus("Trying another audio match…");loadAttempt();return;}
    activeAudioFailure=null;$("#togglePlay").textContent="▶";
    setStatus("This recording is unavailable right now.");
    showToast("Could not play this track. Try another recording.");
  };
  const loadAttempt=()=>{
    failed=false;audio.pause();audio.removeAttribute("src");
    audio.src="/api/audio?q="+encodeURIComponent(queries[attempt]);audio.load();
    audio.play().catch(fail);
  };
  activeAudioFailure=fail;setStatus("Loading "+title+"…");loadAttempt();
}
function setStatus(message) { $("#playerStatus").textContent = message; }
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