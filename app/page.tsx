'use client'

import { useState, useEffect } from 'react'
import MatchCard from '@/components/MatchCard'
import Summary from '@/components/Summary'

export interface Match {
  id: number
  date: string
  homeTeam: string
  awayTeam: string
  prediction?: 'home' | 'draw' | 'away'
}

export default function Home() {
  const [matches, setMatches] = useState<Match[]>([])
  const [loading, setLoading] = useState(true)
  const [saved, setSaved] = useState(false)

  // サンプルデータを生成（実際のアプリではAPIから取得）
  useEffect(() => {
    const sampleMatches: Match[] = [
      {
        id: 1,
        date: '2024-01-15 19:00',
        homeTeam: 'FC東京',
        awayTeam: '横浜F・マリノス',
      },
      {
        id: 2,
        date: '2024-01-15 19:30',
        homeTeam: '川崎フロンターレ',
        awayTeam: '浦和レッズ',
      },
      {
        id: 3,
        date: '2024-01-15 20:00',
        homeTeam: '鹿島アントラーズ',
        awayTeam: 'ガンバ大阪',
      },
      {
        id: 4,
        date: '2024-01-16 19:00',
        homeTeam: '名古屋グランパス',
        awayTeam: 'セレッソ大阪',
      },
      {
        id: 5,
        date: '2024-01-16 19:30',
        homeTeam: 'サンフレッチェ広島',
        awayTeam: '清水エスパルス',
      },
      {
        id: 6,
        date: '2024-01-16 20:00',
        homeTeam: '大分トリニータ',
        awayTeam: 'ベガルタ仙台',
      },
      {
        id: 7,
        date: '2024-01-17 19:00',
        homeTeam: '湘南ベルマーレ',
        awayTeam: '横浜FC',
      },
      {
        id: 8,
        date: '2024-01-17 19:30',
        homeTeam: '柏レイソル',
        awayTeam: 'FC町田ゼルビア',
      },
      {
        id: 9,
        date: '2024-01-17 20:00',
        homeTeam: 'アルビレックス新潟',
        awayTeam: '北海道コンサドーレ札幌',
      },
      {
        id: 10,
        date: '2024-01-18 19:00',
        homeTeam: 'ヴィッセル神戸',
        awayTeam: 'アビスパ福岡',
      },
      {
        id: 11,
        date: '2024-01-18 19:30',
        homeTeam: '京都サンガF.C.',
        awayTeam: 'ツエーゲン金沢',
      },
      {
        id: 12,
        date: '2024-01-18 20:00',
        homeTeam: '徳島ヴォルティス',
        awayTeam: 'モンテディオ山形',
      },
      {
        id: 13,
        date: '2024-01-19 19:00',
        homeTeam: 'レノファ山口FC',
        awayTeam: 'FC岐阜',
      },
    ]

    // ローカルストレージから保存された予想を読み込む
    const savedPredictions = localStorage.getItem('totoPredictions')
    if (savedPredictions) {
      try {
        const predictions = JSON.parse(savedPredictions)
        sampleMatches.forEach((match) => {
          if (predictions[match.id]) {
            match.prediction = predictions[match.id]
          }
        })
      } catch (e) {
        console.error('予想データの読み込みに失敗しました', e)
      }
    }

    setMatches(sampleMatches)
    setLoading(false)
  }, [])

  const handlePrediction = (matchId: number, prediction: 'home' | 'draw' | 'away') => {
    setMatches((prevMatches) =>
      prevMatches.map((match) =>
        match.id === matchId ? { ...match, prediction } : match
      )
    )
    setSaved(false)
  }

  const handleSave = () => {
    const predictions: Record<number, 'home' | 'draw' | 'away'> = {}
    matches.forEach((match) => {
      if (match.prediction) {
        predictions[match.id] = match.prediction
      }
    })

    localStorage.setItem('totoPredictions', JSON.stringify(predictions))
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const allMatchesPredicted = matches.every((match) => match.prediction)

  if (loading) {
    return (
      <div className="container">
        <div className="loading">試合データを読み込んでいます...</div>
      </div>
    )
  }

  return (
    <div className="container">
      <div className="header">
        <h1>⚽ TOTO予想アプリ</h1>
        <p>各試合の結果を予想してください</p>
      </div>

      {saved && (
        <div style={{ background: '#e8f5e9', color: '#2e7d32', padding: '15px', borderRadius: '6px', marginBottom: '20px', textAlign: 'center' }}>
          予想が保存されました！
        </div>
      )}

      <div className="match-list">
        {matches.map((match) => (
          <MatchCard
            key={match.id}
            match={match}
            onPrediction={handlePrediction}
          />
        ))}
      </div>

      <Summary matches={matches} />

      <button
        className="save-button"
        onClick={handleSave}
        disabled={!allMatchesPredicted}
      >
        {allMatchesPredicted ? '予想を保存する' : `${matches.filter(m => m.prediction).length}/${matches.length} 試合予想済み`}
      </button>
    </div>
  )
}

