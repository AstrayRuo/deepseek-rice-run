// Procedural action sounds. Only one shared AudioContext is used; AudioBuffers
// are cached per context and all one-shot sources are tracked for hard stopping.
const noiseCache = new WeakMap();
const SILENT = .0001;
const MASTER_LEVEL = .32;
const MAX_VOICES = 24;

function cachedNoise(context) {
  if (noiseCache.has(context)) return noiseCache.get(context);
  const result = {};
  const specs = [['foot', .17, 0x8badf00d], ['cloth', .42, 0x71349a31], ['strike', .04, 0x128cf641]];
  for (const [name, seconds, seed] of specs) {
    const buffer = context.createBuffer(1, Math.ceil(context.sampleRate * seconds), context.sampleRate);
    const data = buffer.getChannelData(0);
    let random = seed >>> 0, previous = 0;
    for (let i = 0; i < data.length; i++) {
      random = (Math.imul(random, 1664525) + 1013904223) >>> 0;
      const white = random / 2147483648 - 1;
      // Cloth/feet have a mild intrinsic low-pass before their voice filters.
      previous = name === 'strike' ? white : previous * .42 + white * .58;
      data[i] = previous * .78;
    }
    result[name] = buffer;
  }
  noiseCache.set(context, result);
  return result;
}

/**
 * Pass the game's shared AudioContext. Starts disabled; enable after the game's
 * audio unlock/play gesture. No timers or external files are used.
 */
