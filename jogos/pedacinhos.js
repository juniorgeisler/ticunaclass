// Pedacinhos: o jogo dos sufixos do Ticuna.
// Uso dentro do curso:  JogoSufixo.abrir(elemento, { suf: "-wa", aoTerminar: r => {...}, voltar: () => {...} })
// Tela com todas as peças: JogoSufixo.hub(elemento)
// Colorir pedacinhos numa frase: JogoSufixo.colorir("Tupanaarü Orewa ...") -> HTML
// Depende de window.PEDACINHOS (pedacinhos-dados.js). Guarda o progresso em localStorage "tc_pedacinhos".
(function () {
  const D = window.PEDACINHOS;
  const BASE = (document.currentScript && document.currentScript.dataset.base) || "";
  const KEY = "tc_pedacinhos";
  const P = (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } })();
  P.est = P.est || {}; P.rev = P.rev || {}; const DIA = 864e5, INTERV = [1, 3, 7, 14, 30]; P.frases = P.frases || []; P.recorde = P.recorde || 0;
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) {} };
  // Lições de pedacinho já feitas na trilha do curso (cursoTicuna.v1, que também vem da conta) contam como feitas aqui.
  P.trilha = P.trilha || {};
  function daTrilha() {
    try {
      const C = JSON.parse(localStorage.getItem("cursoTicuna.v1")) || {}, F = C.feitas || {}, NV = window.NOVAS || {};
      let mudou = false;
      Object.keys(NV).forEach(u => ((NV[u] || {}).licoes || []).forEach((L, i) => {
        if (!F["nu:" + u + ":" + i]) return;
        (L.passos || []).forEach(ps => { if ((ps.k === "pedacinho" || ps.k === "sufixo") && D.pecas[ps.suf] && !P.trilha[ps.suf]) { P.trilha[ps.suf] = 1; if (!P.rev[ps.suf]) P.rev[ps.suf] = { n: 0, due: Date.now() + DIA }; mudou = true; } });
      }));
      if (mudou) save();
    } catch (e) {}
  }
  const feito = s => !!(P.est[s] || P.trilha[s]);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const nu = s => s.normalize("NFC").toLowerCase().replace(/[ꞌ’]/g, "'");
  const sem = s => s.replace(/^-/, "");
  const peca = s => D.pecas[s];
  const vibrar = n => { try { navigator.vibrate && navigator.vibrate(n); } catch (e) {} };

  /* ---------- índice de formas reais (para alternativas e para colorir) ---------- */
  const FORMAS = {}; // forma -> {suf, base, pt}
  const PORBASE = {}; // base -> [{forma, suf, pt}]
  D.ordem.forEach(s => peca(s).encaixe.forEach(e => {
    FORMAS[nu(e.forma)] = { suf: s, base: e.base, pt: e.pt };
    (PORBASE[e.base] = PORBASE[e.base] || []).push({ forma: e.forma, suf: s, pt: e.pt });
  }));

  /* ---------- estilo ---------- */
  const css = `
  .pd{--pd:#1E6FD9;--pdbg:#E4EFFD;display:flex;flex-direction:column;gap:14px;font:16px/1.5 "Noto Sans",system-ui,sans-serif;color:var(--ink,#14293A)}
  .pd *{box-sizing:border-box}.pd button{font-family:inherit;color:inherit;cursor:pointer}
  .pd h2,.pd h3{font-family:"Space Grotesk",sans-serif;margin:0;line-height:1.15}
  .pd .pd-sub{font-size:13px;color:var(--muted,#526172)}
  .pd-top{display:flex;align-items:center;gap:10px}
  .pd-x{width:44px;height:44px;border-radius:22px;border:1px solid var(--line,#DCE3EA);background:#fff;display:grid;place-items:center;flex:none;font-size:18px}
  .pd-bar{flex:1;height:10px;border-radius:5px;background:#E6EBF0;overflow:hidden}.pd-bar i{display:block;height:100%;background:var(--pd);border-radius:5px;transition:width .4s}
  .pd .pd-bloco{color:#fff}.pd-bloco{display:inline-flex;align-items:center;gap:6px;position:relative;background:var(--pd);color:#fff;font-weight:800;font-family:"Space Grotesk",sans-serif;border-radius:10px 14px 14px 10px;padding:8px 14px 8px 18px;border:none;font-size:20px;box-shadow:0 4px 0 rgba(0,0,0,.18)}
  .pd-bloco:before{content:"";position:absolute;left:-7px;top:50%;width:14px;height:14px;margin-top:-7px;border-radius:50%;background:inherit}
  .pd .pd-bloco.neutro{background:#33475B!important}
  .pd-bloco.pd-peq{font-size:15px;padding:6px 10px 6px 14px}
  .pd-bloco.pd-pulsa{animation:pdPulsa 1.4s infinite}
  @keyframes pdPulsa{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}
  .pd-grade{display:grid;grid-template-columns:1fr 1fr;gap:10px}
  .pd-card{background:#fff;border:1px solid var(--line,#DCE3EA);border-radius:18px;padding:14px;text-align:left;display:flex;flex-direction:column;gap:8px;width:100%}
  .pd-card.pd-peca{border-top:6px solid var(--c)}
  .pd-estrelas{font-size:14px;letter-spacing:2px;color:#F2A900}.pd-estrelas .off{color:#D3DAE2}
  .pd-palco{position:relative;background:var(--pdbg);border-radius:22px;padding:18px 14px 16px;display:flex;flex-direction:column;align-items:center;gap:12px;overflow:hidden}
  .pd-fig{position:relative;width:180px;height:180px;display:grid;place-items:center}
  .pd-fig .pd-img{width:150px;height:150px;border-radius:18px;background:#fff;object-fit:cover;box-shadow:0 2px 0 rgba(0,0,0,.08);display:grid;place-items:center;font-size:72px;position:relative;z-index:2;transition:transform .5s}
  .pd-fig .pd-nome{font-family:"Space Grotesk",sans-serif;font-size:26px;font-weight:700;color:var(--ink,#14293A)}
  .pd-fig .pd-clone{position:absolute;width:150px;height:150px;border-radius:18px;object-fit:cover;background:#fff;opacity:0;transition:all .5s;z-index:1;display:grid;place-items:center;font-size:72px}
  .pd-fig.varios .pd-img{transform:scale(.72) translate(-18px,14px)}
  .pd-fig.varios .pd-clone.a{opacity:1;transform:scale(.72) translate(52px,-34px)}
  .pd-fig.varios .pd-clone.b{opacity:1;transform:scale(.72) translate(-62px,-48px)}
  .pd-fx{position:absolute;z-index:3;font-size:46px;opacity:0;transition:all .55s cubic-bezier(.3,1.6,.5,1);pointer-events:none}
  .pd-fig.lugar .pd-fx.lugar{opacity:1;transform:translateY(0)}.pd-fx.lugar{top:28px;transform:translateY(-120px)}
  .pd-fig.com .pd-fx.com{opacity:1;transform:translateX(0)}.pd-fx.com{right:-14px;bottom:8px;font-size:58px;transform:translateX(120px)}
  .pd-fig.com .pd-img{transform:translateX(-22px)}
  .pd-fig.dono .pd-fx.dono{opacity:1;transform:rotate(-8deg) scale(1)}.pd-fx.dono{right:-6px;top:6px;transform:scale(0)}
  .pd-fig.para .pd-fx.para{opacity:1;transform:translateX(0)}.pd-fx.para{left:-18px;top:62px;transform:translateX(-160px)}
  .pd-fig.sobre .pd-fx.sobre{opacity:1;transform:scale(1)}.pd-fx.sobre{inset:-8px;display:grid;place-items:center;font-size:200px;line-height:1;transform:scale(.3);z-index:1;filter:saturate(.6) opacity(.5)}
  .pd-fig.badge .pd-fx.badge{opacity:1;transform:scale(1) rotate(-6deg)}.pd-fx.badge{right:-10px;top:-6px;font-size:54px;transform:scale(0);background:#fff;border-radius:50%;width:76px;height:76px;display:grid;place-items:center;box-shadow:0 3px 0 rgba(0,0,0,.12)}
  .pd-fig.pequeno .pd-img{animation:pdNasce .6s cubic-bezier(.3,1.6,.5,1)}
  @keyframes pdNasce{from{transform:scale(.3)}to{transform:scale(1)}}
  .pd [lang=tca],.pd .pd-bloco,.pd .pd-opt,.pd .pd-palavra,.pd .pd-letras,.pd .pd-parte b{font-family:"Noto Sans",system-ui,sans-serif!important}
  .pd-grupo{display:flex;flex-direction:column;gap:10px;margin-top:6px}
  .pd-grupo-top{display:flex;justify-content:space-between;align-items:baseline;gap:10px}
  .pd-palavra{font-family:"Space Grotesk",sans-serif;font-size:30px;font-weight:700;display:flex;align-items:baseline;flex-wrap:wrap;justify-content:center}
  .pd-palavra .s{color:var(--pd);display:inline-block;animation:pdEntra .45s cubic-bezier(.3,1.6,.5,1)}
  @keyframes pdEntra{from{transform:translateX(60px) scale(.4);opacity:0}to{transform:none;opacity:1}}
  .pd-pt{font-size:17px;font-weight:600;color:var(--muted,#526172);min-height:26px;text-align:center}
  .pd-pt b{color:var(--pd)}
  .pd-btn{min-height:52px;border-radius:14px;border:none;font-weight:700;padding:0 18px;font-size:16px;background:var(--sun,#FFCD82);color:var(--onsun,#4F3815);width:100%}
  .pd-btn.ghost{background:#fff;border:1px solid var(--line2,#C3CDD8);color:var(--ink,#14293A)}
  .pd-btn:disabled{opacity:.45}
  .pd-opt{min-height:56px;border-radius:14px;border:2px solid var(--line,#DCE3EA);background:#fff;font-weight:700;font-size:19px;font-family:"Space Grotesk",sans-serif;padding:8px 14px;width:100%;text-align:center}
  .pd-opt.ok{border-color:#1F9D6B;background:#E3F6EE}.pd-opt.no{border-color:#D2384B;background:#FBE3E6;animation:pdTreme .35s}
  @keyframes pdTreme{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
  .pd-frase{font-size:21px;font-weight:600;line-height:1.5;text-align:center}
  .pd-frase .gap{display:inline-block;min-width:58px;border-bottom:3px dashed var(--pd);margin:0 2px;color:var(--pd)}
  .pd-frase .s,.pd-cor{font-weight:800}
  .pd-onde{align-self:center;font-size:12px;font-weight:700;background:#fff;border-radius:20px;padding:3px 10px;color:var(--muted,#526172)}
  .pd-blocos{display:flex;gap:16px;justify-content:center;flex-wrap:wrap;padding:6px 0}
  .pd-msg{font-weight:700;text-align:center;min-height:24px}.pd-msg.ok{color:#1F7A55}.pd-msg.no{color:#B02A3B}
  .pd-tempo{height:8px;border-radius:4px;background:#E6EBF0;overflow:hidden}.pd-tempo i{display:block;height:100%;background:#D2384B;transition:width .2s linear}
  .pd-placar{display:flex;justify-content:space-between;font-family:"Space Grotesk",sans-serif;font-weight:700;font-size:20px}
  .pd-chips{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
  .pd-chips button{min-height:46px;border-radius:12px;border:2px solid var(--line,#DCE3EA);background:#fff;font-weight:600;font-size:17px;padding:0 12px}
  .pd-chips button.ok{background:var(--pd);border-color:var(--pd);color:#fff}.pd-chips button.no{border-color:#D2384B;animation:pdTreme .35s}
  .pd-letras{display:flex;justify-content:center;align-items:stretch;font-family:"Space Grotesk",sans-serif;font-size:27px;font-weight:700;flex-wrap:wrap;row-gap:10px}
  .pd-letras span{padding:4px 1px}
  .pd-letras .corte{width:14px;min-height:44px;border:none;background:none;position:relative;padding:0}
  .pd-letras .corte:after{content:"";position:absolute;left:6px;top:8px;bottom:8px;width:2px;border-radius:1px;background:#C3CDD8}
  .pd-letras .corte.feito{width:24px}.pd-letras .corte.feito:after{background:#14293A;width:4px;left:10px;top:0;bottom:0}
  .pd-letras .corte.erro:after{background:#D2384B}.pd-letras.longa .corte{width:9px}.pd-letras.longa .corte:after{left:3px}.pd-letras.longa .corte.feito{width:16px}.pd-letras.longa .corte.feito:after{left:6px}.pd-letras.longa span{padding:4px 0}
  .pd-partes{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}
  .pd-parte{border-radius:12px;padding:6px 12px;text-align:center;background:#fff;border:2px solid var(--c,#C3CDD8)}
  .pd-parte b{display:block;font-family:"Space Grotesk",sans-serif;font-size:20px;color:var(--c,#14293A)}.pd-parte small{font-size:12px;color:var(--muted,#526172)}
  .pd-fim{display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center;padding:10px 0}
  .pd-fim .pd-estrelas{font-size:44px;letter-spacing:6px}
  .pd-lista{display:flex;flex-direction:column;gap:8px;width:100%}
  .pd-lista .pd-card{gap:4px}
  .pd-som{border:none;background:#14293A;color:#fff!important;font-weight:700;font-size:13px;border-radius:20px;padding:6px 12px;min-height:34px;align-self:flex-start}.pd-guardar{border:none;background:none;font-weight:700;color:var(--blue,#00508F);font-size:14px;padding:6px 0;text-align:left}
  .pd-confete{position:fixed;inset:0;pointer-events:none;z-index:99;overflow:hidden}
  .pd-confete i{position:absolute;top:-20px;width:10px;height:14px;border-radius:2px;animation:pdCai 1.6s ease-in forwards}
  @keyframes pdCai{to{transform:translateY(110vh) rotate(540deg)}}
  @media (prefers-reduced-motion:reduce){.pd *{animation:none!important;transition:none!important}}
  `;
  if (!document.getElementById("pd-css")) { const st = document.createElement("style"); st.id = "pd-css"; st.textContent = css; document.head.appendChild(st); }

  /* ---------- peças visuais ---------- */
  // bloco interativo = <button>; bloco só de enfeite (attrs "disabled" ou "tabindex=-1") = <span>, para não pôr botão dentro de botão
  const bloco = (s, extra = "", attrs = "") => { const p = peca(s), est = /disabled|tabindex=-1/.test(attrs), tag = est ? "span" : "button"; return `<${tag} class="pd-bloco ${extra}" style="background:${p.cor}" ${est ? 'aria-hidden="true"' : attrs}>${esc(sem(s))}</${tag}>`; };
  const estrelas = n => `<span class="pd-estrelas" aria-label="${n} de 3 estrelas">${[1, 2, 3].map(i => i <= n ? "★" : '<span class="off">★</span>').join("")}</span>`;
  function figura(e, p, on) {
    const efeito = p.efeito, foto = on && e.foto2 ? e.foto2 : e.foto, src = foto ? BASE + foto : null;
    const img = cls => src ? `<img class="${cls}" src="${src}" alt="">` : `<div class="${cls}">${e.nome ? `<span class="pd-nome">${esc(e.base)}</span>` : esc(e.emoji || "•")}</div>`;
    const fx = efeito === "badge" ? p.fx : ({ lugar: "📍", com: "🧍", dono: "🏷️", para: "🎯", sobre: "💬" }[efeito] || "");
    return `<div class="pd-fig ${on ? efeito : ""}" id="pdFig">${efeito === "varios" ? img("pd-clone a") + img("pd-clone b") : ""}${img("pd-img")}${fx ? `<span class="pd-fx ${efeito}">${fx}</span>` : ""}</div>`;
  }
  // divide a forma em raiz + pedacinho (o pedacinho fica colorido)
  function partir(forma, s) { const k = sem(s); const f = forma; return f.toLowerCase().endsWith(k) ? [f.slice(0, f.length - k.length), f.slice(f.length - k.length)] : [f, ""]; }
  function fraseHTML(f, mostrar, cor) {
    return f.tcn.split(/(\s+)/).map(t => { const m = t.match(/^(.*)\{([^}]+)\}(.*)$/); if (!m) return esc(t);
      return `<span style="white-space:nowrap">${esc(m[1])}${mostrar ? `<span class="s" style="color:${cor}">${esc(m[2])}</span>` : `<span class="gap">&nbsp;</span>`}${esc(m[3])}</span>`; }).join("");
  }
  function confete() {
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    const c = document.createElement("div"); c.className = "pd-confete";
    const cores = D.ordem.map(s => peca(s).cor);
    c.innerHTML = Array.from({ length: 40 }, (_, i) => `<i style="left:${Math.random() * 100}%;background:${cores[i % cores.length]};animation-delay:${Math.random() * .5}s"></i>`).join("");
    document.body.appendChild(c); setTimeout(() => c.remove(), 2300);
  }

  /* ---------- som das frases (sons.js: window.SONS[tcn] = [mp3, início, fim]) ---------- */
  const somDe = t => { const S_ = window.SONS || {}; const k = String(t).replace(/[{}]/g, ""); return S_[k] || S_[k.trim()] || null; };
  let auJ = null;
  function tocar(t) {
    const s_ = somDe(t); if (!s_) return;
    if (typeof window.tocarFrase === "function") { window.tocarFrase(s_); return; }
    if (!auJ) auJ = new Audio(); const [a, i, f] = s_; if (auJ.src !== a) auJ.src = a;
    const go = () => { auJ.currentTime = i; auJ.play().catch(() => {}); };
    auJ.ontimeupdate = () => { if (auJ.currentTime >= f) auJ.pause(); };
    if (auJ.readyState >= 1) go(); else auJ.addEventListener("loadedmetadata", go, { once: true });
  }
  const botaoSom = t => somDe(t) ? `<button class="pd-som" data-som="${esc(String(t).replace(/[{}]/g, ""))}" aria-label="Ouvir a frase">▶ ouvir</button>` : "";
  // ouvir funciona em qualquer tela do jogo
  document.addEventListener("click", ev => { const b = ev.target.closest && ev.target.closest(".pd-som"); if (b) { ev.stopPropagation(); tocar(b.dataset.som); } }, true);

  /* ---------- colorir pedacinhos em qualquer frase ---------- */
  function colorir(txt) {
    return String(txt).split(/(\s+)/).map(tok => {
      const m = tok.match(/^([("“]*)(.*?)([.,!?;:)"”]*)$/), w = m[2], f = FORMAS[nu(w)];
      if (!f) return esc(tok);
      const k = sem(f.suf), cut = w.length - k.length;
      return esc(m[1]) + esc(w.slice(0, cut)) + `<span class="pd-cor" style="color:${peca(f.suf).cor}" title="${esc(peca(f.suf).sentido)}">${esc(w.slice(cut))}</span>` + esc(m[3]);
    }).join("");
  }

  /* ---------- lição de uma peça: Ver → Escolher → Usar → Caça ---------- */
  function abrir(el, o = {}) {
    const s = o.suf, p = peca(s); if (!p) { el.textContent = "Pedacinho não encontrado."; return; }
    const S = { passo: 0, i: 0, erros: 0, acertos: 0 };
    const passos = { 0: "Veja", 3: "Ache", 1: "Escolha", 2: "Use" }, ordemP = [0, 3, 1, 2, 4];
    const quer = (o.palavras || []).map(nu), enc0 = quer.length ? p.encaixe.filter(e => quer.includes(nu(e.base)) || quer.includes(nu(e.forma))) : [];
    const enc = enc0.length >= 2 ? enc0.concat(p.encaixe.filter(e => !enc0.includes(e))).slice(0, Math.max(4, enc0.length)) : p.encaixe;
    // rodadas do "Escolha": português -> forma certa entre formas reais
    const escolhas = shuf(enc).slice(0, 4).map(e => {
      const outras = (PORBASE[e.base] || []).filter(x => x.forma !== e.forma).map(x => x.forma);
      let ops = [e.forma, e.base.replace(/-$/, "") === e.base ? e.base : null, ...outras].filter(Boolean);
      const alheias = shuf(enc.filter(x => x.forma !== e.forma)).map(x => x.forma);
      while (ops.length < 3 && alheias.length) ops.push(alheias.shift());
      return { e, ops: shuf([...new Set(ops)].slice(0, 3)) };
    });
    const frases = p.frases.slice(0, 3);
    el.innerHTML = ""; el.classList.add("pd"); el.style.setProperty("--pd", p.cor); el.style.setProperty("--pdbg", p.fundo);

    function topo() {
      const pct = Math.round(100 * ordemP.indexOf(S.passo) / 4);
      return `<div class="pd-top"><button class="pd-x" data-a="sair" aria-label="Sair">✕</button><div class="pd-bar"><i style="width:${pct}%"></i></div><span class="pd-sub">${passos[S.passo] || ""}</span></div>`;
    }
    function tela() {
      let h = topo();
      if (S.passo === 0) {
        if (S.i === 0 && !S.intro) {
          h += S.regra ? `<div class="pd-palco"><div class="pd-sub" style="font-weight:700">NOVO PEDACINHO</div>${bloco(s, "", "disabled")}<h2 style="text-align:center">${esc(p.sentido)}</h2><p style="margin:0;text-align:center">${esc(p.dica)}</p></div>
          <button class="pd-btn" data-a="intro">Ver ele mudando as palavras</button>`
          : `<div class="pd-sub" style="font-weight:700">REPARE NO QUE SE REPETE</div>
          <div class="pd-lista">${p.frases.map(f => `<div class="pd-card"><div lang="tca" style="font-weight:700;font-size:18px">${fraseHTML(f, true, p.cor)}</div><div class="pd-sub">${esc(f.pt)}</div>${botaoSom(f.tcn)}</div>`).join("")}</div>
          <button class="pd-btn" data-a="regra">O que o “${esc(sem(s))}” faz?</button>`;
        } else {
          const e = enc[S.i], [r, k] = partir(e.forma, s);
          h += `<div class="pd-palco">${figura(e, p, S.on)}
            <div class="pd-palavra" lang="tca">${S.on ? `<span>${esc(r)}</span><span class="s">${esc(k)}</span>` : `<span>${esc(e.base.replace(/-$/, ""))}</span>`}</div>
            <div class="pd-pt">${S.on ? `<b>${esc(e.pt)}</b>` : esc(e.pt0)}</div>
            ${S.on ? (e.junto ? `<div class="pd-onde">${esc(e.junto)}</div>` : "") : `<div class="pd-blocos">${bloco(s, "pd-pulsa", 'data-a="encaixa" aria-label="Encaixar ' + esc(sem(s)) + '"')}</div><div class="pd-sub">toque no pedacinho para encaixar</div>`}
          </div>
          <button class="pd-btn" data-a="proxVer" ${S.on ? "" : "disabled"}>${S.i < enc.length - 1 ? "Próxima palavra" : "Agora é com você"}</button>`;
        }
      } else if (S.passo === 1) {
        const R = escolhas[S.i];
        h += `<div class="pd-palco">${figura(R.e, p, true)}<div class="pd-sub" style="font-weight:700">COMO SE DIZ</div><h2 style="text-align:center">${esc(R.e.pt)}</h2></div>
          ${R.ops.map(f => `<button class="pd-opt${S.esc === f ? (f === R.e.forma ? " ok" : " no") : ""}" lang="tca" data-op="${esc(f)}">${esc(f)}</button>`).join("")}
          <div class="pd-msg ${S.esc == null ? "" : S.esc === R.e.forma ? "ok" : "no"}">${S.esc == null ? "" : S.esc === R.e.forma ? "Isso!" : "Quase. Olhe o fim da palavra."}</div>
          <button class="pd-btn" data-a="proxEsc" ${S.esc === R.e.forma ? "" : "disabled"}>Continuar</button>`;
      } else if (S.passo === 2) {
        const f = frases[S.i], certo = (f.tcn.match(/\{([^}]+)\}/) || [])[1];
        const ops = shuf([s, ...shuf(D.ordem.filter(x => x !== s && sem(x) !== certo)).slice(0, 2)]);
        S.opsUse = S.opsUse && S.opsUse.i === S.i ? S.opsUse : { i: S.i, ops };
        const feito = S.esc === s;
        h += `<div class="pd-palco"><span class="pd-onde">${esc(f.onde)}</span><div class="pd-sub" style="font-weight:700;text-align:center">${esc(f.pt)}</div>
            <div class="pd-frase" lang="tca">${fraseHTML(f, feito, p.cor)}</div>
            ${feito ? "" : `<div class="pd-blocos">${S.opsUse.ops.map(x => bloco(x, "neutro", `data-use="${esc(x)}"`)).join("")}</div>`}
          </div>
          ${feito ? `<div style="display:flex;justify-content:center">${botaoSom(f.tcn)}</div>` : ""}
          <div class="pd-msg ${S.esc == null ? "" : feito ? "ok" : "no"}">${S.esc == null ? "Qual pedacinho completa a frase?" : feito ? "Isso! Leia a frase em voz alta." : `Não: ${esc(sem(S.esc))} é “${esc(peca(S.esc).nome)}”. Aqui precisa de “${esc(p.nome)}”.`}</div>
          ${feito ? `<button class="pd-guardar" data-a="guardar">${P.frases.some(x => x.tcn === f.tcn) ? "★ Guardada nas suas frases" : "☆ Guardar nas minhas frases"}</button>` : ""}
          <button class="pd-btn" data-a="proxUse" ${feito ? "" : "disabled"}>Continuar</button>`;
      } else if (S.passo === 3) {
        h += caca();
      } else {
        const n = S.erros <= 1 ? 3 : S.erros <= 4 ? 2 : 1;
        if (!S.salvo) { S.salvo = 1; P.est[s] = Math.max(P.est[s] || 0, n); if (!P.rev[s]) P.rev[s] = { n: 0, due: Date.now() + DIA }; save(); confete(); vibrar([30, 40, 30]); if (o.aoTerminar) o.aoTerminar({ suf: s, estrelas: n, pontos: S.pts || 0 }); }
        h += `<div class="pd-fim">${bloco(s, "", "disabled")}${estrelas(n)}<h2>Você já usa o “${esc(sem(s))}”!</h2><div class="pd-sub">Caça: ${S.pts || 0} pontos · ${S.erros} ${S.erros === 1 ? "erro" : "erros"} na lição</div></div>
          <div class="pd-sub" style="font-weight:700">AGORA VOCÊ CONSEGUE DIZER</div>
          <div class="pd-lista">${frases.map(f => `<div class="pd-card"><div lang="tca" style="font-weight:700;font-size:17px">${fraseHTML(f, true, p.cor)}</div><div class="pd-sub">${esc(f.pt)}</div>${botaoSom(f.tcn)}</div>`).join("")}</div>
          <button class="pd-btn" data-a="sair">${o.textoFim || "Terminar"}</button>
          <button class="pd-btn ghost" data-a="denovo">Jogar de novo</button>`;
      }
      el.innerHTML = h;
    }
    /* caça relâmpago: frases reais, ache as palavras com o pedacinho */
    const alvo = new Set(enc.map(e => nu(e.forma).split(" ").pop()));
    const poolCaca = shuf(frases.concat(D.ordem.filter(x => x !== s).flatMap(x => peca(x).frases)).map(f => f.tcn.replace(/[{}]/g, "")))
      .filter((t, i, a) => a.indexOf(t) === i);
    // garante que a maioria das frases tenha alvo
    const comAlvo = t => t.split(/\s+/).some(w => ehAlvo(w));
    function ehAlvo(w) { const c = nu(w.replace(/[.,!?;:]/g, "")); return alvo.has(c) || (c.endsWith(nu(sem(s))) && FORMAS[c] && FORMAS[c].suf === s) || (frases.some(f => nu(f.tcn).includes("{" + nu(sem(s)) + "}") && nu(f.tcn.replace(/[{}]/g, "")).split(/\s+/).map(x => x.replace(/[.,!?;:]/g, "")).includes(c) && nu(f.tcn).split(/\s+/).find(x => x.replace(/[{}]/g, "").replace(/[.,!?;:]/g, "") === c && x.includes("{")))); }
    const ordemCaca = poolCaca.filter(comAlvo).concat(poolCaca.filter(t => !comAlvo(t)).slice(0, 2));
    function caca() {
      if (!S.c) { S.c = { fi: 0, ach: [], err: [], t0: Date.now(), dur: 35000 }; S.pts = 0; S.timer = setInterval(() => { const b = el.querySelector("#pdTempo"); const r = Math.max(0, 1 - (Date.now() - S.c.t0) / S.c.dur); if (b) b.style.width = (r * 100) + "%"; if (r <= 0) { clearInterval(S.timer); S.passo = 1; S.i = 0; S.esc = null; tela(); } }, 200); }
      const t = ordemCaca[S.c.fi % ordemCaca.length], ws = t.split(/\s+/);
      const falta = ws.filter((w, i) => ehAlvo(w) && !S.c.ach.includes(i)).length;
      return `<div class="pd-placar"><span>${S.pts} pts</span><span style="color:var(--pd)">${bloco(s, "pd-peq", "disabled")}</span></div>
        <div class="pd-tempo"><i id="pdTempo" style="width:100%"></i></div>
        <div class="pd-palco"><div class="pd-sub" style="font-weight:700">TOQUE NAS PALAVRAS QUE TÊM O “${esc(sem(s)).toUpperCase()}”</div>
        <div class="pd-chips" lang="tca">${ws.map((w, i) => `<button data-w="${i}" class="${S.c.ach.includes(i) ? "ok" : S.c.err.includes(i) ? "no" : ""}">${esc(w)}</button>`).join("")}</div></div>
        <button class="pd-btn ghost" data-a="pula">${falta ? "Não tem mais nenhuma" : "Próxima frase"}</button>`;
    }
    el.onclick = ev => {
      const b = ev.target.closest("button"); if (!b || b.disabled) return;
      const a = b.dataset.a;
      if (a === "sair") { clearInterval(S.timer); if (o.voltar) o.voltar(); return; }
      if (a === "denovo") { clearInterval(S.timer); abrir(el, o); return; }
      if (S.passo === 0) {
        if (a === "regra") S.regra = 1; else if (a === "intro") S.intro = 1;
        else if (a === "encaixa") { S.on = 1; vibrar(20); }
        else if (a === "proxVer") { S.on = 0; if (S.i < enc.length - 1) S.i++; else { S.passo = 3; S.i = 0; } }
      } else if (S.passo === 1) {
        const R = escolhas[S.i];
        if (b.dataset.op != null && S.esc !== R.e.forma) { S.esc = b.dataset.op; if (S.esc === R.e.forma) { S.acertos++; vibrar(20); } else { S.erros++; vibrar([60]); } }
        else if (a === "proxEsc") { S.esc = null; if (S.i < escolhas.length - 1) S.i++; else { S.passo = 2; S.i = 0; S.esc = null; } }
      } else if (S.passo === 2) {
        if (b.dataset.use && S.esc !== s) { S.esc = b.dataset.use; if (S.esc === s) vibrar(20); else { S.erros++; vibrar([60]); } }
        else if (a === "guardar") { const f = frases[S.i]; const k = P.frases.findIndex(x => x.tcn === f.tcn); if (k >= 0) P.frases.splice(k, 1); else P.frases.push({ tcn: f.tcn, pt: f.pt, suf: s }); save(); }
        else if (a === "proxUse") { S.esc = null; if (S.i < frases.length - 1) S.i++; else { S.passo = 4; } }
      } else if (S.passo === 3) {
        const t = ordemCaca[S.c.fi % ordemCaca.length], ws = t.split(/\s+/);
        if (b.dataset.w != null) {
          const i = +b.dataset.w; if (S.c.ach.includes(i)) return;
          if (ehAlvo(ws[i])) { S.c.ach.push(i); S.pts += 10; vibrar(15); if (!ws.some((w, j) => ehAlvo(w) && !S.c.ach.includes(j))) { S.pts += 5; setTimeout(() => { if (S.passo !== 3) return; S.c.fi++; S.c.ach = []; S.c.err = []; tela(); }, 450); } }
          else { if (!S.c.err.includes(i)) { S.c.err.push(i); S.pts = Math.max(0, S.pts - 5); vibrar([60]); } }
        } else if (a === "pula") {
          const faltam = ws.filter((w, j) => ehAlvo(w) && !S.c.ach.includes(j)).length;
          if (faltam) { S.pts = Math.max(0, S.pts - 5); b.textContent = `Ainda tem ${faltam}!`; vibrar([60]); return; }
          S.c.fi++; S.c.ach = []; S.c.err = [];
        }
        const y = el.querySelector("#pdTempo"); const w = y ? y.style.width : null; tela(); const y2 = el.querySelector("#pdTempo"); if (y2 && w) y2.style.width = w; return;
      }
      tela();
    };
    tela();
  }

  /* ---------- Raio-X: desmontar palavras longas ---------- */
  function raiox(el, o = {}) {
    const L = shuf(D.raiox).slice(0, 5); let n = 0, erros = 0;
    el.innerHTML = ""; el.classList.add("pd"); el.style.setProperty("--pd", "#14293A"); el.style.setProperty("--pdbg", "#EDF1F9");
    const corDe = k => { const s = D.ordem.find(x => sem(x) === k); return s ? peca(s).cor : "#14293A"; };
    let st;
    function novo() {
      const w = L[n], letras = w.forma.match(/\P{M}\p{M}*/gu), cortes = [];
      let acc = 0; w.partes.slice(0, -1).forEach(pt => { acc += pt.match(/\P{M}\p{M}*/gu).length; cortes.push(acc); });
      st = { w, letras, cortes, feitos: [], erro: null };
    }
    function tela() {
      if (n >= L.length) {
        const est = erros <= 1 ? 3 : erros <= 4 ? 2 : 1; P.est.raiox = Math.max(P.est.raiox || 0, est); save(); confete();
        el.innerHTML = `<div class="pd-top"><button class="pd-x" data-a="sair" aria-label="Sair">✕</button><div class="pd-bar"><i style="width:100%"></i></div></div>
          <div class="pd-fim"><div style="font-size:52px">🔍</div>${estrelas(est)}<h2>Você desmontou ${L.length} palavras dos livros</h2><div class="pd-sub">Palavra comprida em Ticuna é só raiz + pedacinhos. Agora você enxerga as peças.</div></div>
          <button class="pd-btn" data-a="sair">Terminar</button><button class="pd-btn ghost" data-a="denovo">Outras palavras</button>`;
        return;
      }
      const { w, letras, cortes, feitos } = st, pronto = feitos.length === cortes.length;
      let h = `<div class="pd-top"><button class="pd-x" data-a="sair" aria-label="Sair">✕</button><div class="pd-bar"><i style="width:${100 * n / L.length}%"></i></div><span class="pd-sub">${n + 1}/${L.length}</span></div>
        <div class="pd-palco"><div class="pd-sub" style="font-weight:700">RAIO-X · ${pronto ? "PRONTO" : `CORTE ONDE COMEÇA CADA PEDACINHO (${cortes.length - feitos.length})`}</div>
        <div class="pd-letras${letras.length > 11 ? " longa" : ""}" lang="tca" style="font-size:${letras.length > 11 ? 21 : letras.length > 8 ? 24 : 27}px">`;
      letras.forEach((l, i) => { h += `<span>${esc(l)}</span>`; if (i < letras.length - 1) h += `<button class="corte${feitos.includes(i + 1) ? " feito" : st.erro === i + 1 ? " erro" : ""}" data-c="${i + 1}" aria-label="Cortar depois de ${esc(letras.slice(0, i + 1).join(""))}" ${pronto ? "disabled" : ""}></button>`; });
      h += `</div>${pronto ? `<div class="pd-partes">${w.partes.map((pt, i) => `<div class="pd-parte" style="--c:${i ? corDe(pt) : "#14293A"}"><b lang="tca">${i ? "-" : ""}${esc(pt)}</b><small>${i ? esc(D.pedacoPt[pt] || "") : esc(D.pedacoPt[pt] || "raiz")}</small></div>`).join('<span style="align-self:center;font-weight:700">+</span>')}</div>
          <h2 style="text-align:center">= ${esc(w.pt)}</h2>${w.nota ? `<div class="pd-sub">${esc(w.nota)}</div>` : ""}` : `<div class="pd-sub">Toque entre as letras.</div>`}</div>
        <div class="pd-msg ${st.erro ? "no" : ""}">${st.erro ? "Aí não. Procure um pedacinho que você conhece no fim." : ""}</div>
        <button class="pd-btn" data-a="prox" ${pronto ? "" : "disabled"}>Próxima palavra</button>`;
      el.innerHTML = h;
    }
    el.onclick = ev => {
      const b = ev.target.closest("button"); if (!b || b.disabled) return;
      if (b.dataset.a === "sair") { if (o.voltar) o.voltar(); return; }
      if (b.dataset.a === "denovo") { raiox(el, o); return; }
      if (b.dataset.a === "prox") { n++; if (n < L.length) novo(); tela(); return; }
      if (b.dataset.c) { const c = +b.dataset.c; if (st.cortes.includes(c)) { if (!st.feitos.includes(c)) st.feitos.push(c); st.erro = null; vibrar(20); } else { st.erro = c; erros++; vibrar([60]); } tela(); }
    };
    novo(); tela();
  }

  /* ---------- Corrida de 60 s com todas as peças ---------- */
  function corrida(el, o = {}) {
    const lista = o.pecas && o.pecas.length ? o.pecas : D.ordem;
    const R = shuf(lista.flatMap(s => peca(s).encaixe.map(e => ({ s, e }))));
    let i = 0, pts = 0, combo = 0, esc_ = null; const t0 = Date.now(), dur = o.dur || 60000;
    el.innerHTML = ""; el.classList.add("pd");
    const tm = setInterval(() => { const r = Math.max(0, 1 - (Date.now() - t0) / dur); const b = el.querySelector("#pdTempo"); if (b) b.style.width = r * 100 + "%"; if (r <= 0) { clearInterval(tm); fim(); } }, 200);
    function fim() {
      if (o.revisao) { o.revisao.forEach(s => { const r = P.rev[s] || { n: 0 }; r.n = Math.min(r.n + 1, INTERV.length - 1); r.due = Date.now() + INTERV[r.n] * DIA; P.rev[s] = r; }); save(); confete();
        el.innerHTML = `<div class="pd-top"><button class="pd-x" data-a="sair" aria-label="Sair">✕</button></div><div class="pd-fim"><div style="font-size:52px">✅</div><h2>Revisão feita: ${pts} pontos</h2><div class="pd-sub">Esses pedacinhos voltam daqui a alguns dias, cada vez com mais intervalo.</div></div><button class="pd-btn" data-a="sair">Voltar</button>`; return; }
      const rec = pts > P.recorde; if (rec) { P.recorde = pts; save(); confete(); }
      el.innerHTML = `<div class="pd-top"><button class="pd-x" data-a="sair" aria-label="Sair">✕</button></div><div class="pd-fim"><div style="font-size:52px">⏱️</div><h2>${pts} pontos</h2><div class="pd-sub">${rec ? "Novo recorde!" : `Seu recorde: ${P.recorde}`}</div></div>
        <button class="pd-btn" data-a="denovo">Correr de novo</button><button class="pd-btn ghost" data-a="sair">Voltar</button>`;
    }
    function tela() {
      const { s, e } = R[i % R.length], p = peca(s);
      // Na corrida a cor não pode entregar a resposta: palco, figura e blocos ficam neutros.
      el.style.setProperty("--pd", "#33475B"); el.style.setProperty("--pdbg", "#EEF2F6");
      const ops = R[i].ops || (R[i].ops = shuf(D.ordem.filter(x => x !== s)).slice(0, 2).concat(s));
      const w = (el.querySelector("#pdTempo") || {}).style;
      el.innerHTML = `<div class="pd-top"><button class="pd-x" data-a="sair" aria-label="Sair">✕</button><div class="pd-tempo" style="flex:1"><i id="pdTempo" style="width:${w ? w.width : "100%"}"></i></div></div>
        <div class="pd-placar"><span>${pts} pts</span><span>${combo > 1 ? `🔥 x${combo}` : ""}</span></div>
        <div class="pd-palco">${figura(e, { efeito: "" }, false)}<h2 style="text-align:center">${esc(e.pt)}</h2><div class="pd-palavra" lang="tca"><span>${esc(partir(e.forma, s)[0])}</span><span class="gap" style="border-bottom:3px dashed var(--pd);min-width:50px">&nbsp;</span></div></div>
        <div class="pd-blocos">${shuf(ops).map(x => bloco(x, "neutro", `data-r="${esc(x)}"`)).join("")}</div>
        <div class="pd-msg ${esc_ ? "no" : ""}">${esc_ ? "Esse não!" : ""}</div>`;
    }
    el.onclick = ev => {
      const b = ev.target.closest("button"); if (!b) return;
      if (b.dataset.a === "sair") { clearInterval(tm); if (o.voltar) o.voltar(); return; }
      if (b.dataset.a === "denovo") { clearInterval(tm); corrida(el, o); return; }
      if (b.dataset.r) { if (b.dataset.r === R[i % R.length].s) { combo++; pts += 10 * Math.min(combo, 5); esc_ = null; i++; vibrar(15); } else { combo = 0; esc_ = 1; vibrar([60]); } tela(); }
    };
    tela();
  }


  /* ---------- Ache o verbo: achar o verbo na frase e desmontar ---------- */
  const CORQ = { quem: "#00508F", acao: "#14293A" };
  function verbo(el, o = {}) {
    const L = shuf(D.verbos); let n = 0, erros = 0, st;
    el.innerHTML = ""; el.classList.add("pd"); el.style.setProperty("--pd", "#00508F"); el.style.setProperty("--pdbg", "#EDF1F9");
    const corParte = ([pt, , k]) => k === "suf" ? ((D.ordem.map(peca).find((x, i) => sem(D.ordem[i]) === pt) || {}).cor || "#6B7A8C") : CORQ[k];
    const novo = () => { const f = L[n], ws = f.tcn.split(/\s+/), vw = ws[f.v].replace(/[.,!?;:]/g, ""); const letras = vw.match(/\P{M}\p{M}*/gu); const cortes = []; let acc = 0; f.partes.slice(0, -1).forEach(([pt]) => { acc += pt.match(/\P{M}\p{M}*/gu).length; cortes.push(acc); }); st = { f, ws, vw, letras, cortes, fase: "achar", feitos: [], erroW: null, erroC: null }; };
    function tela() {
      if (n >= L.length) {
        const est = erros <= 2 ? 3 : erros <= 6 ? 2 : 1; P.est.verbo = Math.max(P.est.verbo || 0, est); save(); confete();
        el.innerHTML = `<div class="pd-top"><button class="pd-x" data-a="sair" aria-label="Sair">✕</button><div class="pd-bar"><i style="width:100%"></i></div></div>
          <div class="pd-fim"><div style="font-size:52px">🎯</div>${estrelas(est)}<h2>Você achou ${L.length} verbos</h2><div class="pd-sub">O jeito: o verbo começa com quem faz (tchi-, cu-, ni-, ta-...), tem a ação no meio e os pedacinhos no fim. E costuma ficar no fim da frase.</div></div>
          <button class="pd-btn" data-a="sair">Terminar</button><button class="pd-btn ghost" data-a="denovo">Jogar de novo</button>`;
        return;
      }
      const { f, ws } = st;
      let h = `<div class="pd-top"><button class="pd-x" data-a="sair" aria-label="Sair">✕</button><div class="pd-bar"><i style="width:${100 * n / L.length}%"></i></div><span class="pd-sub">${n + 1}/${L.length}</span></div>`;
      if (st.fase === "achar") {
        h += `<div class="pd-palco"><div class="pd-sub" style="font-weight:700">ONDE ESTÁ O VERBO (A AÇÃO)?</div><div class="pd-sub" style="text-align:center">${esc(f.pt)}</div>
          <div class="pd-chips" lang="tca">${ws.map((w, i) => `<button data-w="${i}" class="${st.erroW === i ? "no" : ""}">${colorir(w)}</button>`).join("")}</div></div>
          <div class="pd-msg ${st.erroW != null ? "no" : ""}">${st.erroW != null ? `Essa é “${esc(f.g[st.erroW])}”. O verbo começa com quem faz e muitas vezes fica perto do fim.` : "Dica: as cores são pedacinhos que você já conhece."}</div>`;
      } else if (st.fase === "cortar") {
        const pronto = st.feitos.length === st.cortes.length;
        h += `<div class="pd-palco"><div class="pd-sub" style="font-weight:700">${pronto ? "ACHOU! VEJA AS PEÇAS" : `DESMONTE O VERBO (${st.cortes.length - st.feitos.length} ${st.cortes.length - st.feitos.length === 1 ? "corte" : "cortes"})`}</div><div class="pd-letras${st.letras.length > 11 ? " longa" : ""}" lang="tca" style="font-size:${st.letras.length > 11 ? 21 : st.letras.length > 8 ? 24 : 27}px">`;
        st.letras.forEach((l, i) => { h += `<span>${esc(l)}</span>`; if (i < st.letras.length - 1) h += `<button class="corte${st.feitos.includes(i + 1) ? " feito" : st.erroC === i + 1 ? " erro" : ""}" data-c="${i + 1}" aria-label="Cortar depois de ${esc(st.letras.slice(0, i + 1).join(""))}" ${pronto ? "disabled" : ""}></button>`; });
        h += `</div>${pronto ? `<div class="pd-partes">${f.partes.map(pp => `<div class="pd-parte" style="--c:${corParte(pp)}"><b lang="tca">${esc(pp[0])}</b><small>${esc(pp[1])}</small></div>`).join('<span style="align-self:center;font-weight:700">+</span>')}</div><h2 style="text-align:center">= ${esc(f.g[f.v])}</h2>`
          : `<div class="pd-sub" style="text-align:center">Primeiro separe <b style="color:${CORQ.quem}">quem faz</b> (o começo), depois a <b>ação</b>, depois os pedacinhos.</div>`}</div>
          <div class="pd-msg no">${st.erroC ? "Aí não. Quem faz é curtinho: tchi, cu, ni, ta, ti..." : ""}</div>
          <button class="pd-btn" data-a="ordem" ${pronto ? "" : "disabled"}>Ver a ordem da frase</button>`;
      } else {
        h += `<div class="pd-palco"><div class="pd-sub" style="font-weight:700">A ORDEM DO TICUNA, PALAVRA POR PALAVRA</div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center">${ws.map((w, i) => `<div style="text-align:center;padding:6px 8px;border-radius:12px;background:${i === f.v ? "#14293A" : "#fff"};color:${i === f.v ? "#fff" : "inherit"}"><div lang="tca" style="font-weight:700;font-size:17px">${i === f.v ? esc(w) : colorir(w)}</div><div style="font-size:12px;opacity:.8">${esc(f.g[i])}</div></div>`).join("")}</div>
          <div style="font-weight:700;text-align:center">${esc(f.pt)}</div>
          <div class="pd-sub" style="text-align:center">${f.v === ws.length - 1 ? "O verbo ficou no fim. Em Ticuna isso é o normal." : "O verbo veio depois de quem e com quem; o resto da ideia vem depois dele."}</div></div>
          <button class="pd-btn" data-a="prox">${n < L.length - 1 ? "Próxima frase" : "Terminar"}</button>`;
      }
      el.innerHTML = h;
    }
    el.onclick = ev => {
      const b = ev.target.closest("button"); if (!b || b.disabled) return; const a = b.dataset.a;
      if (a === "sair") { if (o.voltar) o.voltar(); return; }
      if (a === "denovo") { verbo(el, o); return; }
      if (a === "ordem") st.fase = "ordem";
      else if (a === "prox") { n++; if (n < L.length) novo(); }
      else if (b.dataset.w != null) { const i = +b.dataset.w; if (i === st.f.v) { st.fase = "cortar"; st.erroW = null; vibrar(20); } else { st.erroW = i; erros++; vibrar([60]); } }
      else if (b.dataset.c) { const c = +b.dataset.c; if (st.cortes.includes(c)) { if (!st.feitos.includes(c)) st.feitos.push(c); st.erroC = null; vibrar(20); } else { st.erroC = c; erros++; vibrar([60]); } }
      tela();
    };
    novo(); tela();
  }

  /* ---------- Gêmeas: palavras parecidas ---------- */
  function gemeas(el, o = {}) {
    const ult = P.gemUlt || [], todos = shuf(D.gemeas.flatMap(g => g.itens.map(it => ({ g, it }))));
    const R = todos.filter(x => !ult.includes(x.it[0])).concat(todos.filter(x => ult.includes(x.it[0]))).slice(0, 10);
    R.forEach((x, k) => { x.inv = k % 2 === 1; }); P.gemUlt = R.map(x => x.it[0]); save();
    let i = 0, ok = 0, esc_ = null, seq = 0;
    el.innerHTML = ""; el.classList.add("pd"); el.style.setProperty("--pd", "#00508F"); el.style.setProperty("--pdbg", "#EDF1F9");
    function tela() {
      if (i >= R.length) {
        const est = ok >= 9 ? 3 : ok >= 6 ? 2 : 1; P.est.gemeas = Math.max(P.est.gemeas || 0, est); save(); confete();
        el.innerHTML = `<div class="pd-top"><button class="pd-x" data-a="sair" aria-label="Sair">✕</button><div class="pd-bar"><i style="width:100%"></i></div></div>
          <div class="pd-fim"><div style="font-size:52px">👯</div>${estrelas(est)}<h2>${ok} de ${R.length} de primeira</h2><div class="pd-sub">Olhe sempre o fim da palavra: é ali que mora a diferença.</div></div>
          <div class="pd-lista">${D.gemeas.map(g => `<div class="pd-card"><b>${esc(g.grupo)}</b>${g.itens.map(([w, pt]) => `<div><span lang="tca" style="font-weight:700">${colorir(w)}</span> <span class="pd-sub">${esc(pt)}</span></div>`).join("")}</div>`).join("")}</div>
          <button class="pd-btn" data-a="sair">Terminar</button><button class="pd-btn ghost" data-a="denovo">Jogar de novo</button>`;
        return;
      }
      const { g, it } = R[i]; const ops = R[i].ops || (R[i].ops = shuf([it, ...shuf(g.itens.filter(x => x !== it)).slice(0, 3)]));
      const certo = esc_ === it[0], inv = R[i].inv;
      el.innerHTML = `<div class="pd-top"><button class="pd-x" data-a="sair" aria-label="Sair">✕</button><div class="pd-bar"><i style="width:${100 * i / R.length}%"></i></div><span class="pd-sub">${seq > 1 ? "🔥 " + seq : ""}</span></div>
        <div class="pd-palco"><div class="pd-sub" style="font-weight:700">${inv ? "GÊMEAS · O QUE QUER DIZER…" : "GÊMEAS · QUAL É…"}</div>${inv ? `<h2 lang="tca" style="font-size:30px;text-align:center">${esc_ ? colorir(it[0]) : esc(it[0])}</h2>` : `<h2 style="font-size:30px;text-align:center">${esc(it[1])}</h2>`}</div>
        ${ops.map(([w, pt]) => `<button class="pd-opt${esc_ === w ? (w === it[0] ? " ok" : " no") : ""}" ${inv ? "" : 'lang="tca"'} data-op="${esc(w)}">${inv ? esc(pt) + (esc_ ? ` <span class="pd-sub" lang="tca">(${esc(w)})</span>` : "") : esc_ ? colorir(w) : esc(w)}</button>`).join("")}
        <div class="pd-msg ${esc_ == null ? "" : certo ? "ok" : "no"}">${esc_ == null ? "" : certo ? "Isso!" : `${esc(esc_)} é “${esc(g.itens.find(x => x[0] === esc_)[1])}”.`}</div>
        <button class="pd-btn" data-a="prox" ${certo ? "" : "disabled"}>Continuar</button>`;
    }
    el.onclick = ev => {
      const b = ev.target.closest("button"); if (!b || b.disabled) return; const a = b.dataset.a;
      if (a === "sair") { if (o.voltar) o.voltar(); return; }
      if (a === "denovo") { gemeas(el, o); return; }
      if (a === "prox") { i++; esc_ = null; R[i - 1].errou ? seq = 0 : 0; }
      else if (b.dataset.op != null && esc_ !== R[i].it[0]) { esc_ = b.dataset.op; if (esc_ === R[i].it[0]) { if (!R[i].errou) { ok++; seq++; } vibrar(20); } else { R[i].errou = 1; seq = 0; vibrar([60]); } }
      tela();
    };
    tela();
  }

  /* ---------- tela com todas as peças ---------- */
  function hub(el) {
    el.classList.add("pd"); el.style.setProperty("--pd", "#00508F"); el.style.setProperty("--pdbg", "#EDF1F9");
    daTrilha(); const feitas = D.ordem.filter(feito).length, prox = D.ordem.find(s => !feito(s));
    const chefeOk = feitas >= 4, hoje = D.ordem.filter(s => P.rev[s] && P.rev[s].due <= Date.now());
    el.innerHTML = `
      <div><div class="pd-sub" style="font-weight:700">JOGO</div><h2 style="font-size:28px">Pedacinhos</h2>
      <p class="pd-sub" style="margin:4px 0 0">Em Ticuna, um pedacinho no fim da palavra muda o sentido: <b lang="tca">ĩpata</b> casa, <b lang="tca">ĩpata<span style="color:${peca("-wa").cor}">wa</span></b> em casa. Aprenda um por vez e use em frases de verdade da pregação.</p></div>
      ${hoje.length ? `<button class="pd-card" data-x="revisao" style="background:#FFF7E6;border-color:#F2A900"><span class="pd-sub" style="font-weight:700">REVISÃO DE HOJE · 30 SEGUNDOS</span><span style="display:flex;gap:8px;flex-wrap:wrap">${hoje.map(s => bloco(s, "pd-peq", "tabindex=-1")).join("")}</span><span class="pd-sub">Revisar no dia certo é o que faz o pedacinho ficar na memória.</span></button>` : ""}
      ${prox ? `<button class="pd-card" data-s="${esc(prox)}" style="background:${peca(prox).fundo};border-color:${peca(prox).cor}"><span class="pd-sub" style="font-weight:700">CONTINUAR</span><span style="display:flex;gap:12px;align-items:center">${bloco(prox, "", "tabindex=-1")}<span><b>${esc(peca(prox).sentido)}</b><br><span class="pd-sub">4 jogos curtos · uns 3 minutos</span></span></span></button>` : ""}
      ${(D.grupos || [{ nome: "Pedacinhos", desc: "", pecas: D.ordem }]).map((g, gi) => { const feitosG = g.pecas.filter(feito).length; return `<section class="pd-grupo" aria-label="${esc(g.nome)}">
        <div class="pd-grupo-top"><h3 style="font-size:18px">${gi + 1}. ${esc(g.nome)}</h3><span class="pd-sub" style="font-weight:700">${feitosG}/${g.pecas.length}</span></div>
        <div class="pd-sub" style="margin-top:-8px">${esc(g.desc)}</div>
        <div class="pd-grade">${g.pecas.map(s => { const p = peca(s); return `<button class="pd-card pd-peca" style="--c:${p.cor}" data-s="${esc(s)}"><span style="font-weight:800;font-size:24px;color:${p.cor}" lang="tca">${esc(sem(s))}</span><span style="font-weight:600;font-size:14px">${esc(p.sentido)}</span>${P.est[s] ? estrelas(P.est[s]) : P.trilha[s] ? '<span class="pd-sub" style="font-weight:700;color:#1F7A4D">✓ feito na trilha</span>' : estrelas(0)}</button>`; }).join("")}</div></section>`; }).join("")}
      <div class="pd-sub" style="font-weight:700;margin-top:4px">DESAFIOS</div>
      <button class="pd-card" data-x="raiox"><span style="display:flex;gap:12px;align-items:center"><span style="font-size:34px">🔍</span><span><b>Raio-X</b><br><span class="pd-sub">Desmonte palavras compridas dos livros: ngutaque'egüwa = reunião + vários + em</span></span></span>${estrelas(P.est.raiox || 0)}</button>
      <button class="pd-card" data-x="verbo"><span style="display:flex;gap:12px;align-items:center"><span style="font-size:34px">🎯</span><span><b>Ache o verbo</b><br><span class="pd-sub">Frases da porta: ache a ação no meio dos pedacinhos, desmonte e veja a ordem do Ticuna</span></span></span>${estrelas(P.est.verbo || 0)}</button>
      <button class="pd-card" data-x="gemeas"><span style="display:flex;gap:12px;align-items:center"><span style="font-size:34px">👯</span><span><b>Gêmeas</b><br><span class="pd-sub">Palavras parecidas que confundem: cuma, cumaã, cuca', cuü̃, curü...</span></span></span>${estrelas(P.est.gemeas || 0)}</button>
      <button class="pd-card" data-x="corrida"><span style="display:flex;gap:12px;align-items:center"><span style="font-size:34px">⏱️</span><span><b>Corrida de 60 segundos</b><br><span class="pd-sub">Os pedacinhos que você já sabe, misturados, com combo. Recorde: ${P.recorde}</span></span></span></button>
      <div class="pd-card" style="background:${chefeOk ? "#FFF7E6" : "#fff"}"><span class="pd-sub" style="font-weight:700">${chefeOk ? "FRASE-CHEFE LIBERADA" : `FRASE-CHEFE · faltam ${Math.max(0, 4 - feitas)} pedacinhos`}</span>
        <div lang="tca" style="font-size:18px;font-weight:700">${chefeOk ? colorir(D.chefe.tcn) : esc(D.chefe.tcn).replace(/[^\s]/g, "•")}</div>
        <div class="pd-sub">${chefeOk ? esc(D.chefe.pt) + " Quatro pedacinhos numa frase que você usa na porta." : "Uma frase real da porta com 4 pedacinhos. Ela aparece aqui quando você souber 4."}</div></div>
      <div class="pd-sub" style="font-weight:700;margin-top:4px">MINHAS FRASES (${P.frases.length})</div>
      ${P.frases.length ? `<div class="pd-lista">${P.frases.map(f => `<div class="pd-card"><div lang="tca" style="font-weight:700">${colorir(f.tcn.replace(/[{}]/g, ""))}</div><div class="pd-sub">${esc(f.pt)}</div>${botaoSom(f.tcn)}</div>`).join("")}</div>` : `<div class="pd-sub">As frases que você guardar nos jogos ficam aqui, para usar na pregação.</div>`}
    `;
    const volta = () => { el.onclick = null; hub(el); scrollTo(0, 0); };
    el.onclick = ev => {
      const b = ev.target.closest("[data-s],[data-x]"); if (!b) return;
      el.classList.remove("pd"); scrollTo(0, 0);
      if (b.dataset.s) abrir(el, { suf: b.dataset.s, voltar: volta });
      else if (b.dataset.x === "raiox") raiox(el, { voltar: volta });
      else if (b.dataset.x === "verbo") verbo(el, { voltar: volta });
      else if (b.dataset.x === "gemeas") gemeas(el, { voltar: volta });
      else if (b.dataset.x === "revisao") corrida(el, { voltar: volta, pecas: hoje.concat(D.ordem.filter(s => feito(s) && !hoje.includes(s))).slice(0, 4), revisao: hoje, dur: 30000 });
      else { const sabe = D.ordem.filter(feito); corrida(el, { voltar: volta, pecas: sabe.length >= 3 ? sabe : D.ordem.slice(0, 6) }); }
    };
  }

  window.JogoSufixo = { abrir, hub, raiox, corrida, verbo, gemeas, colorir, progresso: () => P };
})();
