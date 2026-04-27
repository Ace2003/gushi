const WordSemantics = {
    vocabulary: {
        english: {
            meaning: "英语、英国的、英式的",
            category: "language",
            associations: {
                elegant: {
                    nouns: ["英伦", "康桥", "泰晤士河", "牛津", "剑桥", "雾都", "下午茶", "绅士", "淑女", "莎士比亚"],
                    verbs: ["吟诵", "品味", "漫步", "倾听", "感受", "沉醉", "邂逅", "交织"],
                    adjectives: ["优雅", "古典", "浪漫", "温润", "沉静", "悠远", "典雅", "深邃"],
                    metaphors: [
                        (word) => `${word}如优雅的诗篇，流淌在时光的长河`,
                        (word) => `在${word}的韵律中，感受英伦的浪漫`,
                        (word) => `${word}如康桥的柔波，轻轻荡漾在心田`,
                        (word) => `那${word}的旋律，如莎士比亚的十四行诗`
                    ]
                },
                heroic: {
                    nouns: ["英伦", "帝国", "舰队", "荣耀", "历史", "传奇", "英雄", "史诗"],
                    verbs: ["驰骋", "激荡", "呼啸", "奔腾", "纵横", "席卷", "搏击"],
                    adjectives: ["雄浑", "豪迈", "磅礴", "壮阔", "峥嵘", "激昂", "壮烈"],
                    metaphors: [
                        (word) => `${word}如历史的洪流，奔腾不息`,
                        (word) => `在${word}的史诗中，感受英雄的气概`,
                        (word) => `${word}如帝国的号角，响彻云霄`,
                        (word) => `那${word}的气魄，如英伦的传奇`
                    ]
                },
                pastoral: {
                    nouns: ["英伦", "乡村", "牧场", "花海", "田野", "溪流", "森林", "草地"],
                    verbs: ["漫步", "徜徉", "嬉戏", "欢唱", "流淌", "飘散", "摇曳"],
                    adjectives: ["清新", "自然", "淳朴", "恬淡", "悠然", "闲适", "青翠"],
                    metaphors: [
                        (word) => `${word}如田园的诗篇，轻轻吟唱`,
                        (word) => `在${word}的田野中，感受乡村的宁静`,
                        (word) => `${word}如英伦的牧场，悠然自得`,
                        (word) => `那${word}的气息，如乡村的清风`
                    ]
                },
                melancholy: {
                    nouns: ["英伦", "雾都", "阴雨", "黄昏", "孤寂", "离别", "乡愁", "回忆"],
                    verbs: ["飘落", "摇曳", "闪烁", "飘散", "零落", "低泣", "萦绕"],
                    adjectives: ["忧郁", "惆怅", "凄清", "寂寥", "落寞", "忧伤", "悲凉"],
                    metaphors: [
                        (word) => `${word}如雾都的阴雨，轻轻飘落`,
                        (word) => `在${word}的黄昏中，感受英伦的忧郁`,
                        (word) => `${word}如离别的愁绪，萦绕心头`,
                        (word) => `那${word}的忧伤，如雨雾般朦胧`
                    ]
                },
                philosophical: {
                    nouns: ["英伦", "哲学", "思辨", "真理", "智慧", "思想", "理性", "永恒"],
                    verbs: ["流淌", "流转", "轮回", "变幻", "消逝", "沉思", "追寻"],
                    adjectives: ["深邃", "悠远", "苍茫", "永恒", "无常", "玄妙", "静默"],
                    metaphors: [
                        (word) => `${word}如哲学的长河，流淌不息`,
                        (word) => `在${word}的思辨中，追寻真理的光芒`,
                        (word) => `${word}如智慧的灯塔，照亮前行的道路`,
                        (word) => `那${word}的深邃，如英伦的哲学传统`
                    ]
                }
            }
        },
        hacker: {
            meaning: "黑客、计算机安全专家、技术探索者",
            category: "technology",
            associations: {
                elegant: {
                    nouns: ["代码", "网络", "程序", "算法", "逻辑", "数字", "虚拟", "系统"],
                    verbs: ["编写", "探索", "构建", "分析", "优化", "突破", "创造", "解码"],
                    adjectives: ["优雅", "精妙", "简洁", "高效", "流畅", "智慧", "精巧", "深邃"],
                    metaphors: [
                        (word) => `${word}如优雅的代码，在数字的世界中流淌`,
                        (word) => `在${word}的逻辑中，感受技术的精妙`,
                        (word) => `${word}如虚拟的诗篇，在网络空间中吟唱`,
                        (word) => `那${word}的智慧，如算法的优雅`
                    ]
                },
                heroic: {
                    nouns: ["代码", "网络", "系统", "安全", "防护", "攻击", "防御", "堡垒"],
                    verbs: ["突破", "守护", "攻击", "防御", "席卷", "搏击", "驰骋", "激荡"],
                    adjectives: ["雄浑", "豪迈", "磅礴", "壮阔", "凌厉", "激昂", "无畏"],
                    metaphors: [
                        (word) => `${word}如网络的战士，在数字战场上驰骋`,
                        (word) => `在${word}的攻防中，感受技术的磅礴`,
                        (word) => `${word}如代码的勇士，突破重重防线`,
                        (word) => `那${word}的气魄，如系统的守护`
                    ]
                },
                pastoral: {
                    nouns: ["代码", "网络", "程序", "数字", "算法", "逻辑", "数据", "信息"],
                    verbs: ["漫步", "徜徉", "构建", "整理", "优化", "创造", "探索"],
                    adjectives: ["清新", "自然", "简洁", "有序", "和谐", "流畅", "宁静"],
                    metaphors: [
                        (word) => `${word}如代码的田园，在数字世界中悠然`,
                        (word) => `在${word}的逻辑中，感受程序的和谐`,
                        (word) => `${word}如数据的溪流，静静流淌`,
                        (word) => `那${word}的宁静，如算法的优美`
                    ]
                },
                melancholy: {
                    nouns: ["代码", "漏洞", "崩溃", "错误", "失败", "孤独", "深夜", "挑战"],
                    verbs: ["修复", "调试", "挣扎", "坚持", "思考", "寻找", "突破"],
                    adjectives: ["忧郁", "惆怅", "孤独", "疲惫", "执着", "坚持", "艰难"],
                    metaphors: [
                        (word) => `${word}如深夜的代码，在孤独中闪烁`,
                        (word) => `在${word}的调试中，感受技术的挑战`,
                        (word) => `${word}如错误的提示，在屏幕上闪烁`,
                        (word) => `那${word}的孤独，如程序员的深夜`
                    ]
                },
                philosophical: {
                    nouns: ["代码", "逻辑", "算法", "真理", "智慧", "思想", "系统", "永恒"],
                    verbs: ["思考", "探索", "构建", "理解", "创造", "追寻", "领悟"],
                    adjectives: ["深邃", "悠远", "玄妙", "智慧", "理性", "逻辑", "深刻"],
                    metaphors: [
                        (word) => `${word}如逻辑的哲学，在代码中流淌`,
                        (word) => `在${word}的算法中，追寻计算的真理`,
                        (word) => `${word}如系统的思想，构建数字的世界`,
                        (word) => `那${word}的深邃，如编程的哲学`
                    ]
                }
            }
        },
        security: {
            meaning: "安全、保护、防护",
            category: "technology",
            associations: {
                elegant: {
                    nouns: ["防护", "加密", "证书", "密钥", "防火墙", "安全", "信任", "守护"],
                    verbs: ["守护", "加密", "验证", "授权", "保护", "确保", "加固", "监控"],
                    adjectives: ["安全", "可靠", "稳固", "优雅", "简洁", "高效", "智慧", "严密"],
                    metaphors: [
                        (word) => `${word}如优雅的护盾，守护数字的世界`,
                        (word) => `在${word}的防护中，感受安全的优雅`,
                        (word) => `${word}如加密的诗篇，在网络空间中守护`,
                        (word) => `那${word}的智慧，如安全的守护`
                    ]
                },
                heroic: {
                    nouns: ["防护", "堡垒", "城墙", "盾牌", "防线", "卫士", "守护", "安全"],
                    verbs: ["守护", "防御", "抵御", "守护", "巩固", "强化", "坚守", "保护"],
                    adjectives: ["雄浑", "稳固", "坚实", "强大", "无畏", "坚定", "壮阔"],
                    metaphors: [
                        (word) => `${word}如坚固的堡垒，守护网络的安全`,
                        (word) => `在${word}的防线中，感受守护的雄浑`,
                        (word) => `${word}如盾牌的守护，抵御恶意的攻击`,
                        (word) => `那${word}的坚定，如安全的守护`
                    ]
                },
                pastoral: {
                    nouns: ["安全", "守护", "防护", "信任", "和谐", "稳定", "秩序", "平静"],
                    verbs: ["守护", "维护", "保障", "保持", "监控", "管理", "保护"],
                    adjectives: ["安全", "稳定", "和谐", "有序", "平静", "安宁", "可靠"],
                    metaphors: [
                        (word) => `${word}如安全的田园，在数字世界中平静`,
                        (word) => `在${word}的守护中，感受网络的安宁`,
                        (word) => `${word}如信任的守护，构建和谐的环境`,
                        (word) => `那${word}的稳定，如安全的守护`
                    ]
                },
                melancholy: {
                    nouns: ["漏洞", "威胁", "风险", "隐患", "危机", "危险", "漏洞", "挑战"],
                    verbs: ["修复", "检测", "防范", "应对", "处理", "监控", "预警"],
                    adjectives: ["危险", "脆弱", "风险", "紧张", "担忧", "警惕", "不安"],
                    metaphors: [
                        (word) => `${word}如隐藏的威胁，在网络中潜伏`,
                        (word) => `在${word}的风险中，感受安全的挑战`,
                        (word) => `${word}如漏洞的警示，提醒我们警惕`,
                        (word) => `那${word}的危险，如安全的隐患`
                    ]
                },
                philosophical: {
                    nouns: ["安全", "信任", "隐私", "自由", "平衡", "伦理", "责任", "智慧"],
                    verbs: ["思考", "探索", "理解", "追求", "平衡", "守护", "追寻"],
                    adjectives: ["深邃", "复杂", "辩证", "智慧", "理性", "伦理", "深刻"],
                    metaphors: [
                        (word) => `${word}如安全的哲学，在数字世界中思考`,
                        (word) => `在${word}的伦理中，追寻隐私与自由的平衡`,
                        (word) => `${word}如信任的哲学，构建安全的世界`,
                        (word) => `那${word}的深邃，如安全的思考`
                    ]
                }
            }
        },
        china: {
            meaning: "中国、中华、瓷器",
            category: "culture",
            associations: {
                elegant: {
                    nouns: ["华夏", "神州", "中华", "黄河", "长江", "长城", "故宫", "西湖"],
                    verbs: ["流淌", "屹立", "承载", "传承", "孕育", "见证", "绵延", "辉映"],
                    adjectives: ["典雅", "雄浑", "悠远", "壮丽", "灿烂", "辉煌", "古老", "现代"],
                    metaphors: [
                        (word) => `${word}如雄浑的诗篇，在历史长河中流淌`,
                        (word) => `在${word}的大地上，感受五千年的文明`,
                        (word) => `${word}如巍峨的长城，屹立在世界的东方`,
                        (word) => `那${word}的辉煌，如华夏的荣耀`
                    ]
                }
            }
        }
    },

    defaultAssociations: {
        elegant: {
            nouns: ["诗意", "意境", "情感", "思绪", "心灵", "时光", "岁月", "梦想"],
            verbs: ["流淌", "萦绕", "舞动", "轻吟", "浅唱", "沉醉", "感悟", "追寻"],
            adjectives: ["优雅", "柔美", "轻盈", "清雅", "温婉", "细腻", "淡雅", "悠远"],
            metaphors: [
                (word) => `${word}如优雅的诗篇，在时光中流淌`,
                (word) => `在${word}的意境中，感受心灵的悸动`,
                (word) => `${word}如柔美的旋律，轻轻回荡`,
                (word) => `那${word}的气息，如诗意的芬芳`
            ]
        },
        heroic: {
            nouns: ["天地", "山河", "风云", "日月", "星辰", "江湖", "山海", "乾坤"],
            verbs: ["驰骋", "激荡", "呼啸", "奔腾", "纵横", "席卷", "搏击", "翱翔"],
            adjectives: ["雄浑", "豪迈", "磅礴", "壮阔", "峥嵘", "激昂", "壮烈", "苍劲"],
            metaphors: [
                (word) => `${word}如雄浑的史诗，在天地间回荡`,
                (word) => `在${word}的气魄中，感受英雄的情怀`,
                (word) => `${word}如奔腾的江河，一往无前`,
                (word) => `那${word}的壮阔，如山河的气势`
            ]
        },
        pastoral: {
            nouns: ["田园", "山水", "自然", "风光", "田野", "乡村", "溪流", "山林"],
            verbs: ["漫步", "徜徉", "嬉戏", "欢唱", "流淌", "飘散", "摇曳", "轻拂"],
            adjectives: ["清新", "自然", "淳朴", "恬淡", "悠然", "闲适", "青翠", "澄澈"],
            metaphors: [
                (word) => `${word}如清新的田园，在自然中绽放`,
                (word) => `在${word}的风光中，感受乡村的宁静`,
                (word) => `${word}如悠然的山水，静静流淌`,
                (word) => `那${word}的淳朴，如田园的诗意`
            ]
        },
        melancholy: {
            nouns: ["思绪", "情感", "回忆", "离别", "乡愁", "孤独", "忧郁", "惆怅"],
            verbs: ["萦绕", "飘落", "摇曳", "闪烁", "飘散", "零落", "低泣", "流淌"],
            adjectives: ["忧郁", "惆怅", "凄清", "寂寥", "落寞", "忧伤", "悲凉", "凄婉"],
            metaphors: [
                (word) => `${word}如忧郁的诗篇，在心中流淌`,
                (word) => `在${word}的回忆中，感受离别的惆怅`,
                (word) => `${word}如飘落的秋叶，轻轻摇曳`,
                (word) => `那${word}的忧伤，如雨雾般朦胧`
            ]
        },
        philosophical: {
            nouns: ["时光", "岁月", "生命", "存在", "真理", "智慧", "思想", "永恒"],
            verbs: ["流淌", "流转", "轮回", "变幻", "消逝", "沉思", "追寻", "感悟"],
            adjectives: ["深邃", "悠远", "苍茫", "永恒", "无常", "玄妙", "静默", "淡然"],
            metaphors: [
                (word) => `${word}如深邃的哲学，在时光中流淌`,
                (word) => `在${word}的思考中，追寻生命的真理`,
                (word) => `${word}如永恒的星辰，静静闪烁`,
                (word) => `那${word}的悠远，如岁月的沉思`
            ]
        }
    },

    getWordInfo(word) {
        const lowerWord = word.toLowerCase();
        
        if (this.vocabulary[lowerWord]) {
            return this.vocabulary[lowerWord];
        }
        
        for (const [key, value] of Object.entries(this.vocabulary)) {
            if (lowerWord.includes(key) || key.includes(lowerWord)) {
                return value;
            }
        }
        
        return null;
    },

    getAssociations(word, style) {
        const wordInfo = this.getWordInfo(word);
        
        if (wordInfo && wordInfo.associations && wordInfo.associations[style]) {
            return {
                ...wordInfo.associations[style],
                meaning: wordInfo.meaning,
                category: wordInfo.category
            };
        }
        
        return {
            ...this.defaultAssociations[style],
            meaning: word,
            category: "unknown"
        };
    },

    getMetaphor(word, style) {
        const wordInfo = this.getWordInfo(word);
        
        if (wordInfo && wordInfo.associations && wordInfo.associations[style]) {
            const metaphors = wordInfo.associations[style].metaphors;
            return this.randomChoice(metaphors)(word);
        }
        
        const metaphors = this.defaultAssociations[style].metaphors;
        return this.randomChoice(metaphors)(word);
    },

    randomChoice(arr) {
        return arr[Math.floor(Math.random() * arr.length)];
    },

    isChineseWord(word) {
        const chinesePattern = /[\u4e00-\u9fa5]/;
        return chinesePattern.test(word);
    },

    isEnglishWord(word) {
        const englishPattern = /^[a-zA-Z]+$/;
        return englishPattern.test(word);
    },

    detectLanguage(text) {
        const chineseCount = (text.match(/[\u4e00-\u9fa5]/g) || []).length;
        const englishCount = (text.match(/[a-zA-Z]/g) || []).length;
        
        if (chineseCount > englishCount) {
            return "chinese";
        } else if (englishCount > chineseCount) {
            return "english";
        }
        return "mixed";
    }
};