export function createActionSounds(context) {
  if (!context || typeof context.createGain !== 'function' || typeof context.createBuffer !== 'function') {
    throw new TypeError('createActionSounds requires an AudioContext');
  }
  const noise = cachedNoise(context);
  // Offline contexts begin suspended while sounds are scheduled for rendering.
  const offline = typeof context.startRendering === 'function';
  const master = context.createGain();
  master.gain.value = MASTER_LEVEL;
  master.connect(context.destination);

  const voices = new Set();
  let enabled = false;
  let muted = false;
  let stepClock = 0;
  let stepping = false;
  let footIndex = 0;

  function clearCadence(resetFoot = false) {
    stepClock = 0;
    stepping = false;
    if (resetFoot) footIndex = 0;
  }

  function disconnect(voice) {
    voices.delete(voice);
    voice.source.onended = null;
    for (const node of [voice.source, ...voice.nodes]) {
      try { node.disconnect(); } catch { /* Already disconnected or closed. */ }
    }
  }

  function stopVoice(voice) {
    try { voice.source.stop(context.currentTime); } catch { /* Source already ended. */ }
    // Disconnect immediately, including sources whose start time has not arrived.
    disconnect(voice);
  }

  function stopAll(kind, except) {
    for (const voice of [...voices]) {
      if ((!kind || voice.kind === kind) && voice.kind !== except) stopVoice(voice);
    }
  }

  function silence(keepTrainImpact = false) {
    stopAll(undefined, keepTrainImpact ? 'train-impact' : undefined);
    clearCadence(true);
  }

  function ready() {
    return enabled && !muted && (context.state === 'running' ||
      (offline && context.state !== 'closed') || context.state === undefined);
  }

  function output(gain, nodes, pan) {
    if (pan && typeof context.createStereoPanner === 'function') {
      const panner = context.createStereoPanner();
      panner.pan.value = pan;
      gain.connect(panner);
      panner.connect(master);
      nodes.push(panner);
    } else {
      gain.connect(master);
    }
  }

  function envelope(peak, attack, duration, pan = 0, contour = []) {
    const gain = context.createGain();
    const t = context.currentTime;
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(peak, t + attack);
    // Each point is [seconds from the trigger, fraction of peak gain].
    for (const [time, level] of contour) {
      gain.gain.linearRampToValueAtTime(peak * level, t + time);
    }
    gain.gain.exponentialRampToValueAtTime(SILENT, t + duration);
    const nodes = [gain];
    output(gain, nodes, pan);
    return { gain, nodes, t };
  }

  function start(source, nodes, kind, duration, offset = 0) {
    while (voices.size >= MAX_VOICES) stopVoice(voices.values().next().value);
    const voice = { source, nodes, kind };
    voices.add(voice);
    source.onended = () => disconnect(voice);
    const t = context.currentTime;
    if (source.buffer) source.start(t, offset);
    else source.start(t);
    source.stop(t + duration + .008);
  }

  function tone(kind, frequency, endFrequency, peak, duration, attack, pan = 0, type = 'sine', contour) {
    const source = context.createOscillator();
    source.type = type;
    const e = envelope(peak, attack, duration, pan, contour);
    source.frequency.setValueAtTime(frequency, e.t);
    source.frequency.exponentialRampToValueAtTime(endFrequency, e.t + duration * .82);
    source.connect(e.gain);
    start(source, e.nodes, kind, duration);
  }

  function filteredNoise(kind, bufferName, peak, duration, attack, options = {}) {
    const source = context.createBufferSource();
    source.buffer = noise[bufferName];
    const e = envelope(peak, attack, duration, options.pan || 0, options.contour);
    let last = source;
    if (options.highpass) {
      const highpass = context.createBiquadFilter();
      highpass.type = 'highpass';
      highpass.frequency.setValueAtTime(options.highpass, e.t);
      highpass.Q.value = .6;
      last.connect(highpass);
      last = highpass;
      e.nodes.push(highpass);
    }
    const filter = context.createBiquadFilter();
    filter.type = options.bandpass ? 'bandpass' : 'lowpass';
    filter.Q.value = options.bandpass ? .65 : .6;
    filter.frequency.setValueAtTime(options.cutoff || 1100, e.t);
    if (options.endCutoff) {
      filter.frequency.exponentialRampToValueAtTime(options.endCutoff, e.t + duration * .8);
    }
    last.connect(filter);
    filter.connect(e.gain);
    e.nodes.push(filter);
    start(source, e.nodes, kind, duration, options.offset || 0);
  }

  function footstep(surface) {
    const hard = surface === 'train';
    const stairs = surface === 'stairs';
    const alternate = footIndex++ % 2;
    const pan = alternate ? .12 : -.12;
    const variation = alternate ? .96 : 1.04;
    filteredNoise('footstep', 'foot', (hard ? .034 : stairs ? .024 : .027) * variation,
      hard ? .095 : .108, .005, {
        cutoff: hard ? 1450 : stairs ? 840 : 980,
        endCutoff: hard ? 750 : 460,
        highpass: 105,
        pan,
        offset: alternate ? .019 : 0,
      });
    tone('footstep', hard ? 133 : 96, hard ? 76 : 54,
      (stairs ? .042 : .048) * variation, .105, .006, pan);
    if (hard) tone('footstep', 245, 182, .009, .058, .003, pan, 'triangle');
  }

  function update(dt, state = {}) {
    state ||= {};
    if (!ready() || !state.running) {
      silence();
      return false;
    }
    if (!state.grounded || state.sliding) {
      // Jump/roll/token tails keep playing; only running footsteps stop here.
      stopAll('footstep');
      clearCadence();
      return false;
    }
    const delta = Number(dt);
    if (!Number.isFinite(delta) || delta <= 0) return false;
    if (delta > .25) {
      // Discard background-tab time rather than catching up with old steps.
      stopAll('footstep');
      clearCadence();
      return false;
    }
    const speed = Number.isFinite(Number(state.speed)) ? Number(state.speed) : 16;
    const progress = Math.max(0, Math.min(1, (speed - 16) / 13));
    const interval = .255 - progress * .03;
    if (!stepping) {
      stepping = true;
      stepClock = interval - .06;
    }
    stepClock += Math.min(delta, .05);
    if (stepClock < interval) return false;
    // Never loop or carry a backlog: at most one alternating foot per update.
    stepClock = 0;
    footstep(state.surface || 'ground');
    return true;
  }

  function roll() {
    if (!ready()) { silence(); return false; }
    stopAll('footstep');
    clearCadence();
    // A low tuck followed by two brushed contacts as the body rolls over.
    tone('roll', 135, 64, .31, .20, .008, 0, 'sine', [[.044, .60], [.10, .15]]);
    filteredNoise('roll', 'cloth', 1.08, .37, .026, {
      cutoff: 3600, endCutoff: 670, highpass: 190, offset: .02,
      contour: [[.062, .78], [.105, .23], [.17, .9], [.24, .50], [.29, .16]],
    });
    tone('roll', 415, 145, .14, .31, .028, 0, 'triangle',
      [[.095, .12], [.17, .88], [.226, .32]]);
    return true;
  }

  function jump() {
    if (!ready()) { silence(); return false; }
    stopAll('footstep');
    clearCadence();
    // Let the pitch rise through the audible part of the jump.
    tone('jump', 330, 870, .29, .225, .009, 0, 'triangle',
      [[.056, .90], [.113, .58], [.155, .18]]);
    filteredNoise('jump', 'cloth', .79, .265, .045, {
      bandpass: true, cutoff: 880, endCutoff: 3400, highpass: 350, offset: .09,
      contour: [[.10, .85], [.17, .43], [.20, .15]],
    });
    return true;
  }

  function token() {
    if (!ready()) { silence(); return false; }
    const base = 1174.66;
    tone('token', base, base * .993, .123, .325, .0018);
    // Weak inharmonic modes and a tiny strike distinguish silver from a bleep.
    tone('token', base * 2.756, base * 2.748, .026, .19, .0014);
    tone('token', base * 4.103, base * 4.092, .010, .115, .001);
    filteredNoise('token', 'strike', .010, .022, .001,
      { cutoff: 5100, endCutoff: 2800, highpass: 1800 });
    return true;
  }

  function trainImpact() {
    if (!ready()) return false;
    stopAll('footstep');
    clearCadence();
    tone('train-impact', 138, 49, .188, .16, .004);
    tone('train-impact', 244, 117, .052, .095, .002, 0, 'triangle');
    filteredNoise('train-impact', 'foot', .156, .105, .003,
      { cutoff: 1390, endCutoff: 395, highpass: 100 });
    return true;
  }

  function setMuted(value) {
    const next = Boolean(value);
    if (next || next !== muted) silence();
    muted = next;
    return muted;
  }

  function setEnabled(value, {keepTrainImpact = false} = {}) {
    const next = Boolean(value);
    if (!next || next !== enabled) silence(!next && keepTrainImpact);
    enabled = next;
    return enabled;
  }

  function reset() {
    silence();
  }

  return { update, roll, token, jump, trainImpact, setMuted, setEnabled, reset };
}
