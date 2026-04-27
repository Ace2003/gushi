const PoemAnalyzer = {
    positiveComments: {
        structure: [
            "诗歌结构严谨，段落之间过渡自然，体现了良好的节奏感。",
            "层次分明，起承转合得当，展现了诗人对诗歌结构的把控能力。",
            "首尾呼应，中间部分层层递进，形成了完整的情感脉络。",
            "结构简洁而不失深意，每一节都有其独特的功能和价值。"
        ],
        imagery: [
            "意象丰富而生动，如同一幅幅精美的画卷在读者眼前展开。",
            "诗人运用了精妙的意象，将抽象的情感具象化，增强了诗歌的感染力。",
            "意象选择独具匠心，既有传统的韵味，又不乏现代的创新。",
            "意象之间的组合巧妙，形成了独特的意境和氛围。"
        ],
        language: [
            "语言简练而富有表现力，每一个字都经过精心推敲。",
            "用词精准，遣词造句体现了深厚的文学功底。",
            "语言风格统一而独特，既有古典的雅致，又有现代的清新。",
            "句式长短错落，节奏明快，读起来朗朗上口。"
        ],
        emotion: [
            "情感真挚动人，能够引起读者的共鸣。",
            "情感表达细腻入微，展现了诗人敏感的内心世界。",
            "情感层次丰富，从平静到澎湃，展现了完整的情感变化。",
            "情感表达含蓄而深沉，给读者留下了丰富的想象空间。"
        ],
        theme: [
            "主题深刻，具有普遍的人生意义和价值。",
            "主题选择独到，展现了诗人对生活独特的感悟和思考。",
            "主题表达层层递进，从具体到抽象，富有哲理意味。",
            "主题与意象完美结合，使诗歌具有更深远的意境。"
        ],
        rhythm: [
            "节奏感强，韵律和谐，读起来富有音乐美。",
            "节奏变化自如，与情感表达相得益彰。",
            "韵律运用得当，增强了诗歌的感染力和记忆点。",
            "节奏疏密有致，形成了独特的韵律美。"
        ]
    },

    criticalComments: {
        structure: [
            "结构略显松散，段落之间的过渡可以更加自然流畅。",
            "层次不够分明，读者可能需要花费更多精力来理解诗人的思路。",
            "首尾呼应不够明显，整体结构可以更加完整统一。",
            "某些段落显得有些突兀，缺乏必要的铺垫和过渡。"
        ],
        imagery: [
            "意象略显陈旧，缺乏新鲜感和创新性。",
            "某些意象的选择与主题的关联性不够紧密。",
            "意象之间的组合略显生硬，未能形成有机的整体。",
            "意象过于抽象，读者可能难以产生共鸣。"
        ],
        language: [
            "语言略显平淡，缺乏足够的表现力和感染力。",
            "某些用词略显生硬，未能达到最佳的表达效果。",
            "句式变化较少，整体节奏略显单调。",
            "语言风格不够统一，某些地方显得有些突兀。"
        ],
        emotion: [
            "情感表达略显直接，缺乏必要的含蓄和留白。",
            "情感层次不够丰富，整体感觉略显单薄。",
            "情感表达不够自然，某些地方显得有些刻意。",
            "情感与意象的结合不够紧密，未能形成有机的整体。"
        ],
        theme: [
            "主题表达不够深入，停留在表面层次。",
            "主题与意象的结合不够紧密，未能形成独特的意境。",
            "主题选择略显普通，缺乏独特的视角和感悟。",
            "主题表达不够集中，某些地方显得有些分散。"
        ],
        rhythm: [
            "节奏感不够明显，整体略显平淡。",
            "韵律运用不够得当，未能增强诗歌的感染力。",
            "节奏变化不够丰富，整体略显单调。",
            "韵律与情感的结合不够紧密，未能形成有机的整体。"
        ]
    },

    suggestions: {
        general: [
            "建议在保持现有风格的基础上，增加一些创新元素，使诗歌更具个性。",
            "可以尝试不同的结构方式，让诗歌的层次更加分明。",
            "建议加强意象与主题的关联性，使诗歌的意境更加深远。",
            "可以尝试不同的语言风格，让诗歌的表现力更加丰富。"
        ],
        modern: [
            "现代诗更注重情感的自由表达，可以尝试打破传统的格律限制。",
            "可以运用更多现代的意象和词汇，使诗歌更具时代感。",
            "建议加强诗歌的节奏感和韵律美，使现代诗更具可读性。",
            "可以尝试更多的结构形式，如散文诗、阶梯诗等。"
        ],
        ancient: [
            "古体诗注重格律和韵律，建议在押韵和平仄方面更加严谨。",
            "可以运用更多传统的意象和典故，使诗歌更具古典韵味。",
            "建议加强诗歌的对仗和呼应，使结构更加完整。",
            "可以尝试不同的词牌和格律，展现古典诗歌的多样性。"
        ]
    },

    analyzePoem(poem, type = "modern") {
        const analysis = {
            overall: "",
            strengths: [],
            weaknesses: [],
            suggestions: []
        };

        const lines = poem.split("\n").filter(line => line.trim().length > 0);
        const wordCount = poem.replace(/\s/g, "").length;
        const avgLineLength = lines.length > 0 ? wordCount / lines.length : 0;

        const hasImagery = this.checkImagery(poem);
        const hasRhythm = this.checkRhythm(poem);
        const hasEmotion = this.checkEmotion(poem);
        const hasStructure = this.checkStructure(lines);

        const positiveCategories = [];
        if (hasStructure) positiveCategories.push("structure");
        if (hasImagery) positiveCategories.push("imagery");
        if (hasRhythm) positiveCategories.push("rhythm");
        if (hasEmotion) positiveCategories.push("emotion");
        positiveCategories.push("language");
        positiveCategories.push("theme");

        const selectedPositives = this.randomSelection(positiveCategories, 2);
        for (const category of selectedPositives) {
            analysis.strengths.push(this.randomChoice(this.positiveComments[category]));
        }

        const negativeCategories = [];
        if (!hasStructure) negativeCategories.push("structure");
        if (!hasImagery) negativeCategories.push("imagery");
        if (!hasRhythm) negativeCategories.push("rhythm");
        if (!hasEmotion) negativeCategories.push("emotion");
        if (avgLineLength > 15 || avgLineLength < 5) negativeCategories.push("language");

        if (negativeCategories.length === 0) {
            negativeCategories.push(...this.randomSelection(["structure", "imagery", "language", "emotion", "theme"], 2));
        }

        const selectedNegatives = this.randomSelection(negativeCategories, 2);
        for (const category of selectedNegatives) {
            analysis.weaknesses.push(this.randomChoice(this.criticalComments[category]));
        }

        analysis.suggestions.push(...this.randomSelection(this.suggestions.general, 1));
        if (type === "modern") {
            analysis.suggestions.push(...this.randomSelection(this.suggestions.modern, 1));
        } else {
            analysis.suggestions.push(...this.randomSelection(this.suggestions.ancient, 1));
        }

        analysis.overall = this.generateOverallEvaluation(analysis.strengths.length, analysis.weaknesses.length);

        return analysis;
    },

    checkImagery(poem) {
        const imageryWords = ["月", "云", "风", "雨", "雪", "霜", "花", "草", "树", "山", "水", "星", "日", "光", "影", "梦", "心", "情", "思", "念"];
        for (const word of imageryWords) {
            if (poem.includes(word)) {
                return true;
            }
        }
        return false;
    },

    checkRhythm(poem) {
        const lines = poem.split("\n").filter(line => line.trim().length > 0);
        if (lines.length < 2) return false;

        const lineLengths = lines.map(line => line.trim().length);
        const avgLength = lineLengths.reduce((a, b) => a + b, 0) / lineLengths.length;

        const similarLength = lineLengths.every(len => Math.abs(len - avgLength) < 5);
        return similarLength && avgLength >= 4 && avgLength <= 12;
    },

    checkEmotion(poem) {
        const emotionWords = ["爱", "情", "思", "念", "愁", "悲", "喜", "忧", "恨", "怨", "恋", "盼", "望", "忆", "梦"];
        for (const word of emotionWords) {
            if (poem.includes(word)) {
                return true;
            }
        }
        return false;
    },

    checkStructure(lines) {
        if (lines.length < 3) return false;

        const emptyLines = [];
        for (let i = 0; i < lines.length; i++) {
            if (lines[i].trim() === "") {
                emptyLines.push(i);
            }
        }

        return emptyLines.length >= 2 || lines.length >= 8;
    },

    generateOverallEvaluation(strengthCount, weaknessCount) {
        if (strengthCount > weaknessCount) {
            const positiveEvaluations = [
                "这是一首相当优秀的诗歌作品，展现了诗人扎实的文学功底和独特的创作风格。诗歌在多个方面都表现出色，值得细细品味。",
                "整体而言，这首诗歌具有较高的艺术价值。诗人对意象、语言和情感的把控都相当到位，给读者留下了深刻的印象。",
                "这首诗歌展现了诗人良好的创作能力。结构、意象、语言等方面都有可圈可点之处，是一首值得一读的作品。"
            ];
            return this.randomChoice(positiveEvaluations);
        } else if (strengthCount < weaknessCount) {
            const moderateEvaluations = [
                "这首诗歌有其独特之处，但也存在一些可以改进的地方。整体而言，这是一首中规中矩的作品，有提升的空间。",
                "诗歌在某些方面表现不错，但整体还有待完善。如果能在结构、意象或语言方面加以改进，作品的质量会更高。",
                "这首诗歌展现了一定的创作潜力，但在多个方面还有提升的空间。通过不断的练习和改进，可以创作出更好的作品。"
            ];
            return this.randomChoice(moderateEvaluations);
        } else {
            const balancedEvaluations = [
                "这首诗歌优缺点并存。在某些方面表现出色，但在其他方面还有改进的空间。整体而言，这是一首有潜力的作品。",
                "诗歌有其亮点，但也存在一些不足。如果能扬长避短，进一步打磨作品，相信会有更好的效果。",
                "这首诗歌展现了一定的创作能力，但在多个方面还有提升的空间。通过不断的练习和改进，可以创作出更优秀的作品。"
            ];
            return this.randomChoice(balancedEvaluations);
        }
    },

    randomChoice(arr) {
        return arr[Math.floor(Math.random() * arr.length)];
    },

    randomSelection(arr, count) {
        const shuffled = [...arr].sort(() => 0.5 - Math.random());
        return shuffled.slice(0, Math.min(count, shuffled.length));
    },

    formatAnalysis(analysis) {
        let result = "";

        result += "<h4>📝 整体评价</h4>\n";
        result += `<p>${analysis.overall}</p>\n\n`;

        if (analysis.strengths.length > 0) {
            result += "<h4>✨ 诗歌优点</h4>\n";
            result += "<ul>\n";
            for (const strength of analysis.strengths) {
                result += `<li>${strength}</li>\n`;
            }
            result += "</ul>\n\n";
        }

        if (analysis.weaknesses.length > 0) {
            result += "<h4>⚖️ 可改进之处</h4>\n";
            result += "<ul>\n";
            for (const weakness of analysis.weaknesses) {
                result += `<li>${weakness}</li>\n`;
            }
            result += "</ul>\n\n";
        }

        if (analysis.suggestions.length > 0) {
            result += "<h4>💡 改进建议</h4>\n";
            result += "<ul>\n";
            for (const suggestion of analysis.suggestions) {
                result += `<li>${suggestion}</li>\n`;
            }
            result += "</ul>";
        }

        return result;
    },

    analyze(poem, type = "modern") {
        const analysis = this.analyzePoem(poem, type);
        return {
            raw: analysis,
            formatted: this.formatAnalysis(analysis)
        };
    }
};