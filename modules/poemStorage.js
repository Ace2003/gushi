const PoemStorage = {
    STORAGE_KEY: "poem_history",
    MAX_HISTORY: 50,

    getHistory() {
        try {
            const history = localStorage.getItem(this.STORAGE_KEY);
            return history ? JSON.parse(history) : [];
        } catch (e) {
            console.error("读取历史记录失败:", e);
            return [];
        }
    },

    saveHistory(history) {
        try {
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify(history));
            return true;
        } catch (e) {
            console.error("保存历史记录失败:", e);
            return false;
        }
    },

    addPoem(poemData) {
        const history = this.getHistory();
        const newPoem = {
            id: Date.now().toString(),
            theme: poemData.theme || "",
            poem: poemData.poem || "",
            type: poemData.type || "modern",
            style: poemData.style || "elegant",
            analysis: poemData.analysis || null,
            createdAt: new Date().toISOString()
        };

        history.unshift(newPoem);

        if (history.length > this.MAX_HISTORY) {
            history.splice(this.MAX_HISTORY);
        }

        return this.saveHistory(history);
    },

    removePoem(id) {
        const history = this.getHistory();
        const index = history.findIndex(item => item.id === id);
        
        if (index !== -1) {
            history.splice(index, 1);
            return this.saveHistory(history);
        }
        return false;
    },

    clearHistory() {
        try {
            localStorage.removeItem(this.STORAGE_KEY);
            return true;
        } catch (e) {
            console.error("清空历史记录失败:", e);
            return false;
        }
    },

    updateAnalysis(id, analysis) {
        const history = this.getHistory();
        const poem = history.find(item => item.id === id);
        
        if (poem) {
            poem.analysis = analysis;
            return this.saveHistory(history);
        }
        return false;
    },

    formatDate(isoString) {
        const date = new Date(isoString);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        const hours = String(date.getHours()).padStart(2, "0");
        const minutes = String(date.getMinutes()).padStart(2, "0");
        
        return `${year}-${month}-${day} ${hours}:${minutes}`;
    },

    getTypeLabel(type) {
        const typeMap = {
            modern: "现代诗",
            ancient: "古体诗"
        };
        return typeMap[type] || type;
    },

    getStyleLabel(style) {
        const styleMap = {
            elegant: "典雅婉约",
            heroic: "豪放雄浑",
            pastoral: "田园清新",
            melancholy: "忧郁深情",
            philosophical: "哲思隽永"
        };
        return styleMap[style] || style;
    }
};