(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 50661, e => {
    "use strict";
    var t = e.i(43476),
        o = e.i(71645);
    let i = {
            en: {
                "nav.story": "Story",
                "nav.tokenomics": "Bibinomics",
                "nav.community": "Community",
                "nav.explore": "Explore",
                "nav.buy": "Buy",
                "nav.buyBibi": "Buy Binance bibi",
                "nav.page": "Page",
                "nav.memes": "Memes",
                "nav.memesTg": "Memes",
                "nav.loreThread": "Lore Thread",
                "nav.binanceSquare": "Binance Square",
                "hero.title": "Hey, I'm BiBi",
                "hero.description.part1": "Binance's mascot since 2018. Forgotten for years. Now I'm back as their ",
                "hero.description.highlight": "AI companion",
                "hero.description.part2": ", and my community created $bibi on BSC.",
                "hero.buyBibi": "Buy $bibi",
                "hero.joinCommunity": "Join Community",
                "story.origin": "The Origin",
                "story.title": "From Forgotten Mascot to Binance AI",
                "story.p1.year": "2018:",
                "story.p1.text": " Binance introduced me as their cute little mascot. Stickers, memes, good times.",
                "story.p2.year": "2019-2023:",
                "story.p2.text": " I slowly faded into the background. Barely anyone remembered me.",
                "story.p3.year": "December 2024:",
                "story.p3.part1": " Binance brought me back as their ",
                "story.p3.officialAI": "official AI",
                "story.p3.part1b": " companion. Soon I'll help you ",
                "story.p3.highlight": "search smarter, trade better",
                "story.p3.part2": ", with ",
                "story.p3.highlight2": "AI reports",
                "story.p3.part3": " and ",
                "story.p3.highlight3": "trading strategies",
                "story.p3.part4": ".",
                "story.p4": "Meanwhile, the community gave $bibi a home on BSC.",
                "story.readLore": "Buy Now",
                "story.aiAnnouncement": "AI Announcement",
                "story.aiFeatures": "AI Features",
                "story.adventures": "Bibi Adventures",
                "video.title": "With love from Binance",
                "video.subtitle": "— Rachel Conlan, Chief Marketing Officer at Binance",
                "video.quote1": "\"If Binance were a person in 2025? It's someone that helps you 24/7, it's warm and welcoming, and it's there to ensure that you have a good journey.\"",
                "video.quote2": '"BiBi is my personification for Binance"',
                "video.quote3": '"Who needs a Labubu when you have BiBi!"',
                "video.watchOnX": "Watch on X",
                "bbw.title": "Binance Blockchain Week Dubai",
                "bbw.subtitle": "Memories from BBW Dubai 2025",
                "tokenomics.title": "Bibinomics",
                "tokenomics.totalSupply": "Total Supply",
                "tokenomics.tax": "Tax",
                "tokenomics.liquidity": "Liquidity",
                "tokenomics.ownership": "Ownership",
                "tokenomics.burned": "Locked",
                "tokenomics.renounced": "Renounced",
                "community.title": "Join the Fam",
                "community.description": "We're a community of Bibi fans celebrating the return of Binance's OG mascot. Come hang out, share memes, and be part of the story.",
                "community.page": "Page",
                "community.community": "Community",
                "community.telegram": "Telegram",
                "contract.ca": "CA",
                "contract.mcap": "MCap",
                "contract.holders": "Holders",
                "footer.info": "Info",
                "footer.social": "Social",
                "footer.tokenInfo": "Token Info",
                "footer.disclaimer": "Disclaimer",
                "footer.disclaimerText": "$bibi is a community-driven fan token, NOT affiliated with Binance. This is a meme coin by fans.",
                "footer.risk": "Risk:",
                "footer.riskText": "Crypto is volatile. Not financial advice. DYOR.",
                "footer.madeWith": "Made with",
                "footer.byCommmunity": "by the BiBi community"
            },
            zh: {
                "nav.story": "故事",
                "nav.tokenomics": "代币经济",
                "nav.community": "社区",
                "nav.explore": "探索",
                "nav.buy": "购买",
                "nav.buyBibi": "购买 Binance bibi",
                "nav.page": "主页",
                "nav.memes": "表情包",
                "nav.memesTg": "表情包",
                "nav.loreThread": "传说故事",
                "nav.binanceSquare": "币安广场",
                "hero.title": "嗨，我是 BiBi",
                "hero.description.part1": "2018年起，我就是币安的吉祥物。曾被遗忘多年，如今作为",
                "hero.description.highlight": "AI伙伴",
                "hero.description.part2": "华丽回归。我们的社区在BSC上创建了 $bibi。",
                "hero.buyBibi": "购买 $bibi",
                "hero.joinCommunity": "加入社区",
                "story.origin": "起源",
                "story.title": "从被遗忘的吉祥物到币安AI",
                "story.p1.year": "2018年：",
                "story.p1.text": "币安把我介绍给大家，作为可爱的小吉祥物。那时候有表情包、有梗图，充满欢乐。",
                "story.p2.year": "2019-2023年：",
                "story.p2.text": "我渐渐淡出了大家的视野，几乎没人记得我了。",
                "story.p3.year": "2024年12月：",
                "story.p3.part1": "币安让我以",
                "story.p3.officialAI": "官方AI",
                "story.p3.part1b": "伙伴的身份回归。很快我将帮助你",
                "story.p3.highlight": "更智能地搜索、更好地交易",
                "story.p3.part2": "，提供",
                "story.p3.highlight2": "AI报告",
                "story.p3.part3": "和",
                "story.p3.highlight3": "交易策略",
                "story.p3.part4": "。",
                "story.p4": "与此同时，社区为 $bibi 在 BSC 上安了家。",
                "story.readLore": "阅读完整故事",
                "story.aiAnnouncement": "AI 公告",
                "story.aiFeatures": "AI 功能",
                "story.adventures": "Bibi 冒险记",
                "video.title": "来自币安的爱",
                "video.subtitle": "—— Rachel Conlan，币安首席营销官",
                "video.quote1": '"如果2025年的币安是一个人？那会是一个全天候帮助你的人，温暖而热情，确保你有一段美好的旅程。"',
                "video.quote2": '"BiBi 就是我心目中币安的化身"',
                "video.quote3": '"有了 BiBi，谁还需要 Labubu！"',
                "video.watchOnX": "在 X 上观看",
                "bbw.title": "币安区块链周 迪拜站",
                "bbw.subtitle": "2025 迪拜区块链周的美好回忆",
                "tokenomics.title": "Bibi 经济学",
                "tokenomics.totalSupply": "总供应量",
                "tokenomics.tax": "税费",
                "tokenomics.liquidity": "流动性",
                "tokenomics.ownership": "所有权",
                "tokenomics.burned": "已鎖定",
                "tokenomics.renounced": "已放弃",
                "community.title": "加入大家庭",
                "community.description": "我们是一群热爱 Bibi 的粉丝，一起庆祝币安元老吉祥物的回归。来和我们一起玩耍、分享表情包，成为这个故事的一部分吧。",
                "community.page": "主页",
                "community.community": "社区",
                "community.telegram": "电报群",
                "contract.ca": "合约",
                "contract.mcap": "市值",
                "contract.holders": "持有人",
                "footer.info": "信息",
                "footer.social": "社交",
                "footer.tokenInfo": "代币信息",
                "footer.disclaimer": "免责声明",
                "footer.disclaimerText": "$bibi 是一个社区驱动的粉丝代币，与币安官方无关。这是粉丝们创建的 meme 币。",
                "footer.risk": "风险提示：",
                "footer.riskText": "加密货币波动剧烈，不构成投资建议，请自行研究。",
                "footer.madeWith": "用",
                "footer.byCommmunity": "由 BiBi 社区倾心打造"
            }
        },
        n = (0, o.createContext)(null);

    function r({
        children: e
    }) {
        let [r, a] = (0, o.useState)("en"), [s, c] = (0, o.useState)(!1);
        return (0, o.useEffect)(() => {
            let e = localStorage.getItem("bibi-lang");
            e && ("en" === e || "zh" === e) ? a(e) : a(function () {
                for (let e of navigator.languages || [navigator.language])
                    if (e.toLowerCase().startsWith("zh")) return "zh";
                return "en"
            }()), c(!0)
        }, []), (0, t.jsx)(n.Provider, {
            value: {
                language: r,
                setLanguage: e => {
                    a(e), localStorage.setItem("bibi-lang", e)
                },
                t: e => i[r][e] || e
            },
            children: e
        })
    }

    function a() {
        let e = (0, o.useContext)(n);
        if (!e) throw Error("useLanguage must be used within a LanguageProvider");
        return e
    }
    e.s(["LanguageProvider", () => r, "useLanguage", () => a])
}]);