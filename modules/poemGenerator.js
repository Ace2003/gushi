const PoemGenerator = {
    styleVocab: {
        elegant: {
            adjectives: ["婉约", "柔美", "轻盈", "清雅", "温婉", "细腻", "淡雅", "清韵", "悠然", "恬淡", "清幽", "雅致"],
            nouns: ["月光", "清风", "幽兰", "翠竹", "寒梅", "暗香", "疏影", "秋水", "春山", "流云", "晓雾", "晚钟"],
            verbs: ["轻拂", "漫舞", "低吟", "浅唱", "萦绕", "荡漾", "飘摇", "回旋", "流转", "浸润"],
            adverbs: ["轻轻", "悄悄", "缓缓", "静静", "悠悠", "淡淡", "默默", "淡淡"],
            structures: [
                "在{adjective}的{noun}中，{verb}着{adjective}的思绪",
                "{noun}如{adjective}的诗行，{adverb}{verb}在心田",
                "那{adjective}的{noun}，{adverb}{verb}着时光的温柔"
            ]
        },
        heroic: {
            adjectives: ["雄浑", "豪迈", "磅礴", "壮阔", "峥嵘", "雄浑", "激昂", "壮烈", "雄浑", "苍劲", "雄浑", "雄健"],
            nouns: ["长风", "巨浪", "山河", "天地", "日月", "星辰", "江湖", "风云", "雷霆", "山岳", "沧海", "乾坤"],
            verbs: ["驰骋", "激荡", "呼啸", "奔腾", "纵横", "席卷", "扶摇", "搏击", "翱翔", "破浪"],
            adverbs: ["浩浩", "滚滚", "烈烈", "昂昂", "堂堂", "巍巍", "茫茫", "苍苍"],
            structures: [
                "{adverb}{noun}，{verb}于{adjective}的{adjective}天地",
                "{noun}如此{adjective}，{verb}着{adjective}的气概",
                "以{adjective}的{noun}，{verb}出{adjective}的诗章"
            ]
        },
        pastoral: {
            adjectives: ["清新", "自然", "淳朴", "恬淡", "悠然", "自在", "闲适", "淡雅", "青翠", "碧绿", "金黄", "澄澈"],
            nouns: ["田园", "山水", "牛羊", "炊烟", "晨露", "晚霞", "稻香", "蛙鸣", "溪水", "青山", "绿水", "桑麻"],
            verbs: ["漫步", "徜徉", "嬉戏", "欢唱", "流淌", "飘散", "摇曳", "轻拂", "漫过", "环绕"],
            adverbs: ["徐徐", "袅袅", "潺潺", "阵阵", "片片", "点点", "丝丝", "缕缕"],
            structures: [
                "{adverb}{noun}中，{verb}着{adjective}的气息",
                "{noun}在{adjective}的{noun}旁，{adverb}{verb}",
                "{adjective}的{noun}，{verb}在{adjective}的时光里"
            ]
        },
        melancholy: {
            adjectives: ["忧郁", "惆怅", "凄清", "寂寥", "落寞", "忧伤", "悲凉", "凄婉", "萧瑟", "苍凉", "凄苦", "黯然"],
            nouns: ["秋雨", "残烛", "孤灯", "残月", "落花", "残叶", "寒蝉", "孤雁", "寒霜", "暮雪", "孤帆", "寒鸦"],
            verbs: ["飘落", "摇曳", "闪烁", "摇曳", "飘散", "零落", "哀鸣", "低泣", "流淌", "萦绕"],
            adverbs: ["凄凄", "冷冷", "萧萧", "瑟瑟", "悠悠", "淡淡", "默默", "悄悄"],
            structures: [
                "{adverb}{noun}，{verb}在{adjective}的夜",
                "{noun}如此{adjective}，{verb}着{adjective}的心事",
                "在{adjective}的{noun}里，{adverb}{verb}着{adjective}的思绪"
            ]
        },
        philosophical: {
            adjectives: ["深邃", "悠远", "苍茫", "永恒", "无常", "玄妙", "静默", "淡然", "超脱", "释然", "超然", "澄澈"],
            nouns: ["时光", "岁月", "流年", "光阴", "轮回", "因果", "缘分", "宿命", "星空", "宇宙", "虚空", "永恒"],
            verbs: ["流淌", "流转", "轮回", "变幻", "消逝", "永恒", "静默", "沉思", "追寻", "感悟"],
            adverbs: ["悠悠", "漫漫", "静静", "默默", "深深", "缓缓", "渐渐", "慢慢"],
            structures: [
                "{noun}如{adjective}的{noun}，{adverb}{verb}不息",
                "在{adjective}的{noun}中，{verb}着{adjective}的真理",
                "{noun}{verb}，{adjective}而{adjective}，{adverb}永恒"
            ]
        }
    },

    modernTemplates: [
        {
            name: "意象诗",
            structure: [
                "{opening}\n\n{stanza1}\n\n{stanza2}\n\n{stanza3}\n\n{closing}"
            ],
            openings: [
                "我站在时间的岸边，",
                "在这个{adjective}的午后，",
                "当{noun}悄然{verb}，",
                "记忆如{noun}般{adverb}{verb}，"
            ],
            stanzas: [
                ["{noun}在{adjective}的{adjective}中{verb}，", "而我听见{noun}的{adverb}{verb}，", "在{noun}与{noun}之间，", "时间{adverb}{verb}着{adjective}的诗行。"],
                ["{noun}如此{adjective}，", "{noun}如此{adjective}，", "在{adjective}的{noun}中，", "我{adverb}{verb}着{adjective}的思绪。"],
                ["当{noun}{verb}过{noun}，", "{noun}在{adverb}{verb}，", "那{adjective}的{noun}，", "是否还记得{adjective}的时光？"]
            ],
            closings: [
                "而我，只是{adverb}{verb}，\n在{adjective}的{noun}中，\n等待下一个{noun}的到来。",
                "一切都已{verb}，\n在{adjective}的{noun}里，\n{noun}依然{adverb}{verb}。",
                "我将{noun}收藏，\n在{adjective}的心田，\n等待{adjective}的{noun}。"
            ]
        },
        {
            name: "抒情诗",
            structure: [
                "{opening}\n\n{stanza1}\n\n{stanza2}\n\n{closing}"
            ],
            openings: [
                "我想对你说，",
                "在{adjective}的{noun}下，",
                "每当{noun}{verb}时，",
                "我心中的{noun}，"
            ],
            stanzas: [
                ["{noun}是{adjective}的，\n如{noun}般{adverb}{verb}，\n在{adjective}的{noun}中，\n我{adverb}{verb}着你。"],
                ["{noun}如{noun}，\n{adverb}{verb}在{adjective}的{noun}，\n而{adjective}的{noun}，\n在{adverb}{verb}。"]
            ],
            closings: [
                "这就是我的{noun}，\n{adjective}而{adjective}，\n在{adjective}的{noun}中，\n{adverb}{verb}。",
                "愿{noun}作证，\n我的{noun}，\n{adverb}{verb}，\n{adjective}而{adjective}。"
            ]
        },
        {
            name: "散文诗",
            structure: [
                "{opening}\n\n{stanza1}\n\n{stanza2}\n\n{stanza3}\n\n{closing}"
            ],
            openings: [
                "那是一个{adjective}的{noun}，{noun}{adverb}{verb}在{adjective}的{noun}上。",
                "我{adverb}{verb}在{adjective}的{noun}中，感受着{noun}的{adjective}与{adjective}。",
                "当{noun}{verb}，{noun}{adverb}{verb}，一切都变得{adjective}而{adjective}。"
            ],
            stanzas: [
                ["{noun}在{adjective}的{noun}中{adverb}{verb}，带来了{adjective}的气息。我{adverb}{verb}，让{noun}在心田{adverb}{verb}。\n那{adjective}的{noun}，{adverb}{verb}在{adjective}的{noun}上，如同一首{adjective}的诗。\n我{adverb}{verb}着{adjective}的{noun}，感受着{adjective}与{adjective}的交织。"],
                ["{noun}如此{adjective}，{noun}如此{adjective}。在这{adjective}的{noun}中，我找到了{adjective}的{noun}。\n{noun}{adverb}{verb}，{noun}{adverb}{verb}。在{adjective}的{noun}里，一切都{adverb}{verb}。\n我{adverb}{verb}，{adverb}{verb}。让{noun}在{adjective}的{noun}中{adverb}{verb}。"]
            ],
            closings: [
                "这就是{adjective}的{noun}，{adjective}而{adjective}。在{adjective}的{noun}中，我{adverb}{verb}。\n当{noun}{verb}，{noun}{verb}。我将{adjective}的{noun}，收藏在{adjective}的心田。\n一切都已{adverb}{verb}，{adjective}而{adjective}。在{adjective}的{noun}下，我{adverb}{verb}。"
            ]
        }
    ],

    ancientPatterns: {
        jueju: {
            name: "绝句",
            lines: 4,
            charactersPerLine: 7,
            rhymePattern: ["仄起平收"],
            structures: [
                ["{adjective}{noun}{verb}{noun}{adjective}，", "{noun}{verb}{adjective}{noun}{verb}{noun}。", "{verb}{noun}{adjective}{noun}{verb}{noun}，", "{adjective}{noun}{verb}{noun}{adjective}。"],
                ["{noun}{adjective}{verb}{noun}{adjective}，", "{adjective}{noun}{verb}{noun}{verb}{noun}。", "{noun}{verb}{adjective}{noun}{verb}{noun}，", "{verb}{noun}{adjective}{noun}{adjective}。"]
            ]
        },
        lvshi: {
            name: "律诗",
            lines: 8,
            charactersPerLine: 7,
            rhymePattern: ["首句入韵式"],
            structures: [
                ["{adjective}{noun}{verb}{noun}{adjective}，", "{noun}{verb}{adjective}{noun}{verb}{noun}。", "{verb}{noun}{adjective}{noun}{verb}{noun}，", "{adjective}{noun}{verb}{noun}{adjective}。", "{noun}{adjective}{verb}{noun}{adjective}，", "{adjective}{noun}{verb}{noun}{verb}{noun}。", "{verb}{noun}{adjective}{noun}{verb}{noun}，", "{adjective}{noun}{verb}{noun}{adjective}。"]
            ]
        },
        ci: {
            name: "词",
            patterns: [
                {
                    name: "浣溪沙",
                    structure: [
                        "{adjective}{noun}{verb}{noun}{adjective}，",
                        "{noun}{verb}{adjective}{noun}{verb}{noun}。",
                        "{adjective}{noun}{verb}{noun}{adjective}。",
                        "{verb}{noun}{adjective}{noun}{verb}{noun}，",
                        "{noun}{adjective}{verb}{noun}{adjective}，",
                        "{adjective}{noun}{verb}{noun}{adjective}。"
                    ]
                },
                {
                    name: "鹧鸪天",
                    structure: [
                        "{adjective}{noun}{verb}{noun}{adjective}，",
                        "{noun}{verb}{adjective}{noun}{verb}{noun}。",
                        "{verb}{noun}{adjective}{noun}{verb}{noun}，",
                        "{adjective}{noun}{verb}{noun}{adjective}。",
                        "{noun}{adjective}{verb}{noun}{adjective}，",
                        "{adjective}{noun}{verb}{noun}{verb}{noun}。",
                        "{verb}{noun}{adjective}{noun}{verb}{noun}，",
                        "{adjective}{noun}{verb}{noun}{adjective}。"
                    ]
                }
            ]
        }
    },

    rhymeWords: {
        ang: ["光", "香", "长", "阳", "扬", "杨", "洋", "羊", "详", "翔", "祥", "享", "响", "想", "巷", "项"],
        iang: ["乡", "香", "厢", "箱", "襄", "骧", "镶", "翔", "详", "祥", "响", "享", "向", "巷", "项"],
        uang: ["光", "广", "逛", "狂", "旷", "况", "框", "筐", "眶", "匡", "狂", "旷", "况"],
        eng: ["风", "丰", "封", "疯", "蜂", "峰", "锋", "蜂", "冯", "缝", "讽", "奉", "凤", "缝"],
        ing: ["英", "应", "莺", "婴", "缨", "鹰", "迎", "盈", "莹", "营", "蝇", "赢", "影", "颖"],
        ong: ["东", "冬", "懂", "动", "洞", "冻", "栋", "侗", "恫", "峒", "桐", "铜", "童", "潼"],
        iong: ["穷", "琼", "穹", "茕", "筇", "蛩", "跫", "邛", "茕"],
        ai: ["来", "莱", "睐", "赖", "籁", "濑", "癞", "徕", "睐"],
        uai: ["怀", "淮", "槐", "徊", "踝", "坏", "淮"],
        ei: ["飞", "非", "菲", "啡", "诽", "菲", "斐", "菲", "费"],
        uei: ["灰", "挥", "晖", "徽", "恢", "诙", "辉", "徽", "回"],
        ao: ["高", "糕", "羔", "膏", "皋", "睾", "糕", "篙", "皋"],
        iao: ["交", "郊", "娇", "浇", "骄", "胶", "椒", "焦", "礁"],
        ou: ["欧", "鸥", "殴", "藕", "偶", "呕", "沤", "怄"],
        iou: ["留", "流", "硫", "刘", "瘤", "浏", "流", "琉", "馏"],
        an: ["安", "氨", "鞍", "氨", "庵", "谙", "鹌", "鞍", "岸"],
        ian: ["天", "田", "甜", "填", "恬", "腆", "掭", "佃", "甸"],
        uan: ["关", "官", "冠", "观", "管", "馆", "贯", "惯", "灌"],
        van: ["娟", "鹃", "镌", "卷", "倦", "眷", "圈", "蜷", "券"],
        en: ["恩", "蒽", "摁"],
        in: ["金", "今", "斤", "津", "筋", "禁", "近", "进", "尽"],
        un: ["温", "文", "闻", "纹", "蚊", "吻", "稳", "问", "紊"],
        vn: ["军", "均", "君", "钧", "皲", "菌", "俊", "竣", "浚"]
    },

    randomChoice(arr) {
        return arr[Math.floor(Math.random() * arr.length)];
    },

    analyzeTheme(theme) {
        const keywords = {
            nature: ["春天", "夏天", "秋天", "冬天", "风", "雨", "雪", "霜", "云", "月", "日", "星", "山", "水", "花", "树", "草", "木"],
            love: ["爱", "情", "思念", "想念", "牵挂", "怀念", "相恋", "相爱", "相思", "离别", "分手"],
            life: ["人生", "岁月", "时光", "青春", "梦想", "希望", "迷茫", "孤独", "寂寞", "成长", "时间"],
            nature_place: ["故乡", "家乡", "远方", "他乡", "异乡", "旅途", "旅行", "游子", "归乡"]
        };

        const result = {
            nature: false,
            love: false,
            life: false,
            nature_place: false,
            customKeywords: []
        };

        for (const [category, words] of Object.entries(keywords)) {
            for (const word of words) {
                if (theme.includes(word)) {
                    result[category] = true;
                    break;
                }
            }
        }

        const customWords = theme.split(/[，。！？、；：""''（）\s]+/).filter(w => w.length > 0);
        result.customKeywords = customWords;

        return result;
    },

    generateModern(theme, style) {
        const vocab = this.styleVocab[style];
        const template = this.randomChoice(this.modernTemplates);
        
        const themeAnalysis = this.analyzeTheme(theme);
        const customKeywords = themeAnalysis.customKeywords;
        
        const fillTemplate = (templateStr) => {
            let result = templateStr;
            
            if (customKeywords.length > 0 && Math.random() > 0.3) {
                result = result.replace(/\{noun\}/, () => this.randomChoice(customKeywords));
            }
            
            result = result.replace(/\{adjective\}/g, () => this.randomChoice(vocab.adjectives));
            result = result.replace(/\{noun\}/g, () => this.randomChoice(vocab.nouns));
            result = result.replace(/\{verb\}/g, () => this.randomChoice(vocab.verbs));
            result = result.replace(/\{adverb\}/g, () => this.randomChoice(vocab.adverbs));
            return result;
        };

        const opening = fillTemplate(this.randomChoice(template.openings));
        
        const stanzas = [];
        for (let i = 0; i < Math.min(template.stanzas.length, 3); i++) {
            const stanza = template.stanzas[i].map(line => fillTemplate(line));
            stanzas.push(stanza.join("\n"));
        }
        
        const closing = fillTemplate(this.randomChoice(template.closings));
        
        let poem = opening + "\n\n";
        poem += stanzas.join("\n\n") + "\n\n";
        poem += closing;

        return this.addThemeElements(poem, theme, style);
    },

    addThemeElements(poem, theme, style) {
        const themeWords = theme.split(/[，。！？、；：""''（）\s]+/).filter(w => w.length > 0);
        
        if (themeWords.length === 0) {
            return poem;
        }

        const keyWords = themeWords.slice(0, 3);
        const lines = poem.split("\n");

        const nonEmptyLines = [];
        for (let i = 0; i < lines.length; i++) {
            if (lines[i].trim().length > 0) {
                nonEmptyLines.push(i);
            }
        }

        if (nonEmptyLines.length === 0) {
            return poem;
        }

        let keywordPositions = [];
        if (nonEmptyLines.length >= 1) {
            keywordPositions.push(nonEmptyLines[Math.floor(nonEmptyLines.length * 0.1)]);
        }
        if (nonEmptyLines.length >= 2) {
            keywordPositions.push(nonEmptyLines[Math.floor(nonEmptyLines.length * 0.5)]);
        }
        if (nonEmptyLines.length >= 3) {
            keywordPositions.push(nonEmptyLines[Math.floor(nonEmptyLines.length * 0.85)]);
        }

        keywordPositions = [...new Set(keywordPositions)];

        for (let i = 0; i < Math.min(keyWords.length, keywordPositions.length); i++) {
            const lineIndex = keywordPositions[i];
            const keyword = keyWords[i];
            
            let metaphor;
            
            if (typeof WordSemantics !== 'undefined') {
                const associations = WordSemantics.getAssociations(keyword, style);
                
                const originalKeyword = keyword;
                
                const metaphorTemplates = {
                    elegant: [
                        `在{adjective}的{noun}中，${originalKeyword}如诗般流淌`,
                        `${originalKeyword}，如{adjective}的{noun}般{adverb}{verb}`,
                        `那{adjective}的{noun}，因${originalKeyword}而更加动人`,
                        `${originalKeyword}，在{adjective}的时光里{adverb}{verb}`,
                        `在{adjective}的{noun}中，${originalKeyword}闪耀着独特的光芒`
                    ],
                    heroic: [
                        `${originalKeyword}{adverb}{verb}于{adjective}的天地之间`,
                        `如{adjective}的{noun}般，${originalKeyword}{verb}着磅礴的气势`,
                        `${originalKeyword}，{adverb}{verb}在{adjective}的{noun}中`,
                        `那{adjective}的{noun}，见证着${originalKeyword}的辉煌`,
                        `${originalKeyword}{verb}着{adjective}的气概，响彻云霄`
                    ],
                    pastoral: [
                        `${originalKeyword}在{adjective}的{noun}中{adverb}{verb}`,
                        `{adverb}{verb}的${originalKeyword}，如{adjective}的{noun}般悠然`,
                        `${originalKeyword}，{adverb}{verb}在{adjective}的田园风光中`,
                        `那{adjective}的{noun}，因${originalKeyword}而更加宁静`,
                        `${originalKeyword}，在{adjective}的自然中静静{verb}`
                    ],
                    melancholy: [
                        `${originalKeyword}{adverb}{verb}在{adjective}的夜色中`,
                        `{adjective}的${originalKeyword}，{verb}着{adjective}的心事`,
                        `在{adjective}的{noun}里，${originalKeyword}{adverb}{verb}`,
                        `那{adjective}的{noun}，承载着${originalKeyword}的忧伤`,
                        `${originalKeyword}，如{adjective}的{noun}般凄婉`
                    ],
                    philosophical: [
                        `${originalKeyword}如{adjective}的{noun}，{adverb}{verb}不息`,
                        `在{adjective}的{noun}中，${originalKeyword}{verb}着深邃的思考`,
                        `${originalKeyword}，{adjective}而{adjective}，引人深思`,
                        `那{adjective}的{noun}，蕴含着${originalKeyword}的智慧`,
                        `${originalKeyword}，在{adjective}的真理中{adverb}{verb}`
                    ]
                };

                const templates = metaphorTemplates[style] || metaphorTemplates.elegant;
                metaphor = this.randomChoice(templates);
                
                metaphor = metaphor.replace(/\{adjective\}/g, () => this.randomChoice(associations.adjectives));
                metaphor = metaphor.replace(/\{noun\}/g, () => this.randomChoice(associations.nouns));
                metaphor = metaphor.replace(/\{verb\}/g, () => this.randomChoice(associations.verbs));
                metaphor = metaphor.replace(/\{adverb\}/g, () => this.randomChoice(associations.adverbs));
            } else {
                const vocab = this.styleVocab[style];
                const simplePatterns = [
                    `${keyword}，如{adjective}的{noun}般{adverb}{verb}`,
                    `在{adjective}的{noun}中，${keyword}{adverb}{verb}`,
                    `那{adjective}的{noun}，因${keyword}而动人`
                ];
                
                const pattern = this.randomChoice(simplePatterns);
                metaphor = pattern.replace(/\{adjective\}/g, () => this.randomChoice(vocab.adjectives))
                                  .replace(/\{noun\}/g, () => this.randomChoice(vocab.nouns))
                                  .replace(/\{verb\}/g, () => this.randomChoice(vocab.verbs))
                                  .replace(/\{adverb\}/g, () => this.randomChoice(vocab.adverbs));
            }

            if (lineIndex === keywordPositions[keywordPositions.length - 1]) {
                if (!metaphor.endsWith("。")) {
                    metaphor += "。";
                }
            } else {
                if (!metaphor.endsWith("，") && !metaphor.endsWith("。")) {
                    metaphor += "，";
                }
            }

            lines[lineIndex] = metaphor;
        }

        if (keyWords.length > keywordPositions.length) {
            const remainingKeywords = keyWords.slice(keywordPositions.length);
            const lastLineIndex = nonEmptyLines[nonEmptyLines.length - 1];
            
            let extraLines = "";
            for (const keyword of remainingKeywords) {
                let metaphor;
                
                if (typeof WordSemantics !== 'undefined') {
                    const associations = WordSemantics.getAssociations(keyword, style);
                    const originalKeyword = keyword;
                    
                    const extraTemplates = [
                        `${originalKeyword}，在{adjective}的{noun}中{adverb}{verb}`,
                        `那{adjective}的{noun}，因${originalKeyword}而更加{adjective}`
                    ];
                    
                    metaphor = this.randomChoice(extraTemplates);
                    metaphor = metaphor.replace(/\{adjective\}/g, () => this.randomChoice(associations.adjectives))
                                      .replace(/\{noun\}/g, () => this.randomChoice(associations.nouns))
                                      .replace(/\{verb\}/g, () => this.randomChoice(associations.verbs))
                                      .replace(/\{adverb\}/g, () => this.randomChoice(associations.adverbs));
                } else {
                    const vocab = this.styleVocab[style];
                    metaphor = `${keyword}，在{adjective}的{noun}中{adverb}{verb}`
                        .replace(/\{adjective\}/g, () => this.randomChoice(vocab.adjectives))
                        .replace(/\{noun\}/g, () => this.randomChoice(vocab.nouns))
                        .replace(/\{verb\}/g, () => this.randomChoice(vocab.verbs))
                        .replace(/\{adverb\}/g, () => this.randomChoice(vocab.adverbs));
                }
                
                if (!metaphor.endsWith("。")) {
                    metaphor += "。";
                }
                extraLines += "\n" + metaphor;
            }
            
            lines[lastLineIndex] = lines[lastLineIndex].replace(/[，。]$/, "。") + extraLines;
        }

        poem = lines.join("\n");
        
        return poem;
    },

    generateAncient(theme, style) {
        const vocab = this.styleVocab[style];
        const poemType = this.randomChoice(["jueju", "lvshi", "ci"]);
        
        if (poemType === "ci") {
            const ciPattern = this.randomChoice(this.ancientPatterns.ci.patterns);
            const lines = ciPattern.structure.map(line => {
                let result = line;
                result = result.replace(/\{adjective\}/g, () => this.randomChoice(vocab.adjectives));
                result = result.replace(/\{noun\}/g, () => this.randomChoice(vocab.nouns));
                result = result.replace(/\{verb\}/g, () => this.randomChoice(vocab.verbs));
                return result;
            });
            
            return `【${ciPattern.name}】\n\n` + lines.join("\n");
        } else {
            const pattern = poemType === "jueju" ? this.ancientPatterns.jueju : this.ancientPatterns.lvshi;
            const structure = this.randomChoice(pattern.structures);
            
            const lines = structure.map(line => {
                let result = line;
                result = result.replace(/\{adjective\}/g, () => this.randomChoice(vocab.adjectives));
                result = result.replace(/\{noun\}/g, () => this.randomChoice(vocab.nouns));
                result = result.replace(/\{verb\}/g, () => this.randomChoice(vocab.verbs));
                return result;
            });
            
            return `【${pattern.name}】\n\n` + lines.join("\n");
        }
    },

    generate(theme, type = "modern", style = "elegant") {
        if (!theme || theme.trim() === "") {
            theme = "时光流逝";
        }

        if (type === "modern") {
            return this.generateModern(theme, style);
        } else {
            return this.generateAncient(theme, style);
        }
    },

    getStyleName(style) {
        const styleNames = {
            elegant: "典雅婉约",
            heroic: "豪放雄浑",
            pastoral: "田园清新",
            melancholy: "忧郁深情",
            philosophical: "哲思隽永"
        };
        return styleNames[style] || style;
    },

    getTypeName(type) {
        const typeNames = {
            modern: "现代诗",
            ancient: "古体诗"
        };
        return typeNames[type] || type;
    }
};