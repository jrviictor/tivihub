"use client"

import { useState, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { LandingPlan, LangCode, getPlans, savePlans, CURRENCY_SYMBOLS } from "@/lib/plans"

const GRAIN_BG = "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E\")"

const CSS = `
*{box-sizing:border-box;margin:0;padding:0}
:root{
  --ink:#000;--graphite:#0a0a0a;--card:#111;--border:rgba(255,255,255,.06);
  --stone:rgba(255,255,255,.24);--white:#fff;--silver:rgba(255,255,255,.5);
  --blue:#185FA5;--green:#639922;--red:#E24B4A;--gold:#ffb400;
  --fd:'Syne',sans-serif;--fb:'Space Grotesk',sans-serif;--fm:'JetBrains Mono',monospace;
}
html{scroll-behavior:smooth}
body{font-family:var(--fb);background:var(--ink);color:var(--white);line-height:1.5;overflow-x:hidden}
@keyframes grain{0%{transform:translate(0,0)}50%{transform:translate(1%,0)}100%{transform:translate(-1%,0)}}
@keyframes shimmer{0%{background-position:0% center}100%{background-position:200% center}}
@keyframes bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(6px)}}
@keyframes float{0%,100%{transform:translateY(0) rotate(0deg)}50%{transform:translateY(-10px) rotate(1deg)}}
@keyframes ringPulse{0%{box-shadow:0 4px 20px rgba(255,180,0,.35),0 0 0 0 rgba(255,180,0,.3)}70%{box-shadow:0 4px 20px rgba(255,180,0,.35),0 0 0 10px rgba(255,180,0,0)}100%{box-shadow:0 4px 20px rgba(255,180,0,.35),0 0 0 0 rgba(255,180,0,0)}}
@keyframes scanLine{0%{top:-2px}100%{top:100%}}

/* NAV */
nav{position:sticky;top:0;z-index:200;background:rgba(8,8,9,.9);border-bottom:1px solid var(--border);backdrop-filter:blur(20px);padding:0 48px;height:56px;display:flex;align-items:center;justify-content:space-between;animation:slideDown .6s ease both}
@keyframes slideDown{from{transform:translateY(-100%);opacity:0}to{transform:translateY(0);opacity:1}}
.nav-logo{font-family:var(--fd);font-size:18px;font-weight:800;letter-spacing:-.3px}
.nav-links{display:flex;gap:28px;white-space:nowrap}
.nav-link{font-size:13px;color:var(--silver);cursor:pointer;transition:color .2s;position:relative}
.nav-link::after{content:'';position:absolute;bottom:-2px;left:0;right:0;height:1px;background:var(--gold);transform:scaleX(0);transition:transform .2s}
.nav-link{white-space:nowrap}.nav-link:hover::after{transform:scaleX(1)}
.nav-r{display:flex;align-items:center;gap:10px}
.btn-g{font-size:13px;padding:0 16px;height:32px;border-radius:4px;border:1px solid var(--stone);background:transparent;color:var(--silver);cursor:pointer;font-family:inherit;transition:all .2s;white-space:nowrap}
.btn-g:hover{border-color:var(--white);color:var(--white)}
.btn-cta{font-size:13px;padding:0 18px;height:32px;border-radius:4px;border:none;background:var(--gold);color:var(--ink);cursor:pointer;font-family:inherit;font-weight:700;transition:transform .2s,box-shadow .2s;letter-spacing:.1px;display:inline-flex;align-items:center;justify-content:center;line-height:1}
.btn-cta:hover{transform:translateY(-1px);box-shadow:0 6px 20px rgba(255,180,0,.35)}
.sa-indicator{display:flex;align-items:center;gap:6px;font-size:11px;color:var(--gold);font-family:var(--fm);padding:0 10px;height:32px;border:1px solid rgba(255,180,0,.2);background:rgba(255,180,0,.06);border-radius:4px;cursor:pointer;transition:all .2s}
.sa-indicator:hover{background:rgba(255,180,0,.12)}
.sa-dot{width:6px;height:6px;border-radius:50%;background:var(--gold);animation:blink 2s infinite}
@keyframes blink{0%,100%{opacity:1}50%{opacity:.3}}

/* PARTICLES */
.hero-canvas{position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:0;opacity:.55}

/* HERO */
.hero{max-width:1280px;margin:0 auto;padding:66px 60px 64px;position:relative;z-index:1}
.hero::before{content:'';position:absolute;width:1000px;height:600px;border-radius:50%;background:radial-gradient(ellipse at center,rgba(255,180,0,.07) 0%,rgba(131,195,255,.04) 45%,transparent 70%);top:-160px;left:50%;transform:translateX(-50%);filter:blur(60px);animation:pulseGlow 4s ease-in-out infinite alternate;z-index:-1}
@keyframes pulseGlow{from{opacity:.3}to{opacity:.9}}
.hero-split{display:grid;grid-template-columns:1fr 1.15fr;gap:72px;align-items:center;margin-bottom:72px}
.hero-left{text-align:center}
.hero-right{display:flex;justify-content:center;align-items:center}
.hero-bottom{text-align:center}
.hero-badge{display:inline-flex;align-items:center;gap:6px;font-size:11px;color:rgba(131,195,255,.9);letter-spacing:1.5px;text-transform:uppercase;border:1px solid rgba(131,195,255,.25);background:rgba(131,195,255,.07);border-radius:20px;padding:6px 16px;margin-bottom:32px;animation:fadeUp .8s .2s ease both;backdrop-filter:blur(8px)}
.hero-badge-dot{width:6px;height:6px;border-radius:50%;background:var(--blue);animation:blink 2s infinite}
@keyframes fadeUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
.hero-title{font-family:var(--fd);font-size:56px;line-height:1.04;letter-spacing:-2.2px;margin-bottom:20px;color:#fff}
.hero-title[contenteditable]{outline:none}
@keyframes titleShimmer{0%{background-position:0% 50%}100%{background-position:100% 50%}}
.highlight{background:linear-gradient(120deg,#ffb400 0%,#ffe59a 45%,#ffb400 100%);background-size:200% auto;-webkit-background-clip:text;-webkit-text-fill-color:transparent;animation:shimmer 4s linear infinite}
.hero-sub{font-size:15px;color:var(--silver);line-height:1.75;max-width:480px;margin:0 auto;animation:fadeUp .8s .4s ease both}
.hero-actions{display:inline-flex;justify-content:center;gap:12px;margin-bottom:18px;animation:fadeUp .8s .5s ease both}
/* HERO MINI DASHBOARD */
.hero-mini-wrap{position:relative;border-radius:14px;padding:1.5px;overflow:hidden;transform:perspective(1200px) rotateY(-10deg) rotateX(3deg) scale(1);transition:transform .7s cubic-bezier(.4,0,.2,1);animation:float 7s ease-in-out infinite;box-shadow:0 40px 90px rgba(0,0,0,.6),0 0 60px rgba(255,180,0,.07);will-change:transform}
.hero-mini-wrap::before{content:'';position:absolute;width:200%;height:200%;top:-50%;left:-50%;background:conic-gradient(from 0deg at 50% 50%,transparent 0%,rgba(255,180,0,0) 28%,rgba(255,180,0,.55) 44%,rgba(255,235,130,1) 47%,rgba(255,180,0,.55) 50%,rgba(255,180,0,0) 68%,transparent 100%);animation:borderSpin 5s linear infinite;z-index:0}
.hero-mini-wrap:hover{transform:perspective(1200px) rotateY(-4deg) rotateX(1deg) scale(1.02)}
.hero-mini{background:var(--graphite);border-radius:13px;overflow:hidden;width:360px;position:relative;z-index:1}
.hero-mini-tb{height:34px;background:var(--card);border-bottom:1px solid var(--border);display:flex;align-items:center;padding:0 12px;gap:5px}
.hero-mini-url{flex:1;margin:0 10px;background:rgba(255,255,255,.04);border:1px solid var(--border);border-radius:3px;padding:2px 8px;font-size:9px;color:var(--stone);font-family:var(--fm)}
.hero-mini-grid{padding:10px;display:grid;grid-template-columns:1fr 1fr;gap:6px}
.hero-mini-pm{background:var(--card);border:1px solid var(--border);border-radius:7px;padding:11px;position:relative;overflow:hidden;transition:border-color .2s}
.hero-mini-pm::before{content:'';position:absolute;top:0;left:8px;right:8px;height:1px}
.hero-mini-pmb::before{background:linear-gradient(90deg,transparent,#83c3ff,transparent)}
.hero-mini-pmg::before{background:linear-gradient(90deg,transparent,#47bb64,transparent)}
.hero-mini-pmgold::before{background:linear-gradient(90deg,transparent,#ffb400,transparent)}
.hero-mini-pmr::before{background:linear-gradient(90deg,transparent,#e24756,transparent)}
.hero-mini-pml{font-size:9px;color:var(--silver);text-transform:uppercase;letter-spacing:.6px;margin-bottom:5px;font-family:var(--fm)}
.hero-mini-pmv{font-size:17px;font-weight:600;color:var(--white);font-family:var(--fm)}
.hero-mini-pms{font-size:9px;color:var(--stone);margin-top:2px}
.hero-mini-activity{padding:0 10px 10px}
.hero-mini-pc{background:var(--card);border:1px solid var(--border);border-radius:7px;overflow:hidden}
.hero-mini-pch{padding:7px 11px;border-bottom:1px solid var(--border);font-size:9px;font-weight:500;display:flex;justify-content:space-between;color:var(--white)}
.hero-mini-pca{font-size:9px;color:var(--gold);font-family:var(--fm)}
.hero-mini-pcrow{display:flex;align-items:center;gap:6px;padding:6px 11px;border-bottom:1px solid rgba(38,39,45,.6);font-size:9px}
.hero-mini-pcrow:last-child{border-bottom:none}
.hero-mini-pcn{flex:1;color:var(--silver)}
.hero-mini-pctime{font-family:var(--fm);font-size:9px;color:var(--stone)}
.hero-mini-bar{padding:8px 10px 10px}
.hero-mini-bar-item{margin-bottom:8px}
.hero-mini-bar-label{display:flex;justify-content:space-between;font-size:9px;color:var(--silver);margin-bottom:4px;font-family:var(--fm)}
.hero-mini-bar-track{height:3px;border-radius:2px;background:var(--border);overflow:hidden}
.hero-mini-bar-fill{height:100%;border-radius:2px}
.btn-hero{font-size:14px;padding:13px 30px;border-radius:6px;border:none;background:var(--gold);color:var(--ink);cursor:pointer;font-family:var(--fb);font-weight:700;transition:transform .2s,box-shadow .2s;animation:ringPulse 2.5s ease-out infinite 1s;position:relative;overflow:hidden;letter-spacing:.2px}
.btn-hero::before{content:'';position:absolute;inset:0;background:linear-gradient(rgba(255,255,255,.18),transparent 60%);pointer-events:none}
.btn-hero:hover{transform:translateY(-2px);box-shadow:0 10px 36px rgba(255,180,0,.45);animation:none}
.btn-hero-o{font-size:14px;padding:13px 30px;border-radius:6px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.04);color:var(--white);cursor:pointer;font-family:var(--fb);transition:border-color .2s,background .2s;backdrop-filter:blur(8px)}
.btn-hero-o:hover{border-color:rgba(255,255,255,.4);background:rgba(255,255,255,.08)}
.hero-trust{font-size:12px;color:var(--stone);animation:fadeUp .8s .6s ease both;margin-bottom:0}
.scroll-indicator{display:flex;flex-direction:column;align-items:center;gap:5px;color:var(--stone);font-size:10px;font-family:var(--fm);letter-spacing:1.5px;text-transform:uppercase;margin-top:44px;cursor:pointer;transition:color .3s;animation:fadeUp .8s .9s ease both}
.scroll-indicator:hover{color:var(--silver)}
.scroll-arrow{animation:bounce 2s ease-in-out infinite;font-size:14px}
.hero-trust span{color:var(--silver)}

/* TICKER */
.ticker-wrap{border-top:1px solid var(--border);border-bottom:1px solid var(--border);background:var(--graphite);overflow:hidden;padding:14px 0;position:relative;z-index:1}
.ticker-wrap::before,.ticker-wrap::after{content:'';position:absolute;top:0;bottom:0;width:80px;z-index:2;pointer-events:none}
.ticker-wrap::before{left:0;background:linear-gradient(to right,var(--graphite),transparent)}
.ticker-wrap::after{right:0;background:linear-gradient(to left,var(--graphite),transparent)}
.ticker{display:flex;animation:tk 22s linear infinite;white-space:nowrap}
.ticker-wrap:hover .ticker{animation-play-state:paused;cursor:default}
.ti{display:flex;align-items:center;gap:8px;padding:0 28px;font-size:12px;color:var(--silver);border-right:1px solid var(--border);flex-shrink:0}
.tv{font-family:var(--fm);color:var(--white);font-size:13px;font-weight:500}
.tu{color:var(--green)}
@keyframes tk{from{transform:translateX(0)}to{transform:translateX(-50%)}}

/* DASHBOARD PREVIEW */
.sw{max-width:1100px;margin:0 auto;padding:80px 48px;position:relative;z-index:1}
.eyebrow{font-size:10px;color:var(--gold);text-transform:uppercase;letter-spacing:3px;margin-bottom:14px;font-family:var(--fm);display:flex;align-items:center;gap:10px;opacity:.9}.eyebrow::before{content:'';width:18px;height:1px;background:linear-gradient(90deg,var(--gold),transparent);display:inline-block}
.stitle{font-family:var(--fd);font-size:40px;letter-spacing:-1.2px;color:var(--white);line-height:1.08;margin-bottom:14px}
.ssub{font-size:15px;color:var(--silver);line-height:1.7}
@keyframes borderSpin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
.pframe-outer{position:relative;margin-top:40px;border-radius:14px;padding:1.5px;overflow:hidden;box-shadow:0 40px 100px rgba(0,0,0,.5),0 0 80px rgba(255,180,0,.04);transition:box-shadow .6s ease}
.pframe-outer::before{content:'';position:absolute;width:200%;height:200%;top:-50%;left:-50%;background:conic-gradient(from 0deg at 50% 50%,transparent 0%,rgba(255,180,0,0) 28%,rgba(255,180,0,.55) 44%,rgba(255,235,130,1) 47%,rgba(255,180,0,.55) 50%,rgba(255,180,0,0) 68%,transparent 100%);animation:borderSpin 5s linear infinite;z-index:0}
.pframe-outer:hover{box-shadow:0 50px 120px rgba(0,0,0,.6),0 0 100px rgba(255,180,0,.09)}
.pframe{border-radius:13px;background:var(--graphite);overflow:hidden;position:relative;z-index:1}
.ptb{height:38px;background:var(--card);border-bottom:1px solid var(--border);display:flex;align-items:center;padding:0 16px;gap:6px}
.pdot{width:10px;height:10px;border-radius:50%}
.purl{flex:1;margin:0 16px;background:rgba(255,255,255,.04);border:1px solid var(--border);border-radius:4px;padding:3px 10px;font-size:10px;color:var(--stone);font-family:var(--fm)}
.pgrid{padding:16px;display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:8px}
.pm{background:var(--card);border:1px solid var(--border);border-radius:8px;padding:14px;position:relative;overflow:hidden;transition:border-color .2s,transform .2s;cursor:pointer}
.pm:hover{border-color:var(--gold);transform:translateY(-2px)}
.pm::before{content:'';position:absolute;top:0;left:12px;right:12px;height:1px}
.pmb::before{background:linear-gradient(90deg,transparent,#83c3ff,transparent)}
.pmg::before{background:linear-gradient(90deg,transparent,#47bb64,transparent)}
.pmgold::before{background:linear-gradient(90deg,transparent,#ffb400,transparent)}
.pmr::before{background:linear-gradient(90deg,transparent,#e24756,transparent)}
.pml{font-size:10px;color:var(--silver);text-transform:uppercase;letter-spacing:.8px;margin-bottom:8px;font-family:var(--fm)}
.pmv{font-size:20px;font-weight:600;color:var(--white);font-family:var(--fm)}
.pms{font-size:10px;color:var(--stone);margin-top:4px}
.prow2{padding:0 16px 16px;display:grid;grid-template-columns:1.2fr 1fr;gap:8px}
.pc{background:var(--card);border:1px solid var(--border);border-radius:8px;overflow:hidden}
.pch{padding:10px 14px;border-bottom:1px solid var(--border);font-size:11px;font-weight:500;display:flex;justify-content:space-between}
.pca{font-size:10px;color:var(--gold);font-family:var(--fm);cursor:pointer;transition:color .2s}
.pca:hover{color:var(--white)}
.pcrow{display:flex;align-items:center;gap:8px;padding:8px 14px;border-bottom:1px solid rgba(38,39,45,.5);font-size:11px}
.pcrow:last-child{border-bottom:none}
.pcn{flex:1;color:var(--white)}
.quota-item{padding:8px 14px;border-bottom:1px solid rgba(38,39,45,.5)}
.quota-item:last-child{border-bottom:none}
.quota-label{display:flex;justify-content:space-between;font-size:10px;color:var(--silver);margin-bottom:5px}
.quota-label span{font-family:var(--fm)}
.quota-track{height:4px;border-radius:2px;background:var(--border);overflow:hidden}
.quota-fill{height:100%;border-radius:2px;transition:width .3s}

/* FEATURES */
.feat-wrap{display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:end;margin-bottom:48px}
.feat-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:1px;background:var(--border);border:1px solid var(--border);border-radius:12px;overflow:hidden}
.fc{background:var(--graphite);padding:28px;transition:background .3s,box-shadow .3s;cursor:pointer;position:relative;overflow:hidden}
.fc::before{content:'';position:absolute;top:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,rgba(255,255,255,.04),transparent);transition:opacity .3s}
.fc::after{content:'';position:absolute;inset:0;background:linear-gradient(135deg,rgba(255,255,255,.03),transparent);opacity:0;transition:opacity .3s}
.fc:hover{background:rgba(20,20,22,1)}.fc:hover::before{opacity:0}.fc:hover::after{opacity:1}
.fc-icon{width:40px;height:40px;border-radius:10px;display:flex;align-items:center;justify-content:center;margin-bottom:18px;font-size:18px;transition:transform .3s,box-shadow .3s}
.fc:hover .fc-icon{transform:scale(1.12) translateY(-2px)}
.fc-title{font-size:14px;font-weight:600;margin-bottom:8px}
.fc-desc{font-size:13px;color:var(--silver);line-height:1.6}
.fc-pill{display:inline-block;font-size:10px;padding:3px 8px;border-radius:3px;margin-top:12px;font-family:var(--fm)}

/* CHAT */
.chat-grid{display:grid;grid-template-columns:1fr 1fr;gap:80px;align-items:center}
.cp{display:flex;align-items:flex-start;gap:10px;margin-bottom:14px}
.cpd{width:20px;height:20px;border-radius:4px;flex-shrink:0;margin-top:1px;display:flex;align-items:center;justify-content:center;font-size:11px}
.cpt{font-size:13px;color:var(--silver);line-height:1.5}
.cpt strong{color:var(--white);font-weight:500}
.chat-ui{background:var(--card);border:1px solid rgba(255,255,255,.07);border-radius:14px;overflow:hidden;box-shadow:0 0 0 1px rgba(255,255,255,.04) inset,0 24px 64px rgba(0,0,0,.4),0 0 50px rgba(255,180,0,.05);position:relative;transition:transform .3s,box-shadow .3s}
.chat-ui:hover{transform:translateY(-3px);box-shadow:0 0 0 1px rgba(255,255,255,.06) inset,0 32px 80px rgba(0,0,0,.5),0 0 70px rgba(255,180,0,.07)}
.chat-ui::before{content:'';position:absolute;top:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,rgba(255,180,0,.4),transparent)}
.cuitop{padding:12px 16px;border-bottom:1px solid var(--border);display:flex;align-items:center;gap:8px}
.cuiav{width:28px;height:28px;border-radius:50%;background:rgba(255,180,0,.1);border:1px solid rgba(255,180,0,.2);display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:600;color:var(--gold);font-family:var(--fm)}
.cuistat{margin-left:auto;font-size:10px;color:var(--green);display:flex;align-items:center;gap:4px;font-family:var(--fm)}
.cuistat::before{content:'';width:5px;height:5px;border-radius:50%;background:var(--green);display:inline-block;animation:blink 2s infinite}
.cuimsgs{padding:14px;display:flex;flex-direction:column;gap:9px}
.mai{max-width:85%;background:var(--graphite);border:1px solid var(--border);border-radius:3px 10px 10px 10px;padding:9px 12px;font-size:11px;line-height:1.5}
.muser{max-width:85%;align-self:flex-end;background:rgba(255,180,0,.08);border:1px solid rgba(255,180,0,.15);border-radius:10px 3px 10px 10px;padding:9px 12px;font-size:11px}
.comp-mini{background:var(--card);border:1px solid var(--border);border-radius:6px;overflow:hidden;margin-top:5px}
.cimg{height:40px;background:rgba(255,180,0,.06);display:flex;align-items:center;justify-content:center;font-size:10px;color:var(--gold);font-family:var(--fm)}
.cbody{padding:6px 8px;font-size:10px;color:var(--silver)}
.cok{color:var(--green);margin-top:2px}
.cuiinp{padding:10px 14px;border-top:1px solid var(--border);display:flex;gap:8px}
.cuifield{flex:1;background:var(--graphite);border:1px solid var(--border);border-radius:4px;padding:7px 10px;font-size:11px;color:var(--stone);font-family:var(--fb)}
.cuisend{width:28px;height:28px;border-radius:4px;background:var(--gold);border:none;color:var(--ink);display:flex;align-items:center;justify-content:center;cursor:pointer;transition:transform .2s}
.cuisend:hover{transform:scale(1.1)}

/* PRICING */
.pricing-section{max-width:1100px;margin:0 auto;padding:80px 48px;text-align:center;position:relative;z-index:1}
.toggle-wrap{display:inline-flex;background:var(--card);border:1px solid var(--border);border-radius:6px;padding:3px;margin-bottom:52px;gap:3px}
.tog{font-size:12px;padding:7px 16px;border-radius:4px;cursor:pointer;color:var(--silver);font-family:var(--fm);transition:all .2s}
.tog.on{background:var(--gold);color:var(--ink);font-weight:600}
.tog-save{font-size:10px;color:var(--green)}
.plans-wrap{display:grid;gap:12px;margin-bottom:40px}
.plan-card{position:relative;border-radius:16px;padding:28px 24px;background:var(--card);border:1px solid var(--border);overflow:hidden;transition:transform .4s cubic-bezier(.4,0,.2,1),box-shadow .4s;cursor:pointer}
.plan-card:hover{transform:translateY(-8px);box-shadow:0 24px 64px rgba(0,0,0,.6)}
.plan-pro:hover{box-shadow:0 24px 64px rgba(0,0,0,.6),0 0 60px rgba(255,180,0,.1)}
.plan-ent:hover{box-shadow:0 24px 64px rgba(0,0,0,.6),0 0 60px rgba(71,187,100,.1)}
.plan-card::before{content:'';position:absolute;inset:0;border-radius:16px;background:linear-gradient(135deg,rgba(255,255,255,.03),transparent);pointer-events:none}
.plan-card::after{content:'';position:absolute;top:0;left:20%;right:20%;height:1px;border-radius:0 0 4px 4px}
.plan-free::after{background:linear-gradient(90deg,transparent,rgba(172,173,174,.5),transparent)}
.plan-pro::after{background:linear-gradient(90deg,transparent,rgba(255,180,0,.8),transparent)}
.plan-biz::after{background:linear-gradient(90deg,transparent,rgba(255,180,0,.8),transparent)}
.plan-ent::after{background:linear-gradient(90deg,transparent,rgba(71,187,100,.8),transparent)}
.plan-pro{background:rgba(255,180,0,.04);border-color:rgba(255,180,0,.22);box-shadow:0 0 60px rgba(255,180,0,.05) inset}
.plan-biz{background:rgba(255,180,0,.03);border-color:rgba(255,180,0,.15)}
.plan-ent{background:rgba(71,187,100,.03);border-color:rgba(71,187,100,.15)}
.plan-badge{position:absolute;top:20px;right:20px;font-size:9px;padding:3px 8px;border-radius:20px;font-family:var(--fm);font-weight:600;letter-spacing:.5px}
.plan-badge.gold{background:rgba(255,180,0,.12);color:var(--gold);border:1px solid rgba(255,180,0,.25)}
.plan-badge.green{background:rgba(71,187,100,.12);color:var(--green);border:1px solid rgba(71,187,100,.25)}
.plan-icon{width:44px;height:44px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:20px;margin-bottom:16px;border:1px solid}
.plan-icon.free{background:rgba(172,173,174,.08);border-color:rgba(172,173,174,.15);color:var(--silver)}
.plan-icon.gold{background:rgba(255,180,0,.08);border-color:rgba(255,180,0,.2);color:var(--gold)}
.plan-icon.green{background:rgba(71,187,100,.08);border-color:rgba(71,187,100,.2);color:var(--green)}
.plan-name{font-family:var(--fm);font-size:11px;color:var(--stone);letter-spacing:2px;text-transform:uppercase;margin-bottom:8px}
.plan-price-wrap{display:flex;align-items:baseline;gap:4px;margin-bottom:4px}
.plan-curr{font-size:16px;color:var(--silver);font-family:var(--fm)}
.plan-num{font-family:var(--fm);font-size:36px;font-weight:500;color:var(--white);letter-spacing:-2px;line-height:1}
.plan-per{font-size:12px;color:var(--stone);font-family:var(--fm)}
.plan-annual-note{font-size:11px;color:var(--stone);font-family:var(--fm);margin-bottom:16px;min-height:16px}
.plan-desc{font-size:12px;color:var(--silver);line-height:1.5;margin-bottom:20px;min-height:52px}
.plan-btn{width:100%;padding:10px;border-radius:8px;font-size:13px;font-weight:600;cursor:pointer;font-family:var(--fb);margin-bottom:20px;transition:all .2s;letter-spacing:.2px}
.pb-free{background:rgba(255,255,255,.05);border:1px solid var(--stone);color:var(--silver)}
.pb-free:hover{background:rgba(255,255,255,.08);color:var(--white)}
.pb-pro{background:var(--gold);border:none;color:var(--ink);box-shadow:0 4px 20px rgba(255,180,0,.25)}
.pb-pro:hover{box-shadow:0 6px 28px rgba(255,180,0,.4);transform:translateY(-1px)}
.pb-biz{background:rgba(255,180,0,.9);border:none;color:var(--ink);box-shadow:0 4px 20px rgba(255,180,0,.2)}
.pb-biz:hover{box-shadow:0 6px 28px rgba(255,180,0,.35);transform:translateY(-1px)}
.pb-ent{background:rgba(71,187,100,.9);border:none;color:var(--ink);box-shadow:0 4px 20px rgba(71,187,100,.2)}
.pb-ent:hover{box-shadow:0 6px 28px rgba(71,187,100,.35);transform:translateY(-1px)}
.plan-hr{border:none;border-top:1px solid var(--border);margin-bottom:16px}
.pf{display:flex;align-items:flex-start;gap:7px;font-size:11px;color:var(--silver);margin-bottom:9px;line-height:1.4}
.pf i{font-size:12px;margin-top:1px;flex-shrink:0}
.pf.dim{color:var(--stone)}
.pf.dim i{color:var(--stone)}
.demo-tag{font-size:9px;padding:2px 6px;border-radius:3px;background:rgba(255,180,0,.1);color:var(--gold);border:1px solid rgba(255,180,0,.2);font-family:var(--fm);margin-left:auto;flex-shrink:0}
.chip{font-size:9px;padding:1px 5px;border-radius:2px;background:rgba(71,187,100,.1);color:var(--green);border:1px solid rgba(71,187,100,.2);font-family:var(--fm);margin-left:auto}

/* TESTIMONIALS */
.test-section{max-width:1100px;margin:0 auto;padding:80px 48px;position:relative;z-index:1}
.tweets-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.tweet{background:var(--card);border:1px solid var(--border);border-radius:12px;padding:20px;transition:border-color .3s,transform .3s,box-shadow .3s;cursor:pointer}
.tweet:hover{border-color:rgba(255,180,0,.3);transform:translateY(-4px);box-shadow:0 16px 40px rgba(0,0,0,.4)}
.tweet.featured{grid-column:span 2;background:rgba(255,180,0,.03);border-color:rgba(255,180,0,.15)}
.twh{display:flex;align-items:center;gap:10px;margin-bottom:14px}
.twav{width:36px;height:36px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:700;flex-shrink:0}
.twname{font-size:13px;font-weight:600}
.twhandle{font-size:11px;color:var(--stone);font-family:var(--fm)}
.twx{margin-left:auto;color:var(--stone);font-size:16px;font-weight:700}
.twbody{font-size:13px;color:var(--silver);line-height:1.6;margin-bottom:14px}
.twbody strong{color:var(--white)}
.twf{display:flex;align-items:center;gap:16px;font-size:11px;color:var(--stone);font-family:var(--fm)}
.twa{display:flex;align-items:center;gap:4px;cursor:pointer;transition:color .2s}
.twa:hover{color:var(--gold)}.twlike:hover{color:var(--red)!important}
.twdate{margin-left:auto}
.stars{color:var(--gold);font-size:12px;margin-bottom:8px;letter-spacing:2px}

/* STATS BAR */
.spbar{border-top:1px solid var(--border);border-bottom:1px solid var(--border);background:var(--graphite);padding:24px 48px;display:flex;align-items:center;justify-content:center;gap:48px;position:relative;z-index:1}
.spv{font-family:var(--fm);font-size:22px;font-weight:500;letter-spacing:-.5px}
.spi{display:flex;align-items:center;gap:10px}
.spl{font-size:12px;color:var(--stone)}
.spd{width:1px;height:32px;background:var(--border)}

.footer-glow{height:1px;background:linear-gradient(90deg,transparent,rgba(255,180,0,.15),transparent);position:relative;z-index:1}
footer{border-top:none;background:var(--graphite);padding:40px 48px;display:flex;justify-content:space-between;align-items:center;position:relative;z-index:1}
.flogo{font-family:var(--fd);font-size:16px;font-weight:800}
.fsub{font-size:11px;color:var(--stone);margin-top:3px;font-family:var(--fm)}
.flinks{display:flex;gap:24px}
.fl{font-size:12px;color:var(--silver);cursor:pointer;transition:color .2s}.fl:hover{color:var(--white)}
.fcopy{font-size:11px;color:var(--stone);font-family:var(--fm)}

/* SITE BUILDER */
.sb-bar{position:fixed;bottom:0;left:0;right:0;z-index:500;background:rgba(8,8,9,.97);border-top:1px solid rgba(255,180,0,.3);backdrop-filter:blur(20px);padding:0 24px;transform:translateY(100%);transition:transform .3s ease}
.sb-bar.open{transform:translateY(0)}
.sb-header{display:flex;align-items:center;gap:12px;height:48px;border-bottom:1px solid var(--border)}
.sb-title{font-family:var(--fm);font-size:12px;color:var(--gold);font-weight:600;display:flex;align-items:center;gap:6px}
.sb-title::before{content:'';width:6px;height:6px;border-radius:50%;background:var(--gold);display:inline-block}
.sb-close{font-size:12px;color:var(--stone);cursor:pointer;padding:4px 8px;border:1px solid var(--border);border-radius:4px;font-family:var(--fm);transition:color .2s}
.sb-close:hover{color:var(--white)}
.sb-tabs{display:flex;gap:2px;padding:8px 0;border-bottom:1px solid var(--border)}
.sb-tab{font-size:11px;padding:5px 12px;border-radius:4px;cursor:pointer;color:var(--stone);font-family:var(--fm);transition:all .2s}
.sb-tab.on{background:rgba(255,255,255,.06);color:var(--white)}
.sb-body{padding:14px 0 16px;display:none}
.sb-body.on{display:flex;gap:20px;flex-wrap:wrap;align-items:flex-start}
.sb-row{display:flex;flex-direction:column;gap:4px;min-width:160px}
.sb-label{font-size:10px;color:var(--stone);font-family:var(--fm);text-transform:uppercase;letter-spacing:.8px}
.sb-input{background:rgba(255,255,255,.04);border:1px solid var(--border);border-radius:4px;padding:6px 8px;font-size:12px;color:var(--white);font-family:var(--fm);width:100%;outline:none;transition:border-color .2s}
.sb-input:focus{border-color:rgba(255,180,0,.4)}
.sb-toggle{position:fixed;bottom:16px;right:16px;z-index:499;display:flex;align-items:center;gap:6px;font-size:11px;padding:8px 14px;border-radius:8px;background:rgba(255,180,0,.1);border:1px solid rgba(255,180,0,.3);color:var(--gold);cursor:pointer;font-family:var(--fm);font-weight:600;backdrop-filter:blur(10px);transition:all .2s}
.sb-toggle:hover{background:rgba(255,180,0,.18)}

.reveal{opacity:0;transform:translateY(30px);transition:opacity .85s cubic-bezier(.4,0,.2,1),transform .85s cubic-bezier(.4,0,.2,1)}.revealed{opacity:1;transform:translateY(0)}
.reveal.delay-1{transition-delay:.12s}.reveal.delay-2{transition-delay:.24s}
[contenteditable="true"]{outline:none;cursor:text;border-radius:4px;transition:background .15s,box-shadow .15s}
[contenteditable="true"]:hover{background:rgba(255,180,0,.07);box-shadow:0 0 0 1px rgba(255,180,0,.4)}
[contenteditable="true"]:focus{background:rgba(255,180,0,.09);box-shadow:0 0 0 1.5px rgba(255,180,0,.65)}
.edit-hint{position:fixed;top:64px;right:20px;background:rgba(255,180,0,.1);border:1px solid rgba(255,180,0,.35);color:rgba(255,180,0,.9);padding:8px 14px;border-radius:8px;font-size:11px;font-family:var(--fm);z-index:600;pointer-events:none;animation:fadeUp .4s ease both}
.highlight[contenteditable="true"]{background:linear-gradient(120deg,#ffb400 0%,#ffe59a 45%,#ffb400 100%)!important;background-size:200% auto!important;-webkit-background-clip:text!important;-webkit-text-fill-color:transparent!important;box-shadow:none!important}
/* HERO TITLE TOOLBAR */
.hero-tb-wrap{position:relative;width:100%}
.hero-tb{position:absolute;bottom:calc(100% + 10px);left:50%;transform:translateX(-50%);background:rgba(8,8,9,.98);border:0.5px solid rgba(255,255,255,.12);border-radius:10px;padding:5px 7px;display:flex;align-items:center;gap:3px;z-index:650;box-shadow:0 4px 28px rgba(0,0,0,.8);backdrop-filter:blur(24px);white-space:nowrap}
.hero-tb::after{content:'';position:absolute;top:100%;left:50%;transform:translateX(-50%);border:5px solid transparent;border-top-color:rgba(255,255,255,.1)}
.hero-tb-btn{width:28px;height:28px;border:none;background:transparent;color:var(--silver);cursor:pointer;border-radius:5px;display:flex;align-items:center;justify-content:center;font-size:13px;transition:all .15s;font-family:inherit;flex-shrink:0}
.hero-tb-btn:hover{background:rgba(255,255,255,.08);color:var(--white)}
.hero-tb-sep{width:0.5px;height:18px;background:rgba(255,255,255,.1);margin:0 3px;flex-shrink:0}
.hero-tb-swatch{width:20px;height:20px;border-radius:4px;cursor:pointer;border:1.5px solid transparent;transition:border-color .15s;flex-shrink:0}
.hero-tb-swatch:hover{border-color:rgba(255,255,255,.65)}
.hero-tb-grad{height:24px;width:48px;border-radius:5px;cursor:pointer;border:1.5px solid transparent;transition:border-color .15s;flex-shrink:0}
.hero-tb-grad:hover,.hero-tb-grad.on{border-color:rgba(255,255,255,.7)}
.hw{display:inline;padding-bottom:2px;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='5' viewBox='0 0 24 5'%3E%3Cpath d='M0,2.5 C4,0 8,0 12,2.5 C16,5 20,5 24,2.5' stroke='white' stroke-width='.6' fill='none'/%3E%3C/svg%3E");background-repeat:repeat-x;background-position:0 100%;background-size:24px 5px;text-decoration:none}
.edit-plans-btn{font-size:11px;padding:6px 14px;border-radius:6px;border:1px solid rgba(255,180,0,.3);background:rgba(255,180,0,.07);color:var(--gold);cursor:pointer;font-family:var(--fm);margin-bottom:24px;transition:all .2s}
.edit-plans-btn:hover{background:rgba(255,180,0,.14)}
/* PLAN EDITOR */
.pe-overlay{position:fixed;inset:0;z-index:550;background:rgba(0,0,0,.75);backdrop-filter:blur(4px);display:flex;align-items:flex-end;justify-content:center}
.pe-panel{width:100%;max-width:880px;max-height:84vh;background:rgba(8,8,9,.98);border:1px solid rgba(255,180,0,.25);border-bottom:none;border-radius:16px 16px 0 0;overflow:hidden;display:flex;flex-direction:column}
.pe-header{padding:14px 20px;border-bottom:1px solid var(--border);display:flex;align-items:center}
.pe-title{font-family:var(--fm);font-size:13px;color:var(--gold);font-weight:600}
.pe-tabs{display:flex;gap:2px;padding:10px 20px 0;border-bottom:1px solid var(--border);overflow-x:auto}
.pe-tab{font-size:11px;padding:6px 16px;border-radius:4px 4px 0 0;cursor:pointer;color:var(--stone);font-family:var(--fm);transition:all .2s;border:1px solid transparent;border-bottom:none;white-space:nowrap}
.pe-tab.on{background:var(--card);color:var(--white);border-color:var(--border)}
.pe-body{padding:18px 20px;overflow-y:auto;flex:1;display:grid;grid-template-columns:1fr 1fr;gap:20px}
.pe-col{display:flex;flex-direction:column;gap:10px}
.pe-field{display:flex;flex-direction:column;gap:4px}
.pe-row{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.pe-label{font-size:10px;color:var(--stone);font-family:var(--fm);text-transform:uppercase;letter-spacing:.8px}
.pe-input{background:rgba(255,255,255,.04);border:1px solid var(--border);border-radius:4px;padding:6px 9px;font-size:12px;color:var(--white);font-family:var(--fm);outline:none;transition:border-color .2s;width:100%}
.pe-input:focus{border-color:rgba(255,180,0,.4)}
.pe-feat-list{display:flex;flex-direction:column;gap:4px;max-height:300px;overflow-y:auto}
.pe-feat-item{display:flex;align-items:center;gap:5px;background:rgba(255,255,255,.03);border:1px solid var(--border);border-radius:6px;padding:5px 8px}
.pe-feat-ok{width:22px;height:22px;min-width:22px;border-radius:4px;border:1px solid var(--border);cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:10px;transition:all .2s}
.pe-feat-ok.on{background:rgba(71,187,100,.15);border-color:rgba(71,187,100,.4);color:var(--green)}
.pe-feat-ok.off{background:rgba(226,71,86,.08);border-color:rgba(226,71,86,.2);color:var(--red)}
.pe-feat-text{flex:1;background:transparent;border:none;font-size:11px;color:var(--white);font-family:var(--fm);outline:none;min-width:0}
.pe-feat-tag{font-size:9px;padding:2px 5px;border-radius:3px;font-family:var(--fm);cursor:pointer;white-space:nowrap;transition:all .15s}
.pe-feat-tag.demo{background:rgba(255,180,0,.1);color:var(--gold);border:1px solid rgba(255,180,0,.2)}
.pe-feat-tag.chip{background:rgba(71,187,100,.1);color:var(--green);border:1px solid rgba(71,187,100,.2)}
.pe-feat-tag.none{background:rgba(255,255,255,.04);color:var(--stone);border:1px solid var(--border)}
.pe-feat-del{width:18px;min-width:18px;height:18px;border-radius:3px;background:rgba(226,71,86,.08);border:1px solid rgba(226,71,86,.15);color:var(--red);font-size:9px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:background .2s}
.pe-feat-del:hover{background:rgba(226,71,86,.2)}
.pe-add-feat{font-size:11px;color:var(--gold);background:rgba(255,180,0,.05);border:1px dashed rgba(255,180,0,.2);border-radius:6px;padding:6px 12px;cursor:pointer;text-align:center;font-family:var(--fm);transition:background .2s}
.pe-add-feat:hover{background:rgba(255,180,0,.1)}
.pe-footer{padding:10px 20px;border-top:1px solid var(--border);display:flex;justify-content:space-between;align-items:center;gap:12px}
.pe-color-row{display:flex;gap:6px;align-items:center;flex-wrap:wrap}
.pe-color-opt{width:22px;height:22px;border-radius:50%;cursor:pointer;border:2px solid transparent;transition:all .2s}
.pe-color-opt.on{border-color:var(--white);transform:scale(1.2)}

/* ============================================================
   RESPONSIVE — Tablet (≤900px) & Mobile (≤600px)
   ============================================================ */

/* NAV */
@media(max-width:900px){
  nav{padding:0 20px}
  .nav-links{display:none}
  .btn-g{display:none}
  .btn-cta{display:none}
  .sa-indicator{display:none}
}
@media(max-width:1150px){
  .sa-indicator{display:none}
  .nav-links{gap:14px;font-size:13px}
  nav{padding:0 24px}
  .btn-g,.btn-cta{font-size:12px;padding:0 12px;height:30px}
}

/* CENTRADO DE TEXTOS en tablet y mobile */
@media(max-width:900px){
  .eyebrow{justify-content:center;text-align:center}
  .eyebrow::before{display:none}
  .stitle{text-align:center}
  .ssub{text-align:center;max-width:100%}
  .hero-title{text-align:center}
  .hero-sub{text-align:center}
  .hero-left{display:flex;flex-direction:column;align-items:center}
  .hero-badge{margin:0 auto 20px;display:inline-flex}
  .hero-actions{align-items:center}
  .hero-trust{text-align:center}
  .hero-bottom{align-items:center;text-align:center}
  .feat-wrap > div:first-child{text-align:center}
  .feat-wrap .ssub{text-align:center}
  .pricing-head{text-align:center}
  .test-head{text-align:center}
  .test-head .eyebrow,.test-head .stitle,.test-head .ssub{text-align:center}
  .tweet-text,.tweet-author{text-align:left}
  .spbar{text-align:center;justify-content:center}
  .spi{text-align:center;align-items:center}
  footer{align-items:center;text-align:center}
  .flinks{justify-content:center}
  .fc-title,.fc-desc{text-align:center}
  .fc{align-items:center}
  .fc-icon{margin:0 auto}
  .fc-pill{margin:12px auto 0;display:block;width:fit-content}
  .chat-grid > div:first-child{text-align:center;display:flex;flex-direction:column;align-items:center}
  .chat-grid .ssub{max-width:100%}
  .cp{justify-content:flex-start}
  .cpt{text-align:center}
}

/* HERO */
@media(max-width:900px){
  .hero{padding:56px 24px 40px}
  .hero-split{grid-template-columns:1fr;gap:40px;margin-bottom:40px}
  .hero-right{display:none}
  .hero-title{font-size:40px;letter-spacing:-1.4px}
  .hero-sub{font-size:14px}
}
@media(max-width:600px){
  .hero{padding:40px 16px 32px}
  .hero-title{font-size:30px;letter-spacing:-1px}
  .btn-hero,.btn-hero-o{font-size:13px;padding:11px 20px}
  .hero-actions{flex-direction:column;gap:8px;width:100%}
  .btn-hero,.btn-hero-o{width:100%;justify-content:center}
}

/* SECTIONS WIDTH & PADDING */
@media(max-width:900px){
  .sw{padding:56px 24px}
  .pricing-section{padding:56px 24px}
  .test-section{padding:56px 24px}
  .spbar{padding:20px 24px;gap:24px;flex-wrap:wrap;justify-content:center}
  footer{padding:28px 24px;flex-direction:column;gap:20px;align-items:center;text-align:center}
  .flinks{flex-wrap:wrap;gap:16px;justify-content:center}
}
@media(max-width:600px){
  .sw{padding:40px 16px}
  .pricing-section{padding:40px 16px}
  .test-section{padding:40px 16px}
  .spbar{padding:16px;gap:16px}
  footer{padding:24px 16px}
}

/* DASHBOARD PREVIEW */
@media(max-width:900px){
  .pgrid{grid-template-columns:repeat(2,1fr)}
  .prow2{grid-template-columns:1fr}
}
@media(max-width:600px){
  .pgrid{grid-template-columns:repeat(2,1fr);gap:5px}
}

/* FEATURES */
@media(max-width:900px){
  .feat-wrap{grid-template-columns:1fr;gap:20px;margin-bottom:28px}
  .feat-grid{grid-template-columns:repeat(2,1fr)}
  .stitle{font-size:30px}
}
@media(max-width:600px){
  .feat-grid{grid-template-columns:1fr}
  .fc{padding:20px}
}

/* CHAT */
@media(max-width:900px){
  .chat-grid{grid-template-columns:1fr;gap:36px}
  .chat-ui{max-width:100%}
}

/* PRICING PLANS */
@media(min-width:601px) and (max-width:900px){
  .plans-wrap{grid-template-columns:repeat(2,1fr)}
}
@media(max-width:600px){
  .plans-wrap{grid-template-columns:1fr}
  .toggle-wrap{margin-bottom:32px}
}

/* TESTIMONIALS */
@media(max-width:900px){
  .tweets-grid{grid-template-columns:1fr}
  .tweet.featured{grid-column:1}
}

/* STATS BAR */
@media(max-width:600px){
  .spbar{gap:12px}
  .spd{display:none}
  .spv{font-size:18px}
  .spl{font-size:11px}
}

/* SITE BUILDER */
@media(max-width:600px){
  .sb-toggle{bottom:12px;right:12px;font-size:10px;padding:6px 10px}
  .sb-body.on{flex-direction:column}
  .sb-row{min-width:100%}
}

/* HAMBURGER */
.ham-btn{display:none;flex-direction:column;gap:4px;cursor:pointer;padding:6px;border-radius:4px;transition:background .2s;background:transparent;border:none;flex-shrink:0}
.ham-btn:hover{background:rgba(255,255,255,.06)}
.ham-line{width:20px;height:1.5px;background:var(--white);border-radius:2px;transition:all .25s;display:block}
.ham-btn.open .ham-line:nth-child(1){transform:translateY(5.5px) rotate(45deg)}
.ham-btn.open .ham-line:nth-child(2){opacity:0}
.ham-btn.open .ham-line:nth-child(3){transform:translateY(-5.5px) rotate(-45deg)}
.nav-mobile{position:fixed;top:56px;left:0;right:0;background:rgba(8,8,9,.97);border-bottom:1px solid var(--border);backdrop-filter:blur(20px);padding:16px 20px;display:flex;flex-direction:column;gap:0;z-index:199;transform:translateY(-120%);transition:transform .28s cubic-bezier(.4,0,.2,1)}
.nav-mobile.open{transform:translateY(0)}
.nav-mobile-link{font-size:14px;color:var(--silver);padding:12px 0;border-bottom:1px solid var(--border);cursor:pointer;transition:color .2s}
.nav-mobile-link:last-child{border-bottom:none}
.nav-mobile-link:hover{color:var(--white)}
.nav-mobile-actions{display:flex;gap:8px;padding-top:12px}

/* LANG SELECTOR */
.lang-sel{display:flex;align-items:center;gap:2px;background:rgba(255,255,255,.04);border:1px solid var(--border);border-radius:5px;padding:2px;height:32px;box-sizing:border-box}
.lang-opt{font-size:10px;padding:4px 8px;border-radius:3px;cursor:pointer;color:var(--stone);font-family:var(--fm);font-weight:600;letter-spacing:.5px;transition:all .2s;background:transparent;border:none}
.lang-opt.on{background:var(--gold);color:var(--ink)}
.lang-opt:not(.on):hover{color:var(--white)}
/* LANG DROPDOWN (mobile) */
.lang-drop{display:none;position:relative}
.lang-drop-btn{font-size:10px;padding:4px 8px 4px 10px;border-radius:4px;cursor:pointer;font-family:var(--fm);font-weight:700;letter-spacing:.5px;background:var(--gold);color:var(--ink);border:none;display:flex;align-items:center;gap:4px;white-space:nowrap;flex-shrink:0}
.lang-drop-btn i{font-size:9px;transition:transform .2s;line-height:1}
.lang-drop-btn.open i{transform:rotate(180deg)}
.lang-drop-panel{position:absolute;top:calc(100% + 6px);right:0;background:rgba(10,10,10,.97);border:0.5px solid rgba(255,255,255,.1);border-radius:6px;padding:4px;display:flex;flex-direction:column;gap:1px;z-index:400;backdrop-filter:blur(20px);min-width:54px;box-shadow:0 8px 24px rgba(0,0,0,.6)}
.lang-drop-opt{font-size:10px;padding:7px 10px;border-radius:3px;cursor:pointer;color:var(--silver);font-family:var(--fm);font-weight:600;letter-spacing:.5px;transition:all .2s;background:transparent;border:none;text-align:center}
.lang-drop-opt:hover{color:var(--white);background:rgba(255,255,255,.06)}
.lang-drop-opt.on{color:var(--gold)}
@media(max-width:900px){
  .ham-btn{display:flex}
  .lang-sel{display:none}
  .lang-drop{display:flex}
}
/* BACK TO TOP */
.btt{position:fixed;bottom:28px;right:28px;z-index:500;width:46px;height:46px;border-radius:50%;border:none;cursor:pointer;display:flex;align-items:center;justify-content:center;opacity:0;transform:translateY(14px) scale(.8);pointer-events:none;transition:opacity .35s,transform .35s cubic-bezier(.34,1.56,.64,1),box-shadow .35s}
.btt.visible{opacity:1;transform:translateY(0) scale(1);pointer-events:auto}
.btt:hover{transform:translateY(-4px) scale(1.1);box-shadow:0 8px 28px rgba(255,180,0,.4)}
.btt:active{transform:scale(.94)}
.btt i{font-size:17px;color:#000;line-height:1}
`

type SBTexts = { heroTitle: string; heroSub: string; badge: string; cta1: string; cta2: string; proof: string }

const TICKER: Record<LangCode, { l: string; v: string; u?: string }[]> = {
  es: [
    { l: "Líneas activas", v: "134,820", u: "↑ 12%" },
    { l: "Tokens procesados", v: "48.2M" },
    { l: "Costo IA por chat", v: "$0.002 USD" },
    { l: "Pagos confirmados hoy", v: "12,480" },
    { l: "Uptime", v: "99.9%" },
    { l: "Resellers activos", v: "500+" },
  ],
  en: [
    { l: "Active lines", v: "134,820", u: "↑ 12%" },
    { l: "Tokens processed", v: "48.2M" },
    { l: "AI cost per chat", v: "$0.002 USD" },
    { l: "Payments confirmed today", v: "12,480" },
    { l: "Uptime", v: "99.9%" },
    { l: "Active resellers", v: "500+" },
  ],
  pt: [
    { l: "Linhas ativas", v: "134.820", u: "↑ 12%" },
    { l: "Tokens processados", v: "48,2M" },
    { l: "Custo IA por chat", v: "$0,002 USD" },
    { l: "Pagamentos confirmados hoje", v: "12.480" },
    { l: "Uptime", v: "99,9%" },
    { l: "Revendedores ativos", v: "500+" },
  ],
}

const FEATS: Record<LangCode, { icon: string; title: string; desc: string; pill: string; bg: string; bd: string; cl: string }[]> = {
  es: [
    { icon: "bi-hdd-stack", title: "CRM multi-servidor", desc: "xui.one y Xtream UI desde un panel unificado. Actúa sobre miles de líneas en segundos.", pill: "xui.one + Xtream UI", bg: "rgba(131,195,255,.08)", bd: "rgba(131,195,255,.15)", cl: "var(--blue)" },
    { icon: "bi-robot", title: "Agente IA 24/7", desc: "Un chat por reseller que atiende, cobra y activa cuentas. Prácticamente sin intervención.", pill: "DeepSeek + Otros Agentes", bg: "rgba(71,187,100,.08)", bd: "rgba(71,187,100,.15)", cl: "var(--green)" },
    { icon: "bi-graph-up", title: "Módulo financiero", desc: "Créditos, ventas, utilidades y proyecciones con multimoneda y detección de movimientos externos.", pill: "Multimoneda", bg: "rgba(255,180,0,.08)", bd: "rgba(255,180,0,.15)", cl: "var(--gold)" },
    { icon: "bi-telegram", title: "Notificaciones Telegram", desc: "Detecta vencimientos y envía recordatorios automáticos con enlace al chat de tu agente.", pill: "Telegram Bot", bg: "rgba(131,195,255,.08)", bd: "rgba(131,195,255,.15)", cl: "var(--blue)" },
    { icon: "bi-ticket-detailed", title: "Sistema de tickets", desc: "Escalación automática cuando un pago no se comprueba a tiempo. Con trazabilidad completa.", pill: "Escalación auto", bg: "rgba(226,71,86,.08)", bd: "rgba(226,71,86,.15)", cl: "var(--red)" },
    { icon: "bi-people", title: "Referidos y bonificaciones", desc: "Enlace de referido único. Por cada referido activo recibe tokens, mensajes o créditos de nuestro panel TiviFun.", pill: "Bonificaciones auto", bg: "rgba(71,187,100,.08)", bd: "rgba(71,187,100,.15)", cl: "var(--green)" },
  ],
  en: [
    { icon: "bi-hdd-stack", title: "Multi-server CRM", desc: "xui.one and Xtream UI from a unified panel. Act on thousands of lines in seconds.", pill: "xui.one + Xtream UI", bg: "rgba(131,195,255,.08)", bd: "rgba(131,195,255,.15)", cl: "var(--blue)" },
    { icon: "bi-robot", title: "AI Agent 24/7", desc: "One chat per reseller that handles, charges and activates accounts. Almost zero intervention.", pill: "DeepSeek + Other Agents", bg: "rgba(71,187,100,.08)", bd: "rgba(71,187,100,.15)", cl: "var(--green)" },
    { icon: "bi-graph-up", title: "Finance module", desc: "Credits, sales, profits and projections with multi-currency and external movement detection.", pill: "Multi-currency", bg: "rgba(255,180,0,.08)", bd: "rgba(255,180,0,.15)", cl: "var(--gold)" },
    { icon: "bi-telegram", title: "Telegram notifications", desc: "Detects expirations and sends automatic reminders with a link to your agent chat.", pill: "Telegram Bot", bg: "rgba(131,195,255,.08)", bd: "rgba(131,195,255,.15)", cl: "var(--blue)" },
    { icon: "bi-ticket-detailed", title: "Ticket system", desc: "Automatic escalation when a payment is not verified in time. With full traceability.", pill: "Auto escalation", bg: "rgba(226,71,86,.08)", bd: "rgba(226,71,86,.15)", cl: "var(--red)" },
    { icon: "bi-people", title: "Referrals & bonuses", desc: "Unique referral link. For each active referral receive tokens, messages or credits from TiviFun.", pill: "Auto bonuses", bg: "rgba(71,187,100,.08)", bd: "rgba(71,187,100,.15)", cl: "var(--green)" },
  ],
  pt: [
    { icon: "bi-hdd-stack", title: "CRM multi-servidor", desc: "xui.one e Xtream UI em um painel unificado. Atue em milhares de linhas em segundos.", pill: "xui.one + Xtream UI", bg: "rgba(131,195,255,.08)", bd: "rgba(131,195,255,.15)", cl: "var(--blue)" },
    { icon: "bi-robot", title: "Agente IA 24/7", desc: "Um chat por revendedor que atende, cobra e ativa contas. Praticamente sem intervenção.", pill: "DeepSeek + Outros Agentes", bg: "rgba(71,187,100,.08)", bd: "rgba(71,187,100,.15)", cl: "var(--green)" },
    { icon: "bi-graph-up", title: "Módulo financeiro", desc: "Créditos, vendas, lucros e projeções com multicurrency e detecção de movimentos externos.", pill: "Multicurrency", bg: "rgba(255,180,0,.08)", bd: "rgba(255,180,0,.15)", cl: "var(--gold)" },
    { icon: "bi-telegram", title: "Notificações Telegram", desc: "Detecta vencimentos e envia lembretes automáticos com link para o chat do seu agente.", pill: "Telegram Bot", bg: "rgba(131,195,255,.08)", bd: "rgba(131,195,255,.15)", cl: "var(--blue)" },
    { icon: "bi-ticket-detailed", title: "Sistema de tickets", desc: "Escalação automática quando um pagamento não é verificado a tempo. Com rastreabilidade completa.", pill: "Escalação auto", bg: "rgba(226,71,86,.08)", bd: "rgba(226,71,86,.15)", cl: "var(--red)" },
    { icon: "bi-people", title: "Indicações e bônus", desc: "Link de indicação único. Por cada indicação ativa receba tokens, mensagens ou créditos do TiviFun.", pill: "Bônus automáticos", bg: "rgba(71,187,100,.08)", bd: "rgba(71,187,100,.15)", cl: "var(--green)" },
  ],
}

const CHAT_BULLETS: Record<LangCode, { icon: string; title: string; desc: string; bg: string; bd: string; cl: string }[]> = {
  es: [
    { icon: "bi-eye", title: "Visión IA en comprobantes", desc: "detecta monto, banco y fecha desde fotos del cliente.", bg: "rgba(131,195,255,.1)", bd: "rgba(131,195,255,.2)", cl: "var(--blue)" },
    { icon: "bi-check-circle", title: "Tú confirmas por Telegram", desc: "responde CONFIRMAR #código y la línea se activa.", bg: "rgba(71,187,100,.1)", bd: "rgba(71,187,100,.2)", cl: "var(--green)" },
    { icon: "bi-shield-check", title: "Anti-abuso integrado", desc: "límites por IP, fingerprint y CAPTCHA incluidos.", bg: "rgba(255,180,0,.1)", bd: "rgba(255,180,0,.2)", cl: "var(--gold)" },
    { icon: "bi-translate", title: "Multilenguaje", desc: "detecta idioma del cliente y responde en ES, EN o PT.", bg: "rgba(131,195,255,.1)", bd: "rgba(131,195,255,.2)", cl: "var(--blue)" },
  ],
  en: [
    { icon: "bi-eye", title: "AI vision on receipts", desc: "detects amount, bank and date from client photos.", bg: "rgba(131,195,255,.1)", bd: "rgba(131,195,255,.2)", cl: "var(--blue)" },
    { icon: "bi-check-circle", title: "You confirm via Telegram", desc: "reply CONFIRM #code and the line activates.", bg: "rgba(71,187,100,.1)", bd: "rgba(71,187,100,.2)", cl: "var(--green)" },
    { icon: "bi-shield-check", title: "Built-in anti-abuse", desc: "IP limits, fingerprint and CAPTCHA included.", bg: "rgba(255,180,0,.1)", bd: "rgba(255,180,0,.2)", cl: "var(--gold)" },
    { icon: "bi-translate", title: "Multilingual", desc: "detects client language and responds in ES, EN or PT.", bg: "rgba(131,195,255,.1)", bd: "rgba(131,195,255,.2)", cl: "var(--blue)" },
  ],
  pt: [
    { icon: "bi-eye", title: "Visão IA em comprovantes", desc: "detecta valor, banco e data de fotos do cliente.", bg: "rgba(131,195,255,.1)", bd: "rgba(131,195,255,.2)", cl: "var(--blue)" },
    { icon: "bi-check-circle", title: "Você confirma pelo Telegram", desc: "responda CONFIRMAR #código e a linha é ativada.", bg: "rgba(71,187,100,.1)", bd: "rgba(71,187,100,.2)", cl: "var(--green)" },
    { icon: "bi-shield-check", title: "Anti-abuso integrado", desc: "limites por IP, fingerprint e CAPTCHA incluídos.", bg: "rgba(255,180,0,.1)", bd: "rgba(255,180,0,.2)", cl: "var(--gold)" },
    { icon: "bi-translate", title: "Multilíngue", desc: "detecta o idioma do cliente e responde em ES, EN ou PT.", bg: "rgba(131,195,255,.1)", bd: "rgba(131,195,255,.2)", cl: "var(--blue)" },
  ],
}

const STATS: Record<LangCode, { v: string; l: string }[]> = {
  es: [{ v: "★ 4.9", l: "Rating promedio" }, { v: "500+", l: "Resellers activos" }, { v: "12,480", l: "Pagos procesados" }, { v: "99.9%", l: "Uptime garantizado" }],
  en: [{ v: "★ 4.9", l: "Average rating" }, { v: "500+", l: "Active resellers" }, { v: "12,480", l: "Payments processed" }, { v: "99.9%", l: "Guaranteed uptime" }],
  pt: [{ v: "★ 4,9", l: "Avaliação média" }, { v: "500+", l: "Revendedores ativos" }, { v: "12.480", l: "Pagamentos processados" }, { v: "99,9%", l: "Uptime garantido" }],
}

const FEAT_COPY: Record<LangCode, { eyebrow: string; title: string; sub: string }> = {
  es: { eyebrow: "Características", title: "Deja de hacer todo\na mano", sub: "TiviHub reemplaza WhatsApp, hojas de cálculo y el panel original. Todo centralizado, automatizado y con IA." },
  en: { eyebrow: "Features", title: "Stop doing everything\nmanually", sub: "TiviHub replaces WhatsApp, spreadsheets and the original panel. Everything centralized, automated and AI-powered." },
  pt: { eyebrow: "Funcionalidades", title: "Pare de fazer tudo\nmanualmente", sub: "TiviHub substitui WhatsApp, planilhas e o painel original. Tudo centralizado, automatizado e com IA." },
}

const CHAT_COPY: Record<LangCode, { eyebrow: string; title: string; sub: string; online: string; placeholder: string }> = {
  es: { eyebrow: "Agente de ventas IA", title: "Tu vendedor que\nnunca descansa", sub: "Un enlace único por reseller. El agente atiende, da precios, entrega demos y entrega credenciales una vez confirmado el pago.", online: "En línea", placeholder: "Escribe un mensaje..." },
  en: { eyebrow: "AI Sales Agent", title: "Your salesperson who\nnever rests", sub: "One unique link per reseller. The agent handles inquiries, gives prices, delivers demos and sends credentials once payment is confirmed.", online: "Online", placeholder: "Type a message..." },
  pt: { eyebrow: "Agente de vendas IA", title: "Seu vendedor que\nnunca descansa", sub: "Um link único por revendedor. O agente atende, dá preços, entrega demos e envia credenciais após confirmação do pagamento.", online: "Disponível", placeholder: "Digite uma mensagem..." },
}

const TEST_COPY: Record<LangCode, { eyebrow: string; title: string; sub: string }> = {
  es: { eyebrow: "Testimonios", title: "Lo que dicen nuestros resellers", sub: "Más de 500 resellers en México, USA y Latinoamérica ya automatizaron su negocio." },
  en: { eyebrow: "Testimonials", title: "What our resellers say", sub: "Over 500 resellers in Mexico, USA and Latin America already automated their business." },
  pt: { eyebrow: "Depoimentos", title: "O que nossos revendedores dizem", sub: "Mais de 500 revendedores no México, EUA e América Latina já automatizaram seus negócios." },
}

const CTA_COPY: Record<LangCode, { title: string; sub: string; btn: string }> = {
  es: { title: "Listo para gestionar\ntu negocio IPTV?", sub: "Únete a los resellers que ya confían en TiviHub. Sin tarjeta de crédito requerida.", btn: "Comenzar gratis →" },
  en: { title: "Ready to manage\nyour IPTV business?", sub: "Join the resellers who already trust TiviHub. No credit card required.", btn: "Get started free →" },
  pt: { title: "Pronto para gerenciar\nseu negócio IPTV?", sub: "Junte-se aos revendedores que já confiam no TiviHub. Sem cartão de crédito necessário.", btn: "Começar grátis →" },
}

const FOOTER_COPY: Record<LangCode, { tagline: string; links: string[] }> = {
  es: { tagline: "El CRM para resellers de IPTV", links: ["Características", "Precios", "Testimonios", "Soporte", "Términos", "Privacidad"] },
  en: { tagline: "The CRM for IPTV resellers", links: ["Features", "Pricing", "Testimonials", "Support", "Terms", "Privacy"] },
  pt: { tagline: "O CRM para revendedores de IPTV", links: ["Funcionalidades", "Preços", "Depoimentos", "Suporte", "Termos", "Privacidade"] },
}

const SCROLL_LABEL: Record<LangCode, string> = { es: "Descubrir", en: "Discover", pt: "Descobrir" }

const DASH_MOCK: Record<LangCode, {
  cards: { l: string; v: string; s: string; cls: string }[]
  activity: string; viewAll: string
  events: { icon: string; cls: string; text: string; time: string }[]
  tokensLabel: string; msgsLabel: string
}> = {
  es: {
    cards: [
      { l: "Créditos", v: "248", s: "2 servidores", cls: "hero-mini-pmb" },
      { l: "Líneas activas", v: "134", s: "+12 este mes", cls: "hero-mini-pmg" },
      { l: "Utilidad", v: "$18k MXN", s: "Margen 75%", cls: "hero-mini-pmgold" },
      { l: "Vencen 48h", v: "23", s: "Requieren atención", cls: "hero-mini-pmr" },
    ],
    activity: "Actividad reciente", viewAll: "ver todo →",
    events: [
      { icon: "+", cls: "var(--green)", text: "Nueva línea — cliente_mx01", time: "5m" },
      { icon: "↻", cls: "var(--gold)", text: "Renovada vip_user09 — 3 meses", time: "1h" },
      { icon: "✓", cls: "var(--blue)", text: "Pago SPEI confirmado — $200 MXN", time: "2h" },
    ],
    tokensLabel: "Tokens IA", msgsLabel: "Msgs Telegram",
  },
  en: {
    cards: [
      { l: "Credits", v: "248", s: "2 servers", cls: "hero-mini-pmb" },
      { l: "Active lines", v: "134", s: "+12 this month", cls: "hero-mini-pmg" },
      { l: "Revenue", v: "$18k MXN", s: "75% margin", cls: "hero-mini-pmgold" },
      { l: "Expire 48h", v: "23", s: "Require attention", cls: "hero-mini-pmr" },
    ],
    activity: "Recent activity", viewAll: "view all →",
    events: [
      { icon: "+", cls: "var(--green)", text: "New line — cliente_mx01", time: "5m" },
      { icon: "↻", cls: "var(--gold)", text: "Renewed vip_user09 — 3 months", time: "1h" },
      { icon: "✓", cls: "var(--blue)", text: "SPEI payment confirmed — $200 MXN", time: "2h" },
    ],
    tokensLabel: "AI Tokens", msgsLabel: "Telegram Msgs",
  },
  pt: {
    cards: [
      { l: "Créditos", v: "248", s: "2 servidores", cls: "hero-mini-pmb" },
      { l: "Linhas ativas", v: "134", s: "+12 este mês", cls: "hero-mini-pmg" },
      { l: "Receita", v: "$18k MXN", s: "Margem 75%", cls: "hero-mini-pmgold" },
      { l: "Vencem 48h", v: "23", s: "Requerem atenção", cls: "hero-mini-pmr" },
    ],
    activity: "Atividade recente", viewAll: "ver tudo →",
    events: [
      { icon: "+", cls: "var(--green)", text: "Nova linha — cliente_mx01", time: "5m" },
      { icon: "↻", cls: "var(--gold)", text: "Renovada vip_user09 — 3 meses", time: "1h" },
      { icon: "✓", cls: "var(--blue)", text: "Pagamento SPEI confirmado — $200 MXN", time: "2h" },
    ],
    tokensLabel: "Tokens IA", msgsLabel: "Msgs Telegram",
  },
}

const CHAT_DEMO: Record<LangCode, {
  greeting: string; userMsg1: string
  botPrice: string; botPayInstr: string
  receiptFile: string; receiptBank: string; receiptDetected: string
  botConfirm: string; botCreds: string; botBye: string
}> = {
  es: {
    greeting: "¡Hola! Soy tiv-IA. ¿En qué puedo ayudarte? Planes, demos o renovaciones.",
    userMsg1: "Quiero el plan Full HD 1 mes, ¿cómo pago?",
    botPrice: "Full HD · 1 mes · ", botPayInstr: "Paga por CLABE u OXXO y envíame el comprobante aquí.",
    receiptFile: "comprobante_spei.jpg", receiptBank: "BBVA · 06/05/2025", receiptDetected: "$200 MXN detectado ✓",
    botConfirm: "✓ Pago recibido. Activando tu acceso ahora.", botCreds: "Aquí tus credenciales:", botBye: "¡Que disfrute su servicio, gracias!",
  },
  en: {
    greeting: "Hi! I'm tiv-IA. How can I help? Plans, demos or renewals.",
    userMsg1: "I want the Full HD 1 month plan, how do I pay?",
    botPrice: "Full HD · 1 month · ", botPayInstr: "Pay via bank transfer and send me the receipt here.",
    receiptFile: "payment_receipt.jpg", receiptBank: "BBVA · 06/05/2025", receiptDetected: "$200 MXN detected ✓",
    botConfirm: "✓ Payment received. Activating your access now.", botCreds: "Here are your credentials:", botBye: "Enjoy your service, thank you!",
  },
  pt: {
    greeting: "Olá! Sou tiv-IA. Como posso ajudar? Planos, demos ou renovações.",
    userMsg1: "Quero o plano Full HD 1 mês, como pago?",
    botPrice: "Full HD · 1 mês · ", botPayInstr: "Pague por transferência e envie o comprovante aqui.",
    receiptFile: "comprovante_pagamento.jpg", receiptBank: "BBVA · 06/05/2025", receiptDetected: "$200 MXN detectado ✓",
    botConfirm: "✓ Pagamento recebido. Ativando seu acesso agora.", botCreds: "Aqui suas credenciais:", botBye: "Aproveite o serviço, obrigado!",
  },
}


const INIT_TEXTS: Record<LangCode, SBTexts> = {
  es: {
    heroTitle: "El CRM que centraliza tu negocio IPTV",
    heroSub: "Gestiona clientes, vendedores y finanzas de multiples servicios en un solo lugar. Con un agente IA que atiende, cobra y activa cuentas mientras tu disfrutas de tu dia.",
    badge: "Compatible con xui.one · Xtream UI",
    cta1: "Empezar gratis — sin tarjeta",
    cta2: "Ver demo en vivo →",
    proof: "Únete a 500+ resellers que ya automatizaron su negocio IPTV",
  },
  en: {
    heroTitle: "The CRM that centralizes your IPTV business",
    heroSub: "Manage clients, vendors and finances across multiple services in one place. With an AI agent that handles, charges and activates accounts while you enjoy your day.",
    badge: "Compatible with xui.one · Xtream UI",
    cta1: "Start free — no credit card",
    cta2: "Watch live demo →",
    proof: "Join 500+ resellers who have already automated their IPTV business",
  },
  pt: {
    heroTitle: "O CRM que centraliza seu negócio IPTV",
    heroSub: "Gerencie clientes, vendedores e finanças de múltiplos serviços em um só lugar. Com um agente IA que atende, cobra e ativa contas enquanto você aproveita seu dia.",
    badge: "Compatível com xui.one · Xtream UI",
    cta1: "Começar grátis — sem cartão",
    cta2: "Ver demo ao vivo →",
    proof: "Junte-se a 500+ revendedores que já automatizaram seu negócio IPTV",
  },
}

const NAV_LINKS: Record<LangCode, { feat: string; agent: string; pricing: string; docs: string; login: string; cta: string }> = {
  es: { feat: "Características", agent: "Agente IA", pricing: "Precios", docs: "Testimonios", login: "Iniciar sesión", cta: "Comenzar gratis" },
  en: { feat: "Features", agent: "AI Agent", pricing: "Pricing", docs: "Testimonials", login: "Sign in", cta: "Get started" },
  pt: { feat: "Funcionalidades", agent: "Agente IA", pricing: "Preços", docs: "Depoimentos", login: "Iniciar sessão", cta: "Começar grátis" },
}

function withHighlight(text: string, word: string) {
  const idx = text.toLowerCase().indexOf(word.toLowerCase())
  if (idx === -1) return <>{text}</>
  return <>{text.slice(0, idx)}<span className="highlight">{text.slice(idx, idx + word.length)}</span>{text.slice(idx + word.length)}</>
}



export default function LandingPage() {
  const router = useRouter()
  const [wideScreen, setWideScreen] = useState(true)
  const [lang, setLang] = useState<LangCode>('es')
  const [menuOpen, setMenuOpen] = useState(false)
  const [bttVisible, setBttVisible] = useState(false)
  const [langDropOpen, setLangDropOpen] = useState(false)
  const [sbLang, setSbLang] = useState<LangCode>('es')
  const [saMode, setSaMode] = useState(false)
  const [sbOpen, setSbOpen] = useState(false)
  const [sbTab, setSbTab] = useState("seo")
  const [seoData, setSeoData] = useState({
    siteTitle: 'TiviHub - CRM para resellers IPTV',
    description: 'Plataforma SaaS CRM para resellers de servicios IPTV. Gestiona clientes, líneas, finanzas y automatiza con IA.',
    keywords: 'IPTV, CRM, reseller IPTV, gestión IPTV, SaaS IPTV',
    ogTitle: 'TiviHub - CRM para resellers IPTV',
    ogDescription: 'Gestiona tu negocio IPTV con facturación, chat IA y automatización.',
    ogImage: 'https://tivihub.com/og-image.png',
    gaId: '',
    gtmId: '',
  })
  const [logoData, setLogoData] = useState({ text: 'TiviHub', imgUrl: '' })
  const [annual, setAnnual] = useState(false)
  const [texts, setTexts] = useState<Record<LangCode, SBTexts>>(INIT_TEXTS)
  const [editHint, setEditHint] = useState(false)
  const [colors, setColors] = useState({ gold: '#ffb400', blue: '#83c3ff', green: '#47bb64', red: '#e24756', bg: '#000000', card: '#111111' })
  const [plans, setPlans] = useState<LandingPlan[]>([])
  const [planEditorOpen, setPlanEditorOpen] = useState(false)
  const [editPlanIdx, setEditPlanIdx] = useState(0)
  const [peditLang, setPeditLang] = useState<LangCode>('es')

  const canvasRef = useRef<HTMLCanvasElement>(null)
  const heroTitleRef = useRef<HTMLHeadingElement>(null)
  const [heroTBOpen, setHeroTBOpen] = useState(false)
  const [heroGrad, setHeroGrad] = useState<string | null>(null)
  const HERO_GRAD_DEFAULT = 'linear-gradient(160deg,#fff 0%,#ffb400 60%,#fffbe6 100%)'
  const mkGradSpan = (word: string) => `<span style="background:${HERO_GRAD_DEFAULT};-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent">${word}</span>`
  const [heroHTML, setHeroHTML] = useState<Record<LangCode, string>>({
    es: `El CRM que ${mkGradSpan('centraliza')} tu negocio IPTV`,
    en: `The CRM that ${mkGradSpan('centralizes')} your IPTV business`,
    pt: `O CRM que ${mkGradSpan('centraliza')} seu negócio IPTV`,
  })

  const scrollTo = (id: string) => {
    setMenuOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const HERO_GRADS = [
    { key: 'blue', g: 'linear-gradient(160deg,#ffffff 0%,#d8ecf8 30%,#b6d9fc 55%,#9da7ba 100%)' },
    { key: 'gold', g: 'linear-gradient(160deg,#fff 0%,#ffb400 60%,#fffbe6 100%)' },
    { key: 'fire', g: 'linear-gradient(160deg,#ffb400 0%,#ff6b35 55%,#ff0040 100%)' },
    { key: 'purple', g: 'linear-gradient(160deg,#e8d5ff 0%,#a78bfa 50%,#7c3aed 100%)' },
  ]

  // Sync SEO fields to document head in real time (SA mode preview)
  useEffect(() => {
    if (!seoData.siteTitle) return
    document.title = seoData.siteTitle
    const setMeta = (sel: string, attr: string, val: string) => {
      let el = document.querySelector<HTMLMetaElement>(sel)
      if (!el) { el = document.createElement('meta'); document.head.appendChild(el) }
      el.setAttribute(attr, val)
    }
    setMeta('meta[name="description"]', 'content', seoData.description)
    setMeta('meta[name="keywords"]', 'content', seoData.keywords)
    setMeta('meta[property="og:title"]', 'content', seoData.ogTitle)
    setMeta('meta[property="og:description"]', 'content', seoData.ogDescription)
    setMeta('meta[property="og:image"]', 'content', seoData.ogImage)
  }, [seoData])

  const updatePlan = (i: number, key: string, val: unknown) => setPlans(ps => ps.map((pl, idx) => idx === i ? { ...pl, [key]: val } : pl))
  const updatePlanML = (i: number, key: 'desc' | 'btn' | 'badge', lg: LangCode, val: string) => setPlans(ps => ps.map((pl, idx) => idx === i ? { ...pl, [key]: { ...pl[key], [lg]: val } } : pl))
  const updateFeat = (pi: number, fi: number, key: string, val: unknown) => setPlans(ps => ps.map((pl, idx) => idx === pi ? { ...pl, features: pl.features.map((f, j) => j === fi ? { ...f, [key]: val } : f) } : pl))
  const updateFeatML = (pi: number, fi: number, lg: LangCode, val: string) => setPlans(ps => ps.map((pl, idx) => idx === pi ? { ...pl, features: pl.features.map((f, j) => j === fi ? { ...f, t: { ...f.t, [lg]: val } } : f) } : pl))
  const removeFeat = (pi: number, fi: number) => setPlans(ps => ps.map((pl, idx) => idx === pi ? { ...pl, features: pl.features.filter((_, j) => j !== fi) } : pl))
  const addFeat = (pi: number) => setPlans(ps => ps.map((pl, idx) => idx === pi ? { ...pl, features: [...pl.features, { t: { es: 'Nueva característica', en: 'New feature', pt: 'Novo recurso' }, ok: true, tag: '', tagStyle: '' as const }] } : pl))
  const onEditStart = () => { setEditHint(true); setTimeout(() => setEditHint(false), 2500) }

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    let animId: number
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight }
    resize()
    window.addEventListener('resize', resize)
    const COUNT = 72
    type P = { x: number; y: number; vx: number; vy: number; r: number; a: number }
    const pts: P[] = Array.from({ length: COUNT }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - .5) * .28,
      vy: (Math.random() - .5) * .28,
      r: Math.random() * 1.4 + .4,
      a: Math.random(),
    }))
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      for (const p of pts) {
        p.x += p.vx; p.y += p.vy
        if (p.x < 0) p.x = canvas.width
        if (p.x > canvas.width) p.x = 0
        if (p.y < 0) p.y = canvas.height
        if (p.y > canvas.height) p.y = 0
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(186,215,247,${p.a * .55})`
        ctx.fill()
      }
      const LINK = 130
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x
          const dy = pts[i].y - pts[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < LINK) {
            const alpha = (1 - dist / LINK) * .12
            ctx.beginPath()
            ctx.moveTo(pts[i].x, pts[i].y)
            ctx.lineTo(pts[j].x, pts[j].y)
            ctx.strokeStyle = `rgba(186,215,247,${alpha})`
            ctx.lineWidth = .5
            ctx.stroke()
          }
        }
      }
      animId = requestAnimationFrame(draw)
    }
    draw()
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize) }
  }, [])

  useEffect(() => {
    const bl = navigator.language.slice(0, 2).toLowerCase()
    if (bl === 'pt') setLang('pt')
    else if (bl === 'en') setLang('en')
    else setLang('es')
  }, [])

  useEffect(() => { setPlans(getPlans()) }, [])

  useEffect(() => {
    const check = () => {
      const wide = window.innerWidth > 900
      setWideScreen(wide)
      if (wide) setMenuOpen(false)
    }
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  useEffect(() => {
    const onScroll = () => {
      const scrolled = window.scrollY
      const nearBottom = window.scrollY + window.innerHeight >= document.body.scrollHeight - 120
      setBttVisible(scrolled > 400 && !nearBottom)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add("revealed"); io.unobserve(e.target) }
      }),
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    )
    document.querySelectorAll(".reveal").forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const r = document.documentElement.style
    r.setProperty('--gold', colors.gold)
    r.setProperty('--blue', colors.blue)
    r.setProperty('--green', colors.green)
    r.setProperty('--red', colors.red)
    r.setProperty('--ink', colors.bg)
    r.setProperty('--card', colors.card)
  }, [colors])

  useEffect(() => {
    if (!saMode) {
      document.querySelectorAll('[data-sb]').forEach(el => {
        el.removeAttribute('contenteditable')
        el.removeAttribute('data-sb')
      })
      return
    }
    const ST = new Set(['INPUT','TEXTAREA','SELECT','SCRIPT','STYLE','LINK','HR','I','SVG','PATH','IMG','BUTTON'])
    const SC = ['hero-badge-dot','sa-dot','pdot','scroll-arrow','hero-mini-bar-track','hero-mini-bar-fill',
      'sb-tab','sb-label','sb-input','sb-color','sb-title','sb-header','sb-toggle','sa-indicator',
      'cuisend','cuifield','highlight','hero-title','plan-price-wrap','plan-curr','plan-num','plan-per',
      'pe-tab','pe-feat-ok','pe-feat-tag','pe-feat-del','pe-add-feat','pe-input','pe-label','pe-color-opt',
      'edit-plans-btn','toggle-wrap','hero-actions','pe-panel','pe-overlay']
    const IL = new Set(['STRONG','EM','B','U','A','SMALL','CODE','MARK','SPAN','BR','WBR'])
    const walk = (el: Element) => {
      if (ST.has(el.tagName)) return
      if (SC.some(c => el.classList.contains(c))) return
      if (el.hasAttribute('contenteditable') || el.hasAttribute('data-sb')) return
      const directText = Array.from(el.childNodes).some(n => n.nodeType === 3 && (n.textContent?.trim() ?? '').length > 0)
      const isLeaf = el.children.length === 0
      const inlineOnly = Array.from(el.children).every(c => IL.has(c.tagName) || ST.has(c.tagName))
      if (directText && (isLeaf || inlineOnly)) {
        el.setAttribute('contenteditable', 'true')
        el.setAttribute('data-sb', 'true')
      } else {
        Array.from(el.children).forEach(c => walk(c as Element))
      }
    }
    walk(document.body)
  }, [saMode])

  return (
    <>
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" />
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Syne:wght@700;800&family=JetBrains+Mono:wght@400;500&display=swap" />
      <style>{CSS}</style>
      {/* Particle canvas */}
      <canvas ref={canvasRef} className="hero-canvas" />
      {/* Dot grid background */}
      <div style={{ position: "fixed", top: 0, left: 0, right: 0, height: "100vh", zIndex: 0, pointerEvents: "none", backgroundImage: "radial-gradient(rgba(255,255,255,.028) 1px,transparent 1px)", backgroundSize: "28px 28px", WebkitMaskImage: "radial-gradient(ellipse 80% 55% at 50% 0%,black 0%,transparent 100%)", maskImage: "radial-gradient(ellipse 80% 55% at 50% 0%,black 0%,transparent 100%)" }} />
      <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, zIndex: 0, pointerEvents: "none", backgroundImage: GRAIN_BG, opacity: 0.3, animation: "grain .5s steps(2) infinite" }} />
      {editHint && <div className="edit-hint">✏ Haz clic en cualquier texto para editarlo</div>}
      <div style={{ position: "relative", zIndex: 1 }}>

        {/* NAV */}
        <nav>
          <div className="nav-logo">{logoData.imgUrl ? <img src={logoData.imgUrl} alt={logoData.text} style={{ height: 28, objectFit: 'contain' }} /> : <>{logoData.text.slice(0,-3)}<span style={{ color: 'var(--gold)' }}>{logoData.text.slice(-3)}</span></>}</div>
          <div className="nav-links">
            <span className="nav-link" onClick={() => scrollTo('features')}>{NAV_LINKS[lang].feat}</span>
            <span className="nav-link" onClick={() => scrollTo('agent')}>{NAV_LINKS[lang].agent}</span>
            <span className="nav-link" onClick={() => scrollTo('pricing')}>{NAV_LINKS[lang].pricing}</span>
            <span className="nav-link" onClick={() => scrollTo('testimonials')}>{NAV_LINKS[lang].docs}</span>
          </div>
          <div className="nav-r">
            {/* Desktop lang selector */}
            <div className="lang-sel">
              {(['es', 'en', 'pt'] as LangCode[]).map(l => (
                <button key={l} className={"lang-opt" + (lang === l ? " on" : "")} onClick={() => setLang(l)}>{l.toUpperCase()}</button>
              ))}
            </div>
            {/* Mobile lang dropdown */}
            <div className="lang-drop">
              <button className={"lang-drop-btn" + (langDropOpen ? " open" : "")} onClick={() => setLangDropOpen(!langDropOpen)}>
                {lang.toUpperCase()} <i className="bi-chevron-down" />
              </button>
              {langDropOpen && (
                <div className="lang-drop-panel">
                  {(['es', 'en', 'pt'] as LangCode[]).map(l => (
                    <button key={l} className={"lang-drop-opt" + (lang === l ? " on" : "")} onClick={() => { setLang(l); setLangDropOpen(false) }}>{l.toUpperCase()}</button>
                  ))}
                </div>
              )}
            </div>
            <div className="sa-indicator" onClick={() => { setSaMode(!saMode); if (saMode) setSbOpen(false) }}>
              <div className="sa-dot" />
              <span>{saMode ? "Modo SA activo" : "Modo Super Admin"}</span>
            </div>
            <button className="btn-g" onClick={() => router.push("/login")}>{NAV_LINKS[lang].login}</button>
            <button className="btn-cta" onClick={() => router.push("/register")}>{NAV_LINKS[lang].cta}</button>
            <button className={"ham-btn" + (menuOpen ? " open" : "")} onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
              <span className="ham-line" />
              <span className="ham-line" />
              <span className="ham-line" />
            </button>
          </div>
        </nav>

        {/* MOBILE MENU */}
        <div className={"nav-mobile" + (menuOpen ? " open" : "")}>
          <div className="nav-mobile-link" onClick={() => scrollTo('features')}>{NAV_LINKS[lang].feat}</div>
          <div className="nav-mobile-link" onClick={() => scrollTo('agent')}>{NAV_LINKS[lang].agent}</div>
          <div className="nav-mobile-link" onClick={() => scrollTo('pricing')}>{NAV_LINKS[lang].pricing}</div>
          <div className="nav-mobile-link" onClick={() => scrollTo('testimonials')}>{NAV_LINKS[lang].docs}</div>
          <div className="nav-mobile-link" onClick={() => { setMenuOpen(false); router.push('/login') }}>{NAV_LINKS[lang].login}</div>
          <div className="nav-mobile-actions">
            <button className="btn-cta" style={{ flex: 1, fontSize: '13px', padding: '7px 18px' }} onClick={() => { setMenuOpen(false); router.push('/register') }}>{NAV_LINKS[lang].cta}</button>
          </div>
        </div>

        {/* HERO */}
        <section className="hero">
          <div className="hero-split">
            {/* LEFT: texto */}
            <div className="hero-left">
              <div className="hero-badge"><div className="hero-badge-dot" /><span
                contentEditable={saMode || undefined}
                suppressContentEditableWarning
                onFocus={saMode ? onEditStart : undefined}
                onBlur={saMode ? (e) => { const v = e.currentTarget.textContent || ""; setTexts(t => ({ ...t, [sbLang]: { ...t[sbLang], badge: v } })) } : undefined}
              >{texts[lang].badge}</span></div>
              <div className="hero-tb-wrap">
                {saMode && heroTBOpen && (
                  <div className="hero-tb" onMouseDown={e => e.preventDefault()}>
                    <button className="hero-tb-btn" title="Negrita" onMouseDown={() => document.execCommand('bold')}><strong>B</strong></button>
                    <button className="hero-tb-btn" title="Cursiva" onMouseDown={() => document.execCommand('italic')}><em>I</em></button>
                    <button className="hero-tb-btn" title="Subrayado ondulado" onMouseDown={e => {
                      e.preventDefault()
                      const sel = window.getSelection()
                      if (!sel || sel.isCollapsed) return
                      const range = sel.getRangeAt(0)
                      const anchor = range.commonAncestorContainer
                      const el = anchor.nodeType === 3 ? (anchor as Text).parentElement : anchor as HTMLElement
                      // Toggle off
                      const hwEl = el?.closest<HTMLElement>('.hw')
                      if (hwEl) {
                        const parent = hwEl.parentNode!
                        while (hwEl.firstChild) parent.insertBefore(hwEl.firstChild, hwEl)
                        parent.removeChild(hwEl)
                        return
                      }
                      // Pick stroke color: prefer color from nearest gradient span, else computed color
                      // NOTE: browsers normalize hex to rgb() in style values, so we parse rgb() too
                      const rgbToHex = (r: string, g: string, b: string) =>
                        '#' + [r,g,b].map(n => (+n).toString(16).padStart(2,'0')).join('')
                      const extractColors = (s: string) => {
                        const hex = s.match(/#[0-9a-fA-F]{3,8}/g) || []
                        const rgb = [...s.matchAll(/rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)/g)]
                          .map(m => rgbToHex(m[1], m[2], m[3]))
                        return [...hex, ...rgb]
                      }
                      let stroke = '#ffffff'
                      const gradParent = el?.closest<HTMLElement>('[style*="background-clip"]')
                      if (gradParent) {
                        const gradStr = gradParent.style.backgroundImage || gradParent.style.background || ''
                        const cols = extractColors(gradStr)
                        if (cols.length) stroke = cols[Math.floor(cols.length / 2)]
                      } else {
                        const cs = el ? getComputedStyle(el) : null
                        const raw = cs?.color ?? ''
                        const m = raw.match(/\d+/g)
                        if (m && m.length >= 3) stroke = rgbToHex(m[0], m[1], m[2])
                      }
                      // Wrap selection in .hw span via direct DOM (no execCommand — preserves gradient inline styles)
                      const hwSpan = document.createElement('span')
                      hwSpan.className = 'hw'
                      try {
                        range.surroundContents(hwSpan)
                      } catch {
                        const fragment = range.extractContents()
                        hwSpan.appendChild(fragment)
                        range.insertNode(hwSpan)
                      }
                      const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='24' height='5' viewBox='0 0 24 5'><path d='M0,2.5 C4,0 8,0 12,2.5 C16,5 20,5 24,2.5' stroke='${stroke}' stroke-width='.6' fill='none'/></svg>`
                      hwSpan.style.backgroundImage = `url("data:image/svg+xml;base64,${btoa(svg)}")`
                      hwSpan.style.backgroundRepeat = 'repeat-x'
                      hwSpan.style.backgroundPosition = '0 100%'
                      hwSpan.style.backgroundSize = '24px 5px'
                    }}><span className="hw" style={{ paddingBottom: '1px' }}>U</span></button>
                    <button className="hero-tb-btn" title="Tachado" onMouseDown={() => document.execCommand('strikeThrough')}><span style={{ textDecoration: 'line-through' }}>S</span></button>
                    <div className="hero-tb-sep" />
                    {['#ffffff', '#ffb400', '#83c3ff', '#47bb64', '#e24756', '#a78bfa'].map(c => (
                      <div key={c} className="hero-tb-swatch" style={{ background: c }} title={c}
                        onMouseDown={e => {
                          e.preventDefault()
                          const sel = window.getSelection()
                          if (!sel || sel.isCollapsed) return
                          const html = Array.from(sel.getRangeAt(0).cloneContents().childNodes).reduce((a, n) => {
                            const tmp = document.createElement('div'); tmp.appendChild(n.cloneNode(true)); return a + tmp.innerHTML
                          }, '') || sel.toString()
                          document.execCommand('insertHTML', false, `<span style="color:${c};-webkit-text-fill-color:${c}">${html}</span>`)
                        }} />
                    ))}
                    <div className="hero-tb-sep" />
                    {HERO_GRADS.map(({ key, g }) => (
                      <div key={key} className={"hero-tb-grad" + (heroGrad === g ? " on" : "")} style={{ background: g }} title="Gradiente preestablecido"
                        onMouseDown={e => {
                          e.preventDefault()
                          const sel = window.getSelection()
                          if (!sel || sel.isCollapsed) return
                          const html = Array.from(sel.getRangeAt(0).cloneContents().childNodes).reduce((a, n) => {
                            const tmp = document.createElement('div'); tmp.appendChild(n.cloneNode(true)); return a + tmp.innerHTML
                          }, '') || sel.toString()
                          document.execCommand('insertHTML', false, `<span style="background:${g};-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent">${html}</span>`)
                          setHeroGrad(g)
                        }} />
                    ))}
                    <div className="hero-tb-sep" />
                    <button className="hero-tb-btn" title="Limpiar formato" style={{ fontSize: '11px', color: 'var(--stone)' }}
                      onMouseDown={e => { e.preventDefault(); setHeroGrad(null); document.execCommand('removeFormat') }}>✕</button>
                    <div className="hero-tb-sep" />
                    <button className="hero-tb-btn" title="Guardar cambios" style={{ fontSize: '11px', color: 'var(--green)', width: 'auto', padding: '0 8px', fontWeight: 600 }}
                      onMouseDown={e => {
                        e.preventDefault()
                        if (!heroTitleRef.current) return
                        const html = heroTitleRef.current.innerHTML
                        setHeroHTML(h => ({ ...h, [sbLang]: html }))
                        setTexts(t => ({ ...t, [sbLang]: { ...t[sbLang], heroTitle: heroTitleRef.current!.textContent || '' } }))
                      }}>✓ Ok</button>
                  </div>
                )}
                {!saMode && (
                  <h1 className="hero-title" dangerouslySetInnerHTML={{ __html: heroHTML[lang] }} />
                )}
                {saMode && (
                  <h1 key={`hero-sa-${sbLang}`} ref={(el) => {
                      (heroTitleRef as React.MutableRefObject<HTMLHeadingElement | null>).current = el
                      if (el && !el.dataset.seeded) {
                        el.innerHTML = heroHTML[sbLang] || texts[sbLang].heroTitle
                        el.dataset.seeded = '1'
                      }
                    }}
                    className="hero-title"
                    contentEditable
                    suppressContentEditableWarning
                    onFocus={() => { onEditStart(); setHeroTBOpen(true) }}
                    onBlur={() => {
                      setHeroTBOpen(false)
                      if (heroTitleRef.current) {
                        const html = heroTitleRef.current.innerHTML
                        setHeroHTML(h => ({ ...h, [sbLang]: html }))
                        setTexts(t => ({ ...t, [sbLang]: { ...t[sbLang], heroTitle: heroTitleRef.current!.textContent || '' } }))
                      }
                    }}
                  />
                )}
              </div>
              <p className="hero-sub"
                contentEditable={saMode || undefined}
                suppressContentEditableWarning
                onFocus={saMode ? onEditStart : undefined}
                onBlur={saMode ? (e) => { const v = e.currentTarget.textContent || ""; setTexts(t => ({ ...t, [sbLang]: { ...t[sbLang], heroSub: v } })) } : undefined}
              >{texts[lang].heroSub}</p>
            </div>
            {/* RIGHT: mini dashboard */}
            <div className="hero-right">
              <div className="hero-mini-wrap">
                <div className="hero-mini">
                  <div className="hero-mini-tb">
                    <div className="pdot" style={{ background: "#e24756" }} />
                    <div className="pdot" style={{ background: "#ffb400" }} />
                    <div className="pdot" style={{ background: "#47bb64" }} />
                    <div className="hero-mini-url">app.tivihub.com/dashboard</div>
                  </div>
                  <div className="hero-mini-grid">
                    {DASH_MOCK[lang].cards.map((c, i) => (
                      <div key={i} className={"hero-mini-pm " + c.cls}><div className="hero-mini-pml">{c.l}</div><div className="hero-mini-pmv">{c.v}</div><div className="hero-mini-pms">{c.s}</div></div>
                    ))}
                  </div>
                  <div className="hero-mini-activity">
                    <div className="hero-mini-pc">
                      <div className="hero-mini-pch">{DASH_MOCK[lang].activity} <span className="hero-mini-pca">{DASH_MOCK[lang].viewAll}</span></div>
                      {DASH_MOCK[lang].events.map((a, i) => (
                        <div key={i} className="hero-mini-pcrow">
                          <span style={{ color: a.cls, fontWeight: 600 }}>{a.icon}</span>
                          <span className="hero-mini-pcn">{a.text}</span>
                          <span className="hero-mini-pctime">{a.time}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="hero-mini-bar">
                    <div className="hero-mini-bar-item">
                      <div className="hero-mini-bar-label"><span>{DASH_MOCK[lang].tokensLabel}</span><span style={{ color: "var(--gold)" }}>1.6M / 2M</span></div>
                      <div className="hero-mini-bar-track"><div className="hero-mini-bar-fill" style={{ width: "80%", background: "#EF9F27" }} /></div>
                    </div>
                    <div className="hero-mini-bar-item" style={{ marginBottom: 0 }}>
                      <div className="hero-mini-bar-label"><span>{DASH_MOCK[lang].msgsLabel}</span><span>43 / 100</span></div>
                      <div className="hero-mini-bar-track"><div className="hero-mini-bar-fill" style={{ width: "43%", background: "var(--blue)" }} /></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* BOTTOM: centrado */}
          <div className="hero-bottom">
            <div className="hero-actions">
              <button className="btn-hero"
                onClick={saMode ? undefined : () => router.push("/register")}
                contentEditable={saMode || undefined}
                suppressContentEditableWarning
                onFocus={saMode ? onEditStart : undefined}
                onBlur={saMode ? (e) => setTexts(t => ({ ...t, [sbLang]: { ...t[sbLang], cta1: e.currentTarget.textContent || "" } })) : undefined}
              >{texts[lang].cta1}</button>
              <button className="btn-hero-o"
                contentEditable={saMode || undefined}
                suppressContentEditableWarning
                onFocus={saMode ? onEditStart : undefined}
                onBlur={saMode ? (e) => setTexts(t => ({ ...t, [sbLang]: { ...t[sbLang], cta2: e.currentTarget.textContent || "" } })) : undefined}
              >{texts[lang].cta2}</button>
            </div>
            <div className="hero-trust"
              contentEditable={saMode || undefined}
              suppressContentEditableWarning
              onFocus={saMode ? onEditStart : undefined}
              onBlur={saMode ? (e) => setTexts(t => ({ ...t, [sbLang]: { ...t[sbLang], proof: e.currentTarget.textContent || "" } })) : undefined}
            >{texts[lang].proof}</div>
            <div className="scroll-indicator" onClick={() => (document.querySelector(".ticker-wrap") as HTMLElement)?.scrollIntoView({ behavior: "smooth" })}>
              <span>{SCROLL_LABEL[lang]}</span>
              <span className="scroll-arrow"><i className="bi-chevron-down" /></span>
            </div>
          </div>
        </section>

        {/* TICKER */}
        <div className="ticker-wrap">
          <div className="ticker">
            {[...TICKER[lang], ...TICKER[lang]].map((ti, i) => (
              <div key={i} className="ti">
                <span>{ti.l}</span><span className="tv">{ti.v}</span>
                {ti.u && <span className="tu">{ti.u}</span>}
              </div>
            ))}
          </div>
        </div>

        {/* FEATURES */}
        <section id="features" className="sw reveal">
          <div className="feat-wrap">
            <div>
              <div className="eyebrow">{FEAT_COPY[lang].eyebrow}</div>
              <h2 className="stitle">{FEAT_COPY[lang].title.split('\n').map((l, i) => <span key={i}>{l}{i === 0 && <br />}</span>)}</h2>
            </div>
            <div className="ssub">{FEAT_COPY[lang].sub}</div>
          </div>
          <div className="feat-grid">
            {FEATS[lang].map((f, i) => (
              <div key={i} className="fc">
                <div className="fc-icon" style={{ background: f.bg, border: "1px solid " + f.bd, color: f.cl }}><i className={f.icon} /></div>
                <div className="fc-title">{f.title}</div>
                <div className="fc-desc">{f.desc}</div>
                <div className="fc-pill" style={{ background: f.bg, color: f.cl, border: "1px solid " + f.bd }}>{f.pill}</div>
              </div>
            ))}
          </div>
        </section>

        {/* CHAT */}
        <div style={{ borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)", background: "var(--graphite)" }}>
          <section id="agent" className="sw reveal">
            <div className="chat-grid">
              <div>
                <div className="eyebrow">{CHAT_COPY[lang].eyebrow}</div>
                <h2 className="stitle" style={{ fontSize: 34, marginBottom: 16 }}>{CHAT_COPY[lang].title.split('\n').map((l, i) => <span key={i}>{l}{i === 0 && <br />}</span>)}</h2>
                <p className="ssub" style={{ fontSize: 14, marginBottom: 28, maxWidth: 400 }}>{CHAT_COPY[lang].sub}</p>
                {CHAT_BULLETS[lang].map((cf, i) => (
                  <div key={i} className="cp">
                    <div className="cpd" style={{ background: cf.bg, border: "1px solid " + cf.bd, color: cf.cl }}><i className={cf.icon} /></div>
                    <div className="cpt"><strong>{cf.title}</strong> — {cf.desc}</div>
                  </div>
                ))}
              </div>
              <div className="chat-ui">
                <div className="cuitop">
                  <div className="cuiav">tA</div>
                  <div><div style={{ fontSize: 12, fontWeight: 500 }}>tiv-IA</div><div style={{ fontSize: 10, color: "var(--silver)" }}>StreamMX Premium</div></div>
                  <div className="cuistat">{CHAT_COPY[lang].online}</div>
                </div>
                <div className="cuimsgs">
                  <div className="mai">{CHAT_DEMO[lang].greeting}</div>
                  <div className="muser">{CHAT_DEMO[lang].userMsg1}</div>
                  <div className="mai">{CHAT_DEMO[lang].botPrice}<span style={{ color: "var(--blue)", fontFamily: "var(--fm)" }}>$200 MXN</span><br /><br />{CHAT_DEMO[lang].botPayInstr}</div>
                  <div className="muser">
                    <div className="comp-mini">
                      <div className="cimg"><i className="bi-file-earmark-image" style={{ marginRight: 4 }} /> {CHAT_DEMO[lang].receiptFile}</div>
                      <div className="cbody"><span>{CHAT_DEMO[lang].receiptBank}</span><div className="cok">{CHAT_DEMO[lang].receiptDetected}</div></div>
                    </div>
                  </div>
                  <div className="mai">{CHAT_DEMO[lang].botConfirm}<br /><br />{CHAT_DEMO[lang].botCreds}<br /><span style={{ fontFamily: "var(--fm)", color: "var(--blue)" }}>Usuario: cliente_mx01<br />Contraseña: Xk9#mP2v</span><br /><br />{CHAT_DEMO[lang].botBye}</div>
                </div>
                <div className="cuiinp">
                  <div className="cuifield">{CHAT_COPY[lang].placeholder}</div>
                  <div className="cuisend"><i className="bi-send" style={{ fontSize: 11 }} /></div>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* PRICING */}
        <section id="pricing" className="pricing-section reveal">
          <div className="eyebrow">{lang === 'es' ? 'Precios' : lang === 'en' ? 'Pricing' : 'Preços'}</div>
          <h2 className="stitle">{lang === 'es' ? <>Empieza gratis.<br />Escala cuando crezcas.</> : lang === 'en' ? <>Start free.<br />Scale as you grow.</> : <>Comece gr\u00e1tis.<br />Escale quando crescer.</>}</h2>
          <p className="ssub" style={{ margin: "0 auto 28px", maxWidth: 400 }}>{lang === 'es' ? 'Sin contrato. Sin tarjeta de cr\u00e9dito. Cancela cuando quieras.' : lang === 'en' ? 'No contract. No credit card. Cancel anytime.' : 'Sem contrato. Sem cart\u00e3o de cr\u00e9dito. Cancele quando quiser.'}</p>
          <div className="toggle-wrap">
            <div className={"tog" + (annual ? "" : " on")} onClick={() => setAnnual(false)}>{lang === 'es' ? 'Mensual' : lang === 'en' ? 'Monthly' : 'Mensal'}</div>
            <div className={"tog" + (annual ? " on" : "")} onClick={() => setAnnual(true)}>{lang === 'es' ? 'Anual' : lang === 'en' ? 'Annual' : 'Anual'} <span className="tog-save">— 20% off</span></div>
          </div>
          {saMode && <button className="edit-plans-btn" onClick={() => { setPlanEditorOpen(true); setEditPlanIdx(0) }}>✏️ {lang === 'es' ? 'Editar planes' : lang === 'en' ? 'Edit plans' : 'Editar planos'}</button>}
          {(() => {
            const visiblePlans = plans.filter(p => p.langVisibility.includes(lang))
            return (
              <div className="plans-wrap" style={wideScreen ? { gridTemplateColumns: `repeat(${visiblePlans.length},1fr)` } : undefined}>
                {visiblePlans.map((pl, i) => {
                  const planPrice = annual ? pl.annualPrice : pl.monthlyPrice
                  const saving = Math.round((pl.monthlyPrice - pl.annualPrice) * 12)
                  const sym = CURRENCY_SYMBOLS[pl.currency]
                  return (
                    <div key={i} className={"plan-card plan-" + pl.id}>
                      {pl.badge[lang] && <div className={"plan-badge " + pl.badgeCls}>{pl.badge[lang]}</div>}
                      <div className={"plan-icon " + pl.iconCls}><i className={pl.icon} /></div>
                      <div className="plan-name">{pl.name}</div>
                      <div className="plan-price-wrap">
                        <span className="plan-curr">{sym}</span>
                        <span className="plan-num">{planPrice}</span>
                        <span className="plan-per">/{lang === 'es' ? 'mes' : lang === 'en' ? 'mo' : 'mês'}</span>
                      </div>
                      <div className="plan-annual-note">
                        {annual && pl.monthlyPrice > 0 ? <span style={{ color: "var(--green)" }}>{lang === 'es' ? `Ahorras ${sym}${saving}/a\u00f1o` : lang === 'en' ? `Save ${sym}${saving}/year` : `Economize ${sym}${saving}/ano`}</span> : "\u00A0"}
                      </div>
                      <div className="plan-desc">{pl.desc[lang]}</div>
                      <button className={"plan-btn " + pl.btnCls} onClick={() => router.push("/register")}>{pl.btn[lang]}</button>
                      <hr className="plan-hr" />
                      {pl.features.map((ft, j) => (
                        <div key={j} className={"pf" + (ft.ok ? "" : " dim")}>
                          <i className={ft.ok ? "bi-check-lg" : "bi-x"} style={{ color: ft.ok ? "var(--green)" : "" }} />
                          <span>{ft.t[lang]}</span>
                          {ft.tag && ft.tagStyle === "demo" && <span className="demo-tag">{ft.tag}</span>}
                          {ft.tag && ft.tagStyle === "chip" && <span className="chip">{ft.tag}</span>}
                        </div>
                      ))}
                    </div>
                  )
                })}
              </div>
            )
          })()}
        </section>

        {/* TESTIMONIALS */}
        <section id="testimonials" className="test-section reveal">
          <div className="eyebrow">{TEST_COPY[lang].eyebrow}</div>
          <h2 className="stitle">{TEST_COPY[lang].title}</h2>
          <p className="ssub" style={{ marginBottom: 40 }}>{TEST_COPY[lang].sub}</p>
          <div className="tweets-grid">
            {[
              { initials: "JR", name: "Juan Ramírez", handle: "@juanr_iptv · CDMX", grad: "linear-gradient(135deg,#185FA5,#83c3ff)", featured: true, text: "Llevaba 2 años manejando todo por WhatsApp. Con <strong>@TiviHub</strong> armé mi agente IA en 20 minutos y al día siguiente ya tenía clientes comprando solos sin que yo hiciera nada. El módulo de finanzas me dice exactamente cuánto gané en el mes con cada servidor. Esto cambió mi negocio.", likes: 847, rt: 234, rep: 89, date: "6 mayo 2025" },
              { initials: "MG", name: "María González", handle: "@mariag_streams · Monterrey", grad: "linear-gradient(135deg,#3B6D11,#47bb64)", featured: false, text: "El chat IA de <strong>@TiviHub</strong> es una locura. Mis clientes le mandan el comprobante del OXXO, la IA lo detecta sola y me avisa por Telegram. Solo respondo CONFIRMAR y listo. Antes me tardaba 30 min respondiendo mensajes, ahora son 10 segundos.", likes: 412, rt: 98, date: "4 mayo 2025" },
              { initials: "CA", name: "Carlos Arellano", handle: "@carlosiptv_mx · GDL", grad: "linear-gradient(135deg,#854F0B,#ffb400)", featured: false, text: "Tengo 3 servidores xui.one y antes era un caos. Con TiviHub veo todo junto. Las notificaciones de vencimiento por Telegram redujeron mis bajas un 40%. Brutal.", likes: 318, rt: 71, date: "2 mayo 2025" },
              { initials: "RP", name: "Roberto Pérez", handle: "@rob_streaming · Miami, FL", grad: "linear-gradient(135deg,#7048e8,#a389f4)", featured: false, text: "Lo que más me gusta es que puedo personalizar el nombre del agente IA. Mis clientes creen que tengo un equipo de soporte 😂 En realidad es <strong>@TiviHub</strong>. El plan Pro vale cada centavo.", likes: 556, rt: 143, date: "30 abr 2025" },
              { initials: "AL", name: "Ana López", handle: "@anaiptv_col · Bogotá", grad: "linear-gradient(135deg,#A32D2D,#e24756)", featured: false, text: "Soy reseller en Colombia y la IA maneja los precios en COP automáticamente. Mis clientes ni se dan cuenta de que el agente los atiende. Llevaba buscando algo así hace años.", likes: 289, rt: 67, date: "28 abr 2025" },
            ].map((tw, i) => (
              <div key={i} className={"tweet" + (tw.featured ? " featured" : "")}>
                <div className="twh">
                  <div className="twav" style={{ background: tw.grad, color: "#fff" }}>{tw.initials}</div>
                  <div><div className="twname">{tw.name}</div><div className="twhandle">{tw.handle}</div></div>
                  <div className="twx">𝕏</div>
                </div>
                <div className="stars">★★★★★</div>
                <div className="twbody" dangerouslySetInnerHTML={{ __html: tw.text }} />
                <div className="twf">
                  <span className="twa twlike"><i className="bi-heart" /> {tw.likes}</span>
                  {tw.rt && <span className="twa"><i className="bi-arrow-repeat" /> {tw.rt}</span>}
                  {tw.rep && <span className="twa"><i className="bi-chat-dots" /> {tw.rep}</span>}
                  <span className="twdate">{tw.date}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* STATS BAR */}
        <div className="spbar">
          {STATS[lang].map((s, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div className="spv">{s.v}</div>
              <div className="spl">{s.l}</div>
              {i < 3 && <div className="spd" style={{ marginLeft: 10 }} />}
            </div>
          ))}
        </div>

        {/* CTA */}
        <section style={{ maxWidth: 600, margin: "0 auto", padding: "80px 48px", textAlign: "center", position: "relative", zIndex: 1 }}>
          <div style={{
            position: "absolute", width: 500, height: 250, borderRadius: "50%",
            background: "rgba(255,180,0,.05)", top: "50%", left: "50%",
            transform: "translate(-50%,-50%)", filter: "blur(80px)", zIndex: -1,
          }} />
          <h2 className="stitle" style={{ fontSize: 34 }}>{CTA_COPY[lang].title.split('\n').map((l, i) => <span key={i}>{l}{i === 0 && <br />}</span>)}</h2>
          <p className="ssub" style={{ marginBottom: 28, maxWidth: 400, margin: "0 auto 28px" }}>{CTA_COPY[lang].sub}</p>
          <button className="btn-cta" style={{ fontSize: 14, padding: "13px 30px" }} onClick={() => router.push("/register")}>{CTA_COPY[lang].btn}</button>
        </section>

        {/* FOOTER */}
        <div className="footer-glow" />
        <footer>
          <div><div className="flogo">{logoData.imgUrl ? <img src={logoData.imgUrl} alt={logoData.text} style={{ height: 22, objectFit: 'contain' }} /> : <>{logoData.text.slice(0,-3)}<span style={{ color: 'var(--gold)' }}>{logoData.text.slice(-3)}</span></>}</div><div className="fsub">{FOOTER_COPY[lang].tagline}</div></div>
          <div className="flinks">
            {FOOTER_COPY[lang].links.map((l) => {
              const idMap: Record<string, string> = {
                'Características': 'features', 'Features': 'features', 'Funcionalidades': 'features',
                'Precios': 'pricing', 'Pricing': 'pricing', 'Preços': 'pricing',
                'Testimonios': 'testimonials', 'Testimonials': 'testimonials', 'Depoimentos': 'testimonials',
              }
              const id = idMap[l]
              return <span key={l} className="fl" style={id ? { cursor: 'pointer' } : {}} onClick={id ? () => scrollTo(id) : undefined}>{l}</span>
            })}
          </div>
          <div className="fcopy">© 2025 TiviHub</div>
        </footer>

        {/* BACK TO TOP */}
        <button
          className={"btt" + (bttVisible ? " visible" : "")}
          style={{ background: colors.gold }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
        >
          <i className="bi-chevron-up" />
        </button>

        {/* PLAN EDITOR */}
        {saMode && planEditorOpen && (
          <div className="pe-overlay" onClick={(e) => { if ((e.target as HTMLElement) === e.currentTarget) setPlanEditorOpen(false) }}>
            <div className="pe-panel">
              <div className="pe-header">
                <div className="pe-title">✏️ Editor de Planes — Super Admin</div>
                <div style={{ marginLeft: "auto", display: "flex", gap: 8, alignItems: "center" }}>
                  <button style={{ fontSize: 11, padding: "5px 12px", borderRadius: 4, border: "1px solid rgba(71,187,100,.3)", background: "rgba(71,187,100,.06)", color: "var(--green)", cursor: "pointer", fontFamily: "var(--fm)" }}
                    onClick={() => { setPlans(ps => [...ps, { id: "plan" + ps.length, name: "NUEVO", monthlyPrice: 0, annualPrice: 0, icon: "bi-star", iconCls: "free", badge: "", badgeCls: "", desc: "Descripción del plan.", btn: "Empezar", btnCls: "pb-free", features: [] }]); setEditPlanIdx(plans.length) }}>
                    + Plan
                  </button>
                  <div className="sb-close" onClick={() => setPlanEditorOpen(false)}>✕ Cerrar</div>
                </div>
              </div>
              <div className="pe-tabs">
                {plans.map((pl, i) => (
                  <div key={i} className={"pe-tab" + (editPlanIdx === i ? " on" : "")} onClick={() => setEditPlanIdx(i)}>{pl.name}</div>
                ))}
              </div>
              <div className="pe-body">
                {/* Lang selector for editing */}
                <div style={{ gridColumn: '1/-1', display: 'flex', gap: 8, alignItems: 'center', marginBottom: 4, padding: '0 0 10px', borderBottom: '1px solid var(--border)' }}>
                  <span style={{ fontSize: 10, color: 'var(--stone)', fontFamily: 'var(--fm)', letterSpacing: .5 }}>EDITAR IDIOMA:</span>
                  <div className="lang-sel">
                    {(['es', 'en', 'pt'] as LangCode[]).map(l => (
                      <button key={l} className={'lang-opt' + (peditLang === l ? ' on' : '')} onClick={() => setPeditLang(l)}>{l.toUpperCase()}</button>
                    ))}
                  </div>
                </div>
                {/* Left: campos del plan */}
                <div className="pe-col">
                  <div className="pe-field">
                    <div className="pe-label">Nombre del plan</div>
                    <input className="pe-input" value={plans[editPlanIdx]?.name ?? ""} onChange={e => updatePlan(editPlanIdx, "name", e.target.value)} />
                  </div>
                  <div className="pe-row">
                    <div className="pe-field">
                      <div className="pe-label">Precio mensual $</div>
                      <input type="number" className="pe-input" value={plans[editPlanIdx]?.monthlyPrice ?? 0} onChange={e => updatePlan(editPlanIdx, "monthlyPrice", parseFloat(e.target.value) || 0)} />
                    </div>
                    <div className="pe-field">
                      <div className="pe-label">Precio anual $</div>
                      <input type="number" className="pe-input" value={plans[editPlanIdx]?.annualPrice ?? 0} onChange={e => updatePlan(editPlanIdx, "annualPrice", parseFloat(e.target.value) || 0)} />
                    </div>
                  </div>
                  <div className="pe-row">
                    <div className="pe-field">
                      <div className="pe-label">Badge ({peditLang})</div>
                      <input className="pe-input" value={plans[editPlanIdx]?.badge?.[peditLang] ?? ""} onChange={e => updatePlanML(editPlanIdx, "badge", peditLang, e.target.value)} placeholder="ej: Más popular" />
                    </div>
                    <div className="pe-field">
                      <div className="pe-label">Badge color</div>
                      <div className="pe-color-row">
                        {(["" , "gold", "green"] as const).map(c => (
                          <div key={c} className={"pe-color-opt" + (plans[editPlanIdx]?.badgeCls === c ? " on" : "")}
                            style={{ background: c === "" ? "rgba(255,255,255,.25)" : c === "gold" ? "#ffb400" : "#47bb64" }}
                            onClick={() => updatePlan(editPlanIdx, "badgeCls", c)} />
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="pe-field">
                    <div className="pe-label">Icono Bootstrap (ej: bi-star)</div>
                    <input className="pe-input" value={plans[editPlanIdx]?.icon ?? ""} onChange={e => updatePlan(editPlanIdx, "icon", e.target.value)} />
                  </div>
                  <div className="pe-field">
                    <div className="pe-label">Color icono</div>
                    <div className="pe-color-row">
                      {(["free", "gold", "green"] as const).map(c => (
                        <div key={c} className={"pe-color-opt" + (plans[editPlanIdx]?.iconCls === c ? " on" : "")}
                          style={{ background: c === "free" ? "rgba(255,255,255,.35)" : c === "gold" ? "#ffb400" : "#47bb64" }}
                          onClick={() => updatePlan(editPlanIdx, "iconCls", c)} />
                      ))}
                    </div>
                  </div>
                  <div className="pe-field">
                    <div className="pe-label">Descripción ({peditLang})</div>
                    <input className="pe-input" value={plans[editPlanIdx]?.desc?.[peditLang] ?? ""} onChange={e => updatePlanML(editPlanIdx, "desc", peditLang, e.target.value)} />
                  </div>
                  <div className="pe-row">
                    <div className="pe-field">
                      <div className="pe-label">Texto botón ({peditLang})</div>
                      <input className="pe-input" value={plans[editPlanIdx]?.btn?.[peditLang] ?? ""} onChange={e => updatePlanML(editPlanIdx, "btn", peditLang, e.target.value)} />
                    </div>
                    <div className="pe-field">
                      <div className="pe-label">Estilo botón</div>
                      <select className="pe-input" value={plans[editPlanIdx]?.btnCls ?? ""} onChange={e => updatePlan(editPlanIdx, "btnCls", e.target.value)}>
                        <option value="pb-free">Gris (free)</option>
                        <option value="pb-pro">Dorado pro</option>
                        <option value="pb-biz">Dorado biz</option>
                        <option value="pb-ent">Verde enterprise</option>
                      </select>
                    </div>
                  </div>
                </div>
                {/* Right: características */}
                <div className="pe-col">
                  <div className="pe-label">Características ({peditLang}) <span style={{ color: "var(--stone)", fontSize: 9, textTransform: "none", letterSpacing: 0 }}>click ✓/✗ para toggle · click tag para ciclar estilo</span></div>
                  <div className="pe-feat-list">
                    {(plans[editPlanIdx]?.features ?? []).map((ft, j) => (
                      <div key={j} className="pe-feat-item">
                        <div className={"pe-feat-ok " + (ft.ok ? "on" : "off")} onClick={() => updateFeat(editPlanIdx, j, "ok", !ft.ok)}>{ft.ok ? "✓" : "✗"}</div>
                        <input className="pe-feat-text" value={ft.t[peditLang] ?? ""} onChange={e => updateFeatML(editPlanIdx, j, peditLang, e.target.value)} />
                        <div className={"pe-feat-tag " + (ft.tagStyle || "none")}
                          onClick={() => {
                            const next: Record<string, "demo"|"chip"|""> = { "": "demo", "demo": "chip", "chip": "" }
                            const ns = next[ft.tagStyle]
                            updateFeat(editPlanIdx, j, "tagStyle", ns)
                            updateFeat(editPlanIdx, j, "tag", ns === "demo" ? "DEMO" : ns === "chip" ? "real" : "")
                          }}>
                          {ft.tag || "tag"}
                        </div>
                        <div className="pe-feat-del" onClick={() => removeFeat(editPlanIdx, j)}>✕</div>
                      </div>
                    ))}
                  </div>
                  <div className="pe-add-feat" onClick={() => addFeat(editPlanIdx)}>+ Agregar característica</div>
                  {plans.length > 1 && (
                    <div style={{ marginTop: 8 }}>
                      <button style={{ fontSize: 11, padding: "5px 12px", borderRadius: 4, border: "1px solid rgba(226,71,86,.25)", background: "rgba(226,71,86,.07)", color: "var(--red)", cursor: "pointer", fontFamily: "var(--fm)" }}
                        onClick={() => { setPlans(ps => ps.filter((_, idx) => idx !== editPlanIdx)); setEditPlanIdx(Math.max(0, editPlanIdx - 1)) }}>
                        🗑 Eliminar este plan
                      </button>
                    </div>
                  )}
                </div>
              </div>
              <div className="pe-footer">
                <button style={{ fontSize: 11, padding: "6px 14px", borderRadius: 4, border: "1px solid var(--border)", background: "transparent", color: "var(--silver)", cursor: "pointer", fontFamily: "var(--fm)" }} onClick={() => setPlanEditorOpen(false)}>Cancelar</button>
                <span style={{ fontSize: 10, color: "var(--stone)", fontFamily: "var(--fm)" }}>Los cambios se aplican en tiempo real</span>
                <button style={{ fontSize: 12, padding: "7px 20px", borderRadius: 4, border: "none", background: "var(--gold)", color: "var(--ink)", cursor: "pointer", fontFamily: "var(--fm)", fontWeight: 600 }} onClick={() => { savePlans(plans); setPlanEditorOpen(false) }}>✓ Guardar y cerrar</button>
              </div>
            </div>
          </div>
        )}

        {/* SITE BUILDER */}
        <div className="sb-toggle" style={{ display: saMode ? "flex" : "none" }} onClick={() => setSbOpen(!sbOpen)}>
          ✏️ Editor de página
        </div>

        {saMode && <div className={"sb-bar" + (sbOpen ? " open" : "")}>
          <div className="sb-header">
            <div className="sb-title">Site Builder — Super Admin</div>
            <div style={{ display: "flex", gap: 6, marginLeft: "auto", alignItems: "center" }}>
              <button className="sb-preview" style={{ fontSize: 12, padding: "6px 14px", borderRadius: 4, border: "1px solid rgba(131,195,255,.3)", background: "rgba(131,195,255,.08)", color: "var(--blue)", cursor: "pointer", fontFamily: "var(--fm)" }}
                onClick={() => { const t = document.createElement("div"); t.style.cssText = "position:fixed;top:70px;right:20px;background:rgba(131,195,255,.1);border:1px solid rgba(131,195,255,.3);color:var(--blue);padding:10px 16px;border-radius:8px;font-size:12px;font-family:var(--fm);z-index:600"; t.textContent = "👁 Previsualizando cambios en tiempo real"; document.body.appendChild(t); setTimeout(() => t.remove(), 3000) }}>
                👁 Previsualizar
              </button>
              <button className="sb-confirm" style={{ fontSize: 12, padding: "6px 14px", borderRadius: 4, border: "none", background: "var(--gold)", color: "var(--ink)", cursor: "pointer", fontFamily: "var(--fm)", fontWeight: 600 }}
                onClick={() => { const t = document.createElement("div"); t.style.cssText = "position:fixed;top:70px;right:20px;background:rgba(71,187,100,.1);border:1px solid rgba(71,187,100,.3);color:var(--green);padding:10px 16px;border-radius:8px;font-size:12px;font-family:var(--fm);z-index:600"; t.textContent = "✓ Cambios guardados correctamente"; document.body.appendChild(t); setTimeout(() => t.remove(), 3000) }}>
                ✓ Confirmar cambios
              </button>
              <div className="sb-close" onClick={() => setSbOpen(false)}>✕ Cerrar</div>
            </div>
          </div>
          <div className="sb-tabs">
            <div className={"sb-tab" + (sbTab === "seo" ? " on" : "")} onClick={() => setSbTab("seo")}>SEO</div>
            <div className={"sb-tab" + (sbTab === "colors" ? " on" : "")} onClick={() => setSbTab("colors")}>Colores</div>
          </div>

          {/* SEO */}
          <div className={"sb-body" + (sbTab === "seo" ? " on" : "")}>
            <div className="sb-row" style={{ minWidth: 320 }}>
              <div className="sb-label">Título del sitio</div>
              <input className="sb-input" value={seoData.siteTitle} onChange={e => setSeoData(s => ({ ...s, siteTitle: e.target.value }))} />
            </div>
            <div className="sb-row" style={{ minWidth: 400 }}>
              <div className="sb-label">Descripción</div>
              <textarea className="sb-input" rows={2} style={{ resize: 'vertical' }} value={seoData.description} onChange={e => setSeoData(s => ({ ...s, description: e.target.value }))} />
            </div>
            <div className="sb-row" style={{ minWidth: 320 }}>
              <div className="sb-label">Keywords</div>
              <input className="sb-input" value={seoData.keywords} onChange={e => setSeoData(s => ({ ...s, keywords: e.target.value }))} />
            </div>
            <div className="sb-row" style={{ minWidth: 320 }}>
              <div className="sb-label">OG Título</div>
              <input className="sb-input" value={seoData.ogTitle} onChange={e => setSeoData(s => ({ ...s, ogTitle: e.target.value }))} />
            </div>
            <div className="sb-row" style={{ minWidth: 400 }}>
              <div className="sb-label">OG Descripción</div>
              <textarea className="sb-input" rows={2} style={{ resize: 'vertical' }} value={seoData.ogDescription} onChange={e => setSeoData(s => ({ ...s, ogDescription: e.target.value }))} />
            </div>
            <div className="sb-row" style={{ minWidth: 320 }}>
              <div className="sb-label">OG Imagen URL</div>
              <input className="sb-input" placeholder="https://..." value={seoData.ogImage} onChange={e => setSeoData(s => ({ ...s, ogImage: e.target.value }))} />
            </div>
            <div className="sb-row">
              <div className="sb-label">Google Analytics ID</div>
              <input className="sb-input" placeholder="G-XXXXXXXX" value={seoData.gaId} onChange={e => setSeoData(s => ({ ...s, gaId: e.target.value }))} />
            </div>
            <div className="sb-row">
              <div className="sb-label">Google Tag Manager ID</div>
              <input className="sb-input" placeholder="GTM-XXXXXXX" value={seoData.gtmId} onChange={e => setSeoData(s => ({ ...s, gtmId: e.target.value }))} />
            </div>
            <div style={{ borderTop: '0.5px solid var(--border)', margin: '8px 0' }} />
            <div className="sb-row">
              <div className="sb-label">Texto del logo</div>
              <input className="sb-input" value={logoData.text} onChange={e => setLogoData(l => ({ ...l, text: e.target.value }))} />
            </div>
            <div className="sb-row" style={{ minWidth: 320 }}>
              <div className="sb-label">Logo imagen URL <span style={{ color: 'var(--stone)', fontWeight: 400 }}>(deja vacío para usar texto)</span></div>
              <input className="sb-input" placeholder="https://..." value={logoData.imgUrl} onChange={e => setLogoData(l => ({ ...l, imgUrl: e.target.value }))} />
            </div>
          </div>

          {/* COLORS */}
          <div className={"sb-body" + (sbTab === "colors" ? " on" : "")}>
            <div className="sb-row">
              <div className="sb-label">Fondo principal</div>
              <input type="color" className="sb-color" value={colors.bg} onChange={(e) => setColors(c => ({ ...c, bg: e.target.value }))} />
            </div>
            <div className="sb-row">
              <div className="sb-label">Fondo cards</div>
              <input type="color" className="sb-color" value={colors.card} onChange={(e) => setColors(c => ({ ...c, card: e.target.value }))} />
            </div>
            <div className="sb-row">
              <div className="sb-label">Acento dorado</div>
              <input type="color" className="sb-color" value={colors.gold} onChange={(e) => setColors(c => ({ ...c, gold: e.target.value }))} />
            </div>
            <div className="sb-row">
              <div className="sb-label">Acento azul</div>
              <input type="color" className="sb-color" value={colors.blue} onChange={(e) => setColors(c => ({ ...c, blue: e.target.value }))} />
            </div>
            <div className="sb-row">
              <div className="sb-label">Acento verde</div>
              <input type="color" className="sb-color" value={colors.green} onChange={(e) => setColors(c => ({ ...c, green: e.target.value }))} />
            </div>
            <div className="sb-row">
              <div className="sb-label">Acento rojo</div>
              <input type="color" className="sb-color" value={colors.red} onChange={(e) => setColors(c => ({ ...c, red: e.target.value }))} />
            </div>
          </div>
        </div>}
      </div>
    </>
  )
}
