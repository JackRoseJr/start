// A fresh, empty movie project.
export function newProject(map) {
  return { v: 1, name: 'My movie', map, actors: [], frames: [], shots: [], shot: 0, speed: 'normal', music: 'none', voices: {}, texts: [], bench: null };
}
