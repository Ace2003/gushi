document.addEventListener('DOMContentLoaded', function() {
    const App = {
        currentPoem: null,
        currentPoemType: "modern",
        currentPoemStyle: "elegant",
        currentPoet: null,
        currentAnalysis: null,

        init() {
            this.bindEvents();
            this.initTabs();
            this.loadHistory();
        },

        bindEvents() {
            const navBtns = document.querySelectorAll('.nav-btn');
            navBtns.forEach(btn => {
                btn.addEventListener('click', () => this.switchTab(btn.dataset.tab));
            });

            const generateBtn = document.getElementById('generate-btn');
            generateBtn.addEventListener('click', () => this.generatePoem());

            const analyzeBtn = document.getElementById('analyze-btn');
            analyzeBtn.addEventListener('click', () => this.analyzePoem());

            const saveBtn = document.getElementById('save-btn');
            saveBtn.addEventListener('click', () => this.savePoem());

            const reconstructBtn = document.getElementById('reconstruct-btn');
            reconstructBtn.addEventListener('click', () => this.reconstructPoem());

            const clearHistoryBtn = document.getElementById('clear-history-btn');
            clearHistoryBtn.addEventListener('click', () => this.clearHistory());

            const poetBtns = document.querySelectorAll('.poet-btn');
            poetBtns.forEach(btn => {
                btn.addEventListener('click', () => this.selectPoet(btn.dataset.poet));
            });
        },

        initTabs() {
            const activeBtn = document.querySelector('.nav-btn.active');
            if (activeBtn) {
                this.switchTab(activeBtn.dataset.tab, false);
            }
        },

        switchTab(tabId, animate = true) {
            const navBtns = document.querySelectorAll('.nav-btn');
            navBtns.forEach(btn => {
                btn.classList.toggle('active', btn.dataset.tab === tabId);
            });

            const panels = document.querySelectorAll('.panel');
            panels.forEach(panel => {
                panel.classList.toggle('active', panel.id === `${tabId}-panel`);
            });

            if (tabId === 'history') {
                this.loadHistory();
            }
        },

        generatePoem() {
            const themeInput = document.getElementById('theme-input');
            const poemTypeSelect = document.getElementById('poem-type');
            const poemStyleSelect = document.getElementById('poem-style');

            const theme = themeInput.value.trim();
            const type = poemTypeSelect.value;
            const style = poemStyleSelect.value;

            this.currentPoemType = type;
            this.currentPoemStyle = style;

            const poem = PoemGenerator.generate(theme, type, style);
            this.currentPoem = poem;
            this.currentAnalysis = null;

            this.displayPoem(poem);
            this.hideAnalysis();
        },

        displayPoem(poem) {
            const poemOutput = document.getElementById('poem-output');
            poemOutput.innerHTML = `<pre>${this.escapeHtml(poem)}</pre>`;
        },

        analyzePoem() {
            if (!this.currentPoem) {
                alert('请先生成一首诗歌！');
                return;
            }

            const analysis = PoemAnalyzer.analyze(this.currentPoem, this.currentPoemType);
            this.currentAnalysis = analysis;

            this.displayAnalysis(analysis.formatted);
        },

        displayAnalysis(content) {
            const analysisSection = document.getElementById('analysis-section');
            const analysisOutput = document.getElementById('analysis-output');

            analysisOutput.innerHTML = content;
            analysisSection.classList.remove('hidden');
        },

        hideAnalysis() {
            const analysisSection = document.getElementById('analysis-section');
            analysisSection.classList.add('hidden');
        },

        savePoem() {
            if (!this.currentPoem) {
                alert('请先生成一首诗歌！');
                return;
            }

            const themeInput = document.getElementById('theme-input');
            const theme = themeInput.value.trim() || "无题";

            const poemData = {
                theme: theme,
                poem: this.currentPoem,
                type: this.currentPoemType,
                style: this.currentPoemStyle,
                analysis: this.currentAnalysis ? this.currentAnalysis.raw : null
            };

            const success = PoemStorage.addPoem(poemData);

            if (success) {
                alert('诗歌已保存到本地记录！');
            } else {
                alert('保存失败，请稍后重试。');
            }
        },

        selectPoet(poetId) {
            const poetBtns = document.querySelectorAll('.poet-btn');
            poetBtns.forEach(btn => {
                btn.classList.toggle('active', btn.dataset.poet === poetId);
            });

            this.currentPoet = poetId;
            this.displayPoemsByPoet(poetId);
        },

        displayPoemsByPoet(poetId) {
            const poemsList = document.getElementById('famous-poems-list');
            const poems = FamousPoems.getPoemsByPoet(poetId);
            const poet = FamousPoems.getPoet(poetId);

            if (poems.length === 0) {
                poemsList.innerHTML = '<p class="placeholder">暂无该诗人的作品...</p>';
                return;
            }

            let html = `<h4 style="margin-bottom: 15px; color: #8b4513;">${poet.name} - ${poet.style}</h4>`;
            
            poems.forEach((poem, index) => {
                html += `
                    <div class="poem-item" onclick="App.viewPoem('${poetId}', ${index})">
                        <h4>${poem.title}</h4>
                        <p>${this.escapeHtml(poem.content)}</p>
                        <p style="margin-top: 10px; color: #666; font-size: 0.9rem;">
                            <strong>经典片段：</strong>${this.escapeHtml(poem.fragment)}
                        </p>
                    </div>
                `;
            });

            poemsList.innerHTML = html;
        },

        viewPoem(poetId, index) {
            const poems = FamousPoems.getPoemsByPoet(poetId);
            if (poems[index]) {
                const poem = poems[index];
                alert(`【${poem.title}】\n\n${poem.content}\n\n经典片段：${poem.fragment}`);
            }
        },

        reconstructPoem() {
            const fragmentInput = document.getElementById('reconstruct-input');
            const typeSelect = document.getElementById('reconstruct-type');
            const preferenceSelect = document.getElementById('reconstruct-preference');
            const styleSelect = document.getElementById('reconstruct-style');

            const fragment = fragmentInput.value.trim();
            const type = typeSelect.value;
            const preference = preferenceSelect.value;
            const poetStyle = styleSelect.value;

            if (!fragment) {
                alert('请输入诗歌片段！');
                return;
            }

            const result = PoemReconstructor.reconstruct(fragment, type, preference, poetStyle);

            this.displayReconstructedPoem(result);
        },

        displayReconstructedPoem(result) {
            const poemsList = document.getElementById('famous-poems-list');
            
            let styleInfo = `${result.type} | ${result.preference}`;
            if (result.poet && result.poet !== "佚名") {
                styleInfo += ` | 参考${result.poet}风格`;
            }
            
            let html = `
                <div class="poem-item">
                    <h4>【重构诗歌】${result.title}</h4>
                    <p style="margin-bottom: 10px; color: #8b4513; font-size: 0.9rem;">
                        ${styleInfo}
                    </p>
                    <p>${this.escapeHtml(result.poem)}</p>
                </div>
            `;

            poemsList.innerHTML = html;
        },

        loadHistory() {
            const historyList = document.getElementById('history-list');
            const history = PoemStorage.getHistory();

            if (history.length === 0) {
                historyList.innerHTML = '<p class="placeholder">暂无创作记录...</p>';
                return;
            }

            let html = '';
            history.forEach(item => {
                const formattedDate = PoemStorage.formatDate(item.createdAt);
                const typeLabel = PoemStorage.getTypeLabel(item.type);
                const styleLabel = PoemStorage.getStyleLabel(item.style);

                html += `
                    <div class="history-item">
                        <div class="history-meta">
                            <span class="history-theme">${this.escapeHtml(item.theme)}</span>
                            <span class="history-date">${formattedDate} | ${typeLabel} | ${styleLabel}</span>
                        </div>
                        <div class="history-poem">${this.escapeHtml(item.poem)}</div>
                        ${item.analysis ? this.displayHistoryAnalysis(item.analysis) : ''}
                        <div style="margin-top: 15px; text-align: right;">
                            <button onclick="App.deleteHistory('${item.id}')" style="padding: 5px 15px; background-color: #faf8f5; border: 1px solid #c0392b; color: #c0392b; border-radius: 20px; cursor: pointer; font-size: 0.85rem;">
                                删除
                            </button>
                        </div>
                    </div>
                `;
            });

            historyList.innerHTML = html;
        },

        displayHistoryAnalysis(analysis) {
            if (!analysis) return '';

            let html = '<div style="margin-top: 15px; padding: 15px; background-color: #f5f0e6; border-radius: 8px;">';
            html += '<h5 style="color: #8b4513; margin-bottom: 10px;">📝 诗歌分析</h5>';
            html += `<p style="margin-bottom: 10px;"><strong>整体评价：</strong>${analysis.overall}</p>`;

            if (analysis.strengths && analysis.strengths.length > 0) {
                html += '<p style="margin-bottom: 5px;"><strong>✨ 优点：</strong></p>';
                html += '<ul style="margin-left: 20px; margin-bottom: 10px;">';
                analysis.strengths.forEach(s => {
                    html += `<li>${s}</li>`;
                });
                html += '</ul>';
            }

            if (analysis.weaknesses && analysis.weaknesses.length > 0) {
                html += '<p style="margin-bottom: 5px;"><strong>⚖️ 不足：</strong></p>';
                html += '<ul style="margin-left: 20px; margin-bottom: 10px;">';
                analysis.weaknesses.forEach(w => {
                    html += `<li>${w}</li>`;
                });
                html += '</ul>';
            }

            if (analysis.suggestions && analysis.suggestions.length > 0) {
                html += '<p style="margin-bottom: 5px;"><strong>💡 建议：</strong></p>';
                html += '<ul style="margin-left: 20px;">';
                analysis.suggestions.forEach(s => {
                    html += `<li>${s}</li>`;
                });
                html += '</ul>';
            }

            html += '</div>';
            return html;
        },

        deleteHistory(id) {
            if (confirm('确定要删除这条记录吗？')) {
                PoemStorage.removePoem(id);
                this.loadHistory();
            }
        },

        clearHistory() {
            if (confirm('确定要清空所有创作记录吗？此操作不可恢复！')) {
                PoemStorage.clearHistory();
                this.loadHistory();
            }
        },

        escapeHtml(text) {
            const div = document.createElement('div');
            div.textContent = text;
            return div.innerHTML;
        }
    };

    window.App = App;
    App.init();
});