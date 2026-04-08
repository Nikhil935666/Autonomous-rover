// backend/ai.js

const tf = require('@tensorflow/tfjs');

class AIModel {
    constructor() {
        this.model = tf.sequential();

        this.model.add(tf.layers.dense({ units: 16, inputShape: [1], activation: 'relu' }));
        this.model.add(tf.layers.dense({ units: 3, activation: 'softmax' }));

        this.model.compile({
            optimizer: 'adam',
            loss: 'categoricalCrossentropy'
        });

        this.train();
    }

    async train() {
        const xs = tf.tensor2d([[10], [50], [150]]);
        const ys = tf.tensor2d([
            [1, 0, 0], // water
            [0, 1, 0], // mud
            [0, 0, 1]  // safe
        ]);

        await this.model.fit(xs, ys, { epochs: 100 });
    }

    predict(value) {
        const input = tf.tensor2d([[value]]);
        const output = this.model.predict(input);
        const result = output.argMax(1).dataSync()[0];

        return ["water", "mud", "safe"][result];
    }
}

module.exports = new AIModel();