// lib/model.js
export class SimplePathPredictor {
  constructor() {
    this.weights1 = this.randomWeights(6, 16);
    this.weights2 = this.randomWeights(16, 1);
    this.bias1 = this.randomArray(16);
    this.bias2 = this.randomArray(1);
    this.learningRate = 0.01;
  }

  randomWeights(rows, cols) {
    return Array(rows)
      .fill()
      .map(() => Array(cols)
        .fill()
        .map(() => (Math.random() - 0.5) * 0.5)
      );
  }

  randomArray(size) {
    return Array(size)
      .fill()
      .map(() => (Math.random() - 0.5) * 0.1);
  }

  relu(x) { return Math.max(0, x); }
  sigmoid(x) { return 1 / (1 + Math.exp(-x)); }

  predict(input) {
    const hidden = this.bias1.map((b, i) =>
      this.relu(input.reduce((s, v, j) => s + v * this.weights1[j][i], b))
    );
    const output = hidden.reduce((s, v, i) => s + v * this.weights2[i][0], this.bias2[0]);
    return this.sigmoid(output);
  }

  train(inputs, targets) {
    for (let epoch = 0; epoch < 5; epoch++) {
      for (let i = 0; i < inputs.length; i++) {
        const input = inputs[i];
        const target = targets[i];

        const hidden = this.bias1.map((b, hi) =>
          this.relu(input.reduce((s, v, j) => s + v * this.weights1[j][hi], b))
        );
        const output = hidden.reduce((s, v, i) => s + v * this.weights2[i][0], this.bias2[0]);
        const prediction = this.sigmoid(output);

        const error = prediction - target;
        const dOutput = error * prediction * (1 - prediction);

        for (let j = 0; j < hidden.length; j++) {
          this.weights2[j][0] -= this.learningRate * dOutput * hidden[j];
        }
        this.bias2[0] -= this.learningRate * dOutput;

        for (let j = 0; j < input.length; j++) {
          for (let k = 0; k < hidden.length; k++) {
            const dHidden = dOutput * this.weights2[k][0] * (hidden[k] > 0 ? 1 : 0);
            this.weights1[j][k] -= this.learningRate * dHidden * input[j];
          }
        }
      }
    }
  }

  predictHeatmap(grid, start, goal) {
    const predictions = [];
    const size = grid.length;
    for (let row = 0; row < size; row++) {
      for (let col = 0; col < size; col++) {
        if (grid[row][col].type === 'obstacle') continue;
        const input = [
          row / size, col / size,
          start.row / size, start.col / size,
          goal.row / size, goal.col / size
        ];
        const confidence = this.predict(input);
        predictions.push({ row, col, confidence });
      }
    }
    return predictions;
  }
}