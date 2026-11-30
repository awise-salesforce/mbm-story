import { renderAll } from './render.js';
import { initTracker } from './tracker.js';
import { initVotes } from './votes.js';
import { initScenes } from './scenes.js';
import { initKeys } from './keys.js';

// Presenter mode (?present): same story, no voting, comments or "send us your choices".
const present = new URLSearchParams(location.search).has('present');
if (present) document.documentElement.classList.add('present');

renderAll(document);
initTracker(document);
if (!present) initVotes(document);
initScenes(document);
initKeys(document);
document.body.dataset.ready = '1';
