'use client'

import { Match } from '@/app/page'

interface MatchCardProps {
  match: Match
  onPrediction: (matchId: number, prediction: 'home' | 'draw' | 'away') => void
}

export default function MatchCard({ match, onPrediction }: MatchCardProps) {
  return (
    <div className="match-card">
      <div className="match-header">
        <span className="match-number">試合 {match.id}</span>
        <span className="match-date">{match.date}</span>
      </div>
      <div className="match-teams">
        <div className="team">{match.homeTeam}</div>
        <div className="vs">VS</div>
        <div className="team">{match.awayTeam}</div>
      </div>
      <div className="prediction-buttons">
        <button
          className={`prediction-btn home ${match.prediction === 'home' ? 'selected' : ''}`}
          onClick={() => onPrediction(match.id, 'home')}
        >
          ホーム勝利
        </button>
        <button
          className={`prediction-btn draw ${match.prediction === 'draw' ? 'selected' : ''}`}
          onClick={() => onPrediction(match.id, 'draw')}
        >
          引き分け
        </button>
        <button
          className={`prediction-btn away ${match.prediction === 'away' ? 'selected' : ''}`}
          onClick={() => onPrediction(match.id, 'away')}
        >
          アウェイ勝利
        </button>
      </div>
    </div>
  )
}

