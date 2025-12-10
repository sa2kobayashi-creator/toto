'use client'

import { Match } from '@/app/page'

interface SummaryProps {
  matches: Match[]
}

export default function Summary({ matches }: SummaryProps) {
  const totalMatches = matches.length
  const predictedMatches = matches.filter((m) => m.prediction).length
  const homeWins = matches.filter((m) => m.prediction === 'home').length
  const draws = matches.filter((m) => m.prediction === 'draw').length
  const awayWins = matches.filter((m) => m.prediction === 'away').length

  return (
    <div className="summary">
      <h2>予想サマリー</h2>
      <div className="summary-stats">
        <div className="stat-item">
          <div className="stat-label">予想済み試合数</div>
          <div className="stat-value">{predictedMatches} / {totalMatches}</div>
        </div>
        <div className="stat-item">
          <div className="stat-label">ホーム勝利</div>
          <div className="stat-value" style={{ color: '#4caf50' }}>{homeWins}</div>
        </div>
        <div className="stat-item">
          <div className="stat-label">引き分け</div>
          <div className="stat-value" style={{ color: '#ff9800' }}>{draws}</div>
        </div>
        <div className="stat-item">
          <div className="stat-label">アウェイ勝利</div>
          <div className="stat-value" style={{ color: '#2196f3' }}>{awayWins}</div>
        </div>
      </div>
    </div>
  )
}

