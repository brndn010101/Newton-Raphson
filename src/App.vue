<template>
  <div class="app-container">
    <div class="calculadora">
      <h1>Método Newton Raphson</h1>

      <div class="input-group">
        <label>Función f(x):</label>
        <input type="text" v-model="funcion" placeholder="Ej: x^3 - x - 2"/>
      </div>

      <div class="input-group">
        <label>Derivada f'(x):</label>
        <input type="text" v-model="derivada" placeholder="Derivada calculada automáticamente" readonly/>
      </div>

      <div class="input-group">
        <label>Valor inicial (x₀):</label>
        <input type="text" v-model.number="x0" placeholder="Ej: 1"/>
      </div>

      <div class="precision-control">
        <label>Precisión – Decimales: </label>
        <input type="range" min="1" max="10" v-model="precision" /> 
        <span>{{ precision }}</span>
      </div>

      <div class="precision-control">
        <label><strong>Detener cuando se repitan</strong> – Cantidad de dígitos: </label>
        <input type="range" min="1" max="10" v-model="digitosRepetidos" />
        <span>{{ digitosRepetidos }}</span>
      </div>

      <button @click="calcular">Calcular</button>

      <div v-if="resultados.length" class="seccion-resultado">
        <h2>Resultados</h2>
        <div class="contenedor-grafica">
          <canvas ref="chartCanvas"></canvas>
        </div>
        <table>
          <thead>
            <tr>
              <th>Iteración</th>
              <th>x</th>
              <th>Error</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(res, index) in resultados" :key="index">
              <td>{{ index + 1 }}</td>
              <td>{{ res.x.toFixed(precision) }}</td>
              <td>{{ res.error.toFixed(precision) }}</td>
            </tr>
          </tbody>
        </table>
        <p class="final">
          Resultado final: {{ resultados[resultados.length - 1].x.toFixed(precision) }}
        </p>
      </div>
    </div>
  </div>
</template>

<script src="./script/newton-raphson.js"></script>
<style src="./css/newton-raphson.css"></style>