import React from 'react'
import { Doughnut } from 'react-chartjs-2'
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js'
ChartJS.register(ArcElement, Tooltip, Legend)

export default function AdherenceChart({ stats }) {
  const data = {
    labels: ['Taken', 'Missed', 'Other'],
    datasets: [{
      data: [stats.taken, stats.missed, Math.max(stats.scheduled - stats.taken - stats.missed, 0)],
      backgroundColor: ['#2e7d32', '#c62828', '#1565c0']
    }]
  }
  return <Doughnut data={data} />
}
