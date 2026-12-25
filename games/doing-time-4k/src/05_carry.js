/* DoingTime 4K keeps its own saves. The first time it opens, it takes a copy of whatever you had in DoingTime.
   Produced by Jack Orville Rose Jr */
(() => { try { if (localStorage.getItem('doingtime4k-v1') == null) for (const k of ['v1', 'year-1', 'ghosts', 'book']) { const v = localStorage.getItem('doingtime-' + k); if (v != null) localStorage.setItem('doingtime4k-' + k, v); } } catch (e) { /* no storage */ } })();
