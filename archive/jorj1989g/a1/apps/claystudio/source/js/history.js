// Undo / redo of the whole project (60 steps). Each step is a JSON snapshot.
export class History {
  constructor(limit = 60) { this.limit = limit; this.past = []; this.future = []; this.cur = null; }
  reset(json) { this.past = []; this.future = []; this.cur = json; }
  push(json) {
    if (json === this.cur) return false;
    if (this.cur !== null) this.past.push(this.cur);
    if (this.past.length > this.limit) this.past.shift();
    this.cur = json; this.future = [];
    // long demos make big snapshots: keep the undo list under about 40 MB so phones don't run out of memory
    let bytes = json.length; for (const p of this.past) bytes += p.length;
    while (bytes > 40e6 && this.past.length > 2) bytes -= this.past.shift().length;
    return true;
  }
  undo() { if (!this.past.length) return null; this.future.push(this.cur); this.cur = this.past.pop(); return this.cur; }
  redo() { if (!this.future.length) return null; this.past.push(this.cur); this.cur = this.future.pop(); return this.cur; }
  get canUndo() { return this.past.length > 0; }
  get canRedo() { return this.future.length > 0; }
}
