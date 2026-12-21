import {initial,valid,pack,mount,direction} from '../../locales/i18n.js'
const requested=new URL(location.href).searchParams.get('lang')
const cityLanguage=valid(requested)?requested:initial()
const cityCopy=await pack(cityLanguage,'city').catch(()=>({}))
const {translate:cityText}=mount(document,cityLanguage,cityCopy,true)
// src/main.ts
import * as THREE22 from "three";
import { GLTFLoader as GLTFLoader2 } from "three/addons/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

// src/platform.ts
function setTouchControls(_enabled, _onLook) {
  window.pillowfort?.gamepad?.setControls(null);
}

// ../../../tmp/h-mod/howler.js
var __getOwnPropNames = Object.getOwnPropertyNames;
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var require_howler = __commonJS({
  "node_modules/howler/dist/howler.js"(exports) {
    (function() {
      "use strict";
      var HowlerGlobal2 = function() {
        this.init();
      };
      HowlerGlobal2.prototype = {
        /**
         * Initialize the global Howler object.
         * @return {Howler}
         */
        init: function() {
          var self = this || Howler3;
          self._counter = 1e3;
          self._html5AudioPool = [];
          self.html5PoolSize = 10;
          self._codecs = {};
          self._howls = [];
          self._muted = false;
          self._volume = 1;
          self._canPlayEvent = "canplaythrough";
          self._navigator = typeof window !== "undefined" && window.navigator ? window.navigator : null;
          self.masterGain = null;
          self.noAudio = false;
          self.usingWebAudio = true;
          self.autoSuspend = true;
          self.ctx = null;
          self.autoUnlock = true;
          self._setup();
          return self;
        },
        /**
         * Get/set the global volume for all sounds.
         * @param  {Float} vol Volume from 0.0 to 1.0.
         * @return {Howler/Float}     Returns self or current volume.
         */
        volume: function(vol) {
          var self = this || Howler3;
          vol = parseFloat(vol);
          if (!self.ctx) {
            setupAudioContext();
          }
          if (typeof vol !== "undefined" && vol >= 0 && vol <= 1) {
            self._volume = vol;
            if (self._muted) {
              return self;
            }
            if (self.usingWebAudio) {
              self.masterGain.gain.setValueAtTime(vol, Howler3.ctx.currentTime);
            }
            for (var i = 0; i < self._howls.length; i++) {
              if (!self._howls[i]._webAudio) {
                var ids = self._howls[i]._getSoundIds();
                for (var j = 0; j < ids.length; j++) {
                  var sound = self._howls[i]._soundById(ids[j]);
                  if (sound && sound._node) {
                    sound._node.volume = sound._volume * vol;
                  }
                }
              }
            }
            return self;
          }
          return self._volume;
        },
        /**
         * Handle muting and unmuting globally.
         * @param  {Boolean} muted Is muted or not.
         */
        mute: function(muted) {
          var self = this || Howler3;
          if (!self.ctx) {
            setupAudioContext();
          }
          self._muted = muted;
          if (self.usingWebAudio) {
            self.masterGain.gain.setValueAtTime(muted ? 0 : self._volume, Howler3.ctx.currentTime);
          }
          for (var i = 0; i < self._howls.length; i++) {
            if (!self._howls[i]._webAudio) {
              var ids = self._howls[i]._getSoundIds();
              for (var j = 0; j < ids.length; j++) {
                var sound = self._howls[i]._soundById(ids[j]);
                if (sound && sound._node) {
                  sound._node.muted = muted ? true : sound._muted;
                }
              }
            }
          }
          return self;
        },
        /**
         * Handle stopping all sounds globally.
         */
        stop: function() {
          var self = this || Howler3;
          for (var i = 0; i < self._howls.length; i++) {
            self._howls[i].stop();
          }
          return self;
        },
        /**
         * Unload and destroy all currently loaded Howl objects.
         * @return {Howler}
         */
        unload: function() {
          var self = this || Howler3;
          for (var i = self._howls.length - 1; i >= 0; i--) {
            self._howls[i].unload();
          }
          if (self.usingWebAudio && self.ctx && typeof self.ctx.close !== "undefined") {
            self.ctx.close();
            self.ctx = null;
            setupAudioContext();
          }
          return self;
        },
        /**
         * Check for codec support of specific extension.
         * @param  {String} ext Audio file extention.
         * @return {Boolean}
         */
        codecs: function(ext) {
          return (this || Howler3)._codecs[ext.replace(/^x-/, "")];
        },
        /**
         * Setup various state values for global tracking.
         * @return {Howler}
         */
        _setup: function() {
          var self = this || Howler3;
          self.state = self.ctx ? self.ctx.state || "suspended" : "suspended";
          self._autoSuspend();
          if (!self.usingWebAudio) {
            if (typeof Audio !== "undefined") {
              try {
                var test = new Audio();
                if (typeof test.oncanplaythrough === "undefined") {
                  self._canPlayEvent = "canplay";
                }
              } catch (e) {
                self.noAudio = true;
              }
            } else {
              self.noAudio = true;
            }
          }
          try {
            var test = new Audio();
            if (test.muted) {
              self.noAudio = true;
            }
          } catch (e) {
          }
          if (!self.noAudio) {
            self._setupCodecs();
          }
          return self;
        },
        /**
         * Check for browser support for various codecs and cache the results.
         * @return {Howler}
         */
        _setupCodecs: function() {
          var self = this || Howler3;
          var audioTest = null;
          try {
            audioTest = typeof Audio !== "undefined" ? new Audio() : null;
          } catch (err) {
            return self;
          }
          if (!audioTest || typeof audioTest.canPlayType !== "function") {
            return self;
          }
          var mpegTest = audioTest.canPlayType("audio/mpeg;").replace(/^no$/, "");
          var ua = self._navigator ? self._navigator.userAgent : "";
          var checkOpera = ua.match(/OPR\/(\d+)/g);
          var isOldOpera = checkOpera && parseInt(checkOpera[0].split("/")[1], 10) < 33;
          var checkSafari = ua.indexOf("Safari") !== -1 && ua.indexOf("Chrome") === -1;
          var safariVersion = ua.match(/Version\/(.*?) /);
          var isOldSafari = checkSafari && safariVersion && parseInt(safariVersion[1], 10) < 15;
          self._codecs = {
            mp3: !!(!isOldOpera && (mpegTest || audioTest.canPlayType("audio/mp3;").replace(/^no$/, ""))),
            mpeg: !!mpegTest,
            opus: !!audioTest.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
            ogg: !!audioTest.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            oga: !!audioTest.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            wav: !!(audioTest.canPlayType('audio/wav; codecs="1"') || audioTest.canPlayType("audio/wav")).replace(/^no$/, ""),
            aac: !!audioTest.canPlayType("audio/aac;").replace(/^no$/, ""),
            caf: !!audioTest.canPlayType("audio/x-caf;").replace(/^no$/, ""),
            m4a: !!(audioTest.canPlayType("audio/x-m4a;") || audioTest.canPlayType("audio/m4a;") || audioTest.canPlayType("audio/aac;")).replace(/^no$/, ""),
            m4b: !!(audioTest.canPlayType("audio/x-m4b;") || audioTest.canPlayType("audio/m4b;") || audioTest.canPlayType("audio/aac;")).replace(/^no$/, ""),
            mp4: !!(audioTest.canPlayType("audio/x-mp4;") || audioTest.canPlayType("audio/mp4;") || audioTest.canPlayType("audio/aac;")).replace(/^no$/, ""),
            weba: !!(!isOldSafari && audioTest.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            webm: !!(!isOldSafari && audioTest.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            dolby: !!audioTest.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/, ""),
            flac: !!(audioTest.canPlayType("audio/x-flac;") || audioTest.canPlayType("audio/flac;")).replace(/^no$/, "")
          };
          return self;
        },
        /**
         * Some browsers/devices will only allow audio to be played after a user interaction.
         * Attempt to automatically unlock audio on the first user interaction.
         * Concept from: http://paulbakaus.com/tutorials/html5/web-audio-on-ios/
         * @return {Howler}
         */
        _unlockAudio: function() {
          var self = this || Howler3;
          if (self._audioUnlocked || !self.ctx) {
            return;
          }
          self._audioUnlocked = false;
          self.autoUnlock = false;
          if (!self._mobileUnloaded && self.ctx.sampleRate !== 44100) {
            self._mobileUnloaded = true;
            self.unload();
          }
          self._scratchBuffer = self.ctx.createBuffer(1, 1, 22050);
          var unlock = function(e) {
            while (self._html5AudioPool.length < self.html5PoolSize) {
              try {
                var audioNode = new Audio();
                audioNode._unlocked = true;
                self._releaseHtml5Audio(audioNode);
              } catch (e2) {
                self.noAudio = true;
                break;
              }
            }
            for (var i = 0; i < self._howls.length; i++) {
              if (!self._howls[i]._webAudio) {
                var ids = self._howls[i]._getSoundIds();
                for (var j = 0; j < ids.length; j++) {
                  var sound = self._howls[i]._soundById(ids[j]);
                  if (sound && sound._node && !sound._node._unlocked) {
                    sound._node._unlocked = true;
                    sound._node.load();
                  }
                }
              }
            }
            self._autoResume();
            var source = self.ctx.createBufferSource();
            source.buffer = self._scratchBuffer;
            source.connect(self.ctx.destination);
            if (typeof source.start === "undefined") {
              source.noteOn(0);
            } else {
              source.start(0);
            }
            if (typeof self.ctx.resume === "function") {
              self.ctx.resume();
            }
            source.onended = function() {
              source.disconnect(0);
              self._audioUnlocked = true;
              document.removeEventListener("touchstart", unlock, true);
              document.removeEventListener("touchend", unlock, true);
              document.removeEventListener("click", unlock, true);
              document.removeEventListener("keydown", unlock, true);
              for (var i2 = 0; i2 < self._howls.length; i2++) {
                self._howls[i2]._emit("unlock");
              }
            };
          };
          document.addEventListener("touchstart", unlock, true);
          document.addEventListener("touchend", unlock, true);
          document.addEventListener("click", unlock, true);
          document.addEventListener("keydown", unlock, true);
          return self;
        },
        /**
         * Get an unlocked HTML5 Audio object from the pool. If none are left,
         * return a new Audio object and throw a warning.
         * @return {Audio} HTML5 Audio object.
         */
        _obtainHtml5Audio: function() {
          var self = this || Howler3;
          if (self._html5AudioPool.length) {
            return self._html5AudioPool.pop();
          }
          var testPlay = new Audio().play();
          if (testPlay && typeof Promise !== "undefined" && (testPlay instanceof Promise || typeof testPlay.then === "function")) {
            testPlay.catch(function() {
              console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.");
            });
          }
          return new Audio();
        },
        /**
         * Return an activated HTML5 Audio object to the pool.
         * @return {Howler}
         */
        _releaseHtml5Audio: function(audio) {
          var self = this || Howler3;
          if (audio._unlocked) {
            self._html5AudioPool.push(audio);
          }
          return self;
        },
        /**
         * Automatically suspend the Web Audio AudioContext after no sound has played for 30 seconds.
         * This saves processing/energy and fixes various browser-specific bugs with audio getting stuck.
         * @return {Howler}
         */
        _autoSuspend: function() {
          var self = this;
          if (!self.autoSuspend || !self.ctx || typeof self.ctx.suspend === "undefined" || !Howler3.usingWebAudio) {
            return;
          }
          for (var i = 0; i < self._howls.length; i++) {
            if (self._howls[i]._webAudio) {
              for (var j = 0; j < self._howls[i]._sounds.length; j++) {
                if (!self._howls[i]._sounds[j]._paused) {
                  return self;
                }
              }
            }
          }
          if (self._suspendTimer) {
            clearTimeout(self._suspendTimer);
          }
          self._suspendTimer = setTimeout(function() {
            if (!self.autoSuspend) {
              return;
            }
            self._suspendTimer = null;
            self.state = "suspending";
            var handleSuspension = function() {
              self.state = "suspended";
              if (self._resumeAfterSuspend) {
                delete self._resumeAfterSuspend;
                self._autoResume();
              }
            };
            self.ctx.suspend().then(handleSuspension, handleSuspension);
          }, 3e4);
          return self;
        },
        /**
         * Automatically resume the Web Audio AudioContext when a new sound is played.
         * @return {Howler}
         */
        _autoResume: function() {
          var self = this;
          if (!self.ctx || typeof self.ctx.resume === "undefined" || !Howler3.usingWebAudio) {
            return;
          }
          if (self.state === "running" && self.ctx.state !== "interrupted" && self._suspendTimer) {
            clearTimeout(self._suspendTimer);
            self._suspendTimer = null;
          } else if (self.state === "suspended" || self.state === "running" && self.ctx.state === "interrupted") {
            self.ctx.resume().then(function() {
              self.state = "running";
              for (var i = 0; i < self._howls.length; i++) {
                self._howls[i]._emit("resume");
              }
            });
            if (self._suspendTimer) {
              clearTimeout(self._suspendTimer);
              self._suspendTimer = null;
            }
          } else if (self.state === "suspending") {
            self._resumeAfterSuspend = true;
          }
          return self;
        }
      };
      var Howler3 = new HowlerGlobal2();
      var Howl3 = function(o) {
        var self = this;
        if (!o.src || o.src.length === 0) {
          console.error("An array of source files must be passed with any new Howl.");
          return;
        }
        self.init(o);
      };
      Howl3.prototype = {
        /**
         * Initialize a new Howl group object.
         * @param  {Object} o Passed in properties for this group.
         * @return {Howl}
         */
        init: function(o) {
          var self = this;
          if (!Howler3.ctx) {
            setupAudioContext();
          }
          self._autoplay = o.autoplay || false;
          self._format = typeof o.format !== "string" ? o.format : [o.format];
          self._html5 = o.html5 || false;
          self._muted = o.mute || false;
          self._loop = o.loop || false;
          self._pool = o.pool || 5;
          self._preload = typeof o.preload === "boolean" || o.preload === "metadata" ? o.preload : true;
          self._rate = o.rate || 1;
          self._sprite = o.sprite || {};
          self._src = typeof o.src !== "string" ? o.src : [o.src];
          self._volume = o.volume !== void 0 ? o.volume : 1;
          self._xhr = {
            method: o.xhr && o.xhr.method ? o.xhr.method : "GET",
            headers: o.xhr && o.xhr.headers ? o.xhr.headers : null,
            withCredentials: o.xhr && o.xhr.withCredentials ? o.xhr.withCredentials : false
          };
          self._duration = 0;
          self._state = "unloaded";
          self._sounds = [];
          self._endTimers = {};
          self._queue = [];
          self._playLock = false;
          self._onend = o.onend ? [{ fn: o.onend }] : [];
          self._onfade = o.onfade ? [{ fn: o.onfade }] : [];
          self._onload = o.onload ? [{ fn: o.onload }] : [];
          self._onloaderror = o.onloaderror ? [{ fn: o.onloaderror }] : [];
          self._onplayerror = o.onplayerror ? [{ fn: o.onplayerror }] : [];
          self._onpause = o.onpause ? [{ fn: o.onpause }] : [];
          self._onplay = o.onplay ? [{ fn: o.onplay }] : [];
          self._onstop = o.onstop ? [{ fn: o.onstop }] : [];
          self._onmute = o.onmute ? [{ fn: o.onmute }] : [];
          self._onvolume = o.onvolume ? [{ fn: o.onvolume }] : [];
          self._onrate = o.onrate ? [{ fn: o.onrate }] : [];
          self._onseek = o.onseek ? [{ fn: o.onseek }] : [];
          self._onunlock = o.onunlock ? [{ fn: o.onunlock }] : [];
          self._onresume = [];
          self._webAudio = Howler3.usingWebAudio && !self._html5;
          if (typeof Howler3.ctx !== "undefined" && Howler3.ctx && Howler3.autoUnlock) {
            Howler3._unlockAudio();
          }
          Howler3._howls.push(self);
          if (self._autoplay) {
            self._queue.push({
              event: "play",
              action: function() {
                self.play();
              }
            });
          }
          if (self._preload && self._preload !== "none") {
            self.load();
          }
          return self;
        },
        /**
         * Load the audio file.
         * @return {Howler}
         */
        load: function() {
          var self = this;
          var url = null;
          if (Howler3.noAudio) {
            self._emit("loaderror", null, "No audio support.");
            return;
          }
          if (typeof self._src === "string") {
            self._src = [self._src];
          }
          for (var i = 0; i < self._src.length; i++) {
            var ext, str;
            if (self._format && self._format[i]) {
              ext = self._format[i];
            } else {
              str = self._src[i];
              if (typeof str !== "string") {
                self._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
                continue;
              }
              ext = /^data:audio\/([^;,]+);/i.exec(str);
              if (!ext) {
                ext = /\.([^.]+)$/.exec(str.split("?", 1)[0]);
              }
              if (ext) {
                ext = ext[1].toLowerCase();
              }
            }
            if (!ext) {
              console.warn('No file extension was found. Consider using the "format" property or specify an extension.');
            }
            if (ext && Howler3.codecs(ext)) {
              url = self._src[i];
              break;
            }
          }
          if (!url) {
            self._emit("loaderror", null, "No codec support for selected audio sources.");
            return;
          }
          self._src = url;
          self._state = "loading";
          if (window.location.protocol === "https:" && url.slice(0, 5) === "http:") {
            self._html5 = true;
            self._webAudio = false;
          }
          new Sound2(self);
          if (self._webAudio) {
            loadBuffer(self);
          }
          return self;
        },
        /**
         * Play a sound or resume previous playback.
         * @param  {String/Number} sprite   Sprite name for sprite playback or sound id to continue previous.
         * @param  {Boolean} internal Internal Use: true prevents event firing.
         * @return {Number}          Sound ID.
         */
        play: function(sprite, internal) {
          var self = this;
          var id = null;
          if (typeof sprite === "number") {
            id = sprite;
            sprite = null;
          } else if (typeof sprite === "string" && self._state === "loaded" && !self._sprite[sprite]) {
            return null;
          } else if (typeof sprite === "undefined") {
            sprite = "__default";
            if (!self._playLock) {
              var num = 0;
              for (var i = 0; i < self._sounds.length; i++) {
                if (self._sounds[i]._paused && !self._sounds[i]._ended) {
                  num++;
                  id = self._sounds[i]._id;
                }
              }
              if (num === 1) {
                sprite = null;
              } else {
                id = null;
              }
            }
          }
          var sound = id ? self._soundById(id) : self._inactiveSound();
          if (!sound) {
            return null;
          }
          if (id && !sprite) {
            sprite = sound._sprite || "__default";
          }
          if (self._state !== "loaded") {
            sound._sprite = sprite;
            sound._ended = false;
            var soundId = sound._id;
            self._queue.push({
              event: "play",
              action: function() {
                self.play(soundId);
              }
            });
            return soundId;
          }
          if (id && !sound._paused) {
            if (!internal) {
              self._loadQueue("play");
            }
            return sound._id;
          }
          if (self._webAudio) {
            Howler3._autoResume();
          }
          var seek = Math.max(0, sound._seek > 0 ? sound._seek : self._sprite[sprite][0] / 1e3);
          var duration = Math.max(0, (self._sprite[sprite][0] + self._sprite[sprite][1]) / 1e3 - seek);
          var timeout = duration * 1e3 / Math.abs(sound._rate);
          var start = self._sprite[sprite][0] / 1e3;
          var stop = (self._sprite[sprite][0] + self._sprite[sprite][1]) / 1e3;
          sound._sprite = sprite;
          sound._ended = false;
          var setParams = function() {
            sound._paused = false;
            sound._seek = seek;
            sound._start = start;
            sound._stop = stop;
            sound._loop = !!(sound._loop || self._sprite[sprite][2]);
          };
          if (seek >= stop) {
            self._ended(sound);
            return;
          }
          var node = sound._node;
          if (self._webAudio) {
            var playWebAudio = function() {
              self._playLock = false;
              setParams();
              self._refreshBuffer(sound);
              var vol = sound._muted || self._muted ? 0 : sound._volume;
              node.gain.setValueAtTime(vol, Howler3.ctx.currentTime);
              sound._playStart = Howler3.ctx.currentTime;
              if (typeof node.bufferSource.start === "undefined") {
                sound._loop ? node.bufferSource.noteGrainOn(0, seek, 86400) : node.bufferSource.noteGrainOn(0, seek, duration);
              } else {
                sound._loop ? node.bufferSource.start(0, seek, 86400) : node.bufferSource.start(0, seek, duration);
              }
              if (timeout !== Infinity) {
                self._endTimers[sound._id] = setTimeout(self._ended.bind(self, sound), timeout);
              }
              if (!internal) {
                setTimeout(function() {
                  self._emit("play", sound._id);
                  self._loadQueue();
                }, 0);
              }
            };
            if (Howler3.state === "running" && Howler3.ctx.state !== "interrupted") {
              playWebAudio();
            } else {
              self._playLock = true;
              self.once("resume", playWebAudio);
              self._clearTimer(sound._id);
            }
          } else {
            var playHtml5 = function() {
              node.currentTime = seek;
              node.muted = sound._muted || self._muted || Howler3._muted || node.muted;
              node.volume = sound._volume * Howler3.volume();
              node.playbackRate = sound._rate;
              try {
                var play = node.play();
                if (play && typeof Promise !== "undefined" && (play instanceof Promise || typeof play.then === "function")) {
                  self._playLock = true;
                  setParams();
                  play.then(function() {
                    self._playLock = false;
                    node._unlocked = true;
                    if (!internal) {
                      self._emit("play", sound._id);
                    } else {
                      self._loadQueue();
                    }
                  }).catch(function() {
                    self._playLock = false;
                    self._emit("playerror", sound._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                    sound._ended = true;
                    sound._paused = true;
                  });
                } else if (!internal) {
                  self._playLock = false;
                  setParams();
                  self._emit("play", sound._id);
                }
                node.playbackRate = sound._rate;
                if (node.paused) {
                  self._emit("playerror", sound._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                  return;
                }
                if (sprite !== "__default" || sound._loop) {
                  self._endTimers[sound._id] = setTimeout(self._ended.bind(self, sound), timeout);
                } else {
                  self._endTimers[sound._id] = function() {
                    self._ended(sound);
                    node.removeEventListener("ended", self._endTimers[sound._id], false);
                  };
                  node.addEventListener("ended", self._endTimers[sound._id], false);
                }
              } catch (err) {
                self._emit("playerror", sound._id, err);
              }
            };
            if (node.src === "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA") {
              node.src = self._src;
              node.load();
            }
            var loadedNoReadyState = window && window.ejecta || !node.readyState && Howler3._navigator.isCocoonJS;
            if (node.readyState >= 3 || loadedNoReadyState) {
              playHtml5();
            } else {
              self._playLock = true;
              self._state = "loading";
              var listener = function() {
                self._state = "loaded";
                playHtml5();
                node.removeEventListener(Howler3._canPlayEvent, listener, false);
              };
              node.addEventListener(Howler3._canPlayEvent, listener, false);
              self._clearTimer(sound._id);
            }
          }
          return sound._id;
        },
        /**
         * Pause playback and save current position.
         * @param  {Number} id The sound ID (empty to pause all in group).
         * @return {Howl}
         */
        pause: function(id) {
          var self = this;
          if (self._state !== "loaded" || self._playLock) {
            self._queue.push({
              event: "pause",
              action: function() {
                self.pause(id);
              }
            });
            return self;
          }
          var ids = self._getSoundIds(id);
          for (var i = 0; i < ids.length; i++) {
            self._clearTimer(ids[i]);
            var sound = self._soundById(ids[i]);
            if (sound && !sound._paused) {
              sound._seek = self.seek(ids[i]);
              sound._rateSeek = 0;
              sound._paused = true;
              self._stopFade(ids[i]);
              if (sound._node) {
                if (self._webAudio) {
                  if (!sound._node.bufferSource) {
                    continue;
                  }
                  if (typeof sound._node.bufferSource.stop === "undefined") {
                    sound._node.bufferSource.noteOff(0);
                  } else {
                    sound._node.bufferSource.stop(0);
                  }
                  self._cleanBuffer(sound._node);
                } else if (!isNaN(sound._node.duration) || sound._node.duration === Infinity) {
                  sound._node.pause();
                }
              }
            }
            if (!arguments[1]) {
              self._emit("pause", sound ? sound._id : null);
            }
          }
          return self;
        },
        /**
         * Stop playback and reset to start.
         * @param  {Number} id The sound ID (empty to stop all in group).
         * @param  {Boolean} internal Internal Use: true prevents event firing.
         * @return {Howl}
         */
        stop: function(id, internal) {
          var self = this;
          if (self._state !== "loaded" || self._playLock) {
            self._queue.push({
              event: "stop",
              action: function() {
                self.stop(id);
              }
            });
            return self;
          }
          var ids = self._getSoundIds(id);
          for (var i = 0; i < ids.length; i++) {
            self._clearTimer(ids[i]);
            var sound = self._soundById(ids[i]);
            if (sound) {
              sound._seek = sound._start || 0;
              sound._rateSeek = 0;
              sound._paused = true;
              sound._ended = true;
              self._stopFade(ids[i]);
              if (sound._node) {
                if (self._webAudio) {
                  if (sound._node.bufferSource) {
                    if (typeof sound._node.bufferSource.stop === "undefined") {
                      sound._node.bufferSource.noteOff(0);
                    } else {
                      sound._node.bufferSource.stop(0);
                    }
                    self._cleanBuffer(sound._node);
                  }
                } else if (!isNaN(sound._node.duration) || sound._node.duration === Infinity) {
                  sound._node.currentTime = sound._start || 0;
                  sound._node.pause();
                  if (sound._node.duration === Infinity) {
                    self._clearSound(sound._node);
                  }
                }
              }
              if (!internal) {
                self._emit("stop", sound._id);
              }
            }
          }
          return self;
        },
        /**
         * Mute/unmute a single sound or all sounds in this Howl group.
         * @param  {Boolean} muted Set to true to mute and false to unmute.
         * @param  {Number} id    The sound ID to update (omit to mute/unmute all).
         * @return {Howl}
         */
        mute: function(muted, id) {
          var self = this;
          if (self._state !== "loaded" || self._playLock) {
            self._queue.push({
              event: "mute",
              action: function() {
                self.mute(muted, id);
              }
            });
            return self;
          }
          if (typeof id === "undefined") {
            if (typeof muted === "boolean") {
              self._muted = muted;
            } else {
              return self._muted;
            }
          }
          var ids = self._getSoundIds(id);
          for (var i = 0; i < ids.length; i++) {
            var sound = self._soundById(ids[i]);
            if (sound) {
              sound._muted = muted;
              if (sound._interval) {
                self._stopFade(sound._id);
              }
              if (self._webAudio && sound._node) {
                sound._node.gain.setValueAtTime(muted ? 0 : sound._volume, Howler3.ctx.currentTime);
              } else if (sound._node) {
                sound._node.muted = Howler3._muted ? true : muted;
              }
              self._emit("mute", sound._id);
            }
          }
          return self;
        },
        /**
         * Get/set the volume of this sound or of the Howl group. This method can optionally take 0, 1 or 2 arguments.
         *   volume() -> Returns the group's volume value.
         *   volume(id) -> Returns the sound id's current volume.
         *   volume(vol) -> Sets the volume of all sounds in this Howl group.
         *   volume(vol, id) -> Sets the volume of passed sound id.
         * @return {Howl/Number} Returns self or current volume.
         */
        volume: function() {
          var self = this;
          var args = arguments;
          var vol, id;
          if (args.length === 0) {
            return self._volume;
          } else if (args.length === 1 || args.length === 2 && typeof args[1] === "undefined") {
            var ids = self._getSoundIds();
            var index = ids.indexOf(args[0]);
            if (index >= 0) {
              id = parseInt(args[0], 10);
            } else {
              vol = parseFloat(args[0]);
            }
          } else if (args.length >= 2) {
            vol = parseFloat(args[0]);
            id = parseInt(args[1], 10);
          }
          var sound;
          if (typeof vol !== "undefined" && vol >= 0 && vol <= 1) {
            if (self._state !== "loaded" || self._playLock) {
              self._queue.push({
                event: "volume",
                action: function() {
                  self.volume.apply(self, args);
                }
              });
              return self;
            }
            if (typeof id === "undefined") {
              self._volume = vol;
            }
            id = self._getSoundIds(id);
            for (var i = 0; i < id.length; i++) {
              sound = self._soundById(id[i]);
              if (sound) {
                sound._volume = vol;
                if (!args[2]) {
                  self._stopFade(id[i]);
                }
                if (self._webAudio && sound._node && !sound._muted) {
                  sound._node.gain.setValueAtTime(vol, Howler3.ctx.currentTime);
                } else if (sound._node && !sound._muted) {
                  sound._node.volume = vol * Howler3.volume();
                }
                self._emit("volume", sound._id);
              }
            }
          } else {
            sound = id ? self._soundById(id) : self._sounds[0];
            return sound ? sound._volume : 0;
          }
          return self;
        },
        /**
         * Fade a currently playing sound between two volumes (if no id is passed, all sounds will fade).
         * @param  {Number} from The value to fade from (0.0 to 1.0).
         * @param  {Number} to   The volume to fade to (0.0 to 1.0).
         * @param  {Number} len  Time in milliseconds to fade.
         * @param  {Number} id   The sound id (omit to fade all sounds).
         * @return {Howl}
         */
        fade: function(from, to, len, id) {
          var self = this;
          if (self._state !== "loaded" || self._playLock) {
            self._queue.push({
              event: "fade",
              action: function() {
                self.fade(from, to, len, id);
              }
            });
            return self;
          }
          from = Math.min(Math.max(0, parseFloat(from)), 1);
          to = Math.min(Math.max(0, parseFloat(to)), 1);
          len = parseFloat(len);
          self.volume(from, id);
          var ids = self._getSoundIds(id);
          for (var i = 0; i < ids.length; i++) {
            var sound = self._soundById(ids[i]);
            if (sound) {
              if (!id) {
                self._stopFade(ids[i]);
              }
              if (self._webAudio && !sound._muted) {
                var currentTime = Howler3.ctx.currentTime;
                var end = currentTime + len / 1e3;
                sound._volume = from;
                sound._node.gain.setValueAtTime(from, currentTime);
                sound._node.gain.linearRampToValueAtTime(to, end);
              }
              self._startFadeInterval(sound, from, to, len, ids[i], typeof id === "undefined");
            }
          }
          return self;
        },
        /**
         * Starts the internal interval to fade a sound.
         * @param  {Object} sound Reference to sound to fade.
         * @param  {Number} from The value to fade from (0.0 to 1.0).
         * @param  {Number} to   The volume to fade to (0.0 to 1.0).
         * @param  {Number} len  Time in milliseconds to fade.
         * @param  {Number} id   The sound id to fade.
         * @param  {Boolean} isGroup   If true, set the volume on the group.
         */
        _startFadeInterval: function(sound, from, to, len, id, isGroup) {
          var self = this;
          var vol = from;
          var diff = to - from;
          var steps = Math.abs(diff / 0.01);
          var stepLen = Math.max(4, steps > 0 ? len / steps : len);
          var lastTick = Date.now();
          sound._fadeTo = to;
          sound._interval = setInterval(function() {
            var tick = (Date.now() - lastTick) / len;
            lastTick = Date.now();
            vol += diff * tick;
            vol = Math.round(vol * 100) / 100;
            if (diff < 0) {
              vol = Math.max(to, vol);
            } else {
              vol = Math.min(to, vol);
            }
            if (self._webAudio) {
              sound._volume = vol;
            } else {
              self.volume(vol, sound._id, true);
            }
            if (isGroup) {
              self._volume = vol;
            }
            if (to < from && vol <= to || to > from && vol >= to) {
              clearInterval(sound._interval);
              sound._interval = null;
              sound._fadeTo = null;
              self.volume(to, sound._id);
              self._emit("fade", sound._id);
            }
          }, stepLen);
        },
        /**
         * Internal method that stops the currently playing fade when
         * a new fade starts, volume is changed or the sound is stopped.
         * @param  {Number} id The sound id.
         * @return {Howl}
         */
        _stopFade: function(id) {
          var self = this;
          var sound = self._soundById(id);
          if (sound && sound._interval) {
            if (self._webAudio) {
              sound._node.gain.cancelScheduledValues(Howler3.ctx.currentTime);
            }
            clearInterval(sound._interval);
            sound._interval = null;
            self.volume(sound._fadeTo, id);
            sound._fadeTo = null;
            self._emit("fade", id);
          }
          return self;
        },
        /**
         * Get/set the loop parameter on a sound. This method can optionally take 0, 1 or 2 arguments.
         *   loop() -> Returns the group's loop value.
         *   loop(id) -> Returns the sound id's loop value.
         *   loop(loop) -> Sets the loop value for all sounds in this Howl group.
         *   loop(loop, id) -> Sets the loop value of passed sound id.
         * @return {Howl/Boolean} Returns self or current loop value.
         */
        loop: function() {
          var self = this;
          var args = arguments;
          var loop, id, sound;
          if (args.length === 0) {
            return self._loop;
          } else if (args.length === 1) {
            if (typeof args[0] === "boolean") {
              loop = args[0];
              self._loop = loop;
            } else {
              sound = self._soundById(parseInt(args[0], 10));
              return sound ? sound._loop : false;
            }
          } else if (args.length === 2) {
            loop = args[0];
            id = parseInt(args[1], 10);
          }
          var ids = self._getSoundIds(id);
          for (var i = 0; i < ids.length; i++) {
            sound = self._soundById(ids[i]);
            if (sound) {
              sound._loop = loop;
              if (self._webAudio && sound._node && sound._node.bufferSource) {
                sound._node.bufferSource.loop = loop;
                if (loop) {
                  sound._node.bufferSource.loopStart = sound._start || 0;
                  sound._node.bufferSource.loopEnd = sound._stop;
                  if (self.playing(ids[i])) {
                    self.pause(ids[i], true);
                    self.play(ids[i], true);
                  }
                }
              }
            }
          }
          return self;
        },
        /**
         * Get/set the playback rate of a sound. This method can optionally take 0, 1 or 2 arguments.
         *   rate() -> Returns the first sound node's current playback rate.
         *   rate(id) -> Returns the sound id's current playback rate.
         *   rate(rate) -> Sets the playback rate of all sounds in this Howl group.
         *   rate(rate, id) -> Sets the playback rate of passed sound id.
         * @return {Howl/Number} Returns self or the current playback rate.
         */
        rate: function() {
          var self = this;
          var args = arguments;
          var rate, id;
          if (args.length === 0) {
            id = self._sounds[0]._id;
          } else if (args.length === 1) {
            var ids = self._getSoundIds();
            var index = ids.indexOf(args[0]);
            if (index >= 0) {
              id = parseInt(args[0], 10);
            } else {
              rate = parseFloat(args[0]);
            }
          } else if (args.length === 2) {
            rate = parseFloat(args[0]);
            id = parseInt(args[1], 10);
          }
          var sound;
          if (typeof rate === "number") {
            if (self._state !== "loaded" || self._playLock) {
              self._queue.push({
                event: "rate",
                action: function() {
                  self.rate.apply(self, args);
                }
              });
              return self;
            }
            if (typeof id === "undefined") {
              self._rate = rate;
            }
            id = self._getSoundIds(id);
            for (var i = 0; i < id.length; i++) {
              sound = self._soundById(id[i]);
              if (sound) {
                if (self.playing(id[i])) {
                  sound._rateSeek = self.seek(id[i]);
                  sound._playStart = self._webAudio ? Howler3.ctx.currentTime : sound._playStart;
                }
                sound._rate = rate;
                if (self._webAudio && sound._node && sound._node.bufferSource) {
                  sound._node.bufferSource.playbackRate.setValueAtTime(rate, Howler3.ctx.currentTime);
                } else if (sound._node) {
                  sound._node.playbackRate = rate;
                }
                var seek = self.seek(id[i]);
                var duration = (self._sprite[sound._sprite][0] + self._sprite[sound._sprite][1]) / 1e3 - seek;
                var timeout = duration * 1e3 / Math.abs(sound._rate);
                if (self._endTimers[id[i]] || !sound._paused) {
                  self._clearTimer(id[i]);
                  self._endTimers[id[i]] = setTimeout(self._ended.bind(self, sound), timeout);
                }
                self._emit("rate", sound._id);
              }
            }
          } else {
            sound = self._soundById(id);
            return sound ? sound._rate : self._rate;
          }
          return self;
        },
        /**
         * Get/set the seek position of a sound. This method can optionally take 0, 1 or 2 arguments.
         *   seek() -> Returns the first sound node's current seek position.
         *   seek(id) -> Returns the sound id's current seek position.
         *   seek(seek) -> Sets the seek position of the first sound node.
         *   seek(seek, id) -> Sets the seek position of passed sound id.
         * @return {Howl/Number} Returns self or the current seek position.
         */
        seek: function() {
          var self = this;
          var args = arguments;
          var seek, id;
          if (args.length === 0) {
            if (self._sounds.length) {
              id = self._sounds[0]._id;
            }
          } else if (args.length === 1) {
            var ids = self._getSoundIds();
            var index = ids.indexOf(args[0]);
            if (index >= 0) {
              id = parseInt(args[0], 10);
            } else if (self._sounds.length) {
              id = self._sounds[0]._id;
              seek = parseFloat(args[0]);
            }
          } else if (args.length === 2) {
            seek = parseFloat(args[0]);
            id = parseInt(args[1], 10);
          }
          if (typeof id === "undefined") {
            return 0;
          }
          if (typeof seek === "number" && (self._state !== "loaded" || self._playLock)) {
            self._queue.push({
              event: "seek",
              action: function() {
                self.seek.apply(self, args);
              }
            });
            return self;
          }
          var sound = self._soundById(id);
          if (sound) {
            if (typeof seek === "number" && seek >= 0) {
              var playing = self.playing(id);
              if (playing) {
                self.pause(id, true);
              }
              sound._seek = seek;
              sound._ended = false;
              self._clearTimer(id);
              if (!self._webAudio && sound._node && !isNaN(sound._node.duration)) {
                sound._node.currentTime = seek;
              }
              var seekAndEmit = function() {
                if (playing) {
                  self.play(id, true);
                }
                self._emit("seek", id);
              };
              if (playing && !self._webAudio) {
                var emitSeek = function() {
                  if (!self._playLock) {
                    seekAndEmit();
                  } else {
                    setTimeout(emitSeek, 0);
                  }
                };
                setTimeout(emitSeek, 0);
              } else {
                seekAndEmit();
              }
            } else {
              if (self._webAudio) {
                var realTime = self.playing(id) ? Howler3.ctx.currentTime - sound._playStart : 0;
                var rateSeek = sound._rateSeek ? sound._rateSeek - sound._seek : 0;
                return sound._seek + (rateSeek + realTime * Math.abs(sound._rate));
              } else {
                return sound._node.currentTime;
              }
            }
          }
          return self;
        },
        /**
         * Check if a specific sound is currently playing or not (if id is provided), or check if at least one of the sounds in the group is playing or not.
         * @param  {Number}  id The sound id to check. If none is passed, the whole sound group is checked.
         * @return {Boolean} True if playing and false if not.
         */
        playing: function(id) {
          var self = this;
          if (typeof id === "number") {
            var sound = self._soundById(id);
            return sound ? !sound._paused : false;
          }
          for (var i = 0; i < self._sounds.length; i++) {
            if (!self._sounds[i]._paused) {
              return true;
            }
          }
          return false;
        },
        /**
         * Get the duration of this sound. Passing a sound id will return the sprite duration.
         * @param  {Number} id The sound id to check. If none is passed, return full source duration.
         * @return {Number} Audio duration in seconds.
         */
        duration: function(id) {
          var self = this;
          var duration = self._duration;
          var sound = self._soundById(id);
          if (sound) {
            duration = self._sprite[sound._sprite][1] / 1e3;
          }
          return duration;
        },
        /**
         * Returns the current loaded state of this Howl.
         * @return {String} 'unloaded', 'loading', 'loaded'
         */
        state: function() {
          return this._state;
        },
        /**
         * Unload and destroy the current Howl object.
         * This will immediately stop all sound instances attached to this group.
         */
        unload: function() {
          var self = this;
          var sounds = self._sounds;
          for (var i = 0; i < sounds.length; i++) {
            if (!sounds[i]._paused) {
              self.stop(sounds[i]._id);
            }
            if (!self._webAudio) {
              self._clearSound(sounds[i]._node);
              sounds[i]._node.removeEventListener("error", sounds[i]._errorFn, false);
              sounds[i]._node.removeEventListener(Howler3._canPlayEvent, sounds[i]._loadFn, false);
              sounds[i]._node.removeEventListener("ended", sounds[i]._endFn, false);
              Howler3._releaseHtml5Audio(sounds[i]._node);
            }
            delete sounds[i]._node;
            self._clearTimer(sounds[i]._id);
          }
          var index = Howler3._howls.indexOf(self);
          if (index >= 0) {
            Howler3._howls.splice(index, 1);
          }
          var remCache = true;
          for (i = 0; i < Howler3._howls.length; i++) {
            if (Howler3._howls[i]._src === self._src || self._src.indexOf(Howler3._howls[i]._src) >= 0) {
              remCache = false;
              break;
            }
          }
          if (cache && remCache) {
            delete cache[self._src];
          }
          Howler3.noAudio = false;
          self._state = "unloaded";
          self._sounds = [];
          self = null;
          return null;
        },
        /**
         * Listen to a custom event.
         * @param  {String}   event Event name.
         * @param  {Function} fn    Listener to call.
         * @param  {Number}   id    (optional) Only listen to events for this sound.
         * @param  {Number}   once  (INTERNAL) Marks event to fire only once.
         * @return {Howl}
         */
        on: function(event, fn, id, once) {
          var self = this;
          var events = self["_on" + event];
          if (typeof fn === "function") {
            events.push(once ? { id, fn, once } : { id, fn });
          }
          return self;
        },
        /**
         * Remove a custom event. Call without parameters to remove all events.
         * @param  {String}   event Event name.
         * @param  {Function} fn    Listener to remove. Leave empty to remove all.
         * @param  {Number}   id    (optional) Only remove events for this sound.
         * @return {Howl}
         */
        off: function(event, fn, id) {
          var self = this;
          var events = self["_on" + event];
          var i = 0;
          if (typeof fn === "number") {
            id = fn;
            fn = null;
          }
          if (fn || id) {
            for (i = 0; i < events.length; i++) {
              var isId = id === events[i].id;
              if (fn === events[i].fn && isId || !fn && isId) {
                events.splice(i, 1);
                break;
              }
            }
          } else if (event) {
            self["_on" + event] = [];
          } else {
            var keys = Object.keys(self);
            for (i = 0; i < keys.length; i++) {
              if (keys[i].indexOf("_on") === 0 && Array.isArray(self[keys[i]])) {
                self[keys[i]] = [];
              }
            }
          }
          return self;
        },
        /**
         * Listen to a custom event and remove it once fired.
         * @param  {String}   event Event name.
         * @param  {Function} fn    Listener to call.
         * @param  {Number}   id    (optional) Only listen to events for this sound.
         * @return {Howl}
         */
        once: function(event, fn, id) {
          var self = this;
          self.on(event, fn, id, 1);
          return self;
        },
        /**
         * Emit all events of a specific type and pass the sound id.
         * @param  {String} event Event name.
         * @param  {Number} id    Sound ID.
         * @param  {Number} msg   Message to go with event.
         * @return {Howl}
         */
        _emit: function(event, id, msg) {
          var self = this;
          var events = self["_on" + event];
          for (var i = events.length - 1; i >= 0; i--) {
            if (!events[i].id || events[i].id === id || event === "load") {
              setTimeout(function(fn) {
                fn.call(this, id, msg);
              }.bind(self, events[i].fn), 0);
              if (events[i].once) {
                self.off(event, events[i].fn, events[i].id);
              }
            }
          }
          self._loadQueue(event);
          return self;
        },
        /**
         * Queue of actions initiated before the sound has loaded.
         * These will be called in sequence, with the next only firing
         * after the previous has finished executing (even if async like play).
         * @return {Howl}
         */
        _loadQueue: function(event) {
          var self = this;
          if (self._queue.length > 0) {
            var task = self._queue[0];
            if (task.event === event) {
              self._queue.shift();
              self._loadQueue();
            }
            if (!event) {
              task.action();
            }
          }
          return self;
        },
        /**
         * Fired when playback ends at the end of the duration.
         * @param  {Sound} sound The sound object to work with.
         * @return {Howl}
         */
        _ended: function(sound) {
          var self = this;
          var sprite = sound._sprite;
          if (!self._webAudio && sound._node && !sound._node.paused && !sound._node.ended && sound._node.currentTime < sound._stop) {
            setTimeout(self._ended.bind(self, sound), 100);
            return self;
          }
          var loop = !!(sound._loop || self._sprite[sprite][2]);
          self._emit("end", sound._id);
          if (!self._webAudio && loop) {
            self.stop(sound._id, true).play(sound._id);
          }
          if (self._webAudio && loop) {
            self._emit("play", sound._id);
            sound._seek = sound._start || 0;
            sound._rateSeek = 0;
            sound._playStart = Howler3.ctx.currentTime;
            var timeout = (sound._stop - sound._start) * 1e3 / Math.abs(sound._rate);
            self._endTimers[sound._id] = setTimeout(self._ended.bind(self, sound), timeout);
          }
          if (self._webAudio && !loop) {
            sound._paused = true;
            sound._ended = true;
            sound._seek = sound._start || 0;
            sound._rateSeek = 0;
            self._clearTimer(sound._id);
            self._cleanBuffer(sound._node);
            Howler3._autoSuspend();
          }
          if (!self._webAudio && !loop) {
            self.stop(sound._id, true);
          }
          return self;
        },
        /**
         * Clear the end timer for a sound playback.
         * @param  {Number} id The sound ID.
         * @return {Howl}
         */
        _clearTimer: function(id) {
          var self = this;
          if (self._endTimers[id]) {
            if (typeof self._endTimers[id] !== "function") {
              clearTimeout(self._endTimers[id]);
            } else {
              var sound = self._soundById(id);
              if (sound && sound._node) {
                sound._node.removeEventListener("ended", self._endTimers[id], false);
              }
            }
            delete self._endTimers[id];
          }
          return self;
        },
        /**
         * Return the sound identified by this ID, or return null.
         * @param  {Number} id Sound ID
         * @return {Object}    Sound object or null.
         */
        _soundById: function(id) {
          var self = this;
          for (var i = 0; i < self._sounds.length; i++) {
            if (id === self._sounds[i]._id) {
              return self._sounds[i];
            }
          }
          return null;
        },
        /**
         * Return an inactive sound from the pool or create a new one.
         * @return {Sound} Sound playback object.
         */
        _inactiveSound: function() {
          var self = this;
          self._drain();
          for (var i = 0; i < self._sounds.length; i++) {
            if (self._sounds[i]._ended) {
              return self._sounds[i].reset();
            }
          }
          return new Sound2(self);
        },
        /**
         * Drain excess inactive sounds from the pool.
         */
        _drain: function() {
          var self = this;
          var limit = self._pool;
          var cnt = 0;
          var i = 0;
          if (self._sounds.length < limit) {
            return;
          }
          for (i = 0; i < self._sounds.length; i++) {
            if (self._sounds[i]._ended) {
              cnt++;
            }
          }
          for (i = self._sounds.length - 1; i >= 0; i--) {
            if (cnt <= limit) {
              return;
            }
            if (self._sounds[i]._ended) {
              if (self._webAudio && self._sounds[i]._node) {
                self._sounds[i]._node.disconnect(0);
              }
              self._sounds.splice(i, 1);
              cnt--;
            }
          }
        },
        /**
         * Get all ID's from the sounds pool.
         * @param  {Number} id Only return one ID if one is passed.
         * @return {Array}    Array of IDs.
         */
        _getSoundIds: function(id) {
          var self = this;
          if (typeof id === "undefined") {
            var ids = [];
            for (var i = 0; i < self._sounds.length; i++) {
              ids.push(self._sounds[i]._id);
            }
            return ids;
          } else {
            return [id];
          }
        },
        /**
         * Load the sound back into the buffer source.
         * @param  {Sound} sound The sound object to work with.
         * @return {Howl}
         */
        _refreshBuffer: function(sound) {
          var self = this;
          sound._node.bufferSource = Howler3.ctx.createBufferSource();
          sound._node.bufferSource.buffer = cache[self._src];
          if (sound._panner) {
            sound._node.bufferSource.connect(sound._panner);
          } else {
            sound._node.bufferSource.connect(sound._node);
          }
          sound._node.bufferSource.loop = sound._loop;
          if (sound._loop) {
            sound._node.bufferSource.loopStart = sound._start || 0;
            sound._node.bufferSource.loopEnd = sound._stop || 0;
          }
          sound._node.bufferSource.playbackRate.setValueAtTime(sound._rate, Howler3.ctx.currentTime);
          return self;
        },
        /**
         * Prevent memory leaks by cleaning up the buffer source after playback.
         * @param  {Object} node Sound's audio node containing the buffer source.
         * @return {Howl}
         */
        _cleanBuffer: function(node) {
          var self = this;
          var isIOS = Howler3._navigator && Howler3._navigator.vendor.indexOf("Apple") >= 0;
          if (!node.bufferSource) {
            return self;
          }
          if (Howler3._scratchBuffer && node.bufferSource) {
            node.bufferSource.onended = null;
            node.bufferSource.disconnect(0);
            if (isIOS) {
              try {
                node.bufferSource.buffer = Howler3._scratchBuffer;
              } catch (e) {
              }
            }
          }
          node.bufferSource = null;
          return self;
        },
        /**
         * Set the source to a 0-second silence to stop any downloading (except in IE).
         * @param  {Object} node Audio node to clear.
         */
        _clearSound: function(node) {
          var checkIE = /MSIE |Trident\//.test(Howler3._navigator && Howler3._navigator.userAgent);
          if (!checkIE) {
            node.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA";
          }
        }
      };
      var Sound2 = function(howl) {
        this._parent = howl;
        this.init();
      };
      Sound2.prototype = {
        /**
         * Initialize a new Sound object.
         * @return {Sound}
         */
        init: function() {
          var self = this;
          var parent = self._parent;
          self._muted = parent._muted;
          self._loop = parent._loop;
          self._volume = parent._volume;
          self._rate = parent._rate;
          self._seek = 0;
          self._paused = true;
          self._ended = true;
          self._sprite = "__default";
          self._id = ++Howler3._counter;
          parent._sounds.push(self);
          self.create();
          return self;
        },
        /**
         * Create and setup a new sound object, whether HTML5 Audio or Web Audio.
         * @return {Sound}
         */
        create: function() {
          var self = this;
          var parent = self._parent;
          var volume = Howler3._muted || self._muted || self._parent._muted ? 0 : self._volume;
          if (parent._webAudio) {
            self._node = typeof Howler3.ctx.createGain === "undefined" ? Howler3.ctx.createGainNode() : Howler3.ctx.createGain();
            self._node.gain.setValueAtTime(volume, Howler3.ctx.currentTime);
            self._node.paused = true;
            self._node.connect(Howler3.masterGain);
          } else if (!Howler3.noAudio) {
            self._node = Howler3._obtainHtml5Audio();
            self._errorFn = self._errorListener.bind(self);
            self._node.addEventListener("error", self._errorFn, false);
            self._loadFn = self._loadListener.bind(self);
            self._node.addEventListener(Howler3._canPlayEvent, self._loadFn, false);
            self._endFn = self._endListener.bind(self);
            self._node.addEventListener("ended", self._endFn, false);
            self._node.src = parent._src;
            self._node.preload = parent._preload === true ? "auto" : parent._preload;
            self._node.volume = volume * Howler3.volume();
            self._node.load();
          }
          return self;
        },
        /**
         * Reset the parameters of this sound to the original state (for recycle).
         * @return {Sound}
         */
        reset: function() {
          var self = this;
          var parent = self._parent;
          self._muted = parent._muted;
          self._loop = parent._loop;
          self._volume = parent._volume;
          self._rate = parent._rate;
          self._seek = 0;
          self._rateSeek = 0;
          self._paused = true;
          self._ended = true;
          self._sprite = "__default";
          self._id = ++Howler3._counter;
          return self;
        },
        /**
         * HTML5 Audio error listener callback.
         */
        _errorListener: function() {
          var self = this;
          self._parent._emit("loaderror", self._id, self._node.error ? self._node.error.code : 0);
          self._node.removeEventListener("error", self._errorFn, false);
        },
        /**
         * HTML5 Audio canplaythrough listener callback.
         */
        _loadListener: function() {
          var self = this;
          var parent = self._parent;
          parent._duration = Math.ceil(self._node.duration * 10) / 10;
          if (Object.keys(parent._sprite).length === 0) {
            parent._sprite = { __default: [0, parent._duration * 1e3] };
          }
          if (parent._state !== "loaded") {
            parent._state = "loaded";
            parent._emit("load");
            parent._loadQueue();
          }
          self._node.removeEventListener(Howler3._canPlayEvent, self._loadFn, false);
        },
        /**
         * HTML5 Audio ended listener callback.
         */
        _endListener: function() {
          var self = this;
          var parent = self._parent;
          if (parent._duration === Infinity) {
            parent._duration = Math.ceil(self._node.duration * 10) / 10;
            if (parent._sprite.__default[1] === Infinity) {
              parent._sprite.__default[1] = parent._duration * 1e3;
            }
            parent._ended(self);
          }
          self._node.removeEventListener("ended", self._endFn, false);
        }
      };
      var cache = {};
      var loadBuffer = function(self) {
        var url = self._src;
        if (cache[url]) {
          self._duration = cache[url].duration;
          loadSound(self);
          return;
        }
        if (/^data:[^;]+;base64,/.test(url)) {
          var data = atob(url.split(",")[1]);
          var dataView = new Uint8Array(data.length);
          for (var i = 0; i < data.length; ++i) {
            dataView[i] = data.charCodeAt(i);
          }
          decodeAudioData(dataView.buffer, self);
        } else {
          var xhr = new XMLHttpRequest();
          xhr.open(self._xhr.method, url, true);
          xhr.withCredentials = self._xhr.withCredentials;
          xhr.responseType = "arraybuffer";
          if (self._xhr.headers) {
            Object.keys(self._xhr.headers).forEach(function(key) {
              xhr.setRequestHeader(key, self._xhr.headers[key]);
            });
          }
          xhr.onload = function() {
            var code = (xhr.status + "")[0];
            if (code !== "0" && code !== "2" && code !== "3") {
              self._emit("loaderror", null, "Failed loading audio file with status: " + xhr.status + ".");
              return;
            }
            decodeAudioData(xhr.response, self);
          };
          xhr.onerror = function() {
            if (self._webAudio) {
              self._html5 = true;
              self._webAudio = false;
              self._sounds = [];
              delete cache[url];
              self.load();
            }
          };
          safeXhrSend(xhr);
        }
      };
      var safeXhrSend = function(xhr) {
        try {
          xhr.send();
        } catch (e) {
          xhr.onerror();
        }
      };
      var decodeAudioData = function(arraybuffer, self) {
        var error = function() {
          self._emit("loaderror", null, "Decoding audio data failed.");
        };
        var success = function(buffer) {
          if (buffer && self._sounds.length > 0) {
            cache[self._src] = buffer;
            loadSound(self, buffer);
          } else {
            error();
          }
        };
        if (typeof Promise !== "undefined" && Howler3.ctx.decodeAudioData.length === 1) {
          Howler3.ctx.decodeAudioData(arraybuffer).then(success).catch(error);
        } else {
          Howler3.ctx.decodeAudioData(arraybuffer, success, error);
        }
      };
      var loadSound = function(self, buffer) {
        if (buffer && !self._duration) {
          self._duration = buffer.duration;
        }
        if (Object.keys(self._sprite).length === 0) {
          self._sprite = { __default: [0, self._duration * 1e3] };
        }
        if (self._state !== "loaded") {
          self._state = "loaded";
          self._emit("load");
          self._loadQueue();
        }
      };
      var setupAudioContext = function() {
        if (!Howler3.usingWebAudio) {
          return;
        }
        try {
          if (typeof AudioContext !== "undefined") {
            Howler3.ctx = new AudioContext();
          } else if (typeof webkitAudioContext !== "undefined") {
            Howler3.ctx = new webkitAudioContext();
          } else {
            Howler3.usingWebAudio = false;
          }
        } catch (e) {
          Howler3.usingWebAudio = false;
        }
        if (!Howler3.ctx) {
          Howler3.usingWebAudio = false;
        }
        var iOS = /iP(hone|od|ad)/.test(Howler3._navigator && Howler3._navigator.platform);
        var appVersion = Howler3._navigator && Howler3._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/);
        var version = appVersion ? parseInt(appVersion[1], 10) : null;
        if (iOS && version && version < 9) {
          var safari = /safari/.test(Howler3._navigator && Howler3._navigator.userAgent.toLowerCase());
          if (Howler3._navigator && !safari) {
            Howler3.usingWebAudio = false;
          }
        }
        if (Howler3.usingWebAudio) {
          Howler3.masterGain = typeof Howler3.ctx.createGain === "undefined" ? Howler3.ctx.createGainNode() : Howler3.ctx.createGain();
          Howler3.masterGain.gain.setValueAtTime(Howler3._muted ? 0 : Howler3._volume, Howler3.ctx.currentTime);
          Howler3.masterGain.connect(Howler3.ctx.destination);
        }
        Howler3._setup();
      };
      if (typeof define === "function" && define.amd) {
        define([], function() {
          return {
            Howler: Howler3,
            Howl: Howl3
          };
        });
      }
      if (typeof exports !== "undefined") {
        exports.Howler = Howler3;
        exports.Howl = Howl3;
      }
      if (typeof global !== "undefined") {
        global.HowlerGlobal = HowlerGlobal2;
        global.Howler = Howler3;
        global.Howl = Howl3;
        global.Sound = Sound2;
      } else if (typeof window !== "undefined") {
        window.HowlerGlobal = HowlerGlobal2;
        window.Howler = Howler3;
        window.Howl = Howl3;
        window.Sound = Sound2;
      }
    })();
    (function() {
      "use strict";
      HowlerGlobal.prototype._pos = [0, 0, 0];
      HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0];
      HowlerGlobal.prototype.stereo = function(pan) {
        var self = this;
        if (!self.ctx || !self.ctx.listener) {
          return self;
        }
        for (var i = self._howls.length - 1; i >= 0; i--) {
          self._howls[i].stereo(pan);
        }
        return self;
      };
      HowlerGlobal.prototype.pos = function(x, y, z) {
        var self = this;
        if (!self.ctx || !self.ctx.listener) {
          return self;
        }
        y = typeof y !== "number" ? self._pos[1] : y;
        z = typeof z !== "number" ? self._pos[2] : z;
        if (typeof x === "number") {
          self._pos = [x, y, z];
          if (typeof self.ctx.listener.positionX !== "undefined") {
            self.ctx.listener.positionX.setTargetAtTime(self._pos[0], Howler.ctx.currentTime, 0.1);
            self.ctx.listener.positionY.setTargetAtTime(self._pos[1], Howler.ctx.currentTime, 0.1);
            self.ctx.listener.positionZ.setTargetAtTime(self._pos[2], Howler.ctx.currentTime, 0.1);
          } else {
            self.ctx.listener.setPosition(self._pos[0], self._pos[1], self._pos[2]);
          }
        } else {
          return self._pos;
        }
        return self;
      };
      HowlerGlobal.prototype.orientation = function(x, y, z, xUp, yUp, zUp) {
        var self = this;
        if (!self.ctx || !self.ctx.listener) {
          return self;
        }
        var or = self._orientation;
        y = typeof y !== "number" ? or[1] : y;
        z = typeof z !== "number" ? or[2] : z;
        xUp = typeof xUp !== "number" ? or[3] : xUp;
        yUp = typeof yUp !== "number" ? or[4] : yUp;
        zUp = typeof zUp !== "number" ? or[5] : zUp;
        if (typeof x === "number") {
          self._orientation = [x, y, z, xUp, yUp, zUp];
          if (typeof self.ctx.listener.forwardX !== "undefined") {
            self.ctx.listener.forwardX.setTargetAtTime(x, Howler.ctx.currentTime, 0.1);
            self.ctx.listener.forwardY.setTargetAtTime(y, Howler.ctx.currentTime, 0.1);
            self.ctx.listener.forwardZ.setTargetAtTime(z, Howler.ctx.currentTime, 0.1);
            self.ctx.listener.upX.setTargetAtTime(xUp, Howler.ctx.currentTime, 0.1);
            self.ctx.listener.upY.setTargetAtTime(yUp, Howler.ctx.currentTime, 0.1);
            self.ctx.listener.upZ.setTargetAtTime(zUp, Howler.ctx.currentTime, 0.1);
          } else {
            self.ctx.listener.setOrientation(x, y, z, xUp, yUp, zUp);
          }
        } else {
          return or;
        }
        return self;
      };
      Howl.prototype.init = /* @__PURE__ */ (function(_super) {
        return function(o) {
          var self = this;
          self._orientation = o.orientation || [1, 0, 0];
          self._stereo = o.stereo || null;
          self._pos = o.pos || null;
          self._pannerAttr = {
            coneInnerAngle: typeof o.coneInnerAngle !== "undefined" ? o.coneInnerAngle : 360,
            coneOuterAngle: typeof o.coneOuterAngle !== "undefined" ? o.coneOuterAngle : 360,
            coneOuterGain: typeof o.coneOuterGain !== "undefined" ? o.coneOuterGain : 0,
            distanceModel: typeof o.distanceModel !== "undefined" ? o.distanceModel : "inverse",
            maxDistance: typeof o.maxDistance !== "undefined" ? o.maxDistance : 1e4,
            panningModel: typeof o.panningModel !== "undefined" ? o.panningModel : "HRTF",
            refDistance: typeof o.refDistance !== "undefined" ? o.refDistance : 1,
            rolloffFactor: typeof o.rolloffFactor !== "undefined" ? o.rolloffFactor : 1
          };
          self._onstereo = o.onstereo ? [{ fn: o.onstereo }] : [];
          self._onpos = o.onpos ? [{ fn: o.onpos }] : [];
          self._onorientation = o.onorientation ? [{ fn: o.onorientation }] : [];
          return _super.call(this, o);
        };
      })(Howl.prototype.init);
      Howl.prototype.stereo = function(pan, id) {
        var self = this;
        if (!self._webAudio) {
          return self;
        }
        if (self._state !== "loaded") {
          self._queue.push({
            event: "stereo",
            action: function() {
              self.stereo(pan, id);
            }
          });
          return self;
        }
        var pannerType = typeof Howler.ctx.createStereoPanner === "undefined" ? "spatial" : "stereo";
        if (typeof id === "undefined") {
          if (typeof pan === "number") {
            self._stereo = pan;
            self._pos = [pan, 0, 0];
          } else {
            return self._stereo;
          }
        }
        var ids = self._getSoundIds(id);
        for (var i = 0; i < ids.length; i++) {
          var sound = self._soundById(ids[i]);
          if (sound) {
            if (typeof pan === "number") {
              sound._stereo = pan;
              sound._pos = [pan, 0, 0];
              if (sound._node) {
                sound._pannerAttr.panningModel = "equalpower";
                if (!sound._panner || !sound._panner.pan) {
                  setupPanner(sound, pannerType);
                }
                if (pannerType === "spatial") {
                  if (typeof sound._panner.positionX !== "undefined") {
                    sound._panner.positionX.setValueAtTime(pan, Howler.ctx.currentTime);
                    sound._panner.positionY.setValueAtTime(0, Howler.ctx.currentTime);
                    sound._panner.positionZ.setValueAtTime(0, Howler.ctx.currentTime);
                  } else {
                    sound._panner.setPosition(pan, 0, 0);
                  }
                } else {
                  sound._panner.pan.setValueAtTime(pan, Howler.ctx.currentTime);
                }
              }
              self._emit("stereo", sound._id);
            } else {
              return sound._stereo;
            }
          }
        }
        return self;
      };
      Howl.prototype.pos = function(x, y, z, id) {
        var self = this;
        if (!self._webAudio) {
          return self;
        }
        if (self._state !== "loaded") {
          self._queue.push({
            event: "pos",
            action: function() {
              self.pos(x, y, z, id);
            }
          });
          return self;
        }
        y = typeof y !== "number" ? 0 : y;
        z = typeof z !== "number" ? -0.5 : z;
        if (typeof id === "undefined") {
          if (typeof x === "number") {
            self._pos = [x, y, z];
          } else {
            return self._pos;
          }
        }
        var ids = self._getSoundIds(id);
        for (var i = 0; i < ids.length; i++) {
          var sound = self._soundById(ids[i]);
          if (sound) {
            if (typeof x === "number") {
              sound._pos = [x, y, z];
              if (sound._node) {
                if (!sound._panner || sound._panner.pan) {
                  setupPanner(sound, "spatial");
                }
                if (typeof sound._panner.positionX !== "undefined") {
                  sound._panner.positionX.setValueAtTime(x, Howler.ctx.currentTime);
                  sound._panner.positionY.setValueAtTime(y, Howler.ctx.currentTime);
                  sound._panner.positionZ.setValueAtTime(z, Howler.ctx.currentTime);
                } else {
                  sound._panner.setPosition(x, y, z);
                }
              }
              self._emit("pos", sound._id);
            } else {
              return sound._pos;
            }
          }
        }
        return self;
      };
      Howl.prototype.orientation = function(x, y, z, id) {
        var self = this;
        if (!self._webAudio) {
          return self;
        }
        if (self._state !== "loaded") {
          self._queue.push({
            event: "orientation",
            action: function() {
              self.orientation(x, y, z, id);
            }
          });
          return self;
        }
        y = typeof y !== "number" ? self._orientation[1] : y;
        z = typeof z !== "number" ? self._orientation[2] : z;
        if (typeof id === "undefined") {
          if (typeof x === "number") {
            self._orientation = [x, y, z];
          } else {
            return self._orientation;
          }
        }
        var ids = self._getSoundIds(id);
        for (var i = 0; i < ids.length; i++) {
          var sound = self._soundById(ids[i]);
          if (sound) {
            if (typeof x === "number") {
              sound._orientation = [x, y, z];
              if (sound._node) {
                if (!sound._panner) {
                  if (!sound._pos) {
                    sound._pos = self._pos || [0, 0, -0.5];
                  }
                  setupPanner(sound, "spatial");
                }
                if (typeof sound._panner.orientationX !== "undefined") {
                  sound._panner.orientationX.setValueAtTime(x, Howler.ctx.currentTime);
                  sound._panner.orientationY.setValueAtTime(y, Howler.ctx.currentTime);
                  sound._panner.orientationZ.setValueAtTime(z, Howler.ctx.currentTime);
                } else {
                  sound._panner.setOrientation(x, y, z);
                }
              }
              self._emit("orientation", sound._id);
            } else {
              return sound._orientation;
            }
          }
        }
        return self;
      };
      Howl.prototype.pannerAttr = function() {
        var self = this;
        var args = arguments;
        var o, id, sound;
        if (!self._webAudio) {
          return self;
        }
        if (args.length === 0) {
          return self._pannerAttr;
        } else if (args.length === 1) {
          if (typeof args[0] === "object") {
            o = args[0];
            if (typeof id === "undefined") {
              if (!o.pannerAttr) {
                o.pannerAttr = {
                  coneInnerAngle: o.coneInnerAngle,
                  coneOuterAngle: o.coneOuterAngle,
                  coneOuterGain: o.coneOuterGain,
                  distanceModel: o.distanceModel,
                  maxDistance: o.maxDistance,
                  refDistance: o.refDistance,
                  rolloffFactor: o.rolloffFactor,
                  panningModel: o.panningModel
                };
              }
              self._pannerAttr = {
                coneInnerAngle: typeof o.pannerAttr.coneInnerAngle !== "undefined" ? o.pannerAttr.coneInnerAngle : self._coneInnerAngle,
                coneOuterAngle: typeof o.pannerAttr.coneOuterAngle !== "undefined" ? o.pannerAttr.coneOuterAngle : self._coneOuterAngle,
                coneOuterGain: typeof o.pannerAttr.coneOuterGain !== "undefined" ? o.pannerAttr.coneOuterGain : self._coneOuterGain,
                distanceModel: typeof o.pannerAttr.distanceModel !== "undefined" ? o.pannerAttr.distanceModel : self._distanceModel,
                maxDistance: typeof o.pannerAttr.maxDistance !== "undefined" ? o.pannerAttr.maxDistance : self._maxDistance,
                refDistance: typeof o.pannerAttr.refDistance !== "undefined" ? o.pannerAttr.refDistance : self._refDistance,
                rolloffFactor: typeof o.pannerAttr.rolloffFactor !== "undefined" ? o.pannerAttr.rolloffFactor : self._rolloffFactor,
                panningModel: typeof o.pannerAttr.panningModel !== "undefined" ? o.pannerAttr.panningModel : self._panningModel
              };
            }
          } else {
            sound = self._soundById(parseInt(args[0], 10));
            return sound ? sound._pannerAttr : self._pannerAttr;
          }
        } else if (args.length === 2) {
          o = args[0];
          id = parseInt(args[1], 10);
        }
        var ids = self._getSoundIds(id);
        for (var i = 0; i < ids.length; i++) {
          sound = self._soundById(ids[i]);
          if (sound) {
            var pa = sound._pannerAttr;
            pa = {
              coneInnerAngle: typeof o.coneInnerAngle !== "undefined" ? o.coneInnerAngle : pa.coneInnerAngle,
              coneOuterAngle: typeof o.coneOuterAngle !== "undefined" ? o.coneOuterAngle : pa.coneOuterAngle,
              coneOuterGain: typeof o.coneOuterGain !== "undefined" ? o.coneOuterGain : pa.coneOuterGain,
              distanceModel: typeof o.distanceModel !== "undefined" ? o.distanceModel : pa.distanceModel,
              maxDistance: typeof o.maxDistance !== "undefined" ? o.maxDistance : pa.maxDistance,
              refDistance: typeof o.refDistance !== "undefined" ? o.refDistance : pa.refDistance,
              rolloffFactor: typeof o.rolloffFactor !== "undefined" ? o.rolloffFactor : pa.rolloffFactor,
              panningModel: typeof o.panningModel !== "undefined" ? o.panningModel : pa.panningModel
            };
            var panner = sound._panner;
            if (!panner) {
              if (!sound._pos) {
                sound._pos = self._pos || [0, 0, -0.5];
              }
              setupPanner(sound, "spatial");
              panner = sound._panner;
            }
            panner.coneInnerAngle = pa.coneInnerAngle;
            panner.coneOuterAngle = pa.coneOuterAngle;
            panner.coneOuterGain = pa.coneOuterGain;
            panner.distanceModel = pa.distanceModel;
            panner.maxDistance = pa.maxDistance;
            panner.refDistance = pa.refDistance;
            panner.rolloffFactor = pa.rolloffFactor;
            panner.panningModel = pa.panningModel;
          }
        }
        return self;
      };
      Sound.prototype.init = /* @__PURE__ */ (function(_super) {
        return function() {
          var self = this;
          var parent = self._parent;
          self._orientation = parent._orientation;
          self._stereo = parent._stereo;
          self._pos = parent._pos;
          self._pannerAttr = parent._pannerAttr;
          _super.call(this);
          if (self._stereo) {
            parent.stereo(self._stereo);
          } else if (self._pos) {
            parent.pos(self._pos[0], self._pos[1], self._pos[2], self._id);
          }
        };
      })(Sound.prototype.init);
      Sound.prototype.reset = /* @__PURE__ */ (function(_super) {
        return function() {
          var self = this;
          var parent = self._parent;
          self._orientation = parent._orientation;
          self._stereo = parent._stereo;
          self._pos = parent._pos;
          self._pannerAttr = parent._pannerAttr;
          if (self._stereo) {
            parent.stereo(self._stereo);
          } else if (self._pos) {
            parent.pos(self._pos[0], self._pos[1], self._pos[2], self._id);
          } else if (self._panner) {
            self._panner.disconnect(0);
            self._panner = void 0;
            parent._refreshBuffer(self);
          }
          return _super.call(this);
        };
      })(Sound.prototype.reset);
      var setupPanner = function(sound, type) {
        type = type || "spatial";
        if (type === "spatial") {
          sound._panner = Howler.ctx.createPanner();
          sound._panner.coneInnerAngle = sound._pannerAttr.coneInnerAngle;
          sound._panner.coneOuterAngle = sound._pannerAttr.coneOuterAngle;
          sound._panner.coneOuterGain = sound._pannerAttr.coneOuterGain;
          sound._panner.distanceModel = sound._pannerAttr.distanceModel;
          sound._panner.maxDistance = sound._pannerAttr.maxDistance;
          sound._panner.refDistance = sound._pannerAttr.refDistance;
          sound._panner.rolloffFactor = sound._pannerAttr.rolloffFactor;
          sound._panner.panningModel = sound._pannerAttr.panningModel;
          if (typeof sound._panner.positionX !== "undefined") {
            sound._panner.positionX.setValueAtTime(sound._pos[0], Howler.ctx.currentTime);
            sound._panner.positionY.setValueAtTime(sound._pos[1], Howler.ctx.currentTime);
            sound._panner.positionZ.setValueAtTime(sound._pos[2], Howler.ctx.currentTime);
          } else {
            sound._panner.setPosition(sound._pos[0], sound._pos[1], sound._pos[2]);
          }
          if (typeof sound._panner.orientationX !== "undefined") {
            sound._panner.orientationX.setValueAtTime(sound._orientation[0], Howler.ctx.currentTime);
            sound._panner.orientationY.setValueAtTime(sound._orientation[1], Howler.ctx.currentTime);
            sound._panner.orientationZ.setValueAtTime(sound._orientation[2], Howler.ctx.currentTime);
          } else {
            sound._panner.setOrientation(sound._orientation[0], sound._orientation[1], sound._orientation[2]);
          }
        } else {
          sound._panner = Howler.ctx.createStereoPanner();
          sound._panner.pan.setValueAtTime(sound._stereo, Howler.ctx.currentTime);
        }
        sound._panner.connect(sound._node);
        if (!sound._paused) {
          sound._parent.pause(sound._id, true).play(sound._id, true);
        }
      };
    })();
  }
});
var __hw = require_howler();
var __Howl = __hw.Howl;
var __Howler = __hw.Howler;

// src/systems/audio.ts
var MallAudio = class {
  constructor() {
    this.music = null;
    this.crowdAmbience = null;
    this.stepMarble = null;
    this.stepWood = null;
    this.stepSnow = null;
    this.unlocked = false;
    this.muted = false;
  }
  unlock() {
    if (this.unlocked) return;
    this.unlocked = true;
    try {
      this.music = new __Howl({
        src: ["assets/audio/russian_theme.mp3"],
        loop: true,
        volume: 0.24,
        html5: false
      });
      this.crowdAmbience = new __Howl({
        src: ["assets/audio/crowd_ambience.mp3"],
        loop: true,
        volume: 0.19,
        html5: false
      });
      this.stepMarble = new __Howl({
        src: ["assets/audio/step_marble.wav"],
        volume: 0.19
      });
      this.stepWood = new __Howl({
        src: ["assets/audio/step_wood.wav"],
        volume: 0.21
      });
      this.stepSnow = new __Howl({
        src: ["assets/audio/step_snow.wav"],
        volume: 0.22
      });
      if (!this.muted) {
        this.music.play();
        this.crowdAmbience.play();
      }
    } catch {
    }
  }
  playFootstep(surface) {
    if (!this.unlocked || this.muted) return;
    const sound = surface === "snow" ? this.stepSnow : surface === "wood" ? this.stepWood : this.stepMarble;
    if (!sound) return;
    try {
      const id = sound.play();
      sound.rate(0.92 + Math.random() * 0.16, id);
    } catch {
    }
  }
  /** Lower all game sounds a little while someone is speaking. */
  duck(on) {
    try {
      __Howler.volume(on ? 0.3 : 1);
    } catch {
    }
  }
  toggleMute() {
    this.muted = !this.muted;
    __Howler.mute(this.muted);
    if (!this.muted && this.unlocked) {
      if (this.music && !this.music.playing()) this.music.play();
      if (this.crowdAmbience && !this.crowdAmbience.playing()) this.crowdAmbience.play();
    }
    return this.muted;
  }
  isMuted() {
    return this.muted;
  }
};

// src/systems/textures.ts
import * as THREE from "three";
function configureTileTexture(tex, repeatX, repeatY, maxAnisotropy, isColor) {
  if (isColor) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = Math.min(isColor ? 8 : 4, maxAnisotropy);
  tex.needsUpdate = true;
  return tex;
}
async function loadMallTextures(renderer) {
  const loader = new THREE.TextureLoader();
  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  const [
    terrazzo,
    terrazzoNormal,
    terrazzoRoughness,
    wood,
    woodNormal,
    woodRoughness,
    ceramic,
    ceramicNormal,
    ceramicRoughness,
    plaster,
    plasterNormal,
    plasterRoughness,
    snow,
    snowNormal,
    snowRoughness,
    asphalt,
    asphaltNormal,
    asphaltRoughness
  ] = await Promise.all([
    loader.loadAsync("assets/textures/mall_terrazzo.webp"),
    loader.loadAsync("assets/textures/mall_terrazzo_normal.webp"),
    loader.loadAsync("assets/textures/mall_terrazzo_roughness.webp"),
    loader.loadAsync("assets/textures/wood_parquet.webp"),
    loader.loadAsync("assets/textures/wood_parquet_normal.webp"),
    loader.loadAsync("assets/textures/wood_parquet_roughness.webp"),
    loader.loadAsync("assets/textures/ceramic_tile.webp"),
    loader.loadAsync("assets/textures/ceramic_tile_normal.webp"),
    loader.loadAsync("assets/textures/ceramic_tile_roughness.webp"),
    loader.loadAsync("assets/textures/wall_plaster.webp"),
    loader.loadAsync("assets/textures/wall_plaster_normal.webp"),
    loader.loadAsync("assets/textures/wall_plaster_roughness.webp"),
    loader.loadAsync("assets/textures/snow_ground.webp"),
    loader.loadAsync("assets/textures/snow_ground_normal.webp"),
    loader.loadAsync("assets/textures/snow_ground_roughness.webp"),
    loader.loadAsync("assets/textures/asphalt_road.webp"),
    loader.loadAsync("assets/textures/asphalt_road_normal.webp"),
    loader.loadAsync("assets/textures/asphalt_road_roughness.webp")
  ]);
  return {
    terrazzo: configureTileTexture(terrazzo, 1, 1, maxAniso, true),
    terrazzoNormal: configureTileTexture(terrazzoNormal, 1, 1, maxAniso, false),
    terrazzoRoughness: configureTileTexture(terrazzoRoughness, 1, 1, maxAniso, false),
    wood: configureTileTexture(wood, 1, 1, maxAniso, true),
    woodNormal: configureTileTexture(woodNormal, 1, 1, maxAniso, false),
    woodRoughness: configureTileTexture(woodRoughness, 1, 1, maxAniso, false),
    ceramic: configureTileTexture(ceramic, 1, 1, maxAniso, true),
    ceramicNormal: configureTileTexture(ceramicNormal, 1, 1, maxAniso, false),
    ceramicRoughness: configureTileTexture(ceramicRoughness, 1, 1, maxAniso, false),
    plaster: configureTileTexture(plaster, 1, 1, maxAniso, true),
    plasterNormal: configureTileTexture(plasterNormal, 1, 1, maxAniso, false),
    plasterRoughness: configureTileTexture(plasterRoughness, 1, 1, maxAniso, false),
    snow: configureTileTexture(snow, 1, 1, maxAniso, true),
    snowNormal: configureTileTexture(snowNormal, 1, 1, maxAniso, false),
    snowRoughness: configureTileTexture(snowRoughness, 1, 1, maxAniso, false),
    asphalt: configureTileTexture(asphalt, 1, 1, maxAniso, true),
    asphaltNormal: configureTileTexture(asphaltNormal, 1, 1, maxAniso, false),
    asphaltRoughness: configureTileTexture(asphaltRoughness, 1, 1, maxAniso, false)
  };
}
function cloneTiledTexture(base, repeatX, repeatY, isColor = true) {
  const t = base.clone();
  if (isColor) {
    t.colorSpace = THREE.SRGBColorSpace;
  }
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeatX, repeatY);
  t.needsUpdate = true;
  return t;
}
function clonePBRSet(textures, kind, repeatX, repeatY) {
  switch (kind) {
    case "wood":
      return {
        map: cloneTiledTexture(textures.wood, repeatX, repeatY, true),
        normalMap: cloneTiledTexture(textures.woodNormal, repeatX, repeatY, false),
        roughnessMap: cloneTiledTexture(textures.woodRoughness, repeatX, repeatY, false)
      };
    case "ceramic":
      return {
        map: cloneTiledTexture(textures.ceramic, repeatX, repeatY, true),
        normalMap: cloneTiledTexture(textures.ceramicNormal, repeatX, repeatY, false),
        roughnessMap: cloneTiledTexture(textures.ceramicRoughness, repeatX, repeatY, false)
      };
    case "plaster":
      return {
        map: cloneTiledTexture(textures.plaster, repeatX, repeatY, true),
        normalMap: cloneTiledTexture(textures.plasterNormal, repeatX, repeatY, false),
        roughnessMap: cloneTiledTexture(textures.plasterRoughness, repeatX, repeatY, false)
      };
    case "snow":
      return {
        map: cloneTiledTexture(textures.snow, repeatX, repeatY, true),
        normalMap: cloneTiledTexture(textures.snowNormal, repeatX, repeatY, false),
        roughnessMap: cloneTiledTexture(textures.snowRoughness, repeatX, repeatY, false)
      };
    case "asphalt":
      return {
        map: cloneTiledTexture(textures.asphalt, repeatX, repeatY, true),
        normalMap: cloneTiledTexture(textures.asphaltNormal, repeatX, repeatY, false),
        roughnessMap: cloneTiledTexture(textures.asphaltRoughness, repeatX, repeatY, false)
      };
    case "terrazzo":
    default:
      return {
        map: cloneTiledTexture(textures.terrazzo, repeatX, repeatY, true),
        normalMap: cloneTiledTexture(textures.terrazzoNormal, repeatX, repeatY, false),
        roughnessMap: cloneTiledTexture(textures.terrazzoRoughness, repeatX, repeatY, false)
      };
  }
}
function createSignTexture(title, bgColor, fgColor, subtitle, width = 1024, height = 256) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, width, height);
  const grad = ctx.createLinearGradient(0, 0, 0, height);
  grad.addColorStop(0, "rgba(255,255,255,0.20)");
  grad.addColorStop(0.45, "rgba(255,255,255,0.03)");
  grad.addColorStop(0.55, "rgba(0,0,0,0.03)");
  grad.addColorStop(1, "rgba(0,0,0,0.22)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);
  const hGrad = ctx.createLinearGradient(0, 0, width, 0);
  hGrad.addColorStop(0, "rgba(0,0,0,0.12)");
  hGrad.addColorStop(0.5, "rgba(255,255,255,0.06)");
  hGrad.addColorStop(1, "rgba(0,0,0,0.12)");
  ctx.fillStyle = hGrad;
  ctx.fillRect(0, 0, width, height);
  ctx.strokeStyle = "rgba(255,255,255,0.42)";
  ctx.lineWidth = 6;
  ctx.strokeRect(10, 10, width - 20, height - 20);
  ctx.strokeStyle = "rgba(255,255,255,0.16)";
  ctx.lineWidth = 2;
  ctx.strokeRect(20, 20, width - 40, height - 40);
  const upperTitle = title.toUpperCase();
  const maxTextW = width - 84;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  let fontSize = subtitle ? 84 : 98;
  do {
    ctx.font = `700 ${fontSize}px "DejaVu Sans", "Liberation Sans", "Spectral", sans-serif`;
    fontSize -= 3;
  } while (ctx.measureText(upperTitle).width > maxTextW && fontSize > 34);
  const titleY = subtitle ? height * 0.41 : height * 0.52;
  ctx.shadowColor = "rgba(0, 0, 0, 0.42)";
  ctx.shadowBlur = 8;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 3;
  ctx.fillStyle = fgColor;
  ctx.fillText(upperTitle, width / 2, titleY);
  if (subtitle) {
    const upperSub = subtitle.toUpperCase();
    let subSize = 36;
    do {
      ctx.font = `600 ${subSize}px "DejaVu Sans", "Liberation Sans", "Spectral", sans-serif`;
      subSize -= 2;
    } while (ctx.measureText(upperSub).width > maxTextW && subSize > 20);
    ctx.shadowColor = "transparent";
    ctx.fillStyle = "rgba(255,255,255,0.32)";
    ctx.fillRect(width * 0.28, height * 0.63, width * 0.44, 2);
    ctx.shadowColor = "rgba(0, 0, 0, 0.35)";
    ctx.shadowBlur = 4;
    ctx.shadowOffsetY = 2;
    ctx.fillStyle = fgColor;
    ctx.globalAlpha = 0.92;
    ctx.fillText(upperSub, width / 2, height * 0.78);
    ctx.globalAlpha = 1;
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}
function createMenuBoardTexture(lines, header = "\u041C\u0415\u041D\u042E \u041A\u0410\u0424\u0415", bg = "#1e2429") {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1024, 512);
  const grad = ctx.createRadialGradient(512, 256, 80, 512, 256, 560);
  grad.addColorStop(0, "rgba(255,255,255,0.06)");
  grad.addColorStop(1, "rgba(0,0,0,0.35)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 512);
  ctx.strokeStyle = "#d4a66a";
  ctx.lineWidth = 14;
  ctx.strokeRect(14, 14, 996, 484);
  ctx.strokeStyle = "rgba(212,166,106,0.4)";
  ctx.lineWidth = 3;
  ctx.strokeRect(30, 30, 964, 452);
  ctx.fillStyle = "#f5dfb8";
  ctx.font = '700 58px "Spectral", "DejaVu Sans", sans-serif';
  ctx.textAlign = "center";
  ctx.fillText(header, 512, 92);
  ctx.fillStyle = "rgba(245,223,184,0.45)";
  ctx.fillRect(280, 118, 464, 3);
  ctx.fillStyle = "#f2f4f6";
  ctx.font = '400 36px "DejaVu Sans", "Spectral", sans-serif';
  ctx.textAlign = "left";
  lines.forEach((line, i) => {
    const col = i < 4 ? 64 : 536;
    const row = 186 + i % 4 * 76;
    ctx.fillText(line, col, row);
  });
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}
function createTVScreenTexture(variant) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 288;
  const ctx = canvas.getContext("2d");
  const palettes = [
    ["#0b2545", "#134074", "#38a3a5", "#f7b267"],
    ["#1b4332", "#2d6a4f", "#52b788", "#d8f3dc"],
    ["#3d1308", "#9e2a2b", "#e09f3e", "#fff3b0"],
    ["#240046", "#5a189a", "#9d4edd", "#ff9e00"]
  ];
  const p = palettes[variant % palettes.length];
  const sky = ctx.createLinearGradient(0, 0, 0, 288);
  sky.addColorStop(0, p[0]);
  sky.addColorStop(0.55, p[1]);
  sky.addColorStop(1, p[2]);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 512, 288);
  ctx.fillStyle = p[3];
  ctx.beginPath();
  ctx.arc(360 - variant * 55, 105, 42, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(10, 18, 30, 0.45)";
  ctx.beginPath();
  ctx.moveTo(0, 288);
  ctx.lineTo(0, 210);
  ctx.lineTo(130, 145);
  ctx.lineTo(250, 195);
  ctx.lineTo(390, 130);
  ctx.lineTo(512, 185);
  ctx.lineTo(512, 288);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "rgba(10, 14, 22, 0.72)";
  ctx.beginPath();
  ctx.moveTo(0, 288);
  ctx.lineTo(0, 235);
  ctx.lineTo(180, 185);
  ctx.lineTo(320, 230);
  ctx.lineTo(512, 195);
  ctx.lineTo(512, 288);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.85)";
  ctx.font = '700 26px "DejaVu Sans", sans-serif';
  ctx.fillText("4K UHD HDR", 24, 44);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

// src/systems/collision.ts
var CollisionWorld = class {
  constructor() {
    this.colliders = [];
    this.bounds = { minX: -145, maxX: 315, minZ: -205, maxZ: 205 };
  }
  addBox(centerX, centerZ, width, depth, tag) {
    const hw = Math.abs(width) * 0.5;
    const hd = Math.abs(depth) * 0.5;
    this.colliders.push({
      minX: centerX - hw,
      maxX: centerX + hw,
      minZ: centerZ - hd,
      maxZ: centerZ + hd,
      tag
    });
  }
  addMinMax(minX, maxX, minZ, maxZ, tag) {
    this.colliders.push({
      minX: Math.min(minX, maxX),
      maxX: Math.max(minX, maxX),
      minZ: Math.min(minZ, maxZ),
      maxZ: Math.max(minZ, maxZ),
      tag
    });
  }
  getColliderCount() {
    return this.colliders.length;
  }
  /**
   * Resolves a 2D circle (player footprint) against all static AABB colliders.
   * Performs multiple iterations for clean corner sliding with zero snagging.
   */
  resolveCircle(x, z, radius) {
    let rx = Math.max(this.bounds.minX + radius, Math.min(this.bounds.maxX - radius, x));
    let rz = Math.max(this.bounds.minZ + radius, Math.min(this.bounds.maxZ - radius, z));
    let collided = rx !== x || rz !== z;
    for (let iter = 0; iter < 3; iter++) {
      let pushed = false;
      for (let i = 0; i < this.colliders.length; i++) {
        const b = this.colliders[i];
        const closestX = Math.max(b.minX, Math.min(rx, b.maxX));
        const closestZ = Math.max(b.minZ, Math.min(rz, b.maxZ));
        const dx = rx - closestX;
        const dz = rz - closestZ;
        const distSq = dx * dx + dz * dz;
        if (distSq < radius * radius) {
          collided = true;
          pushed = true;
          if (distSq > 1e-8) {
            const dist = Math.sqrt(distSq);
            const overlap = radius - dist;
            rx += dx / dist * overlap;
            rz += dz / dist * overlap;
          } else {
            const leftPen = rx - b.minX;
            const rightPen = b.maxX - rx;
            const topPen = rz - b.minZ;
            const bottomPen = b.maxZ - rz;
            const minPen = Math.min(leftPen, rightPen, topPen, bottomPen);
            if (minPen === leftPen) rx = b.minX - radius;
            else if (minPen === rightPen) rx = b.maxX + radius;
            else if (minPen === topPen) rz = b.minZ - radius;
            else rz = b.maxZ + radius;
          }
        }
      }
      if (!pushed) break;
    }
    rx = Math.max(this.bounds.minX + radius, Math.min(this.bounds.maxX - radius, rx));
    rz = Math.max(this.bounds.minZ + radius, Math.min(this.bounds.maxZ - radius, rz));
    return { x: rx, z: rz, collided };
  }
  isPointFree(x, z, radius = 0.35) {
    const res = this.resolveCircle(x, z, radius);
    return Math.hypot(res.x - x, res.z - z) < 0.02;
  }
};

// src/systems/camera.ts
import * as THREE2 from "three";
var IsometricCameraRig = class {
  constructor(canvas, aspect) {
    this.target = new THREE2.Vector3(0, 0.9, 24);
    this.desiredTarget = new THREE2.Vector3(0, 0.9, 24);
    /** Horizontal orbit yaw around the player (radians). Default 0 = looking North (-Z) */
    this.yaw = 0;
    this.targetYaw = 0;
    /** High-angle isometric pitch above horizontal (radians). ~54 deg gives clear interior visibility */
    this.pitch = 0.92;
    this.targetPitch = 0.92;
    /** Distance from target */
    this.distance = 22;
    this.targetDistance = 22;
    this.minDistance = 2.8;
    this.maxDistance = 96;
    this.minPitch = -.055;
    this.maxPitch = 1.28;
    this.overviewMode = false;
    this.activePointerId = null;
    this.lastPointerX = 0;
    this.lastPointerY = 0;
    this.touchPointers = /* @__PURE__ */ new Map();
    this.lastPinchDist = null;
    this.onPointerDown = (e) => {
      if (e.pointerType === "mouse" && e.button !== 0 && e.button !== 2) return;
      if (e.pointerType === "touch") {
        this.touchPointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (this.touchPointers.size === 2) {
          const pts = Array.from(this.touchPointers.values());
          this.lastPinchDist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
          return;
        }
      }
      if (this.activePointerId === null) {
        this.activePointerId = e.pointerId;
        this.lastPointerX = e.clientX;
        this.lastPointerY = e.clientY;
      }
    };
    this.onPointerMove = (e) => {
      if (e.pointerType === "touch" && this.touchPointers.has(e.pointerId)) {
        this.touchPointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (this.touchPointers.size === 2) {
          const pts = Array.from(this.touchPointers.values());
          const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
          if (this.lastPinchDist !== null) {
            const delta = (this.lastPinchDist - dist) * 0.08;
            this.targetDistance = THREE2.MathUtils.clamp(
              this.targetDistance + delta,
              this.minDistance,
              this.maxDistance
            );
          }
          this.lastPinchDist = dist;
          return;
        }
      }
      if (this.activePointerId !== e.pointerId) return;
      const dx = e.clientX - this.lastPointerX;
      const dy = e.clientY - this.lastPointerY;
      this.lastPointerX = e.clientX;
      this.lastPointerY = e.clientY;
      this.rotateBy(dx, dy);
    };
    this.onPointerUp = (e) => {
      this.touchPointers.delete(e.pointerId);
      if (this.touchPointers.size < 2) {
        this.lastPinchDist = null;
      }
      if (this.activePointerId === e.pointerId) {
        this.activePointerId = null;
      }
    };
    this.onWheel = (e) => {
      e.preventDefault();
      if (this.overviewMode) {
        this.overviewMode = false;
      }
      const delta = Math.sign(e.deltaY) * Math.min(Math.abs(e.deltaY), 120) * 0.03;
      this.targetDistance = THREE2.MathUtils.clamp(
        this.targetDistance + delta,
        this.minDistance,
        this.maxDistance
      );
    };
    this.canvas = canvas;
    this.camera = new THREE2.PerspectiveCamera(44, aspect, 0.5, 760);
    this.updateCameraTransform();
    this.bindEvents();
  }
  bindEvents() {
    this.canvas.addEventListener("pointerdown", this.onPointerDown);
    window.addEventListener("pointermove", this.onPointerMove);
    window.addEventListener("pointerup", this.onPointerUp);
    window.addEventListener("pointercancel", this.onPointerUp);
    this.canvas.addEventListener("wheel", this.onWheel, { passive: false });
    this.canvas.addEventListener("contextmenu", (e) => e.preventDefault());
  }
  dispose() {
    this.canvas.removeEventListener("pointerdown", this.onPointerDown);
    window.removeEventListener("pointermove", this.onPointerMove);
    window.removeEventListener("pointerup", this.onPointerUp);
    window.removeEventListener("pointercancel", this.onPointerUp);
    this.canvas.removeEventListener("wheel", this.onWheel);
  }
  isUserDragging() {
    return this.activePointerId !== null;
  }
  rotateBy(dx, dy) {
    this.targetYaw -= dx * 65e-4;
    this.targetPitch = THREE2.MathUtils.clamp(
      this.targetPitch + dy * 45e-4,
      this.minPitch,
      this.maxPitch
    );
  }
  /** How far (metres on the ground) the player can see around the character right now. */
  getViewRadius() {
    return this.overviewMode ? 260 : Math.max(85, this.distance * 1.7 + 40);
  }
  setAngles(yaw, pitch = 0.72, distance = 26) {
    this.targetYaw = yaw;
    this.yaw = yaw;
    this.targetPitch = THREE2.MathUtils.clamp(pitch, this.minPitch, this.maxPitch);
    this.pitch = this.targetPitch;
    this.targetDistance = THREE2.MathUtils.clamp(distance, this.minDistance, this.maxDistance);
    this.distance = this.targetDistance;
  }
  getYaw() {
    return this.yaw;
  }
  setOverview(enabled) {
    this.overviewMode = enabled;
  }
  isOverview() {
    return this.overviewMode;
  }
  snapTo(x, z) {
    this.target.set(x, this.targetDistance<9?1.54:.9, z);
    this.desiredTarget.set(x, 0.9, z);
    this.updateCameraTransform();
  }
  resize(width, height) {
    if (width <= 0 || height <= 0) return;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
  }
  update(dt, playerX, playerZ, titleMode) {
    const smooth = 1 - Math.exp(-7.5 * dt);
    if (titleMode) {
      this.targetYaw += dt * 0.055;
      this.desiredTarget.set(0, 0.5, 4);
      this.target.lerp(this.desiredTarget, smooth);
      this.yaw = THREE2.MathUtils.lerp(this.yaw, this.targetYaw, smooth);
      this.pitch = THREE2.MathUtils.lerp(this.pitch, 0.9, smooth);
      this.distance = THREE2.MathUtils.lerp(this.distance, 42, smooth);
    } else if (this.overviewMode) {
      let ovX = playerX;
      let ovZ = playerZ;
      let ovDist = 112;
      if (Math.abs(playerZ) <= 44 && playerX >= -84 && playerX < 60) {
        ovX = -10;
        ovZ = 0;
        ovDist = 118;
      } else if (Math.abs(playerZ) <= 44 && playerX >= 60 && playerX < 152) {
        ovX = 106;
        ovZ = 0;
        ovDist = 102;
      } else if (Math.abs(playerZ) <= 44 && playerX >= 152) {
        ovX = 208;
        ovZ = 0;
        ovDist = 116;
      } else if (playerZ < -48 && playerZ > -118) {
        ovX = 20;
        ovZ = -82;
        ovDist = 120;
      } else if (playerZ > 48 && playerZ < 108 && playerX < 102) {
        ovX = 32;
        ovZ = 70;
        ovDist = 112;
      } else if (playerZ > 48 && playerZ < 108 && playerX >= 102) {
        ovX = 162;
        ovZ = 76;
        ovDist = 112;
      }
      this.desiredTarget.set(ovX, 0.5, ovZ);
      this.target.lerp(this.desiredTarget, smooth);
      this.yaw = THREE2.MathUtils.lerp(this.yaw, this.targetYaw, smooth);
      this.pitch = THREE2.MathUtils.lerp(this.pitch, 1.12, smooth);
      this.distance = THREE2.MathUtils.lerp(this.distance, ovDist, smooth);
    } else {
      this.desiredTarget.set(playerX, this.targetDistance < 9 ? 1.54 : .95, playerZ);
      this.target.lerp(this.desiredTarget, smooth);
      this.yaw = THREE2.MathUtils.lerp(this.yaw, this.targetYaw, 1 - Math.exp(-10 * dt));
      this.pitch = THREE2.MathUtils.lerp(this.pitch, this.targetPitch, 1 - Math.exp(-10 * dt));
      this.distance = THREE2.MathUtils.lerp(this.distance, this.targetDistance, 1 - Math.exp(-10 * dt));
    }
    this.updateCameraTransform();
  }
  updateCameraTransform() {
    const horizDist = Math.cos(this.pitch) * this.distance;
    const vertDist = Math.sin(this.pitch) * this.distance;
    const camX = this.target.x + Math.sin(this.yaw) * horizDist;
    const camY = this.target.y + vertDist;
    const camZ = this.target.z + Math.cos(this.yaw) * horizDist;
    this.camera.position.set(camX, camY, camZ);
    // Raise the view over nearby walls when crossing a doorway.
    if(this.obstacles && this.distance<10 && !this.overviewMode){
      const dx=camX-this.target.x,dz=camZ-this.target.z;
      let high=false;
      for(const b of this.obstacles){
        if(!b.tag?.includes("_wall_")&&!b.tag?.includes("_front_"))continue;
        const x1=(b.minX-this.target.x)/(dx||1e-8),x2=(b.maxX-this.target.x)/(dx||1e-8);
        const z1=(b.minZ-this.target.z)/(dz||1e-8),z2=(b.maxZ-this.target.z)/(dz||1e-8);
        if(Math.max(0,Math.min(x1,x2),Math.min(z1,z2))<=Math.min(1,Math.max(x1,x2),Math.max(z1,z2))){high=true;break}
      }
      this.lift=THREE2.MathUtils.lerp(this.lift||0,high?1:0,high ? .39 : .18);
      if(this.lift>.001){
        const angle=this.pitch+(1.42-this.pitch)*this.lift;
        const radius=this.distance*Math.cos(angle);
        this.camera.position.set(this.target.x+Math.sin(this.yaw)*radius,this.target.y+this.distance*Math.sin(angle),this.target.z+Math.cos(this.yaw)*radius);
      }
    }
    const fov=this.distance<10 && this.camera.aspect<.8 ? 66 : this.distance<10 ? 50 : 44;
    if(this.camera.fov!==fov){this.camera.fov=fov;this.camera.updateProjectionMatrix()}
    const far=this.distance<10 ? 72 : 760;
    if(this.camera.far!==far){this.camera.far=far;this.camera.updateProjectionMatrix()}
    this.camera.lookAt(this.target);
  }
};

// src/systems/player.ts
import * as THREE3 from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
var PlayerController = class {
  constructor(onStep) {
    this.group = new THREE3.Group();
    this.x = 0;
    this.z = 25.5;
    this.yaw = Math.PI;
    // Facing North (-Z) into the mall plaza
    this.isMoving = false;
    this.radius = 0.38;
    /** Multiplier for phones/tablets (1 = normal). Raise it to make touch movement faster. */
    this.speedScale = 1;
    this.walkSpeed = 7.6;
    // meters/sec brisk comfortable exploration pace
    this.sprintSpeed = 12.6;
    this.keys = /* @__PURE__ */ new Set();
    this.walkPhase = 0;
    this.lastStepSign = 1;
    this.idleTime = 0;
    /**
     * Latched movement reference yaw so that dragging/rotating the camera while
     * walking NEVER twists or interrupts the character's intended travel direction.
     */
    this.lockedMoveYaw = null;
    // Articulated rig references from player.glb
    this.pelvis = null;
    this.torso = null;
    this.leftArm = null;
    this.rightArm = null;
    this.leftLeg = null;
    this.rightLeg = null;
    this.basePelvisY = 0.88;
    this.onStep = null;
    this.onKeyDown = (e) => {
      const code = e.code;
      if (code === "KeyW" || code === "KeyA" || code === "KeyS" || code === "KeyD" || code === "ArrowUp" || code === "ArrowDown" || code === "ArrowLeft" || code === "ArrowRight" || code === "ShiftLeft" || code === "ShiftRight") {
        if (code !== "ShiftLeft" && code !== "ShiftRight") e.preventDefault();
        this.keys.add(code);
      }
    };
    this.onKeyUp = (e) => {
      this.keys.delete(e.code);
    };
    this.onBlur = () => {
      this.keys.clear();
      this.lockedMoveYaw = null;
    };
    this.onStep = onStep ?? null;
    this.group.name = "PlayerCharacter";
    this.group.position.set(this.x, 0, this.z);
    this.group.rotation.y = this.yaw;
    this.bindInput();
  }
  async loadModel() {
    const loader = new GLTFLoader();
    const gltf = await loader.loadAsync("assets/models/player.glb");
    const model = gltf.scene;
    model.updateMatrixWorld(true);
    const box = new THREE3.Box3().setFromObject(model);
    if (isFinite(box.min.y)) {
      model.position.y -= box.min.y;
    }
    model.traverse((obj) => {
      if (obj.isMesh) {
        obj.castShadow = true;
        obj.receiveShadow = true;
      }
    });
    this.pelvis = model.getObjectByName("Pelvis") ?? null;
    this.torso = model.getObjectByName("Torso") ?? null;
    this.leftArm = model.getObjectByName("LeftArmPivot") ?? null;
    this.rightArm = model.getObjectByName("RightArmPivot") ?? null;
    this.leftLeg = model.getObjectByName("LeftLegPivot") ?? null;
    this.rightLeg = model.getObjectByName("RightLegPivot") ?? null;
    if (this.pelvis) {
      this.basePelvisY = this.pelvis.position.y;
    }
    const shadowDisc = new THREE3.Mesh(
      new THREE3.CircleGeometry(0.42, 24),
      new THREE3.MeshBasicMaterial({
        color: 1054752,
        transparent: true,
        opacity: 0.22,
        depthWrite: false
      })
    );
    // Center-to-rim opacity falloff with no texture lookup.
    const rgba = new Float32Array(shadowDisc.geometry.attributes.position.count * 4).fill(1);
    for (let i=7; i<rgba.length; i+=4) rgba[i]=0;
    shadowDisc.geometry.setAttribute("color", new THREE3.BufferAttribute(rgba,4));
    shadowDisc.material.vertexColors = true;
    shadowDisc.material.opacity = 0.56;
    shadowDisc.rotation.x = -Math.PI / 2;
    shadowDisc.position.y = 0.02;
    this.group.add(shadowDisc);
    this.group.add(model);
  }
  bindInput() {
    window.addEventListener("keydown", this.onKeyDown);
    window.addEventListener("keyup", this.onKeyUp);
    window.addEventListener("blur", this.onBlur);
  }
  dispose() {
    window.removeEventListener("keydown", this.onKeyDown);
    window.removeEventListener("keyup", this.onKeyUp);
    window.removeEventListener("blur", this.onBlur);
  }
  teleport(x, z, yaw) {
    this.x = x;
    this.z = z;
    if (typeof yaw === "number") {
      this.yaw = yaw;
    }
    this.lockedMoveYaw = null;
    this.group.position.set(this.x, 0, this.z);
    this.group.rotation.y = this.yaw;
  }
  readMoveInput(joystick) {
    let right = 0;
    let forward = 0;
    let sprint = this.keys.has("ShiftLeft") || this.keys.has("ShiftRight");
    if (this.keys.has("KeyW") || this.keys.has("ArrowUp")) forward += 1;
    if (this.keys.has("KeyS") || this.keys.has("ArrowDown")) forward -= 1;
    if (this.keys.has("KeyD") || this.keys.has("ArrowRight")) right += 1;
    if (this.keys.has("KeyA") || this.keys.has("ArrowLeft")) right -= 1;
    if (joystick && (Math.abs(joystick.right) > 0.01 || Math.abs(joystick.forward) > 0.01)) {
      right += joystick.right;
      forward += joystick.forward;
      if (joystick.sprint) sprint = true;
    }
    if (typeof navigator !== "undefined" && navigator.getGamepads) {
      const pads = navigator.getGamepads();
      for (let i = 0; i < pads.length; i++) {
        const gp = pads[i];
        if (!gp) continue;
        const ax = gp.axes[0] ?? 0;
        const ay = gp.axes[1] ?? 0;
        if (Math.abs(ax) > 0.2) right += ax;
        if (Math.abs(ay) > 0.2) forward -= ay;
        if (gp.buttons[12]?.pressed) forward += 1;
        if (gp.buttons[13]?.pressed) forward -= 1;
        if (gp.buttons[14]?.pressed) right -= 1;
        if (gp.buttons[15]?.pressed) right += 1;
        if (gp.buttons[0]?.pressed || gp.buttons[4]?.pressed || gp.buttons[5]?.pressed) sprint = true;
        break;
      }
    }
    const mag = Math.hypot(right, forward);
    if (mag > 1) {
      right /= mag;
      forward /= mag;
    }
    return { right, forward, sprint };
  }
  update(dt, cameraYaw, collision, allowInput, joystick) {
    const input = allowInput ? this.readMoveInput(joystick) : { right: 0, forward: 0, sprint: false };
    const inputMag = Math.hypot(input.right, input.forward);
    if (inputMag > 0.05) {
      this.isMoving = true;
      if (this.lockedMoveYaw === null) {
        this.lockedMoveYaw = cameraYaw;
      }
      const refYaw = this.lockedMoveYaw;
      const sinY = Math.sin(refYaw);
      const cosY = Math.cos(refYaw);
      const moveX = input.right * cosY - input.forward * sinY;
      const moveZ = -input.right * sinY - input.forward * cosY;
      const speed = (input.sprint ? this.sprintSpeed : this.walkSpeed) * this.speedScale;
      const stepX = moveX * speed * dt;
      const stepZ = moveZ * speed * dt;
      const resolved = collision.resolveCircle(this.x + stepX, this.z + stepZ, this.radius);
      this.x = resolved.x;
      this.z = resolved.z;
      const targetYaw = Math.atan2(moveX, moveZ);
      let diff = targetYaw - this.yaw;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      this.yaw += diff * Math.min(1, dt * 13);
      const travelled=Math.hypot(stepX,stepZ);
      this.walkPhase += Math.min(travelled*3.65,dt*(input.sprint?14:10.4));
      const stepSign = Math.sin(this.walkPhase) >= 0 ? 1 : -1;
      if (stepSign !== this.lastStepSign) {
        this.lastStepSign = stepSign;
        if (this.onStep) this.onStep();
      }
    } else {
      this.isMoving = false;
      this.lockedMoveYaw = null;
      this.idleTime += dt;
    }
    this.group.position.set(this.x, 0, this.z);
    this.group.rotation.y = this.yaw;
    this.updateAnimation(dt);
  }
  updateAnimation(dt) {
    const lerpRate = Math.min(1, dt * 12);
    if (this.isMoving) {
      const swing = Math.sin(this.walkPhase);
      const bob = Math.abs(Math.cos(this.walkPhase)) * 0.029;
      if (this.leftLeg) this.leftLeg.rotation.x = THREE3.MathUtils.lerp(this.leftLeg.rotation.x, swing * 0.58, lerpRate);
      if (this.rightLeg) this.rightLeg.rotation.x = THREE3.MathUtils.lerp(this.rightLeg.rotation.x, -swing * 0.58, lerpRate);
      if (this.leftArm) this.leftArm.rotation.x = THREE3.MathUtils.lerp(this.leftArm.rotation.x, -swing * 0.48, lerpRate);
      if (this.rightArm) this.rightArm.rotation.x = THREE3.MathUtils.lerp(this.rightArm.rotation.x, swing * 0.48, lerpRate);
      if (this.pelvis) this.pelvis.position.y = THREE3.MathUtils.lerp(this.pelvis.position.y, this.basePelvisY + bob, lerpRate);
      if (this.torso) {
        this.torso.rotation.y = THREE3.MathUtils.lerp(this.torso.rotation.y, swing * 0.08, lerpRate);
        this.torso.rotation.x = THREE3.MathUtils.lerp(this.torso.rotation.x, 0.05, lerpRate);
      }
    } else {
      const breath = Math.sin(this.idleTime * 2.2) * 0.012;
      if (this.leftLeg) this.leftLeg.rotation.x = THREE3.MathUtils.lerp(this.leftLeg.rotation.x, 0, lerpRate);
      if (this.rightLeg) this.rightLeg.rotation.x = THREE3.MathUtils.lerp(this.rightLeg.rotation.x, 0, lerpRate);
      if (this.leftArm) this.leftArm.rotation.x = THREE3.MathUtils.lerp(this.leftArm.rotation.x, 0.03, lerpRate);
      if (this.rightArm) this.rightArm.rotation.x = THREE3.MathUtils.lerp(this.rightArm.rotation.x, -0.03, lerpRate);
      if (this.pelvis) this.pelvis.position.y = THREE3.MathUtils.lerp(this.pelvis.position.y, this.basePelvisY + breath, lerpRate);
      if (this.torso) {
        this.torso.rotation.y = THREE3.MathUtils.lerp(this.torso.rotation.y, 0, lerpRate);
        this.torso.rotation.x = THREE3.MathUtils.lerp(this.torso.rotation.x, 0, lerpRate);
      }
    }
  }
};

// src/systems/joystick.ts
var VirtualJoystick = class {
  constructor(baseEl, knobEl) {
    this.activePointerId = null;
    this.maxRadius = 42;
    this.state = {
      right: 0,
      forward: 0,
      sprint: false,
      active: false
    };
    this.onPointerDown = (e) => {
      e.stopPropagation();
      e.preventDefault();
      if (this.activePointerId !== null) return;
      this.activePointerId = e.pointerId;
      try {
        this.baseEl.setPointerCapture(e.pointerId);
      } catch {
      }
      this.state.active = true;
      this.baseEl.classList.add("active");
      this.updateFromPointer(e.clientX, e.clientY);
    };
    this.onPointerMove = (e) => {
      if (e.pointerId !== this.activePointerId) return;
      e.stopPropagation();
      e.preventDefault();
      this.updateFromPointer(e.clientX, e.clientY);
    };
    this.onPointerUp = (e) => {
      if (e.pointerId !== this.activePointerId) return;
      e.stopPropagation();
      this.activePointerId = null;
      this.reset();
    };
    this.baseEl = baseEl;
    this.knobEl = knobEl;
    this.bindEvents();
  }
  bindEvents() {
    this.baseEl.addEventListener("pointerdown", this.onPointerDown);
    this.baseEl.addEventListener("pointermove", this.onPointerMove);
    this.baseEl.addEventListener("pointerup", this.onPointerUp);
    this.baseEl.addEventListener("pointercancel", this.onPointerUp);
  }
  dispose() {
    this.baseEl.removeEventListener("pointerdown", this.onPointerDown);
    this.baseEl.removeEventListener("pointermove", this.onPointerMove);
    this.baseEl.removeEventListener("pointerup", this.onPointerUp);
    this.baseEl.removeEventListener("pointercancel", this.onPointerUp);
  }
  updateFromPointer(clientX, clientY) {
    const rect = this.baseEl.getBoundingClientRect();
    const cx = rect.left + rect.width * 0.5;
    const cy = rect.top + rect.height * 0.5;
    this.maxRadius = Math.max(28, rect.width * 0.36);
    let dx = clientX - cx;
    let dy = clientY - cy;
    const dist = Math.hypot(dx, dy);
    if (dist > this.maxRadius) {
      dx = dx / dist * this.maxRadius;
      dy = dy / dist * this.maxRadius;
    }
    const norm = Math.min(1, dist / this.maxRadius);
    const deadzone = 0.1;
    if (norm < deadzone) {
      this.state.right = 0;
      this.state.forward = 0;
      this.state.sprint = false;
    } else {
      const scaled = (norm - deadzone) / (1 - deadzone);
      const nx = dx / (dist || 1);
      const ny = dy / (dist || 1);
      this.state.right = nx * scaled;
      this.state.forward = -ny * scaled;
      this.state.sprint = norm > 0.88;
    }
    this.knobEl.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  }
  reset() {
    this.state.right = 0;
    this.state.forward = 0;
    this.state.sprint = false;
    this.state.active = false;
    this.baseEl.classList.remove("active");
    this.knobEl.style.transform = "translate3d(0px, 0px, 0)";
  }
};

// src/systems/mallBuilder.ts
import * as THREE6 from "three";

// src/stores/storeHelpers.ts
import * as THREE5 from "three";

// src/stores/detailedGoods.ts
import * as THREE4 from "three";
var matCache = /* @__PURE__ */ new Map();
function getStdMat(color, roughness = 0.55, metalness = 0.05) {
  const key = `${color}_${roughness.toFixed(2)}_${metalness.toFixed(2)}`;
  let mat = matCache.get(key);
  if (!mat) {
    mat = new THREE4.MeshStandardMaterial({ color, roughness, metalness });
    matCache.set(key, mat);
  }
  return mat;
}
var unitBox = new THREE4.BoxGeometry(1, 1, 1);
var unitCyl = new THREE4.CylinderGeometry(0.5, 0.5, 1, 10);
var unitSphere = new THREE4.SphereGeometry(0.5, 10, 8);
var unitCone = new THREE4.ConeGeometry(0.5, 1, 10);
var unitTorus = new THREE4.TorusGeometry(0.5, 0.14, 8, 16);
function mBox(parent, w, h, d, x, y, z, color, roughness = 0.55, metalness = 0.05) {
  const mesh = new THREE4.Mesh(unitBox, getStdMat(color, roughness, metalness));
  mesh.scale.set(w, h, d);
  mesh.position.set(x, y, z);
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}
function mCyl(parent, r, h, x, y, z, color, roughness = 0.5, metalness = 0.08) {
  const mesh = new THREE4.Mesh(unitCyl, getStdMat(color, roughness, metalness));
  mesh.scale.set(r * 2, h, r * 2);
  mesh.position.set(x, y, z);
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}
function mSphere(parent, rx, ry, rz, x, y, z, color, roughness = 0.55, metalness = 0.04) {
  const mesh = new THREE4.Mesh(unitSphere, getStdMat(color, roughness, metalness));
  mesh.scale.set(rx * 2, ry * 2, rz * 2);
  mesh.position.set(x, y, z);
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}
function mCone(parent, r, h, x, y, z, color, roughness = 0.5, metalness = 0.05) {
  const mesh = new THREE4.Mesh(unitCone, getStdMat(color, roughness, metalness));
  mesh.scale.set(r * 2, h, r * 2);
  mesh.position.set(x, y, z);
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}
function mTorus(parent, r, x, y, z, color, roughness = 0.5, metalness = 0.2) {
  const mesh = new THREE4.Mesh(unitTorus, getStdMat(color, roughness, metalness));
  mesh.scale.setScalar(r * 2);
  mesh.position.set(x, y, z);
  parent.add(mesh);
  return mesh;
}
function placeShelfGoods(parent, x, y, z, cellW, cellD, style, colors, seed) {
  const col = colors[Math.abs(seed) % colors.length];
  const col2 = colors[Math.abs(seed + 2) % colors.length];
  switch (style) {
    case "grocery": {
      const variant = seed % 3;
      if (variant === 0) {
        const bw = Math.min(0.24, cellW * 0.78);
        const bh = 0.28;
        const bd = Math.min(0.16, cellD * 0.65);
        mBox(parent, bw, bh, bd, x, y + bh / 2, z, col, 0.55);
        mBox(parent, bw * 0.86, bh * 0.34, bd + 8e-3, x, y + bh * 0.56, z, 16447471, 0.5);
        mBox(parent, bw * 0.6, bh * 0.12, bd + 0.012, x, y + bh * 0.56, z, col2, 0.5);
      } else if (variant === 1) {
        for (const ox of [-0.065, 0.065]) {
          mCyl(parent, 0.052, 0.16, x + ox, y + 0.08, z, col, 0.45, 0.15);
          mCyl(parent, 0.054, 0.016, x + ox, y + 0.16, z, 13160664, 0.25, 0.8);
          mCyl(parent, 0.053, 0.06, x + ox, y + 0.08, z, 16579058, 0.5, 0.05);
        }
      } else {
        for (const ox of [-0.06, 0.06]) {
          mCyl(parent, 0.044, 0.17, x + ox, y + 0.085, z, col, 0.22, 0.1);
          mCyl(parent, 0.022, 0.07, x + ox, y + 0.2, z, col, 0.22, 0.1);
          mCyl(parent, 0.024, 0.022, x + ox, y + 0.24, z, 16054008, 0.35, 0.1);
          mCyl(parent, 0.046, 0.055, x + ox, y + 0.09, z, 16777215, 0.5, 0.05);
        }
      }
      break;
    }
    case "bakery": {
      if (seed % 2 === 0) {
        mSphere(parent, 0.13, 0.075, 0.11, x, y + 0.065, z, col, 0.78);
        mBox(parent, 0.14, 0.012, 0.025, x, y + 0.132, z, 15785664, 0.9);
      } else {
        mSphere(parent, 0.14, 0.06, 0.075, x, y + 0.055, z - 0.04, col, 0.75);
        mSphere(parent, 0.14, 0.06, 0.075, x, y + 0.055, z + 0.06, col2, 0.75);
      }
      break;
    }
    case "bottles": {
      for (const ox of [-0.07, 0.07]) {
        mCyl(parent, 0.042, 0.16, x + ox, y + 0.08, z, col, 0.2, 0.15);
        mCyl(parent, 0.02, 0.065, x + ox, y + 0.19, z, col, 0.2, 0.15);
        mCyl(parent, 0.022, 0.024, x + ox, y + 0.23, z, 13938487, 0.3, 0.7);
        mCyl(parent, 0.044, 0.055, x + ox, y + 0.085, z, 16249576, 0.5, 0.05);
      }
      break;
    }
    case "dairy": {
      const v = seed % 3;
      if (v === 0) {
        for (const ox of [-0.065, 0.065]) {
          mBox(parent, 0.095, 0.19, 0.095, x + ox, y + 0.095, z, 16579836, 0.35);
          mBox(parent, 0.098, 0.06, 0.098, x + ox, y + 0.11, z, col, 0.4);
          mCone(parent, 0.065, 0.055, x + ox, y + 0.215, z, 16579836, 0.35);
        }
      } else if (v === 1) {
        for (const ox of [-0.065, 0.065]) {
          mCyl(parent, 0.048, 0.095, x + ox, y + 0.048, z, 16777215, 0.3);
          mCyl(parent, 0.052, 0.015, x + ox, y + 0.098, z, col, 0.25, 0.3);
        }
      } else {
        mCyl(parent, 0.11, 0.08, x, y + 0.04, z, 15910477, 0.5);
        mBox(parent, 0.12, 0.05, 0.08, x, y + 0.105, z, 16773286, 0.45);
      }
      break;
    }
    case "produce": {
      mBox(parent, Math.min(0.32, cellW * 0.9), 0.09, Math.min(0.28, cellD * 0.8), x, y + 0.045, z, 10251837, 0.82);
      for (let i = -1; i <= 1; i++) {
        mSphere(parent, 0.055, 0.05, 0.055, x + i * 0.085, y + 0.11, z - 0.03, col, 0.45);
        mSphere(parent, 0.05, 0.048, 0.05, x + i * 0.08, y + 0.105, z + 0.055, col, 0.45);
      }
      break;
    }
    case "folded_clothes": {
      const sw = Math.min(0.28, cellW * 0.84);
      const sd = Math.min(0.24, cellD * 0.72);
      for (let k = 0; k < 3; k++) {
        const c2 = k === 1 ? col2 : col;
        mBox(parent, sw - k * 0.012, 0.055, sd, x, y + 0.028 + k * 0.058, z, c2, 0.82);
      }
      break;
    }
    case "shoes": {
      addShoePair(parent, x, y, z, col, 0.78);
      break;
    }
    case "medicine": {
      mBox(parent, 0.12, 0.15, 0.09, x - 0.06, y + 0.075, z, 16448764, 0.35);
      mBox(parent, 0.124, 0.036, 0.094, x - 0.06, y + 0.1, z, col, 0.4);
      mCyl(parent, 0.038, 0.11, x + 0.07, y + 0.055, z, 10246692, 0.2, 0.1);
      mCyl(parent, 0.04, 0.03, x + 0.07, y + 0.12, z, 16777215, 0.3);
      break;
    }
    case "cosmetics": {
      addPerfumeFlacon(parent, x - 0.06, y, z, col, 0.85);
      mCyl(parent, 0.032, 0.16, x + 0.07, y + 0.08, z, col2, 0.2, 0.25);
      mCyl(parent, 0.02, 0.035, x + 0.07, y + 0.175, z, 15254650, 0.25, 0.75);
      break;
    }
    case "electronics": {
      if (seed % 2 === 0) {
        mCyl(parent, 0.065, 0.17, x - 0.06, y + 0.085, z, 2501684, 0.45, 0.3);
        mCyl(parent, 0.066, 0.015, x - 0.06, y + 0.17, z, 5032432, 0.2, 0.2);
        mBox(parent, 0.12, 0.16, 0.1, x + 0.07, y + 0.08, z, col, 0.35, 0.1);
      } else {
        mBox(parent, 0.16, 0.11, 0.09, x, y + 0.055, z, 1975339, 0.4, 0.4);
        const lens = mCyl(parent, 0.042, 0.08, x, y + 0.055, z + 0.065, 1119514, 0.25, 0.6);
        lens.rotation.x = Math.PI / 2;
      }
      break;
    }
    case "books": {
      const bookW = Math.min(0.045, cellW * 0.82 / 4);
      for (let b = 0; b < 4; b++) {
        const bh = 0.2 + (seed + b * 3) % 4 * 0.025;
        const bx = x - bookW * 1.65 + b * (bookW * 1.12);
        const bc = colors[(seed + b) % colors.length];
        const bk = mBox(parent, bookW, bh, 0.17, bx, y + bh / 2, z, bc, 0.65);
        if (b === 3 && seed % 3 === 0) {
          bk.rotation.z = -0.14;
          bk.position.x += 0.02;
        }
      }
      break;
    }
    case "kitchenware": {
      if (seed % 2 === 0) {
        mCyl(parent, 0.095, 0.11, x, y + 0.055, z, 12766420, 0.22, 0.85);
        mCyl(parent, 0.1, 0.018, x, y + 0.115, z, 14213350, 0.2, 0.85);
        mSphere(parent, 0.02, 0.018, 0.02, x, y + 0.132, z, 2238512, 0.4);
      } else {
        for (let p = 0; p < 3; p++) {
          mCyl(parent, 0.085, 0.016, x - 0.04, y + 0.01 + p * 0.02, z, 16447730, 0.25);
        }
        mCyl(parent, 0.042, 0.09, x + 0.09, y + 0.045, z, col, 0.3);
      }
      break;
    }
    case "sports": {
      if (seed % 2 === 0) {
        mSphere(parent, 0.095, 0.095, 0.095, x, y + 0.095, z, col, 0.55);
      } else {
        mBox(parent, 0.16, 0.06, 0.18, x - 0.04, y + 0.03, z, col, 0.78);
        mCyl(parent, 0.036, 0.17, x + 0.09, y + 0.085, z, col2, 0.35);
        mCyl(parent, 0.025, 0.03, x + 0.09, y + 0.18, z, 2237995, 0.4);
      }
      break;
    }
    case "toys": {
      const v = seed % 3;
      if (v === 0) {
        addPlushBear(parent, x, y, z, col, 0.48);
      } else if (v === 1) {
        mBox(parent, 0.24, 0.18, 0.08, x, y + 0.09, z, col, 0.45);
        mBox(parent, 0.18, 0.11, 0.086, x, y + 0.1, z, col2, 0.45);
      } else {
        mCyl(parent, 0.075, 0.035, x, y + 0.018, z, 16734558, 0.4);
        mCyl(parent, 0.06, 0.035, x, y + 0.053, z, 16763450, 0.4);
        mCyl(parent, 0.045, 0.035, x, y + 0.088, z, 9095462, 0.4);
        mSphere(parent, 0.035, 0.035, 0.035, x, y + 0.125, z, 1671876, 0.4);
      }
      break;
    }
    case "petfood": {
      mBox(parent, 0.19, 0.24, 0.11, x, y + 0.12, z, col, 0.72);
      mBox(parent, 0.14, 0.11, 0.116, x, y + 0.13, z, 16578280, 0.6);
      mSphere(parent, 0.035, 0.03, 0.01, x, y + 0.13, z + 0.06, col2, 0.5);
      break;
    }
    case "flowers": {
      mCyl(parent, 0.055, 0.13, x, y + 0.065, z, 3894088, 0.5);
      mSphere(parent, 0.085, 0.065, 0.085, x, y + 0.165, z, col, 0.65);
      mSphere(parent, 0.05, 0.045, 0.05, x + 0.045, y + 0.19, z + 0.02, col2, 0.65);
      break;
    }
    case "meat": {
      mBox(parent, 0.24, 0.02, 0.18, x, y + 0.01, z, 16251386, 0.35);
      mSphere(parent, 0.095, 0.032, 0.065, x, y + 0.042, z, col, 0.55);
      mBox(parent, 0.11, 0.01, 0.018, x, y + 0.068, z, 16246496, 0.5);
      mSphere(parent, 0.025, 0.018, 0.025, x + 0.075, y + 0.032, z + 0.04, 4165435, 0.7);
      break;
    }
    case "fish": {
      mBox(parent, 0.24, 0.022, 0.18, x, y + 0.011, z, 14676730, 0.25);
      mSphere(parent, 0.1, 0.028, 0.055, x - 0.01, y + 0.042, z, col, 0.3, 0.2);
      mCyl(parent, 0.028, 0.01, x + 0.075, y + 0.03, z + 0.04, 16243530, 0.45);
      break;
    }
    case "cafe_pastry": {
      mCyl(parent, 0.095, 0.014, x, y + 8e-3, z, 16777215, 0.25);
      if (seed % 2 === 0) {
        mCyl(parent, 0.065, 0.085, x, y + 0.055, z, col, 0.55);
        mCyl(parent, 0.068, 0.02, x, y + 0.1, z, 16775408, 0.45);
        mSphere(parent, 0.018, 0.018, 0.018, x, y + 0.12, z, 14235720, 0.35);
      } else {
        mSphere(parent, 0.075, 0.036, 0.045, x, y + 0.045, z, 14259266, 0.7);
      }
      break;
    }
  }
}
function addArtisanBreadLoaf(parent, x, y, z, color = 13206074) {
  mSphere(parent, 0.2, 0.11, 0.14, x, y + 0.095, z, color, 0.78);
  for (const ox of [-0.07, 0, 0.07]) {
    const s = mBox(parent, 0.025, 0.014, 0.12, x + ox, y + 0.195, z, 15916994, 0.9);
    s.rotation.y = 0.3;
  }
}
function addBaguette(parent, x, y, z, rotY = 0) {
  const g = new THREE4.Group();
  g.position.set(x, y, z);
  g.rotation.y = rotY;
  const body = mSphere(g, 0.06, 0.048, 0.34, 0, 0.048, 0, 13931074, 0.75);
  body.castShadow = true;
  for (let i = -2; i <= 2; i++) {
    const score = mBox(g, 0.06, 0.012, 0.024, 0, 0.092, i * 0.11, 15451786, 0.85);
    score.rotation.y = 0.45;
  }
  parent.add(g);
}
function addLayeredCake(parent, x, y, z, frostingColor, dripColor) {
  mCyl(parent, 0.26, 0.022, x, y + 0.012, z, 16250352, 0.25);
  mCyl(parent, 0.05, 0.08, x, y + 0.05, z, 15262424, 0.3);
  mCyl(parent, 0.22, 0.14, x, y + 0.16, z, frostingColor, 0.5);
  mCyl(parent, 0.225, 0.03, x, y + 0.235, z, dripColor, 0.3);
  mCyl(parent, 0.14, 0.1, x, y + 0.29, z, frostingColor, 0.5);
  for (let i = 0; i < 5; i++) {
    const a = i / 5 * Math.PI * 2;
    mSphere(parent, 0.024, 0.024, 0.024, x + Math.cos(a) * 0.08, y + 0.355, z + Math.sin(a) * 0.08, 13183550, 0.35);
  }
}
function addSculptedFish(parent, x, y, z, color = 9349565, rotY = 0) {
  const g = new THREE4.Group();
  g.position.set(x, y, z);
  g.rotation.y = rotY;
  mSphere(g, 0.09, 0.055, 0.26, 0, 0.05, 0, color, 0.24, 0.35);
  const tail = mCone(g, 0.075, 0.14, 0, 0.05, -0.29, color, 0.3, 0.25);
  tail.rotation.x = Math.PI / 2;
  tail.scale.set(0.14, 0.14, 0.03);
  mSphere(g, 0.016, 0.016, 0.016, 0.06, 0.065, 0.17, 1119514, 0.2);
  mSphere(g, 0.016, 0.016, 0.016, -0.06, 0.065, 0.17, 1119514, 0.2);
  parent.add(g);
}
function addCheeseWheelWithWedge(parent, x, y, z, radius, height, rindColor, pasteColor) {
  mCyl(parent, radius, height, x, y + height / 2, z, rindColor, 0.5);
  mCyl(parent, radius * 0.94, 0.012, x, y + height + 4e-3, z, pasteColor, 0.45);
  const wedge = mCone(parent, radius * 0.48, height * 0.85, x + radius + 0.12, y + height * 0.42, z + 0.08, pasteColor, 0.5);
  wedge.scale.set(radius * 0.8, height * 0.85, radius * 0.5);
}
function addProduceCrate(parent, x, y, z, fruitColor, kind) {
  const g = new THREE4.Group();
  g.position.set(x, y, z);
  mBox(g, 0.72, 0.2, 1.38, 0, 0.1, 0, 10251837, 0.85);
  mBox(g, 0.66, 0.12, 1.3, 0, 0.15, 0, 6045732, 0.9);
  for (let row = -2; row <= 2; row++) {
    for (let col = -1; col <= 1; col++) {
      const fx = col * 0.19;
      const fz = row * 0.24;
      if (kind === "bananas") {
        const b = mSphere(g, 0.045, 0.04, 0.12, fx, 0.24, fz, 16242747, 0.5);
        b.rotation.y = (row + col) * 0.4;
      } else if (kind === "carrots") {
        const c2 = mCone(g, 0.04, 0.2, fx, 0.24, fz, 15891236, 0.55);
        c2.rotation.x = Math.PI / 2;
        mSphere(g, 0.035, 0.025, 0.04, fx, 0.24, fz - 0.11, 4559926, 0.7);
      } else if (kind === "eggplants") {
        const e = mSphere(g, 0.065, 0.06, 0.11, fx, 0.24, fz, 6170741, 0.35);
        e.rotation.y = 0.2;
        mCyl(g, 0.025, 0.04, fx, 0.26, fz - 0.09, 3897900, 0.6);
      } else if (kind === "cabbages") {
        mSphere(g, 0.095, 0.085, 0.095, fx, 0.26, fz, fruitColor, 0.72);
      } else {
        mSphere(g, 0.075, 0.07, 0.075, fx, 0.25, fz, fruitColor, 0.42);
        if (kind === "apples") {
          mCyl(g, 8e-3, 0.03, fx, 0.32, fz, 4862232, 0.8);
        }
      }
    }
  }
  parent.add(g);
}
function addShoePair(parent, x, y, z, color, scale = 1) {
  const g = new THREE4.Group();
  g.position.set(x, y, z);
  g.scale.setScalar(scale);
  for (const sx of [-0.075, 0.075]) {
    mBox(g, 0.095, 0.028, 0.25, sx, 0.014, 0, 16119285, 0.55);
    mBox(g, 0.088, 0.085, 0.15, sx, 0.068, -0.04, color, 0.5);
    mSphere(g, 0.044, 0.036, 0.075, sx, 0.048, 0.06, color, 0.48);
    mBox(g, 0.048, 0.012, 0.065, sx, 0.098, 0.015, 16777215, 0.6);
  }
  parent.add(g);
}
function addHangingGarment(parent, x, barY, z, color, isDress = false) {
  mCyl(parent, 8e-3, 0.08, x, barY - 0.04, z, 12107976, 0.25, 0.8);
  mBox(parent, 0.11, 0.05, 0.42, x, barY - 0.1, z, color, 0.78);
  const h = isDress ? 0.92 : 0.66;
  mBox(parent, 0.1, h, 0.34, x, barY - 0.12 - h / 2, z, color, 0.8);
  mBox(parent, 0.09, 0.46, 0.08, x, barY - 0.34, z - 0.2, color, 0.8);
  mBox(parent, 0.09, 0.46, 0.08, x, barY - 0.34, z + 0.2, color, 0.8);
}
function addDetailedMannequin(parent, lx, lz, topColor, bottomColor) {
  const g = new THREE4.Group();
  g.position.set(lx, 0, lz);
  mCyl(g, 0.44, 0.22, 0, 0.11, 0, 15921129, 0.3);
  mCyl(g, 0.45, 0.03, 0, 0.22, 0, 12887146, 0.3, 0.7);
  mCyl(g, 0.055, 0.72, -0.09, 0.58, 0, bottomColor, 0.72);
  mCyl(g, 0.055, 0.72, 0.09, 0.58, 0, bottomColor, 0.72);
  mCyl(g, 0.16, 0.22, 0, 0.98, 0, bottomColor, 0.72);
  mCyl(g, 0.17, 0.48, 0, 1.32, 0, topColor, 0.68);
  mSphere(g, 0.22, 0.08, 0.12, 0, 1.52, 0, topColor, 0.68);
  mCyl(g, 0.045, 0.48, -0.22, 1.28, 0, topColor, 0.68);
  mCyl(g, 0.045, 0.48, 0.22, 1.28, 0, topColor, 0.68);
  mCyl(g, 0.048, 0.1, 0, 1.61, 0, 15261653, 0.45);
  mSphere(g, 0.105, 0.125, 0.11, 0, 1.77, 0, 15261653, 0.4);
  parent.add(g);
}
function addPerfumeFlacon(parent, x, y, z, liquidColor, scale = 1) {
  const g = new THREE4.Group();
  g.position.set(x, y, z);
  g.scale.setScalar(scale);
  mBox(g, 0.11, 0.14, 0.075, 0, 0.07, 0, liquidColor, 0.14, 0.15);
  mBox(g, 0.075, 0.055, 0.08, 0, 0.075, 0, 16579056, 0.4);
  mCyl(g, 0.02, 0.03, 0, 0.155, 0, 13938487, 0.22, 0.82);
  mSphere(g, 0.032, 0.032, 0.032, 0, 0.195, 0, 15254650, 0.2, 0.75);
  parent.add(g);
}
function addLaptopProp(parent, x, y, z, screenColor = 4110568) {
  mBox(parent, 0.52, 0.022, 0.36, x, y + 0.011, z + 0.12, 12766164, 0.28, 0.75);
  mBox(parent, 0.44, 8e-3, 0.18, x, y + 0.025, z + 0.08, 2238513, 0.6);
  const lid = new THREE4.Group();
  lid.position.set(x, y + 0.02, z - 0.05);
  lid.rotation.x = -0.22;
  mBox(lid, 0.52, 0.34, 0.018, 0, 0.17, 0, 2501944, 0.28, 0.65);
  mBox(lid, 0.47, 0.29, 8e-3, 0, 0.17, 0.011, screenColor, 0.18, 0.1);
  parent.add(lid);
}
function addSmartphoneStand(parent, x, y, z, screenColor = 5032432) {
  mBox(parent, 0.12, 0.06, 0.12, x, y + 0.03, z - 0.03, 15003125, 0.2, 0.1);
  const phone = new THREE4.Group();
  phone.position.set(x, y + 0.09, z);
  phone.rotation.x = -0.45;
  mBox(phone, 0.13, 0.24, 0.018, 0, 0, 0, 1777704, 0.2, 0.6);
  mBox(phone, 0.115, 0.215, 6e-3, 0, 0, 0.011, screenColor, 0.15, 0.1);
  parent.add(phone);
}
function addDetailedBicycle(parent, x, z, frameColor) {
  const g = new THREE4.Group();
  g.position.set(x, 0, z);
  mBox(g, 0.34, 0.05, 1.45, 0, 0.025, 0, 3884111, 0.5, 0.5);
  for (const wz of [-0.56, 0.56]) {
    const tire = mTorus(g, 0.34, 0, 0.38, wz, 1974824, 0.8, 0.1);
    tire.rotation.y = Math.PI / 2;
    const rim = mTorus(g, 0.29, 0, 0.38, wz, 12766164, 0.3, 0.8);
    rim.rotation.y = Math.PI / 2;
    const hub = mCyl(g, 0.04, 0.1, 0, 0.38, wz, 9082272, 0.3, 0.8);
    hub.rotation.z = Math.PI / 2;
  }
  const topTube = mCyl(g, 0.022, 0.68, 0, 0.82, 0.06, frameColor, 0.32, 0.55);
  topTube.rotation.x = Math.PI / 2;
  const downTube = mCyl(g, 0.024, 0.72, 0, 0.58, 0.12, frameColor, 0.32, 0.55);
  downTube.rotation.x = 0.85;
  const seatTube = mCyl(g, 0.022, 0.62, 0, 0.65, -0.18, frameColor, 0.32, 0.55);
  seatTube.rotation.x = -0.25;
  const fork = mCyl(g, 0.02, 0.66, 0, 0.68, 0.48, frameColor, 0.32, 0.55);
  fork.rotation.x = -0.32;
  mBox(g, 0.13, 0.05, 0.24, 0, 0.98, -0.24, 2237995, 0.7);
  const hbar = mCyl(g, 0.018, 0.62, 0, 1.02, 0.38, 2237995, 0.35, 0.6);
  hbar.rotation.z = Math.PI / 2;
  parent.add(g);
}
function addPlushBear(parent, x, y, z, furColor = 11893322, scale = 1) {
  const g = new THREE4.Group();
  g.position.set(x, y, z);
  g.scale.setScalar(scale);
  mSphere(g, 0.16, 0.18, 0.14, 0, 0.18, 0, furColor, 0.9);
  mSphere(g, 0.1, 0.12, 0.05, 0, 0.17, 0.11, 15257524, 0.9);
  mSphere(g, 0.14, 0.13, 0.13, 0, 0.42, 0, furColor, 0.9);
  mSphere(g, 0.05, 0.05, 0.035, -0.11, 0.53, 0, furColor, 0.9);
  mSphere(g, 0.05, 0.05, 0.035, 0.11, 0.53, 0, furColor, 0.9);
  mSphere(g, 0.055, 0.045, 0.05, 0, 0.39, 0.11, 15257524, 0.85);
  mSphere(g, 0.02, 0.016, 0.016, 0, 0.41, 0.155, 2234900, 0.3);
  mSphere(g, 0.055, 0.055, 0.11, -0.17, 0.24, 0.06, furColor, 0.9);
  mSphere(g, 0.055, 0.055, 0.11, 0.17, 0.24, 0.06, furColor, 0.9);
  mSphere(g, 0.065, 0.055, 0.12, -0.1, 0.06, 0.12, furColor, 0.9);
  mSphere(g, 0.065, 0.055, 0.12, 0.1, 0.06, 0.12, furColor, 0.9);
  parent.add(g);
}
function addToyTruck(parent, x, y, z, color = 16763450) {
  const g = new THREE4.Group();
  g.position.set(x, y, z);
  mBox(g, 0.32, 0.08, 0.52, 0, 0.11, 0, 2830650, 0.5);
  mBox(g, 0.3, 0.18, 0.32, 0, 0.24, -0.08, color, 0.4);
  mBox(g, 0.28, 0.2, 0.18, 0, 0.24, 0.16, 15222840, 0.4);
  mBox(g, 0.24, 0.09, 0.19, 0, 0.27, 0.16, 9230069, 0.2);
  for (const wx of [-0.17, 0.17]) {
    for (const wz of [-0.15, 0.15]) {
      const w = mCyl(g, 0.075, 0.05, wx, 0.075, wz, 1843238, 0.75);
      w.rotation.z = Math.PI / 2;
    }
  }
  parent.add(g);
}
function addFlowerBouquet(parent, x, y, z, primaryColor, accentColor) {
  const g = new THREE4.Group();
  g.position.set(x, y, z);
  mCyl(g, 0.12, 0.26, 0, 0.13, 0, 14476512, 0.42, 0.15);
  mSphere(g, 0.19, 0.1, 0.19, 0, 0.29, 0, 3898690, 0.75);
  const offsets = [
    [0, 0.39, 0, primaryColor],
    [-0.1, 0.35, 0.07, primaryColor],
    [0.1, 0.36, 0.06, accentColor],
    [-0.08, 0.34, -0.09, accentColor],
    [0.09, 0.35, -0.08, primaryColor],
    [0, 0.33, 0.12, primaryColor]
  ];
  for (const [ox, oy, oz, c2] of offsets) {
    mSphere(g, 0.065, 0.058, 0.065, ox, oy, oz, c2, 0.6);
  }
  parent.add(g);
}
function addCoffeeTableSetting(parent, x, y, z) {
  for (const ox of [-0.32, 0.32]) {
    mCyl(parent, 0.09, 0.012, x + ox, y + 8e-3, z, 16448250, 0.25);
    mCyl(parent, 0.05, 0.075, x + ox, y + 0.048, z, 16777215, 0.25);
    mCyl(parent, 0.044, 0.01, x + ox, y + 0.082, z, 6043166, 0.35);
  }
  mCyl(parent, 0.035, 0.12, x, y + 0.06, z - 0.12, 14280943, 0.2, 0.1);
  mSphere(parent, 0.05, 0.045, 0.05, x, y + 0.145, z - 0.12, 15228277, 0.6);
}
function addCookingPot(parent, x, y, z, color = 12766420) {
  mCyl(parent, 0.18, 0.22, x, y + 0.11, z, color, 0.22, 0.8);
  mCyl(parent, 0.19, 0.025, x, y + 0.23, z, 14410728, 0.2, 0.85);
  mSphere(parent, 0.03, 0.025, 0.03, x, y + 0.26, z, 2238512, 0.4);
  mBox(parent, 0.06, 0.025, 0.08, x - 0.2, y + 0.17, z, 2238512, 0.45);
  mBox(parent, 0.06, 0.025, 0.08, x + 0.2, y + 0.17, z, 2238512, 0.45);
}
function addCatTree(parent, x, z) {
  const g = new THREE4.Group();
  g.position.set(x, 0, z);
  mBox(g, 0.85, 0.08, 0.85, 0, 0.04, 0, 14272432, 0.9);
  mCyl(g, 0.06, 0.85, -0.22, 0.46, -0.2, 13083507, 0.92);
  mCyl(g, 0.06, 1.35, 0.2, 0.71, 0.18, 13083507, 0.92);
  mBox(g, 0.52, 0.38, 0.48, -0.2, 0.92, -0.18, 13218970, 0.9);
  mBox(g, 0.24, 0.24, 0.04, -0.2, 0.9, 0.06, 3878950, 0.95);
  mCyl(g, 0.28, 0.08, 0.2, 1.4, 0.18, 14272432, 0.9);
  parent.add(g);
}

// src/stores/storeHelpers.ts
var STORE_WALL_HEIGHT = 3.55;
var STORE_WALL_THICKNESS = 0.28;
function facingToRotationY(facing) {
  switch (facing) {
    case "south":
      return 0;
    case "north":
      return Math.PI;
    case "east":
      return Math.PI / 2;
    case "west":
      return -Math.PI / 2;
  }
}
function localToWorld(def, lx, lz) {
  const rot = facingToRotationY(def.facing);
  const c2 = Math.cos(rot);
  const s = Math.sin(rot);
  return {
    x: def.x + lx * c2 + lz * s,
    z: def.z - lx * s + lz * c2
  };
}
function addLocalCollider(ctx, lx, lz, lw, ld, tag) {
  const { def, collision } = ctx;
  const world = localToWorld(def, lx, lz);
  const swapped = def.facing === "east" || def.facing === "west";
  collision.addBox(
    world.x,
    world.z,
    swapped ? ld : lw,
    swapped ? lw : ld,
    tag ?? def.id
  );
}
function addBox(parent, w, h, d, x, y, z, color, roughness = 0.65, metalness = 0.05, castShadow = true) {
  const mesh = new THREE5.Mesh(
    new THREE5.BoxGeometry(w, h, d),
    new THREE5.MeshStandardMaterial({ color, roughness, metalness })
  );
  mesh.position.set(x, y, z);
  mesh.castShadow = castShadow;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}
function addCylinder(parent, rTop, rBot, h, x, y, z, color, roughness = 0.55, metalness = 0.1, radialSegments = 14) {
  const mesh = new THREE5.Mesh(
    new THREE5.CylinderGeometry(rTop, rBot, h, radialSegments),
    new THREE5.MeshStandardMaterial({ color, roughness, metalness })
  );
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}
function addSphere(parent, r, x, y, z, color, roughness = 0.55) {
  const mesh = new THREE5.Mesh(
    new THREE5.SphereGeometry(r, 12, 10),
    new THREE5.MeshStandardMaterial({ color, roughness, metalness: 0.04 })
  );
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}
const goods = [
"Молоко • Крупы • Соки","Хлеб • Круассаны • Торты","Мясо • Стейки • Колбасы","Рыба • Икра • Морепродукты","Яблоки • Томаты • Зелень","Сыр • Молоко • Йогурт","Пальто • Рубашки • Джинсы","Кроссовки • Сапоги • Туфли","Лекарства • Витамины","Духи • Кремы • Помады","Ноутбуки • Наушники","Телефоны • Чехлы","Книги • Тетради • Ручки","Посуда • Чайники","Диваны • Столы • Кресла","Мячи • Ракетки","Куклы • Машинки • Мишки","Корма • Лежанки","Букеты • Розы • Вазы","Кофе • Выпечка","Седаны • Купе","Дрели • Инструменты"
];
const displays=[[],[]];
const unloadedPanel=new THREE5.MeshBasicMaterial();
function productPanel(ctx,group,w,h,x,y,z,angle=0,index=ctx.def.number-1){
 const page=Math.floor(index/12), cell=index%12;
 const geo=new THREE5.PlaneGeometry(w,h), uv=geo.attributes.uv;
 for(let i=0;i<4;i++)uv.setXY(i,(cell%3+.025+.95*uv.getX(i))/3,(3-Math.floor(cell/3)+.04+.92*uv.getY(i))/4);
 const panel=new THREE5.Mesh(geo,unloadedPanel);
 panel.position.set(x,y,z);panel.rotation.y=angle;panel.visible=false;
 group.add(panel);displays[page].push(panel);
}
const artMaps=[];
async function shopArt(receive){
 await Promise.allSettled(["market","gallery","cast","balcony","people"].map(async(name,i)=>{
  const url=new URL("assets/"+name+"-v1.webp",document.baseURI).href;
  let src=url;
  try{
   const hit=await caches.match(url);
   if(hit?.ok && hit.headers.get("content-type")?.startsWith("image/"))src=URL.createObjectURL(await hit.blob());
   else {
    const res=await fetch(url);
    if(!res.ok)throw Error('art unavailable');
    const blob=await res.blob();src=URL.createObjectURL(blob);
    if(!navigator.serviceWorker?.controller){
     const cache=await caches.open("mall-art-v1");
     await cache.put(url,new Response(blob,{headers:{"Content-Type":"image/webp"}}));
    }
   }
  }catch{}
  const img=new Image();img.src=src;await img.decode();
  if(i===2){
   document.documentElement.style.setProperty("--portraits",'url("'+src+'")');
   document.documentElement.classList.add("illustrated");
   return;
  }
  const tex=new THREE5.Texture(img);tex.colorSpace=THREE5.SRGBColorSpace;tex.anisotropy=4;tex.needsUpdate=true;
  if(src!==url)URL.revokeObjectURL(src);
  artMaps[i]=tex;
  if(i>=3){receive(i,tex);return}
  const mat=new THREE5.MeshBasicMaterial({map:tex,toneMapped:false});
  for(const panel of displays[i]){panel.material=mat;panel.visible=true}
 }));
}
function boutiqueSign(def){
 const c=document.createElement("canvas");c.width=1536;c.height=192;
 const p=c.getContext("2d"),g=p.createLinearGradient(0,0,0,192);
 g.addColorStop(0,"#29160f");g.addColorStop(.34,"#683620");g.addColorStop(1,"#241615");
 p.fillStyle=g;p.fillRect(0,0,c.width,c.height);
 for(let i=0;i<190;i++){
  p.fillStyle=i%3?"#ffcd8120":"#1d0e0b26";p.fillRect(0,i,1536,Math.sin(i*9)+1);
 }
 p.fillStyle="#efb976";p.fillRect(0,5,1536,3);p.fillRect(0,184,1536,3);
 p.textAlign="center";p.fillStyle="#fff6d8";p.shadowColor="#ff9a38";p.shadowBlur=20;
 p.font="bold 67px DejaVu Sans, sans-serif";p.fillText(def.name.toUpperCase(),768,97,1170);
 p.font="36px DejaVu Sans, sans-serif";p.fillText(goods[def.number-1],768,155,1440);
 const tex=new THREE5.CanvasTexture(c);tex.colorSpace=THREE5.SRGBColorSpace;tex.anisotropy=4;return tex;
}
function decorateShop(ctx){
 const {def,group}=ctx,w=def.width,d=def.depth;
 const edge=(w-def.doorWidth)/2, size=Math.min(edge-.44,3.8);
 for(const side of [-1,1]){
  const cx=side*(w+def.doorWidth)/4;
  const height=Math.min(1.93,size*.74);
  productPanel(ctx,group,size,height,cx,.49+height/2,d/2-.49,0,def.number===13&&side===1?22:def.number-1);
  addBox(group,size+.08,.09,.38,cx,.51,d/2-.56,0x563421,.4);
  const gold=new THREE5.MeshBasicMaterial({color:0xffe6aa,toneMapped:false});
  const light=new THREE5.Mesh(new THREE5.BoxGeometry(size,.042,.08),gold);
  light.position.set(cx,2.77,d/2-.21);group.add(light);
 }
 const n=Math.max(2,Math.round((w-.65)/3.7)), width=(w-.65)/n;
 for(let k=0;k<n;k++){
  const cx=(k-(n-1)/2)*width;
  productPanel(ctx,group,width-.04,2.84,cx,1.56,-d/2+.34,0,def.number===13&&k%2?22:def.number-1);
 }
 for(const s of [-1,1]){
  const x=s*def.doorWidth*.34;
  addCylinder(group,.013,.013,.46,x,2.98,d/2-.8,0x39211b,.43);
  addCylinder(group,.076,.24,.21,x,2.67,d/2-.8,0x42322b,.32,.55);
  const bulb=new THREE5.Mesh(new THREE5.CylinderGeometry(.217,.2,.04,20),new THREE5.MeshBasicMaterial({color:0xffedb5,toneMapped:false}));
  bulb.position.set(x,2.56,d/2-.8);group.add(bulb);
 }
}

function buildStoreShell(ctx) {
  decorateShop(ctx);
  const { def, group, textures } = ctx;
  const { width: w, depth: d, doorWidth } = def;
  const h = STORE_WALL_HEIGHT;
  const t = STORE_WALL_THICKNESS;
  group.name = `Store_${def.number}_${def.id}`;
  group.position.set(def.x, 0, def.z);
  group.rotation.y = facingToRotationY(def.facing);
  const floorPbr = clonePBRSet(textures, def.floorType, Math.max(2, w / 3.2), Math.max(2, d / 3.2));
  const floorMat = new THREE5.MeshStandardMaterial({
    map: floorPbr.map,
    normalMap: floorPbr.normalMap,
    normalScale: new THREE5.Vector2(0.45, 0.45),
    roughnessMap: floorPbr.roughnessMap,
    color: def.floorTint,
    roughness: def.floorType === "wood" ? 0.43 : 0.32,
    metalness: 0.06
  });
  const floor = new THREE5.Mesh(new THREE5.PlaneGeometry(w - 0.1, d - 0.1), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = 0.015;
  floor.receiveShadow = true;
  group.add(floor);
  const wallPbr = clonePBRSet(textures, "plaster", Math.max(2, w / 4), 1.2);
  const wallMat = new THREE5.MeshStandardMaterial({
    map: wallPbr.map,
    normalMap: wallPbr.normalMap,
    normalScale: new THREE5.Vector2(0.35, 0.35),
    roughnessMap: wallPbr.roughnessMap,
    color: def.wallColor,
    roughness: 0.85,
    metalness: 0.02
  });
  const trimMat = new THREE5.MeshStandardMaterial({
    color: def.accentColor,
    roughness: 0.4,
    metalness: 0.15
  });
  const baseboardMat = new THREE5.MeshStandardMaterial({
    color: 3883853,
    roughness: 0.55,
    metalness: 0.2
  });
  const backWall = new THREE5.Mesh(new THREE5.BoxGeometry(w, h, t), wallMat);
  backWall.position.set(0, h / 2, -d / 2 + t / 2);
  backWall.castShadow = true;
  backWall.receiveShadow = true;
  group.add(backWall);
  addLocalCollider(ctx, 0, -d / 2 + t / 2, w, t, `${def.id}_wall_back`);
  const backTrim = new THREE5.Mesh(new THREE5.BoxGeometry(w, 0.22, t + 0.05), trimMat);
  backTrim.position.set(0, h - 0.11, -d / 2 + t / 2);
  group.add(backTrim);
  const backBase = new THREE5.Mesh(new THREE5.BoxGeometry(w - 0.2, 0.12, 0.04), baseboardMat);
  backBase.position.set(0, 0.075, -d / 2 + t + 0.01);
  group.add(backBase);
  const leftWall = new THREE5.Mesh(new THREE5.BoxGeometry(t, h, d), wallMat);
  leftWall.position.set(-w / 2 + t / 2, h / 2, 0);
  leftWall.castShadow = true;
  leftWall.receiveShadow = true;
  group.add(leftWall);
  addLocalCollider(ctx, -w / 2 + t / 2, 0, t, d, `${def.id}_wall_left`);
  const leftBase = new THREE5.Mesh(new THREE5.BoxGeometry(0.04, 0.12, d - 0.3), baseboardMat);
  leftBase.position.set(-w / 2 + t + 0.01, 0.075, 0);
  group.add(leftBase);
  const rightWall = new THREE5.Mesh(new THREE5.BoxGeometry(t, h, d), wallMat);
  rightWall.position.set(w / 2 - t / 2, h / 2, 0);
  rightWall.castShadow = true;
  rightWall.receiveShadow = true;
  group.add(rightWall);
  addLocalCollider(ctx, w / 2 - t / 2, 0, t, d, `${def.id}_wall_right`);
  const rightBase = new THREE5.Mesh(new THREE5.BoxGeometry(0.04, 0.12, d - 0.3), baseboardMat);
  rightBase.position.set(w / 2 - t - 0.01, 0.075, 0);
  group.add(rightBase);
  const sideSpan = Math.max(0.8, (w - doorWidth) / 2);
  const frontZ = d / 2 - t / 2;
  const frameMat = new THREE5.MeshStandardMaterial({
    color: 2963266,
    roughness: 0.3,
    metalness: 0.68
  });
  const glassMat = new THREE5.MeshPhysicalMaterial({
    color: 14216956,
    transparent: true,
    opacity: 0.14,
    roughness: 0.05,
    metalness: 0.12,
    clearcoat: 1,
    clearcoatRoughness: 0.06,
    reflectivity: 0.9,
    depthWrite: false
  });
  for (const sign of [-1, 1]) {
    const cx = sign * (doorWidth / 2 + sideSpan / 2);
    const basePlinth = new THREE5.Mesh(new THREE5.BoxGeometry(sideSpan, 0.44, t), trimMat);
    basePlinth.position.set(cx, 0.22, frontZ);
    basePlinth.castShadow = true;
    basePlinth.receiveShadow = true;
    group.add(basePlinth);
    const sill = new THREE5.Mesh(new THREE5.BoxGeometry(sideSpan, 0.05, t + 0.04), frameMat);
    sill.position.set(cx, 0.45, frontZ);
    group.add(sill);
    const glass = new THREE5.Mesh(new THREE5.BoxGeometry(sideSpan - 0.14, h - 1.14, 0.05), glassMat);
    glass.position.set(cx, 0.46 + (h - 1.14) / 2, frontZ);
    group.add(glass);
    const transom = new THREE5.Mesh(new THREE5.BoxGeometry(sideSpan - 0.08, 0.07, 0.12), frameMat);
    transom.position.set(cx, 2.48, frontZ);
    group.add(transom);
    if (sideSpan > 2.8) {
      const midPost = new THREE5.Mesh(new THREE5.BoxGeometry(0.07, h - 1.14, 0.12), frameMat);
      midPost.position.set(cx, 0.46 + (h - 1.14) / 2, frontZ);
      group.add(midPost);
    }
    const postOuter = new THREE5.Mesh(new THREE5.BoxGeometry(0.13, h, t + 0.03), frameMat);
    postOuter.position.set(sign * (w / 2 - 0.08), h / 2, frontZ);
    group.add(postOuter);
    const postDoor = new THREE5.Mesh(new THREE5.BoxGeometry(0.15, h, t + 0.04), frameMat);
    postDoor.position.set(sign * (doorWidth / 2 + 0.07), h / 2, frontZ);
    postDoor.castShadow = true;
    group.add(postDoor);
    const slidingPanel = new THREE5.Mesh(new THREE5.BoxGeometry(1.05, 2.55, 0.05), glassMat);
    slidingPanel.position.set(sign * (doorWidth / 2 + 0.62), 1.28, frontZ - 0.11);
    group.add(slidingPanel);
    const doorHandle = new THREE5.Mesh(new THREE5.BoxGeometry(0.035, 0.72, 0.06), frameMat);
    doorHandle.position.set(sign * (doorWidth / 2 + 0.22), 1.18, frontZ - 0.11);
    group.add(doorHandle);
    addLocalCollider(ctx, cx, frontZ, sideSpan, t, `${def.id}_front_${sign > 0 ? "r" : "l"}`);
  }
  const fasciaH = 0.72;
  const fascia = new THREE5.Mesh(new THREE5.BoxGeometry(w, fasciaH, t + 0.16), trimMat);
  fascia.position.set(0, h - fasciaH / 2 + 0.08, frontZ + 0.04);
  fascia.castShadow = true;
  group.add(fascia);
  const signW = w - .12;
  const signH = 1.10;
  const signTex = boutiqueSign(def);
  const signMat = new THREE5.MeshBasicMaterial({map:signTex,toneMapped:false});
  const signBoard = new THREE5.Mesh(new THREE5.BoxGeometry(signW, signH, 0.16), [
    frameMat,
    frameMat,
    frameMat,
    frameMat,
    signMat,
    signMat
  ]);
  signBoard.position.set(0, h - .11, frontZ + .27);
  signBoard.castShadow = true;
  group.add(signBoard);
  const threshold = new THREE5.Mesh(
    new THREE5.BoxGeometry(doorWidth - 0.1, 0.02, 0.62),
    new THREE5.MeshStandardMaterial({ color: 3884111, roughness: 0.88 })
  );
  threshold.position.set(0, 0.02, frontZ);
  threshold.receiveShadow = true;
  group.add(threshold);
}
function addCounter(ctx, lx, lz, lw, ld, bodyColor, topColor = 16052714, withRegister = true) {
  const g = new THREE5.Group();
  g.position.set(lx, 0, lz);
  addBox(g, lw - 0.08, 0.12, ld - 0.08, 0, 0.06, 0, 2765114, 0.5, 0.2);
  addBox(g, lw, 0.86, ld, 0, 0.55, 0, bodyColor, 0.48, 0.08);
  addBox(g, lw + 0.02, 0.04, ld + 0.02, 0, 0.62, 0, topColor, 0.4, 0.1);
  addBox(g, lw + 0.1, 0.08, ld + 0.1, 0, 1.02, 0, topColor, 0.3, 0.08);
  if (withRegister) {
    addBox(g, 0.38, 0.06, 0.28, lw * 0.22, 1.09, 0, 2501684, 0.35, 0.4);
    addBox(g, 0.36, 0.26, 0.05, lw * 0.22, 1.26, -0.05, 1909547, 0.25, 0.4);
    addBox(g, 0.31, 0.2, 0.02, lw * 0.22, 1.26, -0.02, 5231080, 0.18, 0.1, false);
    addBox(g, 0.11, 0.06, 0.16, lw * 0.22 - 0.34, 1.09, 0.14, 1975340, 0.35, 0.3);
    addBox(g, 0.08, 0.015, 0.07, lw * 0.22 - 0.34, 1.125, 0.11, 6476936, 0.2, 0.1, false);
  }
  ctx.group.add(g);
  addLocalCollider(ctx, lx, lz, lw, ld, `${ctx.def.id}_counter`);
  return g;
}
function addShelfUnit(ctx, lx, lz, lw, ld, frameColor, productColors, height = 1.85, tiers = 3, collide = true, goodsStyle = "grocery") {
  const g = new THREE5.Group();
  g.position.set(lx, 0, lz);
  const alongZ = ld > lw * 1.35;
  const span = alongZ ? ld : lw;
  const thick = alongZ ? lw : ld;
  if (alongZ) {
    g.rotation.y = Math.PI / 2;
  }
  addBox(g, 0.07, height, thick, -span / 2 + 0.035, height / 2, 0, frameColor, 0.48, 0.25);
  addBox(g, 0.07, height, thick, span / 2 - 0.035, height / 2, 0, frameColor, 0.48, 0.25);
  addBox(g, span, 0.12, thick, 0, 0.06, 0, frameColor, 0.5, 0.2);
  addBox(g, span, 0.06, thick, 0, height - 0.03, 0, frameColor, 0.45, 0.25);
  addBox(g, span, height, 0.05, 0, height / 2, alongZ ? 0 : -thick / 2 + 0.03, frameColor, 0.58, 0.12);
  if(ctx.def.number===13||ctx.def.number===1||ctx.def.number===9||ctx.def.number===10){
    const tiles=Math.max(1,Math.round(span/(height*1.35)));
    for(let i=0;i<tiles;i++)productPanel(ctx,g,(span-.14)/tiles,height-.19,(i-(tiles-1)/2)*(span-.14)/tiles,height/2+.03,thick/2+.012,0,ctx.def.number===13&&i%2?22:ctx.def.number-1);
  }
  const stepY = (height - 0.36) / tiers;
  for (let t = 0; t < tiers; t++) {
    const sy = 0.24 + t * stepY;
    addBox(g, span - 0.06, 0.045, thick - 0.04, 0, sy, 0, 15921388, 0.42);
    addBox(g, span - 0.08, 0.032, 0.015, 0, sy, thick / 2 - 0.015, frameColor, 0.4, 0.15, false);
    const count = Math.max(2, Math.floor((span - 0.24) / 0.44));
    const spacing = (span - 0.3) / count;
    for (let i = 0; i < count; i++) {
      const px = -span / 2 + 0.15 + spacing * (i + 0.5);
      const seed = t * 11 + i * 3 + Math.round(Math.abs(lx + lz));
      if (alongZ && thick >= 1) {
        placeShelfGoods(g, px, sy + 0.024, -thick * 0.25, spacing * 0.9, thick * 0.38, goodsStyle, productColors, seed);
        placeShelfGoods(g, px, sy + 0.024, thick * 0.25, spacing * 0.9, thick * 0.38, goodsStyle, productColors, seed + 5);
      } else {
        placeShelfGoods(g, px, sy + 0.024, 0.03, spacing * 0.9, thick * 0.65, goodsStyle, productColors, seed);
      }
    }
  }
  ctx.group.add(g);
  if (collide) {
    addLocalCollider(ctx, lx, lz, lw, ld, `${ctx.def.id}_shelf`);
  }
  return g;
}
function addFridgeCase(ctx, lx, lz, lw, ld, accentColor, itemColors, tall = false, goodsStyle = "dairy") {
  const g = new THREE5.Group();
  g.position.set(lx, 0, lz);
  const h = tall ? 2.08 : 1.2;
  const alongZ = ld > lw * 1.35;
  const span = alongZ ? ld : lw;
  const thick = alongZ ? lw : ld;
  if (alongZ) {
    g.rotation.y = Math.PI / 2;
  }
  addBox(g, span, tall ? 0.36 : 0.64, thick, 0, tall ? 0.18 : 0.32, 0, 15922680, 0.32, 0.15);
  addBox(g, span + 0.03, 0.12, thick + 0.03, 0, 0.14, 0, accentColor, 0.38, 0.1);
  addBox(g, span - 0.08, h - 0.3, 0.08, 0, h / 2 + 0.12, -thick / 2 + 0.06, 14216439, 0.25);
  if (tall) {
    addBox(g, span, 0.09, thick, 0, h - 0.045, 0, 15265781, 0.3, 0.2);
  } else {
    addBox(g, span, 0.04, 0.04, 0, h - 0.02, thick / 2 - 0.02, accentColor, 0.35, 0.3);
    addBox(g, span, 0.04, 0.04, 0, h - 0.02, -thick / 2 + 0.02, accentColor, 0.35, 0.3);
  }
  const rows = tall ? 4 : 1;
  for (let r = 0; r < rows; r++) {
    const sy = tall ? 0.46 + r * 0.38 : 0.72;
    addBox(g, span - 0.16, 0.035, thick * 0.78, 0, sy, 0.02, 15267066, 0.28, 0.15, false);
    const cnt = Math.max(3, Math.floor((span - 0.24) / 0.4));
    const spacing = (span - 0.28) / cnt;
    for (let i = 0; i < cnt; i++) {
      const px = -span / 2 + 0.14 + spacing * (i + 0.5);
      placeShelfGoods(
        g,
        px,
        sy + 0.02,
        0.04,
        spacing * 0.88,
        thick * 0.62,
        goodsStyle,
        itemColors,
        r * 7 + i * 2
      );
    }
  }
  const glass = new THREE5.Mesh(
    new THREE5.BoxGeometry(span - 0.04, tall ? h - 0.44 : 0.48, thick - 0.04),
    new THREE5.MeshPhysicalMaterial({
      color: 14480639,
      transparent: true,
      opacity: tall ? 0.2 : 0.14,
      roughness: 0.05,
      metalness: 0.1,
      clearcoat: 1,
      depthWrite: false
    })
  );
  glass.position.set(0, tall ? 0.38 + (h - 0.44) / 2 : 0.91, 0.02);
  g.add(glass);
  ctx.group.add(g);
  addLocalCollider(ctx, lx, lz, lw, ld, `${ctx.def.id}_fridge`);
  return g;
}
function addDisplayTable(ctx, lx, lz, lw, ld, topColor, legColor = 3883596, height = 0.82) {
  const g = new THREE5.Group();
  g.position.set(lx, 0, lz);
  addBox(g, lw, 0.075, ld, 0, height, 0, topColor, 0.38, 0.06);
  addBox(g, lw - 0.12, 0.06, ld - 0.12, 0, height - 0.06, 0, legColor, 0.45, 0.3);
  const ox = lw / 2 - 0.11;
  const oz = ld / 2 - 0.11;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      addBox(g, 0.065, height - 0.04, 0.065, sx * ox, (height - 0.04) / 2, sz * oz, legColor, 0.38, 0.45);
    }
  }
  ctx.group.add(g);
  addLocalCollider(ctx, lx, lz, lw, ld, `${ctx.def.id}_table`);
  return g;
}
function addBench(ctx, lx, lz, lw, ld, cushionColor, frameColor = 4930348) {
  const g = new THREE5.Group();
  g.position.set(lx, 0, lz);
  addBox(g, lw, 0.14, ld, 0, 0.46, 0, cushionColor, 0.78);
  addBox(g, lw - 0.08, 0.05, ld - 0.08, 0, 0.37, 0, frameColor, 0.45, 0.3);
  addBox(g, 0.07, 0.38, ld - 0.1, -lw / 2 + 0.15, 0.19, 0, frameColor, 0.4, 0.4);
  addBox(g, 0.07, 0.38, ld - 0.1, lw / 2 - 0.15, 0.19, 0, frameColor, 0.4, 0.4);
  ctx.group.add(g);
  addLocalCollider(ctx, lx, lz, lw, ld, `${ctx.def.id}_bench`);
  return g;
}
function addSmallPlant(parent, lx, lz, potColor = 14272434, scale = 1) {
  const g = new THREE5.Group();
  g.position.set(lx, 0, lz);
  g.scale.setScalar(scale);
  addCylinder(g, 0.23, 0.17, 0.38, 0, 0.19, 0, potColor, 0.48);
  addCylinder(g, 0.245, 0.24, 0.05, 0, 0.38, 0, potColor, 0.45);
  addCylinder(g, 0.2, 0.2, 0.04, 0, 0.37, 0, 3877404, 0.95);
  addCylinder(g, 0.03, 0.04, 0.28, 0, 0.5, 0, 6046250, 0.85);
  addSphere(g, 0.25, 0, 0.64, 0, 3306813, 0.72);
  addSphere(g, 0.18, 0.15, 0.76, 0.08, 4559952, 0.7);
  addSphere(g, 0.17, -0.14, 0.72, -0.07, 2711858, 0.72);
  addSphere(g, 0.15, 0.02, 0.86, -0.06, 5416540, 0.68);
  parent.add(g);
}

// src/systems/mallBuilder.ts
function buildMallArchitecture(collision, textures, pottedTreeTemplate) {
  const group = new THREE6.Group();
  group.name = "GrandMallArchitecture";
  const snowPbr = clonePBRSet(textures, "snow", 52, 46);
  const surroundMat = new THREE6.MeshStandardMaterial({
    map: snowPbr.map,
    normalMap: snowPbr.normalMap,
    normalScale: new THREE6.Vector2(0.55, 0.55),
    roughnessMap: snowPbr.roughnessMap,
    color: 15397110,
    roughness: 0.86,
    metalness: 0.02
  });
  const surround = new THREE6.Mesh(new THREE6.PlaneGeometry(540, 480), surroundMat);
  surround.rotation.x = -Math.PI / 2;
  surround.position.set(85, -0.08, 0);
  surround.receiveShadow = true;
  group.add(surround);
  const snowBedMat = new THREE6.MeshStandardMaterial({
    color: 15002868,
    roughness: 0.9
  });
  for (const [lx, lz, lw, ld] of [
    [-46, 42.5, 66, 3.2],
    [34, 42.5, 42, 3.2],
    [-46, -42.5, 66, 3.2],
    [34, -42.5, 42, 3.2],
    [106, 36, 76, 6],
    [106, -36, 76, 6],
    [208, 42.5, 98, 3.2],
    [208, -42.5, 98, 3.2]
  ]) {
    const bed = new THREE6.Mesh(new THREE6.PlaneGeometry(lw, ld), snowBedMat);
    bed.rotation.x = -Math.PI / 2;
    bed.position.set(lx, -0.05, lz);
    bed.receiveShadow = true;
    group.add(bed);
  }
  const asphaltPbr = clonePBRSet(textures, "asphalt", 2, 18);
  const asphaltMat = new THREE6.MeshStandardMaterial({
    map: asphaltPbr.map,
    normalMap: asphaltPbr.normalMap,
    normalScale: new THREE6.Vector2(0.45, 0.45),
    roughnessMap: asphaltPbr.roughnessMap,
    color: 6055022,
    roughness: 0.88
  });
  const stripeMat = new THREE6.MeshStandardMaterial({ color: 15133680, roughness: 0.7 });
  const walkwayMat = new THREE6.MeshStandardMaterial({ color: 13225942, roughness: 0.72 });
  for (const roadX of [61.2, 151]) {
    const road = new THREE6.Mesh(new THREE6.PlaneGeometry(9.2, 96), asphaltMat);
    road.rotation.x = -Math.PI / 2;
    road.position.set(roadX, -0.035, 0);
    road.receiveShadow = true;
    group.add(road);
    for (let dz = -40; dz <= 40; dz += 5.5) {
      if (Math.abs(dz) < 5.2) continue;
      const dash = new THREE6.Mesh(new THREE6.PlaneGeometry(0.18, 2.4), stripeMat);
      dash.rotation.x = -Math.PI / 2;
      dash.position.set(roadX, -0.025, dz);
      group.add(dash);
    }
    const walk = new THREE6.Mesh(new THREE6.PlaneGeometry(14, 8), walkwayMat);
    walk.rotation.x = -Math.PI / 2;
    walk.position.set(roadX, -0.026, 0);
    walk.receiveShadow = true;
    group.add(walk);
    for (let cz = -3; cz <= 3; cz += 1.2) {
      const zebra = new THREE6.Mesh(new THREE6.PlaneGeometry(4.4, 0.52), stripeMat);
      zebra.rotation.x = -Math.PI / 2;
      zebra.position.set(roadX, -0.018, cz);
      group.add(zebra);
    }
  }
  const mallFloorPbr = clonePBRSet(textures, "terrazzo", 35, 22);
  const mallFloorMat = new THREE6.MeshStandardMaterial({
    map: mallFloorPbr.map,
    normalMap: mallFloorPbr.normalMap,
    normalScale: new THREE6.Vector2(0.4, 0.4),
    roughnessMap: mallFloorPbr.roughnessMap,
    vertexColors: true,
    color: 0xb2aba9,
    roughness: 0.36,
    metalness: 0.19
  });
  const mallFloor = new THREE6.Mesh(new THREE6.PlaneGeometry(138, 82, 69, 41), mallFloorMat);
  mallFloor.rotation.x = -Math.PI / 2;
  mallFloor.position.set(-14, 0, 0);
  mallFloor.receiveShadow = true;
  group.add(mallFloor);
  const runnerMat = new THREE6.MeshStandardMaterial({
    map: textures.terrazzo,
    color: 0x35434a,
    roughness: 0.29,
    metalness: 0.06
  });
  const brassMat = new THREE6.MeshStandardMaterial({
    color: 0xe9b968,
    roughness: 0.28,
    metalness: 0.78
  });
  function runnerPanel(width, depth) {
    const geo = new THREE6.PlaneGeometry(width, depth);
    const uv = geo.attributes.uv;
    for (let i=0; i<uv.count; i++) uv.setXY(i, uv.getX(i)*width/4, uv.getY(i)*depth/4);
    return new THREE6.Mesh(geo, runnerMat);
  }
  for (const bz of [-20.5, 20.5]) {
    const strip = runnerPanel(130, 2.4);
    strip.rotation.x = -Math.PI / 2;
    strip.position.set(-14, 6e-3, bz);
    strip.receiveShadow = true;
    group.add(strip);
    for (const off of [-1.25, 1.25]) {
      const brass = new THREE6.Mesh(new THREE6.PlaneGeometry(130, 0.08), brassMat);
      brass.rotation.x = -Math.PI / 2;
      brass.position.set(-14, 8e-3, bz + off);
      group.add(brass);
    }
  }
  const nsStrip = runnerPanel(3.6, 78);
  nsStrip.rotation.x = -Math.PI / 2;
  nsStrip.position.set(0, 7e-3, 0);
  nsStrip.receiveShadow = true;
  group.add(nsStrip);
  for (const off of [-1.85, 1.85]) {
    const brass = new THREE6.Mesh(new THREE6.PlaneGeometry(0.08, 78), brassMat);
    brass.rotation.x = -Math.PI / 2;
    brass.position.set(off, 8e-3, 0);
    group.add(brass);
  }
  const plazaDisc = new THREE6.Mesh(
    new THREE6.CircleGeometry(10.8, 56),
    new THREE6.MeshStandardMaterial({ color: 15130578, roughness: 0.3, metalness: 0.08 })
  );
  plazaDisc.rotation.x = -Math.PI / 2;
  plazaDisc.position.set(0, 9e-3, 0);
  plazaDisc.receiveShadow = true;
  group.add(plazaDisc);
  const plazaInnerDisc = new THREE6.Mesh(
    new THREE6.CircleGeometry(5.2, 48),
    new THREE6.MeshStandardMaterial({ map: textures.terrazzo, color: 0x35434a, roughness: 0.28, metalness: 0.1 })
  );
  plazaInnerDisc.rotation.x = -Math.PI / 2;
  plazaInnerDisc.position.set(0, 0.011, 0);
  plazaInnerDisc.receiveShadow = true;
  group.add(plazaInnerDisc);
  const plazaRing = new THREE6.Mesh(new THREE6.RingGeometry(10.1, 10.55, 56), brassMat);
  plazaRing.rotation.x = -Math.PI / 2;
  plazaRing.position.set(0, 0.013, 0);
  group.add(plazaRing);
  const innerRing = new THREE6.Mesh(new THREE6.RingGeometry(4.8, 5.15, 48), brassMat);
  innerRing.rotation.x = -Math.PI / 2;
  innerRing.position.set(0, 0.013, 0);
  group.add(innerRing);
  const westDisc = new THREE6.Mesh(
    new THREE6.CircleGeometry(6.2, 40),
    new THREE6.MeshStandardMaterial({ color: 14867408, roughness: 0.32, metalness: 0.08 })
  );
  westDisc.rotation.x = -Math.PI / 2;
  westDisc.position.set(-68, 9e-3, 0);
  westDisc.receiveShadow = true;
  group.add(westDisc);
  const westRing = new THREE6.Mesh(new THREE6.RingGeometry(5.85, 6.15, 40), brassMat);
  westRing.rotation.x = -Math.PI / 2;
  westRing.position.set(-68, 0.012, 0);
  group.add(westRing);
  buildPerimeterWalls(group, collision, textures);
  buildInformationKiosk(group, collision);
  buildPlazaLandscaping(group, collision, pottedTreeTemplate);
  buildWayfindingAndAmenities(group, collision, pottedTreeTemplate);
  buildPublicRestrooms(group, collision, textures);
  buildRelaxationLounge(group, collision, textures, pottedTreeTemplate);
  return { group, mallFloor };
}
// Bake soft contact shading into the existing floor draw, once before batching.
function shadeConcourse(floor, boxes) {
  const geo = floor.geometry;
  const { widthSegments: w, heightSegments: h } = geo.parameters;
  const colors = new Uint8Array(geo.attributes.position.count * 3).fill(255);
  const x0 = floor.position.x - w, z0 = floor.position.z - h;
  for (const b of boxes) {
    for (let j = Math.max(0, Math.ceil((b.minZ-z0-3)/2)); j <= Math.min(h,(b.maxZ-z0+3)/2); j++) {
      const dz = Math.max(0,b.minZ-z0-2*j,z0+2*j-b.maxZ);
      for (let i = Math.max(0, Math.ceil((b.minX-x0-3)/2)); i <= Math.min(w,(b.maxX-x0+3)/2); i++) {
        const dx = Math.max(0,b.minX-x0-2*i,x0+2*i-b.maxX);
        const k = 3*(j*(w+1)+i);
        const strength = Math.max(0,1-Math.sqrt(dx*dx+dz*dz)/3);
        const c = Math.round(255-105*strength*strength);
        if (c < colors[k]) {
          colors[k] = c;
          colors[k+1] = Math.round(0.94*c + 0.06*255);
          colors[k+2] = Math.round(0.83*c + 0.17*255);
        }
      }
    }
  }
  geo.setAttribute("color", new THREE6.BufferAttribute(colors,3,true));
}
function buildPerimeterWalls(group, collision, textures) {
  const wallH = 4.2;
  const wallT = 0.65;
  const wallPbr = clonePBRSet(textures, "plaster", 14, 1.5);
  const wallMat = new THREE6.MeshStandardMaterial({
    map: wallPbr.map,
    normalMap: wallPbr.normalMap,
    normalScale: new THREE6.Vector2(0.35, 0.35),
    roughnessMap: wallPbr.roughnessMap,
    color: 15001578,
    roughness: 0.82
  });
  const capMat = new THREE6.MeshStandardMaterial({
    color: 3292747,
    roughness: 0.38,
    metalness: 0.42
  });
  const baseMat = new THREE6.MeshStandardMaterial({
    color: 4542299,
    roughness: 0.6,
    metalness: 0.15
  });
  const addWallSegment = (cx, cz, w, d, tag) => {
    const mesh = new THREE6.Mesh(new THREE6.BoxGeometry(w, wallH, d), wallMat);
    mesh.position.set(cx, wallH / 2, cz);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
    const cap = new THREE6.Mesh(new THREE6.BoxGeometry(w + 0.1, 0.24, d + 0.1), capMat);
    cap.position.set(cx, wallH + 0.12, cz);
    group.add(cap);
    const base = new THREE6.Mesh(new THREE6.BoxGeometry(w + 0.04, 0.18, d + 0.04), baseMat);
    base.position.set(cx, 0.09, cz);
    group.add(base);
    collision.addBox(cx, cz, w, d, tag);
  };
  addWallSegment(-44.35, 40.35, 76.7, wallT, "ext_south_l");
  addWallSegment(30.35, 40.35, 48.7, wallT, "ext_south_r");
  buildEntrancePortal(group, 0, 40.35, 12, 0, "\u0413\u041B\u0410\u0412\u041D\u042B\u0419 \u0412\u0425\u041E\u0414", "\u0422\u041E\u0420\u0413\u041E\u0412\u042B\u0419 \u0426\u0415\u041D\u0422\u0420", "#1e5f78");
  addWallSegment(-43.85, -40.35, 77.7, wallT, "ext_north_l");
  addWallSegment(29.85, -40.35, 49.7, wallT, "ext_north_r");
  buildEntrancePortal(group, 0, -40.35, 10, Math.PI, "\u0412\u042B\u0425\u041E\u0414", "\u0421\u0415\u0412\u0415\u0420\u041D\u042B\u0419 \u0412\u0425\u041E\u0414 \u2022 \u0412\u042B\u0425\u041E\u0414", "#2b5876");
  addWallSegment(-82.35, -22.35, wallT, 36.7, "ext_west_n");
  addWallSegment(-82.35, 22.35, wallT, 36.7, "ext_west_s");
  buildEntrancePortal(group, -82.35, 0, 8, Math.PI / 2, "\u0417\u0410\u041F\u0410\u0414\u041D\u042B\u0419 \u0412\u0425\u041E\u0414", "\u0410\u0412\u0422\u041E\u0421\u0410\u041B\u041E\u041D \u2022 \u0421\u0422\u0420\u041E\u0419\u041C\u0410\u0420\u041A\u0415\u0422", "#2b5876");
  addWallSegment(54.35, -22.35, wallT, 36.7, "ext_east_n");
  addWallSegment(54.35, 22.35, wallT, 36.7, "ext_east_s");
  buildEntrancePortal(group, 54.35, 0, 8, -Math.PI / 2, "\u041A \u0411\u041E\u041B\u042C\u041D\u0418\u0426\u0415 \u0418 \u0417\u0410\u0412\u041E\u0414\u0423", "\u0412\u041E\u0421\u0422\u041E\u0427\u041D\u042B\u0419 \u0412\u042B\u0425\u041E\u0414", "#1e5f78");
}
function buildEntrancePortal(group, x, z, width, rotY, label, subtitle, color) {
  const g = new THREE6.Group();
  g.position.set(x, 0, z);
  g.rotation.y = rotY;
  const frameMat = new THREE6.MeshStandardMaterial({
    color: 2831938,
    roughness: 0.3,
    metalness: 0.65
  });
  const glassMat = new THREE6.MeshPhysicalMaterial({
    color: 14283007,
    transparent: true,
    opacity: 0.32,
    roughness: 0.05,
    metalness: 0.1,
    clearcoat: 1,
    depthWrite: false
  });
  for (const s of [-1, 1]) {
    const pillar = new THREE6.Mesh(new THREE6.BoxGeometry(0.48, 4.45, 0.82), frameMat);
    pillar.position.set(s * (width / 2 - 0.15), 2.225, 0);
    pillar.castShadow = true;
    g.add(pillar);
    const panel = new THREE6.Mesh(new THREE6.BoxGeometry(1.65, 2.85, 0.06), glassMat);
    panel.position.set(s * (width / 2 - 1.25), 1.425, -0.2);
    g.add(panel);
  }
  const lintel = new THREE6.Mesh(new THREE6.BoxGeometry(width + 0.45, 0.68, 0.88), frameMat);
  lintel.position.set(0, 4.12, 0);
  lintel.castShadow = true;
  g.add(lintel);
  const matMesh = new THREE6.Mesh(
    new THREE6.BoxGeometry(width - 1.2, 0.025, 2.6),
    new THREE6.MeshStandardMaterial({ color: 3423559, roughness: 0.94 })
  );
  matMesh.position.set(0, 0.015, -0.4);
  matMesh.receiveShadow = true;
  g.add(matMesh);
  const signTex = createSignTexture(label, color, "#ffffff", subtitle);
  const signMat = new THREE6.MeshStandardMaterial({ map: signTex, roughness: 0.32 });
  const sign = new THREE6.Mesh(new THREE6.BoxGeometry(6.2, 0.84, 0.16), [
    frameMat,
    frameMat,
    frameMat,
    frameMat,
    signMat,
    signMat
  ]);
  sign.position.set(0, 4.82, 0);
  g.add(sign);
  group.add(g);
}
function buildInformationKiosk(group, collision) {
  const g = new THREE6.Group();
  g.name = "CentralInformationKiosk";
  g.position.set(0, 0, 0);
  const outerMat = new THREE6.MeshStandardMaterial({ color: 16052456, roughness: 0.34 });
  const accentMat = new THREE6.MeshStandardMaterial({ color: 1990520, roughness: 0.38 });
  const topMat = new THREE6.MeshStandardMaterial({ color: 13941912, roughness: 0.32 });
  addBox(g, 3.8, 1.02, 0.68, 0, 0.51, 1.9, 16052456, 0.38);
  addBox(g, 3.92, 0.08, 0.78, 0, 1.04, 1.9, 13941912, 0.32);
  addBox(g, 3.84, 0.18, 0.72, 0, 0.2, 1.9, 1990520, 0.38);
  addBox(g, 0.68, 1.02, 3.6, -1.75, 0.51, 0.1, 16052456, 0.38);
  addBox(g, 0.78, 0.08, 3.72, -1.75, 1.04, 0.1, 13941912, 0.32);
  addBox(g, 0.68, 1.02, 3.6, 1.75, 0.51, 0.1, 16052456, 0.38);
  addBox(g, 0.78, 0.08, 3.72, 1.75, 1.04, 0.1, 13941912, 0.32);
  addBox(g, 0.48, 0.32, 0.06, -0.82, 1.24, 1.85, 1975598, 0.28, 0.4);
  addBox(g, 0.42, 0.25, 0.02, -0.82, 1.24, 1.81, 5227496, 0.2, 0.1, false);
  addBox(g, 0.48, 0.32, 0.06, 0.82, 1.24, 1.85, 1975598, 0.28, 0.4);
  addBox(g, 0.42, 0.25, 0.02, 0.82, 1.24, 1.81, 5227496, 0.2, 0.1, false);
  addBox(g, 0.38, 0.2, 0.14, 0, 1.16, 1.98, 16250351, 0.5);
  addCylinder(g, 0.065, 0.065, 3.35, -1.65, 1.675, -1.5, 12886370, 0.25, 0.78);
  addCylinder(g, 0.065, 0.065, 3.35, 1.65, 1.675, -1.5, 12886370, 0.25, 0.78);
  const infoTex = createSignTexture("\u0418\u041D\u0424\u041E\u0420\u041C\u0410\u0426\u0418\u042F", "#1a546b", "#ffffff", "\u0421\u041F\u0420\u0410\u0412\u041E\u0427\u041D\u0410\u042F \u0418 \u041D\u0410\u0412\u0418\u0413\u0410\u0426\u0418\u042F");
  const infoMat = new THREE6.MeshStandardMaterial({ map: infoTex, roughness: 0.3 });
  const sign = new THREE6.Mesh(new THREE6.BoxGeometry(4, 0.88, 0.16), [
    accentMat,
    accentMat,
    outerMat,
    topMat,
    infoMat,
    infoMat
  ]);
  sign.position.set(0, 3.2, -1.5);
  sign.castShadow = true;
  g.add(sign);
  group.add(g);
  collision.addBox(0, 0.35, 4.3, 4, "info_kiosk");
}
function cloneTree(template, x, z, scale = 1) {
  if (template) {
    const inst = template.clone(true);
    inst.position.set(x, 0, z);
    inst.scale.setScalar(scale);
    return inst;
  }
  const fallback = new THREE6.Group();
  fallback.position.set(x, 0, z);
  addCylinder(fallback, 0.45, 0.4, 0.7, 0, 0.35, 0, 15262424);
  addCylinder(fallback, 0.08, 0.1, 1.4, 0, 1.3, 0, 6374444);
  const crown = new THREE6.Mesh(
    new THREE6.DodecahedronGeometry(0.85, 1),
    new THREE6.MeshStandardMaterial({ color: 3900487, roughness: 0.7 })
  );
  crown.position.y = 2.25;
  crown.castShadow = true;
  fallback.add(crown);
  return fallback;
}
function buildPlazaLandscaping(group, collision, pottedTreeTemplate) {
  const corners = [
    [-9.5, -8.5],
    [9.5, -8.5],
    [-9.5, 8.5],
    [9.5, 8.5]
  ];
  const bloomColors = [15228277, 16107586, 10182117, 16747099];
  corners.forEach(([cx, cz], idx) => {
    const island = new THREE6.Group();
    island.position.set(cx, 0, cz);
    addBox(island, 2.8, 0.48, 2.8, 0, 0.24, 0, 14933200, 0.5);
    addBox(island, 2.88, 0.06, 2.88, 0, 0.48, 0, 12886370, 0.3, 0.7);
    addBox(island, 2.45, 0.06, 2.45, 0, 0.49, 0, 4074782, 0.95);
    for (const sz of [-1.26, 1.26]) {
      for (const slatOff of [-0.16, 0, 0.16]) {
        addBox(island, 2.95, 0.055, 0.13, 0, 0.49, sz + slatOff, 11566925, 0.52);
      }
    }
    const bushCoords = [
      [-0.85, -0.75],
      [0.85, -0.75],
      [-0.85, 0.75],
      [0.85, 0.75]
    ];
    bushCoords.forEach(([bx, bz], bi) => {
      addSphere(island, 0.32, bx, 0.65, bz, bi % 2 === 0 ? 3570242 : 4689743, 0.75);
      addSphere(island, 0.11, bx + 0.1, 0.86, bz + 0.08, bloomColors[(idx + bi) % bloomColors.length], 0.6);
    });
    const tree2 = cloneTree(pottedTreeTemplate, 0, 0, 1.18);
    tree2.position.y = 0.42;
    island.add(tree2);
    group.add(island);
    collision.addBox(cx, cz, 3.1, 3.1, "plaza_planter");
  });
}
function buildSlattedBench(parent, x, z) {
  const b = new THREE6.Group();
  b.position.set(x, 0, z);
  for (const so of [-0.18, 0, 0.18]) {
    addBox(b, 2.4, 0.055, 0.14, 0, 0.46, so, 11764046, 0.52);
  }
  for (const hy of [0.68, 0.84]) {
    addBox(b, 2.4, 0.11, 0.045, 0, hy, -0.27, 11040325, 0.54);
  }
  for (const lx of [-1.02, 0, 1.02]) {
    addBox(b, 0.08, 0.44, 0.54, lx, 0.22, 0, 3160386, 0.35, 0.65);
    addBox(b, 0.06, 0.46, 0.06, lx, 0.68, -0.28, 3160386, 0.35, 0.65);
  }
  for (const ax of [-1.16, 1.16]) {
    addBox(b, 0.06, 0.05, 0.54, ax, 0.64, -0.02, 3160386, 0.35, 0.65);
  }
  parent.add(b);
}
function buildWayfindingAndAmenities(group, collision, pottedTreeTemplate) {
  const signposts = [
    { x: -7.5, z: 19.5, title: "\u0417\u0410\u041F\u0410\u0414\u041D\u041E\u0415 \u041A\u0420\u042B\u041B\u041E", sub: "\u0422\u0415\u0425\u041D\u0418\u041A\u0410 \u2022 \u0410\u0412\u0422\u041E\u0421\u0410\u041B\u041E\u041D \u2022 \u0421\u0422\u0420\u041E\u0419\u041C\u0410\u0420\u041A\u0415\u0422", rotY: 0.35 },
    { x: 7.5, z: 19.5, title: "\u0412\u041E\u0421\u0422\u041E\u0427\u041D\u041E\u0415 \u041A\u0420\u042B\u041B\u041E", sub: "\u041A\u041D\u0418\u0413\u0418 \u2022 \u0411\u041E\u041B\u042C\u041D\u0418\u0426\u0410 \u2022 \u0410\u0412\u0422\u041E\u0417\u0410\u0412\u041E\u0414", rotY: -0.35 },
    { x: -7.5, z: -19.5, title: "\u0413\u0410\u0421\u0422\u0420\u041E\u041D\u041E\u041C\u0418\u042F", sub: "\u0421\u0423\u041F\u0415\u0420\u041C\u0410\u0420\u041A\u0415\u0422 \u2022 \u041F\u0415\u041A\u0410\u0420\u041D\u042F \u2022 \u0410\u0412\u0422\u041E\u0421\u0410\u041B\u041E\u041D", rotY: -0.35 },
    { x: 7.5, z: -19.5, title: "\u041A\u0410\u0424\u0415 \u0418 \u0423\u0421\u041B\u0423\u0413\u0418", sub: "\u041E\u0412\u041E\u0429\u0418 \u2022 \u041A\u0410\u0424\u0415 \u2022 \u0422\u0423\u0410\u041B\u0415\u0422\u042B", rotY: 0.35 },
    { x: -68, z: 0, title: "\u0417\u0410\u041F\u0410\u0414\u041D\u0410\u042F \u0413\u0410\u041B\u0415\u0420\u0415\u042F", sub: "\u0410\u0412\u0422\u041E\u0421\u0410\u041B\u041E\u041D \u2191 \u2022 \u0421\u0422\u0420\u041E\u0419\u041C\u0410\u0420\u041A\u0415\u0422 \u2193", rotY: 0 },
    { x: 58.2, z: -5.8, title: "\u041C\u0415\u0414\u0418\u0426\u0418\u041D\u0410 \u0418 \u0417\u0410\u0412\u041E\u0414", sub: "\u0411\u041E\u041B\u042C\u041D\u0418\u0426\u0410 \u2192 \u2022 \u0410\u0412\u0422\u041E\u0417\u0410\u0412\u041E\u0414 \u2192", rotY: -Math.PI / 2 }
  ];
  const poleMat = new THREE6.MeshStandardMaterial({ color: 2897474, roughness: 0.3, metalness: 0.7 });
  for (const sp of signposts) {
    const g = new THREE6.Group();
    g.position.set(sp.x, 0, sp.z);
    g.rotation.y = sp.rotY;
    addCylinder(g, 0.28, 0.32, 0.14, 0, 0.07, 0, 2897474, 0.35, 0.65);
    addCylinder(g, 0.06, 0.06, 2.75, 0, 1.38, 0, 2897474, 0.3, 0.72);
    const tex = createSignTexture(sp.title, "#1e3042", "#ffffff", sp.sub);
    const mat = new THREE6.MeshStandardMaterial({ map: tex, roughness: 0.32 });
    const board = new THREE6.Mesh(new THREE6.BoxGeometry(2.6, 0.7, 0.12), [
      poleMat,
      poleMat,
      poleMat,
      poleMat,
      mat,
      mat
    ]);
    board.position.set(0, 2.5, 0);
    board.castShadow = true;
    g.add(board);
    group.add(g);
    collision.addBox(sp.x, sp.z, 0.68, 0.68, "wayfinding_sign");
  }
  const benchXs = [-68, -42, -21, 15, 42];
  for (const bx of benchXs) {
    for (const bz of [-20.5, 20.5]) {
      buildSlattedBench(group, bx, bz);
      collision.addBox(bx, bz, 2.48, 0.72, "boulevard_bench");
      const binX = bx + 1.65;
      addCylinder(group, 0.24, 0.22, 0.78, binX, 0.39, bz, 8555929, 0.28, 0.75);
      addCylinder(group, 0.26, 0.25, 0.1, binX, 0.81, bz, 2502456, 0.35, 0.5);
      addBox(group, 0.22, 0.06, 0.06, binX, 0.87, bz, 1448736, 0.5);
      collision.addBox(binX, bz, 0.54, 0.54, "waste_bin");
    }
  }
  const treeCoords = [
    [-75, -6],
    [-75, 6],
    [-61, -6],
    [-61, 6],
    [-46, 0],
    [46, 0],
    [-22, 0],
    [22, 0],
    [-5.8, 32],
    [5.8, 32],
    [-5.8, -32],
    [5.8, -32]
  ];
  for (const [tx, tz] of treeCoords) {
    const t = cloneTree(pottedTreeTemplate, tx, tz, 0.98);
    group.add(t);
    collision.addBox(tx, tz, 1.05, 1.05, "mall_tree");
  }
  for (const [tx, tz] of [
    [-9.5, 44.5],
    [9.5, 44.5],
    [-18, 45.5],
    [18, 45.5],
    [56.2, -16],
    [56.2, 16],
    [66.2, -16],
    [66.2, 16],
    [146.2, -16],
    [146.2, 16],
    [156.2, -16],
    [156.2, 16]
  ]) {
    const t = cloneTree(pottedTreeTemplate, tx, tz, 1.35);
    group.add(t);
  }
}
function buildPublicRestrooms(group, collision, textures) {
  const g = new THREE6.Group();
  g.name = "PublicRestrooms";
  g.position.set(49, 0, -33);
  const floorPbr = clonePBRSet(textures, "ceramic", 4, 5);
  const floor = new THREE6.Mesh(
    new THREE6.PlaneGeometry(9.9, 13.9),
    new THREE6.MeshStandardMaterial({
      map: floorPbr.map,
      normalMap: floorPbr.normalMap,
      normalScale: new THREE6.Vector2(0.4, 0.4),
      roughnessMap: floorPbr.roughnessMap,
      color: 15134709,
      roughness: 0.35
    })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = 0.015;
  floor.receiveShadow = true;
  g.add(floor);
  const wallH = 3.55;
  const wallT = 0.28;
  const wallColor = 15002610;
  addBox(g, 10, wallH, wallT, 0, wallH / 2, -6.86, wallColor, 0.78);
  collision.addBox(49, -39.86, 10, wallT, "restroom_back");
  addBox(g, wallT, wallH, 14, -4.86, wallH / 2, 0, wallColor, 0.78);
  collision.addBox(44.14, -33, wallT, 14, "restroom_left");
  addBox(g, wallT, wallH, 14, 4.86, wallH / 2, 0, wallColor, 0.78);
  collision.addBox(53.86, -33, wallT, 14, "restroom_right");
  addBox(g, 3.2, wallH, wallT, -3.4, wallH / 2, 6.86, wallColor, 0.78);
  collision.addBox(45.6, -26.14, 3.2, wallT, "restroom_front_l");
  addBox(g, 3.2, wallH, wallT, 3.4, wallH / 2, 6.86, wallColor, 0.78);
  collision.addBox(52.4, -26.14, 3.2, wallT, "restroom_front_r");
  const signTex = createSignTexture("\u0422\u0423\u0410\u041B\u0415\u0422\u042B", "#255070", "#ffffff", "\u041C \u2022 \u0416 \u2022 \u041A\u041E\u041C\u041D\u0410\u0422\u0410 \u041C\u0410\u0422\u0415\u0420\u0418");
  const signMat = new THREE6.MeshStandardMaterial({ map: signTex, roughness: 0.32 });
  const trimMat = new THREE6.MeshStandardMaterial({ color: 2445424, roughness: 0.42 });
  const sign = new THREE6.Mesh(new THREE6.BoxGeometry(5.8, 0.82, 0.14), [
    trimMat,
    trimMat,
    trimMat,
    trimMat,
    signMat,
    signMat
  ]);
  sign.position.set(0, wallH + 0.3, 7.05);
  g.add(sign);
  addBox(g, 0.85, 0.86, 5.2, -4.2, 0.43, 0.5, 15922680, 0.3);
  addBox(g, 0.06, 1.15, 5, -4.66, 1.65, 0.5, 13953783, 0.08, 0.9);
  for (let i = 0; i < 3; i++) {
    addCylinder(g, 0.24, 0.2, 0.08, -4.15, 0.88, -1.1 + i * 1.6, 13951724, 0.2, 0.2);
    addCylinder(g, 0.025, 0.025, 0.16, -4.42, 0.96, -1.1 + i * 1.6, 12109004, 0.2, 0.85);
  }
  collision.addBox(44.8, -32.5, 0.9, 5.3, "restroom_sinks");
  for (let i = 0; i < 4; i++) {
    const sx = -2.2 + i * 2;
    addBox(g, 0.12, 2.2, 2.2, sx, 1.1, -5.5, 7311272, 0.48);
    addBox(g, 0.48, 0.45, 0.62, sx + 0.9, 0.23, -6.1, 16777215, 0.25);
  }
  collision.addBox(50.2, -38.5, 7.6, 2.4, "restroom_stalls");
  group.add(g);
}
function buildRelaxationLounge(group, collision, textures, pottedTreeTemplate) {
  const g = new THREE6.Group();
  g.name = "PublicRelaxationLounge";
  g.position.set(49, 0, 33);
  const floorPbr = clonePBRSet(textures, "wood", 3.5, 4.5);
  const floor = new THREE6.Mesh(
    new THREE6.PlaneGeometry(9.6, 13.6),
    new THREE6.MeshStandardMaterial({
      map: floorPbr.map,
      normalMap: floorPbr.normalMap,
      normalScale: new THREE6.Vector2(0.45, 0.45),
      roughnessMap: floorPbr.roughnessMap,
      color: 14931134,
      roughness: 0.58
    })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = 0.015;
  floor.receiveShadow = true;
  g.add(floor);
  const signTex = createSignTexture("\u0417\u041E\u041D\u0410 \u041E\u0422\u0414\u042B\u0425\u0410", "#3b6070", "#ffffff", "\u041C\u0415\u0421\u0422\u041E \u0414\u041B\u042F \u041E\u0422\u0414\u042B\u0425\u0410");
  const signMat = new THREE6.MeshStandardMaterial({ map: signTex, roughness: 0.32 });
  const poleMat = new THREE6.MeshStandardMaterial({ color: 3160386, roughness: 0.35, metalness: 0.6 });
  addCylinder(g, 0.05, 0.05, 2.2, -3.8, 1.1, -5.6, 3160386, 0.35, 0.65);
  const loungeSign = new THREE6.Mesh(new THREE6.BoxGeometry(2.4, 0.62, 0.1), [
    poleMat,
    poleMat,
    poleMat,
    poleMat,
    signMat,
    signMat
  ]);
  loungeSign.position.set(-3.8, 2.1, -5.6);
  g.add(loungeSign);
  collision.addBox(45.2, 27.4, 0.6, 0.6, "lounge_sign");
  addBox(g, 3.2, 0.45, 1, 0, 0.225, 3.2, 4945029, 0.78);
  addBox(g, 3.2, 0.85, 0.24, 0, 0.425, 3.62, 3891312, 0.78);
  addBox(g, 0.42, 0.34, 0.16, -1.1, 0.62, 3.38, 15254650, 0.85);
  addBox(g, 0.42, 0.34, 0.16, 1.1, 0.62, 3.38, 14256748, 0.85);
  collision.addBox(49, 36.2, 3.3, 1.1, "lounge_sofa1");
  addBox(g, 1.8, 0.38, 1, 0, 0.19, 1.1, 13083507, 0.42);
  collision.addBox(49, 34.1, 1.9, 1.1, "lounge_table1");
  addBox(g, 3.2, 0.45, 1, 0, 0.225, -1.2, 4945029, 0.78);
  addBox(g, 3.2, 0.85, 0.24, 0, 0.425, -1.62, 3891312, 0.78);
  addBox(g, 0.42, 0.34, 0.16, -1, 0.62, -1.38, 15254650, 0.85);
  addBox(g, 0.42, 0.34, 0.16, 1, 0.62, -1.38, 8565660, 0.85);
  collision.addBox(49, 31.8, 3.3, 1.1, "lounge_sofa2");
  const t1 = cloneTree(pottedTreeTemplate, -3.4, 4.6, 0.95);
  const t2 = cloneTree(pottedTreeTemplate, 3.4, 4.6, 0.95);
  g.add(t1, t2);
  collision.addBox(45.6, 37.6, 1, 1, "lounge_tree1");
  collision.addBox(52.4, 37.6, 1, 1, "lounge_tree2");
  group.add(g);
}

// src/stores/index.ts
import * as THREE12 from "three";

// src/stores/storeRegistry.ts
var STORE_DEFINITIONS = [
  // ==================== ПРОДУКТЫ И ГАСТРОНОМИЯ (1-6) ====================
  {
    id: "supermarket",
    number: 1,
    name: "\u0421\u0443\u043F\u0435\u0440\u043C\u0430\u0440\u043A\u0435\u0442",
    category: "\u041F\u0440\u043E\u0434\u0443\u043A\u0442\u044B \u0438 \u0433\u0430\u0441\u0442\u0440\u043E\u043D\u043E\u043C\u0438\u044F",
    x: -46,
    z: -33,
    width: 16,
    depth: 14,
    facing: "south",
    accentColor: 2521675,
    signBg: "#1a613a",
    signFg: "#ffffff",
    floorType: "ceramic",
    floorTint: 15594222,
    wallColor: 15462636,
    doorWidth: 4.8
  },
  {
    id: "bakery",
    number: 2,
    name: "\u041F\u0435\u043A\u0430\u0440\u043D\u044F",
    category: "\u041F\u0440\u043E\u0434\u0443\u043A\u0442\u044B \u0438 \u0433\u0430\u0441\u0442\u0440\u043E\u043D\u043E\u043C\u0438\u044F",
    x: -33,
    z: -33,
    width: 10,
    depth: 14,
    facing: "south",
    accentColor: 12218158,
    signBg: "#8c4c19",
    signFg: "#fff7e8",
    floorType: "wood",
    floorTint: 15127226,
    wallColor: 16050390,
    doorWidth: 3.8
  },
  {
    id: "butcher",
    number: 3,
    name: "\u041C\u044F\u0441\u043D\u0430\u044F \u043B\u0430\u0432\u043A\u0430",
    category: "\u041F\u0440\u043E\u0434\u0443\u043A\u0442\u044B \u0438 \u0433\u0430\u0441\u0442\u0440\u043E\u043D\u043E\u043C\u0438\u044F",
    x: -23,
    z: -33,
    width: 10,
    depth: 14,
    facing: "south",
    accentColor: 11022898,
    signBg: "#7f1d1d",
    signFg: "#ffffff",
    floorType: "ceramic",
    floorTint: 15985900,
    wallColor: 15919336,
    doorWidth: 3.8
  },
  {
    id: "fish_market",
    number: 4,
    name: "\u0420\u044B\u0431\u043D\u044B\u0439 \u0440\u044B\u043D\u043E\u043A",
    category: "\u041F\u0440\u043E\u0434\u0443\u043A\u0442\u044B \u0438 \u0433\u0430\u0441\u0442\u0440\u043E\u043D\u043E\u043C\u0438\u044F",
    x: -13,
    z: -33,
    width: 10,
    depth: 14,
    facing: "south",
    accentColor: 2387875,
    signBg: "#184e75",
    signFg: "#ffffff",
    floorType: "ceramic",
    floorTint: 15003637,
    wallColor: 15266295,
    doorWidth: 3.8
  },
  {
    id: "fruit_vegetable",
    number: 5,
    name: "\u041E\u0432\u043E\u0449\u0438 \u0438 \u0444\u0440\u0443\u043A\u0442\u044B",
    category: "\u041F\u0440\u043E\u0434\u0443\u043A\u0442\u044B \u0438 \u0433\u0430\u0441\u0442\u0440\u043E\u043D\u043E\u043C\u0438\u044F",
    x: 13.5,
    z: -33,
    width: 11,
    depth: 14,
    facing: "south",
    accentColor: 5017388,
    signBg: "#356b1c",
    signFg: "#ffffff",
    floorType: "wood",
    floorTint: 15063751,
    wallColor: 15594214,
    doorWidth: 4
  },
  {
    id: "dairy_cheese",
    number: 6,
    name: "\u0421\u044B\u0440 \u0438 \u043C\u043E\u043B\u043E\u0447\u043D\u043E\u0435",
    category: "\u041F\u0440\u043E\u0434\u0443\u043A\u0442\u044B \u0438 \u0433\u0430\u0441\u0442\u0440\u043E\u043D\u043E\u043C\u0438\u044F",
    x: 24.5,
    z: -33,
    width: 11,
    depth: 14,
    facing: "south",
    accentColor: 13211172,
    signBg: "#9e7210",
    signFg: "#ffffff",
    floorType: "ceramic",
    floorTint: 16117983,
    wallColor: 16117728,
    doorWidth: 4
  },
  // ==================== ОДЕЖДА И УХОД (7-10) ====================
  {
    id: "clothing_store",
    number: 7,
    name: "\u041C\u0430\u0433\u0430\u0437\u0438\u043D \u043E\u0434\u0435\u0436\u0434\u044B",
    category: "\u041E\u0434\u0435\u0436\u0434\u0430 \u0438 \u0443\u0445\u043E\u0434",
    x: -45,
    z: -10,
    width: 18,
    depth: 10,
    facing: "north",
    accentColor: 5392494,
    signBg: "#362e4f",
    signFg: "#f8f5ff",
    floorType: "wood",
    floorTint: 15064016,
    wallColor: 15657714,
    doorWidth: 4.4
  },
  {
    id: "shoe_store",
    number: 8,
    name: "\u041C\u0430\u0433\u0430\u0437\u0438\u043D \u043E\u0431\u0443\u0432\u0438",
    category: "\u041E\u0434\u0435\u0436\u0434\u0430 \u0438 \u0443\u0445\u043E\u0434",
    x: -23,
    z: -10,
    width: 14,
    depth: 10,
    facing: "north",
    accentColor: 8212020,
    signBg: "#59341f",
    signFg: "#fff8f0",
    floorType: "wood",
    floorTint: 14667967,
    wallColor: 15788770,
    doorWidth: 4
  },
  {
    id: "pharmacy",
    number: 9,
    name: "\u0410\u043F\u0442\u0435\u043A\u0430",
    category: "\u041E\u0434\u0435\u0436\u0434\u0430 \u0438 \u0443\u0445\u043E\u0434",
    x: 45,
    z: -10,
    width: 18,
    depth: 10,
    facing: "north",
    accentColor: 1675106,
    signBg: "#0f6b47",
    signFg: "#ffffff",
    floorType: "ceramic",
    floorTint: 15332591,
    wallColor: 15594993,
    doorWidth: 4.2
  },
  {
    id: "cosmetics_perfume",
    number: 10,
    name: "\u041A\u043E\u0441\u043C\u0435\u0442\u0438\u043A\u0430 \u0438 \u043F\u0430\u0440\u0444\u044E\u043C\u0435\u0440\u0438\u044F",
    category: "\u041E\u0434\u0435\u0436\u0434\u0430 \u0438 \u0443\u0445\u043E\u0434",
    x: 23,
    z: -10,
    width: 14,
    depth: 10,
    facing: "north",
    accentColor: 12410235,
    signBg: "#8c3752",
    signFg: "#fff5f8",
    floorType: "terrazzo",
    floorTint: 16050412,
    wallColor: 16116462,
    doorWidth: 4
  },
  // ==================== ТЕХНИКА И КНИГИ (11-13) ====================
  {
    id: "electronics_store",
    number: 11,
    name: "\u042D\u043B\u0435\u043A\u0442\u0440\u043E\u043D\u0438\u043A\u0430",
    category: "\u0422\u0435\u0445\u043D\u0438\u043A\u0430 \u0438 \u043A\u043D\u0438\u0433\u0438",
    x: -45,
    z: 10,
    width: 18,
    depth: 10,
    facing: "south",
    accentColor: 2120342,
    signBg: "#133a63",
    signFg: "#e8f6ff",
    floorType: "terrazzo",
    floorTint: 14607853,
    wallColor: 14936560,
    doorWidth: 4.4
  },
  {
    id: "mobile_phone_store",
    number: 12,
    name: "\u0421\u0430\u043B\u043E\u043D \u0441\u0432\u044F\u0437\u0438",
    category: "\u0422\u0435\u0445\u043D\u0438\u043A\u0430 \u0438 \u043A\u043D\u0438\u0433\u0438",
    x: -23,
    z: 10,
    width: 14,
    depth: 10,
    facing: "south",
    accentColor: 819105,
    signBg: "#095b75",
    signFg: "#ffffff",
    floorType: "ceramic",
    floorTint: 15200501,
    wallColor: 15463159,
    doorWidth: 4
  },
  {
    id: "bookstore_stationery",
    number: 13,
    name: "\u041A\u043D\u0438\u0433\u0438 \u0438 \u043A\u0430\u043D\u0446\u0442\u043E\u0432\u0430\u0440\u044B",
    category: "\u0422\u0435\u0445\u043D\u0438\u043A\u0430 \u0438 \u043A\u043D\u0438\u0433\u0438",
    x: 23,
    z: 10,
    width: 14,
    depth: 10,
    facing: "south",
    accentColor: 7356970,
    signBg: "#4f2c1a",
    signFg: "#fff6e8",
    floorType: "wood",
    floorTint: 14601139,
    wallColor: 15787994,
    doorWidth: 4
  },
  // ==================== ДОМ И ДОСУГ (14-20) ====================
  {
    id: "household_goods",
    number: 14,
    name: "\u0422\u043E\u0432\u0430\u0440\u044B \u0434\u043B\u044F \u0434\u043E\u043C\u0430",
    category: "\u0414\u043E\u043C \u0438 \u0434\u043E\u0441\u0443\u0433",
    x: -29,
    z: 33,
    width: 14,
    depth: 14,
    facing: "north",
    accentColor: 2981243,
    signBg: "#1d5958",
    signFg: "#ffffff",
    floorType: "ceramic",
    floorTint: 15332081,
    wallColor: 15463154,
    doorWidth: 4.2
  },
  {
    id: "furniture_store",
    number: 15,
    name: "\u041C\u0435\u0431\u0435\u043B\u044C\u043D\u044B\u0439 \u0441\u0430\u043B\u043E\u043D",
    category: "\u0414\u043E\u043C \u0438 \u0434\u043E\u0441\u0443\u0433",
    x: -45,
    z: 33,
    width: 18,
    depth: 14,
    facing: "north",
    accentColor: 6120015,
    signBg: "#414536",
    signFg: "#f9f8f2",
    floorType: "wood",
    floorTint: 14734015,
    wallColor: 15657698,
    doorWidth: 4.8
  },
  {
    id: "sports_equipment",
    number: 16,
    name: "\u0421\u043F\u043E\u0440\u0442\u0442\u043E\u0432\u0430\u0440\u044B",
    category: "\u0414\u043E\u043C \u0438 \u0434\u043E\u0441\u0443\u0433",
    x: -15,
    z: 33,
    width: 14,
    depth: 14,
    facing: "north",
    accentColor: 13194012,
    signBg: "#9e3c0e",
    signFg: "#ffffff",
    floorType: "terrazzo",
    floorTint: 15264999,
    wallColor: 15462123,
    doorWidth: 4.2
  },
  {
    id: "toy_store",
    number: 17,
    name: "\u041C\u0438\u0440 \u0438\u0433\u0440\u0443\u0448\u0435\u043A",
    category: "\u0414\u043E\u043C \u0438 \u0434\u043E\u0441\u0443\u0433",
    x: 45,
    z: 10,
    width: 18,
    depth: 10,
    facing: "south",
    accentColor: 13714260,
    signBg: "#b0293a",
    signFg: "#fffce8",
    floorType: "terrazzo",
    floorTint: 16248549,
    wallColor: 16249064,
    doorWidth: 4.4
  },
  {
    id: "pet_shop",
    number: 18,
    name: "\u0417\u043E\u043E\u043C\u0430\u0433\u0430\u0437\u0438\u043D",
    category: "\u0414\u043E\u043C \u0438 \u0434\u043E\u0441\u0443\u0433",
    x: 17,
    z: 33,
    width: 18,
    depth: 14,
    facing: "north",
    accentColor: 12873001,
    signBg: "#944c15",
    signFg: "#ffffff",
    floorType: "wood",
    floorTint: 15062719,
    wallColor: 15919836,
    doorWidth: 4.4
  },
  {
    id: "flower_shop",
    number: 19,
    name: "\u0426\u0432\u0435\u0442\u043E\u0447\u043D\u044B\u0439 \u0441\u0430\u043B\u043E\u043D",
    category: "\u0414\u043E\u043C \u0438 \u0434\u043E\u0441\u0443\u0433",
    x: 35,
    z: 33,
    width: 18,
    depth: 14,
    facing: "north",
    accentColor: 4098640,
    signBg: "#296337",
    signFg: "#ffffff",
    floorType: "terrazzo",
    floorTint: 15332071,
    wallColor: 15528938,
    doorWidth: 4.4
  },
  {
    id: "cafe_restaurant",
    number: 20,
    name: "\u041A\u0430\u0444\u0435 \u0438 \u0440\u0435\u0441\u0442\u043E\u0440\u0430\u043D",
    category: "\u0414\u043E\u043C \u0438 \u0434\u043E\u0441\u0443\u0433",
    x: 37,
    z: -33,
    width: 14,
    depth: 14,
    facing: "south",
    accentColor: 8405035,
    signBg: "#592819",
    signFg: "#fff5e6",
    floorType: "wood",
    floorTint: 14469038,
    wallColor: 15787479,
    doorWidth: 4.4
  },
  // ==================== АВТО И ИНСТРУМЕНТЫ (21-22, ЗАПАДНАЯ ГАЛЕРЕЯ) ====================
  {
    id: "auto_showroom",
    number: 21,
    name: "\u0410\u0432\u0442\u043E\u0441\u0430\u043B\u043E\u043D",
    category: "\u0410\u0432\u0442\u043E \u0438 \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u044B",
    x: -68,
    z: -33,
    width: 26,
    depth: 14,
    facing: "south",
    accentColor: 1920632,
    signBg: "#123352",
    signFg: "#f0f7ff",
    floorType: "terrazzo",
    floorTint: 14476268,
    wallColor: 15133938,
    doorWidth: 6.4
  },
  {
    id: "hardware_store",
    number: 22,
    name: "\u0421\u0442\u0440\u043E\u0439\u043C\u0430\u0440\u043A\u0435\u0442",
    category: "\u0410\u0432\u0442\u043E \u0438 \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u044B",
    x: -68,
    z: 33,
    width: 26,
    depth: 14,
    facing: "north",
    accentColor: 14248726,
    signBg: "#a64d08",
    signFg: "#fff9f0",
    floorType: "ceramic",
    floorTint: 14935784,
    wallColor: 15461871,
    doorWidth: 6
  }
];

// src/stores/foodStores.ts
import * as THREE7 from "three";
function buildSupermarket(ctx) {
  buildStoreShell(ctx);
  const { group, shoppingCartTemplate } = ctx;
  addFridgeCase(ctx, -4.4, -5.9, 5.4, 1, 2521675, [15094603, 15903049, 5945454, 4953545], true, "bottles");
  addFridgeCase(ctx, 2.4, -5.9, 6.2, 1, 2521675, [16774604, 7520101, 14905428, 6926559], true, "dairy");
  const groceryPalette = [14898242, 15575855, 4559968, 3439280, 13726539, 9527480];
  for (const ax of [-5.2, -1.2, 2.8]) {
    addShelfUnit(ctx, ax, -1.4, 1.25, 5.4, 3495747, groceryPalette, 1.78, 3, true, "grocery");
  }
  addShelfUnit(ctx, 6.9, -1.2, 1.1, 6, 2521675, [15091763, 15900452, 5875256, 16111165], 1.72, 3, true, "produce");
  for (let i = 0; i < 3; i++) {
    const cx = -6.2;
    const cz = 3.2 + i * 1.15;
    if (shoppingCartTemplate) {
      const cart = shoppingCartTemplate.clone(true);
      cart.position.set(cx, 0, cz);
      cart.rotation.y = Math.PI / 2;
      group.add(cart);
    } else {
      addBox(group, 0.65, 0.9, 0.95, cx, 0.45, cz, 10134704, 0.3, 0.7);
    }
  }
  addLocalCollider(ctx, -6.2, 4.35, 1.1, 3.2, "supermarket_carts");
  for (let i = 0; i < 4; i++) {
    addBox(group, 0.52, 0.22, 0.36, -4.6, 0.11 + i * 0.12, 5.3, 13578288, 0.45);
  }
  for (const cx of [3.8, 6]) {
    addCounter(ctx, cx, 3.9, 1.1, 2.4, 2256450, 2830648, true);
    addBox(group, 0.56, 0.03, 1.65, cx, 1.07, 4.1, 1777702, 0.85, 0.1, false);
    addBox(group, 0.22, 0.22, 0.14, cx, 1.19, 4.45, 15228234, 0.5, 0.05, false);
    addCylinder(group, 0.06, 0.06, 0.24, cx - 0.12, 1.2, 4.1, 6071510, 0.3, 0.1);
  }
  return { x: 4.9, z: 3.6 };
}
function buildBakery(ctx) {
  buildStoreShell(ctx);
  const { group } = ctx;
  addShelfUnit(ctx, 0.9, -5.8, 6.4, 1, 7554853, [13206074, 12086568, 14593382, 10574368], 2, 4, true, "bakery");
  addBox(group, 2.2, 2.25, 1.35, -3.5, 1.125, -5.7, 9519658, 0.88);
  addBox(group, 2.32, 0.16, 1.45, -3.5, 2.28, -5.7, 5846050, 0.7);
  addBox(group, 1.25, 0.72, 0.16, -3.5, 1.16, -5, 2036750, 0.9);
  const glow = new THREE7.Mesh(
    new THREE7.BoxGeometry(0.98, 0.48, 0.06),
    new THREE7.MeshStandardMaterial({
      color: 16747310,
      emissive: 16738836,
      emissiveIntensity: 0.9,
      roughness: 0.3
    })
  );
  glow.position.set(-3.5, 1.12, -4.96);
  group.add(glow);
  addCounter(ctx, -1.6, -1.8, 3.8, 1.05, 8539174, 16116440, true);
  addFridgeCase(ctx, 2.2, -1.8, 3.2, 1.05, 12218158, [16108437, 15437225, 8209965, 16773324], false, "cafe_pastry");
  addLayeredCake(group, 1.15, 1.18, -1.8, 16233156, 7028262);
  addLayeredCake(group, 2.2, 1.18, -1.8, 16774361, 13929542);
  addLayeredCake(group, 3.2, 1.18, -1.8, 7553577, 15910538);
  const table = addDisplayTable(ctx, 0, 2.2, 3.2, 1.5, 12552786, 5518877, 0.82);
  addBox(table, 1.1, 0.16, 1.15, -0.85, 0.92, 0, 10251837, 0.88);
  addBox(table, 1.1, 0.16, 1.15, 0.85, 0.92, 0, 10251837, 0.88);
  addBaguette(table, -1.05, 0.96, -0.1, 0.18);
  addBaguette(table, -0.82, 0.96, 0.05, -0.12);
  addBaguette(table, -0.6, 0.96, -0.05, 0.08);
  addArtisanBreadLoaf(table, 0.58, 0.94, -0.22, 13206074);
  addArtisanBreadLoaf(table, 1.05, 0.94, 0.2, 12086568);
  addArtisanBreadLoaf(table, 0, 0.86, 0, 13931076);
  return { x: -1.6, z: -3.2 };
}
function buildButcherShop(ctx) {
  buildStoreShell(ctx);
  const { group } = ctx;
  addFridgeCase(ctx, 0, -5.9, 7.6, 1.05, 11022898, [13193039, 14580338, 11022898, 15449268], true, "meat");
  addFridgeCase(ctx, -1.6, -1.2, 4.2, 1.15, 11022898, [12533567, 14052453, 15452867], false, "meat");
  const block = addCounter(ctx, 2.4, -1.2, 2.6, 1.15, 15921388, 12750677, true);
  addBox(block, 0.78, 0.06, 0.52, -0.45, 1.08, 0.05, 14267262, 0.6);
  addBox(block, 0.24, 0.015, 0.11, -0.35, 1.12, 0.06, 13950179, 0.18, 0.88);
  addBox(block, 0.14, 0.028, 0.036, -0.54, 1.12, 0.06, 5518366, 0.7);
  addCylinder(block, 0.09, 0.09, 0.24, -0.68, 1.16, -0.05, 12075582, 0.55);
  addFridgeCase(ctx, -3.9, 2.2, 1, 3.6, 11022898, [12537155, 14254190, 9710122], false, "meat");
  addShelfUnit(ctx, 3.9, 2.2, 0.95, 3.6, 8330525, [13209390, 11022898, 4354106, 14667688], 1.75, 3, true, "bottles");
  addCylinder(group, 0.03, 0.03, 3.8, 0, 2.55, -6.35, 12886370, 0.25, 0.8).rotation.z = Math.PI / 2;
  return { x: 2.2, z: -2.7 };
}
function buildFishMarket(ctx) {
  buildStoreShell(ctx);
  const { group } = ctx;
  addFridgeCase(ctx, 0, -5.9, 7.6, 1.05, 2387875, [9353937, 14675706, 15437674, 6461882], true, "fish");
  const iceBed = new THREE7.Group();
  iceBed.position.set(-1.3, 0, -0.8);
  addBox(iceBed, 4.8, 0.78, 1.65, 0, 0.39, 0, 2387875, 0.38, 0.12);
  addBox(iceBed, 4.62, 0.14, 1.48, 0, 0.83, 0, 14874111, 0.15, 0.08);
  const fishColors = [9086908, 15434851, 8100013, 14477037, 15235928, 9810631];
  for (let i = 0; i < 6; i++) {
    const fx = -1.85 + i * 0.74;
    addSculptedFish(iceBed, fx, 0.89, 0.18, fishColors[i], i % 2 === 0 ? 0.12 : -0.15);
    addSculptedFish(iceBed, fx + 0.08, 0.89, -0.34, fishColors[(i + 2) % fishColors.length], Math.PI + 0.1);
    addCylinder(iceBed, 0.045, 0.045, 0.016, fx - 0.18, 0.91, -0.05, 16242747, 0.45);
  }
  group.add(iceBed);
  addLocalCollider(ctx, -1.3, -0.8, 4.9, 1.7, "fish_ice_tray");
  const counter = addCounter(ctx, 2.6, -0.8, 2.2, 1.15, 1592949, 15069431, true);
  addBox(counter, 0.34, 0.08, 0.32, -0.5, 1.1, 0.05, 13161179, 0.3, 0.7);
  addFridgeCase(ctx, 3.8, 2.6, 1.1, 3.4, 2387875, [15433824, 13952496, 6655659], false, "fish");
  addShelfUnit(ctx, -3.9, 2.6, 0.95, 3.4, 1592949, [4361149, 15253576, 14574151], 1.7, 3, true, "bottles");
  return { x: 2.4, z: -2.3 };
}
function buildFruitVegetableShop(ctx) {
  buildStoreShell(ctx);
  const { group } = ctx;
  addShelfUnit(ctx, 0, -5.8, 8.6, 1.05, 5406e3, [14565162, 15438876, 5216560, 15585332, 8209049], 1.9, 3, true, "produce");
  const island1 = addDisplayTable(ctx, -2.2, -0.6, 2.8, 2, 12421966, 5519903, 0.78);
  addProduceCrate(island1, -0.82, 0.82, 0, 14232363, "apples");
  addProduceCrate(island1, 0, 0.82, 0, 15894296, "oranges");
  addProduceCrate(island1, 0.82, 0.82, 0, 16242747, "bananas");
  const island2 = addDisplayTable(ctx, 2.2, -0.6, 2.8, 2, 12421966, 5519903, 0.78);
  addProduceCrate(island2, -0.82, 0.82, 0, 5413946, "cabbages");
  addProduceCrate(island2, 0, 0.82, 0, 15891236, "carrots");
  addProduceCrate(island2, 0.82, 0.82, 0, 6170741, "eggplants");
  const scaleBase = addDisplayTable(ctx, -3.4, 3, 1.2, 1, 14933200, 4088101, 0.86);
  addCylinder(scaleBase, 0.25, 0.28, 0.1, 0, 0.94, 0.06, 12897492, 0.25, 0.8);
  addCylinder(scaleBase, 0.035, 0.035, 0.36, 0, 1.15, -0.22, 4936798, 0.3, 0.7);
  addBox(scaleBase, 0.36, 0.22, 0.06, 0, 1.36, -0.22, 2239538, 0.35);
  addBox(scaleBase, 0.3, 0.15, 0.02, 0, 1.36, -0.18, 6086786, 0.2, 0.1, false);
  addCounter(ctx, 3.2, 3.2, 2.6, 1, 4354086, 15590613, true);
  addBox(group, 8.6, 0.26, 0.38, 0, 2.68, -6.18, 5017388, 0.65);
  return { x: 3.2, z: 1.8 };
}
function buildDairyCheeseShop(ctx) {
  buildStoreShell(ctx);
  const { group } = ctx;
  addFridgeCase(ctx, 0, -5.9, 8.6, 1.05, 13211172, [16777215, 8175592, 15915405, 15441587], true, "dairy");
  addFridgeCase(ctx, -4.4, -0.4, 1.05, 5.4, 13211172, [16246952, 16777215, 9226728, 15579224], true, "dairy");
  const cheeseTable = addDisplayTable(ctx, 0.2, -0.6, 3, 2, 12750418, 6505764, 0.84);
  addCheeseWheelWithWedge(cheeseTable, -0.82, 0.88, -0.28, 0.36, 0.22, 13932074, 16242283);
  addCheeseWheelWithWedge(cheeseTable, 0.15, 0.88, 0.24, 0.32, 0.2, 12073004, 16108380);
  addCheeseWheelWithWedge(cheeseTable, 0.85, 0.88, -0.22, 0.28, 0.18, 15918268, 16578275);
  addCounter(ctx, 3.2, 2.2, 2.8, 1.05, 10383888, 16578280, true);
  const crate = addDisplayTable(ctx, -3.2, 3.2, 1.8, 1.1, 15591130, 9728834, 0.72);
  for (let i = 0; i < 6; i++) {
    const mx = -0.58 + i % 3 * 0.56;
    const mz = i < 3 ? -0.24 : 0.24;
    addCylinder(crate, 0.085, 0.095, 0.24, mx, 0.88, mz, 16579836, 0.22);
    addCylinder(crate, 0.042, 0.08, 0.1, mx, 1.04, mz, 16579836, 0.22);
    addCylinder(crate, 0.046, 0.046, 0.045, mx, 1.11, mz, i % 2 === 0 ? 3048127 : 14239816, 0.3, 0.4);
  }
  addBox(group, 4.2, 0.1, 0.1, 0, 2.8, -6.3, 12886370, 0.3, 0.75);
  return { x: 3.2, z: 0.8 };
}

// src/stores/fashionCareStores.ts
import * as THREE8 from "three";
function addClothesRack(ctx, lx, lz, lw, garmentColors, dresses = false) {
  const g = new THREE8.Group();
  g.position.set(lx, 0, lz);
  addCylinder(g, 0.024, 0.024, 1.56, -lw / 2 + 0.08, 0.78, 0, 12766164, 0.2, 0.85);
  addCylinder(g, 0.024, 0.024, 1.56, lw / 2 - 0.08, 0.78, 0, 12766164, 0.2, 0.85);
  addBox(g, lw, 0.038, 0.038, 0, 1.55, 0, 12766164, 0.2, 0.85);
  addBox(g, lw, 0.05, 0.48, 0, 0.04, 0, 3488837, 0.48, 0.45);
  const count = Math.max(4, Math.floor((lw - 0.3) / 0.28));
  for (let i = 0; i < count; i++) {
    const gx = -lw / 2 + 0.24 + i * (lw - 0.48) / Math.max(1, count - 1);
    const col = garmentColors[i % garmentColors.length];
    addHangingGarment(g, gx, 1.54, 0, col, dresses && i % 2 === 0);
  }
  ctx.group.add(g);
  addLocalCollider(ctx, lx, lz, lw, 0.56, `${ctx.def.id}_rack`);
}
function buildClothingStore(ctx) {
  buildStoreShell(ctx);
  const { group } = ctx;
  for (let i = 0; i < 3; i++) {
    const cx = -7.2 + i * 2.1;
    addBox(group, 0.12, 2.4, 2, cx, 1.2, -3.7, 14933224, 0.62);
    addBox(group, 0.92, 2.2, 0.06, cx + 0.55, 1.15, -2.75, 5392494, 0.85);
    addBox(group, 0.9, 1.85, 0.05, cx + 1, 1.15, -4.65, 13953783, 0.06, 0.9, false);
  }
  addLocalCollider(ctx, -4.1, -3.7, 6.4, 2.1, "clothing_changing_rooms");
  addShelfUnit(
    ctx,
    4.4,
    -4.1,
    6.8,
    0.9,
    4537948,
    [14732986, 5403798, 13197171, 3425879, 15458513],
    2,
    4,
    true,
    "folded_clothes"
  );
  addClothesRack(ctx, -5.6, 0.8, 3.2, [2770275, 4810370, 13950952, 8559027], false);
  addClothesRack(ctx, -1.2, -0.4, 3.2, [12538469, 14718627, 15786716, 7550021], true);
  addClothesRack(ctx, 4.4, 0.8, 3.2, [4550740, 8364933, 14734782, 3097143], false);
  addDetailedMannequin(group, -6.2, 3.4, 12538469, 2765890);
  addDetailedMannequin(group, 6.2, 3.4, 3496058, 14273464);
  addLocalCollider(ctx, -6.2, 3.4, 0.95, 0.95, "mannequin_l");
  addLocalCollider(ctx, 6.2, 3.4, 0.95, 0.95, "mannequin_r");
  addCounter(ctx, 6.2, -1.6, 2.8, 0.95, 4537948, 15920872, true);
  return { x: 6.2, z: -2.8 };
}
function buildShoeStore(ctx) {
  buildStoreShell(ctx);
  const { group } = ctx;
  const shoeColors = [2500912, 8538669, 13581886, 15592941, 3368342, 12554578];
  addShelfUnit(ctx, 0, -4.1, 10.6, 0.85, 6372904, shoeColors, 2, 4, true, "shoes");
  addShelfUnit(ctx, -6.1, -0.4, 0.85, 5.2, 6372904, shoeColors, 1.9, 4, true, "shoes");
  addShelfUnit(ctx, 6.1, -0.4, 0.85, 5.2, 6372904, shoeColors, 1.9, 4, true, "shoes");
  addBench(ctx, -2.1, 0.2, 2.8, 0.85, 11235137, 3548699);
  addBench(ctx, 2.1, 0.2, 2.8, 0.85, 11235137, 3548699);
  const platL = addDisplayTable(ctx, -4.4, 3, 2.2, 1.15, 15590616, 6372904, 0.56);
  addBox(platL, 0.42, 0.16, 0.28, -0.58, 0.68, 0, 13581886, 0.5);
  addBox(platL, 0.42, 0.16, 0.28, -0.58, 0.84, 0.04, 3368342, 0.5);
  addShoePair(platL, 0.05, 0.6, 0.18, 13581886, 1.15);
  addShoePair(platL, 0.62, 0.6, -0.14, 2500912, 1.15);
  addShoePair(platL, 0.05, 0.6, -0.25, 16119285, 1.15);
  addCounter(ctx, 4.1, 3, 2.6, 0.95, 5846047, 16117736, true);
  addBox(group, 0.09, 1.55, 0.82, -5.42, 0.78, 2.8, 4862498, 0.5);
  addBox(group, 0.06, 1.44, 0.72, -5.38, 0.78, 2.8, 13953783, 0.06, 0.9);
  return { x: 4.1, z: 1.8 };
}
function buildPharmacy(ctx) {
  buildStoreShell(ctx);
  const { group } = ctx;
  const crossMat = new THREE8.MeshStandardMaterial({
    color: 1481829,
    emissive: 1079886,
    emissiveIntensity: 0.45,
    roughness: 0.3
  });
  const c1 = new THREE8.Mesh(new THREE8.BoxGeometry(1.15, 0.34, 0.12), crossMat);
  c1.position.set(0, 2.68, -4.65);
  const c2 = new THREE8.Mesh(new THREE8.BoxGeometry(0.34, 1.15, 0.12), crossMat);
  c2.position.set(0, 2.68, -4.65);
  group.add(c1, c2);
  const medColors = [1481829, 5421714, 5152480, 15440978, 14705500];
  addShelfUnit(ctx, -3.4, -4.15, 5.4, 0.8, 14083038, medColors, 2.1, 4, true, "medicine");
  addShelfUnit(ctx, 3.4, -4.15, 5.4, 0.8, 14083038, medColors, 2.1, 4, true, "medicine");
  const counter = addCounter(ctx, 0, -2, 7.2, 0.95, 1010503, 16777215, true);
  const guard = new THREE8.Mesh(
    new THREE8.BoxGeometry(6.8, 0.58, 0.05),
    new THREE8.MeshPhysicalMaterial({
      color: 15136767,
      transparent: true,
      opacity: 0.28,
      roughness: 0.05,
      clearcoat: 1
    })
  );
  guard.position.set(0, 1.35, 0.35);
  counter.add(guard);
  addShelfUnit(ctx, -5.6, 0.8, 3.6, 0.9, 2392158, medColors, 1.65, 3, true, "medicine");
  addShelfUnit(ctx, 5.6, 0.8, 3.6, 0.9, 2392158, medColors, 1.65, 3, true, "medicine");
  addBench(ctx, -5.8, 3.4, 3.2, 0.8, 5811083, 3490378);
  addSmallPlant(group, -7.8, 3.4, 15922421, 1);
  addShelfUnit(ctx, 5.8, 3.4, 3.2, 0.85, 14083038, [6208148, 15452512, 7253728], 1.55, 3, true, "medicine");
  return { x: 0, z: -3.2 };
}
function buildCosmeticsPerfumeStore(ctx) {
  buildStoreShell(ctx);
  const { group } = ctx;
  const beautyPalette = [15441589, 14732208, 13591431, 16448250, 12354272, 15779694];
  addShelfUnit(ctx, 0, -4.1, 10.6, 0.85, 9189202, beautyPalette, 2, 4, true, "cosmetics");
  for (const sx of [-6.45, 6.45]) {
    addBox(group, 0.08, 1.75, 4.4, sx, 1.65, -0.4, 14216952, 0.06, 0.92);
    addBox(group, 0.14, 0.1, 4.5, sx, 2.55, -0.4, 13938487, 0.22, 0.78);
  }
  for (const px of [-2.8, 2.8]) {
    const island = addDisplayTable(ctx, px, 0.2, 2.6, 1.3, 16247792, 12884588, 0.86);
    for (let i = 0; i < 6; i++) {
      const bx = -0.88 + i % 3 * 0.88;
      const bz = i < 3 ? -0.28 : 0.28;
      addPerfumeFlacon(island, bx, 0.9, bz, beautyPalette[i % beautyPalette.length], 1.15);
    }
  }
  addCounter(ctx, 4.2, 3.2, 2.8, 0.95, 9189202, 16577269, true);
  const vanity = addDisplayTable(ctx, -4.2, 3.2, 2.6, 0.95, 15917030, 12884588, 0.85);
  for (let i = 0; i < 5; i++) {
    const lx = -0.8 + i * 0.4;
    addCylinder(vanity, 0.025, 0.025, 0.09, lx, 0.93, 0, 1974824, 0.25, 0.6);
    addCylinder(vanity, 0.02, 0.02, 0.05, lx, 1, 0, [13183560, 14241388, 12067896, 15233930, 10365506][i], 0.35);
  }
  return { x: 4.2, z: 2 };
}

// src/stores/techServiceStores.ts
import * as THREE9 from "three";
function buildElectronicsStore(ctx) {
  buildStoreShell(ctx);
  const { group } = ctx;
  for (let i = 0; i < 4; i++) {
    const tx = -6 + i * 4;
    addBox(group, 2.78, 1.62, 0.12, tx, 1.95, -4.6, 1514532, 0.3, 0.55);
    const screenTex = createTVScreenTexture(i);
    const screenMesh = new THREE9.Mesh(
      new THREE9.PlaneGeometry(2.58, 1.44),
      new THREE9.MeshStandardMaterial({
        map: screenTex,
        emissiveMap: screenTex,
        emissive: new THREE9.Color(16777215),
        emissiveIntensity: 0.42,
        roughness: 0.15
      })
    );
    screenMesh.position.set(tx, 1.95, -4.53);
    group.add(screenMesh);
  }
  addBox(group, 15.6, 0.58, 0.85, 0, 0.29, -4.25, 2305339, 0.42, 0.2);
  for (let i = 0; i < 4; i++) {
    addBox(group, 1.5, 0.1, 0.16, -6 + i * 4, 0.64, -4.2, 1448738, 0.35, 0.5);
  }
  addLocalCollider(ctx, 0, -4.25, 15.6, 0.9, "elec_tv_wall");
  const laptopScreens = [4110568, 5425050, 9073384, 15894345, 5032432, 6476936];
  for (let t = 0; t < 2; t++) {
    const lx = t === 0 ? -4.2 : 1.2;
    const table = addDisplayTable(ctx, lx, -0.2, 3.6, 1.6, 15462645, 2305339, 0.84);
    for (let i = 0; i < 3; i++) {
      const px = -1.1 + i * 1.1;
      addLaptopProp(table, px, 0.88, 0.1, laptopScreens[t * 3 + i]);
    }
  }
  const hBar = addDisplayTable(ctx, -7.8, 0.4, 0.95, 4.6, 2305339, 1260131, 0.9);
  const hpColors = [1975339, 14564939, 2396904, 15592941];
  for (let i = 0; i < 4; i++) {
    const hz = -1.5 + i * 1;
    addCylinder(hBar, 0.025, 0.075, 0.34, 0, 1.11, hz, 12766422, 0.25, 0.8);
    const band = new THREE9.Mesh(
      new THREE9.TorusGeometry(0.11, 0.018, 8, 14, Math.PI),
      new THREE9.MeshStandardMaterial({ color: hpColors[i], roughness: 0.35, metalness: 0.25 })
    );
    band.position.set(0, 1.24, hz);
    hBar.add(band);
    addCylinder(hBar, 0.055, 0.055, 0.05, -0.11, 1.22, hz, hpColors[i], 0.4).rotation.z = Math.PI / 2;
    addCylinder(hBar, 0.055, 0.055, 0.05, 0.11, 1.22, hz, hpColors[i], 0.4).rotation.z = Math.PI / 2;
  }
  addCounter(ctx, 6.2, 0.2, 2.8, 1, 1260131, 15069175, true);
  addShelfUnit(ctx, 6.2, 3.3, 3.6, 0.85, 2305339, [2396904, 14570304, 15462645, 3490386], 1.65, 3, true, "electronics");
  return { x: 6.2, z: -1.1 };
}
function buildMobilePhoneStore(ctx) {
  buildStoreShell(ctx);
  const { group } = ctx;
  addCounter(ctx, 0, -2.8, 5.4, 0.95, 613237, 16777215, true);
  addBox(group, 6.4, 2.2, 0.12, 0, 1.92, -4.62, 819105, 0.32);
  const screenTex = createTVScreenTexture(0);
  const feature = new THREE9.Mesh(
    new THREE9.PlaneGeometry(5, 1.45),
    new THREE9.MeshStandardMaterial({
      map: screenTex,
      emissiveMap: screenTex,
      emissive: new THREE9.Color(16777215),
      emissiveIntensity: 0.35,
      roughness: 0.2
    })
  );
  feature.position.set(0, 1.95, -4.55);
  group.add(feature);
  const phoneCols = [5032432, 7526023, 15891794, 10185704, 16109644, 5155038];
  for (const tx of [-3.4, 3.4]) {
    const table = addDisplayTable(ctx, tx, 0.6, 2.8, 1.35, 16251644, 11714249, 0.86);
    for (let i = 0; i < 6; i++) {
      const sx = -0.85 + i % 3 * 0.85;
      const sz = i < 3 ? -0.32 : 0.32;
      addSmartphoneStand(table, sx, 0.9, sz, phoneCols[i]);
    }
  }
  addShelfUnit(
    ctx,
    -6.1,
    -0.4,
    0.85,
    5.6,
    819105,
    [2238512, 15422062, 5032432, 15780162, 16777215],
    1.95,
    4,
    true,
    "electronics"
  );
  const charger = addDisplayTable(ctx, 5.8, -0.4, 1.1, 3.2, 14938103, 613237, 0.95);
  for (let i = 0; i < 4; i++) {
    const cz = -1 + i * 0.66;
    addCylinder(charger, 0.08, 0.09, 0.04, 0.15, 1.01, cz, 2502200, 0.3, 0.6);
    addBox(charger, 0.09, 0.03, 0.09, 0.15, 1.045, cz, 5032432, 0.2, 0.2);
  }
  return { x: 0, z: -3.9 };
}
function buildBookstoreStationery(ctx) {
  buildStoreShell(ctx);
  const { group } = ctx;
  const bookColors = [9712684, 2642803, 3502149, 12550956, 6439024, 13591100, 14735038];
  addShelfUnit(ctx, -1.6, -4.1, 8.2, 0.85, 6043168, bookColors, 2.25, 5, true, "books");
  addShelfUnit(ctx, -6.1, -0.2, 0.85, 5.8, 6043168, bookColors, 2.25, 5, true, "books");
  addShelfUnit(ctx, -1.6, 0.2, 3.6, 0.95, 7356970, bookColors, 1.65, 3, true, "books");
  const statTable = addDisplayTable(ctx, 2.8, 0.2, 2.6, 1.5, 13410416, 5188634, 0.82);
  for (let i = 0; i < 3; i++) {
    addBox(statTable, 0.34, 0.055, 0.46, -0.78 + i * 0.56, 0.89, -0.28, bookColors[i], 0.65);
    addBox(statTable, 0.32, 0.05, 0.44, -0.78 + i * 0.56, 0.945, -0.26, bookColors[i + 3], 0.65);
    addCylinder(statTable, 0.075, 0.075, 0.16, -0.78 + i * 0.56, 0.94, 0.34, 3490384, 0.4);
    addCylinder(statTable, 0.012, 0.012, 0.22, -0.8 + i * 0.56, 1.03, 0.34, 15091768, 0.4).rotation.z = 0.15;
    addCylinder(statTable, 0.012, 0.012, 0.22, -0.75 + i * 0.56, 1.03, 0.36, 2783920, 0.4).rotation.z = -0.18;
  }
  addCylinder(statTable, 0.11, 0.12, 0.05, 0.92, 0.88, 0.05, 6043168, 0.5);
  addCylinder(statTable, 0.02, 0.02, 0.18, 0.92, 0.98, 0.05, 12886370, 0.3, 0.75);
  addSphere(statTable, 0.16, 0.92, 1.18, 0.05, 4951733, 0.45);
  const rug = new THREE9.Mesh(
    new THREE9.PlaneGeometry(3.4, 3),
    new THREE9.MeshStandardMaterial({ color: 11358777, roughness: 0.92 })
  );
  rug.rotation.x = -Math.PI / 2;
  rug.position.set(4.6, 0.025, -2.6);
  group.add(rug);
  addBench(ctx, 4.8, -3.5, 2.2, 0.85, 4548182, 5188634);
  addSmallPlant(group, 6, -3.9, 12415300, 0.92);
  addCounter(ctx, 4.4, 3, 2.6, 0.95, 5188634, 15787220, true);
  return { x: 1.27, z: 4.48 };
}

// src/stores/homeLifestyleStores.ts
import * as THREE10 from "three";
function buildHouseholdGoodsStore(ctx) {
  buildStoreShell(ctx);
  const kitchenPalette = [13950691, 14570304, 2981243, 15448132, 16777215];
  const cleanPalette = [4374502, 6868093, 15587138, 16777215, 3373229];
  addShelfUnit(ctx, 0, -5.9, 11.4, 0.95, 2450274, kitchenPalette, 2, 4, true, "kitchenware");
  addShelfUnit(ctx, -6.1, -0.5, 0.95, 6.4, 2450274, cleanPalette, 1.9, 4, true, "bottles");
  const k1 = addDisplayTable(ctx, -2, -1, 2.8, 1.8, 15462639, 2450274, 0.84);
  addCookingPot(k1, -0.78, 0.88, -0.25, 12766420);
  addCookingPot(k1, 0.05, 0.88, 0.25, 14570304);
  addCylinder(k1, 0.14, 0.17, 0.28, 0.82, 1.02, -0.1, 15265778, 0.25, 0.65);
  addBox(k1, 0.05, 0.18, 0.06, 0.99, 1.04, -0.1, 2238512, 0.4);
  addCylinder(k1, 0.22, 0.2, 0.06, -0.05, 0.91, -0.45, 2765114, 0.4, 0.7);
  addBox(k1, 0.34, 0.035, 0.05, -0.35, 0.92, -0.45, 2765114, 0.5);
  const k2 = addDisplayTable(ctx, 2.6, -1, 2.8, 1.8, 15462639, 2450274, 0.84);
  addBox(k2, 0.66, 0.34, 0.48, -0.68, 1.05, 0, 5413278, 0.6);
  for (let p = 0; p < 5; p++) {
    addCylinder(k2, 0.22, 0.21, 0.025, 0.48, 0.9 + p * 0.032, -0.28, 16777215, 0.25);
    addCylinder(k2, 0.2, 0.19, 0.025, 0.48, 0.9 + p * 0.032, 0.34, 15590094, 0.25);
  }
  addBox(k2, 0.46, 0.1, 0.36, 0.95, 0.93, 0.05, 4954518, 0.88);
  addBox(k2, 0.44, 0.1, 0.34, 0.95, 1.03, 0.05, 15920096, 0.88);
  addCounter(ctx, 4.2, 3.6, 3, 1, 1923416, 15923190, true);
  return { x: 4.2, z: 2.2 };
}
function buildFurnitureStore(ctx) {
  buildStoreShell(ctx);
  const { group } = ctx;
  const rug1 = new THREE10.Mesh(
    new THREE10.PlaneGeometry(5.8, 4.5),
    new THREE10.MeshStandardMaterial({ color: 13746861, roughness: 0.92 })
  );
  rug1.rotation.x = -Math.PI / 2;
  rug1.position.set(-5, 0.025, -3.4);
  group.add(rug1);
  addBox(group, 3.8, 0.46, 1.05, -5.2, 0.26, -4.8, 4547440, 0.82);
  addBox(group, 3.8, 0.88, 0.26, -5.2, 0.48, -5.22, 3493724, 0.82);
  addBox(group, 1.05, 0.46, 2.2, -6.6, 0.26, -3.3, 4547440, 0.82);
  addBox(group, 0.42, 0.36, 0.18, -6.3, 0.65, -4.95, 15251796, 0.88);
  addBox(group, 0.42, 0.36, 0.18, -4, 0.65, -4.95, 13922900, 0.88);
  addLocalCollider(ctx, -5.2, -4.8, 3.9, 1.15, "furn_sofa_back");
  addLocalCollider(ctx, -6.6, -3.3, 1.15, 2.3, "furn_sofa_side");
  const coffeeT = addDisplayTable(ctx, -4.4, -2.5, 1.8, 1, 12422489, 3291200, 0.46);
  addFlowerBouquet(coffeeT, 0.35, 0.5, 0, 15921387, 15254650);
  addBox(coffeeT, 0.38, 0.06, 0.28, -0.38, 0.53, 0.1, 3889264, 0.6);
  addBox(group, 2.6, 0.46, 3, 5.2, 0.23, -4.2, 8745050, 0.62);
  addBox(group, 2.45, 0.28, 2.8, 5.2, 0.56, -4.1, 16118507, 0.85);
  addBox(group, 2.48, 0.18, 1.85, 5.2, 0.66, -3.55, 6120015, 0.85);
  addBox(group, 0.85, 0.18, 0.52, 4.65, 0.78, -5, 16777215, 0.85);
  addBox(group, 0.85, 0.18, 0.52, 5.75, 0.78, -5, 16777215, 0.85);
  addBox(group, 2.68, 1.28, 0.18, 5.2, 0.64, -5.65, 6377279, 0.65);
  for (const nx of [3.55, 6.85]) {
    addBox(group, 0.55, 0.55, 0.48, nx, 0.275, -5.35, 7560521, 0.6);
    addCylinder(group, 0.04, 0.07, 0.26, nx, 0.68, -5.35, 12886370, 0.3, 0.7);
    addCylinder(group, 0.12, 0.18, 0.22, nx, 0.88, -5.35, 16248020, 0.6);
  }
  addLocalCollider(ctx, 5.2, -4.2, 3.8, 3.2, "furn_bed");
  const dTable = addDisplayTable(ctx, -4.8, 2.4, 2.8, 1.4, 11566666, 4534557, 0.78);
  addCoffeeTableSetting(dTable, 0, 0.82, 0);
  for (const cx of [-5.5, -4.1]) {
    for (const cz of [1.35, 3.45]) {
      addBox(group, 0.48, 0.46, 0.48, cx, 0.23, cz, 8543030, 0.65);
      const backZ = cz < 2.4 ? cz - 0.22 : cz + 0.22;
      addBox(group, 0.46, 0.48, 0.07, cx, 0.68, backZ, 7228203, 0.65);
    }
  }
  addShelfUnit(ctx, 0.2, -6, 3.8, 0.8, 5523516, [14733501, 7570798, 12546379, 15592164], 1.9, 3, true, "kitchenware");
  addCounter(ctx, 5.2, 3.2, 3, 1, 4277558, 15591130, true);
  addSmallPlant(group, 7.6, 3.6, 13351845, 1.15);
  return { x: 5.2, z: 1.8 };
}
function buildSportsEquipmentStore(ctx) {
  buildStoreShell(ctx);
  const { group } = ctx;
  addShelfUnit(ctx, -6.1, -0.6, 0.9, 6.4, 13194012, [1861027, 14564912, 2523205, 15448102, 2238512], 1.9, 4, true, "sports");
  for (const tx of [-3.6, -1.8]) {
    addBox(group, 0.96, 0.16, 2.15, tx, 0.08, -4.5, 2501684, 0.65);
    addBox(group, 0.72, 0.03, 1.85, tx, 0.175, -4.45, 1316893, 0.9, 0.05, false);
    addBox(group, 0.08, 1.25, 0.1, tx - 0.42, 0.68, -5.4, 3489352, 0.4, 0.6);
    addBox(group, 0.08, 1.25, 0.1, tx + 0.42, 0.68, -5.4, 3489352, 0.4, 0.6);
    addBox(group, 0.88, 0.34, 0.18, tx, 1.28, -5.3, 2238512, 0.35);
    addBox(group, 0.52, 0.2, 0.02, tx, 1.28, -5.2, 13194012, 0.25, 0.1, false);
  }
  addLocalCollider(ctx, -2.7, -4.5, 3.2, 2.2, "sports_treadmills");
  const bikeColors = [13578288, 2387875, 3511365];
  for (let i = 0; i < 3; i++) {
    addDetailedBicycle(group, 1.6 + i * 1.9, -4.6, bikeColors[i]);
  }
  addLocalCollider(ctx, 3.5, -4.6, 5.2, 1.8, "sports_bikes");
  const bin = addDisplayTable(ctx, -0.6, 0.4, 3, 1.4, 3160645, 13194012, 0.72);
  const ballCols = [16119285, 14575900, 15452212, 16119285, 14575900];
  for (let i = 0; i < 5; i++) {
    addSphere(bin, 0.2, -1 + i * 0.5, 0.95, i % 2 === 0 ? -0.22 : 0.22, ballCols[i], 0.52);
  }
  addCounter(ctx, 4.2, 3.2, 2.8, 1, 10370062, 15921906, true);
  return { x: 4.2, z: 1.8 };
}
function buildToyStore(ctx) {
  buildStoreShell(ctx);
  const { group } = ctx;
  const toyPalette = [16076886, 16105265, 8306465, 1472696, 9523931, 16091202];
  addShelfUnit(ctx, -3.6, -4.1, 6.2, 0.9, 1472696, toyPalette, 1.95, 4, true, "toys");
  addShelfUnit(ctx, 3.6, -4.1, 6.2, 0.9, 13714260, toyPalette, 1.95, 4, true, "toys");
  const blockTable = addDisplayTable(ctx, -4.2, 0.4, 3.2, 1.8, 16105265, 1472696, 0.72);
  addPlushBear(blockTable, -0.95, 0.76, -0.2, 11893322, 0.95);
  addPlushBear(blockTable, -0.35, 0.76, 0.25, 15250888, 0.82);
  addToyTruck(blockTable, 0.45, 0.76, 0.1, 16105265);
  addBox(blockTable, 0.28, 0.28, 0.28, 1.05, 0.9, -0.3, 16076886, 0.4);
  addBox(blockTable, 0.28, 0.28, 0.28, 1.05, 1.18, -0.3, 1472696, 0.4);
  const rocketX = 1.2;
  const rocketZ = -0.2;
  addCylinder(group, 0.56, 0.56, 0.22, rocketX, 0.11, rocketZ, 16105265, 0.4);
  addCylinder(group, 0.28, 0.36, 1.45, rocketX, 0.95, rocketZ, 16448250, 0.3);
  addCylinder(group, 0.02, 0.28, 0.55, rocketX, 1.95, rocketZ, 16076886, 0.32);
  addSphere(group, 0.12, rocketX, 1.22, rocketZ + 0.3, 5032432, 0.18);
  for (let i = 0; i < 3; i++) {
    const a = i / 3 * Math.PI * 2;
    const fin = addBox(group, 0.06, 0.48, 0.3, rocketX + Math.sin(a) * 0.38, 0.45, rocketZ + Math.cos(a) * 0.38, 16076886, 0.35);
    fin.rotation.y = a;
  }
  addLocalCollider(ctx, rocketX, rocketZ, 1.2, 1.2, "toy_rocket");
  addShelfUnit(ctx, -8, 0.6, 0.85, 5.2, 16091202, toyPalette, 1.75, 3, true, "toys");
  addCounter(ctx, 5.8, 1.6, 3, 1, 11544890, 16776424, true);
  return { x: 5.8, z: 0.2 };
}
function buildPetShop(ctx) {
  buildStoreShell(ctx);
  const { group } = ctx;
  for (let i = 0; i < 3; i++) {
    const ax = -4.6 + i * 4.6;
    addBox(group, 3.4, 0.85, 0.95, ax, 0.425, -5.9, 6373931, 0.58);
    const tank = new THREE10.Mesh(
      new THREE10.BoxGeometry(3.2, 1.05, 0.82),
      new THREE10.MeshPhysicalMaterial({
        color: 4044241,
        emissive: 1465973,
        emissiveIntensity: 0.35,
        transparent: true,
        opacity: 0.65,
        roughness: 0.08,
        clearcoat: 1
      })
    );
    tank.position.set(ax, 1.375, -5.9);
    group.add(tank);
    addSphere(group, 0.18, ax - 0.7, 1.02, -5.9, 15429702, 0.55);
    addSphere(group, 0.22, ax + 0.6, 1.06, -5.9, 4365392, 0.65);
    addSphere(group, 0.08, ax - 0.1, 1.45, -5.85, 16755243, 0.3);
    addSphere(group, 0.07, ax + 0.35, 1.32, -5.82, 16244808, 0.3);
  }
  addLocalCollider(ctx, 0, -5.9, 13.6, 1.05, "pet_aquariums");
  addShelfUnit(ctx, -7.8, -0.4, 1, 6.4, 9718805, [12873001, 4358729, 3436205, 14593602], 1.85, 3, true, "petfood");
  addShelfUnit(ctx, -2.4, -0.6, 3.6, 1, 9718805, [14053424, 12535109, 5413972, 15450702], 1.65, 3, true, "petfood");
  addCatTree(group, 7.2, -1.6);
  addLocalCollider(ctx, 7.2, -1.6, 1, 1, "pet_cat_tree");
  const acc = addDisplayTable(ctx, 3, -0.6, 3.4, 1.6, 14929832, 7356958, 0.72);
  addCylinder(acc, 0.42, 0.46, 0.2, -0.95, 0.84, 0, 5403525, 0.88);
  addCylinder(acc, 0.34, 0.34, 0.08, -0.95, 0.92, 0, 15591130, 0.9);
  addCylinder(acc, 0.36, 0.4, 0.18, 0.1, 0.83, 0.1, 12542027, 0.88);
  addBox(acc, 0.62, 0.44, 0.46, 1.05, 0.96, 0, 3441280, 0.48);
  addBox(acc, 0.42, 0.32, 0.04, 1.05, 0.94, 0.24, 2501942, 0.4, 0.6);
  addCounter(ctx, 5.4, 3.4, 3.2, 1, 9718805, 16116696, true);
  return { x: 5.4, z: 2 };
}
function buildFlowerShop(ctx) {
  buildStoreShell(ctx);
  const { group, pottedTreeTemplate } = ctx;
  const flowerCols = [14564958, 16105265, 9523931, 16085066, 15768504, 16448250];
  addFridgeCase(ctx, -3.4, -5.9, 5.4, 1.05, 4098640, flowerCols, true, "flowers");
  addFridgeCase(ctx, 3.4, -5.9, 5.4, 1.05, 4098640, flowerCols, true, "flowers");
  for (const fx of [-3.6, 2.2]) {
    const stand = addDisplayTable(ctx, fx, -0.6, 3.4, 1.7, 13412476, 4098640, 0.78);
    for (let i = 0; i < 6; i++) {
      const bx = -1.1 + i % 3 * 1.1;
      const bz = i < 3 ? -0.36 : 0.36;
      addFlowerBouquet(
        stand,
        bx,
        0.82,
        bz,
        flowerCols[i % flowerCols.length],
        flowerCols[(i + 2) % flowerCols.length]
      );
    }
  }
  for (let i = 0; i < 4; i++) {
    addSmallPlant(group, -7.4, -3.2 + i * 2.1, 12415818, 1.18);
  }
  addLocalCollider(ctx, -7.4, 0, 1.2, 7.6, "flower_potted_row");
  if (pottedTreeTemplate) {
    const t = pottedTreeTemplate.clone(true);
    t.position.set(7.2, 0, -2.6);
    t.scale.setScalar(0.9);
    group.add(t);
    addLocalCollider(ctx, 7.2, -2.6, 1, 1, "flower_tree");
  }
  const fCounter = addCounter(ctx, 5.4, 3.2, 3.2, 1, 2712375, 15589582, true);
  addFlowerBouquet(fCounter, -0.9, 1.06, 0, 14564958, 16448250);
  return { x: 5.4, z: 1.8 };
}
function buildCafeRestaurant(ctx) {
  buildStoreShell(ctx);
  const { group } = ctx;
  addBox(group, 11.4, 0.92, 1.05, 0, 0.46, -5.9, 10134702, 0.25, 0.78);
  addBox(group, 1.6, 0.12, 0.72, -3.2, 0.98, -5.9, 1975339, 0.45, 0.5);
  addBox(group, 1.15, 0.65, 0.62, 2.4, 1.25, -5.9, 3489352, 0.25, 0.78);
  addBox(group, 0.95, 0.18, 0.16, 2.4, 1.48, -5.56, 13161179, 0.2, 0.85);
  for (let c2 = 0; c2 < 3; c2++) {
    addCylinder(group, 0.055, 0.05, 0.08, 2.1 + c2 * 0.22, 1.62, -5.85, 16777215, 0.25);
  }
  addLocalCollider(ctx, 0, -5.9, 11.5, 1.1, "cafe_kitchen");
  const menuTex = createMenuBoardTexture(
    [
      "\u042D\u0441\u043F\u0440\u0435\u0441\u0441\u043E .......... 180 \u20BD",
      "\u041A\u0430\u043F\u0443\u0447\u0438\u043D\u043E .......... 240 \u20BD",
      "\u041B\u0430\u0442\u0442\u0435 ............. 260 \u20BD",
      "\u0421\u0432\u0435\u0436\u0438\u0439 \u0447\u0430\u0439 ........ 190 \u20BD",
      "\u041A\u0440\u0443\u0430\u0441\u0441\u0430\u043D .......... 170 \u20BD",
      "\u041A\u043B\u0430\u0431-\u0441\u044D\u043D\u0434\u0432\u0438\u0447 ...... 390 \u20BD",
      "\u0421\u0430\u043B\u0430\u0442 \u0426\u0435\u0437\u0430\u0440\u044C ...... 460 \u20BD",
      "\u042F\u0433\u043E\u0434\u043D\u044B\u0439 \u0442\u043E\u0440\u0442 ...... 320 \u20BD"
    ],
    "\u041C\u0415\u041D\u042E \u041A\u0410\u0424\u0415"
  );
  const menuBoard = new THREE10.Mesh(
    new THREE10.BoxGeometry(4.4, 1.72, 0.1),
    new THREE10.MeshStandardMaterial({ map: menuTex, roughness: 0.38 })
  );
  menuBoard.position.set(0, 2.48, -6.55);
  group.add(menuBoard);
  addCounter(ctx, -1.6, -2.6, 4.4, 1, 5842969, 15787220, true);
  addFridgeCase(ctx, 2.4, -2.6, 3.2, 1, 8405035, [15448174, 6860126, 14577244, 16443584], false, "cafe_pastry");
  const tables = [
    [-4.2, 1.2],
    [4.2, 1.2],
    [-4.2, 4.2],
    [4.2, 4.2]
  ];
  for (const [tx, tz] of tables) {
    addCylinder(group, 0.68, 0.68, 0.06, tx, 0.76, tz, 13409642, 0.4);
    addCylinder(group, 0.06, 0.08, 0.74, tx, 0.37, tz, 2501684, 0.35, 0.68);
    addCylinder(group, 0.34, 0.36, 0.05, tx, 0.025, tz, 2501684, 0.35, 0.68);
    addCoffeeTableSetting(group, tx, 0.79, tz);
    for (const dx of [-0.88, 0.88]) {
      addBox(group, 0.44, 0.44, 0.44, tx + dx, 0.22, tz, 8405035, 0.68);
      addBox(group, 0.08, 0.46, 0.44, tx + dx * 1.22, 0.62, tz, 5842969, 0.68);
    }
    addLocalCollider(ctx, tx, tz, 1.65, 1.25, "cafe_table");
  }
  return { x: -1.6, z: -4 };
}

// src/stores/autoHardwareStores.ts
import * as THREE11 from "three";
function cloneStyledVehicle(template, paintColor) {
  if (!template) {
    const g = new THREE11.Group();
    addBox(g, 1.7, 0.6, 4, 0, 0.55, 0, paintColor ?? 12068904, 0.25, 0.3);
    addBox(g, 1.4, 0.55, 1.8, 0, 1.1, -0.1, paintColor ?? 12068904, 0.25, 0.3);
    return g;
  }
  const clone = template.clone(true);
  clone.traverse((obj) => {
    const mesh = obj;
    if (mesh.isMesh) {
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      if (paintColor !== void 0) {
        const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
        const clonedMats = mats.map((m) => {
          if (m && m.name === "CarPaint") {
            const c2 = m.clone();
            c2.color.setHex(paintColor);
            return c2;
          }
          return m;
        });
        mesh.material = Array.isArray(mesh.material) ? clonedMats : clonedMats[0];
      }
    }
  });
  return clone;
}
function buildAutoShowroom(ctx) {
  buildStoreShell(ctx);
  const { group, vehicles } = ctx;
  const carpet = new THREE11.Mesh(
    new THREE11.PlaneGeometry(24.6, 8.2),
    new THREE11.MeshStandardMaterial({ color: 2765115, roughness: 0.42, metalness: 0.14 })
  );
  carpet.rotation.x = -Math.PI / 2;
  carpet.position.set(0, 0.02, -1.6);
  carpet.receiveShadow = true;
  group.add(carpet);
  const bannerTex = createSignTexture(
    "\u0410\u0412\u0422\u041E\u0421\u0410\u041B\u041E\u041D \u2022 \u041F\u0420\u0415\u041C\u0418\u0423\u041C \u0413\u0410\u041B\u0415\u0420\u0415\u042F",
    "#152233",
    "#f4f8fc",
    "\u041A\u041B\u0410\u0421\u0421\u0418\u041A\u0410 \u2022 \u0412\u041D\u0415\u0414\u041E\u0420\u041E\u0416\u041D\u0418\u041A\u0418 \u2022 \u041A\u0423\u041F\u0415"
  );
  const banner = new THREE11.Mesh(
    new THREE11.PlaneGeometry(11.5, 1.8),
    new THREE11.MeshStandardMaterial({
      map: bannerTex,
      roughness: 0.3,
      emissive: new THREE11.Color(1453383),
      emissiveIntensity: 0.25
    })
  );
  banner.position.set(0, 2.25, -6.68);
  group.add(banner);
  const glowMat = new THREE11.MeshStandardMaterial({
    color: 15398655,
    emissive: 10475775,
    emissiveIntensity: 0.65,
    roughness: 0.2
  });
  for (const lx of [-11.5, -6.2, 6.2, 11.5]) {
    addBox(group, 0.28, 3.2, 0.22, lx, 1.6, -6.65, 2107702, 0.35, 0.6);
    const strip = new THREE11.Mesh(new THREE11.BoxGeometry(0.1, 2.8, 0.06), glowMat);
    strip.position.set(lx, 1.6, -6.52);
    group.add(strip);
  }
  const placeShowroomCar = (lx, lz, rotY, template, paintHex, circular, ringColor, label) => {
    const platGroup = new THREE11.Group();
    platGroup.position.set(lx, 0, lz);
    if (circular) {
      addCylinder(platGroup, 2.65, 2.75, 0.16, 0, 0.08, 0, 1909806, 0.22, 0.45, 32);
      const ring = new THREE11.Mesh(
        new THREE11.TorusGeometry(2.62, 0.045, 10, 40),
        new THREE11.MeshStandardMaterial({
          color: ringColor,
          emissive: ringColor,
          emissiveIntensity: 0.55,
          roughness: 0.2
        })
      );
      ring.rotation.x = Math.PI / 2;
      ring.position.y = 0.165;
      platGroup.add(ring);
    } else {
      addBox(platGroup, 3.2, 0.16, 5.2, 0, 0.08, 0, 2107187, 0.22, 0.4);
      addBox(platGroup, 3.26, 0.04, 5.26, 0, 0.16, 0, ringColor, 0.25, 0.6, false);
    }
    const car = cloneStyledVehicle(template ?? null, paintHex);
    car.position.y = 0.16;
    car.rotation.y = rotY;
    platGroup.add(car);
    const stand = new THREE11.Group();
    stand.position.set(circular ? 2.1 : 1.85, 0, circular ? 1.85 : 2.1);
    addCylinder(stand, 0.18, 0.22, 0.05, 0, 0.025, 0, 2831424, 0.3, 0.7);
    addCylinder(stand, 0.03, 0.03, 1.05, 0, 0.55, 0, 9082275, 0.25, 0.8);
    const specTex = createSignTexture(label, "#172330", "#ffffff", "\u0412 \u041D\u0410\u041B\u0418\u0427\u0418\u0418");
    const placard = new THREE11.Mesh(
      new THREE11.BoxGeometry(0.66, 0.42, 0.04),
      new THREE11.MeshStandardMaterial({ map: specTex, roughness: 0.3 })
    );
    placard.position.set(0, 1.1, 0.04);
    placard.rotation.x = -0.35;
    stand.add(placard);
    platGroup.add(stand);
    group.add(platGroup);
    addLocalCollider(ctx, lx, lz, circular ? 4.4 : 3.2, circular ? 4.4 : 4.8, `showroom_car_${label}`);
  };
  placeShowroomCar(-8.8, -1.6, 0.45, vehicles?.sedan, 13116200, true, 4569320, "\u0417\u0412\u0415\u0417\u0414\u0410-21");
  placeShowroomCar(-2.9, -1.8, -0.25, vehicles?.suv, 1854338, false, 13935690, "\u0422\u0410\u0419\u0413\u0410 4X4");
  placeShowroomCar(3.1, -1.5, 0.38, vehicles?.coupe, 14585106, true, 4569320, "\u041A\u041E\u041C\u0415\u0422\u0410 GT");
  placeShowroomCar(9, -1.8, -0.32, vehicles?.sedan, 15394264, false, 13935690, "\u0417\u0412\u0415\u0417\u0414\u0410 \u041B\u042E\u041A\u0421");
  addCounter(ctx, 8.6, 4.1, 4.4, 0.92, 1911611, 15922423, true);
  addBox(group, 0.42, 0.3, 0.05, 7.2, 1.24, 4, 1778218, 0.25, 0.4);
  addBox(group, 0.36, 0.22, 0.02, 7.2, 1.24, 4.03, 5425131, 0.2, 0.1, false);
  for (const cx of [7.5, 9.5]) {
    addBox(group, 0.56, 0.46, 0.56, cx, 0.23, 5.2, 3557212, 0.65);
    addBox(group, 0.56, 0.42, 0.12, cx, 0.64, 5.42, 2832973, 0.65);
  }
  addBox(group, 3.2, 0.44, 0.92, -9.2, 0.22, 4.3, 3425108, 0.72);
  addBox(group, 3.2, 0.46, 0.22, -9.2, 0.64, 4.65, 2503232, 0.72);
  addBox(group, 1.6, 0.4, 0.85, -9.2, 0.2, 2.8, 14212322, 0.25, 0.2);
  addLocalCollider(ctx, -9.2, 4.3, 3.3, 1.1, "showroom_sofa");
  addLocalCollider(ctx, -9.2, 2.8, 1.7, 0.9, "showroom_coffee_table");
  addSmallPlant(group, -11.6, 4.8, 2239027, 1.2);
  addSmallPlant(group, 11.6, 4.8, 2239027, 1.2);
  addSmallPlant(group, -11.6, -5.6, 2239027, 1.15);
  addSmallPlant(group, 11.6, -5.6, 2239027, 1.15);
  return { x: 8.6, z: 3.1 };
}
function buildHardwareStore(ctx) {
  buildStoreShell(ctx);
  const { group } = ctx;
  const aisleMat = new THREE11.MeshStandardMaterial({ color: 15108638, roughness: 0.7 });
  for (const lz of [2.4, -3.9]) {
    const stripe = new THREE11.Mesh(new THREE11.PlaneGeometry(23.2, 0.14), aisleMat);
    stripe.rotation.x = -Math.PI / 2;
    stripe.position.set(0, 0.02, lz);
    group.add(stripe);
  }
  addShelfUnit(
    ctx,
    -7.4,
    -5.95,
    7.6,
    0.9,
    3357509,
    [14235704, 2652360, 15777318, 3052626, 15922423, 15231781, 8146365],
    2.1,
    4,
    true,
    "bottles"
  );
  addBox(group, 1.15, 1.45, 0.9, -2.5, 0.725, -5.9, 2831165, 0.4, 0.45);
  addBox(group, 0.85, 0.65, 0.72, -2.5, 1, -5.82, 15235870, 0.35, 0.2);
  addCylinder(group, 0.16, 0.16, 0.32, -2.5, 0.82, -5.65, 15922423, 0.3, 0.4);
  addLocalCollider(ctx, -2.5, -5.9, 1.2, 0.95, "hw_paint_mixer");
  addBox(group, 9.2, 2.35, 0.14, 4.9, 1.25, -6.58, 3884111, 0.65, 0.25);
  for (let i = 0; i < 14; i++) {
    const tx = 0.8 + i * 0.62;
    const isOrange = i % 3 === 0;
    addBox(group, 0.12, 0.55, 0.06, tx, 1.85, -6.46, isOrange ? 15099934 : 10135218, 0.3, 0.75);
    addBox(group, 0.28, 0.14, 0.06, tx, 1.32, -6.46, i % 2 === 0 ? 14235704 : 2976949, 0.4, 0.35);
  }
  for (let i = 0; i < 4; i++) {
    const cx = 1.6 + i * 2.2;
    addBox(group, 1.55, 0.92, 0.78, cx, 0.46, -5.95, 13052715, 0.35, 0.45);
    for (let d = 0; d < 3; d++) {
      addBox(group, 1.38, 0.18, 0.04, cx, 0.26 + d * 0.24, -5.54, 14213094, 0.25, 0.8);
    }
  }
  addLocalCollider(ctx, 4.9, -5.95, 9.2, 0.9, "hw_tool_chests");
  addBox(group, 1.2, 2.2, 7.6, 11.75, 1.1, -0.5, 2962752, 0.5, 0.5);
  for (let tier = 0; tier < 3; tier++) {
    const ty = 0.45 + tier * 0.68;
    addBox(group, 0.92, 0.26, 3.2, 11.65, ty, -2.2, 13212771, 0.78);
    for (let p = 0; p < 3; p++) {
      const pipe = addCylinder(
        group,
        0.075,
        0.075,
        3.2,
        11.4 + p * 0.22,
        ty,
        1.5,
        tier === 1 ? 12087101 : 9411496,
        0.35,
        0.6
      );
      pipe.rotation.x = Math.PI / 2;
    }
  }
  addLocalCollider(ctx, 11.75, -0.5, 1.35, 7.8, "hw_lumber_rack");
  addBox(group, 5.4, 0.22, 2.2, -6.6, 0.11, -0.8, 3884111, 0.5, 0.3);
  addBox(group, 1.15, 0.82, 0.95, -8.4, 0.62, -0.8, 2975912, 0.4, 0.45);
  addBox(group, 1.22, 0.06, 1.02, -8.4, 1.04, -0.8, 13357786, 0.25, 0.82);
  addCylinder(group, 0.16, 0.16, 0.03, -8.4, 1.12, -0.8, 14213094, 0.2, 0.9);
  addBox(group, 0.95, 0.72, 0.72, -6.6, 0.58, -0.8, 15246618, 0.38, 0.35);
  addBox(group, 1, 0.78, 0.06, -6.6, 0.58, -0.44, 2106668, 0.45, 0.6);
  addBox(group, 1, 0.78, 0.06, -6.6, 0.58, -1.16, 2106668, 0.45, 0.6);
  addBox(group, 0.72, 0.24, 0.92, -4.8, 0.34, -0.8, 13708332, 0.35, 0.3);
  addCylinder(group, 0.16, 0.18, 0.22, -4.8, 0.55, -0.8, 2106668, 0.4, 0.5);
  const handle = addBox(group, 0.56, 0.05, 0.82, -4.8, 0.88, -1.25, 2765114, 0.35, 0.7);
  handle.rotation.x = 0.55;
  addLocalCollider(ctx, -6.6, -0.8, 5.5, 2.3, "hw_power_equip");
  for (const wx of [-0.6, 2.2]) {
    addBox(group, 2.1, 0.09, 1.15, wx, 0.88, -0.8, 12093004, 0.58);
    addBox(group, 2, 0.82, 0.12, wx, 0.42, -1.28, 3094594, 0.45, 0.5);
    addBox(group, 0.12, 0.82, 1.05, wx - 0.92, 0.42, -0.8, 3094594, 0.45, 0.5);
    addBox(group, 0.12, 0.82, 1.05, wx + 0.92, 0.42, -0.8, 3094594, 0.45, 0.5);
    addBox(group, 0.24, 0.18, 0.32, wx - 0.75, 1.01, -0.35, 1927352, 0.35, 0.65);
    addBox(group, 0.22, 0.14, 0.08, wx + 0.3, 1, -0.7, 1870446, 0.35, 0.25);
    addBox(group, 0.08, 0.18, 0.07, wx + 0.26, 0.95, -0.7, 2238512, 0.45);
  }
  addLocalCollider(ctx, 0.8, -0.8, 5.1, 1.25, "hw_workbenches");
  addShelfUnit(
    ctx,
    6.8,
    -0.8,
    4.6,
    1.15,
    14248726,
    [3094850, 15247392, 2911925, 13054e3, 8095892],
    1.85,
    3,
    true,
    "electronics"
  );
  for (const pz of [-2.4, 0.4]) {
    addBox(group, 1.35, 0.14, 1.35, -11.55, 0.07, pz, 11042379, 0.82);
    for (let layer = 0; layer < 4; layer++) {
      addBox(group, 1.12, 0.18, 0.56, -11.55, 0.24 + layer * 0.2, pz - 0.3, 13089183, 0.88);
      addBox(group, 1.12, 0.18, 0.56, -11.55, 0.24 + layer * 0.2, pz + 0.3, 12101774, 0.88);
    }
  }
  addLocalCollider(ctx, -11.55, -1, 1.5, 4.4, "hw_pallets");
  addCounter(ctx, -8.4, 4.3, 4.6, 0.92, 14248726, 2962752, true);
  addCounter(ctx, 8, 4.3, 3.6, 0.85, 3489869, 14248726, true);
  return { x: -8.4, z: 3.3 };
}

// src/stores/index.ts
var STORE_BUILDERS = {
  supermarket: buildSupermarket,
  bakery: buildBakery,
  butcher: buildButcherShop,
  fish_market: buildFishMarket,
  fruit_vegetable: buildFruitVegetableShop,
  dairy_cheese: buildDairyCheeseShop,
  clothing_store: buildClothingStore,
  shoe_store: buildShoeStore,
  pharmacy: buildPharmacy,
  cosmetics_perfume: buildCosmeticsPerfumeStore,
  electronics_store: buildElectronicsStore,
  mobile_phone_store: buildMobilePhoneStore,
  bookstore_stationery: buildBookstoreStationery,
  household_goods: buildHouseholdGoodsStore,
  furniture_store: buildFurnitureStore,
  sports_equipment: buildSportsEquipmentStore,
  toy_store: buildToyStore,
  pet_shop: buildPetShop,
  flower_shop: buildFlowerShop,
  cafe_restaurant: buildCafeRestaurant,
  auto_showroom: buildAutoShowroom,
  hardware_store: buildHardwareStore
};
function buildAllStores(parent, collision, textures, shoppingCartTemplate, pottedTreeTemplate, vehicles) {
  const storesRoot = new THREE12.Group();
  storesRoot.name = "AllStores";
  parent.add(storesRoot);
  const instances = [];
  for (const def of STORE_DEFINITIONS) {
    const group = new THREE12.Group();
    const ctx = {
      def,
      group,
      collision,
      textures,
      shoppingCartTemplate,
      pottedTreeTemplate,
      vehicles
    };
    const builder = STORE_BUILDERS[def.id];
    const localCounter = builder ? builder(ctx) : { x: 0, z: 0 };
    storesRoot.add(group);
    const entryPoint = localToWorld(def, 0, def.depth / 2 - 1.6);
    const counterSpot = localToWorld(def, localCounter.x, localCounter.z);
    instances.push({
      def,
      group,
      entryPoint,
      counterSpot
    });
  }
  return instances;
}

// src/systems/hospitalBuilder.ts
import * as THREE13 from "three";
function createEyeChartTexture() {
  const c2 = document.createElement("canvas");
  c2.width = 256;
  c2.height = 512;
  const ctx = c2.getContext("2d");
  ctx.fillStyle = "#fbfdff";
  ctx.fillRect(0, 0, 256, 512);
  ctx.strokeStyle = "#33485c";
  ctx.lineWidth = 8;
  ctx.strokeRect(6, 6, 244, 500);
  const rows = [
    { text: "\u0428  \u0411", size: 62, y: 84 },
    { text: "\u041C \u041D \u041A", size: 46, y: 156 },
    { text: "\u042B \u041C \u0411 \u0428", size: 36, y: 218 },
    { text: "\u0411 \u042B \u041D \u041A \u041C", size: 28, y: 272 },
    { text: "\u0418 \u041D \u0428 \u041C \u041A", size: 22, y: 320 },
    { text: "\u041D \u0428 \u042B \u0418 \u041A \u0411", size: 18, y: 362 },
    { text: "\u0428 \u0418 \u041D \u0411 \u041A \u042B", size: 15, y: 400 },
    { text: "\u041A \u041D \u0428 \u041C \u042B \u0411 \u0418", size: 12, y: 434 }
  ];
  ctx.fillStyle = "#141a22";
  ctx.textAlign = "center";
  for (const r of rows) {
    ctx.font = `700 ${r.size}px "DejaVu Sans", sans-serif`;
    ctx.fillText(r.text, 128, r.y);
  }
  ctx.fillStyle = "#d93838";
  ctx.fillRect(28, 376, 200, 3);
  const tex = new THREE13.CanvasTexture(c2);
  tex.colorSpace = THREE13.SRGBColorSpace;
  return tex;
}
function createVitalMonitorTexture() {
  const c2 = document.createElement("canvas");
  c2.width = 256;
  c2.height = 192;
  const ctx = c2.getContext("2d");
  ctx.fillStyle = "#0c1620";
  ctx.fillRect(0, 0, 256, 192);
  ctx.strokeStyle = "rgba(70,140,180,0.18)";
  ctx.lineWidth = 1;
  for (let x = 0; x < 256; x += 24) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 192);
    ctx.stroke();
  }
  for (let y = 0; y < 192; y += 24) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(256, y);
    ctx.stroke();
  }
  ctx.strokeStyle = "#38e878";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(10, 56);
  for (let x = 10; x < 175; x += 40) {
    ctx.lineTo(x + 12, 56);
    ctx.lineTo(x + 17, 46);
    ctx.lineTo(x + 21, 66);
    ctx.lineTo(x + 26, 20);
    ctx.lineTo(x + 31, 70);
    ctx.lineTo(x + 36, 56);
  }
  ctx.stroke();
  ctx.strokeStyle = "#40d0f5";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  for (let x = 10; x < 175; x += 4) {
    const y = 116 + Math.sin(x * 0.14) * 12;
    if (x === 10) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
  ctx.font = '700 28px "DejaVu Sans", sans-serif';
  ctx.fillStyle = "#38e878";
  ctx.fillText("72", 192, 62);
  ctx.fillStyle = "#40d0f5";
  ctx.fillText("99%", 186, 122);
  ctx.fillStyle = "#f5c242";
  ctx.font = '700 20px "DejaVu Sans", sans-serif';
  ctx.fillText("120/80", 176, 168);
  const tex = new THREE13.CanvasTexture(c2);
  tex.colorSpace = THREE13.SRGBColorSpace;
  return tex;
}
function createXrayTexture() {
  const c2 = document.createElement("canvas");
  c2.width = 256;
  c2.height = 160;
  const ctx = c2.getContext("2d");
  ctx.fillStyle = "#152536";
  ctx.fillRect(0, 0, 256, 160);
  ctx.fillStyle = "#9ec8e6";
  for (let i = 0; i < 10; i++) {
    ctx.fillRect(30 + i * 20, 44, 14, 28);
    ctx.fillRect(30 + i * 20, 86, 14, 28);
  }
  ctx.strokeStyle = "#d4edff";
  ctx.lineWidth = 4;
  ctx.strokeRect(8, 8, 240, 144);
  const tex = new THREE13.CanvasTexture(c2);
  tex.colorSpace = THREE13.SRGBColorSpace;
  return tex;
}
function addDeptSign(parent, x, y, z, title, sub, bg, width = 6.4, rotY = 0) {
  const tex = createSignTexture(title, bg, "#ffffff", sub);
  const signMat = new THREE13.MeshStandardMaterial({ map: tex, roughness: 0.3 });
  const sideMat = new THREE13.MeshStandardMaterial({ color: 2766146, roughness: 0.4 });
  const mesh = new THREE13.Mesh(new THREE13.BoxGeometry(width, 0.78, 0.14), [
    sideMat,
    sideMat,
    sideMat,
    sideMat,
    signMat,
    signMat
  ]);
  mesh.position.set(x, y, z);
  mesh.rotation.y = rotY;
  mesh.castShadow = true;
  parent.add(mesh);
}
function buildHospital(collision, textures, vehicles, pottedTreeTemplate) {
  const group = new THREE13.Group();
  group.name = "CityHospitalRoofless";
  const staff = [];
  const eyeChartTex = createEyeChartTexture();
  const vitalTex = createVitalMonitorTexture();
  const xrayTex = createXrayTexture();
  const floorPbr = clonePBRSet(textures, "ceramic", 22, 18);
  const floorMat = new THREE13.MeshStandardMaterial({
    map: floorPbr.map,
    normalMap: floorPbr.normalMap,
    normalScale: new THREE13.Vector2(0.32, 0.32),
    roughnessMap: floorPbr.roughnessMap,
    color: 15791608,
    roughness: 0.32,
    metalness: 0.05
  });
  const baseFloor = new THREE13.Mesh(new THREE13.PlaneGeometry(76.4, 64.4), floorMat);
  baseFloor.rotation.x = -Math.PI / 2;
  baseFloor.position.set(106, 5e-3, 0);
  baseFloor.receiveShadow = true;
  group.add(baseFloor);
  const hallStripe = new THREE13.Mesh(
    new THREE13.PlaneGeometry(74, 2.2),
    new THREE13.MeshStandardMaterial({ color: 14019058, roughness: 0.35 })
  );
  hallStripe.rotation.x = -Math.PI / 2;
  hallStripe.position.set(106, 0.012, 0);
  hallStripe.receiveShadow = true;
  group.add(hallStripe);
  const wallH = 3.85;
  const wallT = 0.52;
  const wallPbr = clonePBRSet(textures, "plaster", 10, 1.4);
  const extWallMat = new THREE13.MeshStandardMaterial({
    map: wallPbr.map,
    normalMap: wallPbr.normalMap,
    normalScale: new THREE13.Vector2(0.3, 0.3),
    roughnessMap: wallPbr.roughnessMap,
    color: 15922938,
    roughness: 0.78
  });
  const capMat = new THREE13.MeshStandardMaterial({ color: 1865884, roughness: 0.38, metalness: 0.2 });
  const addWall2 = (cx, cz, w, d, h = wallH, tag = "hosp_wall") => {
    const m = new THREE13.Mesh(new THREE13.BoxGeometry(w, h, d), extWallMat);
    m.position.set(cx, h / 2, cz);
    m.castShadow = true;
    m.receiveShadow = true;
    group.add(m);
    const cap = new THREE13.Mesh(new THREE13.BoxGeometry(w + 0.08, 0.18, d + 0.08), capMat);
    cap.position.set(cx, h + 0.09, cz);
    group.add(cap);
    collision.addBox(cx, cz, w, d, tag);
  };
  addWall2(106, -32.2, 76.6, wallT, wallH, "hosp_ext_n");
  addWall2(106, 32.2, 76.6, wallT, wallH, "hosp_ext_s");
  addWall2(68, -18.6, wallT, 27.2, wallH, "hosp_ext_wl");
  addWall2(68, 18.6, wallT, 27.2, wallH, "hosp_ext_wr");
  addWall2(144, -18.1, wallT, 28.2, wallH, "hosp_ext_el");
  addWall2(144, 18.1, wallT, 28.2, wallH, "hosp_ext_er");
  const portalG = new THREE13.Group();
  portalG.position.set(68, 0, 0);
  portalG.rotation.y = -Math.PI / 2;
  addBox(portalG, 0.5, 4.3, 0.8, -5, 2.15, 0, 1919851, 0.35, 0.5);
  addBox(portalG, 0.5, 4.3, 0.8, 5, 2.15, 0, 1919851, 0.35, 0.5);
  addBox(portalG, 10.6, 0.65, 0.88, 0, 4.1, 0, 1865884, 0.35, 0.3);
  addDeptSign(portalG, 0, 4.88, 0, "\u0413\u041E\u0420\u041E\u0414\u0421\u041A\u0410\u042F \u0411\u041E\u041B\u042C\u041D\u0418\u0426\u0410", "\u041F\u0420\u0418\u0401\u041C\u041D\u041E\u0415 \u041E\u0422\u0414\u0415\u041B\u0415\u041D\u0418\u0415 \u2022 8 \u041E\u0422\u0414\u0415\u041B\u0415\u041D\u0418\u0419", "#146285", 8.2);
  for (const sx of [-4.1, 4.1]) {
    addBox(portalG, 0.85, 0.26, 0.14, sx, 4.88, 0.12, 14231083, 0.3);
    addBox(portalG, 0.26, 0.85, 0.14, sx, 4.88, 0.12, 14231083, 0.3);
  }
  group.add(portalG);
  addDeptSign(group, 144, 4.5, 0, "\u0412\u042B\u0425\u041E\u0414 \u041A \u0410\u0412\u0422\u041E\u0417\u0410\u0412\u041E\u0414\u0423", "\u041F\u0420\u041E\u0418\u0417\u0412\u041E\u0414\u0421\u0422\u0412\u0415\u041D\u041D\u042B\u0419 \u041A\u041E\u041C\u041F\u041B\u0415\u041A\u0421 \u2192", "#1f5a75", 6.4, Math.PI / 2);
  if (vehicles.ambulance) {
    const amb = vehicles.ambulance.clone(true);
    amb.position.set(62.2, 0, 12);
    amb.rotation.y = Math.PI;
    group.add(amb);
    collision.addBox(62.2, 12, 2.5, 5.2, "hosp_ambulance");
  }
  const intWallH = 2.85;
  const intWallT = 0.26;
  const divXs = [87, 106, 125];
  for (const dx of divXs) {
    addWall2(dx, -21, intWallT, 22, intWallH, "hosp_div_n");
    addWall2(dx, 21, intWallT, 22, intWallH, "hosp_div_s");
  }
  const deptCenters = [77.5, 96.5, 115.5, 134.5];
  for (const cx of deptCenters) {
    addWall2(cx - 6, -10, 7, intWallT, intWallH, "hosp_cor_nl");
    addWall2(cx + 6, -10, 7, intWallT, intWallH, "hosp_cor_nr");
    addWall2(cx - 6, 10, 7, intWallT, intWallH, "hosp_cor_sl");
    addWall2(cx + 6, 10, 7, intWallT, intWallH, "hosp_cor_sr");
  }
  addBox(group, 1, 1.02, 7.6, 78.5, 0.51, 0, 16054266, 0.35);
  addBox(group, 1.12, 0.08, 7.75, 78.5, 1.05, 0, 1865884, 0.32);
  addBox(group, 2.2, 1.02, 0.9, 79.8, 0.51, -3.35, 16054266, 0.35);
  addBox(group, 2.2, 1.02, 0.9, 79.8, 0.51, 3.35, 16054266, 0.35);
  collision.addBox(79.1, 0, 2.6, 7.8, "hosp_reception");
  for (const rz of [-2.2, 0, 2.2]) {
    addBox(group, 0.06, 0.32, 0.48, 78.5, 1.26, rz, 2041648, 0.3, 0.4);
    addBox(group, 0.02, 0.25, 0.42, 78.46, 1.26, rz, 5425131, 0.2, 0.1, false);
  }
  addDeptSign(group, 79.5, 3.25, 0, "\u0420\u0415\u0413\u0418\u0421\u0422\u0420\u0410\u0422\u0423\u0420\u0410", "\u041F\u0420\u0418\u0401\u041C \u0418 \u0417\u0410\u041F\u0418\u0421\u042C \u041F\u0410\u0426\u0418\u0415\u041D\u0422\u041E\u0412", "#146285", 5.2, -Math.PI / 2);
  staff.push({ x: 79.8, z: -1.4, yaw: -Math.PI / 2, role: "reception", id: "hosp_rec_1" });
  staff.push({ x: 79.8, z: 1.4, yaw: -Math.PI / 2, role: "reception", id: "hosp_rec_2" });
  const addWaitingRow = (wx, wz, seats, rotY = 0) => {
    const wg = new THREE13.Group();
    wg.position.set(wx, 0, wz);
    wg.rotation.y = rotY;
    const span = seats * 0.68;
    addBox(wg, span, 0.08, 0.14, 0, 0.34, 0, 2897474, 0.4, 0.6);
    for (let i = 0; i < seats; i++) {
      const sx = -span / 2 + 0.34 + i * 0.68;
      addBox(wg, 0.56, 0.08, 0.52, sx, 0.44, 0.04, 2852264, 0.55);
      addBox(wg, 0.56, 0.46, 0.08, sx, 0.68, -0.22, 2388625, 0.55);
    }
    group.add(wg);
    collision.addBox(wx, wz, rotY === 0 ? span : 0.75, rotY === 0 ? 0.75 : span, "hosp_wait_chairs");
  };
  addWaitingRow(73.5, -6.4, 5, 0);
  addWaitingRow(73.5, 6.4, 5, Math.PI);
  addWaitingRow(93, -5.6, 5, 0);
  addWaitingRow(93, 5.6, 5, Math.PI);
  addWaitingRow(132, -5.6, 5, 0);
  addWaitingRow(132, 5.6, 5, Math.PI);
  addBox(group, 4.4, 1, 2.2, 114, 0.5, 0, 15922938, 0.35);
  addBox(group, 4.5, 0.08, 2.3, 114, 1.02, 0, 2395814, 0.32);
  addBox(group, 0.48, 0.32, 0.06, 113.2, 1.24, -0.4, 1975598, 0.3, 0.4);
  addBox(group, 0.48, 0.32, 0.06, 114.8, 1.24, 0.4, 1975598, 0.3, 0.4);
  collision.addBox(114, 0, 4.6, 2.4, "hosp_nurses_station");
  addDeptSign(group, 114, 3, 0, "\u041F\u041E\u0421\u0422 \u041C\u0415\u0414\u0421\u0415\u0421\u0422\u0420\u042B", "\u0414\u0415\u0416\u0423\u0420\u041D\u042B\u0419 \u041F\u0415\u0420\u0421\u041E\u041D\u0410\u041B", "#1a758f", 4.4);
  staff.push({ x: 114, z: -1.8, yaw: Math.PI, role: "nurse", id: "hosp_hall_nurse_1" });
  staff.push({ x: 114, z: 1.8, yaw: 0, role: "nurse", id: "hosp_hall_nurse_2" });
  for (const [tx, tz] of [
    [71, -8.2],
    [71, 8.2],
    [104, 0],
    [124, 0],
    [141, -7.5],
    [141, 7.5]
  ]) {
    if (pottedTreeTemplate) {
      const t = pottedTreeTemplate.clone(true);
      t.position.set(tx, 0, tz);
      t.scale.setScalar(0.88);
      group.add(t);
    } else {
      addSmallPlant(group, tx, tz, 15265781, 1.25);
    }
    collision.addBox(tx, tz, 1, 1, "hosp_plant");
  }
  const decorateDepartmentFloor = (cx, cz, colorHex, title, sub, signBg, isNorth) => {
    const rFloor = new THREE13.Mesh(
      new THREE13.PlaneGeometry(18.6, 21.6),
      new THREE13.MeshStandardMaterial({ color: colorHex, roughness: 0.38, metalness: 0.04 })
    );
    rFloor.rotation.x = -Math.PI / 2;
    rFloor.position.set(cx, 0.014, cz);
    rFloor.receiveShadow = true;
    group.add(rFloor);
    addDeptSign(
      group,
      cx,
      3.35,
      isNorth ? -10 : 10,
      title,
      sub,
      signBg,
      6.8,
      isNorth ? 0 : Math.PI
    );
  };
  decorateDepartmentFloor(77.5, -21, 15135735, "\u0421\u0422\u041E\u041C\u0410\u0422\u041E\u041B\u041E\u0413\u0418\u042F", "\u041B\u0415\u0427\u0415\u041D\u0418\u0415 \u0418 \u041F\u0420\u041E\u0422\u0415\u0417\u0418\u0420\u041E\u0412\u0410\u041D\u0418\u0415", "#1b7a99", true);
  for (let i = 0; i < 3; i++) {
    const bx = 71.8 + i * 5.6;
    const bz = -22.5;
    const bay = new THREE13.Group();
    bay.position.set(bx, 0, bz);
    if (i > 0) {
      addBox(bay, 0.12, 1.55, 5.2, -2.8, 0.78, 0, 13952493, 0.5);
    }
    addCylinder(bay, 0.42, 0.48, 0.14, 0, 0.07, 0, 14542058, 0.35, 0.3);
    addBox(bay, 0.68, 0.18, 1.45, 0, 0.56, 0.15, 2528429, 0.55);
    const back = addBox(bay, 0.66, 0.75, 0.16, 0, 0.96, -0.68, 2528429, 0.55);
    back.rotation.x = -0.52;
    addBox(bay, 0.34, 0.2, 0.14, 0, 1.32, -0.92, 1998228, 0.55);
    addBox(bay, 0.1, 0.08, 0.72, -0.38, 0.72, -0.05, 2130070, 0.5);
    addBox(bay, 0.1, 0.08, 0.72, 0.38, 0.72, -0.05, 2130070, 0.5);
    addBox(bay, 0.45, 0.95, 0.48, -0.82, 0.48, -0.2, 15922938, 0.3);
    addCylinder(bay, 0.16, 0.1, 0.14, -0.82, 0.98, -0.1, 16777215, 0.2);
    addCylinder(bay, 0.04, 0.04, 1.95, -0.82, 1.4, -0.35, 12109264, 0.25, 0.75);
    addBox(bay, 0.9, 0.06, 0.06, -0.38, 2.28, -0.2, 13161180, 0.25, 0.75);
    addCylinder(bay, 0.24, 0.16, 0.12, 0.02, 2.18, -0.05, 16120058, 0.2);
    addCylinder(bay, 0.18, 0.18, 0.03, 0.02, 2.11, -0.05, 16776416, 0.1);
    addBox(bay, 0.52, 0.05, 0.36, 0.68, 0.92, -0.25, 14213352, 0.25, 0.75);
    addBox(bay, 0.5, 0.78, 0.44, 1.15, 0.39, -0.75, 15791352, 0.35);
    addBox(bay, 0.48, 0.32, 0.05, -0.78, 1.56, 0.25, 1844268, 0.3, 0.4);
    const screen = new THREE13.Mesh(
      new THREE13.PlaneGeometry(0.42, 0.26),
      new THREE13.MeshStandardMaterial({ map: xrayTex, emissive: 3894932, emissiveIntensity: 0.4 })
    );
    screen.position.set(-0.78, 1.56, 0.28);
    bay.add(screen);
    addCylinder(bay, 0.2, 0.2, 0.08, 0.75, 0.5, -0.85, 2528429, 0.5);
    addCylinder(bay, 0.04, 0.22, 0.46, 0.75, 0.23, -0.85, 3686989, 0.35, 0.6);
    group.add(bay);
    collision.addBox(bx, bz, 2.4, 2.4, `dental_bay_${i}`);
  }
  addBox(group, 15.8, 0.92, 0.85, 77.5, 0.46, -31.1, 16120058, 0.32);
  addBox(group, 15.9, 0.06, 0.92, 77.5, 0.94, -31.1, 2528429, 0.3);
  collision.addBox(77.5, -31.1, 16, 1, "dental_cabinets");
  staff.push({ x: 72.8, z: -20.2, yaw: Math.PI, role: "doctor", id: "dentist_1" });
  staff.push({ x: 78.4, z: -20.2, yaw: Math.PI, role: "doctor", id: "dentist_2" });
  staff.push({ x: 83.2, z: -15.5, yaw: 0, role: "nurse", id: "dental_nurse" });
  decorateDepartmentFloor(96.5, -21, 15265784, "\u041E\u0424\u0422\u0410\u041B\u042C\u041C\u041E\u041B\u041E\u0413\u0418\u042F", "\u0414\u0418\u0410\u0413\u041D\u041E\u0421\u0422\u0418\u041A\u0410 \u0418 \u041A\u041E\u0420\u0420\u0415\u041A\u0426\u0418\u042F \u0417\u0420\u0415\u041D\u0418\u042F", "#265c99", true);
  for (let i = 0; i < 2; i++) {
    const ex = 91.5 + i * 9.2;
    const chartFrame = addBox(group, 1.15, 1.85, 0.1, ex, 1.85, -31.7, 2766146, 0.35);
    chartFrame.castShadow = false;
    const chartMesh = new THREE13.Mesh(
      new THREE13.PlaneGeometry(1, 1.72),
      new THREE13.MeshStandardMaterial({ map: eyeChartTex, emissive: 16777215, emissiveIntensity: 0.25 })
    );
    chartMesh.position.set(ex, 1.85, -31.63);
    group.add(chartMesh);
    addBox(group, 0.72, 0.5, 0.72, ex, 0.25, -22.2, 2645913, 0.55);
    addBox(group, 0.72, 0.78, 0.16, ex, 0.85, -21.82, 2183557, 0.55);
    addCylinder(group, 0.24, 0.28, 1.15, ex - 0.88, 0.58, -22.8, 15265525, 0.32);
    addBox(group, 0.95, 0.08, 0.56, ex - 0.25, 1.02, -23, 15922938, 0.3);
    addCylinder(group, 0.08, 0.1, 0.42, ex - 0.1, 1.26, -23, 2436406, 0.3, 0.6);
    addCylinder(group, 0.06, 0.06, 0.26, ex + 0.1, 1.32, -22.92, 4892888, 0.2, 0.4);
    collision.addBox(ex - 0.2, -22.5, 2.2, 2, `ophth_station_${i}`);
    addBox(group, 1.6, 0.78, 0.85, ex + 1.8, 0.39, -27.2, 16054266, 0.35);
    addBox(group, 0.46, 0.48, 0.42, ex + 1.7, 1.02, -27.2, 14476524, 0.3);
    addBox(group, 0.36, 0.26, 0.05, ex + 2.25, 0.96, -27.2, 1910064, 0.3);
    collision.addBox(ex + 1.8, -27.2, 1.7, 1, `ophth_desk_${i}`);
  }
  addBox(group, 0.7, 1.65, 5.2, 105.1, 0.82, -16.5, 15922938, 0.3);
  collision.addBox(105.1, -16.5, 0.85, 5.4, "ophth_cabinet");
  staff.push({ x: 92.8, z: -24.5, yaw: 0, role: "doctor", id: "ophth_doc_1" });
  staff.push({ x: 101.8, z: -24.5, yaw: 0, role: "doctor", id: "ophth_doc_2" });
  staff.push({ x: 96.5, z: -14.5, yaw: 0, role: "nurse", id: "ophth_nurse" });
  decorateDepartmentFloor(115.5, -21, 15267056, "\u041B\u0410\u0411\u041E\u0420\u0410\u0422\u041E\u0420\u0418\u042F", "\u041A\u041B\u0418\u041D\u0418\u0427\u0415\u0421\u041A\u0418\u0415 \u0410\u041D\u0410\u041B\u0418\u0417\u042B \u0418 \u0422\u0415\u0421\u0422\u042B", "#1b7a5e", true);
  for (const lz of [-18.5, -24.5]) {
    addBox(group, 11.4, 0.88, 1.55, 115.5, 0.44, lz, 15922680, 0.35);
    addBox(group, 11.5, 0.07, 1.64, 115.5, 0.91, lz, 2897474, 0.28, 0.2);
    collision.addBox(115.5, lz, 11.6, 1.7, `lab_bench_${lz}`);
    for (let m = 0; m < 4; m++) {
      const mx = 111 + m * 3;
      addBox(group, 0.24, 0.06, 0.3, mx, 0.98, lz - 0.2, 14673645, 0.3, 0.5);
      addBox(group, 0.08, 0.36, 0.1, mx, 1.18, lz - 0.3, 2502200, 0.3, 0.6);
      const tube = addCylinder(group, 0.035, 0.035, 0.28, mx, 1.32, lz - 0.16, 1909804, 0.25, 0.7);
      tube.rotation.x = 0.45;
      addBox(group, 0.46, 0.12, 0.16, mx + 0.85, 1.01, lz + 0.25, 13950180, 0.4);
      const tubeColors = [14235704, 2655700, 15448102, 3516516, 10178516];
      for (let t = 0; t < 5; t++) {
        addCylinder(group, 0.022, 0.022, 0.22, mx + 0.67 + t * 0.09, 1.12, lz + 0.25, tubeColors[t], 0.2);
      }
      if (m % 2 === 0) {
        addCylinder(group, 0.24, 0.26, 0.24, mx + 1.6, 1.07, lz - 0.15, 15660023, 0.25, 0.2);
        addCylinder(group, 0.22, 0.22, 0.05, mx + 1.6, 1.2, lz - 0.15, 2787496, 0.3);
      }
    }
  }
  addBox(group, 3.6, 2.2, 1.15, 110.5, 1.1, -30.9, 14476524, 0.35);
  addBox(group, 3.2, 1, 0.08, 110.5, 1.45, -30.3, 10409712, 0.1, 0.1);
  addBox(group, 4.2, 1.35, 1.1, 116, 0.68, -30.9, 15922938, 0.3);
  addBox(group, 0.8, 0.5, 0.06, 116, 1.55, -30.4, 1778734, 0.25);
  addBox(group, 1.6, 2.15, 1.05, 121.5, 1.08, -30.9, 15660536, 0.28);
  collision.addBox(115.5, -30.9, 15, 1.3, "lab_back_equip");
  staff.push({ x: 112, z: -21.5, yaw: Math.PI, role: "lab", id: "lab_tech_1" });
  staff.push({ x: 118.5, z: -21.5, yaw: 0, role: "lab", id: "lab_tech_2" });
  staff.push({ x: 115.5, z: -27.5, yaw: Math.PI, role: "lab", id: "lab_tech_3" });
  decorateDepartmentFloor(134.5, -21, 15398382, "\u0410\u041F\u0422\u0415\u041A\u0410", "\u041B\u0415\u041A\u0410\u0420\u0421\u0422\u0412\u0410 \u0418 \u041C\u0415\u0414\u041F\u0420\u0415\u041F\u0410\u0420\u0410\u0422\u042B", "#15754c", true);
  addBox(group, 10.6, 1.02, 1, 134.5, 0.51, -16.8, 16120054, 0.35);
  addBox(group, 10.7, 0.08, 1.1, 134.5, 1.04, -16.8, 1675100, 0.32);
  for (const px of [131.5, 137.5]) {
    addBox(group, 0.45, 0.32, 0.06, px, 1.26, -16.8, 1975598, 0.3, 0.4);
    addBox(group, 0.38, 0.24, 0.02, px, 1.26, -16.76, 5431451, 0.2, 0.1, false);
  }
  collision.addBox(134.5, -16.8, 10.8, 1.2, "hosp_pharm_counter");
  const medColors = [2529635, 2915012, 15227471, 15907896, 16251387, 8019140];
  for (const pz of [-22.2, -26.5, -30.8]) {
    const shelfW = 14;
    addBox(group, shelfW, 2.05, 0.72, 134.5, 1.025, pz, 15660016, 0.4);
    for (let t = 0; t < 3; t++) {
      const sy = 0.45 + t * 0.58;
      for (let i = 0; i < 16; i++) {
        const mx = 128.1 + i * 0.85;
        addBox(group, 0.52, 0.28, 0.42, mx, sy, pz + 0.22, medColors[(t * 5 + i) % medColors.length], 0.45);
      }
    }
    collision.addBox(134.5, pz, shelfW + 0.2, 0.9, `hosp_pharm_shelf_${pz}`);
  }
  addBox(group, 1.2, 0.36, 0.1, 134.5, 2.9, -31.8, 1613407, 0.3);
  addBox(group, 0.36, 1.2, 0.1, 134.5, 2.9, -31.8, 1613407, 0.3);
  staff.push({ x: 132.2, z: -18.5, yaw: 0, role: "pharmacist", id: "hosp_pharm_1" });
  staff.push({ x: 137, z: -18.5, yaw: 0, role: "pharmacist", id: "hosp_pharm_2" });
  decorateDepartmentFloor(77.5, 21, 15920888, "\u041B\u041E\u0420-\u041E\u0422\u0414\u0415\u041B\u0415\u041D\u0418\u0415", "\u0423\u0425\u041E \u2022 \u0413\u041E\u0420\u041B\u041E \u2022 \u041D\u041E\u0421", "#5e448a", false);
  for (let i = 0; i < 2; i++) {
    const ex = 73.2 + i * 8.4;
    const ez = 22.8;
    addCylinder(group, 0.4, 0.46, 0.14, ex, 0.07, ez, 14213094, 0.35, 0.4);
    addBox(group, 0.68, 0.2, 0.72, ex, 0.54, ez, 6770343, 0.55);
    addBox(group, 0.66, 0.85, 0.18, ex, 1, ez + 0.32, 5652369, 0.55);
    addBox(group, 0.28, 0.24, 0.16, ex, 1.54, ez + 0.34, 4797565, 0.55);
    addBox(group, 1.25, 0.92, 0.68, ex + 1.15, 0.46, ez - 0.15, 16054010, 0.32);
    addBox(group, 1.28, 0.06, 0.72, ex + 1.15, 0.95, ez - 0.15, 6770343, 0.3);
    addCylinder(group, 0.08, 0.08, 0.28, ex + 0.85, 1.1, ez - 0.2, 11067637, 0.15);
    addBox(group, 0.42, 0.28, 0.24, ex + 1.35, 1.1, ez - 0.2, 2502200, 0.3, 0.5);
    addCylinder(group, 0.035, 0.035, 1.9, ex + 1.65, 1.4, ez - 0.3, 12109008, 0.25, 0.75);
    addCylinder(group, 0.2, 0.14, 0.1, ex + 0.2, 2.15, ez - 0.1, 15922938, 0.2);
    collision.addBox(ex + 0.5, ez, 2.8, 1.8, `ent_station_${i}`);
  }
  addBox(group, 3.2, 2.45, 2.8, 71.2, 1.225, 29.5, 14604778, 0.65);
  addBox(group, 1.2, 1, 0.1, 71.2, 1.45, 28.08, 9423848, 0.1);
  collision.addBox(71.2, 29.5, 3.4, 3, "ent_audiometry_booth");
  addBox(group, 3.6, 0.78, 1, 80.5, 0.39, 29.5, 15922680, 0.35);
  addBox(group, 0.46, 0.3, 0.05, 80.5, 0.96, 29.5, 1910064, 0.3);
  collision.addBox(80.5, 29.5, 3.8, 1.2, "ent_desk");
  staff.push({ x: 74.5, z: 20.5, yaw: 0, role: "doctor", id: "ent_doc_1" });
  staff.push({ x: 82.8, z: 20.5, yaw: 0, role: "doctor", id: "ent_doc_2" });
  staff.push({ x: 80.5, z: 28, yaw: Math.PI, role: "nurse", id: "ent_nurse" });
  decorateDepartmentFloor(96.5, 21, 16249576, "\u0424\u0418\u0417\u0418\u041E\u0422\u0415\u0420\u0410\u041F\u0418\u042F", "\u0420\u0415\u0410\u0411\u0418\u041B\u0418\u0422\u0410\u0426\u0418\u042F \u0418 \u041B\u0424\u041A", "#b86d1f", false);
  for (let i = 0; i < 3; i++) {
    const bz = 15.8 + i * 5.2;
    addBox(group, 2.25, 0.56, 0.92, 90.6, 0.28, bz, 16054008, 0.4);
    addBox(group, 2.28, 0.16, 0.94, 90.6, 0.64, bz, 3903141, 0.68);
    addBox(group, 0.42, 0.12, 0.76, 89.75, 0.76, bz, 16777215, 0.75);
    addBox(group, 0.55, 0.85, 0.52, 92.6, 0.425, bz - 0.35, 15265781, 0.3);
    addBox(group, 0.4, 0.24, 0.22, 92.6, 0.98, bz - 0.35, 2503230, 0.3);
    collision.addBox(91, bz, 3.6, 1.3, `physio_bed_${i}`);
  }
  for (let t = 0; t < 2; t++) {
    const tx = 101.6;
    const tz = 15.5 + t * 3.4;
    addBox(group, 2.05, 0.16, 0.95, tx, 0.08, tz, 2765371, 0.6);
    addBox(group, 0.14, 1.25, 0.92, tx + 0.92, 0.68, tz, 3687247, 0.4, 0.5);
    addBox(group, 0.34, 0.22, 0.68, tx + 0.84, 1.32, tz, 1975598, 0.3);
    collision.addBox(tx, tz, 2.2, 1.1, `physio_treadmill_${t}`);
  }
  addBox(group, 4.4, 0.06, 1.5, 100.5, 0.03, 25.5, 13935710, 0.6);
  for (const pz of [24.85, 26.15]) {
    addCylinder(group, 0.035, 0.035, 4.2, 100.5, 0.95, pz, 12109008, 0.25, 0.8).rotation.z = Math.PI / 2;
    for (const px of [98.5, 100.5, 102.5]) {
      addCylinder(group, 0.035, 0.04, 0.95, px, 0.48, pz, 3884111, 0.35, 0.7);
    }
  }
  collision.addBox(100.5, 25.5, 4.5, 1.6, "physio_bars");
  for (let m = 0; m < 2; m++) {
    addBox(group, 2, 0.05, 0.95, 96.5 + m * 2.6, 0.035, 29.8, m === 0 ? 3775602 : 4029380, 0.82);
  }
  addSphere(group, 0.42, 103.5, 0.42, 29.6, 15231800, 0.45);
  addSphere(group, 0.38, 104.5, 0.38, 28.4, 3451006, 0.45);
  staff.push({ x: 94.8, z: 18.5, yaw: -Math.PI / 2, role: "doctor", id: "physio_doc_1" });
  staff.push({ x: 97.8, z: 23, yaw: Math.PI / 2, role: "nurse", id: "physio_nurse_1" });
  decorateDepartmentFloor(115.5, 21, 14479597, "\u041E\u041F\u0415\u0420\u0410\u0426\u0418\u041E\u041D\u041D\u0410\u042F", "\u0425\u0418\u0420\u0423\u0420\u0413\u0418\u0427\u0415\u0421\u041A\u0418\u0419 \u0411\u041B\u041E\u041A", "#0f7368", false);
  const opX = 115.5;
  const opZ = 21.5;
  addBox(group, 0.65, 0.55, 0.95, opX, 0.275, opZ, 12766420, 0.28, 0.75);
  addBox(group, 0.92, 0.14, 2.45, opX, 0.78, opZ, 2503229, 0.45);
  addBox(group, 0.98, 0.12, 2.52, opX, 0.9, opZ, 1939844, 0.72);
  collision.addBox(opX, opZ, 1.3, 2.8, "or_table");
  for (const sx of [-2.4, 2.4]) {
    addCylinder(group, 0.12, 0.16, 3.1, opX + sx, 1.55, opZ - 1.2, 13687522, 0.25, 0.75);
    addBox(group, 2.3, 0.08, 0.08, opX + sx * 0.5, 3.05, opZ - 0.6, 14476524, 0.25, 0.75);
    addCylinder(group, 0.62, 0.54, 0.16, opX + sx * 0.25, 2.85, opZ, 15923194, 0.22, 0.3, 20);
    addCylinder(group, 0.52, 0.52, 0.04, opX + sx * 0.25, 2.76, opZ, 16252922, 0.1, 0, 20);
  }
  addBox(group, 1.35, 1.35, 0.85, opX, 0.675, opZ + 2.5, 15660024, 0.32);
  addCylinder(group, 0.14, 0.14, 1.1, opX - 0.85, 0.55, opZ + 2.5, 2399320, 0.3, 0.4);
  addCylinder(group, 0.14, 0.14, 1.1, opX + 0.85, 0.55, opZ + 2.5, 2847416, 0.3, 0.4);
  collision.addBox(opX, opZ + 2.5, 2.1, 1, "or_anesthesia");
  addBox(group, 0.78, 1.48, 0.62, opX - 2.4, 0.74, opZ + 1.4, 2502973, 0.35, 0.45);
  const vitMesh = new THREE13.Mesh(
    new THREE13.PlaneGeometry(0.66, 0.48),
    new THREE13.MeshStandardMaterial({ map: vitalTex, emissive: 2660712, emissiveIntensity: 0.45 })
  );
  vitMesh.position.set(opX - 2.4, 1.68, opZ + 1.08);
  vitMesh.rotation.y = Math.PI;
  group.add(vitMesh);
  collision.addBox(opX - 2.4, opZ + 1.4, 0.9, 0.8, "or_vitals");
  for (const cx of [opX - 2.2, opX + 2.2]) {
    addBox(group, 1.15, 0.88, 0.68, cx, 0.44, opZ - 0.2, 13950180, 0.22, 0.82);
    addBox(group, 0.95, 0.04, 0.52, cx, 0.9, opZ - 0.2, 1805433, 0.65);
    for (let k = 0; k < 5; k++) {
      addBox(group, 0.04, 0.02, 0.26, cx - 0.32 + k * 0.16, 0.93, opZ - 0.2, 15265525, 0.15, 0.92);
    }
    collision.addBox(cx, opZ - 0.2, 1.3, 0.85, `or_cart_${cx}`);
  }
  addCylinder(group, 0.025, 0.025, 2.05, opX + 1.25, 1.025, opZ + 1.2, 13161180, 0.2, 0.85);
  addBox(group, 0.12, 0.22, 0.06, opX + 1.35, 1.88, opZ + 1.2, 13955327, 0.15);
  const orMat = new THREE13.Mesh(
    new THREE13.PlaneGeometry(8.6, 8.6),
    new THREE13.MeshStandardMaterial({ color: 12773088, roughness: 0.32 })
  );
  orMat.rotation.x = -Math.PI / 2;
  orMat.position.set(opX, 0.018, opZ);
  group.add(orMat);
  addBox(group, 0.72, 1.85, 6.4, 106.7, 0.925, 22, 15266544, 0.32);
  addBox(group, 0.72, 1.85, 6.4, 124.3, 0.925, 22, 15266544, 0.32);
  addBox(group, 0.9, 1, 0.65, 110.2, 0.5, 26.5, 13908024, 0.35);
  addBox(group, 0.48, 0.32, 0.3, 110.2, 1.16, 26.5, 15922680, 0.3);
  collision.addBox(110.2, 26.5, 1, 0.8, "or_crash_cart");
  addBox(group, 6.2, 0.9, 0.85, opX, 0.45, 31.1, 14476524, 0.28, 0.65);
  collision.addBox(opX, 31.1, 6.4, 1, "or_scrub_sink");
  staff.push({ x: opX - 1.15, z: opZ + 0.3, yaw: Math.PI / 2, role: "surgeon", id: "or_surgeon_1" });
  staff.push({ x: opX + 1.15, z: opZ - 0.3, yaw: -Math.PI / 2, role: "surgeon", id: "or_surgeon_2" });
  staff.push({ x: opX, z: opZ + 1.55, yaw: Math.PI, role: "surgeon", id: "or_anesthesiologist" });
  staff.push({ x: opX + 2.8, z: opZ + 1.6, yaw: -Math.PI / 2, role: "nurse", id: "or_scrub_nurse" });
  decorateDepartmentFloor(134.5, 21, 15922423, "\u0422\u0415\u0420\u0410\u041F\u0418\u042F", "\u041F\u0420\u0418\u0401\u041C \u0412\u0420\u0410\u0427\u0410 \u041E\u0411\u0429\u0415\u0419 \u041F\u0420\u0410\u041A\u0422\u0418\u041A\u0418", "#2a648a", false);
  for (let i = 0; i < 2; i++) {
    const gx = 130 + i * 9;
    addBox(group, 2.4, 0.78, 1.15, gx, 0.39, 17.5, 14469294, 0.48);
    addBox(group, 0.48, 0.32, 0.06, gx - 0.35, 0.96, 17.5, 1975598, 0.3, 0.4);
    addBox(group, 0.42, 0.25, 0.02, gx - 0.35, 0.96, 17.54, 5425131, 0.2, 0.1, false);
    addBox(group, 0.56, 0.46, 0.56, gx + 0.3, 0.23, 15.6, 2911889, 0.6);
    addBox(group, 0.56, 0.46, 0.56, gx - 0.6, 0.23, 15.6, 2911889, 0.6);
    collision.addBox(gx, 17, 2.6, 2.4, `gp_desk_${i}`);
    addBox(group, 2.25, 0.56, 0.92, gx, 0.28, 25.8, 15791352, 0.38);
    addBox(group, 2.3, 0.14, 0.96, gx, 0.63, 25.8, 3898533, 0.65);
    addBox(group, 1.9, 0.02, 0.74, gx + 0.08, 0.71, 25.8, 16777215, 0.8);
    addBox(group, 0.45, 0.22, 0.35, gx, 0.11, 24.9, 3687247, 0.4, 0.5);
    addBox(group, 0.62, 0.88, 0.52, gx - 1.9, 0.44, 25.8, 15265781, 0.32);
    addBox(group, 0.42, 0.24, 0.22, gx - 1.9, 1, 25.8, 2371644, 0.3);
    collision.addBox(gx - 0.3, 25.8, 3.6, 1.4, `gp_exam_bed_${i}`);
    addBox(group, 0.45, 0.1, 0.45, gx + 2.2, 0.05, 25.6, 3489610, 0.4, 0.5);
    addCylinder(group, 0.03, 0.03, 1.85, gx + 2.2, 0.96, 25.8, 13161180, 0.25, 0.75);
    addBox(group, 4.6, 1.75, 0.7, gx, 0.88, 31.1, 15922938, 0.32);
    addBox(group, 4.7, 0.06, 0.75, gx, 1.76, 31.1, 2778250, 0.35);
    collision.addBox(gx, 31.1, 4.8, 0.9, `gp_cabinet_${i}`);
  }
  addWall2(134.5, 24, 0.18, 13.5, 2.1, "gp_divider");
  staff.push({ x: 130, z: 18.8, yaw: Math.PI, role: "doctor", id: "gp_doc_1" });
  staff.push({ x: 139, z: 18.8, yaw: Math.PI, role: "doctor", id: "gp_doc_2" });
  staff.push({ x: 134.5, z: 14.5, yaw: Math.PI, role: "nurse", id: "gp_nurse" });
  addBox(group, 0.68, 1.75, 6, 68.7, 0.88, 20.5, 15922426, 0.32);
  addBox(group, 0.68, 1.75, 6, 86.3, 0.88, 20.5, 15922426, 0.32);
  addBox(group, 0.68, 1.75, 6, 87.7, 0.88, -21, 15791354, 0.32);
  addBox(group, 5.2, 0.92, 0.75, 96.5, 0.46, -31.1, 15922938, 0.32);
  return { group, staff };
}

// src/systems/factoryBuilder.ts
import * as THREE14 from "three";
function cloneAssemblySedan(template, stage, paintHex) {
  if (!template) {
    const g = new THREE14.Group();
    addBox(g, 1.65, 0.6, 4, 0, 0.5, 0, paintHex, 0.35, 0.35);
    return g;
  }
  const car = template.clone(true);
  car.traverse((obj) => {
    const name = obj.name;
    const isWheel = name.startsWith("Wheel_");
    const isGlass = name === "CarGlass";
    const isInterior = name === "CarInterior";
    const isChrome = name === "CarChrome" || name === "CarLights";
    if (stage === "frame" || stage === "body_bare" || stage === "primer" || stage === "painted_shell") {
      if (isWheel || isGlass || isInterior || isChrome) {
        obj.visible = false;
      }
    } else if (stage === "interior_glass") {
      if (isWheel || isChrome) {
        obj.visible = false;
      }
    }
    const mesh = obj;
    if (mesh.isMesh && obj.visible) {
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      const clonedMats = mats.map((m) => {
        if (m && m.name === "CarPaint") {
          const c2 = m.clone();
          if (stage === "frame" || stage === "body_bare") {
            c2.color.setHex(9345444);
            c2.metalness = 0.72;
            c2.roughness = 0.36;
          } else if (stage === "primer") {
            c2.color.setHex(12107976);
            c2.metalness = 0.12;
            c2.roughness = 0.72;
          } else {
            c2.color.setHex(paintHex);
            c2.metalness = 0.28;
            c2.roughness = 0.2;
          }
          return c2;
        }
        return m;
      });
      mesh.material = Array.isArray(mesh.material) ? clonedMats : clonedMats[0];
    }
  });
  return car;
}
function addStageBanner(parent, x, y, z, title, sub, bg = "#223347", width = 7.4, rotY = 0) {
  const tex = createSignTexture(title, bg, "#ffffff", sub);
  const mat = new THREE14.MeshStandardMaterial({ map: tex, roughness: 0.35 });
  const sideMat = new THREE14.MeshStandardMaterial({ color: 2502200, roughness: 0.45 });
  const sign = new THREE14.Mesh(new THREE14.BoxGeometry(width, 0.8, 0.14), [
    sideMat,
    sideMat,
    sideMat,
    sideMat,
    mat,
    mat
  ]);
  sign.position.set(x, y, z);
  sign.rotation.y = rotY;
  sign.castShadow = true;
  parent.add(sign);
}
function buildAutoFactory(collision, textures, vehicles) {
  const group = new THREE14.Group();
  group.name = "AutomobileFactoryRoofless";
  const staff = [];
  const pressRams = [];
  const robotArms = [];
  let animTime = 0;
  const floorPbr = clonePBRSet(textures, "terrazzo", 28, 22);
  const factoryFloor = new THREE14.Mesh(
    new THREE14.PlaneGeometry(100.4, 80.4),
    new THREE14.MeshStandardMaterial({
      map: floorPbr.map,
      normalMap: floorPbr.normalMap,
      normalScale: new THREE14.Vector2(0.3, 0.3),
      roughnessMap: floorPbr.roughnessMap,
      color: 13357785,
      roughness: 0.52,
      metalness: 0.08
    })
  );
  factoryFloor.rotation.x = -Math.PI / 2;
  factoryFloor.position.set(208, 5e-3, 0);
  factoryFloor.receiveShadow = true;
  group.add(factoryFloor);
  const yellowMat = new THREE14.MeshStandardMaterial({ color: 15116311, roughness: 0.55 });
  const greenWalkMat = new THREE14.MeshStandardMaterial({ color: 5016162, roughness: 0.72 });
  for (const wz of [-13, 13]) {
    const lane = new THREE14.Mesh(new THREE14.PlaneGeometry(94, 3.2), greenWalkMat);
    lane.rotation.x = -Math.PI / 2;
    lane.position.set(208, 0.011, wz);
    lane.receiveShadow = true;
    group.add(lane);
    for (const off of [-1.65, 1.65]) {
      const border = new THREE14.Mesh(new THREE14.PlaneGeometry(94, 0.14), yellowMat);
      border.rotation.x = -Math.PI / 2;
      border.position.set(208, 0.014, wz + off);
      group.add(border);
    }
  }
  const wallH = 4.35;
  const wallT = 0.58;
  const wallMat = new THREE14.MeshStandardMaterial({ color: 14278886, roughness: 0.78 });
  const steelMat = new THREE14.MeshStandardMaterial({ color: 3292490, roughness: 0.42, metalness: 0.58 });
  const addExtWall = (cx, cz, w, d, tag) => {
    const m = new THREE14.Mesh(new THREE14.BoxGeometry(w, wallH, d), wallMat);
    m.position.set(cx, wallH / 2, cz);
    m.castShadow = true;
    m.receiveShadow = true;
    group.add(m);
    const cap = new THREE14.Mesh(new THREE14.BoxGeometry(w + 0.12, 0.24, d + 0.12), steelMat);
    cap.position.set(cx, wallH + 0.12, cz);
    group.add(cap);
    collision.addBox(cx, cz, w, d, tag);
  };
  addExtWall(208, -40.25, 100.6, wallT, "fact_ext_n");
  addExtWall(208, 40.25, 100.6, wallT, "fact_ext_s");
  addExtWall(158, -22.5, wallT, 35.5, "fact_ext_wl");
  addExtWall(158, 22.5, wallT, 35.5, "fact_ext_wr");
  addExtWall(258, -9.6, wallT, 61.2, "fact_ext_el");
  addExtWall(258, 35.6, wallT, 9.2, "fact_ext_er");
  for (let px = 166; px <= 250; px += 14) {
    addBox(group, 0.55, wallH + 0.2, 0.75, px, wallH / 2, -39.9, 3885143, 0.4, 0.6);
    addBox(group, 0.55, wallH + 0.2, 0.75, px, wallH / 2, 39.9, 3885143, 0.4, 0.6);
  }
  addBox(group, 0.8, 0.65, 9.6, 158, 4.15, 0, 2767178, 0.35, 0.5);
  addStageBanner(
    group,
    158,
    4.95,
    0,
    "\u0410\u0412\u0422\u041E\u041C\u041E\u0411\u0418\u041B\u042C\u041D\u042B\u0419 \u0417\u0410\u0412\u041E\u0414",
    "\u041F\u041E\u041B\u041D\u042B\u0419 \u0426\u0418\u041A\u041B \u041F\u0420\u041E\u0418\u0417\u0412\u041E\u0414\u0421\u0422\u0412\u0410 \u2022 \u0421\u0415\u0414\u0410\u041D \xAB\u0417\u0412\u0415\u0417\u0414\u0410-21\xBB",
    "#1f3a52",
    9.2,
    -Math.PI / 2
  );
  addStageBanner(
    group,
    258,
    4.95,
    26,
    "\u0412\u042B\u041F\u0423\u0421\u041A \u0410\u0412\u0422\u041E\u041C\u041E\u0411\u0418\u041B\u0415\u0419",
    "\u0413\u041E\u0422\u041E\u0412\u0410\u042F \u041F\u0420\u041E\u0414\u0423\u041A\u0426\u0418\u042F \u2192",
    "#1d6946",
    7.6,
    Math.PI / 2
  );
  addStageBanner(group, 174, 3.8, -38.8, "1. \u0420\u0410\u0421\u041A\u0420\u041E\u0419 \u041C\u0415\u0422\u0410\u041B\u041B\u0410", "\u0420\u0423\u041B\u041E\u041D\u042B \u0421\u0422\u0410\u041B\u0418 \u0418 \u041B\u0410\u0417\u0415\u0420\u041D\u0410\u042F \u0420\u0415\u0417\u041A\u0410", "#2b4760", 8.2);
  for (let i = 0; i < 3; i++) {
    const cx = 164.5;
    const cz = -32.5 + i * 5.2;
    addBox(group, 2.2, 0.5, 2.6, cx, 0.25, cz, 3950420, 0.45, 0.5);
    const coil = addCylinder(group, 1.15, 1.15, 2.1, cx, 1.45, cz, 10135218, 0.3, 0.78, 22);
    coil.rotation.x = Math.PI / 2;
    const core = addCylinder(group, 0.42, 0.42, 2.18, cx, 1.45, cz, 2502200, 0.4, 0.6, 16);
    core.rotation.x = Math.PI / 2;
    collision.addBox(cx, cz, 2.5, 2.8, `fact_coil_${i}`);
  }
  addBox(group, 9.6, 0.85, 3.6, 174.5, 0.425, -26, 3885657, 0.42, 0.5);
  addBox(group, 8.8, 0.08, 2.9, 174.5, 0.88, -26, 11056320, 0.25, 0.78);
  addBox(group, 0.75, 2.2, 4.1, 174.5, 1.4, -26, 14252566, 0.35, 0.4);
  addCylinder(group, 0.14, 0.08, 0.55, 174.5, 1.35, -26, 2107184, 0.3, 0.7);
  addBox(group, 0.22, 0.22, 0.22, 174.5, 0.98, -26, 16755234, 0.1, 0, false);
  addBox(group, 2.6, 0.75, 2.2, 182.2, 0.375, -26, 9740460, 0.32, 0.7);
  collision.addBox(176.2, -26, 15.5, 4.4, "fact_stage1_cutter");
  staff.push({ x: 171.5, z: -22.2, yaw: Math.PI, role: "worker", id: "fact_w1" });
  staff.push({ x: 179.5, z: -22.2, yaw: Math.PI, role: "worker", id: "fact_w2" });
  addStageBanner(group, 202, 3.8, -38.8, "2. \u0428\u0422\u0410\u041C\u041F\u041E\u0412\u041A\u0410 \u041A\u0423\u0417\u041E\u0412\u0410", "\u0413\u0418\u0414\u0420\u0410\u0412\u041B\u0418\u0427\u0415\u0421\u041A\u0418\u0415 \u041F\u0420\u0415\u0421\u0421\u042B", "#2a5970", 8.2);
  for (let i = 0; i < 3; i++) {
    const px = 191.5 + i * 10.2;
    const pz = -26.5;
    const pressG = new THREE14.Group();
    pressG.position.set(px, 0, pz);
    addBox(pressG, 5.4, 1.05, 4.2, 0, 0.525, 0, 3103091, 0.42, 0.45);
    for (const sx of [-2.3, 2.3]) {
      for (const sz of [-1.7, 1.7]) {
        addBox(pressG, 0.58, 3.9, 0.58, sx, 2.45, sz, 2509667, 0.4, 0.5);
      }
    }
    addBox(pressG, 5.6, 0.85, 4.4, 0, 4.45, 0, 2509667, 0.4, 0.5);
    addBox(pressG, 5.65, 0.16, 4.45, 0, 4.02, 0, 15116311, 0.45);
    const ram = new THREE14.Group();
    ram.position.set(0, 2.35, 0);
    addBox(ram, 4, 0.9, 3.1, 0, 0, 0, 8293529, 0.32, 0.72);
    addCylinder(ram, 0.32, 0.32, 1.6, 0, 1.1, 0, 13161180, 0.2, 0.88);
    pressG.add(ram);
    pressRams.push({ mesh: ram, baseY: 2.35, phase: i * 2.1 });
    addBox(pressG, 3.2, 0.12, 2.2, 0, 1.12, 0, 10135218, 0.3, 0.78);
    group.add(pressG);
    collision.addBox(px, pz, 5.8, 4.6, `fact_press_${i}`);
  }
  addBox(group, 28, 0.55, 2.1, 201.5, 0.275, -26.5, 3884111, 0.55, 0.4);
  staff.push({ x: 196.5, z: -21.5, yaw: Math.PI, role: "worker", id: "fact_w3" });
  staff.push({ x: 206.8, z: -21.5, yaw: Math.PI, role: "worker", id: "fact_w4" });
  addStageBanner(group, 236, 3.8, -38.8, "3. \u0420\u041E\u0411\u041E\u0422\u0418\u0417\u0418\u0420\u041E\u0412\u0410\u041D\u041D\u0410\u042F \u0421\u0412\u0410\u0420\u041A\u0410", "\u0421\u0412\u0410\u0420\u041A\u0410 \u041A\u0423\u0417\u041E\u0412\u0410 \u0420\u041E\u0411\u041E\u0422\u0410\u041C\u0418", "#9e4714", 8.8);
  addBox(group, 30, 0.48, 2.6, 236, 0.24, -26.5, 3357767, 0.55, 0.45);
  collision.addBox(236, -26.5, 30.2, 3, "fact_weld_conveyor");
  for (let i = 0; i < 3; i++) {
    const cx = 225.5 + i * 10.2;
    const bareCar = cloneAssemblySedan(vehicles.sedan, "frame", 9345444);
    bareCar.position.set(cx, 0.48, -26.5);
    bareCar.rotation.y = Math.PI / 2;
    group.add(bareCar);
    for (const side of [-1, 1]) {
      const rz = -26.5 + side * 2.85;
      const rob = new THREE14.Group();
      rob.position.set(cx + side * 0.6, 0, rz);
      rob.rotation.y = side > 0 ? Math.PI : 0;
      addCylinder(rob, 0.48, 0.56, 0.52, 0, 0.26, 0, 2502200, 0.45, 0.6);
      addCylinder(rob, 0.36, 0.42, 0.48, 0, 0.76, 0, 15231765, 0.35, 0.35);
      const upper = new THREE14.Group();
      upper.position.set(0, 1, 0);
      addBox(upper, 0.26, 1.45, 0.28, 0, 0.68, 0, 15231765, 0.35, 0.35);
      addCylinder(upper, 0.22, 0.22, 0.34, 0, 1.38, 0, 2502200, 0.4, 0.6).rotation.z = Math.PI / 2;
      const forearm = new THREE14.Group();
      forearm.position.set(0, 1.38, 0);
      addBox(forearm, 0.2, 0.22, 1.45, 0, 0, 0.68, 15231765, 0.35, 0.35);
      addCylinder(forearm, 0.06, 0.03, 0.42, 0, -0.1, 1.45, 2896957, 0.3, 0.8).rotation.x = Math.PI / 2;
      const spark = new THREE14.Mesh(
        new THREE14.OctahedronGeometry(0.16, 0),
        new THREE14.MeshBasicMaterial({ color: 16765516 })
      );
      spark.position.set(0, -0.16, 1.66);
      forearm.add(spark);
      upper.add(forearm);
      rob.add(upper);
      group.add(rob);
      collision.addBox(cx + side * 0.6, rz, 1.25, 1.25, `fact_robot_${i}_${side}`);
      robotArms.push({ upper, forearm, spark, phase: i * 1.7 + (side > 0 ? 0.9 : 0) });
    }
  }
  staff.push({ x: 221.5, z: -20.5, yaw: Math.PI, role: "worker", id: "fact_w5" });
  staff.push({ x: 247.5, z: -20.5, yaw: Math.PI, role: "worker", id: "fact_w6" });
  addStageBanner(group, 240, 3.6, -7.2, "4. \u0421\u0411\u041E\u0420\u041A\u0410 \u041A\u0423\u0417\u041E\u0412\u0410", "\u041D\u0410\u0412\u0415\u0421\u041A\u0410 \u0414\u0412\u0415\u0420\u0415\u0419 \u0418 \u041A\u0410\u041F\u041E\u0422\u041E\u0412", "#2d526e", 7.4);
  addBox(group, 22, 0.45, 2.5, 240, 0.225, 0, 3489352, 0.55, 0.45);
  collision.addBox(240, 0, 22.4, 2.8, "fact_body_line");
  for (let i = 0; i < 2; i++) {
    const cx = 246 - i * 10.5;
    const car = cloneAssemblySedan(vehicles.sedan, "body_bare", 10135218);
    car.position.set(cx, 0.45, 0);
    car.rotation.y = -Math.PI / 2;
    group.add(car);
  }
  addBox(group, 4.2, 1.4, 1.2, 242, 0.7, 4.4, 2897474, 0.45, 0.5);
  for (let d = 0; d < 5; d++) {
    addBox(group, 0.12, 1.05, 0.95, 240.3 + d * 0.82, 0.85, 4.4, 10135218, 0.3, 0.75);
  }
  collision.addBox(242, 4.4, 4.4, 1.4, "fact_door_rack");
  staff.push({ x: 245, z: -2.6, yaw: 0, role: "worker", id: "fact_w7" });
  staff.push({ x: 235, z: 2.6, yaw: Math.PI, role: "worker", id: "fact_w8" });
  addStageBanner(group, 210, 4, -7.4, "5. \u041F\u041E\u041A\u0420\u0410\u0421\u041E\u0427\u041D\u042B\u0419 \u0426\u0415\u0425", "\u0413\u0420\u0423\u041D\u0422\u041E\u0412\u041A\u0410 \u0418 \u041E\u041A\u0420\u0410\u0421\u041A\u0410 \u041A\u0423\u0417\u041E\u0412\u0410", "#1e6e85", 8.2);
  const boothGlass = new THREE14.MeshPhysicalMaterial({
    color: 13692668,
    transparent: true,
    opacity: 0.26,
    roughness: 0.08,
    depthWrite: false
  });
  addBox(group, 30, 0.42, 2.5, 210, 0.21, 0, 3884111, 0.5, 0.4);
  for (const [bx, stage, colorHex] of [
    [219, "primer", 12107976],
    [203, "painted_shell", 13116200]
  ]) {
    for (const sz of [-2.85, 2.85]) {
      addBox(group, 11.4, 0.5, 0.22, bx, 0.25, sz, 15791352, 0.35);
      const glass = new THREE14.Mesh(new THREE14.BoxGeometry(11, 2.35, 0.08), boothGlass);
      glass.position.set(bx, 1.68, sz);
      group.add(glass);
      addBox(group, 11.4, 0.25, 0.28, bx, 2.95, sz, 2392732, 0.35);
      collision.addBox(bx, sz, 11.5, 0.4, `fact_booth_wall_${bx}_${sz}`);
    }
    for (const sz of [-2.1, 2.1]) {
      addCylinder(group, 0.22, 0.26, 1.2, bx, 0.6, sz, 15922680, 0.3);
      addBox(group, 0.22, 0.18, 1.1, bx, 1.35, sz * 0.65, 2001064, 0.35);
    }
    const car = cloneAssemblySedan(vehicles.sedan, stage, colorHex);
    car.position.set(bx, 0.42, 0);
    car.rotation.y = -Math.PI / 2;
    group.add(car);
  }
  const drumColors = [13116200, 2255016, 15394005, 2783819, 14261030];
  for (let d = 0; d < drumColors.length; d++) {
    addCylinder(group, 0.36, 0.36, 0.96, 198 + d * 1.15, 0.48, 5.2, drumColors[d], 0.35, 0.35);
  }
  collision.addBox(200.3, 5.2, 6.2, 1, "fact_paint_drums");
  staff.push({ x: 211, z: 4.5, yaw: Math.PI, role: "worker", id: "fact_w9" });
  addStageBanner(group, 178, 3.6, -7.2, "6. \u0421\u0411\u041E\u0420\u041A\u0410 \u0414\u0412\u0418\u0413\u0410\u0422\u0415\u041B\u0415\u0419", "\u0414\u0412\u0418\u0413\u0410\u0422\u0415\u041B\u0418 \u0418 \u0422\u0420\u0410\u041D\u0421\u041C\u0418\u0421\u0421\u0418\u0418", "#384d63", 7.8);
  for (const ez of [-3.2, 3.2]) {
    addBox(group, 16, 0.82, 1.5, 178, 0.41, ez, 3884111, 0.5, 0.45);
    collision.addBox(178, ez, 16.2, 1.7, `fact_eng_bench_${ez}`);
    for (let e = 0; e < 5; e++) {
      const ex = 171.5 + e * 3.2;
      addBox(group, 0.72, 0.46, 0.52, ex, 1.06, ez, 6055536, 0.38, 0.72);
      addBox(group, 0.68, 0.16, 0.46, ex, 1.36, ez, 13161180, 0.25, 0.85);
      addCylinder(group, 0.18, 0.22, 0.56, ex + 0.6, 1.04, ez, 9082272, 0.32, 0.75).rotation.z = Math.PI / 2;
      addBox(group, 0.16, 0.14, 0.16, ex - 0.18, 1.48, ez, 13054e3, 0.4);
    }
  }
  for (const gx of [171, 185]) {
    addBox(group, 0.38, 3.8, 0.38, gx, 1.9, -5.2, 15116311, 0.4, 0.3);
    addBox(group, 0.38, 3.8, 0.38, gx, 1.9, 5.2, 15116311, 0.4, 0.3);
    addBox(group, 0.42, 0.42, 10.8, gx, 3.7, 0, 15116311, 0.4, 0.3);
  }
  staff.push({ x: 174, z: -0.2, yaw: Math.PI, role: "worker", id: "fact_w10" });
  staff.push({ x: 182, z: 0.2, yaw: 0, role: "worker", id: "fact_w11" });
  addStageBanner(group, 178, 3.8, 38.8, "7. \u0423\u0421\u0422\u0410\u041D\u041E\u0412\u041A\u0410 \u0423\u0417\u041B\u041E\u0412", "\u0414\u0412\u0418\u0413\u0410\u0422\u0415\u041B\u042C \u2022 \u0421\u0410\u041B\u041E\u041D \u2022 \u0421\u0422\u0401\u041A\u041B\u0410 \u2022 \u041A\u041E\u041B\u0401\u0421\u0410", "#245c7a", 8.8, Math.PI);
  addStageBanner(group, 211, 3.8, 38.8, "8. \u0413\u041B\u0410\u0412\u041D\u042B\u0419 \u041A\u041E\u041D\u0412\u0415\u0419\u0415\u0420", "\u0424\u0418\u041D\u0410\u041B\u042C\u041D\u0410\u042F \u0421\u0411\u041E\u0420\u041A\u0410 \u0410\u0412\u0422\u041E\u041C\u041E\u0411\u0418\u041B\u0415\u0419", "#1f546e", 8.8, Math.PI);
  addBox(group, 62, 0.42, 2.8, 195, 0.21, 26, 3094594, 0.58, 0.45);
  for (let sx = 165; sx <= 225; sx += 1.6) {
    addBox(group, 0.14, 0.04, 2.6, sx, 0.43, 26, 5398123, 0.5, 0.5, false);
  }
  collision.addBox(195, 26, 62.4, 3.2, "fact_final_conveyor");
  const assemblyLineCars = [
    { x: 170, stage: "painted_shell", color: 2255016 },
    // Painted sky-blue shell receiving engine
    { x: 182, stage: "interior_glass", color: 3046738 },
    // Forest green shell with interior & glass
    { x: 195, stage: "interior_glass", color: 15130315 },
    // Ivory shell ready for wheels & trim
    { x: 208, stage: "complete", color: 13116200 },
    // Complete cherry-red classic sedan
    { x: 220, stage: "complete", color: 14261030 }
    // Complete ochre-gold classic sedan
  ];
  for (const c2 of assemblyLineCars) {
    const car = cloneAssemblySedan(vehicles.sedan, c2.stage, c2.color);
    car.position.set(c2.x, 0.42, 26);
    car.rotation.y = Math.PI / 2;
    group.add(car);
  }
  for (let t = 0; t < 4; t++) {
    const tx = 188 + t * 1.1;
    for (let h = 0; h < 4; h++) {
      addCylinder(group, 0.34, 0.34, 0.22, tx, 0.11 + h * 0.23, 31.8, 1711652, 0.85, 0.05);
    }
  }
  collision.addBox(189.6, 31.8, 4.4, 1, "fact_tire_stacks");
  addBox(group, 3.4, 1.35, 1.1, 178, 0.68, 31.8, 2897474, 0.45, 0.5);
  for (let g = 0; g < 5; g++) {
    addBox(group, 0.06, 0.85, 0.9, 176.8 + g * 0.55, 1.05, 31.8, 9226728, 0.12, 0.15);
  }
  collision.addBox(178, 31.8, 3.6, 1.3, "fact_glass_rack");
  addBox(group, 4.2, 1.25, 1.2, 169, 0.62, 31.8, 3884111, 0.5);
  for (let s = 0; s < 4; s++) {
    addBox(group, 0.55, 0.65, 0.52, 167.5 + s * 0.95, 1.25, 31.8, 6047286, 0.78);
  }
  collision.addBox(169, 31.8, 4.4, 1.4, "fact_seat_rack");
  staff.push({ x: 170, z: 22.8, yaw: 0, role: "worker", id: "fact_w12" });
  staff.push({ x: 182, z: 29.2, yaw: Math.PI, role: "worker", id: "fact_w13" });
  staff.push({ x: 195, z: 22.8, yaw: 0, role: "worker", id: "fact_w14" });
  staff.push({ x: 208, z: 29.2, yaw: Math.PI, role: "worker", id: "fact_w15" });
  staff.push({ x: 220, z: 22.8, yaw: 0, role: "worker", id: "fact_w16" });
  addStageBanner(group, 241, 3.8, 38.8, "9. \u041E\u0422\u041A \u0418 \u041F\u0420\u041E\u0412\u0415\u0420\u041A\u0410", "\u041A\u041E\u041D\u0422\u0420\u041E\u041B\u042C \u041A\u0410\u0427\u0415\u0421\u0422\u0412\u0410 \u0418 \u0421\u0422\u0415\u041D\u0414", "#1b7550", 8.2, Math.PI);
  const qcX = 240;
  const qcZ = 26;
  addBox(group, 7.6, 0.14, 4.2, qcX, 0.07, qcZ, 3687247, 0.4, 0.5);
  for (const rx of [qcX - 1.3, qcX + 1.3]) {
    addCylinder(group, 0.18, 0.18, 2.2, rx, 0.12, qcZ, 10135218, 0.3, 0.8).rotation.x = Math.PI / 2;
  }
  const ledMat = new THREE14.MeshStandardMaterial({
    color: 16777215,
    emissive: 14677759,
    emissiveIntensity: 0.75,
    roughness: 0.2
  });
  for (const ax of [qcX - 3, qcX, qcX + 3]) {
    addBox(group, 0.34, 3.25, 0.34, ax, 1.625, qcZ - 2.4, 15922938, 0.3);
    addBox(group, 0.34, 3.25, 0.34, ax, 1.625, qcZ + 2.4, 15922938, 0.3);
    addBox(group, 0.34, 0.24, 5.14, ax, 3.25, qcZ, 15922938, 0.3);
    const strip = new THREE14.Mesh(new THREE14.BoxGeometry(0.14, 0.08, 4.6), ledMat);
    strip.position.set(ax, 3.1, qcZ);
    group.add(strip);
  }
  const qcCar = cloneAssemblySedan(vehicles.sedan, "complete", 2520504);
  qcCar.position.set(qcX, 0.14, qcZ);
  qcCar.rotation.y = Math.PI / 2;
  group.add(qcCar);
  collision.addBox(qcX, qcZ, 7.8, 5, "fact_qc_arch");
  addBox(group, 0.95, 1.05, 0.65, qcX + 4.8, 0.525, qcZ - 2.6, 2386764, 0.38);
  addBox(group, 0.52, 0.34, 0.06, qcX + 4.8, 1.24, qcZ - 2.6, 1778475, 0.3);
  addBox(group, 0.44, 0.26, 0.02, qcX + 4.8, 1.24, qcZ - 2.56, 5431451, 0.2, 0.1, false);
  collision.addBox(qcX + 4.8, qcZ - 2.6, 1.1, 0.85, "fact_qc_cart");
  const outCar = cloneAssemblySedan(vehicles.sedan, "complete", 15394264);
  outCar.position.set(252.5, 0, 26);
  outCar.rotation.y = Math.PI / 2;
  group.add(outCar);
  collision.addBox(252.5, 26, 4.4, 2, "fact_out_car");
  staff.push({ x: qcX - 1.5, z: qcZ - 3.6, yaw: 0, role: "inspector", id: "fact_qc_1" });
  staff.push({ x: qcX + 2.2, z: qcZ + 3.6, yaw: Math.PI, role: "inspector", id: "fact_qc_2" });
  const forkliftSpots = [
    { x: 166, z: -13, rotY: Math.PI / 2 },
    { x: 216, z: -13, rotY: -Math.PI / 2 },
    { x: 190, z: 13, rotY: Math.PI / 2 },
    { x: 246, z: 13, rotY: -Math.PI / 2 }
  ];
  forkliftSpots.forEach((f, idx) => {
    if (vehicles.forklift) {
      const fl = vehicles.forklift.clone(true);
      fl.position.set(f.x, 0, f.z);
      fl.rotation.y = f.rotY;
      group.add(fl);
      collision.addBox(f.x, f.z, 3, 1.6, `fact_forklift_${idx}`);
    }
  });
  const update = (dt) => {
    animTime += dt;
    for (let i = 0; i < pressRams.length; i++) {
      const p = pressRams[i];
      const cycle = Math.sin(animTime * 1.8 + p.phase);
      p.mesh.position.y = p.baseY - Math.max(0, cycle) * 0.82;
    }
    for (let i = 0; i < robotArms.length; i++) {
      const r = robotArms[i];
      const wave = Math.sin(animTime * 2.2 + r.phase);
      r.upper.rotation.x = 0.25 + wave * 0.22;
      r.forearm.rotation.x = 0.38 - wave * 0.18;
      const sparkOn = Math.sin(animTime * 16 + r.phase * 3) > 0.45 && wave > 0.1;
      r.spark.visible = sparkOn;
      if (sparkOn) {
        const s = 0.7 + Math.abs(Math.sin(animTime * 28 + r.phase)) * 0.7;
        r.spark.scale.setScalar(s);
      }
    }
  };
  return { group, staff, update };
}

// src/systems/institutionsBuilder.ts
import * as THREE15 from "three";
function addWall(parent, collision, x, z, w, d, h, mat, tag) {
  const mesh = new THREE15.Mesh(new THREE15.BoxGeometry(w, h, d), mat);
  mesh.position.set(x, h * 0.5, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  if (collision) {
    collision.addBox(x, z, w, d, tag);
  }
}
function addSignboard(parent, x, y, z, width, height, title, subtitle, bg, fg = "#ffffff", rotY = 0) {
  const tex = createSignTexture(title, bg, fg, subtitle);
  const faceMat = new THREE15.MeshStandardMaterial({ map: tex, roughness: 0.38 });
  const sideMat = new THREE15.MeshStandardMaterial({ color: 2765114, roughness: 0.5 });
  const sign = new THREE15.Mesh(new THREE15.BoxGeometry(width, height, 0.16), [
    sideMat,
    sideMat,
    sideMat,
    sideMat,
    faceMat,
    faceMat
  ]);
  sign.position.set(x, y, z);
  sign.rotation.y = rotY;
  sign.castShadow = true;
  parent.add(sign);
}
function addDeskWithPC(parent, x, z, rotY, deskColor = 12953730, screenColor = 2911644) {
  const g = new THREE15.Group();
  g.position.set(x, 0, z);
  g.rotation.y = rotY;
  addBox(g, 1.5, 0.08, 0.78, 0, 0.74, 0, deskColor, 0.6);
  addBox(g, 0.08, 0.72, 0.72, -0.68, 0.36, 0, 3883596, 0.5, 0.3);
  addBox(g, 0.08, 0.72, 0.72, 0.68, 0.36, 0, 3883596, 0.5, 0.3);
  addBox(g, 0.56, 0.34, 0.04, 0, 1, -0.18, 2238512, 0.4);
  const scr = new THREE15.Mesh(
    new THREE15.PlaneGeometry(0.5, 0.28),
    new THREE15.MeshStandardMaterial({
      color: screenColor,
      emissive: screenColor,
      emissiveIntensity: 0.38,
      roughness: 0.25
    })
  );
  scr.position.set(0, 1, -0.155);
  g.add(scr);
  addBox(g, 0.06, 0.14, 0.06, 0, 0.83, -0.18, 2830650, 0.4);
  addBox(g, 0.42, 0.025, 0.15, 0, 0.79, 0.1, 2501427, 0.6);
  addBox(g, 0.48, 0.08, 0.46, 0, 0.46, 0.58, 2963526, 0.75);
  addBox(g, 0.46, 0.48, 0.07, 0, 0.74, 0.78, 2963526, 0.75);
  addCylinder(g, 0.04, 0.04, 0.42, 0, 0.21, 0.58, 3357250, 0.4, 0.6);
  parent.add(g);
}
function addWaitingBench(parent, x, z, rotY = 0, len = 3) {
  const g = new THREE15.Group();
  g.position.set(x, 0, z);
  g.rotation.y = rotY;
  addBox(g, len, 0.1, 0.52, 0, 0.44, 0, 4150377, 0.7);
  addBox(g, len, 0.38, 0.08, 0, 0.66, -0.22, 3425880, 0.75);
  addBox(g, 0.08, 0.42, 0.46, -len * 0.42, 0.21, 0, 2765114, 0.45, 0.5);
  addBox(g, 0.08, 0.42, 0.46, len * 0.42, 0.21, 0, 2765114, 0.45, 0.5);
  parent.add(g);
}
function addBookshelf(parent, x, z, rotY = 0, w = 2) {
  const g = new THREE15.Group();
  g.position.set(x, 0, z);
  g.rotation.y = rotY;
  addBox(g, w, 2.2, 0.42, 0, 1.1, 0, 7230268, 0.75);
  const bookColors = [9190203, 3299450, 4090703, 10386748, 6047598, 7557691];
  for (let row = 0; row < 4; row++) {
    const sy = 0.38 + row * 0.48;
    for (let bx = -w * 0.42; bx <= w * 0.42; bx += 0.22) {
      const c2 = bookColors[(Math.abs(Math.round(bx * 10)) + row) % bookColors.length];
      addBox(g, 0.16, 0.32, 0.26, bx, sy, 0.08, c2, 0.75);
    }
  }
  parent.add(g);
}
function createChalkboardTexture(title, lines, bg = "#234232") {
  const c2 = document.createElement("canvas");
  c2.width = 512;
  c2.height = 256;
  const ctx = c2.getContext("2d");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 256);
  ctx.strokeStyle = "#9c7850";
  ctx.lineWidth = 12;
  ctx.strokeRect(6, 6, 500, 244);
  ctx.fillStyle = "#eef4ee";
  ctx.font = '700 28px "DejaVu Sans", sans-serif';
  ctx.textAlign = "center";
  ctx.fillText(title, 256, 48);
  ctx.font = '400 22px "DejaVu Sans", monospace';
  ctx.textAlign = "left";
  lines.forEach((l, i) => {
    ctx.fillText(l, 32, 95 + i * 36);
  });
  const tex = new THREE15.CanvasTexture(c2);
  tex.colorSpace = THREE15.SRGBColorSpace;
  return tex;
}
function buildInstitutions(collision, textures, vehicles, pottedTreeTemplate) {
  const group = new THREE15.Group();
  group.name = "CityInstitutionsRoofless";
  const staff = [];
  buildGovServiceCenter(group, collision, textures, staff, pottedTreeTemplate);
  buildPoliceStation(group, collision, textures, vehicles, staff);
  buildStateUniversity(group, collision, textures, staff, pottedTreeTemplate);
  return { group, staff };
}
function buildGovServiceCenter(root, collision, textures, staff, pottedTreeTemplate) {
  const g = new THREE15.Group();
  g.name = "GovernmentServiceCenter";
  root.add(g);
  const cx = 69;
  const cz = 71;
  const w = 54;
  const d = 38;
  const wallH = 3.9;
  const wallT = 0.5;
  const floorPbr = clonePBRSet(textures, "terrazzo", 14, 10);
  const floorMat = new THREE15.MeshStandardMaterial({
    map: floorPbr.map,
    normalMap: floorPbr.normalMap,
    roughnessMap: floorPbr.roughnessMap,
    color: 15131094,
    roughness: 0.42
  });
  const floor = new THREE15.Mesh(new THREE15.PlaneGeometry(w, d), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(cx, 5e-3, cz);
  floor.receiveShadow = true;
  g.add(floor);
  const extWallMat = new THREE15.MeshStandardMaterial({ color: 14274497, roughness: 0.8 });
  const intWallMat = new THREE15.MeshStandardMaterial({ color: 15525596, roughness: 0.78 });
  const accentMat = new THREE15.MeshStandardMaterial({ color: 9190187, roughness: 0.55 });
  const glassMat = new THREE15.MeshStandardMaterial({
    color: 10404052,
    transparent: true,
    opacity: 0.42,
    roughness: 0.15,
    metalness: 0.15
  });
  addWall(g, collision, 53, 52, 22, wallT, wallH, extWallMat, "gov_n1");
  addWall(g, collision, 85, 52, 22, wallT, wallH, extWallMat, "gov_n2");
  addWall(g, collision, cx, 90, w, wallT, wallH, extWallMat, "gov_s");
  addWall(g, collision, 42, cz, wallT, d, wallH, extWallMat, "gov_w");
  addWall(g, collision, 96, cz, wallT, d, wallH, extWallMat, "gov_e");
  addBox(g, 18, 0.55, 0.65, cx, wallH + 0.25, 52, 9190187, 0.5);
  addSignboard(g, cx, wallH + 0.9, 51.6, 13.5, 1.3, "\u041C\u0424\u0426 \u2022 \u0413\u041E\u0421\u0423\u0421\u041B\u0423\u0413\u0418", "\u0426\u0415\u041D\u0422\u0420 \u0413\u041E\u0421\u0423\u0414\u0410\u0420\u0421\u0422\u0412\u0415\u041D\u041D\u042B\u0425 \u0423\u0421\u041B\u0423\u0413", "#7d3024");
  addBox(g, 0.85, 1.65, 0.55, 64.5, 0.825, 56.2, 3490642, 0.4);
  addBox(g, 0.62, 0.44, 0.05, 64.5, 1.28, 55.9, 5022681, 0.2, 0.1);
  collision.addBox(64.5, 56.2, 1, 0.7, "gov_kiosk");
  const qTex = createChalkboardTexture("\u042D\u041B\u0415\u041A\u0422\u0420\u041E\u041D\u041D\u0410\u042F \u041E\u0427\u0415\u0420\u0415\u0414\u042C", [
    "\u0410-104  \u2192  \u041E\u041A\u041D\u041E 1",
    "\u0411-218  \u2192  \u041E\u041A\u041D\u041E 3",
    "\u0412-052  \u2192  \u041E\u041A\u041D\u041E 5",
    "\u0413-089  \u2192  \u041E\u041A\u041D\u041E 7"
  ], "#1a2430");
  const qBoard = new THREE15.Mesh(
    new THREE15.PlaneGeometry(4.8, 2.2),
    new THREE15.MeshStandardMaterial({ map: qTex, roughness: 0.3 })
  );
  qBoard.position.set(cx, 2.5, 76.6);
  g.add(qBoard);
  const counterXStart = 47;
  for (let i = 0; i < 8; i++) {
    const bx = counterXStart + i * 5.8;
    const bz = 72.5;
    addBox(g, 4.8, 1.02, 0.95, bx, 0.51, bz, 15920612, 0.5);
    addBox(g, 4.8, 0.14, 1, bx, 1.05, bz, 9190187, 0.45);
    collision.addBox(bx, bz, 4.8, 1, `gov_counter_${i}`);
    const div = new THREE15.Mesh(new THREE15.BoxGeometry(0.08, 1.9, 2.2), glassMat);
    div.position.set(bx + 2.85, 0.95, bz + 0.6);
    g.add(div);
    addSignboard(g, bx, 2.05, bz - 0.38, 1.9, 0.46, `\u041E\u041A\u041D\u041E ${i + 1}`, "", "#7d3024");
    addBox(g, 0.48, 0.3, 0.04, bx - 0.5, 1.24, bz + 0.15, 2238771, 0.4);
    addBox(g, 0.36, 0.08, 0.3, bx + 0.7, 1.14, bz + 0.05, 15262940, 0.8);
    addBox(g, 0.48, 0.46, 0.48, bx, 0.23, bz - 1.15, 4544105, 0.7);
    staff.push({
      x: bx,
      z: bz + 1.15,
      yaw: Math.PI,
      // Facing North toward visitors
      role: "gov_clerk",
      id: `gov_clerk_${i + 1}`
    });
  }
  for (const rowZ of [60.5, 64.8]) {
    for (const bx of [52, 61, 77, 86]) {
      addWaitingBench(g, bx, rowZ, 0, 4);
      collision.addBox(bx, rowZ, 4, 0.7, "gov_bench");
    }
  }
  const officeNames = ["\u041F\u0410\u0421\u041F\u041E\u0420\u0422\u041D\u042B\u0419 \u0421\u0422\u041E\u041B", "\u0417\u0410\u0413\u0421 \u0418 \u0420\u0415\u0413\u0418\u0421\u0422\u0420\u0410\u0426\u0418\u042F", "\u041A\u0410\u0414\u0410\u0421\u0422\u0420 \u0418 \u041F\u0420\u0410\u0412\u0410", "\u0421\u041E\u0426\u0417\u0410\u0429\u0418\u0422\u0410"];
  addWall(g, collision, 55.5, 78, 27, 0.28, 3.2, intWallMat, "gov_off_n1");
  addWall(g, collision, 82.5, 78, 27, 0.28, 3.2, intWallMat, "gov_off_n2");
  for (let i = 0; i < 4; i++) {
    const ox = 48.75 + i * 13.5;
    if (i > 0) {
      addWall(g, collision, 42 + i * 13.5, 84, 0.26, 12, 3.2, intWallMat, `gov_div_${i}`);
    }
    addSignboard(g, ox, 3.4, 77.8, 5.2, 0.6, officeNames[i], "\u041A\u0410\u0411\u0418\u041D\u0415\u0422", "#35485c");
    addDeskWithPC(g, ox - 2, 84.5, 0, 10386778, 3898536);
    addDeskWithPC(g, ox + 2.2, 84.5, 0, 10386778, 3898536);
    addBookshelf(g, ox, 89.2, 0, 3.4);
    collision.addBox(ox - 2, 84.5, 1.6, 1, "gov_desk");
    collision.addBox(ox + 2.2, 84.5, 1.6, 1, "gov_desk");
    staff.push({
      x: ox - 2,
      z: 85.4,
      yaw: Math.PI,
      role: "gov_clerk",
      id: `gov_office_${i}`
    });
  }
  for (const fx of [62.2, 75.8]) {
    addCylinder(g, 0.04, 0.04, 2.8, fx, 1.4, 53.6, 12887136, 0.3, 0.7);
    addBox(g, 0.65, 0.16, 0.04, fx + 0.34, 2.55, 53.6, 15922423, 0.7);
    addBox(g, 0.65, 0.16, 0.04, fx + 0.34, 2.39, 53.6, 2509964, 0.7);
    addBox(g, 0.65, 0.16, 0.04, fx + 0.34, 2.23, 53.6, 11022898, 0.7);
  }
  if (pottedTreeTemplate) {
    for (const [tx, tz] of [[45, 55], [93, 55], [45, 69], [93, 69]]) {
      const t = pottedTreeTemplate.clone(true);
      t.position.set(tx, 0, tz);
      t.scale.setScalar(0.85);
      g.add(t);
    }
  } else {
    addSmallPlant(g, 45, 55);
    addSmallPlant(g, 93, 55);
  }
  void accentMat;
}
function buildPoliceStation(root, collision, textures, vehicles, staff) {
  const g = new THREE15.Group();
  g.name = "PoliceStation";
  root.add(g);
  const cx = -1;
  const cz = 71;
  const w = 58;
  const d = 38;
  const wallH = 3.9;
  const wallT = 0.52;
  const floorPbr = clonePBRSet(textures, "ceramic", 16, 11);
  const floorMat = new THREE15.MeshStandardMaterial({
    map: floorPbr.map,
    normalMap: floorPbr.normalMap,
    roughnessMap: floorPbr.roughnessMap,
    color: 14212836,
    roughness: 0.48
  });
  const floor = new THREE15.Mesh(new THREE15.PlaneGeometry(w, d), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(cx, 5e-3, cz);
  floor.receiveShadow = true;
  g.add(floor);
  const extWallMat = new THREE15.MeshStandardMaterial({ color: 12766422, roughness: 0.78 });
  const intWallMat = new THREE15.MeshStandardMaterial({ color: 14673388, roughness: 0.76 });
  const glassMat = new THREE15.MeshStandardMaterial({
    color: 9023176,
    transparent: true,
    opacity: 0.42,
    roughness: 0.15,
    metalness: 0.2
  });
  addWall(g, collision, -17.75, 52, 24.5, wallT, wallH, extWallMat, "pol_n1");
  addWall(g, collision, 15.75, 52, 24.5, wallT, wallH, extWallMat, "pol_n2");
  addWall(g, collision, cx, 90, w, wallT, wallH, extWallMat, "pol_s");
  addWall(g, collision, -30, cz, wallT, d, wallH, extWallMat, "pol_w");
  addWall(g, collision, 28, cz, wallT, d, wallH, extWallMat, "pol_e");
  addBox(g, 18, 0.55, 0.65, cx, wallH + 0.25, 52, 1981023, 0.45);
  addSignboard(g, cx, wallH + 0.9, 51.6, 13, 1.3, "\u041E\u0422\u0414\u0415\u041B \u041F\u041E\u041B\u0418\u0426\u0418\u0418", "\u0414\u0415\u0416\u0423\u0420\u041D\u0410\u042F \u0427\u0410\u0421\u0422\u042C \u2022 102", "#1a3558");
  addBox(g, 8.2, 1.15, 1, -7, 0.575, 58.2, 2769502, 0.5);
  const dutyGlass = new THREE15.Mesh(new THREE15.BoxGeometry(7.8, 1.2, 0.08), glassMat);
  dutyGlass.position.set(-7, 1.75, 57.8);
  g.add(dutyGlass);
  collision.addBox(-7, 58.2, 8.2, 1.1, "pol_duty_desk");
  addSignboard(g, -7, 2.55, 57.7, 5.4, 0.55, "\u0414\u0415\u0416\u0423\u0420\u041D\u0410\u042F \u0427\u0410\u0421\u0422\u042C", "", "#1a3558");
  addDeskWithPC(g, -9, 59.5, Math.PI, 9082275, 3901124);
  addDeskWithPC(g, -5, 59.5, Math.PI, 9082275, 3901124);
  staff.push({ x: -9, z: 60.2, yaw: Math.PI, role: "police", id: "pol_duty_1" });
  staff.push({ x: -5, z: 60.2, yaw: Math.PI, role: "police", id: "pol_duty_2" });
  addWaitingBench(g, 9, 57.5, Math.PI, 4.2);
  addWaitingBench(g, 16, 57.5, Math.PI, 4.2);
  collision.addBox(9, 57.5, 4.2, 0.7, "pol_bench");
  collision.addBox(16, 57.5, 4.2, 0.7, "pol_bench");
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 4; col++) {
      const dx = -24.5 + col * 6.2;
      const dz = 66.5 + row * 5.6;
      addDeskWithPC(g, dx, dz, 0, 8030102, 2980016);
      collision.addBox(dx, dz, 1.6, 1, "pol_ws");
      if ((row + col) % 2 === 0) {
        staff.push({ x: dx, z: dz + 0.9, yaw: Math.PI, role: "police", id: `pol_det_${row}_${col}` });
      }
    }
  }
  for (let z = 64; z <= 76; z += 2.6) {
    addBox(g, 0.75, 2, 1.6, -29.2, 1, z, 5200486, 0.55, 0.35);
    collision.addBox(-29.2, z, 0.9, 1.6, "pol_cabinet");
  }
  addWall(g, collision, 12, 65.5, 0.28, 7, 3.2, intWallMat, "pol_int_w1");
  addWall(g, collision, 12, 74.5, 0.28, 5, 3.2, intWallMat, "pol_int_w2");
  addWall(g, collision, 20, 62, 16, 0.28, 3.2, intWallMat, "pol_int_n");
  addWall(g, collision, 20, 69, 16, 0.28, 3.2, intWallMat, "pol_int_m");
  addWall(g, collision, 20, 76, 16, 0.28, 3.2, intWallMat, "pol_int_s");
  for (let i = 0; i < 2; i++) {
    const iz = 65.5 + i * 7;
    addSignboard(g, 20, 3.4, iz - 3.3, 4.4, 0.55, `\u0414\u041E\u041F\u0420\u041E\u0421\u041D\u0410\u042F ${i + 1}`, "", "#263a52");
    addBox(g, 2, 0.08, 1.1, 20, 0.76, iz, 10134704, 0.4, 0.5);
    addBox(g, 1.8, 0.74, 0.1, 20, 0.37, iz, 6055536, 0.5, 0.5);
    addBox(g, 0.48, 0.46, 0.48, 20, 0.23, iz - 0.95, 3884111, 0.7);
    addBox(g, 0.48, 0.46, 0.48, 20, 0.23, iz + 0.95, 3884111, 0.7);
    collision.addBox(20, iz, 2.2, 1.4, "pol_int_table");
    staff.push({ x: 18.2, z: iz, yaw: Math.PI / 2, role: "police", id: `pol_int_${i}` });
  }
  addWall(g, collision, -11, 79, 32, 0.28, 3.2, intWallMat, "pol_adm_n");
  addWall(g, collision, -11, 84.5, 0.28, 11, 3.2, intWallMat, "pol_adm_mid");
  addSignboard(g, -20.5, 3.4, 78.8, 5.4, 0.55, "\u041A\u0410\u0411\u0418\u041D\u0415\u0422 \u041D\u0410\u0427\u0410\u041B\u042C\u041D\u0418\u041A\u0410", "", "#1a3558");
  addSignboard(g, -1.5, 3.4, 78.8, 5.4, 0.55, "\u0421\u041B\u0415\u0414\u0421\u0422\u0412\u0415\u041D\u041D\u042B\u0419 \u041E\u0422\u0414\u0415\u041B", "", "#1a3558");
  addDeskWithPC(g, -20.5, 85, 0, 7360825, 2911644);
  addBookshelf(g, -20.5, 89.2, 0, 4);
  addDeskWithPC(g, -4, 85, 0, 8030102, 2911644);
  addDeskWithPC(g, 1.5, 85, 0, 8030102, 2911644);
  staff.push({ x: -20.5, z: 86, yaw: Math.PI, role: "police", id: "pol_chief" });
  staff.push({ x: -4, z: 86, yaw: Math.PI, role: "police", id: "pol_inv_1" });
  addWall(g, collision, 20, 84.5, 0.26, 11, 3.2, intWallMat, "pol_cell_mid");
  for (let bx = 12.6; bx <= 27.4; bx += 0.55) {
    addCylinder(g, 0.035, 0.035, 3, bx, 1.5, 79.2, 4410196, 0.35, 0.75);
  }
  collision.addBox(20, 79.2, 16, 0.5, "pol_cell_bars");
  addBox(g, 2.1, 0.45, 0.9, 15.5, 0.225, 87.5, 5661038, 0.75);
  addBox(g, 2.1, 0.45, 0.9, 24.5, 0.225, 87.5, 5661038, 0.75);
  if (vehicles.sedan) {
    const patrol = vehicles.sedan.clone(true);
    patrol.position.set(-16, 0, 49);
    patrol.rotation.y = Math.PI / 2;
    patrol.traverse((o) => {
      const m = o;
      if (m.isMesh && m.material) {
        const mat = m.material;
        if (mat.name === "CarPaint") {
          const cloned = mat.clone();
          cloned.color.setHex(15791352);
          m.material = cloned;
        }
      }
    });
    addBox(patrol, 0.55, 0.14, 0.2, -0.28, 1.52, 0, 1929184, 0.2, 0.2);
    addBox(patrol, 0.55, 0.14, 0.2, 0.28, 1.52, 0, 14036526, 0.2, 0.2);
    g.add(patrol);
    collision.addBox(-16, 49, 4.6, 2.1, "pol_car");
  }
}
function buildStateUniversity(root, collision, textures, staff, pottedTreeTemplate) {
  const g = new THREE15.Group();
  g.name = "StateUniversity";
  root.add(g);
  const cx = 20;
  const cz = -82;
  const w = 128;
  const d = 56;
  const wallH = 4.3;
  const wallT = 0.55;
  const floorPbr = clonePBRSet(textures, "terrazzo", 32, 14);
  const floorMat = new THREE15.MeshStandardMaterial({
    map: floorPbr.map,
    normalMap: floorPbr.normalMap,
    roughnessMap: floorPbr.roughnessMap,
    color: 15130836,
    roughness: 0.44
  });
  const floor = new THREE15.Mesh(new THREE15.PlaneGeometry(w, d), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(cx, 5e-3, cz);
  floor.receiveShadow = true;
  g.add(floor);
  const woodPbr = clonePBRSet(textures, "wood", 8, 6);
  const woodFloorMat = new THREE15.MeshStandardMaterial({
    map: woodPbr.map,
    normalMap: woodPbr.normalMap,
    roughnessMap: woodPbr.roughnessMap,
    color: 13215874,
    roughness: 0.55
  });
  const rectorFloor = new THREE15.Mesh(new THREE15.PlaneGeometry(24, 18), woodFloorMat);
  rectorFloor.rotation.x = -Math.PI / 2;
  rectorFloor.position.set(20, 0.01, -101);
  rectorFloor.receiveShadow = true;
  g.add(rectorFloor);
  const libFloor = new THREE15.Mesh(new THREE15.PlaneGeometry(30, 22), woodFloorMat);
  libFloor.rotation.x = -Math.PI / 2;
  libFloor.position.set(69, 0.01, -99);
  libFloor.receiveShadow = true;
  g.add(libFloor);
  const extWallMat = new THREE15.MeshStandardMaterial({ color: 14076600, roughness: 0.78 });
  const intWallMat = new THREE15.MeshStandardMaterial({ color: 15394009, roughness: 0.76 });
  addWall(g, collision, -15, -54, 58, wallT, wallH, extWallMat, "uni_s1");
  addWall(g, collision, 55, -54, 58, wallT, wallH, extWallMat, "uni_s2");
  addWall(g, collision, cx, -110, w, wallT, wallH, extWallMat, "uni_n");
  addWall(g, collision, -44, cz, wallT, d, wallH, extWallMat, "uni_w");
  addWall(g, collision, 84, cz, wallT, d, wallH, extWallMat, "uni_e");
  for (const colX of [12.5, 15.2, 24.8, 27.5]) {
    addCylinder(g, 0.42, 0.48, wallH + 0.6, colX, (wallH + 0.6) * 0.5, -52.8, 15394010, 0.65);
    collision.addBox(colX, -52.8, 1, 1, "uni_col");
  }
  addSignboard(g, 20, wallH + 1.05, -52.5, 19, 1.45, "\u0413\u041E\u0421\u0423\u0414\u0410\u0420\u0421\u0422\u0412\u0415\u041D\u041D\u042B\u0419 \u0423\u041D\u0418\u0412\u0415\u0420\u0421\u0418\u0422\u0415\u0422", "\u041D\u0410\u0423\u041A\u0410 \u2022 \u041E\u0411\u0420\u0410\u0417\u041E\u0412\u0410\u041D\u0418\u0415 \u2022 \u0418\u041D\u041D\u041E\u0412\u0410\u0426\u0418\u0418", "#263f5c");
  for (const px of [-14, 10, 30, 56]) {
    addWall(g, collision, px, -65.5, 0.28, 23, 3.4, intWallMat, `uni_sw_${px}`);
  }
  for (const [segX, segW] of [[-35, 18], [-20, 4], [-7, 14], [6, 8], [37, 14], [52, 8], [64, 16], [80, 8]]) {
    addWall(g, collision, segX, -77, segW, 0.28, 3.4, intWallMat, `uni_sn_${segX}`);
  }
  for (const px of [-14, 8, 32, 54]) {
    addWall(g, collision, px, -98.5, 0.28, 23, 3.4, intWallMat, `uni_nw_${px}`);
  }
  for (const [segX, segW] of [[-35, 18], [-20, 4], [-7, 14], [5, 6], [12, 8], [28, 8], [38, 12], [51, 6], [62, 16], [80, 8]]) {
    addWall(g, collision, segX, -87, segW, 0.28, 3.4, intWallMat, `uni_ns_${segX}`);
  }
  addSignboard(g, -29, 3.6, -76.8, 7.6, 0.65, "\u0424\u0410\u041A\u0423\u041B\u042C\u0422\u0415\u0422 \u0424\u0418\u0417\u0418\u041A\u0418", "\u041B\u0415\u041A\u0426\u0418\u041E\u041D\u041D\u0410\u042F \u0410\u0423\u0414\u0418\u0422\u041E\u0420\u0418\u042F", "#284a6b");
  const physTex = createChalkboardTexture("\u041A\u0412\u0410\u041D\u0422\u041E\u0412\u0410\u042F \u041C\u0415\u0425\u0410\u041D\u0418\u041A\u0410", ["E = mc\xB2   |   i\u0127 \u2202\u03C8/\u2202t = \u0124\u03C8", "F = ma    |   \u2207 \xD7 E = -\u2202B/\u2202t", "\u03BB = h / p |   \u0394x\xB7\u0394p \u2265 \u0127/2"]);
  const physBoard = new THREE15.Mesh(new THREE15.PlaneGeometry(6.8, 2.2), new THREE15.MeshStandardMaterial({ map: physTex, roughness: 0.7 }));
  physBoard.position.set(-29, 2, -54.4);
  physBoard.rotation.y = Math.PI;
  g.add(physBoard);
  addBox(g, 1.4, 1.1, 0.8, -29, 0.55, -57.2, 7032632, 0.7);
  staff.push({ x: -29, z: -56.2, yaw: Math.PI, role: "professor", id: "uni_prof_phys" });
  for (let r = 0; r < 4; r++) {
    const rz = -61.5 - r * 3.4;
    for (const bx of [-36, -22]) {
      addBox(g, 10.5, 0.76, 0.75, bx, 0.38, rz, 10255192, 0.68);
      addBox(g, 10.5, 0.44, 0.42, bx, 0.22, rz - 0.75, 3885401, 0.75);
      collision.addBox(bx, rz, 10.5, 1.2, "uni_lec_desk");
    }
    staff.push({ x: -35 + r * 3.5, z: rz - 0.75, yaw: 0, role: "student", id: `uni_stu_p_${r}` });
    staff.push({ x: -23 + r * 2.2, z: rz - 0.75, yaw: 0, role: "student", id: `uni_stu_p2_${r}` });
  }
  addSignboard(g, -2, 3.6, -76.8, 7.6, 0.65, "\u041B\u0410\u0411\u041E\u0420\u0410\u0422\u041E\u0420\u0418\u042F \u0420\u041E\u0411\u041E\u0422\u041E\u0422\u0415\u0425\u041D\u0418\u041A\u0418", "\u0418\u041D\u0416\u0415\u041D\u0415\u0420\u041D\u042B\u0419 \u0424\u0410\u041A\u0423\u041B\u042C\u0422\u0415\u0422", "#2c5b6e");
  for (const bx of [-9, 4]) {
    for (const bz of [-60, -68]) {
      addBox(g, 5.2, 0.86, 1.6, bx, 0.43, bz, 7239810, 0.55, 0.25);
      addBox(g, 0.55, 0.38, 0.4, bx - 1.4, 1.05, bz, 2766402, 0.4);
      addBox(g, 0.38, 0.24, 0.04, bx - 1.4, 1.07, bz + 0.21, 3590010, 0.2);
      addCylinder(g, 0.22, 0.28, 0.16, bx + 1.1, 0.94, bz, 13073700, 0.4, 0.4);
      addBox(g, 0.14, 0.75, 0.14, bx + 1.1, 1.32, bz, 13930026, 0.4, 0.4);
      collision.addBox(bx, bz, 5.4, 1.8, "uni_lab_bench");
    }
  }
  staff.push({ x: -9, z: -61.6, yaw: 0, role: "professor", id: "uni_prof_eng" });
  staff.push({ x: 4, z: -69.6, yaw: 0, role: "student", id: "uni_stu_eng_1" });
  addSignboard(g, 43, 3.6, -76.8, 7.8, 0.65, "\u0424\u0410\u041A\u0423\u041B\u042C\u0422\u0415\u0422 \u0418\u041D\u0424\u041E\u0420\u041C\u0410\u0422\u0418\u041A\u0418", "\u041A\u041E\u041C\u041F\u042C\u042E\u0422\u0415\u0420\u041D\u042B\u0419 \u041A\u041B\u0410\u0421\u0421", "#264d73");
  for (let r = 0; r < 3; r++) {
    for (let c2 = 0; c2 < 4; c2++) {
      const dx = 34.5 + c2 * 5.6;
      const dz = -59.5 - r * 5.2;
      addDeskWithPC(g, dx, dz, Math.PI, 13946823, 2523832);
      collision.addBox(dx, dz, 1.6, 1, "uni_pc_desk");
      if ((r + c2) % 2 === 0) {
        staff.push({ x: dx, z: dz - 0.8, yaw: 0, role: "student", id: `uni_stu_cs_${r}_${c2}` });
      }
    }
  }
  for (const sz of [-58, -62, -66]) {
    addBox(g, 0.9, 2.2, 1.1, 55.1, 1.1, sz, 2304304, 0.45, 0.5);
    addBox(g, 0.04, 1.8, 0.8, 54.63, 1.1, sz, 2926696, 0.3);
  }
  addSignboard(g, 70, 3.6, -76.8, 7.6, 0.65, "\u0410\u0420\u0425\u0418\u0422\u0415\u041A\u0422\u0423\u0420\u041D\u042B\u0419 \u0424\u0410\u041A\u0423\u041B\u042C\u0422\u0415\u0422", "\u041F\u0420\u041E\u0415\u041A\u0422\u041D\u0410\u042F \u041C\u0410\u0421\u0422\u0415\u0420\u0421\u041A\u0410\u042F", "#6e4e35");
  for (const dx of [62, 70, 78]) {
    for (const dz of [-60, -68]) {
      const top = new THREE15.Mesh(
        new THREE15.BoxGeometry(2.2, 0.08, 1.35),
        new THREE15.MeshStandardMaterial({ color: 15460060, roughness: 0.55 })
      );
      top.position.set(dx, 0.96, dz);
      top.rotation.x = 0.22;
      top.castShadow = true;
      g.add(top);
      addBox(g, 2, 0.88, 0.9, dx, 0.44, dz, 6055021, 0.5, 0.3);
      collision.addBox(dx, dz, 2.3, 1.4, "uni_draft");
    }
  }
  addBox(g, 3.2, 0.85, 2.2, 70, 0.425, -64, 3884111, 0.5);
  addBox(g, 2.8, 0.08, 1.8, 70, 0.89, -64, 14213076, 0.7);
  addBox(g, 0.7, 0.55, 0.7, 69.5, 1.2, -64, 15920612, 0.5);
  addCylinder(g, 0.28, 0.32, 0.85, 70.6, 1.35, -64, 15262424, 0.5);
  staff.push({ x: 65, z: -64, yaw: Math.PI / 2, role: "professor", id: "uni_prof_arch" });
  staff.push({ x: 75, z: -64, yaw: -Math.PI / 2, role: "student", id: "uni_stu_arch" });
  addSignboard(g, -29, 3.6, -87.2, 7.6, 0.65, "\u0425\u0418\u041C\u0418\u0427\u0415\u0421\u041A\u0418\u0419 \u0424\u0410\u041A\u0423\u041B\u042C\u0422\u0415\u0422", "\u041B\u0410\u0411\u041E\u0420\u0410\u0422\u041E\u0420\u0418\u042F \u0425\u0418\u041C\u0418\u0418", "#1f6b56", "#ffffff", Math.PI);
  for (const bx of [-36, -22]) {
    for (const bz of [-94, -102]) {
      addBox(g, 7.2, 0.9, 1.7, bx, 0.45, bz, 2897213, 0.4);
      addBox(g, 7, 0.14, 1.5, bx, 0.95, bz, 15265264, 0.35);
      for (let f = -2.4; f <= 2.4; f += 1.2) {
        const fc = f < 0 ? 3711928 : f === 0 ? 13932085 : 5417067;
        addCylinder(g, 0.05, 0.14, 0.28, bx + f, 1.15, bz, fc, 0.2, 0.1);
      }
      collision.addBox(bx, bz, 7.3, 1.8, "uni_chem");
    }
  }
  staff.push({ x: -36, z: -96, yaw: 0, role: "lab", id: "uni_chem_prof" });
  staff.push({ x: -22, z: -104, yaw: Math.PI, role: "student", id: "uni_chem_stu" });
  addSignboard(g, -3, 3.6, -87.2, 7.4, 0.65, "\u0411\u0418\u041E\u041B\u041E\u0413\u0418\u0427\u0415\u0421\u041A\u0418\u0419 \u0424\u0410\u041A\u0423\u041B\u042C\u0422\u0415\u0422", "\u041C\u0418\u041A\u0420\u041E\u0421\u041A\u041E\u041F\u0418\u042F", "#2b6e44", "#ffffff", Math.PI);
  for (const bz of [-94, -102]) {
    addBox(g, 11, 0.88, 1.6, -3, 0.44, bz, 14213336, 0.5);
    for (const mx of [-6.5, -3, 0.5]) {
      addBox(g, 0.24, 0.06, 0.28, mx, 0.91, bz, 2501942, 0.4);
      addCylinder(g, 0.04, 0.04, 0.36, mx, 1.1, bz - 0.06, 15265008, 0.35, 0.4);
    }
    collision.addBox(-3, bz, 11, 1.7, "uni_bio");
  }
  staff.push({ x: -3, z: -96, yaw: 0, role: "professor", id: "uni_bio_prof" });
  addSignboard(g, 20, 3.6, -87.2, 7.2, 0.65, "\u0420\u0415\u041A\u0422\u041E\u0420\u0410\u0422", "\u041A\u0410\u0411\u0418\u041D\u0415\u0422 \u0420\u0415\u041A\u0422\u041E\u0420\u0410", "#593429", "#ffffff", Math.PI);
  addBox(g, 4.2, 0.82, 1.5, 20, 0.41, -104, 6045227, 0.55);
  addBox(g, 0.9, 1.15, 0.85, 20, 0.575, -106, 3876380, 0.65);
  addBox(g, 6.2, 0.78, 2.2, 20, 0.39, -96, 7031090, 0.55);
  for (const cx2 of [17.8, 20, 22.2]) {
    addBox(g, 0.55, 0.5, 0.55, cx2, 0.25, -94.3, 3877408, 0.7);
    addBox(g, 0.55, 0.5, 0.55, cx2, 0.25, -97.7, 3877408, 0.7);
  }
  addBookshelf(g, 11, -109.2, 0, 4.2);
  addBookshelf(g, 29, -109.2, 0, 4.2);
  collision.addBox(20, -104, 4.4, 1.8, "uni_rector_desk");
  collision.addBox(20, -96, 6.4, 2.4, "uni_rector_conf");
  staff.push({ x: 20, z: -105.6, yaw: 0, role: "professor", id: "uni_rector" });
  addSignboard(g, 43, 3.6, -87.2, 7.6, 0.65, "\u0414\u0415\u041A\u0410\u041D\u0410\u0422 \u0418 \u041F\u0420\u0415\u041F\u041E\u0414\u0410\u0412\u0410\u0422\u0415\u041B\u042C\u0421\u041A\u0410\u042F", "\u0410\u0414\u041C\u0418\u041D\u0418\u0421\u0422\u0420\u0410\u0426\u0418\u042F", "#364d63", "#ffffff", Math.PI);
  addDeskWithPC(g, 37, -94, 0, 10255192, 3832232);
  addDeskWithPC(g, 49, -94, 0, 10255192, 3832232);
  addDeskWithPC(g, 37, -103, 0, 10255192, 3832232);
  addDeskWithPC(g, 49, -103, 0, 10255192, 3832232);
  collision.addBox(37, -94, 1.6, 1, "uni_adm");
  collision.addBox(49, -94, 1.6, 1, "uni_adm");
  collision.addBox(37, -103, 1.6, 1, "uni_adm");
  collision.addBox(49, -103, 1.6, 1, "uni_adm");
  staff.push({ x: 37, z: -93.1, yaw: Math.PI, role: "reception", id: "uni_dean_1" });
  staff.push({ x: 49, z: -102.1, yaw: Math.PI, role: "professor", id: "uni_staff_2" });
  addSignboard(g, 69, 3.6, -87.2, 7.2, 0.65, "\u041D\u0410\u0423\u0427\u041D\u0410\u042F \u0411\u0418\u0411\u041B\u0418\u041E\u0422\u0415\u041A\u0410", "\u0427\u0418\u0422\u0410\u041B\u042C\u041D\u042B\u0419 \u0417\u0410\u041B", "#523b2c", "#ffffff", Math.PI);
  for (let row = 0; row < 3; row++) {
    const bz = -92 - row * 6.5;
    addBookshelf(g, 60, bz, 0, 5.2);
    collision.addBox(60, bz, 5.2, 0.6, "uni_lib_shelf");
    addBox(g, 5, 0.78, 1.5, 74, 0.39, bz, 7558202, 0.6);
    addBox(g, 0.35, 0.25, 0.22, 74, 0.98, bz, 1997384, 0.3);
    collision.addBox(74, bz, 5.1, 1.6, "uni_lib_table");
    staff.push({ x: 74, z: bz + 1.1, yaw: Math.PI, role: "student", id: `uni_lib_stu_${row}` });
  }
  if (pottedTreeTemplate) {
    for (const tx of [-38, -10, 14, 26, 50, 78]) {
      const t = pottedTreeTemplate.clone(true);
      t.position.set(tx, 0, -82);
      t.scale.setScalar(0.8);
      g.add(t);
    }
  }
}

// src/systems/winterConstructionBuilder.ts
import * as THREE16 from "three";
function addFrostedPine(parent, x, z, scale = 1) {
  const g = new THREE16.Group();
  g.position.set(x, 0, z);
  g.scale.setScalar(scale);
  addCylinder(g, 0.16, 0.24, 1.4, 0, 0.7, 0, 5126956, 0.9);
  const foliageMat = new THREE16.MeshStandardMaterial({ color: 2902584, roughness: 0.88 });
  const snowCapMat = new THREE16.MeshStandardMaterial({ color: 15397110, roughness: 0.85 });
  const tiers = [
    { y: 2, r: 1.55, h: 1.9 },
    { y: 3.15, r: 1.2, h: 1.65 },
    { y: 4.15, r: 0.8, h: 1.4 }
  ];
  for (const t of tiers) {
    const cone = new THREE16.Mesh(new THREE16.ConeGeometry(t.r, t.h, 8), foliageMat);
    cone.position.y = t.y;
    cone.castShadow = true;
    cone.receiveShadow = true;
    g.add(cone);
    const cap = new THREE16.Mesh(new THREE16.ConeGeometry(t.r * 0.86, t.h * 0.48, 8), snowCapMat);
    cap.position.y = t.y + t.h * 0.28;
    g.add(cap);
  }
  parent.add(g);
}
function addSnowdrift(parent, x, z, rx, ry, rz) {
  const drift = new THREE16.Mesh(
    new THREE16.SphereGeometry(1, 10, 7, 0, Math.PI * 2, 0, Math.PI * 0.55),
    new THREE16.MeshStandardMaterial({ color: 15331317, roughness: 0.88 })
  );
  drift.scale.set(rx, ry, rz);
  drift.position.set(x, -0.06, z);
  drift.receiveShadow = true;
  parent.add(drift);
}
function buildWheel(parent, x, y, z, radius = 0.52, width = 0.34) {
  const tire = new THREE16.Mesh(
    new THREE16.CylinderGeometry(radius, radius, width, 14),
    new THREE16.MeshStandardMaterial({ color: 1974824, roughness: 0.88 })
  );
  tire.rotation.z = Math.PI / 2;
  tire.position.set(x, y, z);
  tire.castShadow = true;
  parent.add(tire);
  const hub = new THREE16.Mesh(
    new THREE16.CylinderGeometry(radius * 0.5, radius * 0.5, width + 0.04, 10),
    new THREE16.MeshStandardMaterial({ color: 10134702, roughness: 0.4, metalness: 0.6 })
  );
  hub.rotation.z = Math.PI / 2;
  hub.position.set(x, y, z);
  parent.add(hub);
}
function createSnowplowMesh() {
  const g = new THREE16.Group();
  addBox(g, 2.3, 0.55, 6.2, 0, 0.82, 0, 3488837, 0.65, 0.3);
  addBox(g, 2.25, 1.55, 2, 0, 1.85, 1.9, 13921052, 0.42, 0.18);
  addBox(g, 2, 0.72, 0.08, 0, 2.05, 2.91, 3889523, 0.15, 0.4);
  addBox(g, 2.15, 1.15, 3.6, 0, 1.65, -1.1, 13066776, 0.5, 0.2);
  addBox(g, 1.9, 0.35, 3.2, 0, 2.25, -1.1, 13089960, 0.9);
  const plow = new THREE16.Group();
  plow.position.set(0, 0.62, 3.65);
  plow.rotation.y = 0.24;
  addBox(plow, 3.3, 1.05, 0.22, 0, 0, 0, 14261022, 0.45, 0.3);
  addBox(plow, 3.3, 0.18, 0.32, 0, -0.48, 0.08, 2501683, 0.6, 0.5);
  g.add(plow);
  const beaconMat = new THREE16.MeshStandardMaterial({
    color: 16754706,
    emissive: 16747520,
    emissiveIntensity: 1.2,
    roughness: 0.2
  });
  const beacon = new THREE16.Mesh(new THREE16.CylinderGeometry(0.16, 0.18, 0.26, 10), beaconMat);
  beacon.position.set(0, 2.75, 2.1);
  g.add(beacon);
  for (const wz of [-2, -0.4, 2.1]) {
    buildWheel(g, -1.18, 0.52, wz, 0.52, 0.34);
    buildWheel(g, 1.18, 0.52, wz, 0.52, 0.34);
  }
  return { group: g, beacon };
}
function buildWinterAndConstruction(collision, textures) {
  const group = new THREE16.Group();
  group.name = "WinterAndConstructionSystem";
  const staff = [];
  const asphaltPbr = clonePBRSet(textures, "asphalt", 16, 2);
  const roadMat = new THREE16.MeshStandardMaterial({
    map: asphaltPbr.map,
    normalMap: asphaltPbr.normalMap,
    normalScale: new THREE16.Vector2(0.4, 0.4),
    roughnessMap: asphaltPbr.roughnessMap,
    color: 6055022,
    roughness: 0.88
  });
  const snowDustMat = new THREE16.MeshStandardMaterial({
    color: 14871282,
    transparent: true,
    opacity: 0.55,
    roughness: 0.92
  });
  const stripeMat = new THREE16.MeshStandardMaterial({ color: 15133938, roughness: 0.72 });
  const ewRoads = [
    { z: -47, x1: -110, x2: 280, w: 9.2 },
    // North Campus Boulevard (Mall/Hospital <-> University)
    { z: 46, x1: -110, x2: 280, w: 9.2 },
    // South Civic Boulevard (Mall/Hospital <-> Police/Gov/Construction)
    { z: 112, x1: -120, x2: 260, w: 10 },
    // South Heritage Promenade Road
    { z: -124, x1: -120, x2: 285, w: 10 }
    // North Heritage Promenade Road
  ];
  for (const r of ewRoads) {
    const len = r.x2 - r.x1;
    const midX = (r.x1 + r.x2) * 0.5;
    const mesh = new THREE16.Mesh(new THREE16.PlaneGeometry(len, r.w), roadMat);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(midX, -0.04, r.z);
    mesh.receiveShadow = true;
    group.add(mesh);
    for (const edgeOff of [-r.w * 0.38, r.w * 0.38]) {
      const dust = new THREE16.Mesh(new THREE16.PlaneGeometry(len, 1.5), snowDustMat);
      dust.rotation.x = -Math.PI / 2;
      dust.position.set(midX, -0.032, r.z + edgeOff);
      group.add(dust);
    }
    for (let x = r.x1 + 4; x < r.x2 - 4; x += 7) {
      const dash = new THREE16.Mesh(new THREE16.PlaneGeometry(3, 0.18), stripeMat);
      dash.rotation.x = -Math.PI / 2;
      dash.position.set(x, -0.028, r.z);
      group.add(dash);
    }
  }
  for (const nsX of [-92, 34, 102, 266]) {
    const nsRoad = new THREE16.Mesh(new THREE16.PlaneGeometry(8.8, 250), roadMat);
    nsRoad.rotation.x = -Math.PI / 2;
    nsRoad.position.set(nsX, -0.042, -5);
    nsRoad.receiveShadow = true;
    group.add(nsRoad);
  }
  const pinePositions = [
    [-88, 38, 1.1],
    [-88, -38, 1.15],
    [-36, 54, 1],
    [-36, 86, 1.1],
    [35, 54, 0.95],
    [35, 86, 1.05],
    [99, 54, 1],
    [99, 86, 1.1],
    [-52, -58, 1.15],
    [-52, -98, 1.2],
    [90, -58, 1.1],
    [90, -98, 1.15],
    [224, 58, 1.1],
    [224, 96, 1.2],
    [-102, 120, 1.2],
    [238, 120, 1.15],
    [-104, -132, 1.25],
    [278, -132, 1.2]
  ];
  for (const [px, pz, sc] of pinePositions) {
    addFrostedPine(group, px, pz, sc);
  }
  for (const [dx, dz, rx, ry, rz] of [
    [-14, 41.8, 3.2, 0.55, 1.4],
    [14, 41.8, 3.4, 0.5, 1.3],
    [52, 50.6, 2.8, 0.48, 1.1],
    [86, 50.6, 3, 0.52, 1.2],
    [-18, 50.6, 2.6, 0.45, 1.1],
    [16, 50.6, 2.9, 0.5, 1.1],
    [2, -52.2, 3.4, 0.55, 1.3],
    [38, -52.2, 3.2, 0.5, 1.3],
    [76, 34.5, 3.2, 0.52, 1.3],
    [134, 34.5, 3, 0.48, 1.2]
  ]) {
    addSnowdrift(group, dx, dz, rx, ry, rz);
  }
  const czGroup = new THREE16.Group();
  czGroup.name = "RoadConstructionZone";
  group.add(czGroup);
  const gravelMat = new THREE16.MeshStandardMaterial({ color: 8156524, roughness: 0.94 });
  const workbed = new THREE16.Mesh(new THREE16.PlaneGeometry(106, 46), gravelMat);
  workbed.rotation.x = -Math.PI / 2;
  workbed.position.set(163, -0.02, 77);
  workbed.receiveShadow = true;
  czGroup.add(workbed);
  const freshAsphalt = new THREE16.Mesh(
    new THREE16.PlaneGeometry(76, 11),
    new THREE16.MeshStandardMaterial({ color: 2501168, roughness: 0.72 })
  );
  freshAsphalt.rotation.x = -Math.PI / 2;
  freshAsphalt.position.set(152, -5e-3, 86);
  freshAsphalt.receiveShadow = true;
  czGroup.add(freshAsphalt);
  const cSignTex = createSignTexture("\u0414\u041E\u0420\u041E\u0416\u041D\u042B\u0415 \u0420\u0410\u0411\u041E\u0422\u042B", "#c97a16", "#181e24", "\u0421\u0422\u0420\u041E\u0418\u0422\u0415\u041B\u042C\u0421\u0422\u0412\u041E \u041C\u0410\u0413\u0418\u0421\u0422\u0420\u0410\u041B\u0418");
  const cSign = new THREE16.Mesh(
    new THREE16.BoxGeometry(8.6, 1.4, 0.16),
    new THREE16.MeshStandardMaterial({ map: cSignTex, roughness: 0.4 })
  );
  cSign.position.set(116, 2.4, 54);
  czGroup.add(cSign);
  addCylinder(czGroup, 0.08, 0.08, 2.4, 112.5, 1.2, 54, 3883594, 0.5, 0.5);
  addCylinder(czGroup, 0.08, 0.08, 2.4, 119.5, 1.2, 54, 3883594, 0.5, 0.5);
  for (let bx = 112; bx <= 212; bx += 8) {
    const cone = new THREE16.Mesh(
      new THREE16.ConeGeometry(0.24, 0.68, 8),
      new THREE16.MeshStandardMaterial({ color: 15229210, roughness: 0.45 })
    );
    cone.position.set(bx, 0.34, 54.5);
    czGroup.add(cone);
    addBox(czGroup, 0.52, 0.06, 0.52, bx, 0.03, 54.5, 2501427, 0.7);
  }
  for (let bx = 116; bx <= 208; bx += 12) {
    addBox(czGroup, 2.6, 0.95, 0.14, bx, 0.55, 98.5, 14238758, 0.55);
    addBox(czGroup, 0.6, 0.95, 0.16, bx, 0.55, 98.5, 15922423, 0.55);
  }
  addSphere(czGroup, 3.2, 128, 0.2, 65, 8879472, 0.95);
  addSphere(czGroup, 2.5, 134, 0.1, 63, 8024421, 0.95);
  for (let p = 0; p < 3; p++) {
    const pipe = new THREE16.Mesh(
      new THREE16.CylinderGeometry(0.65, 0.65, 4.2, 14),
      new THREE16.MeshStandardMaterial({ color: 10133670, roughness: 0.85 })
    );
    pipe.rotation.z = Math.PI / 2;
    pipe.position.set(198, 0.65, 62 + p * 1.45);
    pipe.castShadow = true;
    czGroup.add(pipe);
  }
  collision.addBox(198, 63.5, 4.5, 4.6, "const_pipes");
  const excavator = new THREE16.Group();
  excavator.position.set(136, 0, 72);
  addBox(excavator, 0.75, 0.75, 4.4, -1.25, 0.38, 0, 2435632, 0.85);
  addBox(excavator, 0.75, 0.75, 4.4, 1.25, 0.38, 0, 2435632, 0.85);
  addBox(excavator, 2.2, 0.45, 3.4, 0, 0.55, 0, 3488836, 0.6);
  const excTurret = new THREE16.Group();
  excTurret.position.set(0, 0.85, 0);
  addBox(excTurret, 2.5, 1.1, 3.4, 0, 0.55, -0.3, 13933594, 0.42, 0.22);
  addBox(excTurret, 1.15, 1.45, 1.65, -0.65, 1.25, 0.45, 13933594, 0.4);
  addBox(excTurret, 1.05, 0.9, 1.45, -0.65, 1.35, 0.5, 3824245, 0.15, 0.4);
  const excBoom = new THREE16.Group();
  excBoom.position.set(0.55, 0.9, 0.9);
  addBox(excBoom, 0.42, 0.48, 4.2, 0, 1.1, 1.7, 13933594, 0.42, 0.25);
  const excStick = new THREE16.Group();
  excStick.position.set(0, 1.85, 3.6);
  addBox(excStick, 0.34, 2.8, 0.36, 0, -1.2, 0.25, 13078550, 0.45, 0.25);
  addBox(excStick, 1.05, 0.75, 0.95, 0, -2.55, 0.45, 2896442, 0.5, 0.5);
  excBoom.add(excStick);
  excTurret.add(excBoom);
  excavator.add(excTurret);
  czGroup.add(excavator);
  collision.addBox(136, 72, 4.2, 5.2, "const_excavator");
  const bulldozer = new THREE16.Group();
  bulldozer.position.set(154, 0, 67);
  addBox(bulldozer, 0.72, 0.85, 4.2, -1.35, 0.425, 0, 2304046, 0.88);
  addBox(bulldozer, 0.72, 0.85, 4.2, 1.35, 0.425, 0, 2304046, 0.88);
  addBox(bulldozer, 2.1, 1.15, 3.6, 0, 1.15, -0.2, 13603863, 0.45, 0.2);
  addBox(bulldozer, 1.65, 1.35, 1.65, 0, 2.25, -0.7, 2896957, 0.45);
  addBox(bulldozer, 1.75, 0.12, 1.75, 0, 2.95, -0.7, 13603863, 0.45);
  addBox(bulldozer, 3.9, 1.25, 0.35, 0, 0.68, 2.55, 13933594, 0.45, 0.35);
  addBox(bulldozer, 0.22, 0.22, 1.8, -1.3, 0.55, 1.6, 3883594, 0.5, 0.5);
  addBox(bulldozer, 0.22, 0.22, 1.8, 1.3, 0.55, 1.6, 3883594, 0.5, 0.5);
  czGroup.add(bulldozer);
  collision.addBox(154, 67, 4.4, 5.6, "const_bulldozer");
  const paver = new THREE16.Group();
  paver.position.set(148, 0, 86);
  paver.rotation.y = Math.PI / 2;
  addBox(paver, 2.6, 0.9, 5.6, 0, 0.75, 0, 13204246, 0.48, 0.22);
  addBox(paver, 3.1, 0.85, 2.1, 0, 1.05, 2.1, 2961976, 0.75);
  addBox(paver, 2.7, 0.35, 1.8, 0, 1.38, 2.1, 1711394, 0.85);
  addBox(paver, 2.2, 0.12, 2, 0, 2.75, -0.8, 15265266, 0.5);
  addCylinder(paver, 0.06, 0.06, 1.6, -0.95, 1.95, -0.8, 2501683, 0.5, 0.5);
  addCylinder(paver, 0.06, 0.06, 1.6, 0.95, 1.95, -0.8, 2501683, 0.5, 0.5);
  addBox(paver, 4.6, 0.55, 0.9, 0, 0.35, -3.1, 3488836, 0.6, 0.35);
  czGroup.add(paver);
  collision.addBox(148, 86, 6.8, 4.6, "const_paver");
  const roller = new THREE16.Group();
  roller.position.set(174, 0, 86);
  roller.rotation.y = Math.PI / 2;
  const drum = new THREE16.Mesh(
    new THREE16.CylinderGeometry(0.72, 0.72, 2.35, 16),
    new THREE16.MeshStandardMaterial({ color: 6055022, roughness: 0.35, metalness: 0.65 })
  );
  drum.rotation.z = Math.PI / 2;
  drum.position.set(0, 0.72, 1.75);
  drum.castShadow = true;
  roller.add(drum);
  addBox(roller, 1.9, 1.1, 2.8, 0, 1.15, -0.7, 13933594, 0.42, 0.2);
  addBox(roller, 1.55, 1.25, 1.4, 0, 2.25, -0.4, 3029060, 0.35);
  addBox(roller, 1.68, 0.12, 1.55, 0, 2.9, -0.4, 13933594, 0.42);
  buildWheel(roller, -0.98, 0.62, -1.45, 0.62, 0.42);
  buildWheel(roller, 0.98, 0.62, -1.45, 0.62, 0.42);
  czGroup.add(roller);
  collision.addBox(174, 86, 5.2, 2.8, "const_roller");
  const grader = new THREE16.Group();
  grader.position.set(176, 0, 70);
  grader.rotation.y = -Math.PI / 2;
  addBox(grader, 0.55, 0.48, 6.8, 0, 1.35, 0.4, 13603863, 0.45, 0.25);
  addBox(grader, 1.85, 1.2, 2.6, 0, 1.25, -2.2, 13603863, 0.45, 0.2);
  addBox(grader, 1.5, 1.35, 1.5, 0, 2.35, -1.1, 3492704, 0.25, 0.3);
  addBox(grader, 1.65, 0.12, 1.65, 0, 3.05, -1.1, 13603863, 0.42);
  const gBlade = new THREE16.Mesh(
    new THREE16.BoxGeometry(3.4, 0.58, 0.18),
    new THREE16.MeshStandardMaterial({ color: 3488837, roughness: 0.45, metalness: 0.55 })
  );
  gBlade.position.set(0, 0.38, 1.1);
  gBlade.rotation.y = 0.42;
  grader.add(gBlade);
  for (const wz of [-2.8, -1.4, 3.2]) {
    buildWheel(grader, -1.05, 0.56, wz, 0.56, 0.35);
    buildWheel(grader, 1.05, 0.56, wz, 0.56, 0.35);
  }
  czGroup.add(grader);
  collision.addBox(176, 70, 7.6, 3.4, "const_grader");
  const dumpConfigs = [
    { x: 124, z: 86, rotY: Math.PI / 2, tilted: true },
    { x: 202, z: 78, rotY: -Math.PI * 0.65, tilted: false }
  ];
  for (let i = 0; i < dumpConfigs.length; i++) {
    const dc = dumpConfigs[i];
    const truck = new THREE16.Group();
    truck.position.set(dc.x, 0, dc.z);
    truck.rotation.y = dc.rotY;
    addBox(truck, 2.35, 0.5, 6.8, 0, 0.82, 0, 2962235, 0.7);
    addBox(truck, 2.3, 1.65, 2.1, 0, 1.9, 2.2, i === 0 ? 13193764 : 2909073, 0.42, 0.2);
    addBox(truck, 2.05, 0.72, 0.08, 0, 2.12, 3.26, 3692658, 0.18, 0.4);
    const bed = new THREE16.Group();
    bed.position.set(0, 1.15, -2.9);
    if (dc.tilted) bed.rotation.x = -0.36;
    addBox(bed, 2.35, 1.25, 4.2, 0, 0.62, 2, 13933594, 0.5, 0.25);
    addBox(bed, 2.05, 0.45, 3.6, 0, 1.32, 2, 7235164, 0.95);
    truck.add(bed);
    for (const wz of [-2.4, -0.9, 2.3]) {
      buildWheel(truck, -1.2, 0.55, wz, 0.55, 0.38);
      buildWheel(truck, 1.2, 0.55, wz, 0.55, 0.38);
    }
    czGroup.add(truck);
    collision.addBox(dc.x, dc.z, 6.2, 3.2, `const_dump_${i}`);
  }
  for (const [wx, wz, wyaw, id] of [
    [131, 76, 0.5, "const_w1"],
    [144, 78, 1.2, "const_w2"],
    [164, 80, -0.8, "const_w3"],
    [186, 75, -1.5, "const_w4"],
    [194, 88, 2.2, "const_w5"]
  ]) {
    staff.push({ x: wx, z: wz, yaw: wyaw, role: "construction", id });
  }
  const snowplows = [];
  const plowRoutes = [
    { axis: "x", min: -80, max: 240, fixed: -47, start: -20, speed: 6.8 },
    { axis: "x", min: -80, max: 100, fixed: 46, start: 40, speed: 6.2 },
    { axis: "z", min: -42, max: 42, fixed: 61.2, start: -18, speed: 5.2 }
  ];
  for (const pr of plowRoutes) {
    const { group: pGroup, beacon } = createSnowplowMesh();
    group.add(pGroup);
    snowplows.push({
      group: pGroup,
      beacon,
      axis: pr.axis,
      minPos: pr.min,
      maxPos: pr.max,
      fixedCoord: pr.fixed,
      pos: pr.start,
      dir: 1,
      speed: pr.speed
    });
  }
  const shovelSpots = [
    [-9.5, 42.5, 0.3, "shoveler_mall_w"],
    [9.5, 42.5, -0.3, "shoveler_mall_e"],
    [56, 50.2, 0.2, "shoveler_gov_1"],
    [82, 50.2, -0.4, "shoveler_gov_2"],
    [-8, 50.2, 0.5, "shoveler_pol_1"],
    [10, -51.5, Math.PI - 0.3, "shoveler_uni_1"],
    [30, -51.5, Math.PI + 0.3, "shoveler_uni_2"],
    [66, 22, -Math.PI / 2, "shoveler_hosp_1"]
  ];
  for (const [sx, sz, syaw, id] of shovelSpots) {
    staff.push({ x: sx, z: sz, yaw: syaw, role: "shoveler", id });
  }
  const snowCount = 950;
  const snowPos = new Float32Array(snowCount * 3);
  const snowVel = new Float32Array(snowCount * 2);
  const snowSpan = 110;
  const snowHeight = 36;
  for (let i = 0; i < snowCount; i++) {
    snowPos[i * 3] = (Math.random() - 0.5) * snowSpan;
    snowPos[i * 3 + 1] = Math.random() * snowHeight;
    snowPos[i * 3 + 2] = (Math.random() - 0.5) * snowSpan;
    snowVel[i * 2] = 1.6 + Math.random() * 1.4;
    snowVel[i * 2 + 1] = Math.random() * Math.PI * 2;
  }
  const snowGeo = new THREE16.BufferGeometry();
  snowGeo.setAttribute("position", new THREE16.BufferAttribute(snowPos, 3));
  const snowMat = new THREE16.PointsMaterial({
    color: 16777215,
    size: 0.24,
    transparent: true,
    opacity: 0.78,
    depthWrite: false
  });
  const snowPoints = new THREE16.Points(snowGeo, snowMat);
  snowPoints.frustumCulled = false;
  group.add(snowPoints);
  let animTime = 0;
  function update(dt, playerX, playerZ) {
    animTime += dt;
    excTurret.rotation.y = Math.sin(animTime * 0.55) * 0.65;
    excBoom.rotation.x = -0.15 + Math.sin(animTime * 1.1) * 0.22;
    excStick.rotation.x = 0.25 + Math.cos(animTime * 1.1) * 0.35;
    bulldozer.position.z = 67 + Math.sin(animTime * 0.45) * 2.2;
    roller.position.x = 174 + Math.sin(animTime * 0.5) * 7.5;
    const beaconPulse = 0.6 + 0.9 * (0.5 + 0.5 * Math.sin(animTime * 12));
    for (const sp of snowplows) {
      sp.pos += sp.dir * sp.speed * dt;
      if (sp.pos > sp.maxPos) {
        sp.pos = sp.maxPos;
        sp.dir = -1;
      } else if (sp.pos < sp.minPos) {
        sp.pos = sp.minPos;
        sp.dir = 1;
      }
      if (sp.axis === "x") {
        sp.group.position.set(sp.pos, 0, sp.fixedCoord + (sp.dir > 0 ? 1.8 : -1.8));
        sp.group.rotation.y = sp.dir > 0 ? Math.PI / 2 : -Math.PI / 2;
      } else {
        sp.group.position.set(sp.fixedCoord + (sp.dir > 0 ? -1.8 : 1.8), 0, sp.pos);
        sp.group.rotation.y = sp.dir > 0 ? 0 : Math.PI;
      }
      const bm = sp.beacon.material;
      bm.emissiveIntensity = beaconPulse;
    }
    snowPoints.visible=!(Math.abs(playerZ)<41 && playerX>-83 && playerX<55);
    if(!snowPoints.visible)return;
    const attr = snowGeo.getAttribute("position");
    const arr = attr.array;
    const half = snowSpan * 0.5;
    for (let i = 0; i < snowCount; i++) {
      let x = arr[i * 3];
      let y = arr[i * 3 + 1];
      let z = arr[i * 3 + 2];
      const fall = snowVel[i * 2];
      const phase = snowVel[i * 2 + 1];
      y -= fall * dt;
      x += Math.sin(animTime * 0.9 + phase) * 0.55 * dt;
      z += Math.cos(animTime * 0.7 + phase) * 0.45 * dt;
      if (y < 0.1) y += snowHeight;
      if (x < playerX - half) x += snowSpan;
      else if (x > playerX + half) x -= snowSpan;
      if (z < playerZ - half) z += snowSpan;
      else if (z > playerZ + half) z -= snowSpan;
      arr[i * 3] = x;
      arr[i * 3 + 1] = y;
      arr[i * 3 + 2] = z;
    }
    attr.needsUpdate = true;
  }
  return { group, staff, update };
}

// src/systems/landmarksBuilder.ts
import * as THREE17 from "three";
function addOnionDome(parent, x, y, z, radius, color, metallic = false) {
  const mat = new THREE17.MeshStandardMaterial({
    color,
    roughness: metallic ? 0.24 : 0.45,
    metalness: metallic ? 0.82 : 0.12
  });
  const bulb = new THREE17.Mesh(new THREE17.SphereGeometry(radius, 16, 12), mat);
  bulb.scale.set(1, 1.15, 1);
  bulb.position.set(x, y + radius * 0.85, z);
  bulb.castShadow = true;
  parent.add(bulb);
  const tip = new THREE17.Mesh(new THREE17.ConeGeometry(radius * 0.78, radius * 1.35, 14), mat);
  tip.position.set(x, y + radius * 2.05, z);
  tip.castShadow = true;
  parent.add(tip);
  const spire = new THREE17.Mesh(
    new THREE17.CylinderGeometry(0.04, 0.08, radius * 0.9, 6),
    new THREE17.MeshStandardMaterial({ color: 14266956, roughness: 0.25, metalness: 0.85 })
  );
  spire.position.set(x, y + radius * 2.95, z);
  parent.add(spire);
}
function addLanternPost(parent, x, z) {
  addCylinder(parent, 0.08, 0.13, 3.6, x, 1.8, z, 2501684, 0.5, 0.6);
  const globe = new THREE17.Mesh(
    new THREE17.SphereGeometry(0.24, 10, 8),
    new THREE17.MeshStandardMaterial({
      color: 16773324,
      emissive: 16765562,
      emissiveIntensity: 0.85,
      roughness: 0.2
    })
  );
  globe.position.set(x, 3.72, z);
  parent.add(globe);
}
function addLandmarkPlaque(parent, x, z, title, subtitle, rotY = 0) {
  const g = new THREE17.Group();
  g.position.set(x, 0, z);
  g.rotation.y = rotY;
  addBox(g, 0.14, 1.5, 0.14, -1.6, 0.75, 0, 2765114, 0.5, 0.5);
  addBox(g, 0.14, 1.5, 0.14, 1.6, 0.75, 0, 2765114, 0.5, 0.5);
  const tex = createSignTexture(title, "#233040", "#f5e8c8", subtitle);
  const face = new THREE17.MeshStandardMaterial({ map: tex, roughness: 0.35 });
  const side = new THREE17.MeshStandardMaterial({ color: 2501942, roughness: 0.5 });
  const board = new THREE17.Mesh(new THREE17.BoxGeometry(4.4, 1.05, 0.12), [
    side,
    side,
    side,
    side,
    face,
    face
  ]);
  board.position.set(0, 1.65, 0);
  g.add(board);
  parent.add(g);
}
function addPlazaBase(parent, x, z, w, d, color = 12959668) {
  const base = new THREE17.Mesh(
    new THREE17.BoxGeometry(w, 0.16, d),
    new THREE17.MeshStandardMaterial({ color, roughness: 0.78 })
  );
  base.position.set(x, 0.02, z);
  base.receiveShadow = true;
  parent.add(base);
}
function buildTenLandmarks(collision, _textures) {
  const group = new THREE17.Group();
  group.name = "TenIconicLandmarks";
  buildGrandImperialPlaza(group, collision, -75, 145);
  buildMultiDomedCathedral(group, collision, -10, 148);
  buildFortifiedCitadel(group, collision, 58, 148);
  buildGrandOperaHouse(group, collision, 128, 148);
  buildCanalsideMosaicChurch(group, collision, 198, 148);
  buildImperialFountainPalace(group, collision, -75, -155);
  buildGrandArtMuseum(group, collision, 5, -155);
  buildSkylineAcademyTower(group, collision, 85, -155);
  buildWhiteGoldCathedral(group, collision, 165, -155);
  buildMonumentOfValor(group, collision, 245, -155);
  return { group };
}
function buildGrandImperialPlaza(root, collision, x, z) {
  const g = new THREE17.Group();
  g.position.set(x, 0, z);
  root.add(g);
  addPlazaBase(g, 0, 0, 44, 36, 9078660);
  const ring = new THREE17.Mesh(
    new THREE17.RingGeometry(7.2, 8.2, 32),
    new THREE17.MeshStandardMaterial({ color: 14077890, roughness: 0.7 })
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.11;
  g.add(ring);
  addBox(g, 5.2, 1.2, 5.2, 0, 0.6, 0, 8210754, 0.55);
  addBox(g, 3.4, 2.2, 3.4, 0, 2.3, 0, 13221808, 0.6);
  const obelisk = new THREE17.Mesh(
    new THREE17.CylinderGeometry(0.45, 1.05, 12.5, 4),
    new THREE17.MeshStandardMaterial({ color: 11035732, roughness: 0.5 })
  );
  obelisk.position.y = 9.6;
  obelisk.rotation.y = Math.PI / 4;
  obelisk.castShadow = true;
  g.add(obelisk);
  addSphere(g, 0.52, 0, 16.1, 0, 14267212, 0.25);
  collision.addBox(x, z, 5.6, 5.6, "lm_plaza_obelisk");
  addBox(g, 34, 6.2, 4.2, 0, 3.1, 14.5, 14472132, 0.72);
  addBox(g, 35, 0.9, 4.8, 0, 6.5, 14.5, 8010548, 0.6);
  for (let cx = -14; cx <= 14; cx += 4) {
    addCylinder(g, 0.34, 0.38, 6, cx, 3, 11.8, 15394010, 0.6);
  }
  collision.addBox(x, z + 14.5, 35, 5.5, "lm_plaza_arcade");
  for (const [lx, lz] of [[-16, -12], [16, -12], [-16, 6], [16, 6]]) {
    addLanternPost(g, lx, lz);
  }
  addLandmarkPlaque(g, -11, -15.5, "GRAND IMPERIAL PLAZA", "HISTORIC CEREMONIAL SQUARE", Math.PI);
}
function buildMultiDomedCathedral(root, collision, x, z) {
  const g = new THREE17.Group();
  g.position.set(x, 0, z);
  root.add(g);
  addPlazaBase(g, 0, 0, 38, 36, 12235946);
  addBox(g, 18, 2.2, 18, 0, 1.1, 2, 12079682, 0.78);
  addBox(g, 18.6, 0.45, 18.6, 0, 2.35, 2, 15394268, 0.65);
  addCylinder(g, 3.1, 3.4, 9, 0, 6.8, 2, 12077628, 0.75);
  addCylinder(g, 2.8, 3.1, 0.6, 0, 11.5, 2, 15657180, 0.65);
  const tent = new THREE17.Mesh(
    new THREE17.ConeGeometry(2.8, 9.2, 8),
    new THREE17.MeshStandardMaterial({ color: 3896146, roughness: 0.55 })
  );
  tent.position.set(0, 16.2, 2);
  tent.castShadow = true;
  g.add(tent);
  addOnionDome(g, 0, 20.6, 2, 1.1, 14464072, true);
  const domeSpecs = [
    [-5.5, 7.6, -3.5, 2.05, 2910364],
    // cobalt blue
    [5.5, 7.6, -3.5, 2.05, 12730420],
    // crimson
    [-5.5, 7.6, 7.5, 2.05, 3111508],
    // emerald green
    [5.5, 7.6, 7.5, 2.05, 13933352],
    // ochre gold
    [0, 6.4, -5.2, 1.55, 9059138],
    // burgundy
    [0, 6.4, 9.2, 1.55, 3437962],
    // teal
    [-7.4, 6.4, 2, 1.55, 13202474],
    // warm amber
    [7.4, 6.4, 2, 1.55, 3698252]
    // forest green
  ];
  for (const [dx, dh, dz, r, col] of domeSpecs) {
    addCylinder(g, r * 0.82, r * 0.92, dh, dx, 2.2 + dh * 0.5, dz, 12867656, 0.75);
    addCylinder(g, r * 0.9, r * 0.9, 0.45, dx, 2.2 + dh, dz, 15657180, 0.6);
    addOnionDome(g, dx, 2.4 + dh, dz, r, col, false);
  }
  collision.addBox(x, z + 2, 19.5, 19.5, "lm_cathedral");
  addLanternPost(g, -13, -12);
  addLanternPost(g, 13, -12);
  addLandmarkPlaque(g, -11, -15, "MULTI-DOMED CATHEDRAL", "MEDIEVAL ONION-DOME SANCTUARY", Math.PI);
}
function buildFortifiedCitadel(root, collision, x, z) {
  const g = new THREE17.Group();
  g.position.set(x, 0, z);
  root.add(g);
  addPlazaBase(g, 0, 0, 44, 36, 12236205);
  const brickMat = new THREE17.MeshStandardMaterial({ color: 10239282, roughness: 0.8 });
  const trimMat = new THREE17.MeshStandardMaterial({ color: 15130579, roughness: 0.65 });
  const roofMat = new THREE17.MeshStandardMaterial({ color: 2909e3, roughness: 0.5 });
  const wall = new THREE17.Mesh(new THREE17.BoxGeometry(36, 7.2, 2.8), brickMat);
  wall.position.set(0, 3.6, 5);
  wall.castShadow = true;
  wall.receiveShadow = true;
  g.add(wall);
  for (let mx = -16.5; mx <= 16.5; mx += 2.2) {
    addBox(g, 1.3, 1.4, 2.9, mx, 7.9, 5, 10239282, 0.8);
  }
  addBox(g, 7.4, 13.5, 7.4, 0, 6.75, 5, 10239282, 0.78);
  addBox(g, 7.9, 0.6, 7.9, 0, 13.6, 5, 15130579, 0.6);
  for (const cz of [1.25, 8.75]) {
    const clock = new THREE17.Mesh(
      new THREE17.CylinderGeometry(1.65, 1.65, 0.14, 20),
      new THREE17.MeshStandardMaterial({ color: 1843754, roughness: 0.4 })
    );
    clock.rotation.x = Math.PI / 2;
    clock.position.set(0, 10.6, cz);
    g.add(clock);
    const rim = new THREE17.Mesh(
      new THREE17.TorusGeometry(1.65, 0.12, 8, 24),
      new THREE17.MeshStandardMaterial({ color: 14267212, roughness: 0.25, metalness: 0.85 })
    );
    rim.position.set(0, 10.6, cz);
    g.add(rim);
  }
  addCylinder(g, 2.8, 3.2, 4.6, 0, 16.2, 5, 15262422, 0.62);
  const spire = new THREE17.Mesh(new THREE17.ConeGeometry(2.9, 8.6, 8), roofMat);
  spire.position.set(0, 22.8, 5);
  spire.castShadow = true;
  g.add(spire);
  addSphere(g, 0.65, 0, 27.6, 5, 13183530, 0.25);
  for (const tx of [-17.5, 17.5]) {
    addBox(g, 5.2, 10.2, 5.2, tx, 5.1, 5, 10239282, 0.8);
    const tRoof = new THREE17.Mesh(new THREE17.ConeGeometry(3.4, 5.2, 4), roofMat);
    tRoof.position.set(tx, 12.8, 5);
    tRoof.rotation.y = Math.PI / 4;
    tRoof.castShadow = true;
    g.add(tRoof);
  }
  collision.addBox(x, z + 5, 41, 8.2, "lm_citadel");
  addLanternPost(g, -14, -10);
  addLanternPost(g, 14, -10);
  addLandmarkPlaque(g, -11, -15, "FORTIFIED CITADEL", "HISTORIC BATTLEMENT WALLS & CLOCK TOWER", Math.PI);
  void trimMat;
}
function buildGrandOperaHouse(root, collision, x, z) {
  const g = new THREE17.Group();
  g.position.set(x, 0, z);
  root.add(g);
  addPlazaBase(g, 0, 0, 44, 36, 13222840);
  addBox(g, 28, 11.5, 20, 0, 5.75, 4, 14865854, 0.68);
  addBox(g, 29, 0.8, 21, 0, 11.8, 4, 13944234, 0.65);
  addBox(g, 19, 1.2, 6.2, 0, 0.6, -7.2, 13616304, 0.72);
  for (let i = 0; i < 8; i++) {
    const cx = -8.4 + i * 2.4;
    addCylinder(g, 0.44, 0.5, 9.6, cx, 6, -9.2, 15920352, 0.58);
  }
  const ped = new THREE17.Mesh(
    new THREE17.ConeGeometry(13.6, 3.6, 3),
    new THREE17.MeshStandardMaterial({ color: 15261128, roughness: 0.65 })
  );
  ped.scale.set(1, 1, 0.3);
  ped.rotation.y = Math.PI;
  ped.position.set(0, 12.6, -7.2);
  ped.castShadow = true;
  g.add(ped);
  addBox(g, 4.8, 1.6, 1.6, 0, 15, -7.4, 5129014, 0.45, 0.65);
  for (let wx = -11; wx <= 11; wx += 4.4) {
    addBox(g, 1.9, 3.8, 0.2, wx, 5.5, -6.05, 2833486, 0.25, 0.3);
  }
  collision.addBox(x, z + 1, 29.5, 26.5, "lm_opera");
  addLanternPost(g, -15, -13);
  addLanternPost(g, 15, -13);
  addLandmarkPlaque(g, -12, -15.5, "GRAND OPERA HOUSE", "NEOCLASSICAL PERFORMING ARTS HALL", Math.PI);
}
function buildCanalsideMosaicChurch(root, collision, x, z) {
  const g = new THREE17.Group();
  g.position.set(x, 0, z);
  root.add(g);
  addPlazaBase(g, 0, 0, 40, 36, 12235947);
  const iceMat = new THREE17.MeshStandardMaterial({ color: 11060955, roughness: 0.22, metalness: 0.15 });
  const canal = new THREE17.Mesh(new THREE17.PlaneGeometry(40, 6.2), iceMat);
  canal.rotation.x = -Math.PI / 2;
  canal.position.set(0, 0.11, -11.5);
  g.add(canal);
  addBox(g, 6.8, 0.35, 7.2, 0, 0.2, -11.5, 13222584, 0.72);
  addBox(g, 0.28, 1, 7.2, -3.3, 0.7, -11.5, 10393485, 0.75);
  addBox(g, 0.28, 1, 7.2, 3.3, 0.7, -11.5, 10393485, 0.75);
  addBox(g, 16, 10.5, 16, 0, 5.25, 4, 11884866, 0.74);
  for (const gz of [-4.05, 12.05]) {
    addBox(g, 7.2, 3.2, 0.25, 0, 8.8, gz, 2842508, 0.45);
    addBox(g, 5.2, 2.2, 0.3, 0, 8.8, gz, 13936196, 0.38);
  }
  addCylinder(g, 2.2, 2.6, 8, 0, 14.5, -2.5, 12739914, 0.72);
  addOnionDome(g, 0, 18.5, -2.5, 1.4, 14267212, true);
  addCylinder(g, 2.6, 2.9, 6.5, 0, 13.7, 5, 15261906, 0.65);
  addOnionDome(g, 0, 17, 5, 2.2, 2977180, false);
  for (const [dx, dz, col] of [[-5.2, 0, 3046750], [5.2, 0, 13073700], [-5.2, 9.2, 3696276], [5.2, 9.2, 11025974]]) {
    addCylinder(g, 1.35, 1.5, 4.8, dx, 12.8, dz, 15261906, 0.65);
    addOnionDome(g, dx, 15.2, dz, 1.45, col, false);
  }
  collision.addBox(x, z + 4, 17.2, 17.2, "lm_mosaic_church");
  addLandmarkPlaque(g, -12, -16, "CANALSIDE MOSAIC CHURCH", "ORNATE MEMORIAL ARCHITECTURE", Math.PI);
}
function buildImperialFountainPalace(root, collision, x, z) {
  const g = new THREE17.Group();
  g.position.set(x, 0, z);
  root.add(g);
  addPlazaBase(g, 0, 0, 56, 40, 13223098);
  addBox(g, 42, 9.2, 12, 0, 4.6, -10, 14465387, 0.66);
  addBox(g, 43, 0.7, 12.6, 0, 9.4, -10, 15920870, 0.6);
  addBox(g, 12, 11.4, 13.4, 0, 5.7, -10, 14465387, 0.64);
  addOnionDome(g, 0, 11.4, -10, 2.8, 14464072, true);
  for (const wx of [-19, 19]) {
    addBox(g, 7.5, 10.4, 13, wx, 5.2, -10, 14465387, 0.65);
    addOnionDome(g, wx, 10.4, -10, 1.6, 14464072, true);
  }
  for (let px = -16; px <= 16; px += 4) {
    addBox(g, 0.45, 9, 0.35, px, 4.5, -3.9, 16052456, 0.6);
  }
  for (let tier = 0; tier < 3; tier++) {
    const ty = 1.6 - tier * 0.5;
    const tz = -1.5 + tier * 3.2;
    addBox(g, 16 + tier * 3, ty, 3, 0, ty * 0.5, tz, 14275269, 0.68);
    addBox(g, 14 + tier * 2.5, 0.08, 2.4, 0, ty + 0.04, tz, 10405083, 0.25, 0.15);
  }
  addCylinder(g, 6.8, 7.1, 0.75, 0, 0.375, 10.5, 13946304, 0.65);
  addCylinder(g, 6.2, 6.2, 0.1, 0, 0.72, 10.5, 10142169, 0.22, 0.15);
  addCylinder(g, 0.55, 0.85, 3.4, 0, 2.2, 10.5, 14267212, 0.25, 0.85);
  collision.addBox(x, z - 10, 44, 14, "lm_palace");
  collision.addBox(x, z + 10.5, 14, 14, "lm_palace_fountain");
  addLandmarkPlaque(g, -16, 17, "IMPERIAL FOUNTAIN PALACE", "BAROQUE GRAND CASCADE ESTATE", 0);
}
function buildGrandArtMuseum(root, collision, x, z) {
  const g = new THREE17.Group();
  g.position.set(x, 0, z);
  root.add(g);
  addPlazaBase(g, 0, 0, 56, 38, 13091512);
  addBox(g, 46, 12.2, 18, 0, 6.1, -6, 6067336, 0.68);
  addBox(g, 47, 0.9, 19, 0, 12.4, -6, 15920870, 0.6);
  for (let cx = -20; cx <= 20; cx += 4) {
    addCylinder(g, 0.36, 0.4, 11.4, cx, 5.8, 3.25, 16052456, 0.58);
    addCylinder(g, 0.24, 0.3, 1.45, cx, 13.55, 3.2, 14077890, 0.65);
  }
  for (let wx = -18; wx <= 18; wx += 4) {
    addBox(g, 1.6, 3.4, 0.2, wx, 4, 3.08, 2504775, 0.25, 0.35);
    addBox(g, 1.6, 3.4, 0.2, wx, 8.8, 3.08, 2504775, 0.25, 0.35);
  }
  addBox(g, 8.5, 13.2, 2.2, 0, 6.6, 3.6, 15920870, 0.62);
  addBox(g, 5.2, 6.8, 2.4, 0, 3.4, 3.6, 2897988, 0.45);
  addSphere(g, 0.9, 0, 13.9, 3.8, 14267212, 0.25);
  collision.addBox(x, z - 5, 47, 21, "lm_museum");
  addLanternPost(g, -18, 12);
  addLanternPost(g, 18, 12);
  addLandmarkPlaque(g, -15, 16, "GRAND ART MUSEUM", "CLASSICAL FINE ARTS PALACE", 0);
}
function buildSkylineAcademyTower(root, collision, x, z) {
  const g = new THREE17.Group();
  g.position.set(x, 0, z);
  root.add(g);
  addPlazaBase(g, 0, 0, 54, 40, 12959928);
  const stone = 14603717;
  addBox(g, 42, 9.5, 14, 0, 4.75, -6, stone, 0.7);
  for (const wx of [-17, 17]) {
    addBox(g, 8.5, 16.5, 9.5, wx, 8.25, -6, stone, 0.68);
    const cap = new THREE17.Mesh(
      new THREE17.ConeGeometry(3.8, 5.5, 4),
      new THREE17.MeshStandardMaterial({ color: 13221546, roughness: 0.65 })
    );
    cap.position.set(wx, 19.2, -6);
    cap.rotation.y = Math.PI / 4;
    g.add(cap);
  }
  addBox(g, 16, 20, 15, 0, 10, -6, stone, 0.68);
  addBox(g, 11.5, 9, 11.5, 0, 24.5, -6, 15261648, 0.64);
  addBox(g, 7.2, 6, 7.2, 0, 32, -6, 15656664, 0.62);
  const spire = new THREE17.Mesh(
    new THREE17.ConeGeometry(2.6, 11.5, 8),
    new THREE17.MeshStandardMaterial({ color: 14267212, roughness: 0.28, metalness: 0.82 })
  );
  spire.position.set(0, 40.5, -6);
  spire.castShadow = true;
  g.add(spire);
  addSphere(g, 0.85, 0, 46.8, -6, 15254614, 0.2);
  collision.addBox(x, z - 6, 44, 17, "lm_academy_tower");
  addLanternPost(g, -16, 12);
  addLanternPost(g, 16, 12);
  addLandmarkPlaque(g, -15, 16, "SKYLINE ACADEMY TOWER", "TIERED CLASSICAL UNIVERSITY SPIRE", 0);
}
function buildWhiteGoldCathedral(root, collision, x, z) {
  const g = new THREE17.Group();
  g.position.set(x, 0, z);
  root.add(g);
  addPlazaBase(g, 0, 0, 46, 42, 13946823);
  addBox(g, 30, 1.8, 30, 0, 0.9, -4, 10262158, 0.72);
  addBox(g, 22, 15.5, 22, 0, 9.55, -4, 15921386, 0.52);
  addBox(g, 6.4, 7.2, 1.2, 0, 5.4, 7.2, 13939296, 0.35, 0.55);
  addBox(g, 4.4, 5.6, 1.4, 0, 4.6, 7.3, 3877920, 0.65);
  addCylinder(g, 5, 5.4, 6.2, 0, 20.4, -4, 15921386, 0.5);
  addOnionDome(g, 0, 23.4, -4, 5.1, 14727240, true);
  for (const [dx, dz] of [[-7.6, -11.6], [7.6, -11.6], [-7.6, 3.6], [7.6, 3.6]]) {
    addCylinder(g, 2.2, 2.4, 4.8, dx, 19.6, dz, 15921386, 0.5);
    addOnionDome(g, dx, 22, dz, 2.35, 14727240, true);
  }
  collision.addBox(x, z - 4, 31, 31, "lm_white_cathedral");
  addLandmarkPlaque(g, -14, 17, "WHITE-AND-GOLD CATHEDRAL", "MONUMENTAL MARBLE SANCTUARY", 0);
}
function buildMonumentOfValor(root, collision, x, z) {
  const g = new THREE17.Group();
  g.position.set(x, 0, z);
  root.add(g);
  addPlazaBase(g, 0, 0, 48, 44, 12236205);
  const hill = new THREE17.Mesh(
    new THREE17.ConeGeometry(21, 7.5, 24),
    new THREE17.MeshStandardMaterial({ color: 14937074, roughness: 0.88 })
  );
  hill.position.set(0, 3.75, -5);
  hill.receiveShadow = true;
  g.add(hill);
  for (let s = 0; s < 8; s++) {
    addBox(g, 7.5, 0.75, 1.8, 0, 0.38 + s * 0.72, 13.5 - s * 1.45, 9407106, 0.76);
  }
  addCylinder(g, 2.2, 2.5, 0.55, 0, 0.28, 16.8, 4541010, 0.6);
  const flame = new THREE17.Mesh(
    new THREE17.ConeGeometry(0.45, 1.3, 8),
    new THREE17.MeshStandardMaterial({
      color: 16754219,
      emissive: 16739090,
      emissiveIntensity: 1.5,
      roughness: 0.2
    })
  );
  flame.position.set(0, 1.15, 16.8);
  g.add(flame);
  addBox(g, 7.2, 3.2, 7.2, 0, 8.6, -5, 11051931, 0.72);
  const statueMat = new THREE17.MeshStandardMaterial({ color: 13223356, roughness: 0.65 });
  const robe = new THREE17.Mesh(new THREE17.CylinderGeometry(1.15, 2.4, 11.5, 12), statueMat);
  robe.position.set(0, 15.8, -5);
  robe.castShadow = true;
  g.add(robe);
  const cape = new THREE17.Mesh(new THREE17.BoxGeometry(8.5, 3.2, 0.9), statueMat);
  cape.position.set(-1.2, 18.6, -6.2);
  cape.rotation.z = 0.28;
  cape.castShadow = true;
  g.add(cape);
  addSphere(g, 0.95, 0, 22.4, -5, 13223356, 0.65);
  const leftArm = new THREE17.Mesh(new THREE17.BoxGeometry(5.2, 0.85, 0.85), statueMat);
  leftArm.position.set(-3.2, 20.4, -5);
  leftArm.rotation.z = 0.18;
  g.add(leftArm);
  const rightArm = new THREE17.Mesh(new THREE17.BoxGeometry(0.9, 5.4, 0.9), statueMat);
  rightArm.position.set(1.6, 23.2, -5);
  rightArm.rotation.z = -0.18;
  g.add(rightArm);
  addBox(g, 1.8, 0.26, 0.32, 2.1, 25.8, -5, 9344670, 0.35, 0.75);
  const blade = new THREE17.Mesh(
    new THREE17.BoxGeometry(0.42, 11.5, 0.16),
    new THREE17.MeshStandardMaterial({ color: 12371148, roughness: 0.28, metalness: 0.82 })
  );
  blade.position.set(2.2, 31.6, -5);
  blade.castShadow = true;
  g.add(blade);
  collision.addBox(x, z - 5, 22, 22, "lm_monument");
  addLandmarkPlaque(g, -14, 18, "MONUMENT OF VALOR", "MEMORIAL HILL & ETERNAL FLAME", 0);
}

// src/systems/npcs.ts
import * as THREE18 from "three";
var SKIN_TONES = [15911856, 15119763, 13933688, 16242881, 12880742, 15580320];
var HAIR_COLORS = [2365716, 4862240, 8015920, 1710622, 11041861, 6371618, 9077370];
var SHOPPER_JACKETS = [
  2907279,
  12075602,
  4160088,
  13204278,
  6048634,
  2981260,
  9190203,
  4940664,
  13933368,
  7041116,
  3885145,
  10373996
];
var SHOPPER_SHIRTS = [16118507, 14478325, 16245716, 14937048, 15916262, 15460056];
var SHOPPER_PANTS = [2765376, 3884116, 4866618, 2501427, 6050376, 3096918];
var BAG_COLORS = [14239816, 2783920, 14261030, 4098640, 10240864, 5392494];
function cloneCharacterRig(template, appearance) {
  const root = new THREE18.Group();
  const model = template.clone(true);
  const matMap = {
    Jacket: new THREE18.MeshStandardMaterial({ color: appearance.jacket, roughness: 0.72 }),
    Shirt: new THREE18.MeshStandardMaterial({ color: appearance.shirt, roughness: 0.75 }),
    Pants: new THREE18.MeshStandardMaterial({ color: appearance.pants, roughness: 0.78 }),
    Hair: new THREE18.MeshStandardMaterial({ color: appearance.hair, roughness: 0.8 }),
    Skin: new THREE18.MeshStandardMaterial({ color: appearance.skin, roughness: 0.65 }),
    Shoe: new THREE18.MeshStandardMaterial({ color: appearance.shoe, roughness: 0.55 })
  };
  model.traverse((obj) => {
    if (obj.name === "Backpack" && !appearance.showBackpack) {
      obj.visible = false;
    }
    const mesh = obj;
    if (mesh.isMesh) {
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      const origMat = mesh.material;
      if (origMat && origMat.name && matMap[origMat.name]) {
        mesh.material = matMap[origMat.name];
      }
    }
  });
  model.updateMatrixWorld(true);
  const box = new THREE18.Box3().setFromObject(model);
  if (isFinite(box.min.y)) {
    model.position.y -= box.min.y;
  }
  const scale = appearance.scale ?? 1;
  model.scale.setScalar(scale);
  const shadowDisc = new THREE18.Mesh(
    new THREE18.CircleGeometry(0.36, 16),
    new THREE18.MeshBasicMaterial({
      color: 1054752,
      transparent: true,
      opacity: 0.18,
      depthWrite: false
    })
  );
  shadowDisc.rotation.x = -Math.PI / 2;
  const shade=new Float32Array(shadowDisc.geometry.attributes.position.count*4).fill(1);
  for(let i=7;i<shade.length;i+=4)shade[i]=0;
  shadowDisc.geometry.setAttribute("color",new THREE18.BufferAttribute(shade,4));
  shadowDisc.material.vertexColors=true;
  shadowDisc.scale.set(1.48,1.12,1);
  shadowDisc.material.opacity=.62;
  shadowDisc.position.y=.035;
  root.add(shadowDisc);
  root.add(model);
  const pelvis = model.getObjectByName("Pelvis") ?? null;
  const torso = model.getObjectByName("Torso") ?? null;
  const head = model.getObjectByName("HeadPivot") ?? null;
  const leftArm = model.getObjectByName("LeftArmPivot") ?? null;
  const rightArm = model.getObjectByName("RightArmPivot") ?? null;
  const leftLeg = model.getObjectByName("LeftLegPivot") ?? null;
  const rightLeg = model.getObjectByName("RightLegPivot") ?? null;
  if (torso && appearance.apronColor !== void 0) {
    const apron = new THREE18.Mesh(
      new THREE18.BoxGeometry(0.36, 0.48, 0.04),
      new THREE18.MeshStandardMaterial({ color: appearance.apronColor, roughness: 0.82 })
    );
    apron.position.set(0, 0.16, 0.13);
    torso.add(apron);
    const badge = new THREE18.Mesh(
      new THREE18.BoxGeometry(0.11, 0.055, 0.015),
      new THREE18.MeshStandardMaterial({ color: 16777215, roughness: 0.35 })
    );
    badge.position.set(-0.09, 0.34, 0.15);
    torso.add(badge);
  }
  if (rightArm && appearance.shoppingBagColor !== void 0) {
    const bagGroup = new THREE18.Group();
    bagGroup.position.set(0, -0.56, 0.04);
    const bagBody = new THREE18.Mesh(
      new THREE18.BoxGeometry(0.12, 0.28, 0.24),
      new THREE18.MeshStandardMaterial({ color: appearance.shoppingBagColor, roughness: 0.6 })
    );
    bagBody.position.y = -0.14;
    bagBody.castShadow = true;
    bagGroup.add(bagBody);
    const handle = new THREE18.Mesh(
      new THREE18.TorusGeometry(0.055, 0.01, 6, 12, Math.PI),
      new THREE18.MeshStandardMaterial({ color: 15920353, roughness: 0.7 })
    );
    handle.rotation.y = Math.PI / 2;
    handle.position.y = 0;
    bagGroup.add(handle);
    rightArm.add(bagGroup);
  }
  return {
    root,
    pelvis,
    torso,
    head,
    leftArm,
    rightArm,
    leftLeg,
    rightLeg,
    basePelvisY: pelvis ? pelvis.position.y : 0.88
  };
}
var MallNPCManager = class {
  constructor(characterTemplate, stores, collision, extraStaff = []) {
    this.group = new THREE18.Group();
    this.shopkeepers = [];
    this.shoppers = [];
    this.nodes = [];
    this.group.name = "MallNPCs";
    this.collision = collision;
    this.buildShopkeepers(characterTemplate, stores);
    this.buildExtraStaff(characterTemplate, extraStaff);
    this.buildWaypointGraph(stores);
    this.buildShoppers(characterTemplate, 68);
  }
  buildExtraStaff(template, staffList) {
    staffList.forEach((sp, idx) => {
      let jacket = 16054266;
      let shirt = 14937845;
      let pants = 2897990;
      let apronColor = void 0;
      let hatColor = void 0;
      let showBackpack = false;
      switch (sp.role) {
        case "doctor":
          jacket = 16251646;
          shirt = 3901096;
          pants = 2898503;
          break;
        case "nurse":
          jacket = 5944020;
          shirt = 8111843;
          pants = 4560568;
          break;
        case "surgeon":
          jacket = 1806202;
          shirt = 2533520;
          pants = 1472614;
          hatColor = 1806202;
          break;
        case "lab":
          jacket = 16120058;
          shirt = 2521694;
          pants = 2831936;
          break;
        case "pharmacist":
          jacket = 16120567;
          shirt = 1806170;
          pants = 2635071;
          apronColor = 1611357;
          break;
        case "reception":
          jacket = 1862540;
          shirt = 16777215;
          pants = 2371645;
          break;
        case "worker":
          jacket = 2643589;
          shirt = 2049387;
          pants = 2312560;
          apronColor = idx % 3 === 0 ? 15243804 : void 0;
          hatColor = 15775768;
          break;
        case "inspector":
          jacket = 2899023;
          shirt = 16054266;
          pants = 2239544;
          apronColor = 3717226;
          hatColor = 16054266;
          break;
        case "sales":
          jacket = 1977405;
          shirt = 16777215;
          pants = 1712686;
          break;
        case "gov_clerk":
          jacket = 6041126;
          shirt = 16250351;
          pants = 2501942;
          break;
        case "police":
          jacket = 1913162;
          shirt = 9023176;
          pants = 1582392;
          hatColor = 1583165;
          break;
        case "professor":
          jacket = 5062968;
          shirt = 15526111;
          pants = 2896443;
          break;
        case "student":
          jacket = SHOPPER_JACKETS[idx * 3 % SHOPPER_JACKETS.length];
          shirt = SHOPPER_SHIRTS[idx * 2 % SHOPPER_SHIRTS.length];
          pants = SHOPPER_PANTS[idx % SHOPPER_PANTS.length];
          showBackpack = true;
          break;
        case "construction":
          jacket = 3556434;
          shirt = 2502971;
          pants = 2633784;
          apronColor = 15235866;
          hatColor = 15775768;
          break;
        case "shoveler":
          jacket = SHOPPER_JACKETS[(idx * 2 + 1) % SHOPPER_JACKETS.length];
          shirt = 15460060;
          pants = 2765115;
          hatColor = 3951196;
          break;
      }
      const rig = cloneCharacterRig(template, {
        jacket,
        shirt,
        pants,
        hair: HAIR_COLORS[(idx * 3 + 2) % HAIR_COLORS.length],
        skin: SKIN_TONES[(idx * 2 + 1) % SKIN_TONES.length],
        shoe: sp.role === "doctor" || sp.role === "nurse" || sp.role === "surgeon" ? 15791351 : 2304048,
        showBackpack,
        apronColor,
        scale: 0.95 + idx % 3 * 0.03
      });
      if (hatColor !== void 0 && rig.head) {
        const cap = new THREE18.Mesh(
          new THREE18.SphereGeometry(0.145, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.58),
          new THREE18.MeshStandardMaterial({ color: hatColor, roughness: 0.38, metalness: 0.1 })
        );
        cap.position.set(0, 0.21, 0);
        rig.head.add(cap);
        if (sp.role === "worker" || sp.role === "inspector" || sp.role === "construction" || sp.role === "police") {
          const brim = new THREE18.Mesh(
            new THREE18.CylinderGeometry(0.165, 0.165, 0.02, 12),
            new THREE18.MeshStandardMaterial({ color: sp.role === "police" ? 1120290 : hatColor, roughness: 0.35 })
          );
          brim.position.set(0, 0.205, 0.02);
          rig.head.add(brim);
        }
      }
      if (sp.role === "shoveler" && rig.rightArm) {
        const shovel = new THREE18.Group();
        shovel.position.set(0, -0.45, 0.15);
        shovel.rotation.x = 0.65;
        const handle = new THREE18.Mesh(
          new THREE18.CylinderGeometry(0.02, 0.02, 1.35, 6),
          new THREE18.MeshStandardMaterial({ color: 9399107, roughness: 0.78 })
        );
        handle.position.y = -0.25;
        shovel.add(handle);
        const blade = new THREE18.Mesh(
          new THREE18.BoxGeometry(0.38, 0.3, 0.04),
          new THREE18.MeshStandardMaterial({ color: 3894420, roughness: 0.45, metalness: 0.25 })
        );
        blade.position.set(0, -0.95, 0.02);
        shovel.add(blade);
        rig.rightArm.add(shovel);
      }
      const resolved = this.collision.resolveCircle(sp.x, sp.z, 0.34);
      rig.root.position.set(resolved.x, 0, resolved.z);
      rig.root.rotation.y = sp.yaw;
      this.group.add(rig.root);
      this.shopkeepers.push({
        rig,
        x: resolved.x,
        z: resolved.z,
        baseYaw: sp.yaw,
        phase: idx * 0.72,
        lookSeed: idx * 1.45 + 0.3,
        storeId: sp.id,
        isShoveler: sp.role === "shoveler"
      });
    });
  }
  /**
   * Speed-up: every person normally casts ~27 tiny shadows (one per body part).
   * Replace them by ONE invisible capsule per person that casts the same kind of shadow.
   */
  useSimpleShadows() {
    const geo = new THREE18.CapsuleGeometry(0.27, 1.05, 2, 8);
    geo.translate(0, 0.9, 0);
    const mat = new THREE18.MeshBasicMaterial({ colorWrite: false, depthWrite: false });
    const roots = [...this.shopkeepers.map((s) => s.rig.root), ...this.shoppers.map((s) => s.rig.root)];
    for (const root of roots) {
      root.traverse((o) => {
        if (o.isMesh) o.castShadow = false;
      });
      const proxy = new THREE18.Mesh(geo, mat);
      proxy.castShadow = true;
      proxy.receiveShadow = false;
      proxy.matrixAutoUpdate = true;
      root.add(proxy);
    }
  }
  /** Everyone who stands at a post (shopkeepers + staff). Used by the dialogue panel. */
  getSpeakerAnchors() {
    return this.shopkeepers.map((s) => ({ id: s.storeId, x: s.x, z: s.z, head: s.rig.head }));
  }
  getCounts() {
    return {
      shopkeepers: this.shopkeepers.length,
      shoppers: this.shoppers.length
    };
  }
  buildShopkeepers(template, stores) {
    stores.forEach((store, idx) => {
      const { def, counterSpot } = store;
      const isApronStore = [
        "bakery",
        "butcher",
        "fish_market",
        "fruit_vegetable",
        "dairy_cheese",
        "flower_shop",
        "cafe_restaurant"
      ].includes(def.id);
      const isPharmacy = def.id === "pharmacy";
      const rig = cloneCharacterRig(template, {
        jacket: isPharmacy ? 16120058 : def.accentColor,
        shirt: 16250351,
        pants: idx % 2 === 0 ? 2436150 : 3489096,
        hair: HAIR_COLORS[(idx * 3 + 1) % HAIR_COLORS.length],
        skin: SKIN_TONES[idx * 2 % SKIN_TONES.length],
        shoe: 2501168,
        showBackpack: false,
        apronColor: isApronStore ? 16052198 : isPharmacy ? 1481829 : def.accentColor,
        scale: 0.96 + idx % 3 * 0.03
      });
      const resolved = this.collision.resolveCircle(counterSpot.x, counterSpot.z, 0.34);
      const baseYaw = facingToRotationY(def.facing);
      rig.root.position.set(resolved.x, 0, resolved.z);
      rig.root.rotation.y = baseYaw;
      this.group.add(rig.root);
      this.shopkeepers.push({
        rig,
        x: resolved.x,
        z: resolved.z,
        baseYaw,
        phase: idx * 0.85,
        lookSeed: idx * 1.7 + 0.5,
        storeId: def.id
      });
    });
    const infoRig = cloneCharacterRig(template, {
      jacket: 1990520,
      shirt: 16777215,
      pants: 2305080,
      hair: 4862240,
      skin: 15911856,
      shoe: 2237995,
      showBackpack: false,
      apronColor: 2785182,
      scale: 0.98
    });
    infoRig.root.position.set(0, 0, 0.35);
    infoRig.root.rotation.y = 0;
    this.group.add(infoRig.root);
    this.shopkeepers.push({
      rig: infoRig,
      x: 0,
      z: 0.35,
      baseYaw: 0,
      phase: 1.2,
      lookSeed: 3.1,
      storeId: "info_desk"
    });
  }
  addNode(id, x, z, isStoreInside = false, storeId) {
    const idx = this.nodes.length;
    this.nodes.push({ id, x, z, neighbors: [], isStoreInside, storeId });
    return idx;
  }
  connect(a, b) {
    if (a < 0 || b < 0 || a === b) return;
    if (!this.nodes[a].neighbors.includes(b)) this.nodes[a].neighbors.push(b);
    if (!this.nodes[b].neighbors.includes(a)) this.nodes[b].neighbors.push(a);
  }
  findNearestNode(x, z, excludeInside = true) {
    let best = 0;
    let bestDist = Infinity;
    for (let i = 0; i < this.nodes.length; i++) {
      const n = this.nodes[i];
      if (excludeInside && n.isStoreInside) continue;
      const d = Math.hypot(n.x - x, n.z - z);
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    }
    return best;
  }
  buildWaypointGraph(stores) {
    const northXs = [-68, -46, -33, -23, -13, -3, 3, 13.5, 24.5, 33, 45];
    const nNorthLane = [];
    const nSouthLane = [];
    for (const x of northXs) {
      nNorthLane.push(this.addNode(`nb_n_${x}`, x, -23.2));
      nSouthLane.push(this.addNode(`nb_s_${x}`, x, -17.4));
    }
    for (let i = 0; i < northXs.length - 1; i++) {
      this.connect(nNorthLane[i], nNorthLane[i + 1]);
      this.connect(nSouthLane[i], nSouthLane[i + 1]);
    }
    for (const idx of [1, 2, 4, 5, 6, 7, 9, 10]) {
      this.connect(nNorthLane[idx], nSouthLane[idx]);
    }
    const southXs = [-68, -45, -33, -23, -15, -3, 3, 17, 23, 33, 45];
    const sNorthLane = [];
    const sSouthLane = [];
    for (const x of southXs) {
      sNorthLane.push(this.addNode(`sb_n_${x}`, x, 17.4));
      sSouthLane.push(this.addNode(`sb_s_${x}`, x, 23.2));
    }
    for (let i = 0; i < southXs.length - 1; i++) {
      this.connect(sNorthLane[i], sNorthLane[i + 1]);
      this.connect(sSouthLane[i], sSouthLane[i + 1]);
    }
    for (const idx of [1, 2, 4, 5, 6, 7, 9, 10]) {
      this.connect(sNorthLane[idx], sSouthLane[idx]);
    }
    const pNW = this.addNode("plaza_nw", -5.2, -5.2);
    const pNE = this.addNode("plaza_ne", 5.2, -5.2);
    const pSW = this.addNode("plaza_sw", -5.2, 5.2);
    const pSE = this.addNode("plaza_se", 5.2, 5.2);
    const pN = this.addNode("plaza_n", 0, -12.2);
    const pS = this.addNode("plaza_s", 0, 12.2);
    const pW = this.addNode("plaza_w", -13.2, 0);
    const pE = this.addNode("plaza_e", 13.2, 0);
    this.connect(pNW, pNE);
    this.connect(pNE, pSE);
    this.connect(pSE, pSW);
    this.connect(pSW, pNW);
    this.connect(pN, pNW);
    this.connect(pN, pNE);
    this.connect(pS, pSW);
    this.connect(pS, pSE);
    this.connect(pW, pNW);
    this.connect(pW, pSW);
    this.connect(pE, pNE);
    this.connect(pE, pSE);
    this.connect(pN, nSouthLane[5]);
    this.connect(pN, nSouthLane[6]);
    this.connect(pS, sNorthLane[5]);
    this.connect(pS, sNorthLane[6]);
    const foyerL = this.addNode("foyer_l", -2.6, 32);
    const foyerR = this.addNode("foyer_r", 2.6, 32);
    const northExitL = this.addNode("nexit_l", -2.6, -32);
    const northExitR = this.addNode("nexit_r", 2.6, -32);
    this.connect(foyerL, foyerR);
    this.connect(foyerL, sSouthLane[5]);
    this.connect(foyerR, sSouthLane[6]);
    this.connect(northExitL, northExitR);
    this.connect(northExitL, nNorthLane[5]);
    this.connect(northExitR, nNorthLane[6]);
    const promW1 = this.addNode("prom_w1", -46, -2.5);
    const promW2 = this.addNode("prom_w2", -33, -2.5);
    const promW3 = this.addNode("prom_w3", -22, -2.5);
    const promE1 = this.addNode("prom_e1", 22, -2.5);
    const promE2 = this.addNode("prom_e2", 33, -2.5);
    const promE3 = this.addNode("prom_e3", 46, -2.5);
    this.connect(promW1, promW2);
    this.connect(promW2, promW3);
    this.connect(promW3, pW);
    this.connect(pE, promE1);
    this.connect(promE1, promE2);
    this.connect(promE2, promE3);
    this.connect(nSouthLane[2], promW2);
    this.connect(promW2, sNorthLane[2]);
    this.connect(nSouthLane[9], promE2);
    this.connect(promE2, sNorthLane[9]);
    for (const store of stores) {
      const { def } = store;
      const outDoor = localToWorld(def, 0, def.depth / 2 + 1.8);
      const inDoor = localToWorld(def, 0, def.depth / 2 - 1.7);
      const nearestCorridor = this.findNearestNode(outDoor.x, outDoor.z, true);
      const outIdx = this.addNode(`door_out_${def.id}`, outDoor.x, outDoor.z, false);
      const inIdx = this.addNode(`door_in_${def.id}`, inDoor.x, inDoor.z, true, def.id);
      this.connect(nearestCorridor, outIdx);
      this.connect(outIdx, inIdx);
    }
    const eastExit = this.addNode("mall_east_exit", 54, -2.5);
    this.connect(promE3, eastExit);
    const hospEntry = this.addNode("hosp_entry", 74, 0);
    const hospMid = this.addNode("hosp_mid", 102, 0);
    const hospEast = this.addNode("hosp_east", 132, 0);
    this.connect(eastExit, hospEntry);
    this.connect(hospEntry, hospMid);
    this.connect(hospMid, hospEast);
    const southOut = this.addNode("south_out", 0, 42.5);
    this.connect(foyerL, southOut);
    this.connect(foyerR, southOut);
    const polOut = this.addNode("pol_out", -1, 49.5);
    const polIn1 = this.addNode("pol_in1", -1, 55.5);
    const polIn2 = this.addNode("pol_in2", 7, 56.5);
    this.connect(southOut, polOut);
    this.connect(polOut, polIn1);
    this.connect(polIn1, polIn2);
    const govOut = this.addNode("gov_out", 69, 49.5);
    const govIn1 = this.addNode("gov_in1", 69, 56.5);
    const govIn2 = this.addNode("gov_in2", 55, 68.5);
    const govIn3 = this.addNode("gov_in3", 83, 68.5);
    this.connect(polOut, govOut);
    this.connect(govOut, govIn1);
    this.connect(govIn1, govIn2);
    this.connect(govIn1, govIn3);
    this.connect(govIn2, govIn3);
    const northOut = this.addNode("north_out", 0, -43.5);
    this.connect(northExitL, northOut);
    this.connect(northExitR, northOut);
    const uniOut = this.addNode("uni_out", 20, -51);
    const uniAtrium = this.addNode("uni_atrium", 20, -64);
    const uniCenter = this.addNode("uni_center", 20, -82);
    const uniWest = this.addNode("uni_west", -24, -82);
    const uniEast = this.addNode("uni_east", 64, -82);
    this.connect(northOut, uniOut);
    this.connect(uniOut, uniAtrium);
    this.connect(uniAtrium, uniCenter);
    this.connect(uniCenter, uniWest);
    this.connect(uniCenter, uniEast);
  }
  findPath(startIdx, goalIdx) {
    if (startIdx === goalIdx) return [goalIdx];
    const visited = new Uint8Array(this.nodes.length);
    const prev = new Int32Array(this.nodes.length).fill(-1);
    const queue = [startIdx];
    visited[startIdx] = 1;
    let head = 0;
    while (head < queue.length) {
      const curr = queue[head++];
      if (curr === goalIdx) break;
      const neighbors = this.nodes[curr].neighbors;
      for (let i = 0; i < neighbors.length; i++) {
        const nb = neighbors[i];
        if (!visited[nb]) {
          visited[nb] = 1;
          prev[nb] = curr;
          queue.push(nb);
        }
      }
    }
    if (prev[goalIdx] === -1) return [startIdx];
    const path = [];
    let cur = goalIdx;
    while (cur !== -1 && cur !== startIdx) {
      path.push(cur);
      cur = prev[cur];
    }
    path.reverse();
    return path;
  }
  pickDestination(currentIdx, seed) {
    const total = this.nodes.length;
    const storeNodes = this.nodes.map((n, i) => n.isStoreInside ? i : -1).filter((i) => i >= 0);
    let goal = currentIdx;
    if (storeNodes.length > 0 && Math.random() < 0.45) {
      goal = storeNodes[Math.floor(Math.random() * storeNodes.length)];
    } else {
      goal = Math.floor(Math.random() * total);
    }
    if (goal === currentIdx) {
      goal = (currentIdx + 3 + seed % 7) % total;
    }
    return this.findPath(currentIdx, goal);
  }
  buildShoppers(template, count) {
    const corridorIndices = this.nodes.map((n, i) => !n.isStoreInside ? i : -1).filter((i) => i >= 0);
    for (let i = 0; i < count; i++) {
      const startNode = corridorIndices[(i * 3 + 2) % corridorIndices.length];
      const n = this.nodes[startNode];
      const jitterX = (i % 3 - 1) * 0.45;
      const jitterZ = ((i + 1) % 3 - 1) * 0.45;
      const startPos = this.collision.resolveCircle(n.x + jitterX, n.z + jitterZ, 0.34);
      const rig = cloneCharacterRig(template, {
        jacket: SHOPPER_JACKETS[i % SHOPPER_JACKETS.length],
        shirt: SHOPPER_SHIRTS[i * 2 % SHOPPER_SHIRTS.length],
        pants: SHOPPER_PANTS[i * 3 % SHOPPER_PANTS.length],
        hair: HAIR_COLORS[i * 5 % HAIR_COLORS.length],
        skin: SKIN_TONES[(i * 3 + 1) % SKIN_TONES.length],
        shoe: i % 3 === 0 ? 15921906 : 2501168,
        showBackpack: i % 3 === 0,
        shoppingBagColor: i % 2 === 0 ? BAG_COLORS[i % BAG_COLORS.length] : void 0,
        scale: 0.93 + i % 4 * 0.035
      });
      const yaw = i * 1.1 % (Math.PI * 2);
      rig.root.position.set(startPos.x, 0, startPos.z);
      rig.root.rotation.y = yaw;
      this.group.add(rig.root);
      const path = this.pickDestination(startNode, i);
      this.shoppers.push({
        rig,
        x: startPos.x,
        z: startPos.z,
        yaw,
        speed: 1.55 + i % 5 * 0.16,
        walkPhase: i * 1.3,
        idleTime: i * 0.7,
        pauseTimer: i % 5 === 0 ? 1.5 + i % 3 : 0,
        stuckTimer: 0,
        lastX: startPos.x,
        lastZ: startPos.z,
        currentNode: startNode,
        path,
        targetYaw: yaw
      });
    }
  }
  /**
   * @param cullRadius people farther than this from the player are hidden and not animated
   */
  update(dt, playerX, playerZ, cullRadius = Infinity) {
    const cull2 = cullRadius * cullRadius;
    for (let i = 0; i < this.shopkeepers.length; i++) {
      const sk = this.shopkeepers[i];
      sk.phase += dt;
      const breath = Math.sin(sk.phase * 2.1) * 0.012;
      if (sk.rig.pelvis) {
        sk.rig.pelvis.position.y = sk.rig.basePelvisY + breath;
      }
      const dx = playerX - sk.x;
      const dz = playerZ - sk.z;
      const d2 = dx * dx + dz * dz;
      const near = d2 <= cull2;
      if (sk.rig.root.visible !== near) sk.rig.root.visible = near;
      if (!near) continue;
      const dist = Math.sqrt(d2);
      let desiredHeadYaw = Math.sin(sk.phase * 0.65 + sk.lookSeed) * 0.34;
      let waveAmount = 0;
      if (dist < 5) {
        const toPlayerYaw = Math.atan2(dx, dz);
        let rel = toPlayerYaw - sk.baseYaw;
        while (rel > Math.PI) rel -= Math.PI * 2;
        while (rel < -Math.PI) rel += Math.PI * 2;
        desiredHeadYaw = THREE18.MathUtils.clamp(rel, -0.75, 0.75);
        if (dist < 3.6) {
          waveAmount = Math.sin(sk.phase * 5.2) * 0.18;
        }
      }
      const lerpRate2 = Math.min(1, dt * 6);
      if (sk.isShoveler) {
        const scoop = Math.sin(sk.phase * 2.4);
        if (sk.rig.torso) {
          sk.rig.torso.rotation.x = THREE18.MathUtils.lerp(sk.rig.torso.rotation.x, 0.22 + scoop * 0.18, lerpRate2);
          sk.rig.torso.rotation.y = THREE18.MathUtils.lerp(sk.rig.torso.rotation.y, Math.cos(sk.phase * 2.4) * 0.24, lerpRate2);
        }
        if (sk.rig.rightArm) {
          sk.rig.rightArm.rotation.x = THREE18.MathUtils.lerp(sk.rig.rightArm.rotation.x, -0.65 + scoop * 0.42, lerpRate2);
        }
        if (sk.rig.leftArm) {
          sk.rig.leftArm.rotation.x = THREE18.MathUtils.lerp(sk.rig.leftArm.rotation.x, -0.5 + scoop * 0.35, lerpRate2);
        }
        continue;
      }
      if (sk.rig.head) {
        sk.rig.head.rotation.y = THREE18.MathUtils.lerp(sk.rig.head.rotation.y, desiredHeadYaw, lerpRate2);
      }
      if (sk.rig.torso) {
        sk.rig.torso.rotation.y = THREE18.MathUtils.lerp(
          sk.rig.torso.rotation.y,
          Math.sin(sk.phase * 0.4 + sk.lookSeed) * 0.08,
          lerpRate2
        );
      }
      if (sk.rig.rightArm) {
        sk.rig.rightArm.rotation.x = THREE18.MathUtils.lerp(
          sk.rig.rightArm.rotation.x,
          dist < 3.6 ? -0.45 + waveAmount : 0.05,
          lerpRate2
        );
      }
      if (sk.rig.leftArm) {
        sk.rig.leftArm.rotation.x = THREE18.MathUtils.lerp(sk.rig.leftArm.rotation.x, -0.05, lerpRate2);
      }
    }
    const lerpRate = Math.min(1, dt * 10);
    for (let i = 0; i < this.shoppers.length; i++) {
      const npc = this.shoppers[i];
      const sdx0 = npc.x - playerX;
      const sdz0 = npc.z - playerZ;
      const gap = sdx0 * sdx0 + sdz0 * sdz0;
      const animate = gap <= cull2 && gap>1.55;
      if (npc.rig.root.visible !== animate) npc.rig.root.visible = animate;
      if (npc.pauseTimer > 0) {
        npc.pauseTimer -= dt;
        npc.idleTime += dt;
        if (animate) this.animateShopperIdle(npc, lerpRate);
        continue;
      }
      if (npc.path.length === 0) {
        npc.path = this.pickDestination(npc.currentNode, i);
      }
      const nextNodeIdx = npc.path[0];
      const target = this.nodes[nextNodeIdx];
      const dx = target.x - npc.x;
      const dz = target.z - npc.z;
      const dist = Math.hypot(dx, dz);
      if (dist < 0.55) {
        npc.currentNode = nextNodeIdx;
        npc.path.shift();
        if (npc.path.length === 0) {
          npc.pauseTimer = target.isStoreInside ? 3.2 + Math.random() * 3.8 : 0.6 + Math.random() * 1.4;
          npc.path = this.pickDestination(npc.currentNode, i);
          continue;
        }
      } else {
        let dirX = dx / dist;
        let dirZ = dz / dist;
        const pdx = npc.x - playerX;
        const pdz = npc.z - playerZ;
        const pDist = Math.hypot(pdx, pdz);
        if (pDist > 0.05 && pDist < 1.1) {
          const push = (1.1 - pDist) * 0.85;
          dirX += pdx / pDist * push;
          dirZ += pdz / pDist * push;
        }
        for (let j = 0; j < this.shoppers.length; j++) {
          if (i === j) continue;
          const other = this.shoppers[j];
          const sdx = npc.x - other.x;
          const sdz = npc.z - other.z;
          const sDist = Math.hypot(sdx, sdz);
          if (sDist > 0.05 && sDist < 0.95) {
            const push = (0.95 - sDist) * 0.7;
            dirX += sdx / sDist * push;
            dirZ += sdz / sDist * push;
          }
        }
        const dirMag = Math.hypot(dirX, dirZ) || 1;
        dirX /= dirMag;
        dirZ /= dirMag;
        const stepX = dirX * npc.speed * dt;
        const stepZ = dirZ * npc.speed * dt;
        const resolved = this.collision.resolveCircle(npc.x + stepX, npc.z + stepZ, 0.34);
        npc.x = resolved.x;
        npc.z = resolved.z;
        const desiredYaw = Math.atan2(dirX, dirZ);
        let diff = desiredYaw - npc.yaw;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        npc.yaw += diff * Math.min(1, dt * 8);
        npc.walkPhase += dt * npc.speed * 3.92;
        if (animate) {
          const swing = Math.sin(npc.walkPhase);
          const bob = Math.abs(Math.cos(npc.walkPhase)) * 0.026;
          if (npc.rig.leftLeg) npc.rig.leftLeg.rotation.x = THREE18.MathUtils.lerp(npc.rig.leftLeg.rotation.x, swing * 0.52, lerpRate);
          if (npc.rig.rightLeg) npc.rig.rightLeg.rotation.x = THREE18.MathUtils.lerp(npc.rig.rightLeg.rotation.x, -swing * 0.52, lerpRate);
          if (npc.rig.leftArm) npc.rig.leftArm.rotation.x = THREE18.MathUtils.lerp(npc.rig.leftArm.rotation.x, -swing * 0.4, lerpRate);
          if (npc.rig.rightArm) npc.rig.rightArm.rotation.x = THREE18.MathUtils.lerp(npc.rig.rightArm.rotation.x, swing * 0.25, lerpRate);
          if (npc.rig.pelvis) npc.rig.pelvis.position.y = THREE18.MathUtils.lerp(npc.rig.pelvis.position.y, npc.rig.basePelvisY + bob, lerpRate);
          if (npc.rig.torso) npc.rig.torso.rotation.y = THREE18.MathUtils.lerp(npc.rig.torso.rotation.y, swing * 0.06, lerpRate);
          if (npc.rig.head) npc.rig.head.rotation.y = THREE18.MathUtils.lerp(npc.rig.head.rotation.y, 0, lerpRate);
        }
        const moved = Math.hypot(npc.x - npc.lastX, npc.z - npc.lastZ);
        if (moved < 0.01 * dt * 60) {
          npc.stuckTimer += dt;
          if (npc.stuckTimer > 1.6) {
            npc.stuckTimer = 0;
            npc.currentNode = this.findNearestNode(npc.x, npc.z, false);
            npc.path = this.pickDestination(npc.currentNode, i + 13);
          }
        } else {
          npc.stuckTimer = 0;
          npc.lastX = npc.x;
          npc.lastZ = npc.z;
        }
      }
      npc.rig.root.position.set(npc.x, 0, npc.z);
      npc.rig.root.rotation.y = npc.yaw;
    }
  }
  animateShopperIdle(npc, lerpRate) {
    const breath = Math.sin(npc.idleTime * 2.1) * 0.01;
    if (npc.rig.leftLeg) npc.rig.leftLeg.rotation.x = THREE18.MathUtils.lerp(npc.rig.leftLeg.rotation.x, 0, lerpRate);
    if (npc.rig.rightLeg) npc.rig.rightLeg.rotation.x = THREE18.MathUtils.lerp(npc.rig.rightLeg.rotation.x, 0, lerpRate);
    if (npc.rig.leftArm) npc.rig.leftArm.rotation.x = THREE18.MathUtils.lerp(npc.rig.leftArm.rotation.x, 0.04, lerpRate);
    if (npc.rig.rightArm) npc.rig.rightArm.rotation.x = THREE18.MathUtils.lerp(npc.rig.rightArm.rotation.x, -0.04, lerpRate);
    if (npc.rig.pelvis) npc.rig.pelvis.position.y = THREE18.MathUtils.lerp(npc.rig.pelvis.position.y, npc.rig.basePelvisY + breath, lerpRate);
    if (npc.rig.head) {
      npc.rig.head.rotation.y = THREE18.MathUtils.lerp(
        npc.rig.head.rotation.y,
        Math.sin(npc.idleTime * 1.1) * 0.45,
        lerpRate * 0.6
      );
    }
  }
};

// src/systems/uiTheme.ts
var FONT = "'Nunito','Vazirmatn','Segoe UI',Tahoma,sans-serif";
var CSS = `
body [class^="dlg-"],body [class^="dlg-"] *,body .cring,body .cring *,body .sc,body .sc *{font-family:${FONT}!important;-webkit-font-smoothing:antialiased}
body .cring-lab{font-weight:800;line-height:1.25;letter-spacing:.1px;text-wrap:balance}
body .dlg-tag{font-weight:800;letter-spacing:.3px}
body .dlg-words{justify-content:flex-start;gap:6px;margin:4px 0 6px}
body .dlg-words span{background:linear-gradient(180deg,#fff3c4,#ffe39a);box-shadow:0 1px 3px #7a520033;border-radius:20px;padding:1px 10px}
body .dlg-story-btn{background:linear-gradient(135deg,#2b56b5,#152c66);box-shadow:0 4px 10px #152c6655;margin-block:6px;padding:6px 16px;font-weight:800}
body .sc-hero h3{font-size:23px;font-weight:800;text-shadow:0 2px 8px #0005}
body .sc-body{padding:12px 20px 20px}
body .sc-p{font-size:15.5px;line-height:2.1;padding-bottom:16px;text-align:start}
body .sc-fact{line-height:2;font-weight:700;text-align:center;border-style:solid;box-shadow:0 4px 14px #e0a10033}
body .sc-ru{border:1px solid #efe2c4;box-shadow:0 3px 10px #7a52001a;font-weight:800}
body .sc-ru:active{transform:scale(.98)}
body .sc-ru small{font-weight:500;text-align:right}
body .sc-ru>span{flex:1}
`;
function injectTheme() {
  if (document.getElementById("ui-theme")) return;
  const style = document.createElement("style");
  style.id = "ui-theme";
  style.textContent = CSS;
  document.head.append(style);
}

// src/systems/storyCard.ts
var META = {
  guide_grand_plaza: ["\u{1F6A9}", "#8e1b24", "#e0574a", "\u041A\u0440\u0430\u0441\u043D\u0430\u044F \u043F\u043B\u043E\u0449\u0430\u0434\u044C", "\u0642\u0631\u0646 \u06F1\u06F7"],
  guide_multi_domed_cathedral: ["\u26EA", "#7b2a6b", "#f08a4b", "\u0421\u043E\u0431\u043E\u0440 \u0412\u0430\u0441\u0438\u043B\u0438\u044F \u0411\u043B\u0430\u0436\u0435\u043D\u043D\u043E\u0433\u043E", "\u06F1\u06F5\u06F6\u06F1"],
  guide_fortified_citadel: ["\u{1F3F0}", "#6d1f1a", "#d9763a", "\u041C\u043E\u0441\u043A\u043E\u0432\u0441\u043A\u0438\u0439 \u041A\u0440\u0435\u043C\u043B\u044C", "\u06F1\u06F4\u06F9\u06F5"],
  guide_grand_opera_house: ["\u{1F3AD}", "#4a1030", "#c2415c", "\u0411\u043E\u043B\u044C\u0448\u043E\u0439 \u0442\u0435\u0430\u0442\u0440", "\u06F1\u06F7\u06F7\u06F6"],
  guide_canalside_mosaic_church: ["\u{1F3A8}", "#14466b", "#2fa7a0", "\u0421\u043F\u0430\u0441 \u043D\u0430 \u041A\u0440\u043E\u0432\u0438", "\u06F1\u06F9\u06F0\u06F7"],
  guide_imperial_fountain_palace: ["\u26F2", "#0f5c6e", "#e3b23c", "\u041F\u0435\u0442\u0435\u0440\u0433\u043E\u0444", "\u06F1\u06F7\u06F2\u06F3"],
  guide_grand_art_museum: ["\u{1F5BC}\uFE0F", "#1d5c4a", "#6cb89a", "\u042D\u0440\u043C\u0438\u0442\u0430\u0436", "\u06F1\u06F7\u06F6\u06F4"],
  guide_skyline_academy_tower: ["\u{1F393}", "#1c2a5e", "#5a78c8", "\u041C\u0413\u0423 \u0438\u043C\u0435\u043D\u0438 \u041B\u043E\u043C\u043E\u043D\u043E\u0441\u043E\u0432\u0430", "\u06F1\u06F7\u06F5\u06F5"],
  guide_white_gold_cathedral: ["\u2728", "#8a6410", "#e8c566", "\u0425\u0440\u0430\u043C \u0425\u0440\u0438\u0441\u0442\u0430 \u0421\u043F\u0430\u0441\u0438\u0442\u0435\u043B\u044F", "\u06F1\u06F8\u06F8\u06F3"],
  guide_monument_of_valor: ["\u{1F5FD}", "#2b3548", "#8793a8", "\u0420\u043E\u0434\u0438\u043D\u0430-\u043C\u0430\u0442\u044C \u0437\u043E\u0432\u0451\u0442!", "\u06F1\u06F9\u06F6\u06F7"]
};
var DOMES = `<svg viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden="true"><path fill="#fff8ec" d="M0 60V46H30V34Q18 26 34 16L38 6L42 16Q58 26 46 34V46H92V26H86L104 8L122 26H116V46H160V30Q140 18 168 8L174 0L180 8Q208 18 188 30V46H240V22H250V14H260V22H270V46H322V34Q310 26 326 16L330 6L334 16Q350 26 338 34V46H400V60Z"/></svg>`;
var CSS2 = `
.sc{position:fixed;inset:0;z-index:1000;display:grid;place-items:center;padding:14px;background:rgba(8,14,35,.7);pointer-events:auto;animation:sc-f .25s}
.sc-box{direction:rtl;width:100%;max-width:520px;max-height:86vh;overflow:auto;border-radius:24px;background:#fff8ec;color:#1d2747;font:15px/2 Tahoma,'Segoe UI',sans-serif;box-shadow:0 20px 60px #0008;animation:sc-u .35s cubic-bezier(.2,1.3,.4,1)}
.sc-hero{position:relative;text-align:center;color:#fff;padding:18px 16px 44px;background:linear-gradient(160deg,var(--a),var(--b))}
.sc-hero svg{position:absolute;left:0;bottom:-1px;width:100%;height:42px}
.sc-ico{font-size:54px;line-height:1.3;filter:drop-shadow(0 6px 8px #0006)}
.sc-hero h3{margin:2px 0;font-size:20px}
.sc-year{display:inline-block;background:#ffffff33;border-radius:20px;padding:0 12px;font-size:13px}
.sc-body{padding:6px 16px 16px}
.sc-p{position:relative;margin:0;padding:0 18px 12px 0;border-right:3px solid var(--b)}
.sc-p::before{content:'';position:absolute;right:-8px;top:10px;width:9px;height:9px;border-radius:50%;background:#fff;border:2px solid var(--a)}
.sc-fact{margin:14px 0;padding:10px 14px;border-radius:16px;background:#ffefbd;border:2px dashed #e0a100;font-weight:700}
.sc-ru{display:flex;direction:ltr;gap:10px;align-items:center;width:100%;margin:8px 0;padding:8px 12px;border:0;border-radius:14px;background:#fff;box-shadow:0 2px 8px #0001;color:inherit;font:700 15px/1.5 'Segoe UI',sans-serif;text-align:left;cursor:pointer}
.sc-ru small{display:block;direction:rtl;font-weight:400;color:#6b7390}
.sc-close{display:block;margin:12px auto 0;border:0;border-radius:20px;padding:6px 34px;background:var(--a);color:#fff;font:700 15px Tahoma,sans-serif;cursor:pointer}
@keyframes sc-f{from{opacity:0}}
@keyframes sc-u{from{transform:translateY(40px) scale(.94);opacity:0}}
@media (prefers-reduced-motion:reduce){.sc,.sc-box{animation:none}}
`;
var el = (tag, cls, text = "") => {
  const node = document.createElement(tag);
  node.className = cls;
  node.textContent = text;
  return node;
};
function createStoryCard(id, story, lines, speak, close) {
  if (!document.getElementById("sc-css")) {
    const style = el("style", "", CSS2);
    style.id = "sc-css";
    document.head.append(style);
  }
  const [icon, a, b, ruName, year] = META[id] ?? ["\u{1F4D6}", "#1d3f86", "#5a78c8", "", ""];
  const wrap = el("div", "sc");
  const box = el("div", "sc-box");
  box.style.setProperty("--a", a);
  box.style.setProperty("--b", b);
  const hero = el("div", "sc-hero");
  hero.innerHTML = DOMES;
  const name = el("div", "", ruName);
  name.dir = "ltr";
  hero.prepend(el("div", "sc-ico", icon), el("h3", "", story.title), name, el("span", "sc-year", `\u{1F5D3} ${year}`));
  const body = el("div", "sc-body");
  for (const t of story.text) body.append(el("p", t.startsWith("\u{1F4A1}") ? "sc-fact" : "sc-p", t));
  for (const line of lines) {
    const [ru = "", fa = ""] = line.split("|");
    const btn = el("button", "sc-ru");
    btn.type = "button";
    const words = el("span", "", ru);
    words.append(el("small", "", fa));
    btn.append("\u{1F50A}", words);
    btn.addEventListener("click", () => speak(ru));
    body.append(btn);
  }
  const ok = el("button", "sc-close", "\u0628\u0633\u062A\u0646");
  ok.type = "button";
  ok.addEventListener("click", close);
  body.append(ok);
  box.append(hero, body);
  wrap.append(box);
  return wrap;
}

// src/stores/landmarkStories.ts
var STORIES = {
  guide_grand_plaza: {
    title: "\u0645\u06CC\u062F\u0627\u0646 \u0633\u0631\u062E (\u0645\u0633\u06A9\u0648)",
    text: [
      "\u0627\u06CC\u0646\u200C\u062C\u0627 \u0632\u0645\u0627\u0646\u06CC \u0628\u0627\u0632\u0627\u0631 \u0628\u0632\u0631\u06AF \u0634\u0647\u0631 \u0628\u0648\u062F \u0648 \u0686\u0648\u0646 \u0628\u0627\u0631\u0647\u0627 \u0622\u062A\u0634 \u06AF\u0631\u0641\u062A\u060C \u0645\u062F\u062A\u06CC \xAB\u067E\u0648\u0698\u0627\u0631\xBB (\u0622\u062A\u0634\u200C\u0633\u0648\u0632\u06CC) \u0646\u0627\u0645 \u062F\u0627\u0634\u062A. \u0627\u0632 \u0642\u0631\u0646 \u06F1\u06F7 \u0628\u0647 \u0622\u0646 \xAB\u06A9\u0631\u0627\u0633\u0646\u0627\u06CC\u0627\xBB \u06AF\u0641\u062A\u0646\u062F.",
      "\u0641\u0631\u0645\u0627\u0646\u200C\u0647\u0627\u06CC \u062A\u0632\u0627\u0631 \u062F\u0631 \u0633\u06A9\u0648\u06CC \xAB\u0644\u0648\u0628\u0646\u0648\u06CC\u0647 \u0645\u0650\u0633\u062A\u0627\xBB \u062E\u0648\u0627\u0646\u062F\u0647 \u0645\u06CC\u200C\u0634\u062F. \u062F\u0631 \u06F1\u06F9\u06F4\u06F1 \u0633\u0631\u0628\u0627\u0632\u0627\u0646 \u0627\u0632 \u0631\u0698\u0647\u200C\u06CC \u0647\u0645\u06CC\u0646 \u0645\u06CC\u062F\u0627\u0646 \u0645\u0633\u062A\u0642\u06CC\u0645 \u0628\u0647 \u062C\u0628\u0647\u0647 \u0631\u0641\u062A\u0646\u062F \u0648 \u062F\u0631 \u06F1\u06F9\u06F4\u06F5 \u0631\u0698\u0647\u200C\u06CC \u067E\u06CC\u0631\u0648\u0632\u06CC \u0628\u0631\u06AF\u0632\u0627\u0631 \u0634\u062F.",
      "\u{1F4A1} \xAB\u043A\u0440\u0430\u0441\u043D\u044B\u0439\xBB \u062F\u0631 \u0631\u0648\u0633\u06CC \u0642\u062F\u06CC\u0645 \u0645\u0639\u0646\u06CC \xAB\u0632\u06CC\u0628\u0627\xBB \u0647\u0645 \u062F\u0627\u0634\u062A\u061B \u067E\u0633 \xAB\u0645\u06CC\u062F\u0627\u0646 \u0633\u0631\u062E\xBB \u06CC\u0639\u0646\u06CC \xAB\u0645\u06CC\u062F\u0627\u0646 \u0632\u06CC\u0628\u0627\xBB."
    ],
    ru: ["\u0420\u0430\u043D\u044C\u0448\u0435 \u0437\u0434\u0435\u0441\u044C \u0431\u044B\u043B \u0440\u044B\u043D\u043E\u043A.|\u0642\u0628\u0644\u0627\u064B \u0627\u06CC\u0646\u200C\u062C\u0627 \u0628\u0627\u0632\u0627\u0631 \u0628\u0648\u062F.", "\u0417\u0434\u0435\u0441\u044C \u043F\u0440\u043E\u0445\u043E\u0434\u044F\u0442 \u043F\u0430\u0440\u0430\u0434\u044B.|\u0627\u06CC\u0646\u200C\u062C\u0627 \u0631\u0698\u0647 \u0628\u0631\u06AF\u0632\u0627\u0631 \u0645\u06CC\u200C\u0634\u0648\u062F.", "\xAB\u041A\u0440\u0430\u0441\u043D\u0430\u044F\xBB \u0437\u043D\u0430\u0447\u0438\u0442 \xAB\u043A\u0440\u0430\u0441\u0438\u0432\u0430\u044F\xBB.|\xAB\u0633\u0631\u062E\xBB \u06CC\u0639\u0646\u06CC \xAB\u0632\u06CC\u0628\u0627\xBB."]
  },
  guide_multi_domed_cathedral: {
    title: "\u06A9\u0644\u06CC\u0633\u0627\u06CC \u0648\u0627\u0633\u06CC\u0644\u06CC \u0645\u0642\u062F\u0633 (\u0645\u0633\u06A9\u0648)",
    text: [
      "\u0627\u06CC\u0648\u0627\u0646 \u0645\u062E\u0648\u0641 \u067E\u0633 \u0627\u0632 \u0641\u062A\u062D \u06A9\u0627\u0632\u0627\u0646 (\u06F1\u06F5\u06F5\u06F2) \u062F\u0633\u062A\u0648\u0631 \u0633\u0627\u062E\u062A\u0634 \u0631\u0627 \u062F\u0627\u062F. \u0633\u0627\u062E\u062A \u0622\u0646 \u0627\u0632 \u06F1\u06F5\u06F5\u06F5 \u062A\u0627 \u06F1\u06F5\u06F6\u06F1 \u0637\u0648\u0644 \u06A9\u0634\u06CC\u062F.",
      "\u062F\u0631 \u0648\u0627\u0642\u0639 \u0646\u064F\u0647 \u06A9\u0644\u06CC\u0633\u0627\u06CC \u06A9\u0648\u0686\u06A9 \u0631\u0648\u06CC \u06CC\u06A9 \u067E\u0627\u06CC\u0647 \u0627\u0633\u062A. \u0631\u0646\u06AF\u200C\u0647\u0627\u06CC \u0634\u0627\u062F\u0634 \u0628\u06CC\u0634\u062A\u0631 \u062F\u0631 \u0642\u0631\u0646 \u06F1\u06F7 \u0627\u0636\u0627\u0641\u0647 \u0634\u062F.",
      "\u{1F4A1} \u0627\u0641\u0633\u0627\u0646\u0647 \u0645\u06CC\u200C\u06AF\u0648\u06CC\u062F \u062A\u0632\u0627\u0631 \u0645\u0639\u0645\u0627\u0631\u0627\u0646 \u0631\u0627 \u06A9\u0648\u0631 \u06A9\u0631\u062F \u062A\u0627 \u0645\u0627\u0646\u0646\u062F\u0634 \u0631\u0627 \u0646\u0633\u0627\u0632\u0646\u062F\u061B \u0627\u0645\u0627 \u0627\u06CC\u0646 \u0641\u0642\u0637 \u0627\u0641\u0633\u0627\u0646\u0647 \u0627\u0633\u062A."
    ],
    ru: ["\u0415\u0433\u043E \u043F\u043E\u0441\u0442\u0440\u043E\u0438\u043B \u0418\u0432\u0430\u043D \u0413\u0440\u043E\u0437\u043D\u044B\u0439.|\u0627\u06CC\u0648\u0627\u0646 \u0645\u062E\u0648\u0641 \u0622\u0646 \u0631\u0627 \u0633\u0627\u062E\u062A.", "\u042D\u0442\u043E \u0434\u0435\u0432\u044F\u0442\u044C \u0446\u0435\u0440\u043A\u0432\u0435\u0439 \u0432\u043C\u0435\u0441\u0442\u0435.|\u0646\u064F\u0647 \u06A9\u0644\u06CC\u0633\u0627 \u06A9\u0646\u0627\u0631 \u0647\u0645 \u0627\u0633\u062A.", "\u041A\u0443\u043F\u043E\u043B\u0430 \u043E\u0447\u0435\u043D\u044C \u0440\u0430\u0437\u043D\u044B\u0435.|\u06AF\u0646\u0628\u062F\u0647\u0627 \u062E\u06CC\u0644\u06CC \u0628\u0627 \u0647\u0645 \u0641\u0631\u0642 \u062F\u0627\u0631\u0646\u062F."]
  },
  guide_fortified_citadel: {
    title: "\u06A9\u0631\u0645\u0644\u06CC\u0646 (\u0645\u0633\u06A9\u0648)",
    text: [
      "\u0646\u0627\u0645 \u0645\u0633\u06A9\u0648 \u0627\u0648\u0644\u06CC\u0646 \u0628\u0627\u0631 \u062F\u0631 \u06F1\u06F1\u06F4\u06F7 \u062B\u0628\u062A \u0634\u062F \u0648 \u0627\u06CC\u0646\u200C\u062C\u0627 \u062F\u0698\u06CC \u0686\u0648\u0628\u06CC \u0628\u0648\u062F. \u062F\u06CC\u0648\u0627\u0631\u0647\u0627\u06CC \u0622\u062C\u0631\u06CC \u0633\u0631\u062E \u0627\u0645\u0631\u0648\u0632 \u0628\u06CC\u0646 \u06F1\u06F4\u06F8\u06F5 \u0648 \u06F1\u06F4\u06F9\u06F5 \u0628\u0627 \u06A9\u0645\u06A9 \u0645\u0639\u0645\u0627\u0631\u0627\u0646 \u0627\u06CC\u062A\u0627\u0644\u06CC\u0627\u06CC\u06CC \u0633\u0627\u062E\u062A\u0647 \u0634\u062F.",
      "\u06A9\u0631\u0645\u0644\u06CC\u0646 \u06F2\u06F0 \u0628\u0631\u062C \u062F\u0627\u0631\u062F \u0648 \u0633\u0627\u0639\u062A \u0628\u0631\u062C \u0627\u0633\u067E\u0627\u0633\u06A9\u0627\u06CC\u0627 \u0645\u0639\u0631\u0648\u0641\u200C\u062A\u0631\u06CC\u0646 \u0633\u0627\u0639\u062A \u0631\u0648\u0633\u06CC\u0647 \u0627\u0633\u062A.",
      "\u{1F4A1} \xAB\u0646\u0627\u0642\u0648\u0633 \u062A\u0632\u0627\u0631\xBB \u062D\u062F\u0648\u062F \u06F2\u06F0\u06F0 \u062A\u0646 \u0627\u0633\u062A \u0648 \u0647\u0631\u06AF\u0632 \u0628\u0647 \u0635\u062F\u0627 \u062F\u0631\u0646\u06CC\u0627\u0645\u062F\u061B \u062F\u0631 \u0622\u062A\u0634\u200C\u0633\u0648\u0632\u06CC \u06F1\u06F7\u06F3\u06F7 \u062A\u06A9\u0647\u200C\u0627\u06CC \u0627\u0632 \u0622\u0646 \u0634\u06A9\u0633\u062A."
    ],
    ru: ["\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043A\u0440\u0435\u043F\u043E\u0441\u0442\u044C \u0431\u044B\u043B\u0430 \u0434\u0435\u0440\u0435\u0432\u044F\u043D\u043D\u043E\u0439.|\u0627\u0648\u0644 \u062F\u0698 \u0686\u0648\u0628\u06CC \u0628\u0648\u062F.", "\u0422\u0435\u043F\u0435\u0440\u044C \u0441\u0442\u0435\u043D\u044B \u043A\u0440\u0430\u0441\u043D\u044B\u0435, \u0438\u0437 \u043A\u0438\u0440\u043F\u0438\u0447\u0430.|\u062D\u0627\u0644\u0627 \u062F\u06CC\u0648\u0627\u0631\u0647\u0627 \u0622\u062C\u0631\u06CC \u0648 \u0633\u0631\u062E\u200C\u0627\u0646\u062F.", "\u0426\u0430\u0440\u044C-\u043A\u043E\u043B\u043E\u043A\u043E\u043B \u043D\u0438\u043A\u043E\u0433\u0434\u0430 \u043D\u0435 \u0437\u0432\u043E\u043D\u0438\u043B.|\u0646\u0627\u0642\u0648\u0633 \u062A\u0632\u0627\u0631 \u0647\u0631\u06AF\u0632 \u0628\u0647 \u0635\u062F\u0627 \u062F\u0631\u0646\u06CC\u0627\u0645\u062F."]
  },
  guide_grand_opera_house: {
    title: "\u062A\u0626\u0627\u062A\u0631 \u0628\u0627\u0644\u0634\u0648\u06CC (\u0645\u0633\u06A9\u0648)",
    text: [
      "\u06AF\u0631\u0648\u0647 \u062A\u0626\u0627\u062A\u0631 \u062F\u0631 \u06F1\u06F7\u06F7\u06F6 \u0634\u06A9\u0644 \u06AF\u0631\u0641\u062A. \u0633\u0627\u062E\u062A\u0645\u0627\u0646 \u0628\u0632\u0631\u06AF \u062F\u0631 \u06F1\u06F8\u06F2\u06F5 \u0628\u0627\u0632 \u0634\u062F\u060C \u062F\u0631 \u06F1\u06F8\u06F5\u06F3 \u0633\u0648\u062E\u062A \u0648 \u062F\u0631 \u06F1\u06F8\u06F5\u06F6 \u062F\u0648\u0628\u0627\u0631\u0647 \u0633\u0627\u062E\u062A\u0647 \u0634\u062F.",
      "\u0628\u0627\u0644\u0647\u200C\u06CC \xAB\u062F\u0631\u06CC\u0627\u0686\u0647\u200C\u06CC \u0642\u0648\xBB\u06CC \u0686\u0627\u06CC\u06A9\u0648\u0641\u0633\u06A9\u06CC \u0627\u0648\u0644\u06CC\u0646 \u0628\u0627\u0631 \u062F\u0631 \u06F1\u06F8\u06F7\u06F7 \u0647\u0645\u06CC\u0646\u200C\u062C\u0627 \u0627\u062C\u0631\u0627 \u0634\u062F.",
      "\u{1F4A1} \u062A\u0635\u0648\u06CC\u0631 \u0627\u06CC\u0646 \u062A\u0626\u0627\u062A\u0631 \u0631\u0648\u06CC \u0627\u0633\u06A9\u0646\u0627\u0633 \u06F1\u06F0\u06F0 \u0631\u0648\u0628\u0644\u06CC (\u0637\u0631\u062D \u0642\u062F\u06CC\u0645\u06CC) \u062F\u06CC\u062F\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F."
    ],
    ru: ["\u0422\u0435\u0430\u0442\u0440\u0443 \u043F\u043E\u0447\u0442\u0438 \u0434\u0432\u0435\u0441\u0442\u0438 \u043F\u044F\u0442\u044C\u0434\u0435\u0441\u044F\u0442 \u043B\u0435\u0442.|\u062A\u0626\u0627\u062A\u0631 \u062A\u0642\u0631\u06CC\u0628\u0627\u064B \u06F2\u06F5\u06F0 \u0633\u0627\u0644 \u062F\u0627\u0631\u062F.", "\u0417\u0434\u0435\u0441\u044C \u0442\u0430\u043D\u0446\u0443\u044E\u0442 \u0431\u0430\u043B\u0435\u0442.|\u0627\u06CC\u0646\u200C\u062C\u0627 \u0628\u0627\u0644\u0647 \u0627\u062C\u0631\u0627 \u0645\u06CC\u200C\u0634\u0648\u062F.", "\xAB\u041B\u0435\u0431\u0435\u0434\u0438\u043D\u043E\u0435 \u043E\u0437\u0435\u0440\u043E\xBB \u043D\u0430\u0447\u0430\u043B\u043E\u0441\u044C \u0437\u0434\u0435\u0441\u044C.|\xAB\u062F\u0631\u06CC\u0627\u0686\u0647\u200C\u06CC \u0642\u0648\xBB \u0627\u0632 \u0627\u06CC\u0646\u200C\u062C\u0627 \u0634\u0631\u0648\u0639 \u0634\u062F."]
  },
  guide_canalside_mosaic_church: {
    title: "\u06A9\u0644\u06CC\u0633\u0627\u06CC \u0645\u0646\u062C\u06CC \u0628\u0631 \u062E\u0648\u0646 (\u0633\u0646\u200C\u067E\u062A\u0631\u0632\u0628\u0648\u0631\u06AF)",
    text: [
      "\u062F\u0631 \u06F1\u06F8\u06F8\u06F1 \u062A\u0632\u0627\u0631 \u0627\u0644\u06A9\u0633\u0627\u0646\u062F\u0631 \u062F\u0648\u0645 \u062F\u0631 \u0647\u0645\u06CC\u0646 \u0646\u0642\u0637\u0647 \u062F\u0631 \u06CC\u06A9 \u0633\u0648\u0621\u0642\u0635\u062F \u0632\u062E\u0645\u06CC \u0645\u0631\u06AF\u0628\u0627\u0631 \u0634\u062F. \u067E\u0633\u0631\u0634 \u0628\u0647 \u06CC\u0627\u062F\u0628\u0648\u062F \u0627\u0648 \u0627\u06CC\u0646 \u06A9\u0644\u06CC\u0633\u0627 \u0631\u0627 \u0633\u0627\u062E\u062A (\u06F1\u06F8\u06F8\u06F3 \u062A\u0627 \u06F1\u06F9\u06F0\u06F7).",
      "\u062F\u0627\u062E\u0644\u0634 \u062D\u062F\u0648\u062F \u06F7\u06F5\u06F0\u06F0 \u0645\u062A\u0631 \u0645\u0631\u0628\u0639 \u0645\u0648\u0632\u0627\u06CC\u06CC\u06A9 \u062F\u0627\u0631\u062F.",
      "\u{1F4A1} \u062F\u0631 \u062F\u0648\u0631\u0647\u200C\u06CC \u0634\u0648\u0631\u0648\u06CC \u0645\u062F\u062A\u06CC \u0627\u0646\u0628\u0627\u0631 \u0633\u0628\u0632\u06CC\u062C\u0627\u062A \u0628\u0648\u062F \u0648 \u0645\u0631\u062F\u0645 \u0628\u0647 \u0634\u0648\u062E\u06CC \xAB\u0645\u0646\u062C\u06CC\u0650 \u0631\u0648\u06CC \u0633\u06CC\u0628\u200C\u0632\u0645\u06CC\u0646\u06CC\xBB \u0635\u062F\u0627\u06CC\u0634 \u0645\u06CC\u200C\u06A9\u0631\u062F\u0646\u062F."
    ],
    ru: ["\u042D\u0442\u043E \u043F\u0430\u043C\u044F\u0442\u044C \u043E \u0446\u0430\u0440\u0435.|\u0627\u06CC\u0646 \u06CC\u0627\u062F\u0628\u0648\u062F \u062A\u0632\u0627\u0631 \u0627\u0633\u062A.", "\u0412\u043D\u0443\u0442\u0440\u0438 \u043C\u043D\u043E\u0433\u043E \u043C\u043E\u0437\u0430\u0438\u043A\u0438.|\u062F\u0627\u062E\u0644\u0634 \u0645\u0648\u0632\u0627\u06CC\u06CC\u06A9 \u0632\u06CC\u0627\u062F\u06CC \u0647\u0633\u062A.", "\u0420\u0430\u043D\u044C\u0448\u0435 \u0442\u0443\u0442 \u0445\u0440\u0430\u043D\u0438\u043B\u0438 \u043E\u0432\u043E\u0449\u0438.|\u0642\u0628\u0644\u0627\u064B \u0627\u06CC\u0646\u200C\u062C\u0627 \u0633\u0628\u0632\u06CC\u062C\u0627\u062A \u0646\u06AF\u0647 \u0645\u06CC\u200C\u062F\u0627\u0634\u062A\u0646\u062F."]
  },
  guide_imperial_fountain_palace: {
    title: "\u067E\u062A\u0631\u0647\u0648\u0641 (\u06A9\u0646\u0627\u0631 \u0633\u0646\u200C\u067E\u062A\u0631\u0632\u0628\u0648\u0631\u06AF)",
    text: [
      "\u067E\u062A\u0631 \u06A9\u0628\u06CC\u0631 \u0645\u06CC\u200C\u062E\u0648\u0627\u0633\u062A \u06A9\u0627\u062E\u06CC \u0647\u0645\u200C\u062A\u0631\u0627\u0632 \u0648\u0631\u0633\u0627\u06CC \u062F\u0627\u0634\u062A\u0647 \u0628\u0627\u0634\u062F \u0648 \u067E\u062A\u0631\u0647\u0648\u0641 \u062F\u0631 \u06F1\u06F7\u06F2\u06F3 \u0627\u0641\u062A\u062A\u0627\u062D \u0634\u062F.",
      "\u0645\u062C\u0633\u0645\u0647\u200C\u06CC \u0633\u0627\u0645\u0633\u0648\u0646 \u06A9\u0647 \u062F\u0647\u0627\u0646 \u0634\u06CC\u0631 \u0631\u0627 \u0628\u0627\u0632 \u0645\u06CC\u200C\u06A9\u0646\u062F\u060C \u0646\u0645\u0627\u062F \u067E\u06CC\u0631\u0648\u0632\u06CC \u0628\u0631 \u0633\u0648\u0626\u062F \u062F\u0631 \u067E\u0648\u0644\u062A\u0627\u0648\u0627 (\u06F1\u06F7\u06F0\u06F9) \u0627\u0633\u062A. \u06A9\u0627\u062E \u062F\u0631 \u062C\u0646\u06AF \u062C\u0647\u0627\u0646\u06CC \u062F\u0648\u0645 \u0648\u06CC\u0631\u0627\u0646 \u0648 \u0628\u0639\u062F \u0628\u0627\u0632\u0633\u0627\u0632\u06CC \u0634\u062F.",
      "\u{1F4A1} \u0641\u0648\u0627\u0631\u0647\u200C\u0647\u0627 \u067E\u0645\u067E \u0646\u062F\u0627\u0631\u0646\u062F \u0648 \u0628\u0627 \u0641\u0634\u0627\u0631 \u0637\u0628\u06CC\u0639\u06CC \u0622\u0628 \u0627\u0632 \u0628\u0644\u0646\u062F\u06CC \u06A9\u0627\u0631 \u0645\u06CC\u200C\u06A9\u0646\u0646\u062F. \u0628\u0639\u0636\u06CC \xAB\u0641\u0648\u0627\u0631\u0647\u200C\u06CC \u0634\u0648\u062E\u06CC\xBB \u0647\u0645 \u0647\u0633\u062A\u0646\u062F \u0648 \u0631\u0647\u06AF\u0630\u0631 \u0631\u0627 \u062E\u06CC\u0633 \u0645\u06CC\u200C\u06A9\u0646\u0646\u062F!"
    ],
    ru: ["\u042D\u0442\u043E \u0434\u0432\u043E\u0440\u0435\u0446 \u041F\u0435\u0442\u0440\u0430 \u041F\u0435\u0440\u0432\u043E\u0433\u043E.|\u0627\u06CC\u0646 \u06A9\u0627\u062E \u067E\u062A\u0631 \u0627\u0648\u0644 \u0627\u0633\u062A.", "\u0424\u043E\u043D\u0442\u0430\u043D\u044B \u0440\u0430\u0431\u043E\u0442\u0430\u044E\u0442 \u0431\u0435\u0437 \u043D\u0430\u0441\u043E\u0441\u043E\u0432.|\u0641\u0648\u0627\u0631\u0647\u200C\u0647\u0627 \u0628\u062F\u0648\u0646 \u067E\u0645\u067E \u06A9\u0627\u0631 \u0645\u06CC\u200C\u06A9\u0646\u0646\u062F.", "\u041E\u0441\u0442\u043E\u0440\u043E\u0436\u043D\u043E, \u043C\u043E\u0436\u043D\u043E \u043D\u0430\u043C\u043E\u043A\u043D\u0443\u0442\u044C!|\u0645\u0648\u0627\u0638\u0628 \u0628\u0627\u0634\u060C \u0645\u0645\u06A9\u0646 \u0627\u0633\u062A \u062E\u06CC\u0633 \u0634\u0648\u06CC!"]
  },
  guide_grand_art_museum: {
    title: "\u0627\u0631\u0645\u06CC\u062A\u0627\u0698 (\u0633\u0646\u200C\u067E\u062A\u0631\u0632\u0628\u0648\u0631\u06AF)",
    text: [
      "\u0645\u0644\u06A9\u0647 \u06A9\u0627\u062A\u0631\u06CC\u0646 \u062F\u0648\u0645 \u062F\u0631 \u06F1\u06F7\u06F6\u06F4 \u0645\u062C\u0645\u0648\u0639\u0647\u200C\u0627\u06CC \u0627\u0632 \u062A\u0627\u0628\u0644\u0648\u0647\u0627 \u062E\u0631\u06CC\u062F \u0648 \u0645\u0648\u0632\u0647 \u0627\u0632 \u0647\u0645\u0627\u0646\u200C\u062C\u0627 \u0622\u063A\u0627\u0632 \u0634\u062F. \u0627\u0632 \u06F1\u06F8\u06F5\u06F2 \u062F\u0631\u0647\u0627\u06CC\u0634 \u0628\u0647 \u0631\u0648\u06CC \u0639\u0645\u0648\u0645 \u0628\u0627\u0632 \u0634\u062F.",
      "\u0627\u0645\u0631\u0648\u0632 \u0628\u06CC\u0634 \u0627\u0632 \u0633\u0647 \u0645\u06CC\u0644\u06CC\u0648\u0646 \u0627\u062B\u0631 \u062F\u0627\u0631\u062F \u0648 \u0628\u062E\u0634\u06CC \u0627\u0632 \u0622\u0646 \u062F\u0631 \xAB\u06A9\u0627\u062E \u0632\u0645\u0633\u062A\u0627\u0646\u06CC\xBB \u062A\u0632\u0627\u0631\u0647\u0627\u0633\u062A.",
      "\u{1F4A1} \u06AF\u0631\u0628\u0647\u200C\u0647\u0627\u06CC \u0627\u0631\u0645\u06CC\u062A\u0627\u0698 \u0627\u0632 \u0642\u0631\u0646 \u06F1\u06F8 \u0646\u06AF\u0647\u0628\u0627\u0646 \u0645\u0648\u0632\u0647 \u062F\u0631 \u0628\u0631\u0627\u0628\u0631 \u0645\u0648\u0634\u200C\u0647\u0627 \u0647\u0633\u062A\u0646\u062F."
    ],
    ru: ["\u041C\u0443\u0437\u0435\u0439 \u043D\u0430\u0447\u0430\u043B\u0430 \u0415\u043A\u0430\u0442\u0435\u0440\u0438\u043D\u0430 \u0412\u0442\u043E\u0440\u0430\u044F.|\u06A9\u0627\u062A\u0631\u06CC\u0646 \u062F\u0648\u0645 \u0645\u0648\u0632\u0647 \u0631\u0627 \u0622\u063A\u0627\u0632 \u06A9\u0631\u062F.", "\u0417\u0434\u0435\u0441\u044C \u0442\u0440\u0438 \u043C\u0438\u043B\u043B\u0438\u043E\u043D\u0430 \u0432\u0435\u0449\u0435\u0439.|\u0627\u06CC\u0646\u200C\u062C\u0627 \u0633\u0647 \u0645\u06CC\u0644\u06CC\u0648\u0646 \u0627\u062B\u0631 \u0647\u0633\u062A.", "\u0412 \u043C\u0443\u0437\u0435\u0435 \u0436\u0438\u0432\u0443\u0442 \u043A\u043E\u0442\u044B.|\u062F\u0631 \u0645\u0648\u0632\u0647 \u06AF\u0631\u0628\u0647\u200C\u0647\u0627 \u0632\u0646\u062F\u06AF\u06CC \u0645\u06CC\u200C\u06A9\u0646\u0646\u062F."]
  },
  guide_skyline_academy_tower: {
    title: "\u062F\u0627\u0646\u0634\u06AF\u0627\u0647 \u062F\u0648\u0644\u062A\u06CC \u0645\u0633\u06A9\u0648",
    text: [
      "\u062F\u0627\u0646\u0634\u06AF\u0627\u0647 \u0631\u0627 \u062F\u0631 \u06F1\u06F7\u06F5\u06F5 \u0628\u0627 \u062A\u0644\u0627\u0634 \u0644\u0648\u0645\u0648\u0646\u0648\u0633\u0648\u0641 \u0628\u0646\u06CC\u0627\u0646 \u06AF\u0630\u0627\u0634\u062A\u0646\u062F. \u0628\u0631\u062C \u0627\u0635\u0644\u06CC \u0627\u0645\u0631\u0648\u0632 \u0628\u06CC\u0646 \u06F1\u06F9\u06F4\u06F9 \u0648 \u06F1\u06F9\u06F5\u06F3 \u0633\u0627\u062E\u062A\u0647 \u0634\u062F \u0648 \u0632\u0646\u062F\u0627\u0646\u06CC\u0627\u0646 \u0627\u0631\u062F\u0648\u06AF\u0627\u0647\u200C\u0647\u0627 \u0647\u0645 \u062F\u0631 \u0633\u0627\u062E\u062A \u0622\u0646 \u06A9\u0627\u0631 \u06A9\u0631\u062F\u0646\u062F.",
      "\u06CC\u06A9\u06CC \u0627\u0632 \xAB\u0647\u0641\u062A \u062E\u0648\u0627\u0647\u0631\xBB\u060C \u0622\u0633\u0645\u0627\u0646\u200C\u062E\u0631\u0627\u0634\u200C\u0647\u0627\u06CC \u062F\u0648\u0631\u0647\u200C\u06CC \u0627\u0633\u062A\u0627\u0644\u06CC\u0646\u060C \u0627\u0633\u062A.",
      "\u{1F4A1} \u0628\u0627 \u062D\u062F\u0648\u062F \u06F2\u06F4\u06F0 \u0645\u062A\u0631\u060C \u062A\u0627 \u06F1\u06F9\u06F9\u06F0 \u0628\u0644\u0646\u062F\u062A\u0631\u06CC\u0646 \u0633\u0627\u062E\u062A\u0645\u0627\u0646 \u0627\u0631\u0648\u067E\u0627 \u0628\u0648\u062F."
    ],
    ru: ["\u0423\u043D\u0438\u0432\u0435\u0440\u0441\u0438\u0442\u0435\u0442 \u043E\u0441\u043D\u043E\u0432\u0430\u043B\u0438 \u0434\u0430\u0432\u043D\u043E.|\u062F\u0627\u0646\u0634\u06AF\u0627\u0647 \u0633\u0627\u0644\u200C\u0647\u0627 \u067E\u06CC\u0634 \u0628\u0646\u06CC\u0627\u0646 \u0634\u062F.", "\u041B\u043E\u043C\u043E\u043D\u043E\u0441\u043E\u0432 \u0431\u044B\u043B \u0432\u0435\u043B\u0438\u043A\u0438\u0439 \u0443\u0447\u0451\u043D\u044B\u0439.|\u0644\u0648\u0645\u0648\u0646\u0648\u0633\u0648\u0641 \u062F\u0627\u0646\u0634\u0645\u0646\u062F \u0628\u0632\u0631\u06AF\u06CC \u0628\u0648\u062F.", "\u0411\u0430\u0448\u043D\u044F \u043E\u0447\u0435\u043D\u044C \u0432\u044B\u0441\u043E\u043A\u0430\u044F.|\u0628\u0631\u062C \u062E\u06CC\u0644\u06CC \u0628\u0644\u0646\u062F \u0627\u0633\u062A."]
  },
  guide_white_gold_cathedral: {
    title: "\u06A9\u0644\u06CC\u0633\u0627\u06CC \u0645\u0633\u06CC\u062D \u0645\u0646\u062C\u06CC (\u0645\u0633\u06A9\u0648)",
    text: [
      "\u0627\u0644\u06A9\u0633\u0627\u0646\u062F\u0631 \u0627\u0648\u0644 \u0628\u0631\u0627\u06CC \u0634\u06A9\u0631\u06AF\u0632\u0627\u0631\u06CC \u0627\u0632 \u067E\u06CC\u0631\u0648\u0632\u06CC \u0628\u0631 \u0646\u0627\u067E\u0644\u0626\u0648\u0646 \u062F\u0633\u062A\u0648\u0631 \u0633\u0627\u062E\u062A\u0634 \u0631\u0627 \u062F\u0627\u062F. \u0633\u0627\u062E\u062A \u0622\u0646 \u0627\u0632 \u06F1\u06F8\u06F3\u06F9 \u062A\u0627 \u06F1\u06F8\u06F8\u06F3 \u0637\u0648\u0644 \u06A9\u0634\u06CC\u062F.",
      "\u062F\u0631 \u06F1\u06F9\u06F3\u06F1 \u0622\u0646 \u0631\u0627 \u0645\u0646\u0641\u062C\u0631 \u06A9\u0631\u062F\u0646\u062F \u062A\u0627 \xAB\u06A9\u0627\u062E \u0634\u0648\u0631\u0627\u0647\u0627\xBB \u0628\u0633\u0627\u0632\u0646\u062F\u061B \u06A9\u0627\u062E\u06CC \u06A9\u0647 \u0647\u0631\u06AF\u0632 \u0633\u0627\u062E\u062A\u0647 \u0646\u0634\u062F. \u0628\u06CC\u0646 \u06F1\u06F9\u06F9\u06F4 \u0648 \u06F2\u06F0\u06F0\u06F0 \u06A9\u0644\u06CC\u0633\u0627 \u062F\u0648\u0628\u0627\u0631\u0647 \u0628\u0646\u0627 \u0634\u062F.",
      "\u{1F4A1} \u062F\u0631 \u062C\u0627\u06CC \u0622\u0646 \u0633\u0627\u0644\u200C\u0647\u0627 \u06CC\u06A9 \u0627\u0633\u062A\u062E\u0631 \u0631\u0648\u0628\u0627\u0632 \u0628\u0632\u0631\u06AF \u0628\u0647 \u0646\u0627\u0645 \xAB\u0645\u0633\u06A9\u0648\u0627\xBB \u0628\u0648\u062F!"
    ],
    ru: ["\u0425\u0440\u0430\u043C \u043F\u043E\u043C\u043D\u0438\u0442 \u043F\u043E\u0431\u0435\u0434\u0443.|\u0627\u06CC\u0646 \u0645\u0639\u0628\u062F \u06CC\u0627\u062F\u0622\u0648\u0631 \u067E\u06CC\u0631\u0648\u0632\u06CC \u0627\u0633\u062A.", "\u0415\u0433\u043E \u0440\u0430\u0437\u0440\u0443\u0448\u0438\u043B\u0438 \u0438 \u043F\u043E\u0441\u0442\u0440\u043E\u0438\u043B\u0438 \u0441\u043D\u043E\u0432\u0430.|\u0648\u06CC\u0631\u0627\u0646\u0634 \u06A9\u0631\u062F\u0646\u062F \u0648 \u062F\u0648\u0628\u0627\u0631\u0647 \u0633\u0627\u062E\u062A\u0646\u062F.", "\u0417\u0434\u0435\u0441\u044C \u0431\u044B\u043B \u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u0431\u0430\u0441\u0441\u0435\u0439\u043D.|\u0627\u06CC\u0646\u200C\u062C\u0627 \u0627\u0633\u062A\u062E\u0631 \u0628\u0632\u0631\u06AF\u06CC \u0628\u0648\u062F."]
  },
  guide_monument_of_valor: {
    title: "\xAB\u0645\u0627\u0645 \u0645\u06CC\u0647\u0646 \u0641\u0631\u0627\u0645\u06CC\u200C\u062E\u0648\u0627\u0646\u062F\xBB (\u0648\u0644\u06AF\u0648\u06AF\u0631\u0627\u062F)",
    text: [
      "\u0631\u0648\u06CC \u062A\u067E\u0647\u200C\u06CC \xAB\u0645\u0627\u0645\u0627\u06CC\u0641 \u06A9\u0648\u0631\u06AF\u0627\u0646\xBB \u0628\u0647 \u06CC\u0627\u062F \u0646\u0628\u0631\u062F \u0627\u0633\u062A\u0627\u0644\u06CC\u0646\u06AF\u0631\u0627\u062F (\u06F1\u06F9\u06F4\u06F2\u2013\u06F1\u06F9\u06F4\u06F3)\u060C \u06CC\u06A9\u06CC \u0627\u0632 \u062E\u0648\u0646\u06CC\u0646\u200C\u062A\u0631\u06CC\u0646 \u0646\u0628\u0631\u062F\u0647\u0627\u06CC \u062A\u0627\u0631\u06CC\u062E\u060C \u0633\u0627\u062E\u062A\u0647 \u0648 \u062F\u0631 \u06F1\u06F9\u06F6\u06F7 \u0631\u0648\u0646\u0645\u0627\u06CC\u06CC \u0634\u062F.",
      "\u0627\u0631\u062A\u0641\u0627\u0639 \u0645\u062C\u0633\u0645\u0647 \u0628\u0627 \u0634\u0645\u0634\u06CC\u0631 \u06F8\u06F5 \u0645\u062A\u0631 \u0627\u0633\u062A. \u06F2\u06F0\u06F0 \u067E\u0644\u0647\u200C\u06CC \u0645\u0633\u06CC\u0631 \u0646\u0645\u0627\u062F \u06F2\u06F0\u06F0 \u0631\u0648\u0632 \u0646\u0628\u0631\u062F \u0627\u0633\u062A.",
      "\u{1F4A1} \u0645\u062C\u0633\u0645\u0647 \u0628\u0647 \u067E\u0627\u06CC\u0647\u200C\u0627\u0634 \u067E\u06CC\u0686 \u0646\u0634\u062F\u0647 \u0648 \u0639\u0645\u062F\u062A\u0627\u064B \u0628\u0627 \u0648\u0632\u0646 \u062E\u0648\u062F\u0634 \u0627\u06CC\u0633\u062A\u0627\u062F\u0647 \u0627\u0633\u062A."
    ],
    ru: ["\u042D\u0442\u043E \u043F\u0430\u043C\u044F\u0442\u044C \u043E \u0432\u043E\u0439\u043D\u0435.|\u0627\u06CC\u0646 \u06CC\u0627\u062F\u0628\u0648\u062F \u062C\u0646\u06AF \u0627\u0633\u062A.", "\u0421\u0442\u0430\u0442\u0443\u044F \u043E\u0447\u0435\u043D\u044C \u0431\u043E\u043B\u044C\u0448\u0430\u044F.|\u0645\u062C\u0633\u0645\u0647 \u062E\u06CC\u0644\u06CC \u0628\u0632\u0631\u06AF \u0627\u0633\u062A.", "\u0417\u0434\u0435\u0441\u044C \u0434\u0432\u0435\u0441\u0442\u0438 \u0441\u0442\u0443\u043F\u0435\u043D\u0435\u0439.|\u0627\u06CC\u0646\u200C\u062C\u0627 \u062F\u0648\u06CC\u0633\u062A \u067E\u0644\u0647 \u0647\u0633\u062A."]
  }
};

// src/systems/dialoguePanel.ts
import * as THREE19 from "three";

// src/stores/dialogueTrees.ts
var c = (ru, fa, rr, rf, next) => ({ ru, fa, reply: [{ ru: rr, fa: rf }], next });
var tree = (ru, fa, words, choices) => ({ greeting: [{ ru, fa }], words, choices });
var TREES = {
  hosp_rec_1: tree(
    "\u0417\u0434\u0440\u0430\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435! \u0427\u0435\u043C \u043F\u043E\u043C\u043E\u0447\u044C?",
    "\u0633\u0644\u0627\u0645! \u0686\u0647 \u06A9\u0645\u06A9\u06CC \u06A9\u0646\u0645\u061F",
    [["\u0432\u0440\u0430\u0447", "\u062F\u06A9\u062A\u0631"], ["\u0437\u0430\u043F\u0438\u0441\u044C", "\u0646\u0648\u0628\u062A"], ["\u043F\u0430\u0441\u043F\u043E\u0440\u0442", "\u06AF\u0630\u0631\u0646\u0627\u0645\u0647"]],
    [
      c("\u042F \u0445\u043E\u0447\u0443 \u0437\u0430\u043F\u0438\u0441\u0430\u0442\u044C\u0441\u044F \u043A \u0432\u0440\u0430\u0447\u0443.", "\u0645\u06CC\u200C\u062E\u0648\u0627\u0647\u0645 \u0646\u0648\u0628\u062A \u062F\u06A9\u062A\u0631 \u0628\u06AF\u06CC\u0631\u0645.", "\u041A \u043A\u0430\u043A\u043E\u043C\u0443 \u0432\u0440\u0430\u0447\u0443?", "\u06A9\u062F\u0627\u0645 \u062F\u06A9\u062A\u0631\u061F", [
        c("\u041A \u0442\u0435\u0440\u0430\u043F\u0435\u0432\u0442\u0443.", "\u062F\u06A9\u062A\u0631 \u0639\u0645\u0648\u0645\u06CC.", "\u0421\u0435\u0433\u043E\u0434\u043D\u044F \u0438\u043B\u0438 \u0437\u0430\u0432\u0442\u0440\u0430?", "\u0627\u0645\u0631\u0648\u0632 \u06CC\u0627 \u0641\u0631\u062F\u0627\u061F", [
          c("\u0421\u0435\u0433\u043E\u0434\u043D\u044F, \u043F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430.", "\u0627\u0645\u0631\u0648\u0632\u060C \u0644\u0637\u0641\u0627\u064B.", "\u0412 \u0442\u0440\u0438 \u0447\u0430\u0441\u0430. \u0412\u0430\u0448 \u043F\u0430\u0441\u043F\u043E\u0440\u0442?", "\u0633\u0627\u0639\u062A \u0633\u0647. \u06AF\u0630\u0631\u0646\u0627\u0645\u0647\u200C\u062A\u0627\u0646\u061F", [
            c("\u0412\u043E\u0442 \u043C\u043E\u0439 \u043F\u0430\u0441\u043F\u043E\u0440\u0442.", "\u0627\u06CC\u0646 \u06AF\u0630\u0631\u0646\u0627\u0645\u0647\u200C\u0627\u0645.", "\u0421\u043F\u0430\u0441\u0438\u0431\u043E. \u041A\u0430\u0431\u0438\u043D\u0435\u0442 \u043F\u044F\u0442\u044C.", "\u0645\u0645\u0646\u0648\u0646. \u0627\u062A\u0627\u0642 \u067E\u0646\u062C.", [c("\u0421\u043A\u043E\u043B\u044C\u043A\u043E \u044D\u0442\u043E \u0441\u0442\u043E\u0438\u0442?", "\u0647\u0632\u06CC\u0646\u0647\u200C\u0627\u0634 \u0686\u0642\u062F\u0631 \u0627\u0633\u062A\u061F", "\u0423 \u0432\u0430\u0441 \u0435\u0441\u0442\u044C \u0441\u0442\u0440\u0430\u0445\u043E\u0432\u043A\u0430?", "\u0628\u06CC\u0645\u0647 \u062F\u0627\u0631\u06CC\u062F\u061F", [c("\u0414\u0430, \u0432\u043E\u0442 \u043F\u043E\u043B\u0438\u0441.", "\u0628\u0644\u0647\u060C \u0627\u06CC\u0646 \u0628\u06CC\u0645\u0647\u200C\u0646\u0627\u0645\u0647.", "\u0422\u043E\u0433\u0434\u0430 \u0431\u0435\u0441\u043F\u043B\u0430\u0442\u043D\u043E.", "\u067E\u0633 \u0631\u0627\u06CC\u06AF\u0627\u0646 \u0627\u0633\u062A.", [c("\u0413\u0434\u0435 \u0436\u0434\u0430\u0442\u044C?", "\u06A9\u062C\u0627 \u0645\u0646\u062A\u0638\u0631 \u0628\u0645\u0627\u0646\u0645\u061F", "\u0423 \u043A\u0430\u0431\u0438\u043D\u0435\u0442\u0430, \u043D\u0430 \u0441\u0442\u0443\u043B\u0435.", "\u06A9\u0646\u0627\u0631 \u0627\u062A\u0627\u0642\u060C \u0631\u0648\u06CC \u0635\u0646\u062F\u0644\u06CC.", [c("\u0421\u043F\u0430\u0441\u0438\u0431\u043E \u0431\u043E\u043B\u044C\u0448\u043E\u0435!", "\u062E\u06CC\u0644\u06CC \u0645\u0645\u0646\u0648\u0646!", "\u041F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430. \u041D\u0435 \u0431\u043E\u043B\u0435\u0439\u0442\u0435!", "\u062E\u0648\u0627\u0647\u0634 \u0645\u06CC\u200C\u06A9\u0646\u0645. \u0633\u0644\u0627\u0645\u062A \u0628\u0627\u0634\u06CC\u062F!")])]), c("\u041D\u0435\u0442 \u0441\u0442\u0440\u0430\u0445\u043E\u0432\u043A\u0438.", "\u0628\u06CC\u0645\u0647 \u0646\u062F\u0627\u0631\u0645.", "\u0422\u043E\u0433\u0434\u0430 \u0442\u044B\u0441\u044F\u0447\u0430 \u0440\u0443\u0431\u043B\u0435\u0439.", "\u067E\u0633 \u0647\u0632\u0627\u0631 \u0631\u0648\u0628\u0644.", [c("\u041C\u043E\u0436\u043D\u043E \u043A\u0430\u0440\u0442\u043E\u0439?", "\u0628\u0627 \u06A9\u0627\u0631\u062A \u0645\u06CC\u200C\u0634\u0648\u062F\u061F", "\u0414\u0430, \u043A\u043E\u043D\u0435\u0447\u043D\u043E.", "\u0628\u0644\u0647\u060C \u062D\u062A\u0645\u0627\u064B.")])])]),
            c("\u0423 \u043C\u0435\u043D\u044F \u043D\u0435\u0442 \u043F\u0430\u0441\u043F\u043E\u0440\u0442\u0430.", "\u06AF\u0630\u0631\u0646\u0627\u0645\u0647 \u0646\u062F\u0627\u0631\u0645.", "\u041D\u0443\u0436\u0435\u043D \u043F\u0430\u0441\u043F\u043E\u0440\u0442 \u0438\u043B\u0438 \u043A\u0430\u0440\u0442\u0430.", "\u06AF\u0630\u0631\u0646\u0627\u0645\u0647 \u06CC\u0627 \u06A9\u0627\u0631\u062A \u0644\u0627\u0632\u0645 \u0627\u0633\u062A.")
          ]),
          c("\u0417\u0430\u0432\u0442\u0440\u0430 \u0443\u0442\u0440\u043E\u043C.", "\u0641\u0631\u062F\u0627 \u0635\u0628\u062D.", "\u0425\u043E\u0440\u043E\u0448\u043E, \u0432 \u0434\u0435\u0432\u044F\u0442\u044C \u0447\u0430\u0441\u043E\u0432.", "\u0628\u0627\u0634\u062F\u060C \u0633\u0627\u0639\u062A \u0646\u0647.")
        ]),
        c("\u041A \u0441\u0442\u043E\u043C\u0430\u0442\u043E\u043B\u043E\u0433\u0443.", "\u062F\u0646\u062F\u0627\u0646\u200C\u067E\u0632\u0634\u06A9.", "\u0415\u0441\u0442\u044C \u0432\u0440\u0435\u043C\u044F \u0432 \u043F\u044F\u0442\u043D\u0438\u0446\u0443.", "\u062C\u0645\u0639\u0647 \u0648\u0642\u062A \u062F\u0627\u0631\u06CC\u0645.")
      ]),
      c("\u0413\u0434\u0435 \u043A\u0430\u0431\u0438\u043D\u0435\u0442 \u0432\u0440\u0430\u0447\u0430?", "\u0627\u062A\u0627\u0642 \u062F\u06A9\u062A\u0631 \u06A9\u062C\u0627\u0633\u062A\u061F", "\u041F\u0440\u044F\u043C\u043E \u0438 \u043D\u0430\u043F\u0440\u0430\u0432\u043E.", "\u0645\u0633\u062A\u0642\u06CC\u0645 \u0648 \u0633\u0645\u062A \u0631\u0627\u0633\u062A.", [
        c("\u042D\u0442\u043E \u0434\u0430\u043B\u0435\u043A\u043E?", "\u062F\u0648\u0631 \u0627\u0633\u062A\u061F", "\u041D\u0435\u0442, \u043E\u0434\u043D\u0430 \u043C\u0438\u043D\u0443\u0442\u0430.", "\u0646\u0647\u060C \u06CC\u06A9 \u062F\u0642\u06CC\u0642\u0647."),
        c("\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435, \u043F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430.", "\u0644\u0637\u0641\u0627\u064B \u062A\u06A9\u0631\u0627\u0631 \u06A9\u0646\u06CC\u062F.", "\u041F\u0440\u044F\u043C\u043E, \u043F\u043E\u0442\u043E\u043C \u043D\u0430\u043F\u0440\u0430\u0432\u043E.", "\u0645\u0633\u062A\u0642\u06CC\u0645\u060C \u0628\u0639\u062F \u0631\u0627\u0633\u062A.")
      ])
    ]
  ),
  gp_doc_1: tree(
    "\u0417\u0434\u0440\u0430\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435! \u0427\u0442\u043E \u0443 \u0432\u0430\u0441 \u0431\u043E\u043B\u0438\u0442?",
    "\u0633\u0644\u0627\u0645! \u06A9\u062C\u0627\u06CC\u062A\u0627\u0646 \u062F\u0631\u062F \u0645\u06CC\u200C\u06A9\u0646\u062F\u061F",
    [["\u0431\u043E\u043B\u0438\u0442", "\u062F\u0631\u062F \u0645\u06CC\u200C\u06A9\u0646\u062F"], ["\u0433\u043E\u0440\u043B\u043E", "\u06AF\u0644\u0648"], ["\u043B\u0435\u043A\u0430\u0440\u0441\u0442\u0432\u043E", "\u062F\u0627\u0631\u0648"]],
    [
      c("\u0423 \u043C\u0435\u043D\u044F \u0431\u043E\u043B\u0438\u0442 \u0433\u043E\u0440\u043B\u043E.", "\u06AF\u0644\u0648\u06CC\u0645 \u062F\u0631\u062F \u0645\u06CC\u200C\u06A9\u0646\u062F.", "\u0410 \u0442\u0435\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0440\u0430 \u0435\u0441\u0442\u044C?", "\u062A\u0628 \u0647\u0645 \u062F\u0627\u0631\u06CC\u062F\u061F", [
        c("\u0414\u0430, \u0442\u0440\u0438\u0434\u0446\u0430\u0442\u044C \u0432\u043E\u0441\u0435\u043C\u044C.", "\u0628\u0644\u0647\u060C \u0633\u06CC \u0648 \u0647\u0634\u062A.", "\u0415\u0441\u0442\u044C \u043A\u0430\u0448\u0435\u043B\u044C?", "\u0633\u0631\u0641\u0647 \u062F\u0627\u0631\u06CC\u062F\u061F", [
          c("\u0414\u0430, \u0441\u0438\u043B\u044C\u043D\u044B\u0439 \u043A\u0430\u0448\u0435\u043B\u044C.", "\u0628\u0644\u0647\u060C \u0633\u0631\u0641\u0647\u200C\u06CC \u0634\u062F\u06CC\u062F.", "\u0412\u043E\u0442 \u0440\u0435\u0446\u0435\u043F\u0442. \u041F\u0435\u0439\u0442\u0435 \u0447\u0430\u0439.", "\u0627\u06CC\u0646 \u0646\u0633\u062E\u0647. \u0686\u0627\u06CC \u0628\u0646\u0648\u0634\u06CC\u062F.", [
            c("\u041A\u0430\u043A \u043F\u0438\u0442\u044C \u043B\u0435\u043A\u0430\u0440\u0441\u0442\u0432\u043E?", "\u062F\u0627\u0631\u0648 \u0631\u0627 \u0686\u0637\u0648\u0631 \u0628\u062E\u0648\u0631\u0645\u061F", "\u0414\u0432\u0430 \u0440\u0430\u0437\u0430 \u0432 \u0434\u0435\u043D\u044C.", "\u0631\u0648\u0632\u06CC \u062F\u0648 \u0628\u0627\u0631.", [c("\u0414\u043E \u0435\u0434\u044B \u0438\u043B\u0438 \u043F\u043E\u0441\u043B\u0435?", "\u0642\u0628\u0644 \u063A\u0630\u0627 \u06CC\u0627 \u0628\u0639\u062F\u0634\u061F", "\u041F\u043E\u0441\u043B\u0435 \u0435\u0434\u044B.", "\u0628\u0639\u062F \u0627\u0632 \u063A\u0630\u0627.", [c("\u0413\u0434\u0435 \u043A\u0443\u043F\u0438\u0442\u044C \u043B\u0435\u043A\u0430\u0440\u0441\u0442\u0432\u043E?", "\u062F\u0627\u0631\u0648 \u0631\u0627 \u0627\u0632 \u06A9\u062C\u0627 \u0628\u062E\u0631\u0645\u061F", "\u0412 \u0430\u043F\u0442\u0435\u043A\u0435 \u0432\u043D\u0438\u0437\u0443.", "\u0627\u0632 \u062F\u0627\u0631\u0648\u062E\u0627\u0646\u0647\u200C\u06CC \u067E\u0627\u06CC\u06CC\u0646.", [c("\u041A\u043E\u0433\u0434\u0430 \u043F\u0440\u0438\u0439\u0442\u0438 \u0441\u043D\u043E\u0432\u0430?", "\u06A9\u06CC \u062F\u0648\u0628\u0627\u0631\u0647 \u0628\u06CC\u0627\u06CC\u0645\u061F", "\u0427\u0435\u0440\u0435\u0437 \u0442\u0440\u0438 \u0434\u043D\u044F.", "\u0633\u0647 \u0631\u0648\u0632 \u062F\u06CC\u06AF\u0631.", [c("\u041C\u043E\u0436\u043D\u043E \u043D\u0430 \u0443\u0447\u0451\u0431\u0443?", "\u0645\u06CC\u200C\u062A\u0648\u0627\u0646\u0645 \u0633\u0631 \u06A9\u0644\u0627\u0633 \u0628\u0631\u0648\u0645\u061F", "\u041D\u0435\u0442, \u043E\u0442\u0434\u044B\u0445\u0430\u0439\u0442\u0435 \u0434\u043E\u043C\u0430.", "\u0646\u0647\u060C \u062E\u0627\u0646\u0647 \u0627\u0633\u062A\u0631\u0627\u062D\u062A \u06A9\u0646\u06CC\u062F.")])])])]),
            c("\u041C\u043D\u0435 \u043D\u0443\u0436\u043D\u0430 \u0441\u043F\u0440\u0430\u0432\u043A\u0430.", "\u06AF\u0648\u0627\u0647\u06CC \u0644\u0627\u0632\u0645 \u062F\u0627\u0631\u0645.", "\u0425\u043E\u0440\u043E\u0448\u043E, \u0432\u043E\u0442 \u0441\u043F\u0440\u0430\u0432\u043A\u0430.", "\u0628\u0627\u0634\u062F\u060C \u0627\u06CC\u0646 \u06AF\u0648\u0627\u0647\u06CC.")
          ]),
          c("\u041D\u0435\u0442 \u043A\u0430\u0448\u043B\u044F.", "\u0633\u0631\u0641\u0647 \u0646\u062F\u0627\u0631\u0645.", "\u0425\u043E\u0440\u043E\u0448\u043E. \u041E\u0442\u0434\u044B\u0445\u0430\u0439\u0442\u0435 \u0434\u043E\u043C\u0430.", "\u062E\u0648\u0628 \u0627\u0633\u062A. \u062F\u0631 \u062E\u0627\u0646\u0647 \u0627\u0633\u062A\u0631\u0627\u062D\u062A \u06A9\u0646\u06CC\u062F.")
        ]),
        c("\u041D\u0435\u0442 \u0442\u0435\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0440\u044B.", "\u062A\u0628 \u0646\u062F\u0627\u0631\u0645.", "\u041F\u0435\u0439\u0442\u0435 \u0442\u0451\u043F\u043B\u0443\u044E \u0432\u043E\u0434\u0443.", "\u0622\u0628 \u06AF\u0631\u0645 \u0628\u0646\u0648\u0634\u06CC\u062F.")
      ]),
      c("\u0423 \u043C\u0435\u043D\u044F \u0431\u043E\u043B\u0438\u0442 \u0433\u043E\u043B\u043E\u0432\u0430.", "\u0633\u0631\u0645 \u062F\u0631\u062F \u0645\u06CC\u200C\u06A9\u0646\u062F.", "\u0414\u0430\u0432\u043D\u043E \u0431\u043E\u043B\u0438\u0442?", "\u062E\u06CC\u0644\u06CC \u0648\u0642\u062A \u0627\u0633\u062A\u061F", [
        c("\u0421\u043E \u0432\u0447\u0435\u0440\u0430.", "\u0627\u0632 \u062F\u06CC\u0631\u0648\u0632.", "\u0412\u043E\u0442 \u0442\u0430\u0431\u043B\u0435\u0442\u043A\u0438.", "\u0627\u06CC\u0646 \u0642\u0631\u0635\u200C\u0647\u0627."),
        c("\u0423\u0436\u0435 \u043D\u0435\u0434\u0435\u043B\u044E.", "\u06CC\u06A9 \u0647\u0641\u062A\u0647 \u0627\u0633\u062A.", "\u041D\u0443\u0436\u0435\u043D \u0430\u043D\u0430\u043B\u0438\u0437 \u043A\u0440\u043E\u0432\u0438.", "\u0622\u0632\u0645\u0627\u06CC\u0634 \u062E\u0648\u0646 \u0644\u0627\u0632\u0645 \u0627\u0633\u062A.")
      ])
    ]
  ),
  auto_showroom: tree(
    "\u0417\u0434\u0440\u0430\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435! \u0412\u0430\u043C \u043D\u0443\u0436\u043D\u0430 \u043C\u0430\u0448\u0438\u043D\u0430?",
    "\u0633\u0644\u0627\u0645! \u0645\u0627\u0634\u06CC\u0646 \u0645\u06CC\u200C\u062E\u0648\u0627\u0647\u06CC\u062F\u061F",
    [["\u043C\u0430\u0448\u0438\u043D\u0430", "\u0645\u0627\u0634\u06CC\u0646"], ["\u0446\u0435\u043D\u0430", "\u0642\u06CC\u0645\u062A"], ["\u0441\u043A\u0438\u0434\u043A\u0430", "\u062A\u062E\u0641\u06CC\u0641"]],
    [
      c("\u0414\u0430, \u043F\u043E\u043A\u0430\u0436\u0438\u0442\u0435 \u0441\u0435\u0434\u0430\u043D.", "\u0628\u0644\u0647\u060C \u0633\u062F\u0627\u0646 \u0631\u0627 \u0646\u0634\u0627\u0646 \u062F\u0647\u06CC\u062F.", "\u0412\u043E\u0442 \u043D\u043E\u0432\u0430\u044F \u043C\u043E\u0434\u0435\u043B\u044C.", "\u0627\u06CC\u0646 \u0645\u062F\u0644 \u062C\u062F\u06CC\u062F \u0627\u0633\u062A.", [
        c("\u0421\u043A\u043E\u043B\u044C\u043A\u043E \u043E\u043D\u0430 \u0441\u0442\u043E\u0438\u0442?", "\u0642\u06CC\u0645\u062A\u0634 \u0686\u0642\u062F\u0631 \u0627\u0633\u062A\u061F", "\u0414\u0432\u0430 \u043C\u0438\u043B\u043B\u0438\u043E\u043D\u0430 \u0440\u0443\u0431\u043B\u0435\u0439.", "\u062F\u0648 \u0645\u06CC\u0644\u06CC\u0648\u0646 \u0631\u0648\u0628\u0644.", [
          c("\u0415\u0441\u0442\u044C \u0441\u043A\u0438\u0434\u043A\u0430?", "\u062A\u062E\u0641\u06CC\u0641 \u062F\u0627\u0631\u062F\u061F", "\u0414\u043B\u044F \u0441\u0442\u0443\u0434\u0435\u043D\u0442\u043E\u0432 \u043F\u044F\u0442\u044C \u043F\u0440\u043E\u0446\u0435\u043D\u0442\u043E\u0432.", "\u0628\u0631\u0627\u06CC \u062F\u0627\u0646\u0634\u062C\u0648 \u067E\u0646\u062C \u062F\u0631\u0635\u062F.", [
            c("\u041C\u043E\u0436\u043D\u043E \u0432 \u043A\u0440\u0435\u0434\u0438\u0442?", "\u0642\u0633\u0637\u06CC \u0645\u06CC\u200C\u0634\u0648\u062F\u061F", "\u0414\u0430, \u043D\u0443\u0436\u0435\u043D \u043F\u0430\u0441\u043F\u043E\u0440\u0442.", "\u0628\u0644\u0647\u060C \u06AF\u0630\u0631\u0646\u0627\u0645\u0647 \u0644\u0627\u0632\u0645 \u0627\u0633\u062A.", [c("\u0412\u043E\u0442 \u043C\u043E\u0439 \u043F\u0430\u0441\u043F\u043E\u0440\u0442.", "\u0627\u06CC\u0646 \u06AF\u0630\u0631\u0646\u0627\u0645\u0647\u200C\u0627\u0645.", "\u0412\u044B \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442\u0435?", "\u06A9\u0627\u0631 \u0645\u06CC\u200C\u06A9\u0646\u06CC\u062F\u061F", [c("\u041D\u0435\u0442, \u044F \u0441\u0442\u0443\u0434\u0435\u043D\u0442.", "\u0646\u0647\u060C \u062F\u0627\u0646\u0634\u062C\u0648 \u0647\u0633\u062A\u0645.", "\u041D\u0443\u0436\u0435\u043D \u043F\u0435\u0440\u0432\u044B\u0439 \u0432\u0437\u043D\u043E\u0441.", "\u067E\u06CC\u0634\u200C\u067E\u0631\u062F\u0627\u062E\u062A \u0644\u0627\u0632\u0645 \u0627\u0633\u062A.", [c("\u0421\u043A\u043E\u043B\u044C\u043A\u043E \u043F\u043B\u0430\u0442\u0438\u0442\u044C?", "\u0686\u0642\u062F\u0631 \u0628\u0627\u06CC\u062F \u0628\u062F\u0647\u0645\u061F", "\u0414\u0432\u0435\u0441\u0442\u0438 \u0442\u044B\u0441\u044F\u0447 \u0440\u0443\u0431\u043B\u0435\u0439.", "\u062F\u0648\u06CC\u0633\u062A \u0647\u0632\u0627\u0631 \u0631\u0648\u0628\u0644.", [c("\u041C\u043D\u0435 \u043D\u0430\u0434\u043E \u043F\u043E\u0434\u0443\u043C\u0430\u0442\u044C.", "\u0628\u0627\u06CC\u062F \u0641\u06A9\u0631 \u06A9\u0646\u0645.", "\u0425\u043E\u0440\u043E\u0448\u043E. \u0412\u043E\u0442 \u043C\u043E\u0439 \u043D\u043E\u043C\u0435\u0440.", "\u0628\u0627\u0634\u062F. \u0627\u06CC\u0646 \u0634\u0645\u0627\u0631\u0647\u200C\u06CC \u0645\u0646.")])]), c("\u0414\u0430, \u044F \u0440\u0430\u0431\u043E\u0442\u0430\u044E.", "\u0628\u0644\u0647\u060C \u06A9\u0627\u0631 \u0645\u06CC\u200C\u06A9\u0646\u0645.", "\u041E\u0442\u043B\u0438\u0447\u043D\u043E. \u041A\u0430\u043A\u043E\u0439 \u0446\u0432\u0435\u0442?", "\u0639\u0627\u0644\u06CC. \u0686\u0647 \u0631\u0646\u06AF\u06CC\u061F", [c("\u0411\u0435\u043B\u044B\u0439, \u043F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430.", "\u0633\u0641\u06CC\u062F\u060C \u0644\u0637\u0641\u0627\u064B.", "\u041C\u0430\u0448\u0438\u043D\u0430 \u0431\u0443\u0434\u0435\u0442 \u0432 \u0441\u0440\u0435\u0434\u0443.", "\u0645\u0627\u0634\u06CC\u0646 \u0686\u0647\u0627\u0631\u0634\u0646\u0628\u0647 \u0645\u06CC\u200C\u0631\u0633\u062F.")])])]),
            c("\u042F \u043F\u043E\u0434\u0443\u043C\u0430\u044E.", "\u0641\u06A9\u0631 \u0645\u06CC\u200C\u06A9\u0646\u0645.", "\u041A\u043E\u043D\u0435\u0447\u043D\u043E. \u0412\u043E\u0442 \u0432\u0438\u0437\u0438\u0442\u043A\u0430.", "\u062D\u062A\u0645\u0627\u064B. \u0627\u06CC\u0646 \u06A9\u0627\u0631\u062A \u0645\u0646.")
          ]),
          c("\u042D\u0442\u043E \u0434\u043E\u0440\u043E\u0433\u043E.", "\u06AF\u0631\u0627\u0646 \u0627\u0633\u062A.", "\u0415\u0441\u0442\u044C \u043C\u0430\u0448\u0438\u043D\u044B \u0434\u0435\u0448\u0435\u0432\u043B\u0435.", "\u0645\u0627\u0634\u06CC\u0646 \u0627\u0631\u0632\u0627\u0646\u200C\u062A\u0631 \u0647\u0645 \u062F\u0627\u0631\u06CC\u0645.")
        ]),
        c("\u041C\u043E\u0436\u043D\u043E \u0442\u0435\u0441\u0442-\u0434\u0440\u0430\u0439\u0432?", "\u062A\u0633\u062A \u0631\u0627\u0646\u0646\u062F\u06AF\u06CC \u0645\u06CC\u200C\u0634\u0648\u062F\u061F", "\u0414\u0430. \u0423 \u0432\u0430\u0441 \u0435\u0441\u0442\u044C \u043F\u0440\u0430\u0432\u0430?", "\u0628\u0644\u0647. \u06AF\u0648\u0627\u0647\u06CC\u0646\u0627\u0645\u0647 \u062F\u0627\u0631\u06CC\u062F\u061F")
      ]),
      c("\u042F \u0442\u043E\u043B\u044C\u043A\u043E \u0441\u043C\u043E\u0442\u0440\u044E.", "\u0641\u0642\u0637 \u0646\u06AF\u0627\u0647 \u0645\u06CC\u200C\u06A9\u0646\u0645.", "\u041F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430, \u0441\u043C\u043E\u0442\u0440\u0438\u0442\u0435.", "\u0628\u0641\u0631\u0645\u0627\u06CC\u06CC\u062F\u060C \u0628\u0628\u06CC\u0646\u06CC\u062F.")
    ]
  ),
  hardware_store: tree(
    "\u0414\u043E\u0431\u0440\u044B\u0439 \u0434\u0435\u043D\u044C! \u0427\u0442\u043E \u0432\u0430\u043C \u043D\u0443\u0436\u043D\u043E?",
    "\u0631\u0648\u0632 \u0628\u062E\u06CC\u0631! \u0686\u0647 \u0644\u0627\u0632\u0645 \u062F\u0627\u0631\u06CC\u062F\u061F",
    [["\u043C\u043E\u043B\u043E\u0442\u043E\u043A", "\u0686\u06A9\u0634"], ["\u043A\u0430\u0440\u0442\u043E\u0439", "\u0628\u0627 \u06A9\u0627\u0631\u062A"], ["\u0441\u043A\u0438\u0434\u043A\u0430", "\u062A\u062E\u0641\u06CC\u0641"]],
    [
      c("\u041C\u043D\u0435 \u043D\u0443\u0436\u0435\u043D \u043C\u043E\u043B\u043E\u0442\u043E\u043A.", "\u0686\u06A9\u0634 \u0644\u0627\u0632\u0645 \u062F\u0627\u0631\u0645.", "\u0411\u043E\u043B\u044C\u0448\u043E\u0439 \u0438\u043B\u0438 \u043C\u0430\u043B\u0435\u043D\u044C\u043A\u0438\u0439?", "\u0628\u0632\u0631\u06AF \u06CC\u0627 \u06A9\u0648\u0686\u06A9\u061F", [
        c("\u041C\u0430\u043B\u0435\u043D\u044C\u043A\u0438\u0439, \u043F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430.", "\u06A9\u0648\u0686\u06A9\u060C \u0644\u0637\u0641\u0627\u064B.", "\u0422\u0440\u0438\u0441\u0442\u0430 \u0440\u0443\u0431\u043B\u0435\u0439.", "\u0633\u06CC\u0635\u062F \u0631\u0648\u0628\u0644.", [
          c("\u0415\u0441\u0442\u044C \u0441\u043A\u0438\u0434\u043A\u0430?", "\u062A\u062E\u0641\u06CC\u0641 \u062F\u0627\u0631\u062F\u061F", "\u0421\u0435\u0433\u043E\u0434\u043D\u044F \u0434\u0432\u0435\u0441\u0442\u0438 \u0441\u0435\u043C\u044C\u0434\u0435\u0441\u044F\u0442.", "\u0627\u0645\u0631\u0648\u0632 \u062F\u0648\u06CC\u0633\u062A \u0648 \u0647\u0641\u062A\u0627\u062F.", [
            c("\u041C\u043E\u0436\u043D\u043E \u043A\u0430\u0440\u0442\u043E\u0439?", "\u0628\u0627 \u06A9\u0627\u0631\u062A \u0645\u06CC\u200C\u0634\u0648\u062F\u061F", "\u0414\u0430. \u041F\u0440\u0438\u043B\u043E\u0436\u0438\u0442\u0435 \u043A\u0430\u0440\u0442\u0443.", "\u0628\u0644\u0647. \u06A9\u0627\u0631\u062A \u0631\u0627 \u0628\u0632\u0646\u06CC\u062F."),
            c("\u0412\u043E\u0442 \u043D\u0430\u043B\u0438\u0447\u043D\u044B\u0435.", "\u067E\u0648\u0644 \u0646\u0642\u062F\u060C \u0628\u0641\u0631\u0645\u0627\u06CC\u06CC\u062F.", "\u0421\u043F\u0430\u0441\u0438\u0431\u043E! \u0412\u043E\u0442 \u0441\u0434\u0430\u0447\u0430.", "\u0645\u0645\u0646\u0648\u0646! \u0627\u06CC\u0646 \u0647\u0645 \u0628\u0642\u06CC\u0647\u200C\u06CC \u067E\u0648\u0644.", [c("\u0414\u0430\u0439\u0442\u0435 \u0447\u0435\u043A, \u043F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430.", "\u0644\u0637\u0641\u0627\u064B \u0631\u0633\u06CC\u062F \u0628\u062F\u0647\u06CC\u062F.", "\u0412\u043E\u0442 \u0432\u0430\u0448 \u0447\u0435\u043A.", "\u0627\u06CC\u0646 \u0631\u0633\u06CC\u062F \u0634\u0645\u0627.", [c("\u041C\u043E\u0436\u043D\u043E \u0432\u0435\u0440\u043D\u0443\u0442\u044C?", "\u0645\u06CC\u200C\u0634\u0648\u062F \u067E\u0633 \u062F\u0627\u062F\u061F", "\u0414\u0430, \u0434\u0432\u0435 \u043D\u0435\u0434\u0435\u043B\u0438.", "\u0628\u0644\u0647\u060C \u062A\u0627 \u062F\u0648 \u0647\u0641\u062A\u0647.", [c("\u041D\u0443\u0436\u043D\u044B \u0435\u0449\u0451 \u0433\u0432\u043E\u0437\u0434\u0438.", "\u0645\u06CC\u062E \u0647\u0645 \u0644\u0627\u0632\u0645 \u062F\u0627\u0631\u0645.", "\u041E\u043D\u0438 \u0432 \u0442\u0440\u0435\u0442\u044C\u0435\u043C \u0440\u044F\u0434\u0443.", "\u062F\u0631 \u0631\u062F\u06CC\u0641 \u0633\u0648\u0645 \u0647\u0633\u062A\u0646\u062F.", [c("\u041A\u0430\u043A \u043F\u0440\u043E\u0439\u0442\u0438 \u0442\u0443\u0434\u0430?", "\u0686\u0637\u0648\u0631 \u0628\u0631\u0648\u0645 \u0622\u0646\u062C\u0627\u061F", "\u041F\u0440\u044F\u043C\u043E, \u043F\u043E\u0442\u043E\u043C \u043D\u0430\u043B\u0435\u0432\u043E.", "\u0645\u0633\u062A\u0642\u06CC\u0645\u060C \u0628\u0639\u062F \u0686\u067E.")])])])])
          ]),
          c("\u042F \u0431\u0435\u0440\u0443.", "\u0628\u0631\u0645\u06CC\u200C\u062F\u0627\u0631\u0645.", "\u041A\u0430\u0441\u0441\u0430 \u0441\u043B\u0435\u0432\u0430.", "\u0635\u0646\u062F\u0648\u0642 \u0633\u0645\u062A \u0686\u067E \u0627\u0633\u062A.")
        ]),
        c("\u0411\u043E\u043B\u044C\u0448\u043E\u0439.", "\u0628\u0632\u0631\u06AF.", "\u041F\u044F\u0442\u044C\u0441\u043E\u0442 \u0440\u0443\u0431\u043B\u0435\u0439.", "\u067E\u0627\u0646\u0635\u062F \u0631\u0648\u0628\u0644.")
      ]),
      c("\u0413\u0434\u0435 \u043A\u0440\u0430\u0441\u043A\u0430?", "\u0631\u0646\u06AF \u06A9\u062C\u0627\u0633\u062A\u061F", "\u0422\u0430\u043C, \u0441\u043F\u0440\u0430\u0432\u0430.", "\u0622\u0646\u062C\u0627\u060C \u0633\u0645\u062A \u0631\u0627\u0633\u062A.")
    ]
  ),
  fact_w1: tree(
    "\u041F\u0440\u0438\u0432\u0435\u0442! \u0422\u044B \u043D\u043E\u0432\u044B\u0439 \u0440\u0430\u0431\u043E\u0447\u0438\u0439?",
    "\u0633\u0644\u0627\u0645! \u062A\u0648 \u06A9\u0627\u0631\u06AF\u0631 \u062C\u062F\u06CC\u062F\u06CC\u061F",
    [["\u0437\u0430\u0432\u043E\u0434", "\u06A9\u0627\u0631\u062E\u0627\u0646\u0647"], ["\u043A\u0430\u0441\u043A\u0430", "\u06A9\u0644\u0627\u0647 \u0627\u06CC\u0645\u0646\u06CC"], ["\u0441\u043C\u0435\u043D\u0430", "\u0634\u06CC\u0641\u062A"]],
    [
      c("\u0414\u0430, \u043F\u0435\u0440\u0432\u044B\u0439 \u0434\u0435\u043D\u044C.", "\u0628\u0644\u0647\u060C \u0631\u0648\u0632 \u0627\u0648\u0644 \u0627\u0633\u062A.", "\u0412\u043E\u0442 \u0442\u0432\u043E\u044F \u043A\u0430\u0441\u043A\u0430.", "\u0627\u06CC\u0646 \u06A9\u0644\u0627\u0647 \u0627\u06CC\u0645\u0646\u06CC \u062A\u0648.", [
        c("\u0427\u0442\u043E \u043C\u043D\u0435 \u0434\u0435\u043B\u0430\u0442\u044C?", "\u0686\u0647 \u06A9\u0627\u0631 \u06A9\u0646\u0645\u061F", "\u041D\u043E\u0441\u0438 \u044D\u0442\u0438 \u043A\u043E\u0440\u043E\u0431\u043A\u0438.", "\u0627\u06CC\u0646 \u062C\u0639\u0628\u0647\u200C\u0647\u0627 \u0631\u0627 \u0628\u0628\u0631.", [
          c("\u041A\u0443\u0434\u0430 \u0438\u0445 \u043D\u0435\u0441\u0442\u0438?", "\u06A9\u062C\u0627 \u0628\u0628\u0631\u0645\u061F", "\u041D\u0430 \u0441\u043A\u043B\u0430\u0434, \u043D\u0430\u043B\u0435\u0432\u043E.", "\u0628\u0647 \u0627\u0646\u0628\u0627\u0631\u060C \u0633\u0645\u062A \u0686\u067E.", [c("\u0413\u0434\u0435 \u0441\u043A\u043B\u0430\u0434?", "\u0627\u0646\u0628\u0627\u0631 \u06A9\u062C\u0627\u0633\u062A\u061F", "\u0417\u0430 \u0437\u0435\u043B\u0451\u043D\u043E\u0439 \u0434\u0432\u0435\u0440\u044C\u044E.", "\u067E\u0634\u062A \u062F\u0631 \u0633\u0628\u0632.", [c("\u042F \u0432\u0441\u0451 \u043F\u0440\u0438\u043D\u0451\u0441.", "\u0647\u0645\u0647 \u0631\u0627 \u0622\u0648\u0631\u062F\u0645.", "\u041C\u043E\u043B\u043E\u0434\u0435\u0446! \u0423\u0441\u0442\u0430\u043B?", "\u0622\u0641\u0631\u06CC\u0646! \u062E\u0633\u062A\u0647 \u0634\u062F\u06CC\u061F", [c("\u0414\u0430, \u043D\u0435\u043C\u043D\u043E\u0433\u043E.", "\u0628\u0644\u0647\u060C \u06A9\u0645\u06CC.", "\u0421\u0435\u0439\u0447\u0430\u0441 \u043F\u0435\u0440\u0435\u0440\u044B\u0432. \u0427\u0430\u0439?", "\u0627\u0644\u0627\u0646 \u0627\u0633\u062A\u0631\u0627\u062D\u062A \u0627\u0633\u062A. \u0686\u0627\u06CC\u061F", [c("\u0414\u0430, \u0441 \u0443\u0434\u043E\u0432\u043E\u043B\u044C\u0441\u0442\u0432\u0438\u0435\u043C.", "\u0628\u0644\u0647\u060C \u0628\u0627 \u06A9\u0645\u0627\u0644 \u0645\u06CC\u0644.", "\u0418\u0434\u0451\u043C \u0432 \u0441\u0442\u043E\u043B\u043E\u0432\u0443\u044E.", "\u0628\u0631\u0648\u06CC\u0645 \u063A\u0630\u0627\u062E\u0648\u0631\u06CC.")]), c("\u041D\u0435\u0442, \u0432\u0441\u0451 \u0445\u043E\u0440\u043E\u0448\u043E.", "\u0646\u0647\u060C \u062E\u0648\u0628\u0645.", "\u0422\u043E\u0433\u0434\u0430 \u043F\u043E\u043C\u043E\u0433\u0438 \u0418\u0432\u0430\u043D\u0443.", "\u067E\u0633 \u0628\u0647 \u0627\u06CC\u0648\u0627\u0646 \u06A9\u0645\u06A9 \u06A9\u0646.")])])]),
          c("\u041E\u043D\u0438 \u0442\u044F\u0436\u0451\u043B\u044B\u0435?", "\u0633\u0646\u06AF\u06CC\u0646\u200C\u0627\u0646\u062F\u061F", "\u041D\u0435\u043C\u043D\u043E\u0433\u043E. \u041E\u0441\u0442\u043E\u0440\u043E\u0436\u043D\u043E!", "\u06A9\u0645\u06CC. \u0645\u0648\u0627\u0638\u0628 \u0628\u0627\u0634!")
        ]),
        c("\u041A\u043E\u0433\u0434\u0430 \u043E\u0431\u0435\u0434?", "\u0646\u0627\u0647\u0627\u0631 \u06A9\u06CC \u0627\u0633\u062A\u061F", "\u0412 \u0447\u0430\u0441 \u0434\u043D\u044F.", "\u0633\u0627\u0639\u062A \u06CC\u06A9.")
      ]),
      c("\u041D\u0435\u0442, \u044F \u0441\u0442\u0443\u0434\u0435\u043D\u0442.", "\u0646\u0647\u060C \u062F\u0627\u0646\u0634\u062C\u0648 \u0647\u0633\u062A\u0645.", "\u042D\u0442\u043E \u044D\u043A\u0441\u043A\u0443\u0440\u0441\u0438\u044F?", "\u0628\u0627\u0632\u062F\u06CC\u062F \u0627\u0633\u062A\u061F", [
        c("\u0414\u0430. \u0427\u0442\u043E \u0442\u0443\u0442 \u0434\u0435\u043B\u0430\u044E\u0442?", "\u0628\u0644\u0647. \u0627\u06CC\u0646\u062C\u0627 \u0686\u0647 \u0645\u06CC\u200C\u0633\u0627\u0632\u0646\u062F\u061F", "\u041C\u044B \u0434\u0435\u043B\u0430\u0435\u043C \u043C\u0435\u0431\u0435\u043B\u044C.", "\u0645\u0627 \u0645\u0628\u0644 \u0648 \u0645\u06CC\u0632 \u0645\u06CC\u200C\u0633\u0627\u0632\u06CC\u0645."),
        c("\u0413\u0434\u0435 \u0432\u044B\u0445\u043E\u0434?", "\u062E\u0631\u0648\u062C \u06A9\u062C\u0627\u0633\u062A\u061F", "\u041F\u0440\u044F\u043C\u043E, \u0443 \u0434\u0432\u0435\u0440\u0438.", "\u0645\u0633\u062A\u0642\u06CC\u0645\u060C \u06A9\u0646\u0627\u0631 \u062F\u0631.")
      ])
    ]
  )
};
var FOLLOW = {
  hosp_hall_nurse_1: ["\u0413\u0434\u0435 \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0442\u0443\u0440\u0430?|\u067E\u0630\u06CC\u0631\u0634 \u06A9\u062C\u0627\u0633\u062A\u061F|\u041D\u0430 \u043F\u0435\u0440\u0432\u043E\u043C \u044D\u0442\u0430\u0436\u0435.|\u0637\u0628\u0642\u0647\u200C\u06CC \u0627\u0648\u0644.", "\u041C\u043D\u0435 \u043F\u043B\u043E\u0445\u043E.|\u062D\u0627\u0644\u0645 \u0628\u062F \u0627\u0633\u062A.|\u0421\u0430\u0434\u0438\u0442\u0435\u0441\u044C. \u042F \u043F\u043E\u0437\u043E\u0432\u0443 \u0432\u0440\u0430\u0447\u0430.|\u0628\u0646\u0634\u06CC\u0646\u06CC\u062F. \u062F\u06A9\u062A\u0631 \u0631\u0627 \u0635\u062F\u0627 \u0645\u06CC\u200C\u0632\u0646\u0645.", "\u0413\u0434\u0435 \u043B\u0438\u0444\u0442?|\u0622\u0633\u0627\u0646\u0633\u0648\u0631 \u06A9\u062C\u0627\u0633\u062A\u061F|\u041D\u0430\u043F\u0440\u0430\u0432\u043E, \u0437\u0430 \u0434\u0432\u0435\u0440\u044C\u044E.|\u0633\u0645\u062A \u0631\u0627\u0633\u062A\u060C \u067E\u0634\u062A \u062F\u0631."],
  dentist_1: ["\u0412\u043E\u0442 \u044D\u0442\u043E\u0442, \u0441\u043B\u0435\u0432\u0430.|\u0647\u0645\u06CC\u0646\u060C \u0633\u0645\u062A \u0686\u067E.|\u041D\u0443\u0436\u043D\u0430 \u043F\u043B\u043E\u043C\u0431\u0430.|\u0628\u0627\u06CC\u062F \u067E\u0631 \u0634\u0648\u062F.", "\u041C\u043D\u0435 \u0441\u0442\u0440\u0430\u0448\u043D\u043E.|\u0645\u06CC\u200C\u062A\u0631\u0633\u0645.|\u041D\u0435 \u0431\u043E\u0439\u0442\u0435\u0441\u044C. \u0411\u0443\u0434\u0435\u0442 \u0443\u043A\u043E\u043B.|\u0646\u062A\u0631\u0633\u06CC\u062F. \u0622\u0645\u067E\u0648\u0644 \u0645\u06CC\u200C\u0632\u0646\u0645.", "\u042D\u0442\u043E \u0431\u043E\u043B\u044C\u043D\u043E?|\u062F\u0631\u062F \u062F\u0627\u0631\u062F\u061F|\u041D\u0435\u0442, \u0441\u043E\u0432\u0441\u0435\u043C \u043D\u0435\u043C\u043D\u043E\u0433\u043E.|\u0646\u0647\u060C \u062E\u06CC\u0644\u06CC \u06A9\u0645."],
  ophth_doc_1: ["\u0425\u043E\u0440\u043E\u0448\u043E, \u0434\u0430\u0432\u0430\u0439\u0442\u0435.|\u0628\u0627\u0634\u062F.|\u041A\u0430\u043A\u0430\u044F \u044D\u0442\u043E \u0431\u0443\u043A\u0432\u0430?|\u0627\u06CC\u0646 \u0686\u0647 \u062D\u0631\u0641\u06CC \u0627\u0633\u062A\u061F", "\u041C\u043D\u0435 \u043D\u0443\u0436\u043D\u044B \u043E\u0447\u043A\u0438?|\u0639\u06CC\u0646\u06A9 \u0644\u0627\u0632\u0645 \u062F\u0627\u0631\u0645\u061F|\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043F\u0440\u043E\u0432\u0435\u0440\u0438\u043C.|\u0627\u0648\u0644 \u0645\u0639\u0627\u06CC\u0646\u0647 \u06A9\u0646\u06CC\u0645.", "\u042D\u0442\u043E \u0431\u0443\u043A\u0432\u0430 \xAB\u041C\xBB.|\u0627\u06CC\u0646 \u062D\u0631\u0641 \xAB\u041C\xBB \u0627\u0633\u062A.|\u041F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u043E! \u0412\u043E\u0442 \u0440\u0435\u0446\u0435\u043F\u0442 \u043D\u0430 \u043E\u0447\u043A\u0438.|\u062F\u0631\u0633\u062A \u0627\u0633\u062A! \u0627\u06CC\u0646 \u0646\u0633\u062E\u0647\u200C\u06CC \u0639\u06CC\u0646\u06A9."],
  lab_tech_1: ["\u0412\u043E\u0442, \u043F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430.|\u0628\u0641\u0631\u0645\u0627\u06CC\u06CC\u062F.|\u0412\u0441\u0451, \u0433\u043E\u0442\u043E\u0432\u043E.|\u062A\u0645\u0627\u0645 \u0634\u062F.", "\u042F \u0431\u043E\u044E\u0441\u044C \u043A\u0440\u043E\u0432\u0438.|\u0627\u0632 \u062E\u0648\u0646 \u0645\u06CC\u200C\u062A\u0631\u0633\u0645.|\u041D\u0435 \u0441\u043C\u043E\u0442\u0440\u0438\u0442\u0435 \u0441\u044E\u0434\u0430.|\u0627\u06CC\u0646 \u0637\u0631\u0641 \u0631\u0627 \u0646\u06AF\u0627\u0647 \u0646\u06A9\u0646\u06CC\u062F.", "\u041A\u043E\u0433\u0434\u0430 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442?|\u062C\u0648\u0627\u0628 \u06A9\u06CC \u0622\u0645\u0627\u062F\u0647 \u0627\u0633\u062A\u061F|\u0417\u0430\u0432\u0442\u0440\u0430 \u043F\u043E\u0441\u043B\u0435 \u043E\u0431\u0435\u0434\u0430.|\u0641\u0631\u062F\u0627 \u0628\u0639\u062F\u0627\u0632\u0638\u0647\u0631."],
  hosp_pharm_1: ["\u0412\u043E\u0442 \u043C\u043E\u0439 \u0440\u0435\u0446\u0435\u043F\u0442.|\u0627\u06CC\u0646 \u0646\u0633\u062E\u0647\u200C\u0627\u0645.|\u0415\u0441\u0442\u044C. \u041F\u044F\u0442\u044C\u0441\u043E\u0442 \u0440\u0443\u0431\u043B\u0435\u0439.|\u062F\u0627\u0631\u06CC\u0645. \u067E\u0627\u0646\u0635\u062F \u0631\u0648\u0628\u0644.", "\u0410 \u0431\u0435\u0437 \u0440\u0435\u0446\u0435\u043F\u0442\u0430 \u043C\u043E\u0436\u043D\u043E?|\u0628\u062F\u0648\u0646 \u0646\u0633\u062E\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F\u061F|\u042D\u0442\u043E \u043B\u0435\u043A\u0430\u0440\u0441\u0442\u0432\u043E \u043D\u0435\u043B\u044C\u0437\u044F.|\u0627\u06CC\u0646 \u062F\u0627\u0631\u0648 \u0646\u0645\u06CC\u200C\u0634\u0648\u062F.", "\u041A\u0430\u043A \u0435\u0433\u043E \u043F\u0438\u0442\u044C?|\u0686\u0637\u0648\u0631 \u0628\u062E\u0648\u0631\u0645\u061F|\u0423\u0442\u0440\u043E\u043C \u0438 \u0432\u0435\u0447\u0435\u0440\u043E\u043C.|\u0635\u0628\u062D \u0648 \u0634\u0628."],
  ent_doc_1: ["\u0410-\u0430-\u0430.|\u0622\u0622\u0622.|\u0413\u043E\u0440\u043B\u043E \u043A\u0440\u0430\u0441\u043D\u043E\u0435.|\u06AF\u0644\u0648 \u0642\u0631\u0645\u0632 \u0627\u0633\u062A.", "\u0418 \u0443\u0445\u043E \u0431\u043E\u043B\u0438\u0442.|\u06AF\u0648\u0634\u0645 \u0647\u0645 \u062F\u0631\u062F \u0645\u06CC\u200C\u06A9\u0646\u062F.|\u0421\u0435\u0439\u0447\u0430\u0441 \u043F\u043E\u0441\u043C\u043E\u0442\u0440\u044E.|\u0627\u0644\u0627\u0646 \u0645\u06CC\u200C\u0628\u06CC\u0646\u0645.", "\u0427\u0442\u043E \u043C\u043D\u0435 \u0434\u0435\u043B\u0430\u0442\u044C?|\u0686\u0647 \u06A9\u0627\u0631 \u06A9\u0646\u0645\u061F|\u041F\u043E\u043B\u043E\u0449\u0438\u0442\u0435 \u0433\u043E\u0440\u043B\u043E \u0442\u0440\u0438 \u0440\u0430\u0437\u0430.|\u0633\u0647 \u0628\u0627\u0631 \u063A\u0631\u063A\u0631\u0647 \u06A9\u0646\u06CC\u062F."],
  physio_doc_1: ["\u0412\u043E\u0442 \u0442\u0430\u043A?|\u0627\u06CC\u0646\u200C\u0637\u0648\u0631\u06CC\u061F|\u0414\u0430. \u0413\u0434\u0435 \u0431\u043E\u043B\u0438\u0442?|\u0628\u0644\u0647. \u06A9\u062C\u0627 \u062F\u0631\u062F \u0645\u06CC\u200C\u06A9\u0646\u062F\u061F", "\u041C\u043D\u0435 \u043D\u0435\u0443\u0434\u043E\u0431\u043D\u043E.|\u0631\u0627\u062D\u062A \u0646\u06CC\u0633\u062A\u0645.|\u0422\u043E\u0433\u0434\u0430 \u0441\u044F\u0434\u044C\u0442\u0435.|\u067E\u0633 \u0628\u0646\u0634\u06CC\u0646\u06CC\u062F.", "\u0412\u043E\u0442 \u0437\u0434\u0435\u0441\u044C, \u0432\u043D\u0438\u0437\u0443.|\u0627\u06CC\u0646\u062C\u0627\u060C \u067E\u0627\u06CC\u06CC\u0646.|\u041D\u0443\u0436\u043D\u0430 \u0433\u0438\u043C\u043D\u0430\u0441\u0442\u0438\u043A\u0430.|\u0648\u0631\u0632\u0634 \u062F\u0631\u0645\u0627\u0646\u06CC \u0644\u0627\u0632\u0645 \u0627\u0633\u062A."],
  or_surgeon_1: ["\u0410 \u0433\u0434\u0435 \u0442\u0435\u0440\u0430\u043F\u0435\u0432\u0442?|\u062F\u06A9\u062A\u0631 \u0639\u0645\u0648\u0645\u06CC \u06A9\u062C\u0627\u0633\u062A\u061F|\u0412\u0442\u043E\u0440\u043E\u0439 \u044D\u0442\u0430\u0436.|\u0637\u0628\u0642\u0647\u200C\u06CC \u062F\u0648\u0645.", "\u0413\u0434\u0435 \u0432\u044B\u0445\u043E\u0434?|\u062E\u0631\u0648\u062C \u06A9\u062C\u0627\u0633\u062A\u061F|\u041F\u0440\u044F\u043C\u043E \u043F\u043E \u043A\u043E\u0440\u0438\u0434\u043E\u0440\u0443.|\u0645\u0633\u062A\u0642\u06CC\u0645 \u062F\u0631 \u0631\u0627\u0647\u0631\u0648.", "\u0421\u043F\u0430\u0441\u0438\u0431\u043E, \u0434\u043E\u043A\u0442\u043E\u0440.|\u0645\u0645\u0646\u0648\u0646 \u062F\u06A9\u062A\u0631.|\u041F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430. \u0412\u0441\u0435\u0433\u043E \u0434\u043E\u0431\u0440\u043E\u0433\u043E.|\u062E\u0648\u0627\u0647\u0634 \u0645\u06CC\u200C\u06A9\u0646\u0645. \u0631\u0648\u0632 \u062E\u0648\u0634."],
  gov_clerk_1: ["\u0412\u043E\u0442 \u043C\u043E\u0439 \u0442\u0430\u043B\u043E\u043D.|\u0627\u06CC\u0646 \u0646\u0648\u0628\u062A\u0645.|\u041A\u0430\u043A\u0430\u044F \u0441\u043F\u0440\u0430\u0432\u043A\u0430 \u043D\u0443\u0436\u043D\u0430?|\u0686\u0647 \u06AF\u0648\u0627\u0647\u06CC \u0645\u06CC\u200C\u062E\u0648\u0627\u0647\u06CC\u062F\u061F", "\u0414\u043E\u043B\u0433\u043E \u0436\u0434\u0430\u0442\u044C?|\u062E\u06CC\u0644\u06CC \u0628\u0627\u06CC\u062F \u0645\u0646\u062A\u0638\u0631 \u0628\u0645\u0627\u0646\u0645\u061F|\u041C\u0438\u043D\u0443\u0442 \u0434\u0432\u0430\u0434\u0446\u0430\u0442\u044C.|\u062D\u062F\u0648\u062F \u0628\u06CC\u0633\u062A \u062F\u0642\u06CC\u0642\u0647.", "\u0421\u043F\u0440\u0430\u0432\u043A\u0430 \u043E\u0431 \u0443\u0447\u0451\u0431\u0435.|\u06AF\u0648\u0627\u0647\u06CC \u062A\u062D\u0635\u06CC\u0644.|\u0411\u0443\u0434\u0435\u0442 \u0433\u043E\u0442\u043E\u0432\u0430 \u0432 \u043F\u044F\u0442\u043D\u0438\u0446\u0443.|\u062C\u0645\u0639\u0647 \u0622\u0645\u0627\u062F\u0647 \u0627\u0633\u062A."],
  gov_office_0: ["\u0412\u043E\u0442 \u043C\u043E\u0439 \u043F\u0430\u0441\u043F\u043E\u0440\u0442.|\u0627\u06CC\u0646 \u06AF\u0630\u0631\u0646\u0627\u0645\u0647\u200C\u0627\u0645.|\u0410 \u0433\u0434\u0435 \u0432\u0430\u0448 \u0430\u0434\u0440\u0435\u0441?|\u0622\u062F\u0631\u0633\u062A\u0627\u0646 \u06A9\u062C\u0627\u0633\u062A\u061F", "\u041F\u0430\u0441\u043F\u043E\u0440\u0442 \u0434\u043E\u043C\u0430.|\u06AF\u0630\u0631\u0646\u0627\u0645\u0647 \u062F\u0631 \u062E\u0627\u0646\u0647 \u0627\u0633\u062A.|\u041F\u0440\u0438\u0445\u043E\u0434\u0438\u0442\u0435 \u0441 \u043F\u0430\u0441\u043F\u043E\u0440\u0442\u043E\u043C.|\u0628\u0627 \u06AF\u0630\u0631\u0646\u0627\u0645\u0647 \u0628\u06CC\u0627\u06CC\u06CC\u062F.", "\u042F \u0436\u0438\u0432\u0443 \u0432 \u043E\u0431\u0449\u0435\u0436\u0438\u0442\u0438\u0438.|\u062F\u0631 \u062E\u0648\u0627\u0628\u06AF\u0627\u0647 \u0632\u0646\u062F\u06AF\u06CC \u0645\u06CC\u200C\u06A9\u0646\u0645.|\u041D\u0443\u0436\u043D\u0430 \u0441\u043F\u0440\u0430\u0432\u043A\u0430 \u0438\u0437 \u043E\u0431\u0449\u0435\u0436\u0438\u0442\u0438\u044F.|\u0646\u0627\u0645\u0647\u200C\u06CC \u062E\u0648\u0627\u0628\u06AF\u0627\u0647 \u0644\u0627\u0632\u0645 \u0627\u0633\u062A."],
  gov_office_1: ["\u041E \u0440\u043E\u0436\u0434\u0435\u043D\u0438\u0438.|\u06AF\u0648\u0627\u0647\u06CC \u062A\u0648\u0644\u062F.|\u041D\u0443\u0436\u0435\u043D \u043F\u0435\u0440\u0435\u0432\u043E\u0434.|\u062A\u0631\u062C\u0645\u0647 \u0644\u0627\u0632\u0645 \u0627\u0633\u062A.", "\u041E \u0431\u0440\u0430\u043A\u0435.|\u06AF\u0648\u0627\u0647\u06CC \u0627\u0632\u062F\u0648\u0627\u062C.|\u042D\u0442\u043E \u043E\u043A\u043D\u043E \u043D\u043E\u043C\u0435\u0440 \u0442\u0440\u0438.|\u0628\u0627\u062C\u0647\u200C\u06CC \u0634\u0645\u0627\u0631\u0647\u200C\u06CC \u0633\u0647.", "\u0413\u0434\u0435 \u0441\u0434\u0435\u043B\u0430\u0442\u044C \u043F\u0435\u0440\u0435\u0432\u043E\u0434?|\u06A9\u062C\u0627 \u062A\u0631\u062C\u0645\u0647 \u06A9\u0646\u0645\u061F|\u041D\u0430\u043F\u0440\u043E\u0442\u0438\u0432, \u0432 \u0431\u044E\u0440\u043E.|\u0631\u0648\u0628\u0647\u200C\u0631\u0648\u060C \u062F\u0641\u062A\u0631 \u062A\u0631\u062C\u0645\u0647."],
  gov_office_2: ["\u0413\u0434\u0435 \u043F\u0438\u0441\u0430\u0442\u044C \u0438\u043C\u044F?|\u0627\u0633\u0645 \u0631\u0627 \u06A9\u062C\u0627 \u0628\u0646\u0648\u06CC\u0633\u0645\u061F|\u0417\u0434\u0435\u0441\u044C, \u0441\u0432\u0435\u0440\u0445\u0443.|\u0627\u06CC\u0646\u062C\u0627\u060C \u0628\u0627\u0644\u0627.", "\u0423 \u0432\u0430\u0441 \u0435\u0441\u0442\u044C \u0440\u0443\u0447\u043A\u0430?|\u062E\u0648\u062F\u06A9\u0627\u0631 \u062F\u0627\u0631\u06CC\u062F\u061F|\u0414\u0430, \u0432\u043E\u0442 \u0440\u0443\u0447\u043A\u0430.|\u0628\u0644\u0647\u060C \u0627\u06CC\u0646 \u062E\u0648\u062F\u06A9\u0627\u0631.", "\u0413\u0434\u0435 \u043F\u043E\u0434\u043F\u0438\u0441\u044C?|\u06A9\u062C\u0627 \u0627\u0645\u0636\u0627 \u06A9\u0646\u0645\u061F|\u0412\u043D\u0438\u0437\u0443, \u0441\u043F\u0440\u0430\u0432\u0430.|\u067E\u0627\u06CC\u06CC\u0646\u060C \u0633\u0645\u062A \u0631\u0627\u0633\u062A."],
  gov_office_3: ["\u0412\u043E\u0442 \u043C\u043E\u0439 \u0431\u0438\u043B\u0435\u0442.|\u0627\u06CC\u0646 \u06A9\u0627\u0631\u062A \u062F\u0627\u0646\u0634\u062C\u0648\u06CC\u06CC\u200C\u0627\u0645.|\u0425\u043E\u0440\u043E\u0448\u043E. \u0427\u0442\u043E \u0432\u0430\u043C \u043D\u0443\u0436\u043D\u043E?|\u062E\u0648\u0628. \u0686\u0647 \u0644\u0627\u0632\u0645 \u062F\u0627\u0631\u06CC\u062F\u061F", "\u042F \u0435\u0433\u043E \u043F\u043E\u0442\u0435\u0440\u044F\u043B.|\u06AF\u0645\u0634 \u06A9\u0631\u062F\u0645.|\u0412\u043E\u0437\u044C\u043C\u0438\u0442\u0435 \u043D\u043E\u0432\u044B\u0439 \u0432 \u0434\u0435\u043A\u0430\u043D\u0430\u0442\u0435.|\u0627\u0632 \u062F\u0641\u062A\u0631 \u062F\u0627\u0646\u0634\u06A9\u062F\u0647 \u0646\u0648 \u0628\u06AF\u06CC\u0631\u06CC\u062F.", "\u041F\u0440\u043E\u0435\u0437\u0434\u043D\u043E\u0439 \u0431\u0438\u043B\u0435\u0442.|\u06A9\u0627\u0631\u062A \u0645\u062A\u0631\u0648.|\u0417\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u0435 \u0437\u0430\u044F\u0432\u043B\u0435\u043D\u0438\u0435.|\u062F\u0631\u062E\u0648\u0627\u0633\u062A \u0631\u0627 \u067E\u0631 \u06A9\u0646\u06CC\u062F."],
  uni_prof_phys: ["\u041F\u0440\u0438\u0432\u0435\u0434\u0438\u0442\u0435 \u043F\u0440\u0438\u043C\u0435\u0440.|\u0645\u062B\u0627\u0644 \u0628\u0632\u0646\u06CC\u062F.|\u0421\u043E\u043B\u043D\u0446\u0435 \u0434\u0430\u0451\u0442 \u044D\u043D\u0435\u0440\u0433\u0438\u044E.|\u062E\u0648\u0631\u0634\u06CC\u062F \u0627\u0646\u0631\u0698\u06CC \u0645\u06CC\u200C\u062F\u0647\u062F.", "\u042F \u043D\u0435 \u043F\u043E\u043D\u0438\u043C\u0430\u044E.|\u0646\u0645\u06CC\u200C\u0641\u0647\u0645\u0645.|\u041E\u0431\u044A\u044F\u0441\u043D\u044E \u0435\u0449\u0451 \u0440\u0430\u0437.|\u062F\u0648\u0628\u0627\u0631\u0647 \u062A\u0648\u0636\u06CC\u062D \u0645\u06CC\u200C\u062F\u0647\u0645.", "\u042D\u0442\u043E \u0431\u0443\u0434\u0435\u0442 \u043D\u0430 \u044D\u043A\u0437\u0430\u043C\u0435\u043D\u0435?|\u062F\u0631 \u0627\u0645\u062A\u062D\u0627\u0646 \u0645\u06CC\u200C\u0622\u06CC\u062F\u061F|\u0414\u0430, \u043E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u044C\u043D\u043E.|\u0628\u0644\u0647\u060C \u062D\u062A\u0645\u0627\u064B."],
  uni_prof_eng: ["\u041A\u0442\u043E \u0438\u043C \u0443\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u0442?|\u0686\u0647 \u06A9\u0633\u06CC \u06A9\u0646\u062A\u0631\u0644\u0634 \u0645\u06CC\u200C\u06A9\u0646\u062F\u061F|\u041A\u043E\u043C\u043F\u044C\u044E\u0442\u0435\u0440.|\u06A9\u0627\u0645\u067E\u06CC\u0648\u062A\u0631.", "\u041C\u043E\u0436\u043D\u043E \u043F\u043E\u043F\u0440\u043E\u0431\u043E\u0432\u0430\u0442\u044C?|\u0645\u06CC\u200C\u0634\u0648\u062F \u0627\u0645\u062A\u062D\u0627\u0646 \u06A9\u0646\u0645\u061F|\u0414\u0430, \u043E\u0441\u0442\u043E\u0440\u043E\u0436\u043D\u043E.|\u0628\u0644\u0647\u060C \u0628\u0627 \u0627\u062D\u062A\u06CC\u0627\u0637.", "\u042D\u0442\u043E \u0442\u0440\u0443\u0434\u043D\u043E \u0438\u0437\u0443\u0447\u0430\u0442\u044C?|\u06CC\u0627\u062F\u06AF\u06CC\u0631\u06CC\u200C\u0627\u0634 \u0633\u062E\u062A \u0627\u0633\u062A\u061F|\u041D\u0435\u0442, \u044D\u0442\u043E \u0438\u043D\u0442\u0435\u0440\u0435\u0441\u043D\u043E.|\u0646\u0647\u060C \u062C\u0627\u0644\u0628 \u0627\u0633\u062A."],
  uni_stu_cs_0_0: ["\u042D\u0442\u043E \u0438\u0433\u0440\u0430?|\u0628\u0627\u0632\u06CC \u0627\u0633\u062A\u061F|\u0414\u0430, \u043C\u043E\u044F \u043F\u0435\u0440\u0432\u0430\u044F \u0438\u0433\u0440\u0430.|\u0628\u0644\u0647\u060C \u0627\u0648\u0644\u06CC\u0646 \u0628\u0627\u0632\u06CC\u200C\u0627\u0645.", "\u041F\u043E\u043C\u043E\u0433\u0438 \u043C\u043D\u0435, \u043F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430.|\u0644\u0637\u0641\u0627\u064B \u06A9\u0645\u06A9\u0645 \u06A9\u0646.|\u041A\u043E\u043D\u0435\u0447\u043D\u043E. \u041F\u043E\u0441\u043B\u0435 \u0443\u0440\u043E\u043A\u0430.|\u062D\u062A\u0645\u0627\u064B. \u0628\u0639\u062F \u0627\u0632 \u06A9\u0644\u0627\u0633.", "\u041C\u043E\u0436\u043D\u043E \u043F\u043E\u0438\u0433\u0440\u0430\u0442\u044C?|\u0645\u06CC\u200C\u0634\u0648\u062F \u0628\u0627\u0632\u06CC \u06A9\u0646\u0645\u061F|\u0414\u0430, \u0441\u0430\u0434\u0438\u0441\u044C.|\u0628\u0644\u0647\u060C \u0628\u0646\u0634\u06CC\u0646."],
  uni_prof_arch: ["\u041A\u0430\u043A\u043E\u0439 \u044D\u0442\u043E \u0434\u043E\u043C?|\u0686\u0647 \u062E\u0627\u0646\u0647\u200C\u0627\u06CC \u0627\u0633\u062A\u061F|\u0411\u043E\u043B\u044C\u0448\u043E\u0439, \u043F\u044F\u0442\u044C \u044D\u0442\u0430\u0436\u0435\u0439.|\u0628\u0632\u0631\u06AF\u060C \u067E\u0646\u062C \u0637\u0628\u0642\u0647.", "\u041E\u0447\u0435\u043D\u044C \u043A\u0440\u0430\u0441\u0438\u0432\u043E!|\u062E\u06CC\u0644\u06CC \u0632\u06CC\u0628\u0627\u0633\u062A!|\u0421\u043F\u0430\u0441\u0438\u0431\u043E!|\u0645\u0645\u0646\u0648\u0646!", "\u0413\u0434\u0435 \u0435\u0433\u043E \u043F\u043E\u0441\u0442\u0440\u043E\u044F\u0442?|\u06A9\u062C\u0627 \u0633\u0627\u062E\u062A\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F\u061F|\u0412 \u0446\u0435\u043D\u0442\u0440\u0435 \u0433\u043E\u0440\u043E\u0434\u0430.|\u0645\u0631\u06A9\u0632 \u0634\u0647\u0631."],
  uni_chem_prof: ["\u0427\u0442\u043E \u0431\u0443\u0434\u0435\u0442 \u0434\u0430\u043B\u044C\u0448\u0435?|\u0628\u0639\u062F\u0634 \u0686\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F\u061F|\u0412\u043E\u0434\u0430 \u0437\u0430\u043A\u0438\u043F\u0438\u0442.|\u0622\u0628 \u0645\u06CC\u200C\u062C\u0648\u0634\u062F.", "\u042D\u0442\u043E \u043E\u043F\u0430\u0441\u043D\u043E?|\u062E\u0637\u0631\u0646\u0627\u06A9 \u0627\u0633\u062A\u061F|\u041D\u0435\u0442, \u043D\u043E \u043D\u0443\u0436\u043D\u044B \u043E\u0447\u043A\u0438.|\u0646\u0647\u060C \u0648\u0644\u06CC \u0639\u06CC\u0646\u06A9 \u0644\u0627\u0632\u0645 \u0627\u0633\u062A.", "\u0410 \u0433\u0434\u0435 \u0441\u043E\u043B\u044C \u043F\u043E\u0442\u043E\u043C?|\u0628\u0639\u062F \u0646\u0645\u06A9 \u06A9\u062C\u0627\u0633\u062A\u061F|\u041E\u043D\u0430 \u043E\u0441\u0442\u0430\u043D\u0435\u0442\u0441\u044F \u0437\u0434\u0435\u0441\u044C.|\u0647\u0645\u06CC\u0646\u200C\u062C\u0627 \u0645\u06CC\u200C\u0645\u0627\u0646\u062F."],
  uni_bio_prof: ["\u041C\u043E\u0436\u043D\u043E \u043F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C?|\u0645\u06CC\u200C\u0634\u0648\u062F \u0628\u0628\u06CC\u0646\u0645\u061F|\u0414\u0430, \u0441\u043C\u043E\u0442\u0440\u0438\u0442\u0435 \u0441\u044E\u0434\u0430.|\u0628\u0644\u0647\u060C \u0627\u06CC\u0646\u062C\u0627 \u0631\u0627 \u0628\u0628\u06CC\u0646\u06CC\u062F.", "\u0427\u0442\u043E \u0442\u0430\u043A\u043E\u0435 \u043A\u043B\u0435\u0442\u043A\u0430?|\u0633\u0644\u0648\u0644 \u0686\u06CC\u0633\u062A\u061F|\u042D\u0442\u043E \u0447\u0430\u0441\u0442\u044C \u0436\u0438\u0432\u043E\u0433\u043E.|\u062C\u0632\u0626\u06CC \u0627\u0632 \u0645\u0648\u062C\u0648\u062F \u0632\u0646\u062F\u0647.", "\u042F \u0432\u0438\u0436\u0443 \u043A\u0440\u0443\u0433.|\u06CC\u06A9 \u062F\u0627\u06CC\u0631\u0647 \u0645\u06CC\u200C\u0628\u06CC\u0646\u0645.|\u042D\u0442\u043E \u044F\u0434\u0440\u043E \u043A\u043B\u0435\u0442\u043A\u0438.|\u0627\u06CC\u0646 \u0647\u0633\u062A\u0647\u200C\u06CC \u0633\u0644\u0648\u0644 \u0627\u0633\u062A."],
  uni_rector: ["\u0421\u043F\u0430\u0441\u0438\u0431\u043E! \u042F \u0438\u0437 \u0418\u0440\u0430\u043D\u0430.|\u0645\u0645\u0646\u0648\u0646! \u0627\u0632 \u0627\u06CC\u0631\u0627\u0646 \u0647\u0633\u062A\u0645.|\u041A\u0430\u043A \u0432\u0430\u043C \u0443\u0447\u0451\u0431\u0430?|\u062F\u0631\u0633\u200C\u0647\u0627 \u0686\u0637\u0648\u0631\u0646\u062F\u061F", "\u0413\u0434\u0435 \u0434\u0435\u043A\u0430\u043D\u0430\u0442?|\u062F\u0641\u062A\u0631 \u062F\u0627\u0646\u0634\u06A9\u062F\u0647 \u06A9\u062C\u0627\u0633\u062A\u061F|\u041D\u0430 \u0432\u0442\u043E\u0440\u043E\u043C \u044D\u0442\u0430\u0436\u0435.|\u0637\u0628\u0642\u0647\u200C\u06CC \u062F\u0648\u0645.", "\u0420\u0443\u0441\u0441\u043A\u0438\u0439 \u044F\u0437\u044B\u043A \u0442\u0440\u0443\u0434\u043D\u044B\u0439.|\u0632\u0628\u0627\u0646 \u0631\u0648\u0633\u06CC \u0633\u062E\u062A \u0627\u0633\u062A.|\u0413\u043E\u0432\u043E\u0440\u0438\u0442\u0435 \u043A\u0430\u0436\u0434\u044B\u0439 \u0434\u0435\u043D\u044C!|\u0647\u0631 \u0631\u0648\u0632 \u0635\u062D\u0628\u062A \u06A9\u0646\u06CC\u062F!"],
  uni_dean_1: ["\u041A\u043E\u0433\u0434\u0430 \u043F\u0435\u0440\u0432\u044B\u0439 \u0443\u0440\u043E\u043A?|\u06A9\u0644\u0627\u0633 \u0627\u0648\u0644 \u06A9\u06CC \u0627\u0633\u062A\u061F|\u0412 \u0434\u0435\u0432\u044F\u0442\u044C \u0443\u0442\u0440\u0430.|\u0646\u0647 \u0635\u0628\u062D.", "\u041C\u043D\u0435 \u043D\u0443\u0436\u043D\u0430 \u0441\u043F\u0440\u0430\u0432\u043A\u0430.|\u06AF\u0648\u0627\u0647\u06CC \u0644\u0627\u0632\u0645 \u062F\u0627\u0631\u0645.|\u041D\u0430\u043F\u0438\u0448\u0438\u0442\u0435 \u0437\u0430\u044F\u0432\u043B\u0435\u043D\u0438\u0435.|\u062F\u0631\u062E\u0648\u0627\u0633\u062A \u0628\u0646\u0648\u06CC\u0633\u06CC\u062F.", "\u0412 \u043A\u0430\u043A\u043E\u0439 \u0430\u0443\u0434\u0438\u0442\u043E\u0440\u0438\u0438?|\u06A9\u062F\u0627\u0645 \u06A9\u0644\u0627\u0633\u061F|\u0412 \u0442\u0440\u0438\u0441\u0442\u0430 \u043F\u0435\u0440\u0432\u043E\u0439.|\u06A9\u0644\u0627\u0633 \u0633\u06CC\u0635\u062F \u0648 \u06CC\u06A9."],
  uni_lib_stu_0: ["\u041C\u043E\u0436\u043D\u043E \u0432\u0437\u044F\u0442\u044C \u0434\u043E\u043C\u043E\u0439?|\u0645\u06CC\u200C\u0634\u0648\u062F \u0628\u0647 \u062E\u0627\u0646\u0647 \u0628\u0628\u0631\u0645\u061F|\u0414\u0430, \u043D\u0430 \u0434\u0432\u0435 \u043D\u0435\u0434\u0435\u043B\u0438.|\u0628\u0644\u0647\u060C \u062F\u0648 \u0647\u0641\u062A\u0647.", "\u042F \u043D\u0435 \u0432\u0438\u0436\u0443 \u0435\u0433\u043E.|\u0646\u0645\u06CC\u200C\u0628\u06CC\u0646\u0645\u0634.|\u0412\u0442\u043E\u0440\u0430\u044F \u043F\u043E\u043B\u043A\u0430 \u0441\u043D\u0438\u0437\u0443.|\u0642\u0641\u0633\u0647\u200C\u06CC \u062F\u0648\u0645 \u0627\u0632 \u067E\u0627\u06CC\u06CC\u0646.", "\u0427\u0442\u043E \u043D\u0443\u0436\u043D\u043E \u0434\u043B\u044F \u044D\u0442\u043E\u0433\u043E?|\u0686\u0647 \u0644\u0627\u0632\u0645 \u0627\u0633\u062A\u061F|\u0422\u043E\u043B\u044C\u043A\u043E \u0441\u0442\u0443\u0434\u0435\u043D\u0447\u0435\u0441\u043A\u0438\u0439 \u0431\u0438\u043B\u0435\u0442.|\u0641\u0642\u0637 \u06A9\u0627\u0631\u062A \u062F\u0627\u0646\u0634\u062C\u0648\u06CC\u06CC."],
  fact_w3: ["\u041A\u0430\u043A\u0438\u0435 \u0434\u0435\u0442\u0430\u043B\u0438?|\u0686\u0647 \u0642\u0637\u0639\u0647\u200C\u0647\u0627\u06CC\u06CC\u061F|\u0414\u0432\u0435\u0440\u0438 \u0434\u043B\u044F \u043C\u0430\u0448\u0438\u043D.|\u062F\u0631 \u0645\u0627\u0634\u06CC\u0646.", "\u042D\u0442\u043E \u043E\u043F\u0430\u0441\u043D\u043E?|\u062E\u0637\u0631\u0646\u0627\u06A9 \u0627\u0633\u062A\u061F|\u0414\u0430, \u043D\u0435 \u043F\u043E\u0434\u0445\u043E\u0434\u0438\u0442\u0435 \u0431\u043B\u0438\u0437\u043A\u043E.|\u0628\u0644\u0647\u060C \u0646\u0632\u062F\u06CC\u06A9 \u0646\u0634\u0648\u06CC\u062F.", "\u0421\u043A\u043E\u043B\u044C\u043A\u043E \u0432 \u0434\u0435\u043D\u044C?|\u0631\u0648\u0632\u06CC \u0686\u0646\u062F \u062A\u0627\u061F|\u041F\u0440\u0438\u043C\u0435\u0440\u043D\u043E \u0442\u044B\u0441\u044F\u0447\u0430.|\u062D\u062F\u0648\u062F \u0647\u0632\u0627\u0631 \u062A\u0627."],
  fact_w5: ["\u041E\u043D\u0438 \u043D\u0435 \u043E\u0448\u0438\u0431\u0430\u044E\u0442\u0441\u044F?|\u0627\u0634\u062A\u0628\u0627\u0647 \u0646\u0645\u06CC\u200C\u06A9\u0646\u0646\u062F\u061F|\u0420\u0435\u0434\u043A\u043E. \u042F \u043F\u0440\u043E\u0432\u0435\u0440\u044F\u044E.|\u0628\u0647\u200C\u0646\u062F\u0631\u062A. \u0645\u0646 \u0686\u06A9 \u0645\u06CC\u200C\u06A9\u0646\u0645.", "\u0412\u0430\u043C \u043D\u0440\u0430\u0432\u0438\u0442\u0441\u044F \u0440\u0430\u0431\u043E\u0442\u0430?|\u06A9\u0627\u0631\u062A\u0627\u0646 \u0631\u0627 \u062F\u0648\u0633\u062A \u062F\u0627\u0631\u06CC\u062F\u061F|\u0414\u0430, \u043E\u0447\u0435\u043D\u044C.|\u0628\u0644\u0647\u060C \u062E\u06CC\u0644\u06CC.", "\u0410 \u0435\u0441\u043B\u0438 \u0440\u043E\u0431\u043E\u0442 \u0441\u0442\u043E\u0438\u0442?|\u0627\u06AF\u0631 \u0631\u0628\u0627\u062A \u0628\u0627\u06CC\u0633\u062A\u062F\u061F|\u0417\u043E\u0432\u0443 \u0438\u043D\u0436\u0435\u043D\u0435\u0440\u0430.|\u0645\u0647\u0646\u062F\u0633 \u0631\u0627 \u0635\u062F\u0627 \u0645\u06CC\u200C\u0632\u0646\u0645."],
  fact_w7: ["\u041A\u0443\u0434\u0430 \u0435\u0451 \u0441\u0442\u0430\u0432\u044F\u0442?|\u06A9\u062C\u0627 \u0646\u0635\u0628\u0634 \u0645\u06CC\u200C\u06A9\u0646\u0646\u062F\u061F|\u041D\u0430 \u044D\u0442\u0443 \u043C\u0430\u0448\u0438\u043D\u0443.|\u0631\u0648\u06CC \u0627\u06CC\u0646 \u0645\u0627\u0634\u06CC\u0646.", "\u041E\u043D\u0430 \u0442\u044F\u0436\u0451\u043B\u0430\u044F?|\u0633\u0646\u06AF\u06CC\u0646 \u0627\u0633\u062A\u061F|\u0414\u0430, \u043F\u043E\u043C\u043E\u0433\u0430\u0435\u0442 \u043A\u0440\u0430\u043D.|\u0628\u0644\u0647\u060C \u062C\u0631\u062B\u0642\u06CC\u0644 \u06A9\u0645\u06A9 \u0645\u06CC\u200C\u06A9\u0646\u062F.", "\u041C\u043E\u0436\u043D\u043E \u043F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C?|\u0645\u06CC\u200C\u0634\u0648\u062F \u0628\u0628\u06CC\u0646\u0645\u061F|\u0414\u0430, \u0441\u0442\u043E\u0439\u0442\u0435 \u0437\u0434\u0435\u0441\u044C.|\u0628\u0644\u0647\u060C \u0627\u06CC\u0646\u062C\u0627 \u0628\u0627\u06CC\u0633\u062A\u06CC\u062F."],
  fact_w9: ["\u0410 \u0437\u0430\u0432\u0442\u0440\u0430?|\u0641\u0631\u062F\u0627 \u0686\u0647 \u0631\u0646\u06AF\u06CC\u061F|\u0417\u0430\u0432\u0442\u0440\u0430 \u043A\u0440\u0430\u0441\u043D\u044B\u0439.|\u0641\u0631\u062F\u0627 \u0642\u0631\u0645\u0632.", "\u041A\u0440\u0430\u0441\u043A\u0430 \u043F\u0430\u0445\u043D\u0435\u0442?|\u0631\u0646\u06AF \u0628\u0648 \u062F\u0627\u0631\u062F\u061F|\u0414\u0430, \u043D\u0443\u0436\u043D\u0430 \u043C\u0430\u0441\u043A\u0430.|\u0628\u0644\u0647\u060C \u0645\u0627\u0633\u06A9 \u0644\u0627\u0632\u0645 \u0627\u0633\u062A.", "\u0414\u043E\u043B\u0433\u043E \u0441\u043E\u0445\u043D\u0435\u0442?|\u062F\u06CC\u0631 \u062E\u0634\u06A9 \u0645\u06CC\u200C\u0634\u0648\u062F\u061F|\u041E\u0434\u0438\u043D \u0447\u0430\u0441.|\u06CC\u06A9 \u0633\u0627\u0639\u062A."],
  fact_w10: ["\u041E\u043D \u043C\u043E\u0449\u043D\u044B\u0439?|\u0642\u0648\u06CC \u0627\u0633\u062A\u061F|\u0414\u0430, \u043E\u0447\u0435\u043D\u044C.|\u0628\u0644\u0647\u060C \u062E\u06CC\u0644\u06CC.", "\u0413\u0434\u0435 \u0435\u0433\u043E \u0434\u0435\u043B\u0430\u044E\u0442?|\u06A9\u062C\u0627 \u0633\u0627\u062E\u062A\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F\u061F|\u0412 \u0441\u043E\u0441\u0435\u0434\u043D\u0435\u043C \u0446\u0435\u0445\u0435.|\u062F\u0631 \u06A9\u0627\u0631\u06AF\u0627\u0647 \u06A9\u0646\u0627\u0631\u06CC.", "\u042D\u0442\u043E \u0431\u0435\u043D\u0437\u0438\u043D?|\u0628\u0646\u0632\u06CC\u0646\u06CC \u0627\u0633\u062A\u061F|\u0414\u0430, \u0431\u0435\u043D\u0437\u0438\u043D\u043E\u0432\u044B\u0439.|\u0628\u0644\u0647\u060C \u0628\u0646\u0632\u06CC\u0646\u06CC."],
  fact_w12: ["\u0412\u0430\u043C \u043F\u043E\u043C\u043E\u0447\u044C?|\u06A9\u0645\u06A9 \u0645\u06CC\u200C\u062E\u0648\u0627\u0647\u06CC\u062F\u061F|\u0414\u0430, \u0434\u0430\u0439 \u043A\u043B\u044E\u0447.|\u0628\u0644\u0647\u060C \u0622\u0686\u0627\u0631 \u0628\u062F\u0647.", "\u042D\u0442\u043E \u0442\u0440\u0443\u0434\u043D\u043E?|\u0633\u062E\u062A \u0627\u0633\u062A\u061F|\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0442\u0440\u0443\u0434\u043D\u043E.|\u0627\u0648\u0644\u0634 \u0633\u062E\u062A \u0627\u0633\u062A.", "\u0412\u043E\u0442 \u043A\u043B\u044E\u0447.|\u0627\u06CC\u0646 \u0622\u0686\u0627\u0631.|\u0421\u043F\u0430\u0441\u0438\u0431\u043E, \u0434\u0440\u0443\u0433!|\u0645\u0645\u0646\u0648\u0646 \u0631\u0641\u06CC\u0642!"],
  fact_w15: ["\u041A\u0443\u0434\u0430 \u043E\u043D\u0430 \u0435\u0434\u0435\u0442?|\u06A9\u062C\u0627 \u0645\u06CC\u200C\u0631\u0648\u062F\u061F|\u041D\u0430 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0443.|\u0628\u0631\u0627\u06CC \u0628\u0627\u0632\u0631\u0633\u06CC.", "\u041C\u043E\u0436\u043D\u043E \u0441\u0435\u0441\u0442\u044C?|\u0645\u06CC\u200C\u0634\u0648\u062F \u0633\u0648\u0627\u0631 \u0634\u0648\u0645\u061F|\u041D\u0435\u0442, \u043F\u043E\u043A\u0430 \u043D\u0435\u043B\u044C\u0437\u044F.|\u0646\u0647\u060C \u0647\u0646\u0648\u0632 \u0646\u0647.", "\u041A\u0442\u043E \u043F\u0440\u043E\u0432\u0435\u0440\u044F\u0435\u0442?|\u0686\u0647 \u06A9\u0633\u06CC \u0628\u0627\u0632\u0631\u0633\u06CC \u0645\u06CC\u200C\u06A9\u0646\u062F\u061F|\u041A\u043E\u043D\u0442\u0440\u043E\u043B\u0451\u0440, \u0432\u043E\u043D \u0442\u0430\u043C.|\u0628\u0627\u0632\u0631\u0633\u060C \u0622\u0646\u062C\u0627."],
  fact_qc_1: ["\u0412\u0441\u0451 \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442?|\u0647\u0645\u0647\u200C\u0686\u06CC\u0632 \u06A9\u0627\u0631 \u0645\u06CC\u200C\u06A9\u0646\u062F\u061F|\u041E\u0434\u043D\u0430 \u0444\u0430\u0440\u0430 \u043D\u0435 \u0433\u043E\u0440\u0438\u0442.|\u06CC\u06A9 \u0686\u0631\u0627\u063A \u0631\u0648\u0634\u0646 \u0646\u0645\u06CC\u200C\u0634\u0648\u062F.", "\u041C\u043E\u0436\u043D\u043E \u0441 \u0432\u0430\u043C\u0438?|\u0645\u06CC\u200C\u0634\u0648\u062F \u0647\u0645\u0631\u0627\u0647\u062A\u0627\u0646 \u0628\u0627\u0634\u0645\u061F|\u0414\u0430, \u043D\u0430\u0434\u0435\u043D\u044C \u0436\u0438\u043B\u0435\u0442.|\u0628\u0644\u0647\u060C \u062C\u0644\u06CC\u0642\u0647 \u0628\u067E\u0648\u0634.", "\u0427\u0442\u043E \u0442\u0435\u043F\u0435\u0440\u044C?|\u062D\u0627\u0644\u0627 \u0686\u0647\u061F|\u041C\u0435\u043D\u044F\u0435\u043C \u043B\u0430\u043C\u043F\u0443.|\u0644\u0627\u0645\u067E \u0631\u0627 \u0639\u0648\u0636 \u0645\u06CC\u200C\u06A9\u0646\u06CC\u0645."]
};
var MORE = {
  hosp_hall_nurse_1: ["\u0413\u0434\u0435 \u043E\u043D \u0441\u0438\u0434\u0438\u0442?|\u06A9\u062C\u0627 \u0645\u06CC\u200C\u0646\u0634\u06CC\u0646\u062F\u061F|\u041A\u0430\u0431\u0438\u043D\u0435\u0442 \u043D\u043E\u043C\u0435\u0440 \u0441\u0435\u043C\u044C.|\u0627\u062A\u0627\u0642 \u0634\u0645\u0627\u0631\u0647\u200C\u06CC \u0647\u0641\u062A.", "\u0418 \u0432\u0430\u043C \u0442\u043E\u0436\u0435!|\u0634\u0645\u0627 \u0647\u0645 \u0647\u0645\u06CC\u0646\u200C\u0637\u0648\u0631!|\u0421\u043F\u0430\u0441\u0438\u0431\u043E, \u044D\u0442\u043E \u043F\u0440\u0438\u044F\u0442\u043D\u043E.|\u0645\u0645\u0646\u0648\u0646\u060C \u0644\u0637\u0641 \u062F\u0627\u0631\u06CC\u062F."],
  dentist_1: ["\u0425\u043E\u0440\u043E\u0448\u043E, \u044F \u0433\u043E\u0442\u043E\u0432.|\u0628\u0627\u0634\u062F\u060C \u0622\u0645\u0627\u062F\u0647\u200C\u0627\u0645.|\u041E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u0440\u043E\u0442.|\u062F\u0647\u0627\u0646 \u0631\u0627 \u0628\u0627\u0632 \u06A9\u0646\u06CC\u062F.", "\u041A\u0430\u043A\u0443\u044E \u043F\u0430\u0441\u0442\u0443 \u043A\u0443\u043F\u0438\u0442\u044C?|\u0686\u0647 \u062E\u0645\u06CC\u0631\u062F\u0646\u062F\u0627\u0646\u06CC \u0628\u062E\u0631\u0645\u061F|\u0421 \u0444\u0442\u043E\u0440\u043E\u043C.|\u0641\u0644\u0648\u0631\u0627\u06CC\u062F\u200C\u062F\u0627\u0631."],
  ophth_doc_1: ["\u041A\u043E\u0433\u0434\u0430 \u0438\u0445 \u043D\u043E\u0441\u0438\u0442\u044C?|\u06A9\u06CC \u0639\u06CC\u0646\u06A9 \u0628\u0632\u0646\u0645\u061F|\u041A\u043E\u0433\u0434\u0430 \u0447\u0438\u0442\u0430\u0435\u0442\u0435.|\u0648\u0642\u062A\u06CC \u0645\u0637\u0627\u0644\u0639\u0647 \u0645\u06CC\u200C\u06A9\u0646\u06CC\u062F.", "\u0410 \u0442\u0435\u043B\u0435\u0444\u043E\u043D \u0432\u0440\u0435\u0434\u0435\u043D?|\u06AF\u0648\u0634\u06CC \u0636\u0631\u0631 \u062F\u0627\u0631\u062F\u061F|\u0414\u0430, \u043E\u0442\u0434\u044B\u0445\u0430\u0439\u0442\u0435 \u0447\u0430\u0449\u0435.|\u0628\u0644\u0647\u060C \u0628\u06CC\u0634\u062A\u0631 \u0627\u0633\u062A\u0631\u0627\u062D\u062A \u062F\u0647\u06CC\u062F."],
  lab_tech_1: ["\u041C\u043E\u0436\u043D\u043E \u043F\u043E \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0443?|\u062A\u0644\u0641\u0646\u06CC \u0645\u06CC\u200C\u0634\u0648\u062F\u061F|\u041D\u0435\u0442, \u043D\u0430 \u043F\u043E\u0447\u0442\u0443.|\u0646\u0647\u060C \u0628\u0627 \u0627\u06CC\u0645\u06CC\u0644.", "\u041C\u043E\u0436\u043D\u043E \u0443\u0436\u0435 \u0435\u0441\u0442\u044C?|\u062D\u0627\u0644\u0627 \u0645\u06CC\u200C\u062A\u0648\u0627\u0646\u0645 \u063A\u0630\u0627 \u0628\u062E\u0648\u0631\u0645\u061F|\u0414\u0430, \u043C\u043E\u0436\u043D\u043E.|\u0628\u0644\u0647."],
  hosp_pharm_1: ["\u0421\u043A\u043E\u043B\u044C\u043A\u043E \u0434\u043D\u0435\u0439?|\u0686\u0646\u062F \u0631\u0648\u0632\u061F|\u041F\u044F\u0442\u044C \u0434\u043D\u0435\u0439.|\u067E\u0646\u062C \u0631\u0648\u0632.", "\u0415\u0441\u0442\u044C \u0434\u0435\u0448\u0435\u0432\u043B\u0435?|\u0627\u0631\u0632\u0627\u0646\u200C\u062A\u0631 \u062F\u0627\u0631\u06CC\u062F\u061F|\u0414\u0430, \u0437\u0430 \u0441\u0442\u043E \u0440\u0443\u0431\u043B\u0435\u0439.|\u0628\u0644\u0647\u060C \u0635\u062F \u0631\u0648\u0628\u0644\u06CC."],
  ent_doc_1: ["\u0414\u0432\u0430 \u0434\u043D\u044F.|\u062F\u0648 \u0631\u0648\u0632 \u0627\u0633\u062A.|\u0412\u043E\u0442 \u043A\u0430\u043F\u043B\u0438.|\u0627\u06CC\u0646 \u0642\u0637\u0631\u0647.", "\u0413\u0434\u0435 \u0430\u043F\u0442\u0435\u043A\u0430?|\u062F\u0627\u0631\u0648\u062E\u0627\u0646\u0647 \u06A9\u062C\u0627\u0633\u062A\u061F|\u041D\u0430 \u043F\u0435\u0440\u0432\u043E\u043C \u044D\u0442\u0430\u0436\u0435.|\u0637\u0628\u0642\u0647\u200C\u06CC \u0627\u0648\u0644."],
  physio_doc_1: ["\u041C\u043E\u0436\u043D\u043E \u0434\u0435\u043B\u0430\u0442\u044C \u0434\u043E\u043C\u0430?|\u062F\u0631 \u062E\u0627\u0646\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F\u061F|\u0414\u0430, \u043A\u0430\u0436\u0434\u043E\u0435 \u0443\u0442\u0440\u043E.|\u0628\u0644\u0647\u060C \u0647\u0631 \u0635\u0628\u062D.", "\u041C\u043E\u0436\u043D\u043E \u043F\u043E \u0432\u0435\u0447\u0435\u0440\u0430\u043C?|\u0639\u0635\u0631\u0647\u0627 \u0645\u06CC\u200C\u0634\u0648\u062F\u061F|\u0414\u0430, \u043F\u043E\u0441\u043B\u0435 \u0448\u0435\u0441\u0442\u0438.|\u0628\u0644\u0647\u060C \u0628\u0639\u062F \u0627\u0632 \u0634\u0634."],
  or_surgeon_1: ["\u041A\u043E\u0433\u0434\u0430 \u043C\u043E\u0436\u043D\u043E \u0434\u043E\u043C\u043E\u0439?|\u06A9\u06CC \u0645\u06CC\u200C\u062A\u0648\u0627\u0646\u0645 \u0628\u0631\u0648\u0645 \u062E\u0627\u0646\u0647\u061F|\u0427\u0435\u0440\u0435\u0437 \u0434\u0432\u0430 \u0434\u043D\u044F.|\u062F\u0648 \u0631\u0648\u0632 \u062F\u06CC\u06AF\u0631.", ""],
  gov_clerk_1: ["\u042D\u0442\u043E \u043E\u043A\u043D\u043E \u043F\u044F\u0442\u044C?|\u0627\u06CC\u0646\u062C\u0627 \u0628\u0627\u062C\u0647\u200C\u06CC \u067E\u0646\u062C \u0627\u0633\u062A\u061F|\u041D\u0435\u0442, \u043F\u044F\u0442\u044C \u0440\u044F\u0434\u043E\u043C.|\u0646\u0647\u060C \u067E\u0646\u062C \u06A9\u0646\u0627\u0631\u06CC \u0627\u0633\u062A.", "\u0414\u043E \u043A\u0430\u043A\u043E\u0433\u043E \u0447\u0430\u0441\u0430 \u0432\u044B \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442\u0435?|\u062A\u0627 \u0633\u0627\u0639\u062A \u0686\u0646\u062F \u06A9\u0627\u0631 \u0645\u06CC\u200C\u06A9\u0646\u06CC\u062F\u061F|\u0414\u043E \u0448\u0435\u0441\u0442\u0438.|\u062A\u0627 \u0634\u0634."],
  gov_office_0: ["\u0413\u0434\u0435 \u0441\u0434\u0435\u043B\u0430\u0442\u044C \u0444\u043E\u0442\u043E?|\u06A9\u062C\u0627 \u0639\u06A9\u0633 \u0628\u06AF\u06CC\u0631\u0645\u061F|\u0412 \u043A\u0430\u0431\u0438\u043D\u0435 \u0443 \u0432\u0445\u043E\u0434\u0430.|\u0627\u062A\u0627\u0642\u06A9 \u06A9\u0646\u0627\u0631 \u0648\u0631\u0648\u062F\u06CC.", "\u041C\u043E\u0436\u043D\u043E \u0431\u044B\u0441\u0442\u0440\u0435\u0435?|\u0645\u06CC\u200C\u0634\u0648\u062F \u0633\u0631\u06CC\u0639\u200C\u062A\u0631\u061F|\u0414\u0430, \u043D\u043E \u044D\u0442\u043E \u043F\u043B\u0430\u0442\u043D\u043E.|\u0628\u0644\u0647\u060C \u0648\u0644\u06CC \u067E\u0648\u0644\u06CC \u0627\u0633\u062A."],
  gov_office_1: ["\u041A\u043E\u0433\u0434\u0430 \u043C\u043E\u0436\u043D\u043E?|\u06A9\u06CC \u0645\u06CC\u200C\u0634\u0648\u062F\u061F|\u0427\u0435\u0440\u0435\u0437 \u043C\u0435\u0441\u044F\u0446.|\u06CC\u06A9 \u0645\u0627\u0647 \u062F\u06CC\u06AF\u0631.", "\u0414\u043E \u0441\u0432\u0438\u0434\u0430\u043D\u0438\u044F \u0438 \u0443\u0434\u0430\u0447\u0438!|\u062E\u062F\u0627\u062D\u0627\u0641\u0638 \u0648 \u0645\u0648\u0641\u0642 \u0628\u0627\u0634\u06CC\u062F!|\u0418 \u0432\u0430\u043C \u0443\u0434\u0430\u0447\u0438!|\u0634\u0645\u0627 \u0647\u0645 \u0645\u0648\u0641\u0642 \u0628\u0627\u0634\u06CC\u062F!"],
  gov_office_2: ["\u041A\u0430\u043A\u043E\u0435 \u0441\u0435\u0433\u043E\u0434\u043D\u044F \u0447\u0438\u0441\u043B\u043E?|\u0627\u0645\u0631\u0648\u0632 \u0686\u0646\u062F\u0645 \u0627\u0633\u062A\u061F|\u0422\u0440\u0438\u043D\u0430\u0434\u0446\u0430\u0442\u043E\u0435.|\u0633\u06CC\u0632\u062F\u0647\u0645.", "\u041A\u043E\u0433\u0434\u0430 \u0437\u0430\u0431\u0440\u0430\u0442\u044C?|\u06A9\u06CC \u062A\u062D\u0648\u06CC\u0644 \u0628\u06AF\u06CC\u0631\u0645\u061F|\u0427\u0435\u0440\u0435\u0437 \u043D\u0435\u0434\u0435\u043B\u044E.|\u06CC\u06A9 \u0647\u0641\u062A\u0647 \u062F\u06CC\u06AF\u0631."],
  gov_office_3: ["\u042F \u043F\u043E\u0442\u0435\u0440\u044F\u043B \u043F\u0430\u0441\u043F\u043E\u0440\u0442.|\u06AF\u0630\u0631\u0646\u0627\u0645\u0647\u200C\u0627\u0645 \u06AF\u0645 \u0634\u062F\u0647.|\u0418\u0434\u0438\u0442\u0435 \u0432 \u043F\u043E\u043B\u0438\u0446\u0438\u044E.|\u0628\u0647 \u067E\u0644\u06CC\u0633 \u0645\u0631\u0627\u062C\u0639\u0647 \u06A9\u0646\u06CC\u062F.", "\u0412\u044B \u043E\u0447\u0435\u043D\u044C \u0434\u043E\u0431\u0440\u044B.|\u062E\u06CC\u0644\u06CC \u0645\u0647\u0631\u0628\u0627\u0646\u06CC\u062F.|\u042D\u0442\u043E \u043C\u043E\u044F \u0440\u0430\u0431\u043E\u0442\u0430.|\u0648\u0638\u06CC\u0641\u0647\u200C\u0627\u0645 \u0627\u0633\u062A."],
  uni_prof_phys: ["\u0427\u0442\u043E \u0442\u0430\u043A\u043E\u0435 \u0441\u0438\u043B\u0430?|\u0646\u06CC\u0631\u0648 \u0686\u06CC\u0633\u062A\u061F|\u041E\u043D\u0430 \u043C\u0435\u043D\u044F\u0435\u0442 \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0435.|\u062D\u0631\u06A9\u062A \u0631\u0627 \u062A\u063A\u06CC\u06CC\u0631 \u0645\u06CC\u200C\u062F\u0647\u062F.", "\u041A\u0430\u043A \u0433\u043E\u0442\u043E\u0432\u0438\u0442\u044C\u0441\u044F?|\u0686\u0637\u0648\u0631 \u0622\u0645\u0627\u062F\u0647 \u0634\u0648\u0645\u061F|\u0427\u0438\u0442\u0430\u0439\u0442\u0435 \u043B\u0435\u043A\u0446\u0438\u0438.|\u062C\u0632\u0648\u0647\u200C\u0647\u0627 \u0631\u0627 \u0628\u062E\u0648\u0627\u0646\u06CC\u062F."],
  uni_prof_eng: ["\u042F \u0437\u043D\u0430\u044E \u043C\u0430\u0442\u0435\u043C\u0430\u0442\u0438\u043A\u0443.|\u0631\u06CC\u0627\u0636\u06CC \u0628\u0644\u062F\u0645.|\u0422\u043E\u0433\u0434\u0430 \u043F\u0440\u0438\u0445\u043E\u0434\u0438\u0442\u0435!|\u067E\u0633 \u0628\u06CC\u0627\u06CC\u06CC\u062F!", "\u0414\u043E \u043A\u0430\u043A\u043E\u0433\u043E \u0443\u0440\u043E\u043A\u0430 \u0432\u044B \u0437\u0434\u0435\u0441\u044C?|\u062A\u0627 \u06A9\u062F\u0627\u0645 \u06A9\u0644\u0627\u0633 \u0627\u06CC\u0646\u062C\u0627\u06CC\u06CC\u062F\u061F|\u0414\u043E \u0442\u0440\u0435\u0442\u044C\u0435\u0433\u043E.|\u062A\u0627 \u06A9\u0644\u0627\u0633 \u0633\u0648\u0645."],
  uni_stu_cs_0_0: ["\u0422\u044B \u0434\u0430\u0432\u043D\u043E \u0443\u0447\u0438\u0448\u044C\u0441\u044F?|\u062E\u06CC\u0644\u06CC \u0648\u0642\u062A \u0627\u0633\u062A \u0645\u06CC\u200C\u062E\u0648\u0627\u0646\u06CC\u061F|\u0414\u0432\u0430 \u0433\u043E\u0434\u0430.|\u062F\u0648 \u0633\u0627\u0644.", "\u0410 \u044F \u0410\u043B\u0438.|\u0645\u0646 \u0647\u0645 \u0639\u0644\u06CC \u0647\u0633\u062A\u0645.|\u041E\u0447\u0435\u043D\u044C \u043F\u0440\u0438\u044F\u0442\u043D\u043E!|\u062E\u0648\u0634\u0628\u062E\u062A\u0645!"],
  uni_prof_arch: ["\u0412\u044B \u0434\u0430\u0432\u043D\u043E \u0440\u0438\u0441\u0443\u0435\u0442\u0435?|\u062E\u06CC\u0644\u06CC \u0648\u0642\u062A \u0627\u0633\u062A \u0637\u0631\u0627\u062D\u06CC \u0645\u06CC\u200C\u06A9\u0646\u06CC\u062F\u061F|\u0414\u0432\u0430\u0434\u0446\u0430\u0442\u044C \u043B\u0435\u0442.|\u0628\u06CC\u0633\u062A \u0633\u0627\u0644.", "\u0413\u0434\u0435 \u043E\u043A\u043D\u0430?|\u067E\u0646\u062C\u0631\u0647\u200C\u0647\u0627 \u06A9\u062C\u0627 \u0647\u0633\u062A\u0646\u062F\u061F|\u0412\u043E\u0442 \u0437\u0434\u0435\u0441\u044C, \u0441\u043B\u0435\u0432\u0430.|\u0627\u06CC\u0646\u062C\u0627\u060C \u0633\u0645\u062A \u0686\u067E."],
  uni_chem_prof: ["\u0413\u0434\u0435 \u0432\u0437\u044F\u0442\u044C \u043E\u0447\u043A\u0438?|\u0639\u06CC\u0646\u06A9 \u0627\u0632 \u06A9\u062C\u0627 \u0628\u0631\u062F\u0627\u0631\u0645\u061F|\u0412 \u0448\u043A\u0430\u0444\u0443.|\u062F\u0631 \u06A9\u0645\u062F.", "\u041F\u043E\u0447\u0435\u043C\u0443 \u043D\u0435\u043B\u044C\u0437\u044F?|\u0686\u0631\u0627 \u0646\u0645\u06CC\u200C\u0634\u0648\u062F\u061F|\u0421\u0442\u0435\u043A\u043B\u043E \u0433\u043E\u0440\u044F\u0447\u0435\u0435.|\u0634\u06CC\u0634\u0647 \u062F\u0627\u063A \u0627\u0633\u062A."],
  uni_bio_prof: ["\u041A\u0430\u043A \u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C?|\u0686\u0637\u0648\u0631 \u0628\u0628\u06CC\u0646\u0645\u061F|\u041E\u0434\u043D\u0438\u043C \u0433\u043B\u0430\u0437\u043E\u043C, \u0441\u044E\u0434\u0430.|\u0628\u0627 \u06CC\u06A9 \u0686\u0634\u0645\u060C \u0627\u06CC\u0646\u062C\u0627.", "\u0413\u0434\u0435 \u0432\u0430\u0448\u0438 \u043B\u0435\u043A\u0446\u0438\u0438?|\u06A9\u0644\u0627\u0633\u062A\u0627\u0646 \u06A9\u062C\u0627\u0633\u062A\u061F|\u0412 \u0430\u0443\u0434\u0438\u0442\u043E\u0440\u0438\u0438 \u0434\u0432\u0430.|\u06A9\u0644\u0627\u0633 \u062F\u0648."],
  uni_rector: ["\u041A\u043E\u0433\u0434\u0430 \u043E\u043D \u043E\u0442\u043A\u0440\u044B\u0442?|\u06A9\u06CC \u0628\u0627\u0632 \u0627\u0633\u062A\u061F|\u0421 \u0434\u0435\u0432\u044F\u0442\u0438 \u0434\u043E \u043F\u044F\u0442\u0438.|\u0627\u0632 \u0646\u0647 \u062A\u0627 \u067E\u0646\u062C.", "\u042F \u0431\u0443\u0434\u0443 \u0441\u0442\u0430\u0440\u0430\u0442\u044C\u0441\u044F.|\u062A\u0644\u0627\u0634 \u0645\u06CC\u200C\u06A9\u0646\u0645.|\u041C\u043E\u043B\u043E\u0434\u0435\u0446!|\u0622\u0641\u0631\u06CC\u0646!"],
  uni_dean_1: ["\u041A\u043E\u0433\u0434\u0430 \u043E\u043D\u0430 \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442?|\u06A9\u06CC \u0628\u0627\u0632 \u0627\u0633\u062A\u061F|\u0414\u043E \u0432\u043E\u0441\u044C\u043C\u0438 \u0432\u0435\u0447\u0435\u0440\u0430.|\u062A\u0627 \u0647\u0634\u062A \u0634\u0628.", "\u0414\u043E \u0437\u0430\u0432\u0442\u0440\u0430!|\u062A\u0627 \u0641\u0631\u062F\u0627!|\u0414\u043E \u0437\u0430\u0432\u0442\u0440\u0430!|\u062A\u0627 \u0641\u0631\u062F\u0627!"],
  uni_lib_stu_0: ["\u0415\u0441\u0442\u044C \u0440\u043E\u0437\u0435\u0442\u043A\u0430?|\u067E\u0631\u06CC\u0632 \u0647\u0633\u062A\u061F|\u0414\u0430, \u043F\u043E\u0434 \u0441\u0442\u043E\u043B\u043E\u043C.|\u0628\u0644\u0647\u060C \u0632\u06CC\u0631 \u0645\u06CC\u0632.", "\u042F \u0431\u0443\u0434\u0443 \u0442\u0438\u0448\u0435.|\u0622\u0631\u0627\u0645\u200C\u062A\u0631 \u0645\u06CC\u200C\u0634\u0648\u0645.|\u0421\u043F\u0430\u0441\u0438\u0431\u043E.|\u0645\u0645\u0646\u0648\u0646."],
  fact_w3: ["\u0413\u0434\u0435 \u0432\u0437\u044F\u0442\u044C \u043D\u0430\u0443\u0448\u043D\u0438\u043A\u0438?|\u06AF\u0648\u0634\u06CC \u0627\u06CC\u0645\u0646\u06CC \u06A9\u062C\u0627\u0633\u062A\u061F|\u0423 \u0432\u0445\u043E\u0434\u0430.|\u06A9\u0646\u0627\u0631 \u0648\u0631\u0648\u062F\u06CC.", "\u0413\u0434\u0435 \u0441\u0442\u043E\u044F\u0442\u044C?|\u06A9\u062C\u0627 \u0628\u0627\u06CC\u0633\u062A\u0645\u061F|\u0417\u0430 \u0436\u0451\u043B\u0442\u043E\u0439 \u043B\u0438\u043D\u0438\u0435\u0439.|\u067E\u0634\u062A \u062E\u0637 \u0632\u0631\u062F."],
  fact_w5: ["\u041C\u043E\u0436\u043D\u043E \u0431\u043B\u0438\u0436\u0435?|\u0645\u06CC\u200C\u0634\u0648\u062F \u0646\u0632\u062F\u06CC\u06A9\u200C\u062A\u0631 \u0628\u0631\u0648\u0645\u061F|\u041D\u0435\u0442, \u043E\u043F\u0430\u0441\u043D\u043E.|\u0646\u0647\u060C \u062E\u0637\u0631\u0646\u0627\u06A9 \u0627\u0633\u062A.", "\u0421\u043A\u043E\u043B\u044C\u043A\u043E \u0437\u0434\u0435\u0441\u044C \u0440\u043E\u0431\u043E\u0442\u043E\u0432?|\u0627\u06CC\u0646\u062C\u0627 \u0686\u0646\u062F \u0631\u0628\u0627\u062A \u0647\u0633\u062A\u061F|\u0414\u0432\u0435\u043D\u0430\u0434\u0446\u0430\u0442\u044C.|\u062F\u0648\u0627\u0632\u062F\u0647 \u062A\u0627."],
  fact_w7: ["\u042D\u0442\u043E \u043E\u0447\u0435\u043D\u044C \u043C\u043D\u043E\u0433\u043E!|\u062E\u06CC\u0644\u06CC \u0632\u06CC\u0627\u062F \u0627\u0633\u062A!|\u0414\u0430, \u043E\u0447\u0435\u043D\u044C!|\u0628\u0644\u0647\u060C \u062E\u06CC\u0644\u06CC!", "\u041C\u043D\u0435 \u043D\u0440\u0430\u0432\u0438\u0442\u0441\u044F \u0441\u0438\u043D\u0438\u0439.|\u0622\u0628\u06CC \u0631\u0627 \u062F\u0648\u0633\u062A \u062F\u0627\u0631\u0645.|\u041C\u043D\u0435 \u0442\u043E\u0436\u0435!|\u0645\u0646 \u0647\u0645!"],
  fact_w9: ["\u0414\u0430\u0439\u0442\u0435 \u043C\u043D\u0435 \u043C\u0430\u0441\u043A\u0443.|\u0628\u0647 \u0645\u0646 \u0645\u0627\u0633\u06A9 \u0628\u062F\u0647\u06CC\u062F.|\u0412\u043E\u0442, \u043D\u0430\u0434\u0435\u0432\u0430\u0439\u0442\u0435.|\u0628\u0641\u0631\u0645\u0627\u060C \u0628\u0632\u0646.", "\u041C\u043E\u0436\u043D\u043E \u0442\u0440\u043E\u0433\u0430\u0442\u044C?|\u0645\u06CC\u200C\u0634\u0648\u062F \u062F\u0633\u062A \u0632\u062F\u061F|\u041D\u0435\u0442, \u0435\u0449\u0451 \u043C\u043E\u043A\u0440\u0430\u044F.|\u0646\u0647\u060C \u0647\u0646\u0648\u0632 \u062E\u06CC\u0633 \u0627\u0633\u062A."],
  fact_w10: ["\u042D\u0442\u043E \u043C\u043D\u043E\u0433\u043E!|\u0632\u06CC\u0627\u062F \u0627\u0633\u062A!|\u0414\u0430, \u043C\u0430\u0448\u0438\u043D\u0430 \u0431\u044B\u0441\u0442\u0440\u0430\u044F.|\u0628\u0644\u0647\u060C \u0645\u0627\u0634\u06CC\u0646 \u062A\u0646\u062F\u0631\u0648 \u0627\u0633\u062A.", "\u042F \u043C\u043E\u0433\u0443 \u043F\u043E\u043C\u043E\u0447\u044C?|\u0645\u06CC\u200C\u062A\u0648\u0627\u0646\u0645 \u06A9\u0645\u06A9 \u06A9\u0646\u0645\u061F|\u0414\u0430, \u0434\u0435\u0440\u0436\u0438 \u0437\u0434\u0435\u0441\u044C.|\u0628\u0644\u0647\u060C \u0627\u06CC\u0646\u062C\u0627 \u0631\u0627 \u0628\u06AF\u06CC\u0631."],
  fact_w12: ["\u0413\u0434\u0435 \u043A\u0440\u0430\u043D?|\u062C\u0631\u062B\u0642\u06CC\u0644 \u06A9\u062C\u0627\u0633\u062A\u061F|\u0412\u0432\u0435\u0440\u0445\u0443, \u0441\u043C\u043E\u0442\u0440\u0438.|\u0628\u0627\u0644\u0627\u060C \u0628\u0628\u06CC\u0646.", "\u0412\u044B \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442\u0435 \u0431\u044B\u0441\u0442\u0440\u043E!|\u0633\u0631\u06CC\u0639 \u06A9\u0627\u0631 \u0645\u06CC\u200C\u06A9\u0646\u06CC\u062F!|\u042D\u0442\u043E \u043E\u043F\u044B\u0442.|\u0627\u0632 \u062A\u062C\u0631\u0628\u0647 \u0627\u0633\u062A."],
  fact_w15: ["\u042D\u0442\u043E \u043C\u043D\u043E\u0433\u043E \u0440\u0430\u0431\u043E\u0442\u044B.|\u06A9\u0627\u0631 \u0632\u06CC\u0627\u062F\u06CC \u0627\u0633\u062A.|\u0414\u0430, \u0442\u0440\u0438 \u0441\u043C\u0435\u043D\u044B.|\u0628\u0644\u0647\u060C \u0633\u0647 \u0634\u06CC\u0641\u062A.", "\u0413\u0434\u0435 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0430?|\u0628\u0627\u0632\u0631\u0633\u06CC \u06A9\u062C\u0627\u0633\u062A\u061F|\u0412 \u043A\u043E\u043D\u0446\u0435 \u0437\u0430\u043B\u0430.|\u062A\u0647 \u0633\u0627\u0644\u0646."],
  fact_qc_1: ["\u041A\u0443\u0434\u0430 \u043E\u043D\u0430 \u043F\u043E\u0435\u0434\u0435\u0442?|\u06A9\u062C\u0627 \u0645\u06CC\u200C\u0631\u0648\u062F\u061F|\u0412 \u043C\u0430\u0433\u0430\u0437\u0438\u043D \u043C\u0430\u0448\u0438\u043D.|\u0628\u0647 \u0641\u0631\u0648\u0634\u06AF\u0627\u0647 \u0645\u0627\u0634\u06CC\u0646.", "\u042F \u0442\u043E\u043B\u044C\u043A\u043E \u0441\u043C\u043E\u0442\u0440\u044E.|\u0641\u0642\u0637 \u0646\u06AF\u0627\u0647 \u0645\u06CC\u200C\u06A9\u0646\u0645.|\u0425\u043E\u0440\u043E\u0448\u043E, \u0441\u043C\u043E\u0442\u0440\u0438\u0442\u0435.|\u0628\u0627\u0634\u062F\u060C \u0628\u0628\u06CC\u0646\u06CC\u062F."]
};

// src/stores/dialogues.ts
var RTL_LANGS = /* @__PURE__ */ new Set(["fa", "ar"]);
var activeTranslation = cityLanguage;
var getTranslationLang = () => activeTranslation;
var translationOf = (line, lang = activeTranslation) => line[lang] ?? cityText(line.fa);
function dlg(greeting, choices) {
  return {
    greeting: greeting.map(([ru, fa]) => ({ ru, fa })),
    choices: choices.map(([ru, fa, rr, rf]) => ({ ru, fa, reply: [{ ru: rr, fa: rf }] }))
  };
}
var DIALOGUE_ALIASES = {
  gov_clerk_2: "gov_clerk_1",
  gov_clerk_3: "gov_clerk_1",
  gov_clerk_4: "gov_clerk_1",
  gov_clerk_5: "gov_clerk_1",
  gov_clerk_6: "gov_clerk_1",
  gov_clerk_7: "gov_clerk_1",
  gov_clerk_8: "gov_clerk_1",
  const_w2: "const_w1",
  const_w3: "const_w1",
  const_w4: "const_w1",
  const_w5: "const_w1",
  shoveler_mall_w: "shoveler",
  shoveler_mall_e: "shoveler",
  shoveler_gov_1: "shoveler",
  shoveler_gov_2: "shoveler",
  shoveler_pol_1: "shoveler",
  shoveler_uni_1: "shoveler",
  shoveler_uni_2: "shoveler",
  shoveler_hosp_1: "shoveler"
};
function dialogueFor(npcId) {
  return DIALOGUES[DIALOGUE_ALIASES[npcId] ?? npcId];
}
var DIALOGUES = {
  // ===================== ТОРГОВЫЙ ЦЕНТР: магазины =====================
  supermarket: dlg(
    [["\u0417\u0434\u0440\u0430\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435! \u0414\u043E\u0431\u0440\u043E \u043F\u043E\u0436\u0430\u043B\u043E\u0432\u0430\u0442\u044C!", "\u0633\u0644\u0627\u0645! \u062E\u0648\u0634 \u0622\u0645\u062F\u06CC\u062F!"], ["\u0427\u0435\u043C \u043C\u043E\u0433\u0443 \u043F\u043E\u043C\u043E\u0447\u044C?", "\u0686\u0637\u0648\u0631 \u0645\u06CC\u200C\u062A\u0648\u0627\u0646\u0645 \u06A9\u0645\u06A9 \u06A9\u0646\u0645\u061F"]],
    [
      ["\u0413\u0434\u0435 \u043C\u043E\u043B\u043E\u043A\u043E?", "\u0634\u06CC\u0631 \u06A9\u062C\u0627\u0633\u062A\u061F", "\u041C\u043E\u043B\u043E\u043A\u043E \u0442\u0430\u043C, \u0441\u043B\u0435\u0432\u0430.", "\u0634\u06CC\u0631 \u0622\u0646\u062C\u0627\u0633\u062A\u060C \u0633\u0645\u062A \u0686\u067E."],
      ["\u0421\u043A\u043E\u043B\u044C\u043A\u043E \u044D\u0442\u043E \u0441\u0442\u043E\u0438\u0442?", "\u0627\u06CC\u0646 \u0686\u0642\u062F\u0631 \u0627\u0633\u062A\u061F", "\u0421\u0442\u043E \u0440\u0443\u0431\u043B\u0435\u0439.", "\u0635\u062F \u0631\u0648\u0628\u0644."],
      ["\u041C\u043D\u0435 \u043D\u0443\u0436\u043D\u0430 \u043A\u043E\u0440\u0437\u0438\u043D\u0430.", "\u0645\u0646 \u0633\u0628\u062F \u0644\u0627\u0632\u0645 \u062F\u0627\u0631\u0645.", "\u0412\u043E\u0442, \u043F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430.", "\u0628\u0641\u0631\u0645\u0627\u06CC\u06CC\u062F."]
    ]
  ),
  bakery: dlg(
    [["\u0414\u043E\u0431\u0440\u044B\u0439 \u0434\u0435\u043D\u044C! \u0425\u043B\u0435\u0431 \u0441\u0432\u0435\u0436\u0438\u0439.", "\u0631\u0648\u0632 \u0628\u062E\u06CC\u0631! \u0646\u0627\u0646 \u062A\u0627\u0632\u0647 \u0627\u0633\u062A."], ["\u0427\u0442\u043E \u0432\u044B \u0445\u043E\u0442\u0438\u0442\u0435?", "\u0686\u0647 \u0645\u06CC\u200C\u062E\u0648\u0627\u0647\u06CC\u062F\u061F"]],
    [
      ["\u0414\u0430\u0439\u0442\u0435 \u0445\u043B\u0435\u0431, \u043F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430.", "\u0644\u0637\u0641\u0627\u064B \u0646\u0627\u0646 \u0628\u062F\u0647\u06CC\u062F.", "\u041F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430! \u042D\u0442\u043E \u0441\u043E\u0440\u043E\u043A \u0440\u0443\u0431\u043B\u0435\u0439.", "\u0628\u0641\u0631\u0645\u0627\u06CC\u06CC\u062F! \u0686\u0647\u0644 \u0631\u0648\u0628\u0644 \u0645\u06CC\u200C\u0634\u0648\u062F."],
      ["\u0427\u0442\u043E \u044D\u0442\u043E?", "\u0627\u06CC\u0646 \u0686\u06CC\u0633\u062A\u061F", "\u042D\u0442\u043E \u043F\u0438\u0440\u043E\u0436\u043E\u043A \u0441 \u043A\u0430\u0440\u0442\u043E\u0448\u043A\u043E\u0439.", "\u0627\u06CC\u0646 \u067E\u06CC\u0631\u0627\u0634\u06A9\u06CC \u0628\u0627 \u0633\u06CC\u0628\u200C\u0632\u0645\u06CC\u0646\u06CC \u0627\u0633\u062A."],
      ["\u042D\u0442\u043E \u0432\u043A\u0443\u0441\u043D\u043E?", "\u062E\u0648\u0634\u0645\u0632\u0647 \u0627\u0633\u062A\u061F", "\u0414\u0430, \u043E\u0447\u0435\u043D\u044C \u0432\u043A\u0443\u0441\u043D\u043E!", "\u0628\u0644\u0647\u060C \u062E\u06CC\u0644\u06CC \u062E\u0648\u0634\u0645\u0632\u0647 \u0627\u0633\u062A!"]
    ]
  ),
  butcher: dlg(
    [["\u0417\u0434\u0440\u0430\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435! \u0412\u0430\u043C \u043D\u0443\u0436\u043D\u043E \u043C\u044F\u0441\u043E?", "\u0633\u0644\u0627\u0645! \u06AF\u0648\u0634\u062A \u0644\u0627\u0632\u0645 \u062F\u0627\u0631\u06CC\u062F\u061F"]],
    [
      ["\u041C\u043D\u0435 \u043D\u0443\u0436\u043D\u0430 \u043A\u0443\u0440\u0438\u0446\u0430.", "\u0645\u0631\u063A \u0644\u0627\u0632\u0645 \u062F\u0627\u0631\u0645.", "\u0425\u043E\u0440\u043E\u0448\u043E. \u0421\u043A\u043E\u043B\u044C\u043A\u043E \u043A\u0438\u043B\u043E\u0433\u0440\u0430\u043C\u043C\u043E\u0432?", "\u0628\u0627\u0634\u0647. \u0686\u0646\u062F \u06A9\u06CC\u0644\u0648\u061F"],
      ["\u041E\u0434\u0438\u043D \u043A\u0438\u043B\u043E\u0433\u0440\u0430\u043C\u043C, \u043F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430.", "\u06CC\u06A9 \u06A9\u06CC\u0644\u0648\u060C \u0644\u0637\u0641\u0627\u064B.", "\u0412\u043E\u0442, \u043F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430.", "\u0628\u0641\u0631\u0645\u0627\u06CC\u06CC\u062F."],
      ["\u042D\u0442\u043E \u0441\u0432\u0435\u0436\u0435\u0435?", "\u0627\u06CC\u0646 \u062A\u0627\u0632\u0647 \u0627\u0633\u062A\u061F", "\u0414\u0430, \u0441\u0435\u0433\u043E\u0434\u043D\u044F \u0443\u0442\u0440\u043E\u043C.", "\u0628\u0644\u0647\u060C \u0627\u0645\u0631\u0648\u0632 \u0635\u0628\u062D."]
    ]
  ),
  fish_market: dlg(
    [["\u0414\u043E\u0431\u0440\u043E \u043F\u043E\u0436\u0430\u043B\u043E\u0432\u0430\u0442\u044C! \u0420\u044B\u0431\u0430 \u0441\u0432\u0435\u0436\u0430\u044F.", "\u062E\u0648\u0634 \u0622\u0645\u062F\u06CC\u062F! \u0645\u0627\u0647\u06CC \u062A\u0627\u0632\u0647 \u0627\u0633\u062A."]],
    [
      ["\u0427\u0442\u043E \u0443 \u0432\u0430\u0441 \u0435\u0441\u0442\u044C?", "\u0686\u0647 \u062F\u0627\u0631\u06CC\u062F\u061F", "\u0415\u0441\u0442\u044C \u043B\u043E\u0441\u043E\u0441\u044C \u0438 \u043A\u0440\u0435\u0432\u0435\u0442\u043A\u0438.", "\u0633\u0627\u0644\u0645\u0648\u0646 \u0648 \u0645\u06CC\u06AF\u0648 \u062F\u0627\u0631\u06CC\u0645."],
      ["\u0421\u043A\u043E\u043B\u044C\u043A\u043E \u0441\u0442\u043E\u0438\u0442 \u043B\u043E\u0441\u043E\u0441\u044C?", "\u0633\u0627\u0644\u0645\u0648\u0646 \u0686\u0642\u062F\u0631 \u0627\u0633\u062A\u061F", "\u041F\u044F\u0442\u044C\u0441\u043E\u0442 \u0440\u0443\u0431\u043B\u0435\u0439 \u0437\u0430 \u043A\u0438\u043B\u043E\u0433\u0440\u0430\u043C\u043C.", "\u06A9\u06CC\u0644\u0648\u06CC\u06CC \u067E\u0627\u0646\u0635\u062F \u0631\u0648\u0628\u0644."],
      ["\u0414\u0430\u0439\u0442\u0435 \u043A\u0440\u0435\u0432\u0435\u0442\u043A\u0438, \u043F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430.", "\u0644\u0637\u0641\u0627\u064B \u0645\u06CC\u06AF\u0648 \u0628\u062F\u0647\u06CC\u062F.", "\u041A\u043E\u043D\u0435\u0447\u043D\u043E! \u0421\u043A\u043E\u043B\u044C\u043A\u043E \u0432\u0430\u043C?", "\u062D\u062A\u0645\u0627\u064B! \u0686\u0642\u062F\u0631 \u0645\u06CC\u200C\u062E\u0648\u0627\u0647\u06CC\u062F\u061F"]
    ]
  ),
  fruit_vegetable: dlg(
    [["\u041F\u0440\u0438\u0432\u0435\u0442! \u041E\u0432\u043E\u0449\u0438 \u0438 \u0444\u0440\u0443\u043A\u0442\u044B \u0441\u0432\u0435\u0436\u0438\u0435.", "\u0633\u0644\u0627\u0645! \u0633\u0628\u0632\u06CC \u0648 \u0645\u06CC\u0648\u0647 \u062A\u0627\u0632\u0647 \u0627\u0633\u062A."]],
    [
      ["\u0414\u0430\u0439\u0442\u0435 \u044F\u0431\u043B\u043E\u043A\u0438, \u043F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430.", "\u0644\u0637\u0641\u0627\u064B \u0633\u06CC\u0628 \u0628\u062F\u0647\u06CC\u062F.", "\u041A\u0440\u0430\u0441\u043D\u044B\u0435 \u0438\u043B\u0438 \u0437\u0435\u043B\u0451\u043D\u044B\u0435?", "\u0642\u0631\u0645\u0632 \u06CC\u0627 \u0633\u0628\u0632\u061F"],
      ["\u0421\u043A\u043E\u043B\u044C\u043A\u043E \u0441\u0442\u043E\u044F\u0442 \u0431\u0430\u043D\u0430\u043D\u044B?", "\u0645\u0648\u0632 \u0686\u0642\u062F\u0631 \u0627\u0633\u062A\u061F", "\u0414\u0435\u0432\u044F\u043D\u043E\u0441\u0442\u043E \u0440\u0443\u0431\u043B\u0435\u0439.", "\u0646\u0648\u062F \u0631\u0648\u0628\u0644."],
      ["\u0421\u043F\u0430\u0441\u0438\u0431\u043E!", "\u0645\u0645\u0646\u0648\u0646!", "\u041F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430! \u041F\u0440\u0438\u0445\u043E\u0434\u0438\u0442\u0435 \u0435\u0449\u0451.", "\u062E\u0648\u0627\u0647\u0634 \u0645\u06CC\u200C\u06A9\u0646\u0645! \u0628\u0627\u0632 \u0647\u0645 \u0628\u06CC\u0627\u06CC\u06CC\u062F."]
    ]
  ),
  dairy_cheese: dlg(
    [["\u0417\u0434\u0440\u0430\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435! \u042D\u0442\u043E \u0441\u044B\u0440 \u0438 \u043C\u043E\u043B\u043E\u043A\u043E.", "\u0633\u0644\u0627\u0645! \u0627\u06CC\u0646\u062C\u0627 \u067E\u0646\u06CC\u0631 \u0648 \u0634\u06CC\u0631 \u0627\u0633\u062A."]],
    [
      ["\u0427\u0442\u043E \u0432\u044B \u0441\u043E\u0432\u0435\u0442\u0443\u0435\u0442\u0435?", "\u0686\u0647 \u067E\u06CC\u0634\u0646\u0647\u0627\u062F \u0645\u06CC\u200C\u06A9\u0646\u06CC\u062F\u061F", "\u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u044D\u0442\u043E\u0442 \u0441\u044B\u0440.", "\u0627\u06CC\u0646 \u067E\u0646\u06CC\u0631 \u0631\u0627 \u0627\u0645\u062A\u062D\u0627\u0646 \u06A9\u0646\u06CC\u062F."],
      ["\u041C\u043D\u0435 \u043D\u0443\u0436\u043D\u043E \u043C\u043E\u043B\u043E\u043A\u043E.", "\u0634\u06CC\u0631 \u0644\u0627\u0632\u0645 \u062F\u0627\u0631\u0645.", "\u0412\u043E\u0442, \u043E\u0434\u043D\u0430 \u0431\u0443\u0442\u044B\u043B\u043A\u0430.", "\u0628\u0641\u0631\u0645\u0627\u06CC\u06CC\u062F\u060C \u06CC\u06A9 \u0628\u0637\u0631\u06CC."],
      ["\u0421\u043A\u043E\u043B\u044C\u043A\u043E \u0441\u0442\u043E\u0438\u0442 \u0441\u044B\u0440?", "\u067E\u0646\u06CC\u0631 \u0686\u0642\u062F\u0631 \u0627\u0633\u062A\u061F", "\u0414\u0432\u0435\u0441\u0442\u0438 \u0440\u0443\u0431\u043B\u0435\u0439.", "\u062F\u0648\u06CC\u0633\u062A \u0631\u0648\u0628\u0644."]
    ]
  ),
  clothing_store: dlg(
    [["\u0414\u043E\u0431\u0440\u044B\u0439 \u0434\u0435\u043D\u044C! \u0412\u0430\u043C \u043D\u0443\u0436\u043D\u0430 \u043A\u0443\u0440\u0442\u043A\u0430?", "\u0631\u0648\u0632 \u0628\u062E\u06CC\u0631! \u06A9\u0627\u067E\u0634\u0646 \u0644\u0627\u0632\u0645 \u062F\u0627\u0631\u06CC\u062F\u061F"]],
    [
      ["\u0414\u0430, \u043C\u043D\u0435 \u043D\u0443\u0436\u043D\u0430 \u043A\u0443\u0440\u0442\u043A\u0430.", "\u0628\u0644\u0647\u060C \u06A9\u0627\u067E\u0634\u0646 \u0644\u0627\u0632\u0645 \u062F\u0627\u0631\u0645.", "\u041A\u0430\u043A\u043E\u0439 \u0440\u0430\u0437\u043C\u0435\u0440?", "\u0686\u0647 \u0633\u0627\u06CC\u0632\u06CC\u061F"],
      ["\u0413\u0434\u0435 \u043F\u0440\u0438\u043C\u0435\u0440\u043E\u0447\u043D\u0430\u044F?", "\u0627\u062A\u0627\u0642 \u067E\u0631\u0648 \u06A9\u062C\u0627\u0633\u062A\u061F", "\u0422\u0430\u043C, \u043D\u0430\u043F\u0440\u0430\u0432\u043E.", "\u0622\u0646\u062C\u0627\u060C \u0633\u0645\u062A \u0631\u0627\u0633\u062A."],
      ["\u042D\u0442\u043E \u0434\u043E\u0440\u043E\u0433\u043E.", "\u0627\u06CC\u0646 \u06AF\u0631\u0627\u0646 \u0627\u0633\u062A.", "\u0415\u0441\u0442\u044C \u0441\u043A\u0438\u0434\u043A\u0430 \u0434\u0435\u0441\u044F\u0442\u044C \u043F\u0440\u043E\u0446\u0435\u043D\u0442\u043E\u0432.", "\u062F\u0647 \u062F\u0631\u0635\u062F \u062A\u062E\u0641\u06CC\u0641 \u062F\u0627\u0631\u06CC\u0645."]
    ]
  ),
  shoe_store: dlg(
    [["\u0417\u0434\u0440\u0430\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435! \u0412\u043E\u0442 \u0437\u0438\u043C\u043D\u0438\u0435 \u0431\u043E\u0442\u0438\u043D\u043A\u0438.", "\u0633\u0644\u0627\u0645! \u0627\u06CC\u0646 \u0647\u0645 \u0686\u06A9\u0645\u0647\u200C\u0647\u0627\u06CC \u0632\u0645\u0633\u062A\u0627\u0646\u06CC."]],
    [
      ["\u0423 \u0432\u0430\u0441 \u0435\u0441\u0442\u044C \u0441\u043E\u0440\u043E\u043A \u0432\u0442\u043E\u0440\u043E\u0439?", "\u0633\u0627\u06CC\u0632 \u06F4\u06F2 \u062F\u0627\u0631\u06CC\u062F\u061F", "\u0414\u0430, \u043E\u0434\u0438\u043D \u043C\u043E\u043C\u0435\u043D\u0442.", "\u0628\u0644\u0647\u060C \u06CC\u06A9 \u0644\u062D\u0638\u0647."],
      ["\u041C\u043E\u0436\u043D\u043E \u043F\u0440\u0438\u043C\u0435\u0440\u0438\u0442\u044C?", "\u0645\u06CC\u200C\u062A\u0648\u0627\u0646\u0645 \u067E\u0631\u0648 \u06A9\u0646\u0645\u061F", "\u041A\u043E\u043D\u0435\u0447\u043D\u043E, \u0441\u0430\u0434\u0438\u0442\u0435\u0441\u044C.", "\u0627\u0644\u0628\u062A\u0647\u060C \u0628\u0646\u0634\u06CC\u0646\u06CC\u062F."],
      ["\u041E\u043D\u0438 \u0442\u0451\u043F\u043B\u044B\u0435?", "\u06AF\u0631\u0645 \u0647\u0633\u062A\u0646\u062F\u061F", "\u0414\u0430, \u043E\u0447\u0435\u043D\u044C \u0442\u0451\u043F\u043B\u044B\u0435.", "\u0628\u0644\u0647\u060C \u062E\u06CC\u0644\u06CC \u06AF\u0631\u0645."]
    ]
  ),
  pharmacy: dlg(
    [["\u0417\u0434\u0440\u0430\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435! \u0427\u0442\u043E \u0443 \u0432\u0430\u0441 \u0431\u043E\u043B\u0438\u0442?", "\u0633\u0644\u0627\u0645! \u0686\u0647 \u0686\u06CC\u0632\u062A\u0627\u0646 \u062F\u0631\u062F \u0645\u06CC\u200C\u06A9\u0646\u062F\u061F"]],
    [
      ["\u0423 \u043C\u0435\u043D\u044F \u0431\u043E\u043B\u0438\u0442 \u0433\u043E\u043B\u043E\u0432\u0430.", "\u0633\u0631\u0645 \u062F\u0631\u062F \u0645\u06CC\u200C\u06A9\u0646\u062F.", "\u0412\u043E\u0442 \u0442\u0430\u0431\u043B\u0435\u0442\u043A\u0438.", "\u0627\u06CC\u0646 \u0647\u0645 \u0642\u0631\u0635."],
      ["\u041A\u0430\u043A \u043F\u0440\u0438\u043D\u0438\u043C\u0430\u0442\u044C?", "\u0686\u0637\u0648\u0631 \u0645\u0635\u0631\u0641 \u06A9\u0646\u0645\u061F", "\u0414\u0432\u0430 \u0440\u0430\u0437\u0430 \u0432 \u0434\u0435\u043D\u044C.", "\u0631\u0648\u0632\u06CC \u062F\u0648 \u0628\u0627\u0631."],
      ["\u0421\u043A\u043E\u043B\u044C\u043A\u043E \u044D\u0442\u043E \u0441\u0442\u043E\u0438\u0442?", "\u0627\u06CC\u0646 \u0686\u0642\u062F\u0631 \u0627\u0633\u062A\u061F", "\u0414\u0432\u0435\u0441\u0442\u0438 \u043F\u044F\u0442\u044C\u0434\u0435\u0441\u044F\u0442 \u0440\u0443\u0431\u043B\u0435\u0439.", "\u062F\u0648\u06CC\u0633\u062A \u0648 \u067E\u0646\u062C\u0627\u0647 \u0631\u0648\u0628\u0644."]
    ]
  ),
  cosmetics_perfume: dlg(
    [["\u0414\u043E\u0431\u0440\u043E \u043F\u043E\u0436\u0430\u043B\u043E\u0432\u0430\u0442\u044C! \u042D\u0442\u043E \u043D\u043E\u0432\u044B\u0435 \u0434\u0443\u0445\u0438.", "\u062E\u0648\u0634 \u0622\u0645\u062F\u06CC\u062F! \u0627\u06CC\u0646 \u0639\u0637\u0631 \u062C\u062F\u06CC\u062F \u0627\u0633\u062A."]],
    [
      ["\u041A\u0430\u043A\u043E\u0439 \u0437\u0430\u043F\u0430\u0445?", "\u0686\u0647 \u0628\u0648\u06CC\u06CC \u062F\u0627\u0631\u062F\u061F", "\u0426\u0432\u0435\u0442\u043E\u0447\u043D\u044B\u0439. \u041E\u0447\u0435\u043D\u044C \u043F\u0440\u0438\u044F\u0442\u043D\u044B\u0439.", "\u06AF\u0644\u200C\u062F\u0627\u0631. \u062E\u06CC\u0644\u06CC \u062F\u0644\u067E\u0630\u06CC\u0631."],
      ["\u041C\u043D\u0435 \u043D\u0443\u0436\u0435\u043D \u043A\u0440\u0435\u043C.", "\u06A9\u0631\u0645 \u0644\u0627\u0632\u0645 \u062F\u0627\u0631\u0645.", "\u0414\u043B\u044F \u0440\u0443\u043A \u0438\u043B\u0438 \u0434\u043B\u044F \u043B\u0438\u0446\u0430?", "\u0628\u0631\u0627\u06CC \u062F\u0633\u062A \u06CC\u0627 \u0635\u0648\u0631\u062A\u061F"],
      ["\u041C\u043E\u0436\u043D\u043E \u043F\u043E\u043F\u0440\u043E\u0431\u043E\u0432\u0430\u0442\u044C?", "\u0645\u06CC\u200C\u062A\u0648\u0627\u0646\u0645 \u0627\u0645\u062A\u062D\u0627\u0646 \u06A9\u0646\u0645\u061F", "\u0414\u0430, \u043F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430.", "\u0628\u0644\u0647\u060C \u0628\u0641\u0631\u0645\u0627\u06CC\u06CC\u062F."]
    ]
  ),
  electronics_store: dlg(
    [["\u0417\u0434\u0440\u0430\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435! \u0412\u0430\u043C \u043D\u0443\u0436\u0435\u043D \u043D\u043E\u0443\u0442\u0431\u0443\u043A?", "\u0633\u0644\u0627\u0645! \u0644\u067E\u200C\u062A\u0627\u067E \u0644\u0627\u0632\u0645 \u062F\u0627\u0631\u06CC\u062F\u061F"]],
    [
      ["\u0414\u0430, \u043C\u043D\u0435 \u043D\u0443\u0436\u0435\u043D \u043D\u043E\u0443\u0442\u0431\u0443\u043A.", "\u0628\u0644\u0647\u060C \u0644\u067E\u200C\u062A\u0627\u067E \u0644\u0627\u0632\u0645 \u062F\u0627\u0631\u0645.", "\u0412\u043E\u0442 \u044D\u0442\u043E\u0442 \u2014 \u043D\u043E\u0432\u044B\u0439 \u0438 \u0431\u044B\u0441\u0442\u0440\u044B\u0439.", "\u0627\u06CC\u0646 \u06CC\u06A9\u06CC \u062C\u062F\u06CC\u062F \u0648 \u0633\u0631\u06CC\u0639 \u0627\u0633\u062A."],
      ["\u0415\u0441\u0442\u044C \u0433\u0430\u0440\u0430\u043D\u0442\u0438\u044F?", "\u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u062F\u0627\u0631\u062F\u061F", "\u0414\u0430, \u043E\u0434\u0438\u043D \u0433\u043E\u0434.", "\u0628\u0644\u0647\u060C \u06CC\u06A9 \u0633\u0627\u0644."],
      ["\u0421\u043A\u043E\u043B\u044C\u043A\u043E \u043E\u043D \u0441\u0442\u043E\u0438\u0442?", "\u0642\u06CC\u0645\u062A\u0634 \u0686\u0642\u062F\u0631 \u0627\u0633\u062A\u061F", "\u041F\u044F\u0442\u044C\u0434\u0435\u0441\u044F\u0442 \u0442\u044B\u0441\u044F\u0447 \u0440\u0443\u0431\u043B\u0435\u0439.", "\u067E\u0646\u062C\u0627\u0647 \u0647\u0632\u0627\u0631 \u0631\u0648\u0628\u0644."]
    ]
  ),
  mobile_phone_store: dlg(
    [["\u0414\u043E\u0431\u0440\u044B\u0439 \u0434\u0435\u043D\u044C! \u0412\u0430\u043C \u043D\u0443\u0436\u0435\u043D \u0442\u0435\u043B\u0435\u0444\u043E\u043D?", "\u0631\u0648\u0632 \u0628\u062E\u06CC\u0631! \u06AF\u0648\u0634\u06CC \u0644\u0627\u0632\u0645 \u062F\u0627\u0631\u06CC\u062F\u061F"]],
    [
      ["\u041C\u043D\u0435 \u043D\u0443\u0436\u043D\u0430 \u0441\u0438\u043C-\u043A\u0430\u0440\u0442\u0430.", "\u0633\u06CC\u0645\u200C\u06A9\u0627\u0631\u062A \u0644\u0627\u0632\u0645 \u062F\u0627\u0631\u0645.", "\u0425\u043E\u0440\u043E\u0448\u043E. \u0412\u0430\u0448 \u043F\u0430\u0441\u043F\u043E\u0440\u0442, \u043F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430.", "\u0628\u0627\u0634\u0647. \u067E\u0627\u0633\u067E\u0648\u0631\u062A\u062A\u0627\u0646 \u0631\u0627 \u0628\u062F\u0647\u06CC\u062F."],
      ["\u041F\u043E\u043A\u0430\u0436\u0438\u0442\u0435 \u0442\u0435\u043B\u0435\u0444\u043E\u043D.", "\u06AF\u0648\u0634\u06CC \u0631\u0627 \u0646\u0634\u0627\u0646 \u062F\u0647\u06CC\u062F.", "\u0412\u043E\u0442, \u043F\u043E\u0441\u043C\u043E\u0442\u0440\u0438\u0442\u0435.", "\u0628\u0641\u0631\u0645\u0627\u06CC\u06CC\u062F\u060C \u0628\u0628\u06CC\u0646\u06CC\u062F."],
      ["\u0415\u0441\u0442\u044C \u0447\u0435\u0445\u043E\u043B?", "\u0642\u0627\u0628 \u062F\u0627\u0631\u06CC\u062F\u061F", "\u0414\u0430, \u0432\u043E\u0442 \u0447\u0435\u0445\u043B\u044B.", "\u0628\u0644\u0647\u060C \u0627\u06CC\u0646\u200C\u0647\u0627 \u0642\u0627\u0628 \u0647\u0633\u062A\u0646\u062F."]
    ]
  ),
  bookstore_stationery: dlg(
    [["\u0417\u0434\u0440\u0430\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435! \u0417\u0434\u0435\u0441\u044C \u043A\u043D\u0438\u0433\u0438 \u0438 \u0442\u0435\u0442\u0440\u0430\u0434\u0438.", "\u0633\u0644\u0627\u0645! \u0627\u06CC\u0646\u062C\u0627 \u06A9\u062A\u0627\u0628 \u0648 \u062F\u0641\u062A\u0631 \u062F\u0627\u0631\u06CC\u0645."]],
    [
      ["\u041C\u043D\u0435 \u043D\u0443\u0436\u0435\u043D \u0441\u043B\u043E\u0432\u0430\u0440\u044C.", "\u0641\u0631\u0647\u0646\u06AF \u0644\u063A\u062A \u0644\u0627\u0632\u0645 \u062F\u0627\u0631\u0645.", "\u0420\u0443\u0441\u0441\u043A\u043E-\u043F\u0435\u0440\u0441\u0438\u0434\u0441\u043A\u0438\u0439?", "\u0631\u0648\u0633\u06CC-\u0641\u0627\u0631\u0633\u06CC\u061F"],
      ["\u0414\u0430\u0439\u0442\u0435 \u0440\u0443\u0447\u043A\u0443 \u0438 \u0442\u0435\u0442\u0440\u0430\u0434\u044C.", "\u062E\u0648\u062F\u06A9\u0627\u0631 \u0648 \u062F\u0641\u062A\u0631 \u0628\u062F\u0647\u06CC\u062F.", "\u041F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430, \u0432\u043E\u0442.", "\u0628\u0641\u0631\u0645\u0627\u06CC\u06CC\u062F."],
      ["\u0427\u0442\u043E \u0432\u044B \u0447\u0438\u0442\u0430\u0435\u0442\u0435?", "\u0634\u0645\u0627 \u0686\u0647 \u0645\u06CC\u200C\u062E\u0648\u0627\u0646\u06CC\u062F\u061F", "\u042F \u043B\u044E\u0431\u043B\u044E \u0447\u0438\u0442\u0430\u0442\u044C \u0440\u043E\u043C\u0430\u043D\u044B.", "\u0645\u0646 \u062E\u0648\u0627\u0646\u062F\u0646 \u0631\u0645\u0627\u0646 \u0631\u0627 \u062F\u0648\u0633\u062A \u062F\u0627\u0631\u0645."]
    ]
  ),
  household_goods: dlg(
    [["\u0414\u043E\u0431\u0440\u044B\u0439 \u0434\u0435\u043D\u044C! \u042D\u0442\u043E \u0442\u043E\u0432\u0430\u0440\u044B \u0434\u043B\u044F \u0434\u043E\u043C\u0430.", "\u0631\u0648\u0632 \u0628\u062E\u06CC\u0631! \u0627\u06CC\u0646\u062C\u0627 \u0648\u0633\u0627\u06CC\u0644 \u062E\u0627\u0646\u0647 \u0627\u0633\u062A."]],
    [
      ["\u041C\u043D\u0435 \u043D\u0443\u0436\u043D\u0430 \u0447\u0430\u0448\u043A\u0430.", "\u0641\u0646\u062C\u0627\u0646 \u0644\u0627\u0632\u0645 \u062F\u0627\u0631\u0645.", "\u0412\u043E\u0442 \u043A\u0440\u0430\u0441\u043D\u0430\u044F \u0438 \u0441\u0438\u043D\u044F\u044F.", "\u0627\u06CC\u0646 \u0642\u0631\u0645\u0632 \u0648 \u0622\u0628\u06CC."],
      ["\u0423 \u0432\u0430\u0441 \u0435\u0441\u0442\u044C \u043B\u0430\u043C\u043F\u0430?", "\u0686\u0631\u0627\u063A \u062F\u0627\u0631\u06CC\u062F\u061F", "\u0414\u0430, \u043E\u043D\u0430 \u0442\u0430\u043C.", "\u0628\u0644\u0647\u060C \u0622\u0646\u062C\u0627\u0633\u062A."],
      ["\u0421\u043A\u043E\u043B\u044C\u043A\u043E \u0441\u0442\u043E\u0438\u0442?", "\u0686\u0642\u062F\u0631 \u0627\u0633\u062A\u061F", "\u0422\u0440\u0438\u0441\u0442\u0430 \u0440\u0443\u0431\u043B\u0435\u0439.", "\u0633\u06CC\u0635\u062F \u0631\u0648\u0628\u0644."]
    ]
  ),
  furniture_store: dlg(
    [["\u0417\u0434\u0440\u0430\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435! \u041F\u043E\u0441\u043C\u043E\u0442\u0440\u0438\u0442\u0435 \u043D\u0430 \u044D\u0442\u043E\u0442 \u0434\u0438\u0432\u0430\u043D.", "\u0633\u0644\u0627\u0645! \u0628\u0647 \u0627\u06CC\u0646 \u0645\u0628\u0644 \u0646\u06AF\u0627\u0647 \u06A9\u0646\u06CC\u062F."]],
    [
      ["\u041E\u043D \u0443\u0434\u043E\u0431\u043D\u044B\u0439?", "\u0631\u0627\u062D\u062A \u0627\u0633\u062A\u061F", "\u0414\u0430, \u043E\u0447\u0435\u043D\u044C \u043C\u044F\u0433\u043A\u0438\u0439.", "\u0628\u0644\u0647\u060C \u062E\u06CC\u0644\u06CC \u0646\u0631\u0645 \u0627\u0633\u062A."],
      ["\u041C\u043D\u0435 \u043D\u0443\u0436\u0435\u043D \u0441\u0442\u043E\u043B.", "\u0645\u06CC\u0632 \u0644\u0627\u0632\u0645 \u062F\u0627\u0631\u0645.", "\u0412\u043E\u0442 \u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u0441\u0442\u043E\u043B.", "\u0627\u06CC\u0646 \u0645\u06CC\u0632 \u0628\u0632\u0631\u06AF \u0627\u0633\u062A."],
      ["\u0415\u0441\u0442\u044C \u0434\u043E\u0441\u0442\u0430\u0432\u043A\u0430?", "\u062A\u062D\u0648\u06CC\u0644 \u062F\u0631 \u0645\u062D\u0644 \u062F\u0627\u0631\u06CC\u062F\u061F", "\u0414\u0430, \u0437\u0430\u0432\u0442\u0440\u0430.", "\u0628\u0644\u0647\u060C \u0641\u0631\u062F\u0627."]
    ]
  ),
  sports_equipment: dlg(
    [["\u041F\u0440\u0438\u0432\u0435\u0442! \u0412\u044B \u043B\u044E\u0431\u0438\u0442\u0435 \u0441\u043F\u043E\u0440\u0442?", "\u0633\u0644\u0627\u0645! \u0648\u0631\u0632\u0634 \u062F\u0648\u0633\u062A \u062F\u0627\u0631\u06CC\u062F\u061F"]],
    [
      ["\u0414\u0430, \u044F \u043B\u044E\u0431\u043B\u044E \u0444\u0443\u0442\u0431\u043E\u043B.", "\u0628\u0644\u0647\u060C \u0641\u0648\u062A\u0628\u0627\u0644 \u062F\u0648\u0633\u062A \u062F\u0627\u0631\u0645.", "\u0412\u043E\u0442 \u0445\u043E\u0440\u043E\u0448\u0438\u0439 \u043C\u044F\u0447.", "\u0627\u06CC\u0646 \u062A\u0648\u067E \u062E\u0648\u0628\u06CC \u0627\u0633\u062A."],
      ["\u041C\u043D\u0435 \u043D\u0443\u0436\u043D\u044B \u043A\u0440\u043E\u0441\u0441\u043E\u0432\u043A\u0438.", "\u06A9\u0641\u0634 \u0648\u0631\u0632\u0634\u06CC \u0644\u0627\u0632\u0645 \u062F\u0627\u0631\u0645.", "\u041A\u0430\u043A\u043E\u0439 \u0440\u0430\u0437\u043C\u0435\u0440?", "\u0686\u0647 \u0633\u0627\u06CC\u0632\u06CC\u061F"],
      ["\u0421\u043A\u043E\u043B\u044C\u043A\u043E \u0441\u0442\u043E\u0438\u0442 \u0432\u0435\u043B\u043E\u0441\u0438\u043F\u0435\u0434?", "\u062F\u0648\u0686\u0631\u062E\u0647 \u0686\u0642\u062F\u0631 \u0627\u0633\u062A\u061F", "\u0414\u0432\u0430\u0434\u0446\u0430\u0442\u044C \u0442\u044B\u0441\u044F\u0447 \u0440\u0443\u0431\u043B\u0435\u0439.", "\u0628\u06CC\u0633\u062A \u0647\u0632\u0627\u0631 \u0631\u0648\u0628\u0644."]
    ]
  ),
  toy_store: dlg(
    [["\u041F\u0440\u0438\u0432\u0435\u0442! \u0414\u043E\u0431\u0440\u043E \u043F\u043E\u0436\u0430\u043B\u043E\u0432\u0430\u0442\u044C \u0432 \u043C\u0438\u0440 \u0438\u0433\u0440\u0443\u0448\u0435\u043A!", "\u0633\u0644\u0627\u0645! \u0628\u0647 \u062F\u0646\u06CC\u0627\u06CC \u0627\u0633\u0628\u0627\u0628\u200C\u0628\u0627\u0632\u06CC \u062E\u0648\u0634 \u0622\u0645\u062F\u06CC\u062F!"]],
    [
      ["\u042D\u0442\u043E \u043F\u043E\u0434\u0430\u0440\u043E\u043A \u0434\u043B\u044F \u0440\u0435\u0431\u0451\u043D\u043A\u0430.", "\u0627\u06CC\u0646 \u0647\u062F\u06CC\u0647 \u0628\u0631\u0627\u06CC \u0628\u0686\u0647 \u0627\u0633\u062A.", "\u0421\u043A\u043E\u043B\u044C\u043A\u043E \u043B\u0435\u0442 \u0440\u0435\u0431\u0451\u043D\u043A\u0443?", "\u0628\u0686\u0647 \u0686\u0646\u062F \u0633\u0627\u0644\u0647 \u0627\u0633\u062A\u061F"],
      ["\u0427\u0442\u043E \u044D\u0442\u043E?", "\u0627\u06CC\u0646 \u0686\u06CC\u0633\u062A\u061F", "\u042D\u0442\u043E \u043C\u0435\u0434\u0432\u0435\u0434\u044C. \u041E\u043D \u043C\u044F\u0433\u043A\u0438\u0439.", "\u0627\u06CC\u0646 \u062E\u0631\u0633 \u0627\u0633\u062A. \u0646\u0631\u0645 \u0627\u0633\u062A."],
      ["\u0421\u043A\u043E\u043B\u044C\u043A\u043E \u0441\u0442\u043E\u0438\u0442 \u043A\u0443\u043A\u043B\u0430?", "\u0639\u0631\u0648\u0633\u06A9 \u0686\u0642\u062F\u0631 \u0627\u0633\u062A\u061F", "\u0427\u0435\u0442\u044B\u0440\u0435\u0441\u0442\u0430 \u0440\u0443\u0431\u043B\u0435\u0439.", "\u0686\u0647\u0627\u0631\u0635\u062F \u0631\u0648\u0628\u0644."]
    ]
  ),
  pet_shop: dlg(
    [["\u0417\u0434\u0440\u0430\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435! \u0423 \u0432\u0430\u0441 \u0435\u0441\u0442\u044C \u0441\u043E\u0431\u0430\u043A\u0430?", "\u0633\u0644\u0627\u0645! \u0633\u06AF \u062F\u0627\u0631\u06CC\u062F\u061F"]],
    [
      ["\u0423 \u043C\u0435\u043D\u044F \u0435\u0441\u0442\u044C \u043A\u043E\u0448\u043A\u0430.", "\u0645\u0646 \u06AF\u0631\u0628\u0647 \u062F\u0627\u0631\u0645.", "\u0412\u043E\u0442 \u043A\u043E\u0440\u043C \u0434\u043B\u044F \u043A\u043E\u0448\u0435\u043A.", "\u0627\u06CC\u0646 \u063A\u0630\u0627\u06CC \u06AF\u0631\u0628\u0647 \u0627\u0633\u062A."],
      ["\u0427\u0442\u043E \u0435\u0441\u0442 \u043F\u043E\u043F\u0443\u0433\u0430\u0439?", "\u0637\u0648\u0637\u06CC \u0686\u0647 \u0645\u06CC\u200C\u062E\u0648\u0631\u062F\u061F", "\u0417\u0451\u0440\u043D\u0430 \u0438 \u0444\u0440\u0443\u043A\u0442\u044B.", "\u062F\u0627\u0646\u0647 \u0648 \u0645\u06CC\u0648\u0647."],
      ["\u041A\u0430\u043A\u043E\u0439 \u043C\u0438\u043B\u044B\u0439!", "\u0686\u0647 \u0646\u0627\u0632 \u0627\u0633\u062A!", "\u0421\u043F\u0430\u0441\u0438\u0431\u043E! \u0415\u0433\u043E \u0437\u043E\u0432\u0443\u0442 \u041A\u0435\u0448\u0430.", "\u0645\u0645\u0646\u0648\u0646! \u0627\u0633\u0645\u0634 \u06A9\u0634\u0627 \u0627\u0633\u062A."]
    ]
  ),
  flower_shop: dlg(
    [["\u0414\u043E\u0431\u0440\u044B\u0439 \u0434\u0435\u043D\u044C! \u041A\u0430\u043A\u0438\u0435 \u043A\u0440\u0430\u0441\u0438\u0432\u044B\u0435 \u0446\u0432\u0435\u0442\u044B!", "\u0631\u0648\u0632 \u0628\u062E\u06CC\u0631! \u0686\u0647 \u06AF\u0644\u200C\u0647\u0627\u06CC \u0632\u06CC\u0628\u0627\u06CC\u06CC!"]],
    [
      ["\u0414\u0430\u0439\u0442\u0435 \u0440\u043E\u0437\u044B, \u043F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430.", "\u0644\u0637\u0641\u0627\u064B \u0631\u0632 \u0628\u062F\u0647\u06CC\u062F.", "\u0421\u043A\u043E\u043B\u044C\u043A\u043E \u0448\u0442\u0443\u043A?", "\u0686\u0646\u062F \u0639\u062F\u062F\u061F"],
      ["\u042D\u0442\u043E \u043F\u043E\u0434\u0430\u0440\u043E\u043A \u0434\u043B\u044F \u043C\u0430\u043C\u044B.", "\u0627\u06CC\u0646 \u0647\u062F\u06CC\u0647 \u0628\u0631\u0627\u06CC \u0645\u0627\u062F\u0631 \u0627\u0633\u062A.", "\u0422\u043E\u0433\u0434\u0430 \u0432\u043E\u0437\u044C\u043C\u0438\u0442\u0435 \u0442\u044E\u043B\u044C\u043F\u0430\u043D\u044B.", "\u067E\u0633 \u0644\u0627\u0644\u0647 \u0628\u06AF\u06CC\u0631\u06CC\u062F."],
      ["\u0421\u043A\u043E\u043B\u044C\u043A\u043E \u0441\u0442\u043E\u0438\u0442 \u0431\u0443\u043A\u0435\u0442?", "\u062F\u0633\u062A\u0647 \u06AF\u0644 \u0686\u0642\u062F\u0631 \u0627\u0633\u062A\u061F", "\u041F\u044F\u0442\u044C\u0441\u043E\u0442 \u0440\u0443\u0431\u043B\u0435\u0439.", "\u067E\u0627\u0646\u0635\u062F \u0631\u0648\u0628\u0644."]
    ]
  ),
  cafe_restaurant: dlg(
    [["\u0414\u043E\u0431\u0440\u043E \u043F\u043E\u0436\u0430\u043B\u043E\u0432\u0430\u0442\u044C! \u0421\u0430\u0434\u0438\u0442\u0435\u0441\u044C, \u043F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430.", "\u062E\u0648\u0634 \u0622\u0645\u062F\u06CC\u062F! \u0644\u0637\u0641\u0627\u064B \u0628\u0646\u0634\u06CC\u0646\u06CC\u062F."]],
    [
      ["\u041C\u0435\u043D\u044E, \u043F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430.", "\u0645\u0646\u0648\u060C \u0644\u0637\u0641\u0627\u064B.", "\u0412\u043E\u0442 \u043C\u0435\u043D\u044E. \u0427\u0442\u043E \u0432\u044B \u0431\u0443\u0434\u0435\u0442\u0435 \u043F\u0438\u0442\u044C?", "\u0628\u0641\u0631\u0645\u0627\u06CC\u06CC\u062F \u0645\u0646\u0648. \u0686\u0647 \u0645\u06CC\u200C\u0646\u0648\u0634\u06CC\u062F\u061F"],
      ["\u042F \u0445\u043E\u0447\u0443 \u0447\u0430\u0439.", "\u0686\u0627\u06CC \u0645\u06CC\u200C\u062E\u0648\u0627\u0647\u0645.", "\u0421 \u0441\u0430\u0445\u0430\u0440\u043E\u043C \u0438\u043B\u0438 \u0431\u0435\u0437?", "\u0628\u0627 \u0634\u06A9\u0631 \u06CC\u0627 \u0628\u062F\u0648\u0646 \u0634\u06A9\u0631\u061F"],
      ["\u0421\u0447\u0451\u0442, \u043F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430.", "\u0644\u0637\u0641\u0627\u064B \u0635\u0648\u0631\u062A\u062D\u0633\u0627\u0628.", "\u0422\u0440\u0438\u0441\u0442\u0430 \u043F\u044F\u0442\u044C\u0434\u0435\u0441\u044F\u0442 \u0440\u0443\u0431\u043B\u0435\u0439.", "\u0633\u06CC\u0635\u062F \u0648 \u067E\u0646\u062C\u0627\u0647 \u0631\u0648\u0628\u0644."]
    ]
  ),
  auto_showroom: dlg(
    [["\u0417\u0434\u0440\u0430\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435! \u042D\u0442\u043E \u043D\u0430\u0448 \u0430\u0432\u0442\u043E\u0441\u0430\u043B\u043E\u043D.", "\u0633\u0644\u0627\u0645! \u0627\u06CC\u0646 \u0646\u0645\u0627\u06CC\u0634\u06AF\u0627\u0647 \u0645\u0627\u0634\u06CC\u0646 \u0645\u0627\u0633\u062A."]],
    [
      ["\u041A\u0430\u043A\u0430\u044F \u044D\u0442\u043E \u043C\u0430\u0448\u0438\u043D\u0430?", "\u0627\u06CC\u0646 \u0686\u0647 \u0645\u0627\u0634\u06CC\u0646\u06CC \u0627\u0633\u062A\u061F", "\u042D\u0442\u043E \u043D\u043E\u0432\u044B\u0439 \u0441\u0435\u0434\u0430\u043D.", "\u0627\u06CC\u0646 \u0633\u062F\u0627\u0646 \u062C\u062F\u06CC\u062F \u0627\u0633\u062A."],
      ["\u0421\u043A\u043E\u043B\u044C\u043A\u043E \u043E\u043D\u0430 \u0441\u0442\u043E\u0438\u0442?", "\u0642\u06CC\u0645\u062A\u0634 \u0686\u0642\u062F\u0631 \u0627\u0633\u062A\u061F", "\u0414\u0432\u0430 \u043C\u0438\u043B\u043B\u0438\u043E\u043D\u0430 \u0440\u0443\u0431\u043B\u0435\u0439.", "\u062F\u0648 \u0645\u06CC\u0644\u06CC\u0648\u0646 \u0631\u0648\u0628\u0644."],
      ["\u041C\u043E\u0436\u043D\u043E \u0441\u0435\u0441\u0442\u044C?", "\u0645\u06CC\u200C\u062A\u0648\u0627\u0646\u0645 \u0628\u0646\u0634\u06CC\u0646\u0645\u061F", "\u041A\u043E\u043D\u0435\u0447\u043D\u043E, \u0441\u0430\u0434\u0438\u0442\u0435\u0441\u044C.", "\u0627\u0644\u0628\u062A\u0647\u060C \u0628\u0646\u0634\u06CC\u0646\u06CC\u062F."]
    ]
  ),
  hardware_store: dlg(
    [["\u0414\u043E\u0431\u0440\u044B\u0439 \u0434\u0435\u043D\u044C! \u0417\u0434\u0435\u0441\u044C \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u044B.", "\u0631\u0648\u0632 \u0628\u062E\u06CC\u0631! \u0627\u06CC\u0646\u062C\u0627 \u0627\u0628\u0632\u0627\u0631 \u062F\u0627\u0631\u06CC\u0645."]],
    [
      ["\u041C\u043D\u0435 \u043D\u0443\u0436\u0435\u043D \u043C\u043E\u043B\u043E\u0442\u043E\u043A.", "\u0686\u06A9\u0634 \u0644\u0627\u0632\u0645 \u062F\u0627\u0631\u0645.", "\u0412\u043E\u0442, \u043F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430.", "\u0628\u0641\u0631\u0645\u0627\u06CC\u06CC\u062F."],
      ["\u0413\u0434\u0435 \u043A\u0440\u0430\u0441\u043A\u0430?", "\u0631\u0646\u06AF \u06A9\u062C\u0627\u0633\u062A\u061F", "\u0422\u0430\u043C, \u0441\u043F\u0440\u0430\u0432\u0430.", "\u0622\u0646\u062C\u0627\u060C \u0633\u0645\u062A \u0631\u0627\u0633\u062A."],
      ["\u0423 \u0432\u0430\u0441 \u0435\u0441\u0442\u044C \u043B\u0430\u043C\u043F\u043E\u0447\u043A\u0438?", "\u0644\u0627\u0645\u067E \u062F\u0627\u0631\u06CC\u062F\u061F", "\u0414\u0430. \u041A\u0430\u043A\u0438\u0435 \u043D\u0443\u0436\u043D\u044B?", "\u0628\u0644\u0647. \u0686\u0647 \u0646\u0648\u0639\u06CC \u0644\u0627\u0632\u0645 \u062F\u0627\u0631\u06CC\u062F\u061F"]
    ]
  ),
  info_desk: dlg(
    [["\u0417\u0434\u0440\u0430\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435! \u042D\u0442\u043E \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F.", "\u0633\u0644\u0627\u0645! \u0627\u06CC\u0646\u062C\u0627 \u0627\u0637\u0644\u0627\u0639\u0627\u062A \u0627\u0633\u062A."]],
    [
      ["\u0413\u0434\u0435 \u0442\u0443\u0430\u043B\u0435\u0442?", "\u062F\u0633\u062A\u0634\u0648\u06CC\u06CC \u06A9\u062C\u0627\u0633\u062A\u061F", "\u0418\u0434\u0438\u0442\u0435 \u043D\u0430\u043F\u0440\u0430\u0432\u043E, \u0432 \u043A\u043E\u043D\u0435\u0446.", "\u0633\u0645\u062A \u0631\u0627\u0633\u062A \u0628\u0631\u0648\u06CC\u062F\u060C \u062A\u0627 \u0627\u0646\u062A\u0647\u0627."],
      ["\u0413\u0434\u0435 \u043A\u0430\u0444\u0435?", "\u06A9\u0627\u0641\u0647 \u06A9\u062C\u0627\u0633\u062A\u061F", "\u041A\u0430\u0444\u0435 \u0432 \u0442\u043E\u0440\u0433\u043E\u0432\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0435.", "\u06A9\u0627\u0641\u0647 \u062F\u0631 \u06AF\u0630\u0631\u06AF\u0627\u0647 \u062E\u0631\u06CC\u062F \u0627\u0633\u062A."],
      ["\u0421\u043F\u0430\u0441\u0438\u0431\u043E \u0437\u0430 \u043F\u043E\u043C\u043E\u0449\u044C!", "\u0645\u0645\u0646\u0648\u0646 \u0627\u0632 \u06A9\u0645\u06A9\u062A\u0627\u0646!", "\u041F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430!", "\u062E\u0648\u0627\u0647\u0634 \u0645\u06CC\u200C\u06A9\u0646\u0645!"]
    ]
  ),
  // ===================== БОЛЬНИЦА =====================
  hosp_rec_1: dlg(
    [["\u0417\u0434\u0440\u0430\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435! \u042D\u0442\u043E \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0442\u0443\u0440\u0430.", "\u0633\u0644\u0627\u0645! \u0627\u06CC\u0646\u062C\u0627 \u067E\u0630\u06CC\u0631\u0634 \u0627\u0633\u062A."]],
    [
      ["\u041C\u043D\u0435 \u043D\u0443\u0436\u0435\u043D \u0432\u0440\u0430\u0447.", "\u062F\u06A9\u062A\u0631 \u0644\u0627\u0632\u0645 \u062F\u0627\u0631\u0645.", "\u041A\u0430\u043A\u043E\u0439 \u0432\u0440\u0430\u0447?", "\u0686\u0647 \u062F\u06A9\u062A\u0631\u06CC\u061F"],
      ["\u0413\u0434\u0435 \u0441\u0442\u043E\u043C\u0430\u0442\u043E\u043B\u043E\u0433?", "\u062F\u0646\u062F\u0627\u0646\u067E\u0632\u0634\u06A9 \u06A9\u062C\u0627\u0633\u062A\u061F", "\u0421\u0442\u043E\u043C\u0430\u0442\u043E\u043B\u043E\u0433\u0438\u044F \u043D\u0435\u0434\u0430\u043B\u0435\u043A\u043E.", "\u062F\u0646\u062F\u0627\u0646\u067E\u0632\u0634\u06A9\u06CC \u0646\u0632\u062F\u06CC\u06A9 \u0627\u0633\u062A."],
      ["\u041C\u043D\u0435 \u043F\u043B\u043E\u0445\u043E.", "\u062D\u0627\u0644\u0645 \u0628\u062F \u0627\u0633\u062A.", "\u0421\u0430\u0434\u0438\u0442\u0435\u0441\u044C, \u043F\u043E\u0434\u043E\u0436\u0434\u0438\u0442\u0435 \u0432\u0440\u0430\u0447\u0430.", "\u0628\u0646\u0634\u06CC\u0646\u06CC\u062F\u060C \u0645\u0646\u062A\u0638\u0631 \u062F\u06A9\u062A\u0631 \u0628\u0627\u0634\u06CC\u062F."]
    ]
  ),
  hosp_hall_nurse_1: dlg(
    [["\u0414\u043E\u0431\u0440\u044B\u0439 \u0434\u0435\u043D\u044C! \u0412\u0430\u043C \u043D\u0443\u0436\u043D\u0430 \u043F\u043E\u043C\u043E\u0449\u044C?", "\u0631\u0648\u0632 \u0628\u062E\u06CC\u0631! \u06A9\u0645\u06A9 \u0644\u0627\u0632\u0645 \u062F\u0627\u0631\u06CC\u062F\u061F"]],
    [
      ["\u0414\u0430, \u043C\u043D\u0435 \u043D\u0443\u0436\u043D\u0430 \u043F\u043E\u043C\u043E\u0449\u044C.", "\u0628\u0644\u0647\u060C \u06A9\u0645\u06A9 \u0644\u0627\u0632\u0645 \u062F\u0627\u0631\u0645.", "\u042F \u0432\u0430\u0441 \u0441\u043B\u0443\u0448\u0430\u044E.", "\u06AF\u0648\u0634 \u0645\u06CC\u200C\u062F\u0647\u0645."],
      ["\u0423 \u043C\u0435\u043D\u044F \u0431\u043E\u043B\u0438\u0442 \u0440\u0443\u043A\u0430.", "\u062F\u0633\u062A\u0645 \u062F\u0631\u062F \u0645\u06CC\u200C\u06A9\u0646\u062F.", "\u0418\u0434\u0438\u0442\u0435 \u043A \u0442\u0435\u0440\u0430\u043F\u0435\u0432\u0442\u0443.", "\u067E\u06CC\u0634 \u067E\u0632\u0634\u06A9 \u0639\u0645\u0648\u0645\u06CC \u0628\u0631\u0648\u06CC\u062F."],
      ["\u0421\u043F\u0430\u0441\u0438\u0431\u043E.", "\u0645\u0645\u0646\u0648\u0646.", "\u041F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430. \u0411\u0443\u0434\u044C\u0442\u0435 \u0437\u0434\u043E\u0440\u043E\u0432\u044B!", "\u062E\u0648\u0627\u0647\u0634 \u0645\u06CC\u200C\u06A9\u0646\u0645. \u0633\u0627\u0644\u0645 \u0628\u0627\u0634\u06CC\u062F!"]
    ]
  ),
  dentist_1: dlg(
    [["\u0417\u0434\u0440\u0430\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435! \u041E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u0440\u043E\u0442, \u043F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430.", "\u0633\u0644\u0627\u0645! \u0644\u0637\u0641\u0627\u064B \u062F\u0647\u0627\u0646\u062A\u0627\u0646 \u0631\u0627 \u0628\u0627\u0632 \u06A9\u0646\u06CC\u062F."]],
    [
      ["\u0423 \u043C\u0435\u043D\u044F \u0431\u043E\u043B\u0438\u0442 \u0437\u0443\u0431.", "\u062F\u0646\u062F\u0627\u0646\u0645 \u062F\u0631\u062F \u0645\u06CC\u200C\u06A9\u0646\u062F.", "\u041A\u0430\u043A\u043E\u0439 \u0437\u0443\u0431? \u041F\u043E\u043A\u0430\u0436\u0438\u0442\u0435.", "\u06A9\u062F\u0627\u0645 \u062F\u0646\u062F\u0627\u0646\u061F \u0646\u0634\u0627\u0646 \u062F\u0647\u06CC\u062F."],
      ["\u042D\u0442\u043E \u0431\u043E\u043B\u044C\u043D\u043E?", "\u062F\u0631\u062F \u062F\u0627\u0631\u062F\u061F", "\u041D\u0435\u0442, \u044D\u0442\u043E \u043D\u0435 \u0431\u043E\u043B\u044C\u043D\u043E.", "\u0646\u0647\u060C \u062F\u0631\u062F \u0646\u062F\u0627\u0631\u062F."],
      ["\u0421\u043F\u0430\u0441\u0438\u0431\u043E, \u0434\u043E\u043A\u0442\u043E\u0440.", "\u0645\u0645\u0646\u0648\u0646\u060C \u062F\u06A9\u062A\u0631.", "\u0427\u0438\u0441\u0442\u0438\u0442\u0435 \u0437\u0443\u0431\u044B \u0434\u0432\u0430 \u0440\u0430\u0437\u0430 \u0432 \u0434\u0435\u043D\u044C.", "\u0631\u0648\u0632\u06CC \u062F\u0648 \u0628\u0627\u0631 \u0645\u0633\u0648\u0627\u06A9 \u0628\u0632\u0646\u06CC\u062F."]
    ]
  ),
  ophth_doc_1: dlg(
    [["\u0414\u043E\u0431\u0440\u044B\u0439 \u0434\u0435\u043D\u044C! \u0427\u0438\u0442\u0430\u0439\u0442\u0435 \u0431\u0443\u043A\u0432\u044B, \u043F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430.", "\u0631\u0648\u0632 \u0628\u062E\u06CC\u0631! \u0644\u0637\u0641\u0627\u064B \u062D\u0631\u0648\u0641 \u0631\u0627 \u0628\u062E\u0648\u0627\u0646\u06CC\u062F."]],
    [
      ["\u042F \u043F\u043B\u043E\u0445\u043E \u0432\u0438\u0436\u0443.", "\u0645\u0646 \u062E\u0648\u0628 \u0646\u0645\u06CC\u200C\u0628\u06CC\u0646\u0645.", "\u0414\u0430\u0432\u0430\u0439\u0442\u0435 \u043F\u0440\u043E\u0432\u0435\u0440\u0438\u043C \u0433\u043B\u0430\u0437\u0430.", "\u0628\u06CC\u0627\u06CC\u06CC\u062F \u0686\u0634\u0645\u200C\u0647\u0627 \u0631\u0627 \u0628\u0631\u0631\u0633\u06CC \u06A9\u0646\u06CC\u0645."],
      ["\u041C\u043D\u0435 \u043D\u0443\u0436\u043D\u044B \u043E\u0447\u043A\u0438?", "\u0639\u06CC\u0646\u06A9 \u0644\u0627\u0632\u0645 \u062F\u0627\u0631\u0645\u061F", "\u0414\u0430, \u0432\u0430\u043C \u043D\u0443\u0436\u043D\u044B \u043E\u0447\u043A\u0438.", "\u0628\u0644\u0647\u060C \u0639\u06CC\u0646\u06A9 \u0644\u0627\u0632\u0645 \u062F\u0627\u0631\u06CC\u062F."],
      ["\u0421\u043F\u0430\u0441\u0438\u0431\u043E, \u0434\u043E\u043A\u0442\u043E\u0440.", "\u0645\u0645\u0646\u0648\u0646\u060C \u062F\u06A9\u062A\u0631.", "\u0411\u0435\u0440\u0435\u0433\u0438\u0442\u0435 \u0433\u043B\u0430\u0437\u0430.", "\u0627\u0632 \u0686\u0634\u0645\u200C\u0647\u0627\u06CC\u062A\u0627\u0646 \u0645\u0631\u0627\u0642\u0628\u062A \u06A9\u0646\u06CC\u062F."]
    ]
  ),
  lab_tech_1: dlg(
    [["\u0417\u0434\u0440\u0430\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435! \u042D\u0442\u043E \u043B\u0430\u0431\u043E\u0440\u0430\u0442\u043E\u0440\u0438\u044F.", "\u0633\u0644\u0627\u0645! \u0627\u06CC\u0646\u062C\u0627 \u0622\u0632\u0645\u0627\u06CC\u0634\u06AF\u0627\u0647 \u0627\u0633\u062A."]],
    [
      ["\u041C\u043D\u0435 \u043D\u0443\u0436\u0435\u043D \u0430\u043D\u0430\u043B\u0438\u0437 \u043A\u0440\u043E\u0432\u0438.", "\u0622\u0632\u0645\u0627\u06CC\u0634 \u062E\u0648\u0646 \u0644\u0627\u0632\u0645 \u062F\u0627\u0631\u0645.", "\u0414\u0430\u0439\u0442\u0435 \u0440\u0443\u043A\u0443, \u043F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430.", "\u0644\u0637\u0641\u0627\u064B \u062F\u0633\u062A\u062A\u0627\u0646 \u0631\u0627 \u0628\u062F\u0647\u06CC\u062F."],
      ["\u041A\u043E\u0433\u0434\u0430 \u0431\u0443\u0434\u0435\u0442 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442?", "\u0646\u062A\u06CC\u062C\u0647 \u06A9\u06CC \u0645\u06CC\u200C\u0634\u0648\u062F\u061F", "\u0417\u0430\u0432\u0442\u0440\u0430 \u0443\u0442\u0440\u043E\u043C.", "\u0641\u0631\u062F\u0627 \u0635\u0628\u062D."],
      ["\u042D\u0442\u043E \u0431\u043E\u043B\u044C\u043D\u043E?", "\u062F\u0631\u062F \u062F\u0627\u0631\u062F\u061F", "\u041D\u0435\u043C\u043D\u043E\u0433\u043E. \u042D\u0442\u043E \u0431\u044B\u0441\u0442\u0440\u043E.", "\u06A9\u0645\u06CC. \u0632\u0648\u062F \u062A\u0645\u0627\u0645 \u0645\u06CC\u200C\u0634\u0648\u062F."]
    ]
  ),
  hosp_pharm_1: dlg(
    [["\u0414\u043E\u0431\u0440\u044B\u0439 \u0434\u0435\u043D\u044C! \u0412\u0430\u043C \u043D\u0443\u0436\u043D\u043E \u043B\u0435\u043A\u0430\u0440\u0441\u0442\u0432\u043E?", "\u0631\u0648\u0632 \u0628\u062E\u06CC\u0631! \u062F\u0627\u0631\u0648 \u0644\u0627\u0632\u0645 \u062F\u0627\u0631\u06CC\u062F\u061F"]],
    [
      ["\u0423 \u043C\u0435\u043D\u044F \u0435\u0441\u0442\u044C \u0440\u0435\u0446\u0435\u043F\u0442.", "\u0646\u0633\u062E\u0647 \u062F\u0627\u0631\u0645.", "\u0414\u0430\u0439\u0442\u0435, \u043F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430.", "\u0644\u0637\u0641\u0627\u064B \u0628\u062F\u0647\u06CC\u062F."],
      ["\u041A\u0430\u043A \u043F\u0440\u0438\u043D\u0438\u043C\u0430\u0442\u044C?", "\u0686\u0637\u0648\u0631 \u0645\u0635\u0631\u0641 \u06A9\u0646\u0645\u061F", "\u0422\u0440\u0438 \u0440\u0430\u0437\u0430 \u0432 \u0434\u0435\u043D\u044C \u043F\u043E\u0441\u043B\u0435 \u0435\u0434\u044B.", "\u0633\u0647 \u0628\u0627\u0631 \u062F\u0631 \u0631\u0648\u0632 \u0628\u0639\u062F \u0627\u0632 \u063A\u0630\u0627."],
      ["\u0421\u043A\u043E\u043B\u044C\u043A\u043E \u0441\u0442\u043E\u0438\u0442?", "\u0686\u0642\u062F\u0631 \u0627\u0633\u062A\u061F", "\u0421\u0442\u043E \u043F\u044F\u0442\u044C\u0434\u0435\u0441\u044F\u0442 \u0440\u0443\u0431\u043B\u0435\u0439.", "\u0635\u062F \u0648 \u067E\u0646\u062C\u0627\u0647 \u0631\u0648\u0628\u0644."]
    ]
  ),
  ent_doc_1: dlg(
    [["\u0417\u0434\u0440\u0430\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435! \u0427\u0442\u043E \u0432\u0430\u0441 \u0431\u0435\u0441\u043F\u043E\u043A\u043E\u0438\u0442?", "\u0633\u0644\u0627\u0645! \u0686\u0647 \u0686\u06CC\u0632\u06CC \u0634\u0645\u0627 \u0631\u0627 \u0646\u0627\u0631\u0627\u062D\u062A \u0645\u06CC\u200C\u06A9\u0646\u062F\u061F"]],
    [
      ["\u0423 \u043C\u0435\u043D\u044F \u0431\u043E\u043B\u0438\u0442 \u0433\u043E\u0440\u043B\u043E.", "\u06AF\u0644\u0648\u06CC\u0645 \u062F\u0631\u062F \u0645\u06CC\u200C\u06A9\u0646\u062F.", "\u041E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u0440\u043E\u0442, \u043F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430.", "\u0644\u0637\u0641\u0627\u064B \u062F\u0647\u0627\u0646\u062A\u0627\u0646 \u0631\u0627 \u0628\u0627\u0632 \u06A9\u0646\u06CC\u062F."],
      ["\u0423 \u043C\u0435\u043D\u044F \u0431\u043E\u043B\u0438\u0442 \u0443\u0445\u043E.", "\u06AF\u0648\u0634\u0645 \u062F\u0631\u062F \u0645\u06CC\u200C\u06A9\u0646\u062F.", "\u0414\u0430\u0432\u043D\u043E \u0431\u043E\u043B\u0438\u0442?", "\u0627\u0632 \u06A9\u06CC \u062F\u0631\u062F \u0645\u06CC\u200C\u06A9\u0646\u062F\u061F"],
      ["\u041C\u043D\u0435 \u043D\u0443\u0436\u043D\u043E \u043B\u0435\u043A\u0430\u0440\u0441\u0442\u0432\u043E?", "\u062F\u0627\u0631\u0648 \u0644\u0627\u0632\u0645 \u062F\u0627\u0631\u0645\u061F", "\u0414\u0430, \u044F \u0434\u0430\u043C \u0440\u0435\u0446\u0435\u043F\u0442.", "\u0628\u0644\u0647\u060C \u0646\u0633\u062E\u0647 \u0645\u06CC\u200C\u062F\u0647\u0645."]
    ]
  ),
  physio_doc_1: dlg(
    [["\u0414\u043E\u0431\u0440\u044B\u0439 \u0434\u0435\u043D\u044C! \u041D\u0430\u0447\u0438\u043D\u0430\u0435\u043C \u0443\u043F\u0440\u0430\u0436\u043D\u0435\u043D\u0438\u044F.", "\u0631\u0648\u0632 \u0628\u062E\u06CC\u0631! \u062A\u0645\u0631\u06CC\u0646\u200C\u0647\u0627 \u0631\u0627 \u0634\u0631\u0648\u0639 \u0645\u06CC\u200C\u06A9\u0646\u06CC\u0645."]],
    [
      ["\u0423 \u043C\u0435\u043D\u044F \u0431\u043E\u043B\u0438\u0442 \u0441\u043F\u0438\u043D\u0430.", "\u06A9\u0645\u0631\u0645 \u062F\u0631\u062F \u0645\u06CC\u200C\u06A9\u0646\u062F.", "\u041B\u043E\u0436\u0438\u0442\u0435\u0441\u044C, \u043F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430.", "\u0644\u0637\u0641\u0627\u064B \u0628\u062E\u0648\u0627\u0628\u06CC\u062F."],
      ["\u042D\u0442\u043E \u043F\u043E\u043B\u0435\u0437\u043D\u043E?", "\u0645\u0641\u06CC\u062F \u0627\u0633\u062A\u061F", "\u0414\u0430, \u043E\u0447\u0435\u043D\u044C \u043F\u043E\u043B\u0435\u0437\u043D\u043E.", "\u0628\u0644\u0647\u060C \u062E\u06CC\u0644\u06CC \u0645\u0641\u06CC\u062F \u0627\u0633\u062A."],
      ["\u0421\u043A\u043E\u043B\u044C\u043A\u043E \u0440\u0430\u0437 \u043F\u0440\u0438\u0445\u043E\u0434\u0438\u0442\u044C?", "\u0686\u0646\u062F \u0628\u0627\u0631 \u0628\u06CC\u0627\u06CC\u0645\u061F", "\u0414\u0435\u0441\u044F\u0442\u044C \u0440\u0430\u0437.", "\u062F\u0647 \u0628\u0627\u0631."]
    ]
  ),
  or_surgeon_1: dlg(
    [["\u0422\u0438\u0448\u0435, \u043F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430. \u0417\u0434\u0435\u0441\u044C \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u044F.", "\u0644\u0637\u0641\u0627\u064B \u0622\u0631\u0627\u0645. \u0627\u06CC\u0646\u062C\u0627 \u0639\u0645\u0644 \u062C\u0631\u0627\u062D\u06CC \u0627\u0633\u062A."]],
    [
      ["\u0418\u0437\u0432\u0438\u043D\u0438\u0442\u0435!", "\u0628\u0628\u062E\u0634\u06CC\u062F!", "\u041D\u0438\u0447\u0435\u0433\u043E \u0441\u0442\u0440\u0430\u0448\u043D\u043E\u0433\u043E. \u0412\u044B\u0445\u043E\u0434\u0438\u0442\u0435.", "\u0627\u0634\u06A9\u0627\u0644\u06CC \u0646\u062F\u0627\u0631\u062F. \u0628\u06CC\u0631\u0648\u0646 \u0628\u0631\u0648\u06CC\u062F."],
      ["\u0412\u0441\u0451 \u0445\u043E\u0440\u043E\u0448\u043E?", "\u0647\u0645\u0647 \u0686\u06CC\u0632 \u062E\u0648\u0628 \u0627\u0633\u062A\u061F", "\u0414\u0430, \u0432\u0441\u0451 \u0445\u043E\u0440\u043E\u0448\u043E.", "\u0628\u0644\u0647\u060C \u0647\u0645\u0647 \u0686\u06CC\u0632 \u062E\u0648\u0628 \u0627\u0633\u062A."],
      ["\u0414\u043E \u0441\u0432\u0438\u0434\u0430\u043D\u0438\u044F.", "\u062E\u062F\u0627\u062D\u0627\u0641\u0638.", "\u0414\u043E \u0441\u0432\u0438\u0434\u0430\u043D\u0438\u044F.", "\u062E\u062F\u0627\u062D\u0627\u0641\u0638."]
    ]
  ),
  gp_doc_1: dlg(
    [["\u0417\u0434\u0440\u0430\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435! \u0421\u0430\u0434\u0438\u0442\u0435\u0441\u044C, \u043F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430.", "\u0633\u0644\u0627\u0645! \u0644\u0637\u0641\u0627\u064B \u0628\u0646\u0634\u06CC\u0646\u06CC\u062F."]],
    [
      ["\u0423 \u043C\u0435\u043D\u044F \u0442\u0435\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0440\u0430.", "\u062A\u0628 \u062F\u0627\u0631\u0645.", "\u041A\u0430\u043A\u0430\u044F \u0442\u0435\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0440\u0430?", "\u062A\u0628 \u0686\u0646\u062F \u062F\u0631\u062C\u0647 \u0627\u0633\u062A\u061F"],
      ["\u042F \u043A\u0430\u0448\u043B\u044F\u044E.", "\u0633\u0631\u0641\u0647 \u0645\u06CC\u200C\u06A9\u0646\u0645.", "\u0412\u0430\u043C \u043D\u0443\u0436\u043D\u043E \u043B\u0435\u0436\u0430\u0442\u044C \u0438 \u043F\u0438\u0442\u044C \u0447\u0430\u0439.", "\u0628\u0627\u06CC\u062F \u0627\u0633\u062A\u0631\u0627\u062D\u062A \u06A9\u0646\u06CC\u062F \u0648 \u0686\u0627\u06CC \u0628\u0646\u0648\u0634\u06CC\u062F."],
      ["\u041C\u043D\u0435 \u043D\u0443\u0436\u043D\u0430 \u0441\u043F\u0440\u0430\u0432\u043A\u0430.", "\u06AF\u0648\u0627\u0647\u06CC \u0644\u0627\u0632\u0645 \u062F\u0627\u0631\u0645.", "\u0425\u043E\u0440\u043E\u0448\u043E. \u0414\u0430\u0439\u0442\u0435 \u043F\u0430\u0441\u043F\u043E\u0440\u0442.", "\u0628\u0627\u0634\u0647. \u067E\u0627\u0633\u067E\u0648\u0631\u062A \u0631\u0627 \u0628\u062F\u0647\u06CC\u062F."]
    ]
  ),
  // ===================== ГОСУСЛУГИ и ПОЛИЦИЯ =====================
  gov_clerk_1: dlg(
    [["\u0417\u0434\u0440\u0430\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435! \u041A\u0430\u043A\u043E\u0439 \u0443 \u0432\u0430\u0441 \u0432\u043E\u043F\u0440\u043E\u0441?", "\u0633\u0644\u0627\u0645! \u0633\u0624\u0627\u0644 \u0634\u0645\u0627 \u0686\u06CC\u0633\u062A\u061F"]],
    [
      ["\u041C\u043D\u0435 \u043D\u0443\u0436\u043D\u0430 \u0441\u043F\u0440\u0430\u0432\u043A\u0430.", "\u06AF\u0648\u0627\u0647\u06CC \u0644\u0627\u0632\u0645 \u062F\u0627\u0631\u0645.", "\u0412\u043E\u0437\u044C\u043C\u0438\u0442\u0435 \u0442\u0430\u043B\u043E\u043D.", "\u0634\u0645\u0627\u0631\u0647\u200C\u06CC \u0646\u0648\u0628\u062A \u0628\u06AF\u06CC\u0631\u06CC\u062F."],
      ["\u0413\u0434\u0435 \u0434\u0440\u0443\u0433\u043E\u0435 \u043E\u043A\u043D\u043E?", "\u067E\u0646\u062C\u0631\u0647\u200C\u06CC \u062F\u06CC\u06AF\u0631 \u06A9\u062C\u0627\u0633\u062A\u061F", "\u0418\u0434\u0438\u0442\u0435 \u0434\u0430\u043B\u044C\u0448\u0435, \u0432\u043E\u0442 \u043E\u043D\u043E.", "\u062C\u0644\u0648\u062A\u0631 \u0628\u0631\u0648\u06CC\u062F\u060C \u0622\u0646\u062C\u0627\u0633\u062A."],
      ["\u0421\u043F\u0430\u0441\u0438\u0431\u043E.", "\u0645\u0645\u0646\u0648\u0646.", "\u041F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430. \u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439!", "\u062E\u0648\u0627\u0647\u0634 \u0645\u06CC\u200C\u06A9\u0646\u0645. \u0646\u0641\u0631 \u0628\u0639\u062F\u06CC!"]
    ]
  ),
  gov_office_0: dlg(
    [["\u0414\u043E\u0431\u0440\u044B\u0439 \u0434\u0435\u043D\u044C! \u042D\u0442\u043E \u043F\u0430\u0441\u043F\u043E\u0440\u0442\u043D\u044B\u0439 \u0441\u0442\u043E\u043B.", "\u0631\u0648\u0632 \u0628\u062E\u06CC\u0631! \u0627\u06CC\u0646\u062C\u0627 \u062F\u0641\u062A\u0631 \u06AF\u0630\u0631\u0646\u0627\u0645\u0647 \u0627\u0633\u062A."]],
    [
      ["\u041C\u043D\u0435 \u043D\u0443\u0436\u043D\u0430 \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044F.", "\u062B\u0628\u062A \u0627\u0642\u0627\u0645\u062A \u0644\u0627\u0632\u0645 \u062F\u0627\u0631\u0645.", "\u0412\u0430\u0448 \u043F\u0430\u0441\u043F\u043E\u0440\u0442, \u043F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430.", "\u0644\u0637\u0641\u0627\u064B \u067E\u0627\u0633\u067E\u0648\u0631\u062A\u062A\u0627\u0646 \u0631\u0627 \u0628\u062F\u0647\u06CC\u062F."],
      ["\u041A\u0430\u043A\u0438\u0435 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u044B \u043D\u0443\u0436\u043D\u044B?", "\u0686\u0647 \u0645\u062F\u0627\u0631\u06A9\u06CC \u0644\u0627\u0632\u0645 \u0627\u0633\u062A\u061F", "\u041F\u0430\u0441\u043F\u043E\u0440\u0442 \u0438 \u0444\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u044F.", "\u067E\u0627\u0633\u067E\u0648\u0631\u062A \u0648 \u0639\u06A9\u0633."],
      ["\u0421\u043A\u043E\u043B\u044C\u043A\u043E \u0436\u0434\u0430\u0442\u044C?", "\u0686\u0642\u062F\u0631 \u0635\u0628\u0631 \u06A9\u0646\u0645\u061F", "\u0422\u0440\u0438 \u0434\u043D\u044F.", "\u0633\u0647 \u0631\u0648\u0632."]
    ]
  ),
  gov_office_1: dlg(
    [["\u0417\u0434\u0440\u0430\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435! \u042D\u0442\u043E \u0417\u0410\u0413\u0421.", "\u0633\u0644\u0627\u0645! \u0627\u06CC\u0646\u062C\u0627 \u0627\u062F\u0627\u0631\u0647\u200C\u06CC \u062B\u0628\u062A \u0627\u062D\u0648\u0627\u0644 \u0627\u0633\u062A."]],
    [
      ["\u041C\u043D\u0435 \u043D\u0443\u0436\u043D\u043E \u0441\u0432\u0438\u0434\u0435\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u043E.", "\u06AF\u0648\u0627\u0647\u06CC \u0644\u0627\u0632\u0645 \u062F\u0627\u0631\u0645.", "\u041A\u0430\u043A\u043E\u0435 \u0441\u0432\u0438\u0434\u0435\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u043E?", "\u06A9\u062F\u0627\u0645 \u06AF\u0648\u0627\u0647\u06CC\u061F"],
      ["\u041C\u044B \u0445\u043E\u0442\u0438\u043C \u043F\u043E\u0436\u0435\u043D\u0438\u0442\u044C\u0441\u044F.", "\u0645\u0627 \u0645\u06CC\u200C\u062E\u0648\u0627\u0647\u06CC\u0645 \u0627\u0632\u062F\u0648\u0627\u062C \u06A9\u0646\u06CC\u0645.", "\u041F\u043E\u0437\u0434\u0440\u0430\u0432\u043B\u044F\u044E! \u041D\u0443\u0436\u043D\u044B \u043F\u0430\u0441\u043F\u043E\u0440\u0442\u0430.", "\u062A\u0628\u0631\u06CC\u06A9! \u067E\u0627\u0633\u067E\u0648\u0631\u062A\u200C\u0647\u0627 \u0644\u0627\u0632\u0645 \u0627\u0633\u062A."],
      ["\u0421\u043F\u0430\u0441\u0438\u0431\u043E.", "\u0645\u0645\u0646\u0648\u0646.", "\u0412\u0441\u0435\u0433\u043E \u0434\u043E\u0431\u0440\u043E\u0433\u043E!", "\u0645\u0648\u0641\u0642 \u0628\u0627\u0634\u06CC\u062F!"]
    ]
  ),
  gov_office_2: dlg(
    [["\u0414\u043E\u0431\u0440\u044B\u0439 \u0434\u0435\u043D\u044C! \u041A\u0430\u0434\u0430\u0441\u0442\u0440 \u0438 \u043F\u0440\u0430\u0432\u0430.", "\u0631\u0648\u0632 \u0628\u062E\u06CC\u0631! \u0627\u06CC\u0646\u062C\u0627 \u062B\u0628\u062A \u0627\u0645\u0644\u0627\u06A9 \u0627\u0633\u062A."]],
    [
      ["\u041C\u043D\u0435 \u043D\u0443\u0436\u0435\u043D \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442.", "\u0645\u062F\u0631\u06A9 \u0644\u0627\u0632\u0645 \u062F\u0627\u0631\u0645.", "\u0412\u043E\u0442 \u0431\u043B\u0430\u043D\u043A. \u0417\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u0435 \u0435\u0433\u043E.", "\u0627\u06CC\u0646 \u0641\u0631\u0645 \u0627\u0633\u062A. \u067E\u0631 \u06A9\u0646\u06CC\u062F."],
      ["\u0413\u0434\u0435 \u0440\u0430\u0441\u043F\u0438\u0441\u0430\u0442\u044C\u0441\u044F?", "\u06A9\u062C\u0627 \u0627\u0645\u0636\u0627 \u06A9\u0646\u0645\u061F", "\u0417\u0434\u0435\u0441\u044C, \u043F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430.", "\u0627\u06CC\u0646\u062C\u0627\u060C \u0644\u0637\u0641\u0627\u064B."],
      ["\u0421\u043A\u043E\u043B\u044C\u043A\u043E \u044D\u0442\u043E \u0441\u0442\u043E\u0438\u0442?", "\u0627\u06CC\u0646 \u0686\u0642\u062F\u0631 \u0627\u0633\u062A\u061F", "\u042D\u0442\u043E \u0431\u0435\u0441\u043F\u043B\u0430\u0442\u043D\u043E.", "\u0631\u0627\u06CC\u06AF\u0627\u0646 \u0627\u0633\u062A."]
    ]
  ),
  gov_office_3: dlg(
    [["\u0417\u0434\u0440\u0430\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435! \u0421\u043E\u0446\u0438\u0430\u043B\u044C\u043D\u0430\u044F \u0437\u0430\u0449\u0438\u0442\u0430.", "\u0633\u0644\u0627\u0645! \u0627\u06CC\u0646\u062C\u0627 \u062D\u0645\u0627\u06CC\u062A \u0627\u062C\u062A\u0645\u0627\u0639\u06CC \u0627\u0633\u062A."]],
    [
      ["\u042F \u0441\u0442\u0443\u0434\u0435\u043D\u0442.", "\u0645\u0646 \u062F\u0627\u0646\u0634\u062C\u0648 \u0647\u0633\u062A\u0645.", "\u041D\u0443\u0436\u0435\u043D \u0441\u0442\u0443\u0434\u0435\u043D\u0447\u0435\u0441\u043A\u0438\u0439 \u0431\u0438\u043B\u0435\u0442.", "\u06A9\u0627\u0631\u062A \u062F\u0627\u0646\u0634\u062C\u0648\u06CC\u06CC \u0644\u0627\u0632\u0645 \u0627\u0633\u062A."],
      ["\u041C\u043D\u0435 \u043D\u0443\u0436\u043D\u0430 \u043F\u043E\u043C\u043E\u0449\u044C.", "\u06A9\u0645\u06A9 \u0644\u0627\u0632\u0645 \u062F\u0627\u0631\u0645.", "\u0420\u0430\u0441\u0441\u043A\u0430\u0436\u0438\u0442\u0435, \u0447\u0442\u043E \u0441\u043B\u0443\u0447\u0438\u043B\u043E\u0441\u044C.", "\u0628\u06AF\u0648\u06CC\u06CC\u062F \u0686\u0647 \u0634\u062F\u0647."],
      ["\u0421\u043F\u0430\u0441\u0438\u0431\u043E \u0437\u0430 \u043F\u043E\u043C\u043E\u0449\u044C.", "\u0645\u0645\u0646\u0648\u0646 \u0627\u0632 \u06A9\u0645\u06A9\u062A\u0627\u0646.", "\u041F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430.", "\u062E\u0648\u0627\u0647\u0634 \u0645\u06CC\u200C\u06A9\u0646\u0645."]
    ]
  ),
  pol_duty_1: dlg(
    [["\u0417\u0434\u0440\u0430\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435! \u0427\u0442\u043E \u0441\u043B\u0443\u0447\u0438\u043B\u043E\u0441\u044C?", "\u0633\u0644\u0627\u0645! \u0686\u0647 \u0634\u062F\u0647\u061F"]],
    [
      ["\u042F \u043F\u043E\u0442\u0435\u0440\u044F\u043B \u0442\u0435\u043B\u0435\u0444\u043E\u043D.", "\u06AF\u0648\u0634\u06CC\u200C\u0627\u0645 \u0631\u0627 \u06AF\u0645 \u06A9\u0631\u062F\u0647\u200C\u0627\u0645.", "\u041D\u0430\u043F\u0438\u0448\u0438\u0442\u0435 \u0437\u0430\u044F\u0432\u043B\u0435\u043D\u0438\u0435.", "\u062F\u0631\u062E\u0648\u0627\u0633\u062A \u0628\u0646\u0648\u06CC\u0633\u06CC\u062F."],
      ["\u041C\u043D\u0435 \u043D\u0443\u0436\u043D\u0430 \u043F\u043E\u043C\u043E\u0449\u044C.", "\u06A9\u0645\u06A9 \u0644\u0627\u0632\u0645 \u062F\u0627\u0631\u0645.", "\u0421\u043B\u0443\u0448\u0430\u044E \u0432\u0430\u0441.", "\u06AF\u0648\u0634 \u0645\u06CC\u200C\u062F\u0647\u0645."],
      ["\u041A\u0430\u043A \u043F\u0440\u043E\u0439\u0442\u0438 \u043D\u0430 \u0432\u043E\u043A\u0437\u0430\u043B?", "\u0628\u0647 \u0627\u06CC\u0633\u062A\u06AF\u0627\u0647 \u0642\u0637\u0627\u0631 \u0686\u0637\u0648\u0631 \u0628\u0631\u0648\u0645\u061F", "\u0418\u0434\u0438\u0442\u0435 \u043F\u0440\u044F\u043C\u043E, \u043F\u043E\u0442\u043E\u043C \u043D\u0430\u043F\u0440\u0430\u0432\u043E.", "\u0645\u0633\u062A\u0642\u06CC\u0645 \u0628\u0631\u0648\u06CC\u062F\u060C \u0628\u0639\u062F \u0631\u0627\u0633\u062A."]
    ]
  ),
  pol_chief: dlg(
    [["\u0414\u043E\u0431\u0440\u044B\u0439 \u0434\u0435\u043D\u044C! \u042F \u043D\u0430\u0447\u0430\u043B\u044C\u043D\u0438\u043A \u043F\u043E\u043B\u0438\u0446\u0438\u0438.", "\u0631\u0648\u0632 \u0628\u062E\u06CC\u0631! \u0645\u0646 \u0631\u0626\u06CC\u0633 \u067E\u0644\u06CC\u0633 \u0647\u0633\u062A\u0645."]],
    [
      ["\u0418\u0437\u0432\u0438\u043D\u0438\u0442\u0435, \u044F \u0437\u0430\u0431\u043B\u0443\u0434\u0438\u043B\u0441\u044F.", "\u0628\u0628\u062E\u0634\u06CC\u062F\u060C \u06AF\u0645 \u0634\u062F\u0647\u200C\u0627\u0645.", "\u041D\u0435 \u0432\u043E\u043B\u043D\u0443\u0439\u0442\u0435\u0441\u044C. \u0412\u0430\u043C \u043F\u043E\u043C\u043E\u0433\u0443\u0442.", "\u0646\u06AF\u0631\u0627\u0646 \u0646\u0628\u0627\u0634\u06CC\u062F. \u0628\u0647 \u0634\u0645\u0627 \u06A9\u0645\u06A9 \u0645\u06CC\u200C\u06A9\u0646\u0646\u062F."],
      ["\u0423 \u043C\u0435\u043D\u044F \u0435\u0441\u0442\u044C \u0432\u043E\u043F\u0440\u043E\u0441.", "\u0633\u0624\u0627\u0644\u06CC \u062F\u0627\u0631\u0645.", "\u0421\u043B\u0443\u0448\u0430\u044E \u0432\u0430\u0441.", "\u06AF\u0648\u0634 \u0645\u06CC\u200C\u062F\u0647\u0645."],
      ["\u0414\u043E \u0441\u0432\u0438\u0434\u0430\u043D\u0438\u044F.", "\u062E\u062F\u0627\u062D\u0627\u0641\u0638.", "\u0412\u0441\u0435\u0433\u043E \u0434\u043E\u0431\u0440\u043E\u0433\u043E!", "\u0645\u0648\u0641\u0642 \u0628\u0627\u0634\u06CC\u062F!"]
    ]
  ),
  // ===================== УНИВЕРСИТЕТ =====================
  uni_prof_phys: dlg(
    [["\u0417\u0434\u0440\u0430\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435! \u042D\u0442\u043E \u043B\u0435\u043A\u0446\u0438\u044F \u043F\u043E \u0444\u0438\u0437\u0438\u043A\u0435.", "\u0633\u0644\u0627\u0645! \u0627\u06CC\u0646 \u062F\u0631\u0633 \u0641\u06CC\u0632\u06CC\u06A9 \u0627\u0633\u062A."]],
    [
      ["\u0427\u0442\u043E \u0442\u0430\u043A\u043E\u0435 \u044D\u043D\u0435\u0440\u0433\u0438\u044F?", "\u0627\u0646\u0631\u0698\u06CC \u0686\u06CC\u0633\u062A\u061F", "\u042D\u043D\u0435\u0440\u0433\u0438\u044F \u2014 \u044D\u0442\u043E \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u044C \u0440\u0430\u0431\u043E\u0442\u0430\u0442\u044C.", "\u0627\u0646\u0631\u0698\u06CC \u062A\u0648\u0627\u0646\u0627\u06CC\u06CC \u0627\u0646\u062C\u0627\u0645 \u06A9\u0627\u0631 \u0627\u0633\u062A."],
      ["\u041C\u043E\u0436\u043D\u043E \u0437\u0430\u0434\u0430\u0442\u044C \u0432\u043E\u043F\u0440\u043E\u0441?", "\u0645\u06CC\u200C\u062A\u0648\u0627\u0646\u0645 \u0633\u0624\u0627\u0644 \u0628\u067E\u0631\u0633\u0645\u061F", "\u041A\u043E\u043D\u0435\u0447\u043D\u043E, \u0441\u043F\u0440\u0430\u0448\u0438\u0432\u0430\u0439\u0442\u0435.", "\u0627\u0644\u0628\u062A\u0647\u060C \u0628\u067E\u0631\u0633\u06CC\u062F."],
      ["\u041A\u043E\u0433\u0434\u0430 \u044D\u043A\u0437\u0430\u043C\u0435\u043D?", "\u0627\u0645\u062A\u062D\u0627\u0646 \u06A9\u06CC \u0627\u0633\u062A\u061F", "\u0412 \u044F\u043D\u0432\u0430\u0440\u0435.", "\u062F\u0631 \u0698\u0627\u0646\u0648\u06CC\u0647."]
    ]
  ),
  uni_prof_eng: dlg(
    [["\u0414\u043E\u0431\u0440\u044B\u0439 \u0434\u0435\u043D\u044C! \u042D\u0442\u043E \u043B\u0430\u0431\u043E\u0440\u0430\u0442\u043E\u0440\u0438\u044F \u0440\u043E\u0431\u043E\u0442\u043E\u0442\u0435\u0445\u043D\u0438\u043A\u0438.", "\u0631\u0648\u0632 \u0628\u062E\u06CC\u0631! \u0627\u06CC\u0646\u062C\u0627 \u0622\u0632\u0645\u0627\u06CC\u0634\u06AF\u0627\u0647 \u0631\u0628\u0627\u062A\u06CC\u06A9 \u0627\u0633\u062A."]],
    [
      ["\u0427\u0442\u043E \u0434\u0435\u043B\u0430\u0435\u0442 \u044D\u0442\u043E\u0442 \u0440\u043E\u0431\u043E\u0442?", "\u0627\u06CC\u0646 \u0631\u0628\u0627\u062A \u0686\u0647 \u0645\u06CC\u200C\u06A9\u0646\u062F\u061F", "\u041E\u043D \u0434\u0432\u0438\u0433\u0430\u0435\u0442 \u0434\u0435\u0442\u0430\u043B\u0438.", "\u0642\u0637\u0639\u0627\u062A \u0631\u0627 \u062C\u0627\u0628\u0647\u200C\u062C\u0627 \u0645\u06CC\u200C\u06A9\u0646\u062F."],
      ["\u042F \u0445\u043E\u0447\u0443 \u0443\u0447\u0438\u0442\u044C\u0441\u044F \u0437\u0434\u0435\u0441\u044C.", "\u0645\u06CC\u200C\u062E\u0648\u0627\u0647\u0645 \u0627\u06CC\u0646\u062C\u0627 \u062F\u0631\u0633 \u0628\u062E\u0648\u0627\u0646\u0645.", "\u041E\u0442\u043B\u0438\u0447\u043D\u043E! \u041D\u0443\u0436\u043D\u043E \u0437\u043D\u0430\u0442\u044C \u043C\u0430\u0442\u0435\u043C\u0430\u0442\u0438\u043A\u0443.", "\u0639\u0627\u0644\u06CC! \u0628\u0627\u06CC\u062F \u0631\u06CC\u0627\u0636\u06CC \u0628\u062F\u0627\u0646\u06CC\u062F."],
      ["\u0421\u043F\u0430\u0441\u0438\u0431\u043E.", "\u0645\u0645\u0646\u0648\u0646.", "\u041F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430.", "\u062E\u0648\u0627\u0647\u0634 \u0645\u06CC\u200C\u06A9\u0646\u0645."]
    ]
  ),
  uni_stu_cs_0_0: dlg(
    [["\u041F\u0440\u0438\u0432\u0435\u0442! \u042F \u0441\u0442\u0443\u0434\u0435\u043D\u0442.", "\u0633\u0644\u0627\u0645! \u0645\u0646 \u062F\u0627\u0646\u0634\u062C\u0648 \u0647\u0633\u062A\u0645."]],
    [
      ["\u0427\u0442\u043E \u0442\u044B \u0434\u0435\u043B\u0430\u0435\u0448\u044C?", "\u0686\u0647 \u0645\u06CC\u200C\u06A9\u0646\u06CC\u061F", "\u042F \u043F\u0438\u0448\u0443 \u043F\u0440\u043E\u0433\u0440\u0430\u043C\u043C\u0443.", "\u062F\u0627\u0631\u0645 \u0628\u0631\u0646\u0627\u0645\u0647 \u0645\u06CC\u200C\u0646\u0648\u06CC\u0633\u0645."],
      ["\u042D\u0442\u043E \u0441\u043B\u043E\u0436\u043D\u043E?", "\u0633\u062E\u062A \u0627\u0633\u062A\u061F", "\u041D\u0435\u043C\u043D\u043E\u0433\u043E, \u043D\u043E \u0438\u043D\u0442\u0435\u0440\u0435\u0441\u043D\u043E.", "\u06A9\u0645\u06CC\u060C \u0648\u0644\u06CC \u062C\u0627\u0644\u0628 \u0627\u0633\u062A."],
      ["\u041A\u0430\u043A \u0442\u0435\u0431\u044F \u0437\u043E\u0432\u0443\u0442?", "\u0627\u0633\u0645\u062A \u0686\u06CC\u0633\u062A\u061F", "\u041C\u0435\u043D\u044F \u0437\u043E\u0432\u0443\u0442 \u041C\u0438\u0448\u0430.", "\u0627\u0633\u0645 \u0645\u0646 \u0645\u06CC\u0634\u0627 \u0627\u0633\u062A."]
    ]
  ),
  uni_prof_arch: dlg(
    [["\u0417\u0434\u0440\u0430\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435! \u042D\u0442\u043E \u0441\u0442\u0443\u0434\u0438\u044F \u0430\u0440\u0445\u0438\u0442\u0435\u043A\u0442\u0443\u0440\u044B.", "\u0633\u0644\u0627\u0645! \u0627\u06CC\u0646\u062C\u0627 \u0627\u0633\u062A\u0648\u062F\u06CC\u0648\u06CC \u0645\u0639\u0645\u0627\u0631\u06CC \u0627\u0633\u062A."]],
    [
      ["\u0427\u0442\u043E \u0432\u044B \u0440\u0438\u0441\u0443\u0435\u0442\u0435?", "\u0686\u0647 \u0645\u06CC\u200C\u06A9\u0634\u06CC\u062F\u061F", "\u042D\u0442\u043E \u043F\u043B\u0430\u043D \u0434\u043E\u043C\u0430.", "\u0627\u06CC\u0646 \u0646\u0642\u0634\u0647\u200C\u06CC \u06CC\u06A9 \u062E\u0627\u0646\u0647 \u0627\u0633\u062A."],
      ["\u042D\u0442\u043E \u043A\u0440\u0430\u0441\u0438\u0432\u043E!", "\u0642\u0634\u0646\u06AF \u0627\u0633\u062A!", "\u0421\u043F\u0430\u0441\u0438\u0431\u043E!", "\u0645\u0645\u0646\u0648\u0646!"],
      ["\u041C\u043E\u0436\u043D\u043E \u043F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C?", "\u0645\u06CC\u200C\u062A\u0648\u0627\u0646\u0645 \u0628\u0628\u06CC\u0646\u0645\u061F", "\u0414\u0430, \u0441\u043C\u043E\u0442\u0440\u0438\u0442\u0435.", "\u0628\u0644\u0647\u060C \u0628\u0628\u06CC\u0646\u06CC\u062F."]
    ]
  ),
  uni_chem_prof: dlg(
    [["\u0414\u043E\u0431\u0440\u044B\u0439 \u0434\u0435\u043D\u044C! \u041E\u0441\u0442\u043E\u0440\u043E\u0436\u043D\u043E, \u044D\u0442\u043E \u0445\u0438\u043C\u0438\u044F.", "\u0631\u0648\u0632 \u0628\u062E\u06CC\u0631! \u0645\u0648\u0627\u0638\u0628 \u0628\u0627\u0634\u06CC\u062F\u060C \u0627\u06CC\u0646\u062C\u0627 \u0634\u06CC\u0645\u06CC \u0627\u0633\u062A."]],
    [
      ["\u0427\u0442\u043E \u044D\u0442\u043E?", "\u0627\u06CC\u0646 \u0686\u06CC\u0633\u062A\u061F", "\u042D\u0442\u043E \u0432\u043E\u0434\u0430 \u0438 \u0441\u043E\u043B\u044C.", "\u0622\u0628 \u0648 \u0646\u0645\u06A9 \u0627\u0633\u062A."],
      ["\u042D\u0442\u043E \u043E\u043F\u0430\u0441\u043D\u043E?", "\u062E\u0637\u0631\u0646\u0627\u06A9 \u0627\u0633\u062A\u061F", "\u041D\u0435\u0442, \u043D\u043E \u043D\u0443\u0436\u043D\u044B \u043E\u0447\u043A\u0438.", "\u0646\u0647\u060C \u0648\u0644\u06CC \u0639\u06CC\u0646\u06A9 \u0644\u0627\u0632\u0645 \u0627\u0633\u062A."],
      ["\u041C\u043E\u0436\u043D\u043E \u043F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C?", "\u0645\u06CC\u200C\u062A\u0648\u0627\u0646\u0645 \u0628\u0628\u06CC\u0646\u0645\u061F", "\u0414\u0430, \u043D\u043E \u043D\u0435 \u0442\u0440\u043E\u0433\u0430\u0439\u0442\u0435.", "\u0628\u0644\u0647\u060C \u0648\u0644\u06CC \u062F\u0633\u062A \u0646\u0632\u0646\u06CC\u062F."]
    ]
  ),
  uni_bio_prof: dlg(
    [["\u0417\u0434\u0440\u0430\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435! \u042D\u0442\u043E \u043B\u0430\u0431\u043E\u0440\u0430\u0442\u043E\u0440\u0438\u044F \u0431\u0438\u043E\u043B\u043E\u0433\u0438\u0438.", "\u0633\u0644\u0627\u0645! \u0627\u06CC\u0646\u062C\u0627 \u0622\u0632\u0645\u0627\u06CC\u0634\u06AF\u0627\u0647 \u0632\u06CC\u0633\u062A\u200C\u0634\u0646\u0627\u0633\u06CC \u0627\u0633\u062A."]],
    [
      ["\u0427\u0442\u043E \u0432 \u043C\u0438\u043A\u0440\u043E\u0441\u043A\u043E\u043F\u0435?", "\u0632\u06CC\u0631 \u0645\u06CC\u06A9\u0631\u0648\u0633\u06A9\u0648\u067E \u0686\u06CC\u0633\u062A\u061F", "\u0422\u0430\u043C \u043A\u043B\u0435\u0442\u043A\u0430.", "\u06CC\u06A9 \u0633\u0644\u0648\u0644 \u0627\u0633\u062A."],
      ["\u041C\u043E\u0436\u043D\u043E \u043F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C?", "\u0645\u06CC\u200C\u062A\u0648\u0627\u0646\u0645 \u0628\u0628\u06CC\u0646\u0645\u061F", "\u0414\u0430, \u043F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430.", "\u0628\u0644\u0647\u060C \u0628\u0641\u0631\u0645\u0627\u06CC\u06CC\u062F."],
      ["\u042D\u0442\u043E \u0438\u043D\u0442\u0435\u0440\u0435\u0441\u043D\u043E!", "\u062C\u0627\u0644\u0628 \u0627\u0633\u062A!", "\u0414\u0430, \u0431\u0438\u043E\u043B\u043E\u0433\u0438\u044F \u043E\u0447\u0435\u043D\u044C \u0438\u043D\u0442\u0435\u0440\u0435\u0441\u043D\u0430\u044F!", "\u0628\u0644\u0647\u060C \u0632\u06CC\u0633\u062A\u200C\u0634\u0646\u0627\u0633\u06CC \u062E\u06CC\u0644\u06CC \u062C\u0627\u0644\u0628 \u0627\u0633\u062A!"]
    ]
  ),
  uni_rector: dlg(
    [["\u0414\u043E\u0431\u0440\u044B\u0439 \u0434\u0435\u043D\u044C! \u042F \u0440\u0435\u043A\u0442\u043E\u0440 \u0443\u043D\u0438\u0432\u0435\u0440\u0441\u0438\u0442\u0435\u0442\u0430.", "\u0631\u0648\u0632 \u0628\u062E\u06CC\u0631! \u0645\u0646 \u0631\u0626\u06CC\u0633 \u062F\u0627\u0646\u0634\u06AF\u0627\u0647 \u0647\u0633\u062A\u0645."]],
    [
      ["\u042F \u0438\u043D\u043E\u0441\u0442\u0440\u0430\u043D\u043D\u044B\u0439 \u0441\u0442\u0443\u0434\u0435\u043D\u0442.", "\u0645\u0646 \u062F\u0627\u0646\u0634\u062C\u0648\u06CC \u062E\u0627\u0631\u062C\u06CC \u0647\u0633\u062A\u0645.", "\u0414\u043E\u0431\u0440\u043E \u043F\u043E\u0436\u0430\u043B\u043E\u0432\u0430\u0442\u044C \u0432 \u0420\u043E\u0441\u0441\u0438\u044E!", "\u0628\u0647 \u0631\u0648\u0633\u06CC\u0647 \u062E\u0648\u0634 \u0622\u0645\u062F\u06CC\u062F!"],
      ["\u0413\u0434\u0435 \u0434\u0435\u043A\u0430\u043D\u0430\u0442?", "\u062F\u0641\u062A\u0631 \u062F\u0627\u0646\u0634\u06A9\u062F\u0647 \u06A9\u062C\u0627\u0633\u062A\u061F", "\u0420\u044F\u0434\u043E\u043C, \u043D\u0430\u043F\u0440\u0430\u0432\u043E.", "\u0646\u0632\u062F\u06CC\u06A9 \u0627\u0633\u062A\u060C \u0633\u0645\u062A \u0631\u0627\u0633\u062A."],
      ["\u0421\u043F\u0430\u0441\u0438\u0431\u043E.", "\u0645\u0645\u0646\u0648\u0646.", "\u0423\u0434\u0430\u0447\u0438 \u0432 \u0443\u0447\u0451\u0431\u0435!", "\u062F\u0631 \u062A\u062D\u0635\u06CC\u0644 \u0645\u0648\u0641\u0642 \u0628\u0627\u0634\u06CC\u062F!"]
    ]
  ),
  uni_dean_1: dlg(
    [["\u0417\u0434\u0440\u0430\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435! \u0427\u0435\u043C \u043C\u043E\u0433\u0443 \u043F\u043E\u043C\u043E\u0447\u044C?", "\u0633\u0644\u0627\u0645! \u0686\u0637\u0648\u0631 \u0645\u06CC\u200C\u062A\u0648\u0627\u0646\u0645 \u06A9\u0645\u06A9 \u06A9\u0646\u0645\u061F"]],
    [
      ["\u041C\u043D\u0435 \u043D\u0443\u0436\u043D\u043E \u0440\u0430\u0441\u043F\u0438\u0441\u0430\u043D\u0438\u0435.", "\u0628\u0631\u0646\u0627\u0645\u0647\u200C\u06CC \u06A9\u0644\u0627\u0633\u200C\u0647\u0627 \u0644\u0627\u0632\u0645 \u062F\u0627\u0631\u0645.", "\u0412\u043E\u0442, \u0432\u043E\u0437\u044C\u043C\u0438\u0442\u0435.", "\u0628\u0641\u0631\u0645\u0627\u06CC\u06CC\u062F\u060C \u0628\u06AF\u06CC\u0631\u06CC\u062F."],
      ["\u0413\u0434\u0435 \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0430?", "\u06A9\u062A\u0627\u0628\u062E\u0627\u0646\u0647 \u06A9\u062C\u0627\u0633\u062A\u061F", "\u041E\u043D\u0430 \u0440\u044F\u0434\u043E\u043C, \u043D\u0430\u043F\u0440\u0430\u0432\u043E.", "\u0646\u0632\u062F\u06CC\u06A9 \u0627\u0633\u062A\u060C \u0633\u0645\u062A \u0631\u0627\u0633\u062A."],
      ["\u0421\u043F\u0430\u0441\u0438\u0431\u043E.", "\u0645\u0645\u0646\u0648\u0646.", "\u041F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430.", "\u062E\u0648\u0627\u0647\u0634 \u0645\u06CC\u200C\u06A9\u0646\u0645."]
    ]
  ),
  uni_lib_stu_0: dlg(
    [["\u041F\u0440\u0438\u0432\u0435\u0442! \u0422\u0438\u0448\u0435, \u043F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430. \u042D\u0442\u043E \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0430.", "\u0633\u0644\u0627\u0645! \u0644\u0637\u0641\u0627\u064B \u0622\u0631\u0627\u0645. \u0627\u06CC\u0646\u062C\u0627 \u06A9\u062A\u0627\u0628\u062E\u0627\u0646\u0647 \u0627\u0633\u062A."]],
    [
      ["\u0413\u0434\u0435 \u0443\u0447\u0435\u0431\u043D\u0438\u043A?", "\u06A9\u062A\u0627\u0628 \u062F\u0631\u0633\u06CC \u06A9\u062C\u0627\u0633\u062A\u061F", "\u0422\u0430\u043C, \u043D\u0430 \u043F\u043E\u043B\u043A\u0435.", "\u0622\u0646\u062C\u0627\u060C \u0631\u0648\u06CC \u0642\u0641\u0633\u0647."],
      ["\u041C\u043E\u0436\u043D\u043E \u0437\u0434\u0435\u0441\u044C \u0447\u0438\u0442\u0430\u0442\u044C?", "\u0645\u06CC\u200C\u062A\u0648\u0627\u0646\u0645 \u0627\u06CC\u0646\u062C\u0627 \u0628\u062E\u0648\u0627\u0646\u0645\u061F", "\u0414\u0430, \u0441\u0430\u0434\u0438\u0442\u0435\u0441\u044C.", "\u0628\u0644\u0647\u060C \u0628\u0646\u0634\u06CC\u0646\u06CC\u062F."],
      ["\u0418\u0437\u0432\u0438\u043D\u0438\u0442\u0435.", "\u0628\u0628\u062E\u0634\u06CC\u062F.", "\u041D\u0438\u0447\u0435\u0433\u043E \u0441\u0442\u0440\u0430\u0448\u043D\u043E\u0433\u043E.", "\u0627\u0634\u06A9\u0627\u0644\u06CC \u0646\u062F\u0627\u0631\u062F."]
    ]
  ),
  // ===================== АВТОЗАВОД: 9 этапов =====================
  fact_w1: dlg(
    [["\u0417\u0434\u0440\u0430\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435! \u0417\u0434\u0435\u0441\u044C \u043C\u044B \u0440\u0435\u0436\u0435\u043C \u043C\u0435\u0442\u0430\u043B\u043B.", "\u0633\u0644\u0627\u0645! \u0627\u06CC\u0646\u062C\u0627 \u0641\u0644\u0632 \u0645\u06CC\u200C\u0628\u0631\u06CC\u0645."]],
    [
      ["\u0427\u0442\u043E \u0432\u044B \u0434\u0435\u043B\u0430\u0435\u0442\u0435?", "\u0634\u0645\u0627 \u0686\u0647 \u0645\u06CC\u200C\u06A9\u0646\u06CC\u062F\u061F", "\u042F \u0440\u0435\u0436\u0443 \u043B\u0438\u0441\u0442\u044B \u0434\u043B\u044F \u043A\u0443\u0437\u043E\u0432\u0430.", "\u0648\u0631\u0642\u200C\u0647\u0627\u06CC \u0628\u062F\u0646\u0647 \u0631\u0627 \u0645\u06CC\u200C\u0628\u0631\u0645."],
      ["\u042D\u0442\u043E \u043E\u043F\u0430\u0441\u043D\u043E?", "\u062E\u0637\u0631\u0646\u0627\u06A9 \u0627\u0633\u062A\u061F", "\u041D\u0443\u0436\u043D\u044B \u043A\u0430\u0441\u043A\u0430 \u0438 \u043F\u0435\u0440\u0447\u0430\u0442\u043A\u0438.", "\u06A9\u0644\u0627\u0647 \u0627\u06CC\u0645\u0646\u06CC \u0648 \u062F\u0633\u062A\u06A9\u0634 \u0644\u0627\u0632\u0645 \u0627\u0633\u062A."],
      ["\u0421\u043A\u043E\u043B\u044C\u043A\u043E \u0447\u0430\u0441\u043E\u0432 \u0432\u044B \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442\u0435?", "\u0686\u0646\u062F \u0633\u0627\u0639\u062A \u06A9\u0627\u0631 \u0645\u06CC\u200C\u06A9\u0646\u06CC\u062F\u061F", "\u0412\u043E\u0441\u0435\u043C\u044C \u0447\u0430\u0441\u043E\u0432 \u0432 \u0434\u0435\u043D\u044C.", "\u0647\u0634\u062A \u0633\u0627\u0639\u062A \u062F\u0631 \u0631\u0648\u0632."]
    ]
  ),
  fact_w3: dlg(
    [["\u0414\u043E\u0431\u0440\u044B\u0439 \u0434\u0435\u043D\u044C! \u0417\u0434\u0435\u0441\u044C \u0448\u0442\u0430\u043C\u043F\u043E\u0432\u043A\u0430 \u043A\u0443\u0437\u043E\u0432\u0430.", "\u0631\u0648\u0632 \u0628\u062E\u06CC\u0631! \u0627\u06CC\u0646\u062C\u0627 \u067E\u0631\u0633 \u0628\u062F\u0646\u0647 \u0627\u0633\u062A."]],
    [
      ["\u0427\u0442\u043E \u0442\u0430\u043A\u043E\u0435 \u0448\u0442\u0430\u043C\u043F\u043E\u0432\u043A\u0430?", "\u067E\u0631\u0633 \u0686\u06CC\u0633\u062A\u061F", "\u041F\u0440\u0435\u0441\u0441 \u0434\u0435\u043B\u0430\u0435\u0442 \u0434\u0435\u0442\u0430\u043B\u0438.", "\u067E\u0631\u0633 \u0642\u0637\u0639\u0647 \u0645\u06CC\u200C\u0633\u0627\u0632\u062F."],
      ["\u0417\u0434\u0435\u0441\u044C \u043E\u0447\u0435\u043D\u044C \u0448\u0443\u043C\u043D\u043E!", "\u0627\u06CC\u0646\u062C\u0627 \u062E\u06CC\u0644\u06CC \u067E\u0631 \u0633\u0631 \u0648 \u0635\u062F\u0627\u0633\u062A!", "\u0414\u0430, \u043D\u0430\u0434\u0435\u0432\u0430\u0439\u0442\u0435 \u043D\u0430\u0443\u0448\u043D\u0438\u043A\u0438.", "\u0628\u0644\u0647\u060C \u06AF\u0648\u0634\u06CC \u0627\u06CC\u0645\u0646\u06CC \u0628\u0632\u0646\u06CC\u062F."],
      ["\u041C\u043E\u0436\u043D\u043E \u043F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C?", "\u0645\u06CC\u200C\u062A\u0648\u0627\u0646\u0645 \u0628\u0628\u06CC\u0646\u0645\u061F", "\u0414\u0430, \u043D\u043E \u0441\u0442\u043E\u0439\u0442\u0435 \u0437\u0434\u0435\u0441\u044C.", "\u0628\u0644\u0647\u060C \u0648\u0644\u06CC \u0647\u0645\u06CC\u0646\u200C\u062C\u0627 \u0628\u0627\u06CC\u0633\u062A\u06CC\u062F."]
    ]
  ),
  fact_w5: dlg(
    [["\u0417\u0434\u0440\u0430\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435! \u0417\u0434\u0435\u0441\u044C \u0440\u043E\u0431\u043E\u0442\u044B-\u0441\u0432\u0430\u0440\u0449\u0438\u043A\u0438.", "\u0633\u0644\u0627\u0645! \u0627\u06CC\u0646\u062C\u0627 \u0631\u0628\u0627\u062A\u200C\u0647\u0627\u06CC \u062C\u0648\u0634\u06A9\u0627\u0631 \u0647\u0633\u062A\u0646\u062F."]],
    [
      ["\u041A\u0442\u043E \u044D\u0442\u043E \u0434\u0435\u043B\u0430\u0435\u0442?", "\u0686\u0647 \u06A9\u0633\u06CC \u0627\u06CC\u0646 \u06A9\u0627\u0631 \u0631\u0627 \u0645\u06CC\u200C\u06A9\u0646\u062F\u061F", "\u0420\u043E\u0431\u043E\u0442\u044B. \u042F \u0441\u043C\u043E\u0442\u0440\u044E \u0437\u0430 \u043D\u0438\u043C\u0438.", "\u0631\u0628\u0627\u062A\u200C\u0647\u0627. \u0645\u0646 \u0645\u0631\u0627\u0642\u0628\u0634\u0627\u0646 \u0647\u0633\u062A\u0645."],
      ["\u042D\u0442\u043E \u0433\u043E\u0440\u044F\u0447\u043E?", "\u062F\u0627\u063A \u0627\u0633\u062A\u061F", "\u0414\u0430, \u043E\u0447\u0435\u043D\u044C \u0433\u043E\u0440\u044F\u0447\u043E!", "\u0628\u0644\u0647\u060C \u062E\u06CC\u0644\u06CC \u062F\u0627\u063A \u0627\u0633\u062A!"],
      ["\u042D\u0442\u043E \u0431\u044B\u0441\u0442\u0440\u043E?", "\u0633\u0631\u06CC\u0639 \u0627\u0633\u062A\u061F", "\u0414\u0430, \u043E\u0447\u0435\u043D\u044C \u0431\u044B\u0441\u0442\u0440\u043E.", "\u0628\u0644\u0647\u060C \u062E\u06CC\u0644\u06CC \u0633\u0631\u06CC\u0639."]
    ]
  ),
  fact_w7: dlg(
    [["\u041F\u0440\u0438\u0432\u0435\u0442! \u0417\u0434\u0435\u0441\u044C \u043C\u044B \u0441\u043E\u0431\u0438\u0440\u0430\u0435\u043C \u043A\u0443\u0437\u043E\u0432.", "\u0633\u0644\u0627\u0645! \u0627\u06CC\u0646\u062C\u0627 \u0628\u062F\u0646\u0647 \u0631\u0627 \u0633\u0631 \u0647\u0645 \u0645\u06CC\u200C\u06A9\u0646\u06CC\u0645."]],
    [
      ["\u0427\u0442\u043E \u044D\u0442\u043E?", "\u0627\u06CC\u0646 \u0686\u06CC\u0633\u062A\u061F", "\u042D\u0442\u043E \u0434\u0432\u0435\u0440\u044C.", "\u0627\u06CC\u0646 \u062F\u0631 \u0627\u0633\u062A."],
      ["\u0421\u043A\u043E\u043B\u044C\u043A\u043E \u0434\u0435\u0442\u0430\u043B\u0435\u0439 \u0432 \u043C\u0430\u0448\u0438\u043D\u0435?", "\u06CC\u06A9 \u0645\u0627\u0634\u06CC\u0646 \u0686\u0646\u062F \u0642\u0637\u0639\u0647 \u062F\u0627\u0631\u062F\u061F", "\u041E\u043A\u043E\u043B\u043E \u0442\u0440\u0438\u0434\u0446\u0430\u0442\u0438 \u0442\u044B\u0441\u044F\u0447.", "\u062D\u062F\u0648\u062F \u0633\u06CC \u0647\u0632\u0627\u0631."],
      ["\u041A\u0430\u043A\u043E\u0439 \u0446\u0432\u0435\u0442 \u0431\u0443\u0434\u0435\u0442?", "\u0686\u0647 \u0631\u0646\u06AF\u06CC \u0645\u06CC\u200C\u0634\u0648\u062F\u061F", "\u0421\u0438\u043D\u0438\u0439.", "\u0622\u0628\u06CC."]
    ]
  ),
  fact_w9: dlg(
    [["\u0417\u0434\u0440\u0430\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435! \u0417\u0434\u0435\u0441\u044C \u043F\u043E\u043A\u0440\u0430\u0441\u043A\u0430.", "\u0633\u0644\u0627\u0645! \u0627\u06CC\u0646\u062C\u0627 \u0631\u0646\u06AF\u200C\u06A9\u0627\u0631\u06CC \u0627\u0633\u062A."]],
    [
      ["\u041A\u0430\u043A\u043E\u0439 \u0446\u0432\u0435\u0442?", "\u0686\u0647 \u0631\u0646\u06AF\u06CC\u061F", "\u0421\u0435\u0433\u043E\u0434\u043D\u044F \u0441\u0438\u043D\u0438\u0439.", "\u0627\u0645\u0631\u0648\u0632 \u0622\u0628\u06CC."],
      ["\u042D\u0442\u043E \u0432\u0440\u0435\u0434\u043D\u043E?", "\u0645\u0636\u0631 \u0627\u0633\u062A\u061F", "\u041D\u0435\u0442, \u0443 \u043D\u0430\u0441 \u0435\u0441\u0442\u044C \u043C\u0430\u0441\u043A\u0438.", "\u0646\u0647\u060C \u0645\u0627 \u0645\u0627\u0633\u06A9 \u062F\u0627\u0631\u06CC\u0645."],
      ["\u041A\u0430\u043A \u0434\u043E\u043B\u0433\u043E \u0441\u043E\u0445\u043D\u0435\u0442?", "\u0686\u0642\u062F\u0631 \u0637\u0648\u0644 \u0645\u06CC\u200C\u06A9\u0634\u062F \u062A\u0627 \u062E\u0634\u06A9 \u0634\u0648\u062F\u061F", "\u0414\u0432\u0430 \u0447\u0430\u0441\u0430.", "\u062F\u0648 \u0633\u0627\u0639\u062A."]
    ]
  ),
  fact_w10: dlg(
    [["\u0414\u043E\u0431\u0440\u044B\u0439 \u0434\u0435\u043D\u044C! \u0417\u0434\u0435\u0441\u044C \u0441\u043E\u0431\u0438\u0440\u0430\u044E\u0442 \u0434\u0432\u0438\u0433\u0430\u0442\u0435\u043B\u044C.", "\u0631\u0648\u0632 \u0628\u062E\u06CC\u0631! \u0627\u06CC\u0646\u062C\u0627 \u0645\u0648\u062A\u0648\u0631 \u0633\u0631 \u0647\u0645 \u0645\u06CC\u200C\u06A9\u0646\u0646\u062F."]],
    [
      ["\u042D\u0442\u043E \u0434\u0432\u0438\u0433\u0430\u0442\u0435\u043B\u044C?", "\u0627\u06CC\u0646 \u0645\u0648\u062A\u0648\u0631 \u0627\u0633\u062A\u061F", "\u0414\u0430, \u0447\u0435\u0442\u044B\u0440\u0435 \u0446\u0438\u043B\u0438\u043D\u0434\u0440\u0430.", "\u0628\u0644\u0647\u060C \u0686\u0647\u0627\u0631 \u0633\u06CC\u0644\u0646\u062F\u0631."],
      ["\u041E\u043D \u043C\u043E\u0449\u043D\u044B\u0439?", "\u0642\u0648\u06CC \u0627\u0633\u062A\u061F", "\u0421\u0442\u043E \u043F\u044F\u0442\u044C\u0434\u0435\u0441\u044F\u0442 \u043B\u043E\u0448\u0430\u0434\u0438\u043D\u044B\u0445 \u0441\u0438\u043B.", "\u0635\u062F \u0648 \u067E\u0646\u062C\u0627\u0647 \u0627\u0633\u0628 \u0628\u062E\u0627\u0631."],
      ["\u041C\u043E\u0436\u043D\u043E \u043F\u043E\u0442\u0440\u043E\u0433\u0430\u0442\u044C?", "\u0645\u06CC\u200C\u062A\u0648\u0627\u0646\u0645 \u062F\u0633\u062A \u0628\u0632\u0646\u0645\u061F", "\u041E\u0441\u0442\u043E\u0440\u043E\u0436\u043D\u043E, \u043E\u043D \u0442\u044F\u0436\u0451\u043B\u044B\u0439.", "\u0645\u0648\u0627\u0638\u0628 \u0628\u0627\u0634\u06CC\u062F\u060C \u0633\u0646\u06AF\u06CC\u0646 \u0627\u0633\u062A."]
    ]
  ),
  fact_w12: dlg(
    [["\u0417\u0434\u0440\u0430\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435! \u0417\u0434\u0435\u0441\u044C \u0434\u0432\u0438\u0433\u0430\u0442\u0435\u043B\u044C \u0441\u0442\u0430\u0432\u044F\u0442 \u0432 \u043C\u0430\u0448\u0438\u043D\u0443.", "\u0633\u0644\u0627\u0645! \u0627\u06CC\u0646\u062C\u0627 \u0645\u0648\u062A\u0648\u0631 \u0631\u0627 \u062F\u0631 \u0645\u0627\u0634\u06CC\u0646 \u0645\u06CC\u200C\u06AF\u0630\u0627\u0631\u0646\u062F."]],
    [
      ["\u0427\u0442\u043E \u0432\u044B \u0434\u0435\u043B\u0430\u0435\u0442\u0435?", "\u0634\u0645\u0627 \u0686\u0647 \u0645\u06CC\u200C\u06A9\u0646\u06CC\u062F\u061F", "\u0421\u0442\u0430\u0432\u043B\u044E \u0434\u0432\u0438\u0433\u0430\u0442\u0435\u043B\u044C \u0432 \u043C\u0430\u0448\u0438\u043D\u0443.", "\u0645\u0648\u062A\u0648\u0631 \u0631\u0627 \u062F\u0631 \u0645\u0627\u0634\u06CC\u0646 \u0645\u06CC\u200C\u06AF\u0630\u0627\u0631\u0645."],
      ["\u042D\u0442\u043E \u0442\u044F\u0436\u0435\u043B\u043E?", "\u0633\u0646\u06AF\u06CC\u0646 \u0627\u0633\u062A\u061F", "\u041D\u0435\u0442, \u043F\u043E\u043C\u043E\u0433\u0430\u0435\u0442 \u043A\u0440\u0430\u043D.", "\u0646\u0647\u060C \u062C\u0631\u062B\u0642\u06CC\u0644 \u06A9\u0645\u06A9 \u0645\u06CC\u200C\u06A9\u0646\u062F."],
      ["\u0421\u043A\u043E\u043B\u044C\u043A\u043E \u044D\u0442\u043E \u0437\u0430\u043D\u0438\u043C\u0430\u0435\u0442?", "\u0686\u0642\u062F\u0631 \u0637\u0648\u0644 \u0645\u06CC\u200C\u06A9\u0634\u062F\u061F", "\u0414\u0435\u0441\u044F\u0442\u044C \u043C\u0438\u043D\u0443\u0442.", "\u062F\u0647 \u062F\u0642\u06CC\u0642\u0647."]
    ]
  ),
  fact_w15: dlg(
    [["\u041F\u0440\u0438\u0432\u0435\u0442! \u042D\u0442\u043E \u0433\u043B\u0430\u0432\u043D\u044B\u0439 \u043A\u043E\u043D\u0432\u0435\u0439\u0435\u0440.", "\u0633\u0644\u0627\u0645! \u0627\u06CC\u0646 \u0646\u0648\u0627\u0631 \u0627\u0635\u0644\u06CC \u062E\u0637 \u062A\u0648\u0644\u06CC\u062F \u0627\u0633\u062A."]],
    [
      ["\u041A\u0430\u043A \u0431\u044B\u0441\u0442\u0440\u043E \u0435\u0434\u0435\u0442 \u043C\u0430\u0448\u0438\u043D\u0430?", "\u0645\u0627\u0634\u06CC\u0646 \u0686\u0642\u062F\u0631 \u0633\u0631\u06CC\u0639 \u0645\u06CC\u200C\u0631\u0648\u062F\u061F", "\u041C\u0435\u0434\u043B\u0435\u043D\u043D\u043E. \u041E\u0434\u043D\u0430 \u043C\u0430\u0448\u0438\u043D\u0430 \u0432 \u043C\u0438\u043D\u0443\u0442\u0443.", "\u0622\u0647\u0633\u062A\u0647. \u06CC\u06A9 \u0645\u0627\u0634\u06CC\u0646 \u062F\u0631 \u062F\u0642\u06CC\u0642\u0647."],
      ["\u0421\u043A\u043E\u043B\u044C\u043A\u043E \u043C\u0430\u0448\u0438\u043D \u0432 \u0434\u0435\u043D\u044C?", "\u062F\u0631 \u0631\u0648\u0632 \u0686\u0646\u062F \u0645\u0627\u0634\u06CC\u0646\u061F", "\u0422\u044B\u0441\u044F\u0447\u0430 \u043C\u0430\u0448\u0438\u043D.", "\u0647\u0632\u0627\u0631 \u0645\u0627\u0634\u06CC\u0646."],
      ["\u0427\u0442\u043E \u0434\u0430\u043B\u044C\u0448\u0435?", "\u0628\u0639\u062F \u0686\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F\u061F", "\u0414\u0430\u043B\u044C\u0448\u0435 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u043A\u0430\u0447\u0435\u0441\u0442\u0432\u0430.", "\u0628\u0639\u062F \u06A9\u0646\u062A\u0631\u0644 \u06A9\u06CC\u0641\u06CC\u062A \u0627\u0633\u062A."]
    ]
  ),
  fact_qc_1: dlg(
    [["\u0417\u0434\u0440\u0430\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435! \u042F \u043F\u0440\u043E\u0432\u0435\u0440\u044F\u044E \u043A\u0430\u0447\u0435\u0441\u0442\u0432\u043E.", "\u0633\u0644\u0627\u0645! \u0645\u0646 \u06A9\u06CC\u0641\u06CC\u062A \u0631\u0627 \u0628\u0631\u0631\u0633\u06CC \u0645\u06CC\u200C\u06A9\u0646\u0645."]],
    [
      ["\u0427\u0442\u043E \u0432\u044B \u043F\u0440\u043E\u0432\u0435\u0440\u044F\u0435\u0442\u0435?", "\u0686\u0647 \u0686\u06CC\u0632\u06CC \u0631\u0627 \u0628\u0631\u0631\u0633\u06CC \u0645\u06CC\u200C\u06A9\u0646\u06CC\u062F\u061F", "\u0414\u0432\u0435\u0440\u0438, \u0441\u0432\u0435\u0442 \u0438 \u0442\u043E\u0440\u043C\u043E\u0437\u0430.", "\u062F\u0631\u0647\u0627\u060C \u0686\u0631\u0627\u063A\u200C\u0647\u0627 \u0648 \u062A\u0631\u0645\u0632\u0647\u0627."],
      ["\u0412\u0441\u0451 \u0445\u043E\u0440\u043E\u0448\u043E?", "\u0647\u0645\u0647 \u0686\u06CC\u0632 \u062E\u0648\u0628 \u0627\u0633\u062A\u061F", "\u0414\u0430, \u043C\u0430\u0448\u0438\u043D\u0430 \u0433\u043E\u0442\u043E\u0432\u0430!", "\u0628\u0644\u0647\u060C \u0645\u0627\u0634\u06CC\u0646 \u0622\u0645\u0627\u062F\u0647 \u0627\u0633\u062A!"],
      ["\u041C\u043E\u0436\u043D\u043E \u043F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C?", "\u0645\u06CC\u200C\u062A\u0648\u0627\u0646\u0645 \u0628\u0628\u06CC\u0646\u0645\u061F", "\u0414\u0430, \u043D\u043E \u043D\u0435 \u0442\u0440\u043E\u0433\u0430\u0439\u0442\u0435.", "\u0628\u0644\u0647\u060C \u0648\u0644\u06CC \u062F\u0633\u062A \u0646\u0632\u0646\u06CC\u062F."]
    ]
  ),
  // ===================== СТРОЙКА и СНЕГ =====================
  const_w1: dlg(
    [["\u041E\u0441\u0442\u043E\u0440\u043E\u0436\u043D\u043E! \u0417\u0434\u0435\u0441\u044C \u0441\u0442\u0440\u043E\u0439\u043A\u0430.", "\u0645\u0648\u0627\u0638\u0628 \u0628\u0627\u0634\u06CC\u062F! \u0627\u06CC\u0646\u062C\u0627 \u0633\u0627\u062E\u062A\u0645\u0627\u0646\u200C\u0633\u0627\u0632\u06CC \u0627\u0633\u062A."]],
    [
      ["\u0427\u0442\u043E \u0432\u044B \u0441\u0442\u0440\u043E\u0438\u0442\u0435?", "\u0686\u0647 \u0686\u06CC\u0632\u06CC \u0645\u06CC\u200C\u0633\u0627\u0632\u06CC\u062F\u061F", "\u041C\u044B \u0441\u0442\u0440\u043E\u0438\u043C \u0434\u043E\u0440\u043E\u0433\u0443.", "\u0645\u0627 \u062C\u0627\u062F\u0647 \u0645\u06CC\u200C\u0633\u0627\u0632\u06CC\u0645."],
      ["\u042D\u0442\u043E \u0442\u044F\u0436\u0451\u043B\u0430\u044F \u0440\u0430\u0431\u043E\u0442\u0430?", "\u06A9\u0627\u0631 \u0633\u062E\u062A\u06CC \u0627\u0633\u062A\u061F", "\u0414\u0430, \u043D\u043E \u0438\u043D\u0442\u0435\u0440\u0435\u0441\u043D\u0430\u044F.", "\u0628\u0644\u0647\u060C \u0648\u0644\u06CC \u062C\u0627\u0644\u0628 \u0627\u0633\u062A."],
      ["\u041C\u043E\u0436\u043D\u043E \u043F\u0440\u043E\u0439\u0442\u0438?", "\u0645\u06CC\u200C\u062A\u0648\u0627\u0646\u0645 \u0631\u062F \u0634\u0648\u0645\u061F", "\u041D\u0435\u0442, \u0438\u0434\u0438\u0442\u0435 \u0432\u043E\u043A\u0440\u0443\u0433.", "\u0646\u0647\u060C \u062F\u0648\u0631 \u0628\u0632\u0646\u06CC\u062F."]
    ]
  ),
  shoveler: dlg(
    [["\u0414\u043E\u0431\u0440\u043E\u0435 \u0443\u0442\u0440\u043E! \u0421\u0435\u0433\u043E\u0434\u043D\u044F \u043C\u043D\u043E\u0433\u043E \u0441\u043D\u0435\u0433\u0430.", "\u0635\u0628\u062D \u0628\u062E\u06CC\u0631! \u0627\u0645\u0631\u0648\u0632 \u0628\u0631\u0641 \u0632\u06CC\u0627\u062F\u06CC \u0627\u0633\u062A."]],
    [
      ["\u0412\u0430\u043C \u043D\u0443\u0436\u043D\u0430 \u043F\u043E\u043C\u043E\u0449\u044C?", "\u06A9\u0645\u06A9 \u0644\u0627\u0632\u0645 \u062F\u0627\u0631\u06CC\u062F\u061F", "\u041D\u0435\u0442, \u0441\u043F\u0430\u0441\u0438\u0431\u043E. \u042D\u0442\u043E \u043C\u043E\u044F \u0440\u0430\u0431\u043E\u0442\u0430.", "\u0646\u0647\u060C \u0645\u0645\u0646\u0648\u0646. \u0627\u06CC\u0646 \u06A9\u0627\u0631 \u0645\u0646 \u0627\u0633\u062A."],
      ["\u0412\u0430\u043C \u043D\u0435 \u0445\u043E\u043B\u043E\u0434\u043D\u043E?", "\u0633\u0631\u062F\u062A\u0627\u0646 \u0646\u06CC\u0633\u062A\u061F", "\u0425\u043E\u043B\u043E\u0434\u043D\u043E. \u041C\u0438\u043D\u0443\u0441 \u0434\u0435\u0441\u044F\u0442\u044C.", "\u0633\u0631\u062F \u0627\u0633\u062A. \u0645\u0646\u0641\u06CC \u062F\u0647 \u062F\u0631\u062C\u0647."],
      ["\u041A\u043E\u0433\u0434\u0430 \u0431\u0443\u0434\u0435\u0442 \u0442\u0435\u043F\u043B\u043E?", "\u06A9\u06CC \u0647\u0648\u0627 \u06AF\u0631\u0645 \u0645\u06CC\u200C\u0634\u0648\u062F\u061F", "\u0412\u0435\u0441\u043D\u043E\u0439.", "\u062F\u0631 \u0628\u0647\u0627\u0631."]
    ]
  ),
  // ===================== ДОСТОПРИМЕЧАТЕЛЬНОСТИ (гид) =====================
  guide_grand_plaza: dlg(
    [["\u0417\u0434\u0440\u0430\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435! \u042F \u0433\u0438\u0434.", "\u0633\u0644\u0627\u0645! \u0645\u0646 \u0631\u0627\u0647\u0646\u0645\u0627 \u0647\u0633\u062A\u0645."], ["\u042D\u0442\u043E \u0411\u043E\u043B\u044C\u0448\u0430\u044F \u043F\u043B\u043E\u0449\u0430\u0434\u044C.", "\u0627\u06CC\u0646 \u0645\u06CC\u062F\u0627\u0646 \u0628\u0632\u0631\u06AF \u0627\u0633\u062A."]],
    [
      ["\u0427\u0442\u043E \u0437\u0434\u0435\u0441\u044C \u0435\u0441\u0442\u044C?", "\u0627\u06CC\u0646\u062C\u0627 \u0686\u0647 \u0686\u06CC\u0632\u06CC \u0647\u0633\u062A\u061F", "\u0417\u0434\u0435\u0441\u044C \u0432\u044B\u0441\u043E\u043A\u0438\u0439 \u043E\u0431\u0435\u043B\u0438\u0441\u043A.", "\u0627\u06CC\u0646\u062C\u0627 \u06CC\u06A9 \u0633\u062A\u0648\u0646 \u0628\u0644\u0646\u062F (\u0627\u0628\u0644\u06CC\u0633\u06A9) \u0647\u0633\u062A."],
      ["\u041C\u043E\u0436\u043D\u043E \u0444\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u0440\u043E\u0432\u0430\u0442\u044C?", "\u0645\u06CC\u200C\u062A\u0648\u0627\u0646\u0645 \u0639\u06A9\u0633 \u0628\u06AF\u06CC\u0631\u0645\u061F", "\u041A\u043E\u043D\u0435\u0447\u043D\u043E, \u0444\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u0440\u0443\u0439\u0442\u0435!", "\u0627\u0644\u0628\u062A\u0647\u060C \u0639\u06A9\u0633 \u0628\u06AF\u06CC\u0631\u06CC\u062F!"],
      ["\u0421\u043F\u0430\u0441\u0438\u0431\u043E! \u0414\u043E \u0441\u0432\u0438\u0434\u0430\u043D\u0438\u044F!", "\u0645\u0645\u0646\u0648\u0646! \u062E\u062F\u0627\u062D\u0627\u0641\u0638!", "\u0414\u043E \u0441\u0432\u0438\u0434\u0430\u043D\u0438\u044F! \u041F\u0440\u0438\u044F\u0442\u043D\u043E\u0439 \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0438.", "\u062E\u062F\u0627\u062D\u0627\u0641\u0638! \u067E\u06CC\u0627\u062F\u0647\u200C\u0631\u0648\u06CC \u062E\u0648\u0628\u06CC \u062F\u0627\u0634\u062A\u0647 \u0628\u0627\u0634\u06CC\u062F."]
    ]
  ),
  guide_multi_domed_cathedral: dlg(
    [["\u0417\u0434\u0440\u0430\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435! \u042F \u0433\u0438\u0434.", "\u0633\u0644\u0627\u0645! \u0645\u0646 \u0631\u0627\u0647\u0646\u0645\u0627 \u0647\u0633\u062A\u0645."], ["\u042D\u0442\u043E \u0441\u043E\u0431\u043E\u0440.", "\u0627\u06CC\u0646 \u06A9\u0644\u06CC\u0633\u0627\u06CC \u062C\u0627\u0645\u0639 \u0627\u0633\u062A."]],
    [
      ["\u041A\u0430\u043A\u0438\u0435 \u0437\u0434\u0435\u0441\u044C \u043A\u0443\u043F\u043E\u043B\u0430?", "\u06AF\u0646\u0628\u062F\u0647\u0627 \u0686\u0647 \u0631\u0646\u06AF\u06CC \u0647\u0633\u062A\u0646\u062F\u061F", "\u041E\u043D\u0438 \u043A\u0440\u0430\u0441\u043D\u044B\u0435, \u0441\u0438\u043D\u0438\u0435 \u0438 \u0437\u0435\u043B\u0451\u043D\u044B\u0435.", "\u0642\u0631\u0645\u0632\u060C \u0622\u0628\u06CC \u0648 \u0633\u0628\u0632."],
      ["\u041C\u043E\u0436\u043D\u043E \u0444\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u0440\u043E\u0432\u0430\u0442\u044C?", "\u0645\u06CC\u200C\u062A\u0648\u0627\u0646\u0645 \u0639\u06A9\u0633 \u0628\u06AF\u06CC\u0631\u0645\u061F", "\u041A\u043E\u043D\u0435\u0447\u043D\u043E, \u0444\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u0440\u0443\u0439\u0442\u0435!", "\u0627\u0644\u0628\u062A\u0647\u060C \u0639\u06A9\u0633 \u0628\u06AF\u06CC\u0631\u06CC\u062F!"],
      ["\u0421\u043F\u0430\u0441\u0438\u0431\u043E! \u0414\u043E \u0441\u0432\u0438\u0434\u0430\u043D\u0438\u044F!", "\u0645\u0645\u0646\u0648\u0646! \u062E\u062F\u0627\u062D\u0627\u0641\u0638!", "\u0414\u043E \u0441\u0432\u0438\u0434\u0430\u043D\u0438\u044F! \u041F\u0440\u0438\u044F\u0442\u043D\u043E\u0439 \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0438.", "\u062E\u062F\u0627\u062D\u0627\u0641\u0638! \u067E\u06CC\u0627\u062F\u0647\u200C\u0631\u0648\u06CC \u062E\u0648\u0628\u06CC \u062F\u0627\u0634\u062A\u0647 \u0628\u0627\u0634\u06CC\u062F."]
    ]
  ),
  guide_fortified_citadel: dlg(
    [["\u0417\u0434\u0440\u0430\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435! \u042F \u0433\u0438\u0434.", "\u0633\u0644\u0627\u0645! \u0645\u0646 \u0631\u0627\u0647\u0646\u0645\u0627 \u0647\u0633\u062A\u0645."], ["\u042D\u0442\u043E \u043A\u0440\u0435\u043F\u043E\u0441\u0442\u044C.", "\u0627\u06CC\u0646 \u0642\u0644\u0639\u0647 \u0627\u0633\u062A."]],
    [
      ["\u0427\u0442\u043E \u044D\u0442\u043E \u0437\u0430 \u0431\u0430\u0448\u043D\u044F?", "\u0627\u06CC\u0646 \u0628\u0631\u062C \u0686\u06CC\u0633\u062A\u061F", "\u042D\u0442\u043E \u0431\u0430\u0448\u043D\u044F \u0441 \u0447\u0430\u0441\u0430\u043C\u0438.", "\u0627\u06CC\u0646 \u0628\u0631\u062C \u0633\u0627\u0639\u062A\u200C\u062F\u0627\u0631 \u0627\u0633\u062A."],
      ["\u041C\u043E\u0436\u043D\u043E \u0444\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u0440\u043E\u0432\u0430\u0442\u044C?", "\u0645\u06CC\u200C\u062A\u0648\u0627\u0646\u0645 \u0639\u06A9\u0633 \u0628\u06AF\u06CC\u0631\u0645\u061F", "\u041A\u043E\u043D\u0435\u0447\u043D\u043E, \u0444\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u0440\u0443\u0439\u0442\u0435!", "\u0627\u0644\u0628\u062A\u0647\u060C \u0639\u06A9\u0633 \u0628\u06AF\u06CC\u0631\u06CC\u062F!"],
      ["\u0421\u043F\u0430\u0441\u0438\u0431\u043E! \u0414\u043E \u0441\u0432\u0438\u0434\u0430\u043D\u0438\u044F!", "\u0645\u0645\u0646\u0648\u0646! \u062E\u062F\u0627\u062D\u0627\u0641\u0638!", "\u0414\u043E \u0441\u0432\u0438\u0434\u0430\u043D\u0438\u044F! \u041F\u0440\u0438\u044F\u0442\u043D\u043E\u0439 \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0438.", "\u062E\u062F\u0627\u062D\u0627\u0641\u0638! \u067E\u06CC\u0627\u062F\u0647\u200C\u0631\u0648\u06CC \u062E\u0648\u0628\u06CC \u062F\u0627\u0634\u062A\u0647 \u0628\u0627\u0634\u06CC\u062F."]
    ]
  ),
  guide_grand_opera_house: dlg(
    [["\u0417\u0434\u0440\u0430\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435! \u042F \u0433\u0438\u0434.", "\u0633\u0644\u0627\u0645! \u0645\u0646 \u0631\u0627\u0647\u0646\u0645\u0627 \u0647\u0633\u062A\u0645."], ["\u042D\u0442\u043E \u043E\u043F\u0435\u0440\u043D\u044B\u0439 \u0442\u0435\u0430\u0442\u0440.", "\u0627\u06CC\u0646 \u062A\u0626\u0627\u062A\u0631 \u0627\u067E\u0631\u0627 \u0627\u0633\u062A."]],
    [
      ["\u0427\u0442\u043E \u0437\u0434\u0435\u0441\u044C \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u044E\u0442?", "\u0627\u06CC\u0646\u062C\u0627 \u0686\u0647 \u0686\u06CC\u0632\u06CC \u0646\u0645\u0627\u06CC\u0634 \u0645\u06CC\u200C\u062F\u0647\u0646\u062F\u061F", "\u0412\u0435\u0447\u0435\u0440\u043E\u043C \u0437\u0434\u0435\u0441\u044C \u043E\u043F\u0435\u0440\u0430 \u0438 \u0431\u0430\u043B\u0435\u0442.", "\u0634\u0628\u200C\u0647\u0627 \u0627\u06CC\u0646\u062C\u0627 \u0627\u067E\u0631\u0627 \u0648 \u0628\u0627\u0644\u0647 \u0627\u0633\u062A."],
      ["\u041C\u043E\u0436\u043D\u043E \u0444\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u0440\u043E\u0432\u0430\u0442\u044C?", "\u0645\u06CC\u200C\u062A\u0648\u0627\u0646\u0645 \u0639\u06A9\u0633 \u0628\u06AF\u06CC\u0631\u0645\u061F", "\u041A\u043E\u043D\u0435\u0447\u043D\u043E, \u0444\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u0440\u0443\u0439\u0442\u0435!", "\u0627\u0644\u0628\u062A\u0647\u060C \u0639\u06A9\u0633 \u0628\u06AF\u06CC\u0631\u06CC\u062F!"],
      ["\u0421\u043F\u0430\u0441\u0438\u0431\u043E! \u0414\u043E \u0441\u0432\u0438\u0434\u0430\u043D\u0438\u044F!", "\u0645\u0645\u0646\u0648\u0646! \u062E\u062F\u0627\u062D\u0627\u0641\u0638!", "\u0414\u043E \u0441\u0432\u0438\u0434\u0430\u043D\u0438\u044F! \u041F\u0440\u0438\u044F\u0442\u043D\u043E\u0439 \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0438.", "\u062E\u062F\u0627\u062D\u0627\u0641\u0638! \u067E\u06CC\u0627\u062F\u0647\u200C\u0631\u0648\u06CC \u062E\u0648\u0628\u06CC \u062F\u0627\u0634\u062A\u0647 \u0628\u0627\u0634\u06CC\u062F."]
    ]
  ),
  guide_canalside_mosaic_church: dlg(
    [["\u0417\u0434\u0440\u0430\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435! \u042F \u0433\u0438\u0434.", "\u0633\u0644\u0627\u0645! \u0645\u0646 \u0631\u0627\u0647\u0646\u0645\u0627 \u0647\u0633\u062A\u0645."], ["\u042D\u0442\u043E \u0446\u0435\u0440\u043A\u043E\u0432\u044C \u0443 \u043A\u0430\u043D\u0430\u043B\u0430.", "\u0627\u06CC\u0646 \u06A9\u0644\u06CC\u0633\u0627 \u06A9\u0646\u0627\u0631 \u06A9\u0627\u0646\u0627\u0644 \u0627\u0633\u062A."]],
    [
      ["\u0413\u0434\u0435 \u043A\u0430\u043D\u0430\u043B?", "\u06A9\u0627\u0646\u0627\u0644 \u06A9\u062C\u0627\u0633\u062A\u061F", "\u041E\u043D \u0440\u044F\u0434\u043E\u043C, \u043F\u043E\u0434 \u043C\u043E\u0441\u0442\u043E\u043C.", "\u0646\u0632\u062F\u06CC\u06A9 \u0627\u0633\u062A\u060C \u0632\u06CC\u0631 \u067E\u0644."],
      ["\u041C\u043E\u0436\u043D\u043E \u0444\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u0440\u043E\u0432\u0430\u0442\u044C?", "\u0645\u06CC\u200C\u062A\u0648\u0627\u0646\u0645 \u0639\u06A9\u0633 \u0628\u06AF\u06CC\u0631\u0645\u061F", "\u041A\u043E\u043D\u0435\u0447\u043D\u043E, \u0444\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u0440\u0443\u0439\u0442\u0435!", "\u0627\u0644\u0628\u062A\u0647\u060C \u0639\u06A9\u0633 \u0628\u06AF\u06CC\u0631\u06CC\u062F!"],
      ["\u0421\u043F\u0430\u0441\u0438\u0431\u043E! \u0414\u043E \u0441\u0432\u0438\u0434\u0430\u043D\u0438\u044F!", "\u0645\u0645\u0646\u0648\u0646! \u062E\u062F\u0627\u062D\u0627\u0641\u0638!", "\u0414\u043E \u0441\u0432\u0438\u0434\u0430\u043D\u0438\u044F! \u041F\u0440\u0438\u044F\u0442\u043D\u043E\u0439 \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0438.", "\u062E\u062F\u0627\u062D\u0627\u0641\u0638! \u067E\u06CC\u0627\u062F\u0647\u200C\u0631\u0648\u06CC \u062E\u0648\u0628\u06CC \u062F\u0627\u0634\u062A\u0647 \u0628\u0627\u0634\u06CC\u062F."]
    ]
  ),
  guide_imperial_fountain_palace: dlg(
    [["\u0417\u0434\u0440\u0430\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435! \u042F \u0433\u0438\u0434.", "\u0633\u0644\u0627\u0645! \u0645\u0646 \u0631\u0627\u0647\u0646\u0645\u0627 \u0647\u0633\u062A\u0645."], ["\u042D\u0442\u043E \u0434\u0432\u043E\u0440\u0435\u0446 \u0441 \u0444\u043E\u043D\u0442\u0430\u043D\u0430\u043C\u0438.", "\u0627\u06CC\u0646 \u06A9\u0627\u062E \u0628\u0627 \u0641\u0648\u0627\u0631\u0647\u200C\u0647\u0627\u0633\u062A."]],
    [
      ["\u0424\u043E\u043D\u0442\u0430\u043D\u044B \u0440\u0430\u0431\u043E\u0442\u0430\u044E\u0442?", "\u0641\u0648\u0627\u0631\u0647\u200C\u0647\u0627 \u06A9\u0627\u0631 \u0645\u06CC\u200C\u06A9\u0646\u0646\u062F\u061F", "\u041B\u0435\u0442\u043E\u043C \u0434\u0430, \u0437\u0438\u043C\u043E\u0439 \u043D\u0435\u0442.", "\u062A\u0627\u0628\u0633\u062A\u0627\u0646 \u0628\u0644\u0647\u060C \u0632\u0645\u0633\u062A\u0627\u0646 \u0646\u0647."],
      ["\u041C\u043E\u0436\u043D\u043E \u0444\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u0440\u043E\u0432\u0430\u0442\u044C?", "\u0645\u06CC\u200C\u062A\u0648\u0627\u0646\u0645 \u0639\u06A9\u0633 \u0628\u06AF\u06CC\u0631\u0645\u061F", "\u041A\u043E\u043D\u0435\u0447\u043D\u043E, \u0444\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u0440\u0443\u0439\u0442\u0435!", "\u0627\u0644\u0628\u062A\u0647\u060C \u0639\u06A9\u0633 \u0628\u06AF\u06CC\u0631\u06CC\u062F!"],
      ["\u0421\u043F\u0430\u0441\u0438\u0431\u043E! \u0414\u043E \u0441\u0432\u0438\u0434\u0430\u043D\u0438\u044F!", "\u0645\u0645\u0646\u0648\u0646! \u062E\u062F\u0627\u062D\u0627\u0641\u0638!", "\u0414\u043E \u0441\u0432\u0438\u0434\u0430\u043D\u0438\u044F! \u041F\u0440\u0438\u044F\u0442\u043D\u043E\u0439 \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0438.", "\u062E\u062F\u0627\u062D\u0627\u0641\u0638! \u067E\u06CC\u0627\u062F\u0647\u200C\u0631\u0648\u06CC \u062E\u0648\u0628\u06CC \u062F\u0627\u0634\u062A\u0647 \u0628\u0627\u0634\u06CC\u062F."]
    ]
  ),
  guide_grand_art_museum: dlg(
    [["\u0417\u0434\u0440\u0430\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435! \u042F \u0433\u0438\u0434.", "\u0633\u0644\u0627\u0645! \u0645\u0646 \u0631\u0627\u0647\u0646\u0645\u0627 \u0647\u0633\u062A\u0645."], ["\u042D\u0442\u043E \u0445\u0443\u0434\u043E\u0436\u0435\u0441\u0442\u0432\u0435\u043D\u043D\u044B\u0439 \u043C\u0443\u0437\u0435\u0439.", "\u0627\u06CC\u0646 \u0645\u0648\u0632\u0647\u200C\u06CC \u0647\u0646\u0631 \u0627\u0633\u062A."]],
    [
      ["\u0427\u0442\u043E \u0437\u0434\u0435\u0441\u044C \u043C\u043E\u0436\u043D\u043E \u0443\u0432\u0438\u0434\u0435\u0442\u044C?", "\u0627\u06CC\u0646\u062C\u0627 \u0686\u0647 \u0686\u06CC\u0632\u06CC \u0645\u06CC\u200C\u062A\u0648\u0627\u0646 \u062F\u06CC\u062F\u061F", "\u0417\u0434\u0435\u0441\u044C \u043C\u043D\u043E\u0433\u043E \u043A\u0430\u0440\u0442\u0438\u043D.", "\u0627\u06CC\u0646\u062C\u0627 \u062A\u0627\u0628\u0644\u0648\u0647\u0627\u06CC \u0632\u06CC\u0627\u062F\u06CC \u0647\u0633\u062A."],
      ["\u0421\u043A\u043E\u043B\u044C\u043A\u043E \u0441\u0442\u043E\u0438\u0442 \u0431\u0438\u043B\u0435\u0442?", "\u0628\u0644\u06CC\u062A \u0686\u0642\u062F\u0631 \u0627\u0633\u062A\u061F", "\u0422\u0440\u0438\u0441\u0442\u0430 \u0440\u0443\u0431\u043B\u0435\u0439.", "\u0633\u06CC\u0635\u062F \u0631\u0648\u0628\u0644."],
      ["\u0421\u043F\u0430\u0441\u0438\u0431\u043E! \u0414\u043E \u0441\u0432\u0438\u0434\u0430\u043D\u0438\u044F!", "\u0645\u0645\u0646\u0648\u0646! \u062E\u062F\u0627\u062D\u0627\u0641\u0638!", "\u0414\u043E \u0441\u0432\u0438\u0434\u0430\u043D\u0438\u044F! \u041F\u0440\u0438\u044F\u0442\u043D\u043E\u0439 \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0438.", "\u062E\u062F\u0627\u062D\u0627\u0641\u0638! \u067E\u06CC\u0627\u062F\u0647\u200C\u0631\u0648\u06CC \u062E\u0648\u0628\u06CC \u062F\u0627\u0634\u062A\u0647 \u0628\u0627\u0634\u06CC\u062F."]
    ]
  ),
  guide_skyline_academy_tower: dlg(
    [["\u0417\u0434\u0440\u0430\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435! \u042F \u0433\u0438\u0434.", "\u0633\u0644\u0627\u0645! \u0645\u0646 \u0631\u0627\u0647\u0646\u0645\u0627 \u0647\u0633\u062A\u0645."], ["\u042D\u0442\u043E \u0443\u043D\u0438\u0432\u0435\u0440\u0441\u0438\u0442\u0435\u0442\u0441\u043A\u0430\u044F \u0431\u0430\u0448\u043D\u044F.", "\u0627\u06CC\u0646 \u0628\u0631\u062C \u062F\u0627\u0646\u0634\u06AF\u0627\u0647\u06CC \u0627\u0633\u062A."]],
    [
      ["\u041E\u043D\u0430 \u0432\u044B\u0441\u043E\u043A\u0430\u044F?", "\u0628\u0644\u0646\u062F \u0627\u0633\u062A\u061F", "\u0414\u0430, \u043E\u0447\u0435\u043D\u044C \u0432\u044B\u0441\u043E\u043A\u0430\u044F.", "\u0628\u0644\u0647\u060C \u062E\u06CC\u0644\u06CC \u0628\u0644\u0646\u062F \u0627\u0633\u062A."],
      ["\u041C\u043E\u0436\u043D\u043E \u0444\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u0440\u043E\u0432\u0430\u0442\u044C?", "\u0645\u06CC\u200C\u062A\u0648\u0627\u0646\u0645 \u0639\u06A9\u0633 \u0628\u06AF\u06CC\u0631\u0645\u061F", "\u041A\u043E\u043D\u0435\u0447\u043D\u043E, \u0444\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u0440\u0443\u0439\u0442\u0435!", "\u0627\u0644\u0628\u062A\u0647\u060C \u0639\u06A9\u0633 \u0628\u06AF\u06CC\u0631\u06CC\u062F!"],
      ["\u0421\u043F\u0430\u0441\u0438\u0431\u043E! \u0414\u043E \u0441\u0432\u0438\u0434\u0430\u043D\u0438\u044F!", "\u0645\u0645\u0646\u0648\u0646! \u062E\u062F\u0627\u062D\u0627\u0641\u0638!", "\u0414\u043E \u0441\u0432\u0438\u0434\u0430\u043D\u0438\u044F! \u041F\u0440\u0438\u044F\u0442\u043D\u043E\u0439 \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0438.", "\u062E\u062F\u0627\u062D\u0627\u0641\u0638! \u067E\u06CC\u0627\u062F\u0647\u200C\u0631\u0648\u06CC \u062E\u0648\u0628\u06CC \u062F\u0627\u0634\u062A\u0647 \u0628\u0627\u0634\u06CC\u062F."]
    ]
  ),
  guide_white_gold_cathedral: dlg(
    [["\u0417\u0434\u0440\u0430\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435! \u042F \u0433\u0438\u0434.", "\u0633\u0644\u0627\u0645! \u0645\u0646 \u0631\u0627\u0647\u0646\u0645\u0627 \u0647\u0633\u062A\u0645."], ["\u042D\u0442\u043E \u0431\u0435\u043B\u043E-\u0437\u043E\u043B\u043E\u0442\u043E\u0439 \u0441\u043E\u0431\u043E\u0440.", "\u0627\u06CC\u0646 \u06A9\u0644\u06CC\u0633\u0627\u06CC \u062C\u0627\u0645\u0639 \u0633\u0641\u06CC\u062F \u0648 \u0637\u0644\u0627\u06CC\u06CC \u0627\u0633\u062A."]],
    [
      ["\u041F\u043E\u0447\u0435\u043C\u0443 \u043E\u043D \u0437\u043E\u043B\u043E\u0442\u043E\u0439?", "\u0686\u0631\u0627 \u0637\u0644\u0627\u06CC\u06CC \u0627\u0633\u062A\u061F", "\u041A\u0443\u043F\u043E\u043B\u0430 \u0437\u043E\u043B\u043E\u0442\u044B\u0435.", "\u06AF\u0646\u0628\u062F\u0647\u0627 \u0637\u0644\u0627\u06CC\u06CC \u0647\u0633\u062A\u0646\u062F."],
      ["\u041C\u043E\u0436\u043D\u043E \u0444\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u0440\u043E\u0432\u0430\u0442\u044C?", "\u0645\u06CC\u200C\u062A\u0648\u0627\u0646\u0645 \u0639\u06A9\u0633 \u0628\u06AF\u06CC\u0631\u0645\u061F", "\u041A\u043E\u043D\u0435\u0447\u043D\u043E, \u0444\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u0440\u0443\u0439\u0442\u0435!", "\u0627\u0644\u0628\u062A\u0647\u060C \u0639\u06A9\u0633 \u0628\u06AF\u06CC\u0631\u06CC\u062F!"],
      ["\u0421\u043F\u0430\u0441\u0438\u0431\u043E! \u0414\u043E \u0441\u0432\u0438\u0434\u0430\u043D\u0438\u044F!", "\u0645\u0645\u0646\u0648\u0646! \u062E\u062F\u0627\u062D\u0627\u0641\u0638!", "\u0414\u043E \u0441\u0432\u0438\u0434\u0430\u043D\u0438\u044F! \u041F\u0440\u0438\u044F\u0442\u043D\u043E\u0439 \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0438.", "\u062E\u062F\u0627\u062D\u0627\u0641\u0638! \u067E\u06CC\u0627\u062F\u0647\u200C\u0631\u0648\u06CC \u062E\u0648\u0628\u06CC \u062F\u0627\u0634\u062A\u0647 \u0628\u0627\u0634\u06CC\u062F."]
    ]
  ),
  guide_monument_of_valor: dlg(
    [["\u0417\u0434\u0440\u0430\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435! \u042F \u0433\u0438\u0434.", "\u0633\u0644\u0627\u0645! \u0645\u0646 \u0631\u0627\u0647\u0646\u0645\u0627 \u0647\u0633\u062A\u0645."], ["\u042D\u0442\u043E \u043F\u0430\u043C\u044F\u0442\u043D\u0438\u043A \u0433\u0435\u0440\u043E\u044F\u043C.", "\u0627\u06CC\u0646 \u0628\u0646\u0627\u06CC \u06CC\u0627\u062F\u0628\u0648\u062F \u0642\u0647\u0631\u0645\u0627\u0646\u0627\u0646 \u0627\u0633\u062A."]],
    [
      ["\u0427\u0442\u043E \u0442\u0430\u043C \u0433\u043E\u0440\u0438\u0442?", "\u0622\u0646\u062C\u0627 \u0686\u0647 \u0686\u06CC\u0632\u06CC \u0645\u06CC\u200C\u0633\u0648\u0632\u062F\u061F", "\u042D\u0442\u043E \u0432\u0435\u0447\u043D\u044B\u0439 \u043E\u0433\u043E\u043D\u044C.", "\u0627\u06CC\u0646 \u0634\u0639\u0644\u0647\u200C\u06CC \u062C\u0627\u0648\u06CC\u062F\u0627\u0646 \u0627\u0633\u062A."],
      ["\u041C\u043E\u0436\u043D\u043E \u0444\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u0440\u043E\u0432\u0430\u0442\u044C?", "\u0645\u06CC\u200C\u062A\u0648\u0627\u0646\u0645 \u0639\u06A9\u0633 \u0628\u06AF\u06CC\u0631\u0645\u061F", "\u041A\u043E\u043D\u0435\u0447\u043D\u043E, \u0444\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u0440\u0443\u0439\u0442\u0435!", "\u0627\u0644\u0628\u062A\u0647\u060C \u0639\u06A9\u0633 \u0628\u06AF\u06CC\u0631\u06CC\u062F!"],
      ["\u0421\u043F\u0430\u0441\u0438\u0431\u043E! \u0414\u043E \u0441\u0432\u0438\u0434\u0430\u043D\u0438\u044F!", "\u0645\u0645\u0646\u0648\u0646! \u062E\u062F\u0627\u062D\u0627\u0641\u0638!", "\u0414\u043E \u0441\u0432\u0438\u0434\u0430\u043D\u0438\u044F! \u041F\u0440\u0438\u044F\u0442\u043D\u043E\u0439 \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0438.", "\u062E\u062F\u0627\u062D\u0627\u0641\u0638! \u067E\u06CC\u0627\u062F\u0647\u200C\u0631\u0648\u06CC \u062E\u0648\u0628\u06CC \u062F\u0627\u0634\u062A\u0647 \u0628\u0627\u0634\u06CC\u062F."]
    ]
  )
};
var SPEAKER_TITLES = {
  info_desk: "\u0418\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F",
  hosp_rec_1: "\u0420\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0442\u0443\u0440\u0430",
  hosp_hall_nurse_1: "\u041C\u0435\u0434\u0441\u0435\u0441\u0442\u0440\u0430",
  dentist_1: "\u0421\u0442\u043E\u043C\u0430\u0442\u043E\u043B\u043E\u0433",
  ophth_doc_1: "\u041E\u0444\u0442\u0430\u043B\u044C\u043C\u043E\u043B\u043E\u0433",
  lab_tech_1: "\u041B\u0430\u0431\u043E\u0440\u0430\u0442\u043E\u0440\u0438\u044F",
  hosp_pharm_1: "\u0411\u043E\u043B\u044C\u043D\u0438\u0447\u043D\u0430\u044F \u0430\u043F\u0442\u0435\u043A\u0430",
  ent_doc_1: "\u041B\u041E\u0420-\u0432\u0440\u0430\u0447",
  physio_doc_1: "\u0424\u0438\u0437\u0438\u043E\u0442\u0435\u0440\u0430\u043F\u0438\u044F",
  or_surgeon_1: "\u0425\u0438\u0440\u0443\u0440\u0433",
  gp_doc_1: "\u0422\u0435\u0440\u0430\u043F\u0435\u0432\u0442",
  gov_clerk_1: "\u041E\u043A\u043D\u043E \u043E\u0431\u0441\u043B\u0443\u0436\u0438\u0432\u0430\u043D\u0438\u044F",
  gov_office_0: "\u041F\u0430\u0441\u043F\u043E\u0440\u0442\u043D\u044B\u0439 \u0441\u0442\u043E\u043B",
  gov_office_1: "\u0417\u0410\u0413\u0421",
  gov_office_2: "\u041A\u0430\u0434\u0430\u0441\u0442\u0440",
  gov_office_3: "\u0421\u043E\u0446\u0437\u0430\u0449\u0438\u0442\u0430",
  pol_duty_1: "\u0414\u0435\u0436\u0443\u0440\u043D\u044B\u0439",
  pol_chief: "\u041D\u0430\u0447\u0430\u043B\u044C\u043D\u0438\u043A \u043F\u043E\u043B\u0438\u0446\u0438\u0438",
  uni_prof_phys: "\u041F\u0440\u043E\u0444\u0435\u0441\u0441\u043E\u0440 \u0444\u0438\u0437\u0438\u043A\u0438",
  uni_prof_eng: "\u0420\u043E\u0431\u043E\u0442\u043E\u0442\u0435\u0445\u043D\u0438\u043A\u0430",
  uni_stu_cs_0_0: "\u0421\u0442\u0443\u0434\u0435\u043D\u0442",
  uni_prof_arch: "\u0410\u0440\u0445\u0438\u0442\u0435\u043A\u0442\u0443\u0440\u0430",
  uni_chem_prof: "\u0425\u0438\u043C\u0438\u044F",
  uni_bio_prof: "\u0411\u0438\u043E\u043B\u043E\u0433\u0438\u044F",
  uni_rector: "\u0420\u0435\u043A\u0442\u043E\u0440",
  uni_dean_1: "\u0414\u0435\u043A\u0430\u043D\u0430\u0442",
  uni_lib_stu_0: "\u0411\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0430",
  fact_w1: "1. \u0420\u0435\u0437\u043A\u0430 \u043C\u0435\u0442\u0430\u043B\u043B\u0430",
  fact_w3: "2. \u0428\u0442\u0430\u043C\u043F\u043E\u0432\u043A\u0430",
  fact_w5: "3. \u0421\u0432\u0430\u0440\u043A\u0430",
  fact_w7: "4. \u0421\u0431\u043E\u0440\u043A\u0430 \u043A\u0443\u0437\u043E\u0432\u0430",
  fact_w9: "5. \u041F\u043E\u043A\u0440\u0430\u0441\u043A\u0430",
  fact_w10: "6. \u0414\u0432\u0438\u0433\u0430\u0442\u0435\u043B\u044C",
  fact_w12: "7. \u0423\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430 \u0434\u0432\u0438\u0433\u0430\u0442\u0435\u043B\u044F",
  fact_w15: "8. \u0413\u043B\u0430\u0432\u043D\u044B\u0439 \u043A\u043E\u043D\u0432\u0435\u0439\u0435\u0440",
  fact_qc_1: "9. \u041A\u043E\u043D\u0442\u0440\u043E\u043B\u044C \u043A\u0430\u0447\u0435\u0441\u0442\u0432\u0430",
  const_w1: "\u0421\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C",
  shoveler: "\u0423\u0431\u043E\u0440\u043A\u0430 \u0441\u043D\u0435\u0433\u0430",
  guide_grand_plaza: "\u0411\u043E\u043B\u044C\u0448\u0430\u044F \u043F\u043B\u043E\u0449\u0430\u0434\u044C",
  guide_multi_domed_cathedral: "\u041C\u043D\u043E\u0433\u043E\u043A\u0443\u043F\u043E\u043B\u044C\u043D\u044B\u0439 \u0441\u043E\u0431\u043E\u0440",
  guide_fortified_citadel: "\u041A\u0440\u0435\u043F\u043E\u0441\u0442\u044C",
  guide_grand_opera_house: "\u041E\u043F\u0435\u0440\u043D\u044B\u0439 \u0442\u0435\u0430\u0442\u0440",
  guide_canalside_mosaic_church: "\u0426\u0435\u0440\u043A\u043E\u0432\u044C \u0443 \u043A\u0430\u043D\u0430\u043B\u0430",
  guide_imperial_fountain_palace: "\u0414\u0432\u043E\u0440\u0435\u0446 \u0441 \u0444\u043E\u043D\u0442\u0430\u043D\u0430\u043C\u0438",
  guide_grand_art_museum: "\u0425\u0443\u0434\u043E\u0436\u0435\u0441\u0442\u0432\u0435\u043D\u043D\u044B\u0439 \u043C\u0443\u0437\u0435\u0439",
  guide_skyline_academy_tower: "\u0423\u043D\u0438\u0432\u0435\u0440\u0441\u0438\u0442\u0435\u0442\u0441\u043A\u0430\u044F \u0431\u0430\u0448\u043D\u044F",
  guide_white_gold_cathedral: "\u0411\u0435\u043B\u043E-\u0437\u043E\u043B\u043E\u0442\u043E\u0439 \u0441\u043E\u0431\u043E\u0440",
  guide_monument_of_valor: "\u041F\u0430\u043C\u044F\u0442\u043D\u0438\u043A \u0433\u0435\u0440\u043E\u044F\u043C"
};
function speakerTitle(npcId) {
  return SPEAKER_TITLES[DIALOGUE_ALIASES[npcId] ?? npcId] ?? "";
}
Object.assign(DIALOGUES, TREES);
for (const [id, lines] of Object.entries(FOLLOW)) {
  const first = DIALOGUES[id]?.choices[0];
  if (!first) continue;
  const [a, b, a2] = lines.map((line) => {
    const [ru = "", fa = "", rr = "", rf = ""] = line.split("|");
    return { ru, fa, reply: [{ ru: rr, fa: rf }] };
  });
  a.next = [a2];
  first.next = [a, b];
}
var step = (line) => {
  const [ru = "", fa = "", rr = "", rf = ""] = line.split("|");
  return { ru, fa, reply: [{ ru: rr, fa: rf }] };
};
for (const [id, lines] of Object.entries(MORE)) {
  lines.forEach((line, i) => {
    const choice = DIALOGUES[id]?.choices[i + 1];
    if (choice && line) choice.next = [step(line)];
  });
}
var leaves = /* @__PURE__ */ new Set();
var collect = (list) => list.forEach((c2) => c2.next ? collect(c2.next) : leaves.add(c2));
Object.values(DIALOGUES).forEach((d) => collect(d.choices));
leaves.forEach((c2) => {
  if (/до свидания|пока!/i.test(c2.ru)) return;
  c2.next = [{ ru: "\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435, \u043F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430.", fa: "\u0644\u0637\u0641\u0627\u064B \u062A\u06A9\u0631\u0627\u0631 \u06A9\u0646\u06CC\u062F.", reply: c2.reply }];
  if (!/спасибо/i.test(c2.ru)) {
    c2.next.push({ ru: "\u0411\u043E\u043B\u044C\u0448\u043E\u0435 \u0441\u043F\u0430\u0441\u0438\u0431\u043E!", fa: "\u062E\u06CC\u0644\u06CC \u0645\u0645\u0646\u0648\u0646!", reply: [{ ru: "\u041F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430!", fa: "\u062E\u0648\u0627\u0647\u0634 \u0645\u06CC\u200C\u06A9\u0646\u0645!" }] });
  }
});
for (const [id, s] of Object.entries(STORIES)) {
  const guide = DIALOGUES[id];
  if (!guide) continue;
  const asks = ["\u0420\u0430\u0441\u0441\u043A\u0430\u0436\u0438\u0442\u0435 \u0438\u0441\u0442\u043E\u0440\u0438\u044E!|\u062F\u0627\u0633\u062A\u0627\u0646\u0634 \u0631\u0627 \u0628\u06AF\u0648\u06CC\u06CC\u062F!", "\u0427\u0442\u043E \u0431\u044B\u043B\u043E \u043F\u043E\u0442\u043E\u043C?|\u0628\u0639\u062F\u0634 \u0686\u0647 \u0634\u062F\u061F", "\u0427\u0442\u043E \u0435\u0449\u0451 \u0438\u043D\u0442\u0435\u0440\u0435\u0441\u043D\u043E?|\u062F\u06CC\u06AF\u0631 \u0686\u0647 \u0686\u06CC\u0632 \u062C\u0627\u0644\u0628\u06CC \u062F\u0627\u0631\u062F\u061F"];
  let next;
  for (let i = 2; i >= 0; i--) {
    const c2 = step(`${asks[i]}|${s.ru[i]}`);
    c2.next = next;
    next = [c2];
  }
  DIALOGUES[id] = { ...guide, story: s, choices: [...next ?? [], ...guide.choices.slice(0, 2)] };
}

// src/systems/avatars.ts
function hash(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619) >>> 0;
  return h >>> 0;
}
function avatarKindFor(id) {
  if (id === "player") return "player";
  if (id.startsWith("guide_")) return "guide";
  if (id.startsWith("pol_")) return "police";
  if (/^(hosp_|dentist|ophth|lab_|ent_|physio|or_|gp_)/.test(id)) return "medical";
  if (/^(fact_|const_|shoveler)/.test(id)) return "worker";
  if (id.startsWith("uni_")) return "prof";
  if (id.startsWith("gov_") || id === "info_desk") return "clerk";
  return "shop";
}
var SKIN = ["#f2c9a5", "#e6b48c", "#d49b72", "#b97f58", "#f6d6b8"];
var HAIR = ["#2b1d14", "#4a2f1d", "#17120f", "#6b4a2b", "#8a8f98", "#a5522a"];
var SHOP_COL = ["#2c4a86", "#1f7a6d", "#a1432f", "#6a3f9a", "#c07a1c", "#2b6f9e"];
var BG = {
  shop: ["#cfe0fb", "#8fb0ee"],
  medical: ["#d7f1ee", "#8fd0c7"],
  police: ["#d6dcea", "#8c9bbd"],
  worker: ["#ffe6c4", "#f1b46a"],
  prof: ["#e6dcf6", "#b7a0e0"],
  clerk: ["#dfe9d6", "#a6c28e"],
  guide: ["#ffd9d2", "#ee9f8f"],
  player: ["#cfeaf2", "#7fc1d6"]
};
function avatarSvg(id, kind = avatarKindFor(id)) {
  const h = hash(id);
  const skin = SKIN[h % SKIN.length];
  const hair = kind === "player" ? "#1d1612" : HAIR[(h >> 3) % HAIR.length];
  const female = kind !== "player" && kind !== "police" && (h >> 7 & 3) === 0;
  const accent = SHOP_COL[(h >> 5) % SHOP_COL.length];
  const [bg0, bg1] = BG[kind];
  const gid = `ag${h.toString(36)}${kind}`;
  let body = "";
  let hat = "";
  let extra = "";
  switch (kind) {
    case "medical":
      body = `<path d="M8 100 Q8 70 50 68 Q92 70 92 100Z" fill="#f7fafc"/><path d="M40 69 L50 86 L60 69Z" fill="#3aa6a0"/>
        <rect x="64" y="80" width="9" height="3" rx="1.5" fill="#3aa6a0"/><rect x="67" y="77" width="3" height="9" rx="1.5" fill="#3aa6a0"/>`;
      extra = `<circle cx="30" cy="84" r="3.2" fill="none" stroke="#6b7a89" stroke-width="1.6"/><path d="M30 80 Q34 66 44 70" fill="none" stroke="#6b7a89" stroke-width="1.6"/>`;
      break;
    case "police":
      body = `<path d="M8 100 Q8 70 50 68 Q92 70 92 100Z" fill="#1f2f4f"/><path d="M42 69 L50 80 L58 69Z" fill="#e9eef5"/>
        <path d="M63 78 l4 -2 l4 2 v5 q0 4 -4 6 q-4 -2 -4 -6z" fill="#e7b65b"/>`;
      hat = `<path d="M26 34 Q26 16 50 16 Q74 16 74 34Z" fill="#1f2f4f"/><rect x="22" y="31" width="56" height="7" rx="3.5" fill="#15203a"/><circle cx="50" cy="26" r="3.4" fill="#e7b65b"/>`;
      break;
    case "worker":
      body = `<path d="M8 100 Q8 70 50 68 Q92 70 92 100Z" fill="#f08a24"/><rect x="26" y="70" width="6" height="30" fill="#ffe3a6"/><rect x="68" y="70" width="6" height="30" fill="#ffe3a6"/>`;
      hat = `<path d="M25 36 Q25 12 50 12 Q75 12 75 36Z" fill="#ffd23a"/><rect x="20" y="33" width="60" height="7" rx="3.5" fill="#f2b705"/><rect x="46" y="12" width="8" height="12" rx="2" fill="#f2b705"/>`;
      break;
    case "prof":
      body = `<path d="M8 100 Q8 70 50 68 Q92 70 92 100Z" fill="#4a3c63"/><path d="M40 69 L50 90 L60 69Z" fill="#f2efe8"/><path d="M48 76 L52 76 L53 92 L50 96 L47 92Z" fill="#a1432f"/>`;
      extra = `<g fill="none" stroke="#2b2438" stroke-width="2"><circle cx="40" cy="46" r="7.5"/><circle cx="60" cy="46" r="7.5"/><path d="M47.5 46 H52.5"/></g>`;
      break;
    case "clerk":
      body = `<path d="M8 100 Q8 70 50 68 Q92 70 92 100Z" fill="#f1f4f8"/><path d="M42 69 L50 76 L58 69Z" fill="#d7dee8"/><path d="M48 76 L52 76 L54 94 L50 98 L46 94Z" fill="${accent}"/>`;
      break;
    case "guide":
      body = `<path d="M8 100 Q8 70 50 68 Q92 70 92 100Z" fill="#d6483a"/><path d="M34 69 Q50 86 66 69 L66 76 Q50 92 34 76Z" fill="#ffd23a"/>`;
      hat = `<path d="M27 32 Q27 16 50 16 Q73 16 73 32Z" fill="#d6483a"/><rect x="23" y="30" width="54" height="6" rx="3" fill="#ffd23a"/>`;
      break;
    case "player":
      body = `<path d="M8 100 Q8 70 50 68 Q92 70 92 100Z" fill="#cfd3d9"/><path d="M36 69 Q50 80 64 69 L62 78 Q50 86 38 78Z" fill="#aeb4bd"/>`;
      break;
    default:
      body = `<path d="M8 100 Q8 70 50 68 Q92 70 92 100Z" fill="#f4f1ea"/><path d="M30 76 Q50 70 70 76 L72 100 H28Z" fill="${accent}"/><circle cx="50" cy="88" r="4" fill="#fff" opacity=".85"/>`;
  }
  const hairBack = female && !hat ? `<path d="M26 44 Q22 80 32 82 L32 50Z M74 44 Q78 80 68 82 L68 50Z" fill="${hair}"/>` : "";
  const hairTop = hat ? "" : kind === "player" || !female ? `<path d="M27 44 Q24 18 50 17 Q76 18 73 44 Q70 30 58 28 Q44 34 34 30 Q28 34 27 44Z" fill="${hair}"/>` : `<path d="M26 46 Q22 14 50 14 Q78 14 74 46 Q70 28 50 26 Q30 28 26 46Z" fill="${hair}"/>`;
  const smile = `<path d="M42 58 Q50 65 58 58" fill="none" stroke="#7a3a2a" stroke-width="2.2" stroke-linecap="round"/>`;
  const brow = `<path d="M34 39 Q40 36 45 39 M55 39 Q60 36 66 39" fill="none" stroke="${hair}" stroke-width="2.2" stroke-linecap="round"/>`;
  return `<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
<defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${bg0}"/><stop offset="1" stop-color="${bg1}"/></linearGradient></defs>
<rect width="100" height="100" fill="url(#${gid})"/>
${hairBack}${body}
<rect x="44" y="58" width="12" height="14" rx="5" fill="${skin}"/>
<ellipse cx="27.5" cy="48" rx="3.6" ry="5.4" fill="${skin}"/><ellipse cx="72.5" cy="48" rx="3.6" ry="5.4" fill="${skin}"/>
<ellipse cx="50" cy="46" rx="22" ry="25" fill="${skin}"/>
${hairTop}${hat}
<ellipse cx="40" cy="47" rx="3" ry="3.8" fill="#1b2533"/><ellipse cx="60" cy="47" rx="3" ry="3.8" fill="#1b2533"/>
<circle cx="41" cy="45.6" r="1.1" fill="#fff"/><circle cx="61" cy="45.6" r="1.1" fill="#fff"/>
${brow}
<ellipse cx="33.5" cy="56" rx="4" ry="2.6" fill="#ff8f8f" opacity=".35"/><ellipse cx="66.5" cy="56" rx="4" ry="2.6" fill="#ff8f8f" opacity=".35"/>
${smile}${extra}
</svg>`;
}
function tagIcon(kind) {
  switch (kind) {
    case "medical":
      return "\u271A";
    case "police":
      return "\u2605";
    case "worker":
      return "\u2699";
    case "prof":
      return "\u270E";
    case "clerk":
      return "\u2630";
    case "guide":
      return "\u2691";
    case "player":
      return "\u263A";
    default:
      return "\u{1F6CD}";
  }
}

// src/systems/choiceRing.ts
function iconFor(ru, index) {
  const t = ru.toLowerCase();
  const rules = [
    [/привет|здравств|добрый|доброе/, "\u{1F44B}"],
    [/до свидания|пока|удачи/, "\u{1F44B}"],
    [/спасибо|благодар/, "\u{1F64F}"],
    [/сколько|цен|стоит|руб|дорог|дешев|оплат|скидк|карт/, "\u{1F4B0}"],
    [/куп|возьму|беру|нужн|хочу|покаж|можно/, "\u{1F6D2}"],
    [/где|как пройти|куда|найти|дорог/, "\u{1F9ED}"],
    [/болит|боль|температур|кашл|врач|лечи|здоров|таблет|лекарств/, "\u{1F48A}"],
    [/красив|милый|нрав|отличн|прекрасн|класс|здорово|замечательн|вкусн/, "\u2764\uFE0F"],
    [/\bчто\b|\bкак\b|почему|зачем|когда|какой|какая|какие|расскаж|интересно|\?/, "\u2753"],
    [/да,|^да\b|конечно|хорошо|согласен|ладно|понятно/, "\u{1F44D}"],
    [/нет|не надо|не нужно|не могу/, "\u270B"],
    [/учу|учусь|студент|урок|язык|русск/, "\u{1F4DA}"],
    [/документ|паспорт|справк|заявлен|виза/, "\u{1F4C4}"]
  ];
  for (const [re, ico] of rules) if (re.test(t)) return ico;
  return ["\u{1F4AC}", "\u{1F642}", "\u2728", "\u{1F50E}"][index % 4];
}
function kindFor(ru) {
  const t = ru.toLowerCase();
  if (/до свидания|пока!/.test(t)) return ["#f1f0f6", "#d6d3e4", "#6b6490"];
  if (/сколько|скидк|карт|наличн|куп|беру|нужн|кредит/.test(t)) return ["#eafbe7", "#bfe9bd", "#2f8a3e"];
  if (t.includes("?")) return ["#eaf5ff", "#bcdcfb", "#1d6fc0"];
  if (/спасибо|пожалуйста|здравств/.test(t)) return ["#fff6dc", "#ffdf94", "#b97800"];
  return ["#fff0ec", "#ffcabc", "#c4503a"];
}
var CSS3 = `
.cring{position:fixed;left:0;top:0;z-index:25;pointer-events:none;visibility:hidden;will-change:transform}
.cring.on{visibility:visible}
.cring-in{position:relative;width:100%;height:100%}
.cring.on .cring-in{animation:cringIn .42s cubic-bezier(.2,.9,.3,1.15) both}
.cring.out .cring-in{animation:cringOut .3s ease-in both}
@keyframes cringIn{from{opacity:0;transform:scale(.6) translateY(14px)}to{opacity:1;transform:none}}
@keyframes cringOut{to{opacity:0;transform:scale(1.14) translateY(-8px)}}
.cring-s{position:absolute;inset:0;pointer-events:none;opacity:0;
  transform:translate(calc(var(--dx)*-.45px),calc(var(--dy)*-.45px)) scale(.7);
  transition:transform .22s cubic-bezier(.2,.9,.3,1.2),opacity .2s ease,filter .2s ease}
.cring.on .cring-s{opacity:1;transform:none;transition-delay:calc(var(--i)*70ms + 60ms),calc(var(--i)*70ms + 60ms),0s}
.cring.on .cring-s:hover,.cring.on .cring-s:focus-within{transform:translate(calc(var(--dx)*.05px),calc(var(--dy)*.05px)) scale(1.04);transition-delay:0s}
.cring.out .cring-s{opacity:0;transition:opacity .25s ease,transform .25s ease;transition-delay:0s}
.cring.out .cring-s.pk{opacity:1;transform:translate(calc(var(--dx)*.1px),calc(var(--dy)*.1px)) scale(1.1);filter:drop-shadow(0 0 10px rgba(255,196,64,.95))}
.cring-s svg{position:absolute;inset:0;overflow:visible;filter:drop-shadow(0 6px 10px rgba(14,22,34,.32))}
.cring-s path{pointer-events:auto;cursor:pointer;stroke:#fff;stroke-width:4;stroke-linejoin:round;transition:fill .15s ease,stroke .15s ease;
  -webkit-tap-highlight-color:transparent;touch-action:manipulation}
.cring-s:hover path,.cring-s path:focus-visible{stroke:#ffb520;stroke-width:5;outline:none}
.cring-s path:active,.cring-s.pk path{stroke:#ffb520;stroke-width:6}
.cring-lab{position:absolute;transform:translate(-50%,-50%);text-align:center;pointer-events:none;color:#16264a;
  font-family:'Segoe UI',Roboto,'DejaVu Sans',system-ui,sans-serif}
.cring-lab b{display:block;font-weight:800;line-height:1.2}
.cring-lab i{display:none;font-style:normal;font-weight:500;color:#4a5f7c;margin-top:3px;line-height:1.5;
  font-family:Vazirmatn,'Noto Naskh Arabic','Noto Sans Arabic',Tahoma,'Segoe UI','DejaVu Sans',sans-serif}
.cring.tr .cring-lab i{display:block}
.cring-num{position:absolute;transform:translate(-50%,-50%);pointer-events:none;border-radius:50%;
  background:var(--a);color:#fff;font:800 12px/1 system-ui,sans-serif;display:grid;place-items:center;
  box-shadow:0 2px 4px rgba(10,20,50,.35),0 0 0 2px #fdf6ea}
.cring-ico{width:1.55em;height:1.55em;border-radius:50%;background:#fff;display:grid;place-items:center;border:2px solid var(--a);box-sizing:content-box;position:absolute;transform:translate(-50%,-50%);pointer-events:none;line-height:1;
  filter:drop-shadow(0 2px 2px rgba(0,0,0,.2))}
.cring-hub{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);border-radius:50%;pointer-events:none;
  background:radial-gradient(circle at 35% 30%,#2b4f9c,#13264f 70%);box-shadow:0 4px 12px rgba(8,16,40,.5),inset 0 0 0 3px rgba(255,255,255,.12);
  display:grid;place-items:center;color:#f6e7c1}
.cring.on .cring-hub{animation:cringHub 2.4s ease-in-out infinite}
@keyframes cringHub{50%{box-shadow:0 4px 12px rgba(8,16,40,.5),inset 0 0 0 3px rgba(255,255,255,.12),0 0 0 6px rgba(242,183,59,.28)}}
@media (hover:none){.cring-num{opacity:.95}}
@media (prefers-reduced-motion:reduce){.cring.on .cring-in,.cring.out .cring-in{animation:none}.cring-s,.cring.on .cring-s{transition:none}.cring.on .cring-hub{animation:none}}
`;
var NS = "http://www.w3.org/2000/svg";
var PICK_MS = 380;
var ChoiceRing = class {
  constructor(parent) {
    this.size = 280;
    this.choices = [];
    this.onPick = null;
    this.pickTimer = 0;
    this.rect = null;
    this.keyHandler = (e) => {
      if (!this.isOpen) return;
      const n = Number(e.key);
      if (n >= 1 && n <= this.choices.length) {
        e.preventDefault();
        this.pick(n - 1);
      }
    };
    if (!document.getElementById("cring-style")) {
      const s = document.createElement("style");
      s.id = "cring-style";
      s.textContent = CSS3;
      document.head.appendChild(s);
    }
    this.root = document.createElement("div");
    this.root.className = "cring";
    this.inner = document.createElement("div");
    this.inner.className = "cring-in";
    this.root.appendChild(this.inner);
    parent.appendChild(this.root);
    window.addEventListener("keydown", this.keyHandler);
  }
  get isOpen() {
    return this.root.classList.contains("on") && !this.root.classList.contains("out");
  }
  /** Screen rectangle currently covered by the ring (null when hidden). */
  get area() {
    return this.isOpen ? this.rect : null;
  }
  get diameter() {
    return this.size;
  }
  pick(i) {
    const cb = this.onPick;
    if (!cb || this.root.classList.contains("out")) return;
    this.onPick = null;
    this.root.classList.add("out");
    this.inner.querySelectorAll(".cring-s")[i]?.classList.add("pk");
    window.clearTimeout(this.pickTimer);
    this.pickTimer = window.setTimeout(() => {
      this.finishHide();
      cb(i);
    }, PICK_MS);
  }
  /** `maxDiameter` lets the caller shrink the ring on short screens. */
  show(choices, onPick, maxDiameter = 260) {
    window.clearTimeout(this.pickTimer);
    this.root.classList.remove("out");
    this.choices = choices;
    this.onPick = onPick;
    const n4 = choices.length > 3;
    const W = window.innerWidth;
    const H = window.innerHeight;
    const R1 = Math.max(70, Math.min(140, Math.min(W, H) * (n4 ? 0.36 : 0.3), maxDiameter / 2));
    const R0 = R1 * 0.3;
    const rm = (R0 + R1) / 2 + R1 * 0.02;
    this.size = R1 * 2;
    this.root.style.width = this.root.style.height = `${this.size}px`;
    this.inner.replaceChildren();
    const n = choices.length;
    const step2 = Math.PI * 2 / n;
    const gap = 0.06;
    const compact = R1 < 100;
    const labW = (R1 - R0) * (n <= 3 ? 1.35 : 1.15);
    const fsRu = compact ? 11.5 : R1 >= 118 ? 14.5 : 13;
    const fsTr = compact ? 10 : R1 >= 118 ? 12 : 11;
    const badge = compact ? 18 : 22;
    const icoSize = compact ? 16 : 22;
    const pt = (r, a) => `${(r * Math.cos(a)).toFixed(2)} ${(r * Math.sin(a)).toFixed(2)}`;
    const at = (r, a) => [R1 + r * Math.cos(a), R1 + r * Math.sin(a)];
    choices.forEach((c2, i) => {
      const mid = -Math.PI / 2 + i * step2;
      const a0 = mid - step2 / 2 + gap;
      const a1 = mid + step2 / 2 - gap;
      const large = a1 - a0 > Math.PI ? 1 : 0;
      const slice = document.createElement("div");
      slice.className = "cring-s";
      slice.tabIndex=0; slice.setAttribute("role","button");slice.setAttribute("aria-label",c2.ru);
      slice.onclick=()=>this.pick(i);
      slice.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();this.pick(i)}};
      slice.style.setProperty("--i", String(i));
      slice.style.setProperty("--dx", (Math.cos(mid) * 10).toFixed(1));
      slice.style.setProperty("--dy", (Math.sin(mid) * 10).toFixed(1));
      const svg = document.createElementNS(NS, "svg");
      svg.setAttribute("viewBox", `${-R1} ${-R1} ${R1 * 2} ${R1 * 2}`);
      const path = document.createElementNS(NS, "path");
      path.setAttribute(
        "d",
        `M ${pt(R1, a0)} A ${R1} ${R1} 0 ${large} 1 ${pt(R1, a1)} L ${pt(R0, a1)} A ${R0} ${R0} 0 ${large} 0 ${pt(R0, a0)} Z`
      );
      path.setAttribute("tabindex", "0");
      path.setAttribute("role", "button");
      path.setAttribute("aria-label", c2.ru);
      path.addEventListener("click", () => this.pick(i));
      path.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          this.pick(i);
        }
      });
      const [top, bottom, accent] = kindFor(c2.ru);
      slice.style.setProperty("--a", accent);
      const grad = document.createElementNS(NS, "linearGradient");
      grad.id = `cring-g${i}`;
      grad.setAttribute("x2", "0");
      grad.setAttribute("y2", "1");
      for (const [o, col] of [["0", top], ["1", bottom]]) {
        const stop = document.createElementNS(NS, "stop");
        stop.setAttribute("offset", o);
        stop.setAttribute("stop-color", col);
        grad.appendChild(stop);
      }
      path.style.fill = `url(#cring-g${i})`;
      svg.append(grad, path);
      slice.appendChild(svg);
      const lab = document.createElement("div");
      lab.className = "cring-lab";
      lab.style.width = `${labW}px`;
      const [lx, ly] = at(rm, mid);
      lab.style.left = `${lx}px`;
      lab.style.top = `${ly}px`;
      const b = document.createElement("b");
      b.textContent = c2.ru;
      b.style.fontSize = `${fsRu}px`;
      const t = document.createElement("i");
      t.textContent = c2.tr;
      t.style.fontSize = `${fsTr}px`;
      t.dir = direction(cityLanguage);
      lab.append(b, t);
      slice.appendChild(lab);
      const num = document.createElement("div");
      num.className = "cring-num";
      num.textContent = String(i + 1);
      num.style.width = num.style.height = `${badge}px`;
      num.style.fontSize = `${compact ? 11 : 12.5}px`;
      const [nx, ny] = at(R1 - badge * 0.95, mid - step2 / 2 + (compact ? 0.3 : 0.26));
      num.style.left = `${nx}px`;
      num.style.top = `${ny}px`;
      slice.appendChild(num);
      const ico = document.createElement("div");
      ico.className = "cring-ico";
      ico.textContent = iconFor(c2.ru, i);
      ico.style.fontSize = `${icoSize}px`;
      const [ix, iy] = at(R1 - icoSize * 0.3, mid + step2 / 2 - (compact ? 0.32 : 0.27));
      ico.style.left = `${ix}px`;
      ico.style.top = `${iy}px`;
      slice.appendChild(ico);
      this.inner.appendChild(slice);
    });
    const hub = document.createElement("div");
    hub.className = "cring-hub";
    hub.textContent = "\u{1F4AC}";
    hub.style.width = hub.style.height = `${R0 * 1.7}px`;
    hub.style.fontSize = `${R0 * 0.8}px`;
    this.inner.appendChild(hub);
    this.root.classList.remove("tr");
    this.root.classList.remove("on");
    void this.root.offsetWidth;
    this.root.classList.add("on");
  }
  setTranslation(on) {
    this.root.classList.toggle("tr", on);
  }
  finishHide() {
    this.root.classList.remove("on", "out");
    this.onPick = null;
    this.rect = null;
  }
  hide() {
    window.clearTimeout(this.pickTimer);
    this.finishHide();
  }
  /** Centre the ring above a point (screen px), keeping it between `topSafe` and `bottomLimit`. */
  placeAbove(ax, ay, topSafe = 76, bottomLimit = window.innerHeight - 6) {
    const W = window.innerWidth;
    const s = this.size;
    let cx = ax;
    let cy = ay - s / 2 - 10;
    cx = Math.max(s / 2 + 6, Math.min(W - s / 2 - 6, cx));
    cy = Math.min(cy, bottomLimit - s / 2);
    cy = Math.max(cy, topSafe + s / 2);
    const l = cx - s / 2;
    const t = cy - s / 2;
    this.root.style.transform = `translate3d(${Math.round(l)}px,${Math.round(t)}px,0)`;
    this.rect = { l, t, r: l + s, b: t + s };
  }
  dispose() {
    window.clearTimeout(this.pickTimer);
    window.removeEventListener("keydown", this.keyHandler);
    this.root.remove();
  }
};

// src/systems/voice.ts
var Voice = class {
  constructor(isMuted) {
    this.isMuted = isMuted;
    this.synth = typeof window !== "undefined" && "speechSynthesis" in window ? window.speechSynthesis : null;
    this.ruVoice = null;
    this.token = 0;
    this.timer = 0;
    this.unlocked = false;
    if (this.synth) {
      this.pickVoice();
      this.synth.addEventListener?.("voiceschanged", () => this.pickVoice());
    }
  }
  pickVoice() {
    const voices = this.synth?.getVoices() ?? [];
    const ru = voices.filter((v) => v.lang.toLowerCase().startsWith("ru"));
    this.ruVoice = ru.find((v) => v.localService) ?? ru[0] ?? null;
  }
  /** Call from a user tap/click once (mobile browsers require it). */
  unlock() {
    if (this.unlocked || !this.synth) return;
    this.unlocked = true;
    try {
      const u = new SpeechSynthesisUtterance(" ");
      u.volume = 0;
      this.synth.speak(u);
    } catch {
    }
  }
  get supported() {
    return !!this.synth;
  }
  cancel() {
    this.token++;
    window.clearTimeout(this.timer);
    try {
      this.synth?.cancel();
    } catch {
    }
  }
  /** Speak text, then call onDone (also when speech is unavailable or muted). */
  speak(text, opts, onDone) {
    this.cancel();
    const my = this.token;
    const fallbackMs = 700 + text.length * 62;
    let finished = false;
    const done = () => {
      if (finished || my !== this.token) return;
      finished = true;
      window.clearTimeout(this.timer);
      onDone();
    };
    if (!this.synth || this.isMuted()) {
      this.timer = window.setTimeout(done, fallbackMs);
      return;
    }
    try {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "ru-RU";
      if (this.ruVoice) u.voice = this.ruVoice;
      u.rate = opts.rate ?? 0.88;
      u.pitch = opts.pitch ?? 1;
      u.onend = done;
      u.onerror = done;
      this.synth.speak(u);
      this.timer = window.setTimeout(done, fallbackMs * 2.4 + 2500);
    } catch {
      this.timer = window.setTimeout(done, fallbackMs);
    }
  }
};
function voiceFor(id) {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = h * 31 + id.charCodeAt(i) >>> 0;
  return { pitch: 0.82 + h % 40 / 100, rate: 0.84 + (h >> 6) % 8 / 100 };
}
var PLAYER_VOICE = { pitch: 1.12, rate: 0.9 };

// src/systems/dialoguePanel.ts
var OPEN_RADIUS = 7;
var CLOSE_RADIUS = 8.6;
var STAFF_OPEN = 5.4;
var STAFF_CLOSE = 6.9;
var ENTRY_RADIUS = 3.6;
var ENTRY_CLOSE_RADIUS = 4.6;
var INSIDE_BONUS = 4;
var SWITCH_MARGIN = 1.2;
var SWITCH_MARGIN_BUSY = 3.5;
var HEAD_OFFSET_Y = 0.55;
var FALLBACK_HEAD_Y = 1.9;
var TRANSLATION_MS = 7e3;
var TYPE_MS = 24;
var BYE = {
  ru: "\u0414\u043E \u0441\u0432\u0438\u0434\u0430\u043D\u0438\u044F!",
  fa: "\u062E\u062F\u0627\u062D\u0627\u0641\u0638!",
  reply: [{ ru: "\u0414\u043E \u0441\u0432\u0438\u0434\u0430\u043D\u0438\u044F! \u0423\u0434\u0430\u0447\u0438!", fa: "\u062E\u062F\u0627\u062D\u0627\u0641\u0638! \u0645\u0648\u0641\u0642 \u0628\u0627\u0634\u06CC\u062F!" }]
};
var withBye = (list) => list.some((x) => /до свидания/i.test(x.ru)) ? list.slice(0, 4) : [...list.slice(0, 3), BYE];
var CSS4 = `
.dlg-story-btn{display:block;margin-top:5px;border:0;border-radius:12px;padding:5px 12px;background:#1d3f86;color:#fff;font:700 13px Tahoma,sans-serif;cursor:pointer;pointer-events:auto}
.dlg-story-btn[hidden]{display:none}
.dlg-words{display:flex;flex-wrap:wrap;gap:5px;align-items:center;margin-top:5px;font:700 11px/1.6 Tahoma,'Segoe UI',sans-serif;color:#7a5200}
.dlg-words:empty{display:none}
.dlg-words span{background:#ffe9ae;border-radius:9px;padding:0 6px}
@media (max-width:520px){.dlg-words span:nth-child(n+3){display:none}}
.npc-dlg{position:fixed;left:50%;bottom:var(--dock-b,18px);z-index:20;pointer-events:none;
  width:min(780px,calc(100vw - 24px - var(--dock-r,0px)));display:flex;align-items:flex-end;gap:12px;
  transform:translate(-50%,calc(100% + 40px));opacity:0;visibility:hidden;
  transition:transform .5s cubic-bezier(.2,.9,.25,1.08),opacity .3s ease,visibility 0s linear .5s}
.npc-dlg.on{transform:translate(-50%,0);opacity:1;visibility:visible;transition-delay:0s}
.npc-dlg-card{position:relative;flex:1;min-width:0;box-sizing:border-box;pointer-events:auto;cursor:pointer;
  min-height:clamp(86px,13vh,112px);padding:clamp(12px,2.2vh,18px) 46px clamp(10px,1.8vh,16px) clamp(96px,18vw,142px);
  background:linear-gradient(180deg,#fffaf0,#fbf0dc);color:#16264a;border:3px solid #fff;border-radius:30px;
  box-shadow:0 0 0 2px rgba(22,38,74,.55),0 14px 30px rgba(8,16,40,.38);
  touch-action:manipulation;-webkit-tap-highlight-color:transparent;transition:background .35s ease,box-shadow .35s ease}
.npc-dlg.you .npc-dlg-card{background:linear-gradient(180deg,#f2fbff,#dff2fa)}
.npc-dlg:not(.on) .npc-dlg-card,.npc-dlg:not(.on) .dlg-go{pointer-events:none}
.dlg-portrait{position:absolute;left:clamp(10px,1.6vw,16px);bottom:clamp(8px,1.6vh,14px);top:calc(-1 * clamp(10px,2vh,18px));
  width:clamp(68px,13vw,112px);border-radius:24px;overflow:hidden;border:3px solid #fff;
  box-shadow:0 0 0 2px rgba(22,38,74,.55),0 6px 14px rgba(8,16,40,.3);background:#cfe0fb}
.dlg-portrait svg{display:block;width:100%;height:100%}
.dlg-portrait svg{object-fit:cover}
.dlg-tag{position:absolute;left:clamp(92px,17.5vw,136px);top:calc(-1 * clamp(14px,2.4vh,19px));display:flex;align-items:center;gap:7px;
  max-width:calc(100% - clamp(104px,19vw,150px));padding:clamp(5px,.9vh,8px) clamp(12px,2vw,18px) clamp(5px,.9vh,8px) clamp(9px,1.5vw,13px);
  border-radius:16px 16px 4px 16px;background:linear-gradient(180deg,#25427f,#142a58);color:#fff;
  box-shadow:0 0 0 2px #fff,0 5px 12px rgba(8,16,40,.35)}
.npc-dlg.you .dlg-tag{background:linear-gradient(180deg,#1f8aa8,#126a86)}
.dlg-tag-ico{font-size:clamp(14px,2.4vw,18px);line-height:1;color:#ffd678}
.npc-dlg-name{font:800 clamp(14px,2.5vw,19px)/1.15 'Segoe UI',Roboto,'DejaVu Sans',system-ui,sans-serif;white-space:nowrap;
  overflow:hidden;text-overflow:ellipsis}
.npc-dlg-ru{margin-top:clamp(2px,.6vh,6px);font:800 clamp(17px,3.1vw,28px)/1.32 'Segoe UI',Roboto,'DejaVu Sans',system-ui,sans-serif;color:#16264a}
.npc-dlg-ru p{margin:0 0 3px}
.npc-dlg-ru .rest{visibility:hidden}
.npc-dlg-tr{display:none;margin-top:7px;padding-top:6px;border-top:1px dashed rgba(22,38,74,.25);
  font:500 clamp(14px,2.4vw,19px)/1.75 Vazirmatn,'Noto Naskh Arabic','Noto Sans Arabic',Tahoma,'Segoe UI','DejaVu Sans',system-ui,sans-serif;color:#3d5272}
.npc-dlg.tr-on .npc-dlg-tr{display:block}
.npc-dlg-tr[dir=rtl]{text-align:right}
.npc-dlg-tr p{margin:0}
.npc-dlg-hint{position:absolute;left:clamp(96px,18vw,142px);bottom:3px;font:400 11px/1.3 Tahoma,'Segoe UI','DejaVu Sans',system-ui,sans-serif;color:#8d98aa;opacity:.9}
.npc-dlg.tr-on .npc-dlg-hint,.npc-dlg.you .npc-dlg-hint{display:none}
.npc-dlg-bar{display:none;position:absolute;left:clamp(96px,18vw,142px);right:46px;bottom:7px;height:4px;border-radius:2px;background:rgba(22,38,74,.15);overflow:hidden}
.npc-dlg.tr-on .npc-dlg-bar{display:block}
.npc-dlg-bar::after{content:"";display:block;height:100%;background:#f2b73b;transform-origin:left;
  animation:npcBar ${TRANSLATION_MS}ms linear forwards}
@keyframes npcBar{from{transform:scaleX(1)}to{transform:scaleX(0)}}
.npc-dlg-say{all:unset;box-sizing:border-box;position:absolute;right:12px;top:12px;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;
  background:rgba(22,38,74,.08);color:#25427f;font-size:15px;cursor:pointer}
.npc-dlg-say:active{background:rgba(22,38,74,.2)}
.dlg-next{position:absolute;right:16px;bottom:12px;width:0;height:0;border-left:11px solid transparent;border-right:11px solid transparent;
  border-top:13px solid #16264a;opacity:0;transform:translateY(0)}
.npc-dlg.typed .dlg-next{opacity:.9;animation:dlgBob 1s ease-in-out infinite}
@keyframes dlgBob{50%{transform:translateY(5px)}}
.dlg-go{all:unset;box-sizing:border-box;flex:none;pointer-events:auto;cursor:pointer;width:clamp(56px,9vw,76px);height:clamp(56px,9vw,76px);border-radius:50%;
  display:grid;place-items:center;color:#fff;font:900 clamp(30px,5vw,42px)/1 system-ui,sans-serif;padding-bottom:4px;
  background:radial-gradient(circle at 35% 28%,#ffcf5a,#f19a1a 72%);box-shadow:0 0 0 3px #fff,0 0 0 5px rgba(22,38,74,.5),0 8px 16px rgba(8,16,40,.4);
  -webkit-tap-highlight-color:transparent;touch-action:manipulation;transition:transform .15s ease,opacity .25s ease}
.dlg-go:active{transform:scale(.9)}
.npc-dlg.choosing .dlg-go{opacity:.5;filter:saturate(.7)}
.npc-dlg-card.swap .dlg-portrait{animation:dlgPop .45s cubic-bezier(.2,.9,.3,1.25) both}
.npc-dlg-card.swap .dlg-tag{animation:dlgTag .4s cubic-bezier(.2,.9,.3,1.1) both}
.npc-dlg-card.swap .npc-dlg-ru{animation:dlgTxt .35s ease both}
@keyframes dlgPop{from{opacity:0;transform:scale(.7) translateY(10px)}to{opacity:1;transform:none}}
@keyframes dlgTag{from{opacity:0;transform:translateX(-18px)}to{opacity:1;transform:none}}
@keyframes dlgTxt{from{opacity:0;transform:translateY(7px)}to{opacity:1;transform:none}}
.dlg-mark{position:fixed;left:0;top:0;z-index:19;pointer-events:none;visibility:hidden;will-change:transform}
.dlg-mark.on{visibility:visible}
.dlg-mark>div{transform:translate(-50%,-100%);min-width:34px;height:30px;padding:0 9px;border-radius:15px;background:#fffaf0;color:#16264a;
  display:flex;align-items:center;justify-content:center;gap:4px;font-size:16px;box-shadow:0 0 0 2px #fff,0 0 0 3px rgba(22,38,74,.5),0 5px 10px rgba(8,16,40,.3);
  animation:dlgMark 1.6s ease-in-out infinite}
.dlg-mark.you>div{background:#dff2fa}
.dlg-mark>div::after{content:"";position:absolute;left:50%;bottom:-6px;margin-left:-6px;width:12px;height:12px;background:inherit;transform:rotate(45deg);
  border-radius:0 0 4px 0;box-shadow:2px 2px 0 1px rgba(255,255,255,.9)}
.dlg-mark i{display:none;width:6px;height:6px;border-radius:50%;background:#25427f;animation:dlgDot .9s ease-in-out infinite}
.dlg-mark i:nth-child(2){animation-delay:.15s}.dlg-mark i:nth-child(3){animation-delay:.3s}
.dlg-mark.talk i{display:block}.dlg-mark.talk span{display:none}
@keyframes dlgMark{50%{transform:translate(-50%,calc(-100% - 4px))}}
@keyframes dlgDot{50%{transform:translateY(-4px);opacity:.5}}
@media (pointer:coarse) and (orientation:portrait){.npc-dlg{--dock-b:136px}}
@media (pointer:coarse) and (orientation:landscape){.npc-dlg{--dock-b:10px;--dock-r:128px;left:12px;transform:translate(0,calc(100% + 40px))}
  .npc-dlg.on{transform:none}}
@media (max-width:520px){.npc-dlg{gap:8px}.npc-dlg-card{border-radius:24px}.dlg-portrait{border-radius:18px}}
@media (max-height:420px){.npc-dlg-ru{font-size:clamp(15px,2.6vw,20px)}.npc-dlg-card{min-height:74px;padding-top:10px;padding-bottom:8px}}
@media (prefers-reduced-motion:reduce){.npc-dlg,.dlg-mark>div,.npc-dlg-card *{animation:none!important;transition:opacity .01s!important}.npc-dlg.typed .dlg-next{animation:none}}
`;
var DialoguePanel = class {
  constructor(parent, camera, npcs, stores, opts) {
    this.camera = camera;
    this.npcs = npcs;
    this.stores = stores;
    this.opts = opts;
    this.activeId = null;
    this.dismissedId = null;
    this.dialogue = null;
    this.phase = "closed";
    this.mode = "npc";
    this.npcTitle = "";
    this.choices = [];
    this.storyBtn = document.createElement("button");
    this.storyEl = null;
    this.wordsEl = document.createElement("div");
    this.currentLines = [];
    this.currentVoice = voiceFor("x");
    this.dockH = 110;
    this.dockB = 18;
    this.trTimer = 0;
    this.typeTimer = 0;
    this.flowId = 0;
    // bumps whenever the conversation is cut short, so stale callbacks do nothing
    this.speaker = null;
    this.speaking = false;
    this.storeById = /* @__PURE__ */ new Map();
    this.tmp = new THREE19.Vector3();
    this.tmp2 = new THREE19.Vector3();
    this.reduceMotion = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.measure = () => {
      const W = window.innerWidth;
      const H = window.innerHeight;
      const touch = typeof matchMedia === "function" && matchMedia("(pointer: coarse)").matches;
      this.dockB = touch ? H > W ? 136 : 10 : 18;
      this.root.style.setProperty("--dock-b", `${this.dockB}px`);
      this.dockH = this.card.offsetHeight || 110;
    };
    // ---------------------------------------------------------------- text (typewriter) + voice
    this.typedSpans = [];
    // ---------------------------------------------------------------- conversation flow
    this.picked = null;
    this.pending = null;
    if (!document.getElementById("npc-dlg-style")) {
      const style = document.createElement("style");
      style.id = "npc-dlg-style";
      style.textContent = CSS4;
      document.head.appendChild(style);
    }
    this.root = document.createElement("div");
    this.root.className = "npc-dlg";
    this.root.id = "npc-dialogue";
    this.root.setAttribute("role", "status");
    this.root.setAttribute("aria-live", "polite");
    this.card = document.createElement("div");
    this.card.className = "npc-dlg-card";
    this.portraitEl = document.createElement("div");
    this.portraitEl.className = "dlg-portrait";
    const tag = document.createElement("div");
    tag.className = "dlg-tag";
    this.tagIcoEl = document.createElement("span");
    this.tagIcoEl.className = "dlg-tag-ico";
    this.nameEl = document.createElement("span");
    this.nameEl.className = "npc-dlg-name";
    tag.append(this.tagIcoEl, this.nameEl);
    this.ruEl = document.createElement("div");
    this.ruEl.className = "npc-dlg-ru";
    this.ruEl.lang = "ru";
    this.trEl = document.createElement("div");
    this.trEl.className = "npc-dlg-tr";
    const hint = document.createElement("div");
    hint.className = "npc-dlg-hint";
    hint.textContent = "\u{1F446} \u0628\u0631\u0627\u06CC \u062F\u06CC\u062F\u0646 \u062A\u0631\u062C\u0645\u0647 \u0628\u0632\u0646";
    const bar = document.createElement("div");
    bar.className = "npc-dlg-bar";
    const next = document.createElement("div");
    next.className = "dlg-next";
    this.sayBtn = document.createElement("button");
    this.sayBtn.type = "button";
    this.sayBtn.className = "npc-dlg-say";
    this.sayBtn.textContent = "\u{1F50A}";
    this.sayBtn.setAttribute("aria-label", "\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C");
    this.sayBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      this.replay();
    });
    this.wordsEl.className = "dlg-words";
    injectTheme();
    this.storyBtn.className = "dlg-story-btn";
    this.storyBtn.type = "button";
    this.storyBtn.textContent = "\u{1F4D6} \u062F\u0627\u0633\u062A\u0627\u0646 \u06A9\u0627\u0645\u0644";
    this.storyBtn.hidden = true;
    this.storyBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      this.showStory();
    });
    this.card.append(this.storyBtn, this.portraitEl, tag, this.wordsEl, this.ruEl, this.trEl, hint, bar, this.sayBtn, next);
    this.goBtn = document.createElement("button");
    this.goBtn.type = "button";
    this.goBtn.className = "dlg-go";
    this.goBtn.textContent = "\u203A";
    this.goBtn.setAttribute("aria-label", "\u0414\u0430\u043B\u0435\u0435");
    this.goBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      this.go();
    });
    this.root.append(this.card, this.goBtn);
    parent.appendChild(this.root);
    this.markNpc = this.makeMark("");
    this.markYou = this.makeMark("you");
    parent.append(this.markNpc, this.markYou);
    this.card.addEventListener("click", () => this.revealTranslation());
    this.ring = new ChoiceRing(parent);
    window.addEventListener("resize", this.measure);
    for (const s of stores) this.storeById.set(s.def.id, s);
    this.measure();
  }
  makeMark(extra) {
    const m = document.createElement("div");
    m.className = `dlg-mark ${extra}`.trim();
    const b = document.createElement("div");
    const sp = document.createElement("span");
    sp.textContent = extra === "you" ? "\u{1F642}" : "\u{1F4AC}";
    b.append(sp, document.createElement("i"), document.createElement("i"), document.createElement("i"));
    m.appendChild(b);
    return m;
  }
  get currentId() {
    return this.activeId;
  }
  get isOpen() {
    return this.root.classList.contains("on");
  }
  get currentPhase() {
    return this.phase;
  }
  // ---------------------------------------------------------------- translation (7 s)
  revealTranslation() {
    this.finishTyping();
    window.clearTimeout(this.trTimer);
    this.root.classList.remove("tr-on");
    void this.root.offsetWidth;
    this.root.classList.add("tr-on");
    this.ring.setTranslation(true);
    this.measure();
    this.trTimer = window.setTimeout(() => this.hideTranslation(), TRANSLATION_MS);
  }
  hideTranslation() {
    window.clearTimeout(this.trTimer);
    this.root.classList.remove("tr-on");
    this.ring.setTranslation(false);
    this.measure();
  }
  finishTyping() {
    window.clearInterval(this.typeTimer);
    this.typeTimer = 0;
    for (const t of this.typedSpans) {
      t.shown.textContent = t.full;
      t.rest.textContent = "";
    }
    this.typedSpans = [];
    this.root.classList.add("typed");
  }
  startTyping() {
    window.clearInterval(this.typeTimer);
    this.root.classList.remove("typed");
    if (this.reduceMotion) {
      this.finishTyping();
      return;
    }
    const total = this.typedSpans.reduce((n, t) => n + t.full.length, 0);
    const t0 = performance.now();
    this.typeTimer = window.setInterval(() => {
      let left = Math.min(total, Math.floor((performance.now() - t0) / TYPE_MS));
      for (const t of this.typedSpans) {
        const k = Math.max(0, Math.min(t.full.length, left));
        left -= t.full.length;
        t.shown.textContent = t.full.slice(0, k);
        t.rest.textContent = t.full.slice(k);
      }
      if (performance.now() - t0 >= total * TYPE_MS) this.finishTyping();
    }, 30);
  }
  showLines(lines) {
    this.currentLines = lines;
    const lang = getTranslationLang();
    this.typedSpans = [];
    this.ruEl.replaceChildren(
      ...lines.map((l) => {
        const p = document.createElement("p");
        const shown = document.createElement("span");
        const rest = document.createElement("span");
        rest.className = "rest";
        rest.textContent = l.ru;
        p.append(shown, rest);
        this.typedSpans.push({ shown, rest, full: l.ru });
        return p;
      })
    );
    this.trEl.dir = RTL_LANGS.has(lang) ? "rtl" : "ltr";
    this.trEl.lang = lang;
    this.trEl.replaceChildren(
      ...lines.map((l) => {
        const p = document.createElement("p");
        p.textContent = translationOf(l, lang);
        return p;
      })
    );
    this.startTyping();
    this.measure();
  }
  /** Who is on the portrait / name tag: the person or the player. */
  setMode(mode, animate = true) {
    this.mode = mode;
    const id = mode === "you" ? "player" : this.activeId ?? "x";
    const kind = avatarKindFor(id);
    this.portraitEl.innerHTML = avatarSvg(id, kind);
    const shop=STORE_DEFINITIONS.find(d=>d.id===id);
    const variant=mode==="you"?0:shop?1+(shop.number-1)%3:-1;
    this.portraitEl.classList.toggle("studio",variant>=0);
    this.portraitEl.style.backgroundPosition=["0 0","100% 0","0 100%","100% 100%"][variant]||"";
    this.tagIcoEl.textContent = tagIcon(kind);
    this.nameEl.textContent = mode === "you" ? "\u0412\u044B" : this.npcTitle;
    this.root.classList.toggle("you", mode === "you");
    if (animate) {
      this.card.classList.remove("swap");
      void this.card.offsetWidth;
      this.card.classList.add("swap");
    }
  }
  setSpeaking(on) {
    if (this.speaking === on) return;
    this.speaking = on;
    this.opts.onSpeaking?.(on);
  }
  say(text, who, then) {
    this.setSpeaking(true);
    this.speaker = who === "npc" ? "npc" : "you";
    this.opts.voice.speak(text, who === "npc" ? this.currentVoice : PLAYER_VOICE, () => {
      this.setSpeaking(false);
      this.speaker = null;
      then();
    });
  }
  stopVoice() {
    this.opts.voice.cancel();
    this.setSpeaking(false);
    this.speaker = null;
  }
  replay() {
    if (!this.activeId || this.phase === "closed") return;
    this.ring.hide();
    this.root.classList.remove("choosing");
    const id = ++this.flowId;
    const wasPhase = this.phase;
    this.say(this.currentLines.map((l) => l.ru).join(" "), this.mode === "you" ? "player" : "npc", () => {
      if (id !== this.flowId) return;
      if (wasPhase === "greeting" || wasPhase === "choose") this.showChoices();
    });
  }
  /** Orange round button: skip what is being said / go on / finish. */
  go() {
    if (!this.activeId) return;
    this.finishTyping();
    if (this.phase === "greeting") {
      this.flowId++;
      this.stopVoice();
      this.showChoices();
    } else if (this.phase === "reply") {
      const id = this.activeId;
      if (this.mode === "you" && this.pending) {
        const next = this.pending;
        this.stopVoice();
        next();
      } else {
        this.flowId++;
        this.stopVoice();
        const next = this.picked?.next;
        if (next?.length && this.activeId === id) this.advance(next);
        else this.dismiss();
      }
    } else if (this.phase === "done") {
      this.dismiss();
    }
  }
  dismiss() {
    this.dismissedId = this.activeId;
    this.close();
  }
  open(npc) {
    const dlg2 = dialogueFor(npc.id);
    if (!dlg2) return;
    const wasOpen = this.root.classList.contains("on");
    const flow = ++this.flowId;
    this.activeId = npc.id;
    this.dialogue = dlg2;
    this.choices = withBye(dlg2.choices);
    this.storyBtn.hidden = !dlg2.story;
    this.wordsEl.replaceChildren(
      ...(dlg2.words ?? []).map(([ru, fa]) => {
        const s = document.createElement("span");
        s.textContent = `${ru} = ${cityText(fa)}`;
        s.dir = "auto";
        return s;
      })
    );
    this.currentVoice = voiceFor(npc.id);
    this.phase = "greeting";
    this.pending = null;
    this.wordsEl.hidden = false;
    this.hideTranslation();
    this.ring.hide();
    this.root.classList.remove("choosing");
    const store = this.storeById.get(npc.id);
    this.npcTitle = (store ? store.def.name : this.opts.labelFor?.(npc.id)) || "\u0421\u043E\u0431\u0435\u0441\u0435\u0434\u043D\u0438\u043A";
    this.setMode("npc", true);
    this.showLines(dlg2.greeting);
    this.measure();
    if (!wasOpen) this.root.classList.add("on");
    this.say(dlg2.greeting.map((l) => l.ru).join(" "), "npc", () => {
      if (flow === this.flowId && this.activeId === npc.id && this.phase === "greeting") this.showChoices();
    });
  }
  showChoices() {
    if (!this.dialogue) return;
    this.phase = "choose";
    this.finishTyping();
    this.measure();
    const H = window.innerHeight;
    const topSafe = window.innerWidth < 720 ? 134 : 84;
    const avail = H - this.dockB - this.dockH - 14 - topSafe;
    this.root.classList.add("choosing");
    this.ring.show(
      this.choices.map((c2) => ({ ru: c2.ru, tr: translationOf(c2) })),
      (i) => this.pick(i),
      Math.max(170, Math.min(280, avail))
    );
    if (this.root.classList.contains("tr-on")) this.ring.setTranslation(true);
  }
  pick(i) {
    const id = this.activeId;
    const choice = this.choices[i];
    if (!choice || !id) return;
    this.wordsEl.hidden = true;
    this.picked = choice;
    const flow = ++this.flowId;
    this.phase = "reply";
    this.root.classList.remove("choosing");
    this.hideTranslation();
    this.setMode("you", true);
    this.showLines([choice]);
    const npcTurn = () => {
      if (flow !== this.flowId || this.activeId !== id || this.pending !== npcTurn) return;
      this.pending = null;
      this.setMode("npc", true);
      this.showLines(choice.reply);
      this.say(choice.reply.map((l) => l.ru).join(" "), "npc", () => {
        if (flow !== this.flowId || this.activeId !== id) return;
        if (choice.next?.length) this.advance(choice.next);
        else this.phase = "done";
      });
    };
    this.pending = npcTurn;
    this.say(choice.ru, "player", () => {
      if (flow !== this.flowId || this.activeId !== id) return;
      window.setTimeout(npcTurn, 220);
    });
  }
  showStory() {
    const story = this.dialogue?.story;
    const id = this.activeId;
    if (!story || !id) return;
    this.hideStory();
    this.storyEl = createStoryCard(
      id,
      story,
      STORIES[id]?.ru ?? [],
      (ru) => this.opts.voice.speak(ru, this.currentVoice, () => {
      }),
      () => this.hideStory()
    );
    document.body.append(this.storyEl);
  }
  hideStory() {
    this.storyEl?.remove();
    this.storyEl = null;
  }
  advance(next) {
    this.choices = withBye(next);
    this.showChoices();
  }
  close() {
    this.hideStory();
    this.flowId++;
    this.stopVoice();
    this.ring.hide();
    this.hideTranslation();
    window.clearInterval(this.typeTimer);
    this.activeId = null;
    this.dialogue = null;
    this.pending = null;
    this.phase = "closed";
    this.root.classList.remove("on", "choosing", "you");
    this.markNpc.classList.remove("on", "talk");
    this.markYou.classList.remove("on", "talk");
  }
  // ---------------------------------------------------------------- who is close enough?
  scoreFor(npc, px, pz, wasActive) {
    if (!dialogueFor(npc.id)) return Infinity;
    const d = Math.hypot(px - npc.x, pz - npc.z);
    const store = this.storeById.get(npc.id);
    const open = store ? OPEN_RADIUS : STAFF_OPEN;
    const close = store ? CLOSE_RADIUS : STAFF_CLOSE;
    let best = d <= (wasActive ? close : open) ? d : Infinity;
    if (store) {
      const { def, entryPoint } = store;
      const inside = Math.abs(px - def.x) <= def.width / 2 && Math.abs(pz - def.z) <= def.depth / 2;
      if (inside) best = Math.min(best, d - INSIDE_BONUS);
      const de = Math.hypot(px - entryPoint.x, pz - entryPoint.z);
      if (de <= (wasActive ? ENTRY_CLOSE_RADIUS : ENTRY_RADIUS)) best = Math.min(best, de + 2);
    }
    return best;
  }
  /** Call once per frame AFTER the camera has been updated. */
  update(playerX, playerZ, enabled) {
    if (!enabled) {
      if (this.activeId) this.close();
      return;
    }
    let bestNpc = null;
    let bestScore = Infinity;
    let curScore = Infinity;
    let curNpc = null;
    for (const npc of this.npcs) {
      const wasActive = npc.id === this.activeId;
      const s = this.scoreFor(npc, playerX, playerZ, wasActive);
      if (wasActive) {
        curScore = s;
        curNpc = npc;
      }
      if (s < bestScore) {
        bestScore = s;
        bestNpc = npc;
      }
    }
    if (this.dismissedId) {
      const dn = this.npcs.find((n) => n.id === this.dismissedId);
      if (!dn || this.scoreFor(dn, playerX, playerZ, false) === Infinity) this.dismissedId = null;
      else if (bestNpc && bestNpc.id === this.dismissedId) {
        bestNpc = null;
        bestScore = Infinity;
      }
    }
    let chosen;
    if (curNpc && curScore < Infinity) {
      chosen = curNpc;
      const margin = this.phase === "greeting" || this.phase === "closed" ? SWITCH_MARGIN : SWITCH_MARGIN_BUSY;
      if (bestNpc && bestNpc !== curNpc && bestScore < curScore - margin) chosen = bestNpc;
    } else {
      chosen = bestNpc;
    }
    if (!chosen) {
      if (this.activeId) this.close();
      return;
    }
    if (chosen.id !== this.activeId) this.open(chosen);
    this.place(chosen);
  }
  place(npc) {
    this.camera.updateMatrixWorld();
    const W = window.innerWidth;
    const H = window.innerHeight;
    const topSafe = W < 720 ? 134 : 84;
    this.opts.getPlayerAnchor(this.tmp2);
    this.tmp2.project(this.camera);
    const px = (this.tmp2.x * 0.5 + 0.5) * W;
    const py = (-this.tmp2.y * 0.5 + 0.5) * H;
    if (this.ring.isOpen) {
      this.ring.placeAbove(px, py, topSafe, H - this.dockB - this.dockH - 12);
    }
    if (npc.head) {
      npc.head.getWorldPosition(this.tmp);
      this.tmp.y += HEAD_OFFSET_Y;
    } else {
      this.tmp.set(npc.x, FALLBACK_HEAD_Y, npc.z);
    }
    this.tmp.project(this.camera);
    const nx = (this.tmp.x * 0.5 + 0.5) * W;
    const ny = (-this.tmp.y * 0.5 + 0.5) * H;
    const npcVisible = this.tmp.z < 1 && ny > topSafe && nx > 10 && nx < W - 10;
    const npcTalking = this.speaker === "npc";
    this.markNpc.classList.toggle("on", npcVisible && this.phase !== "closed");
    this.markNpc.classList.toggle("talk", npcTalking);
    this.markNpc.style.transform = `translate3d(${Math.round(nx)}px,${Math.round(ny)}px,0)`;
    const youTalking = this.speaker === "you";
    this.markYou.classList.toggle("on", youTalking && this.tmp2.z < 1);
    this.markYou.classList.toggle("talk", youTalking);
    this.markYou.style.transform = `translate3d(${Math.round(px)}px,${Math.round(py)}px,0)`;
  }
  dispose() {
    window.removeEventListener("resize", this.measure);
    window.clearInterval(this.typeTimer);
    this.ring.dispose();
    this.markNpc.remove();
    this.markYou.remove();
    this.root.remove();
  }
};

// src/systems/zoneCuller.ts
import * as THREE20 from "three";
var ZoneCuller = class {
  constructor(groups, margin = 10, maxSize = 220) {
    this.items = [];
    this.frame = 0;
    const box = new THREE20.Box3();
    for (const g of groups) {
      g.updateMatrixWorld(true);
      for (const child of g.children) {
        box.setFromObject(child);
        if (box.isEmpty()) continue;
        const size = box.getSize(new THREE20.Vector3());
        if (size.x > maxSize || size.z > maxSize) continue;
        this.items.push({ obj: child, box: box.clone().expandByScalar(margin), shown: child.visible });
      }
    }
  }
  get count() {
    return this.items.length;
  }
  /** Call every frame; the work is spread over a few frames. */
  update(px, pz, radius) {
    if ((this.frame++ & 3) !== 0) return;
    for (const it of this.items) {
      const b = it.box;
      const dx = Math.max(b.min.x - px, 0, px - b.max.x);
      const dz = Math.max(b.min.z - pz, 0, pz - b.max.z);
      const show = dx * dx + dz * dz <= radius * radius;
      if (show === it.shown) continue;
      it.shown = show;
      it.obj.visible = show;
      it.obj.matrixWorldAutoUpdate = show;
      if (show) it.obj.updateMatrixWorld(true);
    }
  }
};

// src/systems/staticMerger.ts
import * as THREE21 from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
function signature(mat) {
  const m = mat;
  if (!m.isMeshStandardMaterial && !m.isMeshBasicMaterial) {
    return null;
  }
  const tex = (x) => x ? x.uuid : "-";
  const parts = [
    m.type,
    m.color?.getHex(),
    m.roughness,
    m.metalness,
    m.emissive?.getHex(),
    m.emissiveIntensity,
    m.opacity,
    m.side,
    m.flatShading,
    m.vertexColors,
    m.envMapIntensity,
    tex(m.map),
    tex(m.normalMap),
    tex(m.roughnessMap),
    tex(m.metalnessMap),
    tex(m.aoMap),
    tex(m.emissiveMap),
    m.normalScale ? `${m.normalScale.x},${m.normalScale.y}` : "-",
    m.alphaTest,
    m.fog
  ];
  return parts.join("|");
}
function mergeStaticMeshes(groups, cellSize = 36) {
  let before = 0;
  let after = 0;
  const tmp = new THREE21.Matrix4();
  const inv = new THREE21.Matrix4();
  const sphere = new THREE21.Sphere();
  for (const root of groups) {
    root.updateMatrixWorld(true);
    inv.copy(root.matrixWorld).invert();
    const buckets = /* @__PURE__ */ new Map();
    root.traverse((o) => {
      const m = o;
      if (!m.isMesh) return;
      if (m.isSkinnedMesh || m.isInstancedMesh) return;
      if (Array.isArray(m.material)) return;
      const mat = m.material;
      if (mat.transparent || mat.visible === false) return;
      if (m.geometry.morphAttributes && Object.keys(m.geometry.morphAttributes).length) return;
      for (let p = m; p && p !== root.parent; p = p.parent) {
        if (!p.visible) return;
      }
      if (m.renderOrder !== 0 || m.userData?.keep) return;
      if (!m.geometry.attributes.position || !m.geometry.attributes.normal) return;
      before++;
      m.getWorldPosition(sphere.center);
      const cx = Math.floor(sphere.center.x / cellSize);
      const cz = Math.floor(sphere.center.z / cellSize);
      const sig = signature(mat);
      if (sig === null) return;
      const key = `${sig}|${m.castShadow ? 1 : 0}${m.receiveShadow ? 1 : 0}|${cx}|${cz}`;
      let b = buckets.get(key);
      if (!b) {
        b = { material: mat, cast: m.castShadow, receive: m.receiveShadow, geos: [], meshes: [] };
        buckets.set(key, b);
      }
      b.meshes.push(m);
    });
    for (const b of buckets.values()) {
      if (b.meshes.length < 2) {
        after += b.meshes.length;
        continue;
      }
      const common = ["position", "normal", "uv"].filter((n) => b.meshes.every((m) => m.geometry.attributes[n]));
      const hasColor = b.meshes.every((m) => m.geometry.attributes.color);
      if (hasColor) common.push("color");
      const geos = [];
      for (const m of b.meshes) {
        const g = m.geometry.clone();
        for (const name of Object.keys(g.attributes)) if (!common.includes(name)) g.deleteAttribute(name);
        g.morphAttributes = {};
        g.clearGroups();
        if (!g.index) {
          const n = g.attributes.position.count;
          const idx = new Uint32Array(n);
          for (let i = 0; i < n; i++) idx[i] = i;
          g.setIndex(new THREE21.BufferAttribute(idx, 1));
        }
        tmp.multiplyMatrices(inv, m.matrixWorld);
        g.applyMatrix4(tmp);
        geos.push(g);
      }
      const merged = mergeGeometries(geos, false);
      geos.forEach((g) => g.dispose());
      if (!merged) {
        after += b.meshes.length;
        continue;
      }
      merged.computeBoundingSphere();
      merged.computeBoundingBox();
      const mesh = new THREE21.Mesh(merged, b.material);
      mesh.castShadow = b.cast;
      mesh.receiveShadow = b.receive;
      mesh.name = "MergedStatic";
      root.add(mesh);
      for (const m of b.meshes) {
        m.parent?.remove(m);
        m.geometry.dispose();
      }
      after++;
    }
  }
  return { before, after };
}

// src/main.ts
async function loadOptionalGLB(path) {
  try {
    const loader = new GLTFLoader2();
    const gltf = await loader.loadAsync(path);
    const model = gltf.scene;
    model.updateMatrixWorld(true);
    const box = new THREE22.Box3().setFromObject(model);
    if (isFinite(box.min.y)) {
      model.position.y -= box.min.y;
    }
    model.traverse((obj) => {
      if (obj.isMesh) {
        obj.castShadow = true;
        obj.receiveShadow = true;
      }
    });
    return model;
  } catch {
    return null;
  }
}
var LOCATION_LIST = [
  // Shopping & Civic Services
  { id: "mall", label: "Grand Shopping Mall", subtitle: "Main Entrance & 22 Walkable Stores", group: "Shopping & Services", x: 0, z: 22, yaw: Math.PI },
  { id: "showroom", label: "Auto Showroom", subtitle: "West Gallery Vehicle Exhibition", group: "Shopping & Services", x: -68, z: -27.2, yaw: Math.PI },
  { id: "hardware", label: "Hardware Store", subtitle: "Tools, Timber & Home Improvement", group: "Shopping & Services", x: -68, z: 27.2, yaw: 0 },
  { id: "gov_center", label: "Government Service Center", subtitle: "Public Windows, Queue Hall & Offices", group: "Shopping & Services", x: 69, z: 56, yaw: 0 },
  { id: "police", label: "Police Station", subtitle: "Duty Desk, Dispatch & Interview Rooms", group: "Shopping & Services", x: -1, z: 55.5, yaw: 0 },
  // Campus & Industry
  { id: "hospital", label: "City Hospital", subtitle: "8 Medical Departments & Emergency", group: "Campus & Industry", x: 74, z: 0, yaw: Math.PI / 2 },
  { id: "university", label: "State University", subtitle: "4 Faculties, Labs, Library & Rectorate", group: "Campus & Industry", x: 20, z: -58, yaw: Math.PI },
  { id: "factory", label: "Automobile Factory", subtitle: "9-Stage Car Assembly Line", group: "Campus & Industry", x: 162, z: 0, yaw: Math.PI / 2 },
  { id: "construction", label: "Road Construction Zone", subtitle: "Excavator, Paver, Roller, Grader & Trucks", group: "Campus & Industry", x: 158, z: 77, yaw: 0 },
  // 10 Iconic Original Landmarks
  { id: "grand_plaza", label: "Grand Imperial Plaza", subtitle: "Historic Ceremonial Square & Obelisk", group: "Iconic Landmarks", x: -75, z: 132, yaw: 0 },
  { id: "multi_domed_cathedral", label: "Multi-Domed Cathedral", subtitle: "Medieval Colorful Onion-Dome Sanctuary", group: "Iconic Landmarks", x: -10, z: 132, yaw: 0 },
  { id: "fortified_citadel", label: "Fortified Citadel", subtitle: "Battlement Walls & Grand Clock Tower", group: "Iconic Landmarks", x: 58, z: 132, yaw: 0 },
  { id: "grand_opera_house", label: "Grand Opera House", subtitle: "Neoclassical Portico & Performing Hall", group: "Iconic Landmarks", x: 128, z: 131, yaw: 0 },
  { id: "canalside_mosaic_church", label: "Canalside Mosaic Church", subtitle: "Frozen Canal Bridge & Mosaic Gables", group: "Iconic Landmarks", x: 198, z: 128, yaw: 0 },
  { id: "imperial_fountain_palace", label: "Imperial Fountain Palace", subtitle: "Baroque Palace & Grand Cascade Basins", group: "Iconic Landmarks", x: -75, z: -134, yaw: Math.PI },
  { id: "grand_art_museum", label: "Grand Art Museum", subtitle: "Classical Turquoise & White Arts Palace", group: "Iconic Landmarks", x: 5, z: -135, yaw: Math.PI },
  { id: "skyline_academy_tower", label: "Skyline Academy Tower", subtitle: "Tiered Classical University Spire", group: "Iconic Landmarks", x: 85, z: -135, yaw: Math.PI },
  { id: "white_gold_cathedral", label: "White-and-Gold Cathedral", subtitle: "Monumental White Marble & Gold Domes", group: "Iconic Landmarks", x: 165, z: -133, yaw: Math.PI },
  { id: "monument_of_valor", label: "Monument of Valor", subtitle: "Memorial Hill, Eternal Flame & Statue", group: "Iconic Landmarks", x: 245, z: -132, yaw: Math.PI }
];
async function initGame() {
  const fontsReady = document.fonts?.ready && Promise.race([
      document.fonts.ready,
      new Promise((resolve) => setTimeout(resolve, 600))
    ]);
  const canvas = document.getElementById("game-canvas");
  const hudEl = document.getElementById("hud");
  const titleOverlay = document.getElementById("title-overlay");
  const startBtn = document.getElementById("start-btn");
  const locCategoryEl = document.getElementById("location-category");
  const locNameEl = document.getElementById("location-name");
  const locBadgeEl = document.getElementById("location-badge");
  const btnLocations = document.getElementById("btn-locations");
  const btnOverview = document.getElementById("btn-overview");
  const btnAudio = document.getElementById("btn-audio");
  const locationModal = document.getElementById("location-modal");
  const btnCloseLocations = document.getElementById("btn-close-locations");
  const locationListContainer = document.getElementById("location-list-container");
  const joystickBase = document.getElementById("virtual-joystick");
  const joystickKnob = document.getElementById("joystick-knob");
  const isTouch = window.matchMedia?.("(pointer: coarse)").matches ?? false;
  const maxRatio = isTouch ? Math.min(window.devicePixelRatio, 1.5) : Math.min(window.devicePixelRatio, 2);
  const minRatio = isTouch ? 0.75 : .85;
  const renderer = new THREE22.WebGLRenderer({
    canvas,
    antialias: !isTouch || window.devicePixelRatio < 2,
    powerPreference: "high-performance"
  });
  let disposed=false,frameId=0
  window.releaseCity=()=>{
    if(disposed)return
    disposed=true
    cancelAnimationFrame(frameId)
    try{window.speechSynthesis?.cancel()}catch{}
    try{renderer.dispose()}finally{renderer.forceContextLoss()}
  }
  window.addEventListener("pagehide",window.releaseCity,{once:true})
  const breathe=()=>new Promise(resolve=>setTimeout(resolve,0))
  // Software WebGL can block input for seconds on a single shadow pass.
  const gl=renderer.getContext()
  const info=gl.getExtension("WEBGL_debug_renderer_info")
  const software=!!info&&/swiftshader|llvmpipe|software renderer|softpipe/i.test(gl.getParameter(info.UNMASKED_RENDERER_WEBGL))
  let pixelRatio = software ? Math.min(1,maxRatio) : maxRatio;
  renderer.setPixelRatio(pixelRatio);
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  renderer.outputColorSpace = THREE22.SRGBColorSpace;
  renderer.toneMapping = THREE22.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.02;
  renderer.shadowMap.enabled = !software;
  renderer.shadowMap.type = THREE22.PCFShadowMap;
  canvas.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
  });
  const scene = new THREE22.Scene();
  scene.background = new THREE22.Color(13228520);
  scene.fog = new THREE22.Fog(0xacc2d8, 220, 560);
  const pmrem = new THREE22.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  scene.environmentIntensity = 0.31;
  pmrem.dispose();
  const hemiLight = new THREE22.HemisphereLight(0xd3e4ff, 0xffc28a, 0.88);
  hemiLight.position.set(0, 60, 0);
  scene.add(hemiLight);
  const sunLight = new THREE22.DirectionalLight(0xffe6c6, 2.05);
  sunLight.position.set(34, 48, 29);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(isTouch ? 1024 : 2048, isTouch ? 1024 : 2048);
  sunLight.shadow.camera.near = 10;
  sunLight.shadow.camera.far = 165;
  const shadowExtent = isTouch ? 28 : 34;
  sunLight.shadow.camera.left = -shadowExtent;
  sunLight.shadow.camera.right = shadowExtent;
  sunLight.shadow.camera.top = shadowExtent;
  sunLight.shadow.camera.bottom = -shadowExtent;
  sunLight.shadow.bias = -4e-4;
  sunLight.shadow.normalBias = 0.028;
  scene.add(sunLight);
  scene.add(sunLight.target);
  const fillLight = new THREE22.DirectionalLight(0xadcfff, 0.85);
  fillLight.position.set(-34, 28, -26);
  scene.add(fillLight);
  const glassLight=new THREE22.PointLight(0xffcd94,0,9,2)
  scene.add(glassLight)
  const collision = new CollisionWorld();
  const audio = new MallAudio();
  const cameraRig = new IsometricCameraRig(canvas, window.innerWidth / Math.max(1, window.innerHeight));
  const virtualJoystick = new VirtualJoystick(joystickBase, joystickKnob);
  let currentFloorSurface = "terrazzo";
  const player = new PlayerController(() => {
    audio.playFootstep(currentFloorSurface);
  });
  player.speedScale = isTouch ? 1.45 : 1;
  const [
    textures,
    pottedTreeTemplate,
    shoppingCartTemplate,
    npcTemplate,
    sedanTemplate,
    suvTemplate,
    coupeTemplate,
    forkliftTemplate,
    ambulanceTemplate
  ] = await Promise.all([
    loadMallTextures(renderer),
    loadOptionalGLB("assets/models/potted_tree.glb"),
    loadOptionalGLB("assets/models/shopping_cart.glb"),
    loadOptionalGLB("assets/models/player.glb"),
    loadOptionalGLB("assets/models/classic_sedan.glb"),
    loadOptionalGLB("assets/models/showroom_suv.glb"),
    loadOptionalGLB("assets/models/showroom_coupe.glb"),
    loadOptionalGLB("assets/models/forklift.glb"),
    loadOptionalGLB("assets/models/ambulance.glb"),
    player.loadModel(),
    fontsReady
  ]);
  await breathe()
  if(disposed)return
  const vehicles = {
    sedan: sedanTemplate,
    suv: suvTemplate,
    coupe: coupeTemplate,
    forklift: forkliftTemplate,
    ambulance: ambulanceTemplate
  };
  scene.add(player.group);
  const mallShell = buildMallArchitecture(collision, textures, pottedTreeTemplate);
  scene.add(mallShell.group);
  await breathe()
  if(disposed)return
  const stores = buildAllStores(
    scene,
    collision,
    textures,
    shoppingCartTemplate,
    pottedTreeTemplate,
    vehicles
  );
  shadeConcourse(mallShell.mallFloor, collision.colliders);
  await breathe()
  if(disposed)return
  const hospital = buildHospital(collision, textures, vehicles, pottedTreeTemplate);
  scene.add(hospital.group);
  await breathe()
  if(disposed)return
  const factory = buildAutoFactory(collision, textures, vehicles);
  scene.add(factory.group);
  await breathe()
  if(disposed)return
  const institutions = buildInstitutions(collision, textures, vehicles, pottedTreeTemplate);
  scene.add(institutions.group);
  await breathe()
  if(disposed)return
  const winterConstruction = buildWinterAndConstruction(collision, textures);
  scene.add(winterConstruction.group);
  await breathe()
  if(disposed)return
  const landmarks = buildTenLandmarks(collision, textures);
  scene.add(landmarks.group);
  {
    scene.updateMatrixWorld(true);
    scene.traverse((o) => {
      const m = o;
      if (!m.isMesh || !m.castShadow) return;
      for (let p = o; p; p = p.parent) {
        if (p === player.group || p.name === "MallNPCs") return;
      }
      const g = m.geometry;
      if (!g.boundingSphere) g.computeBoundingSphere();
      const e = m.matrixWorld.elements;
      const s = Math.max(Math.hypot(e[0], e[1], e[2]), Math.hypot(e[4], e[5], e[6]), Math.hypot(e[8], e[9], e[10]));
      if ((g.boundingSphere?.radius ?? 1) * s < 0.22) m.castShadow = false;
    });
  }
  const allStores = scene.getObjectByName("AllStores");
  await breathe()
  if(disposed)return
  const mergeInfo = mergeStaticMeshes(
    [mallShell.group, institutions.group, hospital.group, landmarks.group, ...allStores ? [allStores] : []]
  );
  console.info(`[perf] merged ${mergeInfo.before} static meshes into ${mergeInfo.after}`);
  await breathe()
  if(disposed)return
  const zoneCuller = new ZoneCuller([
    mallShell.group,
    hospital.group,
    factory.group,
    institutions.group,
    winterConstruction.group,
    landmarks.group
  ]);
  let npcManager = null;
  if (npcTemplate) {
    const allExtraStaff = [
      ...hospital.staff,
      ...factory.staff,
      ...institutions.staff,
      ...winterConstruction.staff,
      // One friendly guide next to the arrival point of every landmark (they can talk)
      ...LOCATION_LIST.filter((l) => l.group === "Iconic Landmarks").map((l) => ({
        x: l.x + 3,
        z: l.z,
        yaw: -Math.PI / 2,
        role: "sales",
        id: `guide_${l.id}`
      }))
    ];
    npcManager = new MallNPCManager(npcTemplate, stores, collision, allExtraStaff);
    npcManager.useSimpleShadows();
    scene.add(npcManager.group);
  }
  const voice = new Voice(() => audio.isMuted());
  let dialoguePanel = null;
  if (npcManager) {
    dialoguePanel = new DialoguePanel(
      document.getElementById("game-container"),
      cameraRig.camera,
      npcManager.getSpeakerAnchors(),
      stores,
      {
        voice,
        getPlayerAnchor: (out) => out.set(player.group.position.x, 1.95, player.group.position.z),
        onSpeaking: (on) => audio.duck(on),
        labelFor: (id) => speakerTitle(id)
      }
    );
  }
  const visitedSet = /* @__PURE__ */ new Set();
  const state = {
    screen: "title",
    score: 0,
    lives: 1,
    currentZone: "Main Entrance Foyer",
    currentCategory: "MALL CORRIDOR",
    visitedStores: [],
    totalStores: stores.length,
    overviewMode: false,
    muted: false,
    menuOpen: false,
    player: {
      x: player.x,
      y: 0,
      z: player.z,
      yaw: player.yaw,
      moving: false
    }
  };
  let paused = false;
  let skylightTime = 0;
  function updateZoneUI(name, category, color) {
    if (state.currentZone === name) return;
    state.currentZone = name;
    state.currentCategory = category;
    locNameEl.textContent = name;
    locCategoryEl.textContent = category;
    locBadgeEl.style.borderLeftColor = color;
  }
  function detectCurrentZone(px, pz) {
    if (px >= 42 && px <= 96 && pz >= 52 && pz <= 90) {
      currentFloorSurface = "terrazzo";
      if (pz > 78) return updateZoneUI("Public Service Offices", "GOVERNMENT SERVICE CENTER", "#7d3024");
      if (pz > 69) return updateZoneUI("Service Windows 1\u20138", "GOVERNMENT SERVICE CENTER", "#7d3024");
      return updateZoneUI("Waiting Hall & Queue Kiosk", "GOVERNMENT SERVICE CENTER", "#7d3024");
    }
    if (px >= -30 && px <= 28 && pz >= 52 && pz <= 90) {
      currentFloorSurface = "ceramic";
      if (px > 12 && pz > 62 && pz < 77) return updateZoneUI("Interview Rooms", "POLICE STATION", "#1a3558");
      if (pz > 78 && px > 11) return updateZoneUI("Holding Cells", "POLICE STATION", "#1a3558");
      if (pz > 78) return updateZoneUI("Administrative Offices", "POLICE STATION", "#1a3558");
      if (pz > 62) return updateZoneUI("Dispatch & Workstations", "POLICE STATION", "#1a3558");
      return updateZoneUI("Duty Desk Reception", "POLICE STATION", "#1a3558");
    }
    if (px >= -44 && px <= 84 && pz >= -110 && pz <= -54) {
      currentFloorSurface = px >= 8 && px <= 32 && pz < -87 || px >= 54 && pz < -87 ? "wood" : "terrazzo";
      if (pz >= -77) {
        if (px < -14) return updateZoneUI("Physics Lecture Hall", "STATE UNIVERSITY", "#284a6b");
        if (px < 10) return updateZoneUI("Robotics & Engineering Lab", "STATE UNIVERSITY", "#2c5b6e");
        if (px < 30) return updateZoneUI("Main Entrance Atrium", "STATE UNIVERSITY", "#263f5c");
        if (px < 56) return updateZoneUI("Computer Science Lab", "STATE UNIVERSITY", "#264d73");
        return updateZoneUI("Architecture Drafting Studio", "STATE UNIVERSITY", "#6e4e35");
      }
      if (pz <= -87) {
        if (px < -14) return updateZoneUI("Chemistry Laboratory", "STATE UNIVERSITY", "#1f6b56");
        if (px < 8) return updateZoneUI("Biology & Microscopy Lab", "STATE UNIVERSITY", "#2b6e44");
        if (px < 32) return updateZoneUI("Rector's Office", "STATE UNIVERSITY", "#593429");
        if (px < 54) return updateZoneUI("Dean's Office & Staff Room", "STATE UNIVERSITY", "#364d63");
        return updateZoneUI("University Library", "STATE UNIVERSITY", "#523b2c");
      }
      return updateZoneUI("Central Academic Concourse", "STATE UNIVERSITY", "#263f5c");
    }
    if (px >= 108 && px <= 218 && pz >= 52 && pz <= 102) {
      currentFloorSurface = "snow";
      return updateZoneUI("Road Construction Zone", "WINTER INFRASTRUCTURE", "#c97a16");
    }
    if (pz > 118) {
      currentFloorSurface = "snow";
      if (px < -42) return updateZoneUI("Grand Imperial Plaza", "ICONIC LANDMARK", "#7a3b34");
      if (px < 24) return updateZoneUI("Multi-Domed Cathedral", "ICONIC LANDMARK", "#b84a3c");
      if (px < 94) return updateZoneUI("Fortified Citadel", "ICONIC LANDMARK", "#9c3d32");
      if (px < 164) return updateZoneUI("Grand Opera House", "ICONIC LANDMARK", "#8a6f42");
      return updateZoneUI("Canalside Mosaic Church", "ICONIC LANDMARK", "#2b5f8c");
    }
    if (pz < -128) {
      currentFloorSurface = "snow";
      if (px < -34) return updateZoneUI("Imperial Fountain Palace", "ICONIC LANDMARK", "#b8943e");
      if (px < 46) return updateZoneUI("Grand Art Museum", "ICONIC LANDMARK", "#447a6e");
      if (px < 126) return updateZoneUI("Skyline Academy Tower", "ICONIC LANDMARK", "#6b5e4c");
      if (px < 205) return updateZoneUI("White-and-Gold Cathedral", "ICONIC LANDMARK", "#b89535");
      return updateZoneUI("Monument of Valor", "ICONIC LANDMARK", "#5a636e");
    }
    if (px >= 68 && px <= 144 && pz >= -32 && pz <= 32) {
      currentFloorSurface = "ceramic";
      if (pz < -10) {
        if (px < 87) return updateZoneUI("\u0421\u0442\u043E\u043C\u0430\u0442\u043E\u043B\u043E\u0433\u0438\u044F", "CITY HOSPITAL", "#1b7a99");
        if (px < 106) return updateZoneUI("\u041E\u0444\u0442\u0430\u043B\u044C\u043C\u043E\u043B\u043E\u0433\u0438\u044F", "CITY HOSPITAL", "#265c99");
        if (px < 125) return updateZoneUI("\u041B\u0430\u0431\u043E\u0440\u0430\u0442\u043E\u0440\u0438\u044F", "CITY HOSPITAL", "#1b7a5e");
        return updateZoneUI("\u0411\u043E\u043B\u044C\u043D\u0438\u0447\u043D\u0430\u044F \u0430\u043F\u0442\u0435\u043A\u0430", "CITY HOSPITAL", "#15754c");
      }
      if (pz > 10) {
        if (px < 87) return updateZoneUI("\u041B\u041E\u0420-\u043E\u0442\u0434\u0435\u043B\u0435\u043D\u0438\u0435", "CITY HOSPITAL", "#5e448a");
        if (px < 106) return updateZoneUI("\u0424\u0438\u0437\u0438\u043E\u0442\u0435\u0440\u0430\u043F\u0438\u044F", "CITY HOSPITAL", "#b86d1f");
        if (px < 125) return updateZoneUI("\u041E\u043F\u0435\u0440\u0430\u0446\u0438\u043E\u043D\u043D\u0430\u044F", "CITY HOSPITAL", "#0f7368");
        return updateZoneUI("\u0422\u0435\u0440\u0430\u043F\u0438\u044F", "CITY HOSPITAL", "#2a648a");
      }
      if (px < 88) return updateZoneUI("Hospital Reception", "CITY HOSPITAL", "#146285");
      return updateZoneUI("Hospital Central Hall", "CITY HOSPITAL", "#146285");
    }
    if (px >= 158 && px <= 258 && pz >= -40 && pz <= 40) {
      currentFloorSurface = "terrazzo";
      if (pz < -13) {
        if (px < 186) return updateZoneUI("1. Metal Cutting", "AUTOMOBILE FACTORY", "#2b4760");
        if (px < 218) return updateZoneUI("2. Body Stamping", "AUTOMOBILE FACTORY", "#2a5970");
        return updateZoneUI("3. Robotic Welding", "AUTOMOBILE FACTORY", "#9e4714");
      }
      if (pz <= 13) {
        if (px < 192) return updateZoneUI("6. Engine Assembly", "AUTOMOBILE FACTORY", "#384d63");
        if (px < 226) return updateZoneUI("5. Paint Shop", "AUTOMOBILE FACTORY", "#1e6e85");
        return updateZoneUI("4. Body Assembly", "AUTOMOBILE FACTORY", "#2d526e");
      }
      if (px < 196) return updateZoneUI("7. Powertrain Install", "AUTOMOBILE FACTORY", "#245c7a");
      if (px < 228) return updateZoneUI("8. Final Conveyor", "AUTOMOBILE FACTORY", "#1f546e");
      return updateZoneUI("9. Quality Inspection", "AUTOMOBILE FACTORY", "#1b7550");
    }
    if (px >= -82 && px <= 54 && pz >= -40 && pz <= 40) {
      for(const shop of stores){
        const d=shop.def, a=facingToRotationY(d.facing), dz=pz-d.z,dx=px-d.x;
        const across=Math.abs(dx*Math.cos(a)-dz*Math.sin(a));
        const ahead=dx*Math.sin(a)+dz*Math.cos(a)-d.depth/2;
        if(across<d.doorWidth/2+.5 && ahead>0 && ahead<3.6){
          currentFloorSurface="terrazzo";
          return updateZoneUI(d.name,goods[d.number-1],d.signBg);
        }
      }
      for (let i = 0; i < stores.length; i++) {
        const { def } = stores[i];
        const hw = def.width * 0.5;
        const hd = def.depth * 0.5;
        if (px >= def.x - hw && px <= def.x + hw && pz >= def.z - hd && pz <= def.z + hd) {
          currentFloorSurface = def.floorType;
          if (!visitedSet.has(def.id)) {
            visitedSet.add(def.id);
            state.visitedStores = Array.from(visitedSet);
            state.score = visitedSet.size;
          }
          updateZoneUI(def.name, def.category.toUpperCase(), def.signBg);
          return;
        }
      }
      if (px >= 44 && px <= 54 && pz >= -40 && pz <= -26) {
        currentFloorSurface = "ceramic";
        return updateZoneUI("Public Restrooms", "MALL AMENITIES", "#255070");
      }
      if (px >= 44 && px <= 54 && pz >= 26 && pz <= 40) {
        currentFloorSurface = "wood";
        return updateZoneUI("Relaxation Lounge", "MALL AMENITIES", "#3b6070");
      }
      currentFloorSurface = "terrazzo";
      if (px < -54) return updateZoneUI("West Gallery", "AUTO & HARDWARE", "#123352");
      if (Math.abs(px) <= 15 && Math.abs(pz) <= 14) return updateZoneUI("Central Atrium Plaza", "SHOPPING ARCADE", "#1e5f78");
      if (pz < -15 && pz > -26) return updateZoneUI("North Boulevard", "SHOPPING ARCADE", "#1e5f78");
      if (pz > 15 && pz < 26) return updateZoneUI("South Boulevard", "SHOPPING ARCADE", "#1e5f78");
      if (Math.abs(px) <= 8 && pz >= 26) return updateZoneUI("Main Entrance Foyer", "SHOPPING ARCADE", "#1e5f78");
      return updateZoneUI("Shopping Gallery", "SHOPPING ARCADE", "#1e5f78");
    }
    currentFloorSurface = "snow";
    updateZoneUI("Snowy City Boulevard", "WINTER CAMPUS", "#3b6c8c");
  }
  function setLocationMenuOpen(open) {
    if(open&&focusId)setFocus(null);
    btnLocations.setAttribute("aria-expanded",String(open));
    state.menuOpen = open;
    locationModal.classList.toggle("open", open);
    btnLocations.classList.toggle("active", open);
    if (open) {
      virtualJoystick.reset();
      player.keys.clear();
      dialoguePanel?.close();
      showPlaces();
    }else btnLocations.focus({preventScroll:true});
  }
  let refreshPeople,refreshArcade,talk=true;
  const portrait=document.querySelector("#portrait-view");
  const subject=new THREE22.Vector3(),axis=new THREE22.Vector3();
  let focusId=null;
  function setFocus(id){
    focusId=id;
    portrait.textContent=id?"بازگشت به بازی ×":"نمای نزدیک فروشنده";
    portrait.setAttribute("aria-pressed",String(!!id));
    document.body.classList.toggle("seller-view",!!id);
    player.group.visible=!id;
    cameraRig.camera.near=id ? .065 : .5;
    cameraRig.camera.updateProjectionMatrix();
  }
  portrait.onclick=()=>setFocus(focusId?null:dialoguePanel?.activeId);
  window.addEventListener("keydown",e=>{if(e.key==="Escape"&&focusId)setFocus(null)});
  function focusSeller(){
    const id=dialoguePanel?.activeId;
    const person=id && npcManager?.shopkeepers.slice(0,22).find(p=>p.storeId===id);
    portrait.hidden=!person;
    if(!focusId)return;
    if(!person||focusId!==id||player.isMoving||state.menuOpen||state.overviewMode){setFocus(null);return}
    const head=person.rig.head;
    head.getWorldPosition(subject);
    subject.y=1.605;
    const camera=cameraRig.camera;
    const yaw=person.baseYaw+head.rotation.y*.64;
    const range=.82/Math.tan(camera.fov*Math.PI/360)*.5;
    axis.set(Math.sin(yaw),0,Math.cos(yaw));
    camera.position.copy(subject).addScaledVector(axis,range);
    camera.position.y+=.061;
    camera.lookAt(subject);
    for(const npc of npcManager.shoppers)if(npc.rig.root.position.distanceToSquared(person.rig.root.position)<3)npc.rig.root.visible=false;
  }
  const chat=document.getElementById("btn-chat");
  chat?.addEventListener("click",()=>{
    talk=!talk;
    chat.textContent=talk?"Talk on":"Talk off";
    chat.setAttribute("aria-pressed",String(talk));
    if(!talk)dialoguePanel?.close();
  });
  cameraRig.obstacles=collision.colliders.filter(b=>b.tag?.includes("_wall_")||b.tag?.includes("_front_"));
  const viewBtn=document.getElementById("btn-view");
  viewBtn?.addEventListener("click",()=>{
    if(focusId){setFocus(null);return}
    if(cameraRig.isOverview())btnOverview.click();
    const near=cameraRig.targetDistance<9;
    cameraRig.setAngles(cameraRig.yaw,near ? .92 : .04,near ? 22 : 5.45);
    cameraRig.snapTo(player.x,player.z);
  });
  function enterMall() {
    if (state.screen === "playing") return;
    state.screen = "playing";
    player.teleport(22.45,18.35,Math.PI);
    cameraRig.setAngles(-.215,.06,isTouch?4.6:4.15);
    new THREE22.TextureLoader().load('assets/atrium.webp',map=>{
      if(disposed){map.dispose();return}
      map.colorSpace=THREE22.SRGBColorSpace
      map.mapping=THREE22.EquirectangularReflectionMapping
      scene.environment=map
      scene.environmentIntensity=1.05
    })
    const people=import("./atelier.js?v=6");
    const architecture=import("./arcade.js?v=6");
    people.then(m=>{refreshPeople=m.atelier(player,npcManager)}).catch(e=>console.warn("Base character fallback",e));
    shopArt((i,tex)=>{
      if(i===4)people.then(m=>m.faces(tex)).catch(console.warn);
      if(i===3)architecture.then(m=>{refreshArcade=m.arcade(stores,player,cameraRig,tex,artMaps)}).catch(console.warn);
    });
    titleOverlay.classList.add("hidden");
    hudEl.classList.add("visible");
    audio.unlock();
    voice.unlock();
    setTouchControls(true);
    cameraRig.snapTo(player.x, player.z);
  }
  startBtn.disabled=false;startBtn.textContent="Войти • "+cityText("Enter");
  startBtn.addEventListener("click", enterMall);
  function teleportToArea(area) {
    const loc = LOCATION_LIST.find((l) => l.id === area);
    if (!loc) return false;
    if (state.screen !== "playing") enterMall();
    setLocationMenuOpen(false);
    cameraRig.setOverview(false);
    state.overviewMode = false;
    btnOverview.classList.remove("active");
    btnOverview.textContent = "Overview";
    const resolved = collision.resolveCircle(loc.x, loc.z, 0.38);
    sunLight.shadow.needsUpdate=true;
    player.teleport(resolved.x, resolved.z, loc.yaw);
    detectCurrentZone(player.x, player.z);
    if(loc.id.startsWith("visit-")){
      cameraRig.setAngles(loc.yaw-Math.PI,.04,5.45);
    }else if (loc.group === "Iconic Landmarks") {
      const viewYaw = loc.z > 0 ? Math.PI : 0;
      cameraRig.setAngles(viewYaw, 0.38, 56);
    } else if (loc.id === "gov_center" || loc.id === "police") {
      cameraRig.setAngles(Math.PI, 0.88, 28);
    } else if (loc.id === "construction") {
      cameraRig.setAngles(0.3, 0.72, 42);
    } else {
      cameraRig.setAngles(0, 0.9, 24);
    }
    cameraRig.snapTo(player.x, player.z);
    renderer.render(scene, cameraRig.camera);
    return true;
  }
  for(const {def} of stores){
    const point=localToWorld(def,0,def.depth/2+2.25);
    LOCATION_LIST.push({id:"visit-"+def.id,label:def.name,subtitle:goods[def.number-1],group:"Магазины • Shops",...point,yaw:facingToRotationY(def.facing)+Math.PI});
  }
function makeDirectory(root,places,go){
 const labels=[
 ["سوپرمارکت","supermarket groceries"],["نانوایی و شیرینی","bakery cake bread"],["قصابی","butcher meat"],["ماهی‌فروشی","fish seafood"],["میوه و سبزیجات","fruit vegetables"],["لبنیات","dairy cheese milk"],
 ["پوشاک","clothing fashion"],["کفش","shoes footwear"],["داروخانه","pharmacy medicine"],["عطر و لوازم آرایشی","cosmetics perfume"],["لوازم الکترونیکی","electronics"],["موبایل","phone mobile"],
 ["کتاب و لوازم تحریر","books bookstore stationery"],["لوازم خانه","household goods"],["مبلمان","furniture"],["ورزش","sports equipment"],["اسباب‌بازی","toys"],["حیوانات خانگی","pet shop"],["گل‌فروشی","flowers"],["کافه و رستوران","cafe restaurant coffee"],["نمایشگاه خودرو","cars auto showroom"],["ابزارفروشی","tools hardware"]
 ];
 const city=[
 ["مرکز خرید","Торговый центр"],["خدمات دولتی","Госуслуги"],["کلانتری","Полиция"],["بیمارستان","Городская больница"],["دانشگاه","Университет"],["کارخانه خودرو","Автозавод"],["راه‌سازی","Дорожные работы"],
 ["میدان بزرگ","Дворцовая площадь"],["کلیسای چندگنبدی","Многоглавый собор"],["قلعهٔ تاریخی","Крепость"],["سالن اپرا","Оперный театр"],["کلیسای کنار کانال","Храм у канала"],["کاخ فواره‌ها","Дворец фонтанов"],["موزهٔ هنر","Музей искусств"],["برج دانشگاه","Башня академии"],["کلیسای طلایی","Золотой собор"],["یادمان دلاوری","Памятник доблести"]
 ];
 const groups=[
 ["همه","Все","M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z"],
 ["خوراکی و کافه","Еда","M4 3v6q3 4 6 0V3 M7 3v18 M19 21V3q-6 4-5 11h5"],
 ["پوشاک و زیبایی","Стиль","M8 3l-6 4 3 5 2-1v10h10V11l2 1 3-5-6-4q-4 5-8 0Z"],
 ["خانه و سرگرمی","Дом и досуг","M2 11l10-9 10 9 M5 10v11h14V10 M10 21v-6h4v6"],
 ["فناوری و خودرو","Техника","M3 4h18v13H3z M8 21h8 M12 17v4"],
 ["شهر و خدمات","Город","M3 21h18 M5 21V9h6v12 M11 21V3h8v18 M15 7h1 M15 11h1 M15 15h1"],
 ["دیدنی‌ها","Достопримечательности","M2 8l10-6 10 6H2 M5 11v7 M12 11v7 M19 11v7 M2 21h20"]
 ];
 const icon=d=>'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+d+'"/></svg>';
 const norm=x=>x.toLocaleLowerCase(cityLanguage).normalize('NFD').replace(/\p{M}/gu,'').replaceAll("ё","е").replaceAll("ي","ی").replaceAll("ك","ک").replace(/[\s\u200c\u064e-\u0654-]/g,"");
 const items=[];let n=0,s=0;
 for(const p of places){
   if(p.id==="hardware"||p.id==="showroom")continue;
   const shop=p.id.startsWith("visit-"),idx=shop?s++:n++;
   const [fa,extra]=(shop?labels:city)[idx];
   const category=shop?[1,1,1,1,1,1,2,2,5,2,4,4,3,3,3,3,3,3,3,1,4,4][idx]:idx<7?5:6;
   const image=shop?(idx<12?"market":"gallery"):idx===0?"dusk":"city";
   const cell=shop?idx%12:idx-1,cols=shop?3:4;
   const background='url("assets/'+image+'-v1.webp") '+(image==='dusk'?'75% center / cover':100*(cell%cols)/(cols-1)+'% '+100*Math.floor(cell/cols)/3+'% / '+(cols*100)+'% 400%');
   const ru=shop?p.label:extra;
   items.push({id:p.id,fa,ru,category,background,search:norm([p.label,p.subtitle,fa,cityText(fa),cityText(groups[category][0]),extra,p.id,...groups[category].slice(0,2)].join(" "))});
 }
 const nav=root.querySelector(".dir-nav"),list=root.querySelector(".dir-list"),input=root.querySelector("input"),status=root.querySelector(".dir-count");
 let active=0,loaded=false;
 const tabs=groups.map(([fa,ru,path],i)=>{
  const button=document.createElement("button");
  button.innerHTML=icon(path)+'<span>'+fa+'</span><small>'+items.filter(it=>!i||it.category===i).length+'</small>';
  button.title=cityText(fa)+" · "+ru;
  button.onclick=()=>{active=i;input.value="";draw();button.scrollIntoView({block:"nearest",inline:"nearest"})};
  nav.append(button);return button;
 });
 function draw(){
  const q=norm(input.value);
  const hits=items.filter(it=>q?it.search.includes(q):!active||it.category===active);
  tabs.forEach((b,i)=>b.setAttribute("aria-pressed",String((q?0:active)===i)));
  status.textContent=hits.length.toLocaleString(cityLanguage)+" · "+cityText("مقصدها");
  list.replaceChildren();list.scrollTop=0;
  if(!hits.length){list.innerHTML='<p class="dir-empty">مقصدی پیدا نشد. اسم کوتاه‌تری بنویس.</p>';return}
  for(let i=1;i<groups.length;i++){
   const group=hits.filter(it=>it.category===i);
   if(!group.length)continue;
   const title=document.createElement("h3");title.innerHTML=groups[i][0]+" <span lang=ru>"+groups[i][1]+"</span>";list.append(title);
   for(const it of group){
    const b=document.createElement("button");b.className="dir-place";b.dataset.locId=it.id;
    b.innerHTML='<span class="dir-thumb"></span><span class="dir-info"><b>'+it.fa+'</b><span lang="ru" dir="ltr">'+it.ru+'</span></span>'+icon('M19 12H5m6-6-6 6 6 6');
    b.firstChild.style.background=it.background;
    b.onclick=()=>go(it.id);list.append(b)
   }
  }
 }
 input.oninput=draw;
 root.addEventListener("keydown",e=>{
  if(e.key==="Escape")return;
  e.stopPropagation();
  if(e.key==="Enter"&&e.target===input){e.preventDefault();list.querySelector("button")?.click()}
  if(e.key==="Tab"){
    const focus=root.querySelectorAll("button,input"),first=focus[0],last=focus[focus.length-1];
    if(e.shiftKey&&e.target===first){e.preventDefault();last.focus()}
    else if(!e.shiftKey&&e.target===last){e.preventDefault();first.focus()}
  }
 });
 return ()=>{
  if(!loaded||input.value){input.value="";draw();loaded=true}
  root.querySelector("#btn-close-locations").focus({preventScroll:true});
 };
}
  const showPlaces=makeDirectory(locationModal,LOCATION_LIST,teleportToArea);
  btnLocations.addEventListener("click", () => {
    setLocationMenuOpen(!state.menuOpen);
  });
  btnCloseLocations.addEventListener("click", () => {
    setLocationMenuOpen(false);
  });
  locationModal.addEventListener("click", (e) => {
    if (e.target === locationModal) setLocationMenuOpen(false);
  });
  window.addEventListener("keydown", (e) => {
    if (e.code === "Escape" && state.menuOpen) {
      setLocationMenuOpen(false);
    }
  });
  btnOverview.addEventListener("click", () => {
    const next = !cameraRig.isOverview();
    cameraRig.setOverview(next);
    state.overviewMode = next;
    btnOverview.classList.toggle("active", next);
    btnOverview.textContent = next ? "Follow View" : "Overview";
  });
  btnAudio.addEventListener("click", () => {
    audio.unlock();
    const muted = audio.toggleMute();
    state.muted = muted;
    btnAudio.textContent = muted ? "Sound Off" : "Sound On";
  });
  const onResize = () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    renderer.setSize(w, h, false);
    cameraRig.resize(w, h);
  };
  window.addEventListener("resize", onResize);
  function stepSimulation(dt) {
    if (paused) return;
    const allowMove = state.screen === "playing" && !state.menuOpen;
    const subSteps = Math.max(1, Math.ceil(dt / 0.034));
    for (let k = 0; k < subSteps; k++) {
      player.update(dt / subSteps, cameraRig.getYaw(), collision, allowMove, virtualJoystick.state);
    }
    detectCurrentZone(player.x, player.z);
    if (npcManager) {
      npcManager.update(dt, player.x, player.z, cameraRig.distance<10 ? 25 : Math.max(58, cameraRig.getViewRadius() * 0.72));
    }
    if(npcManager && cameraRig.distance<10){
      const vx=Math.sin(cameraRig.yaw), vz=Math.cos(cameraRig.yaw);
      for(const {rig} of npcManager.shoppers){
        const x=rig.root.position.x-player.x,z=rig.root.position.z-player.z;
        const along=x*vx+z*vz;
        if(along>-1.9 && along<cameraRig.distance && Math.abs(x*vz-z*vx)<.79)rig.root.visible=false;
      }
    }
    zoneCuller.update(player.x, player.z, cameraRig.distance<10?64:cameraRig.getViewRadius());
    factory.update(dt);
    winterConstruction.update(dt, player.x, player.z);
    skylightTime += dt * 0.035;
    const sunOffsetX = 34 + Math.sin(skylightTime) * 5;
    const sunOffsetZ = 25 + Math.cos(skylightTime) * 4;
    sunLight.position.set(player.x + sunOffsetX, 48, player.z + sunOffsetZ);
    sunLight.target.position.set(player.x, 0, player.z);
    sunLight.target.updateMatrixWorld();
    cameraRig.update(dt, player.x, player.z, state.screen === "title");
    const close=cameraRig.distance<10;
    scene.fog.near=close?20:220;scene.fog.far=close?85:560;
    const night=close && Math.abs(player.z)<42 && player.x>-83 && player.x<55;
    const targetLight=night?1.39:2.42;
    glassLight.position.set(player.x-1.6,3.04,player.z-.55);
    glassLight.intensity+=(night?10-glassLight.intensity:-glassLight.intensity)*Math.min(1,dt*4);
    if(focusId){glassLight.position.copy(subject);glassLight.position.x-=.84;glassLight.position.y+=.88;glassLight.position.z+=1.38;glassLight.intensity=2.65}

    const extent=close ? 16 : shadowExtent;
    const sc=sunLight.shadow.camera;
    if(sc.right!==extent){
      sc.left=sc.bottom=-extent;sc.right=sc.top=extent;sc.updateProjectionMatrix();sunLight.shadow.needsUpdate=true
    }
    sunLight.intensity+=(targetLight-sunLight.intensity)*Math.min(1,dt*4);
    player.speedScale=night ? (isTouch ? .45 : .38) : (isTouch?1.45:1);
    if (dialoguePanel) {
      dialoguePanel.update(
        player.x,
        player.z,
        talk && state.screen === "playing" && !state.overviewMode && !state.menuOpen
      );
    }
    focusSeller();
    state.player.x = Number(player.x.toFixed(2));
    state.player.y = 0;
    state.player.z = Number(player.z.toFixed(2));
    state.player.yaw = Number(player.yaw.toFixed(2));
    state.player.moving = player.isMoving;
  }
  window.game = {
    state,
    sim(seconds) {
      const fixed = 1 / 60;
      const steps = Math.max(1, Math.round(seconds / fixed));
      for (let i = 0; i < steps; i++) {
        stepSimulation(fixed);
      }
      renderer.render(scene, cameraRig.camera);
    },
    pause() {
      paused = true;
    },
    resume() {
      paused = false;
    },
    teleportTo(x, z, yaw) {
      const resolved = collision.resolveCircle(x, z, 0.38);
      player.teleport(resolved.x, resolved.z, yaw);
      detectCurrentZone(player.x, player.z);
      cameraRig.snapTo(player.x, player.z);
      renderer.render(scene, cameraRig.camera);
    },
    teleportToStore(storeIdOrNumber) {
      const match = stores.find(
        (s) => s.def.id === storeIdOrNumber || s.def.number === storeIdOrNumber
      );
      if (!match) return false;
      const resolved = collision.resolveCircle(match.entryPoint.x, match.entryPoint.z, 0.38);
      player.teleport(resolved.x, resolved.z);
      detectCurrentZone(player.x, player.z);
      cameraRig.snapTo(player.x, player.z);
      renderer.render(scene, cameraRig.camera);
      return true;
    },
    teleportToArea,
    getSpeakers() {
      return npcManager ? npcManager.getSpeakerAnchors().map((s) => ({ id: s.id, x: s.x, z: s.z })) : [];
    },
    getLocationList() {
      return LOCATION_LIST.map((l) => ({ ...l }));
    },
    getStoreList() {
      return stores.map((s) => ({
        id: s.def.id,
        number: s.def.number,
        name: s.def.name,
        category: s.def.category,
        entryPoint: { ...s.entryPoint }
      }));
    },
    setOverview(enabled) {
      cameraRig.setOverview(enabled);
      state.overviewMode = enabled;
      btnOverview.classList.toggle("active", enabled);
      btnOverview.textContent = enabled ? "Follow View" : "Overview";
    }
  };
  let frames = 0;
  let accMs = 0;
  let cooldown = 0;
  // Bound shadow fill cost during sustained slow rendering. Ignore tab switches.
  let slowFrames = 0;
  let reducedShadows = false;
  function adaptResolution(rawDt) {
    if (!reducedShadows && !document.hidden && rawDt > 0 && rawDt < 1.5) {
      slowFrames = rawDt > 0.034 ? slowFrames + 1 : Math.max(0, slowFrames - 2);
      if (slowFrames >= 8) {
        reducedShadows = true;
        const shadow = sunLight.shadow;
        const size = isTouch ? 768 : 1024;
        shadow.mapSize.set(size, size);
        shadow.map?.dispose();
        shadow.map = null;
        shadow.needsUpdate = true;
      }
    }
    if (rawDt > 1 || document.hidden) return;
    frames++;
    accMs += rawDt * 1e3;
    if (frames < 40 && (frames < 12 || accMs < 1200)) return;
    const avg = accMs / frames;
    frames = 0;
    accMs = 0;
    if (cooldown > 0) {
      cooldown--;
      return;
    }
    let next = pixelRatio;
    if (avg > 24 && pixelRatio > minRatio) next = Math.max(minRatio, pixelRatio * 0.85);
    else if (avg < 13.5 && pixelRatio < maxRatio) next = Math.min(maxRatio, pixelRatio * 1.12);
    if (Math.abs(next - pixelRatio) > 0.01) {
      pixelRatio = next;
      renderer.setPixelRatio(pixelRatio);
      renderer.setSize(window.innerWidth, window.innerHeight, false);
      cooldown = 2;
    }
  }
  const timer = new THREE22.Timer();
  let shadowFrame=0;
  function animate(time) {
    if(disposed)return
    if(document.hidden||state.screen==="title"){frameId=requestAnimationFrame(animate);return}
    const start=performance.now()
    const schedule=()=>{if(!disposed)frameId=requestAnimationFrame(animate)}
    if(state.menuOpen){schedule();return}
    timer.update(time);
    const rawDt = timer.getDelta();
    const dt = Math.min(rawDt, 0.1);
    adaptResolution(rawDt);
    stepSimulation(dt);
    refreshPeople?.(dt,dialoguePanel?.speaker==="npc"?dialoguePanel.activeId:null);refreshArcade?.();
    // Reuse shadows only on slow frames. Teleports always request a new map.
    const reuse=reducedShadows && !player.isMoving && state.screen==="playing" && !state.overviewMode;
    sunLight.shadow.autoUpdate=!reuse;
    if(!reuse||++shadowFrame%3===0) sunLight.shadow.needsUpdate=true;
    renderer.render(scene, cameraRig.camera);
    if(software || performance.now()-start>70)setTimeout(schedule,32)
    else schedule()
  }
  detectCurrentZone(player.x, player.z);
  cameraRig.update(0.016, player.x, player.z, true);
  zoneCuller.update(player.x, player.z, cameraRig.getViewRadius());
  if(!disposed)frameId=requestAnimationFrame(animate);
}
initGame().catch((err) => {
  console.error("Failed to initialize Grand Mall Explorer:", err);
});
