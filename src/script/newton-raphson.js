import { ref, onMounted, watch } from 'vue'
import { evaluate, derivative } from 'mathjs'
import Chart from 'chart.js/auto'

export default {
  setup() {
    const funcion = ref('')
    const derivada = ref('')
    const x0 = ref()
    const precision = ref(5)
    const digitosRepetidos = ref(5)
    const resultados = ref([])
    const chartCanvas = ref(null)
    let chartInstance = null

    function cuatroDigitosIguales(a, b, digitos) {
      return a.toFixed(digitos) === b.toFixed(digitos)
    }

    function calcular() {
      resultados.value = []
      let x = x0.value
      let fDerivada = derivada.value

      for (let i = 0; i < 50; i++) {
        let fx = evaluate(funcion.value, { x })
        let fpx = evaluate(fDerivada, { x })

        let xNuevo = x - fx / fpx
        let error = Math.abs(xNuevo - x)

        resultados.value.push({ x: xNuevo, error })

        if (
          i > 0 &&
          cuatroDigitosIguales(xNuevo, resultados.value[i - 1].x, digitosRepetidos.value)
        ) {
          break
        }

        x = xNuevo
      }

      updateChart()
    }

    function updateChart() {
      if (!resultados.value.length || !chartCanvas.value) return

      const xValues = resultados.value.map(res => res.x)
      const minX = Math.min(...xValues) - 1
      const maxX = Math.max(...xValues) + 1
      const step = (maxX - minX) / 200

      const functionPoints = []
      for (let x = minX; x <= maxX; x += step) {
        try {
          functionPoints.push({ x, y: evaluate(funcion.value, { x }) })
        } catch (e) {
          //
        }
      }

      const ejeX = []
      for (let x = minX; x <= maxX; x += step) {
        ejeX.push({ x, y: 0 })
      }

      const iterationPoints = resultados.value.map(res => ({
        x: res.x,
        y: 0
      }))

      const chartData = {
        datasets: [
          {
            label: `f(x) = ${funcion.value}`,
            data: functionPoints,
            borderColor: '#1500ffff',
            borderWidth: 3,
            tension: 0.1,
            fill: false,
            showLine: true
          },
          {
            label: 'Iteraciones',
            data: iterationPoints,
            backgroundColor: '#00ba41ff',
            borderColor: '#00ba41ff',
            borderWidth: 2,
            pointRadius: 5,
            showLine: false
          }
        ]
      }

      const config = {
        type: 'scatter',
        data: chartData,
        options: {
          responsive: true,
          scales: {
            x: {
              type: 'linear',
              min: minX,
              max: maxX,
              title: {
                display: true,
                text: 'x',
                color: '#ffffff'
              },
              ticks: { color: '#ffffff' },
              grid: { color: 'rgba(255,255,255,0.1)' }
            },
            y: {
              type: 'linear',
              title: {
                display: true,
                text: 'f(x)',
                color: '#ffffff'
              },
              ticks: { color: '#ffffff' },
              grid: { color: 'rgba(255,255,255,0.1)' }
            }
          },
          plugins: {
            legend: {
              labels: {
                color: '#ffffff',
                font: { family: "'Orbitron', monospace" }
              }
            },
            tooltip: {
              callbacks: {
                label: function(context) {
                  return `${context.dataset.label}: (${context.parsed.x.toFixed(2)}, ${context.parsed.y.toFixed(2)})`
                }
              }
            }
          },
          elements: {
            point: { hoverRadius: 8 }
          }
        }
      }

      if (chartInstance) chartInstance.destroy()
      chartInstance = new Chart(chartCanvas.value, config)
    }

    watch(funcion, (newFunc) => {
      try {
        if (newFunc.trim()) {
          derivada.value = derivative(newFunc, 'x').toString()
        } else {
          derivada.value = ''
        }
      } catch (e) {
        derivada.value = 'Error en la función'
      }
    })

    onMounted(() => {
      return () => {
        if (chartInstance) chartInstance.destroy()
      }
    })

    return {
      funcion,
      derivada,
      x0,
      precision,
      digitosRepetidos,
      resultados,
      chartCanvas,
      calcular
    }
  }
}