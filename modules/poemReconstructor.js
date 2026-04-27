const PoemReconstructor = {
    poetStyles: {
        libai: {
            name: "李白",
            style: "豪放飘逸，浪漫主义，想象丰富，喜用夸张手法",
            vocab: {
                adjectives: ["雄浑", "豪迈", "磅礴", "壮阔", "峥嵘", "雄浑", "激昂", "壮烈", "雄健", "苍劲"],
                nouns: ["长风", "巨浪", "山河", "天地", "日月", "星辰", "江湖", "风云", "雷霆", "山岳", "沧海", "乾坤", "青天", "银河", "瀑布"],
                verbs: ["驰骋", "激荡", "呼啸", "奔腾", "纵横", "席卷", "扶摇", "搏击", "翱翔", "破浪", "直下", "奔流"],
                adverbs: ["浩浩", "滚滚", "烈烈", "昂昂", "堂堂", "巍巍", "茫茫", "苍苍", "万里", "千里"],
                openings: [
                    "君不见，",
                    "噫吁嚱，",
                    "朝辞白帝彩云间，",
                    "日照香炉生紫烟，",
                    "床前明月光，"
                ],
                closings: [
                    "千金散尽还复来。",
                    "轻舟已过万重山。",
                    "疑是银河落九天。",
                    "低头思故乡。",
                    "与尔同销万古愁。"
                ]
            },
            structures: [
                ["{opening}\n{noun}之{verb}天上来，\n{adverb}{verb}到海不复回。\n{adjective}的{noun}，{verb}着{adjective}的气概。",
                "{noun}如此{adjective}，\n{adverb}{verb}于{adjective}的天地。\n以{adjective}的{noun}，\n{verb}出{adjective}的诗章。\n{closing}"],
                ["{opening}\n{adjective}{noun}{verb}{noun}，\n{noun}{verb}{adjective}{noun}{noun}。\n{verb}{noun}{adjective}{noun}{verb}，\n{adjective}{noun}{verb}{noun}{adjective}。",
                "{noun}{adverb}{verb}，\n{adjective}而{adjective}。\n在{adjective}的{noun}中，\n{adverb}{verb}着{adjective}的思绪。\n{closing}"]
            ]
        },
        dufu: {
            name: "杜甫",
            style: "沉郁顿挫，现实主义，忧国忧民，情感深沉",
            vocab: {
                adjectives: ["沉郁", "雄浑", "悲凉", "苍茫", "凝重", "深沉", "萧瑟", "凄清", "苍凉", "悲壮"],
                nouns: ["秋风", "落木", "长江", "烽火", "家书", "广厦", "寒士", "草堂", "蜀相", "丞相", "祠庙", "松柏"],
                verbs: ["萧萧", "滚滚", "悲秋", "多病", "艰难", "苦恨", "潦倒", "感时", "恨别", "溅泪", "惊心"],
                adverbs: ["万里", "百年", "艰难", "潦倒", "不胜", "浑欲", "时时", "恰恰"],
                openings: [
                    "国破山河在，",
                    "风急天高猿啸哀，",
                    "好雨知时节，",
                    "两个黄鹂鸣翠柳，",
                    "八月秋高风怒号，"
                ],
                closings: [
                    "吾庐独破受冻死亦足！",
                    "潦倒新停浊酒杯。",
                    "家书抵万金。",
                    "门泊东吴万里船。",
                    "花重锦官城。"
                ]
            },
            structures: [
                ["{opening}\n{adjective}的{noun}在{verb}，\n{noun}如此{adjective}而{adjective}。\n感时{noun}{verb}，\n恨别{noun}{verb}。",
                "{noun}连{adverb}，\n{noun}抵{noun}。\n{adjective}的{noun}，\n{adverb}{verb}着{adjective}的心事。\n{closing}"],
                ["{opening}\n{adjective}{noun}{verb}{noun}{adjective}，\n{noun}{verb}{adjective}{noun}{noun}。\n{verb}{noun}{adjective}{noun}{verb}，\n{adjective}{noun}{verb}{noun}{adjective}。",
                "{adverb}{noun}常作客，\n{adverb}{noun}独登台。\n{adjective}{noun}{verb}{noun}，\n{adjective}{noun}{verb}{noun}。\n{closing}"]
            ]
        },
        haizi: {
            name: "海子",
            style: "纯粹质朴，充满生命热情，面朝大海的浪漫，麦地意象",
            vocab: {
                adjectives: ["幸福", "温暖", "灿烂", "纯粹", "质朴", "热情", "孤独", "忧伤", "明亮", "干净"],
                nouns: ["麦子", "麦地", "大海", "春暖花开", "明天", "幸福", "粮食", "蔬菜", "房子", "河流", "山川", "月亮"],
                verbs: ["喂马", "劈柴", "周游", "关心", "告诉", "祝福", "愿你", "面朝", "春暖花开", "打马"],
                adverbs: ["从明天起", "我只愿", "愿你", "陌生人", "我也", "为你", "悄悄", "轻轻"],
                openings: [
                    "从明天起，做一个幸福的人",
                    "吃麦子长大的",
                    "春天，十个海子全都复活",
                    "目击众神死亡的草原上野花一片",
                    "我想我已经够小心翼翼的"
                ],
                closings: [
                    "我只愿面朝大海，春暖花开",
                    "只身打马过草原",
                    "你这么长久地沉睡到底是为了什么？",
                    "在黄昏时坐在地球上",
                    "明天醒来我会在哪一只鞋子里"
                ]
            },
            structures: [
                ["{opening}\n{verb}、{verb}，{verb}{noun}\n从明天起，{verb}{noun}和{noun}\n我有一所{noun}，{verb}{noun}。",
                "{verb}每一个{noun}每一个{noun}取一个{adjective}的名字\n{noun}，我也为你{verb}\n{verb}有一个{adjective}的前程\n{verb}{noun}终成眷属\n{verb}在尘世获得{adjective}\n{closing}"],
                ["{opening}\n在{noun}下端着大碗\n碗内的{noun}\n和{noun}\n一直没有声响。",
                "和你俩不一样\n在{verb}{noun}时\n我要{verb}{noun}\n\n{noun}下\n{adverb}{verb}{noun}的父亲\n身上像{verb}{noun}。\n{closing}"]
            ]
        },
        zhimo: {
            name: "徐志摩",
            style: "浪漫柔美，情感细腻，新月派代表，康桥意象",
            vocab: {
                adjectives: ["温柔", "娇羞", "甜蜜", "忧愁", "轻轻", "悄悄", "柔美", "细腻", "浪漫", "多情"],
                nouns: ["康桥", "金柳", "新娘", "柔波", "青荇", "水草", "榆荫", "清泉", "彩虹", "星辉", "笙箫", "夏虫"],
                verbs: ["轻轻的", "悄悄的", "作别", "荡漾", "招摇", "甘心", "揉碎", "沉淀", "漫溯", "满载"],
                adverbs: ["轻轻的", "悄悄的", "正如", "我", "在", "向", "满载", "在"],
                openings: [
                    "轻轻的我走了，",
                    "我是天空里的一片云，",
                    "最是那一低头的温柔，",
                    "我不知道风",
                    "假如我是一朵雪花，"
                ],
                closings: [
                    "不带走一片云彩。",
                    "在这交会时互放的光亮！",
                    "沙扬娜拉！",
                    "甜美是梦里的光辉。",
                    "这地面上有我的方向！"
                ]
            },
            structures: [
                ["{opening}\n正如我{adverb}{verb}；\n我{adverb}{verb}，\n{verb}西天的{noun}。",
                "那河畔的{noun}，\n是夕阳中的{noun}；\n{noun}里的{noun}，\n在我的心头{verb}。\n\n{verb}上的{noun}，\n油油的在水底{verb}；\n在{noun}的{noun}里，\n我{adverb}{verb}做一条{noun}！\n{closing}"],
                ["{opening}\n{verb}投影在你的{noun}——\n你不必讶异，\n更无须欢喜——\n在转瞬间消灭了踪影。",
                "你我相逢在{noun}的{noun}，\n你有你的，我有我的，方向；\n你记得也好，\n最好你忘掉，\n{closing}"]
            ]
        }
    },

    randomChoice(arr) {
        return arr[Math.floor(Math.random() * arr.length)];
    },

    extractKeywords(fragment) {
        const keywords = [];
        const stopWords = ["的", "了", "是", "在", "我", "有", "和", "就", "不", "人", "都", "一", "一个", "上", "也", "很", "到", "说", "要", "去", "你", "会", "着", "没有", "看", "好", "自己", "这", "那", "他", "她", "它"];
        
        const words = fragment.split(/[，。！？、；：""''（）\s]+/).filter(w => w.length > 0);
        
        for (const word of words) {
            if (!stopWords.includes(word) && word.length >= 2) {
                keywords.push(word);
            }
        }
        
        return keywords;
    },

    fillTemplate(template, vocab, fragment) {
        let result = template;
        
        result = result.replace(/\{opening\}/g, () => this.randomChoice(vocab.openings));
        result = result.replace(/\{closing\}/g, () => this.randomChoice(vocab.closings));
        result = result.replace(/\{adjective\}/g, () => this.randomChoice(vocab.adjectives));
        result = result.replace(/\{noun\}/g, () => this.randomChoice(vocab.nouns));
        result = result.replace(/\{verb\}/g, () => this.randomChoice(vocab.verbs));
        result = result.replace(/\{adverb\}/g, () => this.randomChoice(vocab.adverbs));
        
        return result;
    },

    integrateFragment(poem, fragment, poetStyle) {
        const lines = poem.split("\n").filter(line => line.trim().length > 0);
        
        if (lines.length === 0) {
            return fragment;
        }

        const keywords = this.extractKeywords(fragment);
        let bestMatchIndex = 0;
        let bestMatchScore = 0;

        for (let i = 0; i < lines.length; i++) {
            let score = 0;
            for (const keyword of keywords) {
                if (lines[i].includes(keyword)) {
                    score++;
                }
            }
            if (score > bestMatchScore) {
                bestMatchScore = score;
                bestMatchIndex = i;
            }
        }

        const insertPosition = Math.min(bestMatchIndex + 1, lines.length);
        
        if (fragment.includes("。") || fragment.includes("！") || fragment.includes("？")) {
            lines.splice(insertPosition, 0, fragment);
        } else {
            lines.splice(insertPosition, 0, fragment + "，");
        }

        return lines.join("\n");
    },

    reconstruct(fragment, type = "modern", style = "elegant", poetId = null) {
        if (poetId && poetId !== "") {
            const poet = this.poetStyles[poetId];
            if (poet) {
                return this.reconstructWithPoetStyle(fragment, type, style, poet);
            }
        }

        return this.reconstructWithStyle(fragment, type, style);
    },

    reconstructWithPoetStyle(fragment, type, style, poet) {
        const structure = this.randomChoice(poet.structures);
        let poem = "";

        for (const template of structure) {
            poem += this.fillTemplate(template, poet.vocab, fragment) + "\n\n";
        }

        poem = this.integrateFragment(poem, fragment, poet);
        poem = PoemGenerator.addThemeElements(poem, fragment, style);

        const title = this.generateTitle(fragment, poet);
        
        return {
            poet: poet.name,
            title: title,
            poem: poem.trim(),
            style: poet.style,
            type: type === "modern" ? "现代诗" : "古体诗",
            preference: PoemGenerator.getStyleName(style)
        };
    },

    reconstructWithStyle(fragment, type, style) {
        if (type === "modern") {
            const poem = PoemGenerator.generate(fragment, type, style);
            return {
                poet: "佚名",
                title: this.generateSimpleTitle(fragment),
                poem: poem,
                style: PoemGenerator.getStyleName(style),
                type: "现代诗",
                preference: PoemGenerator.getStyleName(style)
            };
        } else {
            const poem = PoemGenerator.generate(fragment, type, style);
            return {
                poet: "佚名",
                title: this.generateSimpleTitle(fragment),
                poem: poem,
                style: PoemGenerator.getStyleName(style),
                type: "古体诗",
                preference: PoemGenerator.getStyleName(style)
            };
        }
    },

    reconstructWithDefault(fragment) {
        return this.reconstructWithStyle(fragment, "modern", "elegant");
    },

    generateTitle(fragment, poet) {
        const keywords = this.extractKeywords(fragment);
        
        if (keywords.length > 0) {
            const mainKeyword = keywords[0];
            const titles = [
                `${mainKeyword}之歌`,
                `咏${mainKeyword}`,
                `${mainKeyword}吟`,
                `题${mainKeyword}`,
                `${mainKeyword}赋`
            ];
            return this.randomChoice(titles);
        }
        
        const defaultTitles = [
            "无题",
            "偶成",
            "即兴",
            "感怀",
            "抒怀"
        ];
        
        return this.randomChoice(defaultTitles);
    },

    generateSimpleTitle(fragment) {
        const keywords = this.extractKeywords(fragment);
        
        if (keywords.length > 0) {
            return `${keywords[0]}…`;
        }
        
        return "无题";
    },

    getPoetInfo(poetId) {
        const poet = this.poetStyles[poetId];
        if (!poet) {
            return null;
        }
        return {
            name: poet.name,
            style: poet.style
        };
    },

    getAllPoets() {
        return Object.keys(this.poetStyles).map(id => ({
            id,
            name: this.poetStyles[id].name,
            style: this.poetStyles[id].style
        }));
    }
};