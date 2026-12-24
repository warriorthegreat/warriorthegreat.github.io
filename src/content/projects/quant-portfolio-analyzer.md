---
title: 投資組合分析儀
summary: 用滾動報酬與風險指標，檢視資產配置在不同市場週期下的表現。
role: 獨立開發，使用 AI 協作
order: 1
tags: [Python, Streamlit, yfinance]
art: chart
link: https://alvin-quant-portfolio.streamlit.app/
repo: https://github.com/warriorthegreat/quant-portfolio-analyzer
---

## 想解決的問題

只看單一起點的報酬率，結果容易受進場時間影響。這個工具改用滾動視窗，觀察同一組資產在不同時期的表現。

## 做法

- **滾動報酬與勝率**：支援 1 年、3 年、5 年期，計算歷史上的正報酬機率，以及勝過大盤的機率。
- **風險指標**：夏普比率、卡瑪比率與下檔捕獲率。
- **跨國資料對齊**：台股與美股的假日不同，以前向填補對齊兩邊的交易日。
- **ETF 擂台**：並列比較兩檔標的的資產規模、殖利率與 52 週高低點。

## 使用技術

以 Streamlit 製作介面，用 Pandas 與 NumPy 處理時間序列，以 Plotly 繪圖，資料來自 yfinance。

工具久未使用時會進入休眠，開啟後可能需要按下喚醒按鈕並稍候。分析結果僅供學習參考，不是投資建議。
