(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 67585, (e, t, i) => {
    "use strict";
    Object.defineProperty(i, "__esModule", {
        value: !0
    }), Object.defineProperty(i, "BailoutToCSR", {
        enumerable: !0,
        get: function () {
            return n
        }
    });
    let r = e.r(32061);

    function n({
        reason: e,
        children: t
    }) {
        if ("undefined" == typeof window) throw Object.defineProperty(new r.BailoutToCSRError(e), "__NEXT_ERROR_CODE", {
            value: "E394",
            enumerable: !1,
            configurable: !0
        });
        return t
    }
}, 9885, (e, t, i) => {
    "use strict";

    function r(e) {
        return e.split("/").map(e => encodeURIComponent(e)).join("/")
    }
    Object.defineProperty(i, "__esModule", {
        value: !0
    }), Object.defineProperty(i, "encodeURIPath", {
        enumerable: !0,
        get: function () {
            return r
        }
    })
}, 52157, (e, t, i) => {
    "use strict";
    Object.defineProperty(i, "__esModule", {
        value: !0
    }), Object.defineProperty(i, "PreloadChunks", {
        enumerable: !0,
        get: function () {
            return a
        }
    });
    let r = e.r(43476),
        n = e.r(74080),
        s = e.r(63599),
        o = e.r(9885);

    function a({
        moduleIds: e
    }) {
        if ("undefined" != typeof window) return null;
        let t = s.workAsyncStorage.getStore();
        if (void 0 === t) return null;
        let i = [];
        if (t.reactLoadableManifest && e) {
            let r = t.reactLoadableManifest;
            for (let t of e) {
                if (!r[t]) continue;
                let e = r[t].files;
                i.push(...e)
            }
        }
        return 0 === i.length ? null : (0, r.jsx)(r.Fragment, {
            children: i.map(e => {
                let i = `${t.assetPrefix}/_next/${(0,o.encodeURIPath)(e)}`;
                return e.endsWith(".css") ? (0, r.jsx)("link", {
                    precedence: "dynamic",
                    href: i,
                    rel: "stylesheet",
                    as: "style",
                    nonce: t.nonce
                }, e) : ((0, n.preload)(i, {
                    as: "script",
                    fetchPriority: "low",
                    nonce: t.nonce
                }), null)
            })
        })
    }
}, 67881, e => {
    "use strict";
    let t, i;
    var r = e.i(43476),
        n = e.i(71645);

    function s(e, t) {
        if ("function" == typeof e) return e(t);
        null != e && (e.current = t)
    }
    var o = n.forwardRef((e, t) => {
        let {
            children: i,
            ...s
        } = e, o = n.Children.toArray(i), l = o.find(u);
        if (l) {
            let e = l.props.children,
                i = o.map(t => t !== l ? t : n.Children.count(e) > 1 ? n.Children.only(null) : n.isValidElement(e) ? e.props.children : null);
            return (0, r.jsx)(a, {
                ...s,
                ref: t,
                children: n.isValidElement(e) ? n.cloneElement(e, void 0, i) : null
            })
        }
        return (0, r.jsx)(a, {
            ...s,
            ref: t,
            children: i
        })
    });
    o.displayName = "Slot";
    var a = n.forwardRef((e, t) => {
        let {
            children: i,
            ...r
        } = e;
        if (n.isValidElement(i)) {
            var o;
            let e, a, l = (o = i, (a = (e = Object.getOwnPropertyDescriptor(o.props, "ref") ?.get) && "isReactWarning" in e && e.isReactWarning) ? o.ref : (a = (e = Object.getOwnPropertyDescriptor(o, "ref") ?.get) && "isReactWarning" in e && e.isReactWarning) ? o.props.ref : o.props.ref || o.ref);
            return n.cloneElement(i, {
                ... function (e, t) {
                    let i = {
                        ...t
                    };
                    for (let r in t) {
                        let n = e[r],
                            s = t[r];
                        /^on[A-Z]/.test(r) ? n && s ? i[r] = (...e) => {
                            s(...e), n(...e)
                        } : n && (i[r] = n) : "style" === r ? i[r] = {
                            ...n,
                            ...s
                        } : "className" === r && (i[r] = [n, s].filter(Boolean).join(" "))
                    }
                    return {
                        ...e,
                        ...i
                    }
                }(r, i.props),
                ref: t ? function (...e) {
                    return t => {
                        let i = !1,
                            r = e.map(e => {
                                let r = s(e, t);
                                return i || "function" != typeof r || (i = !0), r
                            });
                        if (i) return () => {
                            for (let t = 0; t < r.length; t++) {
                                let i = r[t];
                                "function" == typeof i ? i() : s(e[t], null)
                            }
                        }
                    }
                }(t, l) : l
            })
        }
        return n.Children.count(i) > 1 ? n.Children.only(null) : null
    });
    a.displayName = "SlotClone";
    var l = ({
        children: e
    }) => (0, r.jsx)(r.Fragment, {
        children: e
    });

    function u(e) {
        return n.isValidElement(e) && e.type === l
    }

    function h() {
        for (var e, t, i = 0, r = "", n = arguments.length; i < n; i++)(e = arguments[i]) && (t = function e(t) {
            var i, r, n = "";
            if ("string" == typeof t || "number" == typeof t) n += t;
            else if ("object" == typeof t)
                if (Array.isArray(t)) {
                    var s = t.length;
                    for (i = 0; i < s; i++) t[i] && (r = e(t[i])) && (n && (n += " "), n += r)
                } else
                    for (r in t) t[r] && (n && (n += " "), n += r);
            return n
        }(e)) && (r && (r += " "), r += t);
        return r
    }
    let c = e => "boolean" == typeof e ? `${e}` : 0 === e ? "0" : e,
        d = (e, t) => {
            if (0 === e.length) return t.classGroupId;
            let i = e[0],
                r = t.nextPart.get(i),
                n = r ? d(e.slice(1), r) : void 0;
            if (n) return n;
            if (0 === t.validators.length) return;
            let s = e.join("-");
            return t.validators.find(({
                validator: e
            }) => e(s)) ?.classGroupId
        },
        m = /^\[(.+)\]$/,
        p = (e, t, i, r) => {
            e.forEach(e => {
                if ("string" == typeof e) {
                    ("" === e ? t : f(t, e)).classGroupId = i;
                    return
                }
                "function" == typeof e ? g(e) ? p(e(r), t, i, r) : t.validators.push({
                    validator: e,
                    classGroupId: i
                }) : Object.entries(e).forEach(([e, n]) => {
                    p(n, f(t, e), i, r)
                })
            })
        },
        f = (e, t) => {
            let i = e;
            return t.split("-").forEach(e => {
                i.nextPart.has(e) || i.nextPart.set(e, {
                    nextPart: new Map,
                    validators: []
                }), i = i.nextPart.get(e)
            }), i
        },
        g = e => e.isThemeGetter,
        y = (e, t) => t ? e.map(([e, i]) => [e, i.map(e => "string" == typeof e ? t + e : "object" == typeof e ? Object.fromEntries(Object.entries(e).map(([e, i]) => [t + e, i])) : e)]) : e,
        x = e => {
            if (e.length <= 1) return e;
            let t = [],
                i = [];
            return e.forEach(e => {
                "[" === e[0] ? (t.push(...i.sort(), e), i = []) : i.push(e)
            }), t.push(...i.sort()), t
        },
        v = /\s+/;

    function b() {
        let e, t, i = 0,
            r = "";
        for (; i < arguments.length;)(e = arguments[i++]) && (t = w(e)) && (r && (r += " "), r += t);
        return r
    }
    let w = e => {
            let t;
            if ("string" == typeof e) return e;
            let i = "";
            for (let r = 0; r < e.length; r++) e[r] && (t = w(e[r])) && (i && (i += " "), i += t);
            return i
        },
        k = e => {
            let t = t => t[e] || [];
            return t.isThemeGetter = !0, t
        },
        T = /^\[(?:([a-z-]+):)?(.+)\]$/i,
        j = /^\d+\/\d+$/,
        P = new Set(["px", "full", "screen"]),
        S = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,
        A = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/,
        C = /^(rgba?|hsla?|hwb|(ok)?(lab|lch))\(.+\)$/,
        M = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,
        E = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,
        N = e => D(e) || P.has(e) || j.test(e),
        V = e => Y(e, "length", X),
        D = e => !!e && !Number.isNaN(Number(e)),
        R = e => Y(e, "number", D),
        B = e => !!e && Number.isInteger(Number(e)),
        L = e => e.endsWith("%") && D(e.slice(0, -1)),
        F = e => T.test(e),
        O = e => S.test(e),
        z = new Set(["length", "size", "percentage"]),
        I = e => Y(e, z, q),
        $ = e => Y(e, "position", q),
        U = new Set(["image", "url"]),
        W = e => Y(e, U, G),
        H = e => Y(e, "", K),
        _ = () => !0,
        Y = (e, t, i) => {
            let r = T.exec(e);
            return !!r && (r[1] ? "string" == typeof t ? r[1] === t : t.has(r[1]) : i(r[2]))
        },
        X = e => A.test(e) && !C.test(e),
        q = () => !1,
        K = e => M.test(e),
        G = e => E.test(e),
        Z = function (e, ...t) {
            let i, r, n, s = function (a) {
                let l;
                return r = (i = {
                    cache: (e => {
                        if (e < 1) return {
                            get: () => void 0,
                            set: () => {}
                        };
                        let t = 0,
                            i = new Map,
                            r = new Map,
                            n = (n, s) => {
                                i.set(n, s), ++t > e && (t = 0, r = i, i = new Map)
                            };
                        return {
                            get(e) {
                                let t = i.get(e);
                                return void 0 !== t ? t : void 0 !== (t = r.get(e)) ? (n(e, t), t) : void 0
                            },
                            set(e, t) {
                                i.has(e) ? i.set(e, t) : n(e, t)
                            }
                        }
                    })((l = t.reduce((e, t) => t(e), e())).cacheSize),
                    parseClassName: (e => {
                        let {
                            separator: t,
                            experimentalParseClassName: i
                        } = e, r = 1 === t.length, n = t[0], s = t.length, o = e => {
                            let i, o = [],
                                a = 0,
                                l = 0;
                            for (let u = 0; u < e.length; u++) {
                                let h = e[u];
                                if (0 === a) {
                                    if (h === n && (r || e.slice(u, u + s) === t)) {
                                        o.push(e.slice(l, u)), l = u + s;
                                        continue
                                    }
                                    if ("/" === h) {
                                        i = u;
                                        continue
                                    }
                                }
                                "[" === h ? a++ : "]" === h && a--
                            }
                            let u = 0 === o.length ? e : e.substring(l),
                                h = u.startsWith("!"),
                                c = h ? u.substring(1) : u;
                            return {
                                modifiers: o,
                                hasImportantModifier: h,
                                baseClassName: c,
                                maybePostfixModifierPosition: i && i > l ? i - l : void 0
                            }
                        };
                        return i ? e => i({
                            className: e,
                            parseClassName: o
                        }) : o
                    })(l),
                    ...(e => {
                        let t = (e => {
                                let {
                                    theme: t,
                                    prefix: i
                                } = e, r = {
                                    nextPart: new Map,
                                    validators: []
                                };
                                return y(Object.entries(e.classGroups), i).forEach(([e, i]) => {
                                    p(i, r, e, t)
                                }), r
                            })(e),
                            {
                                conflictingClassGroups: i,
                                conflictingClassGroupModifiers: r
                            } = e;
                        return {
                            getClassGroupId: e => {
                                let i = e.split("-");
                                return "" === i[0] && 1 !== i.length && i.shift(), d(i, t) || (e => {
                                    if (m.test(e)) {
                                        let t = m.exec(e)[1],
                                            i = t ?.substring(0, t.indexOf(":"));
                                        if (i) return "arbitrary.." + i
                                    }
                                })(e)
                            },
                            getConflictingClassGroupIds: (e, t) => {
                                let n = i[e] || [];
                                return t && r[e] ? [...n, ...r[e]] : n
                            }
                        }
                    })(l)
                }).cache.get, n = i.cache.set, s = o, o(a)
            };

            function o(e) {
                let t = r(e);
                if (t) return t;
                let s = ((e, t) => {
                    let {
                        parseClassName: i,
                        getClassGroupId: r,
                        getConflictingClassGroupIds: n
                    } = t, s = [], o = e.trim().split(v), a = "";
                    for (let e = o.length - 1; e >= 0; e -= 1) {
                        let t = o[e],
                            {
                                modifiers: l,
                                hasImportantModifier: u,
                                baseClassName: h,
                                maybePostfixModifierPosition: c
                            } = i(t),
                            d = !!c,
                            m = r(d ? h.substring(0, c) : h);
                        if (!m) {
                            if (!d || !(m = r(h))) {
                                a = t + (a.length > 0 ? " " + a : a);
                                continue
                            }
                            d = !1
                        }
                        let p = x(l).join(":"),
                            f = u ? p + "!" : p,
                            g = f + m;
                        if (s.includes(g)) continue;
                        s.push(g);
                        let y = n(m, d);
                        for (let e = 0; e < y.length; ++e) {
                            let t = y[e];
                            s.push(f + t)
                        }
                        a = t + (a.length > 0 ? " " + a : a)
                    }
                    return a
                })(e, i);
                return n(e, s), s
            }
            return function () {
                return s(b.apply(null, arguments))
            }
        }(() => {
            let e = k("colors"),
                t = k("spacing"),
                i = k("blur"),
                r = k("brightness"),
                n = k("borderColor"),
                s = k("borderRadius"),
                o = k("borderSpacing"),
                a = k("borderWidth"),
                l = k("contrast"),
                u = k("grayscale"),
                h = k("hueRotate"),
                c = k("invert"),
                d = k("gap"),
                m = k("gradientColorStops"),
                p = k("gradientColorStopPositions"),
                f = k("inset"),
                g = k("margin"),
                y = k("opacity"),
                x = k("padding"),
                v = k("saturate"),
                b = k("scale"),
                w = k("sepia"),
                T = k("skew"),
                j = k("space"),
                P = k("translate"),
                S = () => ["auto", "contain", "none"],
                A = () => ["auto", "hidden", "clip", "visible", "scroll"],
                C = () => ["auto", F, t],
                M = () => [F, t],
                E = () => ["", N, V],
                z = () => ["auto", D, F],
                U = () => ["bottom", "center", "left", "left-bottom", "left-top", "right", "right-bottom", "right-top", "top"],
                Y = () => ["solid", "dashed", "dotted", "double", "none"],
                X = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"],
                q = () => ["start", "end", "center", "between", "around", "evenly", "stretch"],
                K = () => ["", "0", F],
                G = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"],
                Z = () => [D, F];
            return {
                cacheSize: 500,
                separator: ":",
                theme: {
                    colors: [_],
                    spacing: [N, V],
                    blur: ["none", "", O, F],
                    brightness: Z(),
                    borderColor: [e],
                    borderRadius: ["none", "", "full", O, F],
                    borderSpacing: M(),
                    borderWidth: E(),
                    contrast: Z(),
                    grayscale: K(),
                    hueRotate: Z(),
                    invert: K(),
                    gap: M(),
                    gradientColorStops: [e],
                    gradientColorStopPositions: [L, V],
                    inset: C(),
                    margin: C(),
                    opacity: Z(),
                    padding: M(),
                    saturate: Z(),
                    scale: Z(),
                    sepia: K(),
                    skew: Z(),
                    space: M(),
                    translate: M()
                },
                classGroups: {
                    aspect: [{
                        aspect: ["auto", "square", "video", F]
                    }],
                    container: ["container"],
                    columns: [{
                        columns: [O]
                    }],
                    "break-after": [{
                        "break-after": G()
                    }],
                    "break-before": [{
                        "break-before": G()
                    }],
                    "break-inside": [{
                        "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"]
                    }],
                    "box-decoration": [{
                        "box-decoration": ["slice", "clone"]
                    }],
                    box: [{
                        box: ["border", "content"]
                    }],
                    display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"],
                    float: [{
                        float: ["right", "left", "none", "start", "end"]
                    }],
                    clear: [{
                        clear: ["left", "right", "both", "none", "start", "end"]
                    }],
                    isolation: ["isolate", "isolation-auto"],
                    "object-fit": [{
                        object: ["contain", "cover", "fill", "none", "scale-down"]
                    }],
                    "object-position": [{
                        object: [...U(), F]
                    }],
                    overflow: [{
                        overflow: A()
                    }],
                    "overflow-x": [{
                        "overflow-x": A()
                    }],
                    "overflow-y": [{
                        "overflow-y": A()
                    }],
                    overscroll: [{
                        overscroll: S()
                    }],
                    "overscroll-x": [{
                        "overscroll-x": S()
                    }],
                    "overscroll-y": [{
                        "overscroll-y": S()
                    }],
                    position: ["static", "fixed", "absolute", "relative", "sticky"],
                    inset: [{
                        inset: [f]
                    }],
                    "inset-x": [{
                        "inset-x": [f]
                    }],
                    "inset-y": [{
                        "inset-y": [f]
                    }],
                    start: [{
                        start: [f]
                    }],
                    end: [{
                        end: [f]
                    }],
                    top: [{
                        top: [f]
                    }],
                    right: [{
                        right: [f]
                    }],
                    bottom: [{
                        bottom: [f]
                    }],
                    left: [{
                        left: [f]
                    }],
                    visibility: ["visible", "invisible", "collapse"],
                    z: [{
                        z: ["auto", B, F]
                    }],
                    basis: [{
                        basis: C()
                    }],
                    "flex-direction": [{
                        flex: ["row", "row-reverse", "col", "col-reverse"]
                    }],
                    "flex-wrap": [{
                        flex: ["wrap", "wrap-reverse", "nowrap"]
                    }],
                    flex: [{
                        flex: ["1", "auto", "initial", "none", F]
                    }],
                    grow: [{
                        grow: K()
                    }],
                    shrink: [{
                        shrink: K()
                    }],
                    order: [{
                        order: ["first", "last", "none", B, F]
                    }],
                    "grid-cols": [{
                        "grid-cols": [_]
                    }],
                    "col-start-end": [{
                        col: ["auto", {
                            span: ["full", B, F]
                        }, F]
                    }],
                    "col-start": [{
                        "col-start": z()
                    }],
                    "col-end": [{
                        "col-end": z()
                    }],
                    "grid-rows": [{
                        "grid-rows": [_]
                    }],
                    "row-start-end": [{
                        row: ["auto", {
                            span: [B, F]
                        }, F]
                    }],
                    "row-start": [{
                        "row-start": z()
                    }],
                    "row-end": [{
                        "row-end": z()
                    }],
                    "grid-flow": [{
                        "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"]
                    }],
                    "auto-cols": [{
                        "auto-cols": ["auto", "min", "max", "fr", F]
                    }],
                    "auto-rows": [{
                        "auto-rows": ["auto", "min", "max", "fr", F]
                    }],
                    gap: [{
                        gap: [d]
                    }],
                    "gap-x": [{
                        "gap-x": [d]
                    }],
                    "gap-y": [{
                        "gap-y": [d]
                    }],
                    "justify-content": [{
                        justify: ["normal", ...q()]
                    }],
                    "justify-items": [{
                        "justify-items": ["start", "end", "center", "stretch"]
                    }],
                    "justify-self": [{
                        "justify-self": ["auto", "start", "end", "center", "stretch"]
                    }],
                    "align-content": [{
                        content: ["normal", ...q(), "baseline"]
                    }],
                    "align-items": [{
                        items: ["start", "end", "center", "baseline", "stretch"]
                    }],
                    "align-self": [{
                        self: ["auto", "start", "end", "center", "stretch", "baseline"]
                    }],
                    "place-content": [{
                        "place-content": [...q(), "baseline"]
                    }],
                    "place-items": [{
                        "place-items": ["start", "end", "center", "baseline", "stretch"]
                    }],
                    "place-self": [{
                        "place-self": ["auto", "start", "end", "center", "stretch"]
                    }],
                    p: [{
                        p: [x]
                    }],
                    px: [{
                        px: [x]
                    }],
                    py: [{
                        py: [x]
                    }],
                    ps: [{
                        ps: [x]
                    }],
                    pe: [{
                        pe: [x]
                    }],
                    pt: [{
                        pt: [x]
                    }],
                    pr: [{
                        pr: [x]
                    }],
                    pb: [{
                        pb: [x]
                    }],
                    pl: [{
                        pl: [x]
                    }],
                    m: [{
                        m: [g]
                    }],
                    mx: [{
                        mx: [g]
                    }],
                    my: [{
                        my: [g]
                    }],
                    ms: [{
                        ms: [g]
                    }],
                    me: [{
                        me: [g]
                    }],
                    mt: [{
                        mt: [g]
                    }],
                    mr: [{
                        mr: [g]
                    }],
                    mb: [{
                        mb: [g]
                    }],
                    ml: [{
                        ml: [g]
                    }],
                    "space-x": [{
                        "space-x": [j]
                    }],
                    "space-x-reverse": ["space-x-reverse"],
                    "space-y": [{
                        "space-y": [j]
                    }],
                    "space-y-reverse": ["space-y-reverse"],
                    w: [{
                        w: ["auto", "min", "max", "fit", "svw", "lvw", "dvw", F, t]
                    }],
                    "min-w": [{
                        "min-w": [F, t, "min", "max", "fit"]
                    }],
                    "max-w": [{
                        "max-w": [F, t, "none", "full", "min", "max", "fit", "prose", {
                            screen: [O]
                        }, O]
                    }],
                    h: [{
                        h: [F, t, "auto", "min", "max", "fit", "svh", "lvh", "dvh"]
                    }],
                    "min-h": [{
                        "min-h": [F, t, "min", "max", "fit", "svh", "lvh", "dvh"]
                    }],
                    "max-h": [{
                        "max-h": [F, t, "min", "max", "fit", "svh", "lvh", "dvh"]
                    }],
                    size: [{
                        size: [F, t, "auto", "min", "max", "fit"]
                    }],
                    "font-size": [{
                        text: ["base", O, V]
                    }],
                    "font-smoothing": ["antialiased", "subpixel-antialiased"],
                    "font-style": ["italic", "not-italic"],
                    "font-weight": [{
                        font: ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black", R]
                    }],
                    "font-family": [{
                        font: [_]
                    }],
                    "fvn-normal": ["normal-nums"],
                    "fvn-ordinal": ["ordinal"],
                    "fvn-slashed-zero": ["slashed-zero"],
                    "fvn-figure": ["lining-nums", "oldstyle-nums"],
                    "fvn-spacing": ["proportional-nums", "tabular-nums"],
                    "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
                    tracking: [{
                        tracking: ["tighter", "tight", "normal", "wide", "wider", "widest", F]
                    }],
                    "line-clamp": [{
                        "line-clamp": ["none", D, R]
                    }],
                    leading: [{
                        leading: ["none", "tight", "snug", "normal", "relaxed", "loose", N, F]
                    }],
                    "list-image": [{
                        "list-image": ["none", F]
                    }],
                    "list-style-type": [{
                        list: ["none", "disc", "decimal", F]
                    }],
                    "list-style-position": [{
                        list: ["inside", "outside"]
                    }],
                    "placeholder-color": [{
                        placeholder: [e]
                    }],
                    "placeholder-opacity": [{
                        "placeholder-opacity": [y]
                    }],
                    "text-alignment": [{
                        text: ["left", "center", "right", "justify", "start", "end"]
                    }],
                    "text-color": [{
                        text: [e]
                    }],
                    "text-opacity": [{
                        "text-opacity": [y]
                    }],
                    "text-decoration": ["underline", "overline", "line-through", "no-underline"],
                    "text-decoration-style": [{
                        decoration: [...Y(), "wavy"]
                    }],
                    "text-decoration-thickness": [{
                        decoration: ["auto", "from-font", N, V]
                    }],
                    "underline-offset": [{
                        "underline-offset": ["auto", N, F]
                    }],
                    "text-decoration-color": [{
                        decoration: [e]
                    }],
                    "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"],
                    "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
                    "text-wrap": [{
                        text: ["wrap", "nowrap", "balance", "pretty"]
                    }],
                    indent: [{
                        indent: M()
                    }],
                    "vertical-align": [{
                        align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", F]
                    }],
                    whitespace: [{
                        whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"]
                    }],
                    break: [{
                        break: ["normal", "words", "all", "keep"]
                    }],
                    hyphens: [{
                        hyphens: ["none", "manual", "auto"]
                    }],
                    content: [{
                        content: ["none", F]
                    }],
                    "bg-attachment": [{
                        bg: ["fixed", "local", "scroll"]
                    }],
                    "bg-clip": [{
                        "bg-clip": ["border", "padding", "content", "text"]
                    }],
                    "bg-opacity": [{
                        "bg-opacity": [y]
                    }],
                    "bg-origin": [{
                        "bg-origin": ["border", "padding", "content"]
                    }],
                    "bg-position": [{
                        bg: [...U(), $]
                    }],
                    "bg-repeat": [{
                        bg: ["no-repeat", {
                            repeat: ["", "x", "y", "round", "space"]
                        }]
                    }],
                    "bg-size": [{
                        bg: ["auto", "cover", "contain", I]
                    }],
                    "bg-image": [{
                        bg: ["none", {
                            "gradient-to": ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
                        }, W]
                    }],
                    "bg-color": [{
                        bg: [e]
                    }],
                    "gradient-from-pos": [{
                        from: [p]
                    }],
                    "gradient-via-pos": [{
                        via: [p]
                    }],
                    "gradient-to-pos": [{
                        to: [p]
                    }],
                    "gradient-from": [{
                        from: [m]
                    }],
                    "gradient-via": [{
                        via: [m]
                    }],
                    "gradient-to": [{
                        to: [m]
                    }],
                    rounded: [{
                        rounded: [s]
                    }],
                    "rounded-s": [{
                        "rounded-s": [s]
                    }],
                    "rounded-e": [{
                        "rounded-e": [s]
                    }],
                    "rounded-t": [{
                        "rounded-t": [s]
                    }],
                    "rounded-r": [{
                        "rounded-r": [s]
                    }],
                    "rounded-b": [{
                        "rounded-b": [s]
                    }],
                    "rounded-l": [{
                        "rounded-l": [s]
                    }],
                    "rounded-ss": [{
                        "rounded-ss": [s]
                    }],
                    "rounded-se": [{
                        "rounded-se": [s]
                    }],
                    "rounded-ee": [{
                        "rounded-ee": [s]
                    }],
                    "rounded-es": [{
                        "rounded-es": [s]
                    }],
                    "rounded-tl": [{
                        "rounded-tl": [s]
                    }],
                    "rounded-tr": [{
                        "rounded-tr": [s]
                    }],
                    "rounded-br": [{
                        "rounded-br": [s]
                    }],
                    "rounded-bl": [{
                        "rounded-bl": [s]
                    }],
                    "border-w": [{
                        border: [a]
                    }],
                    "border-w-x": [{
                        "border-x": [a]
                    }],
                    "border-w-y": [{
                        "border-y": [a]
                    }],
                    "border-w-s": [{
                        "border-s": [a]
                    }],
                    "border-w-e": [{
                        "border-e": [a]
                    }],
                    "border-w-t": [{
                        "border-t": [a]
                    }],
                    "border-w-r": [{
                        "border-r": [a]
                    }],
                    "border-w-b": [{
                        "border-b": [a]
                    }],
                    "border-w-l": [{
                        "border-l": [a]
                    }],
                    "border-opacity": [{
                        "border-opacity": [y]
                    }],
                    "border-style": [{
                        border: [...Y(), "hidden"]
                    }],
                    "divide-x": [{
                        "divide-x": [a]
                    }],
                    "divide-x-reverse": ["divide-x-reverse"],
                    "divide-y": [{
                        "divide-y": [a]
                    }],
                    "divide-y-reverse": ["divide-y-reverse"],
                    "divide-opacity": [{
                        "divide-opacity": [y]
                    }],
                    "divide-style": [{
                        divide: Y()
                    }],
                    "border-color": [{
                        border: [n]
                    }],
                    "border-color-x": [{
                        "border-x": [n]
                    }],
                    "border-color-y": [{
                        "border-y": [n]
                    }],
                    "border-color-s": [{
                        "border-s": [n]
                    }],
                    "border-color-e": [{
                        "border-e": [n]
                    }],
                    "border-color-t": [{
                        "border-t": [n]
                    }],
                    "border-color-r": [{
                        "border-r": [n]
                    }],
                    "border-color-b": [{
                        "border-b": [n]
                    }],
                    "border-color-l": [{
                        "border-l": [n]
                    }],
                    "divide-color": [{
                        divide: [n]
                    }],
                    "outline-style": [{
                        outline: ["", ...Y()]
                    }],
                    "outline-offset": [{
                        "outline-offset": [N, F]
                    }],
                    "outline-w": [{
                        outline: [N, V]
                    }],
                    "outline-color": [{
                        outline: [e]
                    }],
                    "ring-w": [{
                        ring: E()
                    }],
                    "ring-w-inset": ["ring-inset"],
                    "ring-color": [{
                        ring: [e]
                    }],
                    "ring-opacity": [{
                        "ring-opacity": [y]
                    }],
                    "ring-offset-w": [{
                        "ring-offset": [N, V]
                    }],
                    "ring-offset-color": [{
                        "ring-offset": [e]
                    }],
                    shadow: [{
                        shadow: ["", "inner", "none", O, H]
                    }],
                    "shadow-color": [{
                        shadow: [_]
                    }],
                    opacity: [{
                        opacity: [y]
                    }],
                    "mix-blend": [{
                        "mix-blend": [...X(), "plus-lighter", "plus-darker"]
                    }],
                    "bg-blend": [{
                        "bg-blend": X()
                    }],
                    filter: [{
                        filter: ["", "none"]
                    }],
                    blur: [{
                        blur: [i]
                    }],
                    brightness: [{
                        brightness: [r]
                    }],
                    contrast: [{
                        contrast: [l]
                    }],
                    "drop-shadow": [{
                        "drop-shadow": ["", "none", O, F]
                    }],
                    grayscale: [{
                        grayscale: [u]
                    }],
                    "hue-rotate": [{
                        "hue-rotate": [h]
                    }],
                    invert: [{
                        invert: [c]
                    }],
                    saturate: [{
                        saturate: [v]
                    }],
                    sepia: [{
                        sepia: [w]
                    }],
                    "backdrop-filter": [{
                        "backdrop-filter": ["", "none"]
                    }],
                    "backdrop-blur": [{
                        "backdrop-blur": [i]
                    }],
                    "backdrop-brightness": [{
                        "backdrop-brightness": [r]
                    }],
                    "backdrop-contrast": [{
                        "backdrop-contrast": [l]
                    }],
                    "backdrop-grayscale": [{
                        "backdrop-grayscale": [u]
                    }],
                    "backdrop-hue-rotate": [{
                        "backdrop-hue-rotate": [h]
                    }],
                    "backdrop-invert": [{
                        "backdrop-invert": [c]
                    }],
                    "backdrop-opacity": [{
                        "backdrop-opacity": [y]
                    }],
                    "backdrop-saturate": [{
                        "backdrop-saturate": [v]
                    }],
                    "backdrop-sepia": [{
                        "backdrop-sepia": [w]
                    }],
                    "border-collapse": [{
                        border: ["collapse", "separate"]
                    }],
                    "border-spacing": [{
                        "border-spacing": [o]
                    }],
                    "border-spacing-x": [{
                        "border-spacing-x": [o]
                    }],
                    "border-spacing-y": [{
                        "border-spacing-y": [o]
                    }],
                    "table-layout": [{
                        table: ["auto", "fixed"]
                    }],
                    caption: [{
                        caption: ["top", "bottom"]
                    }],
                    transition: [{
                        transition: ["none", "all", "", "colors", "opacity", "shadow", "transform", F]
                    }],
                    duration: [{
                        duration: Z()
                    }],
                    ease: [{
                        ease: ["linear", "in", "out", "in-out", F]
                    }],
                    delay: [{
                        delay: Z()
                    }],
                    animate: [{
                        animate: ["none", "spin", "ping", "pulse", "bounce", F]
                    }],
                    transform: [{
                        transform: ["", "gpu", "none"]
                    }],
                    scale: [{
                        scale: [b]
                    }],
                    "scale-x": [{
                        "scale-x": [b]
                    }],
                    "scale-y": [{
                        "scale-y": [b]
                    }],
                    rotate: [{
                        rotate: [B, F]
                    }],
                    "translate-x": [{
                        "translate-x": [P]
                    }],
                    "translate-y": [{
                        "translate-y": [P]
                    }],
                    "skew-x": [{
                        "skew-x": [T]
                    }],
                    "skew-y": [{
                        "skew-y": [T]
                    }],
                    "transform-origin": [{
                        origin: ["center", "top", "top-right", "right", "bottom-right", "bottom", "bottom-left", "left", "top-left", F]
                    }],
                    accent: [{
                        accent: ["auto", e]
                    }],
                    appearance: [{
                        appearance: ["none", "auto"]
                    }],
                    cursor: [{
                        cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", F]
                    }],
                    "caret-color": [{
                        caret: [e]
                    }],
                    "pointer-events": [{
                        "pointer-events": ["none", "auto"]
                    }],
                    resize: [{
                        resize: ["none", "y", "x", ""]
                    }],
                    "scroll-behavior": [{
                        scroll: ["auto", "smooth"]
                    }],
                    "scroll-m": [{
                        "scroll-m": M()
                    }],
                    "scroll-mx": [{
                        "scroll-mx": M()
                    }],
                    "scroll-my": [{
                        "scroll-my": M()
                    }],
                    "scroll-ms": [{
                        "scroll-ms": M()
                    }],
                    "scroll-me": [{
                        "scroll-me": M()
                    }],
                    "scroll-mt": [{
                        "scroll-mt": M()
                    }],
                    "scroll-mr": [{
                        "scroll-mr": M()
                    }],
                    "scroll-mb": [{
                        "scroll-mb": M()
                    }],
                    "scroll-ml": [{
                        "scroll-ml": M()
                    }],
                    "scroll-p": [{
                        "scroll-p": M()
                    }],
                    "scroll-px": [{
                        "scroll-px": M()
                    }],
                    "scroll-py": [{
                        "scroll-py": M()
                    }],
                    "scroll-ps": [{
                        "scroll-ps": M()
                    }],
                    "scroll-pe": [{
                        "scroll-pe": M()
                    }],
                    "scroll-pt": [{
                        "scroll-pt": M()
                    }],
                    "scroll-pr": [{
                        "scroll-pr": M()
                    }],
                    "scroll-pb": [{
                        "scroll-pb": M()
                    }],
                    "scroll-pl": [{
                        "scroll-pl": M()
                    }],
                    "snap-align": [{
                        snap: ["start", "end", "center", "align-none"]
                    }],
                    "snap-stop": [{
                        snap: ["normal", "always"]
                    }],
                    "snap-type": [{
                        snap: ["none", "x", "y", "both"]
                    }],
                    "snap-strictness": [{
                        snap: ["mandatory", "proximity"]
                    }],
                    touch: [{
                        touch: ["auto", "none", "manipulation"]
                    }],
                    "touch-x": [{
                        "touch-pan": ["x", "left", "right"]
                    }],
                    "touch-y": [{
                        "touch-pan": ["y", "up", "down"]
                    }],
                    "touch-pz": ["touch-pinch-zoom"],
                    select: [{
                        select: ["none", "text", "all", "auto"]
                    }],
                    "will-change": [{
                        "will-change": ["auto", "scroll", "contents", "transform", F]
                    }],
                    fill: [{
                        fill: [e, "none"]
                    }],
                    "stroke-w": [{
                        stroke: [N, V, R]
                    }],
                    stroke: [{
                        stroke: [e, "none"]
                    }],
                    sr: ["sr-only", "not-sr-only"],
                    "forced-color-adjust": [{
                        "forced-color-adjust": ["auto", "none"]
                    }]
                },
                conflictingClassGroups: {
                    overflow: ["overflow-x", "overflow-y"],
                    overscroll: ["overscroll-x", "overscroll-y"],
                    inset: ["inset-x", "inset-y", "start", "end", "top", "right", "bottom", "left"],
                    "inset-x": ["right", "left"],
                    "inset-y": ["top", "bottom"],
                    flex: ["basis", "grow", "shrink"],
                    gap: ["gap-x", "gap-y"],
                    p: ["px", "py", "ps", "pe", "pt", "pr", "pb", "pl"],
                    px: ["pr", "pl"],
                    py: ["pt", "pb"],
                    m: ["mx", "my", "ms", "me", "mt", "mr", "mb", "ml"],
                    mx: ["mr", "ml"],
                    my: ["mt", "mb"],
                    size: ["w", "h"],
                    "font-size": ["leading"],
                    "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"],
                    "fvn-ordinal": ["fvn-normal"],
                    "fvn-slashed-zero": ["fvn-normal"],
                    "fvn-figure": ["fvn-normal"],
                    "fvn-spacing": ["fvn-normal"],
                    "fvn-fraction": ["fvn-normal"],
                    "line-clamp": ["display", "overflow"],
                    rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"],
                    "rounded-s": ["rounded-ss", "rounded-es"],
                    "rounded-e": ["rounded-se", "rounded-ee"],
                    "rounded-t": ["rounded-tl", "rounded-tr"],
                    "rounded-r": ["rounded-tr", "rounded-br"],
                    "rounded-b": ["rounded-br", "rounded-bl"],
                    "rounded-l": ["rounded-tl", "rounded-bl"],
                    "border-spacing": ["border-spacing-x", "border-spacing-y"],
                    "border-w": ["border-w-s", "border-w-e", "border-w-t", "border-w-r", "border-w-b", "border-w-l"],
                    "border-w-x": ["border-w-r", "border-w-l"],
                    "border-w-y": ["border-w-t", "border-w-b"],
                    "border-color": ["border-color-s", "border-color-e", "border-color-t", "border-color-r", "border-color-b", "border-color-l"],
                    "border-color-x": ["border-color-r", "border-color-l"],
                    "border-color-y": ["border-color-t", "border-color-b"],
                    "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"],
                    "scroll-mx": ["scroll-mr", "scroll-ml"],
                    "scroll-my": ["scroll-mt", "scroll-mb"],
                    "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"],
                    "scroll-px": ["scroll-pr", "scroll-pl"],
                    "scroll-py": ["scroll-pt", "scroll-pb"],
                    touch: ["touch-x", "touch-y", "touch-pz"],
                    "touch-x": ["touch"],
                    "touch-y": ["touch"],
                    "touch-pz": ["touch"]
                },
                conflictingClassGroupModifiers: {
                    "font-size": ["leading"]
                }
            }
        }),
        J = (t = "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive", i = {
            variants: {
                variant: {
                    default: "bg-primary text-primary-foreground hover:bg-primary/90",
                    destructive: "bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
                    outline: "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50",
                    secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
                    ghost: "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
                    link: "text-primary underline-offset-4 hover:underline"
                },
                size: {
                    default: "h-9 px-4 py-2 has-[>svg]:px-3",
                    sm: "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
                    lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
                    icon: "size-9",
                    "icon-sm": "size-8",
                    "icon-lg": "size-10"
                }
            },
            defaultVariants: {
                variant: "default",
                size: "default"
            }
        }, e => {
            var r;
            if ((null == i ? void 0 : i.variants) == null) return h(t, null == e ? void 0 : e.class, null == e ? void 0 : e.className);
            let {
                variants: n,
                defaultVariants: s
            } = i, o = Object.keys(n).map(t => {
                let i = null == e ? void 0 : e[t],
                    r = null == s ? void 0 : s[t];
                if (null === i) return null;
                let o = c(i) || c(r);
                return n[t][o]
            }), a = e && Object.entries(e).reduce((e, t) => {
                let [i, r] = t;
                return void 0 === r || (e[i] = r), e
            }, {});
            return h(t, o, null == i || null == (r = i.compoundVariants) ? void 0 : r.reduce((e, t) => {
                let {
                    class: i,
                    className: r,
                    ...n
                } = t;
                return Object.entries(n).every(e => {
                    let [t, i] = e;
                    return Array.isArray(i) ? i.includes({
                        ...s,
                        ...a
                    } [t]) : ({
                        ...s,
                        ...a
                    })[t] === i
                }) ? [...e, i, r] : e
            }, []), null == e ? void 0 : e.class, null == e ? void 0 : e.className)
        });

    function Q({
        className: e,
        variant: t,
        size: i,
        asChild: n = !1,
        ...s
    }) {
        let a = n ? o : "button";
        return (0, r.jsx)(a, {
            "data-slot": "button",
            className: function (...e) {
                return Z(h(e))
            }(J({
                variant: t,
                size: i,
                className: e
            })),
            ...s
        })
    }
    e.s(["Button", () => Q], 67881)
}, 98924, e => {
    "use strict";
    var t = e.i(43476),
        i = e.i(57688),
        r = e.i(67881),
        n = e.i(71645),
        s = e.i(50661);
    let o = (e, t) => {
        e.preventDefault();
        let i = document.getElementById(t);
        if (i) {
            let e = i.getBoundingClientRect(),
                t = e.height,
                r = Math.max(0, (window.innerHeight - 64 - t) / 2),
                n = window.scrollY + e.top - 64 - r;
            window.scrollTo({
                top: n,
                behavior: "smooth"
            })
        }
    };

    function a() {
        let [e, a] = (0, n.useState)(!1), {
            t: l
        } = (0, s.useLanguage)();
        return (0, n.useEffect)(() => {
            let e = setTimeout(() => a(!0), 100);
            return () => clearTimeout(e)
        }, []), (0, t.jsx)("section", {
            
            className: "flex items-center justify-center pt-24 md:min-h-screen md:pt-20 mybg",
            
            children: (0, t.jsx)("div", {
                className: "max-w-5xl mx-auto px-6",
                children: (0, t.jsxs)("div", {
                    className: "flex flex-col items-center text-center",
                    children: [(0, t.jsxs)("div", {
                        className: "relative mb-8",
                        children: [(0, t.jsx)("div", {
                            className: "absolute -top-4 -right-2 transition-all duration-1000 opacity-0 scale-0",
                            style: {
                                animationName: e ? "none" : "sparkle",
                                animationDuration: "1.5s",
                                animationTimingFunction: "ease-out",
                                animationFillMode: "forwards",
                                animationDelay: "0.3s"
                            },
                            children: (0, t.jsx)("svg", {
                                width: "40",
                                height: "40",
                                viewBox: "0 0 24 24",
                                fill: "none",
                                className: "text-primary",
                                children: (0, t.jsx)("path", {
                                    d: "M12 2L13.5 9L20 8L14.5 12L18 19L12 14.5L6 19L9.5 12L4 8L10.5 9L12 2Z",
                                    fill: "currentColor"
                                })
                            })
                        }), (0, t.jsx)("div", {
                            className: `absolute inset-0 rounded-full bg-primary/30 blur-3xl transition-all duration-1000 ${e?"opacity-0 scale-100":"opacity-0 scale-50"}`,
                            style: {
                                animationName: "glow",
                                animationDuration: "1.5s",
                                animationTimingFunction: "ease-out",
                                animationFillMode: "forwards"
                            }
                        }), (0, t.jsx)("div", {
                            className: `hover:scale-110 transition-transform duration-300 ${e?"":"opacity-0"}`,
                            style: {
                                animationName: "bibiEntrance",
                                animationDuration: "0.8s",
                                animationTimingFunction: "ease-out",
                                animationFillMode: "forwards"
                            },
                            children: (0, t.jsx)(i.default, {
                                src: "/opt/bibi-logo-630.webp",
                                alt: "Bibi",
                                width: 280,
                                height: 280,
                                priority: !0,
                                fetchPriority: "high",
                                sizes: "(max-width: 640px) 180px, (max-width: 768px) 220px, 280px",
                                className: "w-[180px] h-[180px] sm:w-[220px] sm:h-[220px] md:w-[280px] md:h-[280px] relative z-10"
                            })
                        })]
                    }), (0, t.jsx)("h1", {
                        "data-lcp": "true",
                        className: "text-4xl sm:text-5xl lg:text-6xl font-extrabold text-foreground mb-4 text-balance",
                        style: {
                            animationName: "fadeInUp",
                            animationDuration: "0.6s",
                            animationTimingFunction: "ease-out",
                            animationFillMode: "forwards",
                            animationDelay: "0.4s",
                            opacity: 0
                        },
                        children: l("hero.title")
                    }), (0, t.jsxs)("p", {
                        className: "text-base sm:text-lg md:text-xl text-muted-foreground mb-8 max-w-md leading-relaxed px-2",
                        style: {
                            animationName: "fadeInUp",
                            animationDuration: "0.6s",
                            animationTimingFunction: "ease-out",
                            animationFillMode: "forwards",
                            animationDelay: "0.6s",
                            opacity: 0
                        },
                        children: [l("hero.description.part1"), (0, t.jsx)("a", {
                            href: "#story",
                            onClick: e => o(e, "story"),
                            className: "text-primary font-semibold cursor-pointer hover:underline",
                            children: l("hero.description.highlight")
                        }), l("hero.description.part2")]
                    }), (0, t.jsxs)("div", {
                        className: "flex flex-col sm:flex-row gap-3 w-full sm:w-auto px-2",
                        style: {
                            animationName: "fadeInUp",
                            animationDuration: "0.6s",
                            animationTimingFunction: "ease-out",
                            animationFillMode: "forwards",
                            animationDelay: "0.8s",
                            opacity: 0
                        },
                        children: [ (0, t.jsx)(r.Button, {
                            size: "lg",
                            variant: "outline",
                            className: "rounded-full px-8 text-base font-semibold bg-card hover:bg-secondary hover:text-foreground",
                            asChild: !0,
                            children: (0, t.jsx)("a", {
                                href: "#community",
                                onClick: e => o(e, "community"),
                                children: l("hero.joinCommunity")
                            })
                        })]
                    })]
                })
            })
        })
    }
    e.s(["HeroSection", () => a])
}, 74886, 43531, e => {
    "use strict";
    var t = e.i(75254);
    let i = (0, t.default)("Copy", [
        ["rect", {
            width: "14",
            height: "14",
            x: "8",
            y: "8",
            rx: "2",
            ry: "2",
            key: "17jyea"
        }],
        ["path", {
            d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",
            key: "zix9uf"
        }]
    ]);
    e.s(["Copy", () => i], 74886);
    let r = (0, t.default)("Check", [
        ["path", {
            d: "M20 6 9 17l-5-5",
            key: "1gmf2c"
        }]
    ]);
    e.s(["Check", () => r], 43531)
}, 34537, e => {
    "use strict";
    var t, i, r = /^((children|dangerouslySetInnerHTML|key|ref|autoFocus|defaultValue|defaultChecked|innerHTML|suppressContentEditableWarning|suppressHydrationWarning|valueLink|abbr|accept|acceptCharset|accessKey|action|allow|allowUserMedia|allowPaymentRequest|allowFullScreen|allowTransparency|alt|async|autoComplete|autoPlay|capture|cellPadding|cellSpacing|challenge|charSet|checked|cite|classID|className|cols|colSpan|content|contentEditable|contextMenu|controls|controlsList|coords|crossOrigin|data|dateTime|decoding|default|defer|dir|disabled|disablePictureInPicture|disableRemotePlayback|download|draggable|encType|enterKeyHint|fetchpriority|fetchPriority|form|formAction|formEncType|formMethod|formNoValidate|formTarget|frameBorder|headers|height|hidden|high|href|hrefLang|htmlFor|httpEquiv|id|inputMode|integrity|is|keyParams|keyType|kind|label|lang|list|loading|loop|low|marginHeight|marginWidth|max|maxLength|media|mediaGroup|method|min|minLength|multiple|muted|name|nonce|noValidate|open|optimum|pattern|placeholder|playsInline|popover|popoverTarget|popoverTargetAction|poster|preload|profile|radioGroup|readOnly|referrerPolicy|rel|required|reversed|role|rows|rowSpan|sandbox|scope|scoped|scrolling|seamless|selected|shape|size|sizes|slot|span|spellCheck|src|srcDoc|srcLang|srcSet|start|step|style|summary|tabIndex|target|title|translate|type|useMap|value|width|wmode|wrap|about|datatype|inlist|prefix|property|resource|typeof|vocab|autoCapitalize|autoCorrect|autoSave|color|incremental|fallback|inert|itemProp|itemScope|itemType|itemID|itemRef|on|option|results|security|unselectable|accentHeight|accumulate|additive|alignmentBaseline|allowReorder|alphabetic|amplitude|arabicForm|ascent|attributeName|attributeType|autoReverse|azimuth|baseFrequency|baselineShift|baseProfile|bbox|begin|bias|by|calcMode|capHeight|clip|clipPathUnits|clipPath|clipRule|colorInterpolation|colorInterpolationFilters|colorProfile|colorRendering|contentScriptType|contentStyleType|cursor|cx|cy|d|decelerate|descent|diffuseConstant|direction|display|divisor|dominantBaseline|dur|dx|dy|edgeMode|elevation|enableBackground|end|exponent|externalResourcesRequired|fill|fillOpacity|fillRule|filter|filterRes|filterUnits|floodColor|floodOpacity|focusable|fontFamily|fontSize|fontSizeAdjust|fontStretch|fontStyle|fontVariant|fontWeight|format|from|fr|fx|fy|g1|g2|glyphName|glyphOrientationHorizontal|glyphOrientationVertical|glyphRef|gradientTransform|gradientUnits|hanging|horizAdvX|horizOriginX|ideographic|imageRendering|in|in2|intercept|k|k1|k2|k3|k4|kernelMatrix|kernelUnitLength|kerning|keyPoints|keySplines|keyTimes|lengthAdjust|letterSpacing|lightingColor|limitingConeAngle|local|markerEnd|markerMid|markerStart|markerHeight|markerUnits|markerWidth|mask|maskContentUnits|maskUnits|mathematical|mode|numOctaves|offset|opacity|operator|order|orient|orientation|origin|overflow|overlinePosition|overlineThickness|panose1|paintOrder|pathLength|patternContentUnits|patternTransform|patternUnits|pointerEvents|points|pointsAtX|pointsAtY|pointsAtZ|preserveAlpha|preserveAspectRatio|primitiveUnits|r|radius|refX|refY|renderingIntent|repeatCount|repeatDur|requiredExtensions|requiredFeatures|restart|result|rotate|rx|ry|scale|seed|shapeRendering|slope|spacing|specularConstant|specularExponent|speed|spreadMethod|startOffset|stdDeviation|stemh|stemv|stitchTiles|stopColor|stopOpacity|strikethroughPosition|strikethroughThickness|string|stroke|strokeDasharray|strokeDashoffset|strokeLinecap|strokeLinejoin|strokeMiterlimit|strokeOpacity|strokeWidth|surfaceScale|systemLanguage|tableValues|targetX|targetY|textAnchor|textDecoration|textRendering|textLength|to|transform|u1|u2|underlinePosition|underlineThickness|unicode|unicodeBidi|unicodeRange|unitsPerEm|vAlphabetic|vHanging|vIdeographic|vMathematical|values|vectorEffect|version|vertAdvY|vertOriginX|vertOriginY|viewBox|viewTarget|visibility|widths|wordSpacing|writingMode|x|xHeight|x1|x2|xChannelSelector|xlinkActuate|xlinkArcrole|xlinkHref|xlinkRole|xlinkShow|xlinkTitle|xlinkType|xmlBase|xmlns|xmlnsXlink|xmlLang|xmlSpace|y|y1|y2|yChannelSelector|z|zoomAndPan|for|class|autofocus)|(([Dd][Aa][Tt][Aa]|[Aa][Rr][Ii][Aa]|x)-.*))$/,
        n = (t = function (e) {
            return r.test(e) || 111 === e.charCodeAt(0) && 110 === e.charCodeAt(1) && 91 > e.charCodeAt(2)
        }, i = Object.create(null), function (e) {
            return void 0 === i[e] && (i[e] = t(e)), i[e]
        });
    e.s(["default", () => n], 34537)
}, 46932, 7194, e => {
    "use strict";
    let t, i, r;
    var n, s = e.i(71645);
    let o = ["transformPerspective", "x", "y", "z", "translateX", "translateY", "translateZ", "scale", "scaleX", "scaleY", "rotate", "rotateX", "rotateY", "rotateZ", "skew", "skewX", "skewY"],
        a = new Set(o),
        l = e => 180 * e / Math.PI,
        u = e => c(l(Math.atan2(e[1], e[0]))),
        h = {
            x: 4,
            y: 5,
            translateX: 4,
            translateY: 5,
            scaleX: 0,
            scaleY: 3,
            scale: e => (Math.abs(e[0]) + Math.abs(e[3])) / 2,
            rotate: u,
            rotateZ: u,
            skewX: e => l(Math.atan(e[1])),
            skewY: e => l(Math.atan(e[2])),
            skew: e => (Math.abs(e[1]) + Math.abs(e[2])) / 2
        },
        c = e => ((e %= 360) < 0 && (e += 360), e),
        d = e => Math.sqrt(e[0] * e[0] + e[1] * e[1]),
        m = e => Math.sqrt(e[4] * e[4] + e[5] * e[5]),
        p = {
            x: 12,
            y: 13,
            z: 14,
            translateX: 12,
            translateY: 13,
            translateZ: 14,
            scaleX: d,
            scaleY: m,
            scale: e => (d(e) + m(e)) / 2,
            rotateX: e => c(l(Math.atan2(e[6], e[5]))),
            rotateY: e => c(l(Math.atan2(-e[2], e[0]))),
            rotateZ: u,
            rotate: u,
            skewX: e => l(Math.atan(e[4])),
            skewY: e => l(Math.atan(e[1])),
            skew: e => (Math.abs(e[1]) + Math.abs(e[4])) / 2
        };

    function f(e) {
        return +!!e.includes("scale")
    }

    function g(e, t) {
        let i, r;
        if (!e || "none" === e) return f(t);
        let n = e.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
        if (n) i = p, r = n;
        else {
            let t = e.match(/^matrix\(([-\d.e\s,]+)\)$/u);
            i = h, r = t
        }
        if (!r) return f(t);
        let s = i[t],
            o = r[1].split(",").map(y);
        return "function" == typeof s ? s(o) : o[s]
    }

    function y(e) {
        return parseFloat(e.trim())
    }
    let x = e => t => "string" == typeof t && t.startsWith(e),
        v = x("--"),
        b = x("var(--"),
        w = e => !!b(e) && k.test(e.split("/*")[0].trim()),
        k = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;

    function T({
        top: e,
        left: t,
        right: i,
        bottom: r
    }) {
        return {
            x: {
                min: t,
                max: i
            },
            y: {
                min: e,
                max: r
            }
        }
    }
    let j = (e, t, i) => e + (t - e) * i;

    function P(e) {
        return void 0 === e || 1 === e
    }

    function S({
        scale: e,
        scaleX: t,
        scaleY: i
    }) {
        return !P(e) || !P(t) || !P(i)
    }

    function A(e) {
        return S(e) || C(e) || e.z || e.rotate || e.rotateX || e.rotateY || e.skewX || e.skewY
    }

    function C(e) {
        var t, i;
        return (t = e.x) && "0%" !== t || (i = e.y) && "0%" !== i
    }

    function M(e, t, i, r, n) {
        return void 0 !== n && (e = r + n * (e - r)), r + i * (e - r) + t
    }

    function E(e, t = 0, i = 1, r, n) {
        e.min = M(e.min, t, i, r, n), e.max = M(e.max, t, i, r, n)
    }

    function N(e, {
        x: t,
        y: i
    }) {
        E(e.x, t.translate, t.scale, t.originPoint), E(e.y, i.translate, i.scale, i.originPoint)
    }

    function V(e, t) {
        e.min = e.min + t, e.max = e.max + t
    }

    function D(e, t, i, r, n = .5) {
        let s = j(e.min, e.max, n);
        E(e, t, i, s, r)
    }

    function R(e, t) {
        D(e.x, t.x, t.scaleX, t.scale, t.originX), D(e.y, t.y, t.scaleY, t.scale, t.originY)
    }

    function B(e, t) {
        return T(function (e, t) {
            if (!t) return e;
            let i = t({
                    x: e.left,
                    y: e.top
                }),
                r = t({
                    x: e.right,
                    y: e.bottom
                });
            return {
                top: i.y,
                left: i.x,
                bottom: r.y,
                right: r.x
            }
        }(e.getBoundingClientRect(), t))
    }
    let L = new Set(["width", "height", "top", "left", "right", "bottom", ...o]),
        F = (e, t, i) => i > t ? t : i < e ? e : i,
        O = {
            test: e => "number" == typeof e,
            parse: parseFloat,
            transform: e => e
        },
        z = {
            ...O,
            transform: e => F(0, 1, e)
        },
        I = {
            ...O,
            default: 1
        },
        $ = e => ({
            test: t => "string" == typeof t && t.endsWith(e) && 1 === t.split(" ").length,
            parse: parseFloat,
            transform: t => `${t}${e}`
        }),
        U = $("deg"),
        W = $("%"),
        H = $("px"),
        _ = $("vh"),
        Y = $("vw"),
        X = {
            ...W,
            parse: e => W.parse(e) / 100,
            transform: e => W.transform(100 * e)
        },
        q = e => t => t.test(e),
        K = [O, H, W, U, Y, _, {
            test: e => "auto" === e,
            parse: e => e
        }],
        G = e => K.find(q(e));
    e.i(47167);
    let Z = () => {},
        J = () => {},
        Q = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u,
        ee = e => e === O || e === H,
        et = new Set(["x", "y", "z"]),
        ei = o.filter(e => !et.has(e)),
        er = {
            width: ({
                x: e
            }, {
                paddingLeft: t = "0",
                paddingRight: i = "0"
            }) => e.max - e.min - parseFloat(t) - parseFloat(i),
            height: ({
                y: e
            }, {
                paddingTop: t = "0",
                paddingBottom: i = "0"
            }) => e.max - e.min - parseFloat(t) - parseFloat(i),
            top: (e, {
                top: t
            }) => parseFloat(t),
            left: (e, {
                left: t
            }) => parseFloat(t),
            bottom: ({
                y: e
            }, {
                top: t
            }) => parseFloat(t) + (e.max - e.min),
            right: ({
                x: e
            }, {
                left: t
            }) => parseFloat(t) + (e.max - e.min),
            x: (e, {
                transform: t
            }) => g(t, "x"),
            y: (e, {
                transform: t
            }) => g(t, "y")
        };
    er.translateX = er.x, er.translateY = er.y;
    let en = e => e,
        es = {},
        eo = ["setup", "read", "resolveKeyframes", "preUpdate", "update", "preRender", "render", "postRender"];

    function ea(e, t) {
        let i = !1,
            r = !0,
            n = {
                delta: 0,
                timestamp: 0,
                isProcessing: !1
            },
            s = () => i = !0,
            o = eo.reduce((e, i) => (e[i] = function (e, t) {
                let i = new Set,
                    r = new Set,
                    n = !1,
                    s = !1,
                    o = new WeakSet,
                    a = {
                        delta: 0,
                        timestamp: 0,
                        isProcessing: !1
                    },
                    l = 0;

                function u(t) {
                    o.has(t) && (h.schedule(t), e()), l++, t(a)
                }
                let h = {
                    schedule: (e, t = !1, s = !1) => {
                        let a = s && n ? i : r;
                        return t && o.add(e), a.has(e) || a.add(e), e
                    },
                    cancel: e => {
                        r.delete(e), o.delete(e)
                    },
                    process: e => {
                        if (a = e, n) {
                            s = !0;
                            return
                        }
                        n = !0, [i, r] = [r, i], i.forEach(u), t, l = 0, i.clear(), n = !1, s && (s = !1, h.process(e))
                    }
                };
                return h
            }(s, t ? i : void 0), e), {}),
            {
                setup: a,
                read: l,
                resolveKeyframes: u,
                preUpdate: h,
                update: c,
                preRender: d,
                render: m,
                postRender: p
            } = o,
            f = () => {
                let s = es.useManualTiming ? n.timestamp : performance.now();
                i = !1, es.useManualTiming || (n.delta = r ? 1e3 / 60 : Math.max(Math.min(s - n.timestamp, 40), 1)), n.timestamp = s, n.isProcessing = !0, a.process(n), l.process(n), u.process(n), h.process(n), c.process(n), d.process(n), m.process(n), p.process(n), n.isProcessing = !1, i && t && (r = !1, e(f))
            };
        return {
            schedule: eo.reduce((t, s) => {
                let a = o[s];
                return t[s] = (t, s = !1, o = !1) => (!i && (i = !0, r = !0, n.isProcessing || e(f)), a.schedule(t, s, o)), t
            }, {}),
            cancel: e => {
                for (let t = 0; t < eo.length; t++) o[eo[t]].cancel(e)
            },
            state: n,
            steps: o
        }
    }
    let {
        schedule: el,
        cancel: eu,
        state: eh,
        steps: ec
    } = ea("undefined" != typeof requestAnimationFrame ? requestAnimationFrame : en, !0), ed = new Set, em = !1, ep = !1, ef = !1;

    function eg() {
        if (ep) {
            let e = Array.from(ed).filter(e => e.needsMeasurement),
                t = new Set(e.map(e => e.element)),
                i = new Map;
            t.forEach(e => {
                let t, r = (t = [], ei.forEach(i => {
                    let r = e.getValue(i);
                    void 0 !== r && (t.push([i, r.get()]), r.set(+!!i.startsWith("scale")))
                }), t);
                r.length && (i.set(e, r), e.render())
            }), e.forEach(e => e.measureInitialState()), t.forEach(e => {
                e.render();
                let t = i.get(e);
                t && t.forEach(([t, i]) => {
                    e.getValue(t) ?.set(i)
                })
            }), e.forEach(e => e.measureEndState()), e.forEach(e => {
                void 0 !== e.suspendedScrollY && window.scrollTo(0, e.suspendedScrollY)
            })
        }
        ep = !1, em = !1, ed.forEach(e => e.complete(ef)), ed.clear()
    }

    function ey() {
        ed.forEach(e => {
            e.readKeyframes(), e.needsMeasurement && (ep = !0)
        })
    }
    class ex {
        constructor(e, t, i, r, n, s = !1) {
            this.state = "pending", this.isAsync = !1, this.needsMeasurement = !1, this.unresolvedKeyframes = [...e], this.onComplete = t, this.name = i, this.motionValue = r, this.element = n, this.isAsync = s
        }
        scheduleResolve() {
            this.state = "scheduled", this.isAsync ? (ed.add(this), em || (em = !0, el.read(ey), el.resolveKeyframes(eg))) : (this.readKeyframes(), this.complete())
        }
        readKeyframes() {
            let {
                unresolvedKeyframes: e,
                name: t,
                element: i,
                motionValue: r
            } = this;
            if (null === e[0]) {
                let n = r ?.get(),
                    s = e[e.length - 1];
                if (void 0 !== n) e[0] = n;
                else if (i && t) {
                    let r = i.readValue(t, s);
                    null != r && (e[0] = r)
                }
                void 0 === e[0] && (e[0] = s), r && void 0 === n && r.set(e[0])
            }
            for (let t = 1; t < e.length; t++) e[t] ?? (e[t] = e[t - 1])
        }
        setFinalKeyframe() {}
        measureInitialState() {}
        renderEndStyles() {}
        measureEndState() {}
        complete(e = !1) {
            this.state = "complete", this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, e), ed.delete(this)
        }
        cancel() {
            "scheduled" === this.state && (ed.delete(this), this.state = "pending")
        }
        resume() {
            "pending" === this.state && this.scheduleResolve()
        }
    }
    let ev = e => Math.round(1e5 * e) / 1e5,
        eb = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu,
        ew = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,
        ek = (e, t) => i => !!("string" == typeof i && ew.test(i) && i.startsWith(e) || t && null != i && Object.prototype.hasOwnProperty.call(i, t)),
        eT = (e, t, i) => r => {
            if ("string" != typeof r) return r;
            let [n, s, o, a] = r.match(eb);
            return {
                [e]: parseFloat(n),
                [t]: parseFloat(s),
                [i]: parseFloat(o),
                alpha: void 0 !== a ? parseFloat(a) : 1
            }
        },
        ej = {
            ...O,
            transform: e => Math.round(F(0, 255, e))
        },
        eP = {
            test: ek("rgb", "red"),
            parse: eT("red", "green", "blue"),
            transform: ({
                red: e,
                green: t,
                blue: i,
                alpha: r = 1
            }) => "rgba(" + ej.transform(e) + ", " + ej.transform(t) + ", " + ej.transform(i) + ", " + ev(z.transform(r)) + ")"
        },
        eS = {
            test: ek("#"),
            parse: function (e) {
                let t = "",
                    i = "",
                    r = "",
                    n = "";
                return e.length > 5 ? (t = e.substring(1, 3), i = e.substring(3, 5), r = e.substring(5, 7), n = e.substring(7, 9)) : (t = e.substring(1, 2), i = e.substring(2, 3), r = e.substring(3, 4), n = e.substring(4, 5), t += t, i += i, r += r, n += n), {
                    red: parseInt(t, 16),
                    green: parseInt(i, 16),
                    blue: parseInt(r, 16),
                    alpha: n ? parseInt(n, 16) / 255 : 1
                }
            },
            transform: eP.transform
        },
        eA = {
            test: ek("hsl", "hue"),
            parse: eT("hue", "saturation", "lightness"),
            transform: ({
                hue: e,
                saturation: t,
                lightness: i,
                alpha: r = 1
            }) => "hsla(" + Math.round(e) + ", " + W.transform(ev(t)) + ", " + W.transform(ev(i)) + ", " + ev(z.transform(r)) + ")"
        },
        eC = {
            test: e => eP.test(e) || eS.test(e) || eA.test(e),
            parse: e => eP.test(e) ? eP.parse(e) : eA.test(e) ? eA.parse(e) : eS.parse(e),
            transform: e => "string" == typeof e ? e : e.hasOwnProperty("red") ? eP.transform(e) : eA.transform(e),
            getAnimatableNone: e => {
                let t = eC.parse(e);
                return t.alpha = 0, eC.transform(t)
            }
        },
        eM = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu,
        eE = "number",
        eN = "color",
        eV = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;

    function eD(e) {
        let t = e.toString(),
            i = [],
            r = {
                color: [],
                number: [],
                var: []
            },
            n = [],
            s = 0,
            o = t.replace(eV, e => (eC.test(e) ? (r.color.push(s), n.push(eN), i.push(eC.parse(e))) : e.startsWith("var(") ? (r.var.push(s), n.push("var"), i.push(e)) : (r.number.push(s), n.push(eE), i.push(parseFloat(e))), ++s, "${}")).split("${}");
        return {
            values: i,
            split: o,
            indexes: r,
            types: n
        }
    }

    function eR(e) {
        return eD(e).values
    }

    function eB(e) {
        let {
            split: t,
            types: i
        } = eD(e), r = t.length;
        return e => {
            let n = "";
            for (let s = 0; s < r; s++)
                if (n += t[s], void 0 !== e[s]) {
                    let t = i[s];
                    t === eE ? n += ev(e[s]) : t === eN ? n += eC.transform(e[s]) : n += e[s]
                } return n
        }
    }
    let eL = e => "number" == typeof e ? 0 : eC.test(e) ? eC.getAnimatableNone(e) : e,
        eF = {
            test: function (e) {
                return isNaN(e) && "string" == typeof e && (e.match(eb) ?.length || 0) + (e.match(eM) ?.length || 0) > 0
            },
            parse: eR,
            createTransformer: eB,
            getAnimatableNone: function (e) {
                let t = eR(e);
                return eB(e)(t.map(eL))
            }
        },
        eO = new Set(["brightness", "contrast", "saturate", "opacity"]);

    function ez(e) {
        let [t, i] = e.slice(0, -1).split("(");
        if ("drop-shadow" === t) return e;
        let [r] = i.match(eb) || [];
        if (!r) return e;
        let n = i.replace(r, ""),
            s = +!!eO.has(t);
        return r !== i && (s *= 100), t + "(" + s + n + ")"
    }
    let eI = /\b([a-z-]*)\(.*?\)/gu,
        e$ = {
            ...eF,
            getAnimatableNone: e => {
                let t = e.match(eI);
                return t ? t.map(ez).join(" ") : e
            }
        },
        eU = {
            ...O,
            transform: Math.round
        },
        eW = {
            borderWidth: H,
            borderTopWidth: H,
            borderRightWidth: H,
            borderBottomWidth: H,
            borderLeftWidth: H,
            borderRadius: H,
            radius: H,
            borderTopLeftRadius: H,
            borderTopRightRadius: H,
            borderBottomRightRadius: H,
            borderBottomLeftRadius: H,
            width: H,
            maxWidth: H,
            height: H,
            maxHeight: H,
            top: H,
            right: H,
            bottom: H,
            left: H,
            padding: H,
            paddingTop: H,
            paddingRight: H,
            paddingBottom: H,
            paddingLeft: H,
            margin: H,
            marginTop: H,
            marginRight: H,
            marginBottom: H,
            marginLeft: H,
            backgroundPositionX: H,
            backgroundPositionY: H,
            rotate: U,
            rotateX: U,
            rotateY: U,
            rotateZ: U,
            scale: I,
            scaleX: I,
            scaleY: I,
            scaleZ: I,
            skew: U,
            skewX: U,
            skewY: U,
            distance: H,
            translateX: H,
            translateY: H,
            translateZ: H,
            x: H,
            y: H,
            z: H,
            perspective: H,
            transformPerspective: H,
            opacity: z,
            originX: X,
            originY: X,
            originZ: H,
            zIndex: eU,
            fillOpacity: z,
            strokeOpacity: z,
            numOctaves: eU
        },
        eH = {
            ...eW,
            color: eC,
            backgroundColor: eC,
            outlineColor: eC,
            fill: eC,
            stroke: eC,
            borderColor: eC,
            borderTopColor: eC,
            borderRightColor: eC,
            borderBottomColor: eC,
            borderLeftColor: eC,
            filter: e$,
            WebkitFilter: e$
        },
        e_ = e => eH[e];

    function eY(e, t) {
        let i = e_(e);
        return i !== e$ && (i = eF), i.getAnimatableNone ? i.getAnimatableNone(t) : void 0
    }
    let eX = new Set(["auto", "none", "0"]);
    class eq extends ex {
        constructor(e, t, i, r, n) {
            super(e, t, i, r, n, !0)
        }
        readKeyframes() {
            let {
                unresolvedKeyframes: e,
                element: t,
                name: i
            } = this;
            if (!t || !t.current) return;
            super.readKeyframes();
            for (let i = 0; i < e.length; i++) {
                let r = e[i];
                if ("string" == typeof r && w(r = r.trim())) {
                    let n = function e(t, i, r = 1) {
                        J(r <= 4, `Max CSS variable fallback depth detected in property "${t}". This may indicate a circular fallback dependency.`, "max-css-var-depth");
                        let [n, s] = function (e) {
                            let t = Q.exec(e);
                            if (!t) return [, ];
                            let [, i, r, n] = t;
                            return [`--${i??r}`, n]
                        }(t);
                        if (!n) return;
                        let o = window.getComputedStyle(i).getPropertyValue(n);
                        if (o) {
                            let e = o.trim();
                            return /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e) ? parseFloat(e) : e
                        }
                        return w(s) ? e(s, i, r + 1) : s
                    }(r, t.current);
                    void 0 !== n && (e[i] = n), i === e.length - 1 && (this.finalKeyframe = r)
                }
            }
            if (this.resolveNoneKeyframes(), !L.has(i) || 2 !== e.length) return;
            let [r, n] = e, s = G(r), o = G(n);
            if (s !== o)
                if (ee(s) && ee(o))
                    for (let t = 0; t < e.length; t++) {
                        let i = e[t];
                        "string" == typeof i && (e[t] = parseFloat(i))
                    } else er[i] && (this.needsMeasurement = !0)
        }
        resolveNoneKeyframes() {
            let {
                unresolvedKeyframes: e,
                name: t
            } = this, i = [];
            for (let t = 0; t < e.length; t++)(null === e[t] || function (e) {
                if ("number" == typeof e) return 0 === e;
                if (null === e) return !0;
                return "none" === e || "0" === e || /^0[^.\s]+$/u.test(e)
            }(e[t])) && i.push(t);
            i.length && function (e, t, i) {
                let r, n = 0;
                for (; n < e.length && !r;) {
                    let t = e[n];
                    "string" == typeof t && !eX.has(t) && eD(t).values.length && (r = e[n]), n++
                }
                if (r && i)
                    for (let n of t) e[n] = eY(i, r)
            }(e, i, t)
        }
        measureInitialState() {
            let {
                element: e,
                unresolvedKeyframes: t,
                name: i
            } = this;
            if (!e || !e.current) return;
            "height" === i && (this.suspendedScrollY = window.pageYOffset), this.measuredOrigin = er[i](e.measureViewportBox(), window.getComputedStyle(e.current)), t[0] = this.measuredOrigin;
            let r = t[t.length - 1];
            void 0 !== r && e.getValue(i, r).jump(r, !1)
        }
        measureEndState() {
            let {
                element: e,
                name: t,
                unresolvedKeyframes: i
            } = this;
            if (!e || !e.current) return;
            let r = e.getValue(t);
            r && r.jump(this.measuredOrigin, !1);
            let n = i.length - 1,
                s = i[n];
            i[n] = er[t](e.measureViewportBox(), window.getComputedStyle(e.current)), null !== s && void 0 === this.finalKeyframe && (this.finalKeyframe = s), this.removedTransforms ?.length && this.removedTransforms.forEach(([t, i]) => {
                e.getValue(t).set(i)
            }), this.resolveNoneKeyframes()
        }
    }
    let eK = e => !!(e && e.getVelocity);

    function eG() {
        t = void 0
    }
    let eZ = {
        now: () => (void 0 === t && eZ.set(eh.isProcessing || es.useManualTiming ? eh.timestamp : performance.now()), t),
        set: e => {
            t = e, queueMicrotask(eG)
        }
    };

    function eJ(e, t) {
        -1 === e.indexOf(t) && e.push(t)
    }

    function eQ(e, t) {
        let i = e.indexOf(t);
        i > -1 && e.splice(i, 1)
    }
    class e0 {
        constructor() {
            this.subscriptions = []
        }
        add(e) {
            return eJ(this.subscriptions, e), () => eQ(this.subscriptions, e)
        }
        notify(e, t, i) {
            let r = this.subscriptions.length;
            if (r)
                if (1 === r) this.subscriptions[0](e, t, i);
                else
                    for (let n = 0; n < r; n++) {
                        let r = this.subscriptions[n];
                        r && r(e, t, i)
                    }
        }
        getSize() {
            return this.subscriptions.length
        }
        clear() {
            this.subscriptions.length = 0
        }
    }
    class e1 {
        constructor(e, t = {}) {
            this.canTrackVelocity = null, this.events = {}, this.updateAndNotify = e => {
                let t = eZ.now();
                if (this.updatedAt !== t && this.setPrevFrameValue(), this.prev = this.current, this.setCurrent(e), this.current !== this.prev && (this.events.change ?.notify(this.current), this.dependents))
                    for (let e of this.dependents) e.dirty()
            }, this.hasAnimated = !1, this.setCurrent(e), this.owner = t.owner
        }
        setCurrent(e) {
            this.current = e, this.updatedAt = eZ.now(), null === this.canTrackVelocity && void 0 !== e && (this.canTrackVelocity = !isNaN(parseFloat(this.current)))
        }
        setPrevFrameValue(e = this.current) {
            this.prevFrameValue = e, this.prevUpdatedAt = this.updatedAt
        }
        onChange(e) {
            return this.on("change", e)
        }
        on(e, t) {
            this.events[e] || (this.events[e] = new e0);
            let i = this.events[e].add(t);
            return "change" === e ? () => {
                i(), el.read(() => {
                    this.events.change.getSize() || this.stop()
                })
            } : i
        }
        clearListeners() {
            for (let e in this.events) this.events[e].clear()
        }
        attach(e, t) {
            this.passiveEffect = e, this.stopPassiveEffect = t
        }
        set(e) {
            this.passiveEffect ? this.passiveEffect(e, this.updateAndNotify) : this.updateAndNotify(e)
        }
        setWithVelocity(e, t, i) {
            this.set(t), this.prev = void 0, this.prevFrameValue = e, this.prevUpdatedAt = this.updatedAt - i
        }
        jump(e, t = !0) {
            this.updateAndNotify(e), this.prev = e, this.prevUpdatedAt = this.prevFrameValue = void 0, t && this.stop(), this.stopPassiveEffect && this.stopPassiveEffect()
        }
        dirty() {
            this.events.change ?.notify(this.current)
        }
        addDependent(e) {
            this.dependents || (this.dependents = new Set), this.dependents.add(e)
        }
        removeDependent(e) {
            this.dependents && this.dependents.delete(e)
        }
        get() {
            return r && r.push(this), this.current
        }
        getPrevious() {
            return this.prev
        }
        getVelocity() {
            var e;
            let t = eZ.now();
            if (!this.canTrackVelocity || void 0 === this.prevFrameValue || t - this.updatedAt > 30) return 0;
            let i = Math.min(this.updatedAt - this.prevUpdatedAt, 30);
            return e = parseFloat(this.current) - parseFloat(this.prevFrameValue), i ? 1e3 / i * e : 0
        }
        start(e) {
            return this.stop(), new Promise(t => {
                this.hasAnimated = !0, this.animation = e(t), this.events.animationStart && this.events.animationStart.notify()
            }).then(() => {
                this.events.animationComplete && this.events.animationComplete.notify(), this.clearAnimation()
            })
        }
        stop() {
            this.animation && (this.animation.stop(), this.events.animationCancel && this.events.animationCancel.notify()), this.clearAnimation()
        }
        isAnimating() {
            return !!this.animation
        }
        clearAnimation() {
            delete this.animation
        }
        destroy() {
            this.dependents ?.clear(), this.events.destroy ?.notify(), this.clearListeners(), this.stop(), this.stopPassiveEffect && this.stopPassiveEffect()
        }
    }

    function e2(e, t) {
        return new e1(e, t)
    }
    let e4 = [...K, eC, eF],
        {
            schedule: e5
        } = ea(queueMicrotask, !1),
        e3 = {
            animation: ["animate", "variants", "whileHover", "whileTap", "exit", "whileInView", "whileFocus", "whileDrag"],
            exit: ["exit"],
            drag: ["drag", "dragControls"],
            focus: ["whileFocus"],
            hover: ["whileHover", "onHoverStart", "onHoverEnd"],
            tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
            pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
            inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
            layout: ["layout", "layoutId"]
        },
        e6 = {};
    for (let e in e3) e6[e] = {
        isEnabled: t => e3[e].some(e => !!t[e])
    };
    let e7 = () => ({
            translate: 0,
            scale: 1,
            origin: 0,
            originPoint: 0
        }),
        e8 = () => ({
            x: e7(),
            y: e7()
        }),
        e9 = () => ({
            min: 0,
            max: 0
        }),
        te = () => ({
            x: e9(),
            y: e9()
        }),
        tt = "undefined" != typeof window,
        ti = {
            current: null
        },
        tr = {
            current: !1
        },
        tn = new WeakMap;

    function ts(e) {
        return null !== e && "object" == typeof e && "function" == typeof e.start
    }

    function to(e) {
        return "string" == typeof e || Array.isArray(e)
    }
    let ta = ["animate", "whileInView", "whileFocus", "whileHover", "whileTap", "whileDrag", "exit"],
        tl = ["initial", ...ta];

    function tu(e) {
        return ts(e.animate) || tl.some(t => to(e[t]))
    }

    function th(e) {
        return !!(tu(e) || e.variants)
    }

    function tc(e) {
        let t = [{}, {}];
        return e ?.values.forEach((e, i) => {
            t[0][i] = e.get(), t[1][i] = e.getVelocity()
        }), t
    }

    function td(e, t, i, r) {
        if ("function" == typeof t) {
            let [n, s] = tc(r);
            t = t(void 0 !== i ? i : e.custom, n, s)
        }
        if ("string" == typeof t && (t = e.variants && e.variants[t]), "function" == typeof t) {
            let [n, s] = tc(r);
            t = t(void 0 !== i ? i : e.custom, n, s)
        }
        return t
    }
    let tm = ["AnimationStart", "AnimationComplete", "Update", "BeforeLayoutMeasure", "LayoutMeasure", "LayoutAnimationStart", "LayoutAnimationComplete"];
    class tp {
        scrapeMotionValuesFromProps(e, t, i) {
            return {}
        }
        constructor({
            parent: e,
            props: t,
            presenceContext: i,
            reducedMotionConfig: r,
            blockInitialAnimation: n,
            visualState: s
        }, o = {}) {
            this.current = null, this.children = new Set, this.isVariantNode = !1, this.isControllingVariants = !1, this.shouldReduceMotion = null, this.values = new Map, this.KeyframeResolver = ex, this.features = {}, this.valueSubscriptions = new Map, this.prevMotionValues = {}, this.events = {}, this.propEventSubscriptions = {}, this.notifyUpdate = () => this.notify("Update", this.latestValues), this.render = () => {
                this.current && (this.triggerBuild(), this.renderInstance(this.current, this.renderState, this.props.style, this.projection))
            }, this.renderScheduledAt = 0, this.scheduleRender = () => {
                let e = eZ.now();
                this.renderScheduledAt < e && (this.renderScheduledAt = e, el.render(this.render, !1, !0))
            };
            const {
                latestValues: a,
                renderState: l
            } = s;
            this.latestValues = a, this.baseTarget = {
                ...a
            }, this.initialValues = t.initial ? {
                ...a
            } : {}, this.renderState = l, this.parent = e, this.props = t, this.presenceContext = i, this.depth = e ? e.depth + 1 : 0, this.reducedMotionConfig = r, this.options = o, this.blockInitialAnimation = !!n, this.isControllingVariants = tu(t), this.isVariantNode = th(t), this.isVariantNode && (this.variantChildren = new Set), this.manuallyAnimateOnMount = !!(e && e.current);
            const {
                willChange: u,
                ...h
            } = this.scrapeMotionValuesFromProps(t, {}, this);
            for (const e in h) {
                const t = h[e];
                void 0 !== a[e] && eK(t) && t.set(a[e])
            }
        }
        mount(e) {
            this.current = e, tn.set(e, this), this.projection && !this.projection.instance && this.projection.mount(e), this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)), this.values.forEach((e, t) => this.bindToMotionValue(t, e)), tr.current || function () {
                if (tr.current = !0, tt)
                    if (window.matchMedia) {
                        let e = window.matchMedia("(prefers-reduced-motion)"),
                            t = () => ti.current = e.matches;
                        e.addEventListener("change", t), t()
                    } else ti.current = !1
            }(), this.shouldReduceMotion = "never" !== this.reducedMotionConfig && ("always" === this.reducedMotionConfig || ti.current), this.parent ?.addChild(this), this.update(this.props, this.presenceContext)
        }
        unmount() {
            for (let e in this.projection && this.projection.unmount(), eu(this.notifyUpdate), eu(this.render), this.valueSubscriptions.forEach(e => e()), this.valueSubscriptions.clear(), this.removeFromVariantTree && this.removeFromVariantTree(), this.parent ?.removeChild(this), this.events) this.events[e].clear();
            for (let e in this.features) {
                let t = this.features[e];
                t && (t.unmount(), t.isMounted = !1)
            }
            this.current = null
        }
        addChild(e) {
            this.children.add(e), this.enteringChildren ?? (this.enteringChildren = new Set), this.enteringChildren.add(e)
        }
        removeChild(e) {
            this.children.delete(e), this.enteringChildren && this.enteringChildren.delete(e)
        }
        bindToMotionValue(e, t) {
            let i;
            this.valueSubscriptions.has(e) && this.valueSubscriptions.get(e)();
            let r = a.has(e);
            r && this.onBindTransform && this.onBindTransform();
            let n = t.on("change", t => {
                this.latestValues[e] = t, this.props.onUpdate && el.preRender(this.notifyUpdate), r && this.projection && (this.projection.isTransformDirty = !0), this.scheduleRender()
            });
            window.MotionCheckAppearSync && (i = window.MotionCheckAppearSync(this, e, t)), this.valueSubscriptions.set(e, () => {
                n(), i && i(), t.owner && t.stop()
            })
        }
        sortNodePosition(e) {
            return this.current && this.sortInstanceNodePosition && this.type === e.type ? this.sortInstanceNodePosition(this.current, e.current) : 0
        }
        updateFeatures() {
            let e = "animation";
            for (e in e6) {
                let t = e6[e];
                if (!t) continue;
                let {
                    isEnabled: i,
                    Feature: r
                } = t;
                if (!this.features[e] && r && i(this.props) && (this.features[e] = new r(this)), this.features[e]) {
                    let t = this.features[e];
                    t.isMounted ? t.update() : (t.mount(), t.isMounted = !0)
                }
            }
        }
        triggerBuild() {
            this.build(this.renderState, this.latestValues, this.props)
        }
        measureViewportBox() {
            return this.current ? this.measureInstanceViewportBox(this.current, this.props) : te()
        }
        getStaticValue(e) {
            return this.latestValues[e]
        }
        setStaticValue(e, t) {
            this.latestValues[e] = t
        }
        update(e, t) {
            (e.transformTemplate || this.props.transformTemplate) && this.scheduleRender(), this.prevProps = this.props, this.props = e, this.prevPresenceContext = this.presenceContext, this.presenceContext = t;
            for (let t = 0; t < tm.length; t++) {
                let i = tm[t];
                this.propEventSubscriptions[i] && (this.propEventSubscriptions[i](), delete this.propEventSubscriptions[i]);
                let r = e["on" + i];
                r && (this.propEventSubscriptions[i] = this.on(i, r))
            }
            this.prevMotionValues = function (e, t, i) {
                for (let r in t) {
                    let n = t[r],
                        s = i[r];
                    if (eK(n)) e.addValue(r, n);
                    else if (eK(s)) e.addValue(r, e2(n, {
                        owner: e
                    }));
                    else if (s !== n)
                        if (e.hasValue(r)) {
                            let t = e.getValue(r);
                            !0 === t.liveStyle ? t.jump(n) : t.hasAnimated || t.set(n)
                        } else {
                            let t = e.getStaticValue(r);
                            e.addValue(r, e2(void 0 !== t ? t : n, {
                                owner: e
                            }))
                        }
                }
                for (let r in i) void 0 === t[r] && e.removeValue(r);
                return t
            }(this, this.scrapeMotionValuesFromProps(e, this.prevProps, this), this.prevMotionValues), this.handleChildMotionValue && this.handleChildMotionValue()
        }
        getProps() {
            return this.props
        }
        getVariant(e) {
            return this.props.variants ? this.props.variants[e] : void 0
        }
        getDefaultTransition() {
            return this.props.transition
        }
        getTransformPagePoint() {
            return this.props.transformPagePoint
        }
        getClosestVariantNode() {
            return this.isVariantNode ? this : this.parent ? this.parent.getClosestVariantNode() : void 0
        }
        addVariantChild(e) {
            let t = this.getClosestVariantNode();
            if (t) return t.variantChildren && t.variantChildren.add(e), () => t.variantChildren.delete(e)
        }
        addValue(e, t) {
            let i = this.values.get(e);
            t !== i && (i && this.removeValue(e), this.bindToMotionValue(e, t), this.values.set(e, t), this.latestValues[e] = t.get())
        }
        removeValue(e) {
            this.values.delete(e);
            let t = this.valueSubscriptions.get(e);
            t && (t(), this.valueSubscriptions.delete(e)), delete this.latestValues[e], this.removeValueFromRenderState(e, this.renderState)
        }
        hasValue(e) {
            return this.values.has(e)
        }
        getValue(e, t) {
            if (this.props.values && this.props.values[e]) return this.props.values[e];
            let i = this.values.get(e);
            return void 0 === i && void 0 !== t && (i = e2(null === t ? void 0 : t, {
                owner: this
            }), this.addValue(e, i)), i
        }
        readValue(e, t) {
            let i = void 0 === this.latestValues[e] && this.current ? this.getBaseTargetFromProps(this.props, e) ?? this.readValueFromInstance(this.current, e, this.options) : this.latestValues[e];
            if (null != i) {
                let r, n;
                if ("string" == typeof i && (r = i, /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(r) || (n = i, /^0[^.\s]+$/u.test(n)))) i = parseFloat(i);
                else {
                    let r;
                    r = i, !e4.find(q(r)) && eF.test(t) && (i = eY(e, t))
                }
                this.setBaseTarget(e, eK(i) ? i.get() : i)
            }
            return eK(i) ? i.get() : i
        }
        setBaseTarget(e, t) {
            this.baseTarget[e] = t
        }
        getBaseTarget(e) {
            let t, {
                initial: i
            } = this.props;
            if ("string" == typeof i || "object" == typeof i) {
                let r = td(this.props, i, this.presenceContext ?.custom);
                r && (t = r[e])
            }
            if (i && void 0 !== t) return t;
            let r = this.getBaseTargetFromProps(this.props, e);
            return void 0 === r || eK(r) ? void 0 !== this.initialValues[e] && void 0 === t ? void 0 : this.baseTarget[e] : r
        }
        on(e, t) {
            return this.events[e] || (this.events[e] = new e0), this.events[e].add(t)
        }
        notify(e, ...t) {
            this.events[e] && this.events[e].notify(...t)
        }
        scheduleRenderMicrotask() {
            e5.render(this.render)
        }
    }
    class tf extends tp {
        constructor() {
            super(...arguments), this.KeyframeResolver = eq
        }
        sortInstanceNodePosition(e, t) {
            return 2 & e.compareDocumentPosition(t) ? 1 : -1
        }
        getBaseTargetFromProps(e, t) {
            return e.style ? e.style[t] : void 0
        }
        removeValueFromRenderState(e, {
            vars: t,
            style: i
        }) {
            delete t[e], delete i[e]
        }
        handleChildMotionValue() {
            this.childSubscription && (this.childSubscription(), delete this.childSubscription);
            let {
                children: e
            } = this.props;
            eK(e) && (this.childSubscription = e.on("change", e => {
                this.current && (this.current.textContent = `${e}`)
            }))
        }
    }
    let tg = (e, t) => t && "number" == typeof e ? t.transform(e) : e,
        ty = {
            x: "translateX",
            y: "translateY",
            z: "translateZ",
            transformPerspective: "perspective"
        },
        tx = o.length;

    function tv(e, t, i) {
        let {
            style: r,
            vars: n,
            transformOrigin: s
        } = e, l = !1, u = !1;
        for (let e in t) {
            let i = t[e];
            if (a.has(e)) {
                l = !0;
                continue
            }
            if (v(e)) {
                n[e] = i;
                continue
            } {
                let t = tg(i, eW[e]);
                e.startsWith("origin") ? (u = !0, s[e] = t) : r[e] = t
            }
        }
        if (!t.transform && (l || i ? r.transform = function (e, t, i) {
                let r = "",
                    n = !0;
                for (let s = 0; s < tx; s++) {
                    let a = o[s],
                        l = e[a];
                    if (void 0 === l) continue;
                    let u = !0;
                    if (!(u = "number" == typeof l ? l === +!!a.startsWith("scale") : 0 === parseFloat(l)) || i) {
                        let e = tg(l, eW[a]);
                        if (!u) {
                            n = !1;
                            let t = ty[a] || a;
                            r += `${t}(${e}) `
                        }
                        i && (t[a] = e)
                    }
                }
                return r = r.trim(), i ? r = i(t, n ? "" : r) : n && (r = "none"), r
            }(t, e.transform, i) : r.transform && (r.transform = "none")), u) {
            let {
                originX: e = "50%",
                originY: t = "50%",
                originZ: i = 0
            } = s;
            r.transformOrigin = `${e} ${t} ${i}`
        }
    }

    function tb(e, {
        style: t,
        vars: i
    }, r, n) {
        let s, o = e.style;
        for (s in t) o[s] = t[s];
        for (s in n ?.applyProjectionStyles(o, r), i) o.setProperty(s, i[s])
    }

    function tw(e, t) {
        return t.max === t.min ? 0 : e / (t.max - t.min) * 100
    }
    let tk = {
            correct: (e, t) => {
                if (!t.target) return e;
                if ("string" == typeof e)
                    if (!H.test(e)) return e;
                    else e = parseFloat(e);
                let i = tw(e, t.target.x),
                    r = tw(e, t.target.y);
                return `${i}% ${r}%`
            }
        },
        tT = {
            borderRadius: {
                ...tk,
                applyTo: ["borderTopLeftRadius", "borderTopRightRadius", "borderBottomLeftRadius", "borderBottomRightRadius"]
            },
            borderTopLeftRadius: tk,
            borderTopRightRadius: tk,
            borderBottomLeftRadius: tk,
            borderBottomRightRadius: tk,
            boxShadow: {
                correct: (e, {
                    treeScale: t,
                    projectionDelta: i
                }) => {
                    let r = eF.parse(e);
                    if (r.length > 5) return e;
                    let n = eF.createTransformer(e),
                        s = +("number" != typeof r[0]),
                        o = i.x.scale * t.x,
                        a = i.y.scale * t.y;
                    r[0 + s] /= o, r[1 + s] /= a;
                    let l = j(o, a, .5);
                    return "number" == typeof r[2 + s] && (r[2 + s] /= l), "number" == typeof r[3 + s] && (r[3 + s] /= l), n(r)
                }
            }
        };

    function tj(e, {
        layout: t,
        layoutId: i
    }) {
        return a.has(e) || e.startsWith("origin") || (t || void 0 !== i) && (!!tT[e] || "opacity" === e)
    }

    function tP(e, t, i) {
        let {
            style: r
        } = e, n = {};
        for (let s in r)(eK(r[s]) || t.style && eK(t.style[s]) || tj(s, e) || i ?.getValue(s) ?.liveStyle !== void 0) && (n[s] = r[s]);
        return n
    }
    class tS extends tf {
        constructor() {
            super(...arguments), this.type = "html", this.renderInstance = tb
        }
        readValueFromInstance(e, t) {
            if (a.has(t)) return this.projection ?.isProjecting ? f(t) : ((e, t) => {
                let {
                    transform: i = "none"
                } = getComputedStyle(e);
                return g(i, t)
            })(e, t); {
                let i = window.getComputedStyle(e),
                    r = (v(t) ? i.getPropertyValue(t) : i[t]) || 0;
                return "string" == typeof r ? r.trim() : r
            }
        }
        measureInstanceViewportBox(e, {
            transformPagePoint: t
        }) {
            return B(e, t)
        }
        build(e, t, i) {
            tv(e, t, i.transformTemplate)
        }
        scrapeMotionValuesFromProps(e, t, i) {
            return tP(e, t, i)
        }
    }
    let tA = e => e.replace(/([a-z])([A-Z])/gu, "$1-$2").toLowerCase(),
        tC = {
            offset: "stroke-dashoffset",
            array: "stroke-dasharray"
        },
        tM = {
            offset: "strokeDashoffset",
            array: "strokeDasharray"
        };

    function tE(e, {
        attrX: t,
        attrY: i,
        attrScale: r,
        pathLength: n,
        pathSpacing: s = 1,
        pathOffset: o = 0,
        ...a
    }, l, u, h) {
        if (tv(e, a, u), l) {
            e.style.viewBox && (e.attrs.viewBox = e.style.viewBox);
            return
        }
        e.attrs = e.style, e.style = {};
        let {
            attrs: c,
            style: d
        } = e;
        c.transform && (d.transform = c.transform, delete c.transform), (d.transform || c.transformOrigin) && (d.transformOrigin = c.transformOrigin ?? "50% 50%", delete c.transformOrigin), d.transform && (d.transformBox = h ?.transformBox ?? "fill-box", delete c.transformBox), void 0 !== t && (c.x = t), void 0 !== i && (c.y = i), void 0 !== r && (c.scale = r), void 0 !== n && function (e, t, i = 1, r = 0, n = !0) {
            e.pathLength = 1;
            let s = n ? tC : tM;
            e[s.offset] = H.transform(-r);
            let o = H.transform(t),
                a = H.transform(i);
            e[s.array] = `${o} ${a}`
        }(c, n, s, o, !1)
    }
    let tN = new Set(["baseFrequency", "diffuseConstant", "kernelMatrix", "kernelUnitLength", "keySplines", "keyTimes", "limitingConeAngle", "markerHeight", "markerWidth", "numOctaves", "targetX", "targetY", "surfaceScale", "specularConstant", "specularExponent", "stdDeviation", "tableValues", "viewBox", "gradientTransform", "pathLength", "startOffset", "textLength", "lengthAdjust"]),
        tV = e => "string" == typeof e && "svg" === e.toLowerCase();

    function tD(e, t, i) {
        let r = tP(e, t, i);
        for (let i in e)(eK(e[i]) || eK(t[i])) && (r[-1 !== o.indexOf(i) ? "attr" + i.charAt(0).toUpperCase() + i.substring(1) : i] = e[i]);
        return r
    }
    class tR extends tf {
        constructor() {
            super(...arguments), this.type = "svg", this.isSVGTag = !1, this.measureInstanceViewportBox = te
        }
        getBaseTargetFromProps(e, t) {
            return e[t]
        }
        readValueFromInstance(e, t) {
            if (a.has(t)) {
                let e = e_(t);
                return e && e.default || 0
            }
            return t = tN.has(t) ? t : tA(t), e.getAttribute(t)
        }
        scrapeMotionValuesFromProps(e, t, i) {
            return tD(e, t, i)
        }
        build(e, t, i) {
            tE(e, t, this.isSVGTag, i.transformTemplate, i.style)
        }
        renderInstance(e, t, i, r) {
            for (let i in tb(e, t, void 0, r), t.attrs) e.setAttribute(tN.has(i) ? i : tA(i), t.attrs[i])
        }
        mount(e) {
            this.isSVGTag = tV(e.tagName), super.mount(e)
        }
    }
    let tB = ["animate", "circle", "defs", "desc", "ellipse", "g", "image", "line", "filter", "marker", "mask", "metadata", "path", "pattern", "polygon", "polyline", "rect", "stop", "switch", "symbol", "svg", "text", "tspan", "use", "view"];

    function tL(e) {
        if ("string" != typeof e || e.includes("-"));
        else if (tB.indexOf(e) > -1 || /[A-Z]/u.test(e)) return !0;
        return !1
    }
    var tF = e.i(43476);
    let tO = (0, s.createContext)({}),
        tz = (0, s.createContext)({
            strict: !1
        }),
        tI = (0, s.createContext)({
            transformPagePoint: e => e,
            isStatic: !1,
            reducedMotion: "never"
        }),
        t$ = (0, s.createContext)({});

    function tU(e) {
        return Array.isArray(e) ? e.join(" ") : e
    }
    let tW = () => ({
        style: {},
        transform: {},
        transformOrigin: {},
        vars: {}
    });

    function tH(e, t, i) {
        for (let r in t) eK(t[r]) || tj(r, i) || (e[r] = t[r])
    }
    let t_ = () => ({
            ...tW(),
            attrs: {}
        }),
        tY = new Set(["animate", "exit", "variants", "initial", "style", "values", "variants", "transition", "transformTemplate", "custom", "inherit", "onBeforeLayoutMeasure", "onAnimationStart", "onAnimationComplete", "onUpdate", "onDragStart", "onDrag", "onDragEnd", "onMeasureDragConstraints", "onDirectionLock", "onDragTransitionEnd", "_dragX", "_dragY", "onHoverStart", "onHoverEnd", "onViewportEnter", "onViewportLeave", "globalTapTarget", "ignoreStrict", "viewport"]);

    function tX(e) {
        return e.startsWith("while") || e.startsWith("drag") && "draggable" !== e || e.startsWith("layout") || e.startsWith("onTap") || e.startsWith("onPan") || e.startsWith("onLayout") || tY.has(e)
    }
    let tq = e => !tX(e);
    try {
        n = e.r(34537).default, "function" == typeof n && (tq = e => e.startsWith("on") ? !tX(e) : n(e))
    } catch {}
    let tK = (0, s.createContext)(null);

    function tG(e) {
        return eK(e) ? e.get() : e
    }
    let tZ = e => (t, i) => {
            let r, n = (0, s.useContext)(t$),
                o = (0, s.useContext)(tK),
                a = () => (function ({
                    scrapeMotionValuesFromProps: e,
                    createRenderState: t
                }, i, r, n) {
                    return {
                        latestValues: function (e, t, i, r) {
                            let n = {},
                                s = r(e, {});
                            for (let e in s) n[e] = tG(s[e]);
                            let {
                                initial: o,
                                animate: a
                            } = e, l = tu(e), u = th(e);
                            t && u && !l && !1 !== e.inherit && (void 0 === o && (o = t.initial), void 0 === a && (a = t.animate));
                            let h = !!i && !1 === i.initial,
                                c = (h = h || !1 === o) ? a : o;
                            if (c && "boolean" != typeof c && !ts(c)) {
                                let t = Array.isArray(c) ? c : [c];
                                for (let i = 0; i < t.length; i++) {
                                    let r = td(e, t[i]);
                                    if (r) {
                                        let {
                                            transitionEnd: e,
                                            transition: t,
                                            ...i
                                        } = r;
                                        for (let e in i) {
                                            let t = i[e];
                                            if (Array.isArray(t)) {
                                                let e = h ? t.length - 1 : 0;
                                                t = t[e]
                                            }
                                            null !== t && (n[e] = t)
                                        }
                                        for (let t in e) n[t] = e[t]
                                    }
                                }
                            }
                            return n
                        }(i, r, n, e),
                        renderState: t()
                    }
                })(e, t, n, o);
            return i ? a() : (null === (r = (0, s.useRef)(null)).current && (r.current = a()), r.current)
        },
        tJ = tZ({
            scrapeMotionValuesFromProps: tP,
            createRenderState: tW
        }),
        tQ = tZ({
            scrapeMotionValuesFromProps: tD,
            createRenderState: t_
        }),
        t0 = Symbol.for("motionComponentSymbol");

    function t1(e) {
        return e && "object" == typeof e && Object.prototype.hasOwnProperty.call(e, "current")
    }
    let t2 = "data-" + tA("framerAppearId"),
        t4 = (0, s.createContext)({}),
        t5 = tt ? s.useLayoutEffect : s.useEffect;

    function t3(e, {
        forwardMotionProps: t = !1
    } = {}, i, r) {
        i && function (e) {
            for (let t in e) e6[t] = {
                ...e6[t],
                ...e[t]
            }
        }(i);
        let n = tL(e) ? tQ : tJ;

        function o(i, o) {
            var a;
            let l, u = {
                    ...(0, s.useContext)(tI),
                    ...i,
                    layoutId: function ({
                        layoutId: e
                    }) {
                        let t = (0, s.useContext)(tO).id;
                        return t && void 0 !== e ? t + "-" + e : e
                    }(i)
                },
                {
                    isStatic: h
                } = u,
                c = function (e) {
                    let {
                        initial: t,
                        animate: i
                    } = function (e, t) {
                        if (tu(e)) {
                            let {
                                initial: t,
                                animate: i
                            } = e;
                            return {
                                initial: !1 === t || to(t) ? t : void 0,
                                animate: to(i) ? i : void 0
                            }
                        }
                        return !1 !== e.inherit ? t : {}
                    }(e, (0, s.useContext)(t$));
                    return (0, s.useMemo)(() => ({
                        initial: t,
                        animate: i
                    }), [tU(t), tU(i)])
                }(i),
                d = n(i, h);
            if (!h && tt) {
                (0, s.useContext)(tz).strict;
                let t = function (e) {
                    let {
                        drag: t,
                        layout: i
                    } = e6;
                    if (!t && !i) return {};
                    let r = {
                        ...t,
                        ...i
                    };
                    return {
                        MeasureLayout: t ?.isEnabled(e) || i ?.isEnabled(e) ? r.MeasureLayout : void 0,
                        ProjectionNode: r.ProjectionNode
                    }
                }(u);
                l = t.MeasureLayout, c.visualElement = function (e, t, i, r, n) {
                    let {
                        visualElement: o
                    } = (0, s.useContext)(t$), a = (0, s.useContext)(tz), l = (0, s.useContext)(tK), u = (0, s.useContext)(tI).reducedMotion, h = (0, s.useRef)(null);
                    r = r || a.renderer, !h.current && r && (h.current = r(e, {
                        visualState: t,
                        parent: o,
                        props: i,
                        presenceContext: l,
                        blockInitialAnimation: !!l && !1 === l.initial,
                        reducedMotionConfig: u
                    }));
                    let c = h.current,
                        d = (0, s.useContext)(t4);
                    c && !c.projection && n && ("html" === c.type || "svg" === c.type) && function (e, t, i, r) {
                        let {
                            layoutId: n,
                            layout: s,
                            drag: o,
                            dragConstraints: a,
                            layoutScroll: l,
                            layoutRoot: u,
                            layoutCrossfade: h
                        } = t;
                        e.projection = new i(e.latestValues, t["data-framer-portal-id"] ? void 0 : function e(t) {
                            if (t) return !1 !== t.options.allowProjection ? t.projection : e(t.parent)
                        }(e.parent)), e.projection.setOptions({
                            layoutId: n,
                            layout: s,
                            alwaysMeasureLayout: !!o || a && t1(a),
                            visualElement: e,
                            animationType: "string" == typeof s ? s : "both",
                            initialPromotionConfig: r,
                            crossfade: h,
                            layoutScroll: l,
                            layoutRoot: u
                        })
                    }(h.current, i, n, d);
                    let m = (0, s.useRef)(!1);
                    (0, s.useInsertionEffect)(() => {
                        c && m.current && c.update(i, l)
                    });
                    let p = i[t2],
                        f = (0, s.useRef)(!!p && !window.MotionHandoffIsComplete ?.(p) && window.MotionHasOptimisedAnimation ?.(p));
                    return t5(() => {
                        c && (m.current = !0, window.MotionIsMounted = !0, c.updateFeatures(), c.scheduleRenderMicrotask(), f.current && c.animationState && c.animationState.animateChanges())
                    }), (0, s.useEffect)(() => {
                        c && (!f.current && c.animationState && c.animationState.animateChanges(), f.current && (queueMicrotask(() => {
                            window.MotionHandoffMarkAsComplete ?.(p)
                        }), f.current = !1), c.enteringChildren = void 0)
                    }), c
                }(e, d, u, r, t.ProjectionNode)
            }
            return (0, tF.jsxs)(t$.Provider, {
                value: c,
                children: [l && c.visualElement ? (0, tF.jsx)(l, {
                    visualElement: c.visualElement,
                    ...u
                }) : null, function (e, t, i, {
                    latestValues: r
                }, n, o = !1) {
                    let a = (tL(e) ? function (e, t, i, r) {
                            let n = (0, s.useMemo)(() => {
                                let i = t_();
                                return tE(i, t, tV(r), e.transformTemplate, e.style), {
                                    ...i.attrs,
                                    style: {
                                        ...i.style
                                    }
                                }
                            }, [t]);
                            if (e.style) {
                                let t = {};
                                tH(t, e.style, e), n.style = {
                                    ...t,
                                    ...n.style
                                }
                            }
                            return n
                        } : function (e, t) {
                            let i, r, n = {},
                                o = (i = e.style || {}, tH(r = {}, i, e), Object.assign(r, function ({
                                    transformTemplate: e
                                }, t) {
                                    return (0, s.useMemo)(() => {
                                        let i = tW();
                                        return tv(i, t, e), Object.assign({}, i.vars, i.style)
                                    }, [t])
                                }(e, t)), r);
                            return e.drag && !1 !== e.dragListener && (n.draggable = !1, o.userSelect = o.WebkitUserSelect = o.WebkitTouchCallout = "none", o.touchAction = !0 === e.drag ? "none" : `pan-${"x"===e.drag?"y":"x"}`), void 0 === e.tabIndex && (e.onTap || e.onTapStart || e.whileTap) && (n.tabIndex = 0), n.style = o, n
                        })(t, r, n, e),
                        l = function (e, t, i) {
                            let r = {};
                            for (let n in e)("values" !== n || "object" != typeof e.values) && (tq(n) || !0 === i && tX(n) || !t && !tX(n) || e.draggable && n.startsWith("onDrag")) && (r[n] = e[n]);
                            return r
                        }(t, "string" == typeof e, o),
                        u = e !== s.Fragment ? {
                            ...l,
                            ...a,
                            ref: i
                        } : {},
                        {
                            children: h
                        } = t,
                        c = (0, s.useMemo)(() => eK(h) ? h.get() : h, [h]);
                    return (0, s.createElement)(e, {
                        ...u,
                        children: c
                    })
                }(e, i, (a = c.visualElement, (0, s.useCallback)(e => {
                    e && d.onMount && d.onMount(e), a && (e ? a.mount(e) : a.unmount()), o && ("function" == typeof o ? o(e) : t1(o) && (o.current = e))
                }, [a])), d, h, t)]
            })
        }
        o.displayName = `motion.${"string"==typeof e?e:`create(${e.displayName??e.name??""})`}`;
        let a = (0, s.forwardRef)(o);
        return a[t0] = e, a
    }

    function t6(e, t, i) {
        let r = e.getProps();
        return td(r, t, void 0 !== i ? i : r.custom, e)
    }

    function t7(e, t) {
        return e ?. [t] ?? e ?.default ?? e
    }
    let t8 = e => Array.isArray(e);

    function t9(e, t) {
        let i = e.getValue("willChange");
        if (eK(i) && i.add) return i.add(t);
        if (!i && es.WillChange) {
            let i = new es.WillChange("auto");
            e.addValue("willChange", i), i.add(t)
        }
    }

    function ie(e) {
        e.duration = 0, e.type = "keyframes"
    }
    let it = (e, t) => i => t(e(i)),
        ii = (...e) => e.reduce(it),
        ir = e => 1e3 * e,
        is = {
            layout: 0,
            mainThread: 0,
            waapi: 0
        };

    function io(e, t, i) {
        return (i < 0 && (i += 1), i > 1 && (i -= 1), i < 1 / 6) ? e + (t - e) * 6 * i : i < .5 ? t : i < 2 / 3 ? e + (t - e) * (2 / 3 - i) * 6 : e
    }

    function ia(e, t) {
        return i => i > 0 ? t : e
    }
    let il = (e, t, i) => {
            let r = e * e,
                n = i * (t * t - r) + r;
            return n < 0 ? 0 : Math.sqrt(n)
        },
        iu = [eS, eP, eA];

    function ih(e) {
        let t = iu.find(t => t.test(e));
        if (Z(!!t, `'${e}' is not an animatable color. Use the equivalent color code instead.`, "color-not-animatable"), !t) return !1;
        let i = t.parse(e);
        return t === eA && (i = function ({
            hue: e,
            saturation: t,
            lightness: i,
            alpha: r
        }) {
            e /= 360, i /= 100;
            let n = 0,
                s = 0,
                o = 0;
            if (t /= 100) {
                let r = i < .5 ? i * (1 + t) : i + t - i * t,
                    a = 2 * i - r;
                n = io(a, r, e + 1 / 3), s = io(a, r, e), o = io(a, r, e - 1 / 3)
            } else n = s = o = i;
            return {
                red: Math.round(255 * n),
                green: Math.round(255 * s),
                blue: Math.round(255 * o),
                alpha: r
            }
        }(i)), i
    }
    let ic = (e, t) => {
            let i = ih(e),
                r = ih(t);
            if (!i || !r) return ia(e, t);
            let n = {
                ...i
            };
            return e => (n.red = il(i.red, r.red, e), n.green = il(i.green, r.green, e), n.blue = il(i.blue, r.blue, e), n.alpha = j(i.alpha, r.alpha, e), eP.transform(n))
        },
        id = new Set(["none", "hidden"]);

    function im(e, t) {
        return i => j(e, t, i)
    }

    function ip(e) {
        return "number" == typeof e ? im : "string" == typeof e ? w(e) ? ia : eC.test(e) ? ic : ix : Array.isArray(e) ? ig : "object" == typeof e ? eC.test(e) ? ic : iy : ia
    }

    function ig(e, t) {
        let i = [...e],
            r = i.length,
            n = e.map((e, i) => ip(e)(e, t[i]));
        return e => {
            for (let t = 0; t < r; t++) i[t] = n[t](e);
            return i
        }
    }

    function iy(e, t) {
        let i = {
                ...e,
                ...t
            },
            r = {};
        for (let n in i) void 0 !== e[n] && void 0 !== t[n] && (r[n] = ip(e[n])(e[n], t[n]));
        return e => {
            for (let t in r) i[t] = r[t](e);
            return i
        }
    }
    let ix = (e, t) => {
        let i = eF.createTransformer(t),
            r = eD(e),
            n = eD(t);
        if (!(r.indexes.var.length === n.indexes.var.length && r.indexes.color.length === n.indexes.color.length && r.indexes.number.length >= n.indexes.number.length)) return Z(!0, `Complex values '${e}' and '${t}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`, "complex-values-different"), ia(e, t);
        if (id.has(e) && !n.values.length || id.has(t) && !r.values.length) return id.has(e) ? i => i <= 0 ? e : t : i => i >= 1 ? t : e;
        return ii(ig(function (e, t) {
            let i = [],
                r = {
                    color: 0,
                    var: 0,
                    number: 0
                };
            for (let n = 0; n < t.values.length; n++) {
                let s = t.types[n],
                    o = e.indexes[s][r[s]],
                    a = e.values[o] ?? 0;
                i[n] = a, r[s]++
            }
            return i
        }(r, n), n.values), i)
    };

    function iv(e, t, i) {
        return "number" == typeof e && "number" == typeof t && "number" == typeof i ? j(e, t, i) : ip(e)(e, t)
    }
    let ib = e => {
            let t = ({
                timestamp: t
            }) => e(t);
            return {
                start: (e = !0) => el.update(t, e),
                stop: () => eu(t),
                now: () => eh.isProcessing ? eh.timestamp : eZ.now()
            }
        },
        iw = (e, t, i = 10) => {
            let r = "",
                n = Math.max(Math.round(t / i), 2);
            for (let t = 0; t < n; t++) r += Math.round(1e4 * e(t / (n - 1))) / 1e4 + ", ";
            return `linear(${r.substring(0,r.length-2)})`
        };

    function ik(e) {
        let t = 0,
            i = e.next(t);
        for (; !i.done && t < 2e4;) t += 50, i = e.next(t);
        return t >= 2e4 ? 1 / 0 : t
    }

    function iT(e, t, i) {
        var r, n;
        let s = Math.max(t - 5, 0);
        return r = i - e(s), (n = t - s) ? 1e3 / n * r : 0
    }
    let ij = .01,
        iP = 2,
        iS = .005,
        iA = .5;

    function iC(e, t) {
        return e * Math.sqrt(1 - t * t)
    }
    let iM = ["duration", "bounce"],
        iE = ["stiffness", "damping", "mass"];

    function iN(e, t) {
        return t.some(t => void 0 !== e[t])
    }

    function iV(e = .3, t = .3) {
        let i, r = "object" != typeof e ? {
                visualDuration: e,
                keyframes: [0, 1],
                bounce: t
            } : e,
            {
                restSpeed: n,
                restDelta: s
            } = r,
            o = r.keyframes[0],
            a = r.keyframes[r.keyframes.length - 1],
            l = {
                done: !1,
                value: o
            },
            {
                stiffness: u,
                damping: h,
                mass: c,
                duration: d,
                velocity: m,
                isResolvedFromDuration: p
            } = function (e) {
                let t = {
                    velocity: 0,
                    stiffness: 100,
                    damping: 10,
                    mass: 1,
                    isResolvedFromDuration: !1,
                    ...e
                };
                if (!iN(e, iE) && iN(e, iM))
                    if (e.visualDuration) {
                        let i = 2 * Math.PI / (1.2 * e.visualDuration),
                            r = i * i,
                            n = 2 * F(.05, 1, 1 - (e.bounce || 0)) * Math.sqrt(r);
                        t = {
                            ...t,
                            mass: 1,
                            stiffness: r,
                            damping: n
                        }
                    } else {
                        let i = function ({
                            duration: e = 800,
                            bounce: t = .3,
                            velocity: i = 0,
                            mass: r = 1
                        }) {
                            let n, s;
                            Z(e <= ir(10), "Spring duration must be 10 seconds or less", "spring-duration-limit");
                            let o = 1 - t;
                            o = F(.05, 1, o), e = F(.01, 10, e / 1e3), o < 1 ? (n = t => {
                                let r = t * o,
                                    n = r * e;
                                return .001 - (r - i) / iC(t, o) * Math.exp(-n)
                            }, s = t => {
                                let r = t * o * e,
                                    s = Math.pow(o, 2) * Math.pow(t, 2) * e,
                                    a = Math.exp(-r),
                                    l = iC(Math.pow(t, 2), o);
                                return (r * i + i - s) * a * (-n(t) + .001 > 0 ? -1 : 1) / l
                            }) : (n = t => -.001 + Math.exp(-t * e) * ((t - i) * e + 1), s = t => e * e * (i - t) * Math.exp(-t * e));
                            let a = function (e, t, i) {
                                let r = i;
                                for (let i = 1; i < 12; i++) r -= e(r) / t(r);
                                return r
                            }(n, s, 5 / e);
                            if (e = ir(e), isNaN(a)) return {
                                stiffness: 100,
                                damping: 10,
                                duration: e
                            }; {
                                let t = Math.pow(a, 2) * r;
                                return {
                                    stiffness: t,
                                    damping: 2 * o * Math.sqrt(r * t),
                                    duration: e
                                }
                            }
                        }(e);
                        (t = {
                            ...t,
                            ...i,
                            mass: 1
                        }).isResolvedFromDuration = !0
                    } return t
            }({
                ...r,
                velocity: -((r.velocity || 0) / 1e3)
            }),
            f = m || 0,
            g = h / (2 * Math.sqrt(u * c)),
            y = a - o,
            x = Math.sqrt(u / c) / 1e3,
            v = 5 > Math.abs(y);
        if (n || (n = v ? ij : iP), s || (s = v ? iS : iA), g < 1) {
            let e = iC(x, g);
            i = t => a - Math.exp(-g * x * t) * ((f + g * x * y) / e * Math.sin(e * t) + y * Math.cos(e * t))
        } else if (1 === g) i = e => a - Math.exp(-x * e) * (y + (f + x * y) * e);
        else {
            let e = x * Math.sqrt(g * g - 1);
            i = t => {
                let i = Math.exp(-g * x * t),
                    r = Math.min(e * t, 300);
                return a - i * ((f + g * x * y) * Math.sinh(r) + e * y * Math.cosh(r)) / e
            }
        }
        let b = {
            calculatedDuration: p && d || null,
            next: e => {
                let t = i(e);
                if (p) l.done = e >= d;
                else {
                    let r = 0 === e ? f : 0;
                    g < 1 && (r = 0 === e ? ir(f) : iT(i, e, t));
                    let o = Math.abs(a - t) <= s;
                    l.done = Math.abs(r) <= n && o
                }
                return l.value = l.done ? a : t, l
            },
            toString: () => {
                let e = Math.min(ik(b), 2e4),
                    t = iw(t => b.next(e * t).value, e, 30);
                return e + "ms " + t
            },
            toTransition: () => {}
        };
        return b
    }

    function iD({
        keyframes: e,
        velocity: t = 0,
        power: i = .8,
        timeConstant: r = 325,
        bounceDamping: n = 10,
        bounceStiffness: s = 500,
        modifyTarget: o,
        min: a,
        max: l,
        restDelta: u = .5,
        restSpeed: h
    }) {
        let c, d, m = e[0],
            p = {
                done: !1,
                value: m
            },
            f = i * t,
            g = m + f,
            y = void 0 === o ? g : o(g);
        y !== g && (f = y - m);
        let x = e => -f * Math.exp(-e / r),
            v = e => y + x(e),
            b = e => {
                let t = x(e),
                    i = v(e);
                p.done = Math.abs(t) <= u, p.value = p.done ? y : i
            },
            w = e => {
                let t;
                if (t = p.value, void 0 !== a && t < a || void 0 !== l && t > l) {
                    var i;
                    c = e, d = iV({
                        keyframes: [p.value, (i = p.value, void 0 === a ? l : void 0 === l || Math.abs(a - i) < Math.abs(l - i) ? a : l)],
                        velocity: iT(v, e, p.value),
                        damping: n,
                        stiffness: s,
                        restDelta: u,
                        restSpeed: h
                    })
                }
            };
        return w(0), {
            calculatedDuration: null,
            next: e => {
                let t = !1;
                return (d || void 0 !== c || (t = !0, b(e), w(e)), void 0 !== c && e >= c) ? d.next(e - c) : (t || b(e), p)
            }
        }
    }
    iV.applyToOptions = e => {
        let t = function (e, t = 100, i) {
            let r = i({
                    ...e,
                    keyframes: [0, t]
                }),
                n = Math.min(ik(r), 2e4);
            return {
                type: "keyframes",
                ease: e => r.next(n * e).value / t,
                duration: n / 1e3
            }
        }(e, 100, iV);
        return e.ease = t.ease, e.duration = ir(t.duration), e.type = "keyframes", e
    };
    let iR = (e, t, i) => (((1 - 3 * i + 3 * t) * e + (3 * i - 6 * t)) * e + 3 * t) * e;

    function iB(e, t, i, r) {
        return e === t && i === r ? en : n => 0 === n || 1 === n ? n : iR(function (e, t, i, r, n) {
            let s, o, a = 0;
            do(s = iR(o = t + (i - t) / 2, r, n) - e) > 0 ? i = o : t = o; while (Math.abs(s) > 1e-7 && ++a < 12) return o
        }(n, 0, 1, e, i), t, r)
    }
    let iL = iB(.42, 0, 1, 1),
        iF = iB(0, 0, .58, 1),
        iO = iB(.42, 0, .58, 1),
        iz = e => t => t <= .5 ? e(2 * t) / 2 : (2 - e(2 * (1 - t))) / 2,
        iI = e => t => 1 - e(1 - t),
        i$ = iB(.33, 1.53, .69, .99),
        iU = iI(i$),
        iW = iz(iU),
        iH = e => (e *= 2) < 1 ?.5 * iU(e) : .5 * (2 - Math.pow(2, -10 * (e - 1))),
        i_ = e => 1 - Math.sin(Math.acos(e)),
        iY = iI(i_),
        iX = iz(i_),
        iq = e => Array.isArray(e) && "number" == typeof e[0],
        iK = {
            linear: en,
            easeIn: iL,
            easeInOut: iO,
            easeOut: iF,
            circIn: i_,
            circInOut: iX,
            circOut: iY,
            backIn: iU,
            backInOut: iW,
            backOut: i$,
            anticipate: iH
        },
        iG = e => {
            if (iq(e)) {
                J(4 === e.length, "Cubic bezier arrays must contain four numerical values.", "cubic-bezier-length");
                let [t, i, r, n] = e;
                return iB(t, i, r, n)
            }
            return "string" == typeof e ? (J(void 0 !== iK[e], `Invalid easing type '${e}'`, "invalid-easing-type"), iK[e]) : e
        },
        iZ = (e, t, i) => {
            let r = t - e;
            return 0 === r ? 1 : (i - e) / r
        };

    function iJ({
        duration: e = 300,
        keyframes: t,
        times: i,
        ease: r = "easeInOut"
    }) {
        var n;
        let s, o = Array.isArray(r) && "number" != typeof r[0] ? r.map(iG) : iG(r),
            a = {
                done: !1,
                value: t[0]
            },
            l = function (e, t, {
                clamp: i = !0,
                ease: r,
                mixer: n
            } = {}) {
                let s = e.length;
                if (J(s === t.length, "Both input and output ranges must be the same length", "range-length"), 1 === s) return () => t[0];
                if (2 === s && t[0] === t[1]) return () => t[1];
                let o = e[0] === e[1];
                e[0] > e[s - 1] && (e = [...e].reverse(), t = [...t].reverse());
                let a = function (e, t, i) {
                        let r = [],
                            n = i || es.mix || iv,
                            s = e.length - 1;
                        for (let i = 0; i < s; i++) {
                            let s = n(e[i], e[i + 1]);
                            t && (s = ii(Array.isArray(t) ? t[i] || en : t, s)), r.push(s)
                        }
                        return r
                    }(t, r, n),
                    l = a.length,
                    u = i => {
                        if (o && i < e[0]) return t[0];
                        let r = 0;
                        if (l > 1)
                            for (; r < e.length - 2 && !(i < e[r + 1]); r++);
                        let n = iZ(e[r], e[r + 1], i);
                        return a[r](n)
                    };
                return i ? t => u(F(e[0], e[s - 1], t)) : u
            }((n = i && i.length === t.length ? i : (! function (e, t) {
                let i = e[e.length - 1];
                for (let r = 1; r <= t; r++) {
                    let n = iZ(0, t, r);
                    e.push(j(i, 1, n))
                }
            }(s = [0], t.length - 1), s), n.map(t => t * e)), t, {
                ease: Array.isArray(o) ? o : t.map(() => o || iO).splice(0, t.length - 1)
            });
        return {
            calculatedDuration: e,
            next: t => (a.value = l(t), a.done = t >= e, a)
        }
    }
    let iQ = e => null !== e;

    function i0(e, {
        repeat: t,
        repeatType: i = "loop"
    }, r, n = 1) {
        let s = e.filter(iQ),
            o = n < 0 || t && "loop" !== i && t % 2 == 1 ? 0 : s.length - 1;
        return o && void 0 !== r ? r : s[o]
    }
    let i1 = {
        decay: iD,
        inertia: iD,
        tween: iJ,
        keyframes: iJ,
        spring: iV
    };

    function i2(e) {
        "string" == typeof e.type && (e.type = i1[e.type])
    }
    class i4 {
        constructor() {
            this.updateFinished()
        }
        get finished() {
            return this._finished
        }
        updateFinished() {
            this._finished = new Promise(e => {
                this.resolve = e
            })
        }
        notifyFinished() {
            this.resolve()
        }
        then(e, t) {
            return this.finished.then(e, t)
        }
    }
    let i5 = e => e / 100;
    class i3 extends i4 {
        constructor(e) {
            super(), this.state = "idle", this.startTime = null, this.isStopped = !1, this.currentTime = 0, this.holdTime = null, this.playbackSpeed = 1, this.stop = () => {
                let {
                    motionValue: e
                } = this.options;
                e && e.updatedAt !== eZ.now() && this.tick(eZ.now()), this.isStopped = !0, "idle" !== this.state && (this.teardown(), this.options.onStop ?.())
            }, is.mainThread++, this.options = e, this.initAnimation(), this.play(), !1 === e.autoplay && this.pause()
        }
        initAnimation() {
            let {
                options: e
            } = this;
            i2(e);
            let {
                type: t = iJ,
                repeat: i = 0,
                repeatDelay: r = 0,
                repeatType: n,
                velocity: s = 0
            } = e, {
                keyframes: o
            } = e, a = t || iJ;
            a !== iJ && "number" != typeof o[0] && (this.mixKeyframes = ii(i5, iv(o[0], o[1])), o = [0, 100]);
            let l = a({
                ...e,
                keyframes: o
            });
            "mirror" === n && (this.mirroredGenerator = a({
                ...e,
                keyframes: [...o].reverse(),
                velocity: -s
            })), null === l.calculatedDuration && (l.calculatedDuration = ik(l));
            let {
                calculatedDuration: u
            } = l;
            this.calculatedDuration = u, this.resolvedDuration = u + r, this.totalDuration = this.resolvedDuration * (i + 1) - r, this.generator = l
        }
        updateTime(e) {
            let t = Math.round(e - this.startTime) * this.playbackSpeed;
            null !== this.holdTime ? this.currentTime = this.holdTime : this.currentTime = t
        }
        tick(e, t = !1) {
            let {
                generator: i,
                totalDuration: r,
                mixKeyframes: n,
                mirroredGenerator: s,
                resolvedDuration: o,
                calculatedDuration: a
            } = this;
            if (null === this.startTime) return i.next(0);
            let {
                delay: l = 0,
                keyframes: u,
                repeat: h,
                repeatType: c,
                repeatDelay: d,
                type: m,
                onUpdate: p,
                finalKeyframe: f
            } = this.options;
            this.speed > 0 ? this.startTime = Math.min(this.startTime, e) : this.speed < 0 && (this.startTime = Math.min(e - r / this.speed, this.startTime)), t ? this.currentTime = e : this.updateTime(e);
            let g = this.currentTime - l * (this.playbackSpeed >= 0 ? 1 : -1),
                y = this.playbackSpeed >= 0 ? g < 0 : g > r;
            this.currentTime = Math.max(g, 0), "finished" === this.state && null === this.holdTime && (this.currentTime = r);
            let x = this.currentTime,
                v = i;
            if (h) {
                let e = Math.min(this.currentTime, r) / o,
                    t = Math.floor(e),
                    i = e % 1;
                !i && e >= 1 && (i = 1), 1 === i && t--, (t = Math.min(t, h + 1)) % 2 && ("reverse" === c ? (i = 1 - i, d && (i -= d / o)) : "mirror" === c && (v = s)), x = F(0, 1, i) * o
            }
            let b = y ? {
                done: !1,
                value: u[0]
            } : v.next(x);
            n && (b.value = n(b.value));
            let {
                done: w
            } = b;
            y || null === a || (w = this.playbackSpeed >= 0 ? this.currentTime >= r : this.currentTime <= 0);
            let k = null === this.holdTime && ("finished" === this.state || "running" === this.state && w);
            return k && m !== iD && (b.value = i0(u, this.options, f, this.speed)), p && p(b.value), k && this.finish(), b
        }
        then(e, t) {
            return this.finished.then(e, t)
        }
        get duration() {
            return this.calculatedDuration / 1e3
        }
        get iterationDuration() {
            let {
                delay: e = 0
            } = this.options || {};
            return this.duration + e / 1e3
        }
        get time() {
            return this.currentTime / 1e3
        }
        set time(e) {
            e = ir(e), this.currentTime = e, null === this.startTime || null !== this.holdTime || 0 === this.playbackSpeed ? this.holdTime = e : this.driver && (this.startTime = this.driver.now() - e / this.playbackSpeed), this.driver ?.start(!1)
        }
        get speed() {
            return this.playbackSpeed
        }
        set speed(e) {
            this.updateTime(eZ.now());
            let t = this.playbackSpeed !== e;
            this.playbackSpeed = e, t && (this.time = this.currentTime / 1e3)
        }
        play() {
            if (this.isStopped) return;
            let {
                driver: e = ib,
                startTime: t
            } = this.options;
            this.driver || (this.driver = e(e => this.tick(e))), this.options.onPlay ?.();
            let i = this.driver.now();
            "finished" === this.state ? (this.updateFinished(), this.startTime = i) : null !== this.holdTime ? this.startTime = i - this.holdTime : this.startTime || (this.startTime = t ?? i), "finished" === this.state && this.speed < 0 && (this.startTime += this.calculatedDuration), this.holdTime = null, this.state = "running", this.driver.start()
        }
        pause() {
            this.state = "paused", this.updateTime(eZ.now()), this.holdTime = this.currentTime
        }
        complete() {
            "running" !== this.state && this.play(), this.state = "finished", this.holdTime = null
        }
        finish() {
            this.notifyFinished(), this.teardown(), this.state = "finished", this.options.onComplete ?.()
        }
        cancel() {
            this.holdTime = null, this.startTime = 0, this.tick(0), this.teardown(), this.options.onCancel ?.()
        }
        teardown() {
            this.state = "idle", this.stopDriver(), this.startTime = this.holdTime = null, is.mainThread--
        }
        stopDriver() {
            this.driver && (this.driver.stop(), this.driver = void 0)
        }
        sample(e) {
            return this.startTime = 0, this.tick(e, !0)
        }
        attachTimeline(e) {
            return this.options.allowFlatten && (this.options.type = "keyframes", this.options.ease = "linear", this.initAnimation()), this.driver ?.stop(), e.observe(this)
        }
    }

    function i6(e) {
        let t;
        return () => (void 0 === t && (t = e()), t)
    }
    let i7 = i6(() => void 0 !== window.ScrollTimeline),
        i8 = {},
        i9 = (i = i6(() => {
            try {
                document.createElement("div").animate({
                    opacity: 0
                }, {
                    easing: "linear(0, 1)"
                })
            } catch (e) {
                return !1
            }
            return !0
        }), () => i8.linearEasing ?? i()),
        re = ([e, t, i, r]) => `cubic-bezier(${e}, ${t}, ${i}, ${r})`,
        rt = {
            linear: "linear",
            ease: "ease",
            easeIn: "ease-in",
            easeOut: "ease-out",
            easeInOut: "ease-in-out",
            circIn: re([0, .65, .55, 1]),
            circOut: re([.55, 0, 1, .45]),
            backIn: re([.31, .01, .66, -.59]),
            backOut: re([.33, 1.53, .69, .99])
        };

    function ri(e) {
        return "function" == typeof e && "applyToOptions" in e
    }
    class rr extends i4 {
        constructor(e) {
            if (super(), this.finishedTime = null, this.isStopped = !1, !e) return;
            const {
                element: t,
                name: i,
                keyframes: r,
                pseudoElement: n,
                allowFlatten: s = !1,
                finalKeyframe: o,
                onComplete: a
            } = e;
            this.isPseudoElement = !!n, this.allowFlatten = s, this.options = e, J("string" != typeof e.type, 'Mini animate() doesn\'t support "type" as a string.', "mini-spring");
            const l = function ({
                type: e,
                ...t
            }) {
                return ri(e) && i9() ? e.applyToOptions(t) : (t.duration ?? (t.duration = 300), t.ease ?? (t.ease = "easeOut"), t)
            }(e);
            this.animation = function (e, t, i, {
                delay: r = 0,
                duration: n = 300,
                repeat: s = 0,
                repeatType: o = "loop",
                ease: a = "easeOut",
                times: l
            } = {}, u) {
                let h = {
                    [t]: i
                };
                l && (h.offset = l);
                let c = function e(t, i) {
                    if (t) return "function" == typeof t ? i9() ? iw(t, i) : "ease-out" : iq(t) ? re(t) : Array.isArray(t) ? t.map(t => e(t, i) || rt.easeOut) : rt[t]
                }(a, n);
                Array.isArray(c) && (h.easing = c);
                let d = {
                    delay: r,
                    duration: n,
                    easing: Array.isArray(c) ? "linear" : c,
                    fill: "both",
                    iterations: s + 1,
                    direction: "reverse" === o ? "alternate" : "normal"
                };
                u && (d.pseudoElement = u);
                let m = e.animate(h, d);
                return m
            }(t, i, r, l, n), !1 === l.autoplay && this.animation.pause(), this.animation.onfinish = () => {
                if (this.finishedTime = this.time, !n) {
                    let e = i0(r, this.options, o, this.speed);
                    this.updateMotionValue ? this.updateMotionValue(e) : i.startsWith("--") ? t.style.setProperty(i, e) : t.style[i] = e, this.animation.cancel()
                }
                a ?.(), this.notifyFinished()
            }
        }
        play() {
            this.isStopped || (this.animation.play(), "finished" === this.state && this.updateFinished())
        }
        pause() {
            this.animation.pause()
        }
        complete() {
            this.animation.finish ?.()
        }
        cancel() {
            try {
                this.animation.cancel()
            } catch (e) {}
        }
        stop() {
            if (this.isStopped) return;
            this.isStopped = !0;
            let {
                state: e
            } = this;
            "idle" !== e && "finished" !== e && (this.updateMotionValue ? this.updateMotionValue() : this.commitStyles(), this.isPseudoElement || this.cancel())
        }
        commitStyles() {
            this.isPseudoElement || this.animation.commitStyles ?.()
        }
        get duration() {
            return Number(this.animation.effect ?.getComputedTiming ?.().duration || 0) / 1e3
        }
        get iterationDuration() {
            let {
                delay: e = 0
            } = this.options || {};
            return this.duration + e / 1e3
        }
        get time() {
            return (Number(this.animation.currentTime) || 0) / 1e3
        }
        set time(e) {
            this.finishedTime = null, this.animation.currentTime = ir(e)
        }
        get speed() {
            return this.animation.playbackRate
        }
        set speed(e) {
            e < 0 && (this.finishedTime = null), this.animation.playbackRate = e
        }
        get state() {
            return null !== this.finishedTime ? "finished" : this.animation.playState
        }
        get startTime() {
            return Number(this.animation.startTime)
        }
        set startTime(e) {
            this.animation.startTime = e
        }
        attachTimeline({
            timeline: e,
            observe: t
        }) {
            return (this.allowFlatten && this.animation.effect ?.updateTiming({
                easing: "linear"
            }), this.animation.onfinish = null, e && i7()) ? (this.animation.timeline = e, en) : t(this)
        }
    }
    let rn = {
        anticipate: iH,
        backInOut: iW,
        circInOut: iX
    };
    class rs extends rr {
        constructor(e) {
            ! function (e) {
                "string" == typeof e.ease && e.ease in rn && (e.ease = rn[e.ease])
            }(e), i2(e), super(e), e.startTime && (this.startTime = e.startTime), this.options = e
        }
        updateMotionValue(e) {
            let {
                motionValue: t,
                onUpdate: i,
                onComplete: r,
                element: n,
                ...s
            } = this.options;
            if (!t) return;
            if (void 0 !== e) return void t.set(e);
            let o = new i3({
                    ...s,
                    autoplay: !1
                }),
                a = ir(this.finishedTime ?? this.time);
            t.setWithVelocity(o.sample(a - 10).value, o.sample(a).value, 10), o.stop()
        }
    }
    let ro = (e, t) => "zIndex" !== t && !!("number" == typeof e || Array.isArray(e) || "string" == typeof e && (eF.test(e) || "0" === e) && !e.startsWith("url(")),
        ra = new Set(["opacity", "clipPath", "filter", "transform"]),
        rl = i6(() => Object.hasOwnProperty.call(Element.prototype, "animate"));
    class ru extends i4 {
        constructor({
            autoplay: e = !0,
            delay: t = 0,
            type: i = "keyframes",
            repeat: r = 0,
            repeatDelay: n = 0,
            repeatType: s = "loop",
            keyframes: o,
            name: a,
            motionValue: l,
            element: u,
            ...h
        }) {
            super(), this.stop = () => {
                this._animation && (this._animation.stop(), this.stopTimeline ?.()), this.keyframeResolver ?.cancel()
            }, this.createdAt = eZ.now();
            const c = {
                    autoplay: e,
                    delay: t,
                    type: i,
                    repeat: r,
                    repeatDelay: n,
                    repeatType: s,
                    name: a,
                    motionValue: l,
                    element: u,
                    ...h
                },
                d = u ?.KeyframeResolver || ex;
            this.keyframeResolver = new d(o, (e, t, i) => this.onKeyframesResolved(e, t, c, !i), a, l, u), this.keyframeResolver ?.scheduleResolve()
        }
        onKeyframesResolved(e, t, i, r) {
            this.keyframeResolver = void 0;
            let {
                name: n,
                type: s,
                velocity: o,
                delay: a,
                isHandoff: l,
                onUpdate: u
            } = i;
            this.resolvedAt = eZ.now(), ! function (e, t, i, r) {
                let n = e[0];
                if (null === n) return !1;
                if ("display" === t || "visibility" === t) return !0;
                let s = e[e.length - 1],
                    o = ro(n, t),
                    a = ro(s, t);
                return Z(o === a, `You are trying to animate ${t} from "${n}" to "${s}". "${o?s:n}" is not an animatable value.`, "value-not-animatable"), !!o && !!a && (function (e) {
                    let t = e[0];
                    if (1 === e.length) return !0;
                    for (let i = 0; i < e.length; i++)
                        if (e[i] !== t) return !0
                }(e) || ("spring" === i || ri(i)) && r)
            }(e, n, s, o) && ((es.instantAnimations || !a) && u ?.(i0(e, i, t)), e[0] = e[e.length - 1], ie(i), i.repeat = 0);
            let h = {
                    startTime: r ? this.resolvedAt && this.resolvedAt - this.createdAt > 40 ? this.resolvedAt : this.createdAt : void 0,
                    finalKeyframe: t,
                    ...i,
                    keyframes: e
                },
                c = !l && function (e) {
                    let {
                        motionValue: t,
                        name: i,
                        repeatDelay: r,
                        repeatType: n,
                        damping: s,
                        type: o
                    } = e;
                    if (!(t ?.owner ?.current instanceof HTMLElement)) return !1;
                    let {
                        onUpdate: a,
                        transformTemplate: l
                    } = t.owner.getProps();
                    return rl() && i && ra.has(i) && ("transform" !== i || !l) && !a && !r && "mirror" !== n && 0 !== s && "inertia" !== o
                }(h) ? new rs({
                    ...h,
                    element: h.motionValue.owner.current
                }) : new i3(h);
            c.finished.then(() => this.notifyFinished()).catch(en), this.pendingTimeline && (this.stopTimeline = c.attachTimeline(this.pendingTimeline), this.pendingTimeline = void 0), this._animation = c
        }
        get finished() {
            return this._animation ? this.animation.finished : this._finished
        }
        then(e, t) {
            return this.finished.finally(e).then(() => {})
        }
        get animation() {
            return this._animation || (this.keyframeResolver ?.resume(), ef = !0, ey(), eg(), ef = !1), this._animation
        }
        get duration() {
            return this.animation.duration
        }
        get iterationDuration() {
            return this.animation.iterationDuration
        }
        get time() {
            return this.animation.time
        }
        set time(e) {
            this.animation.time = e
        }
        get speed() {
            return this.animation.speed
        }
        get state() {
            return this.animation.state
        }
        set speed(e) {
            this.animation.speed = e
        }
        get startTime() {
            return this.animation.startTime
        }
        attachTimeline(e) {
            return this._animation ? this.stopTimeline = this.animation.attachTimeline(e) : this.pendingTimeline = e, () => this.stop()
        }
        play() {
            this.animation.play()
        }
        pause() {
            this.animation.pause()
        }
        complete() {
            this.animation.complete()
        }
        cancel() {
            this._animation && this.animation.cancel(), this.keyframeResolver ?.cancel()
        }
    }
    let rh = e => null !== e,
        rc = {
            type: "spring",
            stiffness: 500,
            damping: 25,
            restSpeed: 10
        },
        rd = {
            type: "keyframes",
            duration: .8
        },
        rm = {
            type: "keyframes",
            ease: [.25, .1, .35, 1],
            duration: .3
        },
        rp = (e, t, i, r = {}, n, s) => o => {
            let l = t7(r, e) || {},
                u = l.delay || r.delay || 0,
                {
                    elapsed: h = 0
                } = r;
            h -= ir(u);
            let c = {
                keyframes: Array.isArray(i) ? i : [null, i],
                ease: "easeOut",
                velocity: t.getVelocity(),
                ...l,
                delay: -h,
                onUpdate: e => {
                    t.set(e), l.onUpdate && l.onUpdate(e)
                },
                onComplete: () => {
                    o(), l.onComplete && l.onComplete()
                },
                name: e,
                motionValue: t,
                element: s ? void 0 : n
            };
            ! function ({
                when: e,
                delay: t,
                delayChildren: i,
                staggerChildren: r,
                staggerDirection: n,
                repeat: s,
                repeatType: o,
                repeatDelay: a,
                from: l,
                elapsed: u,
                ...h
            }) {
                return !!Object.keys(h).length
            }(l) && Object.assign(c, ((e, {
                keyframes: t
            }) => t.length > 2 ? rd : a.has(e) ? e.startsWith("scale") ? {
                type: "spring",
                stiffness: 550,
                damping: 0 === t[1] ? 2 * Math.sqrt(550) : 30,
                restSpeed: 10
            } : rc : rm)(e, c)), c.duration && (c.duration = ir(c.duration)), c.repeatDelay && (c.repeatDelay = ir(c.repeatDelay)), void 0 !== c.from && (c.keyframes[0] = c.from);
            let d = !1;
            if (!1 !== c.type && (0 !== c.duration || c.repeatDelay) || (ie(c), 0 === c.delay && (d = !0)), (es.instantAnimations || es.skipAnimations) && (d = !0, ie(c), c.delay = 0), c.allowFlatten = !l.type && !l.ease, d && !s && void 0 !== t.get()) {
                let e = function (e, {
                    repeat: t,
                    repeatType: i = "loop"
                }, r) {
                    let n = e.filter(rh),
                        s = t && "loop" !== i && t % 2 == 1 ? 0 : n.length - 1;
                    return n[s]
                }(c.keyframes, l);
                if (void 0 !== e) return void el.update(() => {
                    c.onUpdate(e), c.onComplete()
                })
            }
            return l.isSync ? new i3(c) : new ru(c)
        };

    function rf(e, t, {
        delay: i = 0,
        transitionOverride: r,
        type: n
    } = {}) {
        let {
            transition: s = e.getDefaultTransition(),
            transitionEnd: o,
            ...a
        } = t;
        r && (s = r);
        let l = [],
            u = n && e.animationState && e.animationState.getState()[n];
        for (let t in a) {
            let r = e.getValue(t, e.latestValues[t] ?? null),
                n = a[t];
            if (void 0 === n || u && function ({
                    protectedKeys: e,
                    needsAnimating: t
                }, i) {
                    let r = e.hasOwnProperty(i) && !0 !== t[i];
                    return t[i] = !1, r
                }(u, t)) continue;
            let o = {
                    delay: i,
                    ...t7(s || {}, t)
                },
                h = r.get();
            if (void 0 !== h && !r.isAnimating && !Array.isArray(n) && n === h && !o.velocity) continue;
            let c = !1;
            if (window.MotionHandoffAnimation) {
                let i = e.props[t2];
                if (i) {
                    let e = window.MotionHandoffAnimation(i, t, el);
                    null !== e && (o.startTime = e, c = !0)
                }
            }
            t9(e, t), r.start(rp(t, r, n, e.shouldReduceMotion && L.has(t) ? {
                type: !1
            } : o, e, c));
            let d = r.animation;
            d && l.push(d)
        }
        return o && Promise.all(l).then(() => {
            el.update(() => {
                o && function (e, t) {
                    let {
                        transitionEnd: i = {},
                        transition: r = {},
                        ...n
                    } = t6(e, t) || {};
                    for (let t in n = {
                            ...n,
                            ...i
                        }) {
                        var s;
                        let i = t8(s = n[t]) ? s[s.length - 1] || 0 : s;
                        e.hasValue(t) ? e.getValue(t).set(i) : e.addValue(t, e2(i))
                    }
                }(e, o)
            })
        }), l
    }

    function rg(e, t, i, r = 0, n = 1) {
        let s = Array.from(e).sort((e, t) => e.sortNodePosition(t)).indexOf(t),
            o = e.size,
            a = (o - 1) * r;
        return "function" == typeof i ? i(s, o) : 1 === n ? s * r : a - s * r
    }

    function ry(e, t, i = {}) {
        let r = t6(e, t, "exit" === i.type ? e.presenceContext ?.custom : void 0),
            {
                transition: n = e.getDefaultTransition() || {}
            } = r || {};
        i.transitionOverride && (n = i.transitionOverride);
        let s = r ? () => Promise.all(rf(e, r, i)) : () => Promise.resolve(),
            o = e.variantChildren && e.variantChildren.size ? (r = 0) => {
                let {
                    delayChildren: s = 0,
                    staggerChildren: o,
                    staggerDirection: a
                } = n;
                return function (e, t, i = 0, r = 0, n = 0, s = 1, o) {
                    let a = [];
                    for (let l of e.variantChildren) l.notify("AnimationStart", t), a.push(ry(l, t, {
                        ...o,
                        delay: i + ("function" == typeof r ? 0 : r) + rg(e.variantChildren, l, r, n, s)
                    }).then(() => l.notify("AnimationComplete", t)));
                    return Promise.all(a)
                }(e, t, r, s, o, a, i)
            } : () => Promise.resolve(),
            {
                when: a
            } = n;
        if (!a) return Promise.all([s(), o(i.delay)]); {
            let [e, t] = "beforeChildren" === a ? [s, o] : [o, s];
            return e().then(() => t())
        }
    }

    function rx(e, t) {
        if (!Array.isArray(t)) return !1;
        let i = t.length;
        if (i !== e.length) return !1;
        for (let r = 0; r < i; r++)
            if (t[r] !== e[r]) return !1;
        return !0
    }
    let rv = tl.length,
        rb = [...ta].reverse(),
        rw = ta.length;

    function rk(e = !1) {
        return {
            isActive: e,
            protectedKeys: {},
            needsAnimating: {},
            prevResolvedValues: {}
        }
    }

    function rT() {
        return {
            animate: rk(!0),
            whileInView: rk(),
            whileHover: rk(),
            whileTap: rk(),
            whileDrag: rk(),
            whileFocus: rk(),
            exit: rk()
        }
    }
    class rj {
        constructor(e) {
            this.isMounted = !1, this.node = e
        }
        update() {}
    }
    let rP = 0,
        rS = {
            x: !1,
            y: !1
        };

    function rA(e, t, i, r = {
        passive: !0
    }) {
        return e.addEventListener(t, i, r), () => e.removeEventListener(t, i)
    }
    let rC = e => "mouse" === e.pointerType ? "number" != typeof e.button || e.button <= 0 : !1 !== e.isPrimary;

    function rM(e) {
        return {
            point: {
                x: e.pageX,
                y: e.pageY
            }
        }
    }

    function rE(e, t, i, r) {
        return rA(e, t, e => rC(e) && i(e, rM(e)), r)
    }

    function rN(e) {
        return e.max - e.min
    }

    function rV(e, t, i, r = .5) {
        e.origin = r, e.originPoint = j(t.min, t.max, e.origin), e.scale = rN(i) / rN(t), e.translate = j(i.min, i.max, e.origin) - e.originPoint, (e.scale >= .9999 && e.scale <= 1.0001 || isNaN(e.scale)) && (e.scale = 1), (e.translate >= -.01 && e.translate <= .01 || isNaN(e.translate)) && (e.translate = 0)
    }

    function rD(e, t, i, r) {
        rV(e.x, t.x, i.x, r ? r.originX : void 0), rV(e.y, t.y, i.y, r ? r.originY : void 0)
    }

    function rR(e, t, i) {
        e.min = i.min + t.min, e.max = e.min + rN(t)
    }

    function rB(e, t, i) {
        e.min = t.min - i.min, e.max = e.min + rN(t)
    }

    function rL(e, t, i) {
        rB(e.x, t.x, i.x), rB(e.y, t.y, i.y)
    }

    function rF(e) {
        return [e("x"), e("y")]
    }
    let rO = ({
            current: e
        }) => e ? e.ownerDocument.defaultView : null,
        rz = (e, t) => Math.abs(e - t);
    class rI {
        constructor(e, t, {
            transformPagePoint: i,
            contextWindow: r = window,
            dragSnapToOrigin: n = !1,
            distanceThreshold: s = 3
        } = {}) {
            if (this.startEvent = null, this.lastMoveEvent = null, this.lastMoveEventInfo = null, this.handlers = {}, this.contextWindow = window, this.updatePoint = () => {
                    var e, t;
                    if (!(this.lastMoveEvent && this.lastMoveEventInfo)) return;
                    let i = rW(this.lastMoveEventInfo, this.history),
                        r = null !== this.startEvent,
                        n = (e = i.offset, t = {
                            x: 0,
                            y: 0
                        }, Math.sqrt(rz(e.x, t.x) ** 2 + rz(e.y, t.y) ** 2) >= this.distanceThreshold);
                    if (!r && !n) return;
                    let {
                        point: s
                    } = i, {
                        timestamp: o
                    } = eh;
                    this.history.push({
                        ...s,
                        timestamp: o
                    });
                    let {
                        onStart: a,
                        onMove: l
                    } = this.handlers;
                    r || (a && a(this.lastMoveEvent, i), this.startEvent = this.lastMoveEvent), l && l(this.lastMoveEvent, i)
                }, this.handlePointerMove = (e, t) => {
                    this.lastMoveEvent = e, this.lastMoveEventInfo = r$(t, this.transformPagePoint), el.update(this.updatePoint, !0)
                }, this.handlePointerUp = (e, t) => {
                    this.end();
                    let {
                        onEnd: i,
                        onSessionEnd: r,
                        resumeAnimation: n
                    } = this.handlers;
                    if (this.dragSnapToOrigin && n && n(), !(this.lastMoveEvent && this.lastMoveEventInfo)) return;
                    let s = rW("pointercancel" === e.type ? this.lastMoveEventInfo : r$(t, this.transformPagePoint), this.history);
                    this.startEvent && i && i(e, s), r && r(e, s)
                }, !rC(e)) return;
            this.dragSnapToOrigin = n, this.handlers = t, this.transformPagePoint = i, this.distanceThreshold = s, this.contextWindow = r || window;
            const o = r$(rM(e), this.transformPagePoint),
                {
                    point: a
                } = o,
                {
                    timestamp: l
                } = eh;
            this.history = [{
                ...a,
                timestamp: l
            }];
            const {
                onSessionStart: u
            } = t;
            u && u(e, rW(o, this.history)), this.removeListeners = ii(rE(this.contextWindow, "pointermove", this.handlePointerMove), rE(this.contextWindow, "pointerup", this.handlePointerUp), rE(this.contextWindow, "pointercancel", this.handlePointerUp))
        }
        updateHandlers(e) {
            this.handlers = e
        }
        end() {
            this.removeListeners && this.removeListeners(), eu(this.updatePoint)
        }
    }

    function r$(e, t) {
        return t ? {
            point: t(e.point)
        } : e
    }

    function rU(e, t) {
        return {
            x: e.x - t.x,
            y: e.y - t.y
        }
    }

    function rW({
        point: e
    }, t) {
        return {
            point: e,
            delta: rU(e, rH(t)),
            offset: rU(e, t[0]),
            velocity: function (e, t) {
                if (e.length < 2) return {
                    x: 0,
                    y: 0
                };
                let i = e.length - 1,
                    r = null,
                    n = rH(e);
                for (; i >= 0 && (r = e[i], !(n.timestamp - r.timestamp > ir(.1)));) i--;
                if (!r) return {
                    x: 0,
                    y: 0
                };
                let s = (n.timestamp - r.timestamp) / 1e3;
                if (0 === s) return {
                    x: 0,
                    y: 0
                };
                let o = {
                    x: (n.x - r.x) / s,
                    y: (n.y - r.y) / s
                };
                return o.x === 1 / 0 && (o.x = 0), o.y === 1 / 0 && (o.y = 0), o
            }(t, .1)
        }
    }

    function rH(e) {
        return e[e.length - 1]
    }

    function r_(e, t, i) {
        return {
            min: void 0 !== t ? e.min + t : void 0,
            max: void 0 !== i ? e.max + i - (e.max - e.min) : void 0
        }
    }

    function rY(e, t) {
        let i = t.min - e.min,
            r = t.max - e.max;
        return t.max - t.min < e.max - e.min && ([i, r] = [r, i]), {
            min: i,
            max: r
        }
    }

    function rX(e, t, i) {
        return {
            min: rq(e, t),
            max: rq(e, i)
        }
    }

    function rq(e, t) {
        return "number" == typeof e ? e : e[t] || 0
    }
    let rK = new WeakMap;
    class rG {
        constructor(e) {
            this.openDragLock = null, this.isDragging = !1, this.currentDirection = null, this.originPoint = {
                x: 0,
                y: 0
            }, this.constraints = !1, this.hasMutatedConstraints = !1, this.elastic = te(), this.latestPointerEvent = null, this.latestPanInfo = null, this.visualElement = e
        }
        start(e, {
            snapToCursor: t = !1,
            distanceThreshold: i
        } = {}) {
            let {
                presenceContext: r
            } = this.visualElement;
            if (r && !1 === r.isPresent) return;
            let n = e => {
                    let {
                        dragSnapToOrigin: i
                    } = this.getProps();
                    i ? this.pauseAnimation() : this.stopAnimation(), t && this.snapToCursor(rM(e).point)
                },
                s = (e, t) => {
                    let {
                        drag: i,
                        dragPropagation: r,
                        onDragStart: n
                    } = this.getProps();
                    if (i && !r && (this.openDragLock && this.openDragLock(), this.openDragLock = function (e) {
                            if ("x" === e || "y" === e)
                                if (rS[e]) return null;
                                else return rS[e] = !0, () => {
                                    rS[e] = !1
                                };
                            return rS.x || rS.y ? null : (rS.x = rS.y = !0, () => {
                                rS.x = rS.y = !1
                            })
                        }(i), !this.openDragLock)) return;
                    this.latestPointerEvent = e, this.latestPanInfo = t, this.isDragging = !0, this.currentDirection = null, this.resolveConstraints(), this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = !0, this.visualElement.projection.target = void 0), rF(e => {
                        let t = this.getAxisMotionValue(e).get() || 0;
                        if (W.test(t)) {
                            let {
                                projection: i
                            } = this.visualElement;
                            if (i && i.layout) {
                                let r = i.layout.layoutBox[e];
                                r && (t = rN(r) * (parseFloat(t) / 100))
                            }
                        }
                        this.originPoint[e] = t
                    }), n && el.postRender(() => n(e, t)), t9(this.visualElement, "transform");
                    let {
                        animationState: s
                    } = this.visualElement;
                    s && s.setActive("whileDrag", !0)
                },
                o = (e, t) => {
                    this.latestPointerEvent = e, this.latestPanInfo = t;
                    let {
                        dragPropagation: i,
                        dragDirectionLock: r,
                        onDirectionLock: n,
                        onDrag: s
                    } = this.getProps();
                    if (!i && !this.openDragLock) return;
                    let {
                        offset: o
                    } = t;
                    if (r && null === this.currentDirection) {
                        this.currentDirection = function (e, t = 10) {
                            let i = null;
                            return Math.abs(e.y) > t ? i = "y" : Math.abs(e.x) > t && (i = "x"), i
                        }(o), null !== this.currentDirection && n && n(this.currentDirection);
                        return
                    }
                    this.updateAxis("x", t.point, o), this.updateAxis("y", t.point, o), this.visualElement.render(), s && s(e, t)
                },
                a = (e, t) => {
                    this.latestPointerEvent = e, this.latestPanInfo = t, this.stop(e, t), this.latestPointerEvent = null, this.latestPanInfo = null
                },
                l = () => rF(e => "paused" === this.getAnimationState(e) && this.getAxisMotionValue(e).animation ?.play()),
                {
                    dragSnapToOrigin: u
                } = this.getProps();
            this.panSession = new rI(e, {
                onSessionStart: n,
                onStart: s,
                onMove: o,
                onSessionEnd: a,
                resumeAnimation: l
            }, {
                transformPagePoint: this.visualElement.getTransformPagePoint(),
                dragSnapToOrigin: u,
                distanceThreshold: i,
                contextWindow: rO(this.visualElement)
            })
        }
        stop(e, t) {
            let i = e || this.latestPointerEvent,
                r = t || this.latestPanInfo,
                n = this.isDragging;
            if (this.cancel(), !n || !r || !i) return;
            let {
                velocity: s
            } = r;
            this.startAnimation(s);
            let {
                onDragEnd: o
            } = this.getProps();
            o && el.postRender(() => o(i, r))
        }
        cancel() {
            this.isDragging = !1;
            let {
                projection: e,
                animationState: t
            } = this.visualElement;
            e && (e.isAnimationBlocked = !1), this.panSession && this.panSession.end(), this.panSession = void 0;
            let {
                dragPropagation: i
            } = this.getProps();
            !i && this.openDragLock && (this.openDragLock(), this.openDragLock = null), t && t.setActive("whileDrag", !1)
        }
        updateAxis(e, t, i) {
            let {
                drag: r
            } = this.getProps();
            if (!i || !rZ(e, r, this.currentDirection)) return;
            let n = this.getAxisMotionValue(e),
                s = this.originPoint[e] + i[e];
            this.constraints && this.constraints[e] && (s = function (e, {
                min: t,
                max: i
            }, r) {
                return void 0 !== t && e < t ? e = r ? j(t, e, r.min) : Math.max(e, t) : void 0 !== i && e > i && (e = r ? j(i, e, r.max) : Math.min(e, i)), e
            }(s, this.constraints[e], this.elastic[e])), n.set(s)
        }
        resolveConstraints() {
            let {
                dragConstraints: e,
                dragElastic: t
            } = this.getProps(), i = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(!1) : this.visualElement.projection ?.layout, r = this.constraints;
            e && t1(e) ? this.constraints || (this.constraints = this.resolveRefConstraints()) : e && i ? this.constraints = function (e, {
                top: t,
                left: i,
                bottom: r,
                right: n
            }) {
                return {
                    x: r_(e.x, i, n),
                    y: r_(e.y, t, r)
                }
            }(i.layoutBox, e) : this.constraints = !1, this.elastic = function (e = .35) {
                return !1 === e ? e = 0 : !0 === e && (e = .35), {
                    x: rX(e, "left", "right"),
                    y: rX(e, "top", "bottom")
                }
            }(t), r !== this.constraints && i && this.constraints && !this.hasMutatedConstraints && rF(e => {
                var t, r;
                let n;
                !1 !== this.constraints && this.getAxisMotionValue(e) && (this.constraints[e] = (t = i.layoutBox[e], r = this.constraints[e], n = {}, void 0 !== r.min && (n.min = r.min - t.min), void 0 !== r.max && (n.max = r.max - t.min), n))
            })
        }
        resolveRefConstraints() {
            var e;
            let {
                dragConstraints: t,
                onMeasureDragConstraints: i
            } = this.getProps();
            if (!t || !t1(t)) return !1;
            let r = t.current;
            J(null !== r, "If `dragConstraints` is set as a React ref, that ref must be passed to another component's `ref` prop.", "drag-constraints-ref");
            let {
                projection: n
            } = this.visualElement;
            if (!n || !n.layout) return !1;
            let s = function (e, t, i) {
                    let r = B(e, i),
                        {
                            scroll: n
                        } = t;
                    return n && (V(r.x, n.offset.x), V(r.y, n.offset.y)), r
                }(r, n.root, this.visualElement.getTransformPagePoint()),
                o = (e = n.layout.layoutBox, {
                    x: rY(e.x, s.x),
                    y: rY(e.y, s.y)
                });
            if (i) {
                let e = i(function ({
                    x: e,
                    y: t
                }) {
                    return {
                        top: t.min,
                        right: e.max,
                        bottom: t.max,
                        left: e.min
                    }
                }(o));
                this.hasMutatedConstraints = !!e, e && (o = T(e))
            }
            return o
        }
        startAnimation(e) {
            let {
                drag: t,
                dragMomentum: i,
                dragElastic: r,
                dragTransition: n,
                dragSnapToOrigin: s,
                onDragTransitionEnd: o
            } = this.getProps(), a = this.constraints || {};
            return Promise.all(rF(o => {
                if (!rZ(o, t, this.currentDirection)) return;
                let l = a && a[o] || {};
                s && (l = {
                    min: 0,
                    max: 0
                });
                let u = {
                    type: "inertia",
                    velocity: i ? e[o] : 0,
                    bounceStiffness: r ? 200 : 1e6,
                    bounceDamping: r ? 40 : 1e7,
                    timeConstant: 750,
                    restDelta: 1,
                    restSpeed: 10,
                    ...n,
                    ...l
                };
                return this.startAxisValueAnimation(o, u)
            })).then(o)
        }
        startAxisValueAnimation(e, t) {
            let i = this.getAxisMotionValue(e);
            return t9(this.visualElement, e), i.start(rp(e, i, 0, t, this.visualElement, !1))
        }
        stopAnimation() {
            rF(e => this.getAxisMotionValue(e).stop())
        }
        pauseAnimation() {
            rF(e => this.getAxisMotionValue(e).animation ?.pause())
        }
        getAnimationState(e) {
            return this.getAxisMotionValue(e).animation ?.state
        }
        getAxisMotionValue(e) {
            let t = `_drag${e.toUpperCase()}`,
                i = this.visualElement.getProps();
            return i[t] || this.visualElement.getValue(e, (i.initial ? i.initial[e] : void 0) || 0)
        }
        snapToCursor(e) {
            rF(t => {
                let {
                    drag: i
                } = this.getProps();
                if (!rZ(t, i, this.currentDirection)) return;
                let {
                    projection: r
                } = this.visualElement, n = this.getAxisMotionValue(t);
                if (r && r.layout) {
                    let {
                        min: i,
                        max: s
                    } = r.layout.layoutBox[t];
                    n.set(e[t] - j(i, s, .5))
                }
            })
        }
        scalePositionWithinConstraints() {
            if (!this.visualElement.current) return;
            let {
                drag: e,
                dragConstraints: t
            } = this.getProps(), {
                projection: i
            } = this.visualElement;
            if (!t1(t) || !i || !this.constraints) return;
            this.stopAnimation();
            let r = {
                x: 0,
                y: 0
            };
            rF(e => {
                let t = this.getAxisMotionValue(e);
                if (t && !1 !== this.constraints) {
                    var i, n;
                    let s, o, a, l = t.get();
                    r[e] = (i = {
                        min: l,
                        max: l
                    }, n = this.constraints[e], s = .5, o = rN(i), (a = rN(n)) > o ? s = iZ(n.min, n.max - o, i.min) : o > a && (s = iZ(i.min, i.max - a, n.min)), F(0, 1, s))
                }
            });
            let {
                transformTemplate: n
            } = this.visualElement.getProps();
            this.visualElement.current.style.transform = n ? n({}, "") : "none", i.root && i.root.updateScroll(), i.updateLayout(), this.resolveConstraints(), rF(t => {
                if (!rZ(t, e, null)) return;
                let i = this.getAxisMotionValue(t),
                    {
                        min: n,
                        max: s
                    } = this.constraints[t];
                i.set(j(n, s, r[t]))
            })
        }
        addListeners() {
            if (!this.visualElement.current) return;
            rK.set(this.visualElement, this);
            let e = rE(this.visualElement.current, "pointerdown", e => {
                    let {
                        drag: t,
                        dragListener: i = !0
                    } = this.getProps();
                    t && i && this.start(e)
                }),
                t = () => {
                    let {
                        dragConstraints: e
                    } = this.getProps();
                    t1(e) && e.current && (this.constraints = this.resolveRefConstraints())
                },
                {
                    projection: i
                } = this.visualElement,
                r = i.addEventListener("measure", t);
            i && !i.layout && (i.root && i.root.updateScroll(), i.updateLayout()), el.read(t);
            let n = rA(window, "resize", () => this.scalePositionWithinConstraints()),
                s = i.addEventListener("didUpdate", ({
                    delta: e,
                    hasLayoutChanged: t
                }) => {
                    this.isDragging && t && (rF(t => {
                        let i = this.getAxisMotionValue(t);
                        i && (this.originPoint[t] += e[t].translate, i.set(i.get() + e[t].translate))
                    }), this.visualElement.render())
                });
            return () => {
                n(), e(), r(), s && s()
            }
        }
        getProps() {
            let e = this.visualElement.getProps(),
                {
                    drag: t = !1,
                    dragDirectionLock: i = !1,
                    dragPropagation: r = !1,
                    dragConstraints: n = !1,
                    dragElastic: s = .35,
                    dragMomentum: o = !0
                } = e;
            return {
                ...e,
                drag: t,
                dragDirectionLock: i,
                dragPropagation: r,
                dragConstraints: n,
                dragElastic: s,
                dragMomentum: o
            }
        }
    }

    function rZ(e, t, i) {
        return (!0 === t || t === e) && (null === i || i === e)
    }
    let rJ = e => (t, i) => {
        e && el.postRender(() => e(t, i))
    };
    var rQ = s;
    let r0 = {
            hasAnimatedSinceResize: !0,
            hasEverUpdated: !1
        },
        r1 = !1;
    class r2 extends rQ.Component {
        componentDidMount() {
            let {
                visualElement: e,
                layoutGroup: t,
                switchLayoutGroup: i,
                layoutId: r
            } = this.props, {
                projection: n
            } = e;
            n && (t.group && t.group.add(n), i && i.register && r && i.register(n), r1 && n.root.didUpdate(), n.addEventListener("animationComplete", () => {
                this.safeToRemove()
            }), n.setOptions({
                ...n.options,
                onExitComplete: () => this.safeToRemove()
            })), r0.hasEverUpdated = !0
        }
        getSnapshotBeforeUpdate(e) {
            let {
                layoutDependency: t,
                visualElement: i,
                drag: r,
                isPresent: n
            } = this.props, {
                projection: s
            } = i;
            return s && (s.isPresent = n, r1 = !0, r || e.layoutDependency !== t || void 0 === t || e.isPresent !== n ? s.willUpdate() : this.safeToRemove(), e.isPresent !== n && (n ? s.promote() : s.relegate() || el.postRender(() => {
                let e = s.getStack();
                e && e.members.length || this.safeToRemove()
            }))), null
        }
        componentDidUpdate() {
            let {
                projection: e
            } = this.props.visualElement;
            e && (e.root.didUpdate(), e5.postRender(() => {
                !e.currentAnimation && e.isLead() && this.safeToRemove()
            }))
        }
        componentWillUnmount() {
            let {
                visualElement: e,
                layoutGroup: t,
                switchLayoutGroup: i
            } = this.props, {
                projection: r
            } = e;
            r1 = !0, r && (r.scheduleCheckAfterUnmount(), t && t.group && t.group.remove(r), i && i.deregister && i.deregister(r))
        }
        safeToRemove() {
            let {
                safeToRemove: e
            } = this.props;
            e && e()
        }
        render() {
            return null
        }
    }

    function r4(e) {
        let [t, i] = function (e = !0) {
            let t = (0, s.useContext)(tK);
            if (null === t) return [!0, null];
            let {
                isPresent: i,
                onExitComplete: r,
                register: n
            } = t, o = (0, s.useId)();
            (0, s.useEffect)(() => {
                if (e) return n(o)
            }, [e]);
            let a = (0, s.useCallback)(() => e && r && r(o), [o, r, e]);
            return !i && r ? [!1, a] : [!0]
        }(), r = (0, rQ.useContext)(tO);
        return (0, tF.jsx)(r2, {
            ...e,
            layoutGroup: r,
            switchLayoutGroup: (0, rQ.useContext)(t4),
            isPresent: t,
            safeToRemove: i
        })
    }

    function r5(e) {
        return "object" == typeof e && null !== e
    }

    function r3(e) {
        return r5(e) && "ownerSVGElement" in e
    }
    let r6 = (e, t) => e.depth - t.depth;
    class r7 {
        constructor() {
            this.children = [], this.isDirty = !1
        }
        add(e) {
            eJ(this.children, e), this.isDirty = !0
        }
        remove(e) {
            eQ(this.children, e), this.isDirty = !0
        }
        forEach(e) {
            this.isDirty && this.children.sort(r6), this.isDirty = !1, this.children.forEach(e)
        }
    }
    let r8 = ["TopLeft", "TopRight", "BottomLeft", "BottomRight"],
        r9 = r8.length,
        ne = e => "string" == typeof e ? parseFloat(e) : e,
        nt = e => "number" == typeof e || H.test(e);

    function ni(e, t) {
        return void 0 !== e[t] ? e[t] : e.borderRadius
    }
    let nr = ns(0, .5, iY),
        nn = ns(.5, .95, en);

    function ns(e, t, i) {
        return r => r < e ? 0 : r > t ? 1 : i(iZ(e, t, r))
    }

    function no(e, t) {
        e.min = t.min, e.max = t.max
    }

    function na(e, t) {
        no(e.x, t.x), no(e.y, t.y)
    }

    function nl(e, t) {
        e.translate = t.translate, e.scale = t.scale, e.originPoint = t.originPoint, e.origin = t.origin
    }

    function nu(e, t, i, r, n) {
        return e -= t, e = r + 1 / i * (e - r), void 0 !== n && (e = r + 1 / n * (e - r)), e
    }

    function nh(e, t, [i, r, n], s, o) {
        ! function (e, t = 0, i = 1, r = .5, n, s = e, o = e) {
            if (W.test(t) && (t = parseFloat(t), t = j(o.min, o.max, t / 100) - o.min), "number" != typeof t) return;
            let a = j(s.min, s.max, r);
            e === s && (a -= t), e.min = nu(e.min, t, i, a, n), e.max = nu(e.max, t, i, a, n)
        }(e, t[i], t[r], t[n], t.scale, s, o)
    }
    let nc = ["x", "scaleX", "originX"],
        nd = ["y", "scaleY", "originY"];

    function nm(e, t, i, r) {
        nh(e.x, t, nc, i ? i.x : void 0, r ? r.x : void 0), nh(e.y, t, nd, i ? i.y : void 0, r ? r.y : void 0)
    }

    function np(e) {
        return 0 === e.translate && 1 === e.scale
    }

    function nf(e) {
        return np(e.x) && np(e.y)
    }

    function ng(e, t) {
        return e.min === t.min && e.max === t.max
    }

    function ny(e, t) {
        return Math.round(e.min) === Math.round(t.min) && Math.round(e.max) === Math.round(t.max)
    }

    function nx(e, t) {
        return ny(e.x, t.x) && ny(e.y, t.y)
    }

    function nv(e) {
        return rN(e.x) / rN(e.y)
    }

    function nb(e, t) {
        return e.translate === t.translate && e.scale === t.scale && e.originPoint === t.originPoint
    }
    class nw {
        constructor() {
            this.members = []
        }
        add(e) {
            eJ(this.members, e), e.scheduleRender()
        }
        remove(e) {
            if (eQ(this.members, e), e === this.prevLead && (this.prevLead = void 0), e === this.lead) {
                let e = this.members[this.members.length - 1];
                e && this.promote(e)
            }
        }
        relegate(e) {
            let t, i = this.members.findIndex(t => e === t);
            if (0 === i) return !1;
            for (let e = i; e >= 0; e--) {
                let i = this.members[e];
                if (!1 !== i.isPresent) {
                    t = i;
                    break
                }
            }
            return !!t && (this.promote(t), !0)
        }
        promote(e, t) {
            let i = this.lead;
            if (e !== i && (this.prevLead = i, this.lead = e, e.show(), i)) {
                i.instance && i.scheduleRender(), e.scheduleRender(), e.resumeFrom = i, t && (e.resumeFrom.preserveOpacity = !0), i.snapshot && (e.snapshot = i.snapshot, e.snapshot.latestValues = i.animationValues || i.latestValues), e.root && e.root.isUpdating && (e.isLayoutDirty = !0);
                let {
                    crossfade: r
                } = e.options;
                !1 === r && i.hide()
            }
        }
        exitAnimationComplete() {
            this.members.forEach(e => {
                let {
                    options: t,
                    resumingFrom: i
                } = e;
                t.onExitComplete && t.onExitComplete(), i && i.options.onExitComplete && i.options.onExitComplete()
            })
        }
        scheduleRender() {
            this.members.forEach(e => {
                e.instance && e.scheduleRender(!1)
            })
        }
        removeLeadSnapshot() {
            this.lead && this.lead.snapshot && (this.lead.snapshot = void 0)
        }
    }
    let nk = ["", "X", "Y", "Z"],
        nT = 0;

    function nj(e, t, i, r) {
        let {
            latestValues: n
        } = t;
        n[e] && (i[e] = n[e], t.setStaticValue(e, 0), r && (r[e] = 0))
    }

    function nP({
        attachResizeListener: e,
        defaultParent: t,
        measureScroll: i,
        checkIsScrollRoot: r,
        resetTransform: n
    }) {
        return class {
            constructor(e = {}, i = t ?.()) {
                this.id = nT++, this.animationId = 0, this.animationCommitId = 0, this.children = new Set, this.options = {}, this.isTreeAnimating = !1, this.isAnimationBlocked = !1, this.isLayoutDirty = !1, this.isProjectionDirty = !1, this.isSharedProjectionDirty = !1, this.isTransformDirty = !1, this.updateManuallyBlocked = !1, this.updateBlockedByResize = !1, this.isUpdating = !1, this.isSVG = !1, this.needsReset = !1, this.shouldResetTransform = !1, this.hasCheckedOptimisedAppear = !1, this.treeScale = {
                    x: 1,
                    y: 1
                }, this.eventHandlers = new Map, this.hasTreeAnimated = !1, this.layoutVersion = 0, this.updateScheduled = !1, this.scheduleUpdate = () => this.update(), this.projectionUpdateScheduled = !1, this.checkUpdateFailed = () => {
                    this.isUpdating && (this.isUpdating = !1, this.clearAllSnapshots())
                }, this.updateProjection = () => {
                    this.projectionUpdateScheduled = !1, this.nodes.forEach(nC), this.nodes.forEach(nB), this.nodes.forEach(nL), this.nodes.forEach(nM)
                }, this.resolvedRelativeTargetAt = 0, this.linkedParentVersion = 0, this.hasProjected = !1, this.isVisible = !0, this.animationProgress = 0, this.sharedNodes = new Map, this.latestValues = e, this.root = i ? i.root || i : this, this.path = i ? [...i.path, i] : [], this.parent = i, this.depth = i ? i.depth + 1 : 0;
                for (let e = 0; e < this.path.length; e++) this.path[e].shouldResetTransform = !0;
                this.root === this && (this.nodes = new r7)
            }
            addEventListener(e, t) {
                return this.eventHandlers.has(e) || this.eventHandlers.set(e, new e0), this.eventHandlers.get(e).add(t)
            }
            notifyListeners(e, ...t) {
                let i = this.eventHandlers.get(e);
                i && i.notify(...t)
            }
            hasListeners(e) {
                return this.eventHandlers.has(e)
            }
            mount(t) {
                if (this.instance) return;
                this.isSVG = r3(t) && !(r3(t) && "svg" === t.tagName), this.instance = t;
                let {
                    layoutId: i,
                    layout: r,
                    visualElement: n
                } = this.options;
                if (n && !n.current && n.mount(t), this.root.nodes.add(this), this.parent && this.parent.children.add(this), this.root.hasTreeAnimated && (r || i) && (this.isLayoutDirty = !0), e) {
                    let i, r = 0,
                        n = () => this.root.updateBlockedByResize = !1;
                    el.read(() => {
                        r = window.innerWidth
                    }), e(t, () => {
                        let e = window.innerWidth;
                        if (e !== r) {
                            let t, s;
                            r = e, this.root.updateBlockedByResize = !0, i && i(), t = eZ.now(), s = ({
                                timestamp: e
                            }) => {
                                let i = e - t;
                                i >= 250 && (eu(s), n(i - 250))
                            }, el.setup(s, !0), i = () => eu(s), r0.hasAnimatedSinceResize && (r0.hasAnimatedSinceResize = !1, this.nodes.forEach(nR))
                        }
                    })
                }
                i && this.root.registerSharedNode(i, this), !1 !== this.options.animate && n && (i || r) && this.addEventListener("didUpdate", ({
                    delta: e,
                    hasLayoutChanged: t,
                    hasRelativeLayoutChanged: i,
                    layout: r
                }) => {
                    if (this.isTreeAnimationBlocked()) {
                        this.target = void 0, this.relativeTarget = void 0;
                        return
                    }
                    let s = this.options.transition || n.getDefaultTransition() || nU,
                        {
                            onLayoutAnimationStart: o,
                            onLayoutAnimationComplete: a
                        } = n.getProps(),
                        l = !this.targetLayout || !nx(this.targetLayout, r),
                        u = !t && i;
                    if (this.options.layoutRoot || this.resumeFrom || u || t && (l || !this.currentAnimation)) {
                        this.resumeFrom && (this.resumingFrom = this.resumeFrom, this.resumingFrom.resumingFrom = void 0);
                        let t = {
                            ...t7(s, "layout"),
                            onPlay: o,
                            onComplete: a
                        };
                        (n.shouldReduceMotion || this.options.layoutRoot) && (t.delay = 0, t.type = !1), this.startAnimation(t), this.setAnimationOrigin(e, u)
                    } else t || nR(this), this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
                    this.targetLayout = r
                })
            }
            unmount() {
                this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this);
                let e = this.getStack();
                e && e.remove(this), this.parent && this.parent.children.delete(this), this.instance = void 0, this.eventHandlers.clear(), eu(this.updateProjection)
            }
            blockUpdate() {
                this.updateManuallyBlocked = !0
            }
            unblockUpdate() {
                this.updateManuallyBlocked = !1
            }
            isUpdateBlocked() {
                return this.updateManuallyBlocked || this.updateBlockedByResize
            }
            isTreeAnimationBlocked() {
                return this.isAnimationBlocked || this.parent && this.parent.isTreeAnimationBlocked() || !1
            }
            startUpdate() {
                !this.isUpdateBlocked() && (this.isUpdating = !0, this.nodes && this.nodes.forEach(nF), this.animationId++)
            }
            getTransformTemplate() {
                let {
                    visualElement: e
                } = this.options;
                return e && e.getProps().transformTemplate
            }
            willUpdate(e = !0) {
                if (this.root.hasTreeAnimated = !0, this.root.isUpdateBlocked()) {
                    this.options.onExitComplete && this.options.onExitComplete();
                    return
                }
                if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && function e(t) {
                        if (t.hasCheckedOptimisedAppear = !0, t.root === t) return;
                        let {
                            visualElement: i
                        } = t.options;
                        if (!i) return;
                        let r = i.props[t2];
                        if (window.MotionHasOptimisedAnimation(r, "transform")) {
                            let {
                                layout: e,
                                layoutId: i
                            } = t.options;
                            window.MotionCancelOptimisedAnimation(r, "transform", el, !(e || i))
                        }
                        let {
                            parent: n
                        } = t;
                        n && !n.hasCheckedOptimisedAppear && e(n)
                    }(this), this.root.isUpdating || this.root.startUpdate(), this.isLayoutDirty) return;
                this.isLayoutDirty = !0;
                for (let e = 0; e < this.path.length; e++) {
                    let t = this.path[e];
                    t.shouldResetTransform = !0, t.updateScroll("snapshot"), t.options.layoutRoot && t.willUpdate(!1)
                }
                let {
                    layoutId: t,
                    layout: i
                } = this.options;
                if (void 0 === t && !i) return;
                let r = this.getTransformTemplate();
                this.prevTransformTemplateValue = r ? r(this.latestValues, "") : void 0, this.updateSnapshot(), e && this.notifyListeners("willUpdate")
            }
            update() {
                if (this.updateScheduled = !1, this.isUpdateBlocked()) {
                    this.unblockUpdate(), this.clearAllSnapshots(), this.nodes.forEach(nN);
                    return
                }
                if (this.animationId <= this.animationCommitId) return void this.nodes.forEach(nV);
                this.animationCommitId = this.animationId, this.isUpdating ? (this.isUpdating = !1, this.nodes.forEach(nD), this.nodes.forEach(nS), this.nodes.forEach(nA)) : this.nodes.forEach(nV), this.clearAllSnapshots();
                let e = eZ.now();
                eh.delta = F(0, 1e3 / 60, e - eh.timestamp), eh.timestamp = e, eh.isProcessing = !0, ec.update.process(eh), ec.preRender.process(eh), ec.render.process(eh), eh.isProcessing = !1
            }
            didUpdate() {
                this.updateScheduled || (this.updateScheduled = !0, e5.read(this.scheduleUpdate))
            }
            clearAllSnapshots() {
                this.nodes.forEach(nE), this.sharedNodes.forEach(nO)
            }
            scheduleUpdateProjection() {
                this.projectionUpdateScheduled || (this.projectionUpdateScheduled = !0, el.preRender(this.updateProjection, !1, !0))
            }
            scheduleCheckAfterUnmount() {
                el.postRender(() => {
                    this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed()
                })
            }
            updateSnapshot() {
                !this.snapshot && this.instance && (this.snapshot = this.measure(), !this.snapshot || rN(this.snapshot.measuredBox.x) || rN(this.snapshot.measuredBox.y) || (this.snapshot = void 0))
            }
            updateLayout() {
                if (!this.instance || (this.updateScroll(), !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty)) return;
                if (this.resumeFrom && !this.resumeFrom.instance)
                    for (let e = 0; e < this.path.length; e++) this.path[e].updateScroll();
                let e = this.layout;
                this.layout = this.measure(!1), this.layoutVersion++, this.layoutCorrected = te(), this.isLayoutDirty = !1, this.projectionDelta = void 0, this.notifyListeners("measure", this.layout.layoutBox);
                let {
                    visualElement: t
                } = this.options;
                t && t.notify("LayoutMeasure", this.layout.layoutBox, e ? e.layoutBox : void 0)
            }
            updateScroll(e = "measure") {
                let t = !!(this.options.layoutScroll && this.instance);
                if (this.scroll && this.scroll.animationId === this.root.animationId && this.scroll.phase === e && (t = !1), t && this.instance) {
                    let t = r(this.instance);
                    this.scroll = {
                        animationId: this.root.animationId,
                        phase: e,
                        isRoot: t,
                        offset: i(this.instance),
                        wasRoot: this.scroll ? this.scroll.isRoot : t
                    }
                }
            }
            resetTransform() {
                if (!n) return;
                let e = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout,
                    t = this.projectionDelta && !nf(this.projectionDelta),
                    i = this.getTransformTemplate(),
                    r = i ? i(this.latestValues, "") : void 0,
                    s = r !== this.prevTransformTemplateValue;
                e && this.instance && (t || A(this.latestValues) || s) && (n(this.instance, r), this.shouldResetTransform = !1, this.scheduleRender())
            }
            measure(e = !0) {
                var t;
                let i = this.measurePageBox(),
                    r = this.removeElementScroll(i);
                return e && (r = this.removeTransform(r)), n_((t = r).x), n_(t.y), {
                    animationId: this.root.animationId,
                    measuredBox: i,
                    layoutBox: r,
                    latestValues: {},
                    source: this.id
                }
            }
            measurePageBox() {
                let {
                    visualElement: e
                } = this.options;
                if (!e) return te();
                let t = e.measureViewportBox();
                if (!(this.scroll ?.wasRoot || this.path.some(nX))) {
                    let {
                        scroll: e
                    } = this.root;
                    e && (V(t.x, e.offset.x), V(t.y, e.offset.y))
                }
                return t
            }
            removeElementScroll(e) {
                let t = te();
                if (na(t, e), this.scroll ?.wasRoot) return t;
                for (let i = 0; i < this.path.length; i++) {
                    let r = this.path[i],
                        {
                            scroll: n,
                            options: s
                        } = r;
                    r !== this.root && n && s.layoutScroll && (n.wasRoot && na(t, e), V(t.x, n.offset.x), V(t.y, n.offset.y))
                }
                return t
            }
            applyTransform(e, t = !1) {
                let i = te();
                na(i, e);
                for (let e = 0; e < this.path.length; e++) {
                    let r = this.path[e];
                    !t && r.options.layoutScroll && r.scroll && r !== r.root && R(i, {
                        x: -r.scroll.offset.x,
                        y: -r.scroll.offset.y
                    }), A(r.latestValues) && R(i, r.latestValues)
                }
                return A(this.latestValues) && R(i, this.latestValues), i
            }
            removeTransform(e) {
                let t = te();
                na(t, e);
                for (let e = 0; e < this.path.length; e++) {
                    let i = this.path[e];
                    if (!i.instance || !A(i.latestValues)) continue;
                    S(i.latestValues) && i.updateSnapshot();
                    let r = te();
                    na(r, i.measurePageBox()), nm(t, i.latestValues, i.snapshot ? i.snapshot.layoutBox : void 0, r)
                }
                return A(this.latestValues) && nm(t, this.latestValues), t
            }
            setTargetDelta(e) {
                this.targetDelta = e, this.root.scheduleUpdateProjection(), this.isProjectionDirty = !0
            }
            setOptions(e) {
                this.options = {
                    ...this.options,
                    ...e,
                    crossfade: void 0 === e.crossfade || e.crossfade
                }
            }
            clearMeasurements() {
                this.scroll = void 0, this.layout = void 0, this.snapshot = void 0, this.prevTransformTemplateValue = void 0, this.targetDelta = void 0, this.target = void 0, this.isLayoutDirty = !1
            }
            forceRelativeParentToResolveTarget() {
                this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== eh.timestamp && this.relativeParent.resolveTargetDelta(!0)
            }
            resolveTargetDelta(e = !1) {
                let t = this.getLead();
                this.isProjectionDirty || (this.isProjectionDirty = t.isProjectionDirty), this.isTransformDirty || (this.isTransformDirty = t.isTransformDirty), this.isSharedProjectionDirty || (this.isSharedProjectionDirty = t.isSharedProjectionDirty);
                let i = !!this.resumingFrom || this !== t;
                if (!(e || i && this.isSharedProjectionDirty || this.isProjectionDirty || this.parent ?.isProjectionDirty || this.attemptToResolveRelativeTarget || this.root.updateBlockedByResize)) return;
                let {
                    layout: r,
                    layoutId: n
                } = this.options;
                if (!this.layout || !(r || n)) return;
                this.resolvedRelativeTargetAt = eh.timestamp;
                let s = this.getClosestProjectingParent();
                if (s && this.linkedParentVersion !== s.layoutVersion && !s.options.layoutRoot && this.removeRelativeTarget(), this.targetDelta || this.relativeTarget || (s && s.layout ? this.createRelativeTarget(s, this.layout.layoutBox, s.layout.layoutBox) : this.removeRelativeTarget()), this.relativeTarget || this.targetDelta) {
                    if (this.target || (this.target = te(), this.targetWithTransforms = te()), this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target) {
                        var o, a, l;
                        this.forceRelativeParentToResolveTarget(), o = this.target, a = this.relativeTarget, l = this.relativeParent.target, rR(o.x, a.x, l.x), rR(o.y, a.y, l.y)
                    } else this.targetDelta ? (this.resumingFrom ? this.target = this.applyTransform(this.layout.layoutBox) : na(this.target, this.layout.layoutBox), N(this.target, this.targetDelta)) : na(this.target, this.layout.layoutBox);
                    this.attemptToResolveRelativeTarget && (this.attemptToResolveRelativeTarget = !1, s && !!s.resumingFrom == !!this.resumingFrom && !s.options.layoutScroll && s.target && 1 !== this.animationProgress ? this.createRelativeTarget(s, this.target, s.target) : this.relativeParent = this.relativeTarget = void 0)
                }
            }
            getClosestProjectingParent() {
                if (!(!this.parent || S(this.parent.latestValues) || C(this.parent.latestValues)))
                    if (this.parent.isProjecting()) return this.parent;
                    else return this.parent.getClosestProjectingParent()
            }
            isProjecting() {
                return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout)
            }
            createRelativeTarget(e, t, i) {
                this.relativeParent = e, this.linkedParentVersion = e.layoutVersion, this.forceRelativeParentToResolveTarget(), this.relativeTarget = te(), this.relativeTargetOrigin = te(), rL(this.relativeTargetOrigin, t, i), na(this.relativeTarget, this.relativeTargetOrigin)
            }
            removeRelativeTarget() {
                this.relativeParent = this.relativeTarget = void 0
            }
            calcProjection() {
                let e = this.getLead(),
                    t = !!this.resumingFrom || this !== e,
                    i = !0;
                if ((this.isProjectionDirty || this.parent ?.isProjectionDirty) && (i = !1), t && (this.isSharedProjectionDirty || this.isTransformDirty) && (i = !1), this.resolvedRelativeTargetAt === eh.timestamp && (i = !1), i) return;
                let {
                    layout: r,
                    layoutId: n
                } = this.options;
                if (this.isTreeAnimating = !!(this.parent && this.parent.isTreeAnimating || this.currentAnimation || this.pendingAnimation), this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0), !this.layout || !(r || n)) return;
                na(this.layoutCorrected, this.layout.layoutBox);
                let s = this.treeScale.x,
                    o = this.treeScale.y;
                ! function (e, t, i, r = !1) {
                    let n, s, o = i.length;
                    if (o) {
                        t.x = t.y = 1;
                        for (let a = 0; a < o; a++) {
                            s = (n = i[a]).projectionDelta;
                            let {
                                visualElement: o
                            } = n.options;
                            (!o || !o.props.style || "contents" !== o.props.style.display) && (r && n.options.layoutScroll && n.scroll && n !== n.root && R(e, {
                                x: -n.scroll.offset.x,
                                y: -n.scroll.offset.y
                            }), s && (t.x *= s.x.scale, t.y *= s.y.scale, N(e, s)), r && A(n.latestValues) && R(e, n.latestValues))
                        }
                        t.x < 1.0000000000001 && t.x > .999999999999 && (t.x = 1), t.y < 1.0000000000001 && t.y > .999999999999 && (t.y = 1)
                    }
                }(this.layoutCorrected, this.treeScale, this.path, t), e.layout && !e.target && (1 !== this.treeScale.x || 1 !== this.treeScale.y) && (e.target = e.layout.layoutBox, e.targetWithTransforms = te());
                let {
                    target: a
                } = e;
                if (!a) {
                    this.prevProjectionDelta && (this.createProjectionDeltas(), this.scheduleRender());
                    return
                }
                this.projectionDelta && this.prevProjectionDelta ? (nl(this.prevProjectionDelta.x, this.projectionDelta.x), nl(this.prevProjectionDelta.y, this.projectionDelta.y)) : this.createProjectionDeltas(), rD(this.projectionDelta, this.layoutCorrected, a, this.latestValues), this.treeScale.x === s && this.treeScale.y === o && nb(this.projectionDelta.x, this.prevProjectionDelta.x) && nb(this.projectionDelta.y, this.prevProjectionDelta.y) || (this.hasProjected = !0, this.scheduleRender(), this.notifyListeners("projectionUpdate", a))
            }
            hide() {
                this.isVisible = !1
            }
            show() {
                this.isVisible = !0
            }
            scheduleRender(e = !0) {
                if (this.options.visualElement ?.scheduleRender(), e) {
                    let e = this.getStack();
                    e && e.scheduleRender()
                }
                this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0)
            }
            createProjectionDeltas() {
                this.prevProjectionDelta = e8(), this.projectionDelta = e8(), this.projectionDeltaWithTransform = e8()
            }
            setAnimationOrigin(e, t = !1) {
                let i, r = this.snapshot,
                    n = r ? r.latestValues : {},
                    s = {
                        ...this.latestValues
                    },
                    o = e8();
                this.relativeParent && this.relativeParent.options.layoutRoot || (this.relativeTarget = this.relativeTargetOrigin = void 0), this.attemptToResolveRelativeTarget = !t;
                let a = te(),
                    l = (r ? r.source : void 0) !== (this.layout ? this.layout.source : void 0),
                    u = this.getStack(),
                    h = !u || u.members.length <= 1,
                    c = !!(l && !h && !0 === this.options.crossfade && !this.path.some(n$));
                this.animationProgress = 0, this.mixTargetDelta = t => {
                    let r = t / 1e3;
                    if (nz(o.x, e.x, r), nz(o.y, e.y, r), this.setTargetDelta(o), this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout) {
                        var u, d, m, p, f, g;
                        rL(a, this.layout.layoutBox, this.relativeParent.layout.layoutBox), m = this.relativeTarget, p = this.relativeTargetOrigin, f = a, g = r, nI(m.x, p.x, f.x, g), nI(m.y, p.y, f.y, g), i && (u = this.relativeTarget, d = i, ng(u.x, d.x) && ng(u.y, d.y)) && (this.isProjectionDirty = !1), i || (i = te()), na(i, this.relativeTarget)
                    }
                    l && (this.animationValues = s, function (e, t, i, r, n, s) {
                        n ? (e.opacity = j(0, i.opacity ?? 1, nr(r)), e.opacityExit = j(t.opacity ?? 1, 0, nn(r))) : s && (e.opacity = j(t.opacity ?? 1, i.opacity ?? 1, r));
                        for (let n = 0; n < r9; n++) {
                            let s = `border${r8[n]}Radius`,
                                o = ni(t, s),
                                a = ni(i, s);
                            (void 0 !== o || void 0 !== a) && (o || (o = 0), a || (a = 0), 0 === o || 0 === a || nt(o) === nt(a) ? (e[s] = Math.max(j(ne(o), ne(a), r), 0), (W.test(a) || W.test(o)) && (e[s] += "%")) : e[s] = a)
                        }(t.rotate || i.rotate) && (e.rotate = j(t.rotate || 0, i.rotate || 0, r))
                    }(s, n, this.latestValues, r, c, h)), this.root.scheduleUpdateProjection(), this.scheduleRender(), this.animationProgress = r
                }, this.mixTargetDelta(1e3 * !!this.options.layoutRoot)
            }
            startAnimation(e) {
                this.notifyListeners("animationStart"), this.currentAnimation ?.stop(), this.resumingFrom ?.currentAnimation ?.stop(), this.pendingAnimation && (eu(this.pendingAnimation), this.pendingAnimation = void 0), this.pendingAnimation = el.update(() => {
                    var t, i, r;
                    let n;
                    r0.hasAnimatedSinceResize = !0, is.layout++, this.motionValue || (this.motionValue = e2(0)), this.currentAnimation = (t = this.motionValue, i = [0, 1e3], r = {
                        ...e,
                        velocity: 0,
                        isSync: !0,
                        onUpdate: t => {
                            this.mixTargetDelta(t), e.onUpdate && e.onUpdate(t)
                        },
                        onStop: () => {
                            is.layout--
                        },
                        onComplete: () => {
                            is.layout--, e.onComplete && e.onComplete(), this.completeAnimation()
                        }
                    }, (n = eK(t) ? t : e2(t)).start(rp("", n, i, r)), n.animation), this.resumingFrom && (this.resumingFrom.currentAnimation = this.currentAnimation), this.pendingAnimation = void 0
                })
            }
            completeAnimation() {
                this.resumingFrom && (this.resumingFrom.currentAnimation = void 0, this.resumingFrom.preserveOpacity = void 0);
                let e = this.getStack();
                e && e.exitAnimationComplete(), this.resumingFrom = this.currentAnimation = this.animationValues = void 0, this.notifyListeners("animationComplete")
            }
            finishAnimation() {
                this.currentAnimation && (this.mixTargetDelta && this.mixTargetDelta(1e3), this.currentAnimation.stop()), this.completeAnimation()
            }
            applyTransformsToTarget() {
                let e = this.getLead(),
                    {
                        targetWithTransforms: t,
                        target: i,
                        layout: r,
                        latestValues: n
                    } = e;
                if (t && i && r) {
                    if (this !== e && this.layout && r && nY(this.options.animationType, this.layout.layoutBox, r.layoutBox)) {
                        i = this.target || te();
                        let t = rN(this.layout.layoutBox.x);
                        i.x.min = e.target.x.min, i.x.max = i.x.min + t;
                        let r = rN(this.layout.layoutBox.y);
                        i.y.min = e.target.y.min, i.y.max = i.y.min + r
                    }
                    na(t, i), R(t, n), rD(this.projectionDeltaWithTransform, this.layoutCorrected, t, n)
                }
            }
            registerSharedNode(e, t) {
                this.sharedNodes.has(e) || this.sharedNodes.set(e, new nw), this.sharedNodes.get(e).add(t);
                let i = t.options.initialPromotionConfig;
                t.promote({
                    transition: i ? i.transition : void 0,
                    preserveFollowOpacity: i && i.shouldPreserveFollowOpacity ? i.shouldPreserveFollowOpacity(t) : void 0
                })
            }
            isLead() {
                let e = this.getStack();
                return !e || e.lead === this
            }
            getLead() {
                let {
                    layoutId: e
                } = this.options;
                return e && this.getStack() ?.lead || this
            }
            getPrevLead() {
                let {
                    layoutId: e
                } = this.options;
                return e ? this.getStack() ?.prevLead : void 0
            }
            getStack() {
                let {
                    layoutId: e
                } = this.options;
                if (e) return this.root.sharedNodes.get(e)
            }
            promote({
                needsReset: e,
                transition: t,
                preserveFollowOpacity: i
            } = {}) {
                let r = this.getStack();
                r && r.promote(this, i), e && (this.projectionDelta = void 0, this.needsReset = !0), t && this.setOptions({
                    transition: t
                })
            }
            relegate() {
                let e = this.getStack();
                return !!e && e.relegate(this)
            }
            resetSkewAndRotation() {
                let {
                    visualElement: e
                } = this.options;
                if (!e) return;
                let t = !1,
                    {
                        latestValues: i
                    } = e;
                if ((i.z || i.rotate || i.rotateX || i.rotateY || i.rotateZ || i.skewX || i.skewY) && (t = !0), !t) return;
                let r = {};
                i.z && nj("z", e, r, this.animationValues);
                for (let t = 0; t < nk.length; t++) nj(`rotate${nk[t]}`, e, r, this.animationValues), nj(`skew${nk[t]}`, e, r, this.animationValues);
                for (let t in e.render(), r) e.setStaticValue(t, r[t]), this.animationValues && (this.animationValues[t] = r[t]);
                e.scheduleRender()
            }
            applyProjectionStyles(e, t) {
                if (!this.instance || this.isSVG) return;
                if (!this.isVisible) {
                    e.visibility = "hidden";
                    return
                }
                let i = this.getTransformTemplate();
                if (this.needsReset) {
                    this.needsReset = !1, e.visibility = "", e.opacity = "", e.pointerEvents = tG(t ?.pointerEvents) || "", e.transform = i ? i(this.latestValues, "") : "none";
                    return
                }
                let r = this.getLead();
                if (!this.projectionDelta || !this.layout || !r.target) {
                    this.options.layoutId && (e.opacity = void 0 !== this.latestValues.opacity ? this.latestValues.opacity : 1, e.pointerEvents = tG(t ?.pointerEvents) || ""), this.hasProjected && !A(this.latestValues) && (e.transform = i ? i({}, "") : "none", this.hasProjected = !1);
                    return
                }
                e.visibility = "";
                let n = r.animationValues || r.latestValues;
                this.applyTransformsToTarget();
                let s = function (e, t, i) {
                    let r = "",
                        n = e.x.translate / t.x,
                        s = e.y.translate / t.y,
                        o = i ?.z || 0;
                    if ((n || s || o) && (r = `translate3d(${n}px, ${s}px, ${o}px) `), (1 !== t.x || 1 !== t.y) && (r += `scale(${1/t.x}, ${1/t.y}) `), i) {
                        let {
                            transformPerspective: e,
                            rotate: t,
                            rotateX: n,
                            rotateY: s,
                            skewX: o,
                            skewY: a
                        } = i;
                        e && (r = `perspective(${e}px) ${r}`), t && (r += `rotate(${t}deg) `), n && (r += `rotateX(${n}deg) `), s && (r += `rotateY(${s}deg) `), o && (r += `skewX(${o}deg) `), a && (r += `skewY(${a}deg) `)
                    }
                    let a = e.x.scale * t.x,
                        l = e.y.scale * t.y;
                    return (1 !== a || 1 !== l) && (r += `scale(${a}, ${l})`), r || "none"
                }(this.projectionDeltaWithTransform, this.treeScale, n);
                i && (s = i(n, s)), e.transform = s;
                let {
                    x: o,
                    y: a
                } = this.projectionDelta;
                for (let t in e.transformOrigin = `${100*o.origin}% ${100*a.origin}% 0`, r.animationValues ? e.opacity = r === this ? n.opacity ?? this.latestValues.opacity ?? 1 : this.preserveOpacity ? this.latestValues.opacity : n.opacityExit : e.opacity = r === this ? void 0 !== n.opacity ? n.opacity : "" : void 0 !== n.opacityExit ? n.opacityExit : 0, tT) {
                    if (void 0 === n[t]) continue;
                    let {
                        correct: i,
                        applyTo: o,
                        isCSSVariable: a
                    } = tT[t], l = "none" === s ? n[t] : i(n[t], r);
                    if (o) {
                        let t = o.length;
                        for (let i = 0; i < t; i++) e[o[i]] = l
                    } else a ? this.options.visualElement.renderState.vars[t] = l : e[t] = l
                }
                this.options.layoutId && (e.pointerEvents = r === this ? tG(t ?.pointerEvents) || "" : "none")
            }
            clearSnapshot() {
                this.resumeFrom = this.snapshot = void 0
            }
            resetTree() {
                this.root.nodes.forEach(e => e.currentAnimation ?.stop()), this.root.nodes.forEach(nN), this.root.sharedNodes.clear()
            }
        }
    }

    function nS(e) {
        e.updateLayout()
    }

    function nA(e) {
        let t = e.resumeFrom ?.snapshot || e.snapshot;
        if (e.isLead() && e.layout && t && e.hasListeners("didUpdate")) {
            let {
                layoutBox: i,
                measuredBox: r
            } = e.layout, {
                animationType: n
            } = e.options, s = t.source !== e.layout.source;
            "size" === n ? rF(e => {
                let r = s ? t.measuredBox[e] : t.layoutBox[e],
                    n = rN(r);
                r.min = i[e].min, r.max = r.min + n
            }) : nY(n, t.layoutBox, i) && rF(r => {
                let n = s ? t.measuredBox[r] : t.layoutBox[r],
                    o = rN(i[r]);
                n.max = n.min + o, e.relativeTarget && !e.currentAnimation && (e.isProjectionDirty = !0, e.relativeTarget[r].max = e.relativeTarget[r].min + o)
            });
            let o = e8();
            rD(o, i, t.layoutBox);
            let a = e8();
            s ? rD(a, e.applyTransform(r, !0), t.measuredBox) : rD(a, i, t.layoutBox);
            let l = !nf(o),
                u = !1;
            if (!e.resumeFrom) {
                let r = e.getClosestProjectingParent();
                if (r && !r.resumeFrom) {
                    let {
                        snapshot: n,
                        layout: s
                    } = r;
                    if (n && s) {
                        let o = te();
                        rL(o, t.layoutBox, n.layoutBox);
                        let a = te();
                        rL(a, i, s.layoutBox), nx(o, a) || (u = !0), r.options.layoutRoot && (e.relativeTarget = a, e.relativeTargetOrigin = o, e.relativeParent = r)
                    }
                }
            }
            e.notifyListeners("didUpdate", {
                layout: i,
                snapshot: t,
                delta: a,
                layoutDelta: o,
                hasLayoutChanged: l,
                hasRelativeLayoutChanged: u
            })
        } else if (e.isLead()) {
            let {
                onExitComplete: t
            } = e.options;
            t && t()
        }
        e.options.transition = void 0
    }

    function nC(e) {
        e.parent && (e.isProjecting() || (e.isProjectionDirty = e.parent.isProjectionDirty), e.isSharedProjectionDirty || (e.isSharedProjectionDirty = !!(e.isProjectionDirty || e.parent.isProjectionDirty || e.parent.isSharedProjectionDirty)), e.isTransformDirty || (e.isTransformDirty = e.parent.isTransformDirty))
    }

    function nM(e) {
        e.isProjectionDirty = e.isSharedProjectionDirty = e.isTransformDirty = !1
    }

    function nE(e) {
        e.clearSnapshot()
    }

    function nN(e) {
        e.clearMeasurements()
    }

    function nV(e) {
        e.isLayoutDirty = !1
    }

    function nD(e) {
        let {
            visualElement: t
        } = e.options;
        t && t.getProps().onBeforeLayoutMeasure && t.notify("BeforeLayoutMeasure"), e.resetTransform()
    }

    function nR(e) {
        e.finishAnimation(), e.targetDelta = e.relativeTarget = e.target = void 0, e.isProjectionDirty = !0
    }

    function nB(e) {
        e.resolveTargetDelta()
    }

    function nL(e) {
        e.calcProjection()
    }

    function nF(e) {
        e.resetSkewAndRotation()
    }

    function nO(e) {
        e.removeLeadSnapshot()
    }

    function nz(e, t, i) {
        e.translate = j(t.translate, 0, i), e.scale = j(t.scale, 1, i), e.origin = t.origin, e.originPoint = t.originPoint
    }

    function nI(e, t, i, r) {
        e.min = j(t.min, i.min, r), e.max = j(t.max, i.max, r)
    }

    function n$(e) {
        return e.animationValues && void 0 !== e.animationValues.opacityExit
    }
    let nU = {
            duration: .45,
            ease: [.4, 0, .1, 1]
        },
        nW = e => "undefined" != typeof navigator && navigator.userAgent && navigator.userAgent.toLowerCase().includes(e),
        nH = nW("applewebkit/") && !nW("chrome/") ? Math.round : en;

    function n_(e) {
        e.min = nH(e.min), e.max = nH(e.max)
    }

    function nY(e, t, i) {
        return "position" === e || "preserve-aspect" === e && !(.2 >= Math.abs(nv(t) - nv(i)))
    }

    function nX(e) {
        return e !== e.root && e.scroll ?.wasRoot
    }
    let nq = nP({
            attachResizeListener: (e, t) => rA(e, "resize", t),
            measureScroll: () => ({
                x: document.documentElement.scrollLeft || document.body.scrollLeft,
                y: document.documentElement.scrollTop || document.body.scrollTop
            }),
            checkIsScrollRoot: () => !0
        }),
        nK = {
            current: void 0
        },
        nG = nP({
            measureScroll: e => ({
                x: e.scrollLeft,
                y: e.scrollTop
            }),
            defaultParent: () => {
                if (!nK.current) {
                    let e = new nq({});
                    e.mount(window), e.setOptions({
                        layoutScroll: !0
                    }), nK.current = e
                }
                return nK.current
            },
            resetTransform: (e, t) => {
                e.style.transform = void 0 !== t ? t : "none"
            },
            checkIsScrollRoot: e => "fixed" === window.getComputedStyle(e).position
        });

    function nZ(e, t) {
        let i = function (e, t, i) {
                if (e instanceof EventTarget) return [e];
                if ("string" == typeof e) {
                    let t = document,
                        i = (void 0) ?? t.querySelectorAll(e);
                    return i ? Array.from(i) : []
                }
                return Array.from(e)
            }(e),
            r = new AbortController;
        return [i, {
            passive: !0,
            ...t,
            signal: r.signal
        }, () => r.abort()]
    }

    function nJ(e) {
        return !("touch" === e.pointerType || rS.x || rS.y)
    }

    function nQ(e, t, i) {
        let {
            props: r
        } = e;
        e.animationState && r.whileHover && e.animationState.setActive("whileHover", "Start" === i);
        let n = r["onHover" + i];
        n && el.postRender(() => n(t, rM(t)))
    }
    let n0 = (e, t) => !!t && (e === t || n0(e, t.parentElement)),
        n1 = new Set(["BUTTON", "INPUT", "SELECT", "TEXTAREA", "A"]),
        n2 = new WeakSet;

    function n4(e) {
        return t => {
            "Enter" === t.key && e(t)
        }
    }

    function n5(e, t) {
        e.dispatchEvent(new PointerEvent("pointer" + t, {
            isPrimary: !0,
            bubbles: !0
        }))
    }

    function n3(e) {
        return rC(e) && !(rS.x || rS.y)
    }

    function n6(e, t, i) {
        let {
            props: r
        } = e;
        if (e.current instanceof HTMLButtonElement && e.current.disabled) return;
        e.animationState && r.whileTap && e.animationState.setActive("whileTap", "Start" === i);
        let n = r["onTap" + ("End" === i ? "" : i)];
        n && el.postRender(() => n(t, rM(t)))
    }
    let n7 = new WeakMap,
        n8 = new WeakMap,
        n9 = e => {
            let t = n7.get(e.target);
            t && t(e)
        },
        se = e => {
            e.forEach(n9)
        },
        st = {
            some: 0,
            all: 1
        },
        si = function (e, t) {
            if ("undefined" == typeof Proxy) return t3;
            let i = new Map,
                r = (i, r) => t3(i, r, e, t);
            return new Proxy((e, t) => r(e, t), {
                get: (n, s) => "create" === s ? r : (i.has(s) || i.set(s, t3(s, void 0, e, t)), i.get(s))
            })
        }({
            animation: {
                Feature: class extends rj {
                    constructor(e) {
                        super(e), e.animationState || (e.animationState = function (e) {
                            let t = t => Promise.all(t.map(({
                                    animation: t,
                                    options: i
                                }) => (function (e, t, i = {}) {
                                    let r;
                                    if (e.notify("AnimationStart", t), Array.isArray(t)) r = Promise.all(t.map(t => ry(e, t, i)));
                                    else if ("string" == typeof t) r = ry(e, t, i);
                                    else {
                                        let n = "function" == typeof t ? t6(e, t, i.custom) : t;
                                        r = Promise.all(rf(e, n, i))
                                    }
                                    return r.then(() => {
                                        e.notify("AnimationComplete", t)
                                    })
                                })(e, t, i))),
                                i = rT(),
                                r = !0,
                                n = t => (i, r) => {
                                    let n = t6(e, r, "exit" === t ? e.presenceContext ?.custom : void 0);
                                    if (n) {
                                        let {
                                            transition: e,
                                            transitionEnd: t,
                                            ...r
                                        } = n;
                                        i = {
                                            ...i,
                                            ...r,
                                            ...t
                                        }
                                    }
                                    return i
                                };

                            function s(s) {
                                let {
                                    props: o
                                } = e, a = function e(t) {
                                    if (!t) return;
                                    if (!t.isControllingVariants) {
                                        let i = t.parent && e(t.parent) || {};
                                        return void 0 !== t.props.initial && (i.initial = t.props.initial), i
                                    }
                                    let i = {};
                                    for (let e = 0; e < rv; e++) {
                                        let r = tl[e],
                                            n = t.props[r];
                                        (to(n) || !1 === n) && (i[r] = n)
                                    }
                                    return i
                                }(e.parent) || {}, l = [], u = new Set, h = {}, c = 1 / 0;
                                for (let t = 0; t < rw; t++) {
                                    var d, m;
                                    let p = rb[t],
                                        f = i[p],
                                        g = void 0 !== o[p] ? o[p] : a[p],
                                        y = to(g),
                                        x = p === s ? f.isActive : null;
                                    !1 === x && (c = t);
                                    let v = g === a[p] && g !== o[p] && y;
                                    if (v && r && e.manuallyAnimateOnMount && (v = !1), f.protectedKeys = {
                                            ...h
                                        }, !f.isActive && null === x || !g && !f.prevProp || ts(g) || "boolean" == typeof g) continue;
                                    let b = (d = f.prevProp, "string" == typeof (m = g) ? m !== d : !!Array.isArray(m) && !rx(m, d)),
                                        w = b || p === s && f.isActive && !v && y || t > c && y,
                                        k = !1,
                                        T = Array.isArray(g) ? g : [g],
                                        j = T.reduce(n(p), {});
                                    !1 === x && (j = {});
                                    let {
                                        prevResolvedValues: P = {}
                                    } = f, S = {
                                        ...P,
                                        ...j
                                    }, A = t => {
                                        w = !0, u.has(t) && (k = !0, u.delete(t)), f.needsAnimating[t] = !0;
                                        let i = e.getValue(t);
                                        i && (i.liveStyle = !1)
                                    };
                                    for (let e in S) {
                                        let t = j[e],
                                            i = P[e];
                                        if (!h.hasOwnProperty(e))(t8(t) && t8(i) ? rx(t, i) : t === i) ? void 0 !== t && u.has(e) ? A(e) : f.protectedKeys[e] = !0 : null != t ? A(e) : u.add(e)
                                    }
                                    f.prevProp = g, f.prevResolvedValues = j, f.isActive && (h = {
                                        ...h,
                                        ...j
                                    }), r && e.blockInitialAnimation && (w = !1);
                                    let C = v && b,
                                        M = !C || k;
                                    w && M && l.push(...T.map(t => {
                                        let i = {
                                            type: p
                                        };
                                        if ("string" == typeof t && r && !C && e.manuallyAnimateOnMount && e.parent) {
                                            let {
                                                parent: r
                                            } = e, n = t6(r, t);
                                            if (r.enteringChildren && n) {
                                                let {
                                                    delayChildren: t
                                                } = n.transition || {};
                                                i.delay = rg(r.enteringChildren, e, t)
                                            }
                                        }
                                        return {
                                            animation: t,
                                            options: i
                                        }
                                    }))
                                }
                                if (u.size) {
                                    let t = {};
                                    if ("boolean" != typeof o.initial) {
                                        let i = t6(e, Array.isArray(o.initial) ? o.initial[0] : o.initial);
                                        i && i.transition && (t.transition = i.transition)
                                    }
                                    u.forEach(i => {
                                        let r = e.getBaseTarget(i),
                                            n = e.getValue(i);
                                        n && (n.liveStyle = !0), t[i] = r ?? null
                                    }), l.push({
                                        animation: t
                                    })
                                }
                                let p = !!l.length;
                                return r && (!1 === o.initial || o.initial === o.animate) && !e.manuallyAnimateOnMount && (p = !1), r = !1, p ? t(l) : Promise.resolve()
                            }
                            return {
                                animateChanges: s,
                                setActive: function (t, r) {
                                    if (i[t].isActive === r) return Promise.resolve();
                                    e.variantChildren ?.forEach(e => e.animationState ?.setActive(t, r)), i[t].isActive = r;
                                    let n = s(t);
                                    for (let e in i) i[e].protectedKeys = {};
                                    return n
                                },
                                setAnimateFunction: function (i) {
                                    t = i(e)
                                },
                                getState: () => i,
                                reset: () => {
                                    i = rT()
                                }
                            }
                        }(e))
                    }
                    updateAnimationControlsSubscription() {
                        let {
                            animate: e
                        } = this.node.getProps();
                        ts(e) && (this.unmountControls = e.subscribe(this.node))
                    }
                    mount() {
                        this.updateAnimationControlsSubscription()
                    }
                    update() {
                        let {
                            animate: e
                        } = this.node.getProps(), {
                            animate: t
                        } = this.node.prevProps || {};
                        e !== t && this.updateAnimationControlsSubscription()
                    }
                    unmount() {
                        this.node.animationState.reset(), this.unmountControls ?.()
                    }
                }
            },
            exit: {
                Feature: class extends rj {
                    constructor() {
                        super(...arguments), this.id = rP++
                    }
                    update() {
                        if (!this.node.presenceContext) return;
                        let {
                            isPresent: e,
                            onExitComplete: t
                        } = this.node.presenceContext, {
                            isPresent: i
                        } = this.node.prevPresenceContext || {};
                        if (!this.node.animationState || e === i) return;
                        let r = this.node.animationState.setActive("exit", !e);
                        t && !e && r.then(() => {
                            t(this.id)
                        })
                    }
                    mount() {
                        let {
                            register: e,
                            onExitComplete: t
                        } = this.node.presenceContext || {};
                        t && t(this.id), e && (this.unmount = e(this.id))
                    }
                    unmount() {}
                }
            },
            inView: {
                Feature: class extends rj {
                    constructor() {
                        super(...arguments), this.hasEnteredView = !1, this.isInView = !1
                    }
                    startObserver() {
                        var e;
                        let t;
                        this.unmount();
                        let {
                            viewport: i = {}
                        } = this.node.getProps(), {
                            root: r,
                            margin: n,
                            amount: s = "some",
                            once: o
                        } = i, a = {
                            root: r ? r.current : void 0,
                            rootMargin: n,
                            threshold: "number" == typeof s ? s : st[s]
                        }, l = e => {
                            let {
                                isIntersecting: t
                            } = e;
                            if (this.isInView === t || (this.isInView = t, o && !t && this.hasEnteredView)) return;
                            t && (this.hasEnteredView = !0), this.node.animationState && this.node.animationState.setActive("whileInView", t);
                            let {
                                onViewportEnter: i,
                                onViewportLeave: r
                            } = this.node.getProps(), n = t ? i : r;
                            n && n(e)
                        };
                        return e = this.node.current, t = function ({
                            root: e,
                            ...t
                        }) {
                            let i = e || document;
                            n8.has(i) || n8.set(i, {});
                            let r = n8.get(i),
                                n = JSON.stringify(t);
                            return r[n] || (r[n] = new IntersectionObserver(se, {
                                root: e,
                                ...t
                            })), r[n]
                        }(a), n7.set(e, l), t.observe(e), () => {
                            n7.delete(e), t.unobserve(e)
                        }
                    }
                    mount() {
                        this.startObserver()
                    }
                    update() {
                        if ("undefined" == typeof IntersectionObserver) return;
                        let {
                            props: e,
                            prevProps: t
                        } = this.node;
                        ["amount", "margin", "root"].some(function ({
                            viewport: e = {}
                        }, {
                            viewport: t = {}
                        } = {}) {
                            return i => e[i] !== t[i]
                        }(e, t)) && this.startObserver()
                    }
                    unmount() {}
                }
            },
            tap: {
                Feature: class extends rj {
                    mount() {
                        let {
                            current: e
                        } = this.node;
                        e && (this.unmount = function (e, t, i = {}) {
                            let [r, n, s] = nZ(e, i), o = e => {
                                let r = e.currentTarget;
                                if (!n3(e)) return;
                                n2.add(r);
                                let s = t(r, e),
                                    o = (e, t) => {
                                        window.removeEventListener("pointerup", a), window.removeEventListener("pointercancel", l), n2.has(r) && n2.delete(r), n3(e) && "function" == typeof s && s(e, {
                                            success: t
                                        })
                                    },
                                    a = e => {
                                        o(e, r === window || r === document || i.useGlobalTarget || n0(r, e.target))
                                    },
                                    l = e => {
                                        o(e, !1)
                                    };
                                window.addEventListener("pointerup", a, n), window.addEventListener("pointercancel", l, n)
                            };
                            return r.forEach(e => {
                                (i.useGlobalTarget ? window : e).addEventListener("pointerdown", o, n), r5(e) && "offsetHeight" in e && (e.addEventListener("focus", e => ((e, t) => {
                                    let i = e.currentTarget;
                                    if (!i) return;
                                    let r = n4(() => {
                                        if (n2.has(i)) return;
                                        n5(i, "down");
                                        let e = n4(() => {
                                            n5(i, "up")
                                        });
                                        i.addEventListener("keyup", e, t), i.addEventListener("blur", () => n5(i, "cancel"), t)
                                    });
                                    i.addEventListener("keydown", r, t), i.addEventListener("blur", () => i.removeEventListener("keydown", r), t)
                                })(e, n)), n1.has(e.tagName) || -1 !== e.tabIndex || e.hasAttribute("tabindex") || (e.tabIndex = 0))
                            }), s
                        }(e, (e, t) => (n6(this.node, t, "Start"), (e, {
                            success: t
                        }) => n6(this.node, e, t ? "End" : "Cancel")), {
                            useGlobalTarget: this.node.props.globalTapTarget
                        }))
                    }
                    unmount() {}
                }
            },
            focus: {
                Feature: class extends rj {
                    constructor() {
                        super(...arguments), this.isActive = !1
                    }
                    onFocus() {
                        let e = !1;
                        try {
                            e = this.node.current.matches(":focus-visible")
                        } catch (t) {
                            e = !0
                        }
                        e && this.node.animationState && (this.node.animationState.setActive("whileFocus", !0), this.isActive = !0)
                    }
                    onBlur() {
                        this.isActive && this.node.animationState && (this.node.animationState.setActive("whileFocus", !1), this.isActive = !1)
                    }
                    mount() {
                        this.unmount = ii(rA(this.node.current, "focus", () => this.onFocus()), rA(this.node.current, "blur", () => this.onBlur()))
                    }
                    unmount() {}
                }
            },
            hover: {
                Feature: class extends rj {
                    mount() {
                        let {
                            current: e
                        } = this.node;
                        e && (this.unmount = function (e, t, i = {}) {
                            let [r, n, s] = nZ(e, i), o = e => {
                                if (!nJ(e)) return;
                                let {
                                    target: i
                                } = e, r = t(i, e);
                                if ("function" != typeof r || !i) return;
                                let s = e => {
                                    nJ(e) && (r(e), i.removeEventListener("pointerleave", s))
                                };
                                i.addEventListener("pointerleave", s, n)
                            };
                            return r.forEach(e => {
                                e.addEventListener("pointerenter", o, n)
                            }), s
                        }(e, (e, t) => (nQ(this.node, t, "Start"), e => nQ(this.node, e, "End"))))
                    }
                    unmount() {}
                }
            },
            pan: {
                Feature: class extends rj {
                    constructor() {
                        super(...arguments), this.removePointerDownListener = en
                    }
                    onPointerDown(e) {
                        this.session = new rI(e, this.createPanHandlers(), {
                            transformPagePoint: this.node.getTransformPagePoint(),
                            contextWindow: rO(this.node)
                        })
                    }
                    createPanHandlers() {
                        let {
                            onPanSessionStart: e,
                            onPanStart: t,
                            onPan: i,
                            onPanEnd: r
                        } = this.node.getProps();
                        return {
                            onSessionStart: rJ(e),
                            onStart: rJ(t),
                            onMove: i,
                            onEnd: (e, t) => {
                                delete this.session, r && el.postRender(() => r(e, t))
                            }
                        }
                    }
                    mount() {
                        this.removePointerDownListener = rE(this.node.current, "pointerdown", e => this.onPointerDown(e))
                    }
                    update() {
                        this.session && this.session.updateHandlers(this.createPanHandlers())
                    }
                    unmount() {
                        this.removePointerDownListener(), this.session && this.session.end()
                    }
                }
            },
            drag: {
                Feature: class extends rj {
                    constructor(e) {
                        super(e), this.removeGroupControls = en, this.removeListeners = en, this.controls = new rG(e)
                    }
                    mount() {
                        let {
                            dragControls: e
                        } = this.node.getProps();
                        e && (this.removeGroupControls = e.subscribe(this.controls)), this.removeListeners = this.controls.addListeners() || en
                    }
                    unmount() {
                        this.removeGroupControls(), this.removeListeners()
                    }
                },
                ProjectionNode: nG,
                MeasureLayout: r4
            },
            layout: {
                ProjectionNode: nG,
                MeasureLayout: r4
            }
        }, (e, t) => tL(e) ? new tR(t) : new tS(t, {
            allowProjection: e !== s.Fragment
        }));

    function sr({
        text: e,
        className: t = "",
        charClassName: i = ""
    }) {
        let [r, n] = s.useState(!1), o = s.useRef(null), a = s.useMemo(() => e.split("").map(() => {
            let e, t, i;
            return e = Math.random() > .5 ? 1 : -1, t = 80 + 60 * Math.random(), i = (Math.random() - .5) * 40, {
                initial: {
                    y: `${e*t}%`,
                    x: `${i}%`,
                    opacity: 0,
                    rotate: (Math.random() - .5) * 360,
                    scale: .3 + .4 * Math.random()
                },
                delay: .25 * Math.random(),
                duration: .3 + .35 * Math.random()
            }
        }), [e]);
        return (s.useEffect(() => {
            let e = o.current;
            if (!e) return;
            let t = new IntersectionObserver(([e]) => {
                e.isIntersecting && (n(!0), t.disconnect())
            }, {
                threshold: .3
            });
            return t.observe(e), () => t.disconnect()
        }, []), r) ? (0, tF.jsx)("span", {
            ref: o,
            className: `inline-flex ${t}`,
            children: e.split("").map((e, t) => (0, tF.jsx)(si.span, {
                className: `inline-block ${i}`,
                style: {
                    originX: .5,
                    originY: .5
                },
                initial: a[t].initial,
                animate: {
                    y: "0%",
                    x: "0%",
                    opacity: 1,
                    rotate: 0,
                    scale: 1
                },
                transition: {
                    duration: a[t].duration,
                    delay: a[t].delay,
                    ease: [.16, 1, .3, 1]
                },
                children: " " === e ? " " : e
            }, `${e}-${t}`))
        }) : (0, tF.jsx)("span", {
            ref: o,
            className: `${t} opacity-0`,
            children: e
        })
    }
    e.s(["motion", () => si], 46932), e.s(["AnimatedText", () => sr], 7194)
}, 36601, e => {
    "use strict";
    var t = e.i(43476),
        i = e.i(74886),
        r = e.i(43531),
        n = e.i(75254);
    let s = (0, n.default)("Users", [
            ["path", {
                d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",
                key: "1yyitq"
            }],
            ["circle", {
                cx: "9",
                cy: "7",
                r: "4",
                key: "nufk8"
            }],
            ["path", {
                d: "M22 21v-2a4 4 0 0 0-3-3.87",
                key: "kshegd"
            }],
            ["path", {
                d: "M16 3.13a4 4 0 0 1 0 7.75",
                key: "1da9ce"
            }]
        ]),
        o = (0, n.default)("TrendingUp", [
            ["polyline", {
                points: "22 7 13.5 15.5 8.5 10.5 2 17",
                key: "126l90"
            }],
            ["polyline", {
                points: "16 7 22 7 22 13",
                key: "kwv8wd"
            }]
        ]);
    var a = e.i(71645),
        l = e.i(46932);

    function u({
        value: e,
        className: i = ""
    }) {
        let [r, n] = a.useState(!1), s = a.useRef(null), o = e.toString(), u = a.useMemo(() => o.split("").map(() => {
            let e, t, i;
            return e = Math.random() > .5 ? 1 : -1, t = 80 + 60 * Math.random(), i = (Math.random() - .5) * 40, {
                initial: {
                    y: `${e*t}%`,
                    x: `${i}%`,
                    opacity: 0,
                    rotate: (Math.random() - .5) * 360,
                    scale: .3 + .4 * Math.random()
                },
                delay: .25 * Math.random(),
                duration: .3 + .35 * Math.random()
            }
        }), [o]);
        return (a.useEffect(() => {
            let e = s.current;
            if (!e) return;
            let t = new IntersectionObserver(([e]) => {
                e.isIntersecting && (n(!0), t.disconnect())
            }, {
                threshold: .3
            });
            return t.observe(e), () => t.disconnect()
        }, []), r) ? (0, t.jsx)("span", {
            ref: s,
            className: `inline-flex ${i}`,
            children: o.split("").map((e, i) => (0, t.jsx)(l.motion.span, {
                className: "inline-block",
                style: {
                    originX: .5,
                    originY: .5
                },
                initial: u[i].initial,
                animate: {
                    y: "0%",
                    x: "0%",
                    opacity: 1,
                    rotate: 0,
                    scale: 1
                },
                transition: {
                    duration: u[i].duration,
                    delay: u[i].delay,
                    ease: [.16, 1, .3, 1]
                },
                children: e
            }, `${e}-${i}`))
        }) : (0, t.jsx)("span", {
            ref: s,
            className: i,
            children: o
        })
    }
    var h = e.i(7194),
        c = e.i(42226),
        d = e.i(50661);

    function m() {
        let [e, n] = (0, a.useState)(!1), [l, m] = (0, a.useState)(null), [p, f] = (0, a.useState)(null), [g, y] = (0, a.useState)(!0), x = "0x7875d519c3e0b2bfa212a548925ac1b480d12a9d", {
            t: v
        } = (0, d.useLanguage)();
        (0, a.useEffect)(() => {
            y(!0), Promise.all([fetch("/api/token-mcap").then(e => e.json()), fetch("/api/token-holders").then(e => e.json())]).then(([e, t]) => {
                m(e.mcap), f(t.holders), y(!1)
            }).catch(() => {
                y(!1)
            })
        }, []);
        let b = `${x.slice(0,6)}...${x.slice(-4)}`;
        return (0, t.jsxs)("section", {
            id: "contract",
            className: "relative pt-20 pb-8 md:py-16 overflow-hidden",
            children: [(0, t.jsx)(c.EmojiPatternBackground, {
                tileSize: 300,
                gridSize: 5,
                opacity: .08,
                opacityMobile: .05,
                opacityDesktop: .1,
                parallax: !0,
                parallaxSpeed: .15,
                fadeEdges: !0,
                bgColorTop: "oklch(0.18 0.015 75)",
                bgColorMiddle: "oklch(0.18 0.015 75 / 0.15)",
                bgColorBottom: "oklch(0.18 0.015 75)"
            }), (0, t.jsx)("div", {
                className: "max-w-3xl mx-auto px-4 relative z-10",
                children: (0, t.jsxs)("div", {
                    className: "flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10 md:gap-14",
                    children: [(0, t.jsxs)("div", {
                        onClick: () => {
                            navigator.clipboard.writeText(x), n(!0), setTimeout(() => n(!1), 2e3)
                        },
                        className: "flex items-center gap-3 cursor-pointer group",
                        children: [(0, t.jsx)("span", {
                            className: "text-sm text-muted-foreground uppercase tracking-wide",
                            children: v("contract.ca")
                        }), (0, t.jsx)(h.AnimatedText, {
                            text: b,
                            className: "font-mono text-lg md:text-xl font-bold text-primary"
                        }), e ? (0, t.jsx)(r.Check, {
                            className: "w-5 h-5 text-green-400"
                        }) : (0, t.jsx)(i.Copy, {
                            className: "w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors"
                        })]
                    }), (0, t.jsx)("div", {
                        className: "hidden sm:block w-px h-6 bg-border/50"
                    }), (0, t.jsxs)("div", {
                        className: "flex items-center gap-3",
                        children: [(0, t.jsx)(o, {
                            className: "w-5 h-5 text-muted-foreground"
                        }), (0, t.jsx)("span", {
                            className: "text-sm text-muted-foreground uppercase tracking-wide",
                            children: v("contract.mcap")
                        }), g ? (0, t.jsxs)("div", {
                            className: "relative h-7 w-24 rounded overflow-hidden",
                            children: [(0, t.jsx)("div", {
                                className: "absolute inset-0 bg-muted/30"
                            }), (0, t.jsx)("div", {
                                className: "absolute inset-0 bg-gradient-to-r from-transparent via-muted/50 to-transparent animate-[shimmer_1.5s_infinite] -translate-x-full"
                            })]
                        }) : l && l > 0 ? (0, t.jsx)(h.AnimatedText, {
                            text: l >= 1e6 ? `$${(l/1e6).toFixed(2)}M` : l >= 1e3 ? `$${(l/1e3).toFixed(1)}K` : `$${l.toFixed(0)}`,
                            className: "text-lg md:text-xl font-bold text-primary"
                        }) : (0, t.jsx)("span", {
                            className: "text-lg md:text-xl font-bold text-muted-foreground",
                            children: "$655.28K"
                        })]
                    }), (0, t.jsx)("div", {
                        className: "hidden sm:block w-px h-6 bg-border/50"
                    }), (0, t.jsxs)("div", {
                        className: "flex items-center gap-3",
                        children: [(0, t.jsx)(s, {
                            className: "w-5 h-5 text-muted-foreground"
                        }), (0, t.jsx)("span", {
                            className: "text-sm text-muted-foreground uppercase tracking-wide",
                            children: v("contract.holders")
                        }), g ? (0, t.jsxs)("div", {
                            className: "relative h-7 w-20 rounded overflow-hidden",
                            children: [(0, t.jsx)("div", {
                                className: "absolute inset-0 bg-muted/30"
                            }), (0, t.jsx)("div", {
                                className: "absolute inset-0 bg-gradient-to-r from-transparent via-muted/50 to-transparent animate-[shimmer_1.5s_infinite] -translate-x-full"
                            })]
                        }) : p && p > 0 ? (0, t.jsx)(u, {
                            value: p,
                            className: "text-lg md:text-xl font-bold text-primary"
                        }) : (0, t.jsx)("span", {
                            className: "text-lg md:text-xl font-bold text-muted-foreground",
                            children: "3.24K"
                        })]
                    })]
                })
            })]
        })
    }
    e.s(["ContractSection", () => m], 36601)
}, 76841, e => {
    "use strict";
    var t = e.i(43476),
        i = e.i(71645),
        r = e.i(22016),
        n = e.i(78917),
        s = e.i(74886),
        o = e.i(43531);
    let a = (0, e.i(75254).default)("Heart", [
        ["path", {
            d: "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",
            key: "c3ymky"
        }]
    ]);
    var l = e.i(50661);

    function u({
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

    function h({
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

    function c({
        className: e
    }) {
        return (0, t.jsx)("svg", {
            viewBox: "0 0 24 24",
            className: e,
            fill: "currentColor",
            children: (0, t.jsx)("path", {
                d: "M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm5.338 13.894c-.285.154-.636.103-.865-.127-.934-.934-1.052-2.442-1.099-3.47-.028-.622-.045-1.27-.304-1.839-.342-.75-1.036-1.013-1.736-.617-.808.457-1.133 1.48-1.282 2.36-.179 1.052-.202 2.127-.313 3.187-.044.42-.092.86-.319 1.22-.454.72-1.514.632-1.886-.131-.444-.91-.368-1.963-.248-2.937.152-1.232.417-2.448.624-3.673.078-.46.142-.923.142-1.39 0-.32-.045-.696-.305-.915-.339-.285-.87-.142-1.147.157-.537.577-.728 1.38-.87 2.128-.222 1.177-.333 2.372-.444 3.563-.033.354-.066.71-.176 1.05-.209.651-.903.882-1.438.469-.374-.289-.498-.77-.536-1.218-.088-1.04.085-2.085.277-3.108.22-1.175.507-2.337.778-3.5.068-.293.14-.588.168-.888.037-.4-.126-.62-.523-.556-.515.082-.91.506-1.074 1.003-.164.494-.2 1.02-.287 1.532-.07.415-.2.755-.61.898-.411.143-.783-.078-.934-.497-.195-.541.05-1.125.264-1.62.429-.99 1.142-1.815 2.156-2.228.58-.237 1.24-.328 1.784-.03.597.327.759 1.043.633 1.678.54-.714 1.24-1.344 2.133-1.542 1.174-.26 2.257.532 2.567 1.688.202.755.177 1.544.163 2.317-.018.964.023 2.128.669 2.886.026-.368.05-.737.086-1.104.17-1.75.512-3.574 1.582-4.988.656-.867 1.76-1.348 2.812-.977.874.308 1.38 1.132 1.498 2.032.132 1.005-.028 2.024-.214 3.013-.12.637-.253 1.27-.354 1.91-.05.322-.101.656-.05.98.06.38.416.563.749.372z"
            })
        })
    }

    function d({
        type: e,
        className: i
    }) {
        return "x" === e ? (0, t.jsx)(u, {
            className: i
        }) : "telegram" === e ? (0, t.jsx)(h, {
            className: i
        }) : "cmc" === e ? (0, t.jsx)(c, {
            className: i
        }) : null
    }
    let m = "0x7875d519c3e0b2bfa212a548925ac1b480d12a9d";

    function p() {
        let [e, u] = (0, i.useState)(!1), {
            t: h,
            language: c
        } = (0, l.useLanguage)(), p = [{
            name: h("nav.story"),
            href: "#story"
        }, {
            name: h("nav.tokenomics"),
            href: "#tokenomics"
        }, {
            name: h("nav.community"),
            href: "#community"
        }, {
            name: h("nav.binanceSquare"),
            href: "https://www.binance.com/en/square/profile/bibi",
            external: !0
        }], f = [{
            name: h("nav.page"),
            href: "https://x.com/bnbbibitoken",
            icon: "x"
        }, {
            name: "Telegram",
            href: "https://t.me/bnbbibitoken",
            hrefCN: "https://t.me/binancebibich",
            icon: "telegram",
            split: !0
        }, {
            name: h("nav.memesTg"),
            href: "https://t.me/bibimemestg",
            icon: "telegram"
        }], g = `${m.slice(0,6)}...${m.slice(-4)}`;
        return (0, t.jsx)("footer", {
            className: "py-10 md:py-16 border-t border-border",
            children: (0, t.jsxs)("div", {
                className: "max-w-5xl mx-auto px-6",
                children: [(0, t.jsxs)("div", {
                    className: "grid grid-cols-2 md:grid-cols-4 gap-8 mb-10",
                    children: [(0, t.jsxs)("div", {
                        children: [(0, t.jsx)("h4", {
                            className: "text-sm font-semibold text-foreground mb-4",
                            children: h("footer.info")
                        }), (0, t.jsx)("ul", {
                            className: "space-y-2",
                            children: p.map(e => (0, t.jsx)("li", {
                                children: e.external ? (0, t.jsxs)("a", {
                                    href: e.href,
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    className: "inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors",
                                    children: [e.name, (0, t.jsx)(n.ExternalLink, {
                                        className: "w-3 h-3 opacity-50"
                                    })]
                                }) : (0, t.jsx)(r.default, {
                                    href: e.href,
                                    className: "text-sm text-muted-foreground hover:text-foreground transition-colors",
                                    children: e.name
                                })
                            }, e.name))
                        })]
                    }), (0, t.jsxs)("div", {
                        children: [(0, t.jsx)("h4", {
                            className: "text-sm font-semibold text-foreground mb-4",
                            children: h("footer.social")
                        }), (0, t.jsx)("ul", {
                            className: "space-y-2",
                            children: f.map(e => (0, t.jsx)("li", {
                                children: e.split ? (0, t.jsxs)("div", {
                                    className: "inline-flex items-center gap-2 text-sm text-muted-foreground",
                                    children: [e.icon && (0, t.jsx)(d, {
                                        type: e.icon,
                                        className: "w-3.5 h-3.5"
                                    }), (0, t.jsx)("a", {
                                        href: e.href,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "hover:text-foreground transition-colors",
                                        children: "EN"
                                    }), (0, t.jsx)(n.ExternalLink, {
                                        className: "w-3 h-3 opacity-50"
                                    })]
                                }) : (0, t.jsxs)("a", {
                                    href: e.href,
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    className: "inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors",
                                    children: [e.icon && (0, t.jsx)(d, {
                                        type: e.icon,
                                        className: "w-3.5 h-3.5"
                                    }), e.name, (0, t.jsx)(n.ExternalLink, {
                                        className: "w-3 h-3 opacity-50"
                                    })]
                                })
                            }, e.name))
                        })]
                    }), (0, t.jsxs)("div", {
                        children: [(0, t.jsx)("h4", {
                            className: "text-sm font-semibold text-foreground mb-4",
                            children: h("footer.tokenInfo")
                        }), (0, t.jsxs)("button", {
                            onClick: () => {
                                navigator.clipboard.writeText(m), u(!0), setTimeout(() => u(!1), 2e3)
                            },
                            className: "inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-3",
                            children: [(0, t.jsx)("span", {
                                className: "font-mono text-xs",
                                children: g
                            }), e ? (0, t.jsx)(o.Check, {
                                className: "w-3 h-3 text-green-500"
                            }) : (0, t.jsx)(s.Copy, {
                                className: "w-3 h-3 opacity-50"
                            })]
                        }), (0, t.jsx)("ul", {
                            className: "space-y-2",
                            children: [{
                                name: "DexScreener",
                                href: "https://dexscreener.com/bsc/0x7875d519c3e0b2bfa212a548925ac1b480d12a9d"
                            }, {
                                name: "PancakeSwap",
                                href: "https://pancakeswap.finance/swap?outputCurrency=0x7875d519c3e0b2bfa212a548925ac1b480d12a9d"
                            }, {
                                name: "BSCScan",
                                href: "https://bscscan.com/token/0x7875d519c3e0b2bfa212a548925ac1b480d12a9d"
                            }].map(e => (0, t.jsx)("li", {
                                children: (0, t.jsxs)("a", {
                                    href: e.href,
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    className: "inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors",
                                    children: [e.name, (0, t.jsx)(n.ExternalLink, {
                                        className: "w-3 h-3 opacity-50"
                                    })]
                                })
                            }, e.name))
                        })]
                    }), (0, t.jsxs)("div", {
                        children: [(0, t.jsx)("h4", {
                            className: "text-sm font-semibold text-foreground mb-4",
                            children: h("footer.disclaimer")
                        }), (0, t.jsx)("p", {
                            className: "text-xs text-muted-foreground leading-relaxed",
                            children: h("footer.disclaimerText")
                        }), (0, t.jsxs)("p", {
                            className: "text-xs text-muted-foreground leading-relaxed mt-2",
                            children: [(0, t.jsx)("strong", {
                                children: h("footer.risk")
                            }), " ", h("footer.riskText")]
                        })]
                    })]
                }), (0, t.jsx)("div", {
                    className: "pt-8 border-t border-border/50 flex flex-col items-center gap-3",
                    children: (0, t.jsxs)("p", {
                        className: "text-sm text-primary flex items-center gap-1.5",
                        children: [h("footer.madeWith"), " ", (0, t.jsx)(a, {
                            className: "w-4 h-4 fill-primary"
                        }), " ", h("footer.byCommmunity")]
                    })
                })]
            })
        })
    }
    e.s(["Footer", () => p], 76841)
}, 63780, e => {
    "use strict";
    var t = e.i(43476),
        i = e.i(71645),
        r = e.i(57688),
        n = e.i(67881),
        s = e.i(75254);
    let o = (0, s.default)("Menu", [
        ["line", {
            x1: "4",
            x2: "20",
            y1: "12",
            y2: "12",
            key: "1e0a9i"
        }],
        ["line", {
            x1: "4",
            x2: "20",
            y1: "6",
            y2: "6",
            key: "1owob3"
        }],
        ["line", {
            x1: "4",
            x2: "20",
            y1: "18",
            y2: "18",
            key: "yk5zj1"
        }]
    ]);
    var a = e.i(37727);
    let l = (0, s.default)("ChevronDown", [
        ["path", {
            d: "m6 9 6 6 6-6",
            key: "qrunsl"
        }]
    ]);
    var u = e.i(78917),
        h = e.i(74886),
        c = e.i(43531);

    function d({
        className: e,
        size: i = 24
    }) {
        let n = i <= 24 || i <= 48 ? 48 : 96;
        return (0, t.jsx)(r.default, {
            src: `/opt/dexscreener-${n}.webp`,
            alt: "DexScreener",
            width: i,
            height: i,
            className: `${e||""} brightness-[0.65] hover:brightness-100 transition-all`,
            priority: !0
        })
    }
    var m = e.i(7194),
        p = e.i(50661);

    function f({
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

    function g({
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

    function y({
        className: e
    }) {
        return (0, t.jsx)("svg", {
            viewBox: "0 0 24 24",
            className: e,
            fill: "currentColor",
            children: (0, t.jsx)("path", {
                d: "M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm5.338 13.894c-.285.154-.636.103-.865-.127-.934-.934-1.052-2.442-1.099-3.47-.028-.622-.045-1.27-.304-1.839-.342-.75-1.036-1.013-1.736-.617-.808.457-1.133 1.48-1.282 2.36-.179 1.052-.202 2.127-.313 3.187-.044.42-.092.86-.319 1.22-.454.72-1.514.632-1.886-.131-.444-.91-.368-1.963-.248-2.937.152-1.232.417-2.448.624-3.673.078-.46.142-.923.305-.915.339-.285.87-.142 1.147.157.537.577.728 1.38.87 2.128.222 1.177.333 2.372.444 3.563-.033.354-.066.71-.176 1.05-.209.651-.903.882-1.438.469-.374-.289-.498-.77-.536-1.218-.088-1.04.085-2.085.277-3.108.22-1.175.507-2.337.778-3.5.068-.293.14-.588.168-.888.037-.4-.126-.62-.523-.556-.515.082-.91.506-1.074 1.003-.164.494-.2 1.02-.287 1.532-.07.415-.2.755-.61.898-.411.143-.783-.078-.934-.497-.195-.541.05-1.125.264-1.62.429-.99 1.142-1.815 2.156-2.228.58-.237 1.24-.328 1.784-.03.597.327.759 1.043.633 1.678.54-.714 1.24-1.344 2.133-1.542 1.174-.26 2.257.532 2.567 1.688.202.755.177 1.544.163 2.317-.018.964.023 2.128.669 2.886.026-.368.05-.737.086-1.104.17-1.75.512-3.574 1.582-4.988.656-.867 1.76-1.348 2.812-.977.874.308 1.38 1.132 1.498 2.032.132 1.005-.028 2.024-.214 3.013-.12.637-.253 1.27-.354 1.91-.05.322-.101.656-.05.98.06.38.416.563.749.372z"
            })
        })
    }

    function x({
        icon: e,
        className: i
    }) {
        switch (e) {
            case "x":
                return (0, t.jsx)(f, {
                    className: i
                });
            case "telegram":
                return (0, t.jsx)(g, {
                    className: i
                });
            case "dexscreener":
                return (0, t.jsx)(d, {
                    size: 14
                });
            case "cmc":
                return (0, t.jsx)(y, {
                    className: i
                });
            default:
                return null
        }
    }
    let v = "0x7875d519c3e0b2bfa212a548925ac1b480d12a9d";

    function b() {
        let [e, s] = (0, i.useState)(!1), [y, b] = (0, i.useState)(!1), [w, k] = (0, i.useState)(!1), {
            language: T,
            setLanguage: j,
            t: P
        } = (0, p.useLanguage)();
        (0, i.useEffect)(() => (e ? document.body.style.overflow = "hidden" : document.body.style.overflow = "", () => {
            document.body.style.overflow = ""
        }), [e]);
        let S = [{
                name: P("nav.page"),
                href: "https://x.com/bnbbibitoken",
                icon: "x"
            },  {
                name: "Telegram",
                href: "https://t.me/bnbbibitoken",
                hrefCN: "https://t.me/binancebibich",
                icon: "telegram",
                split: !0
            }, {
                name: P("nav.memesTg"),
                href: "https://t.me/bibimemestg",
                icon: "telegram"
            }, {
                name: "DexScreener",
                href: "https://dexscreener.com/bsc/0x7875d519c3e0b2bfa212a548925ac1b480d12a9d",
                icon: "dexscreener"
            }, {
                name: P("nav.binanceSquare"),
                href: "https://www.binance.com/en/square/profile/bibi",
                icon: null
            }, {
                name: "PancakeSwap",
                href: "https://pancakeswap.finance/swap?outputCurrency=0x7875d519c3e0b2bfa212a548925ac1b480d12a9d",
                icon: null
            }, {
                name: "BSCScan",
                href: "https://bscscan.com/token/0x7875d519c3e0b2bfa212a548925ac1b480d12a9d",
                icon: null
            }],
            A = () => {
                navigator.clipboard.writeText(v), k(!0), setTimeout(() => k(!1), 2e3)
            },
            C = () => {
                j("en" === T ? "zh" : "en")
            },
            M = (e, t) => {
                e.preventDefault();
                let i = document.getElementById(t);
                if (i) {
                    let e = i.getBoundingClientRect(),
                        t = e.height,
                        r = Math.max(0, (window.innerHeight - 64 - t) / 2),
                        n = window.scrollY + e.top - 64 - r;
                    window.scrollTo({
                        top: n,
                        behavior: "smooth"
                    })
                }
                s(!1)
            },
            E = `${v.slice(0,6)}...${v.slice(-4)}`;
        return (0, t.jsx)("nav", {
            className: "fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-sm border-b border-border",
            children: (0, t.jsxs)("div", {
                className: "max-w-5xl mx-auto px-6",
                children: [(0, t.jsxs)("div", {
                    className: "flex items-center justify-between h-16",
                    children: [(0, t.jsxs)("a", {
                        href: "#",
                        onClick: e => {
                            e.preventDefault(), window.scrollTo({
                                top: 0,
                                behavior: "smooth"
                            })
                        },
                        className: "flex items-center gap-2 cursor-pointer",
                        children: [(0, t.jsx)(r.default, {
                            src: "/opt/bibi-logo-315.webp",
                            alt: "Bibi",
                            width: 36,
                            height: 36,
                            priority: !0
                        }), (0, t.jsx)("span", {
                            className: "text-lg font-bold text-foreground",
                            children: "Binance bibi"
                        })]
                    }), (0, t.jsxs)("div", {
                        className: "hidden md:flex items-center gap-6 absolute left-1/2 -translate-x-1/2",
                        children: [(0, t.jsx)("a", {
                            href: "#story",
                            onClick: e => M(e, "story"),
                            className: "text-sm text-muted-foreground hover:text-foreground transition-colors",
                            children: P("nav.story")
                        }), (0, t.jsx)("a", {
                            href: "#tokenomics",
                            onClick: e => M(e, "tokenomics"),
                            className: "text-sm text-muted-foreground hover:text-foreground transition-colors",
                            children: P("nav.tokenomics")
                        }), (0, t.jsx)("a", {
                            href: "#community",
                            onClick: e => M(e, "community"),
                            className: "text-sm text-muted-foreground hover:text-foreground transition-colors",
                            children: P("nav.community")
                        }), (0, t.jsxs)("div", {
                            className: "relative",
                            children: [(0, t.jsxs)("button", {
                                onClick: () => b(!y),
                                onBlur: () => setTimeout(() => b(!1), 150),
                                className: "flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer",
                                children: [P("nav.explore"), (0, t.jsx)(l, {
                                    className: `w-3 h-3 transition-transform ${y?"rotate-180":""}`
                                })]
                            }), y && (0, t.jsxs)("div", {
                                className: "absolute top-full right-0 mt-2 w-48 bg-card border border-border rounded-lg shadow-lg py-2 z-50",
                                children: [(0, t.jsxs)("button", {
                                    onClick: A,
                                    className: "flex items-center justify-between w-full px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors",
                                    children: [(0, t.jsx)("span", {
                                        className: "font-mono text-xs",
                                        children: E
                                    }), w ? (0, t.jsx)(c.Check, {
                                        className: "w-3 h-3 text-green-500"
                                    }) : (0, t.jsx)(h.Copy, {
                                        className: "w-3 h-3 opacity-50"
                                    })]
                                }), (0, t.jsx)("div", {
                                    className: "border-t border-border my-1"
                                }), S.map(e => e.split ? (0, t.jsxs)("div", {
                                    className: "flex items-center gap-2 px-4 py-2 text-sm text-muted-foreground",
                                    children: [e.icon && (0, t.jsx)(x, {
                                        icon: e.icon,
                                        className: "w-3.5 h-3.5 opacity-70"
                                    }), (0, t.jsx)("a", {
                                        href: e.href,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "hover:text-foreground transition-colors",
                                        children: "EN"
                                    }), (0, t.jsx)(u.ExternalLink, {
                                        className: "w-3 h-3 opacity-50 ml-auto"
                                    })]
                                }, e.name) : (0, t.jsxs)("a", {
                                    href: e.href,
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    className: "flex items-center gap-2 px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors",
                                    children: [e.icon && (0, t.jsx)(x, {
                                        icon: e.icon,
                                        className: "w-3.5 h-3.5 opacity-70"
                                    }), (0, t.jsx)("span", {
                                        className: "flex-1",
                                        children: e.name
                                    }), (0, t.jsx)(u.ExternalLink, {
                                        className: "w-3 h-3 opacity-50"
                                    })]
                                }, e.name))]
                            })]
                        })]
                    }), (0, t.jsxs)("div", {
                        className: "hidden md:flex items-center gap-1",
                        children: [(0, t.jsxs)("button", {
                            onClick: C,
                            className: "relative px-2 py-1 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors cursor-pointer",
                            title: "en" === T ? "切换到中文" : "Switch to English",
                            children: ["en" === T ? "中文" : "EN", "en" === T && (0, t.jsx)("span", {
                                className: "absolute -bottom-1.5 left-1/2 -translate-x-1/2 text-[7px] font-bold text-primary bg-background px-0.5 rounded",
                                children: (0, t.jsx)(m.AnimatedText, {
                                    text: "BETA"
                                })
                            })]
                        }), (0, t.jsx)("a", {
                            href: "https://x.com/bnbbibitoken",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            className: "p-2 text-muted-foreground hover:text-foreground transition-colors",
                            "aria-label": "Page",
                            children: (0, t.jsx)(f, {
                                className: "w-4 h-4"
                            })
                        }), (0, t.jsx)("a", {
                            href: "en" === T ? "https://t.me/bnbbibitoken" : "https://t.me/binancebibich",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            className: "p-2 text-muted-foreground hover:text-foreground transition-colors",
                            "aria-label": "Telegram",
                            children: (0, t.jsx)(g, {
                                className: "w-4 h-4"
                            })
                        }), (0, t.jsx)("a", {
                            href: "https://dexscreener.com/bsc/0x7875d519c3e0b2bfa212a548925ac1b480d12a9d",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            className: "p-2 mt-1 text-muted-foreground hover:text-foreground transition-colors",
                            "aria-label": "DexScreener",
                            children: (0, t.jsx)(d, {
                                size: 20
                            })
                        }), (0, t.jsx)(n.Button, {
                            asChild: !0,
                            size: "sm",
                            className: "ml-2 bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-5 font-semibold",
                            children: (0, t.jsx)("a", {
                                href: "https://pancakeswap.finance/swap?outputCurrency=0x7875d519c3e0b2bfa212a548925ac1b480d12a9d",
                                target: "_blank",
                                rel: "noopener noreferrer",
                                children: P("nav.buy")
                            })
                        })]
                    }), (0, t.jsxs)("div", {
                        className: "md:hidden flex items-center gap-2",
                        children: [(0, t.jsxs)("button", {
                            onClick: C,
                            className: "relative px-2 py-1 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors cursor-pointer",
                            children: ["en" === T ? "中文" : "EN", "en" === T && (0, t.jsx)("span", {
                                className: "absolute -bottom-1.5 left-1/2 -translate-x-1/2 text-[7px] font-bold text-primary bg-background px-0.5 rounded",
                                children: (0, t.jsx)(m.AnimatedText, {
                                    text: "BETA"
                                })
                            })]
                        }), (0, t.jsx)("button", {
                            className: "text-foreground p-2",
                            onClick: () => s(!e),
                            "aria-label": "Toggle menu",
                            children: e ? (0, t.jsx)(a.X, {
                                size: 20
                            }) : (0, t.jsx)(o, {
                                size: 20
                            })
                        })]
                    })]
                }), e && (0, t.jsxs)("div", {
                    className: "md:hidden py-4 space-y-3 border-t border-border max-h-[calc(100vh-4rem)] overflow-y-auto overscroll-contain",
                    children: [(0, t.jsx)("a", {
                        href: "#story",
                        onClick: e => M(e, "story"),
                        className: "block text-muted-foreground hover:text-foreground transition-colors py-2",
                        children: P("nav.story")
                    }), (0, t.jsx)("a", {
                        href: "#tokenomics",
                        onClick: e => M(e, "tokenomics"),
                        className: "block text-muted-foreground hover:text-foreground transition-colors py-2",
                        children: P("nav.tokenomics")
                    }), (0, t.jsx)("a", {
                        href: "#community",
                        onClick: e => M(e, "community"),
                        className: "block text-muted-foreground hover:text-foreground transition-colors py-2",
                        children: P("nav.community")
                    }), (0, t.jsxs)("div", {
                        className: "py-2",
                        children: [(0, t.jsxs)("button", {
                            onClick: () => b(!y),
                            className: "flex items-center justify-between w-full text-muted-foreground hover:text-foreground transition-colors",
                            children: [(0, t.jsx)("span", {
                                children: P("nav.explore")
                            }), (0, t.jsx)(l, {
                                className: `w-4 h-4 transition-transform ${y?"rotate-180":""}`
                            })]
                        }), y && (0, t.jsxs)("div", {
                            className: "mt-2 ml-4 space-y-2",
                            children: [(0, t.jsxs)("button", {
                                onClick: A,
                                className: "flex items-center justify-between w-full text-sm text-muted-foreground hover:text-foreground transition-colors py-1",
                                children: [(0, t.jsx)("span", {
                                    className: "font-mono text-xs",
                                    children: E
                                }), w ? (0, t.jsx)(c.Check, {
                                    className: "w-3 h-3 text-green-500"
                                }) : (0, t.jsx)(h.Copy, {
                                    className: "w-3 h-3 opacity-50"
                                })]
                            }), S.map(e => e.split ? (0, t.jsxs)("div", {
                                className: "flex items-center gap-2 text-sm text-muted-foreground py-1",
                                children: [e.icon && (0, t.jsx)(x, {
                                    icon: e.icon,
                                    className: "w-3.5 h-3.5 opacity-70"
                                }), (0, t.jsx)("a", {
                                    href: e.href,
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    className: "hover:text-foreground transition-colors",
                                    children: "EN"
                                }), (0, t.jsx)(u.ExternalLink, {
                                    className: "w-3 h-3 opacity-50"
                                })]
                            }, e.name) : (0, t.jsxs)("a", {
                                href: e.href,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: "flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors py-1",
                                children: [e.icon && (0, t.jsx)(x, {
                                    icon: e.icon,
                                    className: "w-3.5 h-3.5 opacity-70"
                                }), (0, t.jsx)("span", {
                                    className: "flex-1",
                                    children: e.name
                                }), (0, t.jsx)(u.ExternalLink, {
                                    className: "w-3 h-3 opacity-50"
                                })]
                            }, e.name))]
                        })]
                    }), (0, t.jsxs)("div", {
                        className: "flex items-center gap-4 py-2",
                        children: [(0, t.jsx)("a", {
                            href: "https://x.com/bnbbibitoken",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            className: "p-2 text-muted-foreground hover:text-foreground",
                            "aria-label": "Page",
                            children: (0, t.jsx)(f, {
                                className: "w-5 h-5"
                            })
                        }), (0, t.jsx)("a", {
                            href: "en" === T ? "https://t.me/bnbbibitoken" : "https://t.me/binancebibich",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            className: "p-2 text-muted-foreground hover:text-foreground",
                            "aria-label": "Telegram",
                            children: (0, t.jsx)(g, {
                                className: "w-5 h-5"
                            })
                        }), (0, t.jsx)("a", {
                            href: "https://dexscreener.com/bsc/0x7875d519c3e0b2bfa212a548925ac1b480d12a9d",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            className: "text-muted-foreground hover:text-foreground",
                            "aria-label": "DexScreener",
                            children: (0, t.jsx)(d, {
                                size: 24
                            })
                        })]
                    }), (0, t.jsx)(n.Button, {
                        asChild: !0,
                        className: "w-full bg-primary text-primary-foreground hover:bg-primary/90 rounded-full font-semibold",
                        children: (0, t.jsx)("a", {
                            href: "https://pancakeswap.finance/swap?outputCurrency=0x7875d519c3e0b2bfa212a548925ac1b480d12a9d",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            children: P("nav.buyBibi")
                        })
                    })]
                })]
            })
        })
    }
    e.s(["Navbar", () => b], 63780)
}]);