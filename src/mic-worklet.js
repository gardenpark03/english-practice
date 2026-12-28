// 마이크 소리를 0.02초쯤씩 모아 화면 쪽으로 보낸다
registerProcessor('take', class extends AudioWorkletProcessor {
  constructor() { super(); this.buf = new Float32Array(1024); this.n = 0; }
  process([input]) {
    if (input[0]) for (const v of input[0]) {
      this.buf[this.n++] = v;
      if (this.n === this.buf.length) { this.port.postMessage(this.buf.slice()); this.n = 0; }
    }
    return true;
  }
});
