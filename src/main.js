import { detectDevice } from './core/device.js';
document.getElementById('app').textContent = JSON.stringify(detectDevice());
