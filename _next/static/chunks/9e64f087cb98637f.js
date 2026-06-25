(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 42226, e => {
    "use strict";
    var t = e.i(43476),
        r = e.i(71645);
    let s = ["/opt/bibi-logo-315.webp", "/opt/emoji-heart-168.webp", "/opt/emoji-coin-168.webp", "/opt/emoji-cookie-168.webp", "/opt/emoji-train-168.webp", "/opt/emoji-gn-168.webp"],
        i = Math.PI * (3 - Math.sqrt(5));

    function a(e) {
        let t = 1e4 * Math.sin(9999 * e);
        return t - Math.floor(t)
    }
    let n = new Map;

    function l({
        tileSize: e = 600,
        opacity: l = .015,
        opacityMobile: o,
        opacityDesktop: c,
        parallax: d = !1,
        parallaxSpeed: m = .3,
        fadeEdges: u = !1,
        bgColorTop: x = "hsl(var(--background))",
        bgColorMiddle: h,
        bgColorBottom: b = "hsl(var(--background))",
        disableOnMobile: p = !0
    }) {
        let g = (0, r.useRef)(null),
            [f, w] = (0, r.useState)(null),
            [v, j] = (0, r.useState)(!1),
            [y, N] = (0, r.useState)(!1),
            [k, B] = (0, r.useState)(!1),
            S = h || x,
            z = `${e}`;
        (0, r.useEffect)(() => {
            let e = () => {
                j(window.innerWidth < 768), B(!0)
            };
            return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e)
        }, []), (0, r.useEffect)(() => {
            if (!g.current || p && v && k) return;
            let e = new IntersectionObserver(([t]) => {
                t.isIntersecting && (N(!0), e.disconnect())
            }, {
                rootMargin: "200px"
            });
            return e.observe(g.current), () => e.disconnect()
        }, [p, v, k]), (0, r.useEffect)(() => {
            if (!y || p && v) return;
            if (n.has(z)) return void w(n.get(z));
            let t = () => {
                let t = document.createElement("canvas"),
                    r = t.getContext("2d");
                if (!r) return;
                t.width = e, t.height = e;
                let l = .1 * e;
                (async () => {
                    let o = await Promise.all(s.map(e => new Promise(t => {
                            let r = new Image;
                            r.crossOrigin = "anonymous", r.onload = () => t(r), r.onerror = () => t(r), r.src = e
                        }))),
                        c = e / 2,
                        d = e / 2,
                        m = .48 * e;
                    for (let t = 0; t < 55; t++) {
                        let n = t * i,
                            u = Math.sqrt(t / 55) * m * 1.1,
                            x = c + Math.cos(n) * u,
                            h = d + Math.sin(n) * u,
                            b = 31 * t + 7,
                            p = (a(b) - .5) * e * .05,
                            g = (a(b + 50) - .5) * e * .05;
                        x = ((x + p) % e + e) % e, h = ((h + g) % e + e) % e;
                        let f = [...Array(s.length).keys()],
                            w = o[f[Math.floor(a(17 * t + 3) * f.length)]],
                            v = l * (.7 + (1 - t / 55) * .5);
                        w.complete && w.naturalWidth > 0 && r.drawImage(w, x - v / 2, h - v / 2, v, v)
                    }
                    let u = t.toDataURL("image/png");
                    n.set(z, u), w(u)
                })()
            };
            "requestIdleCallback" in window ? window.requestIdleCallback(() => {
                setTimeout(t, 500)
            }, {
                timeout: 3e3
            }) : setTimeout(t, 1e3)
        }, [e, z, y, p, v]), (0, r.useEffect)(() => {
            if (!d || !g.current || p && v) return;
            let e = !1,
                t = () => {
                    e || (requestAnimationFrame(() => {
                        if (!g.current) return;
                        let t = g.current.getBoundingClientRect(),
                            r = (window.scrollY - t.top - window.scrollY) * m;
                        g.current.style.backgroundPositionY = `${r}px`, e = !1
                    }), e = !0)
                };
            return window.addEventListener("scroll", t, {
                passive: !0
            }), () => window.removeEventListener("scroll", t)
        }, [d, m, p, v]);
        let E = v ? o ?? l : c ?? l,
            C = !(p && v && k);
        return (0, t.jsxs)(t.Fragment, {
            children: [(0, t.jsx)("div", {
                className: "absolute inset-0 pointer-events-none",
                style: {
                    background: `linear-gradient(to bottom, ${x} 0%, ${S} 25%, ${S} 75%, ${b} 100%)`
                },
                "aria-hidden": "true"
            }), C && (0, t.jsx)("div", {
                ref: g,
                className: "absolute inset-0 pointer-events-none",
                style: {
                    opacity: E,
                    backgroundRepeat: "repeat",
                    backgroundSize: `${e}px ${e}px`,
                    backgroundImage: f ? `url(${f})` : void 0,
                    contentVisibility: "auto",
                    containIntrinsicSize: "auto 500px"
                },
                "aria-hidden": "true"
            }), u && (0, t.jsxs)(t.Fragment, {
                children: [(0, t.jsx)("div", {
                    className: "absolute inset-x-0 top-0 h-32 pointer-events-none z-10",
                    style: {
                        background: `linear-gradient(to bottom, ${x} 0%, ${x} 30%, transparent 100%)`
                    },
                    "aria-hidden": "true"
                }), (0, t.jsx)("div", {
                    className: "absolute inset-x-0 bottom-0 h-32 pointer-events-none z-10",
                    style: {
                        background: `linear-gradient(to top, ${b} 0%, ${b} 30%, transparent 100%)`
                    },
                    "aria-hidden": "true"
                })]
            })]
        })
    }
    e.s(["EmojiPatternBackground", () => l])
}, 21502, e => {
    "use strict";
    var t = e.i(43476),
        r = e.i(71645),
        s = e.i(42226),
        i = e.i(50661);

    function a() {
        let e = (0, r.useRef)(null),
            [a, n] = (0, r.useState)(!1),
            {
                t: l
            } = (0, i.useLanguage)();
        return (0, r.useEffect)(() => {
            let t = new IntersectionObserver(([e]) => {
                e.isIntersecting && (n(!0), t.disconnect())
            }, {
                threshold: .3
            });
            return e.current && t.observe(e.current), () => t.disconnect()
        }, []), (0, t.jsxs)("section", {
            id: "tokenomics",
            className: "pt-16 md:pt-24 pb-12 md:pb-20 relative overflow-hidden",
            children: [(0, t.jsx)(s.EmojiPatternBackground, {
                tileSize: 300,
                opacity: .04,
                parallax: !0,
                parallaxSpeed: .2,
                fadeEdges: !0,
                bgColorTop: "oklch(0.18 0.015 75)",
                bgColorMiddle: "oklch(0.18 0.015 75)",
                bgColorBottom: "oklch(0.22 0.02 75)"
            }), (0, t.jsxs)("div", {
                className: "max-w-5xl mx-auto px-6 relative z-10",
                children: [(0, t.jsx)("h2", {
                    className: "text-3xl sm:text-4xl font-bold text-foreground mb-8 md:mb-12 text-center",
                    children: l("tokenomics.title")
                }), (0, t.jsxs)("div", {
                    className: "grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8 md:mb-12",
                    children: [(0, t.jsxs)("div", {
                        className: "bg-card border border-border rounded-2xl p-4 sm:p-6 text-center",
                        children: [(0, t.jsx)("p", {
                            className: "text-xl sm:text-2xl md:text-3xl font-bold text-foreground mb-1",
                            children: "1B"
                        }), (0, t.jsx)("p", {
                            className: "text-xs sm:text-sm text-muted-foreground",
                            children: l("tokenomics.totalSupply")
                        })]
                    }), (0, t.jsxs)("div", {
                        className: "bg-card border border-border rounded-2xl p-4 sm:p-6 text-center",
                        children: [(0, t.jsx)("p", {
                            className: "text-xl sm:text-2xl md:text-3xl font-bold text-foreground mb-1",
                            children: "0%"
                        }), (0, t.jsx)("p", {
                            className: "text-xs sm:text-sm text-muted-foreground",
                            children: l("tokenomics.tax")
                        })]
                    }), (0, t.jsxs)("div", {
                        className: "bg-card border border-border rounded-2xl p-4 sm:p-6 text-center",
                        children: [(0, t.jsx)("p", {
                            className: "text-xl sm:text-2xl md:text-3xl font-bold text-primary mb-1",
                            children: l("tokenomics.burned")
                        }), (0, t.jsx)("p", {
                            className: "text-xs sm:text-sm text-muted-foreground",
                            children: l("tokenomics.liquidity")
                        })]
                    }), (0, t.jsxs)("div", {
                        className: "bg-card border border-border rounded-2xl p-4 sm:p-6 text-center",
                        children: [(0, t.jsx)("p", {
                            className: "text-lg sm:text-2xl md:text-3xl font-bold text-primary mb-1",
                            children: l("tokenomics.renounced")
                        }), (0, t.jsx)("p", {
                            className: "text-xs sm:text-sm text-muted-foreground",
                            children: l("tokenomics.ownership")
                        })]
                    })]
                })]
            })]
        })
    }
    e.s(["TokenomicsSection", () => a])
}, 69142, e => {
    "use strict";
    var t = e.i(43476),
        r = e.i(57688),
        s = e.i(71645),
        i = e.i(50661);

    function a({
        className: e
    }) {
        return (0, t.jsx)("svg", {
            viewBox: "0 0 24 24",
            className: e,
            fill: "currentColor",
            children: (0, t.jsx)("path", {
                d: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
            })
        })
    }

    function n({
        className: e
    }) {
        return (0, t.jsx)("svg", {
            viewBox: "0 0 24 24",
            className: e,
            fill: "currentColor",
            children: (0, t.jsx)("path", {
                d: "M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"
            })
        })
    }

    function l() {
        let e = (0, s.useRef)(null),
            [l, o] = (0, s.useState)(!1),
            {
                t: c
            } = (0, i.useLanguage)();
        return (0, s.useEffect)(() => {
            let t = new IntersectionObserver(([e]) => {
                e.isIntersecting && (o(!0), t.disconnect())
            }, {
                threshold: .3
            });
            return e.current && t.observe(e.current), () => t.disconnect()
        }, []), (0, t.jsx)("section", {
            id: "community",
            className: "pt-2 md:pt-4 pb-12 md:pb-20 bg-card",
            children: (0, t.jsx)("div", {
                className: "max-w-5xl mx-auto px-6",
                children: (0, t.jsxs)("div", {
                    className: "grid md:grid-cols-2 gap-8 md:gap-12 items-center",
                    children: [(0, t.jsx)("div", {
                        ref: e,
                        className: `order-2 md:order-1 transition-all duration-700 ${l?"opacity-100 translate-y-0 scale-100":"opacity-0 translate-y-8 scale-90"}`,
                        children: (0, t.jsx)(r.default, {
                            src: "/opt/bibi-welcome-960.webp",
                            alt: "Bibi waving",
                            width: 400,
                            height: 400,
                            loading: "lazy",
                            className: "rounded-3xl w-full max-w-[220px] sm:max-w-[260px] md:max-w-[300px] mx-auto hover:scale-[1.02] transition-transform duration-300"
                        })
                    }), (0, t.jsxs)("div", {
                        className: "order-1 md:order-2",
                        children: [(0, t.jsx)("h2", {
                            className: "text-3xl sm:text-4xl font-bold text-foreground mb-6",
                            children: c("community.title")
                        }), (0, t.jsx)("p", {
                            className: "text-muted-foreground mb-8 leading-relaxed",
                            children: c("community.description")
                        }), (0, t.jsxs)("div", {
                            className: "flex flex-col sm:flex-row gap-3",
                            children: [(0, t.jsxs)("a", {
                                href: "https://x.com/bnbbibitoken",
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: "inline-flex items-center justify-center bg-foreground text-background hover:bg-foreground/90 rounded-full px-6 py-3 font-semibold transition-colors",
                                children: [(0, t.jsx)(a, {
                                    className: "mr-2 w-5 h-5"
                                }), c("community.page")]
                            }),(0, t.jsxs)("a", {
                                href: "https://t.me/bnbbibitoken",
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: "inline-flex items-center justify-center bg-foreground text-background hover:bg-foreground/90 rounded-full px-6 py-3 font-semibold transition-colors",
                                children: [(0, t.jsx)(n, {
                                    className: "mr-2 w-5 h-5"
                                }), c("community.telegram")]
                            })]
                        })]
                    })]
                })
            })
        })
    }
    e.s(["CommunitySection", () => l])
}, 72016, e => {
    "use strict";
    var t = e.i(43476),
        r = e.i(71645),
        s = e.i(78917);
    let i = (0, e.i(75254).default)("Play", [
        ["polygon", {
            points: "6 3 20 12 6 21 6 3",
            key: "1oa8hb"
        }]
    ]);
    var a = e.i(37727),
        n = e.i(57688),
        l = e.i(22016),
        o = e.i(50661);

    function c() {
        let [e, c] = (0, r.useState)(!1), [d, m] = (0, r.useState)(!1), u = (0, r.useRef)(null), x = (0, r.useRef)(null), {
            t: h
        } = (0, o.useLanguage)();
        (0, r.useEffect)(() => {
            let e = new IntersectionObserver(([t]) => {
                t.isIntersecting && (c(!0), e.disconnect())
            }, {
                threshold: .2
            });
            return u.current && e.observe(u.current), () => e.disconnect()
        }, []), (0, r.useEffect)(() => {
            d && x.current && (x.current.load(), x.current.play().catch(() => {}))
        }, [d]);
        let b = () => {
            m(!1), document.body.style.overflow = "", x.current && (x.current.pause(), x.current.currentTime = 0)
        };
        return (0, r.useEffect)(() => {
            let e = e => {
                "Escape" === e.key && b()
            };
            return d && window.addEventListener("keydown", e), () => window.removeEventListener("keydown", e)
        }, [d]), (0, t.jsxs)(t.Fragment, {
            children: [(0, t.jsx)("section", {
                ref: u,
                className: "pt-4 md:pt-6 pb-6 md:pb-8 bg-background",
                children: (0, t.jsxs)("div", {
                    className: "container mx-auto px-4",
                    children: [(0, t.jsxs)("div", {
                        className: `text-center mb-12 transition-all duration-700 ${e?"opacity-100 translate-y-0":"opacity-0 translate-y-8"}`,
                        children: [(0, t.jsx)("h2", {
                            className: "text-3xl md:text-4xl font-bold text-foreground",
                            children: h("video.title")
                        }), (0, t.jsx)("p", {
                            className: "text-lg text-muted-foreground mt-2",
                            children: h("video.subtitle")
                        })]
                    }), (0, t.jsx)("div", {
                        className: "max-w-4xl mx-auto",
                        children: (0, t.jsxs)("div", {
                            className: `grid md:grid-cols-2 gap-8 items-center transition-all duration-700 delay-200 ${e?"opacity-100 translate-y-0":"opacity-0 translate-y-8"}`,
                            children: [(0, t.jsxs)("div", {
                                className: "relative rounded-2xl overflow-hidden bg-card border border-border shadow-xl cursor-pointer group aspect-square",
                                onClick: () => {
                                    m(!0), document.body.style.overflow = "hidden"
                                },
                                children: [(0, t.jsx)(n.default, {
                                    src: "/opt/rachel-thumbnail-960.webp",
                                    alt: "Rachel Conlan talking about BiBi",
                                    fill: !0,
                                    loading: "lazy",
                                    className: "object-cover",
                                    sizes: "(max-width: 768px) 100vw, 400px",
                                    quality: 75
                                }), (0, t.jsx)("div", {
                                    className: "absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/40 transition-colors",
                                    children: (0, t.jsx)("div", {
                                        className: "w-20 h-20 rounded-full bg-primary flex items-center justify-center group-hover:scale-110 transition-transform",
                                        children: (0, t.jsx)(i, {
                                            className: "w-10 h-10 text-primary-foreground ml-1",
                                            fill: "currentColor"
                                        })
                                    })
                                })]
                            }), (0, t.jsxs)("div", {
                                className: "space-y-6",
                                children: [(0, t.jsx)("p", {
                                    className: `text-base md:text-lg text-muted-foreground italic transition-all duration-500 delay-200 ${e?"opacity-100 translate-x-0":"opacity-0 translate-x-8"}`,
                                    children: h("video.quote1")
                                }), (0, t.jsx)("blockquote", {
                                    className: `transition-all duration-500 delay-300 ${e?"opacity-100 translate-x-0":"opacity-0 translate-x-8"}`,
                                    children: (0, t.jsx)("p", {
                                        className: "text-xl md:text-2xl font-medium text-foreground italic",
                                        children: h("video.quote2")
                                    })
                                }), (0, t.jsx)("blockquote", {
                                    className: `transition-all duration-500 delay-500 ${e?"opacity-100 translate-x-0":"opacity-0 translate-x-8"}`,
                                    children: (0, t.jsx)("p", {
                                        className: "text-xl md:text-2xl font-medium text-primary italic",
                                        children: h("video.quote3")
                                    })
                                }), (0, t.jsx)("div", {
                                    className: `pt-4 transition-all duration-500 delay-700 ${e?"opacity-100 translate-y-0":"opacity-0 translate-y-4"}`,
                                    children: (0, t.jsxs)(l.default, {
                                        href: "https://x.com/bnbbibitoken/status/2012591908770681078",
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "inline-flex items-center bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-6 py-3 font-semibold transition-colors",
                                        children: [h("video.watchOnX"), " ", (0, t.jsx)(s.ExternalLink, {
                                            className: "w-4 h-4 ml-2"
                                        })]
                                    })
                                })]
                            })]
                        })
                    })]
                })
            }), d && (0, t.jsxs)("div", {
                className: "fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4",
                onClick: b,
                children: [(0, t.jsx)("button", {
                    onClick: b,
                    className: "absolute top-4 right-4 text-white/80 hover:text-white transition-colors z-10",
                    children: (0, t.jsx)(a.X, {
                        className: "w-8 h-8"
                    })
                }), (0, t.jsx)("div", {
                    className: "relative max-h-[90vh] max-w-md w-full",
                    onClick: e => e.stopPropagation(),
                    children: (0, t.jsx)("video", {
                        ref: x,
                        src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_2855-NE3NeWeqZlQGhZASmXQUl8ZhZzZckN.MOV",
                        className: "w-full h-full rounded-2xl",
                        playsInline: !0,
                        controls: !0,
                        autoPlay: !0,
                        preload: "none"
                    })
                })]
            })]
        })
    }
    e.s(["VideoSection", () => c], 72016)
}, 36471, e => {
    "use strict";
    var t = e.i(43476),
        r = e.i(71645),
        s = e.i(37727),
        i = e.i(75254);
    let a = (0, i.default)("ChevronLeft", [
            ["path", {
                d: "m15 18-6-6 6-6",
                key: "1wnfg3"
            }]
        ]),
        n = (0, i.default)("ChevronRight", [
            ["path", {
                d: "m9 18 6-6-6-6",
                key: "mthhwq"
            }]
        ]);
    var l = e.i(42226),
        o = e.i(50661);
    let c = [{
        src: "/opt/binance-crew-960.webp",
        alt: "Bibi mascot with Binance crew at Blockchain Week"
    }, {
        src: "/opt/blockchain-week-claw-machine-960.webp",
        alt: "Binance claw machine with Bibi plushies"
    }, {
        src: "/opt/blockchain-week-mascot-flag-960.webp",
        alt: "Bibi mascot costume with Binance flag"
    }, {
        src: "/opt/blockchain-week-keychain-960.webp",
        alt: "Bibi keychain at Blockchain Week Dubai"
    }, {
        src: "/opt/blockchain-week-plushie-box-960.webp",
        alt: "Bibi plushie in Binance box"
    }, {
        src: "/opt/blockchain-week-main-stage-960.webp",
        alt: "Bibi plushie at main stage"
    }, {
        src: "/opt/blockchain-week-mascot-hunt-960.webp",
        alt: "Binance mascot hunt announcement"
    }, {
        src: "/opt/blockchain-week-claw-playing-960.webp",
        alt: "Playing the claw machine"
    }, {
        src: "/opt/blockchain-week-humans-keychain-960.webp",
        alt: "Humans of Binance keychain"
    }, {
        src: "/opt/blockchain-week-photo-booth-960.webp",
        alt: "Bibi plushie at photo booth"
    }];

    function d() {
        let [e, i] = (0, r.useState)(null), {
            allLoaded: d
        } = function (e) {
            let [t, s] = (0, r.useState)(!1), [i, a] = (0, r.useState)(!1);
            return (0, r.useEffect)(() => {
                let e = setTimeout(() => {
                    let e, t, r = (e = document.querySelector("section:has(video), section:has([class*='video'])"), t = Array.from(document.querySelectorAll("section")).find(e => e.textContent ?.includes("Rachel Conlan")), e || t);
                    if (!r) {
                        let e = setTimeout(() => a(!0), 3e3);
                        return () => clearTimeout(e)
                    }
                    let s = new IntersectionObserver(([e]) => {
                        e.isIntersecting && (a(!0), s.disconnect())
                    }, {
                        threshold: .1
                    });
                    return s.observe(r), () => s.disconnect()
                }, 100);
                return () => clearTimeout(e)
            }, []), (0, r.useEffect)(() => {
                if (!i) return;
                let t = 0,
                    r = e.length;
                e.forEach(e => {
                    let i = new Image;
                    i.onload = i.onerror = () => {
                        ++t === r && s(!0)
                    }, i.src = e.src
                })
            }, [i, e]), {
                allLoaded: t,
                shouldPreload: i
            }
        }(c), {
            t: m
        } = (0, o.useLanguage)();
        return (0, t.jsxs)("section", {
            className: "pt-12 md:pt-20 pb-0",
            children: [(0, t.jsx)("div", {
                className: "container mx-auto max-w-7xl px-4",
                children: (0, t.jsxs)("div", {
                    className: "text-center mb-8 md:mb-12",
                    children: [(0, t.jsx)("h2", {
                        className: "text-3xl md:text-6xl font-bold mb-3 md:mb-4 text-balance",
                        children: m("bbw.title")
                    }), (0, t.jsx)("p", {
                        className: "text-lg md:text-xl text-muted-foreground text-pretty max-w-2xl mx-auto",
                        children: m("bbw.subtitle")
                    })]
                })
            }), (0, t.jsxs)("div", {
                className: "relative w-full overflow-hidden",
                children: [(0, t.jsx)(l.EmojiPatternBackground, {
                    tileSize: 350,
                    opacity: .06,
                    parallax: !0,
                    parallaxSpeed: .25,
                    fadeEdges: !0,
                    bgColorTop: "oklch(0.18 0.015 75)",
                    bgColorMiddle: "oklch(0.18 0.015 75)",
                    bgColorBottom: "transparent"
                }), (0, t.jsxs)("div", {
                    className: "container mx-auto max-w-7xl px-4 relative z-10",
                    children: [(0, t.jsx)("div", {
                        className: "grid grid-cols-2 sm:grid-cols-3 gap-3 py-4 lg:hidden",
                        children: c.map((e, r) => (0, t.jsxs)("div", {
                            onClick: () => i(r),
                            className: "relative overflow-hidden rounded-lg bg-muted group cursor-pointer aspect-square",
                            children: [(0, t.jsx)("img", {
                                src: e.src || "/placeholder.svg",
                                alt: e.alt,
                                className: `w-full h-full object-cover transition-all duration-500 group-hover:scale-105 ${d?"opacity-100":"opacity-0"}`,
                                loading: "lazy",
                                decoding: "async"
                            }), !d && (0, t.jsx)("div", {
                                className: "absolute inset-0 bg-muted animate-pulse"
                            }), (0, t.jsx)("div", {
                                className: "absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors"
                            })]
                        }, r))
                    }), (0, t.jsx)("div", {
                        className: "hidden lg:block columns-4 gap-4 py-6",
                        children: c.map((e, r) => (0, t.jsxs)("div", {
                            onClick: () => i(r),
                            className: "relative overflow-hidden rounded-lg bg-muted group cursor-pointer mb-4 break-inside-avoid",
                            children: [(0, t.jsx)("img", {
                                src: e.src || "/placeholder.svg",
                                alt: e.alt,
                                className: `w-full h-auto object-cover transition-all duration-500 group-hover:scale-105 ${d?"opacity-100":"opacity-0"}`,
                                loading: "lazy",
                                decoding: "async"
                            }), !d && (0, t.jsx)("div", {
                                className: "absolute inset-0 bg-muted animate-pulse h-48"
                            }), (0, t.jsx)("div", {
                                className: "absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors"
                            })]
                        }, r))
                    })]
                })]
            }), null !== e && (0, t.jsxs)("div", {
                className: "fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4",
                onClick: () => i(null),
                children: [(0, t.jsx)("button", {
                    onClick: () => i(null),
                    className: "absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-10",
                    children: (0, t.jsx)(s.X, {
                        className: "w-6 h-6 text-white"
                    })
                }), (0, t.jsx)("button", {
                    onClick: t => {
                        t.stopPropagation(), i(Math.max(0, e - 1))
                    },
                    disabled: 0 === e,
                    className: "absolute left-4 p-2 rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed text-white z-10",
                    children: (0, t.jsx)(a, {
                        className: "w-8 h-8"
                    })
                }), (0, t.jsx)("div", {
                    className: "relative w-full h-full max-w-5xl max-h-[90vh] flex items-center justify-center",
                    onClick: e => e.stopPropagation(),
                    children: (0, t.jsx)("img", {
                        src: c[e].src || "/placeholder.svg",
                        alt: c[e].alt,
                        className: "max-w-full max-h-full object-contain"
                    })
                }), (0, t.jsx)("button", {
                    onClick: t => {
                        t.stopPropagation(), i(Math.min(c.length - 1, e + 1))
                    },
                    disabled: e === c.length - 1,
                    className: "absolute right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed text-white z-10",
                    children: (0, t.jsx)(n, {
                        className: "w-8 h-8"
                    })
                }), (0, t.jsxs)("div", {
                    className: "absolute bottom-4 left-1/2 -translate-x-1/2 text-white/60 text-sm",
                    children: [e + 1, " / ", c.length]
                })]
            })]
        })
    }
    e.s(["BlockchainWeekSection", () => d], 36471)
}, 38445, e => {
    "use strict";
    var t = e.i(43476),
        r = e.i(71645),
        s = e.i(22016),
        i = e.i(50661);

    function a({
        children: e,
        zoomLevel: s = 2,
        lensSize: i = 150,
        imageSrc: a
    }) {
        let n = (0, r.useRef)(null),
            [l, o] = (0, r.useState)(!1),
            [c, d] = (0, r.useState)({
                x: 0,
                y: 0
            }),
            [m, u] = (0, r.useState)(null),
            [x, h] = (0, r.useState)(null),
            [b, p] = (0, r.useState)(!1);
        (0, r.useEffect)(() => {
            let e = () => {
                p(window.matchMedia("(max-width: 768px)").matches || "ontouchstart" in window)
            };
            return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e)
        }, []), (0, r.useEffect)(() => {
            if (b) return;
            let e = new Image;
            e.crossOrigin = "anonymous", e.onload = () => {
                u({
                    width: e.naturalWidth,
                    height: e.naturalHeight
                })
            }, e.src = a
        }, [a, b]), (0, r.useEffect)(() => {
            if (b || !n.current) return;
            let e = () => {
                let e = n.current ?.querySelector("img");
                e && h({
                    width: e.offsetWidth,
                    height: e.offsetHeight
                })
            };
            return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e)
        }, [b]);
        let g = (() => {
            let e, t;
            if (b || !x || !m) return {};
            let r = x.width / x.height,
                a = m.width / m.height,
                n = 0,
                l = 0;
            a > r ? n = ((e = (t = x.height * s) * a) - x.width * s) / 2 : l = ((t = (e = x.width * s) / a) - x.height * s) / 2;
            let o = c.x / x.width,
                d = c.y / x.height,
                u = o * x.width * s + n - i / 2,
                h = d * x.height * s + l - i / 2;
            return {
                backgroundSize: `${e}px ${t}px`,
                backgroundPosition: `-${u}px -${h}px`
            }
        })();
        return b ? (0, t.jsx)(t.Fragment, {
            children: e
        }) : (0, t.jsxs)("div", {
            ref: n,
            className: "relative cursor-zoom-in",
            onMouseEnter: () => o(!0),
            onMouseLeave: () => o(!1),
            onMouseMove: e => {
                b || ((e, t) => {
                    if (!n.current) return;
                    let r = n.current.getBoundingClientRect(),
                        s = e - r.left,
                        i = t - r.top;
                    d({
                        x: Math.max(0, Math.min(s, r.width)),
                        y: Math.max(0, Math.min(i, r.height))
                    })
                })(e.clientX, e.clientY)
            },
            children: [e, l && x && m && (0, t.jsx)("div", {
                className: "pointer-events-none absolute z-50 rounded-full border-2 border-primary/50 shadow-2xl overflow-hidden",
                style: {
                    width: i,
                    height: i,
                    left: c.x - i / 2,
                    top: c.y - i / 2,
                    backgroundImage: `url(${a})`,
                    backgroundRepeat: "no-repeat",
                    ...g
                }
            })]
        })
    }
    var n = e.i(42226);

    function l({
        className: e
    }) {
        return (0, t.jsxs)("svg", {
            viewBox: "0 0 24 24",
            className: e,
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            children: [(0, t.jsx)("path", {
                d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"
            }), (0, t.jsx)("polyline", {
                points: "15 3 21 3 21 9"
            }), (0, t.jsx)("line", {
                x1: "10",
                y1: "14",
                x2: "21",
                y2: "3"
            })]
        })
    }
    let o = [{
            base: "bibi-samurai",
            alt: "Bibi samurai"
        }, {
            base: "bibi-hiking",
            alt: "Bibi hiking"
        }, {
            base: "bibi-train",
            alt: "Bibi on train"
        }, {
            base: "bibi-clouds",
            alt: "Bibi in clouds"
        }, {
            base: "bibi-airplane",
            alt: "Bibi airplane"
        }, {
            base: "bibi-private-jet",
            alt: "Bibi private jet"
        }, {
            base: "bibi-scifi",
            alt: "Bibi sci-fi"
        }, {
            base: "bibi-ipod",
            alt: "Bibi with iPod"
        }, {
            base: "bibi-meditation",
            alt: "Bibi meditating on mountain"
        }],
        c = [{
            base: "bibi-dragonball",
            alt: "Bibi Dragon Ball"
        }, {
            base: "bibi-doraemon",
            alt: "Bibi Doraemon"
        }, {
            base: "bibi-monument",
            alt: "Bibi monument"
        }, {
            base: "bibi-grassfield",
            alt: "Bibi grass field"
        }, {
            base: "bibi-spa",
            alt: "Bibi spa"
        }, {
            base: "bibi-trading",
            alt: "Bibi trading"
        }, {
            base: "bibi-karate",
            alt: "Bibi karate"
        }],
        d = [...o, ...c];

    function m({
        images: e,
        direction: r,
        imagesLoaded: s
    }) {
        let i = [...e, ...e];
        return (0, t.jsx)("div", {
            className: "overflow-hidden",
            children: (0, t.jsx)("div", {
                className: `flex gap-4 ${"left"===r?"animate-slide-left":"animate-slide-right"}`,
                style: {
                    width: "max-content"
                },
                children: i.map((e, r) => (0, t.jsxs)("div", {
                    className: "relative w-[200px] md:w-[280px] h-[200px] md:h-[280px] flex-shrink-0 rounded-xl overflow-hidden bg-muted",
                    children: [(0, t.jsxs)("picture", {
                        children: [(0, t.jsx)("source", {
                            media: "(min-width: 768px)"
                        }), (0, t.jsx)("img", {
                            src: `/opt/${e.base}-350.webp`,
                            alt: e.alt,
                            width: 200,
                            height: 200,
                            className: `w-full h-full object-cover transition-opacity duration-500 ${s?"opacity-100":"opacity-0"}`,
                            loading: "lazy",
                            decoding: "async"
                        })]
                    }), !s && (0, t.jsx)("div", {
                        className: "absolute inset-0 bg-muted animate-pulse"
                    })]
                }, r))
            })
        })
    }

    function u() {
        let e = function () {
                let [e, t] = (0, r.useState)(!1);
                return (0, r.useEffect)(() => {
                    let e = document.getElementById("contract");
                    if (!e) return;
                    let r = new IntersectionObserver(([e]) => {
                        if (e.isIntersecting) {
                            let e = 0,
                                s = d.length;
                            d.forEach(r => {
                                let i = new window.Image;
                                i.onload = i.onerror = () => {
                                    ++e === s && t(!0)
                                }, i.src = `/opt/${r.base}-350.webp`
                            }), r.disconnect()
                        }
                    }, {
                        threshold: .2
                    });
                    return r.observe(e), () => r.disconnect()
                }, []), e
            }(),
            {
                t: u
            } = (0, i.useLanguage)(),
            x = "https://x.com/binance/status/1993590550662967781";
        return (0, t.jsxs)("section", {
            id: "story",
            className: "pt-12 md:pt-24 pb-0 bg-background relative",
            children: [(0, t.jsx)("div", {
                className: "max-w-5xl mx-auto px-6 relative z-10",
                children: (0, t.jsxs)("div", {
                    className: "grid md:grid-cols-2 gap-8 md:gap-16 items-center",
                    children: [(0, t.jsxs)("div", {
                        className: "order-2 md:order-1",
                        children: [(0, t.jsx)("span", {
                            className: "text-primary font-semibold text-sm uppercase tracking-wide",
                            children: u("story.origin")
                        }), (0, t.jsx)("h2", {
                            className: "text-3xl sm:text-4xl font-bold text-foreground mt-2 mb-4 md:mb-6",
                            children: u("story.title")
                        }), (0, t.jsxs)("div", {
                            className: "space-y-4 text-muted-foreground leading-relaxed",
                            children: [(0, t.jsxs)("p", {
                                children: [(0, t.jsx)("span", {
                                    className: "text-foreground/65 font-mono text-[0.9em]",
                                    children: u("story.p1.year")
                                }), u("story.p1.text")]
                            }), (0, t.jsxs)("p", {
                                children: [(0, t.jsx)("span", {
                                    className: "text-foreground/65 font-mono text-[0.9em]",
                                    children: u("story.p2.year")
                                }), u("story.p2.text")]
                            }), (0, t.jsxs)("p", {
                                children: [(0, t.jsx)("span", {
                                    className: "text-foreground/65 font-mono text-[0.9em]",
                                    children: u("story.p3.year")
                                }), u("story.p3.part1"), (0, t.jsxs)("a", {
                                    href: "https://x.com/binance/status/1993590550662967781",
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    className: "text-primary font-semibold hover:text-primary/80 cursor-pointer inline-flex items-center",
                                    children: [u("story.p3.officialAI"), (0, t.jsx)(l, {
                                        className: "w-3.5 h-3.5 ml-1"
                                    })]
                                }), u("story.p3.part1b"), (0, t.jsx)("a", {
                                    href: x,
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    className: "text-primary font-semibold hover:text-primary/80 cursor-pointer",
                                    children: u("story.p3.highlight")
                                }), u("story.p3.part2"), (0, t.jsx)("a", {
                                    href: x,
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    className: "text-primary font-semibold hover:text-primary/80 cursor-pointer",
                                    children: u("story.p3.highlight2")
                                }), u("story.p3.part3"), (0, t.jsxs)("a", {
                                    href: x,
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    className: "text-primary font-semibold hover:text-primary/80 cursor-pointer inline-flex items-center",
                                    children: [u("story.p3.highlight3"), (0, t.jsx)(l, {
                                        className: "w-3.5 h-3.5 ml-1"
                                    })]
                                }), u("story.p3.part4")]
                            }), (0, t.jsx)("p", {
                                className: "text-foreground/85 font-semibold",
                                children: u("story.p4")
                            })]
                        }), (0, t.jsx)("div", {
                            className: "mt-6",
                            children: (0, t.jsxs)(s.default, {
                                href: "https://pancakeswap.finance/swap?outputCurrency=0x7875d519c3e0b2bfa212a548925ac1b480d12a9d",
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: "inline-flex items-center bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-6 py-3 font-semibold transition-colors",
                                children: [u("story.readLore"), (0, t.jsx)(l, {
                                    className: "w-4 h-4 ml-2"
                                })]
                            })
                        })]
                    }), (0, t.jsx)("div", {
                        className: "order-1 md:order-2 flex justify-center",
                        children: (0, t.jsxs)("div", {
                            className: "relative w-full sm:w-auto",
                            children: [(0, t.jsx)("div", {
                                className: "absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl blur-3xl scale-110 hidden sm:block"
                            }), (0, t.jsx)(a, {
                                zoomLevel: 2.5,
                                lensSize: 180,
                                imageSrc: "/opt/bibi-origin-collage-1280.webp",
                                children: (0, t.jsxs)("picture", {
                                    children: [(0, t.jsx)("source", {
                                        media: "(min-width: 768px)"
                                    }), (0, t.jsx)("img", {
                                        src: "/opt/bibi-origin-collage-640.webp",
                                        alt: "Bibi origin story collage",
                                        width: 400,
                                        height: 400,
                                        loading: "eager",
                                        className: "relative z-10 rounded-2xl shadow-2xl w-full h-auto sm:w-[350px] sm:h-[350px] md:w-[400px] md:h-[400px] object-cover"
                                    })]
                                })
                            })]
                        })
                    })]
                })
            }), (0, t.jsxs)("div", {
                className: "mt-12 md:mt-20 w-full relative overflow-hidden",
                children: [(0, t.jsx)("div", {
                    className: "absolute inset-0 overflow-hidden",
                    children: (0, t.jsx)(n.EmojiPatternBackground, {
                        tileSize: 350,
                        opacity: .06,
                        parallax: !0,
                        parallaxSpeed: .25,
                        fadeEdges: !0,
                        bgColorTop: "oklch(0.18 0.015 75)",
                        bgColorMiddle: "oklch(0.18 0.015 75)",
                        bgColorBottom: "oklch(0.18 0.015 75)"
                    })
                }), (0, t.jsxs)("div", {
                    className: "pt-12 pb-24 md:pb-28 relative z-10",
                    children: [(0, t.jsx)("h3", {
                        className: "text-2xl font-bold text-center mb-8",
                        children: u("story.adventures")
                    }), (0, t.jsxs)("div", {
                        className: "space-y-4 w-full",
                        children: [(0, t.jsx)(m, {
                            images: o,
                            direction: "left",
                            imagesLoaded: e
                        }), (0, t.jsx)(m, {
                            images: c,
                            direction: "right",
                            imagesLoaded: e
                        })]
                    })]
                })]
            })]
        })
    }
    e.s(["StorySection", () => u], 38445)
}]);