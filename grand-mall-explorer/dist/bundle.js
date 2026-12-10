var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// node_modules/howler/dist/howler.js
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

// src/main.ts
import * as THREE14 from "three";
import { GLTFLoader as GLTFLoader2 } from "three/addons/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

// src/platform.ts
function setTouchControls(enabled, onLook) {
  if (!enabled) {
    window.pillowfort?.gamepad?.setControls(null);
    return;
  }
  window.pillowfort?.gamepad?.setControls({
    dpad: "wasd",
    look: onLook,
    zoom: true
  });
}

// src/systems/audio.ts
var import_howler = __toESM(require_howler(), 1);
var MallAudio = class {
  ambience = null;
  stepMarble = null;
  stepWood = null;
  unlocked = false;
  muted = false;
  unlock() {
    if (this.unlocked) return;
    this.unlocked = true;
    try {
      this.ambience = new import_howler.Howl({
        src: ["assets/audio/mall_ambience.mp3"],
        loop: true,
        volume: 0.24,
        html5: false
      });
      this.stepMarble = new import_howler.Howl({
        src: ["assets/audio/step_marble.wav"],
        volume: 0.22
      });
      this.stepWood = new import_howler.Howl({
        src: ["assets/audio/step_wood.wav"],
        volume: 0.24
      });
      if (!this.muted) {
        this.ambience.play();
      }
    } catch {
    }
  }
  playFootstep(surface) {
    if (!this.unlocked || this.muted) return;
    const sound = surface === "wood" ? this.stepWood : this.stepMarble;
    if (!sound) return;
    try {
      const id = sound.play();
      sound.rate(0.92 + Math.random() * 0.16, id);
    } catch {
    }
  }
  toggleMute() {
    this.muted = !this.muted;
    import_howler.Howler.mute(this.muted);
    if (!this.muted && this.unlocked && this.ambience && !this.ambience.playing()) {
      this.ambience.play();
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
  tex.anisotropy = Math.min(8, maxAnisotropy);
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
    plasterRoughness
  ] = await Promise.all([
    loader.loadAsync("assets/textures/mall_terrazzo.png"),
    loader.loadAsync("assets/textures/mall_terrazzo_normal.png"),
    loader.loadAsync("assets/textures/mall_terrazzo_roughness.png"),
    loader.loadAsync("assets/textures/wood_parquet.png"),
    loader.loadAsync("assets/textures/wood_parquet_normal.png"),
    loader.loadAsync("assets/textures/wood_parquet_roughness.png"),
    loader.loadAsync("assets/textures/ceramic_tile.png"),
    loader.loadAsync("assets/textures/ceramic_tile_normal.png"),
    loader.loadAsync("assets/textures/ceramic_tile_roughness.png"),
    loader.loadAsync("assets/textures/wall_plaster.png"),
    loader.loadAsync("assets/textures/wall_plaster_normal.png"),
    loader.loadAsync("assets/textures/wall_plaster_roughness.png")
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
    plasterRoughness: configureTileTexture(plasterRoughness, 1, 1, maxAniso, false)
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
  colliders = [];
  bounds = { minX: -54.5, maxX: 54.5, minZ: -40.5, maxZ: 40.5 };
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
  camera;
  target = new THREE2.Vector3(0, 0.9, 24);
  desiredTarget = new THREE2.Vector3(0, 0.9, 24);
  /** Horizontal orbit yaw around the player (radians). Default 0 = looking North (-Z) */
  yaw = 0;
  targetYaw = 0;
  /** High-angle isometric pitch above horizontal (radians). ~54 deg gives clear interior visibility */
  pitch = 0.96;
  targetPitch = 0.96;
  /** Distance from target */
  distance = 22;
  targetDistance = 22;
  minDistance = 11;
  maxDistance = 46;
  minPitch = 0.68;
  maxPitch = 1.25;
  overviewMode = false;
  isDragging = false;
  lastPointerX = 0;
  lastPointerY = 0;
  canvas;
  constructor(canvas, aspect) {
    this.canvas = canvas;
    this.camera = new THREE2.PerspectiveCamera(42, aspect, 0.5, 260);
    this.updateCameraTransform();
    this.bindEvents();
  }
  bindEvents() {
    this.canvas.addEventListener("pointerdown", this.onPointerDown);
    window.addEventListener("pointermove", this.onPointerMove);
    window.addEventListener("pointerup", this.onPointerUp);
    this.canvas.addEventListener("wheel", this.onWheel, { passive: false });
    this.canvas.addEventListener("contextmenu", (e) => e.preventDefault());
  }
  dispose() {
    this.canvas.removeEventListener("pointerdown", this.onPointerDown);
    window.removeEventListener("pointermove", this.onPointerMove);
    window.removeEventListener("pointerup", this.onPointerUp);
    this.canvas.removeEventListener("wheel", this.onWheel);
  }
  onPointerDown = (e) => {
    if (e.button !== 0 && e.button !== 2) return;
    this.isDragging = true;
    this.lastPointerX = e.clientX;
    this.lastPointerY = e.clientY;
  };
  onPointerMove = (e) => {
    if (!this.isDragging) return;
    const dx = e.clientX - this.lastPointerX;
    const dy = e.clientY - this.lastPointerY;
    this.lastPointerX = e.clientX;
    this.lastPointerY = e.clientY;
    this.rotateBy(dx, dy);
  };
  onPointerUp = () => {
    this.isDragging = false;
  };
  onWheel = (e) => {
    e.preventDefault();
    if (this.overviewMode) {
      this.overviewMode = false;
    }
    const delta = Math.sign(e.deltaY) * Math.min(Math.abs(e.deltaY), 120) * 0.025;
    this.targetDistance = THREE2.MathUtils.clamp(
      this.targetDistance + delta,
      this.minDistance,
      this.maxDistance
    );
  };
  rotateBy(dx, dy) {
    this.targetYaw -= dx * 65e-4;
    this.targetPitch = THREE2.MathUtils.clamp(
      this.targetPitch + dy * 45e-4,
      this.minPitch,
      this.maxPitch
    );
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
    this.target.set(x, 0.9, z);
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
      this.targetYaw += dt * 0.06;
      this.desiredTarget.set(0, 0.5, 4);
      this.target.lerp(this.desiredTarget, smooth);
      this.yaw = THREE2.MathUtils.lerp(this.yaw, this.targetYaw, smooth);
      this.pitch = THREE2.MathUtils.lerp(this.pitch, 0.92, smooth);
      this.distance = THREE2.MathUtils.lerp(this.distance, 42, smooth);
    } else if (this.overviewMode) {
      this.desiredTarget.set(0, 0.5, 0);
      this.target.lerp(this.desiredTarget, smooth);
      this.yaw = THREE2.MathUtils.lerp(this.yaw, this.targetYaw, smooth);
      this.pitch = THREE2.MathUtils.lerp(this.pitch, 1.12, smooth);
      this.distance = THREE2.MathUtils.lerp(this.distance, 114, smooth);
    } else {
      this.desiredTarget.set(playerX, 0.95, playerZ);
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
    this.camera.lookAt(this.target);
  }
};

// src/systems/player.ts
import * as THREE3 from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
var PlayerController = class {
  group = new THREE3.Group();
  x = 0;
  z = 25.5;
  yaw = Math.PI;
  // Facing North (-Z) into the mall plaza
  isMoving = false;
  radius = 0.38;
  walkSpeed = 6.2;
  // meters/sec brisk comfortable exploration pace
  keys = /* @__PURE__ */ new Set();
  walkPhase = 0;
  lastStepSign = 1;
  idleTime = 0;
  // Articulated rig references from player.glb
  pelvis = null;
  torso = null;
  leftArm = null;
  rightArm = null;
  leftLeg = null;
  rightLeg = null;
  basePelvisY = 0.88;
  onStep = null;
  constructor(onStep) {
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
  onKeyDown = (e) => {
    const code = e.code;
    if (code === "KeyW" || code === "KeyA" || code === "KeyS" || code === "KeyD" || code === "ArrowUp" || code === "ArrowDown" || code === "ArrowLeft" || code === "ArrowRight") {
      e.preventDefault();
      this.keys.add(code);
    }
  };
  onKeyUp = (e) => {
    this.keys.delete(e.code);
  };
  onBlur = () => {
    this.keys.clear();
  };
  teleport(x, z, yaw) {
    this.x = x;
    this.z = z;
    if (typeof yaw === "number") {
      this.yaw = yaw;
    }
    this.group.position.set(this.x, 0, this.z);
    this.group.rotation.y = this.yaw;
  }
  readMoveInput() {
    let right = 0;
    let forward = 0;
    if (this.keys.has("KeyW") || this.keys.has("ArrowUp")) forward += 1;
    if (this.keys.has("KeyS") || this.keys.has("ArrowDown")) forward -= 1;
    if (this.keys.has("KeyD") || this.keys.has("ArrowRight")) right += 1;
    if (this.keys.has("KeyA") || this.keys.has("ArrowLeft")) right -= 1;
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
        break;
      }
    }
    const mag = Math.hypot(right, forward);
    if (mag > 1) {
      right /= mag;
      forward /= mag;
    }
    return { right, forward };
  }
  update(dt, cameraYaw, collision, allowInput) {
    const input = allowInput ? this.readMoveInput() : { right: 0, forward: 0 };
    const inputMag = Math.hypot(input.right, input.forward);
    if (inputMag > 0.05) {
      this.isMoving = true;
      const sinY = Math.sin(cameraYaw);
      const cosY = Math.cos(cameraYaw);
      const moveX = input.right * cosY - input.forward * sinY;
      const moveZ = -input.right * sinY - input.forward * cosY;
      const stepX = moveX * this.walkSpeed * dt;
      const stepZ = moveZ * this.walkSpeed * dt;
      const resolved = collision.resolveCircle(this.x + stepX, this.z + stepZ, this.radius);
      this.x = resolved.x;
      this.z = resolved.z;
      const targetYaw = Math.atan2(moveX, moveZ);
      let diff = targetYaw - this.yaw;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      this.yaw += diff * Math.min(1, dt * 13);
      this.walkPhase += dt * 10.5 * Math.min(1, inputMag);
      const stepSign = Math.sin(this.walkPhase) >= 0 ? 1 : -1;
      if (stepSign !== this.lastStepSign) {
        this.lastStepSign = stepSign;
        if (this.onStep) this.onStep();
      }
    } else {
      this.isMoving = false;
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
      const bob = Math.abs(Math.cos(this.walkPhase)) * 0.045;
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
        const c = k === 1 ? col2 : col;
        mBox(parent, sw - k * 0.012, 0.055, sd, x, y + 0.028 + k * 0.058, z, c, 0.82);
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
        const c = mCone(g, 0.04, 0.2, fx, 0.24, fz, 15891236, 0.55);
        c.rotation.x = Math.PI / 2;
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
  for (const [ox, oy, oz, c] of offsets) {
    mSphere(g, 0.065, 0.058, 0.065, ox, oy, oz, c, 0.6);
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
  const c = Math.cos(rot);
  const s = Math.sin(rot);
  return {
    x: def.x + lx * c + lz * s,
    z: def.z - lx * s + lz * c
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
function buildStoreShell(ctx) {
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
    roughness: def.floorType === "wood" ? 0.62 : 0.36,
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
    opacity: 0.3,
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
  const signW = Math.min(w - 0.6, 8.2);
  const signH = 0.88;
  const signTex = createSignTexture(def.name, def.signBg, def.signFg, def.category);
  const signMat = new THREE5.MeshStandardMaterial({
    map: signTex,
    roughness: 0.28,
    metalness: 0.08,
    emissive: new THREE5.Color(def.signBg),
    emissiveIntensity: 0.14
  });
  const signBoard = new THREE5.Mesh(new THREE5.BoxGeometry(signW, signH, 0.16), [
    frameMat,
    frameMat,
    frameMat,
    frameMat,
    signMat,
    signMat
  ]);
  signBoard.position.set(0, h + 0.34, frontZ + 0.12);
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
  const surroundMat = new THREE6.MeshStandardMaterial({
    color: 11845320,
    roughness: 0.88
  });
  const surround = new THREE6.Mesh(new THREE6.PlaneGeometry(240, 200), surroundMat);
  surround.rotation.x = -Math.PI / 2;
  surround.position.y = -0.06;
  surround.receiveShadow = true;
  group.add(surround);
  const lawnMat = new THREE6.MeshStandardMaterial({ color: 6458450, roughness: 0.9 });
  for (const [lx, lz, lw, ld] of [
    [-34, 48, 42, 12],
    [34, 48, 42, 12],
    [-34, -48, 42, 12],
    [34, -48, 42, 12]
  ]) {
    const lawn = new THREE6.Mesh(new THREE6.PlaneGeometry(lw, ld), lawnMat);
    lawn.rotation.x = -Math.PI / 2;
    lawn.position.set(lx, -0.04, lz);
    lawn.receiveShadow = true;
    group.add(lawn);
  }
  const mallFloorPbr = clonePBRSet(textures, "terrazzo", 28, 22);
  const mallFloorMat = new THREE6.MeshStandardMaterial({
    map: mallFloorPbr.map,
    normalMap: mallFloorPbr.normalMap,
    normalScale: new THREE6.Vector2(0.4, 0.4),
    roughnessMap: mallFloorPbr.roughnessMap,
    color: 15525595,
    roughness: 0.36,
    metalness: 0.08
  });
  const mallFloor = new THREE6.Mesh(new THREE6.PlaneGeometry(110, 82), mallFloorMat);
  mallFloor.rotation.x = -Math.PI / 2;
  mallFloor.position.y = 0;
  mallFloor.receiveShadow = true;
  group.add(mallFloor);
  const runnerMat = new THREE6.MeshStandardMaterial({
    color: 14274753,
    roughness: 0.38,
    metalness: 0.06
  });
  const brassMat = new THREE6.MeshStandardMaterial({
    color: 12886370,
    roughness: 0.28,
    metalness: 0.78
  });
  for (const bz of [-20.5, 20.5]) {
    const strip = new THREE6.Mesh(new THREE6.PlaneGeometry(102, 2.4), runnerMat);
    strip.rotation.x = -Math.PI / 2;
    strip.position.set(0, 6e-3, bz);
    strip.receiveShadow = true;
    group.add(strip);
    for (const off of [-1.25, 1.25]) {
      const brass = new THREE6.Mesh(new THREE6.PlaneGeometry(102, 0.08), brassMat);
      brass.rotation.x = -Math.PI / 2;
      brass.position.set(0, 8e-3, bz + off);
      group.add(brass);
    }
  }
  const nsStrip = new THREE6.Mesh(new THREE6.PlaneGeometry(3.6, 78), runnerMat);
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
    new THREE6.MeshStandardMaterial({ color: 14537925, roughness: 0.28, metalness: 0.1 })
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
  buildPerimeterWalls(group, collision, textures);
  buildInformationKiosk(group, collision);
  buildPlazaLandscaping(group, collision, pottedTreeTemplate);
  buildWayfindingAndAmenities(group, collision, pottedTreeTemplate);
  buildPublicRestrooms(group, collision, textures);
  buildRelaxationLounge(group, collision, textures, pottedTreeTemplate);
  return { group };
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
  addWallSegment(-30.35, 40.35, 48.7, wallT, "ext_south_l");
  addWallSegment(30.35, 40.35, 48.7, wallT, "ext_south_r");
  buildEntrancePortal(group, 0, 40.35, 12, 0, "\u0413\u041B\u0410\u0412\u041D\u042B\u0419 \u0412\u0425\u041E\u0414", "\u0422\u041E\u0420\u0413\u041E\u0412\u042B\u0419 \u0426\u0415\u041D\u0422\u0420", "#1e5f78");
  addWallSegment(-29.85, -40.35, 49.7, wallT, "ext_north_l");
  addWallSegment(29.85, -40.35, 49.7, wallT, "ext_north_r");
  buildEntrancePortal(group, 0, -40.35, 10, Math.PI, "\u0412\u042B\u0425\u041E\u0414", "\u0421\u0415\u0412\u0415\u0420\u041D\u042B\u0419 \u0412\u0425\u041E\u0414 \u2022 \u0412\u042B\u0425\u041E\u0414", "#2b5876");
  addWallSegment(-54.35, -22.35, wallT, 36.7, "ext_west_n");
  addWallSegment(-54.35, 22.35, wallT, 36.7, "ext_west_s");
  buildEntrancePortal(group, -54.35, 0, 8, Math.PI / 2, "\u0417\u0410\u041F\u0410\u0414\u041D\u042B\u0419 \u0412\u0425\u041E\u0414", "\u0422\u041E\u0420\u0413\u041E\u0412\u042B\u0419 \u0426\u0415\u041D\u0422\u0420", "#2b5876");
  addWallSegment(54.35, -22.35, wallT, 36.7, "ext_east_n");
  addWallSegment(54.35, 22.35, wallT, 36.7, "ext_east_s");
  buildEntrancePortal(group, 54.35, 0, 8, -Math.PI / 2, "\u0412\u041E\u0421\u0422\u041E\u0427\u041D\u042B\u0419 \u0412\u0425\u041E\u0414", "\u0422\u041E\u0420\u0413\u041E\u0412\u042B\u0419 \u0426\u0415\u041D\u0422\u0420", "#2b5876");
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
    const tree = cloneTree(pottedTreeTemplate, 0, 0, 1.18);
    tree.position.y = 0.42;
    island.add(tree);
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
    { x: -7.5, z: 19.5, title: "\u0417\u0410\u041F\u0410\u0414\u041D\u041E\u0415 \u041A\u0420\u042B\u041B\u041E", sub: "\u0422\u0415\u0425\u041D\u0418\u041A\u0410 \u2022 \u041C\u0415\u0411\u0415\u041B\u042C \u2022 \u0421\u041F\u041E\u0420\u0422", rotY: 0.35 },
    { x: 7.5, z: 19.5, title: "\u0412\u041E\u0421\u0422\u041E\u0427\u041D\u041E\u0415 \u041A\u0420\u042B\u041B\u041E", sub: "\u041A\u041D\u0418\u0413\u0418 \u2022 \u0418\u0413\u0420\u0423\u0428\u041A\u0418 \u2022 \u0426\u0412\u0415\u0422\u042B", rotY: -0.35 },
    { x: -7.5, z: -19.5, title: "\u0413\u0410\u0421\u0422\u0420\u041E\u041D\u041E\u041C\u0418\u042F", sub: "\u0421\u0423\u041F\u0415\u0420\u041C\u0410\u0420\u041A\u0415\u0422 \u2022 \u041F\u0415\u041A\u0410\u0420\u041D\u042F \u2022 \u041C\u042F\u0421\u041E", rotY: -0.35 },
    { x: 7.5, z: -19.5, title: "\u041A\u0410\u0424\u0415 \u0418 \u0423\u0421\u041B\u0423\u0413\u0418", sub: "\u041E\u0412\u041E\u0429\u0418 \u2022 \u041A\u0410\u0424\u0415 \u2022 \u0422\u0423\u0410\u041B\u0415\u0422\u042B", rotY: 0.35 }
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
  const benchXs = [-42, -21, 21, 42];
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
    [18, 45.5]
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
import * as THREE11 from "three";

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
  return { x: 4.4, z: 1.8 };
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
  for (let c = 0; c < 3; c++) {
    addCylinder(group, 0.055, 0.05, 0.08, 2.1 + c * 0.22, 1.62, -5.85, 16777215, 0.25);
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
  cafe_restaurant: buildCafeRestaurant
};
function buildAllStores(parent, collision, textures, shoppingCartTemplate, pottedTreeTemplate) {
  const storesRoot = new THREE11.Group();
  storesRoot.name = "All20Stores";
  parent.add(storesRoot);
  const instances = [];
  for (const def of STORE_DEFINITIONS) {
    const group = new THREE11.Group();
    const ctx = {
      def,
      group,
      collision,
      textures,
      shoppingCartTemplate,
      pottedTreeTemplate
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

// src/systems/npcs.ts
import * as THREE12 from "three";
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
  const root = new THREE12.Group();
  const model = template.clone(true);
  const matMap = {
    Jacket: new THREE12.MeshStandardMaterial({ color: appearance.jacket, roughness: 0.72 }),
    Shirt: new THREE12.MeshStandardMaterial({ color: appearance.shirt, roughness: 0.75 }),
    Pants: new THREE12.MeshStandardMaterial({ color: appearance.pants, roughness: 0.78 }),
    Hair: new THREE12.MeshStandardMaterial({ color: appearance.hair, roughness: 0.8 }),
    Skin: new THREE12.MeshStandardMaterial({ color: appearance.skin, roughness: 0.65 }),
    Shoe: new THREE12.MeshStandardMaterial({ color: appearance.shoe, roughness: 0.55 })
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
  const box = new THREE12.Box3().setFromObject(model);
  if (isFinite(box.min.y)) {
    model.position.y -= box.min.y;
  }
  const scale = appearance.scale ?? 1;
  model.scale.setScalar(scale);
  const shadowDisc = new THREE12.Mesh(
    new THREE12.CircleGeometry(0.36, 16),
    new THREE12.MeshBasicMaterial({
      color: 1054752,
      transparent: true,
      opacity: 0.18,
      depthWrite: false
    })
  );
  shadowDisc.rotation.x = -Math.PI / 2;
  shadowDisc.position.y = 0.018;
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
    const apron = new THREE12.Mesh(
      new THREE12.BoxGeometry(0.36, 0.48, 0.04),
      new THREE12.MeshStandardMaterial({ color: appearance.apronColor, roughness: 0.82 })
    );
    apron.position.set(0, 0.16, 0.13);
    torso.add(apron);
    const badge = new THREE12.Mesh(
      new THREE12.BoxGeometry(0.11, 0.055, 0.015),
      new THREE12.MeshStandardMaterial({ color: 16777215, roughness: 0.35 })
    );
    badge.position.set(-0.09, 0.34, 0.15);
    torso.add(badge);
  }
  if (rightArm && appearance.shoppingBagColor !== void 0) {
    const bagGroup = new THREE12.Group();
    bagGroup.position.set(0, -0.56, 0.04);
    const bagBody = new THREE12.Mesh(
      new THREE12.BoxGeometry(0.12, 0.28, 0.24),
      new THREE12.MeshStandardMaterial({ color: appearance.shoppingBagColor, roughness: 0.6 })
    );
    bagBody.position.y = -0.14;
    bagBody.castShadow = true;
    bagGroup.add(bagBody);
    const handle = new THREE12.Mesh(
      new THREE12.TorusGeometry(0.055, 0.01, 6, 12, Math.PI),
      new THREE12.MeshStandardMaterial({ color: 15920353, roughness: 0.7 })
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
  group = new THREE12.Group();
  shopkeepers = [];
  shoppers = [];
  nodes = [];
  collision;
  constructor(characterTemplate, stores, collision) {
    this.group.name = "MallNPCs";
    this.collision = collision;
    this.buildShopkeepers(characterTemplate, stores);
    this.buildWaypointGraph(stores);
    this.buildShoppers(characterTemplate, 28);
  }
  /** Read-only view of shopkeepers (used by the dialogue panel). */
  getShopkeeperAnchors() {
    return this.shopkeepers.map((s) => ({ storeId: s.storeId, x: s.x, z: s.z, head: s.rig.head }));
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
    const northXs = [-46, -33, -23, -13, -3, 3, 13.5, 24.5, 33, 45];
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
    for (const idx of [0, 1, 3, 4, 5, 6, 8, 9]) {
      this.connect(nNorthLane[idx], nSouthLane[idx]);
    }
    const southXs = [-45, -33, -23, -15, -3, 3, 17, 23, 33, 45];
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
    for (const idx of [0, 1, 3, 4, 5, 6, 8, 9]) {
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
    this.connect(pN, nSouthLane[4]);
    this.connect(pN, nSouthLane[5]);
    this.connect(pS, sNorthLane[4]);
    this.connect(pS, sNorthLane[5]);
    const foyerL = this.addNode("foyer_l", -2.6, 32);
    const foyerR = this.addNode("foyer_r", 2.6, 32);
    const northExitL = this.addNode("nexit_l", -2.6, -32);
    const northExitR = this.addNode("nexit_r", 2.6, -32);
    this.connect(foyerL, foyerR);
    this.connect(foyerL, sSouthLane[4]);
    this.connect(foyerR, sSouthLane[5]);
    this.connect(northExitL, northExitR);
    this.connect(northExitL, nNorthLane[4]);
    this.connect(northExitR, nNorthLane[5]);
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
    this.connect(nSouthLane[1], promW2);
    this.connect(promW2, sNorthLane[1]);
    this.connect(nSouthLane[8], promE2);
    this.connect(promE2, sNorthLane[8]);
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
  update(dt, playerX, playerZ) {
    for (let i = 0; i < this.shopkeepers.length; i++) {
      const sk = this.shopkeepers[i];
      sk.phase += dt;
      const breath = Math.sin(sk.phase * 2.1) * 0.012;
      if (sk.rig.pelvis) {
        sk.rig.pelvis.position.y = sk.rig.basePelvisY + breath;
      }
      const dx = playerX - sk.x;
      const dz = playerZ - sk.z;
      const dist = Math.hypot(dx, dz);
      let desiredHeadYaw = Math.sin(sk.phase * 0.65 + sk.lookSeed) * 0.34;
      let waveAmount = 0;
      if (dist < 5) {
        const toPlayerYaw = Math.atan2(dx, dz);
        let rel = toPlayerYaw - sk.baseYaw;
        while (rel > Math.PI) rel -= Math.PI * 2;
        while (rel < -Math.PI) rel += Math.PI * 2;
        desiredHeadYaw = THREE12.MathUtils.clamp(rel, -0.75, 0.75);
        if (dist < 3.6) {
          waveAmount = Math.sin(sk.phase * 5.2) * 0.18;
        }
      }
      const lerpRate2 = Math.min(1, dt * 6);
      if (sk.rig.head) {
        sk.rig.head.rotation.y = THREE12.MathUtils.lerp(sk.rig.head.rotation.y, desiredHeadYaw, lerpRate2);
      }
      if (sk.rig.torso) {
        sk.rig.torso.rotation.y = THREE12.MathUtils.lerp(
          sk.rig.torso.rotation.y,
          Math.sin(sk.phase * 0.4 + sk.lookSeed) * 0.08,
          lerpRate2
        );
      }
      if (sk.rig.rightArm) {
        sk.rig.rightArm.rotation.x = THREE12.MathUtils.lerp(
          sk.rig.rightArm.rotation.x,
          dist < 3.6 ? -0.45 + waveAmount : 0.05,
          lerpRate2
        );
      }
      if (sk.rig.leftArm) {
        sk.rig.leftArm.rotation.x = THREE12.MathUtils.lerp(sk.rig.leftArm.rotation.x, -0.05, lerpRate2);
      }
    }
    const lerpRate = Math.min(1, dt * 10);
    for (let i = 0; i < this.shoppers.length; i++) {
      const npc = this.shoppers[i];
      if (npc.pauseTimer > 0) {
        npc.pauseTimer -= dt;
        npc.idleTime += dt;
        this.animateShopperIdle(npc, lerpRate);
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
        npc.walkPhase += dt * npc.speed * 4.4;
        const swing = Math.sin(npc.walkPhase);
        const bob = Math.abs(Math.cos(npc.walkPhase)) * 0.038;
        if (npc.rig.leftLeg) npc.rig.leftLeg.rotation.x = THREE12.MathUtils.lerp(npc.rig.leftLeg.rotation.x, swing * 0.52, lerpRate);
        if (npc.rig.rightLeg) npc.rig.rightLeg.rotation.x = THREE12.MathUtils.lerp(npc.rig.rightLeg.rotation.x, -swing * 0.52, lerpRate);
        if (npc.rig.leftArm) npc.rig.leftArm.rotation.x = THREE12.MathUtils.lerp(npc.rig.leftArm.rotation.x, -swing * 0.4, lerpRate);
        if (npc.rig.rightArm) npc.rig.rightArm.rotation.x = THREE12.MathUtils.lerp(npc.rig.rightArm.rotation.x, swing * 0.25, lerpRate);
        if (npc.rig.pelvis) npc.rig.pelvis.position.y = THREE12.MathUtils.lerp(npc.rig.pelvis.position.y, npc.rig.basePelvisY + bob, lerpRate);
        if (npc.rig.torso) npc.rig.torso.rotation.y = THREE12.MathUtils.lerp(npc.rig.torso.rotation.y, swing * 0.06, lerpRate);
        if (npc.rig.head) npc.rig.head.rotation.y = THREE12.MathUtils.lerp(npc.rig.head.rotation.y, 0, lerpRate);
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
    if (npc.rig.leftLeg) npc.rig.leftLeg.rotation.x = THREE12.MathUtils.lerp(npc.rig.leftLeg.rotation.x, 0, lerpRate);
    if (npc.rig.rightLeg) npc.rig.rightLeg.rotation.x = THREE12.MathUtils.lerp(npc.rig.rightLeg.rotation.x, 0, lerpRate);
    if (npc.rig.leftArm) npc.rig.leftArm.rotation.x = THREE12.MathUtils.lerp(npc.rig.leftArm.rotation.x, 0.04, lerpRate);
    if (npc.rig.rightArm) npc.rig.rightArm.rotation.x = THREE12.MathUtils.lerp(npc.rig.rightArm.rotation.x, -0.04, lerpRate);
    if (npc.rig.pelvis) npc.rig.pelvis.position.y = THREE12.MathUtils.lerp(npc.rig.pelvis.position.y, npc.rig.basePelvisY + breath, lerpRate);
    if (npc.rig.head) {
      npc.rig.head.rotation.y = THREE12.MathUtils.lerp(
        npc.rig.head.rotation.y,
        Math.sin(npc.idleTime * 1.1) * 0.45,
        lerpRate * 0.6
      );
    }
  }
};

// src/systems/dialoguePanel.ts
import * as THREE13 from "three";

// src/stores/dialogues.ts
var RTL_LANGS = /* @__PURE__ */ new Set(["fa", "ar"]);
var activeTranslation = "fa";
function getTranslationLang() {
  return activeTranslation;
}
function translationOf(line, lang = activeTranslation) {
  return line[lang] ?? line.fa;
}
var DIALOGUES = {
  // ---------- Продукты и гастрономия ----------
  supermarket: [
    { ru: "\u0417\u0434\u0440\u0430\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435! \u0414\u043E\u0431\u0440\u043E \u043F\u043E\u0436\u0430\u043B\u043E\u0432\u0430\u0442\u044C \u0432 \u0441\u0443\u043F\u0435\u0440\u043C\u0430\u0440\u043A\u0435\u0442.", fa: "\u0633\u0644\u0627\u0645! \u0628\u0647 \u0633\u0648\u067E\u0631\u0645\u0627\u0631\u06A9\u062A \u062E\u0648\u0634 \u0622\u0645\u062F\u06CC\u062F." },
    { ru: "\u0417\u0434\u0435\u0441\u044C \u0435\u0441\u0442\u044C \u0445\u043B\u0435\u0431, \u043C\u043E\u043B\u043E\u043A\u043E \u0438 \u0444\u0440\u0443\u043A\u0442\u044B.", fa: "\u0627\u06CC\u0646\u062C\u0627 \u0646\u0627\u0646\u060C \u0634\u06CC\u0631 \u0648 \u0645\u06CC\u0648\u0647 \u062F\u0627\u0631\u06CC\u0645." }
  ],
  bakery: [
    { ru: "\u0414\u043E\u0431\u0440\u044B\u0439 \u0434\u0435\u043D\u044C! \u0425\u043B\u0435\u0431 \u0441\u0432\u0435\u0436\u0438\u0439.", fa: "\u0631\u0648\u0632 \u0628\u062E\u06CC\u0631! \u0646\u0627\u0646 \u062A\u0627\u0632\u0647 \u0627\u0633\u062A." },
    { ru: "\u0425\u043E\u0442\u0438\u0442\u0435 \u0431\u0443\u043B\u043E\u0447\u043A\u0443 \u0438\u043B\u0438 \u043F\u0438\u0440\u043E\u0436\u043E\u043A?", fa: "\u0646\u0627\u0646 \u0634\u06CC\u0631\u06CC\u0646\u06CC \u0645\u06CC\u200C\u062E\u0648\u0627\u0647\u06CC\u062F \u06CC\u0627 \u067E\u06CC\u0631\u0627\u0634\u06A9\u06CC\u061F" }
  ],
  butcher: [
    { ru: "\u0417\u0434\u0440\u0430\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435! \u0412\u0430\u043C \u043D\u0443\u0436\u043D\u043E \u043C\u044F\u0441\u043E?", fa: "\u0633\u0644\u0627\u0645! \u06AF\u0648\u0634\u062A \u0644\u0627\u0632\u0645 \u062F\u0627\u0631\u06CC\u062F\u061F" },
    { ru: "\u0415\u0441\u0442\u044C \u043A\u0443\u0440\u0438\u0446\u0430 \u0438 \u0433\u043E\u0432\u044F\u0434\u0438\u043D\u0430.", fa: "\u0645\u0631\u063A \u0648 \u06AF\u0648\u0634\u062A \u06AF\u0627\u0648 \u062F\u0627\u0631\u06CC\u0645." }
  ],
  fish_market: [
    { ru: "\u0414\u043E\u0431\u0440\u043E \u043F\u043E\u0436\u0430\u043B\u043E\u0432\u0430\u0442\u044C! \u0420\u044B\u0431\u0430 \u0441\u0432\u0435\u0436\u0430\u044F.", fa: "\u062E\u0648\u0634 \u0622\u0645\u062F\u06CC\u062F! \u0645\u0627\u0647\u06CC \u062A\u0627\u0632\u0647 \u0627\u0633\u062A." },
    { ru: "\u0421\u0435\u0433\u043E\u0434\u043D\u044F \u0435\u0441\u0442\u044C \u043B\u043E\u0441\u043E\u0441\u044C \u0438 \u043A\u0440\u0435\u0432\u0435\u0442\u043A\u0438.", fa: "\u0627\u0645\u0631\u0648\u0632 \u0645\u0627\u0647\u06CC \u0633\u0627\u0644\u0645\u0648\u0646 \u0648 \u0645\u06CC\u06AF\u0648 \u062F\u0627\u0631\u06CC\u0645." }
  ],
  fruit_vegetable: [
    { ru: "\u041F\u0440\u0438\u0432\u0435\u0442! \u041E\u0432\u043E\u0449\u0438 \u0438 \u0444\u0440\u0443\u043A\u0442\u044B \u043E\u0447\u0435\u043D\u044C \u0441\u0432\u0435\u0436\u0438\u0435.", fa: "\u0633\u0644\u0627\u0645! \u0633\u0628\u0632\u06CC \u0648 \u0645\u06CC\u0648\u0647 \u062E\u06CC\u0644\u06CC \u062A\u0627\u0632\u0647 \u0627\u0633\u062A." },
    { ru: "\u042F\u0431\u043B\u043E\u043A\u0438, \u0431\u0430\u043D\u0430\u043D\u044B \u0438 \u043F\u043E\u043C\u0438\u0434\u043E\u0440\u044B.", fa: "\u0633\u06CC\u0628\u060C \u0645\u0648\u0632 \u0648 \u06AF\u0648\u062C\u0647\u200C\u0641\u0631\u0646\u06AF\u06CC." }
  ],
  dairy_cheese: [
    { ru: "\u0417\u0434\u0440\u0430\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435! \u042D\u0442\u043E \u0441\u044B\u0440 \u0438 \u043C\u043E\u043B\u043E\u043A\u043E.", fa: "\u0633\u0644\u0627\u0645! \u0627\u06CC\u0646\u062C\u0627 \u067E\u0646\u06CC\u0631 \u0648 \u0634\u06CC\u0631 \u0627\u0633\u062A." },
    { ru: "\u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u044D\u0442\u043E\u0442 \u0441\u044B\u0440.", fa: "\u0627\u06CC\u0646 \u067E\u0646\u06CC\u0631 \u0631\u0627 \u0627\u0645\u062A\u062D\u0627\u0646 \u06A9\u0646\u06CC\u062F." }
  ],
  // ---------- Одежда и уход ----------
  clothing_store: [
    { ru: "\u0414\u043E\u0431\u0440\u044B\u0439 \u0434\u0435\u043D\u044C! \u0412\u0430\u043C \u043D\u0443\u0436\u043D\u0430 \u043A\u0443\u0440\u0442\u043A\u0430?", fa: "\u0631\u0648\u0632 \u0628\u062E\u06CC\u0631! \u06A9\u0627\u067E\u0634\u0646 \u0644\u0627\u0632\u0645 \u062F\u0627\u0631\u06CC\u062F\u061F" },
    { ru: "\u041A\u0430\u043A\u043E\u0439 \u0440\u0430\u0437\u043C\u0435\u0440 \u0432\u044B \u043D\u043E\u0441\u0438\u0442\u0435?", fa: "\u0686\u0647 \u0633\u0627\u06CC\u0632\u06CC \u0645\u06CC\u200C\u067E\u0648\u0634\u06CC\u062F\u061F" }
  ],
  shoe_store: [
    { ru: "\u0417\u0434\u0440\u0430\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435! \u0412\u043E\u0442 \u0437\u0438\u043C\u043D\u0438\u0435 \u0431\u043E\u0442\u0438\u043D\u043A\u0438.", fa: "\u0633\u0644\u0627\u0645! \u0627\u06CC\u0646 \u0647\u0645 \u0686\u06A9\u0645\u0647\u200C\u0647\u0627\u06CC \u0632\u0645\u0633\u062A\u0627\u0646\u06CC." },
    { ru: "\u041A\u0430\u043A\u043E\u0439 \u0443 \u0432\u0430\u0441 \u0440\u0430\u0437\u043C\u0435\u0440?", fa: "\u0633\u0627\u06CC\u0632 \u0634\u0645\u0627 \u0686\u0646\u062F \u0627\u0633\u062A\u061F" }
  ],
  pharmacy: [
    { ru: "\u0417\u0434\u0440\u0430\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435! \u0427\u0442\u043E \u0443 \u0432\u0430\u0441 \u0431\u043E\u043B\u0438\u0442?", fa: "\u0633\u0644\u0627\u0645! \u06A9\u062C\u0627\u06CC\u062A\u0627\u0646 \u062F\u0631\u062F \u0645\u06CC\u200C\u06A9\u0646\u062F\u061F" },
    { ru: "\u0412\u0430\u043C \u043D\u0443\u0436\u043D\u043E \u043B\u0435\u043A\u0430\u0440\u0441\u0442\u0432\u043E?", fa: "\u062F\u0627\u0631\u0648 \u0644\u0627\u0632\u0645 \u062F\u0627\u0631\u06CC\u062F\u061F" }
  ],
  cosmetics_perfume: [
    { ru: "\u0414\u043E\u0431\u0440\u043E \u043F\u043E\u0436\u0430\u043B\u043E\u0432\u0430\u0442\u044C! \u042D\u0442\u043E \u043D\u043E\u0432\u044B\u0435 \u0434\u0443\u0445\u0438.", fa: "\u062E\u0648\u0634 \u0622\u0645\u062F\u06CC\u062F! \u0627\u06CC\u0646 \u0639\u0637\u0631 \u062C\u062F\u06CC\u062F \u0627\u0633\u062A." },
    { ru: "\u0425\u043E\u0442\u0438\u0442\u0435 \u043A\u0440\u0435\u043C \u0434\u043B\u044F \u0440\u0443\u043A?", fa: "\u06A9\u0631\u0645 \u062F\u0633\u062A \u0645\u06CC\u200C\u062E\u0648\u0627\u0647\u06CC\u062F\u061F" }
  ],
  // ---------- Техника и услуги ----------
  electronics_store: [
    { ru: "\u0417\u0434\u0440\u0430\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435! \u0412\u0430\u043C \u043D\u0443\u0436\u0435\u043D \u043D\u043E\u0443\u0442\u0431\u0443\u043A \u0438\u043B\u0438 \u0442\u0435\u043B\u0435\u0432\u0438\u0437\u043E\u0440?", fa: "\u0633\u0644\u0627\u0645! \u0644\u067E\u200C\u062A\u0627\u067E \u0644\u0627\u0632\u0645 \u062F\u0627\u0631\u06CC\u062F \u06CC\u0627 \u062A\u0644\u0648\u06CC\u0632\u06CC\u0648\u0646\u061F" },
    { ru: "\u042D\u0442\u043E\u0442 \u043D\u043E\u0443\u0442\u0431\u0443\u043A \u043D\u043E\u0432\u044B\u0439 \u0438 \u0431\u044B\u0441\u0442\u0440\u044B\u0439.", fa: "\u0627\u06CC\u0646 \u0644\u067E\u200C\u062A\u0627\u067E \u062C\u062F\u06CC\u062F \u0648 \u0633\u0631\u06CC\u0639 \u0627\u0633\u062A." }
  ],
  mobile_phone_store: [
    { ru: "\u0414\u043E\u0431\u0440\u044B\u0439 \u0434\u0435\u043D\u044C! \u0412\u0430\u043C \u043D\u0443\u0436\u0435\u043D \u0442\u0435\u043B\u0435\u0444\u043E\u043D?", fa: "\u0631\u0648\u0632 \u0628\u062E\u06CC\u0631! \u06AF\u0648\u0634\u06CC \u0644\u0627\u0632\u0645 \u062F\u0627\u0631\u06CC\u062F\u061F" },
    { ru: "\u0423 \u043D\u0430\u0441 \u0435\u0441\u0442\u044C \u0447\u0435\u0445\u043B\u044B \u0438 \u0437\u0430\u0440\u044F\u0434\u043A\u0438.", fa: "\u0645\u0627 \u0642\u0627\u0628 \u0648 \u0634\u0627\u0631\u0698\u0631 \u0647\u0645 \u062F\u0627\u0631\u06CC\u0645." }
  ],
  bookstore_stationery: [
    { ru: "\u0417\u0434\u0440\u0430\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435! \u0417\u0434\u0435\u0441\u044C \u043A\u043D\u0438\u0433\u0438 \u0438 \u0442\u0435\u0442\u0440\u0430\u0434\u0438.", fa: "\u0633\u0644\u0627\u0645! \u0627\u06CC\u0646\u062C\u0627 \u06A9\u062A\u0627\u0628 \u0648 \u062F\u0641\u062A\u0631 \u062F\u0627\u0631\u06CC\u0645." },
    { ru: "\u0412\u0430\u043C \u043D\u0443\u0436\u043D\u0430 \u0440\u0443\u0447\u043A\u0430 \u0438\u043B\u0438 \u0441\u043B\u043E\u0432\u0430\u0440\u044C?", fa: "\u062E\u0648\u062F\u06A9\u0627\u0631 \u0644\u0627\u0632\u0645 \u062F\u0627\u0631\u06CC\u062F \u06CC\u0627 \u0641\u0631\u0647\u0646\u06AF \u0644\u063A\u062A\u061F" }
  ],
  // ---------- Дом и досуг ----------
  household_goods: [
    { ru: "\u0414\u043E\u0431\u0440\u044B\u0439 \u0434\u0435\u043D\u044C! \u042D\u0442\u043E \u0442\u043E\u0432\u0430\u0440\u044B \u0434\u043B\u044F \u0434\u043E\u043C\u0430.", fa: "\u0631\u0648\u0632 \u0628\u062E\u06CC\u0631! \u0627\u06CC\u0646\u062C\u0627 \u0648\u0633\u0627\u06CC\u0644 \u062E\u0627\u0646\u0647 \u0627\u0633\u062A." },
    { ru: "\u0415\u0441\u0442\u044C \u0442\u0430\u0440\u0435\u043B\u043A\u0438, \u0447\u0430\u0448\u043A\u0438 \u0438 \u043B\u0430\u043C\u043F\u044B.", fa: "\u0628\u0634\u0642\u0627\u0628\u060C \u0641\u0646\u062C\u0627\u0646 \u0648 \u0686\u0631\u0627\u063A \u062F\u0627\u0631\u06CC\u0645." }
  ],
  furniture_store: [
    { ru: "\u0417\u0434\u0440\u0430\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435! \u041F\u043E\u0441\u043C\u043E\u0442\u0440\u0438\u0442\u0435 \u043D\u0430 \u044D\u0442\u043E\u0442 \u0434\u0438\u0432\u0430\u043D.", fa: "\u0633\u0644\u0627\u0645! \u0628\u0647 \u0627\u06CC\u0646 \u0645\u0628\u0644 \u0646\u06AF\u0627\u0647 \u06A9\u0646\u06CC\u062F." },
    { ru: "\u041E\u043D \u043C\u044F\u0433\u043A\u0438\u0439 \u0438 \u0443\u0434\u043E\u0431\u043D\u044B\u0439.", fa: "\u0646\u0631\u0645 \u0648 \u0631\u0627\u062D\u062A \u0627\u0633\u062A." }
  ],
  sports_equipment: [
    { ru: "\u041F\u0440\u0438\u0432\u0435\u0442! \u0412\u044B \u043B\u044E\u0431\u0438\u0442\u0435 \u0441\u043F\u043E\u0440\u0442?", fa: "\u0633\u0644\u0627\u0645! \u0648\u0631\u0632\u0634 \u062F\u0648\u0633\u062A \u062F\u0627\u0631\u06CC\u062F\u061F" },
    { ru: "\u0412\u043E\u0442 \u043C\u044F\u0447\u0438, \u0432\u0435\u043B\u043E\u0441\u0438\u043F\u0435\u0434\u044B \u0438 \u043A\u0440\u043E\u0441\u0441\u043E\u0432\u043A\u0438.", fa: "\u0627\u06CC\u0646\u062C\u0627 \u062A\u0648\u067E\u060C \u062F\u0648\u0686\u0631\u062E\u0647 \u0648 \u06A9\u0641\u0634 \u0648\u0631\u0632\u0634\u06CC \u062F\u0627\u0631\u06CC\u0645." }
  ],
  toy_store: [
    { ru: "\u041F\u0440\u0438\u0432\u0435\u0442! \u0414\u043E\u0431\u0440\u043E \u043F\u043E\u0436\u0430\u043B\u043E\u0432\u0430\u0442\u044C \u0432 \u043C\u0438\u0440 \u0438\u0433\u0440\u0443\u0448\u0435\u043A.", fa: "\u0633\u0644\u0627\u0645! \u0628\u0647 \u062F\u0646\u06CC\u0627\u06CC \u0627\u0633\u0628\u0627\u0628\u200C\u0628\u0627\u0632\u06CC \u062E\u0648\u0634 \u0622\u0645\u062F\u06CC\u062F." },
    { ru: "\u0412\u043E\u0442 \u043A\u0443\u043A\u043B\u0430, \u043C\u0430\u0448\u0438\u043D\u0430 \u0438 \u043C\u0438\u0448\u043A\u0430.", fa: "\u0627\u06CC\u0646 \u0639\u0631\u0648\u0633\u06A9\u060C \u0645\u0627\u0634\u06CC\u0646 \u0648 \u062E\u0631\u0633 \u0627\u0633\u062A." }
  ],
  pet_shop: [
    { ru: "\u0417\u0434\u0440\u0430\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435! \u0423 \u0432\u0430\u0441 \u0435\u0441\u0442\u044C \u0441\u043E\u0431\u0430\u043A\u0430 \u0438\u043B\u0438 \u043A\u043E\u0448\u043A\u0430?", fa: "\u0633\u0644\u0627\u0645! \u0633\u06AF \u062F\u0627\u0631\u06CC\u062F \u06CC\u0627 \u06AF\u0631\u0628\u0647\u061F" },
    { ru: "\u0417\u0434\u0435\u0441\u044C \u043A\u043E\u0440\u043C \u0438 \u0438\u0433\u0440\u0443\u0448\u043A\u0438 \u0434\u043B\u044F \u0436\u0438\u0432\u043E\u0442\u043D\u044B\u0445.", fa: "\u0627\u06CC\u0646\u062C\u0627 \u063A\u0630\u0627 \u0648 \u0627\u0633\u0628\u0627\u0628\u200C\u0628\u0627\u0632\u06CC \u062D\u06CC\u0648\u0627\u0646\u0627\u062A \u0627\u0633\u062A." }
  ],
  flower_shop: [
    { ru: "\u0414\u043E\u0431\u0440\u044B\u0439 \u0434\u0435\u043D\u044C! \u041A\u0430\u043A\u0438\u0435 \u043A\u0440\u0430\u0441\u0438\u0432\u044B\u0435 \u0446\u0432\u0435\u0442\u044B!", fa: "\u0631\u0648\u0632 \u0628\u062E\u06CC\u0631! \u0686\u0647 \u06AF\u0644\u200C\u0647\u0627\u06CC \u0632\u06CC\u0628\u0627\u06CC\u06CC!" },
    { ru: "\u0412\u0430\u043C \u043D\u0443\u0436\u043D\u044B \u0440\u043E\u0437\u044B \u0438\u043B\u0438 \u0442\u044E\u043B\u044C\u043F\u0430\u043D\u044B?", fa: "\u06AF\u0644 \u0631\u0632 \u0645\u06CC\u200C\u062E\u0648\u0627\u0647\u06CC\u062F \u06CC\u0627 \u0644\u0627\u0644\u0647\u061F" }
  ],
  cafe_restaurant: [
    { ru: "\u0414\u043E\u0431\u0440\u043E \u043F\u043E\u0436\u0430\u043B\u043E\u0432\u0430\u0442\u044C \u0432 \u043A\u0430\u0444\u0435! \u0421\u0430\u0434\u0438\u0442\u0435\u0441\u044C, \u043F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430.", fa: "\u0628\u0647 \u06A9\u0627\u0641\u0647 \u062E\u0648\u0634 \u0622\u0645\u062F\u06CC\u062F! \u0644\u0637\u0641\u0627\u064B \u0628\u0646\u0634\u06CC\u0646\u06CC\u062F." },
    { ru: "\u0427\u0430\u0439 \u0438\u043B\u0438 \u043A\u043E\u0444\u0435?", fa: "\u0686\u0627\u06CC \u06CC\u0627 \u0642\u0647\u0648\u0647\u061F" }
  ],
  // ---------- Информационная стойка (центр зала) ----------
  info_desk: [
    { ru: "\u0417\u0434\u0440\u0430\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435! \u042D\u0442\u043E \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F.", fa: "\u0633\u0644\u0627\u0645! \u0627\u06CC\u0646\u062C\u0627 \u0627\u0637\u0644\u0627\u0639\u0627\u062A \u0627\u0633\u062A." },
    { ru: "\u0427\u0435\u043C \u044F \u043C\u043E\u0433\u0443 \u0432\u0430\u043C \u043F\u043E\u043C\u043E\u0447\u044C?", fa: "\u0686\u0637\u0648\u0631 \u0645\u06CC\u200C\u062A\u0648\u0627\u0646\u0645 \u06A9\u0645\u06A9\u062A\u0627\u0646 \u06A9\u0646\u0645\u061F" }
  ]
};

// src/systems/dialoguePanel.ts
var OPEN_RADIUS = 7;
var CLOSE_RADIUS = 8.6;
var ENTRY_RADIUS = 3.6;
var ENTRY_CLOSE_RADIUS = 4.6;
var INSIDE_BONUS = 4;
var SWITCH_MARGIN = 1.2;
var HEAD_OFFSET_Y = 0.55;
var FALLBACK_HEAD_Y = 1.9;
var CSS = `
.npc-dlg{position:fixed;left:0;top:0;z-index:20;pointer-events:none;width:min(340px,calc(100vw - 24px));
  will-change:transform;visibility:hidden}
.npc-dlg.on{visibility:visible}
.npc-dlg-card{position:relative;background:rgba(255,253,248,.97);color:#1b2533;border:2px solid rgba(36,54,74,.22);
  border-radius:16px;padding:11px 15px 12px;box-shadow:0 10px 28px rgba(14,22,34,.28);
  opacity:0;transform:translateY(8px) scale(.96);transform-origin:var(--tail-x,50%) 100%;
  transition:opacity .32s ease,transform .32s ease}
.npc-dlg.on .npc-dlg-card{opacity:1;transform:none}
.npc-dlg-card::after{content:"";position:absolute;left:var(--tail-x,50%);bottom:-11px;width:18px;height:18px;
  margin-left:-9px;background:rgba(255,253,248,.97);border-right:2px solid rgba(36,54,74,.22);
  border-bottom:2px solid rgba(36,54,74,.22);transform:rotate(45deg);border-bottom-right-radius:4px}
.npc-dlg.below .npc-dlg-card{transform-origin:var(--tail-x,50%) 0}
.npc-dlg.below .npc-dlg-card::after{bottom:auto;top:-11px;border:0;border-left:2px solid rgba(36,54,74,.22);
  border-top:2px solid rgba(36,54,74,.22);border-bottom-right-radius:0;border-top-left-radius:4px}
.npc-dlg-name{font:700 11px/1.2 'DejaVu Sans',system-ui,sans-serif;letter-spacing:1.1px;text-transform:uppercase;
  color:#2a7f9e;margin-bottom:5px}
.npc-dlg-ru{font:700 clamp(17px,4.6vw,20px)/1.4 'Segoe UI',Roboto,'DejaVu Sans',system-ui,sans-serif;color:#1b2533}
.npc-dlg-ru p{margin:0 0 2px}
.npc-dlg-tr{margin-top:8px;padding-top:7px;border-top:1px solid rgba(36,54,74,.16);
  font:400 clamp(13.5px,3.7vw,15px)/1.75 Vazirmatn,'Noto Naskh Arabic','Noto Sans Arabic',Tahoma,'Segoe UI','DejaVu Sans',system-ui,sans-serif;
  color:#44566b;text-align:start}
.npc-dlg-tr p{margin:0}
.npc-dlg-tr[dir=rtl]{text-align:right}
@media (prefers-reduced-motion:reduce){.npc-dlg-card{transition:opacity .01s}}
`;
var DialoguePanel = class {
  constructor(parent, camera, npcs, stores) {
    this.camera = camera;
    this.npcs = npcs;
    this.stores = stores;
    if (!document.getElementById("npc-dlg-style")) {
      const style = document.createElement("style");
      style.id = "npc-dlg-style";
      style.textContent = CSS;
      document.head.appendChild(style);
    }
    this.root = document.createElement("div");
    this.root.className = "npc-dlg";
    this.root.id = "npc-dialogue";
    this.root.setAttribute("role", "status");
    this.root.setAttribute("aria-live", "polite");
    this.card = document.createElement("div");
    this.card.className = "npc-dlg-card";
    this.nameEl = document.createElement("div");
    this.nameEl.className = "npc-dlg-name";
    this.ruEl = document.createElement("div");
    this.ruEl.className = "npc-dlg-ru";
    this.ruEl.lang = "ru";
    this.trEl = document.createElement("div");
    this.trEl.className = "npc-dlg-tr";
    this.card.append(this.nameEl, this.ruEl, this.trEl);
    this.root.appendChild(this.card);
    parent.appendChild(this.root);
    window.addEventListener("resize", this.measure);
  }
  root;
  card;
  nameEl;
  ruEl;
  trEl;
  activeId = null;
  activeScore = Infinity;
  width = 320;
  height = 120;
  hideTimer = 0;
  tmp = new THREE13.Vector3();
  /** Id of the shop whose panel is open (null when closed). Handy for tests. */
  get currentId() {
    return this.activeId;
  }
  get isOpen() {
    return this.root.classList.contains("on");
  }
  measure = () => {
    this.width = this.root.offsetWidth || 320;
    this.height = this.root.offsetHeight || 120;
  };
  fill(id) {
    const lines = DIALOGUES[id] ?? [];
    const store = this.stores.find((s) => s.def.id === id);
    this.nameEl.textContent = store ? store.def.name : id === "info_desk" ? "\u0418\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F" : "";
    this.nameEl.style.display = this.nameEl.textContent ? "" : "none";
    this.ruEl.replaceChildren(
      ...lines.map((l) => {
        const p = document.createElement("p");
        p.textContent = l.ru;
        return p;
      })
    );
    const lang = getTranslationLang();
    this.trEl.dir = RTL_LANGS.has(lang) ? "rtl" : "ltr";
    this.trEl.lang = lang;
    this.trEl.replaceChildren(
      ...lines.map((l) => {
        const p = document.createElement("p");
        p.textContent = translationOf(l, lang);
        return p;
      })
    );
    this.measure();
  }
  /** Score = "how close", smaller is better. Infinity = not eligible. */
  scoreFor(npc, px, pz, wasActive) {
    if (!DIALOGUES[npc.storeId]) return Infinity;
    const d = Math.hypot(px - npc.x, pz - npc.z);
    let best = d <= (wasActive ? CLOSE_RADIUS : OPEN_RADIUS) ? d : Infinity;
    const store = this.stores.find((s) => s.def.id === npc.storeId);
    if (store) {
      const { def, entryPoint } = store;
      const inside = Math.abs(px - def.x) <= def.width / 2 && Math.abs(pz - def.z) <= def.depth / 2;
      if (inside) best = Math.min(best, d - INSIDE_BONUS);
      const de = Math.hypot(px - entryPoint.x, pz - entryPoint.z);
      if (de <= (wasActive ? ENTRY_CLOSE_RADIUS : ENTRY_RADIUS)) best = Math.min(best, de + 2);
    }
    return best;
  }
  open(id) {
    window.clearTimeout(this.hideTimer);
    const wasOpen = this.root.classList.contains("on");
    if (this.activeId !== id) this.fill(id);
    this.activeId = id;
    if (!wasOpen) {
      this.root.classList.add("on");
    }
  }
  close() {
    this.activeId = null;
    this.activeScore = Infinity;
    this.root.classList.remove("on");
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
      const wasActive = npc.storeId === this.activeId;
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
    let chosen = null;
    if (curNpc && curScore < Infinity) {
      chosen = curNpc;
      if (bestNpc && bestNpc !== curNpc && bestScore < curScore - SWITCH_MARGIN) chosen = bestNpc;
    } else {
      chosen = bestNpc;
    }
    if (!chosen) {
      if (this.activeId) this.close();
      return;
    }
    if (chosen.storeId !== this.activeId) {
      this.open(chosen.storeId);
    }
    this.place(chosen);
  }
  /** Put the bubble above the shopkeeper's head, clamped to the screen. */
  place(npc) {
    if (npc.head) {
      npc.head.getWorldPosition(this.tmp);
      this.tmp.y += HEAD_OFFSET_Y;
    } else {
      this.tmp.set(npc.x, FALLBACK_HEAD_Y, npc.z);
    }
    this.camera.updateMatrixWorld();
    this.tmp.project(this.camera);
    const W = window.innerWidth;
    const H = window.innerHeight;
    if (this.tmp.z > 1) {
      return;
    }
    const ax = (this.tmp.x * 0.5 + 0.5) * W;
    const ay = (-this.tmp.y * 0.5 + 0.5) * H;
    const w = this.width;
    const h = this.height;
    const margin = 12;
    const tail = 14;
    const topSafe = W < 720 ? 112 : 84;
    const botSafe = W < 720 ? 20 : 20;
    let left = ax - w / 2;
    left = Math.max(margin, Math.min(W - margin - w, left));
    let top = ay - h - tail;
    let below = false;
    if (top < topSafe) {
      this.tmp.set(npc.x, 0, npc.z).project(this.camera);
      const fy = (-this.tmp.y * 0.5 + 0.5) * H;
      top = fy + tail;
      below = true;
    }
    top = Math.max(topSafe, Math.min(H - botSafe - h, top));
    this.root.classList.toggle("below", below);
    const tailX = Math.max(22, Math.min(w - 22, ax - left));
    this.root.style.setProperty("--tail-x", `${tailX}px`);
    this.root.style.transform = `translate3d(${Math.round(left)}px,${Math.round(top)}px,0)`;
  }
  dispose() {
    window.removeEventListener("resize", this.measure);
    this.root.remove();
  }
};

// src/main.ts
async function loadOptionalGLB(path) {
  try {
    const loader = new GLTFLoader2();
    const gltf = await loader.loadAsync(path);
    const model = gltf.scene;
    model.updateMatrixWorld(true);
    const box = new THREE14.Box3().setFromObject(model);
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
async function initGame() {
  if (document.fonts && document.fonts.ready) {
    await Promise.race([
      document.fonts.ready,
      new Promise((resolve) => setTimeout(resolve, 600))
    ]);
  }
  const canvas = document.getElementById("game-canvas");
  const hudEl = document.getElementById("hud");
  const titleOverlay = document.getElementById("title-overlay");
  const startBtn = document.getElementById("start-btn");
  const locCategoryEl = document.getElementById("location-category");
  const locNameEl = document.getElementById("location-name");
  const locBadgeEl = document.getElementById("location-badge");
  const btnOverview = document.getElementById("btn-overview");
  const btnAudio = document.getElementById("btn-audio");
  const renderer = new THREE14.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  renderer.outputColorSpace = THREE14.SRGBColorSpace;
  renderer.toneMapping = THREE14.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE14.PCFShadowMap;
  canvas.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
  });
  const scene = new THREE14.Scene();
  scene.background = new THREE14.Color(13820140);
  scene.fog = new THREE14.Fog(13820140, 130, 270);
  const pmrem = new THREE14.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  scene.environmentIntensity = 0.58;
  pmrem.dispose();
  const hemiLight = new THREE14.HemisphereLight(15923196, 12365472, 1.05);
  hemiLight.position.set(0, 50, 0);
  scene.add(hemiLight);
  const sunLight = new THREE14.DirectionalLight(16773593, 2.15);
  sunLight.position.set(24, 44, 22);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(2048, 2048);
  sunLight.shadow.camera.near = 10;
  sunLight.shadow.camera.far = 120;
  const shadowExtent = 34;
  sunLight.shadow.camera.left = -shadowExtent;
  sunLight.shadow.camera.right = shadowExtent;
  sunLight.shadow.camera.top = shadowExtent;
  sunLight.shadow.camera.bottom = -shadowExtent;
  sunLight.shadow.bias = -4e-4;
  sunLight.shadow.normalBias = 0.028;
  scene.add(sunLight);
  scene.add(sunLight.target);
  const fillLight = new THREE14.DirectionalLight(13624570, 0.45);
  fillLight.position.set(-30, 26, -24);
  scene.add(fillLight);
  const collision = new CollisionWorld();
  const audio = new MallAudio();
  const cameraRig = new IsometricCameraRig(canvas, window.innerWidth / Math.max(1, window.innerHeight));
  let currentFloorSurface = "terrazzo";
  const player = new PlayerController(() => {
    audio.playFootstep(currentFloorSurface);
  });
  const [textures, pottedTreeTemplate, shoppingCartTemplate, npcTemplate] = await Promise.all([
    loadMallTextures(renderer),
    loadOptionalGLB("assets/models/potted_tree.glb"),
    loadOptionalGLB("assets/models/shopping_cart.glb"),
    loadOptionalGLB("assets/models/player.glb"),
    player.loadModel()
  ]);
  scene.add(player.group);
  const mallShell = buildMallArchitecture(collision, textures, pottedTreeTemplate);
  scene.add(mallShell.group);
  const stores = buildAllStores(
    scene,
    collision,
    textures,
    shoppingCartTemplate,
    pottedTreeTemplate
  );
  let npcManager = null;
  if (npcTemplate) {
    npcManager = new MallNPCManager(npcTemplate, stores, collision);
    scene.add(npcManager.group);
  }
  let dialoguePanel = null;
  if (npcManager) {
    dialoguePanel = new DialoguePanel(
      document.getElementById("game-container"),
      cameraRig.camera,
      npcManager.getShopkeeperAnchors(),
      stores
    );
  }
  const visitedSet = /* @__PURE__ */ new Set();
  const state = {
    screen: "title",
    score: 0,
    lives: 1,
    currentZone: "\u0413\u043B\u0430\u0432\u043D\u044B\u0439 \u0432\u0445\u043E\u0434",
    currentCategory: "\u0413\u0410\u041B\u0415\u0420\u0415\u042F \u0422\u0426",
    visitedStores: [],
    totalStores: stores.length,
    overviewMode: false,
    muted: false,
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
  function detectCurrentZone(px, pz) {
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
        if (state.currentZone !== def.name) {
          state.currentZone = def.name;
          state.currentCategory = def.category.toUpperCase();
          locNameEl.textContent = def.name;
          locCategoryEl.textContent = def.category.toUpperCase();
          locBadgeEl.style.borderLeftColor = def.signBg;
        }
        return;
      }
    }
    if (px >= 44 && px <= 54 && pz >= -40 && pz <= -26) {
      currentFloorSurface = "ceramic";
      updateZoneUI("\u0422\u0443\u0430\u043B\u0435\u0442\u044B", "\u0423\u0414\u041E\u0411\u0421\u0422\u0412\u0410 \u0422\u0426", "#255070");
      return;
    }
    if (px >= 44 && px <= 54 && pz >= 26 && pz <= 40) {
      currentFloorSurface = "wood";
      updateZoneUI("\u0417\u043E\u043D\u0430 \u043E\u0442\u0434\u044B\u0445\u0430", "\u0423\u0414\u041E\u0411\u0421\u0422\u0412\u0410 \u0422\u0426", "#3b6070");
      return;
    }
    currentFloorSurface = "terrazzo";
    if (Math.abs(px) <= 15 && Math.abs(pz) <= 14) {
      updateZoneUI("\u0426\u0435\u043D\u0442\u0440\u0430\u043B\u044C\u043D\u0430\u044F \u043F\u043B\u043E\u0449\u0430\u0434\u044C", "\u0410\u0422\u0420\u0418\u0423\u041C \u0422\u0426", "#1e5f78");
    } else if (pz < -15 && pz > -26) {
      updateZoneUI("\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0431\u0443\u043B\u044C\u0432\u0430\u0440", "\u0413\u0410\u0421\u0422\u0420\u041E\u041D\u041E\u041C\u0418\u042F \u0418 \u041C\u041E\u0414\u0410", "#1e5f78");
    } else if (pz > 15 && pz < 26) {
      updateZoneUI("\u042E\u0436\u043D\u044B\u0439 \u0431\u0443\u043B\u044C\u0432\u0430\u0440", "\u0422\u0415\u0425\u041D\u0418\u041A\u0410 \u0418 \u0414\u041E\u041C", "#1e5f78");
    } else if (Math.abs(px) <= 8 && pz >= 26) {
      updateZoneUI("\u0413\u043B\u0430\u0432\u043D\u044B\u0439 \u0432\u0445\u043E\u0434", "\u0413\u0410\u041B\u0415\u0420\u0415\u042F \u0422\u0426", "#1e5f78");
    } else if (Math.abs(px) <= 8 && pz <= -26) {
      updateZoneUI("\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0432\u044B\u0445\u043E\u0434", "\u0413\u0410\u041B\u0415\u0420\u0415\u042F \u0422\u0426", "#2b5876");
    } else {
      updateZoneUI("\u0422\u043E\u0440\u0433\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F", "\u0413\u0410\u041B\u0415\u0420\u0415\u042F \u0422\u0426", "#1e5f78");
    }
  }
  function updateZoneUI(name, category, color) {
    if (state.currentZone === name) return;
    state.currentZone = name;
    state.currentCategory = category;
    locNameEl.textContent = name;
    locCategoryEl.textContent = category;
    locBadgeEl.style.borderLeftColor = color;
  }
  function enterMall() {
    if (state.screen === "playing") return;
    state.screen = "playing";
    titleOverlay.classList.add("hidden");
    hudEl.classList.add("visible");
    audio.unlock();
    setTouchControls(true, (dx, dy) => cameraRig.rotateBy(dx, dy));
    cameraRig.snapTo(player.x, player.z);
  }
  startBtn.addEventListener("click", enterMall);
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
    const allowMove = state.screen === "playing";
    player.update(dt, cameraRig.getYaw(), collision, allowMove);
    detectCurrentZone(player.x, player.z);
    if (npcManager) {
      npcManager.update(dt, player.x, player.z);
    }
    skylightTime += dt * 0.04;
    const sunOffsetX = 20 + Math.sin(skylightTime) * 6;
    const sunOffsetZ = 18 + Math.cos(skylightTime) * 5;
    sunLight.position.set(player.x + sunOffsetX, 44, player.z + sunOffsetZ);
    sunLight.target.position.set(player.x, 0, player.z);
    sunLight.target.updateMatrixWorld();
    cameraRig.update(dt, player.x, player.z, state.screen === "title");
    if (dialoguePanel) {
      dialoguePanel.update(player.x, player.z, state.screen === "playing" && !state.overviewMode);
    }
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
  const timer = new THREE14.Timer();
  function animate(time) {
    requestAnimationFrame(animate);
    timer.update(time);
    const dt = Math.min(timer.getDelta(), 0.05);
    stepSimulation(dt);
    renderer.render(scene, cameraRig.camera);
  }
  detectCurrentZone(player.x, player.z);
  cameraRig.update(0.016, player.x, player.z, true);
  renderer.render(scene, cameraRig.camera);
  requestAnimationFrame(animate);
}
initGame().catch((err) => {
  console.error("Failed to initialize Grand Mall Explorer:", err);
});
/*! Bundled license information:

howler/dist/howler.js:
  (*!
   *  howler.js v2.2.4
   *  howlerjs.com
   *
   *  (c) 2013-2020, James Simpson of GoldFire Studios
   *  goldfirestudios.com
   *
   *  MIT License
   *)
  (*!
   *  Spatial Plugin - Adds support for stereo and 3D audio where Web Audio is supported.
   *  
   *  howler.js v2.2.4
   *  howlerjs.com
   *
   *  (c) 2013-2020, James Simpson of GoldFire Studios
   *  goldfirestudios.com
   *
   *  MIT License
   *)
*/
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vbm9kZV9tb2R1bGVzL2hvd2xlci9kaXN0L2hvd2xlci5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi9zcmMvcGxhdGZvcm0udHMiLCAiLi4vc3JjL3N5c3RlbXMvYXVkaW8udHMiLCAiLi4vc3JjL3N5c3RlbXMvdGV4dHVyZXMudHMiLCAiLi4vc3JjL3N5c3RlbXMvY29sbGlzaW9uLnRzIiwgIi4uL3NyYy9zeXN0ZW1zL2NhbWVyYS50cyIsICIuLi9zcmMvc3lzdGVtcy9wbGF5ZXIudHMiLCAiLi4vc3JjL3N5c3RlbXMvbWFsbEJ1aWxkZXIudHMiLCAiLi4vc3JjL3N0b3Jlcy9zdG9yZUhlbHBlcnMudHMiLCAiLi4vc3JjL3N0b3Jlcy9kZXRhaWxlZEdvb2RzLnRzIiwgIi4uL3NyYy9zdG9yZXMvaW5kZXgudHMiLCAiLi4vc3JjL3N0b3Jlcy9zdG9yZVJlZ2lzdHJ5LnRzIiwgIi4uL3NyYy9zdG9yZXMvZm9vZFN0b3Jlcy50cyIsICIuLi9zcmMvc3RvcmVzL2Zhc2hpb25DYXJlU3RvcmVzLnRzIiwgIi4uL3NyYy9zdG9yZXMvdGVjaFNlcnZpY2VTdG9yZXMudHMiLCAiLi4vc3JjL3N0b3Jlcy9ob21lTGlmZXN0eWxlU3RvcmVzLnRzIiwgIi4uL3NyYy9zeXN0ZW1zL25wY3MudHMiLCAiLi4vc3JjL3N5c3RlbXMvZGlhbG9ndWVQYW5lbC50cyIsICIuLi9zcmMvc3RvcmVzL2RpYWxvZ3Vlcy50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsiLyohXG4gKiAgaG93bGVyLmpzIHYyLjIuNFxuICogIGhvd2xlcmpzLmNvbVxuICpcbiAqICAoYykgMjAxMy0yMDIwLCBKYW1lcyBTaW1wc29uIG9mIEdvbGRGaXJlIFN0dWRpb3NcbiAqICBnb2xkZmlyZXN0dWRpb3MuY29tXG4gKlxuICogIE1JVCBMaWNlbnNlXG4gKi9cblxuKGZ1bmN0aW9uKCkge1xuXG4gICd1c2Ugc3RyaWN0JztcblxuICAvKiogR2xvYmFsIE1ldGhvZHMgKiovXG4gIC8qKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKiovXG5cbiAgLyoqXG4gICAqIENyZWF0ZSB0aGUgZ2xvYmFsIGNvbnRyb2xsZXIuIEFsbCBjb250YWluZWQgbWV0aG9kcyBhbmQgcHJvcGVydGllcyBhcHBseVxuICAgKiB0byBhbGwgc291bmRzIHRoYXQgYXJlIGN1cnJlbnRseSBwbGF5aW5nIG9yIHdpbGwgYmUgaW4gdGhlIGZ1dHVyZS5cbiAgICovXG4gIHZhciBIb3dsZXJHbG9iYWwgPSBmdW5jdGlvbigpIHtcbiAgICB0aGlzLmluaXQoKTtcbiAgfTtcbiAgSG93bGVyR2xvYmFsLnByb3RvdHlwZSA9IHtcbiAgICAvKipcbiAgICAgKiBJbml0aWFsaXplIHRoZSBnbG9iYWwgSG93bGVyIG9iamVjdC5cbiAgICAgKiBAcmV0dXJuIHtIb3dsZXJ9XG4gICAgICovXG4gICAgaW5pdDogZnVuY3Rpb24oKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXMgfHwgSG93bGVyO1xuXG4gICAgICAvLyBDcmVhdGUgYSBnbG9iYWwgSUQgY291bnRlci5cbiAgICAgIHNlbGYuX2NvdW50ZXIgPSAxMDAwO1xuXG4gICAgICAvLyBQb29sIG9mIHVubG9ja2VkIEhUTUw1IEF1ZGlvIG9iamVjdHMuXG4gICAgICBzZWxmLl9odG1sNUF1ZGlvUG9vbCA9IFtdO1xuICAgICAgc2VsZi5odG1sNVBvb2xTaXplID0gMTA7XG5cbiAgICAgIC8vIEludGVybmFsIHByb3BlcnRpZXMuXG4gICAgICBzZWxmLl9jb2RlY3MgPSB7fTtcbiAgICAgIHNlbGYuX2hvd2xzID0gW107XG4gICAgICBzZWxmLl9tdXRlZCA9IGZhbHNlO1xuICAgICAgc2VsZi5fdm9sdW1lID0gMTtcbiAgICAgIHNlbGYuX2NhblBsYXlFdmVudCA9ICdjYW5wbGF5dGhyb3VnaCc7XG4gICAgICBzZWxmLl9uYXZpZ2F0b3IgPSAodHlwZW9mIHdpbmRvdyAhPT0gJ3VuZGVmaW5lZCcgJiYgd2luZG93Lm5hdmlnYXRvcikgPyB3aW5kb3cubmF2aWdhdG9yIDogbnVsbDtcblxuICAgICAgLy8gUHVibGljIHByb3BlcnRpZXMuXG4gICAgICBzZWxmLm1hc3RlckdhaW4gPSBudWxsO1xuICAgICAgc2VsZi5ub0F1ZGlvID0gZmFsc2U7XG4gICAgICBzZWxmLnVzaW5nV2ViQXVkaW8gPSB0cnVlO1xuICAgICAgc2VsZi5hdXRvU3VzcGVuZCA9IHRydWU7XG4gICAgICBzZWxmLmN0eCA9IG51bGw7XG5cbiAgICAgIC8vIFNldCB0byBmYWxzZSB0byBkaXNhYmxlIHRoZSBhdXRvIGF1ZGlvIHVubG9ja2VyLlxuICAgICAgc2VsZi5hdXRvVW5sb2NrID0gdHJ1ZTtcblxuICAgICAgLy8gU2V0dXAgdGhlIHZhcmlvdXMgc3RhdGUgdmFsdWVzIGZvciBnbG9iYWwgdHJhY2tpbmcuXG4gICAgICBzZWxmLl9zZXR1cCgpO1xuXG4gICAgICByZXR1cm4gc2VsZjtcbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogR2V0L3NldCB0aGUgZ2xvYmFsIHZvbHVtZSBmb3IgYWxsIHNvdW5kcy5cbiAgICAgKiBAcGFyYW0gIHtGbG9hdH0gdm9sIFZvbHVtZSBmcm9tIDAuMCB0byAxLjAuXG4gICAgICogQHJldHVybiB7SG93bGVyL0Zsb2F0fSAgICAgUmV0dXJucyBzZWxmIG9yIGN1cnJlbnQgdm9sdW1lLlxuICAgICAqL1xuICAgIHZvbHVtZTogZnVuY3Rpb24odm9sKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXMgfHwgSG93bGVyO1xuICAgICAgdm9sID0gcGFyc2VGbG9hdCh2b2wpO1xuXG4gICAgICAvLyBJZiB3ZSBkb24ndCBoYXZlIGFuIEF1ZGlvQ29udGV4dCBjcmVhdGVkIHlldCwgcnVuIHRoZSBzZXR1cC5cbiAgICAgIGlmICghc2VsZi5jdHgpIHtcbiAgICAgICAgc2V0dXBBdWRpb0NvbnRleHQoKTtcbiAgICAgIH1cblxuICAgICAgaWYgKHR5cGVvZiB2b2wgIT09ICd1bmRlZmluZWQnICYmIHZvbCA+PSAwICYmIHZvbCA8PSAxKSB7XG4gICAgICAgIHNlbGYuX3ZvbHVtZSA9IHZvbDtcblxuICAgICAgICAvLyBEb24ndCB1cGRhdGUgYW55IG9mIHRoZSBub2RlcyBpZiB3ZSBhcmUgbXV0ZWQuXG4gICAgICAgIGlmIChzZWxmLl9tdXRlZCkge1xuICAgICAgICAgIHJldHVybiBzZWxmO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gV2hlbiB1c2luZyBXZWIgQXVkaW8sIHdlIGp1c3QgbmVlZCB0byBhZGp1c3QgdGhlIG1hc3RlciBnYWluLlxuICAgICAgICBpZiAoc2VsZi51c2luZ1dlYkF1ZGlvKSB7XG4gICAgICAgICAgc2VsZi5tYXN0ZXJHYWluLmdhaW4uc2V0VmFsdWVBdFRpbWUodm9sLCBIb3dsZXIuY3R4LmN1cnJlbnRUaW1lKTtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIExvb3AgdGhyb3VnaCBhbmQgY2hhbmdlIHZvbHVtZSBmb3IgYWxsIEhUTUw1IGF1ZGlvIG5vZGVzLlxuICAgICAgICBmb3IgKHZhciBpPTA7IGk8c2VsZi5faG93bHMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgICBpZiAoIXNlbGYuX2hvd2xzW2ldLl93ZWJBdWRpbykge1xuICAgICAgICAgICAgLy8gR2V0IGFsbCBvZiB0aGUgc291bmRzIGluIHRoaXMgSG93bCBncm91cC5cbiAgICAgICAgICAgIHZhciBpZHMgPSBzZWxmLl9ob3dsc1tpXS5fZ2V0U291bmRJZHMoKTtcblxuICAgICAgICAgICAgLy8gTG9vcCB0aHJvdWdoIGFsbCBzb3VuZHMgYW5kIGNoYW5nZSB0aGUgdm9sdW1lcy5cbiAgICAgICAgICAgIGZvciAodmFyIGo9MDsgajxpZHMubGVuZ3RoOyBqKyspIHtcbiAgICAgICAgICAgICAgdmFyIHNvdW5kID0gc2VsZi5faG93bHNbaV0uX3NvdW5kQnlJZChpZHNbal0pO1xuXG4gICAgICAgICAgICAgIGlmIChzb3VuZCAmJiBzb3VuZC5fbm9kZSkge1xuICAgICAgICAgICAgICAgIHNvdW5kLl9ub2RlLnZvbHVtZSA9IHNvdW5kLl92b2x1bWUgKiB2b2w7XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICByZXR1cm4gc2VsZjtcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHNlbGYuX3ZvbHVtZTtcbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogSGFuZGxlIG11dGluZyBhbmQgdW5tdXRpbmcgZ2xvYmFsbHkuXG4gICAgICogQHBhcmFtICB7Qm9vbGVhbn0gbXV0ZWQgSXMgbXV0ZWQgb3Igbm90LlxuICAgICAqL1xuICAgIG11dGU6IGZ1bmN0aW9uKG11dGVkKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXMgfHwgSG93bGVyO1xuXG4gICAgICAvLyBJZiB3ZSBkb24ndCBoYXZlIGFuIEF1ZGlvQ29udGV4dCBjcmVhdGVkIHlldCwgcnVuIHRoZSBzZXR1cC5cbiAgICAgIGlmICghc2VsZi5jdHgpIHtcbiAgICAgICAgc2V0dXBBdWRpb0NvbnRleHQoKTtcbiAgICAgIH1cblxuICAgICAgc2VsZi5fbXV0ZWQgPSBtdXRlZDtcblxuICAgICAgLy8gV2l0aCBXZWIgQXVkaW8sIHdlIGp1c3QgbmVlZCB0byBtdXRlIHRoZSBtYXN0ZXIgZ2Fpbi5cbiAgICAgIGlmIChzZWxmLnVzaW5nV2ViQXVkaW8pIHtcbiAgICAgICAgc2VsZi5tYXN0ZXJHYWluLmdhaW4uc2V0VmFsdWVBdFRpbWUobXV0ZWQgPyAwIDogc2VsZi5fdm9sdW1lLCBIb3dsZXIuY3R4LmN1cnJlbnRUaW1lKTtcbiAgICAgIH1cblxuICAgICAgLy8gTG9vcCB0aHJvdWdoIGFuZCBtdXRlIGFsbCBIVE1MNSBBdWRpbyBub2Rlcy5cbiAgICAgIGZvciAodmFyIGk9MDsgaTxzZWxmLl9ob3dscy5sZW5ndGg7IGkrKykge1xuICAgICAgICBpZiAoIXNlbGYuX2hvd2xzW2ldLl93ZWJBdWRpbykge1xuICAgICAgICAgIC8vIEdldCBhbGwgb2YgdGhlIHNvdW5kcyBpbiB0aGlzIEhvd2wgZ3JvdXAuXG4gICAgICAgICAgdmFyIGlkcyA9IHNlbGYuX2hvd2xzW2ldLl9nZXRTb3VuZElkcygpO1xuXG4gICAgICAgICAgLy8gTG9vcCB0aHJvdWdoIGFsbCBzb3VuZHMgYW5kIG1hcmsgdGhlIGF1ZGlvIG5vZGUgYXMgbXV0ZWQuXG4gICAgICAgICAgZm9yICh2YXIgaj0wOyBqPGlkcy5sZW5ndGg7IGorKykge1xuICAgICAgICAgICAgdmFyIHNvdW5kID0gc2VsZi5faG93bHNbaV0uX3NvdW5kQnlJZChpZHNbal0pO1xuXG4gICAgICAgICAgICBpZiAoc291bmQgJiYgc291bmQuX25vZGUpIHtcbiAgICAgICAgICAgICAgc291bmQuX25vZGUubXV0ZWQgPSAobXV0ZWQpID8gdHJ1ZSA6IHNvdW5kLl9tdXRlZDtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHNlbGY7XG4gICAgfSxcblxuICAgIC8qKlxuICAgICAqIEhhbmRsZSBzdG9wcGluZyBhbGwgc291bmRzIGdsb2JhbGx5LlxuICAgICAqL1xuICAgIHN0b3A6IGZ1bmN0aW9uKCkge1xuICAgICAgdmFyIHNlbGYgPSB0aGlzIHx8IEhvd2xlcjtcblxuICAgICAgLy8gTG9vcCB0aHJvdWdoIGFsbCBIb3dscyBhbmQgc3RvcCB0aGVtLlxuICAgICAgZm9yICh2YXIgaT0wOyBpPHNlbGYuX2hvd2xzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgIHNlbGYuX2hvd2xzW2ldLnN0b3AoKTtcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHNlbGY7XG4gICAgfSxcblxuICAgIC8qKlxuICAgICAqIFVubG9hZCBhbmQgZGVzdHJveSBhbGwgY3VycmVudGx5IGxvYWRlZCBIb3dsIG9iamVjdHMuXG4gICAgICogQHJldHVybiB7SG93bGVyfVxuICAgICAqL1xuICAgIHVubG9hZDogZnVuY3Rpb24oKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXMgfHwgSG93bGVyO1xuXG4gICAgICBmb3IgKHZhciBpPXNlbGYuX2hvd2xzLmxlbmd0aC0xOyBpPj0wOyBpLS0pIHtcbiAgICAgICAgc2VsZi5faG93bHNbaV0udW5sb2FkKCk7XG4gICAgICB9XG5cbiAgICAgIC8vIENyZWF0ZSBhIG5ldyBBdWRpb0NvbnRleHQgdG8gbWFrZSBzdXJlIGl0IGlzIGZ1bGx5IHJlc2V0LlxuICAgICAgaWYgKHNlbGYudXNpbmdXZWJBdWRpbyAmJiBzZWxmLmN0eCAmJiB0eXBlb2Ygc2VsZi5jdHguY2xvc2UgIT09ICd1bmRlZmluZWQnKSB7XG4gICAgICAgIHNlbGYuY3R4LmNsb3NlKCk7XG4gICAgICAgIHNlbGYuY3R4ID0gbnVsbDtcbiAgICAgICAgc2V0dXBBdWRpb0NvbnRleHQoKTtcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHNlbGY7XG4gICAgfSxcblxuICAgIC8qKlxuICAgICAqIENoZWNrIGZvciBjb2RlYyBzdXBwb3J0IG9mIHNwZWNpZmljIGV4dGVuc2lvbi5cbiAgICAgKiBAcGFyYW0gIHtTdHJpbmd9IGV4dCBBdWRpbyBmaWxlIGV4dGVudGlvbi5cbiAgICAgKiBAcmV0dXJuIHtCb29sZWFufVxuICAgICAqL1xuICAgIGNvZGVjczogZnVuY3Rpb24oZXh0KSB7XG4gICAgICByZXR1cm4gKHRoaXMgfHwgSG93bGVyKS5fY29kZWNzW2V4dC5yZXBsYWNlKC9eeC0vLCAnJyldO1xuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBTZXR1cCB2YXJpb3VzIHN0YXRlIHZhbHVlcyBmb3IgZ2xvYmFsIHRyYWNraW5nLlxuICAgICAqIEByZXR1cm4ge0hvd2xlcn1cbiAgICAgKi9cbiAgICBfc2V0dXA6IGZ1bmN0aW9uKCkge1xuICAgICAgdmFyIHNlbGYgPSB0aGlzIHx8IEhvd2xlcjtcblxuICAgICAgLy8gS2VlcHMgdHJhY2sgb2YgdGhlIHN1c3BlbmQvcmVzdW1lIHN0YXRlIG9mIHRoZSBBdWRpb0NvbnRleHQuXG4gICAgICBzZWxmLnN0YXRlID0gc2VsZi5jdHggPyBzZWxmLmN0eC5zdGF0ZSB8fCAnc3VzcGVuZGVkJyA6ICdzdXNwZW5kZWQnO1xuXG4gICAgICAvLyBBdXRvbWF0aWNhbGx5IGJlZ2luIHRoZSAzMC1zZWNvbmQgc3VzcGVuZCBwcm9jZXNzXG4gICAgICBzZWxmLl9hdXRvU3VzcGVuZCgpO1xuXG4gICAgICAvLyBDaGVjayBpZiBhdWRpbyBpcyBhdmFpbGFibGUuXG4gICAgICBpZiAoIXNlbGYudXNpbmdXZWJBdWRpbykge1xuICAgICAgICAvLyBObyBhdWRpbyBpcyBhdmFpbGFibGUgb24gdGhpcyBzeXN0ZW0gaWYgbm9BdWRpbyBpcyBzZXQgdG8gdHJ1ZS5cbiAgICAgICAgaWYgKHR5cGVvZiBBdWRpbyAhPT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgdmFyIHRlc3QgPSBuZXcgQXVkaW8oKTtcblxuICAgICAgICAgICAgLy8gQ2hlY2sgaWYgdGhlIGNhbnBsYXl0aHJvdWdoIGV2ZW50IGlzIGF2YWlsYWJsZS5cbiAgICAgICAgICAgIGlmICh0eXBlb2YgdGVzdC5vbmNhbnBsYXl0aHJvdWdoID09PSAndW5kZWZpbmVkJykge1xuICAgICAgICAgICAgICBzZWxmLl9jYW5QbGF5RXZlbnQgPSAnY2FucGxheSc7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSBjYXRjaChlKSB7XG4gICAgICAgICAgICBzZWxmLm5vQXVkaW8gPSB0cnVlO1xuICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBzZWxmLm5vQXVkaW8gPSB0cnVlO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIC8vIFRlc3QgdG8gbWFrZSBzdXJlIGF1ZGlvIGlzbid0IGRpc2FibGVkIGluIEludGVybmV0IEV4cGxvcmVyLlxuICAgICAgdHJ5IHtcbiAgICAgICAgdmFyIHRlc3QgPSBuZXcgQXVkaW8oKTtcbiAgICAgICAgaWYgKHRlc3QubXV0ZWQpIHtcbiAgICAgICAgICBzZWxmLm5vQXVkaW8gPSB0cnVlO1xuICAgICAgICB9XG4gICAgICB9IGNhdGNoIChlKSB7fVxuXG4gICAgICAvLyBDaGVjayBmb3Igc3VwcG9ydGVkIGNvZGVjcy5cbiAgICAgIGlmICghc2VsZi5ub0F1ZGlvKSB7XG4gICAgICAgIHNlbGYuX3NldHVwQ29kZWNzKCk7XG4gICAgICB9XG5cbiAgICAgIHJldHVybiBzZWxmO1xuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBDaGVjayBmb3IgYnJvd3NlciBzdXBwb3J0IGZvciB2YXJpb3VzIGNvZGVjcyBhbmQgY2FjaGUgdGhlIHJlc3VsdHMuXG4gICAgICogQHJldHVybiB7SG93bGVyfVxuICAgICAqL1xuICAgIF9zZXR1cENvZGVjczogZnVuY3Rpb24oKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXMgfHwgSG93bGVyO1xuICAgICAgdmFyIGF1ZGlvVGVzdCA9IG51bGw7XG5cbiAgICAgIC8vIE11c3Qgd3JhcCBpbiBhIHRyeS9jYXRjaCBiZWNhdXNlIElFMTEgaW4gc2VydmVyIG1vZGUgdGhyb3dzIGFuIGVycm9yLlxuICAgICAgdHJ5IHtcbiAgICAgICAgYXVkaW9UZXN0ID0gKHR5cGVvZiBBdWRpbyAhPT0gJ3VuZGVmaW5lZCcpID8gbmV3IEF1ZGlvKCkgOiBudWxsO1xuICAgICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICAgIHJldHVybiBzZWxmO1xuICAgICAgfVxuXG4gICAgICBpZiAoIWF1ZGlvVGVzdCB8fCB0eXBlb2YgYXVkaW9UZXN0LmNhblBsYXlUeXBlICE9PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgIHJldHVybiBzZWxmO1xuICAgICAgfVxuXG4gICAgICB2YXIgbXBlZ1Rlc3QgPSBhdWRpb1Rlc3QuY2FuUGxheVR5cGUoJ2F1ZGlvL21wZWc7JykucmVwbGFjZSgvXm5vJC8sICcnKTtcblxuICAgICAgLy8gT3BlcmEgdmVyc2lvbiA8MzMgaGFzIG1peGVkIE1QMyBzdXBwb3J0LCBzbyB3ZSBuZWVkIHRvIGNoZWNrIGZvciBhbmQgYmxvY2sgaXQuXG4gICAgICB2YXIgdWEgPSBzZWxmLl9uYXZpZ2F0b3IgPyBzZWxmLl9uYXZpZ2F0b3IudXNlckFnZW50IDogJyc7XG4gICAgICB2YXIgY2hlY2tPcGVyYSA9IHVhLm1hdGNoKC9PUFJcXC8oXFxkKykvZyk7XG4gICAgICB2YXIgaXNPbGRPcGVyYSA9IChjaGVja09wZXJhICYmIHBhcnNlSW50KGNoZWNrT3BlcmFbMF0uc3BsaXQoJy8nKVsxXSwgMTApIDwgMzMpO1xuICAgICAgdmFyIGNoZWNrU2FmYXJpID0gdWEuaW5kZXhPZignU2FmYXJpJykgIT09IC0xICYmIHVhLmluZGV4T2YoJ0Nocm9tZScpID09PSAtMTtcbiAgICAgIHZhciBzYWZhcmlWZXJzaW9uID0gdWEubWF0Y2goL1ZlcnNpb25cXC8oLio/KSAvKTtcbiAgICAgIHZhciBpc09sZFNhZmFyaSA9IChjaGVja1NhZmFyaSAmJiBzYWZhcmlWZXJzaW9uICYmIHBhcnNlSW50KHNhZmFyaVZlcnNpb25bMV0sIDEwKSA8IDE1KTtcblxuICAgICAgc2VsZi5fY29kZWNzID0ge1xuICAgICAgICBtcDM6ICEhKCFpc09sZE9wZXJhICYmIChtcGVnVGVzdCB8fCBhdWRpb1Rlc3QuY2FuUGxheVR5cGUoJ2F1ZGlvL21wMzsnKS5yZXBsYWNlKC9ebm8kLywgJycpKSksXG4gICAgICAgIG1wZWc6ICEhbXBlZ1Rlc3QsXG4gICAgICAgIG9wdXM6ICEhYXVkaW9UZXN0LmNhblBsYXlUeXBlKCdhdWRpby9vZ2c7IGNvZGVjcz1cIm9wdXNcIicpLnJlcGxhY2UoL15ubyQvLCAnJyksXG4gICAgICAgIG9nZzogISFhdWRpb1Rlc3QuY2FuUGxheVR5cGUoJ2F1ZGlvL29nZzsgY29kZWNzPVwidm9yYmlzXCInKS5yZXBsYWNlKC9ebm8kLywgJycpLFxuICAgICAgICBvZ2E6ICEhYXVkaW9UZXN0LmNhblBsYXlUeXBlKCdhdWRpby9vZ2c7IGNvZGVjcz1cInZvcmJpc1wiJykucmVwbGFjZSgvXm5vJC8sICcnKSxcbiAgICAgICAgd2F2OiAhIShhdWRpb1Rlc3QuY2FuUGxheVR5cGUoJ2F1ZGlvL3dhdjsgY29kZWNzPVwiMVwiJykgfHwgYXVkaW9UZXN0LmNhblBsYXlUeXBlKCdhdWRpby93YXYnKSkucmVwbGFjZSgvXm5vJC8sICcnKSxcbiAgICAgICAgYWFjOiAhIWF1ZGlvVGVzdC5jYW5QbGF5VHlwZSgnYXVkaW8vYWFjOycpLnJlcGxhY2UoL15ubyQvLCAnJyksXG4gICAgICAgIGNhZjogISFhdWRpb1Rlc3QuY2FuUGxheVR5cGUoJ2F1ZGlvL3gtY2FmOycpLnJlcGxhY2UoL15ubyQvLCAnJyksXG4gICAgICAgIG00YTogISEoYXVkaW9UZXN0LmNhblBsYXlUeXBlKCdhdWRpby94LW00YTsnKSB8fCBhdWRpb1Rlc3QuY2FuUGxheVR5cGUoJ2F1ZGlvL200YTsnKSB8fCBhdWRpb1Rlc3QuY2FuUGxheVR5cGUoJ2F1ZGlvL2FhYzsnKSkucmVwbGFjZSgvXm5vJC8sICcnKSxcbiAgICAgICAgbTRiOiAhIShhdWRpb1Rlc3QuY2FuUGxheVR5cGUoJ2F1ZGlvL3gtbTRiOycpIHx8IGF1ZGlvVGVzdC5jYW5QbGF5VHlwZSgnYXVkaW8vbTRiOycpIHx8IGF1ZGlvVGVzdC5jYW5QbGF5VHlwZSgnYXVkaW8vYWFjOycpKS5yZXBsYWNlKC9ebm8kLywgJycpLFxuICAgICAgICBtcDQ6ICEhKGF1ZGlvVGVzdC5jYW5QbGF5VHlwZSgnYXVkaW8veC1tcDQ7JykgfHwgYXVkaW9UZXN0LmNhblBsYXlUeXBlKCdhdWRpby9tcDQ7JykgfHwgYXVkaW9UZXN0LmNhblBsYXlUeXBlKCdhdWRpby9hYWM7JykpLnJlcGxhY2UoL15ubyQvLCAnJyksXG4gICAgICAgIHdlYmE6ICEhKCFpc09sZFNhZmFyaSAmJiBhdWRpb1Rlc3QuY2FuUGxheVR5cGUoJ2F1ZGlvL3dlYm07IGNvZGVjcz1cInZvcmJpc1wiJykucmVwbGFjZSgvXm5vJC8sICcnKSksXG4gICAgICAgIHdlYm06ICEhKCFpc09sZFNhZmFyaSAmJiBhdWRpb1Rlc3QuY2FuUGxheVR5cGUoJ2F1ZGlvL3dlYm07IGNvZGVjcz1cInZvcmJpc1wiJykucmVwbGFjZSgvXm5vJC8sICcnKSksXG4gICAgICAgIGRvbGJ5OiAhIWF1ZGlvVGVzdC5jYW5QbGF5VHlwZSgnYXVkaW8vbXA0OyBjb2RlY3M9XCJlYy0zXCInKS5yZXBsYWNlKC9ebm8kLywgJycpLFxuICAgICAgICBmbGFjOiAhIShhdWRpb1Rlc3QuY2FuUGxheVR5cGUoJ2F1ZGlvL3gtZmxhYzsnKSB8fCBhdWRpb1Rlc3QuY2FuUGxheVR5cGUoJ2F1ZGlvL2ZsYWM7JykpLnJlcGxhY2UoL15ubyQvLCAnJylcbiAgICAgIH07XG5cbiAgICAgIHJldHVybiBzZWxmO1xuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBTb21lIGJyb3dzZXJzL2RldmljZXMgd2lsbCBvbmx5IGFsbG93IGF1ZGlvIHRvIGJlIHBsYXllZCBhZnRlciBhIHVzZXIgaW50ZXJhY3Rpb24uXG4gICAgICogQXR0ZW1wdCB0byBhdXRvbWF0aWNhbGx5IHVubG9jayBhdWRpbyBvbiB0aGUgZmlyc3QgdXNlciBpbnRlcmFjdGlvbi5cbiAgICAgKiBDb25jZXB0IGZyb206IGh0dHA6Ly9wYXVsYmFrYXVzLmNvbS90dXRvcmlhbHMvaHRtbDUvd2ViLWF1ZGlvLW9uLWlvcy9cbiAgICAgKiBAcmV0dXJuIHtIb3dsZXJ9XG4gICAgICovXG4gICAgX3VubG9ja0F1ZGlvOiBmdW5jdGlvbigpIHtcbiAgICAgIHZhciBzZWxmID0gdGhpcyB8fCBIb3dsZXI7XG5cbiAgICAgIC8vIE9ubHkgcnVuIHRoaXMgaWYgV2ViIEF1ZGlvIGlzIHN1cHBvcnRlZCBhbmQgaXQgaGFzbid0IGFscmVhZHkgYmVlbiB1bmxvY2tlZC5cbiAgICAgIGlmIChzZWxmLl9hdWRpb1VubG9ja2VkIHx8ICFzZWxmLmN0eCkge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG5cbiAgICAgIHNlbGYuX2F1ZGlvVW5sb2NrZWQgPSBmYWxzZTtcbiAgICAgIHNlbGYuYXV0b1VubG9jayA9IGZhbHNlO1xuXG4gICAgICAvLyBTb21lIG1vYmlsZSBkZXZpY2VzL3BsYXRmb3JtcyBoYXZlIGRpc3RvcnRpb24gaXNzdWVzIHdoZW4gb3BlbmluZy9jbG9zaW5nIHRhYnMgYW5kL29yIHdlYiB2aWV3cy5cbiAgICAgIC8vIEJ1Z3MgaW4gdGhlIGJyb3dzZXIgKGVzcGVjaWFsbHkgTW9iaWxlIFNhZmFyaSkgY2FuIGNhdXNlIHRoZSBzYW1wbGVSYXRlIHRvIGNoYW5nZSBmcm9tIDQ0MTAwIHRvIDQ4MDAwLlxuICAgICAgLy8gQnkgY2FsbGluZyBIb3dsZXIudW5sb2FkKCksIHdlIGNyZWF0ZSBhIG5ldyBBdWRpb0NvbnRleHQgd2l0aCB0aGUgY29ycmVjdCBzYW1wbGVSYXRlLlxuICAgICAgaWYgKCFzZWxmLl9tb2JpbGVVbmxvYWRlZCAmJiBzZWxmLmN0eC5zYW1wbGVSYXRlICE9PSA0NDEwMCkge1xuICAgICAgICBzZWxmLl9tb2JpbGVVbmxvYWRlZCA9IHRydWU7XG4gICAgICAgIHNlbGYudW5sb2FkKCk7XG4gICAgICB9XG5cbiAgICAgIC8vIFNjcmF0Y2ggYnVmZmVyIGZvciBlbmFibGluZyBpT1MgdG8gZGlzcG9zZSBvZiB3ZWIgYXVkaW8gYnVmZmVycyBjb3JyZWN0bHksIGFzIHBlcjpcbiAgICAgIC8vIGh0dHA6Ly9zdGFja292ZXJmbG93LmNvbS9xdWVzdGlvbnMvMjQxMTk2ODRcbiAgICAgIHNlbGYuX3NjcmF0Y2hCdWZmZXIgPSBzZWxmLmN0eC5jcmVhdGVCdWZmZXIoMSwgMSwgMjIwNTApO1xuXG4gICAgICAvLyBDYWxsIHRoaXMgbWV0aG9kIG9uIHRvdWNoIHN0YXJ0IHRvIGNyZWF0ZSBhbmQgcGxheSBhIGJ1ZmZlcixcbiAgICAgIC8vIHRoZW4gY2hlY2sgaWYgdGhlIGF1ZGlvIGFjdHVhbGx5IHBsYXllZCB0byBkZXRlcm1pbmUgaWZcbiAgICAgIC8vIGF1ZGlvIGhhcyBub3cgYmVlbiB1bmxvY2tlZCBvbiBpT1MsIEFuZHJvaWQsIGV0Yy5cbiAgICAgIHZhciB1bmxvY2sgPSBmdW5jdGlvbihlKSB7XG4gICAgICAgIC8vIENyZWF0ZSBhIHBvb2wgb2YgdW5sb2NrZWQgSFRNTDUgQXVkaW8gb2JqZWN0cyB0aGF0IGNhblxuICAgICAgICAvLyBiZSB1c2VkIGZvciBwbGF5aW5nIHNvdW5kcyB3aXRob3V0IHVzZXIgaW50ZXJhY3Rpb24uIEhUTUw1XG4gICAgICAgIC8vIEF1ZGlvIG9iamVjdHMgbXVzdCBiZSBpbmRpdmlkdWFsbHkgdW5sb2NrZWQsIGFzIG9wcG9zZWRcbiAgICAgICAgLy8gdG8gdGhlIFdlYkF1ZGlvIEFQSSB3aGljaCBvbmx5IG5lZWRzIGEgc2luZ2xlIGFjdGl2YXRpb24uXG4gICAgICAgIC8vIFRoaXMgbXVzdCBvY2N1ciBiZWZvcmUgV2ViQXVkaW8gc2V0dXAgb3IgdGhlIHNvdXJjZS5vbmVuZGVkXG4gICAgICAgIC8vIGV2ZW50IHdpbGwgbm90IGZpcmUuXG4gICAgICAgIHdoaWxlIChzZWxmLl9odG1sNUF1ZGlvUG9vbC5sZW5ndGggPCBzZWxmLmh0bWw1UG9vbFNpemUpIHtcbiAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgdmFyIGF1ZGlvTm9kZSA9IG5ldyBBdWRpbygpO1xuXG4gICAgICAgICAgICAvLyBNYXJrIHRoaXMgQXVkaW8gb2JqZWN0IGFzIHVubG9ja2VkIHRvIGVuc3VyZSBpdCBjYW4gZ2V0IHJldHVybmVkXG4gICAgICAgICAgICAvLyB0byB0aGUgdW5sb2NrZWQgcG9vbCB3aGVuIHJlbGVhc2VkLlxuICAgICAgICAgICAgYXVkaW9Ob2RlLl91bmxvY2tlZCA9IHRydWU7XG5cbiAgICAgICAgICAgIC8vIEFkZCB0aGUgYXVkaW8gbm9kZSB0byB0aGUgcG9vbC5cbiAgICAgICAgICAgIHNlbGYuX3JlbGVhc2VIdG1sNUF1ZGlvKGF1ZGlvTm9kZSk7XG4gICAgICAgICAgfSBjYXRjaCAoZSkge1xuICAgICAgICAgICAgc2VsZi5ub0F1ZGlvID0gdHJ1ZTtcbiAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIC8vIExvb3AgdGhyb3VnaCBhbnkgYXNzaWduZWQgYXVkaW8gbm9kZXMgYW5kIHVubG9jayB0aGVtLlxuICAgICAgICBmb3IgKHZhciBpPTA7IGk8c2VsZi5faG93bHMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgICBpZiAoIXNlbGYuX2hvd2xzW2ldLl93ZWJBdWRpbykge1xuICAgICAgICAgICAgLy8gR2V0IGFsbCBvZiB0aGUgc291bmRzIGluIHRoaXMgSG93bCBncm91cC5cbiAgICAgICAgICAgIHZhciBpZHMgPSBzZWxmLl9ob3dsc1tpXS5fZ2V0U291bmRJZHMoKTtcblxuICAgICAgICAgICAgLy8gTG9vcCB0aHJvdWdoIGFsbCBzb3VuZHMgYW5kIHVubG9jayB0aGUgYXVkaW8gbm9kZXMuXG4gICAgICAgICAgICBmb3IgKHZhciBqPTA7IGo8aWRzLmxlbmd0aDsgaisrKSB7XG4gICAgICAgICAgICAgIHZhciBzb3VuZCA9IHNlbGYuX2hvd2xzW2ldLl9zb3VuZEJ5SWQoaWRzW2pdKTtcblxuICAgICAgICAgICAgICBpZiAoc291bmQgJiYgc291bmQuX25vZGUgJiYgIXNvdW5kLl9ub2RlLl91bmxvY2tlZCkge1xuICAgICAgICAgICAgICAgIHNvdW5kLl9ub2RlLl91bmxvY2tlZCA9IHRydWU7XG4gICAgICAgICAgICAgICAgc291bmQuX25vZGUubG9hZCgpO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgLy8gRml4IEFuZHJvaWQgY2FuIG5vdCBwbGF5IGluIHN1c3BlbmQgc3RhdGUuXG4gICAgICAgIHNlbGYuX2F1dG9SZXN1bWUoKTtcblxuICAgICAgICAvLyBDcmVhdGUgYW4gZW1wdHkgYnVmZmVyLlxuICAgICAgICB2YXIgc291cmNlID0gc2VsZi5jdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICAgIHNvdXJjZS5idWZmZXIgPSBzZWxmLl9zY3JhdGNoQnVmZmVyO1xuICAgICAgICBzb3VyY2UuY29ubmVjdChzZWxmLmN0eC5kZXN0aW5hdGlvbik7XG5cbiAgICAgICAgLy8gUGxheSB0aGUgZW1wdHkgYnVmZmVyLlxuICAgICAgICBpZiAodHlwZW9mIHNvdXJjZS5zdGFydCA9PT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgICAgICBzb3VyY2Uubm90ZU9uKDApO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHNvdXJjZS5zdGFydCgwKTtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIENhbGxpbmcgcmVzdW1lKCkgb24gYSBzdGFjayBpbml0aWF0ZWQgYnkgdXNlciBnZXN0dXJlIGlzIHdoYXQgYWN0dWFsbHkgdW5sb2NrcyB0aGUgYXVkaW8gb24gQW5kcm9pZCBDaHJvbWUgPj0gNTUuXG4gICAgICAgIGlmICh0eXBlb2Ygc2VsZi5jdHgucmVzdW1lID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgICAgc2VsZi5jdHgucmVzdW1lKCk7XG4gICAgICAgIH1cblxuICAgICAgICAvLyBTZXR1cCBhIHRpbWVvdXQgdG8gY2hlY2sgdGhhdCB3ZSBhcmUgdW5sb2NrZWQgb24gdGhlIG5leHQgZXZlbnQgbG9vcC5cbiAgICAgICAgc291cmNlLm9uZW5kZWQgPSBmdW5jdGlvbigpIHtcbiAgICAgICAgICBzb3VyY2UuZGlzY29ubmVjdCgwKTtcblxuICAgICAgICAgIC8vIFVwZGF0ZSB0aGUgdW5sb2NrZWQgc3RhdGUgYW5kIHByZXZlbnQgdGhpcyBjaGVjayBmcm9tIGhhcHBlbmluZyBhZ2Fpbi5cbiAgICAgICAgICBzZWxmLl9hdWRpb1VubG9ja2VkID0gdHJ1ZTtcblxuICAgICAgICAgIC8vIFJlbW92ZSB0aGUgdG91Y2ggc3RhcnQgbGlzdGVuZXIuXG4gICAgICAgICAgZG9jdW1lbnQucmVtb3ZlRXZlbnRMaXN0ZW5lcigndG91Y2hzdGFydCcsIHVubG9jaywgdHJ1ZSk7XG4gICAgICAgICAgZG9jdW1lbnQucmVtb3ZlRXZlbnRMaXN0ZW5lcigndG91Y2hlbmQnLCB1bmxvY2ssIHRydWUpO1xuICAgICAgICAgIGRvY3VtZW50LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgdW5sb2NrLCB0cnVlKTtcbiAgICAgICAgICBkb2N1bWVudC5yZW1vdmVFdmVudExpc3RlbmVyKCdrZXlkb3duJywgdW5sb2NrLCB0cnVlKTtcblxuICAgICAgICAgIC8vIExldCBhbGwgc291bmRzIGtub3cgdGhhdCBhdWRpbyBoYXMgYmVlbiB1bmxvY2tlZC5cbiAgICAgICAgICBmb3IgKHZhciBpPTA7IGk8c2VsZi5faG93bHMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgICAgIHNlbGYuX2hvd2xzW2ldLl9lbWl0KCd1bmxvY2snKTtcbiAgICAgICAgICB9XG4gICAgICAgIH07XG4gICAgICB9O1xuXG4gICAgICAvLyBTZXR1cCBhIHRvdWNoIHN0YXJ0IGxpc3RlbmVyIHRvIGF0dGVtcHQgYW4gdW5sb2NrIGluLlxuICAgICAgZG9jdW1lbnQuYWRkRXZlbnRMaXN0ZW5lcigndG91Y2hzdGFydCcsIHVubG9jaywgdHJ1ZSk7XG4gICAgICBkb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKCd0b3VjaGVuZCcsIHVubG9jaywgdHJ1ZSk7XG4gICAgICBkb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIHVubG9jaywgdHJ1ZSk7XG4gICAgICBkb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgdW5sb2NrLCB0cnVlKTtcblxuICAgICAgcmV0dXJuIHNlbGY7XG4gICAgfSxcblxuICAgIC8qKlxuICAgICAqIEdldCBhbiB1bmxvY2tlZCBIVE1MNSBBdWRpbyBvYmplY3QgZnJvbSB0aGUgcG9vbC4gSWYgbm9uZSBhcmUgbGVmdCxcbiAgICAgKiByZXR1cm4gYSBuZXcgQXVkaW8gb2JqZWN0IGFuZCB0aHJvdyBhIHdhcm5pbmcuXG4gICAgICogQHJldHVybiB7QXVkaW99IEhUTUw1IEF1ZGlvIG9iamVjdC5cbiAgICAgKi9cbiAgICBfb2J0YWluSHRtbDVBdWRpbzogZnVuY3Rpb24oKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXMgfHwgSG93bGVyO1xuXG4gICAgICAvLyBSZXR1cm4gdGhlIG5leHQgb2JqZWN0IGZyb20gdGhlIHBvb2wgaWYgb25lIGV4aXN0cy5cbiAgICAgIGlmIChzZWxmLl9odG1sNUF1ZGlvUG9vbC5sZW5ndGgpIHtcbiAgICAgICAgcmV0dXJuIHNlbGYuX2h0bWw1QXVkaW9Qb29sLnBvcCgpO1xuICAgICAgfVxuXG4gICAgICAvLy5DaGVjayBpZiB0aGUgYXVkaW8gaXMgbG9ja2VkIGFuZCB0aHJvdyBhIHdhcm5pbmcuXG4gICAgICB2YXIgdGVzdFBsYXkgPSBuZXcgQXVkaW8oKS5wbGF5KCk7XG4gICAgICBpZiAodGVzdFBsYXkgJiYgdHlwZW9mIFByb21pc2UgIT09ICd1bmRlZmluZWQnICYmICh0ZXN0UGxheSBpbnN0YW5jZW9mIFByb21pc2UgfHwgdHlwZW9mIHRlc3RQbGF5LnRoZW4gPT09ICdmdW5jdGlvbicpKSB7XG4gICAgICAgIHRlc3RQbGF5LmNhdGNoKGZ1bmN0aW9uKCkge1xuICAgICAgICAgIGNvbnNvbGUud2FybignSFRNTDUgQXVkaW8gcG9vbCBleGhhdXN0ZWQsIHJldHVybmluZyBwb3RlbnRpYWxseSBsb2NrZWQgYXVkaW8gb2JqZWN0LicpO1xuICAgICAgICB9KTtcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIG5ldyBBdWRpbygpO1xuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBSZXR1cm4gYW4gYWN0aXZhdGVkIEhUTUw1IEF1ZGlvIG9iamVjdCB0byB0aGUgcG9vbC5cbiAgICAgKiBAcmV0dXJuIHtIb3dsZXJ9XG4gICAgICovXG4gICAgX3JlbGVhc2VIdG1sNUF1ZGlvOiBmdW5jdGlvbihhdWRpbykge1xuICAgICAgdmFyIHNlbGYgPSB0aGlzIHx8IEhvd2xlcjtcblxuICAgICAgLy8gRG9uJ3QgYWRkIGF1ZGlvIHRvIHRoZSBwb29sIGlmIHdlIGRvbid0IGtub3cgaWYgaXQgaGFzIGJlZW4gdW5sb2NrZWQuXG4gICAgICBpZiAoYXVkaW8uX3VubG9ja2VkKSB7XG4gICAgICAgIHNlbGYuX2h0bWw1QXVkaW9Qb29sLnB1c2goYXVkaW8pO1xuICAgICAgfVxuXG4gICAgICByZXR1cm4gc2VsZjtcbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogQXV0b21hdGljYWxseSBzdXNwZW5kIHRoZSBXZWIgQXVkaW8gQXVkaW9Db250ZXh0IGFmdGVyIG5vIHNvdW5kIGhhcyBwbGF5ZWQgZm9yIDMwIHNlY29uZHMuXG4gICAgICogVGhpcyBzYXZlcyBwcm9jZXNzaW5nL2VuZXJneSBhbmQgZml4ZXMgdmFyaW91cyBicm93c2VyLXNwZWNpZmljIGJ1Z3Mgd2l0aCBhdWRpbyBnZXR0aW5nIHN0dWNrLlxuICAgICAqIEByZXR1cm4ge0hvd2xlcn1cbiAgICAgKi9cbiAgICBfYXV0b1N1c3BlbmQ6IGZ1bmN0aW9uKCkge1xuICAgICAgdmFyIHNlbGYgPSB0aGlzO1xuXG4gICAgICBpZiAoIXNlbGYuYXV0b1N1c3BlbmQgfHwgIXNlbGYuY3R4IHx8IHR5cGVvZiBzZWxmLmN0eC5zdXNwZW5kID09PSAndW5kZWZpbmVkJyB8fCAhSG93bGVyLnVzaW5nV2ViQXVkaW8pIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuXG4gICAgICAvLyBDaGVjayBpZiBhbnkgc291bmRzIGFyZSBwbGF5aW5nLlxuICAgICAgZm9yICh2YXIgaT0wOyBpPHNlbGYuX2hvd2xzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgIGlmIChzZWxmLl9ob3dsc1tpXS5fd2ViQXVkaW8pIHtcbiAgICAgICAgICBmb3IgKHZhciBqPTA7IGo8c2VsZi5faG93bHNbaV0uX3NvdW5kcy5sZW5ndGg7IGorKykge1xuICAgICAgICAgICAgaWYgKCFzZWxmLl9ob3dsc1tpXS5fc291bmRzW2pdLl9wYXVzZWQpIHtcbiAgICAgICAgICAgICAgcmV0dXJuIHNlbGY7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIGlmIChzZWxmLl9zdXNwZW5kVGltZXIpIHtcbiAgICAgICAgY2xlYXJUaW1lb3V0KHNlbGYuX3N1c3BlbmRUaW1lcik7XG4gICAgICB9XG5cbiAgICAgIC8vIElmIG5vIHNvdW5kIGhhcyBwbGF5ZWQgYWZ0ZXIgMzAgc2Vjb25kcywgc3VzcGVuZCB0aGUgY29udGV4dC5cbiAgICAgIHNlbGYuX3N1c3BlbmRUaW1lciA9IHNldFRpbWVvdXQoZnVuY3Rpb24oKSB7XG4gICAgICAgIGlmICghc2VsZi5hdXRvU3VzcGVuZCkge1xuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIHNlbGYuX3N1c3BlbmRUaW1lciA9IG51bGw7XG4gICAgICAgIHNlbGYuc3RhdGUgPSAnc3VzcGVuZGluZyc7XG5cbiAgICAgICAgLy8gSGFuZGxlIHVwZGF0aW5nIHRoZSBzdGF0ZSBvZiB0aGUgYXVkaW8gY29udGV4dCBhZnRlciBzdXNwZW5kaW5nLlxuICAgICAgICB2YXIgaGFuZGxlU3VzcGVuc2lvbiA9IGZ1bmN0aW9uKCkge1xuICAgICAgICAgIHNlbGYuc3RhdGUgPSAnc3VzcGVuZGVkJztcblxuICAgICAgICAgIGlmIChzZWxmLl9yZXN1bWVBZnRlclN1c3BlbmQpIHtcbiAgICAgICAgICAgIGRlbGV0ZSBzZWxmLl9yZXN1bWVBZnRlclN1c3BlbmQ7XG4gICAgICAgICAgICBzZWxmLl9hdXRvUmVzdW1lKCk7XG4gICAgICAgICAgfVxuICAgICAgICB9O1xuXG4gICAgICAgIC8vIEVpdGhlciB0aGUgc3RhdGUgZ2V0cyBzdXNwZW5kZWQgb3IgaXQgaXMgaW50ZXJydXB0ZWQuXG4gICAgICAgIC8vIEVpdGhlciB3YXksIHdlIG5lZWQgdG8gdXBkYXRlIHRoZSBzdGF0ZSB0byBzdXNwZW5kZWQuXG4gICAgICAgIHNlbGYuY3R4LnN1c3BlbmQoKS50aGVuKGhhbmRsZVN1c3BlbnNpb24sIGhhbmRsZVN1c3BlbnNpb24pO1xuICAgICAgfSwgMzAwMDApO1xuXG4gICAgICByZXR1cm4gc2VsZjtcbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogQXV0b21hdGljYWxseSByZXN1bWUgdGhlIFdlYiBBdWRpbyBBdWRpb0NvbnRleHQgd2hlbiBhIG5ldyBzb3VuZCBpcyBwbGF5ZWQuXG4gICAgICogQHJldHVybiB7SG93bGVyfVxuICAgICAqL1xuICAgIF9hdXRvUmVzdW1lOiBmdW5jdGlvbigpIHtcbiAgICAgIHZhciBzZWxmID0gdGhpcztcblxuICAgICAgaWYgKCFzZWxmLmN0eCB8fCB0eXBlb2Ygc2VsZi5jdHgucmVzdW1lID09PSAndW5kZWZpbmVkJyB8fCAhSG93bGVyLnVzaW5nV2ViQXVkaW8pIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuXG4gICAgICBpZiAoc2VsZi5zdGF0ZSA9PT0gJ3J1bm5pbmcnICYmIHNlbGYuY3R4LnN0YXRlICE9PSAnaW50ZXJydXB0ZWQnICYmIHNlbGYuX3N1c3BlbmRUaW1lcikge1xuICAgICAgICBjbGVhclRpbWVvdXQoc2VsZi5fc3VzcGVuZFRpbWVyKTtcbiAgICAgICAgc2VsZi5fc3VzcGVuZFRpbWVyID0gbnVsbDtcbiAgICAgIH0gZWxzZSBpZiAoc2VsZi5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcgfHwgc2VsZi5zdGF0ZSA9PT0gJ3J1bm5pbmcnICYmIHNlbGYuY3R4LnN0YXRlID09PSAnaW50ZXJydXB0ZWQnKSB7XG4gICAgICAgIHNlbGYuY3R4LnJlc3VtZSgpLnRoZW4oZnVuY3Rpb24oKSB7XG4gICAgICAgICAgc2VsZi5zdGF0ZSA9ICdydW5uaW5nJztcblxuICAgICAgICAgIC8vIEVtaXQgdG8gYWxsIEhvd2xzIHRoYXQgdGhlIGF1ZGlvIGhhcyByZXN1bWVkLlxuICAgICAgICAgIGZvciAodmFyIGk9MDsgaTxzZWxmLl9ob3dscy5sZW5ndGg7IGkrKykge1xuICAgICAgICAgICAgc2VsZi5faG93bHNbaV0uX2VtaXQoJ3Jlc3VtZScpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSk7XG5cbiAgICAgICAgaWYgKHNlbGYuX3N1c3BlbmRUaW1lcikge1xuICAgICAgICAgIGNsZWFyVGltZW91dChzZWxmLl9zdXNwZW5kVGltZXIpO1xuICAgICAgICAgIHNlbGYuX3N1c3BlbmRUaW1lciA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSBpZiAoc2VsZi5zdGF0ZSA9PT0gJ3N1c3BlbmRpbmcnKSB7XG4gICAgICAgIHNlbGYuX3Jlc3VtZUFmdGVyU3VzcGVuZCA9IHRydWU7XG4gICAgICB9XG5cbiAgICAgIHJldHVybiBzZWxmO1xuICAgIH1cbiAgfTtcblxuICAvLyBTZXR1cCB0aGUgZ2xvYmFsIGF1ZGlvIGNvbnRyb2xsZXIuXG4gIHZhciBIb3dsZXIgPSBuZXcgSG93bGVyR2xvYmFsKCk7XG5cbiAgLyoqIEdyb3VwIE1ldGhvZHMgKiovXG4gIC8qKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKiovXG5cbiAgLyoqXG4gICAqIENyZWF0ZSBhbiBhdWRpbyBncm91cCBjb250cm9sbGVyLlxuICAgKiBAcGFyYW0ge09iamVjdH0gbyBQYXNzZWQgaW4gcHJvcGVydGllcyBmb3IgdGhpcyBncm91cC5cbiAgICovXG4gIHZhciBIb3dsID0gZnVuY3Rpb24obykge1xuICAgIHZhciBzZWxmID0gdGhpcztcblxuICAgIC8vIFRocm93IGFuIGVycm9yIGlmIG5vIHNvdXJjZSBpcyBwcm92aWRlZC5cbiAgICBpZiAoIW8uc3JjIHx8IG8uc3JjLmxlbmd0aCA9PT0gMCkge1xuICAgICAgY29uc29sZS5lcnJvcignQW4gYXJyYXkgb2Ygc291cmNlIGZpbGVzIG11c3QgYmUgcGFzc2VkIHdpdGggYW55IG5ldyBIb3dsLicpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIHNlbGYuaW5pdChvKTtcbiAgfTtcbiAgSG93bC5wcm90b3R5cGUgPSB7XG4gICAgLyoqXG4gICAgICogSW5pdGlhbGl6ZSBhIG5ldyBIb3dsIGdyb3VwIG9iamVjdC5cbiAgICAgKiBAcGFyYW0gIHtPYmplY3R9IG8gUGFzc2VkIGluIHByb3BlcnRpZXMgZm9yIHRoaXMgZ3JvdXAuXG4gICAgICogQHJldHVybiB7SG93bH1cbiAgICAgKi9cbiAgICBpbml0OiBmdW5jdGlvbihvKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG5cbiAgICAgIC8vIElmIHdlIGRvbid0IGhhdmUgYW4gQXVkaW9Db250ZXh0IGNyZWF0ZWQgeWV0LCBydW4gdGhlIHNldHVwLlxuICAgICAgaWYgKCFIb3dsZXIuY3R4KSB7XG4gICAgICAgIHNldHVwQXVkaW9Db250ZXh0KCk7XG4gICAgICB9XG5cbiAgICAgIC8vIFNldHVwIHVzZXItZGVmaW5lZCBkZWZhdWx0IHByb3BlcnRpZXMuXG4gICAgICBzZWxmLl9hdXRvcGxheSA9IG8uYXV0b3BsYXkgfHwgZmFsc2U7XG4gICAgICBzZWxmLl9mb3JtYXQgPSAodHlwZW9mIG8uZm9ybWF0ICE9PSAnc3RyaW5nJykgPyBvLmZvcm1hdCA6IFtvLmZvcm1hdF07XG4gICAgICBzZWxmLl9odG1sNSA9IG8uaHRtbDUgfHwgZmFsc2U7XG4gICAgICBzZWxmLl9tdXRlZCA9IG8ubXV0ZSB8fCBmYWxzZTtcbiAgICAgIHNlbGYuX2xvb3AgPSBvLmxvb3AgfHwgZmFsc2U7XG4gICAgICBzZWxmLl9wb29sID0gby5wb29sIHx8IDU7XG4gICAgICBzZWxmLl9wcmVsb2FkID0gKHR5cGVvZiBvLnByZWxvYWQgPT09ICdib29sZWFuJyB8fCBvLnByZWxvYWQgPT09ICdtZXRhZGF0YScpID8gby5wcmVsb2FkIDogdHJ1ZTtcbiAgICAgIHNlbGYuX3JhdGUgPSBvLnJhdGUgfHwgMTtcbiAgICAgIHNlbGYuX3Nwcml0ZSA9IG8uc3ByaXRlIHx8IHt9O1xuICAgICAgc2VsZi5fc3JjID0gKHR5cGVvZiBvLnNyYyAhPT0gJ3N0cmluZycpID8gby5zcmMgOiBbby5zcmNdO1xuICAgICAgc2VsZi5fdm9sdW1lID0gby52b2x1bWUgIT09IHVuZGVmaW5lZCA/IG8udm9sdW1lIDogMTtcbiAgICAgIHNlbGYuX3hociA9IHtcbiAgICAgICAgbWV0aG9kOiBvLnhociAmJiBvLnhoci5tZXRob2QgPyBvLnhoci5tZXRob2QgOiAnR0VUJyxcbiAgICAgICAgaGVhZGVyczogby54aHIgJiYgby54aHIuaGVhZGVycyA/IG8ueGhyLmhlYWRlcnMgOiBudWxsLFxuICAgICAgICB3aXRoQ3JlZGVudGlhbHM6IG8ueGhyICYmIG8ueGhyLndpdGhDcmVkZW50aWFscyA/IG8ueGhyLndpdGhDcmVkZW50aWFscyA6IGZhbHNlLFxuICAgICAgfTtcblxuICAgICAgLy8gU2V0dXAgYWxsIG90aGVyIGRlZmF1bHQgcHJvcGVydGllcy5cbiAgICAgIHNlbGYuX2R1cmF0aW9uID0gMDtcbiAgICAgIHNlbGYuX3N0YXRlID0gJ3VubG9hZGVkJztcbiAgICAgIHNlbGYuX3NvdW5kcyA9IFtdO1xuICAgICAgc2VsZi5fZW5kVGltZXJzID0ge307XG4gICAgICBzZWxmLl9xdWV1ZSA9IFtdO1xuICAgICAgc2VsZi5fcGxheUxvY2sgPSBmYWxzZTtcblxuICAgICAgLy8gU2V0dXAgZXZlbnQgbGlzdGVuZXJzLlxuICAgICAgc2VsZi5fb25lbmQgPSBvLm9uZW5kID8gW3tmbjogby5vbmVuZH1dIDogW107XG4gICAgICBzZWxmLl9vbmZhZGUgPSBvLm9uZmFkZSA/IFt7Zm46IG8ub25mYWRlfV0gOiBbXTtcbiAgICAgIHNlbGYuX29ubG9hZCA9IG8ub25sb2FkID8gW3tmbjogby5vbmxvYWR9XSA6IFtdO1xuICAgICAgc2VsZi5fb25sb2FkZXJyb3IgPSBvLm9ubG9hZGVycm9yID8gW3tmbjogby5vbmxvYWRlcnJvcn1dIDogW107XG4gICAgICBzZWxmLl9vbnBsYXllcnJvciA9IG8ub25wbGF5ZXJyb3IgPyBbe2ZuOiBvLm9ucGxheWVycm9yfV0gOiBbXTtcbiAgICAgIHNlbGYuX29ucGF1c2UgPSBvLm9ucGF1c2UgPyBbe2ZuOiBvLm9ucGF1c2V9XSA6IFtdO1xuICAgICAgc2VsZi5fb25wbGF5ID0gby5vbnBsYXkgPyBbe2ZuOiBvLm9ucGxheX1dIDogW107XG4gICAgICBzZWxmLl9vbnN0b3AgPSBvLm9uc3RvcCA/IFt7Zm46IG8ub25zdG9wfV0gOiBbXTtcbiAgICAgIHNlbGYuX29ubXV0ZSA9IG8ub25tdXRlID8gW3tmbjogby5vbm11dGV9XSA6IFtdO1xuICAgICAgc2VsZi5fb252b2x1bWUgPSBvLm9udm9sdW1lID8gW3tmbjogby5vbnZvbHVtZX1dIDogW107XG4gICAgICBzZWxmLl9vbnJhdGUgPSBvLm9ucmF0ZSA/IFt7Zm46IG8ub25yYXRlfV0gOiBbXTtcbiAgICAgIHNlbGYuX29uc2VlayA9IG8ub25zZWVrID8gW3tmbjogby5vbnNlZWt9XSA6IFtdO1xuICAgICAgc2VsZi5fb251bmxvY2sgPSBvLm9udW5sb2NrID8gW3tmbjogby5vbnVubG9ja31dIDogW107XG4gICAgICBzZWxmLl9vbnJlc3VtZSA9IFtdO1xuXG4gICAgICAvLyBXZWIgQXVkaW8gb3IgSFRNTDUgQXVkaW8/XG4gICAgICBzZWxmLl93ZWJBdWRpbyA9IEhvd2xlci51c2luZ1dlYkF1ZGlvICYmICFzZWxmLl9odG1sNTtcblxuICAgICAgLy8gQXV0b21hdGljYWxseSB0cnkgdG8gZW5hYmxlIGF1ZGlvLlxuICAgICAgaWYgKHR5cGVvZiBIb3dsZXIuY3R4ICE9PSAndW5kZWZpbmVkJyAmJiBIb3dsZXIuY3R4ICYmIEhvd2xlci5hdXRvVW5sb2NrKSB7XG4gICAgICAgIEhvd2xlci5fdW5sb2NrQXVkaW8oKTtcbiAgICAgIH1cblxuICAgICAgLy8gS2VlcCB0cmFjayBvZiB0aGlzIEhvd2wgZ3JvdXAgaW4gdGhlIGdsb2JhbCBjb250cm9sbGVyLlxuICAgICAgSG93bGVyLl9ob3dscy5wdXNoKHNlbGYpO1xuXG4gICAgICAvLyBJZiB0aGV5IHNlbGVjdGVkIGF1dG9wbGF5LCBhZGQgYSBwbGF5IGV2ZW50IHRvIHRoZSBsb2FkIHF1ZXVlLlxuICAgICAgaWYgKHNlbGYuX2F1dG9wbGF5KSB7XG4gICAgICAgIHNlbGYuX3F1ZXVlLnB1c2goe1xuICAgICAgICAgIGV2ZW50OiAncGxheScsXG4gICAgICAgICAgYWN0aW9uOiBmdW5jdGlvbigpIHtcbiAgICAgICAgICAgIHNlbGYucGxheSgpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSk7XG4gICAgICB9XG5cbiAgICAgIC8vIExvYWQgdGhlIHNvdXJjZSBmaWxlIHVubGVzcyBvdGhlcndpc2Ugc3BlY2lmaWVkLlxuICAgICAgaWYgKHNlbGYuX3ByZWxvYWQgJiYgc2VsZi5fcHJlbG9hZCAhPT0gJ25vbmUnKSB7XG4gICAgICAgIHNlbGYubG9hZCgpO1xuICAgICAgfVxuXG4gICAgICByZXR1cm4gc2VsZjtcbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogTG9hZCB0aGUgYXVkaW8gZmlsZS5cbiAgICAgKiBAcmV0dXJuIHtIb3dsZXJ9XG4gICAgICovXG4gICAgbG9hZDogZnVuY3Rpb24oKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG4gICAgICB2YXIgdXJsID0gbnVsbDtcblxuICAgICAgLy8gSWYgbm8gYXVkaW8gaXMgYXZhaWxhYmxlLCBxdWl0IGltbWVkaWF0ZWx5LlxuICAgICAgaWYgKEhvd2xlci5ub0F1ZGlvKSB7XG4gICAgICAgIHNlbGYuX2VtaXQoJ2xvYWRlcnJvcicsIG51bGwsICdObyBhdWRpbyBzdXBwb3J0LicpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG5cbiAgICAgIC8vIE1ha2Ugc3VyZSBvdXIgc291cmNlIGlzIGluIGFuIGFycmF5LlxuICAgICAgaWYgKHR5cGVvZiBzZWxmLl9zcmMgPT09ICdzdHJpbmcnKSB7XG4gICAgICAgIHNlbGYuX3NyYyA9IFtzZWxmLl9zcmNdO1xuICAgICAgfVxuXG4gICAgICAvLyBMb29wIHRocm91Z2ggdGhlIHNvdXJjZXMgYW5kIHBpY2sgdGhlIGZpcnN0IG9uZSB0aGF0IGlzIGNvbXBhdGlibGUuXG4gICAgICBmb3IgKHZhciBpPTA7IGk8c2VsZi5fc3JjLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgIHZhciBleHQsIHN0cjtcblxuICAgICAgICBpZiAoc2VsZi5fZm9ybWF0ICYmIHNlbGYuX2Zvcm1hdFtpXSkge1xuICAgICAgICAgIC8vIElmIGFuIGV4dGVuc2lvbiB3YXMgc3BlY2lmaWVkLCB1c2UgdGhhdCBpbnN0ZWFkLlxuICAgICAgICAgIGV4dCA9IHNlbGYuX2Zvcm1hdFtpXTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAvLyBNYWtlIHN1cmUgdGhlIHNvdXJjZSBpcyBhIHN0cmluZy5cbiAgICAgICAgICBzdHIgPSBzZWxmLl9zcmNbaV07XG4gICAgICAgICAgaWYgKHR5cGVvZiBzdHIgIT09ICdzdHJpbmcnKSB7XG4gICAgICAgICAgICBzZWxmLl9lbWl0KCdsb2FkZXJyb3InLCBudWxsLCAnTm9uLXN0cmluZyBmb3VuZCBpbiBzZWxlY3RlZCBhdWRpbyBzb3VyY2VzIC0gaWdub3JpbmcuJyk7XG4gICAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICAvLyBFeHRyYWN0IHRoZSBmaWxlIGV4dGVuc2lvbiBmcm9tIHRoZSBVUkwgb3IgYmFzZTY0IGRhdGEgVVJJLlxuICAgICAgICAgIGV4dCA9IC9eZGF0YTphdWRpb1xcLyhbXjssXSspOy9pLmV4ZWMoc3RyKTtcbiAgICAgICAgICBpZiAoIWV4dCkge1xuICAgICAgICAgICAgZXh0ID0gL1xcLihbXi5dKykkLy5leGVjKHN0ci5zcGxpdCgnPycsIDEpWzBdKTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBpZiAoZXh0KSB7XG4gICAgICAgICAgICBleHQgPSBleHRbMV0udG9Mb3dlckNhc2UoKTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICAvLyBMb2cgYSB3YXJuaW5nIGlmIG5vIGV4dGVuc2lvbiB3YXMgZm91bmQuXG4gICAgICAgIGlmICghZXh0KSB7XG4gICAgICAgICAgY29uc29sZS53YXJuKCdObyBmaWxlIGV4dGVuc2lvbiB3YXMgZm91bmQuIENvbnNpZGVyIHVzaW5nIHRoZSBcImZvcm1hdFwiIHByb3BlcnR5IG9yIHNwZWNpZnkgYW4gZXh0ZW5zaW9uLicpO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gQ2hlY2sgaWYgdGhpcyBleHRlbnNpb24gaXMgYXZhaWxhYmxlLlxuICAgICAgICBpZiAoZXh0ICYmIEhvd2xlci5jb2RlY3MoZXh0KSkge1xuICAgICAgICAgIHVybCA9IHNlbGYuX3NyY1tpXTtcbiAgICAgICAgICBicmVhaztcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICBpZiAoIXVybCkge1xuICAgICAgICBzZWxmLl9lbWl0KCdsb2FkZXJyb3InLCBudWxsLCAnTm8gY29kZWMgc3VwcG9ydCBmb3Igc2VsZWN0ZWQgYXVkaW8gc291cmNlcy4nKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuXG4gICAgICBzZWxmLl9zcmMgPSB1cmw7XG4gICAgICBzZWxmLl9zdGF0ZSA9ICdsb2FkaW5nJztcblxuICAgICAgLy8gSWYgdGhlIGhvc3RpbmcgcGFnZSBpcyBIVFRQUyBhbmQgdGhlIHNvdXJjZSBpc24ndCxcbiAgICAgIC8vIGRyb3AgZG93biB0byBIVE1MNSBBdWRpbyB0byBhdm9pZCBNaXhlZCBDb250ZW50IGVycm9ycy5cbiAgICAgIGlmICh3aW5kb3cubG9jYXRpb24ucHJvdG9jb2wgPT09ICdodHRwczonICYmIHVybC5zbGljZSgwLCA1KSA9PT0gJ2h0dHA6Jykge1xuICAgICAgICBzZWxmLl9odG1sNSA9IHRydWU7XG4gICAgICAgIHNlbGYuX3dlYkF1ZGlvID0gZmFsc2U7XG4gICAgICB9XG5cbiAgICAgIC8vIENyZWF0ZSBhIG5ldyBzb3VuZCBvYmplY3QgYW5kIGFkZCBpdCB0byB0aGUgcG9vbC5cbiAgICAgIG5ldyBTb3VuZChzZWxmKTtcblxuICAgICAgLy8gTG9hZCBhbmQgZGVjb2RlIHRoZSBhdWRpbyBkYXRhIGZvciBwbGF5YmFjay5cbiAgICAgIGlmIChzZWxmLl93ZWJBdWRpbykge1xuICAgICAgICBsb2FkQnVmZmVyKHNlbGYpO1xuICAgICAgfVxuXG4gICAgICByZXR1cm4gc2VsZjtcbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogUGxheSBhIHNvdW5kIG9yIHJlc3VtZSBwcmV2aW91cyBwbGF5YmFjay5cbiAgICAgKiBAcGFyYW0gIHtTdHJpbmcvTnVtYmVyfSBzcHJpdGUgICBTcHJpdGUgbmFtZSBmb3Igc3ByaXRlIHBsYXliYWNrIG9yIHNvdW5kIGlkIHRvIGNvbnRpbnVlIHByZXZpb3VzLlxuICAgICAqIEBwYXJhbSAge0Jvb2xlYW59IGludGVybmFsIEludGVybmFsIFVzZTogdHJ1ZSBwcmV2ZW50cyBldmVudCBmaXJpbmcuXG4gICAgICogQHJldHVybiB7TnVtYmVyfSAgICAgICAgICBTb3VuZCBJRC5cbiAgICAgKi9cbiAgICBwbGF5OiBmdW5jdGlvbihzcHJpdGUsIGludGVybmFsKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG4gICAgICB2YXIgaWQgPSBudWxsO1xuXG4gICAgICAvLyBEZXRlcm1pbmUgaWYgYSBzcHJpdGUsIHNvdW5kIGlkIG9yIG5vdGhpbmcgd2FzIHBhc3NlZFxuICAgICAgaWYgKHR5cGVvZiBzcHJpdGUgPT09ICdudW1iZXInKSB7XG4gICAgICAgIGlkID0gc3ByaXRlO1xuICAgICAgICBzcHJpdGUgPSBudWxsO1xuICAgICAgfSBlbHNlIGlmICh0eXBlb2Ygc3ByaXRlID09PSAnc3RyaW5nJyAmJiBzZWxmLl9zdGF0ZSA9PT0gJ2xvYWRlZCcgJiYgIXNlbGYuX3Nwcml0ZVtzcHJpdGVdKSB7XG4gICAgICAgIC8vIElmIHRoZSBwYXNzZWQgc3ByaXRlIGRvZXNuJ3QgZXhpc3QsIGRvIG5vdGhpbmcuXG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfSBlbHNlIGlmICh0eXBlb2Ygc3ByaXRlID09PSAndW5kZWZpbmVkJykge1xuICAgICAgICAvLyBVc2UgdGhlIGRlZmF1bHQgc291bmQgc3ByaXRlIChwbGF5cyB0aGUgZnVsbCBhdWRpbyBsZW5ndGgpLlxuICAgICAgICBzcHJpdGUgPSAnX19kZWZhdWx0JztcblxuICAgICAgICAvLyBDaGVjayBpZiB0aGVyZSBpcyBhIHNpbmdsZSBwYXVzZWQgc291bmQgdGhhdCBpc24ndCBlbmRlZC5cbiAgICAgICAgLy8gSWYgdGhlcmUgaXMsIHBsYXkgdGhhdCBzb3VuZC4gSWYgbm90LCBjb250aW51ZSBhcyB1c3VhbC5cbiAgICAgICAgaWYgKCFzZWxmLl9wbGF5TG9jaykge1xuICAgICAgICAgIHZhciBudW0gPSAwO1xuICAgICAgICAgIGZvciAodmFyIGk9MDsgaTxzZWxmLl9zb3VuZHMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgICAgIGlmIChzZWxmLl9zb3VuZHNbaV0uX3BhdXNlZCAmJiAhc2VsZi5fc291bmRzW2ldLl9lbmRlZCkge1xuICAgICAgICAgICAgICBudW0rKztcbiAgICAgICAgICAgICAgaWQgPSBzZWxmLl9zb3VuZHNbaV0uX2lkO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cblxuICAgICAgICAgIGlmIChudW0gPT09IDEpIHtcbiAgICAgICAgICAgIHNwcml0ZSA9IG51bGw7XG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIGlkID0gbnVsbDtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgLy8gR2V0IHRoZSBzZWxlY3RlZCBub2RlLCBvciBnZXQgb25lIGZyb20gdGhlIHBvb2wuXG4gICAgICB2YXIgc291bmQgPSBpZCA/IHNlbGYuX3NvdW5kQnlJZChpZCkgOiBzZWxmLl9pbmFjdGl2ZVNvdW5kKCk7XG5cbiAgICAgIC8vIElmIHRoZSBzb3VuZCBkb2Vzbid0IGV4aXN0LCBkbyBub3RoaW5nLlxuICAgICAgaWYgKCFzb3VuZCkge1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgIH1cblxuICAgICAgLy8gU2VsZWN0IHRoZSBzcHJpdGUgZGVmaW5pdGlvbi5cbiAgICAgIGlmIChpZCAmJiAhc3ByaXRlKSB7XG4gICAgICAgIHNwcml0ZSA9IHNvdW5kLl9zcHJpdGUgfHwgJ19fZGVmYXVsdCc7XG4gICAgICB9XG5cbiAgICAgIC8vIElmIHRoZSBzb3VuZCBoYXNuJ3QgbG9hZGVkLCB3ZSBtdXN0IHdhaXQgdG8gZ2V0IHRoZSBhdWRpbydzIGR1cmF0aW9uLlxuICAgICAgLy8gV2UgYWxzbyBuZWVkIHRvIHdhaXQgdG8gbWFrZSBzdXJlIHdlIGRvbid0IHJ1biBpbnRvIHJhY2UgY29uZGl0aW9ucyB3aXRoXG4gICAgICAvLyB0aGUgb3JkZXIgb2YgZnVuY3Rpb24gY2FsbHMuXG4gICAgICBpZiAoc2VsZi5fc3RhdGUgIT09ICdsb2FkZWQnKSB7XG4gICAgICAgIC8vIFNldCB0aGUgc3ByaXRlIHZhbHVlIG9uIHRoaXMgc291bmQuXG4gICAgICAgIHNvdW5kLl9zcHJpdGUgPSBzcHJpdGU7XG5cbiAgICAgICAgLy8gTWFyayB0aGlzIHNvdW5kIGFzIG5vdCBlbmRlZCBpbiBjYXNlIGFub3RoZXIgc291bmQgaXMgcGxheWVkIGJlZm9yZSB0aGlzIG9uZSBsb2Fkcy5cbiAgICAgICAgc291bmQuX2VuZGVkID0gZmFsc2U7XG5cbiAgICAgICAgLy8gQWRkIHRoZSBzb3VuZCB0byB0aGUgcXVldWUgdG8gYmUgcGxheWVkIG9uIGxvYWQuXG4gICAgICAgIHZhciBzb3VuZElkID0gc291bmQuX2lkO1xuICAgICAgICBzZWxmLl9xdWV1ZS5wdXNoKHtcbiAgICAgICAgICBldmVudDogJ3BsYXknLFxuICAgICAgICAgIGFjdGlvbjogZnVuY3Rpb24oKSB7XG4gICAgICAgICAgICBzZWxmLnBsYXkoc291bmRJZCk7XG4gICAgICAgICAgfVxuICAgICAgICB9KTtcblxuICAgICAgICByZXR1cm4gc291bmRJZDtcbiAgICAgIH1cblxuICAgICAgLy8gRG9uJ3QgcGxheSB0aGUgc291bmQgaWYgYW4gaWQgd2FzIHBhc3NlZCBhbmQgaXQgaXMgYWxyZWFkeSBwbGF5aW5nLlxuICAgICAgaWYgKGlkICYmICFzb3VuZC5fcGF1c2VkKSB7XG4gICAgICAgIC8vIFRyaWdnZXIgdGhlIHBsYXkgZXZlbnQsIGluIG9yZGVyIHRvIGtlZXAgaXRlcmF0aW5nIHRocm91Z2ggcXVldWUuXG4gICAgICAgIGlmICghaW50ZXJuYWwpIHtcbiAgICAgICAgICBzZWxmLl9sb2FkUXVldWUoJ3BsYXknKTtcbiAgICAgICAgfVxuXG4gICAgICAgIHJldHVybiBzb3VuZC5faWQ7XG4gICAgICB9XG5cbiAgICAgIC8vIE1ha2Ugc3VyZSB0aGUgQXVkaW9Db250ZXh0IGlzbid0IHN1c3BlbmRlZCwgYW5kIHJlc3VtZSBpdCBpZiBpdCBpcy5cbiAgICAgIGlmIChzZWxmLl93ZWJBdWRpbykge1xuICAgICAgICBIb3dsZXIuX2F1dG9SZXN1bWUoKTtcbiAgICAgIH1cblxuICAgICAgLy8gRGV0ZXJtaW5lIGhvdyBsb25nIHRvIHBsYXkgZm9yIGFuZCB3aGVyZSB0byBzdGFydCBwbGF5aW5nLlxuICAgICAgdmFyIHNlZWsgPSBNYXRoLm1heCgwLCBzb3VuZC5fc2VlayA+IDAgPyBzb3VuZC5fc2VlayA6IHNlbGYuX3Nwcml0ZVtzcHJpdGVdWzBdIC8gMTAwMCk7XG4gICAgICB2YXIgZHVyYXRpb24gPSBNYXRoLm1heCgwLCAoKHNlbGYuX3Nwcml0ZVtzcHJpdGVdWzBdICsgc2VsZi5fc3ByaXRlW3Nwcml0ZV1bMV0pIC8gMTAwMCkgLSBzZWVrKTtcbiAgICAgIHZhciB0aW1lb3V0ID0gKGR1cmF0aW9uICogMTAwMCkgLyBNYXRoLmFicyhzb3VuZC5fcmF0ZSk7XG4gICAgICB2YXIgc3RhcnQgPSBzZWxmLl9zcHJpdGVbc3ByaXRlXVswXSAvIDEwMDA7XG4gICAgICB2YXIgc3RvcCA9IChzZWxmLl9zcHJpdGVbc3ByaXRlXVswXSArIHNlbGYuX3Nwcml0ZVtzcHJpdGVdWzFdKSAvIDEwMDA7XG4gICAgICBzb3VuZC5fc3ByaXRlID0gc3ByaXRlO1xuXG4gICAgICAvLyBNYXJrIHRoZSBzb3VuZCBhcyBlbmRlZCBpbnN0YW50bHkgc28gdGhhdCB0aGlzIGFzeW5jIHBsYXliYWNrXG4gICAgICAvLyBkb2Vzbid0IGdldCBncmFiYmVkIGJ5IGFub3RoZXIgY2FsbCB0byBwbGF5IHdoaWxlIHRoaXMgb25lIHdhaXRzIHRvIHN0YXJ0LlxuICAgICAgc291bmQuX2VuZGVkID0gZmFsc2U7XG5cbiAgICAgIC8vIFVwZGF0ZSB0aGUgcGFyYW1ldGVycyBvZiB0aGUgc291bmQuXG4gICAgICB2YXIgc2V0UGFyYW1zID0gZnVuY3Rpb24oKSB7XG4gICAgICAgIHNvdW5kLl9wYXVzZWQgPSBmYWxzZTtcbiAgICAgICAgc291bmQuX3NlZWsgPSBzZWVrO1xuICAgICAgICBzb3VuZC5fc3RhcnQgPSBzdGFydDtcbiAgICAgICAgc291bmQuX3N0b3AgPSBzdG9wO1xuICAgICAgICBzb3VuZC5fbG9vcCA9ICEhKHNvdW5kLl9sb29wIHx8IHNlbGYuX3Nwcml0ZVtzcHJpdGVdWzJdKTtcbiAgICAgIH07XG5cbiAgICAgIC8vIEVuZCB0aGUgc291bmQgaW5zdGFudGx5IGlmIHNlZWsgaXMgYXQgdGhlIGVuZC5cbiAgICAgIGlmIChzZWVrID49IHN0b3ApIHtcbiAgICAgICAgc2VsZi5fZW5kZWQoc291bmQpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG5cbiAgICAgIC8vIEJlZ2luIHRoZSBhY3R1YWwgcGxheWJhY2suXG4gICAgICB2YXIgbm9kZSA9IHNvdW5kLl9ub2RlO1xuICAgICAgaWYgKHNlbGYuX3dlYkF1ZGlvKSB7XG4gICAgICAgIC8vIEZpcmUgdGhpcyB3aGVuIHRoZSBzb3VuZCBpcyByZWFkeSB0byBwbGF5IHRvIGJlZ2luIFdlYiBBdWRpbyBwbGF5YmFjay5cbiAgICAgICAgdmFyIHBsYXlXZWJBdWRpbyA9IGZ1bmN0aW9uKCkge1xuICAgICAgICAgIHNlbGYuX3BsYXlMb2NrID0gZmFsc2U7XG4gICAgICAgICAgc2V0UGFyYW1zKCk7XG4gICAgICAgICAgc2VsZi5fcmVmcmVzaEJ1ZmZlcihzb3VuZCk7XG5cbiAgICAgICAgICAvLyBTZXR1cCB0aGUgcGxheWJhY2sgcGFyYW1zLlxuICAgICAgICAgIHZhciB2b2wgPSAoc291bmQuX211dGVkIHx8IHNlbGYuX211dGVkKSA/IDAgOiBzb3VuZC5fdm9sdW1lO1xuICAgICAgICAgIG5vZGUuZ2Fpbi5zZXRWYWx1ZUF0VGltZSh2b2wsIEhvd2xlci5jdHguY3VycmVudFRpbWUpO1xuICAgICAgICAgIHNvdW5kLl9wbGF5U3RhcnQgPSBIb3dsZXIuY3R4LmN1cnJlbnRUaW1lO1xuXG4gICAgICAgICAgLy8gUGxheSB0aGUgc291bmQgdXNpbmcgdGhlIHN1cHBvcnRlZCBtZXRob2QuXG4gICAgICAgICAgaWYgKHR5cGVvZiBub2RlLmJ1ZmZlclNvdXJjZS5zdGFydCA9PT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgICAgICAgIHNvdW5kLl9sb29wID8gbm9kZS5idWZmZXJTb3VyY2Uubm90ZUdyYWluT24oMCwgc2VlaywgODY0MDApIDogbm9kZS5idWZmZXJTb3VyY2Uubm90ZUdyYWluT24oMCwgc2VlaywgZHVyYXRpb24pO1xuICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBzb3VuZC5fbG9vcCA/IG5vZGUuYnVmZmVyU291cmNlLnN0YXJ0KDAsIHNlZWssIDg2NDAwKSA6IG5vZGUuYnVmZmVyU291cmNlLnN0YXJ0KDAsIHNlZWssIGR1cmF0aW9uKTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICAvLyBTdGFydCBhIG5ldyB0aW1lciBpZiBub25lIGlzIHByZXNlbnQuXG4gICAgICAgICAgaWYgKHRpbWVvdXQgIT09IEluZmluaXR5KSB7XG4gICAgICAgICAgICBzZWxmLl9lbmRUaW1lcnNbc291bmQuX2lkXSA9IHNldFRpbWVvdXQoc2VsZi5fZW5kZWQuYmluZChzZWxmLCBzb3VuZCksIHRpbWVvdXQpO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIGlmICghaW50ZXJuYWwpIHtcbiAgICAgICAgICAgIHNldFRpbWVvdXQoZnVuY3Rpb24oKSB7XG4gICAgICAgICAgICAgIHNlbGYuX2VtaXQoJ3BsYXknLCBzb3VuZC5faWQpO1xuICAgICAgICAgICAgICBzZWxmLl9sb2FkUXVldWUoKTtcbiAgICAgICAgICAgIH0sIDApO1xuICAgICAgICAgIH1cbiAgICAgICAgfTtcblxuICAgICAgICBpZiAoSG93bGVyLnN0YXRlID09PSAncnVubmluZycgJiYgSG93bGVyLmN0eC5zdGF0ZSAhPT0gJ2ludGVycnVwdGVkJykge1xuICAgICAgICAgIHBsYXlXZWJBdWRpbygpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHNlbGYuX3BsYXlMb2NrID0gdHJ1ZTtcblxuICAgICAgICAgIC8vIFdhaXQgZm9yIHRoZSBhdWRpbyBjb250ZXh0IHRvIHJlc3VtZSBiZWZvcmUgcGxheWluZy5cbiAgICAgICAgICBzZWxmLm9uY2UoJ3Jlc3VtZScsIHBsYXlXZWJBdWRpbyk7XG5cbiAgICAgICAgICAvLyBDYW5jZWwgdGhlIGVuZCB0aW1lci5cbiAgICAgICAgICBzZWxmLl9jbGVhclRpbWVyKHNvdW5kLl9pZCk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIC8vIEZpcmUgdGhpcyB3aGVuIHRoZSBzb3VuZCBpcyByZWFkeSB0byBwbGF5IHRvIGJlZ2luIEhUTUw1IEF1ZGlvIHBsYXliYWNrLlxuICAgICAgICB2YXIgcGxheUh0bWw1ID0gZnVuY3Rpb24oKSB7XG4gICAgICAgICAgbm9kZS5jdXJyZW50VGltZSA9IHNlZWs7XG4gICAgICAgICAgbm9kZS5tdXRlZCA9IHNvdW5kLl9tdXRlZCB8fCBzZWxmLl9tdXRlZCB8fCBIb3dsZXIuX211dGVkIHx8IG5vZGUubXV0ZWQ7XG4gICAgICAgICAgbm9kZS52b2x1bWUgPSBzb3VuZC5fdm9sdW1lICogSG93bGVyLnZvbHVtZSgpO1xuICAgICAgICAgIG5vZGUucGxheWJhY2tSYXRlID0gc291bmQuX3JhdGU7XG5cbiAgICAgICAgICAvLyBTb21lIGJyb3dzZXJzIHdpbGwgdGhyb3cgYW4gZXJyb3IgaWYgdGhpcyBpcyBjYWxsZWQgd2l0aG91dCB1c2VyIGludGVyYWN0aW9uLlxuICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICB2YXIgcGxheSA9IG5vZGUucGxheSgpO1xuXG4gICAgICAgICAgICAvLyBTdXBwb3J0IG9sZGVyIGJyb3dzZXJzIHRoYXQgZG9uJ3Qgc3VwcG9ydCBwcm9taXNlcywgYW5kIHRodXMgZG9uJ3QgaGF2ZSB0aGlzIGlzc3VlLlxuICAgICAgICAgICAgaWYgKHBsYXkgJiYgdHlwZW9mIFByb21pc2UgIT09ICd1bmRlZmluZWQnICYmIChwbGF5IGluc3RhbmNlb2YgUHJvbWlzZSB8fCB0eXBlb2YgcGxheS50aGVuID09PSAnZnVuY3Rpb24nKSkge1xuICAgICAgICAgICAgICAvLyBJbXBsZW1lbnRzIGEgbG9jayB0byBwcmV2ZW50IERPTUV4Y2VwdGlvbjogVGhlIHBsYXkoKSByZXF1ZXN0IHdhcyBpbnRlcnJ1cHRlZCBieSBhIGNhbGwgdG8gcGF1c2UoKS5cbiAgICAgICAgICAgICAgc2VsZi5fcGxheUxvY2sgPSB0cnVlO1xuXG4gICAgICAgICAgICAgIC8vIFNldCBwYXJhbSB2YWx1ZXMgaW1tZWRpYXRlbHkuXG4gICAgICAgICAgICAgIHNldFBhcmFtcygpO1xuXG4gICAgICAgICAgICAgIC8vIFJlbGVhc2VzIHRoZSBsb2NrIGFuZCBleGVjdXRlcyBxdWV1ZWQgYWN0aW9ucy5cbiAgICAgICAgICAgICAgcGxheVxuICAgICAgICAgICAgICAgIC50aGVuKGZ1bmN0aW9uKCkge1xuICAgICAgICAgICAgICAgICAgc2VsZi5fcGxheUxvY2sgPSBmYWxzZTtcbiAgICAgICAgICAgICAgICAgIG5vZGUuX3VubG9ja2VkID0gdHJ1ZTtcbiAgICAgICAgICAgICAgICAgIGlmICghaW50ZXJuYWwpIHtcbiAgICAgICAgICAgICAgICAgICAgc2VsZi5fZW1pdCgncGxheScsIHNvdW5kLl9pZCk7XG4gICAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICBzZWxmLl9sb2FkUXVldWUoKTtcbiAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9KVxuICAgICAgICAgICAgICAgIC5jYXRjaChmdW5jdGlvbigpIHtcbiAgICAgICAgICAgICAgICAgIHNlbGYuX3BsYXlMb2NrID0gZmFsc2U7XG4gICAgICAgICAgICAgICAgICBzZWxmLl9lbWl0KCdwbGF5ZXJyb3InLCBzb3VuZC5faWQsICdQbGF5YmFjayB3YXMgdW5hYmxlIHRvIHN0YXJ0LiBUaGlzIGlzIG1vc3QgY29tbW9ubHkgYW4gaXNzdWUgJyArXG4gICAgICAgICAgICAgICAgICAgICdvbiBtb2JpbGUgZGV2aWNlcyBhbmQgQ2hyb21lIHdoZXJlIHBsYXliYWNrIHdhcyBub3Qgd2l0aGluIGEgdXNlciBpbnRlcmFjdGlvbi4nKTtcblxuICAgICAgICAgICAgICAgICAgLy8gUmVzZXQgdGhlIGVuZGVkIGFuZCBwYXVzZWQgdmFsdWVzLlxuICAgICAgICAgICAgICAgICAgc291bmQuX2VuZGVkID0gdHJ1ZTtcbiAgICAgICAgICAgICAgICAgIHNvdW5kLl9wYXVzZWQgPSB0cnVlO1xuICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgfSBlbHNlIGlmICghaW50ZXJuYWwpIHtcbiAgICAgICAgICAgICAgc2VsZi5fcGxheUxvY2sgPSBmYWxzZTtcbiAgICAgICAgICAgICAgc2V0UGFyYW1zKCk7XG4gICAgICAgICAgICAgIHNlbGYuX2VtaXQoJ3BsYXknLCBzb3VuZC5faWQpO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAvLyBTZXR0aW5nIHJhdGUgYmVmb3JlIHBsYXlpbmcgd29uJ3Qgd29yayBpbiBJRSwgc28gd2Ugc2V0IGl0IGFnYWluIGhlcmUuXG4gICAgICAgICAgICBub2RlLnBsYXliYWNrUmF0ZSA9IHNvdW5kLl9yYXRlO1xuXG4gICAgICAgICAgICAvLyBJZiB0aGUgbm9kZSBpcyBzdGlsbCBwYXVzZWQsIHRoZW4gd2UgY2FuIGFzc3VtZSB0aGVyZSB3YXMgYSBwbGF5YmFjayBpc3N1ZS5cbiAgICAgICAgICAgIGlmIChub2RlLnBhdXNlZCkge1xuICAgICAgICAgICAgICBzZWxmLl9lbWl0KCdwbGF5ZXJyb3InLCBzb3VuZC5faWQsICdQbGF5YmFjayB3YXMgdW5hYmxlIHRvIHN0YXJ0LiBUaGlzIGlzIG1vc3QgY29tbW9ubHkgYW4gaXNzdWUgJyArXG4gICAgICAgICAgICAgICAgJ29uIG1vYmlsZSBkZXZpY2VzIGFuZCBDaHJvbWUgd2hlcmUgcGxheWJhY2sgd2FzIG5vdCB3aXRoaW4gYSB1c2VyIGludGVyYWN0aW9uLicpO1xuICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIC8vIFNldHVwIHRoZSBlbmQgdGltZXIgb24gc3ByaXRlcyBvciBsaXN0ZW4gZm9yIHRoZSBlbmRlZCBldmVudC5cbiAgICAgICAgICAgIGlmIChzcHJpdGUgIT09ICdfX2RlZmF1bHQnIHx8IHNvdW5kLl9sb29wKSB7XG4gICAgICAgICAgICAgIHNlbGYuX2VuZFRpbWVyc1tzb3VuZC5faWRdID0gc2V0VGltZW91dChzZWxmLl9lbmRlZC5iaW5kKHNlbGYsIHNvdW5kKSwgdGltZW91dCk7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICBzZWxmLl9lbmRUaW1lcnNbc291bmQuX2lkXSA9IGZ1bmN0aW9uKCkge1xuICAgICAgICAgICAgICAgIC8vIEZpcmUgZW5kZWQgb24gdGhpcyBhdWRpbyBub2RlLlxuICAgICAgICAgICAgICAgIHNlbGYuX2VuZGVkKHNvdW5kKTtcblxuICAgICAgICAgICAgICAgIC8vIENsZWFyIHRoaXMgbGlzdGVuZXIuXG4gICAgICAgICAgICAgICAgbm9kZS5yZW1vdmVFdmVudExpc3RlbmVyKCdlbmRlZCcsIHNlbGYuX2VuZFRpbWVyc1tzb3VuZC5faWRdLCBmYWxzZSk7XG4gICAgICAgICAgICAgIH07XG4gICAgICAgICAgICAgIG5vZGUuYWRkRXZlbnRMaXN0ZW5lcignZW5kZWQnLCBzZWxmLl9lbmRUaW1lcnNbc291bmQuX2lkXSwgZmFsc2UpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgICAgICAgc2VsZi5fZW1pdCgncGxheWVycm9yJywgc291bmQuX2lkLCBlcnIpO1xuICAgICAgICAgIH1cbiAgICAgICAgfTtcblxuICAgICAgICAvLyBJZiB0aGlzIGlzIHN0cmVhbWluZyBhdWRpbywgbWFrZSBzdXJlIHRoZSBzcmMgaXMgc2V0IGFuZCBsb2FkIGFnYWluLlxuICAgICAgICBpZiAobm9kZS5zcmMgPT09ICdkYXRhOmF1ZGlvL3dhdjtiYXNlNjQsVWtsR1JpZ0FBQUJYUVZaRlptMTBJQklBQUFBQkFBRUFSS3dBQUloWUFRQUNBQkFBQUFCa1lYUmhBZ0FBQUFFQScpIHtcbiAgICAgICAgICBub2RlLnNyYyA9IHNlbGYuX3NyYztcbiAgICAgICAgICBub2RlLmxvYWQoKTtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIFBsYXkgaW1tZWRpYXRlbHkgaWYgcmVhZHksIG9yIHdhaXQgZm9yIHRoZSAnY2FucGxheXRocm91Z2gnZSB2ZW50LlxuICAgICAgICB2YXIgbG9hZGVkTm9SZWFkeVN0YXRlID0gKHdpbmRvdyAmJiB3aW5kb3cuZWplY3RhKSB8fCAoIW5vZGUucmVhZHlTdGF0ZSAmJiBIb3dsZXIuX25hdmlnYXRvci5pc0NvY29vbkpTKTtcbiAgICAgICAgaWYgKG5vZGUucmVhZHlTdGF0ZSA+PSAzIHx8IGxvYWRlZE5vUmVhZHlTdGF0ZSkge1xuICAgICAgICAgIHBsYXlIdG1sNSgpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHNlbGYuX3BsYXlMb2NrID0gdHJ1ZTtcbiAgICAgICAgICBzZWxmLl9zdGF0ZSA9ICdsb2FkaW5nJztcblxuICAgICAgICAgIHZhciBsaXN0ZW5lciA9IGZ1bmN0aW9uKCkge1xuICAgICAgICAgICAgc2VsZi5fc3RhdGUgPSAnbG9hZGVkJztcbiAgICAgICAgICAgIFxuICAgICAgICAgICAgLy8gQmVnaW4gcGxheWJhY2suXG4gICAgICAgICAgICBwbGF5SHRtbDUoKTtcblxuICAgICAgICAgICAgLy8gQ2xlYXIgdGhpcyBsaXN0ZW5lci5cbiAgICAgICAgICAgIG5vZGUucmVtb3ZlRXZlbnRMaXN0ZW5lcihIb3dsZXIuX2NhblBsYXlFdmVudCwgbGlzdGVuZXIsIGZhbHNlKTtcbiAgICAgICAgICB9O1xuICAgICAgICAgIG5vZGUuYWRkRXZlbnRMaXN0ZW5lcihIb3dsZXIuX2NhblBsYXlFdmVudCwgbGlzdGVuZXIsIGZhbHNlKTtcblxuICAgICAgICAgIC8vIENhbmNlbCB0aGUgZW5kIHRpbWVyLlxuICAgICAgICAgIHNlbGYuX2NsZWFyVGltZXIoc291bmQuX2lkKTtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICByZXR1cm4gc291bmQuX2lkO1xuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBQYXVzZSBwbGF5YmFjayBhbmQgc2F2ZSBjdXJyZW50IHBvc2l0aW9uLlxuICAgICAqIEBwYXJhbSAge051bWJlcn0gaWQgVGhlIHNvdW5kIElEIChlbXB0eSB0byBwYXVzZSBhbGwgaW4gZ3JvdXApLlxuICAgICAqIEByZXR1cm4ge0hvd2x9XG4gICAgICovXG4gICAgcGF1c2U6IGZ1bmN0aW9uKGlkKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG5cbiAgICAgIC8vIElmIHRoZSBzb3VuZCBoYXNuJ3QgbG9hZGVkIG9yIGEgcGxheSgpIHByb21pc2UgaXMgcGVuZGluZywgYWRkIGl0IHRvIHRoZSBsb2FkIHF1ZXVlIHRvIHBhdXNlIHdoZW4gY2FwYWJsZS5cbiAgICAgIGlmIChzZWxmLl9zdGF0ZSAhPT0gJ2xvYWRlZCcgfHwgc2VsZi5fcGxheUxvY2spIHtcbiAgICAgICAgc2VsZi5fcXVldWUucHVzaCh7XG4gICAgICAgICAgZXZlbnQ6ICdwYXVzZScsXG4gICAgICAgICAgYWN0aW9uOiBmdW5jdGlvbigpIHtcbiAgICAgICAgICAgIHNlbGYucGF1c2UoaWQpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSk7XG5cbiAgICAgICAgcmV0dXJuIHNlbGY7XG4gICAgICB9XG5cbiAgICAgIC8vIElmIG5vIGlkIGlzIHBhc3NlZCwgZ2V0IGFsbCBJRCdzIHRvIGJlIHBhdXNlZC5cbiAgICAgIHZhciBpZHMgPSBzZWxmLl9nZXRTb3VuZElkcyhpZCk7XG5cbiAgICAgIGZvciAodmFyIGk9MDsgaTxpZHMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgLy8gQ2xlYXIgdGhlIGVuZCB0aW1lci5cbiAgICAgICAgc2VsZi5fY2xlYXJUaW1lcihpZHNbaV0pO1xuXG4gICAgICAgIC8vIEdldCB0aGUgc291bmQuXG4gICAgICAgIHZhciBzb3VuZCA9IHNlbGYuX3NvdW5kQnlJZChpZHNbaV0pO1xuXG4gICAgICAgIGlmIChzb3VuZCAmJiAhc291bmQuX3BhdXNlZCkge1xuICAgICAgICAgIC8vIFJlc2V0IHRoZSBzZWVrIHBvc2l0aW9uLlxuICAgICAgICAgIHNvdW5kLl9zZWVrID0gc2VsZi5zZWVrKGlkc1tpXSk7XG4gICAgICAgICAgc291bmQuX3JhdGVTZWVrID0gMDtcbiAgICAgICAgICBzb3VuZC5fcGF1c2VkID0gdHJ1ZTtcblxuICAgICAgICAgIC8vIFN0b3AgY3VycmVudGx5IHJ1bm5pbmcgZmFkZXMuXG4gICAgICAgICAgc2VsZi5fc3RvcEZhZGUoaWRzW2ldKTtcblxuICAgICAgICAgIGlmIChzb3VuZC5fbm9kZSkge1xuICAgICAgICAgICAgaWYgKHNlbGYuX3dlYkF1ZGlvKSB7XG4gICAgICAgICAgICAgIC8vIE1ha2Ugc3VyZSB0aGUgc291bmQgaGFzIGJlZW4gY3JlYXRlZC5cbiAgICAgICAgICAgICAgaWYgKCFzb3VuZC5fbm9kZS5idWZmZXJTb3VyY2UpIHtcbiAgICAgICAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgIGlmICh0eXBlb2Ygc291bmQuX25vZGUuYnVmZmVyU291cmNlLnN0b3AgPT09ICd1bmRlZmluZWQnKSB7XG4gICAgICAgICAgICAgICAgc291bmQuX25vZGUuYnVmZmVyU291cmNlLm5vdGVPZmYoMCk7XG4gICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgc291bmQuX25vZGUuYnVmZmVyU291cmNlLnN0b3AoMCk7XG4gICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAvLyBDbGVhbiB1cCB0aGUgYnVmZmVyIHNvdXJjZS5cbiAgICAgICAgICAgICAgc2VsZi5fY2xlYW5CdWZmZXIoc291bmQuX25vZGUpO1xuICAgICAgICAgICAgfSBlbHNlIGlmICghaXNOYU4oc291bmQuX25vZGUuZHVyYXRpb24pIHx8IHNvdW5kLl9ub2RlLmR1cmF0aW9uID09PSBJbmZpbml0eSkge1xuICAgICAgICAgICAgICBzb3VuZC5fbm9kZS5wYXVzZSgpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIC8vIEZpcmUgdGhlIHBhdXNlIGV2ZW50LCB1bmxlc3MgYHRydWVgIGlzIHBhc3NlZCBhcyB0aGUgMm5kIGFyZ3VtZW50LlxuICAgICAgICBpZiAoIWFyZ3VtZW50c1sxXSkge1xuICAgICAgICAgIHNlbGYuX2VtaXQoJ3BhdXNlJywgc291bmQgPyBzb3VuZC5faWQgOiBudWxsKTtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICByZXR1cm4gc2VsZjtcbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogU3RvcCBwbGF5YmFjayBhbmQgcmVzZXQgdG8gc3RhcnQuXG4gICAgICogQHBhcmFtICB7TnVtYmVyfSBpZCBUaGUgc291bmQgSUQgKGVtcHR5IHRvIHN0b3AgYWxsIGluIGdyb3VwKS5cbiAgICAgKiBAcGFyYW0gIHtCb29sZWFufSBpbnRlcm5hbCBJbnRlcm5hbCBVc2U6IHRydWUgcHJldmVudHMgZXZlbnQgZmlyaW5nLlxuICAgICAqIEByZXR1cm4ge0hvd2x9XG4gICAgICovXG4gICAgc3RvcDogZnVuY3Rpb24oaWQsIGludGVybmFsKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG5cbiAgICAgIC8vIElmIHRoZSBzb3VuZCBoYXNuJ3QgbG9hZGVkLCBhZGQgaXQgdG8gdGhlIGxvYWQgcXVldWUgdG8gc3RvcCB3aGVuIGNhcGFibGUuXG4gICAgICBpZiAoc2VsZi5fc3RhdGUgIT09ICdsb2FkZWQnIHx8IHNlbGYuX3BsYXlMb2NrKSB7XG4gICAgICAgIHNlbGYuX3F1ZXVlLnB1c2goe1xuICAgICAgICAgIGV2ZW50OiAnc3RvcCcsXG4gICAgICAgICAgYWN0aW9uOiBmdW5jdGlvbigpIHtcbiAgICAgICAgICAgIHNlbGYuc3RvcChpZCk7XG4gICAgICAgICAgfVxuICAgICAgICB9KTtcblxuICAgICAgICByZXR1cm4gc2VsZjtcbiAgICAgIH1cblxuICAgICAgLy8gSWYgbm8gaWQgaXMgcGFzc2VkLCBnZXQgYWxsIElEJ3MgdG8gYmUgc3RvcHBlZC5cbiAgICAgIHZhciBpZHMgPSBzZWxmLl9nZXRTb3VuZElkcyhpZCk7XG5cbiAgICAgIGZvciAodmFyIGk9MDsgaTxpZHMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgLy8gQ2xlYXIgdGhlIGVuZCB0aW1lci5cbiAgICAgICAgc2VsZi5fY2xlYXJUaW1lcihpZHNbaV0pO1xuXG4gICAgICAgIC8vIEdldCB0aGUgc291bmQuXG4gICAgICAgIHZhciBzb3VuZCA9IHNlbGYuX3NvdW5kQnlJZChpZHNbaV0pO1xuXG4gICAgICAgIGlmIChzb3VuZCkge1xuICAgICAgICAgIC8vIFJlc2V0IHRoZSBzZWVrIHBvc2l0aW9uLlxuICAgICAgICAgIHNvdW5kLl9zZWVrID0gc291bmQuX3N0YXJ0IHx8IDA7XG4gICAgICAgICAgc291bmQuX3JhdGVTZWVrID0gMDtcbiAgICAgICAgICBzb3VuZC5fcGF1c2VkID0gdHJ1ZTtcbiAgICAgICAgICBzb3VuZC5fZW5kZWQgPSB0cnVlO1xuXG4gICAgICAgICAgLy8gU3RvcCBjdXJyZW50bHkgcnVubmluZyBmYWRlcy5cbiAgICAgICAgICBzZWxmLl9zdG9wRmFkZShpZHNbaV0pO1xuXG4gICAgICAgICAgaWYgKHNvdW5kLl9ub2RlKSB7XG4gICAgICAgICAgICBpZiAoc2VsZi5fd2ViQXVkaW8pIHtcbiAgICAgICAgICAgICAgLy8gTWFrZSBzdXJlIHRoZSBzb3VuZCdzIEF1ZGlvQnVmZmVyU291cmNlTm9kZSBoYXMgYmVlbiBjcmVhdGVkLlxuICAgICAgICAgICAgICBpZiAoc291bmQuX25vZGUuYnVmZmVyU291cmNlKSB7XG4gICAgICAgICAgICAgICAgaWYgKHR5cGVvZiBzb3VuZC5fbm9kZS5idWZmZXJTb3VyY2Uuc3RvcCA9PT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgICAgICAgICAgICAgIHNvdW5kLl9ub2RlLmJ1ZmZlclNvdXJjZS5ub3RlT2ZmKDApO1xuICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICBzb3VuZC5fbm9kZS5idWZmZXJTb3VyY2Uuc3RvcCgwKTtcbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICAvLyBDbGVhbiB1cCB0aGUgYnVmZmVyIHNvdXJjZS5cbiAgICAgICAgICAgICAgICBzZWxmLl9jbGVhbkJ1ZmZlcihzb3VuZC5fbm9kZSk7XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH0gZWxzZSBpZiAoIWlzTmFOKHNvdW5kLl9ub2RlLmR1cmF0aW9uKSB8fCBzb3VuZC5fbm9kZS5kdXJhdGlvbiA9PT0gSW5maW5pdHkpIHtcbiAgICAgICAgICAgICAgc291bmQuX25vZGUuY3VycmVudFRpbWUgPSBzb3VuZC5fc3RhcnQgfHwgMDtcbiAgICAgICAgICAgICAgc291bmQuX25vZGUucGF1c2UoKTtcblxuICAgICAgICAgICAgICAvLyBJZiB0aGlzIGlzIGEgbGl2ZSBzdHJlYW0sIHN0b3AgZG93bmxvYWQgb25jZSB0aGUgYXVkaW8gaXMgc3RvcHBlZC5cbiAgICAgICAgICAgICAgaWYgKHNvdW5kLl9ub2RlLmR1cmF0aW9uID09PSBJbmZpbml0eSkge1xuICAgICAgICAgICAgICAgIHNlbGYuX2NsZWFyU291bmQoc291bmQuX25vZGUpO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgaWYgKCFpbnRlcm5hbCkge1xuICAgICAgICAgICAgc2VsZi5fZW1pdCgnc3RvcCcsIHNvdW5kLl9pZCk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIHJldHVybiBzZWxmO1xuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBNdXRlL3VubXV0ZSBhIHNpbmdsZSBzb3VuZCBvciBhbGwgc291bmRzIGluIHRoaXMgSG93bCBncm91cC5cbiAgICAgKiBAcGFyYW0gIHtCb29sZWFufSBtdXRlZCBTZXQgdG8gdHJ1ZSB0byBtdXRlIGFuZCBmYWxzZSB0byB1bm11dGUuXG4gICAgICogQHBhcmFtICB7TnVtYmVyfSBpZCAgICBUaGUgc291bmQgSUQgdG8gdXBkYXRlIChvbWl0IHRvIG11dGUvdW5tdXRlIGFsbCkuXG4gICAgICogQHJldHVybiB7SG93bH1cbiAgICAgKi9cbiAgICBtdXRlOiBmdW5jdGlvbihtdXRlZCwgaWQpIHtcbiAgICAgIHZhciBzZWxmID0gdGhpcztcblxuICAgICAgLy8gSWYgdGhlIHNvdW5kIGhhc24ndCBsb2FkZWQsIGFkZCBpdCB0byB0aGUgbG9hZCBxdWV1ZSB0byBtdXRlIHdoZW4gY2FwYWJsZS5cbiAgICAgIGlmIChzZWxmLl9zdGF0ZSAhPT0gJ2xvYWRlZCd8fCBzZWxmLl9wbGF5TG9jaykge1xuICAgICAgICBzZWxmLl9xdWV1ZS5wdXNoKHtcbiAgICAgICAgICBldmVudDogJ211dGUnLFxuICAgICAgICAgIGFjdGlvbjogZnVuY3Rpb24oKSB7XG4gICAgICAgICAgICBzZWxmLm11dGUobXV0ZWQsIGlkKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0pO1xuXG4gICAgICAgIHJldHVybiBzZWxmO1xuICAgICAgfVxuXG4gICAgICAvLyBJZiBhcHBseWluZyBtdXRlL3VubXV0ZSB0byBhbGwgc291bmRzLCB1cGRhdGUgdGhlIGdyb3VwJ3MgdmFsdWUuXG4gICAgICBpZiAodHlwZW9mIGlkID09PSAndW5kZWZpbmVkJykge1xuICAgICAgICBpZiAodHlwZW9mIG11dGVkID09PSAnYm9vbGVhbicpIHtcbiAgICAgICAgICBzZWxmLl9tdXRlZCA9IG11dGVkO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHJldHVybiBzZWxmLl9tdXRlZDtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICAvLyBJZiBubyBpZCBpcyBwYXNzZWQsIGdldCBhbGwgSUQncyB0byBiZSBtdXRlZC5cbiAgICAgIHZhciBpZHMgPSBzZWxmLl9nZXRTb3VuZElkcyhpZCk7XG5cbiAgICAgIGZvciAodmFyIGk9MDsgaTxpZHMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgLy8gR2V0IHRoZSBzb3VuZC5cbiAgICAgICAgdmFyIHNvdW5kID0gc2VsZi5fc291bmRCeUlkKGlkc1tpXSk7XG5cbiAgICAgICAgaWYgKHNvdW5kKSB7XG4gICAgICAgICAgc291bmQuX211dGVkID0gbXV0ZWQ7XG5cbiAgICAgICAgICAvLyBDYW5jZWwgYWN0aXZlIGZhZGUgYW5kIHNldCB0aGUgdm9sdW1lIHRvIHRoZSBlbmQgdmFsdWUuXG4gICAgICAgICAgaWYgKHNvdW5kLl9pbnRlcnZhbCkge1xuICAgICAgICAgICAgc2VsZi5fc3RvcEZhZGUoc291bmQuX2lkKTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBpZiAoc2VsZi5fd2ViQXVkaW8gJiYgc291bmQuX25vZGUpIHtcbiAgICAgICAgICAgIHNvdW5kLl9ub2RlLmdhaW4uc2V0VmFsdWVBdFRpbWUobXV0ZWQgPyAwIDogc291bmQuX3ZvbHVtZSwgSG93bGVyLmN0eC5jdXJyZW50VGltZSk7XG4gICAgICAgICAgfSBlbHNlIGlmIChzb3VuZC5fbm9kZSkge1xuICAgICAgICAgICAgc291bmQuX25vZGUubXV0ZWQgPSBIb3dsZXIuX211dGVkID8gdHJ1ZSA6IG11dGVkO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIHNlbGYuX2VtaXQoJ211dGUnLCBzb3VuZC5faWQpO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIHJldHVybiBzZWxmO1xuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBHZXQvc2V0IHRoZSB2b2x1bWUgb2YgdGhpcyBzb3VuZCBvciBvZiB0aGUgSG93bCBncm91cC4gVGhpcyBtZXRob2QgY2FuIG9wdGlvbmFsbHkgdGFrZSAwLCAxIG9yIDIgYXJndW1lbnRzLlxuICAgICAqICAgdm9sdW1lKCkgLT4gUmV0dXJucyB0aGUgZ3JvdXAncyB2b2x1bWUgdmFsdWUuXG4gICAgICogICB2b2x1bWUoaWQpIC0+IFJldHVybnMgdGhlIHNvdW5kIGlkJ3MgY3VycmVudCB2b2x1bWUuXG4gICAgICogICB2b2x1bWUodm9sKSAtPiBTZXRzIHRoZSB2b2x1bWUgb2YgYWxsIHNvdW5kcyBpbiB0aGlzIEhvd2wgZ3JvdXAuXG4gICAgICogICB2b2x1bWUodm9sLCBpZCkgLT4gU2V0cyB0aGUgdm9sdW1lIG9mIHBhc3NlZCBzb3VuZCBpZC5cbiAgICAgKiBAcmV0dXJuIHtIb3dsL051bWJlcn0gUmV0dXJucyBzZWxmIG9yIGN1cnJlbnQgdm9sdW1lLlxuICAgICAqL1xuICAgIHZvbHVtZTogZnVuY3Rpb24oKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG4gICAgICB2YXIgYXJncyA9IGFyZ3VtZW50cztcbiAgICAgIHZhciB2b2wsIGlkO1xuXG4gICAgICAvLyBEZXRlcm1pbmUgdGhlIHZhbHVlcyBiYXNlZCBvbiBhcmd1bWVudHMuXG4gICAgICBpZiAoYXJncy5sZW5ndGggPT09IDApIHtcbiAgICAgICAgLy8gUmV0dXJuIHRoZSB2YWx1ZSBvZiB0aGUgZ3JvdXBzJyB2b2x1bWUuXG4gICAgICAgIHJldHVybiBzZWxmLl92b2x1bWU7XG4gICAgICB9IGVsc2UgaWYgKGFyZ3MubGVuZ3RoID09PSAxIHx8IGFyZ3MubGVuZ3RoID09PSAyICYmIHR5cGVvZiBhcmdzWzFdID09PSAndW5kZWZpbmVkJykge1xuICAgICAgICAvLyBGaXJzdCBjaGVjayBpZiB0aGlzIGlzIGFuIElELCBhbmQgaWYgbm90LCBhc3N1bWUgaXQgaXMgYSBuZXcgdm9sdW1lLlxuICAgICAgICB2YXIgaWRzID0gc2VsZi5fZ2V0U291bmRJZHMoKTtcbiAgICAgICAgdmFyIGluZGV4ID0gaWRzLmluZGV4T2YoYXJnc1swXSk7XG4gICAgICAgIGlmIChpbmRleCA+PSAwKSB7XG4gICAgICAgICAgaWQgPSBwYXJzZUludChhcmdzWzBdLCAxMCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgdm9sID0gcGFyc2VGbG9hdChhcmdzWzBdKTtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIGlmIChhcmdzLmxlbmd0aCA+PSAyKSB7XG4gICAgICAgIHZvbCA9IHBhcnNlRmxvYXQoYXJnc1swXSk7XG4gICAgICAgIGlkID0gcGFyc2VJbnQoYXJnc1sxXSwgMTApO1xuICAgICAgfVxuXG4gICAgICAvLyBVcGRhdGUgdGhlIHZvbHVtZSBvciByZXR1cm4gdGhlIGN1cnJlbnQgdm9sdW1lLlxuICAgICAgdmFyIHNvdW5kO1xuICAgICAgaWYgKHR5cGVvZiB2b2wgIT09ICd1bmRlZmluZWQnICYmIHZvbCA+PSAwICYmIHZvbCA8PSAxKSB7XG4gICAgICAgIC8vIElmIHRoZSBzb3VuZCBoYXNuJ3QgbG9hZGVkLCBhZGQgaXQgdG8gdGhlIGxvYWQgcXVldWUgdG8gY2hhbmdlIHZvbHVtZSB3aGVuIGNhcGFibGUuXG4gICAgICAgIGlmIChzZWxmLl9zdGF0ZSAhPT0gJ2xvYWRlZCd8fCBzZWxmLl9wbGF5TG9jaykge1xuICAgICAgICAgIHNlbGYuX3F1ZXVlLnB1c2goe1xuICAgICAgICAgICAgZXZlbnQ6ICd2b2x1bWUnLFxuICAgICAgICAgICAgYWN0aW9uOiBmdW5jdGlvbigpIHtcbiAgICAgICAgICAgICAgc2VsZi52b2x1bWUuYXBwbHkoc2VsZiwgYXJncyk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG5cbiAgICAgICAgICByZXR1cm4gc2VsZjtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIFNldCB0aGUgZ3JvdXAgdm9sdW1lLlxuICAgICAgICBpZiAodHlwZW9mIGlkID09PSAndW5kZWZpbmVkJykge1xuICAgICAgICAgIHNlbGYuX3ZvbHVtZSA9IHZvbDtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIFVwZGF0ZSBvbmUgb3IgYWxsIHZvbHVtZXMuXG4gICAgICAgIGlkID0gc2VsZi5fZ2V0U291bmRJZHMoaWQpO1xuICAgICAgICBmb3IgKHZhciBpPTA7IGk8aWQubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgICAvLyBHZXQgdGhlIHNvdW5kLlxuICAgICAgICAgIHNvdW5kID0gc2VsZi5fc291bmRCeUlkKGlkW2ldKTtcblxuICAgICAgICAgIGlmIChzb3VuZCkge1xuICAgICAgICAgICAgc291bmQuX3ZvbHVtZSA9IHZvbDtcblxuICAgICAgICAgICAgLy8gU3RvcCBjdXJyZW50bHkgcnVubmluZyBmYWRlcy5cbiAgICAgICAgICAgIGlmICghYXJnc1syXSkge1xuICAgICAgICAgICAgICBzZWxmLl9zdG9wRmFkZShpZFtpXSk7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGlmIChzZWxmLl93ZWJBdWRpbyAmJiBzb3VuZC5fbm9kZSAmJiAhc291bmQuX211dGVkKSB7XG4gICAgICAgICAgICAgIHNvdW5kLl9ub2RlLmdhaW4uc2V0VmFsdWVBdFRpbWUodm9sLCBIb3dsZXIuY3R4LmN1cnJlbnRUaW1lKTtcbiAgICAgICAgICAgIH0gZWxzZSBpZiAoc291bmQuX25vZGUgJiYgIXNvdW5kLl9tdXRlZCkge1xuICAgICAgICAgICAgICBzb3VuZC5fbm9kZS52b2x1bWUgPSB2b2wgKiBIb3dsZXIudm9sdW1lKCk7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIHNlbGYuX2VtaXQoJ3ZvbHVtZScsIHNvdW5kLl9pZCk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBzb3VuZCA9IGlkID8gc2VsZi5fc291bmRCeUlkKGlkKSA6IHNlbGYuX3NvdW5kc1swXTtcbiAgICAgICAgcmV0dXJuIHNvdW5kID8gc291bmQuX3ZvbHVtZSA6IDA7XG4gICAgICB9XG5cbiAgICAgIHJldHVybiBzZWxmO1xuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBGYWRlIGEgY3VycmVudGx5IHBsYXlpbmcgc291bmQgYmV0d2VlbiB0d28gdm9sdW1lcyAoaWYgbm8gaWQgaXMgcGFzc2VkLCBhbGwgc291bmRzIHdpbGwgZmFkZSkuXG4gICAgICogQHBhcmFtICB7TnVtYmVyfSBmcm9tIFRoZSB2YWx1ZSB0byBmYWRlIGZyb20gKDAuMCB0byAxLjApLlxuICAgICAqIEBwYXJhbSAge051bWJlcn0gdG8gICBUaGUgdm9sdW1lIHRvIGZhZGUgdG8gKDAuMCB0byAxLjApLlxuICAgICAqIEBwYXJhbSAge051bWJlcn0gbGVuICBUaW1lIGluIG1pbGxpc2Vjb25kcyB0byBmYWRlLlxuICAgICAqIEBwYXJhbSAge051bWJlcn0gaWQgICBUaGUgc291bmQgaWQgKG9taXQgdG8gZmFkZSBhbGwgc291bmRzKS5cbiAgICAgKiBAcmV0dXJuIHtIb3dsfVxuICAgICAqL1xuICAgIGZhZGU6IGZ1bmN0aW9uKGZyb20sIHRvLCBsZW4sIGlkKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG5cbiAgICAgIC8vIElmIHRoZSBzb3VuZCBoYXNuJ3QgbG9hZGVkLCBhZGQgaXQgdG8gdGhlIGxvYWQgcXVldWUgdG8gZmFkZSB3aGVuIGNhcGFibGUuXG4gICAgICBpZiAoc2VsZi5fc3RhdGUgIT09ICdsb2FkZWQnIHx8IHNlbGYuX3BsYXlMb2NrKSB7XG4gICAgICAgIHNlbGYuX3F1ZXVlLnB1c2goe1xuICAgICAgICAgIGV2ZW50OiAnZmFkZScsXG4gICAgICAgICAgYWN0aW9uOiBmdW5jdGlvbigpIHtcbiAgICAgICAgICAgIHNlbGYuZmFkZShmcm9tLCB0bywgbGVuLCBpZCk7XG4gICAgICAgICAgfVxuICAgICAgICB9KTtcblxuICAgICAgICByZXR1cm4gc2VsZjtcbiAgICAgIH1cblxuICAgICAgLy8gTWFrZSBzdXJlIHRoZSB0by9mcm9tL2xlbiB2YWx1ZXMgYXJlIG51bWJlcnMuXG4gICAgICBmcm9tID0gTWF0aC5taW4oTWF0aC5tYXgoMCwgcGFyc2VGbG9hdChmcm9tKSksIDEpO1xuICAgICAgdG8gPSBNYXRoLm1pbihNYXRoLm1heCgwLCBwYXJzZUZsb2F0KHRvKSksIDEpO1xuICAgICAgbGVuID0gcGFyc2VGbG9hdChsZW4pO1xuXG4gICAgICAvLyBTZXQgdGhlIHZvbHVtZSB0byB0aGUgc3RhcnQgcG9zaXRpb24uXG4gICAgICBzZWxmLnZvbHVtZShmcm9tLCBpZCk7XG5cbiAgICAgIC8vIEZhZGUgdGhlIHZvbHVtZSBvZiBvbmUgb3IgYWxsIHNvdW5kcy5cbiAgICAgIHZhciBpZHMgPSBzZWxmLl9nZXRTb3VuZElkcyhpZCk7XG4gICAgICBmb3IgKHZhciBpPTA7IGk8aWRzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgIC8vIEdldCB0aGUgc291bmQuXG4gICAgICAgIHZhciBzb3VuZCA9IHNlbGYuX3NvdW5kQnlJZChpZHNbaV0pO1xuXG4gICAgICAgIC8vIENyZWF0ZSBhIGxpbmVhciBmYWRlIG9yIGZhbGwgYmFjayB0byB0aW1lb3V0cyB3aXRoIEhUTUw1IEF1ZGlvLlxuICAgICAgICBpZiAoc291bmQpIHtcbiAgICAgICAgICAvLyBTdG9wIHRoZSBwcmV2aW91cyBmYWRlIGlmIG5vIHNwcml0ZSBpcyBiZWluZyB1c2VkIChvdGhlcndpc2UsIHZvbHVtZSBoYW5kbGVzIHRoaXMpLlxuICAgICAgICAgIGlmICghaWQpIHtcbiAgICAgICAgICAgIHNlbGYuX3N0b3BGYWRlKGlkc1tpXSk7XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgLy8gSWYgd2UgYXJlIHVzaW5nIFdlYiBBdWRpbywgbGV0IHRoZSBuYXRpdmUgbWV0aG9kcyBkbyB0aGUgYWN0dWFsIGZhZGUuXG4gICAgICAgICAgaWYgKHNlbGYuX3dlYkF1ZGlvICYmICFzb3VuZC5fbXV0ZWQpIHtcbiAgICAgICAgICAgIHZhciBjdXJyZW50VGltZSA9IEhvd2xlci5jdHguY3VycmVudFRpbWU7XG4gICAgICAgICAgICB2YXIgZW5kID0gY3VycmVudFRpbWUgKyAobGVuIC8gMTAwMCk7XG4gICAgICAgICAgICBzb3VuZC5fdm9sdW1lID0gZnJvbTtcbiAgICAgICAgICAgIHNvdW5kLl9ub2RlLmdhaW4uc2V0VmFsdWVBdFRpbWUoZnJvbSwgY3VycmVudFRpbWUpO1xuICAgICAgICAgICAgc291bmQuX25vZGUuZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSh0bywgZW5kKTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBzZWxmLl9zdGFydEZhZGVJbnRlcnZhbChzb3VuZCwgZnJvbSwgdG8sIGxlbiwgaWRzW2ldLCB0eXBlb2YgaWQgPT09ICd1bmRlZmluZWQnKTtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICByZXR1cm4gc2VsZjtcbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogU3RhcnRzIHRoZSBpbnRlcm5hbCBpbnRlcnZhbCB0byBmYWRlIGEgc291bmQuXG4gICAgICogQHBhcmFtICB7T2JqZWN0fSBzb3VuZCBSZWZlcmVuY2UgdG8gc291bmQgdG8gZmFkZS5cbiAgICAgKiBAcGFyYW0gIHtOdW1iZXJ9IGZyb20gVGhlIHZhbHVlIHRvIGZhZGUgZnJvbSAoMC4wIHRvIDEuMCkuXG4gICAgICogQHBhcmFtICB7TnVtYmVyfSB0byAgIFRoZSB2b2x1bWUgdG8gZmFkZSB0byAoMC4wIHRvIDEuMCkuXG4gICAgICogQHBhcmFtICB7TnVtYmVyfSBsZW4gIFRpbWUgaW4gbWlsbGlzZWNvbmRzIHRvIGZhZGUuXG4gICAgICogQHBhcmFtICB7TnVtYmVyfSBpZCAgIFRoZSBzb3VuZCBpZCB0byBmYWRlLlxuICAgICAqIEBwYXJhbSAge0Jvb2xlYW59IGlzR3JvdXAgICBJZiB0cnVlLCBzZXQgdGhlIHZvbHVtZSBvbiB0aGUgZ3JvdXAuXG4gICAgICovXG4gICAgX3N0YXJ0RmFkZUludGVydmFsOiBmdW5jdGlvbihzb3VuZCwgZnJvbSwgdG8sIGxlbiwgaWQsIGlzR3JvdXApIHtcbiAgICAgIHZhciBzZWxmID0gdGhpcztcbiAgICAgIHZhciB2b2wgPSBmcm9tO1xuICAgICAgdmFyIGRpZmYgPSB0byAtIGZyb207XG4gICAgICB2YXIgc3RlcHMgPSBNYXRoLmFicyhkaWZmIC8gMC4wMSk7XG4gICAgICB2YXIgc3RlcExlbiA9IE1hdGgubWF4KDQsIChzdGVwcyA+IDApID8gbGVuIC8gc3RlcHMgOiBsZW4pO1xuICAgICAgdmFyIGxhc3RUaWNrID0gRGF0ZS5ub3coKTtcblxuICAgICAgLy8gU3RvcmUgdGhlIHZhbHVlIGJlaW5nIGZhZGVkIHRvLlxuICAgICAgc291bmQuX2ZhZGVUbyA9IHRvO1xuXG4gICAgICAvLyBVcGRhdGUgdGhlIHZvbHVtZSB2YWx1ZSBvbiBlYWNoIGludGVydmFsIHRpY2suXG4gICAgICBzb3VuZC5faW50ZXJ2YWwgPSBzZXRJbnRlcnZhbChmdW5jdGlvbigpIHtcbiAgICAgICAgLy8gVXBkYXRlIHRoZSB2b2x1bWUgYmFzZWQgb24gdGhlIHRpbWUgc2luY2UgdGhlIGxhc3QgdGljay5cbiAgICAgICAgdmFyIHRpY2sgPSAoRGF0ZS5ub3coKSAtIGxhc3RUaWNrKSAvIGxlbjtcbiAgICAgICAgbGFzdFRpY2sgPSBEYXRlLm5vdygpO1xuICAgICAgICB2b2wgKz0gZGlmZiAqIHRpY2s7XG5cbiAgICAgICAgLy8gUm91bmQgdG8gd2l0aGluIDIgZGVjaW1hbCBwb2ludHMuXG4gICAgICAgIHZvbCA9IE1hdGgucm91bmQodm9sICogMTAwKSAvIDEwMDtcblxuICAgICAgICAvLyBNYWtlIHN1cmUgdGhlIHZvbHVtZSBpcyBpbiB0aGUgcmlnaHQgYm91bmRzLlxuICAgICAgICBpZiAoZGlmZiA8IDApIHtcbiAgICAgICAgICB2b2wgPSBNYXRoLm1heCh0bywgdm9sKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICB2b2wgPSBNYXRoLm1pbih0bywgdm9sKTtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIENoYW5nZSB0aGUgdm9sdW1lLlxuICAgICAgICBpZiAoc2VsZi5fd2ViQXVkaW8pIHtcbiAgICAgICAgICBzb3VuZC5fdm9sdW1lID0gdm9sO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHNlbGYudm9sdW1lKHZvbCwgc291bmQuX2lkLCB0cnVlKTtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIFNldCB0aGUgZ3JvdXAncyB2b2x1bWUuXG4gICAgICAgIGlmIChpc0dyb3VwKSB7XG4gICAgICAgICAgc2VsZi5fdm9sdW1lID0gdm9sO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gV2hlbiB0aGUgZmFkZSBpcyBjb21wbGV0ZSwgc3RvcCBpdCBhbmQgZmlyZSBldmVudC5cbiAgICAgICAgaWYgKCh0byA8IGZyb20gJiYgdm9sIDw9IHRvKSB8fCAodG8gPiBmcm9tICYmIHZvbCA+PSB0bykpIHtcbiAgICAgICAgICBjbGVhckludGVydmFsKHNvdW5kLl9pbnRlcnZhbCk7XG4gICAgICAgICAgc291bmQuX2ludGVydmFsID0gbnVsbDtcbiAgICAgICAgICBzb3VuZC5fZmFkZVRvID0gbnVsbDtcbiAgICAgICAgICBzZWxmLnZvbHVtZSh0bywgc291bmQuX2lkKTtcbiAgICAgICAgICBzZWxmLl9lbWl0KCdmYWRlJywgc291bmQuX2lkKTtcbiAgICAgICAgfVxuICAgICAgfSwgc3RlcExlbik7XG4gICAgfSxcblxuICAgIC8qKlxuICAgICAqIEludGVybmFsIG1ldGhvZCB0aGF0IHN0b3BzIHRoZSBjdXJyZW50bHkgcGxheWluZyBmYWRlIHdoZW5cbiAgICAgKiBhIG5ldyBmYWRlIHN0YXJ0cywgdm9sdW1lIGlzIGNoYW5nZWQgb3IgdGhlIHNvdW5kIGlzIHN0b3BwZWQuXG4gICAgICogQHBhcmFtICB7TnVtYmVyfSBpZCBUaGUgc291bmQgaWQuXG4gICAgICogQHJldHVybiB7SG93bH1cbiAgICAgKi9cbiAgICBfc3RvcEZhZGU6IGZ1bmN0aW9uKGlkKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG4gICAgICB2YXIgc291bmQgPSBzZWxmLl9zb3VuZEJ5SWQoaWQpO1xuXG4gICAgICBpZiAoc291bmQgJiYgc291bmQuX2ludGVydmFsKSB7XG4gICAgICAgIGlmIChzZWxmLl93ZWJBdWRpbykge1xuICAgICAgICAgIHNvdW5kLl9ub2RlLmdhaW4uY2FuY2VsU2NoZWR1bGVkVmFsdWVzKEhvd2xlci5jdHguY3VycmVudFRpbWUpO1xuICAgICAgICB9XG5cbiAgICAgICAgY2xlYXJJbnRlcnZhbChzb3VuZC5faW50ZXJ2YWwpO1xuICAgICAgICBzb3VuZC5faW50ZXJ2YWwgPSBudWxsO1xuICAgICAgICBzZWxmLnZvbHVtZShzb3VuZC5fZmFkZVRvLCBpZCk7XG4gICAgICAgIHNvdW5kLl9mYWRlVG8gPSBudWxsO1xuICAgICAgICBzZWxmLl9lbWl0KCdmYWRlJywgaWQpO1xuICAgICAgfVxuXG4gICAgICByZXR1cm4gc2VsZjtcbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogR2V0L3NldCB0aGUgbG9vcCBwYXJhbWV0ZXIgb24gYSBzb3VuZC4gVGhpcyBtZXRob2QgY2FuIG9wdGlvbmFsbHkgdGFrZSAwLCAxIG9yIDIgYXJndW1lbnRzLlxuICAgICAqICAgbG9vcCgpIC0+IFJldHVybnMgdGhlIGdyb3VwJ3MgbG9vcCB2YWx1ZS5cbiAgICAgKiAgIGxvb3AoaWQpIC0+IFJldHVybnMgdGhlIHNvdW5kIGlkJ3MgbG9vcCB2YWx1ZS5cbiAgICAgKiAgIGxvb3AobG9vcCkgLT4gU2V0cyB0aGUgbG9vcCB2YWx1ZSBmb3IgYWxsIHNvdW5kcyBpbiB0aGlzIEhvd2wgZ3JvdXAuXG4gICAgICogICBsb29wKGxvb3AsIGlkKSAtPiBTZXRzIHRoZSBsb29wIHZhbHVlIG9mIHBhc3NlZCBzb3VuZCBpZC5cbiAgICAgKiBAcmV0dXJuIHtIb3dsL0Jvb2xlYW59IFJldHVybnMgc2VsZiBvciBjdXJyZW50IGxvb3AgdmFsdWUuXG4gICAgICovXG4gICAgbG9vcDogZnVuY3Rpb24oKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG4gICAgICB2YXIgYXJncyA9IGFyZ3VtZW50cztcbiAgICAgIHZhciBsb29wLCBpZCwgc291bmQ7XG5cbiAgICAgIC8vIERldGVybWluZSB0aGUgdmFsdWVzIGZvciBsb29wIGFuZCBpZC5cbiAgICAgIGlmIChhcmdzLmxlbmd0aCA9PT0gMCkge1xuICAgICAgICAvLyBSZXR1cm4gdGhlIGdyb3UncyBsb29wIHZhbHVlLlxuICAgICAgICByZXR1cm4gc2VsZi5fbG9vcDtcbiAgICAgIH0gZWxzZSBpZiAoYXJncy5sZW5ndGggPT09IDEpIHtcbiAgICAgICAgaWYgKHR5cGVvZiBhcmdzWzBdID09PSAnYm9vbGVhbicpIHtcbiAgICAgICAgICBsb29wID0gYXJnc1swXTtcbiAgICAgICAgICBzZWxmLl9sb29wID0gbG9vcDtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAvLyBSZXR1cm4gdGhpcyBzb3VuZCdzIGxvb3AgdmFsdWUuXG4gICAgICAgICAgc291bmQgPSBzZWxmLl9zb3VuZEJ5SWQocGFyc2VJbnQoYXJnc1swXSwgMTApKTtcbiAgICAgICAgICByZXR1cm4gc291bmQgPyBzb3VuZC5fbG9vcCA6IGZhbHNlO1xuICAgICAgICB9XG4gICAgICB9IGVsc2UgaWYgKGFyZ3MubGVuZ3RoID09PSAyKSB7XG4gICAgICAgIGxvb3AgPSBhcmdzWzBdO1xuICAgICAgICBpZCA9IHBhcnNlSW50KGFyZ3NbMV0sIDEwKTtcbiAgICAgIH1cblxuICAgICAgLy8gSWYgbm8gaWQgaXMgcGFzc2VkLCBnZXQgYWxsIElEJ3MgdG8gYmUgbG9vcGVkLlxuICAgICAgdmFyIGlkcyA9IHNlbGYuX2dldFNvdW5kSWRzKGlkKTtcbiAgICAgIGZvciAodmFyIGk9MDsgaTxpZHMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgc291bmQgPSBzZWxmLl9zb3VuZEJ5SWQoaWRzW2ldKTtcblxuICAgICAgICBpZiAoc291bmQpIHtcbiAgICAgICAgICBzb3VuZC5fbG9vcCA9IGxvb3A7XG4gICAgICAgICAgaWYgKHNlbGYuX3dlYkF1ZGlvICYmIHNvdW5kLl9ub2RlICYmIHNvdW5kLl9ub2RlLmJ1ZmZlclNvdXJjZSkge1xuICAgICAgICAgICAgc291bmQuX25vZGUuYnVmZmVyU291cmNlLmxvb3AgPSBsb29wO1xuICAgICAgICAgICAgaWYgKGxvb3ApIHtcbiAgICAgICAgICAgICAgc291bmQuX25vZGUuYnVmZmVyU291cmNlLmxvb3BTdGFydCA9IHNvdW5kLl9zdGFydCB8fCAwO1xuICAgICAgICAgICAgICBzb3VuZC5fbm9kZS5idWZmZXJTb3VyY2UubG9vcEVuZCA9IHNvdW5kLl9zdG9wO1xuXG4gICAgICAgICAgICAgIC8vIElmIHBsYXlpbmcsIHJlc3RhcnQgcGxheWJhY2sgdG8gZW5zdXJlIGxvb3BpbmcgdXBkYXRlcy5cbiAgICAgICAgICAgICAgaWYgKHNlbGYucGxheWluZyhpZHNbaV0pKSB7XG4gICAgICAgICAgICAgICAgc2VsZi5wYXVzZShpZHNbaV0sIHRydWUpO1xuICAgICAgICAgICAgICAgIHNlbGYucGxheShpZHNbaV0sIHRydWUpO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIHJldHVybiBzZWxmO1xuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBHZXQvc2V0IHRoZSBwbGF5YmFjayByYXRlIG9mIGEgc291bmQuIFRoaXMgbWV0aG9kIGNhbiBvcHRpb25hbGx5IHRha2UgMCwgMSBvciAyIGFyZ3VtZW50cy5cbiAgICAgKiAgIHJhdGUoKSAtPiBSZXR1cm5zIHRoZSBmaXJzdCBzb3VuZCBub2RlJ3MgY3VycmVudCBwbGF5YmFjayByYXRlLlxuICAgICAqICAgcmF0ZShpZCkgLT4gUmV0dXJucyB0aGUgc291bmQgaWQncyBjdXJyZW50IHBsYXliYWNrIHJhdGUuXG4gICAgICogICByYXRlKHJhdGUpIC0+IFNldHMgdGhlIHBsYXliYWNrIHJhdGUgb2YgYWxsIHNvdW5kcyBpbiB0aGlzIEhvd2wgZ3JvdXAuXG4gICAgICogICByYXRlKHJhdGUsIGlkKSAtPiBTZXRzIHRoZSBwbGF5YmFjayByYXRlIG9mIHBhc3NlZCBzb3VuZCBpZC5cbiAgICAgKiBAcmV0dXJuIHtIb3dsL051bWJlcn0gUmV0dXJucyBzZWxmIG9yIHRoZSBjdXJyZW50IHBsYXliYWNrIHJhdGUuXG4gICAgICovXG4gICAgcmF0ZTogZnVuY3Rpb24oKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG4gICAgICB2YXIgYXJncyA9IGFyZ3VtZW50cztcbiAgICAgIHZhciByYXRlLCBpZDtcblxuICAgICAgLy8gRGV0ZXJtaW5lIHRoZSB2YWx1ZXMgYmFzZWQgb24gYXJndW1lbnRzLlxuICAgICAgaWYgKGFyZ3MubGVuZ3RoID09PSAwKSB7XG4gICAgICAgIC8vIFdlIHdpbGwgc2ltcGx5IHJldHVybiB0aGUgY3VycmVudCByYXRlIG9mIHRoZSBmaXJzdCBub2RlLlxuICAgICAgICBpZCA9IHNlbGYuX3NvdW5kc1swXS5faWQ7XG4gICAgICB9IGVsc2UgaWYgKGFyZ3MubGVuZ3RoID09PSAxKSB7XG4gICAgICAgIC8vIEZpcnN0IGNoZWNrIGlmIHRoaXMgaXMgYW4gSUQsIGFuZCBpZiBub3QsIGFzc3VtZSBpdCBpcyBhIG5ldyByYXRlIHZhbHVlLlxuICAgICAgICB2YXIgaWRzID0gc2VsZi5fZ2V0U291bmRJZHMoKTtcbiAgICAgICAgdmFyIGluZGV4ID0gaWRzLmluZGV4T2YoYXJnc1swXSk7XG4gICAgICAgIGlmIChpbmRleCA+PSAwKSB7XG4gICAgICAgICAgaWQgPSBwYXJzZUludChhcmdzWzBdLCAxMCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgcmF0ZSA9IHBhcnNlRmxvYXQoYXJnc1swXSk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSBpZiAoYXJncy5sZW5ndGggPT09IDIpIHtcbiAgICAgICAgcmF0ZSA9IHBhcnNlRmxvYXQoYXJnc1swXSk7XG4gICAgICAgIGlkID0gcGFyc2VJbnQoYXJnc1sxXSwgMTApO1xuICAgICAgfVxuXG4gICAgICAvLyBVcGRhdGUgdGhlIHBsYXliYWNrIHJhdGUgb3IgcmV0dXJuIHRoZSBjdXJyZW50IHZhbHVlLlxuICAgICAgdmFyIHNvdW5kO1xuICAgICAgaWYgKHR5cGVvZiByYXRlID09PSAnbnVtYmVyJykge1xuICAgICAgICAvLyBJZiB0aGUgc291bmQgaGFzbid0IGxvYWRlZCwgYWRkIGl0IHRvIHRoZSBsb2FkIHF1ZXVlIHRvIGNoYW5nZSBwbGF5YmFjayByYXRlIHdoZW4gY2FwYWJsZS5cbiAgICAgICAgaWYgKHNlbGYuX3N0YXRlICE9PSAnbG9hZGVkJyB8fCBzZWxmLl9wbGF5TG9jaykge1xuICAgICAgICAgIHNlbGYuX3F1ZXVlLnB1c2goe1xuICAgICAgICAgICAgZXZlbnQ6ICdyYXRlJyxcbiAgICAgICAgICAgIGFjdGlvbjogZnVuY3Rpb24oKSB7XG4gICAgICAgICAgICAgIHNlbGYucmF0ZS5hcHBseShzZWxmLCBhcmdzKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9KTtcblxuICAgICAgICAgIHJldHVybiBzZWxmO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gU2V0IHRoZSBncm91cCByYXRlLlxuICAgICAgICBpZiAodHlwZW9mIGlkID09PSAndW5kZWZpbmVkJykge1xuICAgICAgICAgIHNlbGYuX3JhdGUgPSByYXRlO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gVXBkYXRlIG9uZSBvciBhbGwgdm9sdW1lcy5cbiAgICAgICAgaWQgPSBzZWxmLl9nZXRTb3VuZElkcyhpZCk7XG4gICAgICAgIGZvciAodmFyIGk9MDsgaTxpZC5sZW5ndGg7IGkrKykge1xuICAgICAgICAgIC8vIEdldCB0aGUgc291bmQuXG4gICAgICAgICAgc291bmQgPSBzZWxmLl9zb3VuZEJ5SWQoaWRbaV0pO1xuXG4gICAgICAgICAgaWYgKHNvdW5kKSB7XG4gICAgICAgICAgICAvLyBLZWVwIHRyYWNrIG9mIG91ciBwb3NpdGlvbiB3aGVuIHRoZSByYXRlIGNoYW5nZWQgYW5kIHVwZGF0ZSB0aGUgcGxheWJhY2tcbiAgICAgICAgICAgIC8vIHN0YXJ0IHBvc2l0aW9uIHNvIHdlIGNhbiBwcm9wZXJseSBhZGp1c3QgdGhlIHNlZWsgcG9zaXRpb24gZm9yIHRpbWUgZWxhcHNlZC5cbiAgICAgICAgICAgIGlmIChzZWxmLnBsYXlpbmcoaWRbaV0pKSB7XG4gICAgICAgICAgICAgIHNvdW5kLl9yYXRlU2VlayA9IHNlbGYuc2VlayhpZFtpXSk7XG4gICAgICAgICAgICAgIHNvdW5kLl9wbGF5U3RhcnQgPSBzZWxmLl93ZWJBdWRpbyA/IEhvd2xlci5jdHguY3VycmVudFRpbWUgOiBzb3VuZC5fcGxheVN0YXJ0O1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgc291bmQuX3JhdGUgPSByYXRlO1xuXG4gICAgICAgICAgICAvLyBDaGFuZ2UgdGhlIHBsYXliYWNrIHJhdGUuXG4gICAgICAgICAgICBpZiAoc2VsZi5fd2ViQXVkaW8gJiYgc291bmQuX25vZGUgJiYgc291bmQuX25vZGUuYnVmZmVyU291cmNlKSB7XG4gICAgICAgICAgICAgIHNvdW5kLl9ub2RlLmJ1ZmZlclNvdXJjZS5wbGF5YmFja1JhdGUuc2V0VmFsdWVBdFRpbWUocmF0ZSwgSG93bGVyLmN0eC5jdXJyZW50VGltZSk7XG4gICAgICAgICAgICB9IGVsc2UgaWYgKHNvdW5kLl9ub2RlKSB7XG4gICAgICAgICAgICAgIHNvdW5kLl9ub2RlLnBsYXliYWNrUmF0ZSA9IHJhdGU7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIC8vIFJlc2V0IHRoZSB0aW1lcnMuXG4gICAgICAgICAgICB2YXIgc2VlayA9IHNlbGYuc2VlayhpZFtpXSk7XG4gICAgICAgICAgICB2YXIgZHVyYXRpb24gPSAoKHNlbGYuX3Nwcml0ZVtzb3VuZC5fc3ByaXRlXVswXSArIHNlbGYuX3Nwcml0ZVtzb3VuZC5fc3ByaXRlXVsxXSkgLyAxMDAwKSAtIHNlZWs7XG4gICAgICAgICAgICB2YXIgdGltZW91dCA9IChkdXJhdGlvbiAqIDEwMDApIC8gTWF0aC5hYnMoc291bmQuX3JhdGUpO1xuXG4gICAgICAgICAgICAvLyBTdGFydCBhIG5ldyBlbmQgdGltZXIgaWYgc291bmQgaXMgYWxyZWFkeSBwbGF5aW5nLlxuICAgICAgICAgICAgaWYgKHNlbGYuX2VuZFRpbWVyc1tpZFtpXV0gfHwgIXNvdW5kLl9wYXVzZWQpIHtcbiAgICAgICAgICAgICAgc2VsZi5fY2xlYXJUaW1lcihpZFtpXSk7XG4gICAgICAgICAgICAgIHNlbGYuX2VuZFRpbWVyc1tpZFtpXV0gPSBzZXRUaW1lb3V0KHNlbGYuX2VuZGVkLmJpbmQoc2VsZiwgc291bmQpLCB0aW1lb3V0KTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgc2VsZi5fZW1pdCgncmF0ZScsIHNvdW5kLl9pZCk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBzb3VuZCA9IHNlbGYuX3NvdW5kQnlJZChpZCk7XG4gICAgICAgIHJldHVybiBzb3VuZCA/IHNvdW5kLl9yYXRlIDogc2VsZi5fcmF0ZTtcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHNlbGY7XG4gICAgfSxcblxuICAgIC8qKlxuICAgICAqIEdldC9zZXQgdGhlIHNlZWsgcG9zaXRpb24gb2YgYSBzb3VuZC4gVGhpcyBtZXRob2QgY2FuIG9wdGlvbmFsbHkgdGFrZSAwLCAxIG9yIDIgYXJndW1lbnRzLlxuICAgICAqICAgc2VlaygpIC0+IFJldHVybnMgdGhlIGZpcnN0IHNvdW5kIG5vZGUncyBjdXJyZW50IHNlZWsgcG9zaXRpb24uXG4gICAgICogICBzZWVrKGlkKSAtPiBSZXR1cm5zIHRoZSBzb3VuZCBpZCdzIGN1cnJlbnQgc2VlayBwb3NpdGlvbi5cbiAgICAgKiAgIHNlZWsoc2VlaykgLT4gU2V0cyB0aGUgc2VlayBwb3NpdGlvbiBvZiB0aGUgZmlyc3Qgc291bmQgbm9kZS5cbiAgICAgKiAgIHNlZWsoc2VlaywgaWQpIC0+IFNldHMgdGhlIHNlZWsgcG9zaXRpb24gb2YgcGFzc2VkIHNvdW5kIGlkLlxuICAgICAqIEByZXR1cm4ge0hvd2wvTnVtYmVyfSBSZXR1cm5zIHNlbGYgb3IgdGhlIGN1cnJlbnQgc2VlayBwb3NpdGlvbi5cbiAgICAgKi9cbiAgICBzZWVrOiBmdW5jdGlvbigpIHtcbiAgICAgIHZhciBzZWxmID0gdGhpcztcbiAgICAgIHZhciBhcmdzID0gYXJndW1lbnRzO1xuICAgICAgdmFyIHNlZWssIGlkO1xuXG4gICAgICAvLyBEZXRlcm1pbmUgdGhlIHZhbHVlcyBiYXNlZCBvbiBhcmd1bWVudHMuXG4gICAgICBpZiAoYXJncy5sZW5ndGggPT09IDApIHtcbiAgICAgICAgLy8gV2Ugd2lsbCBzaW1wbHkgcmV0dXJuIHRoZSBjdXJyZW50IHBvc2l0aW9uIG9mIHRoZSBmaXJzdCBub2RlLlxuICAgICAgICBpZiAoc2VsZi5fc291bmRzLmxlbmd0aCkge1xuICAgICAgICAgIGlkID0gc2VsZi5fc291bmRzWzBdLl9pZDtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIGlmIChhcmdzLmxlbmd0aCA9PT0gMSkge1xuICAgICAgICAvLyBGaXJzdCBjaGVjayBpZiB0aGlzIGlzIGFuIElELCBhbmQgaWYgbm90LCBhc3N1bWUgaXQgaXMgYSBuZXcgc2VlayBwb3NpdGlvbi5cbiAgICAgICAgdmFyIGlkcyA9IHNlbGYuX2dldFNvdW5kSWRzKCk7XG4gICAgICAgIHZhciBpbmRleCA9IGlkcy5pbmRleE9mKGFyZ3NbMF0pO1xuICAgICAgICBpZiAoaW5kZXggPj0gMCkge1xuICAgICAgICAgIGlkID0gcGFyc2VJbnQoYXJnc1swXSwgMTApO1xuICAgICAgICB9IGVsc2UgaWYgKHNlbGYuX3NvdW5kcy5sZW5ndGgpIHtcbiAgICAgICAgICBpZCA9IHNlbGYuX3NvdW5kc1swXS5faWQ7XG4gICAgICAgICAgc2VlayA9IHBhcnNlRmxvYXQoYXJnc1swXSk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSBpZiAoYXJncy5sZW5ndGggPT09IDIpIHtcbiAgICAgICAgc2VlayA9IHBhcnNlRmxvYXQoYXJnc1swXSk7XG4gICAgICAgIGlkID0gcGFyc2VJbnQoYXJnc1sxXSwgMTApO1xuICAgICAgfVxuXG4gICAgICAvLyBJZiB0aGVyZSBpcyBubyBJRCwgYmFpbCBvdXQuXG4gICAgICBpZiAodHlwZW9mIGlkID09PSAndW5kZWZpbmVkJykge1xuICAgICAgICByZXR1cm4gMDtcbiAgICAgIH1cblxuICAgICAgLy8gSWYgdGhlIHNvdW5kIGhhc24ndCBsb2FkZWQsIGFkZCBpdCB0byB0aGUgbG9hZCBxdWV1ZSB0byBzZWVrIHdoZW4gY2FwYWJsZS5cbiAgICAgIGlmICh0eXBlb2Ygc2VlayA9PT0gJ251bWJlcicgJiYgKHNlbGYuX3N0YXRlICE9PSAnbG9hZGVkJyB8fCBzZWxmLl9wbGF5TG9jaykpIHtcbiAgICAgICAgc2VsZi5fcXVldWUucHVzaCh7XG4gICAgICAgICAgZXZlbnQ6ICdzZWVrJyxcbiAgICAgICAgICBhY3Rpb246IGZ1bmN0aW9uKCkge1xuICAgICAgICAgICAgc2VsZi5zZWVrLmFwcGx5KHNlbGYsIGFyZ3MpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSk7XG5cbiAgICAgICAgcmV0dXJuIHNlbGY7XG4gICAgICB9XG5cbiAgICAgIC8vIEdldCB0aGUgc291bmQuXG4gICAgICB2YXIgc291bmQgPSBzZWxmLl9zb3VuZEJ5SWQoaWQpO1xuXG4gICAgICBpZiAoc291bmQpIHtcbiAgICAgICAgaWYgKHR5cGVvZiBzZWVrID09PSAnbnVtYmVyJyAmJiBzZWVrID49IDApIHtcbiAgICAgICAgICAvLyBQYXVzZSB0aGUgc291bmQgYW5kIHVwZGF0ZSBwb3NpdGlvbiBmb3IgcmVzdGFydGluZyBwbGF5YmFjay5cbiAgICAgICAgICB2YXIgcGxheWluZyA9IHNlbGYucGxheWluZyhpZCk7XG4gICAgICAgICAgaWYgKHBsYXlpbmcpIHtcbiAgICAgICAgICAgIHNlbGYucGF1c2UoaWQsIHRydWUpO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIC8vIE1vdmUgdGhlIHBvc2l0aW9uIG9mIHRoZSB0cmFjayBhbmQgY2FuY2VsIHRpbWVyLlxuICAgICAgICAgIHNvdW5kLl9zZWVrID0gc2VlaztcbiAgICAgICAgICBzb3VuZC5fZW5kZWQgPSBmYWxzZTtcbiAgICAgICAgICBzZWxmLl9jbGVhclRpbWVyKGlkKTtcblxuICAgICAgICAgIC8vIFVwZGF0ZSB0aGUgc2VlayBwb3NpdGlvbiBmb3IgSFRNTDUgQXVkaW8uXG4gICAgICAgICAgaWYgKCFzZWxmLl93ZWJBdWRpbyAmJiBzb3VuZC5fbm9kZSAmJiAhaXNOYU4oc291bmQuX25vZGUuZHVyYXRpb24pKSB7XG4gICAgICAgICAgICBzb3VuZC5fbm9kZS5jdXJyZW50VGltZSA9IHNlZWs7XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgLy8gU2VlayBhbmQgZW1pdCB3aGVuIHJlYWR5LlxuICAgICAgICAgIHZhciBzZWVrQW5kRW1pdCA9IGZ1bmN0aW9uKCkge1xuICAgICAgICAgICAgLy8gUmVzdGFydCB0aGUgcGxheWJhY2sgaWYgdGhlIHNvdW5kIHdhcyBwbGF5aW5nLlxuICAgICAgICAgICAgaWYgKHBsYXlpbmcpIHtcbiAgICAgICAgICAgICAgc2VsZi5wbGF5KGlkLCB0cnVlKTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgc2VsZi5fZW1pdCgnc2VlaycsIGlkKTtcbiAgICAgICAgICB9O1xuXG4gICAgICAgICAgLy8gV2FpdCBmb3IgdGhlIHBsYXkgbG9jayB0byBiZSB1bnNldCBiZWZvcmUgZW1pdHRpbmcgKEhUTUw1IEF1ZGlvKS5cbiAgICAgICAgICBpZiAocGxheWluZyAmJiAhc2VsZi5fd2ViQXVkaW8pIHtcbiAgICAgICAgICAgIHZhciBlbWl0U2VlayA9IGZ1bmN0aW9uKCkge1xuICAgICAgICAgICAgICBpZiAoIXNlbGYuX3BsYXlMb2NrKSB7XG4gICAgICAgICAgICAgICAgc2Vla0FuZEVtaXQoKTtcbiAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICBzZXRUaW1lb3V0KGVtaXRTZWVrLCAwKTtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfTtcbiAgICAgICAgICAgIHNldFRpbWVvdXQoZW1pdFNlZWssIDApO1xuICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBzZWVrQW5kRW1pdCgpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBpZiAoc2VsZi5fd2ViQXVkaW8pIHtcbiAgICAgICAgICAgIHZhciByZWFsVGltZSA9IHNlbGYucGxheWluZyhpZCkgPyBIb3dsZXIuY3R4LmN1cnJlbnRUaW1lIC0gc291bmQuX3BsYXlTdGFydCA6IDA7XG4gICAgICAgICAgICB2YXIgcmF0ZVNlZWsgPSBzb3VuZC5fcmF0ZVNlZWsgPyBzb3VuZC5fcmF0ZVNlZWsgLSBzb3VuZC5fc2VlayA6IDA7XG4gICAgICAgICAgICByZXR1cm4gc291bmQuX3NlZWsgKyAocmF0ZVNlZWsgKyByZWFsVGltZSAqIE1hdGguYWJzKHNvdW5kLl9yYXRlKSk7XG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHJldHVybiBzb3VuZC5fbm9kZS5jdXJyZW50VGltZTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHNlbGY7XG4gICAgfSxcblxuICAgIC8qKlxuICAgICAqIENoZWNrIGlmIGEgc3BlY2lmaWMgc291bmQgaXMgY3VycmVudGx5IHBsYXlpbmcgb3Igbm90IChpZiBpZCBpcyBwcm92aWRlZCksIG9yIGNoZWNrIGlmIGF0IGxlYXN0IG9uZSBvZiB0aGUgc291bmRzIGluIHRoZSBncm91cCBpcyBwbGF5aW5nIG9yIG5vdC5cbiAgICAgKiBAcGFyYW0gIHtOdW1iZXJ9ICBpZCBUaGUgc291bmQgaWQgdG8gY2hlY2suIElmIG5vbmUgaXMgcGFzc2VkLCB0aGUgd2hvbGUgc291bmQgZ3JvdXAgaXMgY2hlY2tlZC5cbiAgICAgKiBAcmV0dXJuIHtCb29sZWFufSBUcnVlIGlmIHBsYXlpbmcgYW5kIGZhbHNlIGlmIG5vdC5cbiAgICAgKi9cbiAgICBwbGF5aW5nOiBmdW5jdGlvbihpZCkge1xuICAgICAgdmFyIHNlbGYgPSB0aGlzO1xuXG4gICAgICAvLyBDaGVjayB0aGUgcGFzc2VkIHNvdW5kIElEIChpZiBhbnkpLlxuICAgICAgaWYgKHR5cGVvZiBpZCA9PT0gJ251bWJlcicpIHtcbiAgICAgICAgdmFyIHNvdW5kID0gc2VsZi5fc291bmRCeUlkKGlkKTtcbiAgICAgICAgcmV0dXJuIHNvdW5kID8gIXNvdW5kLl9wYXVzZWQgOiBmYWxzZTtcbiAgICAgIH1cblxuICAgICAgLy8gT3RoZXJ3aXNlLCBsb29wIHRocm91Z2ggYWxsIHNvdW5kcyBhbmQgY2hlY2sgaWYgYW55IGFyZSBwbGF5aW5nLlxuICAgICAgZm9yICh2YXIgaT0wOyBpPHNlbGYuX3NvdW5kcy5sZW5ndGg7IGkrKykge1xuICAgICAgICBpZiAoIXNlbGYuX3NvdW5kc1tpXS5fcGF1c2VkKSB7XG4gICAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBHZXQgdGhlIGR1cmF0aW9uIG9mIHRoaXMgc291bmQuIFBhc3NpbmcgYSBzb3VuZCBpZCB3aWxsIHJldHVybiB0aGUgc3ByaXRlIGR1cmF0aW9uLlxuICAgICAqIEBwYXJhbSAge051bWJlcn0gaWQgVGhlIHNvdW5kIGlkIHRvIGNoZWNrLiBJZiBub25lIGlzIHBhc3NlZCwgcmV0dXJuIGZ1bGwgc291cmNlIGR1cmF0aW9uLlxuICAgICAqIEByZXR1cm4ge051bWJlcn0gQXVkaW8gZHVyYXRpb24gaW4gc2Vjb25kcy5cbiAgICAgKi9cbiAgICBkdXJhdGlvbjogZnVuY3Rpb24oaWQpIHtcbiAgICAgIHZhciBzZWxmID0gdGhpcztcbiAgICAgIHZhciBkdXJhdGlvbiA9IHNlbGYuX2R1cmF0aW9uO1xuXG4gICAgICAvLyBJZiB3ZSBwYXNzIGFuIElELCBnZXQgdGhlIHNvdW5kIGFuZCByZXR1cm4gdGhlIHNwcml0ZSBsZW5ndGguXG4gICAgICB2YXIgc291bmQgPSBzZWxmLl9zb3VuZEJ5SWQoaWQpO1xuICAgICAgaWYgKHNvdW5kKSB7XG4gICAgICAgIGR1cmF0aW9uID0gc2VsZi5fc3ByaXRlW3NvdW5kLl9zcHJpdGVdWzFdIC8gMTAwMDtcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIGR1cmF0aW9uO1xuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBSZXR1cm5zIHRoZSBjdXJyZW50IGxvYWRlZCBzdGF0ZSBvZiB0aGlzIEhvd2wuXG4gICAgICogQHJldHVybiB7U3RyaW5nfSAndW5sb2FkZWQnLCAnbG9hZGluZycsICdsb2FkZWQnXG4gICAgICovXG4gICAgc3RhdGU6IGZ1bmN0aW9uKCkge1xuICAgICAgcmV0dXJuIHRoaXMuX3N0YXRlO1xuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBVbmxvYWQgYW5kIGRlc3Ryb3kgdGhlIGN1cnJlbnQgSG93bCBvYmplY3QuXG4gICAgICogVGhpcyB3aWxsIGltbWVkaWF0ZWx5IHN0b3AgYWxsIHNvdW5kIGluc3RhbmNlcyBhdHRhY2hlZCB0byB0aGlzIGdyb3VwLlxuICAgICAqL1xuICAgIHVubG9hZDogZnVuY3Rpb24oKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG5cbiAgICAgIC8vIFN0b3AgcGxheWluZyBhbnkgYWN0aXZlIHNvdW5kcy5cbiAgICAgIHZhciBzb3VuZHMgPSBzZWxmLl9zb3VuZHM7XG4gICAgICBmb3IgKHZhciBpPTA7IGk8c291bmRzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgIC8vIFN0b3AgdGhlIHNvdW5kIGlmIGl0IGlzIGN1cnJlbnRseSBwbGF5aW5nLlxuICAgICAgICBpZiAoIXNvdW5kc1tpXS5fcGF1c2VkKSB7XG4gICAgICAgICAgc2VsZi5zdG9wKHNvdW5kc1tpXS5faWQpO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gUmVtb3ZlIHRoZSBzb3VyY2Ugb3IgZGlzY29ubmVjdC5cbiAgICAgICAgaWYgKCFzZWxmLl93ZWJBdWRpbykge1xuICAgICAgICAgIC8vIFNldCB0aGUgc291cmNlIHRvIDAtc2Vjb25kIHNpbGVuY2UgdG8gc3RvcCBhbnkgZG93bmxvYWRpbmcgKGV4Y2VwdCBpbiBJRSkuXG4gICAgICAgICAgc2VsZi5fY2xlYXJTb3VuZChzb3VuZHNbaV0uX25vZGUpO1xuXG4gICAgICAgICAgLy8gUmVtb3ZlIGFueSBldmVudCBsaXN0ZW5lcnMuXG4gICAgICAgICAgc291bmRzW2ldLl9ub2RlLnJlbW92ZUV2ZW50TGlzdGVuZXIoJ2Vycm9yJywgc291bmRzW2ldLl9lcnJvckZuLCBmYWxzZSk7XG4gICAgICAgICAgc291bmRzW2ldLl9ub2RlLnJlbW92ZUV2ZW50TGlzdGVuZXIoSG93bGVyLl9jYW5QbGF5RXZlbnQsIHNvdW5kc1tpXS5fbG9hZEZuLCBmYWxzZSk7XG4gICAgICAgICAgc291bmRzW2ldLl9ub2RlLnJlbW92ZUV2ZW50TGlzdGVuZXIoJ2VuZGVkJywgc291bmRzW2ldLl9lbmRGbiwgZmFsc2UpO1xuXG4gICAgICAgICAgLy8gUmVsZWFzZSB0aGUgQXVkaW8gb2JqZWN0IGJhY2sgdG8gdGhlIHBvb2wuXG4gICAgICAgICAgSG93bGVyLl9yZWxlYXNlSHRtbDVBdWRpbyhzb3VuZHNbaV0uX25vZGUpO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gRW1wdHkgb3V0IGFsbCBvZiB0aGUgbm9kZXMuXG4gICAgICAgIGRlbGV0ZSBzb3VuZHNbaV0uX25vZGU7XG5cbiAgICAgICAgLy8gTWFrZSBzdXJlIGFsbCB0aW1lcnMgYXJlIGNsZWFyZWQgb3V0LlxuICAgICAgICBzZWxmLl9jbGVhclRpbWVyKHNvdW5kc1tpXS5faWQpO1xuICAgICAgfVxuXG4gICAgICAvLyBSZW1vdmUgdGhlIHJlZmVyZW5jZXMgaW4gdGhlIGdsb2JhbCBIb3dsZXIgb2JqZWN0LlxuICAgICAgdmFyIGluZGV4ID0gSG93bGVyLl9ob3dscy5pbmRleE9mKHNlbGYpO1xuICAgICAgaWYgKGluZGV4ID49IDApIHtcbiAgICAgICAgSG93bGVyLl9ob3dscy5zcGxpY2UoaW5kZXgsIDEpO1xuICAgICAgfVxuXG4gICAgICAvLyBEZWxldGUgdGhpcyBzb3VuZCBmcm9tIHRoZSBjYWNoZSAoaWYgbm8gb3RoZXIgSG93bCBpcyB1c2luZyBpdCkuXG4gICAgICB2YXIgcmVtQ2FjaGUgPSB0cnVlO1xuICAgICAgZm9yIChpPTA7IGk8SG93bGVyLl9ob3dscy5sZW5ndGg7IGkrKykge1xuICAgICAgICBpZiAoSG93bGVyLl9ob3dsc1tpXS5fc3JjID09PSBzZWxmLl9zcmMgfHwgc2VsZi5fc3JjLmluZGV4T2YoSG93bGVyLl9ob3dsc1tpXS5fc3JjKSA+PSAwKSB7XG4gICAgICAgICAgcmVtQ2FjaGUgPSBmYWxzZTtcbiAgICAgICAgICBicmVhaztcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICBpZiAoY2FjaGUgJiYgcmVtQ2FjaGUpIHtcbiAgICAgICAgZGVsZXRlIGNhY2hlW3NlbGYuX3NyY107XG4gICAgICB9XG5cbiAgICAgIC8vIENsZWFyIGdsb2JhbCBlcnJvcnMuXG4gICAgICBIb3dsZXIubm9BdWRpbyA9IGZhbHNlO1xuXG4gICAgICAvLyBDbGVhciBvdXQgYHNlbGZgLlxuICAgICAgc2VsZi5fc3RhdGUgPSAndW5sb2FkZWQnO1xuICAgICAgc2VsZi5fc291bmRzID0gW107XG4gICAgICBzZWxmID0gbnVsbDtcblxuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfSxcblxuICAgIC8qKlxuICAgICAqIExpc3RlbiB0byBhIGN1c3RvbSBldmVudC5cbiAgICAgKiBAcGFyYW0gIHtTdHJpbmd9ICAgZXZlbnQgRXZlbnQgbmFtZS5cbiAgICAgKiBAcGFyYW0gIHtGdW5jdGlvbn0gZm4gICAgTGlzdGVuZXIgdG8gY2FsbC5cbiAgICAgKiBAcGFyYW0gIHtOdW1iZXJ9ICAgaWQgICAgKG9wdGlvbmFsKSBPbmx5IGxpc3RlbiB0byBldmVudHMgZm9yIHRoaXMgc291bmQuXG4gICAgICogQHBhcmFtICB7TnVtYmVyfSAgIG9uY2UgIChJTlRFUk5BTCkgTWFya3MgZXZlbnQgdG8gZmlyZSBvbmx5IG9uY2UuXG4gICAgICogQHJldHVybiB7SG93bH1cbiAgICAgKi9cbiAgICBvbjogZnVuY3Rpb24oZXZlbnQsIGZuLCBpZCwgb25jZSkge1xuICAgICAgdmFyIHNlbGYgPSB0aGlzO1xuICAgICAgdmFyIGV2ZW50cyA9IHNlbGZbJ19vbicgKyBldmVudF07XG5cbiAgICAgIGlmICh0eXBlb2YgZm4gPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgZXZlbnRzLnB1c2gob25jZSA/IHtpZDogaWQsIGZuOiBmbiwgb25jZTogb25jZX0gOiB7aWQ6IGlkLCBmbjogZm59KTtcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHNlbGY7XG4gICAgfSxcblxuICAgIC8qKlxuICAgICAqIFJlbW92ZSBhIGN1c3RvbSBldmVudC4gQ2FsbCB3aXRob3V0IHBhcmFtZXRlcnMgdG8gcmVtb3ZlIGFsbCBldmVudHMuXG4gICAgICogQHBhcmFtICB7U3RyaW5nfSAgIGV2ZW50IEV2ZW50IG5hbWUuXG4gICAgICogQHBhcmFtICB7RnVuY3Rpb259IGZuICAgIExpc3RlbmVyIHRvIHJlbW92ZS4gTGVhdmUgZW1wdHkgdG8gcmVtb3ZlIGFsbC5cbiAgICAgKiBAcGFyYW0gIHtOdW1iZXJ9ICAgaWQgICAgKG9wdGlvbmFsKSBPbmx5IHJlbW92ZSBldmVudHMgZm9yIHRoaXMgc291bmQuXG4gICAgICogQHJldHVybiB7SG93bH1cbiAgICAgKi9cbiAgICBvZmY6IGZ1bmN0aW9uKGV2ZW50LCBmbiwgaWQpIHtcbiAgICAgIHZhciBzZWxmID0gdGhpcztcbiAgICAgIHZhciBldmVudHMgPSBzZWxmWydfb24nICsgZXZlbnRdO1xuICAgICAgdmFyIGkgPSAwO1xuXG4gICAgICAvLyBBbGxvdyBwYXNzaW5nIGp1c3QgYW4gZXZlbnQgYW5kIElELlxuICAgICAgaWYgKHR5cGVvZiBmbiA9PT0gJ251bWJlcicpIHtcbiAgICAgICAgaWQgPSBmbjtcbiAgICAgICAgZm4gPSBudWxsO1xuICAgICAgfVxuXG4gICAgICBpZiAoZm4gfHwgaWQpIHtcbiAgICAgICAgLy8gTG9vcCB0aHJvdWdoIGV2ZW50IHN0b3JlIGFuZCByZW1vdmUgdGhlIHBhc3NlZCBmdW5jdGlvbi5cbiAgICAgICAgZm9yIChpPTA7IGk8ZXZlbnRzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgICAgdmFyIGlzSWQgPSAoaWQgPT09IGV2ZW50c1tpXS5pZCk7XG4gICAgICAgICAgaWYgKGZuID09PSBldmVudHNbaV0uZm4gJiYgaXNJZCB8fCAhZm4gJiYgaXNJZCkge1xuICAgICAgICAgICAgZXZlbnRzLnNwbGljZShpLCAxKTtcbiAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfSBlbHNlIGlmIChldmVudCkge1xuICAgICAgICAvLyBDbGVhciBvdXQgYWxsIGV2ZW50cyBvZiB0aGlzIHR5cGUuXG4gICAgICAgIHNlbGZbJ19vbicgKyBldmVudF0gPSBbXTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIC8vIENsZWFyIG91dCBhbGwgZXZlbnRzIG9mIGV2ZXJ5IHR5cGUuXG4gICAgICAgIHZhciBrZXlzID0gT2JqZWN0LmtleXMoc2VsZik7XG4gICAgICAgIGZvciAoaT0wOyBpPGtleXMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgICBpZiAoKGtleXNbaV0uaW5kZXhPZignX29uJykgPT09IDApICYmIEFycmF5LmlzQXJyYXkoc2VsZltrZXlzW2ldXSkpIHtcbiAgICAgICAgICAgIHNlbGZba2V5c1tpXV0gPSBbXTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHNlbGY7XG4gICAgfSxcblxuICAgIC8qKlxuICAgICAqIExpc3RlbiB0byBhIGN1c3RvbSBldmVudCBhbmQgcmVtb3ZlIGl0IG9uY2UgZmlyZWQuXG4gICAgICogQHBhcmFtICB7U3RyaW5nfSAgIGV2ZW50IEV2ZW50IG5hbWUuXG4gICAgICogQHBhcmFtICB7RnVuY3Rpb259IGZuICAgIExpc3RlbmVyIHRvIGNhbGwuXG4gICAgICogQHBhcmFtICB7TnVtYmVyfSAgIGlkICAgIChvcHRpb25hbCkgT25seSBsaXN0ZW4gdG8gZXZlbnRzIGZvciB0aGlzIHNvdW5kLlxuICAgICAqIEByZXR1cm4ge0hvd2x9XG4gICAgICovXG4gICAgb25jZTogZnVuY3Rpb24oZXZlbnQsIGZuLCBpZCkge1xuICAgICAgdmFyIHNlbGYgPSB0aGlzO1xuXG4gICAgICAvLyBTZXR1cCB0aGUgZXZlbnQgbGlzdGVuZXIuXG4gICAgICBzZWxmLm9uKGV2ZW50LCBmbiwgaWQsIDEpO1xuXG4gICAgICByZXR1cm4gc2VsZjtcbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogRW1pdCBhbGwgZXZlbnRzIG9mIGEgc3BlY2lmaWMgdHlwZSBhbmQgcGFzcyB0aGUgc291bmQgaWQuXG4gICAgICogQHBhcmFtICB7U3RyaW5nfSBldmVudCBFdmVudCBuYW1lLlxuICAgICAqIEBwYXJhbSAge051bWJlcn0gaWQgICAgU291bmQgSUQuXG4gICAgICogQHBhcmFtICB7TnVtYmVyfSBtc2cgICBNZXNzYWdlIHRvIGdvIHdpdGggZXZlbnQuXG4gICAgICogQHJldHVybiB7SG93bH1cbiAgICAgKi9cbiAgICBfZW1pdDogZnVuY3Rpb24oZXZlbnQsIGlkLCBtc2cpIHtcbiAgICAgIHZhciBzZWxmID0gdGhpcztcbiAgICAgIHZhciBldmVudHMgPSBzZWxmWydfb24nICsgZXZlbnRdO1xuXG4gICAgICAvLyBMb29wIHRocm91Z2ggZXZlbnQgc3RvcmUgYW5kIGZpcmUgYWxsIGZ1bmN0aW9ucy5cbiAgICAgIGZvciAodmFyIGk9ZXZlbnRzLmxlbmd0aC0xOyBpPj0wOyBpLS0pIHtcbiAgICAgICAgLy8gT25seSBmaXJlIHRoZSBsaXN0ZW5lciBpZiB0aGUgY29ycmVjdCBJRCBpcyB1c2VkLlxuICAgICAgICBpZiAoIWV2ZW50c1tpXS5pZCB8fCBldmVudHNbaV0uaWQgPT09IGlkIHx8IGV2ZW50ID09PSAnbG9hZCcpIHtcbiAgICAgICAgICBzZXRUaW1lb3V0KGZ1bmN0aW9uKGZuKSB7XG4gICAgICAgICAgICBmbi5jYWxsKHRoaXMsIGlkLCBtc2cpO1xuICAgICAgICAgIH0uYmluZChzZWxmLCBldmVudHNbaV0uZm4pLCAwKTtcblxuICAgICAgICAgIC8vIElmIHRoaXMgZXZlbnQgd2FzIHNldHVwIHdpdGggYG9uY2VgLCByZW1vdmUgaXQuXG4gICAgICAgICAgaWYgKGV2ZW50c1tpXS5vbmNlKSB7XG4gICAgICAgICAgICBzZWxmLm9mZihldmVudCwgZXZlbnRzW2ldLmZuLCBldmVudHNbaV0uaWQpO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICAvLyBQYXNzIHRoZSBldmVudCB0eXBlIGludG8gbG9hZCBxdWV1ZSBzbyB0aGF0IGl0IGNhbiBjb250aW51ZSBzdGVwcGluZy5cbiAgICAgIHNlbGYuX2xvYWRRdWV1ZShldmVudCk7XG5cbiAgICAgIHJldHVybiBzZWxmO1xuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBRdWV1ZSBvZiBhY3Rpb25zIGluaXRpYXRlZCBiZWZvcmUgdGhlIHNvdW5kIGhhcyBsb2FkZWQuXG4gICAgICogVGhlc2Ugd2lsbCBiZSBjYWxsZWQgaW4gc2VxdWVuY2UsIHdpdGggdGhlIG5leHQgb25seSBmaXJpbmdcbiAgICAgKiBhZnRlciB0aGUgcHJldmlvdXMgaGFzIGZpbmlzaGVkIGV4ZWN1dGluZyAoZXZlbiBpZiBhc3luYyBsaWtlIHBsYXkpLlxuICAgICAqIEByZXR1cm4ge0hvd2x9XG4gICAgICovXG4gICAgX2xvYWRRdWV1ZTogZnVuY3Rpb24oZXZlbnQpIHtcbiAgICAgIHZhciBzZWxmID0gdGhpcztcblxuICAgICAgaWYgKHNlbGYuX3F1ZXVlLmxlbmd0aCA+IDApIHtcbiAgICAgICAgdmFyIHRhc2sgPSBzZWxmLl9xdWV1ZVswXTtcblxuICAgICAgICAvLyBSZW1vdmUgdGhpcyB0YXNrIGlmIGEgbWF0Y2hpbmcgZXZlbnQgd2FzIHBhc3NlZC5cbiAgICAgICAgaWYgKHRhc2suZXZlbnQgPT09IGV2ZW50KSB7XG4gICAgICAgICAgc2VsZi5fcXVldWUuc2hpZnQoKTtcbiAgICAgICAgICBzZWxmLl9sb2FkUXVldWUoKTtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIFJ1biB0aGUgdGFzayBpZiBubyBldmVudCB0eXBlIGlzIHBhc3NlZC5cbiAgICAgICAgaWYgKCFldmVudCkge1xuICAgICAgICAgIHRhc2suYWN0aW9uKCk7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHNlbGY7XG4gICAgfSxcblxuICAgIC8qKlxuICAgICAqIEZpcmVkIHdoZW4gcGxheWJhY2sgZW5kcyBhdCB0aGUgZW5kIG9mIHRoZSBkdXJhdGlvbi5cbiAgICAgKiBAcGFyYW0gIHtTb3VuZH0gc291bmQgVGhlIHNvdW5kIG9iamVjdCB0byB3b3JrIHdpdGguXG4gICAgICogQHJldHVybiB7SG93bH1cbiAgICAgKi9cbiAgICBfZW5kZWQ6IGZ1bmN0aW9uKHNvdW5kKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG4gICAgICB2YXIgc3ByaXRlID0gc291bmQuX3Nwcml0ZTtcblxuICAgICAgLy8gSWYgd2UgYXJlIHVzaW5nIElFIGFuZCB0aGVyZSB3YXMgbmV0d29yayBsYXRlbmN5IHdlIG1heSBiZSBjbGlwcGluZ1xuICAgICAgLy8gYXVkaW8gYmVmb3JlIGl0IGNvbXBsZXRlcyBwbGF5aW5nLiBMZXRzIGNoZWNrIHRoZSBub2RlIHRvIG1ha2Ugc3VyZSBpdFxuICAgICAgLy8gYmVsaWV2ZXMgaXQgaGFzIGNvbXBsZXRlZCwgYmVmb3JlIGVuZGluZyB0aGUgcGxheWJhY2suXG4gICAgICBpZiAoIXNlbGYuX3dlYkF1ZGlvICYmIHNvdW5kLl9ub2RlICYmICFzb3VuZC5fbm9kZS5wYXVzZWQgJiYgIXNvdW5kLl9ub2RlLmVuZGVkICYmIHNvdW5kLl9ub2RlLmN1cnJlbnRUaW1lIDwgc291bmQuX3N0b3ApIHtcbiAgICAgICAgc2V0VGltZW91dChzZWxmLl9lbmRlZC5iaW5kKHNlbGYsIHNvdW5kKSwgMTAwKTtcbiAgICAgICAgcmV0dXJuIHNlbGY7XG4gICAgICB9XG5cbiAgICAgIC8vIFNob3VsZCB0aGlzIHNvdW5kIGxvb3A/XG4gICAgICB2YXIgbG9vcCA9ICEhKHNvdW5kLl9sb29wIHx8IHNlbGYuX3Nwcml0ZVtzcHJpdGVdWzJdKTtcblxuICAgICAgLy8gRmlyZSB0aGUgZW5kZWQgZXZlbnQuXG4gICAgICBzZWxmLl9lbWl0KCdlbmQnLCBzb3VuZC5faWQpO1xuXG4gICAgICAvLyBSZXN0YXJ0IHRoZSBwbGF5YmFjayBmb3IgSFRNTDUgQXVkaW8gbG9vcC5cbiAgICAgIGlmICghc2VsZi5fd2ViQXVkaW8gJiYgbG9vcCkge1xuICAgICAgICBzZWxmLnN0b3Aoc291bmQuX2lkLCB0cnVlKS5wbGF5KHNvdW5kLl9pZCk7XG4gICAgICB9XG5cbiAgICAgIC8vIFJlc3RhcnQgdGhpcyB0aW1lciBpZiBvbiBhIFdlYiBBdWRpbyBsb29wLlxuICAgICAgaWYgKHNlbGYuX3dlYkF1ZGlvICYmIGxvb3ApIHtcbiAgICAgICAgc2VsZi5fZW1pdCgncGxheScsIHNvdW5kLl9pZCk7XG4gICAgICAgIHNvdW5kLl9zZWVrID0gc291bmQuX3N0YXJ0IHx8IDA7XG4gICAgICAgIHNvdW5kLl9yYXRlU2VlayA9IDA7XG4gICAgICAgIHNvdW5kLl9wbGF5U3RhcnQgPSBIb3dsZXIuY3R4LmN1cnJlbnRUaW1lO1xuXG4gICAgICAgIHZhciB0aW1lb3V0ID0gKChzb3VuZC5fc3RvcCAtIHNvdW5kLl9zdGFydCkgKiAxMDAwKSAvIE1hdGguYWJzKHNvdW5kLl9yYXRlKTtcbiAgICAgICAgc2VsZi5fZW5kVGltZXJzW3NvdW5kLl9pZF0gPSBzZXRUaW1lb3V0KHNlbGYuX2VuZGVkLmJpbmQoc2VsZiwgc291bmQpLCB0aW1lb3V0KTtcbiAgICAgIH1cblxuICAgICAgLy8gTWFyayB0aGUgbm9kZSBhcyBwYXVzZWQuXG4gICAgICBpZiAoc2VsZi5fd2ViQXVkaW8gJiYgIWxvb3ApIHtcbiAgICAgICAgc291bmQuX3BhdXNlZCA9IHRydWU7XG4gICAgICAgIHNvdW5kLl9lbmRlZCA9IHRydWU7XG4gICAgICAgIHNvdW5kLl9zZWVrID0gc291bmQuX3N0YXJ0IHx8IDA7XG4gICAgICAgIHNvdW5kLl9yYXRlU2VlayA9IDA7XG4gICAgICAgIHNlbGYuX2NsZWFyVGltZXIoc291bmQuX2lkKTtcblxuICAgICAgICAvLyBDbGVhbiB1cCB0aGUgYnVmZmVyIHNvdXJjZS5cbiAgICAgICAgc2VsZi5fY2xlYW5CdWZmZXIoc291bmQuX25vZGUpO1xuXG4gICAgICAgIC8vIEF0dGVtcHQgdG8gYXV0by1zdXNwZW5kIEF1ZGlvQ29udGV4dCBpZiBubyBzb3VuZHMgYXJlIHN0aWxsIHBsYXlpbmcuXG4gICAgICAgIEhvd2xlci5fYXV0b1N1c3BlbmQoKTtcbiAgICAgIH1cblxuICAgICAgLy8gV2hlbiB1c2luZyBhIHNwcml0ZSwgZW5kIHRoZSB0cmFjay5cbiAgICAgIGlmICghc2VsZi5fd2ViQXVkaW8gJiYgIWxvb3ApIHtcbiAgICAgICAgc2VsZi5zdG9wKHNvdW5kLl9pZCwgdHJ1ZSk7XG4gICAgICB9XG5cbiAgICAgIHJldHVybiBzZWxmO1xuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBDbGVhciB0aGUgZW5kIHRpbWVyIGZvciBhIHNvdW5kIHBsYXliYWNrLlxuICAgICAqIEBwYXJhbSAge051bWJlcn0gaWQgVGhlIHNvdW5kIElELlxuICAgICAqIEByZXR1cm4ge0hvd2x9XG4gICAgICovXG4gICAgX2NsZWFyVGltZXI6IGZ1bmN0aW9uKGlkKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG5cbiAgICAgIGlmIChzZWxmLl9lbmRUaW1lcnNbaWRdKSB7XG4gICAgICAgIC8vIENsZWFyIHRoZSB0aW1lb3V0IG9yIHJlbW92ZSB0aGUgZW5kZWQgbGlzdGVuZXIuXG4gICAgICAgIGlmICh0eXBlb2Ygc2VsZi5fZW5kVGltZXJzW2lkXSAhPT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICAgIGNsZWFyVGltZW91dChzZWxmLl9lbmRUaW1lcnNbaWRdKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICB2YXIgc291bmQgPSBzZWxmLl9zb3VuZEJ5SWQoaWQpO1xuICAgICAgICAgIGlmIChzb3VuZCAmJiBzb3VuZC5fbm9kZSkge1xuICAgICAgICAgICAgc291bmQuX25vZGUucmVtb3ZlRXZlbnRMaXN0ZW5lcignZW5kZWQnLCBzZWxmLl9lbmRUaW1lcnNbaWRdLCBmYWxzZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgZGVsZXRlIHNlbGYuX2VuZFRpbWVyc1tpZF07XG4gICAgICB9XG5cbiAgICAgIHJldHVybiBzZWxmO1xuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBSZXR1cm4gdGhlIHNvdW5kIGlkZW50aWZpZWQgYnkgdGhpcyBJRCwgb3IgcmV0dXJuIG51bGwuXG4gICAgICogQHBhcmFtICB7TnVtYmVyfSBpZCBTb3VuZCBJRFxuICAgICAqIEByZXR1cm4ge09iamVjdH0gICAgU291bmQgb2JqZWN0IG9yIG51bGwuXG4gICAgICovXG4gICAgX3NvdW5kQnlJZDogZnVuY3Rpb24oaWQpIHtcbiAgICAgIHZhciBzZWxmID0gdGhpcztcblxuICAgICAgLy8gTG9vcCB0aHJvdWdoIGFsbCBzb3VuZHMgYW5kIGZpbmQgdGhlIG9uZSB3aXRoIHRoaXMgSUQuXG4gICAgICBmb3IgKHZhciBpPTA7IGk8c2VsZi5fc291bmRzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgIGlmIChpZCA9PT0gc2VsZi5fc291bmRzW2ldLl9pZCkge1xuICAgICAgICAgIHJldHVybiBzZWxmLl9zb3VuZHNbaV07XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfSxcblxuICAgIC8qKlxuICAgICAqIFJldHVybiBhbiBpbmFjdGl2ZSBzb3VuZCBmcm9tIHRoZSBwb29sIG9yIGNyZWF0ZSBhIG5ldyBvbmUuXG4gICAgICogQHJldHVybiB7U291bmR9IFNvdW5kIHBsYXliYWNrIG9iamVjdC5cbiAgICAgKi9cbiAgICBfaW5hY3RpdmVTb3VuZDogZnVuY3Rpb24oKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG5cbiAgICAgIHNlbGYuX2RyYWluKCk7XG5cbiAgICAgIC8vIEZpbmQgdGhlIGZpcnN0IGluYWN0aXZlIG5vZGUgdG8gcmVjeWNsZS5cbiAgICAgIGZvciAodmFyIGk9MDsgaTxzZWxmLl9zb3VuZHMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgaWYgKHNlbGYuX3NvdW5kc1tpXS5fZW5kZWQpIHtcbiAgICAgICAgICByZXR1cm4gc2VsZi5fc291bmRzW2ldLnJlc2V0KCk7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgLy8gSWYgbm8gaW5hY3RpdmUgbm9kZSB3YXMgZm91bmQsIGNyZWF0ZSBhIG5ldyBvbmUuXG4gICAgICByZXR1cm4gbmV3IFNvdW5kKHNlbGYpO1xuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBEcmFpbiBleGNlc3MgaW5hY3RpdmUgc291bmRzIGZyb20gdGhlIHBvb2wuXG4gICAgICovXG4gICAgX2RyYWluOiBmdW5jdGlvbigpIHtcbiAgICAgIHZhciBzZWxmID0gdGhpcztcbiAgICAgIHZhciBsaW1pdCA9IHNlbGYuX3Bvb2w7XG4gICAgICB2YXIgY250ID0gMDtcbiAgICAgIHZhciBpID0gMDtcblxuICAgICAgLy8gSWYgdGhlcmUgYXJlIGxlc3Mgc291bmRzIHRoYW4gdGhlIG1heCBwb29sIHNpemUsIHdlIGFyZSBkb25lLlxuICAgICAgaWYgKHNlbGYuX3NvdW5kcy5sZW5ndGggPCBsaW1pdCkge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG5cbiAgICAgIC8vIENvdW50IHRoZSBudW1iZXIgb2YgaW5hY3RpdmUgc291bmRzLlxuICAgICAgZm9yIChpPTA7IGk8c2VsZi5fc291bmRzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgIGlmIChzZWxmLl9zb3VuZHNbaV0uX2VuZGVkKSB7XG4gICAgICAgICAgY250Kys7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgLy8gUmVtb3ZlIGV4Y2VzcyBpbmFjdGl2ZSBzb3VuZHMsIGdvaW5nIGluIHJldmVyc2Ugb3JkZXIuXG4gICAgICBmb3IgKGk9c2VsZi5fc291bmRzLmxlbmd0aCAtIDE7IGk+PTA7IGktLSkge1xuICAgICAgICBpZiAoY250IDw9IGxpbWl0KSB7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKHNlbGYuX3NvdW5kc1tpXS5fZW5kZWQpIHtcbiAgICAgICAgICAvLyBEaXNjb25uZWN0IHRoZSBhdWRpbyBzb3VyY2Ugd2hlbiB1c2luZyBXZWIgQXVkaW8uXG4gICAgICAgICAgaWYgKHNlbGYuX3dlYkF1ZGlvICYmIHNlbGYuX3NvdW5kc1tpXS5fbm9kZSkge1xuICAgICAgICAgICAgc2VsZi5fc291bmRzW2ldLl9ub2RlLmRpc2Nvbm5lY3QoMCk7XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgLy8gUmVtb3ZlIHNvdW5kcyB1bnRpbCB3ZSBoYXZlIHRoZSBwb29sIHNpemUuXG4gICAgICAgICAgc2VsZi5fc291bmRzLnNwbGljZShpLCAxKTtcbiAgICAgICAgICBjbnQtLTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBHZXQgYWxsIElEJ3MgZnJvbSB0aGUgc291bmRzIHBvb2wuXG4gICAgICogQHBhcmFtICB7TnVtYmVyfSBpZCBPbmx5IHJldHVybiBvbmUgSUQgaWYgb25lIGlzIHBhc3NlZC5cbiAgICAgKiBAcmV0dXJuIHtBcnJheX0gICAgQXJyYXkgb2YgSURzLlxuICAgICAqL1xuICAgIF9nZXRTb3VuZElkczogZnVuY3Rpb24oaWQpIHtcbiAgICAgIHZhciBzZWxmID0gdGhpcztcblxuICAgICAgaWYgKHR5cGVvZiBpZCA9PT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgICAgdmFyIGlkcyA9IFtdO1xuICAgICAgICBmb3IgKHZhciBpPTA7IGk8c2VsZi5fc291bmRzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgICAgaWRzLnB1c2goc2VsZi5fc291bmRzW2ldLl9pZCk7XG4gICAgICAgIH1cblxuICAgICAgICByZXR1cm4gaWRzO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgcmV0dXJuIFtpZF07XG4gICAgICB9XG4gICAgfSxcblxuICAgIC8qKlxuICAgICAqIExvYWQgdGhlIHNvdW5kIGJhY2sgaW50byB0aGUgYnVmZmVyIHNvdXJjZS5cbiAgICAgKiBAcGFyYW0gIHtTb3VuZH0gc291bmQgVGhlIHNvdW5kIG9iamVjdCB0byB3b3JrIHdpdGguXG4gICAgICogQHJldHVybiB7SG93bH1cbiAgICAgKi9cbiAgICBfcmVmcmVzaEJ1ZmZlcjogZnVuY3Rpb24oc291bmQpIHtcbiAgICAgIHZhciBzZWxmID0gdGhpcztcblxuICAgICAgLy8gU2V0dXAgdGhlIGJ1ZmZlciBzb3VyY2UgZm9yIHBsYXliYWNrLlxuICAgICAgc291bmQuX25vZGUuYnVmZmVyU291cmNlID0gSG93bGVyLmN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgIHNvdW5kLl9ub2RlLmJ1ZmZlclNvdXJjZS5idWZmZXIgPSBjYWNoZVtzZWxmLl9zcmNdO1xuXG4gICAgICAvLyBDb25uZWN0IHRvIHRoZSBjb3JyZWN0IG5vZGUuXG4gICAgICBpZiAoc291bmQuX3Bhbm5lcikge1xuICAgICAgICBzb3VuZC5fbm9kZS5idWZmZXJTb3VyY2UuY29ubmVjdChzb3VuZC5fcGFubmVyKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHNvdW5kLl9ub2RlLmJ1ZmZlclNvdXJjZS5jb25uZWN0KHNvdW5kLl9ub2RlKTtcbiAgICAgIH1cblxuICAgICAgLy8gU2V0dXAgbG9vcGluZyBhbmQgcGxheWJhY2sgcmF0ZS5cbiAgICAgIHNvdW5kLl9ub2RlLmJ1ZmZlclNvdXJjZS5sb29wID0gc291bmQuX2xvb3A7XG4gICAgICBpZiAoc291bmQuX2xvb3ApIHtcbiAgICAgICAgc291bmQuX25vZGUuYnVmZmVyU291cmNlLmxvb3BTdGFydCA9IHNvdW5kLl9zdGFydCB8fCAwO1xuICAgICAgICBzb3VuZC5fbm9kZS5idWZmZXJTb3VyY2UubG9vcEVuZCA9IHNvdW5kLl9zdG9wIHx8IDA7XG4gICAgICB9XG4gICAgICBzb3VuZC5fbm9kZS5idWZmZXJTb3VyY2UucGxheWJhY2tSYXRlLnNldFZhbHVlQXRUaW1lKHNvdW5kLl9yYXRlLCBIb3dsZXIuY3R4LmN1cnJlbnRUaW1lKTtcblxuICAgICAgcmV0dXJuIHNlbGY7XG4gICAgfSxcblxuICAgIC8qKlxuICAgICAqIFByZXZlbnQgbWVtb3J5IGxlYWtzIGJ5IGNsZWFuaW5nIHVwIHRoZSBidWZmZXIgc291cmNlIGFmdGVyIHBsYXliYWNrLlxuICAgICAqIEBwYXJhbSAge09iamVjdH0gbm9kZSBTb3VuZCdzIGF1ZGlvIG5vZGUgY29udGFpbmluZyB0aGUgYnVmZmVyIHNvdXJjZS5cbiAgICAgKiBAcmV0dXJuIHtIb3dsfVxuICAgICAqL1xuICAgIF9jbGVhbkJ1ZmZlcjogZnVuY3Rpb24obm9kZSkge1xuICAgICAgdmFyIHNlbGYgPSB0aGlzO1xuICAgICAgdmFyIGlzSU9TID0gSG93bGVyLl9uYXZpZ2F0b3IgJiYgSG93bGVyLl9uYXZpZ2F0b3IudmVuZG9yLmluZGV4T2YoJ0FwcGxlJykgPj0gMDtcblxuICAgICAgaWYgKCFub2RlLmJ1ZmZlclNvdXJjZSkge1xuICAgICAgICByZXR1cm4gc2VsZjtcbiAgICAgIH1cblxuICAgICAgaWYgKEhvd2xlci5fc2NyYXRjaEJ1ZmZlciAmJiBub2RlLmJ1ZmZlclNvdXJjZSkge1xuICAgICAgICBub2RlLmJ1ZmZlclNvdXJjZS5vbmVuZGVkID0gbnVsbDtcbiAgICAgICAgbm9kZS5idWZmZXJTb3VyY2UuZGlzY29ubmVjdCgwKTtcbiAgICAgICAgaWYgKGlzSU9TKSB7XG4gICAgICAgICAgdHJ5IHsgbm9kZS5idWZmZXJTb3VyY2UuYnVmZmVyID0gSG93bGVyLl9zY3JhdGNoQnVmZmVyOyB9IGNhdGNoKGUpIHt9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIG5vZGUuYnVmZmVyU291cmNlID0gbnVsbDtcblxuICAgICAgcmV0dXJuIHNlbGY7XG4gICAgfSxcblxuICAgIC8qKlxuICAgICAqIFNldCB0aGUgc291cmNlIHRvIGEgMC1zZWNvbmQgc2lsZW5jZSB0byBzdG9wIGFueSBkb3dubG9hZGluZyAoZXhjZXB0IGluIElFKS5cbiAgICAgKiBAcGFyYW0gIHtPYmplY3R9IG5vZGUgQXVkaW8gbm9kZSB0byBjbGVhci5cbiAgICAgKi9cbiAgICBfY2xlYXJTb3VuZDogZnVuY3Rpb24obm9kZSkge1xuICAgICAgdmFyIGNoZWNrSUUgPSAvTVNJRSB8VHJpZGVudFxcLy8udGVzdChIb3dsZXIuX25hdmlnYXRvciAmJiBIb3dsZXIuX25hdmlnYXRvci51c2VyQWdlbnQpO1xuICAgICAgaWYgKCFjaGVja0lFKSB7XG4gICAgICAgIG5vZGUuc3JjID0gJ2RhdGE6YXVkaW8vd2F2O2Jhc2U2NCxVa2xHUmlnQUFBQlhRVlpGWm0xMElCSUFBQUFCQUFFQVJLd0FBSWhZQVFBQ0FCQUFBQUJrWVhSaEFnQUFBQUVBJztcbiAgICAgIH1cbiAgICB9XG4gIH07XG5cbiAgLyoqIFNpbmdsZSBTb3VuZCBNZXRob2RzICoqL1xuICAvKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqL1xuXG4gIC8qKlxuICAgKiBTZXR1cCB0aGUgc291bmQgb2JqZWN0LCB3aGljaCBlYWNoIG5vZGUgYXR0YWNoZWQgdG8gYSBIb3dsIGdyb3VwIGlzIGNvbnRhaW5lZCBpbi5cbiAgICogQHBhcmFtIHtPYmplY3R9IGhvd2wgVGhlIEhvd2wgcGFyZW50IGdyb3VwLlxuICAgKi9cbiAgdmFyIFNvdW5kID0gZnVuY3Rpb24oaG93bCkge1xuICAgIHRoaXMuX3BhcmVudCA9IGhvd2w7XG4gICAgdGhpcy5pbml0KCk7XG4gIH07XG4gIFNvdW5kLnByb3RvdHlwZSA9IHtcbiAgICAvKipcbiAgICAgKiBJbml0aWFsaXplIGEgbmV3IFNvdW5kIG9iamVjdC5cbiAgICAgKiBAcmV0dXJuIHtTb3VuZH1cbiAgICAgKi9cbiAgICBpbml0OiBmdW5jdGlvbigpIHtcbiAgICAgIHZhciBzZWxmID0gdGhpcztcbiAgICAgIHZhciBwYXJlbnQgPSBzZWxmLl9wYXJlbnQ7XG5cbiAgICAgIC8vIFNldHVwIHRoZSBkZWZhdWx0IHBhcmFtZXRlcnMuXG4gICAgICBzZWxmLl9tdXRlZCA9IHBhcmVudC5fbXV0ZWQ7XG4gICAgICBzZWxmLl9sb29wID0gcGFyZW50Ll9sb29wO1xuICAgICAgc2VsZi5fdm9sdW1lID0gcGFyZW50Ll92b2x1bWU7XG4gICAgICBzZWxmLl9yYXRlID0gcGFyZW50Ll9yYXRlO1xuICAgICAgc2VsZi5fc2VlayA9IDA7XG4gICAgICBzZWxmLl9wYXVzZWQgPSB0cnVlO1xuICAgICAgc2VsZi5fZW5kZWQgPSB0cnVlO1xuICAgICAgc2VsZi5fc3ByaXRlID0gJ19fZGVmYXVsdCc7XG5cbiAgICAgIC8vIEdlbmVyYXRlIGEgdW5pcXVlIElEIGZvciB0aGlzIHNvdW5kLlxuICAgICAgc2VsZi5faWQgPSArK0hvd2xlci5fY291bnRlcjtcblxuICAgICAgLy8gQWRkIGl0c2VsZiB0byB0aGUgcGFyZW50J3MgcG9vbC5cbiAgICAgIHBhcmVudC5fc291bmRzLnB1c2goc2VsZik7XG5cbiAgICAgIC8vIENyZWF0ZSB0aGUgbmV3IG5vZGUuXG4gICAgICBzZWxmLmNyZWF0ZSgpO1xuXG4gICAgICByZXR1cm4gc2VsZjtcbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogQ3JlYXRlIGFuZCBzZXR1cCBhIG5ldyBzb3VuZCBvYmplY3QsIHdoZXRoZXIgSFRNTDUgQXVkaW8gb3IgV2ViIEF1ZGlvLlxuICAgICAqIEByZXR1cm4ge1NvdW5kfVxuICAgICAqL1xuICAgIGNyZWF0ZTogZnVuY3Rpb24oKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG4gICAgICB2YXIgcGFyZW50ID0gc2VsZi5fcGFyZW50O1xuICAgICAgdmFyIHZvbHVtZSA9IChIb3dsZXIuX211dGVkIHx8IHNlbGYuX211dGVkIHx8IHNlbGYuX3BhcmVudC5fbXV0ZWQpID8gMCA6IHNlbGYuX3ZvbHVtZTtcblxuICAgICAgaWYgKHBhcmVudC5fd2ViQXVkaW8pIHtcbiAgICAgICAgLy8gQ3JlYXRlIHRoZSBnYWluIG5vZGUgZm9yIGNvbnRyb2xsaW5nIHZvbHVtZSAodGhlIHNvdXJjZSB3aWxsIGNvbm5lY3QgdG8gdGhpcykuXG4gICAgICAgIHNlbGYuX25vZGUgPSAodHlwZW9mIEhvd2xlci5jdHguY3JlYXRlR2FpbiA9PT0gJ3VuZGVmaW5lZCcpID8gSG93bGVyLmN0eC5jcmVhdGVHYWluTm9kZSgpIDogSG93bGVyLmN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIHNlbGYuX25vZGUuZ2Fpbi5zZXRWYWx1ZUF0VGltZSh2b2x1bWUsIEhvd2xlci5jdHguY3VycmVudFRpbWUpO1xuICAgICAgICBzZWxmLl9ub2RlLnBhdXNlZCA9IHRydWU7XG4gICAgICAgIHNlbGYuX25vZGUuY29ubmVjdChIb3dsZXIubWFzdGVyR2Fpbik7XG4gICAgICB9IGVsc2UgaWYgKCFIb3dsZXIubm9BdWRpbykge1xuICAgICAgICAvLyBHZXQgYW4gdW5sb2NrZWQgQXVkaW8gb2JqZWN0IGZyb20gdGhlIHBvb2wuXG4gICAgICAgIHNlbGYuX25vZGUgPSBIb3dsZXIuX29idGFpbkh0bWw1QXVkaW8oKTtcblxuICAgICAgICAvLyBMaXN0ZW4gZm9yIGVycm9ycyAoaHR0cDovL2Rldi53My5vcmcvaHRtbDUvc3BlYy1hdXRob3Itdmlldy9zcGVjLmh0bWwjbWVkaWFlcnJvcikuXG4gICAgICAgIHNlbGYuX2Vycm9yRm4gPSBzZWxmLl9lcnJvckxpc3RlbmVyLmJpbmQoc2VsZik7XG4gICAgICAgIHNlbGYuX25vZGUuYWRkRXZlbnRMaXN0ZW5lcignZXJyb3InLCBzZWxmLl9lcnJvckZuLCBmYWxzZSk7XG5cbiAgICAgICAgLy8gTGlzdGVuIGZvciAnY2FucGxheXRocm91Z2gnIGV2ZW50IHRvIGxldCB1cyBrbm93IHRoZSBzb3VuZCBpcyByZWFkeS5cbiAgICAgICAgc2VsZi5fbG9hZEZuID0gc2VsZi5fbG9hZExpc3RlbmVyLmJpbmQoc2VsZik7XG4gICAgICAgIHNlbGYuX25vZGUuYWRkRXZlbnRMaXN0ZW5lcihIb3dsZXIuX2NhblBsYXlFdmVudCwgc2VsZi5fbG9hZEZuLCBmYWxzZSk7XG5cbiAgICAgICAgLy8gTGlzdGVuIGZvciB0aGUgJ2VuZGVkJyBldmVudCBvbiB0aGUgc291bmQgdG8gYWNjb3VudCBmb3IgZWRnZS1jYXNlIHdoZXJlXG4gICAgICAgIC8vIGEgZmluaXRlIHNvdW5kIGhhcyBhIGR1cmF0aW9uIG9mIEluZmluaXR5LlxuICAgICAgICBzZWxmLl9lbmRGbiA9IHNlbGYuX2VuZExpc3RlbmVyLmJpbmQoc2VsZik7XG4gICAgICAgIHNlbGYuX25vZGUuYWRkRXZlbnRMaXN0ZW5lcignZW5kZWQnLCBzZWxmLl9lbmRGbiwgZmFsc2UpO1xuXG4gICAgICAgIC8vIFNldHVwIHRoZSBuZXcgYXVkaW8gbm9kZS5cbiAgICAgICAgc2VsZi5fbm9kZS5zcmMgPSBwYXJlbnQuX3NyYztcbiAgICAgICAgc2VsZi5fbm9kZS5wcmVsb2FkID0gcGFyZW50Ll9wcmVsb2FkID09PSB0cnVlID8gJ2F1dG8nIDogcGFyZW50Ll9wcmVsb2FkO1xuICAgICAgICBzZWxmLl9ub2RlLnZvbHVtZSA9IHZvbHVtZSAqIEhvd2xlci52b2x1bWUoKTtcblxuICAgICAgICAvLyBCZWdpbiBsb2FkaW5nIHRoZSBzb3VyY2UuXG4gICAgICAgIHNlbGYuX25vZGUubG9hZCgpO1xuICAgICAgfVxuXG4gICAgICByZXR1cm4gc2VsZjtcbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogUmVzZXQgdGhlIHBhcmFtZXRlcnMgb2YgdGhpcyBzb3VuZCB0byB0aGUgb3JpZ2luYWwgc3RhdGUgKGZvciByZWN5Y2xlKS5cbiAgICAgKiBAcmV0dXJuIHtTb3VuZH1cbiAgICAgKi9cbiAgICByZXNldDogZnVuY3Rpb24oKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG4gICAgICB2YXIgcGFyZW50ID0gc2VsZi5fcGFyZW50O1xuXG4gICAgICAvLyBSZXNldCBhbGwgb2YgdGhlIHBhcmFtZXRlcnMgb2YgdGhpcyBzb3VuZC5cbiAgICAgIHNlbGYuX211dGVkID0gcGFyZW50Ll9tdXRlZDtcbiAgICAgIHNlbGYuX2xvb3AgPSBwYXJlbnQuX2xvb3A7XG4gICAgICBzZWxmLl92b2x1bWUgPSBwYXJlbnQuX3ZvbHVtZTtcbiAgICAgIHNlbGYuX3JhdGUgPSBwYXJlbnQuX3JhdGU7XG4gICAgICBzZWxmLl9zZWVrID0gMDtcbiAgICAgIHNlbGYuX3JhdGVTZWVrID0gMDtcbiAgICAgIHNlbGYuX3BhdXNlZCA9IHRydWU7XG4gICAgICBzZWxmLl9lbmRlZCA9IHRydWU7XG4gICAgICBzZWxmLl9zcHJpdGUgPSAnX19kZWZhdWx0JztcblxuICAgICAgLy8gR2VuZXJhdGUgYSBuZXcgSUQgc28gdGhhdCBpdCBpc24ndCBjb25mdXNlZCB3aXRoIHRoZSBwcmV2aW91cyBzb3VuZC5cbiAgICAgIHNlbGYuX2lkID0gKytIb3dsZXIuX2NvdW50ZXI7XG5cbiAgICAgIHJldHVybiBzZWxmO1xuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBIVE1MNSBBdWRpbyBlcnJvciBsaXN0ZW5lciBjYWxsYmFjay5cbiAgICAgKi9cbiAgICBfZXJyb3JMaXN0ZW5lcjogZnVuY3Rpb24oKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG5cbiAgICAgIC8vIEZpcmUgYW4gZXJyb3IgZXZlbnQgYW5kIHBhc3MgYmFjayB0aGUgY29kZS5cbiAgICAgIHNlbGYuX3BhcmVudC5fZW1pdCgnbG9hZGVycm9yJywgc2VsZi5faWQsIHNlbGYuX25vZGUuZXJyb3IgPyBzZWxmLl9ub2RlLmVycm9yLmNvZGUgOiAwKTtcblxuICAgICAgLy8gQ2xlYXIgdGhlIGV2ZW50IGxpc3RlbmVyLlxuICAgICAgc2VsZi5fbm9kZS5yZW1vdmVFdmVudExpc3RlbmVyKCdlcnJvcicsIHNlbGYuX2Vycm9yRm4sIGZhbHNlKTtcbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogSFRNTDUgQXVkaW8gY2FucGxheXRocm91Z2ggbGlzdGVuZXIgY2FsbGJhY2suXG4gICAgICovXG4gICAgX2xvYWRMaXN0ZW5lcjogZnVuY3Rpb24oKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG4gICAgICB2YXIgcGFyZW50ID0gc2VsZi5fcGFyZW50O1xuXG4gICAgICAvLyBSb3VuZCB1cCB0aGUgZHVyYXRpb24gdG8gYWNjb3VudCBmb3IgdGhlIGxvd2VyIHByZWNpc2lvbiBpbiBIVE1MNSBBdWRpby5cbiAgICAgIHBhcmVudC5fZHVyYXRpb24gPSBNYXRoLmNlaWwoc2VsZi5fbm9kZS5kdXJhdGlvbiAqIDEwKSAvIDEwO1xuXG4gICAgICAvLyBTZXR1cCBhIHNwcml0ZSBpZiBub25lIGlzIGRlZmluZWQuXG4gICAgICBpZiAoT2JqZWN0LmtleXMocGFyZW50Ll9zcHJpdGUpLmxlbmd0aCA9PT0gMCkge1xuICAgICAgICBwYXJlbnQuX3Nwcml0ZSA9IHtfX2RlZmF1bHQ6IFswLCBwYXJlbnQuX2R1cmF0aW9uICogMTAwMF19O1xuICAgICAgfVxuXG4gICAgICBpZiAocGFyZW50Ll9zdGF0ZSAhPT0gJ2xvYWRlZCcpIHtcbiAgICAgICAgcGFyZW50Ll9zdGF0ZSA9ICdsb2FkZWQnO1xuICAgICAgICBwYXJlbnQuX2VtaXQoJ2xvYWQnKTtcbiAgICAgICAgcGFyZW50Ll9sb2FkUXVldWUoKTtcbiAgICAgIH1cblxuICAgICAgLy8gQ2xlYXIgdGhlIGV2ZW50IGxpc3RlbmVyLlxuICAgICAgc2VsZi5fbm9kZS5yZW1vdmVFdmVudExpc3RlbmVyKEhvd2xlci5fY2FuUGxheUV2ZW50LCBzZWxmLl9sb2FkRm4sIGZhbHNlKTtcbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogSFRNTDUgQXVkaW8gZW5kZWQgbGlzdGVuZXIgY2FsbGJhY2suXG4gICAgICovXG4gICAgX2VuZExpc3RlbmVyOiBmdW5jdGlvbigpIHtcbiAgICAgIHZhciBzZWxmID0gdGhpcztcbiAgICAgIHZhciBwYXJlbnQgPSBzZWxmLl9wYXJlbnQ7XG5cbiAgICAgIC8vIE9ubHkgaGFuZGxlIHRoZSBgZW5kZWRgYCBldmVudCBpZiB0aGUgZHVyYXRpb24gaXMgSW5maW5pdHkuXG4gICAgICBpZiAocGFyZW50Ll9kdXJhdGlvbiA9PT0gSW5maW5pdHkpIHtcbiAgICAgICAgLy8gVXBkYXRlIHRoZSBwYXJlbnQgZHVyYXRpb24gdG8gbWF0Y2ggdGhlIHJlYWwgYXVkaW8gZHVyYXRpb24uXG4gICAgICAgIC8vIFJvdW5kIHVwIHRoZSBkdXJhdGlvbiB0byBhY2NvdW50IGZvciB0aGUgbG93ZXIgcHJlY2lzaW9uIGluIEhUTUw1IEF1ZGlvLlxuICAgICAgICBwYXJlbnQuX2R1cmF0aW9uID0gTWF0aC5jZWlsKHNlbGYuX25vZGUuZHVyYXRpb24gKiAxMCkgLyAxMDtcblxuICAgICAgICAvLyBVcGRhdGUgdGhlIHNwcml0ZSB0aGF0IGNvcnJlc3BvbmRzIHRvIHRoZSByZWFsIGR1cmF0aW9uLlxuICAgICAgICBpZiAocGFyZW50Ll9zcHJpdGUuX19kZWZhdWx0WzFdID09PSBJbmZpbml0eSkge1xuICAgICAgICAgIHBhcmVudC5fc3ByaXRlLl9fZGVmYXVsdFsxXSA9IHBhcmVudC5fZHVyYXRpb24gKiAxMDAwO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gUnVuIHRoZSByZWd1bGFyIGVuZGVkIG1ldGhvZC5cbiAgICAgICAgcGFyZW50Ll9lbmRlZChzZWxmKTtcbiAgICAgIH1cblxuICAgICAgLy8gQ2xlYXIgdGhlIGV2ZW50IGxpc3RlbmVyIHNpbmNlIHRoZSBkdXJhdGlvbiBpcyBub3cgY29ycmVjdC5cbiAgICAgIHNlbGYuX25vZGUucmVtb3ZlRXZlbnRMaXN0ZW5lcignZW5kZWQnLCBzZWxmLl9lbmRGbiwgZmFsc2UpO1xuICAgIH1cbiAgfTtcblxuICAvKiogSGVscGVyIE1ldGhvZHMgKiovXG4gIC8qKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKiovXG5cbiAgdmFyIGNhY2hlID0ge307XG5cbiAgLyoqXG4gICAqIEJ1ZmZlciBhIHNvdW5kIGZyb20gVVJMLCBEYXRhIFVSSSBvciBjYWNoZSBhbmQgZGVjb2RlIHRvIGF1ZGlvIHNvdXJjZSAoV2ViIEF1ZGlvIEFQSSkuXG4gICAqIEBwYXJhbSAge0hvd2x9IHNlbGZcbiAgICovXG4gIHZhciBsb2FkQnVmZmVyID0gZnVuY3Rpb24oc2VsZikge1xuICAgIHZhciB1cmwgPSBzZWxmLl9zcmM7XG5cbiAgICAvLyBDaGVjayBpZiB0aGUgYnVmZmVyIGhhcyBhbHJlYWR5IGJlZW4gY2FjaGVkIGFuZCB1c2UgaXQgaW5zdGVhZC5cbiAgICBpZiAoY2FjaGVbdXJsXSkge1xuICAgICAgLy8gU2V0IHRoZSBkdXJhdGlvbiBmcm9tIHRoZSBjYWNoZS5cbiAgICAgIHNlbGYuX2R1cmF0aW9uID0gY2FjaGVbdXJsXS5kdXJhdGlvbjtcblxuICAgICAgLy8gTG9hZCB0aGUgc291bmQgaW50byB0aGlzIEhvd2wuXG4gICAgICBsb2FkU291bmQoc2VsZik7XG5cbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAoL15kYXRhOlteO10rO2Jhc2U2NCwvLnRlc3QodXJsKSkge1xuICAgICAgLy8gRGVjb2RlIHRoZSBiYXNlNjQgZGF0YSBVUkkgd2l0aG91dCBYSFIsIHNpbmNlIHNvbWUgYnJvd3NlcnMgZG9uJ3Qgc3VwcG9ydCBpdC5cbiAgICAgIHZhciBkYXRhID0gYXRvYih1cmwuc3BsaXQoJywnKVsxXSk7XG4gICAgICB2YXIgZGF0YVZpZXcgPSBuZXcgVWludDhBcnJheShkYXRhLmxlbmd0aCk7XG4gICAgICBmb3IgKHZhciBpPTA7IGk8ZGF0YS5sZW5ndGg7ICsraSkge1xuICAgICAgICBkYXRhVmlld1tpXSA9IGRhdGEuY2hhckNvZGVBdChpKTtcbiAgICAgIH1cblxuICAgICAgZGVjb2RlQXVkaW9EYXRhKGRhdGFWaWV3LmJ1ZmZlciwgc2VsZik7XG4gICAgfSBlbHNlIHtcbiAgICAgIC8vIExvYWQgdGhlIGJ1ZmZlciBmcm9tIHRoZSBVUkwuXG4gICAgICB2YXIgeGhyID0gbmV3IFhNTEh0dHBSZXF1ZXN0KCk7XG4gICAgICB4aHIub3BlbihzZWxmLl94aHIubWV0aG9kLCB1cmwsIHRydWUpO1xuICAgICAgeGhyLndpdGhDcmVkZW50aWFscyA9IHNlbGYuX3hoci53aXRoQ3JlZGVudGlhbHM7XG4gICAgICB4aHIucmVzcG9uc2VUeXBlID0gJ2FycmF5YnVmZmVyJztcblxuICAgICAgLy8gQXBwbHkgYW55IGN1c3RvbSBoZWFkZXJzIHRvIHRoZSByZXF1ZXN0LlxuICAgICAgaWYgKHNlbGYuX3hoci5oZWFkZXJzKSB7XG4gICAgICAgIE9iamVjdC5rZXlzKHNlbGYuX3hoci5oZWFkZXJzKS5mb3JFYWNoKGZ1bmN0aW9uKGtleSkge1xuICAgICAgICAgIHhoci5zZXRSZXF1ZXN0SGVhZGVyKGtleSwgc2VsZi5feGhyLmhlYWRlcnNba2V5XSk7XG4gICAgICAgIH0pO1xuICAgICAgfVxuXG4gICAgICB4aHIub25sb2FkID0gZnVuY3Rpb24oKSB7XG4gICAgICAgIC8vIE1ha2Ugc3VyZSB3ZSBnZXQgYSBzdWNjZXNzZnVsIHJlc3BvbnNlIGJhY2suXG4gICAgICAgIHZhciBjb2RlID0gKHhoci5zdGF0dXMgKyAnJylbMF07XG4gICAgICAgIGlmIChjb2RlICE9PSAnMCcgJiYgY29kZSAhPT0gJzInICYmIGNvZGUgIT09ICczJykge1xuICAgICAgICAgIHNlbGYuX2VtaXQoJ2xvYWRlcnJvcicsIG51bGwsICdGYWlsZWQgbG9hZGluZyBhdWRpbyBmaWxlIHdpdGggc3RhdHVzOiAnICsgeGhyLnN0YXR1cyArICcuJyk7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgZGVjb2RlQXVkaW9EYXRhKHhoci5yZXNwb25zZSwgc2VsZik7XG4gICAgICB9O1xuICAgICAgeGhyLm9uZXJyb3IgPSBmdW5jdGlvbigpIHtcbiAgICAgICAgLy8gSWYgdGhlcmUgaXMgYW4gZXJyb3IsIHN3aXRjaCB0byBIVE1MNSBBdWRpby5cbiAgICAgICAgaWYgKHNlbGYuX3dlYkF1ZGlvKSB7XG4gICAgICAgICAgc2VsZi5faHRtbDUgPSB0cnVlO1xuICAgICAgICAgIHNlbGYuX3dlYkF1ZGlvID0gZmFsc2U7XG4gICAgICAgICAgc2VsZi5fc291bmRzID0gW107XG4gICAgICAgICAgZGVsZXRlIGNhY2hlW3VybF07XG4gICAgICAgICAgc2VsZi5sb2FkKCk7XG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgICBzYWZlWGhyU2VuZCh4aHIpO1xuICAgIH1cbiAgfTtcblxuICAvKipcbiAgICogU2VuZCB0aGUgWEhSIHJlcXVlc3Qgd3JhcHBlZCBpbiBhIHRyeS9jYXRjaC5cbiAgICogQHBhcmFtICB7T2JqZWN0fSB4aHIgWEhSIHRvIHNlbmQuXG4gICAqL1xuICB2YXIgc2FmZVhoclNlbmQgPSBmdW5jdGlvbih4aHIpIHtcbiAgICB0cnkge1xuICAgICAgeGhyLnNlbmQoKTtcbiAgICB9IGNhdGNoIChlKSB7XG4gICAgICB4aHIub25lcnJvcigpO1xuICAgIH1cbiAgfTtcblxuICAvKipcbiAgICogRGVjb2RlIGF1ZGlvIGRhdGEgZnJvbSBhbiBhcnJheSBidWZmZXIuXG4gICAqIEBwYXJhbSAge0FycmF5QnVmZmVyfSBhcnJheWJ1ZmZlciBUaGUgYXVkaW8gZGF0YS5cbiAgICogQHBhcmFtICB7SG93bH0gICAgICAgIHNlbGZcbiAgICovXG4gIHZhciBkZWNvZGVBdWRpb0RhdGEgPSBmdW5jdGlvbihhcnJheWJ1ZmZlciwgc2VsZikge1xuICAgIC8vIEZpcmUgYSBsb2FkIGVycm9yIGlmIHNvbWV0aGluZyBicm9rZS5cbiAgICB2YXIgZXJyb3IgPSBmdW5jdGlvbigpIHtcbiAgICAgIHNlbGYuX2VtaXQoJ2xvYWRlcnJvcicsIG51bGwsICdEZWNvZGluZyBhdWRpbyBkYXRhIGZhaWxlZC4nKTtcbiAgICB9O1xuXG4gICAgLy8gTG9hZCB0aGUgc291bmQgb24gc3VjY2Vzcy5cbiAgICB2YXIgc3VjY2VzcyA9IGZ1bmN0aW9uKGJ1ZmZlcikge1xuICAgICAgaWYgKGJ1ZmZlciAmJiBzZWxmLl9zb3VuZHMubGVuZ3RoID4gMCkge1xuICAgICAgICBjYWNoZVtzZWxmLl9zcmNdID0gYnVmZmVyO1xuICAgICAgICBsb2FkU291bmQoc2VsZiwgYnVmZmVyKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGVycm9yKCk7XG4gICAgICB9XG4gICAgfTtcblxuICAgIC8vIERlY29kZSB0aGUgYnVmZmVyIGludG8gYW4gYXVkaW8gc291cmNlLlxuICAgIGlmICh0eXBlb2YgUHJvbWlzZSAhPT0gJ3VuZGVmaW5lZCcgJiYgSG93bGVyLmN0eC5kZWNvZGVBdWRpb0RhdGEubGVuZ3RoID09PSAxKSB7XG4gICAgICBIb3dsZXIuY3R4LmRlY29kZUF1ZGlvRGF0YShhcnJheWJ1ZmZlcikudGhlbihzdWNjZXNzKS5jYXRjaChlcnJvcik7XG4gICAgfSBlbHNlIHtcbiAgICAgIEhvd2xlci5jdHguZGVjb2RlQXVkaW9EYXRhKGFycmF5YnVmZmVyLCBzdWNjZXNzLCBlcnJvcik7XG4gICAgfVxuICB9XG5cbiAgLyoqXG4gICAqIFNvdW5kIGlzIG5vdyBsb2FkZWQsIHNvIGZpbmlzaCBzZXR0aW5nIGV2ZXJ5dGhpbmcgdXAgYW5kIGZpcmUgdGhlIGxvYWRlZCBldmVudC5cbiAgICogQHBhcmFtICB7SG93bH0gc2VsZlxuICAgKiBAcGFyYW0gIHtPYmplY3R9IGJ1ZmZlciBUaGUgZGVjb2RlZCBidWZmZXIgc291bmQgc291cmNlLlxuICAgKi9cbiAgdmFyIGxvYWRTb3VuZCA9IGZ1bmN0aW9uKHNlbGYsIGJ1ZmZlcikge1xuICAgIC8vIFNldCB0aGUgZHVyYXRpb24uXG4gICAgaWYgKGJ1ZmZlciAmJiAhc2VsZi5fZHVyYXRpb24pIHtcbiAgICAgIHNlbGYuX2R1cmF0aW9uID0gYnVmZmVyLmR1cmF0aW9uO1xuICAgIH1cblxuICAgIC8vIFNldHVwIGEgc3ByaXRlIGlmIG5vbmUgaXMgZGVmaW5lZC5cbiAgICBpZiAoT2JqZWN0LmtleXMoc2VsZi5fc3ByaXRlKS5sZW5ndGggPT09IDApIHtcbiAgICAgIHNlbGYuX3Nwcml0ZSA9IHtfX2RlZmF1bHQ6IFswLCBzZWxmLl9kdXJhdGlvbiAqIDEwMDBdfTtcbiAgICB9XG5cbiAgICAvLyBGaXJlIHRoZSBsb2FkZWQgZXZlbnQuXG4gICAgaWYgKHNlbGYuX3N0YXRlICE9PSAnbG9hZGVkJykge1xuICAgICAgc2VsZi5fc3RhdGUgPSAnbG9hZGVkJztcbiAgICAgIHNlbGYuX2VtaXQoJ2xvYWQnKTtcbiAgICAgIHNlbGYuX2xvYWRRdWV1ZSgpO1xuICAgIH1cbiAgfTtcblxuICAvKipcbiAgICogU2V0dXAgdGhlIGF1ZGlvIGNvbnRleHQgd2hlbiBhdmFpbGFibGUsIG9yIHN3aXRjaCB0byBIVE1MNSBBdWRpbyBtb2RlLlxuICAgKi9cbiAgdmFyIHNldHVwQXVkaW9Db250ZXh0ID0gZnVuY3Rpb24oKSB7XG4gICAgLy8gSWYgd2UgaGF2ZSBhbHJlYWR5IGRldGVjdGVkIHRoYXQgV2ViIEF1ZGlvIGlzbid0IHN1cHBvcnRlZCwgZG9uJ3QgcnVuIHRoaXMgc3RlcCBhZ2Fpbi5cbiAgICBpZiAoIUhvd2xlci51c2luZ1dlYkF1ZGlvKSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gQ2hlY2sgaWYgd2UgYXJlIHVzaW5nIFdlYiBBdWRpbyBhbmQgc2V0dXAgdGhlIEF1ZGlvQ29udGV4dCBpZiB3ZSBhcmUuXG4gICAgdHJ5IHtcbiAgICAgIGlmICh0eXBlb2YgQXVkaW9Db250ZXh0ICE9PSAndW5kZWZpbmVkJykge1xuICAgICAgICBIb3dsZXIuY3R4ID0gbmV3IEF1ZGlvQ29udGV4dCgpO1xuICAgICAgfSBlbHNlIGlmICh0eXBlb2Ygd2Via2l0QXVkaW9Db250ZXh0ICE9PSAndW5kZWZpbmVkJykge1xuICAgICAgICBIb3dsZXIuY3R4ID0gbmV3IHdlYmtpdEF1ZGlvQ29udGV4dCgpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgSG93bGVyLnVzaW5nV2ViQXVkaW8gPSBmYWxzZTtcbiAgICAgIH1cbiAgICB9IGNhdGNoKGUpIHtcbiAgICAgIEhvd2xlci51c2luZ1dlYkF1ZGlvID0gZmFsc2U7XG4gICAgfVxuXG4gICAgLy8gSWYgdGhlIGF1ZGlvIGNvbnRleHQgY3JlYXRpb24gc3RpbGwgZmFpbGVkLCBzZXQgdXNpbmcgd2ViIGF1ZGlvIHRvIGZhbHNlLlxuICAgIGlmICghSG93bGVyLmN0eCkge1xuICAgICAgSG93bGVyLnVzaW5nV2ViQXVkaW8gPSBmYWxzZTtcbiAgICB9XG5cbiAgICAvLyBDaGVjayBpZiBhIHdlYnZpZXcgaXMgYmVpbmcgdXNlZCBvbiBpT1M4IG9yIGVhcmxpZXIgKHJhdGhlciB0aGFuIHRoZSBicm93c2VyKS5cbiAgICAvLyBJZiBpdCBpcywgZGlzYWJsZSBXZWIgQXVkaW8gYXMgaXQgY2F1c2VzIGNyYXNoaW5nLlxuICAgIHZhciBpT1MgPSAoL2lQKGhvbmV8b2R8YWQpLy50ZXN0KEhvd2xlci5fbmF2aWdhdG9yICYmIEhvd2xlci5fbmF2aWdhdG9yLnBsYXRmb3JtKSk7XG4gICAgdmFyIGFwcFZlcnNpb24gPSBIb3dsZXIuX25hdmlnYXRvciAmJiBIb3dsZXIuX25hdmlnYXRvci5hcHBWZXJzaW9uLm1hdGNoKC9PUyAoXFxkKylfKFxcZCspXz8oXFxkKyk/Lyk7XG4gICAgdmFyIHZlcnNpb24gPSBhcHBWZXJzaW9uID8gcGFyc2VJbnQoYXBwVmVyc2lvblsxXSwgMTApIDogbnVsbDtcbiAgICBpZiAoaU9TICYmIHZlcnNpb24gJiYgdmVyc2lvbiA8IDkpIHtcbiAgICAgIHZhciBzYWZhcmkgPSAvc2FmYXJpLy50ZXN0KEhvd2xlci5fbmF2aWdhdG9yICYmIEhvd2xlci5fbmF2aWdhdG9yLnVzZXJBZ2VudC50b0xvd2VyQ2FzZSgpKTtcbiAgICAgIGlmIChIb3dsZXIuX25hdmlnYXRvciAmJiAhc2FmYXJpKSB7XG4gICAgICAgIEhvd2xlci51c2luZ1dlYkF1ZGlvID0gZmFsc2U7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gQ3JlYXRlIGFuZCBleHBvc2UgdGhlIG1hc3RlciBHYWluTm9kZSB3aGVuIHVzaW5nIFdlYiBBdWRpbyAodXNlZnVsIGZvciBwbHVnaW5zIG9yIGFkdmFuY2VkIHVzYWdlKS5cbiAgICBpZiAoSG93bGVyLnVzaW5nV2ViQXVkaW8pIHtcbiAgICAgIEhvd2xlci5tYXN0ZXJHYWluID0gKHR5cGVvZiBIb3dsZXIuY3R4LmNyZWF0ZUdhaW4gPT09ICd1bmRlZmluZWQnKSA/IEhvd2xlci5jdHguY3JlYXRlR2Fpbk5vZGUoKSA6IEhvd2xlci5jdHguY3JlYXRlR2FpbigpO1xuICAgICAgSG93bGVyLm1hc3RlckdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZShIb3dsZXIuX211dGVkID8gMCA6IEhvd2xlci5fdm9sdW1lLCBIb3dsZXIuY3R4LmN1cnJlbnRUaW1lKTtcbiAgICAgIEhvd2xlci5tYXN0ZXJHYWluLmNvbm5lY3QoSG93bGVyLmN0eC5kZXN0aW5hdGlvbik7XG4gICAgfVxuXG4gICAgLy8gUmUtcnVuIHRoZSBzZXR1cCBvbiBIb3dsZXIuXG4gICAgSG93bGVyLl9zZXR1cCgpO1xuICB9O1xuXG4gIC8vIEFkZCBzdXBwb3J0IGZvciBBTUQgKEFzeW5jaHJvbm91cyBNb2R1bGUgRGVmaW5pdGlvbikgbGlicmFyaWVzIHN1Y2ggYXMgcmVxdWlyZS5qcy5cbiAgaWYgKHR5cGVvZiBkZWZpbmUgPT09ICdmdW5jdGlvbicgJiYgZGVmaW5lLmFtZCkge1xuICAgIGRlZmluZShbXSwgZnVuY3Rpb24oKSB7XG4gICAgICByZXR1cm4ge1xuICAgICAgICBIb3dsZXI6IEhvd2xlcixcbiAgICAgICAgSG93bDogSG93bFxuICAgICAgfTtcbiAgICB9KTtcbiAgfVxuXG4gIC8vIEFkZCBzdXBwb3J0IGZvciBDb21tb25KUyBsaWJyYXJpZXMgc3VjaCBhcyBicm93c2VyaWZ5LlxuICBpZiAodHlwZW9mIGV4cG9ydHMgIT09ICd1bmRlZmluZWQnKSB7XG4gICAgZXhwb3J0cy5Ib3dsZXIgPSBIb3dsZXI7XG4gICAgZXhwb3J0cy5Ib3dsID0gSG93bDtcbiAgfVxuXG4gIC8vIEFkZCB0byBnbG9iYWwgaW4gTm9kZS5qcyAoZm9yIHRlc3RpbmcsIGV0YykuXG4gIGlmICh0eXBlb2YgZ2xvYmFsICE9PSAndW5kZWZpbmVkJykge1xuICAgIGdsb2JhbC5Ib3dsZXJHbG9iYWwgPSBIb3dsZXJHbG9iYWw7XG4gICAgZ2xvYmFsLkhvd2xlciA9IEhvd2xlcjtcbiAgICBnbG9iYWwuSG93bCA9IEhvd2w7XG4gICAgZ2xvYmFsLlNvdW5kID0gU291bmQ7XG4gIH0gZWxzZSBpZiAodHlwZW9mIHdpbmRvdyAhPT0gJ3VuZGVmaW5lZCcpIHsgIC8vIERlZmluZSBnbG9iYWxseSBpbiBjYXNlIEFNRCBpcyBub3QgYXZhaWxhYmxlIG9yIHVudXNlZC5cbiAgICB3aW5kb3cuSG93bGVyR2xvYmFsID0gSG93bGVyR2xvYmFsO1xuICAgIHdpbmRvdy5Ib3dsZXIgPSBIb3dsZXI7XG4gICAgd2luZG93Lkhvd2wgPSBIb3dsO1xuICAgIHdpbmRvdy5Tb3VuZCA9IFNvdW5kO1xuICB9XG59KSgpO1xuXG5cbi8qIVxuICogIFNwYXRpYWwgUGx1Z2luIC0gQWRkcyBzdXBwb3J0IGZvciBzdGVyZW8gYW5kIDNEIGF1ZGlvIHdoZXJlIFdlYiBBdWRpbyBpcyBzdXBwb3J0ZWQuXG4gKiAgXG4gKiAgaG93bGVyLmpzIHYyLjIuNFxuICogIGhvd2xlcmpzLmNvbVxuICpcbiAqICAoYykgMjAxMy0yMDIwLCBKYW1lcyBTaW1wc29uIG9mIEdvbGRGaXJlIFN0dWRpb3NcbiAqICBnb2xkZmlyZXN0dWRpb3MuY29tXG4gKlxuICogIE1JVCBMaWNlbnNlXG4gKi9cblxuKGZ1bmN0aW9uKCkge1xuXG4gICd1c2Ugc3RyaWN0JztcblxuICAvLyBTZXR1cCBkZWZhdWx0IHByb3BlcnRpZXMuXG4gIEhvd2xlckdsb2JhbC5wcm90b3R5cGUuX3BvcyA9IFswLCAwLCAwXTtcbiAgSG93bGVyR2xvYmFsLnByb3RvdHlwZS5fb3JpZW50YXRpb24gPSBbMCwgMCwgLTEsIDAsIDEsIDBdO1xuXG4gIC8qKiBHbG9iYWwgTWV0aG9kcyAqKi9cbiAgLyoqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKi9cblxuICAvKipcbiAgICogSGVscGVyIG1ldGhvZCB0byB1cGRhdGUgdGhlIHN0ZXJlbyBwYW5uaW5nIHBvc2l0aW9uIG9mIGFsbCBjdXJyZW50IEhvd2xzLlxuICAgKiBGdXR1cmUgSG93bHMgd2lsbCBub3QgdXNlIHRoaXMgdmFsdWUgdW5sZXNzIGV4cGxpY2l0bHkgc2V0LlxuICAgKiBAcGFyYW0gIHtOdW1iZXJ9IHBhbiBBIHZhbHVlIG9mIC0xLjAgaXMgYWxsIHRoZSB3YXkgbGVmdCBhbmQgMS4wIGlzIGFsbCB0aGUgd2F5IHJpZ2h0LlxuICAgKiBAcmV0dXJuIHtIb3dsZXIvTnVtYmVyfSAgICAgU2VsZiBvciBjdXJyZW50IHN0ZXJlbyBwYW5uaW5nIHZhbHVlLlxuICAgKi9cbiAgSG93bGVyR2xvYmFsLnByb3RvdHlwZS5zdGVyZW8gPSBmdW5jdGlvbihwYW4pIHtcbiAgICB2YXIgc2VsZiA9IHRoaXM7XG5cbiAgICAvLyBTdG9wIHJpZ2h0IGhlcmUgaWYgbm90IHVzaW5nIFdlYiBBdWRpby5cbiAgICBpZiAoIXNlbGYuY3R4IHx8ICFzZWxmLmN0eC5saXN0ZW5lcikge1xuICAgICAgcmV0dXJuIHNlbGY7XG4gICAgfVxuXG4gICAgLy8gTG9vcCB0aHJvdWdoIGFsbCBIb3dscyBhbmQgdXBkYXRlIHRoZWlyIHN0ZXJlbyBwYW5uaW5nLlxuICAgIGZvciAodmFyIGk9c2VsZi5faG93bHMubGVuZ3RoLTE7IGk+PTA7IGktLSkge1xuICAgICAgc2VsZi5faG93bHNbaV0uc3RlcmVvKHBhbik7XG4gICAgfVxuXG4gICAgcmV0dXJuIHNlbGY7XG4gIH07XG5cbiAgLyoqXG4gICAqIEdldC9zZXQgdGhlIHBvc2l0aW9uIG9mIHRoZSBsaXN0ZW5lciBpbiAzRCBjYXJ0ZXNpYW4gc3BhY2UuIFNvdW5kcyB1c2luZ1xuICAgKiAzRCBwb3NpdGlvbiB3aWxsIGJlIHJlbGF0aXZlIHRvIHRoZSBsaXN0ZW5lcidzIHBvc2l0aW9uLlxuICAgKiBAcGFyYW0gIHtOdW1iZXJ9IHggVGhlIHgtcG9zaXRpb24gb2YgdGhlIGxpc3RlbmVyLlxuICAgKiBAcGFyYW0gIHtOdW1iZXJ9IHkgVGhlIHktcG9zaXRpb24gb2YgdGhlIGxpc3RlbmVyLlxuICAgKiBAcGFyYW0gIHtOdW1iZXJ9IHogVGhlIHotcG9zaXRpb24gb2YgdGhlIGxpc3RlbmVyLlxuICAgKiBAcmV0dXJuIHtIb3dsZXIvQXJyYXl9ICAgU2VsZiBvciBjdXJyZW50IGxpc3RlbmVyIHBvc2l0aW9uLlxuICAgKi9cbiAgSG93bGVyR2xvYmFsLnByb3RvdHlwZS5wb3MgPSBmdW5jdGlvbih4LCB5LCB6KSB7XG4gICAgdmFyIHNlbGYgPSB0aGlzO1xuXG4gICAgLy8gU3RvcCByaWdodCBoZXJlIGlmIG5vdCB1c2luZyBXZWIgQXVkaW8uXG4gICAgaWYgKCFzZWxmLmN0eCB8fCAhc2VsZi5jdHgubGlzdGVuZXIpIHtcbiAgICAgIHJldHVybiBzZWxmO1xuICAgIH1cblxuICAgIC8vIFNldCB0aGUgZGVmYXVsdHMgZm9yIG9wdGlvbmFsICd5JyAmICd6Jy5cbiAgICB5ID0gKHR5cGVvZiB5ICE9PSAnbnVtYmVyJykgPyBzZWxmLl9wb3NbMV0gOiB5O1xuICAgIHogPSAodHlwZW9mIHogIT09ICdudW1iZXInKSA/IHNlbGYuX3Bvc1syXSA6IHo7XG5cbiAgICBpZiAodHlwZW9mIHggPT09ICdudW1iZXInKSB7XG4gICAgICBzZWxmLl9wb3MgPSBbeCwgeSwgel07XG5cbiAgICAgIGlmICh0eXBlb2Ygc2VsZi5jdHgubGlzdGVuZXIucG9zaXRpb25YICE9PSAndW5kZWZpbmVkJykge1xuICAgICAgICBzZWxmLmN0eC5saXN0ZW5lci5wb3NpdGlvblguc2V0VGFyZ2V0QXRUaW1lKHNlbGYuX3Bvc1swXSwgSG93bGVyLmN0eC5jdXJyZW50VGltZSwgMC4xKTtcbiAgICAgICAgc2VsZi5jdHgubGlzdGVuZXIucG9zaXRpb25ZLnNldFRhcmdldEF0VGltZShzZWxmLl9wb3NbMV0sIEhvd2xlci5jdHguY3VycmVudFRpbWUsIDAuMSk7XG4gICAgICAgIHNlbGYuY3R4Lmxpc3RlbmVyLnBvc2l0aW9uWi5zZXRUYXJnZXRBdFRpbWUoc2VsZi5fcG9zWzJdLCBIb3dsZXIuY3R4LmN1cnJlbnRUaW1lLCAwLjEpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgc2VsZi5jdHgubGlzdGVuZXIuc2V0UG9zaXRpb24oc2VsZi5fcG9zWzBdLCBzZWxmLl9wb3NbMV0sIHNlbGYuX3Bvc1syXSk7XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIHJldHVybiBzZWxmLl9wb3M7XG4gICAgfVxuXG4gICAgcmV0dXJuIHNlbGY7XG4gIH07XG5cbiAgLyoqXG4gICAqIEdldC9zZXQgdGhlIGRpcmVjdGlvbiB0aGUgbGlzdGVuZXIgaXMgcG9pbnRpbmcgaW4gdGhlIDNEIGNhcnRlc2lhbiBzcGFjZS5cbiAgICogQSBmcm9udCBhbmQgdXAgdmVjdG9yIG11c3QgYmUgcHJvdmlkZWQuIFRoZSBmcm9udCBpcyB0aGUgZGlyZWN0aW9uIHRoZVxuICAgKiBmYWNlIG9mIHRoZSBsaXN0ZW5lciBpcyBwb2ludGluZywgYW5kIHVwIGlzIHRoZSBkaXJlY3Rpb24gdGhlIHRvcCBvZiB0aGVcbiAgICogbGlzdGVuZXIgaXMgcG9pbnRpbmcuIFRodXMsIHRoZXNlIHZhbHVlcyBhcmUgZXhwZWN0ZWQgdG8gYmUgYXQgcmlnaHQgYW5nbGVzXG4gICAqIGZyb20gZWFjaCBvdGhlci5cbiAgICogQHBhcmFtICB7TnVtYmVyfSB4ICAgVGhlIHgtb3JpZW50YXRpb24gb2YgdGhlIGxpc3RlbmVyLlxuICAgKiBAcGFyYW0gIHtOdW1iZXJ9IHkgICBUaGUgeS1vcmllbnRhdGlvbiBvZiB0aGUgbGlzdGVuZXIuXG4gICAqIEBwYXJhbSAge051bWJlcn0geiAgIFRoZSB6LW9yaWVudGF0aW9uIG9mIHRoZSBsaXN0ZW5lci5cbiAgICogQHBhcmFtICB7TnVtYmVyfSB4VXAgVGhlIHgtb3JpZW50YXRpb24gb2YgdGhlIHRvcCBvZiB0aGUgbGlzdGVuZXIuXG4gICAqIEBwYXJhbSAge051bWJlcn0geVVwIFRoZSB5LW9yaWVudGF0aW9uIG9mIHRoZSB0b3Agb2YgdGhlIGxpc3RlbmVyLlxuICAgKiBAcGFyYW0gIHtOdW1iZXJ9IHpVcCBUaGUgei1vcmllbnRhdGlvbiBvZiB0aGUgdG9wIG9mIHRoZSBsaXN0ZW5lci5cbiAgICogQHJldHVybiB7SG93bGVyL0FycmF5fSAgICAgUmV0dXJucyBzZWxmIG9yIHRoZSBjdXJyZW50IG9yaWVudGF0aW9uIHZlY3RvcnMuXG4gICAqL1xuICBIb3dsZXJHbG9iYWwucHJvdG90eXBlLm9yaWVudGF0aW9uID0gZnVuY3Rpb24oeCwgeSwgeiwgeFVwLCB5VXAsIHpVcCkge1xuICAgIHZhciBzZWxmID0gdGhpcztcblxuICAgIC8vIFN0b3AgcmlnaHQgaGVyZSBpZiBub3QgdXNpbmcgV2ViIEF1ZGlvLlxuICAgIGlmICghc2VsZi5jdHggfHwgIXNlbGYuY3R4Lmxpc3RlbmVyKSB7XG4gICAgICByZXR1cm4gc2VsZjtcbiAgICB9XG5cbiAgICAvLyBTZXQgdGhlIGRlZmF1bHRzIGZvciBvcHRpb25hbCAneScgJiAneicuXG4gICAgdmFyIG9yID0gc2VsZi5fb3JpZW50YXRpb247XG4gICAgeSA9ICh0eXBlb2YgeSAhPT0gJ251bWJlcicpID8gb3JbMV0gOiB5O1xuICAgIHogPSAodHlwZW9mIHogIT09ICdudW1iZXInKSA/IG9yWzJdIDogejtcbiAgICB4VXAgPSAodHlwZW9mIHhVcCAhPT0gJ251bWJlcicpID8gb3JbM10gOiB4VXA7XG4gICAgeVVwID0gKHR5cGVvZiB5VXAgIT09ICdudW1iZXInKSA/IG9yWzRdIDogeVVwO1xuICAgIHpVcCA9ICh0eXBlb2YgelVwICE9PSAnbnVtYmVyJykgPyBvcls1XSA6IHpVcDtcblxuICAgIGlmICh0eXBlb2YgeCA9PT0gJ251bWJlcicpIHtcbiAgICAgIHNlbGYuX29yaWVudGF0aW9uID0gW3gsIHksIHosIHhVcCwgeVVwLCB6VXBdO1xuXG4gICAgICBpZiAodHlwZW9mIHNlbGYuY3R4Lmxpc3RlbmVyLmZvcndhcmRYICE9PSAndW5kZWZpbmVkJykge1xuICAgICAgICBzZWxmLmN0eC5saXN0ZW5lci5mb3J3YXJkWC5zZXRUYXJnZXRBdFRpbWUoeCwgSG93bGVyLmN0eC5jdXJyZW50VGltZSwgMC4xKTtcbiAgICAgICAgc2VsZi5jdHgubGlzdGVuZXIuZm9yd2FyZFkuc2V0VGFyZ2V0QXRUaW1lKHksIEhvd2xlci5jdHguY3VycmVudFRpbWUsIDAuMSk7XG4gICAgICAgIHNlbGYuY3R4Lmxpc3RlbmVyLmZvcndhcmRaLnNldFRhcmdldEF0VGltZSh6LCBIb3dsZXIuY3R4LmN1cnJlbnRUaW1lLCAwLjEpO1xuICAgICAgICBzZWxmLmN0eC5saXN0ZW5lci51cFguc2V0VGFyZ2V0QXRUaW1lKHhVcCwgSG93bGVyLmN0eC5jdXJyZW50VGltZSwgMC4xKTtcbiAgICAgICAgc2VsZi5jdHgubGlzdGVuZXIudXBZLnNldFRhcmdldEF0VGltZSh5VXAsIEhvd2xlci5jdHguY3VycmVudFRpbWUsIDAuMSk7XG4gICAgICAgIHNlbGYuY3R4Lmxpc3RlbmVyLnVwWi5zZXRUYXJnZXRBdFRpbWUoelVwLCBIb3dsZXIuY3R4LmN1cnJlbnRUaW1lLCAwLjEpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgc2VsZi5jdHgubGlzdGVuZXIuc2V0T3JpZW50YXRpb24oeCwgeSwgeiwgeFVwLCB5VXAsIHpVcCk7XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIHJldHVybiBvcjtcbiAgICB9XG5cbiAgICByZXR1cm4gc2VsZjtcbiAgfTtcblxuICAvKiogR3JvdXAgTWV0aG9kcyAqKi9cbiAgLyoqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKi9cblxuICAvKipcbiAgICogQWRkIG5ldyBwcm9wZXJ0aWVzIHRvIHRoZSBjb3JlIGluaXQuXG4gICAqIEBwYXJhbSAge0Z1bmN0aW9ufSBfc3VwZXIgQ29yZSBpbml0IG1ldGhvZC5cbiAgICogQHJldHVybiB7SG93bH1cbiAgICovXG4gIEhvd2wucHJvdG90eXBlLmluaXQgPSAoZnVuY3Rpb24oX3N1cGVyKSB7XG4gICAgcmV0dXJuIGZ1bmN0aW9uKG8pIHtcbiAgICAgIHZhciBzZWxmID0gdGhpcztcblxuICAgICAgLy8gU2V0dXAgdXNlci1kZWZpbmVkIGRlZmF1bHQgcHJvcGVydGllcy5cbiAgICAgIHNlbGYuX29yaWVudGF0aW9uID0gby5vcmllbnRhdGlvbiB8fCBbMSwgMCwgMF07XG4gICAgICBzZWxmLl9zdGVyZW8gPSBvLnN0ZXJlbyB8fCBudWxsO1xuICAgICAgc2VsZi5fcG9zID0gby5wb3MgfHwgbnVsbDtcbiAgICAgIHNlbGYuX3Bhbm5lckF0dHIgPSB7XG4gICAgICAgIGNvbmVJbm5lckFuZ2xlOiB0eXBlb2Ygby5jb25lSW5uZXJBbmdsZSAhPT0gJ3VuZGVmaW5lZCcgPyBvLmNvbmVJbm5lckFuZ2xlIDogMzYwLFxuICAgICAgICBjb25lT3V0ZXJBbmdsZTogdHlwZW9mIG8uY29uZU91dGVyQW5nbGUgIT09ICd1bmRlZmluZWQnID8gby5jb25lT3V0ZXJBbmdsZSA6IDM2MCxcbiAgICAgICAgY29uZU91dGVyR2FpbjogdHlwZW9mIG8uY29uZU91dGVyR2FpbiAhPT0gJ3VuZGVmaW5lZCcgPyBvLmNvbmVPdXRlckdhaW4gOiAwLFxuICAgICAgICBkaXN0YW5jZU1vZGVsOiB0eXBlb2Ygby5kaXN0YW5jZU1vZGVsICE9PSAndW5kZWZpbmVkJyA/IG8uZGlzdGFuY2VNb2RlbCA6ICdpbnZlcnNlJyxcbiAgICAgICAgbWF4RGlzdGFuY2U6IHR5cGVvZiBvLm1heERpc3RhbmNlICE9PSAndW5kZWZpbmVkJyA/IG8ubWF4RGlzdGFuY2UgOiAxMDAwMCxcbiAgICAgICAgcGFubmluZ01vZGVsOiB0eXBlb2Ygby5wYW5uaW5nTW9kZWwgIT09ICd1bmRlZmluZWQnID8gby5wYW5uaW5nTW9kZWwgOiAnSFJURicsXG4gICAgICAgIHJlZkRpc3RhbmNlOiB0eXBlb2Ygby5yZWZEaXN0YW5jZSAhPT0gJ3VuZGVmaW5lZCcgPyBvLnJlZkRpc3RhbmNlIDogMSxcbiAgICAgICAgcm9sbG9mZkZhY3RvcjogdHlwZW9mIG8ucm9sbG9mZkZhY3RvciAhPT0gJ3VuZGVmaW5lZCcgPyBvLnJvbGxvZmZGYWN0b3IgOiAxXG4gICAgICB9O1xuXG4gICAgICAvLyBTZXR1cCBldmVudCBsaXN0ZW5lcnMuXG4gICAgICBzZWxmLl9vbnN0ZXJlbyA9IG8ub25zdGVyZW8gPyBbe2ZuOiBvLm9uc3RlcmVvfV0gOiBbXTtcbiAgICAgIHNlbGYuX29ucG9zID0gby5vbnBvcyA/IFt7Zm46IG8ub25wb3N9XSA6IFtdO1xuICAgICAgc2VsZi5fb25vcmllbnRhdGlvbiA9IG8ub25vcmllbnRhdGlvbiA/IFt7Zm46IG8ub25vcmllbnRhdGlvbn1dIDogW107XG5cbiAgICAgIC8vIENvbXBsZXRlIGluaXRpbGl6YXRpb24gd2l0aCBob3dsZXIuanMgY29yZSdzIGluaXQgZnVuY3Rpb24uXG4gICAgICByZXR1cm4gX3N1cGVyLmNhbGwodGhpcywgbyk7XG4gICAgfTtcbiAgfSkoSG93bC5wcm90b3R5cGUuaW5pdCk7XG5cbiAgLyoqXG4gICAqIEdldC9zZXQgdGhlIHN0ZXJlbyBwYW5uaW5nIG9mIHRoZSBhdWRpbyBzb3VyY2UgZm9yIHRoaXMgc291bmQgb3IgYWxsIGluIHRoZSBncm91cC5cbiAgICogQHBhcmFtICB7TnVtYmVyfSBwYW4gIEEgdmFsdWUgb2YgLTEuMCBpcyBhbGwgdGhlIHdheSBsZWZ0IGFuZCAxLjAgaXMgYWxsIHRoZSB3YXkgcmlnaHQuXG4gICAqIEBwYXJhbSAge051bWJlcn0gaWQgKG9wdGlvbmFsKSBUaGUgc291bmQgSUQuIElmIG5vbmUgaXMgcGFzc2VkLCBhbGwgaW4gZ3JvdXAgd2lsbCBiZSB1cGRhdGVkLlxuICAgKiBAcmV0dXJuIHtIb3dsL051bWJlcn0gICAgUmV0dXJucyBzZWxmIG9yIHRoZSBjdXJyZW50IHN0ZXJlbyBwYW5uaW5nIHZhbHVlLlxuICAgKi9cbiAgSG93bC5wcm90b3R5cGUuc3RlcmVvID0gZnVuY3Rpb24ocGFuLCBpZCkge1xuICAgIHZhciBzZWxmID0gdGhpcztcblxuICAgIC8vIFN0b3AgcmlnaHQgaGVyZSBpZiBub3QgdXNpbmcgV2ViIEF1ZGlvLlxuICAgIGlmICghc2VsZi5fd2ViQXVkaW8pIHtcbiAgICAgIHJldHVybiBzZWxmO1xuICAgIH1cblxuICAgIC8vIElmIHRoZSBzb3VuZCBoYXNuJ3QgbG9hZGVkLCBhZGQgaXQgdG8gdGhlIGxvYWQgcXVldWUgdG8gY2hhbmdlIHN0ZXJlbyBwYW4gd2hlbiBjYXBhYmxlLlxuICAgIGlmIChzZWxmLl9zdGF0ZSAhPT0gJ2xvYWRlZCcpIHtcbiAgICAgIHNlbGYuX3F1ZXVlLnB1c2goe1xuICAgICAgICBldmVudDogJ3N0ZXJlbycsXG4gICAgICAgIGFjdGlvbjogZnVuY3Rpb24oKSB7XG4gICAgICAgICAgc2VsZi5zdGVyZW8ocGFuLCBpZCk7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuXG4gICAgICByZXR1cm4gc2VsZjtcbiAgICB9XG5cbiAgICAvLyBDaGVjayBmb3IgUGFubmVyU3RlcmVvTm9kZSBzdXBwb3J0IGFuZCBmYWxsYmFjayB0byBQYW5uZXJOb2RlIGlmIGl0IGRvZXNuJ3QgZXhpc3QuXG4gICAgdmFyIHBhbm5lclR5cGUgPSAodHlwZW9mIEhvd2xlci5jdHguY3JlYXRlU3RlcmVvUGFubmVyID09PSAndW5kZWZpbmVkJykgPyAnc3BhdGlhbCcgOiAnc3RlcmVvJztcblxuICAgIC8vIFNldHVwIHRoZSBncm91cCdzIHN0ZXJlbyBwYW5uaW5nIGlmIG5vIElEIGlzIHBhc3NlZC5cbiAgICBpZiAodHlwZW9mIGlkID09PSAndW5kZWZpbmVkJykge1xuICAgICAgLy8gUmV0dXJuIHRoZSBncm91cCdzIHN0ZXJlbyBwYW5uaW5nIGlmIG5vIHBhcmFtZXRlcnMgYXJlIHBhc3NlZC5cbiAgICAgIGlmICh0eXBlb2YgcGFuID09PSAnbnVtYmVyJykge1xuICAgICAgICBzZWxmLl9zdGVyZW8gPSBwYW47XG4gICAgICAgIHNlbGYuX3BvcyA9IFtwYW4sIDAsIDBdO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgcmV0dXJuIHNlbGYuX3N0ZXJlbztcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBDaGFuZ2UgdGhlIHN0cmVvIHBhbm5pbmcgb2Ygb25lIG9yIGFsbCBzb3VuZHMgaW4gZ3JvdXAuXG4gICAgdmFyIGlkcyA9IHNlbGYuX2dldFNvdW5kSWRzKGlkKTtcbiAgICBmb3IgKHZhciBpPTA7IGk8aWRzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAvLyBHZXQgdGhlIHNvdW5kLlxuICAgICAgdmFyIHNvdW5kID0gc2VsZi5fc291bmRCeUlkKGlkc1tpXSk7XG5cbiAgICAgIGlmIChzb3VuZCkge1xuICAgICAgICBpZiAodHlwZW9mIHBhbiA9PT0gJ251bWJlcicpIHtcbiAgICAgICAgICBzb3VuZC5fc3RlcmVvID0gcGFuO1xuICAgICAgICAgIHNvdW5kLl9wb3MgPSBbcGFuLCAwLCAwXTtcblxuICAgICAgICAgIGlmIChzb3VuZC5fbm9kZSkge1xuICAgICAgICAgICAgLy8gSWYgd2UgYXJlIGZhbGxpbmcgYmFjaywgbWFrZSBzdXJlIHRoZSBwYW5uaW5nTW9kZWwgaXMgZXF1YWxwb3dlci5cbiAgICAgICAgICAgIHNvdW5kLl9wYW5uZXJBdHRyLnBhbm5pbmdNb2RlbCA9ICdlcXVhbHBvd2VyJztcblxuICAgICAgICAgICAgLy8gQ2hlY2sgaWYgdGhlcmUgaXMgYSBwYW5uZXIgc2V0dXAgYW5kIGNyZWF0ZSBhIG5ldyBvbmUgaWYgbm90LlxuICAgICAgICAgICAgaWYgKCFzb3VuZC5fcGFubmVyIHx8ICFzb3VuZC5fcGFubmVyLnBhbikge1xuICAgICAgICAgICAgICBzZXR1cFBhbm5lcihzb3VuZCwgcGFubmVyVHlwZSk7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGlmIChwYW5uZXJUeXBlID09PSAnc3BhdGlhbCcpIHtcbiAgICAgICAgICAgICAgaWYgKHR5cGVvZiBzb3VuZC5fcGFubmVyLnBvc2l0aW9uWCAhPT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgICAgICAgICAgICBzb3VuZC5fcGFubmVyLnBvc2l0aW9uWC5zZXRWYWx1ZUF0VGltZShwYW4sIEhvd2xlci5jdHguY3VycmVudFRpbWUpO1xuICAgICAgICAgICAgICAgIHNvdW5kLl9wYW5uZXIucG9zaXRpb25ZLnNldFZhbHVlQXRUaW1lKDAsIEhvd2xlci5jdHguY3VycmVudFRpbWUpO1xuICAgICAgICAgICAgICAgIHNvdW5kLl9wYW5uZXIucG9zaXRpb25aLnNldFZhbHVlQXRUaW1lKDAsIEhvd2xlci5jdHguY3VycmVudFRpbWUpO1xuICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIHNvdW5kLl9wYW5uZXIuc2V0UG9zaXRpb24ocGFuLCAwLCAwKTtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgc291bmQuX3Bhbm5lci5wYW4uc2V0VmFsdWVBdFRpbWUocGFuLCBIb3dsZXIuY3R4LmN1cnJlbnRUaW1lKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG5cbiAgICAgICAgICBzZWxmLl9lbWl0KCdzdGVyZW8nLCBzb3VuZC5faWQpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHJldHVybiBzb3VuZC5fc3RlcmVvO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgcmV0dXJuIHNlbGY7XG4gIH07XG5cbiAgLyoqXG4gICAqIEdldC9zZXQgdGhlIDNEIHNwYXRpYWwgcG9zaXRpb24gb2YgdGhlIGF1ZGlvIHNvdXJjZSBmb3IgdGhpcyBzb3VuZCBvciBncm91cCByZWxhdGl2ZSB0byB0aGUgZ2xvYmFsIGxpc3RlbmVyLlxuICAgKiBAcGFyYW0gIHtOdW1iZXJ9IHggIFRoZSB4LXBvc2l0aW9uIG9mIHRoZSBhdWRpbyBzb3VyY2UuXG4gICAqIEBwYXJhbSAge051bWJlcn0geSAgVGhlIHktcG9zaXRpb24gb2YgdGhlIGF1ZGlvIHNvdXJjZS5cbiAgICogQHBhcmFtICB7TnVtYmVyfSB6ICBUaGUgei1wb3NpdGlvbiBvZiB0aGUgYXVkaW8gc291cmNlLlxuICAgKiBAcGFyYW0gIHtOdW1iZXJ9IGlkIChvcHRpb25hbCkgVGhlIHNvdW5kIElELiBJZiBub25lIGlzIHBhc3NlZCwgYWxsIGluIGdyb3VwIHdpbGwgYmUgdXBkYXRlZC5cbiAgICogQHJldHVybiB7SG93bC9BcnJheX0gICAgUmV0dXJucyBzZWxmIG9yIHRoZSBjdXJyZW50IDNEIHNwYXRpYWwgcG9zaXRpb246IFt4LCB5LCB6XS5cbiAgICovXG4gIEhvd2wucHJvdG90eXBlLnBvcyA9IGZ1bmN0aW9uKHgsIHksIHosIGlkKSB7XG4gICAgdmFyIHNlbGYgPSB0aGlzO1xuXG4gICAgLy8gU3RvcCByaWdodCBoZXJlIGlmIG5vdCB1c2luZyBXZWIgQXVkaW8uXG4gICAgaWYgKCFzZWxmLl93ZWJBdWRpbykge1xuICAgICAgcmV0dXJuIHNlbGY7XG4gICAgfVxuXG4gICAgLy8gSWYgdGhlIHNvdW5kIGhhc24ndCBsb2FkZWQsIGFkZCBpdCB0byB0aGUgbG9hZCBxdWV1ZSB0byBjaGFuZ2UgcG9zaXRpb24gd2hlbiBjYXBhYmxlLlxuICAgIGlmIChzZWxmLl9zdGF0ZSAhPT0gJ2xvYWRlZCcpIHtcbiAgICAgIHNlbGYuX3F1ZXVlLnB1c2goe1xuICAgICAgICBldmVudDogJ3BvcycsXG4gICAgICAgIGFjdGlvbjogZnVuY3Rpb24oKSB7XG4gICAgICAgICAgc2VsZi5wb3MoeCwgeSwgeiwgaWQpO1xuICAgICAgICB9XG4gICAgICB9KTtcblxuICAgICAgcmV0dXJuIHNlbGY7XG4gICAgfVxuXG4gICAgLy8gU2V0IHRoZSBkZWZhdWx0cyBmb3Igb3B0aW9uYWwgJ3knICYgJ3onLlxuICAgIHkgPSAodHlwZW9mIHkgIT09ICdudW1iZXInKSA/IDAgOiB5O1xuICAgIHogPSAodHlwZW9mIHogIT09ICdudW1iZXInKSA/IC0wLjUgOiB6O1xuXG4gICAgLy8gU2V0dXAgdGhlIGdyb3VwJ3Mgc3BhdGlhbCBwb3NpdGlvbiBpZiBubyBJRCBpcyBwYXNzZWQuXG4gICAgaWYgKHR5cGVvZiBpZCA9PT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgIC8vIFJldHVybiB0aGUgZ3JvdXAncyBzcGF0aWFsIHBvc2l0aW9uIGlmIG5vIHBhcmFtZXRlcnMgYXJlIHBhc3NlZC5cbiAgICAgIGlmICh0eXBlb2YgeCA9PT0gJ251bWJlcicpIHtcbiAgICAgICAgc2VsZi5fcG9zID0gW3gsIHksIHpdO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgcmV0dXJuIHNlbGYuX3BvcztcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBDaGFuZ2UgdGhlIHNwYXRpYWwgcG9zaXRpb24gb2Ygb25lIG9yIGFsbCBzb3VuZHMgaW4gZ3JvdXAuXG4gICAgdmFyIGlkcyA9IHNlbGYuX2dldFNvdW5kSWRzKGlkKTtcbiAgICBmb3IgKHZhciBpPTA7IGk8aWRzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAvLyBHZXQgdGhlIHNvdW5kLlxuICAgICAgdmFyIHNvdW5kID0gc2VsZi5fc291bmRCeUlkKGlkc1tpXSk7XG5cbiAgICAgIGlmIChzb3VuZCkge1xuICAgICAgICBpZiAodHlwZW9mIHggPT09ICdudW1iZXInKSB7XG4gICAgICAgICAgc291bmQuX3BvcyA9IFt4LCB5LCB6XTtcblxuICAgICAgICAgIGlmIChzb3VuZC5fbm9kZSkge1xuICAgICAgICAgICAgLy8gQ2hlY2sgaWYgdGhlcmUgaXMgYSBwYW5uZXIgc2V0dXAgYW5kIGNyZWF0ZSBhIG5ldyBvbmUgaWYgbm90LlxuICAgICAgICAgICAgaWYgKCFzb3VuZC5fcGFubmVyIHx8IHNvdW5kLl9wYW5uZXIucGFuKSB7XG4gICAgICAgICAgICAgIHNldHVwUGFubmVyKHNvdW5kLCAnc3BhdGlhbCcpO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBpZiAodHlwZW9mIHNvdW5kLl9wYW5uZXIucG9zaXRpb25YICE9PSAndW5kZWZpbmVkJykge1xuICAgICAgICAgICAgICBzb3VuZC5fcGFubmVyLnBvc2l0aW9uWC5zZXRWYWx1ZUF0VGltZSh4LCBIb3dsZXIuY3R4LmN1cnJlbnRUaW1lKTtcbiAgICAgICAgICAgICAgc291bmQuX3Bhbm5lci5wb3NpdGlvblkuc2V0VmFsdWVBdFRpbWUoeSwgSG93bGVyLmN0eC5jdXJyZW50VGltZSk7XG4gICAgICAgICAgICAgIHNvdW5kLl9wYW5uZXIucG9zaXRpb25aLnNldFZhbHVlQXRUaW1lKHosIEhvd2xlci5jdHguY3VycmVudFRpbWUpO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgc291bmQuX3Bhbm5lci5zZXRQb3NpdGlvbih4LCB5LCB6KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG5cbiAgICAgICAgICBzZWxmLl9lbWl0KCdwb3MnLCBzb3VuZC5faWQpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHJldHVybiBzb3VuZC5fcG9zO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgcmV0dXJuIHNlbGY7XG4gIH07XG5cbiAgLyoqXG4gICAqIEdldC9zZXQgdGhlIGRpcmVjdGlvbiB0aGUgYXVkaW8gc291cmNlIGlzIHBvaW50aW5nIGluIHRoZSAzRCBjYXJ0ZXNpYW4gY29vcmRpbmF0ZVxuICAgKiBzcGFjZS4gRGVwZW5kaW5nIG9uIGhvdyBkaXJlY3Rpb24gdGhlIHNvdW5kIGlzLCBiYXNlZCBvbiB0aGUgYGNvbmVgIGF0dHJpYnV0ZXMsXG4gICAqIGEgc291bmQgcG9pbnRpbmcgYXdheSBmcm9tIHRoZSBsaXN0ZW5lciBjYW4gYmUgcXVpZXQgb3Igc2lsZW50LlxuICAgKiBAcGFyYW0gIHtOdW1iZXJ9IHggIFRoZSB4LW9yaWVudGF0aW9uIG9mIHRoZSBzb3VyY2UuXG4gICAqIEBwYXJhbSAge051bWJlcn0geSAgVGhlIHktb3JpZW50YXRpb24gb2YgdGhlIHNvdXJjZS5cbiAgICogQHBhcmFtICB7TnVtYmVyfSB6ICBUaGUgei1vcmllbnRhdGlvbiBvZiB0aGUgc291cmNlLlxuICAgKiBAcGFyYW0gIHtOdW1iZXJ9IGlkIChvcHRpb25hbCkgVGhlIHNvdW5kIElELiBJZiBub25lIGlzIHBhc3NlZCwgYWxsIGluIGdyb3VwIHdpbGwgYmUgdXBkYXRlZC5cbiAgICogQHJldHVybiB7SG93bC9BcnJheX0gICAgUmV0dXJucyBzZWxmIG9yIHRoZSBjdXJyZW50IDNEIHNwYXRpYWwgb3JpZW50YXRpb246IFt4LCB5LCB6XS5cbiAgICovXG4gIEhvd2wucHJvdG90eXBlLm9yaWVudGF0aW9uID0gZnVuY3Rpb24oeCwgeSwgeiwgaWQpIHtcbiAgICB2YXIgc2VsZiA9IHRoaXM7XG5cbiAgICAvLyBTdG9wIHJpZ2h0IGhlcmUgaWYgbm90IHVzaW5nIFdlYiBBdWRpby5cbiAgICBpZiAoIXNlbGYuX3dlYkF1ZGlvKSB7XG4gICAgICByZXR1cm4gc2VsZjtcbiAgICB9XG5cbiAgICAvLyBJZiB0aGUgc291bmQgaGFzbid0IGxvYWRlZCwgYWRkIGl0IHRvIHRoZSBsb2FkIHF1ZXVlIHRvIGNoYW5nZSBvcmllbnRhdGlvbiB3aGVuIGNhcGFibGUuXG4gICAgaWYgKHNlbGYuX3N0YXRlICE9PSAnbG9hZGVkJykge1xuICAgICAgc2VsZi5fcXVldWUucHVzaCh7XG4gICAgICAgIGV2ZW50OiAnb3JpZW50YXRpb24nLFxuICAgICAgICBhY3Rpb246IGZ1bmN0aW9uKCkge1xuICAgICAgICAgIHNlbGYub3JpZW50YXRpb24oeCwgeSwgeiwgaWQpO1xuICAgICAgICB9XG4gICAgICB9KTtcblxuICAgICAgcmV0dXJuIHNlbGY7XG4gICAgfVxuXG4gICAgLy8gU2V0IHRoZSBkZWZhdWx0cyBmb3Igb3B0aW9uYWwgJ3knICYgJ3onLlxuICAgIHkgPSAodHlwZW9mIHkgIT09ICdudW1iZXInKSA/IHNlbGYuX29yaWVudGF0aW9uWzFdIDogeTtcbiAgICB6ID0gKHR5cGVvZiB6ICE9PSAnbnVtYmVyJykgPyBzZWxmLl9vcmllbnRhdGlvblsyXSA6IHo7XG5cbiAgICAvLyBTZXR1cCB0aGUgZ3JvdXAncyBzcGF0aWFsIG9yaWVudGF0aW9uIGlmIG5vIElEIGlzIHBhc3NlZC5cbiAgICBpZiAodHlwZW9mIGlkID09PSAndW5kZWZpbmVkJykge1xuICAgICAgLy8gUmV0dXJuIHRoZSBncm91cCdzIHNwYXRpYWwgb3JpZW50YXRpb24gaWYgbm8gcGFyYW1ldGVycyBhcmUgcGFzc2VkLlxuICAgICAgaWYgKHR5cGVvZiB4ID09PSAnbnVtYmVyJykge1xuICAgICAgICBzZWxmLl9vcmllbnRhdGlvbiA9IFt4LCB5LCB6XTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHJldHVybiBzZWxmLl9vcmllbnRhdGlvbjtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBDaGFuZ2UgdGhlIHNwYXRpYWwgb3JpZW50YXRpb24gb2Ygb25lIG9yIGFsbCBzb3VuZHMgaW4gZ3JvdXAuXG4gICAgdmFyIGlkcyA9IHNlbGYuX2dldFNvdW5kSWRzKGlkKTtcbiAgICBmb3IgKHZhciBpPTA7IGk8aWRzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAvLyBHZXQgdGhlIHNvdW5kLlxuICAgICAgdmFyIHNvdW5kID0gc2VsZi5fc291bmRCeUlkKGlkc1tpXSk7XG5cbiAgICAgIGlmIChzb3VuZCkge1xuICAgICAgICBpZiAodHlwZW9mIHggPT09ICdudW1iZXInKSB7XG4gICAgICAgICAgc291bmQuX29yaWVudGF0aW9uID0gW3gsIHksIHpdO1xuXG4gICAgICAgICAgaWYgKHNvdW5kLl9ub2RlKSB7XG4gICAgICAgICAgICAvLyBDaGVjayBpZiB0aGVyZSBpcyBhIHBhbm5lciBzZXR1cCBhbmQgY3JlYXRlIGEgbmV3IG9uZSBpZiBub3QuXG4gICAgICAgICAgICBpZiAoIXNvdW5kLl9wYW5uZXIpIHtcbiAgICAgICAgICAgICAgLy8gTWFrZSBzdXJlIHdlIGhhdmUgYSBwb3NpdGlvbiB0byBzZXR1cCB0aGUgbm9kZSB3aXRoLlxuICAgICAgICAgICAgICBpZiAoIXNvdW5kLl9wb3MpIHtcbiAgICAgICAgICAgICAgICBzb3VuZC5fcG9zID0gc2VsZi5fcG9zIHx8IFswLCAwLCAtMC41XTtcbiAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgIHNldHVwUGFubmVyKHNvdW5kLCAnc3BhdGlhbCcpO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBpZiAodHlwZW9mIHNvdW5kLl9wYW5uZXIub3JpZW50YXRpb25YICE9PSAndW5kZWZpbmVkJykge1xuICAgICAgICAgICAgICBzb3VuZC5fcGFubmVyLm9yaWVudGF0aW9uWC5zZXRWYWx1ZUF0VGltZSh4LCBIb3dsZXIuY3R4LmN1cnJlbnRUaW1lKTtcbiAgICAgICAgICAgICAgc291bmQuX3Bhbm5lci5vcmllbnRhdGlvblkuc2V0VmFsdWVBdFRpbWUoeSwgSG93bGVyLmN0eC5jdXJyZW50VGltZSk7XG4gICAgICAgICAgICAgIHNvdW5kLl9wYW5uZXIub3JpZW50YXRpb25aLnNldFZhbHVlQXRUaW1lKHosIEhvd2xlci5jdHguY3VycmVudFRpbWUpO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgc291bmQuX3Bhbm5lci5zZXRPcmllbnRhdGlvbih4LCB5LCB6KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG5cbiAgICAgICAgICBzZWxmLl9lbWl0KCdvcmllbnRhdGlvbicsIHNvdW5kLl9pZCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgcmV0dXJuIHNvdW5kLl9vcmllbnRhdGlvbjtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIHJldHVybiBzZWxmO1xuICB9O1xuXG4gIC8qKlxuICAgKiBHZXQvc2V0IHRoZSBwYW5uZXIgbm9kZSdzIGF0dHJpYnV0ZXMgZm9yIGEgc291bmQgb3IgZ3JvdXAgb2Ygc291bmRzLlxuICAgKiBUaGlzIG1ldGhvZCBjYW4gb3B0aW9uYWxsIHRha2UgMCwgMSBvciAyIGFyZ3VtZW50cy5cbiAgICogICBwYW5uZXJBdHRyKCkgLT4gUmV0dXJucyB0aGUgZ3JvdXAncyB2YWx1ZXMuXG4gICAqICAgcGFubmVyQXR0cihpZCkgLT4gUmV0dXJucyB0aGUgc291bmQgaWQncyB2YWx1ZXMuXG4gICAqICAgcGFubmVyQXR0cihvKSAtPiBTZXQncyB0aGUgdmFsdWVzIG9mIGFsbCBzb3VuZHMgaW4gdGhpcyBIb3dsIGdyb3VwLlxuICAgKiAgIHBhbm5lckF0dHIobywgaWQpIC0+IFNldCdzIHRoZSB2YWx1ZXMgb2YgcGFzc2VkIHNvdW5kIGlkLlxuICAgKlxuICAgKiAgIEF0dHJpYnV0ZXM6XG4gICAqICAgICBjb25lSW5uZXJBbmdsZSAtICgzNjAgYnkgZGVmYXVsdCkgQSBwYXJhbWV0ZXIgZm9yIGRpcmVjdGlvbmFsIGF1ZGlvIHNvdXJjZXMsIHRoaXMgaXMgYW4gYW5nbGUsIGluIGRlZ3JlZXMsXG4gICAqICAgICAgICAgICAgICAgICAgICAgIGluc2lkZSBvZiB3aGljaCB0aGVyZSB3aWxsIGJlIG5vIHZvbHVtZSByZWR1Y3Rpb24uXG4gICAqICAgICBjb25lT3V0ZXJBbmdsZSAtICgzNjAgYnkgZGVmYXVsdCkgQSBwYXJhbWV0ZXIgZm9yIGRpcmVjdGlvbmFsIGF1ZGlvIHNvdXJjZXMsIHRoaXMgaXMgYW4gYW5nbGUsIGluIGRlZ3JlZXMsXG4gICAqICAgICAgICAgICAgICAgICAgICAgIG91dHNpZGUgb2Ygd2hpY2ggdGhlIHZvbHVtZSB3aWxsIGJlIHJlZHVjZWQgdG8gYSBjb25zdGFudCB2YWx1ZSBvZiBgY29uZU91dGVyR2FpbmAuXG4gICAqICAgICBjb25lT3V0ZXJHYWluIC0gKDAgYnkgZGVmYXVsdCkgQSBwYXJhbWV0ZXIgZm9yIGRpcmVjdGlvbmFsIGF1ZGlvIHNvdXJjZXMsIHRoaXMgaXMgdGhlIGdhaW4gb3V0c2lkZSBvZiB0aGVcbiAgICogICAgICAgICAgICAgICAgICAgICBgY29uZU91dGVyQW5nbGVgLiBJdCBpcyBhIGxpbmVhciB2YWx1ZSBpbiB0aGUgcmFuZ2UgYFswLCAxXWAuXG4gICAqICAgICBkaXN0YW5jZU1vZGVsIC0gKCdpbnZlcnNlJyBieSBkZWZhdWx0KSBEZXRlcm1pbmVzIGFsZ29yaXRobSB1c2VkIHRvIHJlZHVjZSB2b2x1bWUgYXMgYXVkaW8gbW92ZXMgYXdheSBmcm9tXG4gICAqICAgICAgICAgICAgICAgICAgICAgbGlzdGVuZXIuIENhbiBiZSBgbGluZWFyYCwgYGludmVyc2VgIG9yIGBleHBvbmVudGlhbC5cbiAgICogICAgIG1heERpc3RhbmNlIC0gKDEwMDAwIGJ5IGRlZmF1bHQpIFRoZSBtYXhpbXVtIGRpc3RhbmNlIGJldHdlZW4gc291cmNlIGFuZCBsaXN0ZW5lciwgYWZ0ZXIgd2hpY2ggdGhlIHZvbHVtZVxuICAgKiAgICAgICAgICAgICAgICAgICB3aWxsIG5vdCBiZSByZWR1Y2VkIGFueSBmdXJ0aGVyLlxuICAgKiAgICAgcmVmRGlzdGFuY2UgLSAoMSBieSBkZWZhdWx0KSBBIHJlZmVyZW5jZSBkaXN0YW5jZSBmb3IgcmVkdWNpbmcgdm9sdW1lIGFzIHNvdXJjZSBtb3ZlcyBmdXJ0aGVyIGZyb20gdGhlIGxpc3RlbmVyLlxuICAgKiAgICAgICAgICAgICAgICAgICBUaGlzIGlzIHNpbXBseSBhIHZhcmlhYmxlIG9mIHRoZSBkaXN0YW5jZSBtb2RlbCBhbmQgaGFzIGEgZGlmZmVyZW50IGVmZmVjdCBkZXBlbmRpbmcgb24gd2hpY2ggbW9kZWxcbiAgICogICAgICAgICAgICAgICAgICAgaXMgdXNlZCBhbmQgdGhlIHNjYWxlIG9mIHlvdXIgY29vcmRpbmF0ZXMuIEdlbmVyYWxseSwgdm9sdW1lIHdpbGwgYmUgZXF1YWwgdG8gMSBhdCB0aGlzIGRpc3RhbmNlLlxuICAgKiAgICAgcm9sbG9mZkZhY3RvciAtICgxIGJ5IGRlZmF1bHQpIEhvdyBxdWlja2x5IHRoZSB2b2x1bWUgcmVkdWNlcyBhcyBzb3VyY2UgbW92ZXMgZnJvbSBsaXN0ZW5lci4gVGhpcyBpcyBzaW1wbHkgYVxuICAgKiAgICAgICAgICAgICAgICAgICAgIHZhcmlhYmxlIG9mIHRoZSBkaXN0YW5jZSBtb2RlbCBhbmQgY2FuIGJlIGluIHRoZSByYW5nZSBvZiBgWzAsIDFdYCB3aXRoIGBsaW5lYXJgIGFuZCBgWzAsIFx1MjIxRV1gXG4gICAqICAgICAgICAgICAgICAgICAgICAgd2l0aCBgaW52ZXJzZWAgYW5kIGBleHBvbmVudGlhbGAuXG4gICAqICAgICBwYW5uaW5nTW9kZWwgLSAoJ0hSVEYnIGJ5IGRlZmF1bHQpIERldGVybWluZXMgd2hpY2ggc3BhdGlhbGl6YXRpb24gYWxnb3JpdGhtIGlzIHVzZWQgdG8gcG9zaXRpb24gYXVkaW8uXG4gICAqICAgICAgICAgICAgICAgICAgICAgQ2FuIGJlIGBIUlRGYCBvciBgZXF1YWxwb3dlcmAuXG4gICAqXG4gICAqIEByZXR1cm4ge0hvd2wvT2JqZWN0fSBSZXR1cm5zIHNlbGYgb3IgY3VycmVudCBwYW5uZXIgYXR0cmlidXRlcy5cbiAgICovXG4gIEhvd2wucHJvdG90eXBlLnBhbm5lckF0dHIgPSBmdW5jdGlvbigpIHtcbiAgICB2YXIgc2VsZiA9IHRoaXM7XG4gICAgdmFyIGFyZ3MgPSBhcmd1bWVudHM7XG4gICAgdmFyIG8sIGlkLCBzb3VuZDtcblxuICAgIC8vIFN0b3AgcmlnaHQgaGVyZSBpZiBub3QgdXNpbmcgV2ViIEF1ZGlvLlxuICAgIGlmICghc2VsZi5fd2ViQXVkaW8pIHtcbiAgICAgIHJldHVybiBzZWxmO1xuICAgIH1cblxuICAgIC8vIERldGVybWluZSB0aGUgdmFsdWVzIGJhc2VkIG9uIGFyZ3VtZW50cy5cbiAgICBpZiAoYXJncy5sZW5ndGggPT09IDApIHtcbiAgICAgIC8vIFJldHVybiB0aGUgZ3JvdXAncyBwYW5uZXIgYXR0cmlidXRlIHZhbHVlcy5cbiAgICAgIHJldHVybiBzZWxmLl9wYW5uZXJBdHRyO1xuICAgIH0gZWxzZSBpZiAoYXJncy5sZW5ndGggPT09IDEpIHtcbiAgICAgIGlmICh0eXBlb2YgYXJnc1swXSA9PT0gJ29iamVjdCcpIHtcbiAgICAgICAgbyA9IGFyZ3NbMF07XG5cbiAgICAgICAgLy8gU2V0IHRoZSBncm91J3MgcGFubmVyIGF0dHJpYnV0ZSB2YWx1ZXMuXG4gICAgICAgIGlmICh0eXBlb2YgaWQgPT09ICd1bmRlZmluZWQnKSB7XG4gICAgICAgICAgaWYgKCFvLnBhbm5lckF0dHIpIHtcbiAgICAgICAgICAgIG8ucGFubmVyQXR0ciA9IHtcbiAgICAgICAgICAgICAgY29uZUlubmVyQW5nbGU6IG8uY29uZUlubmVyQW5nbGUsXG4gICAgICAgICAgICAgIGNvbmVPdXRlckFuZ2xlOiBvLmNvbmVPdXRlckFuZ2xlLFxuICAgICAgICAgICAgICBjb25lT3V0ZXJHYWluOiBvLmNvbmVPdXRlckdhaW4sXG4gICAgICAgICAgICAgIGRpc3RhbmNlTW9kZWw6IG8uZGlzdGFuY2VNb2RlbCxcbiAgICAgICAgICAgICAgbWF4RGlzdGFuY2U6IG8ubWF4RGlzdGFuY2UsXG4gICAgICAgICAgICAgIHJlZkRpc3RhbmNlOiBvLnJlZkRpc3RhbmNlLFxuICAgICAgICAgICAgICByb2xsb2ZmRmFjdG9yOiBvLnJvbGxvZmZGYWN0b3IsXG4gICAgICAgICAgICAgIHBhbm5pbmdNb2RlbDogby5wYW5uaW5nTW9kZWxcbiAgICAgICAgICAgIH07XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgc2VsZi5fcGFubmVyQXR0ciA9IHtcbiAgICAgICAgICAgIGNvbmVJbm5lckFuZ2xlOiB0eXBlb2Ygby5wYW5uZXJBdHRyLmNvbmVJbm5lckFuZ2xlICE9PSAndW5kZWZpbmVkJyA/IG8ucGFubmVyQXR0ci5jb25lSW5uZXJBbmdsZSA6IHNlbGYuX2NvbmVJbm5lckFuZ2xlLFxuICAgICAgICAgICAgY29uZU91dGVyQW5nbGU6IHR5cGVvZiBvLnBhbm5lckF0dHIuY29uZU91dGVyQW5nbGUgIT09ICd1bmRlZmluZWQnID8gby5wYW5uZXJBdHRyLmNvbmVPdXRlckFuZ2xlIDogc2VsZi5fY29uZU91dGVyQW5nbGUsXG4gICAgICAgICAgICBjb25lT3V0ZXJHYWluOiB0eXBlb2Ygby5wYW5uZXJBdHRyLmNvbmVPdXRlckdhaW4gIT09ICd1bmRlZmluZWQnID8gby5wYW5uZXJBdHRyLmNvbmVPdXRlckdhaW4gOiBzZWxmLl9jb25lT3V0ZXJHYWluLFxuICAgICAgICAgICAgZGlzdGFuY2VNb2RlbDogdHlwZW9mIG8ucGFubmVyQXR0ci5kaXN0YW5jZU1vZGVsICE9PSAndW5kZWZpbmVkJyA/IG8ucGFubmVyQXR0ci5kaXN0YW5jZU1vZGVsIDogc2VsZi5fZGlzdGFuY2VNb2RlbCxcbiAgICAgICAgICAgIG1heERpc3RhbmNlOiB0eXBlb2Ygby5wYW5uZXJBdHRyLm1heERpc3RhbmNlICE9PSAndW5kZWZpbmVkJyA/IG8ucGFubmVyQXR0ci5tYXhEaXN0YW5jZSA6IHNlbGYuX21heERpc3RhbmNlLFxuICAgICAgICAgICAgcmVmRGlzdGFuY2U6IHR5cGVvZiBvLnBhbm5lckF0dHIucmVmRGlzdGFuY2UgIT09ICd1bmRlZmluZWQnID8gby5wYW5uZXJBdHRyLnJlZkRpc3RhbmNlIDogc2VsZi5fcmVmRGlzdGFuY2UsXG4gICAgICAgICAgICByb2xsb2ZmRmFjdG9yOiB0eXBlb2Ygby5wYW5uZXJBdHRyLnJvbGxvZmZGYWN0b3IgIT09ICd1bmRlZmluZWQnID8gby5wYW5uZXJBdHRyLnJvbGxvZmZGYWN0b3IgOiBzZWxmLl9yb2xsb2ZmRmFjdG9yLFxuICAgICAgICAgICAgcGFubmluZ01vZGVsOiB0eXBlb2Ygby5wYW5uZXJBdHRyLnBhbm5pbmdNb2RlbCAhPT0gJ3VuZGVmaW5lZCcgPyBvLnBhbm5lckF0dHIucGFubmluZ01vZGVsIDogc2VsZi5fcGFubmluZ01vZGVsXG4gICAgICAgICAgfTtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgLy8gUmV0dXJuIHRoaXMgc291bmQncyBwYW5uZXIgYXR0cmlidXRlIHZhbHVlcy5cbiAgICAgICAgc291bmQgPSBzZWxmLl9zb3VuZEJ5SWQocGFyc2VJbnQoYXJnc1swXSwgMTApKTtcbiAgICAgICAgcmV0dXJuIHNvdW5kID8gc291bmQuX3Bhbm5lckF0dHIgOiBzZWxmLl9wYW5uZXJBdHRyO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAoYXJncy5sZW5ndGggPT09IDIpIHtcbiAgICAgIG8gPSBhcmdzWzBdO1xuICAgICAgaWQgPSBwYXJzZUludChhcmdzWzFdLCAxMCk7XG4gICAgfVxuXG4gICAgLy8gVXBkYXRlIHRoZSB2YWx1ZXMgb2YgdGhlIHNwZWNpZmllZCBzb3VuZHMuXG4gICAgdmFyIGlkcyA9IHNlbGYuX2dldFNvdW5kSWRzKGlkKTtcbiAgICBmb3IgKHZhciBpPTA7IGk8aWRzLmxlbmd0aDsgaSsrKSB7XG4gICAgICBzb3VuZCA9IHNlbGYuX3NvdW5kQnlJZChpZHNbaV0pO1xuXG4gICAgICBpZiAoc291bmQpIHtcbiAgICAgICAgLy8gTWVyZ2UgdGhlIG5ldyB2YWx1ZXMgaW50byB0aGUgc291bmQuXG4gICAgICAgIHZhciBwYSA9IHNvdW5kLl9wYW5uZXJBdHRyO1xuICAgICAgICBwYSA9IHtcbiAgICAgICAgICBjb25lSW5uZXJBbmdsZTogdHlwZW9mIG8uY29uZUlubmVyQW5nbGUgIT09ICd1bmRlZmluZWQnID8gby5jb25lSW5uZXJBbmdsZSA6IHBhLmNvbmVJbm5lckFuZ2xlLFxuICAgICAgICAgIGNvbmVPdXRlckFuZ2xlOiB0eXBlb2Ygby5jb25lT3V0ZXJBbmdsZSAhPT0gJ3VuZGVmaW5lZCcgPyBvLmNvbmVPdXRlckFuZ2xlIDogcGEuY29uZU91dGVyQW5nbGUsXG4gICAgICAgICAgY29uZU91dGVyR2FpbjogdHlwZW9mIG8uY29uZU91dGVyR2FpbiAhPT0gJ3VuZGVmaW5lZCcgPyBvLmNvbmVPdXRlckdhaW4gOiBwYS5jb25lT3V0ZXJHYWluLFxuICAgICAgICAgIGRpc3RhbmNlTW9kZWw6IHR5cGVvZiBvLmRpc3RhbmNlTW9kZWwgIT09ICd1bmRlZmluZWQnID8gby5kaXN0YW5jZU1vZGVsIDogcGEuZGlzdGFuY2VNb2RlbCxcbiAgICAgICAgICBtYXhEaXN0YW5jZTogdHlwZW9mIG8ubWF4RGlzdGFuY2UgIT09ICd1bmRlZmluZWQnID8gby5tYXhEaXN0YW5jZSA6IHBhLm1heERpc3RhbmNlLFxuICAgICAgICAgIHJlZkRpc3RhbmNlOiB0eXBlb2Ygby5yZWZEaXN0YW5jZSAhPT0gJ3VuZGVmaW5lZCcgPyBvLnJlZkRpc3RhbmNlIDogcGEucmVmRGlzdGFuY2UsXG4gICAgICAgICAgcm9sbG9mZkZhY3RvcjogdHlwZW9mIG8ucm9sbG9mZkZhY3RvciAhPT0gJ3VuZGVmaW5lZCcgPyBvLnJvbGxvZmZGYWN0b3IgOiBwYS5yb2xsb2ZmRmFjdG9yLFxuICAgICAgICAgIHBhbm5pbmdNb2RlbDogdHlwZW9mIG8ucGFubmluZ01vZGVsICE9PSAndW5kZWZpbmVkJyA/IG8ucGFubmluZ01vZGVsIDogcGEucGFubmluZ01vZGVsXG4gICAgICAgIH07XG5cbiAgICAgICAgLy8gQ3JlYXRlIGEgbmV3IHBhbm5lciBub2RlIGlmIG9uZSBkb2Vzbid0IGFscmVhZHkgZXhpc3QuXG4gICAgICAgIHZhciBwYW5uZXIgPSBzb3VuZC5fcGFubmVyO1xuICAgICAgICBpZiAoIXBhbm5lcikge1xuICAgICAgICAgIC8vIE1ha2Ugc3VyZSB3ZSBoYXZlIGEgcG9zaXRpb24gdG8gc2V0dXAgdGhlIG5vZGUgd2l0aC5cbiAgICAgICAgICBpZiAoIXNvdW5kLl9wb3MpIHtcbiAgICAgICAgICAgIHNvdW5kLl9wb3MgPSBzZWxmLl9wb3MgfHwgWzAsIDAsIC0wLjVdO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIC8vIENyZWF0ZSBhIG5ldyBwYW5uZXIgbm9kZS5cbiAgICAgICAgICBzZXR1cFBhbm5lcihzb3VuZCwgJ3NwYXRpYWwnKTtcbiAgICAgICAgICBwYW5uZXIgPSBzb3VuZC5fcGFubmVyXG4gICAgICAgIH1cblxuICAgICAgICAvLyBVcGRhdGUgdGhlIHBhbm5lciB2YWx1ZXMgb3IgY3JlYXRlIGEgbmV3IHBhbm5lciBpZiBub25lIGV4aXN0cy5cbiAgICAgICAgcGFubmVyLmNvbmVJbm5lckFuZ2xlID0gcGEuY29uZUlubmVyQW5nbGU7XG4gICAgICAgIHBhbm5lci5jb25lT3V0ZXJBbmdsZSA9IHBhLmNvbmVPdXRlckFuZ2xlO1xuICAgICAgICBwYW5uZXIuY29uZU91dGVyR2FpbiA9IHBhLmNvbmVPdXRlckdhaW47XG4gICAgICAgIHBhbm5lci5kaXN0YW5jZU1vZGVsID0gcGEuZGlzdGFuY2VNb2RlbDtcbiAgICAgICAgcGFubmVyLm1heERpc3RhbmNlID0gcGEubWF4RGlzdGFuY2U7XG4gICAgICAgIHBhbm5lci5yZWZEaXN0YW5jZSA9IHBhLnJlZkRpc3RhbmNlO1xuICAgICAgICBwYW5uZXIucm9sbG9mZkZhY3RvciA9IHBhLnJvbGxvZmZGYWN0b3I7XG4gICAgICAgIHBhbm5lci5wYW5uaW5nTW9kZWwgPSBwYS5wYW5uaW5nTW9kZWw7XG4gICAgICB9XG4gICAgfVxuXG4gICAgcmV0dXJuIHNlbGY7XG4gIH07XG5cbiAgLyoqIFNpbmdsZSBTb3VuZCBNZXRob2RzICoqL1xuICAvKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqL1xuXG4gIC8qKlxuICAgKiBBZGQgbmV3IHByb3BlcnRpZXMgdG8gdGhlIGNvcmUgU291bmQgaW5pdC5cbiAgICogQHBhcmFtICB7RnVuY3Rpb259IF9zdXBlciBDb3JlIFNvdW5kIGluaXQgbWV0aG9kLlxuICAgKiBAcmV0dXJuIHtTb3VuZH1cbiAgICovXG4gIFNvdW5kLnByb3RvdHlwZS5pbml0ID0gKGZ1bmN0aW9uKF9zdXBlcikge1xuICAgIHJldHVybiBmdW5jdGlvbigpIHtcbiAgICAgIHZhciBzZWxmID0gdGhpcztcbiAgICAgIHZhciBwYXJlbnQgPSBzZWxmLl9wYXJlbnQ7XG5cbiAgICAgIC8vIFNldHVwIHVzZXItZGVmaW5lZCBkZWZhdWx0IHByb3BlcnRpZXMuXG4gICAgICBzZWxmLl9vcmllbnRhdGlvbiA9IHBhcmVudC5fb3JpZW50YXRpb247XG4gICAgICBzZWxmLl9zdGVyZW8gPSBwYXJlbnQuX3N0ZXJlbztcbiAgICAgIHNlbGYuX3BvcyA9IHBhcmVudC5fcG9zO1xuICAgICAgc2VsZi5fcGFubmVyQXR0ciA9IHBhcmVudC5fcGFubmVyQXR0cjtcblxuICAgICAgLy8gQ29tcGxldGUgaW5pdGlsaXphdGlvbiB3aXRoIGhvd2xlci5qcyBjb3JlIFNvdW5kJ3MgaW5pdCBmdW5jdGlvbi5cbiAgICAgIF9zdXBlci5jYWxsKHRoaXMpO1xuXG4gICAgICAvLyBJZiBhIHN0ZXJlbyBvciBwb3NpdGlvbiB3YXMgc3BlY2lmaWVkLCBzZXQgaXQgdXAuXG4gICAgICBpZiAoc2VsZi5fc3RlcmVvKSB7XG4gICAgICAgIHBhcmVudC5zdGVyZW8oc2VsZi5fc3RlcmVvKTtcbiAgICAgIH0gZWxzZSBpZiAoc2VsZi5fcG9zKSB7XG4gICAgICAgIHBhcmVudC5wb3Moc2VsZi5fcG9zWzBdLCBzZWxmLl9wb3NbMV0sIHNlbGYuX3Bvc1syXSwgc2VsZi5faWQpO1xuICAgICAgfVxuICAgIH07XG4gIH0pKFNvdW5kLnByb3RvdHlwZS5pbml0KTtcblxuICAvKipcbiAgICogT3ZlcnJpZGUgdGhlIFNvdW5kLnJlc2V0IG1ldGhvZCB0byBjbGVhbiB1cCBwcm9wZXJ0aWVzIGZyb20gdGhlIHNwYXRpYWwgcGx1Z2luLlxuICAgKiBAcGFyYW0gIHtGdW5jdGlvbn0gX3N1cGVyIFNvdW5kIHJlc2V0IG1ldGhvZC5cbiAgICogQHJldHVybiB7U291bmR9XG4gICAqL1xuICBTb3VuZC5wcm90b3R5cGUucmVzZXQgPSAoZnVuY3Rpb24oX3N1cGVyKSB7XG4gICAgcmV0dXJuIGZ1bmN0aW9uKCkge1xuICAgICAgdmFyIHNlbGYgPSB0aGlzO1xuICAgICAgdmFyIHBhcmVudCA9IHNlbGYuX3BhcmVudDtcblxuICAgICAgLy8gUmVzZXQgYWxsIHNwYXRpYWwgcGx1Z2luIHByb3BlcnRpZXMgb24gdGhpcyBzb3VuZC5cbiAgICAgIHNlbGYuX29yaWVudGF0aW9uID0gcGFyZW50Ll9vcmllbnRhdGlvbjtcbiAgICAgIHNlbGYuX3N0ZXJlbyA9IHBhcmVudC5fc3RlcmVvO1xuICAgICAgc2VsZi5fcG9zID0gcGFyZW50Ll9wb3M7XG4gICAgICBzZWxmLl9wYW5uZXJBdHRyID0gcGFyZW50Ll9wYW5uZXJBdHRyO1xuXG4gICAgICAvLyBJZiBhIHN0ZXJlbyBvciBwb3NpdGlvbiB3YXMgc3BlY2lmaWVkLCBzZXQgaXQgdXAuXG4gICAgICBpZiAoc2VsZi5fc3RlcmVvKSB7XG4gICAgICAgIHBhcmVudC5zdGVyZW8oc2VsZi5fc3RlcmVvKTtcbiAgICAgIH0gZWxzZSBpZiAoc2VsZi5fcG9zKSB7XG4gICAgICAgIHBhcmVudC5wb3Moc2VsZi5fcG9zWzBdLCBzZWxmLl9wb3NbMV0sIHNlbGYuX3Bvc1syXSwgc2VsZi5faWQpO1xuICAgICAgfSBlbHNlIGlmIChzZWxmLl9wYW5uZXIpIHtcbiAgICAgICAgLy8gRGlzY29ubmVjdCB0aGUgcGFubmVyLlxuICAgICAgICBzZWxmLl9wYW5uZXIuZGlzY29ubmVjdCgwKTtcbiAgICAgICAgc2VsZi5fcGFubmVyID0gdW5kZWZpbmVkO1xuICAgICAgICBwYXJlbnQuX3JlZnJlc2hCdWZmZXIoc2VsZik7XG4gICAgICB9XG5cbiAgICAgIC8vIENvbXBsZXRlIHJlc2V0dGluZyBvZiB0aGUgc291bmQuXG4gICAgICByZXR1cm4gX3N1cGVyLmNhbGwodGhpcyk7XG4gICAgfTtcbiAgfSkoU291bmQucHJvdG90eXBlLnJlc2V0KTtcblxuICAvKiogSGVscGVyIE1ldGhvZHMgKiovXG4gIC8qKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKiovXG5cbiAgLyoqXG4gICAqIENyZWF0ZSBhIG5ldyBwYW5uZXIgbm9kZSBhbmQgc2F2ZSBpdCBvbiB0aGUgc291bmQuXG4gICAqIEBwYXJhbSAge1NvdW5kfSBzb3VuZCBTcGVjaWZpYyBzb3VuZCB0byBzZXR1cCBwYW5uaW5nIG9uLlxuICAgKiBAcGFyYW0ge1N0cmluZ30gdHlwZSBUeXBlIG9mIHBhbm5lciB0byBjcmVhdGU6ICdzdGVyZW8nIG9yICdzcGF0aWFsJy5cbiAgICovXG4gIHZhciBzZXR1cFBhbm5lciA9IGZ1bmN0aW9uKHNvdW5kLCB0eXBlKSB7XG4gICAgdHlwZSA9IHR5cGUgfHwgJ3NwYXRpYWwnO1xuXG4gICAgLy8gQ3JlYXRlIHRoZSBuZXcgcGFubmVyIG5vZGUuXG4gICAgaWYgKHR5cGUgPT09ICdzcGF0aWFsJykge1xuICAgICAgc291bmQuX3Bhbm5lciA9IEhvd2xlci5jdHguY3JlYXRlUGFubmVyKCk7XG4gICAgICBzb3VuZC5fcGFubmVyLmNvbmVJbm5lckFuZ2xlID0gc291bmQuX3Bhbm5lckF0dHIuY29uZUlubmVyQW5nbGU7XG4gICAgICBzb3VuZC5fcGFubmVyLmNvbmVPdXRlckFuZ2xlID0gc291bmQuX3Bhbm5lckF0dHIuY29uZU91dGVyQW5nbGU7XG4gICAgICBzb3VuZC5fcGFubmVyLmNvbmVPdXRlckdhaW4gPSBzb3VuZC5fcGFubmVyQXR0ci5jb25lT3V0ZXJHYWluO1xuICAgICAgc291bmQuX3Bhbm5lci5kaXN0YW5jZU1vZGVsID0gc291bmQuX3Bhbm5lckF0dHIuZGlzdGFuY2VNb2RlbDtcbiAgICAgIHNvdW5kLl9wYW5uZXIubWF4RGlzdGFuY2UgPSBzb3VuZC5fcGFubmVyQXR0ci5tYXhEaXN0YW5jZTtcbiAgICAgIHNvdW5kLl9wYW5uZXIucmVmRGlzdGFuY2UgPSBzb3VuZC5fcGFubmVyQXR0ci5yZWZEaXN0YW5jZTtcbiAgICAgIHNvdW5kLl9wYW5uZXIucm9sbG9mZkZhY3RvciA9IHNvdW5kLl9wYW5uZXJBdHRyLnJvbGxvZmZGYWN0b3I7XG4gICAgICBzb3VuZC5fcGFubmVyLnBhbm5pbmdNb2RlbCA9IHNvdW5kLl9wYW5uZXJBdHRyLnBhbm5pbmdNb2RlbDtcblxuICAgICAgaWYgKHR5cGVvZiBzb3VuZC5fcGFubmVyLnBvc2l0aW9uWCAhPT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgICAgc291bmQuX3Bhbm5lci5wb3NpdGlvblguc2V0VmFsdWVBdFRpbWUoc291bmQuX3Bvc1swXSwgSG93bGVyLmN0eC5jdXJyZW50VGltZSk7XG4gICAgICAgIHNvdW5kLl9wYW5uZXIucG9zaXRpb25ZLnNldFZhbHVlQXRUaW1lKHNvdW5kLl9wb3NbMV0sIEhvd2xlci5jdHguY3VycmVudFRpbWUpO1xuICAgICAgICBzb3VuZC5fcGFubmVyLnBvc2l0aW9uWi5zZXRWYWx1ZUF0VGltZShzb3VuZC5fcG9zWzJdLCBIb3dsZXIuY3R4LmN1cnJlbnRUaW1lKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHNvdW5kLl9wYW5uZXIuc2V0UG9zaXRpb24oc291bmQuX3Bvc1swXSwgc291bmQuX3Bvc1sxXSwgc291bmQuX3Bvc1syXSk7XG4gICAgICB9XG5cbiAgICAgIGlmICh0eXBlb2Ygc291bmQuX3Bhbm5lci5vcmllbnRhdGlvblggIT09ICd1bmRlZmluZWQnKSB7XG4gICAgICAgIHNvdW5kLl9wYW5uZXIub3JpZW50YXRpb25YLnNldFZhbHVlQXRUaW1lKHNvdW5kLl9vcmllbnRhdGlvblswXSwgSG93bGVyLmN0eC5jdXJyZW50VGltZSk7XG4gICAgICAgIHNvdW5kLl9wYW5uZXIub3JpZW50YXRpb25ZLnNldFZhbHVlQXRUaW1lKHNvdW5kLl9vcmllbnRhdGlvblsxXSwgSG93bGVyLmN0eC5jdXJyZW50VGltZSk7XG4gICAgICAgIHNvdW5kLl9wYW5uZXIub3JpZW50YXRpb25aLnNldFZhbHVlQXRUaW1lKHNvdW5kLl9vcmllbnRhdGlvblsyXSwgSG93bGVyLmN0eC5jdXJyZW50VGltZSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBzb3VuZC5fcGFubmVyLnNldE9yaWVudGF0aW9uKHNvdW5kLl9vcmllbnRhdGlvblswXSwgc291bmQuX29yaWVudGF0aW9uWzFdLCBzb3VuZC5fb3JpZW50YXRpb25bMl0pO1xuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICBzb3VuZC5fcGFubmVyID0gSG93bGVyLmN0eC5jcmVhdGVTdGVyZW9QYW5uZXIoKTtcbiAgICAgIHNvdW5kLl9wYW5uZXIucGFuLnNldFZhbHVlQXRUaW1lKHNvdW5kLl9zdGVyZW8sIEhvd2xlci5jdHguY3VycmVudFRpbWUpO1xuICAgIH1cblxuICAgIHNvdW5kLl9wYW5uZXIuY29ubmVjdChzb3VuZC5fbm9kZSk7XG5cbiAgICAvLyBVcGRhdGUgdGhlIGNvbm5lY3Rpb25zLlxuICAgIGlmICghc291bmQuX3BhdXNlZCkge1xuICAgICAgc291bmQuX3BhcmVudC5wYXVzZShzb3VuZC5faWQsIHRydWUpLnBsYXkoc291bmQuX2lkLCB0cnVlKTtcbiAgICB9XG4gIH07XG59KSgpO1xuIiwgImltcG9ydCAqIGFzIFRIUkVFIGZyb20gJ3RocmVlJztcbmltcG9ydCB7IEdMVEZMb2FkZXIgfSBmcm9tICd0aHJlZS9hZGRvbnMvbG9hZGVycy9HTFRGTG9hZGVyLmpzJztcbmltcG9ydCB7IFJvb21FbnZpcm9ubWVudCB9IGZyb20gJ3RocmVlL2FkZG9ucy9lbnZpcm9ubWVudHMvUm9vbUVudmlyb25tZW50LmpzJztcbmltcG9ydCB0eXBlIHsgR2FtZVN0YXRlLCBTdG9yZUZsb29yVHlwZSwgU3RvcmVJbnN0YW5jZSB9IGZyb20gJy4vdHlwZXMnO1xuaW1wb3J0IHsgc2V0VG91Y2hDb250cm9scyB9IGZyb20gJy4vcGxhdGZvcm0nO1xuaW1wb3J0IHsgTWFsbEF1ZGlvIH0gZnJvbSAnLi9zeXN0ZW1zL2F1ZGlvJztcbmltcG9ydCB7IGxvYWRNYWxsVGV4dHVyZXMgfSBmcm9tICcuL3N5c3RlbXMvdGV4dHVyZXMnO1xuaW1wb3J0IHsgQ29sbGlzaW9uV29ybGQgfSBmcm9tICcuL3N5c3RlbXMvY29sbGlzaW9uJztcbmltcG9ydCB7IElzb21ldHJpY0NhbWVyYVJpZyB9IGZyb20gJy4vc3lzdGVtcy9jYW1lcmEnO1xuaW1wb3J0IHsgUGxheWVyQ29udHJvbGxlciB9IGZyb20gJy4vc3lzdGVtcy9wbGF5ZXInO1xuaW1wb3J0IHsgYnVpbGRNYWxsQXJjaGl0ZWN0dXJlIH0gZnJvbSAnLi9zeXN0ZW1zL21hbGxCdWlsZGVyJztcbmltcG9ydCB7IGJ1aWxkQWxsU3RvcmVzIH0gZnJvbSAnLi9zdG9yZXMnO1xuaW1wb3J0IHsgTWFsbE5QQ01hbmFnZXIgfSBmcm9tICcuL3N5c3RlbXMvbnBjcyc7XG5pbXBvcnQgeyBEaWFsb2d1ZVBhbmVsIH0gZnJvbSAnLi9zeXN0ZW1zL2RpYWxvZ3VlUGFuZWwnO1xuXG5hc3luYyBmdW5jdGlvbiBsb2FkT3B0aW9uYWxHTEIocGF0aDogc3RyaW5nKTogUHJvbWlzZTxUSFJFRS5PYmplY3QzRCB8IG51bGw+IHtcbiAgdHJ5IHtcbiAgICBjb25zdCBsb2FkZXIgPSBuZXcgR0xURkxvYWRlcigpO1xuICAgIGNvbnN0IGdsdGYgPSBhd2FpdCBsb2FkZXIubG9hZEFzeW5jKHBhdGgpO1xuICAgIGNvbnN0IG1vZGVsID0gZ2x0Zi5zY2VuZTtcbiAgICBtb2RlbC51cGRhdGVNYXRyaXhXb3JsZCh0cnVlKTtcbiAgICBjb25zdCBib3ggPSBuZXcgVEhSRUUuQm94MygpLnNldEZyb21PYmplY3QobW9kZWwpO1xuICAgIGlmIChpc0Zpbml0ZShib3gubWluLnkpKSB7XG4gICAgICBtb2RlbC5wb3NpdGlvbi55IC09IGJveC5taW4ueTtcbiAgICB9XG4gICAgbW9kZWwudHJhdmVyc2UoKG9iaikgPT4ge1xuICAgICAgaWYgKChvYmogYXMgVEhSRUUuTWVzaCkuaXNNZXNoKSB7XG4gICAgICAgIG9iai5jYXN0U2hhZG93ID0gdHJ1ZTtcbiAgICAgICAgb2JqLnJlY2VpdmVTaGFkb3cgPSB0cnVlO1xuICAgICAgfVxuICAgIH0pO1xuICAgIHJldHVybiBtb2RlbDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIG51bGw7XG4gIH1cbn1cblxuYXN5bmMgZnVuY3Rpb24gaW5pdEdhbWUoKTogUHJvbWlzZTx2b2lkPiB7XG4gIC8vIFdhaXQgYnJpZWZseSBmb3Igb2ZmbGluZSBPRkwgZm9udHMgc28gQ2FudmFzVGV4dHVyZSBzdG9yZSBzaWducyByZW5kZXIgY2xlYW5seVxuICBpZiAoZG9jdW1lbnQuZm9udHMgJiYgZG9jdW1lbnQuZm9udHMucmVhZHkpIHtcbiAgICBhd2FpdCBQcm9taXNlLnJhY2UoW1xuICAgICAgZG9jdW1lbnQuZm9udHMucmVhZHksXG4gICAgICBuZXcgUHJvbWlzZSgocmVzb2x2ZSkgPT4gc2V0VGltZW91dChyZXNvbHZlLCA2MDApKSxcbiAgICBdKTtcbiAgfVxuXG4gIGNvbnN0IGNhbnZhcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnYW1lLWNhbnZhcycpIGFzIEhUTUxDYW52YXNFbGVtZW50O1xuICBjb25zdCBodWRFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQnKSBhcyBIVE1MRGl2RWxlbWVudDtcbiAgY29uc3QgdGl0bGVPdmVybGF5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RpdGxlLW92ZXJsYXknKSBhcyBIVE1MRGl2RWxlbWVudDtcbiAgY29uc3Qgc3RhcnRCdG4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3RhcnQtYnRuJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIGNvbnN0IGxvY0NhdGVnb3J5RWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbG9jYXRpb24tY2F0ZWdvcnknKSBhcyBIVE1MRGl2RWxlbWVudDtcbiAgY29uc3QgbG9jTmFtZUVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2xvY2F0aW9uLW5hbWUnKSBhcyBIVE1MRGl2RWxlbWVudDtcbiAgY29uc3QgbG9jQmFkZ2VFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdsb2NhdGlvbi1iYWRnZScpIGFzIEhUTUxEaXZFbGVtZW50O1xuICBjb25zdCBidG5PdmVydmlldyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tb3ZlcnZpZXcnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgY29uc3QgYnRuQXVkaW8gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWF1ZGlvJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgLy8gMS4gUmVuZGVyZXIgc2V0dXAgd2l0aCByaWNoIHBoeXNpY2FsIHRvbmUgbWFwcGluZ1xuICBjb25zdCByZW5kZXJlciA9IG5ldyBUSFJFRS5XZWJHTFJlbmRlcmVyKHsgY2FudmFzLCBhbnRpYWxpYXM6IHRydWUsIHBvd2VyUHJlZmVyZW5jZTogJ2hpZ2gtcGVyZm9ybWFuY2UnIH0pO1xuICByZW5kZXJlci5zZXRQaXhlbFJhdGlvKE1hdGgubWluKHdpbmRvdy5kZXZpY2VQaXhlbFJhdGlvLCAyKSk7XG4gIHJlbmRlcmVyLnNldFNpemUod2luZG93LmlubmVyV2lkdGgsIHdpbmRvdy5pbm5lckhlaWdodCwgZmFsc2UpO1xuICByZW5kZXJlci5vdXRwdXRDb2xvclNwYWNlID0gVEhSRUUuU1JHQkNvbG9yU3BhY2U7XG4gIHJlbmRlcmVyLnRvbmVNYXBwaW5nID0gVEhSRUUuQUNFU0ZpbG1pY1RvbmVNYXBwaW5nO1xuICByZW5kZXJlci50b25lTWFwcGluZ0V4cG9zdXJlID0gMS4wO1xuICByZW5kZXJlci5zaGFkb3dNYXAuZW5hYmxlZCA9IHRydWU7XG4gIHJlbmRlcmVyLnNoYWRvd01hcC50eXBlID0gVEhSRUUuUENGU2hhZG93TWFwO1xuXG4gIGNhbnZhcy5hZGRFdmVudExpc3RlbmVyKCd3ZWJnbGNvbnRleHRsb3N0JywgKGUpID0+IHtcbiAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gIH0pO1xuXG4gIC8vIDIuIFNjZW5lLCBJQkwgUmVmbGVjdGlvbnMgKFJvb21FbnZpcm9ubWVudCksICYgTmF0dXJhbCBBcmNoaXRlY3R1cmFsIERheWxpZ2h0XG4gIGNvbnN0IHNjZW5lID0gbmV3IFRIUkVFLlNjZW5lKCk7XG4gIHNjZW5lLmJhY2tncm91bmQgPSBuZXcgVEhSRUUuQ29sb3IoMHhkMmUwZWMpO1xuICBzY2VuZS5mb2cgPSBuZXcgVEhSRUUuRm9nKDB4ZDJlMGVjLCAxMzAsIDI3MCk7XG5cbiAgY29uc3QgcG1yZW0gPSBuZXcgVEhSRUUuUE1SRU1HZW5lcmF0b3IocmVuZGVyZXIpO1xuICBjb25zdCBlbnZUZXggPSBwbXJlbS5mcm9tU2NlbmUobmV3IFJvb21FbnZpcm9ubWVudCgpLCAwLjA0KS50ZXh0dXJlO1xuICBzY2VuZS5lbnZpcm9ubWVudCA9IGVudlRleDtcbiAgc2NlbmUuZW52aXJvbm1lbnRJbnRlbnNpdHkgPSAwLjU4O1xuICBwbXJlbS5kaXNwb3NlKCk7XG5cbiAgY29uc3QgaGVtaUxpZ2h0ID0gbmV3IFRIUkVFLkhlbWlzcGhlcmVMaWdodCgweGYyZjdmYywgMHhiY2FlYTAsIDEuMDUpO1xuICBoZW1pTGlnaHQucG9zaXRpb24uc2V0KDAsIDUwLCAwKTtcbiAgc2NlbmUuYWRkKGhlbWlMaWdodCk7XG5cbiAgY29uc3Qgc3VuTGlnaHQgPSBuZXcgVEhSRUUuRGlyZWN0aW9uYWxMaWdodCgweGZmZjFkOSwgMi4xNSk7XG4gIHN1bkxpZ2h0LnBvc2l0aW9uLnNldCgyNCwgNDQsIDIyKTtcbiAgc3VuTGlnaHQuY2FzdFNoYWRvdyA9IHRydWU7XG4gIHN1bkxpZ2h0LnNoYWRvdy5tYXBTaXplLnNldCgyMDQ4LCAyMDQ4KTtcbiAgc3VuTGlnaHQuc2hhZG93LmNhbWVyYS5uZWFyID0gMTA7XG4gIHN1bkxpZ2h0LnNoYWRvdy5jYW1lcmEuZmFyID0gMTIwO1xuICBjb25zdCBzaGFkb3dFeHRlbnQgPSAzNDtcbiAgc3VuTGlnaHQuc2hhZG93LmNhbWVyYS5sZWZ0ID0gLXNoYWRvd0V4dGVudDtcbiAgc3VuTGlnaHQuc2hhZG93LmNhbWVyYS5yaWdodCA9IHNoYWRvd0V4dGVudDtcbiAgc3VuTGlnaHQuc2hhZG93LmNhbWVyYS50b3AgPSBzaGFkb3dFeHRlbnQ7XG4gIHN1bkxpZ2h0LnNoYWRvdy5jYW1lcmEuYm90dG9tID0gLXNoYWRvd0V4dGVudDtcbiAgc3VuTGlnaHQuc2hhZG93LmJpYXMgPSAtMC4wMDA0O1xuICBzdW5MaWdodC5zaGFkb3cubm9ybWFsQmlhcyA9IDAuMDI4O1xuICBzY2VuZS5hZGQoc3VuTGlnaHQpO1xuICBzY2VuZS5hZGQoc3VuTGlnaHQudGFyZ2V0KTtcblxuICAvLyBTdWJ0bGUgY29vbCBhcmNoaXRlY3R1cmFsIGZpbGwgbGlnaHQgZnJvbSBvcHBvc2l0ZSBkaXJlY3Rpb24gZm9yIGNyaXNwIGludGVyaW9yIGRlcHRoXG4gIGNvbnN0IGZpbGxMaWdodCA9IG5ldyBUSFJFRS5EaXJlY3Rpb25hbExpZ2h0KDB4Y2ZlNGZhLCAwLjQ1KTtcbiAgZmlsbExpZ2h0LnBvc2l0aW9uLnNldCgtMzAsIDI2LCAtMjQpO1xuICBzY2VuZS5hZGQoZmlsbExpZ2h0KTtcblxuICAvLyAzLiBTeXN0ZW1zXG4gIGNvbnN0IGNvbGxpc2lvbiA9IG5ldyBDb2xsaXNpb25Xb3JsZCgpO1xuICBjb25zdCBhdWRpbyA9IG5ldyBNYWxsQXVkaW8oKTtcbiAgY29uc3QgY2FtZXJhUmlnID0gbmV3IElzb21ldHJpY0NhbWVyYVJpZyhjYW52YXMsIHdpbmRvdy5pbm5lcldpZHRoIC8gTWF0aC5tYXgoMSwgd2luZG93LmlubmVySGVpZ2h0KSk7XG5cbiAgbGV0IGN1cnJlbnRGbG9vclN1cmZhY2U6IFN0b3JlRmxvb3JUeXBlID0gJ3RlcnJhenpvJztcbiAgY29uc3QgcGxheWVyID0gbmV3IFBsYXllckNvbnRyb2xsZXIoKCkgPT4ge1xuICAgIGF1ZGlvLnBsYXlGb290c3RlcChjdXJyZW50Rmxvb3JTdXJmYWNlKTtcbiAgfSk7XG5cbiAgLy8gNC4gTG9hZCB0ZXh0dXJlcyAmIEdMQiBtb2RlbHMgaW4gcGFyYWxsZWxcbiAgY29uc3QgW3RleHR1cmVzLCBwb3R0ZWRUcmVlVGVtcGxhdGUsIHNob3BwaW5nQ2FydFRlbXBsYXRlLCBucGNUZW1wbGF0ZV0gPSBhd2FpdCBQcm9taXNlLmFsbChbXG4gICAgbG9hZE1hbGxUZXh0dXJlcyhyZW5kZXJlciksXG4gICAgbG9hZE9wdGlvbmFsR0xCKCdhc3NldHMvbW9kZWxzL3BvdHRlZF90cmVlLmdsYicpLFxuICAgIGxvYWRPcHRpb25hbEdMQignYXNzZXRzL21vZGVscy9zaG9wcGluZ19jYXJ0LmdsYicpLFxuICAgIGxvYWRPcHRpb25hbEdMQignYXNzZXRzL21vZGVscy9wbGF5ZXIuZ2xiJyksXG4gICAgcGxheWVyLmxvYWRNb2RlbCgpLFxuICBdKTtcblxuICBzY2VuZS5hZGQocGxheWVyLmdyb3VwKTtcblxuICAvLyA1LiBCdWlsZCBNYWxsIFNoZWxsICYgYWxsIDIwIE1vZHVsYXIgU3RvcmVzXG4gIGNvbnN0IG1hbGxTaGVsbCA9IGJ1aWxkTWFsbEFyY2hpdGVjdHVyZShjb2xsaXNpb24sIHRleHR1cmVzLCBwb3R0ZWRUcmVlVGVtcGxhdGUpO1xuICBzY2VuZS5hZGQobWFsbFNoZWxsLmdyb3VwKTtcblxuICBjb25zdCBzdG9yZXM6IFN0b3JlSW5zdGFuY2VbXSA9IGJ1aWxkQWxsU3RvcmVzKFxuICAgIHNjZW5lLFxuICAgIGNvbGxpc2lvbixcbiAgICB0ZXh0dXJlcyxcbiAgICBzaG9wcGluZ0NhcnRUZW1wbGF0ZSxcbiAgICBwb3R0ZWRUcmVlVGVtcGxhdGVcbiAgKTtcblxuICAvLyA2LiBTcGF3biAyMSBTaG9wa2VlcGVycyAoMjAgc3RvcmVzICsgSW5mbyBEZXNrKSAmIDI4IFdhbGtpbmcgU2hvcHBlcnNcbiAgbGV0IG5wY01hbmFnZXI6IE1hbGxOUENNYW5hZ2VyIHwgbnVsbCA9IG51bGw7XG4gIGlmIChucGNUZW1wbGF0ZSkge1xuICAgIG5wY01hbmFnZXIgPSBuZXcgTWFsbE5QQ01hbmFnZXIobnBjVGVtcGxhdGUsIHN0b3JlcywgY29sbGlzaW9uKTtcbiAgICBzY2VuZS5hZGQobnBjTWFuYWdlci5ncm91cCk7XG4gIH1cblxuICAvLyBTaG9wa2VlcGVyIHNwZWVjaCBidWJibGUgKFJ1c3NpYW4gKyB0cmFuc2xhdGlvbiksIG9uZSBhdCBhIHRpbWVcbiAgbGV0IGRpYWxvZ3VlUGFuZWw6IERpYWxvZ3VlUGFuZWwgfCBudWxsID0gbnVsbDtcbiAgaWYgKG5wY01hbmFnZXIpIHtcbiAgICBkaWFsb2d1ZVBhbmVsID0gbmV3IERpYWxvZ3VlUGFuZWwoXG4gICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2FtZS1jb250YWluZXInKSBhcyBIVE1MRWxlbWVudCxcbiAgICAgIGNhbWVyYVJpZy5jYW1lcmEsXG4gICAgICBucGNNYW5hZ2VyLmdldFNob3BrZWVwZXJBbmNob3JzKCksXG4gICAgICBzdG9yZXNcbiAgICApO1xuICB9XG5cbiAgLy8gNy4gR2FtZSBTdGF0ZVxuICBjb25zdCB2aXNpdGVkU2V0ID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIGNvbnN0IHN0YXRlOiBHYW1lU3RhdGUgPSB7XG4gICAgc2NyZWVuOiAndGl0bGUnLFxuICAgIHNjb3JlOiAwLFxuICAgIGxpdmVzOiAxLFxuICAgIGN1cnJlbnRab25lOiAnXHUwNDEzXHUwNDNCXHUwNDMwXHUwNDMyXHUwNDNEXHUwNDRCXHUwNDM5IFx1MDQzMlx1MDQ0NVx1MDQzRVx1MDQzNCcsXG4gICAgY3VycmVudENhdGVnb3J5OiAnXHUwNDEzXHUwNDEwXHUwNDFCXHUwNDE1XHUwNDIwXHUwNDE1XHUwNDJGIFx1MDQyMlx1MDQyNicsXG4gICAgdmlzaXRlZFN0b3JlczogW10sXG4gICAgdG90YWxTdG9yZXM6IHN0b3Jlcy5sZW5ndGgsXG4gICAgb3ZlcnZpZXdNb2RlOiBmYWxzZSxcbiAgICBtdXRlZDogZmFsc2UsXG4gICAgcGxheWVyOiB7XG4gICAgICB4OiBwbGF5ZXIueCxcbiAgICAgIHk6IDAsXG4gICAgICB6OiBwbGF5ZXIueixcbiAgICAgIHlhdzogcGxheWVyLnlhdyxcbiAgICAgIG1vdmluZzogZmFsc2UsXG4gICAgfSxcbiAgfTtcblxuICBsZXQgcGF1c2VkID0gZmFsc2U7XG4gIGxldCBza3lsaWdodFRpbWUgPSAwO1xuXG4gIGZ1bmN0aW9uIGRldGVjdEN1cnJlbnRab25lKHB4OiBudW1iZXIsIHB6OiBudW1iZXIpOiB2b2lkIHtcbiAgICAvLyBDaGVjayBhbGwgMjAgc3RvcmVzIGZpcnN0XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdG9yZXMubGVuZ3RoOyBpKyspIHtcbiAgICAgIGNvbnN0IHsgZGVmIH0gPSBzdG9yZXNbaV07XG4gICAgICBjb25zdCBodyA9IGRlZi53aWR0aCAqIDAuNTtcbiAgICAgIGNvbnN0IGhkID0gZGVmLmRlcHRoICogMC41O1xuICAgICAgaWYgKHB4ID49IGRlZi54IC0gaHcgJiYgcHggPD0gZGVmLnggKyBodyAmJiBweiA+PSBkZWYueiAtIGhkICYmIHB6IDw9IGRlZi56ICsgaGQpIHtcbiAgICAgICAgY3VycmVudEZsb29yU3VyZmFjZSA9IGRlZi5mbG9vclR5cGU7XG4gICAgICAgIGlmICghdmlzaXRlZFNldC5oYXMoZGVmLmlkKSkge1xuICAgICAgICAgIHZpc2l0ZWRTZXQuYWRkKGRlZi5pZCk7XG4gICAgICAgICAgc3RhdGUudmlzaXRlZFN0b3JlcyA9IEFycmF5LmZyb20odmlzaXRlZFNldCk7XG4gICAgICAgICAgc3RhdGUuc2NvcmUgPSB2aXNpdGVkU2V0LnNpemU7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKHN0YXRlLmN1cnJlbnRab25lICE9PSBkZWYubmFtZSkge1xuICAgICAgICAgIHN0YXRlLmN1cnJlbnRab25lID0gZGVmLm5hbWU7XG4gICAgICAgICAgc3RhdGUuY3VycmVudENhdGVnb3J5ID0gZGVmLmNhdGVnb3J5LnRvVXBwZXJDYXNlKCk7XG4gICAgICAgICAgbG9jTmFtZUVsLnRleHRDb250ZW50ID0gZGVmLm5hbWU7XG4gICAgICAgICAgbG9jQ2F0ZWdvcnlFbC50ZXh0Q29udGVudCA9IGRlZi5jYXRlZ29yeS50b1VwcGVyQ2FzZSgpO1xuICAgICAgICAgIGxvY0JhZGdlRWwuc3R5bGUuYm9yZGVyTGVmdENvbG9yID0gZGVmLnNpZ25CZztcbiAgICAgICAgfVxuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gQ2hlY2sgUHVibGljIFJlc3Ryb29tcyAmIFJlbGF4YXRpb24gTG91bmdlXG4gICAgaWYgKHB4ID49IDQ0ICYmIHB4IDw9IDU0ICYmIHB6ID49IC00MCAmJiBweiA8PSAtMjYpIHtcbiAgICAgIGN1cnJlbnRGbG9vclN1cmZhY2UgPSAnY2VyYW1pYyc7XG4gICAgICB1cGRhdGVab25lVUkoJ1x1MDQyMlx1MDQ0M1x1MDQzMFx1MDQzQlx1MDQzNVx1MDQ0Mlx1MDQ0QicsICdcdTA0MjNcdTA0MTRcdTA0MUVcdTA0MTFcdTA0MjFcdTA0MjJcdTA0MTJcdTA0MTAgXHUwNDIyXHUwNDI2JywgJyMyNTUwNzAnKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKHB4ID49IDQ0ICYmIHB4IDw9IDU0ICYmIHB6ID49IDI2ICYmIHB6IDw9IDQwKSB7XG4gICAgICBjdXJyZW50Rmxvb3JTdXJmYWNlID0gJ3dvb2QnO1xuICAgICAgdXBkYXRlWm9uZVVJKCdcdTA0MTdcdTA0M0VcdTA0M0RcdTA0MzAgXHUwNDNFXHUwNDQyXHUwNDM0XHUwNDRCXHUwNDQ1XHUwNDMwJywgJ1x1MDQyM1x1MDQxNFx1MDQxRVx1MDQxMVx1MDQyMVx1MDQyMlx1MDQxMlx1MDQxMCBcdTA0MjJcdTA0MjYnLCAnIzNiNjA3MCcpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vIFB1YmxpYyBjb3JyaWRvcnMgJiBwbGF6YVxuICAgIGN1cnJlbnRGbG9vclN1cmZhY2UgPSAndGVycmF6em8nO1xuICAgIGlmIChNYXRoLmFicyhweCkgPD0gMTUgJiYgTWF0aC5hYnMocHopIDw9IDE0KSB7XG4gICAgICB1cGRhdGVab25lVUkoJ1x1MDQyNlx1MDQzNVx1MDQzRFx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzQlx1MDQ0Q1x1MDQzRFx1MDQzMFx1MDQ0RiBcdTA0M0ZcdTA0M0JcdTA0M0VcdTA0NDlcdTA0MzBcdTA0MzRcdTA0NEMnLCAnXHUwNDEwXHUwNDIyXHUwNDIwXHUwNDE4XHUwNDIzXHUwNDFDIFx1MDQyMlx1MDQyNicsICcjMWU1Zjc4Jyk7XG4gICAgfSBlbHNlIGlmIChweiA8IC0xNSAmJiBweiA+IC0yNikge1xuICAgICAgdXBkYXRlWm9uZVVJKCdcdTA0MjFcdTA0MzVcdTA0MzJcdTA0MzVcdTA0NDBcdTA0M0RcdTA0NEJcdTA0MzkgXHUwNDMxXHUwNDQzXHUwNDNCXHUwNDRDXHUwNDMyXHUwNDMwXHUwNDQwJywgJ1x1MDQxM1x1MDQxMFx1MDQyMVx1MDQyMlx1MDQyMFx1MDQxRVx1MDQxRFx1MDQxRVx1MDQxQ1x1MDQxOFx1MDQyRiBcdTA0MTggXHUwNDFDXHUwNDFFXHUwNDE0XHUwNDEwJywgJyMxZTVmNzgnKTtcbiAgICB9IGVsc2UgaWYgKHB6ID4gMTUgJiYgcHogPCAyNikge1xuICAgICAgdXBkYXRlWm9uZVVJKCdcdTA0MkVcdTA0MzZcdTA0M0RcdTA0NEJcdTA0MzkgXHUwNDMxXHUwNDQzXHUwNDNCXHUwNDRDXHUwNDMyXHUwNDMwXHUwNDQwJywgJ1x1MDQyMlx1MDQxNVx1MDQyNVx1MDQxRFx1MDQxOFx1MDQxQVx1MDQxMCBcdTA0MTggXHUwNDE0XHUwNDFFXHUwNDFDJywgJyMxZTVmNzgnKTtcbiAgICB9IGVsc2UgaWYgKE1hdGguYWJzKHB4KSA8PSA4ICYmIHB6ID49IDI2KSB7XG4gICAgICB1cGRhdGVab25lVUkoJ1x1MDQxM1x1MDQzQlx1MDQzMFx1MDQzMlx1MDQzRFx1MDQ0Qlx1MDQzOSBcdTA0MzJcdTA0NDVcdTA0M0VcdTA0MzQnLCAnXHUwNDEzXHUwNDEwXHUwNDFCXHUwNDE1XHUwNDIwXHUwNDE1XHUwNDJGIFx1MDQyMlx1MDQyNicsICcjMWU1Zjc4Jyk7XG4gICAgfSBlbHNlIGlmIChNYXRoLmFicyhweCkgPD0gOCAmJiBweiA8PSAtMjYpIHtcbiAgICAgIHVwZGF0ZVpvbmVVSSgnXHUwNDIxXHUwNDM1XHUwNDMyXHUwNDM1XHUwNDQwXHUwNDNEXHUwNDRCXHUwNDM5IFx1MDQzMlx1MDQ0Qlx1MDQ0NVx1MDQzRVx1MDQzNCcsICdcdTA0MTNcdTA0MTBcdTA0MUJcdTA0MTVcdTA0MjBcdTA0MTVcdTA0MkYgXHUwNDIyXHUwNDI2JywgJyMyYjU4NzYnKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdXBkYXRlWm9uZVVJKCdcdTA0MjJcdTA0M0VcdTA0NDBcdTA0MzNcdTA0M0VcdTA0MzJcdTA0MzBcdTA0NEYgXHUwNDMzXHUwNDMwXHUwNDNCXHUwNDM1XHUwNDQwXHUwNDM1XHUwNDRGJywgJ1x1MDQxM1x1MDQxMFx1MDQxQlx1MDQxNVx1MDQyMFx1MDQxNVx1MDQyRiBcdTA0MjJcdTA0MjYnLCAnIzFlNWY3OCcpO1xuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIHVwZGF0ZVpvbmVVSShuYW1lOiBzdHJpbmcsIGNhdGVnb3J5OiBzdHJpbmcsIGNvbG9yOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBpZiAoc3RhdGUuY3VycmVudFpvbmUgPT09IG5hbWUpIHJldHVybjtcbiAgICBzdGF0ZS5jdXJyZW50Wm9uZSA9IG5hbWU7XG4gICAgc3RhdGUuY3VycmVudENhdGVnb3J5ID0gY2F0ZWdvcnk7XG4gICAgbG9jTmFtZUVsLnRleHRDb250ZW50ID0gbmFtZTtcbiAgICBsb2NDYXRlZ29yeUVsLnRleHRDb250ZW50ID0gY2F0ZWdvcnk7XG4gICAgbG9jQmFkZ2VFbC5zdHlsZS5ib3JkZXJMZWZ0Q29sb3IgPSBjb2xvcjtcbiAgfVxuXG4gIGZ1bmN0aW9uIGVudGVyTWFsbCgpOiB2b2lkIHtcbiAgICBpZiAoc3RhdGUuc2NyZWVuID09PSAncGxheWluZycpIHJldHVybjtcbiAgICBzdGF0ZS5zY3JlZW4gPSAncGxheWluZyc7XG4gICAgdGl0bGVPdmVybGF5LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIGh1ZEVsLmNsYXNzTGlzdC5hZGQoJ3Zpc2libGUnKTtcbiAgICBhdWRpby51bmxvY2soKTtcbiAgICBzZXRUb3VjaENvbnRyb2xzKHRydWUsIChkeCwgZHkpID0+IGNhbWVyYVJpZy5yb3RhdGVCeShkeCwgZHkpKTtcbiAgICBjYW1lcmFSaWcuc25hcFRvKHBsYXllci54LCBwbGF5ZXIueik7XG4gIH1cblxuICBzdGFydEJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIGVudGVyTWFsbCk7XG5cbiAgYnRuT3ZlcnZpZXcuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgY29uc3QgbmV4dCA9ICFjYW1lcmFSaWcuaXNPdmVydmlldygpO1xuICAgIGNhbWVyYVJpZy5zZXRPdmVydmlldyhuZXh0KTtcbiAgICBzdGF0ZS5vdmVydmlld01vZGUgPSBuZXh0O1xuICAgIGJ0bk92ZXJ2aWV3LmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsIG5leHQpO1xuICAgIGJ0bk92ZXJ2aWV3LnRleHRDb250ZW50ID0gbmV4dCA/ICdGb2xsb3cgVmlldycgOiAnT3ZlcnZpZXcnO1xuICB9KTtcblxuICBidG5BdWRpby5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICBhdWRpby51bmxvY2soKTtcbiAgICBjb25zdCBtdXRlZCA9IGF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICBzdGF0ZS5tdXRlZCA9IG11dGVkO1xuICAgIGJ0bkF1ZGlvLnRleHRDb250ZW50ID0gbXV0ZWQgPyAnU291bmQgT2ZmJyA6ICdTb3VuZCBPbic7XG4gIH0pO1xuXG4gIC8vIFJlc2l6ZSBoYW5kbGVyXG4gIGNvbnN0IG9uUmVzaXplID0gKCk6IHZvaWQgPT4ge1xuICAgIGNvbnN0IHcgPSB3aW5kb3cuaW5uZXJXaWR0aDtcbiAgICBjb25zdCBoID0gd2luZG93LmlubmVySGVpZ2h0O1xuICAgIHJlbmRlcmVyLnNldFNpemUodywgaCwgZmFsc2UpO1xuICAgIGNhbWVyYVJpZy5yZXNpemUodywgaCk7XG4gIH07XG4gIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdyZXNpemUnLCBvblJlc2l6ZSk7XG5cbiAgLy8gU2ltdWxhdGlvbiBzdGVwICh1c2VkIGJ5IGJvdGggUkFGIGxvb3AgYW5kIGRldGVybWluaXN0aWMgd2luZG93LmdhbWUuc2ltKVxuICBmdW5jdGlvbiBzdGVwU2ltdWxhdGlvbihkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKHBhdXNlZCkgcmV0dXJuO1xuXG4gICAgY29uc3QgYWxsb3dNb3ZlID0gc3RhdGUuc2NyZWVuID09PSAncGxheWluZyc7XG4gICAgcGxheWVyLnVwZGF0ZShkdCwgY2FtZXJhUmlnLmdldFlhdygpLCBjb2xsaXNpb24sIGFsbG93TW92ZSk7XG4gICAgZGV0ZWN0Q3VycmVudFpvbmUocGxheWVyLngsIHBsYXllci56KTtcblxuICAgIGlmIChucGNNYW5hZ2VyKSB7XG4gICAgICBucGNNYW5hZ2VyLnVwZGF0ZShkdCwgcGxheWVyLngsIHBsYXllci56KTtcbiAgICB9XG5cbiAgICAvLyBTdWJ0bGUgc2hpZnRpbmcgc2t5bGlnaHQgYW5nbGUgJiBzaGFkb3cgY2FtZXJhIGZvbGxvd2luZyB0aGUgcGxheWVyXG4gICAgc2t5bGlnaHRUaW1lICs9IGR0ICogMC4wNDtcbiAgICBjb25zdCBzdW5PZmZzZXRYID0gMjAgKyBNYXRoLnNpbihza3lsaWdodFRpbWUpICogNjtcbiAgICBjb25zdCBzdW5PZmZzZXRaID0gMTggKyBNYXRoLmNvcyhza3lsaWdodFRpbWUpICogNTtcbiAgICBzdW5MaWdodC5wb3NpdGlvbi5zZXQocGxheWVyLnggKyBzdW5PZmZzZXRYLCA0NCwgcGxheWVyLnogKyBzdW5PZmZzZXRaKTtcbiAgICBzdW5MaWdodC50YXJnZXQucG9zaXRpb24uc2V0KHBsYXllci54LCAwLCBwbGF5ZXIueik7XG4gICAgc3VuTGlnaHQudGFyZ2V0LnVwZGF0ZU1hdHJpeFdvcmxkKCk7XG5cbiAgICBjYW1lcmFSaWcudXBkYXRlKGR0LCBwbGF5ZXIueCwgcGxheWVyLnosIHN0YXRlLnNjcmVlbiA9PT0gJ3RpdGxlJyk7XG5cbiAgICBpZiAoZGlhbG9ndWVQYW5lbCkge1xuICAgICAgZGlhbG9ndWVQYW5lbC51cGRhdGUocGxheWVyLngsIHBsYXllci56LCBzdGF0ZS5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJiAhc3RhdGUub3ZlcnZpZXdNb2RlKTtcbiAgICB9XG5cbiAgICBzdGF0ZS5wbGF5ZXIueCA9IE51bWJlcihwbGF5ZXIueC50b0ZpeGVkKDIpKTtcbiAgICBzdGF0ZS5wbGF5ZXIueSA9IDA7XG4gICAgc3RhdGUucGxheWVyLnogPSBOdW1iZXIocGxheWVyLnoudG9GaXhlZCgyKSk7XG4gICAgc3RhdGUucGxheWVyLnlhdyA9IE51bWJlcihwbGF5ZXIueWF3LnRvRml4ZWQoMikpO1xuICAgIHN0YXRlLnBsYXllci5tb3ZpbmcgPSBwbGF5ZXIuaXNNb3Zpbmc7XG4gIH1cblxuICAvLyBFeHBvc2UgdHlwZWQgd2luZG93LmdhbWUgaGFuZGxlXG4gIHdpbmRvdy5nYW1lID0ge1xuICAgIHN0YXRlLFxuICAgIHNpbShzZWNvbmRzOiBudW1iZXIpOiB2b2lkIHtcbiAgICAgIGNvbnN0IGZpeGVkID0gMSAvIDYwO1xuICAgICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCgxLCBNYXRoLnJvdW5kKHNlY29uZHMgLyBmaXhlZCkpO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdGVwczsgaSsrKSB7XG4gICAgICAgIHN0ZXBTaW11bGF0aW9uKGZpeGVkKTtcbiAgICAgIH1cbiAgICAgIHJlbmRlcmVyLnJlbmRlcihzY2VuZSwgY2FtZXJhUmlnLmNhbWVyYSk7XG4gICAgfSxcbiAgICBwYXVzZSgpOiB2b2lkIHtcbiAgICAgIHBhdXNlZCA9IHRydWU7XG4gICAgfSxcbiAgICByZXN1bWUoKTogdm9pZCB7XG4gICAgICBwYXVzZWQgPSBmYWxzZTtcbiAgICB9LFxuICAgIHRlbGVwb3J0VG8oeDogbnVtYmVyLCB6OiBudW1iZXIsIHlhdz86IG51bWJlcik6IHZvaWQge1xuICAgICAgY29uc3QgcmVzb2x2ZWQgPSBjb2xsaXNpb24ucmVzb2x2ZUNpcmNsZSh4LCB6LCAwLjM4KTtcbiAgICAgIHBsYXllci50ZWxlcG9ydChyZXNvbHZlZC54LCByZXNvbHZlZC56LCB5YXcpO1xuICAgICAgZGV0ZWN0Q3VycmVudFpvbmUocGxheWVyLngsIHBsYXllci56KTtcbiAgICAgIGNhbWVyYVJpZy5zbmFwVG8ocGxheWVyLngsIHBsYXllci56KTtcbiAgICAgIHJlbmRlcmVyLnJlbmRlcihzY2VuZSwgY2FtZXJhUmlnLmNhbWVyYSk7XG4gICAgfSxcbiAgICB0ZWxlcG9ydFRvU3RvcmUoc3RvcmVJZE9yTnVtYmVyOiBzdHJpbmcgfCBudW1iZXIpOiBib29sZWFuIHtcbiAgICAgIGNvbnN0IG1hdGNoID0gc3RvcmVzLmZpbmQoXG4gICAgICAgIChzKSA9PiBzLmRlZi5pZCA9PT0gc3RvcmVJZE9yTnVtYmVyIHx8IHMuZGVmLm51bWJlciA9PT0gc3RvcmVJZE9yTnVtYmVyXG4gICAgICApO1xuICAgICAgaWYgKCFtYXRjaCkgcmV0dXJuIGZhbHNlO1xuICAgICAgY29uc3QgcmVzb2x2ZWQgPSBjb2xsaXNpb24ucmVzb2x2ZUNpcmNsZShtYXRjaC5lbnRyeVBvaW50LngsIG1hdGNoLmVudHJ5UG9pbnQueiwgMC4zOCk7XG4gICAgICBwbGF5ZXIudGVsZXBvcnQocmVzb2x2ZWQueCwgcmVzb2x2ZWQueik7XG4gICAgICBkZXRlY3RDdXJyZW50Wm9uZShwbGF5ZXIueCwgcGxheWVyLnopO1xuICAgICAgY2FtZXJhUmlnLnNuYXBUbyhwbGF5ZXIueCwgcGxheWVyLnopO1xuICAgICAgcmVuZGVyZXIucmVuZGVyKHNjZW5lLCBjYW1lcmFSaWcuY2FtZXJhKTtcbiAgICAgIHJldHVybiB0cnVlO1xuICAgIH0sXG4gICAgZ2V0U3RvcmVMaXN0KCkge1xuICAgICAgcmV0dXJuIHN0b3Jlcy5tYXAoKHMpID0+ICh7XG4gICAgICAgIGlkOiBzLmRlZi5pZCxcbiAgICAgICAgbnVtYmVyOiBzLmRlZi5udW1iZXIsXG4gICAgICAgIG5hbWU6IHMuZGVmLm5hbWUsXG4gICAgICAgIGNhdGVnb3J5OiBzLmRlZi5jYXRlZ29yeSxcbiAgICAgICAgZW50cnlQb2ludDogeyAuLi5zLmVudHJ5UG9pbnQgfSxcbiAgICAgIH0pKTtcbiAgICB9LFxuICAgIHNldE92ZXJ2aWV3KGVuYWJsZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICAgIGNhbWVyYVJpZy5zZXRPdmVydmlldyhlbmFibGVkKTtcbiAgICAgIHN0YXRlLm92ZXJ2aWV3TW9kZSA9IGVuYWJsZWQ7XG4gICAgICBidG5PdmVydmlldy5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBlbmFibGVkKTtcbiAgICAgIGJ0bk92ZXJ2aWV3LnRleHRDb250ZW50ID0gZW5hYmxlZCA/ICdGb2xsb3cgVmlldycgOiAnT3ZlcnZpZXcnO1xuICAgIH0sXG4gIH07XG5cbiAgLy8gTWFpbiByZW5kZXIgbG9vcCB1c2luZyBUSFJFRS5UaW1lclxuICBjb25zdCB0aW1lciA9IG5ldyBUSFJFRS5UaW1lcigpO1xuICBmdW5jdGlvbiBhbmltYXRlKHRpbWU/OiBudW1iZXIpOiB2b2lkIHtcbiAgICByZXF1ZXN0QW5pbWF0aW9uRnJhbWUoYW5pbWF0ZSk7XG4gICAgdGltZXIudXBkYXRlKHRpbWUpO1xuICAgIGNvbnN0IGR0ID0gTWF0aC5taW4odGltZXIuZ2V0RGVsdGEoKSwgMC4wNSk7XG4gICAgc3RlcFNpbXVsYXRpb24oZHQpO1xuICAgIHJlbmRlcmVyLnJlbmRlcihzY2VuZSwgY2FtZXJhUmlnLmNhbWVyYSk7XG4gIH1cblxuICAvLyBJbml0aWFsIHN5bmMgJiBzdGFydCBsb29wXG4gIGRldGVjdEN1cnJlbnRab25lKHBsYXllci54LCBwbGF5ZXIueik7XG4gIGNhbWVyYVJpZy51cGRhdGUoMC4wMTYsIHBsYXllci54LCBwbGF5ZXIueiwgdHJ1ZSk7XG4gIHJlbmRlcmVyLnJlbmRlcihzY2VuZSwgY2FtZXJhUmlnLmNhbWVyYSk7XG4gIHJlcXVlc3RBbmltYXRpb25GcmFtZShhbmltYXRlKTtcbn1cblxuaW5pdEdhbWUoKS5jYXRjaCgoZXJyKSA9PiB7XG4gIGNvbnNvbGUuZXJyb3IoJ0ZhaWxlZCB0byBpbml0aWFsaXplIEdyYW5kIE1hbGwgRXhwbG9yZXI6JywgZXJyKTtcbn0pO1xuIiwgImV4cG9ydCBmdW5jdGlvbiBzZXRUb3VjaENvbnRyb2xzKFxuICBlbmFibGVkOiBib29sZWFuLFxuICBvbkxvb2s/OiAoZHg6IG51bWJlciwgZHk6IG51bWJlcikgPT4gdm9pZFxuKTogdm9pZCB7XG4gIGlmICghZW5hYmxlZCkge1xuICAgIHdpbmRvdy5waWxsb3dmb3J0Py5nYW1lcGFkPy5zZXRDb250cm9scyhudWxsKTtcbiAgICByZXR1cm47XG4gIH1cbiAgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKHtcbiAgICBkcGFkOiAnd2FzZCcsXG4gICAgbG9vazogb25Mb29rLFxuICAgIHpvb206IHRydWUsXG4gIH0pO1xufVxuIiwgImltcG9ydCB7IEhvd2wsIEhvd2xlciB9IGZyb20gJ2hvd2xlcic7XG5pbXBvcnQgdHlwZSB7IFN0b3JlRmxvb3JUeXBlIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgY2xhc3MgTWFsbEF1ZGlvIHtcbiAgcHJpdmF0ZSBhbWJpZW5jZTogSG93bCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHN0ZXBNYXJibGU6IEhvd2wgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBzdGVwV29vZDogSG93bCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHVubG9ja2VkID0gZmFsc2U7XG4gIHByaXZhdGUgbXV0ZWQgPSBmYWxzZTtcblxuICBwdWJsaWMgdW5sb2NrKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnVubG9ja2VkKSByZXR1cm47XG4gICAgdGhpcy51bmxvY2tlZCA9IHRydWU7XG5cbiAgICB0cnkge1xuICAgICAgdGhpcy5hbWJpZW5jZSA9IG5ldyBIb3dsKHtcbiAgICAgICAgc3JjOiBbJ2Fzc2V0cy9hdWRpby9tYWxsX2FtYmllbmNlLm1wMyddLFxuICAgICAgICBsb29wOiB0cnVlLFxuICAgICAgICB2b2x1bWU6IDAuMjQsXG4gICAgICAgIGh0bWw1OiBmYWxzZSxcbiAgICAgIH0pO1xuXG4gICAgICB0aGlzLnN0ZXBNYXJibGUgPSBuZXcgSG93bCh7XG4gICAgICAgIHNyYzogWydhc3NldHMvYXVkaW8vc3RlcF9tYXJibGUud2F2J10sXG4gICAgICAgIHZvbHVtZTogMC4yMixcbiAgICAgIH0pO1xuXG4gICAgICB0aGlzLnN0ZXBXb29kID0gbmV3IEhvd2woe1xuICAgICAgICBzcmM6IFsnYXNzZXRzL2F1ZGlvL3N0ZXBfd29vZC53YXYnXSxcbiAgICAgICAgdm9sdW1lOiAwLjI0LFxuICAgICAgfSk7XG5cbiAgICAgIGlmICghdGhpcy5tdXRlZCkge1xuICAgICAgICB0aGlzLmFtYmllbmNlLnBsYXkoKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEF1ZGlvIGlzIG9wdGlvbmFsIGlmIGJsb2NrZWQgb3IgdW5zdXBwb3J0ZWQgaW4gaGVhZGxlc3MgYnJvd3NlclxuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBwbGF5Rm9vdHN0ZXAoc3VyZmFjZTogU3RvcmVGbG9vclR5cGUpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMudW5sb2NrZWQgfHwgdGhpcy5tdXRlZCkgcmV0dXJuO1xuICAgIGNvbnN0IHNvdW5kID0gc3VyZmFjZSA9PT0gJ3dvb2QnID8gdGhpcy5zdGVwV29vZCA6IHRoaXMuc3RlcE1hcmJsZTtcbiAgICBpZiAoIXNvdW5kKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGlkID0gc291bmQucGxheSgpO1xuICAgICAgc291bmQucmF0ZSgwLjkyICsgTWF0aC5yYW5kb20oKSAqIDAuMTYsIGlkKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIElnbm9yZSBhdWRpbyBlcnJvcnNcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgdG9nZ2xlTXV0ZSgpOiBib29sZWFuIHtcbiAgICB0aGlzLm11dGVkID0gIXRoaXMubXV0ZWQ7XG4gICAgSG93bGVyLm11dGUodGhpcy5tdXRlZCk7XG4gICAgaWYgKCF0aGlzLm11dGVkICYmIHRoaXMudW5sb2NrZWQgJiYgdGhpcy5hbWJpZW5jZSAmJiAhdGhpcy5hbWJpZW5jZS5wbGF5aW5nKCkpIHtcbiAgICAgIHRoaXMuYW1iaWVuY2UucGxheSgpO1xuICAgIH1cbiAgICByZXR1cm4gdGhpcy5tdXRlZDtcbiAgfVxuXG4gIHB1YmxpYyBpc011dGVkKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLm11dGVkO1xuICB9XG59XG4iLCAiaW1wb3J0ICogYXMgVEhSRUUgZnJvbSAndGhyZWUnO1xuXG5leHBvcnQgaW50ZXJmYWNlIFBCUlRleHR1cmVTZXQge1xuICBtYXA6IFRIUkVFLlRleHR1cmU7XG4gIG5vcm1hbE1hcDogVEhSRUUuVGV4dHVyZTtcbiAgcm91Z2huZXNzTWFwOiBUSFJFRS5UZXh0dXJlO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIE1hbGxUZXh0dXJlcyB7XG4gIHRlcnJhenpvOiBUSFJFRS5UZXh0dXJlO1xuICB0ZXJyYXp6b05vcm1hbDogVEhSRUUuVGV4dHVyZTtcbiAgdGVycmF6em9Sb3VnaG5lc3M6IFRIUkVFLlRleHR1cmU7XG4gIHdvb2Q6IFRIUkVFLlRleHR1cmU7XG4gIHdvb2ROb3JtYWw6IFRIUkVFLlRleHR1cmU7XG4gIHdvb2RSb3VnaG5lc3M6IFRIUkVFLlRleHR1cmU7XG4gIGNlcmFtaWM6IFRIUkVFLlRleHR1cmU7XG4gIGNlcmFtaWNOb3JtYWw6IFRIUkVFLlRleHR1cmU7XG4gIGNlcmFtaWNSb3VnaG5lc3M6IFRIUkVFLlRleHR1cmU7XG4gIHBsYXN0ZXI6IFRIUkVFLlRleHR1cmU7XG4gIHBsYXN0ZXJOb3JtYWw6IFRIUkVFLlRleHR1cmU7XG4gIHBsYXN0ZXJSb3VnaG5lc3M6IFRIUkVFLlRleHR1cmU7XG59XG5cbmZ1bmN0aW9uIGNvbmZpZ3VyZVRpbGVUZXh0dXJlKFxuICB0ZXg6IFRIUkVFLlRleHR1cmUsXG4gIHJlcGVhdFg6IG51bWJlcixcbiAgcmVwZWF0WTogbnVtYmVyLFxuICBtYXhBbmlzb3Ryb3B5OiBudW1iZXIsXG4gIGlzQ29sb3I6IGJvb2xlYW5cbik6IFRIUkVFLlRleHR1cmUge1xuICBpZiAoaXNDb2xvcikge1xuICAgIHRleC5jb2xvclNwYWNlID0gVEhSRUUuU1JHQkNvbG9yU3BhY2U7XG4gIH1cbiAgdGV4LndyYXBTID0gVEhSRUUuUmVwZWF0V3JhcHBpbmc7XG4gIHRleC53cmFwVCA9IFRIUkVFLlJlcGVhdFdyYXBwaW5nO1xuICB0ZXgucmVwZWF0LnNldChyZXBlYXRYLCByZXBlYXRZKTtcbiAgdGV4LmFuaXNvdHJvcHkgPSBNYXRoLm1pbig4LCBtYXhBbmlzb3Ryb3B5KTtcbiAgdGV4Lm5lZWRzVXBkYXRlID0gdHJ1ZTtcbiAgcmV0dXJuIHRleDtcbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxvYWRNYWxsVGV4dHVyZXMocmVuZGVyZXI6IFRIUkVFLldlYkdMUmVuZGVyZXIpOiBQcm9taXNlPE1hbGxUZXh0dXJlcz4ge1xuICBjb25zdCBsb2FkZXIgPSBuZXcgVEhSRUUuVGV4dHVyZUxvYWRlcigpO1xuICBjb25zdCBtYXhBbmlzbyA9IHJlbmRlcmVyLmNhcGFiaWxpdGllcy5nZXRNYXhBbmlzb3Ryb3B5KCk7XG5cbiAgY29uc3QgW1xuICAgIHRlcnJhenpvLFxuICAgIHRlcnJhenpvTm9ybWFsLFxuICAgIHRlcnJhenpvUm91Z2huZXNzLFxuICAgIHdvb2QsXG4gICAgd29vZE5vcm1hbCxcbiAgICB3b29kUm91Z2huZXNzLFxuICAgIGNlcmFtaWMsXG4gICAgY2VyYW1pY05vcm1hbCxcbiAgICBjZXJhbWljUm91Z2huZXNzLFxuICAgIHBsYXN0ZXIsXG4gICAgcGxhc3Rlck5vcm1hbCxcbiAgICBwbGFzdGVyUm91Z2huZXNzLFxuICBdID0gYXdhaXQgUHJvbWlzZS5hbGwoW1xuICAgIGxvYWRlci5sb2FkQXN5bmMoJ2Fzc2V0cy90ZXh0dXJlcy9tYWxsX3RlcnJhenpvLnBuZycpLFxuICAgIGxvYWRlci5sb2FkQXN5bmMoJ2Fzc2V0cy90ZXh0dXJlcy9tYWxsX3RlcnJhenpvX25vcm1hbC5wbmcnKSxcbiAgICBsb2FkZXIubG9hZEFzeW5jKCdhc3NldHMvdGV4dHVyZXMvbWFsbF90ZXJyYXp6b19yb3VnaG5lc3MucG5nJyksXG4gICAgbG9hZGVyLmxvYWRBc3luYygnYXNzZXRzL3RleHR1cmVzL3dvb2RfcGFycXVldC5wbmcnKSxcbiAgICBsb2FkZXIubG9hZEFzeW5jKCdhc3NldHMvdGV4dHVyZXMvd29vZF9wYXJxdWV0X25vcm1hbC5wbmcnKSxcbiAgICBsb2FkZXIubG9hZEFzeW5jKCdhc3NldHMvdGV4dHVyZXMvd29vZF9wYXJxdWV0X3JvdWdobmVzcy5wbmcnKSxcbiAgICBsb2FkZXIubG9hZEFzeW5jKCdhc3NldHMvdGV4dHVyZXMvY2VyYW1pY190aWxlLnBuZycpLFxuICAgIGxvYWRlci5sb2FkQXN5bmMoJ2Fzc2V0cy90ZXh0dXJlcy9jZXJhbWljX3RpbGVfbm9ybWFsLnBuZycpLFxuICAgIGxvYWRlci5sb2FkQXN5bmMoJ2Fzc2V0cy90ZXh0dXJlcy9jZXJhbWljX3RpbGVfcm91Z2huZXNzLnBuZycpLFxuICAgIGxvYWRlci5sb2FkQXN5bmMoJ2Fzc2V0cy90ZXh0dXJlcy93YWxsX3BsYXN0ZXIucG5nJyksXG4gICAgbG9hZGVyLmxvYWRBc3luYygnYXNzZXRzL3RleHR1cmVzL3dhbGxfcGxhc3Rlcl9ub3JtYWwucG5nJyksXG4gICAgbG9hZGVyLmxvYWRBc3luYygnYXNzZXRzL3RleHR1cmVzL3dhbGxfcGxhc3Rlcl9yb3VnaG5lc3MucG5nJyksXG4gIF0pO1xuXG4gIHJldHVybiB7XG4gICAgdGVycmF6em86IGNvbmZpZ3VyZVRpbGVUZXh0dXJlKHRlcnJhenpvLCAxLCAxLCBtYXhBbmlzbywgdHJ1ZSksXG4gICAgdGVycmF6em9Ob3JtYWw6IGNvbmZpZ3VyZVRpbGVUZXh0dXJlKHRlcnJhenpvTm9ybWFsLCAxLCAxLCBtYXhBbmlzbywgZmFsc2UpLFxuICAgIHRlcnJhenpvUm91Z2huZXNzOiBjb25maWd1cmVUaWxlVGV4dHVyZSh0ZXJyYXp6b1JvdWdobmVzcywgMSwgMSwgbWF4QW5pc28sIGZhbHNlKSxcbiAgICB3b29kOiBjb25maWd1cmVUaWxlVGV4dHVyZSh3b29kLCAxLCAxLCBtYXhBbmlzbywgdHJ1ZSksXG4gICAgd29vZE5vcm1hbDogY29uZmlndXJlVGlsZVRleHR1cmUod29vZE5vcm1hbCwgMSwgMSwgbWF4QW5pc28sIGZhbHNlKSxcbiAgICB3b29kUm91Z2huZXNzOiBjb25maWd1cmVUaWxlVGV4dHVyZSh3b29kUm91Z2huZXNzLCAxLCAxLCBtYXhBbmlzbywgZmFsc2UpLFxuICAgIGNlcmFtaWM6IGNvbmZpZ3VyZVRpbGVUZXh0dXJlKGNlcmFtaWMsIDEsIDEsIG1heEFuaXNvLCB0cnVlKSxcbiAgICBjZXJhbWljTm9ybWFsOiBjb25maWd1cmVUaWxlVGV4dHVyZShjZXJhbWljTm9ybWFsLCAxLCAxLCBtYXhBbmlzbywgZmFsc2UpLFxuICAgIGNlcmFtaWNSb3VnaG5lc3M6IGNvbmZpZ3VyZVRpbGVUZXh0dXJlKGNlcmFtaWNSb3VnaG5lc3MsIDEsIDEsIG1heEFuaXNvLCBmYWxzZSksXG4gICAgcGxhc3RlcjogY29uZmlndXJlVGlsZVRleHR1cmUocGxhc3RlciwgMSwgMSwgbWF4QW5pc28sIHRydWUpLFxuICAgIHBsYXN0ZXJOb3JtYWw6IGNvbmZpZ3VyZVRpbGVUZXh0dXJlKHBsYXN0ZXJOb3JtYWwsIDEsIDEsIG1heEFuaXNvLCBmYWxzZSksXG4gICAgcGxhc3RlclJvdWdobmVzczogY29uZmlndXJlVGlsZVRleHR1cmUocGxhc3RlclJvdWdobmVzcywgMSwgMSwgbWF4QW5pc28sIGZhbHNlKSxcbiAgfTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNsb25lVGlsZWRUZXh0dXJlKFxuICBiYXNlOiBUSFJFRS5UZXh0dXJlLFxuICByZXBlYXRYOiBudW1iZXIsXG4gIHJlcGVhdFk6IG51bWJlcixcbiAgaXNDb2xvciA9IHRydWVcbik6IFRIUkVFLlRleHR1cmUge1xuICBjb25zdCB0ID0gYmFzZS5jbG9uZSgpO1xuICBpZiAoaXNDb2xvcikge1xuICAgIHQuY29sb3JTcGFjZSA9IFRIUkVFLlNSR0JDb2xvclNwYWNlO1xuICB9XG4gIHQud3JhcFMgPSBUSFJFRS5SZXBlYXRXcmFwcGluZztcbiAgdC53cmFwVCA9IFRIUkVFLlJlcGVhdFdyYXBwaW5nO1xuICB0LnJlcGVhdC5zZXQocmVwZWF0WCwgcmVwZWF0WSk7XG4gIHQubmVlZHNVcGRhdGUgPSB0cnVlO1xuICByZXR1cm4gdDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNsb25lUEJSU2V0KFxuICB0ZXh0dXJlczogTWFsbFRleHR1cmVzLFxuICBraW5kOiAndGVycmF6em8nIHwgJ3dvb2QnIHwgJ2NlcmFtaWMnIHwgJ3BsYXN0ZXInLFxuICByZXBlYXRYOiBudW1iZXIsXG4gIHJlcGVhdFk6IG51bWJlclxuKTogUEJSVGV4dHVyZVNldCB7XG4gIHN3aXRjaCAoa2luZCkge1xuICAgIGNhc2UgJ3dvb2QnOlxuICAgICAgcmV0dXJuIHtcbiAgICAgICAgbWFwOiBjbG9uZVRpbGVkVGV4dHVyZSh0ZXh0dXJlcy53b29kLCByZXBlYXRYLCByZXBlYXRZLCB0cnVlKSxcbiAgICAgICAgbm9ybWFsTWFwOiBjbG9uZVRpbGVkVGV4dHVyZSh0ZXh0dXJlcy53b29kTm9ybWFsLCByZXBlYXRYLCByZXBlYXRZLCBmYWxzZSksXG4gICAgICAgIHJvdWdobmVzc01hcDogY2xvbmVUaWxlZFRleHR1cmUodGV4dHVyZXMud29vZFJvdWdobmVzcywgcmVwZWF0WCwgcmVwZWF0WSwgZmFsc2UpLFxuICAgICAgfTtcbiAgICBjYXNlICdjZXJhbWljJzpcbiAgICAgIHJldHVybiB7XG4gICAgICAgIG1hcDogY2xvbmVUaWxlZFRleHR1cmUodGV4dHVyZXMuY2VyYW1pYywgcmVwZWF0WCwgcmVwZWF0WSwgdHJ1ZSksXG4gICAgICAgIG5vcm1hbE1hcDogY2xvbmVUaWxlZFRleHR1cmUodGV4dHVyZXMuY2VyYW1pY05vcm1hbCwgcmVwZWF0WCwgcmVwZWF0WSwgZmFsc2UpLFxuICAgICAgICByb3VnaG5lc3NNYXA6IGNsb25lVGlsZWRUZXh0dXJlKHRleHR1cmVzLmNlcmFtaWNSb3VnaG5lc3MsIHJlcGVhdFgsIHJlcGVhdFksIGZhbHNlKSxcbiAgICAgIH07XG4gICAgY2FzZSAncGxhc3Rlcic6XG4gICAgICByZXR1cm4ge1xuICAgICAgICBtYXA6IGNsb25lVGlsZWRUZXh0dXJlKHRleHR1cmVzLnBsYXN0ZXIsIHJlcGVhdFgsIHJlcGVhdFksIHRydWUpLFxuICAgICAgICBub3JtYWxNYXA6IGNsb25lVGlsZWRUZXh0dXJlKHRleHR1cmVzLnBsYXN0ZXJOb3JtYWwsIHJlcGVhdFgsIHJlcGVhdFksIGZhbHNlKSxcbiAgICAgICAgcm91Z2huZXNzTWFwOiBjbG9uZVRpbGVkVGV4dHVyZSh0ZXh0dXJlcy5wbGFzdGVyUm91Z2huZXNzLCByZXBlYXRYLCByZXBlYXRZLCBmYWxzZSksXG4gICAgICB9O1xuICAgIGNhc2UgJ3RlcnJhenpvJzpcbiAgICBkZWZhdWx0OlxuICAgICAgcmV0dXJuIHtcbiAgICAgICAgbWFwOiBjbG9uZVRpbGVkVGV4dHVyZSh0ZXh0dXJlcy50ZXJyYXp6bywgcmVwZWF0WCwgcmVwZWF0WSwgdHJ1ZSksXG4gICAgICAgIG5vcm1hbE1hcDogY2xvbmVUaWxlZFRleHR1cmUodGV4dHVyZXMudGVycmF6em9Ob3JtYWwsIHJlcGVhdFgsIHJlcGVhdFksIGZhbHNlKSxcbiAgICAgICAgcm91Z2huZXNzTWFwOiBjbG9uZVRpbGVkVGV4dHVyZSh0ZXh0dXJlcy50ZXJyYXp6b1JvdWdobmVzcywgcmVwZWF0WCwgcmVwZWF0WSwgZmFsc2UpLFxuICAgICAgfTtcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlU2lnblRleHR1cmUoXG4gIHRpdGxlOiBzdHJpbmcsXG4gIGJnQ29sb3I6IHN0cmluZyxcbiAgZmdDb2xvcjogc3RyaW5nLFxuICBzdWJ0aXRsZT86IHN0cmluZyxcbiAgd2lkdGggPSAxMDI0LFxuICBoZWlnaHQgPSAyNTZcbik6IFRIUkVFLkNhbnZhc1RleHR1cmUge1xuICBjb25zdCBjYW52YXMgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdjYW52YXMnKTtcbiAgY2FudmFzLndpZHRoID0gd2lkdGg7XG4gIGNhbnZhcy5oZWlnaHQgPSBoZWlnaHQ7XG4gIGNvbnN0IGN0eCA9IGNhbnZhcy5nZXRDb250ZXh0KCcyZCcpITtcblxuICAvLyBSaWNoIGFyY2hpdGVjdHVyYWwgc2lnbmJvYXJkIGJhY2tkcm9wIHdpdGggc3VidGxlIGRlcHRoIGdyYWRpZW50XG4gIGN0eC5maWxsU3R5bGUgPSBiZ0NvbG9yO1xuICBjdHguZmlsbFJlY3QoMCwgMCwgd2lkdGgsIGhlaWdodCk7XG5cbiAgY29uc3QgZ3JhZCA9IGN0eC5jcmVhdGVMaW5lYXJHcmFkaWVudCgwLCAwLCAwLCBoZWlnaHQpO1xuICBncmFkLmFkZENvbG9yU3RvcCgwLCAncmdiYSgyNTUsMjU1LDI1NSwwLjIwKScpO1xuICBncmFkLmFkZENvbG9yU3RvcCgwLjQ1LCAncmdiYSgyNTUsMjU1LDI1NSwwLjAzKScpO1xuICBncmFkLmFkZENvbG9yU3RvcCgwLjU1LCAncmdiYSgwLDAsMCwwLjAzKScpO1xuICBncmFkLmFkZENvbG9yU3RvcCgxLCAncmdiYSgwLDAsMCwwLjIyKScpO1xuICBjdHguZmlsbFN0eWxlID0gZ3JhZDtcbiAgY3R4LmZpbGxSZWN0KDAsIDAsIHdpZHRoLCBoZWlnaHQpO1xuXG4gIC8vIFN1YnRsZSBob3Jpem9udGFsIGJydXNoZWQgc2hlZW5cbiAgY29uc3QgaEdyYWQgPSBjdHguY3JlYXRlTGluZWFyR3JhZGllbnQoMCwgMCwgd2lkdGgsIDApO1xuICBoR3JhZC5hZGRDb2xvclN0b3AoMCwgJ3JnYmEoMCwwLDAsMC4xMiknKTtcbiAgaEdyYWQuYWRkQ29sb3JTdG9wKDAuNSwgJ3JnYmEoMjU1LDI1NSwyNTUsMC4wNiknKTtcbiAgaEdyYWQuYWRkQ29sb3JTdG9wKDEsICdyZ2JhKDAsMCwwLDAuMTIpJyk7XG4gIGN0eC5maWxsU3R5bGUgPSBoR3JhZDtcbiAgY3R4LmZpbGxSZWN0KDAsIDAsIHdpZHRoLCBoZWlnaHQpO1xuXG4gIC8vIERvdWJsZSBhcmNoaXRlY3R1cmFsIHRyaW0gYm9yZGVyXG4gIGN0eC5zdHJva2VTdHlsZSA9ICdyZ2JhKDI1NSwyNTUsMjU1LDAuNDIpJztcbiAgY3R4LmxpbmVXaWR0aCA9IDY7XG4gIGN0eC5zdHJva2VSZWN0KDEwLCAxMCwgd2lkdGggLSAyMCwgaGVpZ2h0IC0gMjApO1xuXG4gIGN0eC5zdHJva2VTdHlsZSA9ICdyZ2JhKDI1NSwyNTUsMjU1LDAuMTYpJztcbiAgY3R4LmxpbmVXaWR0aCA9IDI7XG4gIGN0eC5zdHJva2VSZWN0KDIwLCAyMCwgd2lkdGggLSA0MCwgaGVpZ2h0IC0gNDApO1xuXG4gIGNvbnN0IHVwcGVyVGl0bGUgPSB0aXRsZS50b1VwcGVyQ2FzZSgpO1xuICBjb25zdCBtYXhUZXh0VyA9IHdpZHRoIC0gODQ7XG5cbiAgLy8gVGl0bGUgdGV4dCBhdXRvLWZpdCB1c2luZyBDeXJpbGxpYy1zYWZlIGJvbGQgZm9udCBzdGFja1xuICBjdHgudGV4dEFsaWduID0gJ2NlbnRlcic7XG4gIGN0eC50ZXh0QmFzZWxpbmUgPSAnbWlkZGxlJztcblxuICBsZXQgZm9udFNpemUgPSBzdWJ0aXRsZSA/IDg0IDogOTg7XG4gIGRvIHtcbiAgICBjdHguZm9udCA9IGA3MDAgJHtmb250U2l6ZX1weCBcIkRlamFWdSBTYW5zXCIsIFwiTGliZXJhdGlvbiBTYW5zXCIsIFwiU3BlY3RyYWxcIiwgc2Fucy1zZXJpZmA7XG4gICAgZm9udFNpemUgLT0gMztcbiAgfSB3aGlsZSAoY3R4Lm1lYXN1cmVUZXh0KHVwcGVyVGl0bGUpLndpZHRoID4gbWF4VGV4dFcgJiYgZm9udFNpemUgPiAzNCk7XG5cbiAgY29uc3QgdGl0bGVZID0gc3VidGl0bGUgPyBoZWlnaHQgKiAwLjQxIDogaGVpZ2h0ICogMC41MjtcblxuICAvLyBDcmlzcCBkcm9wIHNoYWRvdyBmb3IgaGlnaC1jb250cmFzdCBhcmNoaXRlY3R1cmFsIGxldHRlcmluZ1xuICBjdHguc2hhZG93Q29sb3IgPSAncmdiYSgwLCAwLCAwLCAwLjQyKSc7XG4gIGN0eC5zaGFkb3dCbHVyID0gODtcbiAgY3R4LnNoYWRvd09mZnNldFggPSAwO1xuICBjdHguc2hhZG93T2Zmc2V0WSA9IDM7XG4gIGN0eC5maWxsU3R5bGUgPSBmZ0NvbG9yO1xuICBjdHguZmlsbFRleHQodXBwZXJUaXRsZSwgd2lkdGggLyAyLCB0aXRsZVkpO1xuXG4gIGlmIChzdWJ0aXRsZSkge1xuICAgIGNvbnN0IHVwcGVyU3ViID0gc3VidGl0bGUudG9VcHBlckNhc2UoKTtcbiAgICBsZXQgc3ViU2l6ZSA9IDM2O1xuICAgIGRvIHtcbiAgICAgIGN0eC5mb250ID0gYDYwMCAke3N1YlNpemV9cHggXCJEZWphVnUgU2Fuc1wiLCBcIkxpYmVyYXRpb24gU2Fuc1wiLCBcIlNwZWN0cmFsXCIsIHNhbnMtc2VyaWZgO1xuICAgICAgc3ViU2l6ZSAtPSAyO1xuICAgIH0gd2hpbGUgKGN0eC5tZWFzdXJlVGV4dCh1cHBlclN1Yikud2lkdGggPiBtYXhUZXh0VyAmJiBzdWJTaXplID4gMjApO1xuXG4gICAgLy8gU3VidGxlIGRpdmlkZXIgYWNjZW50IGxpbmVcbiAgICBjdHguc2hhZG93Q29sb3IgPSAndHJhbnNwYXJlbnQnO1xuICAgIGN0eC5maWxsU3R5bGUgPSAncmdiYSgyNTUsMjU1LDI1NSwwLjMyKSc7XG4gICAgY3R4LmZpbGxSZWN0KHdpZHRoICogMC4yOCwgaGVpZ2h0ICogMC42Mywgd2lkdGggKiAwLjQ0LCAyKTtcblxuICAgIGN0eC5zaGFkb3dDb2xvciA9ICdyZ2JhKDAsIDAsIDAsIDAuMzUpJztcbiAgICBjdHguc2hhZG93Qmx1ciA9IDQ7XG4gICAgY3R4LnNoYWRvd09mZnNldFkgPSAyO1xuICAgIGN0eC5maWxsU3R5bGUgPSBmZ0NvbG9yO1xuICAgIGN0eC5nbG9iYWxBbHBoYSA9IDAuOTI7XG4gICAgY3R4LmZpbGxUZXh0KHVwcGVyU3ViLCB3aWR0aCAvIDIsIGhlaWdodCAqIDAuNzgpO1xuICAgIGN0eC5nbG9iYWxBbHBoYSA9IDE7XG4gIH1cblxuICBjb25zdCB0ZXggPSBuZXcgVEhSRUUuQ2FudmFzVGV4dHVyZShjYW52YXMpO1xuICB0ZXguY29sb3JTcGFjZSA9IFRIUkVFLlNSR0JDb2xvclNwYWNlO1xuICB0ZXguYW5pc290cm9weSA9IDg7XG4gIHRleC5uZWVkc1VwZGF0ZSA9IHRydWU7XG4gIHJldHVybiB0ZXg7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVNZW51Qm9hcmRUZXh0dXJlKFxuICBsaW5lczogc3RyaW5nW10sXG4gIGhlYWRlciA9ICdcdTA0MUNcdTA0MTVcdTA0MURcdTA0MkUgXHUwNDFBXHUwNDEwXHUwNDI0XHUwNDE1JyxcbiAgYmcgPSAnIzFlMjQyOSdcbik6IFRIUkVFLkNhbnZhc1RleHR1cmUge1xuICBjb25zdCBjYW52YXMgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdjYW52YXMnKTtcbiAgY2FudmFzLndpZHRoID0gMTAyNDtcbiAgY2FudmFzLmhlaWdodCA9IDUxMjtcbiAgY29uc3QgY3R4ID0gY2FudmFzLmdldENvbnRleHQoJzJkJykhO1xuXG4gIGN0eC5maWxsU3R5bGUgPSBiZztcbiAgY3R4LmZpbGxSZWN0KDAsIDAsIDEwMjQsIDUxMik7XG5cbiAgLy8gU3VidGxlIGNoYWxrYm9hcmQgdmlnbmV0dGVcbiAgY29uc3QgZ3JhZCA9IGN0eC5jcmVhdGVSYWRpYWxHcmFkaWVudCg1MTIsIDI1NiwgODAsIDUxMiwgMjU2LCA1NjApO1xuICBncmFkLmFkZENvbG9yU3RvcCgwLCAncmdiYSgyNTUsMjU1LDI1NSwwLjA2KScpO1xuICBncmFkLmFkZENvbG9yU3RvcCgxLCAncmdiYSgwLDAsMCwwLjM1KScpO1xuICBjdHguZmlsbFN0eWxlID0gZ3JhZDtcbiAgY3R4LmZpbGxSZWN0KDAsIDAsIDEwMjQsIDUxMik7XG5cbiAgY3R4LnN0cm9rZVN0eWxlID0gJyNkNGE2NmEnO1xuICBjdHgubGluZVdpZHRoID0gMTQ7XG4gIGN0eC5zdHJva2VSZWN0KDE0LCAxNCwgOTk2LCA0ODQpO1xuXG4gIGN0eC5zdHJva2VTdHlsZSA9ICdyZ2JhKDIxMiwxNjYsMTA2LDAuNCknO1xuICBjdHgubGluZVdpZHRoID0gMztcbiAgY3R4LnN0cm9rZVJlY3QoMzAsIDMwLCA5NjQsIDQ1Mik7XG5cbiAgY3R4LmZpbGxTdHlsZSA9ICcjZjVkZmI4JztcbiAgY3R4LmZvbnQgPSAnNzAwIDU4cHggXCJTcGVjdHJhbFwiLCBcIkRlamFWdSBTYW5zXCIsIHNhbnMtc2VyaWYnO1xuICBjdHgudGV4dEFsaWduID0gJ2NlbnRlcic7XG4gIGN0eC5maWxsVGV4dChoZWFkZXIsIDUxMiwgOTIpO1xuXG4gIGN0eC5maWxsU3R5bGUgPSAncmdiYSgyNDUsMjIzLDE4NCwwLjQ1KSc7XG4gIGN0eC5maWxsUmVjdCgyODAsIDExOCwgNDY0LCAzKTtcblxuICBjdHguZmlsbFN0eWxlID0gJyNmMmY0ZjYnO1xuICBjdHguZm9udCA9ICc0MDAgMzZweCBcIkRlamFWdSBTYW5zXCIsIFwiU3BlY3RyYWxcIiwgc2Fucy1zZXJpZic7XG4gIGN0eC50ZXh0QWxpZ24gPSAnbGVmdCc7XG4gIGxpbmVzLmZvckVhY2goKGxpbmUsIGkpID0+IHtcbiAgICBjb25zdCBjb2wgPSBpIDwgNCA/IDY0IDogNTM2O1xuICAgIGNvbnN0IHJvdyA9IDE4NiArIChpICUgNCkgKiA3NjtcbiAgICBjdHguZmlsbFRleHQobGluZSwgY29sLCByb3cpO1xuICB9KTtcblxuICBjb25zdCB0ZXggPSBuZXcgVEhSRUUuQ2FudmFzVGV4dHVyZShjYW52YXMpO1xuICB0ZXguY29sb3JTcGFjZSA9IFRIUkVFLlNSR0JDb2xvclNwYWNlO1xuICB0ZXguYW5pc290cm9weSA9IDQ7XG4gIHRleC5uZWVkc1VwZGF0ZSA9IHRydWU7XG4gIHJldHVybiB0ZXg7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVUVlNjcmVlblRleHR1cmUodmFyaWFudDogbnVtYmVyKTogVEhSRUUuQ2FudmFzVGV4dHVyZSB7XG4gIGNvbnN0IGNhbnZhcyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2NhbnZhcycpO1xuICBjYW52YXMud2lkdGggPSA1MTI7XG4gIGNhbnZhcy5oZWlnaHQgPSAyODg7XG4gIGNvbnN0IGN0eCA9IGNhbnZhcy5nZXRDb250ZXh0KCcyZCcpITtcblxuICBjb25zdCBwYWxldHRlcyA9IFtcbiAgICBbJyMwYjI1NDUnLCAnIzEzNDA3NCcsICcjMzhhM2E1JywgJyNmN2IyNjcnXSxcbiAgICBbJyMxYjQzMzInLCAnIzJkNmE0ZicsICcjNTJiNzg4JywgJyNkOGYzZGMnXSxcbiAgICBbJyMzZDEzMDgnLCAnIzllMmEyYicsICcjZTA5ZjNlJywgJyNmZmYzYjAnXSxcbiAgICBbJyMyNDAwNDYnLCAnIzVhMTg5YScsICcjOWQ0ZWRkJywgJyNmZjllMDAnXSxcbiAgXTtcbiAgY29uc3QgcCA9IHBhbGV0dGVzW3ZhcmlhbnQgJSBwYWxldHRlcy5sZW5ndGhdO1xuXG4gIGNvbnN0IHNreSA9IGN0eC5jcmVhdGVMaW5lYXJHcmFkaWVudCgwLCAwLCAwLCAyODgpO1xuICBza3kuYWRkQ29sb3JTdG9wKDAsIHBbMF0pO1xuICBza3kuYWRkQ29sb3JTdG9wKDAuNTUsIHBbMV0pO1xuICBza3kuYWRkQ29sb3JTdG9wKDEsIHBbMl0pO1xuICBjdHguZmlsbFN0eWxlID0gc2t5O1xuICBjdHguZmlsbFJlY3QoMCwgMCwgNTEyLCAyODgpO1xuXG4gIC8vIFN1biAvIGdsb3cgb3JiXG4gIGN0eC5maWxsU3R5bGUgPSBwWzNdO1xuICBjdHguYmVnaW5QYXRoKCk7XG4gIGN0eC5hcmMoMzYwIC0gdmFyaWFudCAqIDU1LCAxMDUsIDQyLCAwLCBNYXRoLlBJICogMik7XG4gIGN0eC5maWxsKCk7XG5cbiAgLy8gTGF5ZXJlZCBtb3VudGFpbiBzaWxob3VldHRlc1xuICBjdHguZmlsbFN0eWxlID0gJ3JnYmEoMTAsIDE4LCAzMCwgMC40NSknO1xuICBjdHguYmVnaW5QYXRoKCk7XG4gIGN0eC5tb3ZlVG8oMCwgMjg4KTtcbiAgY3R4LmxpbmVUbygwLCAyMTApO1xuICBjdHgubGluZVRvKDEzMCwgMTQ1KTtcbiAgY3R4LmxpbmVUbygyNTAsIDE5NSk7XG4gIGN0eC5saW5lVG8oMzkwLCAxMzApO1xuICBjdHgubGluZVRvKDUxMiwgMTg1KTtcbiAgY3R4LmxpbmVUbyg1MTIsIDI4OCk7XG4gIGN0eC5jbG9zZVBhdGgoKTtcbiAgY3R4LmZpbGwoKTtcblxuICBjdHguZmlsbFN0eWxlID0gJ3JnYmEoMTAsIDE0LCAyMiwgMC43MiknO1xuICBjdHguYmVnaW5QYXRoKCk7XG4gIGN0eC5tb3ZlVG8oMCwgMjg4KTtcbiAgY3R4LmxpbmVUbygwLCAyMzUpO1xuICBjdHgubGluZVRvKDE4MCwgMTg1KTtcbiAgY3R4LmxpbmVUbygzMjAsIDIzMCk7XG4gIGN0eC5saW5lVG8oNTEyLCAxOTUpO1xuICBjdHgubGluZVRvKDUxMiwgMjg4KTtcbiAgY3R4LmNsb3NlUGF0aCgpO1xuICBjdHguZmlsbCgpO1xuXG4gIC8vIENyaXNwIDRLIFVIRCBiYWRnZVxuICBjdHguZmlsbFN0eWxlID0gJ3JnYmEoMjU1LDI1NSwyNTUsMC44NSknO1xuICBjdHguZm9udCA9ICc3MDAgMjZweCBcIkRlamFWdSBTYW5zXCIsIHNhbnMtc2VyaWYnO1xuICBjdHguZmlsbFRleHQoJzRLIFVIRCBIRFInLCAyNCwgNDQpO1xuXG4gIGNvbnN0IHRleCA9IG5ldyBUSFJFRS5DYW52YXNUZXh0dXJlKGNhbnZhcyk7XG4gIHRleC5jb2xvclNwYWNlID0gVEhSRUUuU1JHQkNvbG9yU3BhY2U7XG4gIHRleC5uZWVkc1VwZGF0ZSA9IHRydWU7XG4gIHJldHVybiB0ZXg7XG59XG4iLCAiaW1wb3J0IHR5cGUgeyBCb3hDb2xsaWRlciB9IGZyb20gJy4uL3R5cGVzJztcblxuZXhwb3J0IGNsYXNzIENvbGxpc2lvbldvcmxkIHtcbiAgcHJpdmF0ZSBjb2xsaWRlcnM6IEJveENvbGxpZGVyW10gPSBbXTtcbiAgcHJpdmF0ZSBib3VuZHMgPSB7IG1pblg6IC01NC41LCBtYXhYOiA1NC41LCBtaW5aOiAtNDAuNSwgbWF4WjogNDAuNSB9O1xuXG4gIHB1YmxpYyBhZGRCb3goXG4gICAgY2VudGVyWDogbnVtYmVyLFxuICAgIGNlbnRlclo6IG51bWJlcixcbiAgICB3aWR0aDogbnVtYmVyLFxuICAgIGRlcHRoOiBudW1iZXIsXG4gICAgdGFnPzogc3RyaW5nXG4gICk6IHZvaWQge1xuICAgIGNvbnN0IGh3ID0gTWF0aC5hYnMod2lkdGgpICogMC41O1xuICAgIGNvbnN0IGhkID0gTWF0aC5hYnMoZGVwdGgpICogMC41O1xuICAgIHRoaXMuY29sbGlkZXJzLnB1c2goe1xuICAgICAgbWluWDogY2VudGVyWCAtIGh3LFxuICAgICAgbWF4WDogY2VudGVyWCArIGh3LFxuICAgICAgbWluWjogY2VudGVyWiAtIGhkLFxuICAgICAgbWF4WjogY2VudGVyWiArIGhkLFxuICAgICAgdGFnLFxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIGFkZE1pbk1heChcbiAgICBtaW5YOiBudW1iZXIsXG4gICAgbWF4WDogbnVtYmVyLFxuICAgIG1pblo6IG51bWJlcixcbiAgICBtYXhaOiBudW1iZXIsXG4gICAgdGFnPzogc3RyaW5nXG4gICk6IHZvaWQge1xuICAgIHRoaXMuY29sbGlkZXJzLnB1c2goe1xuICAgICAgbWluWDogTWF0aC5taW4obWluWCwgbWF4WCksXG4gICAgICBtYXhYOiBNYXRoLm1heChtaW5YLCBtYXhYKSxcbiAgICAgIG1pblo6IE1hdGgubWluKG1pblosIG1heFopLFxuICAgICAgbWF4WjogTWF0aC5tYXgobWluWiwgbWF4WiksXG4gICAgICB0YWcsXG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgZ2V0Q29sbGlkZXJDb3VudCgpOiBudW1iZXIge1xuICAgIHJldHVybiB0aGlzLmNvbGxpZGVycy5sZW5ndGg7XG4gIH1cblxuICAvKipcbiAgICogUmVzb2x2ZXMgYSAyRCBjaXJjbGUgKHBsYXllciBmb290cHJpbnQpIGFnYWluc3QgYWxsIHN0YXRpYyBBQUJCIGNvbGxpZGVycy5cbiAgICogUGVyZm9ybXMgbXVsdGlwbGUgaXRlcmF0aW9ucyBmb3IgY2xlYW4gY29ybmVyIHNsaWRpbmcgd2l0aCB6ZXJvIHNuYWdnaW5nLlxuICAgKi9cbiAgcHVibGljIHJlc29sdmVDaXJjbGUoXG4gICAgeDogbnVtYmVyLFxuICAgIHo6IG51bWJlcixcbiAgICByYWRpdXM6IG51bWJlclxuICApOiB7IHg6IG51bWJlcjsgejogbnVtYmVyOyBjb2xsaWRlZDogYm9vbGVhbiB9IHtcbiAgICBsZXQgcnggPSBNYXRoLm1heCh0aGlzLmJvdW5kcy5taW5YICsgcmFkaXVzLCBNYXRoLm1pbih0aGlzLmJvdW5kcy5tYXhYIC0gcmFkaXVzLCB4KSk7XG4gICAgbGV0IHJ6ID0gTWF0aC5tYXgodGhpcy5ib3VuZHMubWluWiArIHJhZGl1cywgTWF0aC5taW4odGhpcy5ib3VuZHMubWF4WiAtIHJhZGl1cywgeikpO1xuICAgIGxldCBjb2xsaWRlZCA9IHJ4ICE9PSB4IHx8IHJ6ICE9PSB6O1xuXG4gICAgZm9yIChsZXQgaXRlciA9IDA7IGl0ZXIgPCAzOyBpdGVyKyspIHtcbiAgICAgIGxldCBwdXNoZWQgPSBmYWxzZTtcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdGhpcy5jb2xsaWRlcnMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgY29uc3QgYiA9IHRoaXMuY29sbGlkZXJzW2ldO1xuICAgICAgICBjb25zdCBjbG9zZXN0WCA9IE1hdGgubWF4KGIubWluWCwgTWF0aC5taW4ocngsIGIubWF4WCkpO1xuICAgICAgICBjb25zdCBjbG9zZXN0WiA9IE1hdGgubWF4KGIubWluWiwgTWF0aC5taW4ocnosIGIubWF4WikpO1xuXG4gICAgICAgIGNvbnN0IGR4ID0gcnggLSBjbG9zZXN0WDtcbiAgICAgICAgY29uc3QgZHogPSByeiAtIGNsb3Nlc3RaO1xuICAgICAgICBjb25zdCBkaXN0U3EgPSBkeCAqIGR4ICsgZHogKiBkejtcblxuICAgICAgICBpZiAoZGlzdFNxIDwgcmFkaXVzICogcmFkaXVzKSB7XG4gICAgICAgICAgY29sbGlkZWQgPSB0cnVlO1xuICAgICAgICAgIHB1c2hlZCA9IHRydWU7XG5cbiAgICAgICAgICBpZiAoZGlzdFNxID4gMWUtOCkge1xuICAgICAgICAgICAgY29uc3QgZGlzdCA9IE1hdGguc3FydChkaXN0U3EpO1xuICAgICAgICAgICAgY29uc3Qgb3ZlcmxhcCA9IHJhZGl1cyAtIGRpc3Q7XG4gICAgICAgICAgICByeCArPSAoZHggLyBkaXN0KSAqIG92ZXJsYXA7XG4gICAgICAgICAgICByeiArPSAoZHogLyBkaXN0KSAqIG92ZXJsYXA7XG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIC8vIENlbnRlciBpcyBpbnNpZGUgQUFCQjogcHVzaCBvdXQgYWxvbmcgc2hhbGxvd2VzdCBheGlzXG4gICAgICAgICAgICBjb25zdCBsZWZ0UGVuID0gcnggLSBiLm1pblg7XG4gICAgICAgICAgICBjb25zdCByaWdodFBlbiA9IGIubWF4WCAtIHJ4O1xuICAgICAgICAgICAgY29uc3QgdG9wUGVuID0gcnogLSBiLm1pblo7XG4gICAgICAgICAgICBjb25zdCBib3R0b21QZW4gPSBiLm1heFogLSByejtcbiAgICAgICAgICAgIGNvbnN0IG1pblBlbiA9IE1hdGgubWluKGxlZnRQZW4sIHJpZ2h0UGVuLCB0b3BQZW4sIGJvdHRvbVBlbik7XG4gICAgICAgICAgICBpZiAobWluUGVuID09PSBsZWZ0UGVuKSByeCA9IGIubWluWCAtIHJhZGl1cztcbiAgICAgICAgICAgIGVsc2UgaWYgKG1pblBlbiA9PT0gcmlnaHRQZW4pIHJ4ID0gYi5tYXhYICsgcmFkaXVzO1xuICAgICAgICAgICAgZWxzZSBpZiAobWluUGVuID09PSB0b3BQZW4pIHJ6ID0gYi5taW5aIC0gcmFkaXVzO1xuICAgICAgICAgICAgZWxzZSByeiA9IGIubWF4WiArIHJhZGl1cztcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIGlmICghcHVzaGVkKSBicmVhaztcbiAgICB9XG5cbiAgICByeCA9IE1hdGgubWF4KHRoaXMuYm91bmRzLm1pblggKyByYWRpdXMsIE1hdGgubWluKHRoaXMuYm91bmRzLm1heFggLSByYWRpdXMsIHJ4KSk7XG4gICAgcnogPSBNYXRoLm1heCh0aGlzLmJvdW5kcy5taW5aICsgcmFkaXVzLCBNYXRoLm1pbih0aGlzLmJvdW5kcy5tYXhaIC0gcmFkaXVzLCByeikpO1xuXG4gICAgcmV0dXJuIHsgeDogcngsIHo6IHJ6LCBjb2xsaWRlZCB9O1xuICB9XG5cbiAgcHVibGljIGlzUG9pbnRGcmVlKHg6IG51bWJlciwgejogbnVtYmVyLCByYWRpdXMgPSAwLjM1KTogYm9vbGVhbiB7XG4gICAgY29uc3QgcmVzID0gdGhpcy5yZXNvbHZlQ2lyY2xlKHgsIHosIHJhZGl1cyk7XG4gICAgcmV0dXJuIE1hdGguaHlwb3QocmVzLnggLSB4LCByZXMueiAtIHopIDwgMC4wMjtcbiAgfVxufVxuIiwgImltcG9ydCAqIGFzIFRIUkVFIGZyb20gJ3RocmVlJztcblxuZXhwb3J0IGNsYXNzIElzb21ldHJpY0NhbWVyYVJpZyB7XG4gIHB1YmxpYyByZWFkb25seSBjYW1lcmE6IFRIUkVFLlBlcnNwZWN0aXZlQ2FtZXJhO1xuICBwcml2YXRlIHRhcmdldCA9IG5ldyBUSFJFRS5WZWN0b3IzKDAsIDAuOSwgMjQpO1xuICBwcml2YXRlIGRlc2lyZWRUYXJnZXQgPSBuZXcgVEhSRUUuVmVjdG9yMygwLCAwLjksIDI0KTtcblxuICAvKiogSG9yaXpvbnRhbCBvcmJpdCB5YXcgYXJvdW5kIHRoZSBwbGF5ZXIgKHJhZGlhbnMpLiBEZWZhdWx0IDAgPSBsb29raW5nIE5vcnRoICgtWikgKi9cbiAgcHJpdmF0ZSB5YXcgPSAwLjA7XG4gIHByaXZhdGUgdGFyZ2V0WWF3ID0gMC4wO1xuXG4gIC8qKiBIaWdoLWFuZ2xlIGlzb21ldHJpYyBwaXRjaCBhYm92ZSBob3Jpem9udGFsIChyYWRpYW5zKS4gfjU0IGRlZyBnaXZlcyBjbGVhciBpbnRlcmlvciB2aXNpYmlsaXR5ICovXG4gIHByaXZhdGUgcGl0Y2ggPSAwLjk2O1xuICBwcml2YXRlIHRhcmdldFBpdGNoID0gMC45NjtcblxuICAvKiogRGlzdGFuY2UgZnJvbSB0YXJnZXQgKi9cbiAgcHJpdmF0ZSBkaXN0YW5jZSA9IDIyLjA7XG4gIHByaXZhdGUgdGFyZ2V0RGlzdGFuY2UgPSAyMi4wO1xuXG4gIHByaXZhdGUgcmVhZG9ubHkgbWluRGlzdGFuY2UgPSAxMS4wO1xuICBwcml2YXRlIHJlYWRvbmx5IG1heERpc3RhbmNlID0gNDYuMDtcbiAgcHJpdmF0ZSByZWFkb25seSBtaW5QaXRjaCA9IDAuNjg7XG4gIHByaXZhdGUgcmVhZG9ubHkgbWF4UGl0Y2ggPSAxLjI1O1xuXG4gIHByaXZhdGUgb3ZlcnZpZXdNb2RlID0gZmFsc2U7XG4gIHByaXZhdGUgaXNEcmFnZ2luZyA9IGZhbHNlO1xuICBwcml2YXRlIGxhc3RQb2ludGVyWCA9IDA7XG4gIHByaXZhdGUgbGFzdFBvaW50ZXJZID0gMDtcblxuICBwcml2YXRlIHJlYWRvbmx5IGNhbnZhczogSFRNTENhbnZhc0VsZW1lbnQ7XG5cbiAgY29uc3RydWN0b3IoY2FudmFzOiBIVE1MQ2FudmFzRWxlbWVudCwgYXNwZWN0OiBudW1iZXIpIHtcbiAgICB0aGlzLmNhbnZhcyA9IGNhbnZhcztcbiAgICB0aGlzLmNhbWVyYSA9IG5ldyBUSFJFRS5QZXJzcGVjdGl2ZUNhbWVyYSg0MiwgYXNwZWN0LCAwLjUsIDI2MCk7XG4gICAgdGhpcy51cGRhdGVDYW1lcmFUcmFuc2Zvcm0oKTtcbiAgICB0aGlzLmJpbmRFdmVudHMoKTtcbiAgfVxuXG4gIHByaXZhdGUgYmluZEV2ZW50cygpOiB2b2lkIHtcbiAgICB0aGlzLmNhbnZhcy5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIHRoaXMub25Qb2ludGVyRG93bik7XG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJtb3ZlJywgdGhpcy5vblBvaW50ZXJNb3ZlKTtcbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcnVwJywgdGhpcy5vblBvaW50ZXJVcCk7XG4gICAgdGhpcy5jYW52YXMuYWRkRXZlbnRMaXN0ZW5lcignd2hlZWwnLCB0aGlzLm9uV2hlZWwsIHsgcGFzc2l2ZTogZmFsc2UgfSk7XG4gICAgdGhpcy5jYW52YXMuYWRkRXZlbnRMaXN0ZW5lcignY29udGV4dG1lbnUnLCAoZSkgPT4gZS5wcmV2ZW50RGVmYXVsdCgpKTtcbiAgfVxuXG4gIHB1YmxpYyBkaXNwb3NlKCk6IHZvaWQge1xuICAgIHRoaXMuY2FudmFzLnJlbW92ZUV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgdGhpcy5vblBvaW50ZXJEb3duKTtcbiAgICB3aW5kb3cucmVtb3ZlRXZlbnRMaXN0ZW5lcigncG9pbnRlcm1vdmUnLCB0aGlzLm9uUG9pbnRlck1vdmUpO1xuICAgIHdpbmRvdy5yZW1vdmVFdmVudExpc3RlbmVyKCdwb2ludGVydXAnLCB0aGlzLm9uUG9pbnRlclVwKTtcbiAgICB0aGlzLmNhbnZhcy5yZW1vdmVFdmVudExpc3RlbmVyKCd3aGVlbCcsIHRoaXMub25XaGVlbCk7XG4gIH1cblxuICBwcml2YXRlIG9uUG9pbnRlckRvd24gPSAoZTogUG9pbnRlckV2ZW50KTogdm9pZCA9PiB7XG4gICAgaWYgKGUuYnV0dG9uICE9PSAwICYmIGUuYnV0dG9uICE9PSAyKSByZXR1cm47XG4gICAgdGhpcy5pc0RyYWdnaW5nID0gdHJ1ZTtcbiAgICB0aGlzLmxhc3RQb2ludGVyWCA9IGUuY2xpZW50WDtcbiAgICB0aGlzLmxhc3RQb2ludGVyWSA9IGUuY2xpZW50WTtcbiAgfTtcblxuICBwcml2YXRlIG9uUG9pbnRlck1vdmUgPSAoZTogUG9pbnRlckV2ZW50KTogdm9pZCA9PiB7XG4gICAgaWYgKCF0aGlzLmlzRHJhZ2dpbmcpIHJldHVybjtcbiAgICBjb25zdCBkeCA9IGUuY2xpZW50WCAtIHRoaXMubGFzdFBvaW50ZXJYO1xuICAgIGNvbnN0IGR5ID0gZS5jbGllbnRZIC0gdGhpcy5sYXN0UG9pbnRlclk7XG4gICAgdGhpcy5sYXN0UG9pbnRlclggPSBlLmNsaWVudFg7XG4gICAgdGhpcy5sYXN0UG9pbnRlclkgPSBlLmNsaWVudFk7XG4gICAgdGhpcy5yb3RhdGVCeShkeCwgZHkpO1xuICB9O1xuXG4gIHByaXZhdGUgb25Qb2ludGVyVXAgPSAoKTogdm9pZCA9PiB7XG4gICAgdGhpcy5pc0RyYWdnaW5nID0gZmFsc2U7XG4gIH07XG5cbiAgcHJpdmF0ZSBvbldoZWVsID0gKGU6IFdoZWVsRXZlbnQpOiB2b2lkID0+IHtcbiAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgaWYgKHRoaXMub3ZlcnZpZXdNb2RlKSB7XG4gICAgICB0aGlzLm92ZXJ2aWV3TW9kZSA9IGZhbHNlO1xuICAgIH1cbiAgICBjb25zdCBkZWx0YSA9IE1hdGguc2lnbihlLmRlbHRhWSkgKiBNYXRoLm1pbihNYXRoLmFicyhlLmRlbHRhWSksIDEyMCkgKiAwLjAyNTtcbiAgICB0aGlzLnRhcmdldERpc3RhbmNlID0gVEhSRUUuTWF0aFV0aWxzLmNsYW1wKFxuICAgICAgdGhpcy50YXJnZXREaXN0YW5jZSArIGRlbHRhLFxuICAgICAgdGhpcy5taW5EaXN0YW5jZSxcbiAgICAgIHRoaXMubWF4RGlzdGFuY2VcbiAgICApO1xuICB9O1xuXG4gIHB1YmxpYyByb3RhdGVCeShkeDogbnVtYmVyLCBkeTogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy50YXJnZXRZYXcgLT0gZHggKiAwLjAwNjU7XG4gICAgdGhpcy50YXJnZXRQaXRjaCA9IFRIUkVFLk1hdGhVdGlscy5jbGFtcChcbiAgICAgIHRoaXMudGFyZ2V0UGl0Y2ggKyBkeSAqIDAuMDA0NSxcbiAgICAgIHRoaXMubWluUGl0Y2gsXG4gICAgICB0aGlzLm1heFBpdGNoXG4gICAgKTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRZYXcoKTogbnVtYmVyIHtcbiAgICByZXR1cm4gdGhpcy55YXc7XG4gIH1cblxuICBwdWJsaWMgc2V0T3ZlcnZpZXcoZW5hYmxlZDogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMub3ZlcnZpZXdNb2RlID0gZW5hYmxlZDtcbiAgfVxuXG4gIHB1YmxpYyBpc092ZXJ2aWV3KCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLm92ZXJ2aWV3TW9kZTtcbiAgfVxuXG4gIHB1YmxpYyBzbmFwVG8oeDogbnVtYmVyLCB6OiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLnRhcmdldC5zZXQoeCwgMC45LCB6KTtcbiAgICB0aGlzLmRlc2lyZWRUYXJnZXQuc2V0KHgsIDAuOSwgeik7XG4gICAgdGhpcy51cGRhdGVDYW1lcmFUcmFuc2Zvcm0oKTtcbiAgfVxuXG4gIHB1YmxpYyByZXNpemUod2lkdGg6IG51bWJlciwgaGVpZ2h0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAod2lkdGggPD0gMCB8fCBoZWlnaHQgPD0gMCkgcmV0dXJuO1xuICAgIHRoaXMuY2FtZXJhLmFzcGVjdCA9IHdpZHRoIC8gaGVpZ2h0O1xuICAgIHRoaXMuY2FtZXJhLnVwZGF0ZVByb2plY3Rpb25NYXRyaXgoKTtcbiAgfVxuXG4gIHB1YmxpYyB1cGRhdGUoZHQ6IG51bWJlciwgcGxheWVyWDogbnVtYmVyLCBwbGF5ZXJaOiBudW1iZXIsIHRpdGxlTW9kZTogYm9vbGVhbik6IHZvaWQge1xuICAgIGNvbnN0IHNtb290aCA9IDEgLSBNYXRoLmV4cCgtNy41ICogZHQpO1xuXG4gICAgaWYgKHRpdGxlTW9kZSkge1xuICAgICAgLy8gR2VudGxlIGNpbmVtYXRpYyBvdmVydmlldyBvdmVyIHRoZSBjZW50cmFsIHBsYXphICYgZW50cmFuY2Ugb24gdGl0bGUgc2NyZWVuXG4gICAgICB0aGlzLnRhcmdldFlhdyArPSBkdCAqIDAuMDY7XG4gICAgICB0aGlzLmRlc2lyZWRUYXJnZXQuc2V0KDAsIDAuNSwgNCk7XG4gICAgICB0aGlzLnRhcmdldC5sZXJwKHRoaXMuZGVzaXJlZFRhcmdldCwgc21vb3RoKTtcbiAgICAgIHRoaXMueWF3ID0gVEhSRUUuTWF0aFV0aWxzLmxlcnAodGhpcy55YXcsIHRoaXMudGFyZ2V0WWF3LCBzbW9vdGgpO1xuICAgICAgdGhpcy5waXRjaCA9IFRIUkVFLk1hdGhVdGlscy5sZXJwKHRoaXMucGl0Y2gsIDAuOTIsIHNtb290aCk7XG4gICAgICB0aGlzLmRpc3RhbmNlID0gVEhSRUUuTWF0aFV0aWxzLmxlcnAodGhpcy5kaXN0YW5jZSwgNDIsIHNtb290aCk7XG4gICAgfSBlbHNlIGlmICh0aGlzLm92ZXJ2aWV3TW9kZSkge1xuICAgICAgdGhpcy5kZXNpcmVkVGFyZ2V0LnNldCgwLCAwLjUsIDApO1xuICAgICAgdGhpcy50YXJnZXQubGVycCh0aGlzLmRlc2lyZWRUYXJnZXQsIHNtb290aCk7XG4gICAgICB0aGlzLnlhdyA9IFRIUkVFLk1hdGhVdGlscy5sZXJwKHRoaXMueWF3LCB0aGlzLnRhcmdldFlhdywgc21vb3RoKTtcbiAgICAgIHRoaXMucGl0Y2ggPSBUSFJFRS5NYXRoVXRpbHMubGVycCh0aGlzLnBpdGNoLCAxLjEyLCBzbW9vdGgpO1xuICAgICAgdGhpcy5kaXN0YW5jZSA9IFRIUkVFLk1hdGhVdGlscy5sZXJwKHRoaXMuZGlzdGFuY2UsIDExNCwgc21vb3RoKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5kZXNpcmVkVGFyZ2V0LnNldChwbGF5ZXJYLCAwLjk1LCBwbGF5ZXJaKTtcbiAgICAgIHRoaXMudGFyZ2V0LmxlcnAodGhpcy5kZXNpcmVkVGFyZ2V0LCBzbW9vdGgpO1xuICAgICAgdGhpcy55YXcgPSBUSFJFRS5NYXRoVXRpbHMubGVycCh0aGlzLnlhdywgdGhpcy50YXJnZXRZYXcsIDEgLSBNYXRoLmV4cCgtMTAgKiBkdCkpO1xuICAgICAgdGhpcy5waXRjaCA9IFRIUkVFLk1hdGhVdGlscy5sZXJwKHRoaXMucGl0Y2gsIHRoaXMudGFyZ2V0UGl0Y2gsIDEgLSBNYXRoLmV4cCgtMTAgKiBkdCkpO1xuICAgICAgdGhpcy5kaXN0YW5jZSA9IFRIUkVFLk1hdGhVdGlscy5sZXJwKHRoaXMuZGlzdGFuY2UsIHRoaXMudGFyZ2V0RGlzdGFuY2UsIDEgLSBNYXRoLmV4cCgtMTAgKiBkdCkpO1xuICAgIH1cblxuICAgIHRoaXMudXBkYXRlQ2FtZXJhVHJhbnNmb3JtKCk7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZUNhbWVyYVRyYW5zZm9ybSgpOiB2b2lkIHtcbiAgICBjb25zdCBob3JpekRpc3QgPSBNYXRoLmNvcyh0aGlzLnBpdGNoKSAqIHRoaXMuZGlzdGFuY2U7XG4gICAgY29uc3QgdmVydERpc3QgPSBNYXRoLnNpbih0aGlzLnBpdGNoKSAqIHRoaXMuZGlzdGFuY2U7XG5cbiAgICBjb25zdCBjYW1YID0gdGhpcy50YXJnZXQueCArIE1hdGguc2luKHRoaXMueWF3KSAqIGhvcml6RGlzdDtcbiAgICBjb25zdCBjYW1ZID0gdGhpcy50YXJnZXQueSArIHZlcnREaXN0O1xuICAgIGNvbnN0IGNhbVogPSB0aGlzLnRhcmdldC56ICsgTWF0aC5jb3ModGhpcy55YXcpICogaG9yaXpEaXN0O1xuXG4gICAgdGhpcy5jYW1lcmEucG9zaXRpb24uc2V0KGNhbVgsIGNhbVksIGNhbVopO1xuICAgIHRoaXMuY2FtZXJhLmxvb2tBdCh0aGlzLnRhcmdldCk7XG4gIH1cbn1cbiIsICJpbXBvcnQgKiBhcyBUSFJFRSBmcm9tICd0aHJlZSc7XG5pbXBvcnQgeyBHTFRGTG9hZGVyIH0gZnJvbSAndGhyZWUvYWRkb25zL2xvYWRlcnMvR0xURkxvYWRlci5qcyc7XG5pbXBvcnQgdHlwZSB7IENvbGxpc2lvbldvcmxkIH0gZnJvbSAnLi9jb2xsaXNpb24nO1xuXG5leHBvcnQgY2xhc3MgUGxheWVyQ29udHJvbGxlciB7XG4gIHB1YmxpYyByZWFkb25seSBncm91cCA9IG5ldyBUSFJFRS5Hcm91cCgpO1xuICBwdWJsaWMgeCA9IDA7XG4gIHB1YmxpYyB6ID0gMjUuNTtcbiAgcHVibGljIHlhdyA9IE1hdGguUEk7IC8vIEZhY2luZyBOb3J0aCAoLVopIGludG8gdGhlIG1hbGwgcGxhemFcbiAgcHVibGljIGlzTW92aW5nID0gZmFsc2U7XG5cbiAgcHJpdmF0ZSByZWFkb25seSByYWRpdXMgPSAwLjM4O1xuICBwcml2YXRlIHJlYWRvbmx5IHdhbGtTcGVlZCA9IDYuMjsgLy8gbWV0ZXJzL3NlYyBicmlzayBjb21mb3J0YWJsZSBleHBsb3JhdGlvbiBwYWNlXG5cbiAgcHJpdmF0ZSBrZXlzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIHByaXZhdGUgd2Fsa1BoYXNlID0gMDtcbiAgcHJpdmF0ZSBsYXN0U3RlcFNpZ24gPSAxO1xuICBwcml2YXRlIGlkbGVUaW1lID0gMDtcblxuICAvLyBBcnRpY3VsYXRlZCByaWcgcmVmZXJlbmNlcyBmcm9tIHBsYXllci5nbGJcbiAgcHJpdmF0ZSBwZWx2aXM6IFRIUkVFLk9iamVjdDNEIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgdG9yc286IFRIUkVFLk9iamVjdDNEIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgbGVmdEFybTogVEhSRUUuT2JqZWN0M0QgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSByaWdodEFybTogVEhSRUUuT2JqZWN0M0QgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBsZWZ0TGVnOiBUSFJFRS5PYmplY3QzRCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHJpZ2h0TGVnOiBUSFJFRS5PYmplY3QzRCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGJhc2VQZWx2aXNZID0gMC44ODtcblxuICBwcml2YXRlIG9uU3RlcDogKCgpID0+IHZvaWQpIHwgbnVsbCA9IG51bGw7XG5cbiAgY29uc3RydWN0b3Iob25TdGVwPzogKCkgPT4gdm9pZCkge1xuICAgIHRoaXMub25TdGVwID0gb25TdGVwID8/IG51bGw7XG4gICAgdGhpcy5ncm91cC5uYW1lID0gJ1BsYXllckNoYXJhY3Rlcic7XG4gICAgdGhpcy5ncm91cC5wb3NpdGlvbi5zZXQodGhpcy54LCAwLCB0aGlzLnopO1xuICAgIHRoaXMuZ3JvdXAucm90YXRpb24ueSA9IHRoaXMueWF3O1xuICAgIHRoaXMuYmluZElucHV0KCk7XG4gIH1cblxuICBwdWJsaWMgYXN5bmMgbG9hZE1vZGVsKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGNvbnN0IGxvYWRlciA9IG5ldyBHTFRGTG9hZGVyKCk7XG4gICAgY29uc3QgZ2x0ZiA9IGF3YWl0IGxvYWRlci5sb2FkQXN5bmMoJ2Fzc2V0cy9tb2RlbHMvcGxheWVyLmdsYicpO1xuICAgIGNvbnN0IG1vZGVsID0gZ2x0Zi5zY2VuZTtcblxuICAgIC8vIEdyb3VuZCB0aGUgbW9kZWwgY2xlYW5seSBhdCB5ID0gMFxuICAgIG1vZGVsLnVwZGF0ZU1hdHJpeFdvcmxkKHRydWUpO1xuICAgIGNvbnN0IGJveCA9IG5ldyBUSFJFRS5Cb3gzKCkuc2V0RnJvbU9iamVjdChtb2RlbCk7XG4gICAgaWYgKGlzRmluaXRlKGJveC5taW4ueSkpIHtcbiAgICAgIG1vZGVsLnBvc2l0aW9uLnkgLT0gYm94Lm1pbi55O1xuICAgIH1cblxuICAgIG1vZGVsLnRyYXZlcnNlKChvYmopID0+IHtcbiAgICAgIGlmICgob2JqIGFzIFRIUkVFLk1lc2gpLmlzTWVzaCkge1xuICAgICAgICBvYmouY2FzdFNoYWRvdyA9IHRydWU7XG4gICAgICAgIG9iai5yZWNlaXZlU2hhZG93ID0gdHJ1ZTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIHRoaXMucGVsdmlzID0gbW9kZWwuZ2V0T2JqZWN0QnlOYW1lKCdQZWx2aXMnKSA/PyBudWxsO1xuICAgIHRoaXMudG9yc28gPSBtb2RlbC5nZXRPYmplY3RCeU5hbWUoJ1RvcnNvJykgPz8gbnVsbDtcbiAgICB0aGlzLmxlZnRBcm0gPSBtb2RlbC5nZXRPYmplY3RCeU5hbWUoJ0xlZnRBcm1QaXZvdCcpID8/IG51bGw7XG4gICAgdGhpcy5yaWdodEFybSA9IG1vZGVsLmdldE9iamVjdEJ5TmFtZSgnUmlnaHRBcm1QaXZvdCcpID8/IG51bGw7XG4gICAgdGhpcy5sZWZ0TGVnID0gbW9kZWwuZ2V0T2JqZWN0QnlOYW1lKCdMZWZ0TGVnUGl2b3QnKSA/PyBudWxsO1xuICAgIHRoaXMucmlnaHRMZWcgPSBtb2RlbC5nZXRPYmplY3RCeU5hbWUoJ1JpZ2h0TGVnUGl2b3QnKSA/PyBudWxsO1xuXG4gICAgaWYgKHRoaXMucGVsdmlzKSB7XG4gICAgICB0aGlzLmJhc2VQZWx2aXNZID0gdGhpcy5wZWx2aXMucG9zaXRpb24ueTtcbiAgICB9XG5cbiAgICAvLyBTdWJ0bGUgZ3JvdW5kIGNvbnRhY3QgcmluZyBzaGFkb3cgaW5kaWNhdG9yIGZvciBjbGFyaXR5IGZyb20gaGlnaC1hbmdsZSBjYW1lcmFcbiAgICBjb25zdCBzaGFkb3dEaXNjID0gbmV3IFRIUkVFLk1lc2goXG4gICAgICBuZXcgVEhSRUUuQ2lyY2xlR2VvbWV0cnkoMC40MiwgMjQpLFxuICAgICAgbmV3IFRIUkVFLk1lc2hCYXNpY01hdGVyaWFsKHtcbiAgICAgICAgY29sb3I6IDB4MTAxODIwLFxuICAgICAgICB0cmFuc3BhcmVudDogdHJ1ZSxcbiAgICAgICAgb3BhY2l0eTogMC4yMixcbiAgICAgICAgZGVwdGhXcml0ZTogZmFsc2UsXG4gICAgICB9KVxuICAgICk7XG4gICAgc2hhZG93RGlzYy5yb3RhdGlvbi54ID0gLU1hdGguUEkgLyAyO1xuICAgIHNoYWRvd0Rpc2MucG9zaXRpb24ueSA9IDAuMDI7XG4gICAgdGhpcy5ncm91cC5hZGQoc2hhZG93RGlzYyk7XG5cbiAgICB0aGlzLmdyb3VwLmFkZChtb2RlbCk7XG4gIH1cblxuICBwcml2YXRlIGJpbmRJbnB1dCgpOiB2b2lkIHtcbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIHRoaXMub25LZXlEb3duKTtcbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigna2V5dXAnLCB0aGlzLm9uS2V5VXApO1xuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdibHVyJywgdGhpcy5vbkJsdXIpO1xuICB9XG5cbiAgcHVibGljIGRpc3Bvc2UoKTogdm9pZCB7XG4gICAgd2luZG93LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCB0aGlzLm9uS2V5RG93bik7XG4gICAgd2luZG93LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ2tleXVwJywgdGhpcy5vbktleVVwKTtcbiAgICB3aW5kb3cucmVtb3ZlRXZlbnRMaXN0ZW5lcignYmx1cicsIHRoaXMub25CbHVyKTtcbiAgfVxuXG4gIHByaXZhdGUgb25LZXlEb3duID0gKGU6IEtleWJvYXJkRXZlbnQpOiB2b2lkID0+IHtcbiAgICBjb25zdCBjb2RlID0gZS5jb2RlO1xuICAgIGlmIChcbiAgICAgIGNvZGUgPT09ICdLZXlXJyB8fFxuICAgICAgY29kZSA9PT0gJ0tleUEnIHx8XG4gICAgICBjb2RlID09PSAnS2V5UycgfHxcbiAgICAgIGNvZGUgPT09ICdLZXlEJyB8fFxuICAgICAgY29kZSA9PT0gJ0Fycm93VXAnIHx8XG4gICAgICBjb2RlID09PSAnQXJyb3dEb3duJyB8fFxuICAgICAgY29kZSA9PT0gJ0Fycm93TGVmdCcgfHxcbiAgICAgIGNvZGUgPT09ICdBcnJvd1JpZ2h0J1xuICAgICkge1xuICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgdGhpcy5rZXlzLmFkZChjb2RlKTtcbiAgICB9XG4gIH07XG5cbiAgcHJpdmF0ZSBvbktleVVwID0gKGU6IEtleWJvYXJkRXZlbnQpOiB2b2lkID0+IHtcbiAgICB0aGlzLmtleXMuZGVsZXRlKGUuY29kZSk7XG4gIH07XG5cbiAgcHJpdmF0ZSBvbkJsdXIgPSAoKTogdm9pZCA9PiB7XG4gICAgdGhpcy5rZXlzLmNsZWFyKCk7XG4gIH07XG5cbiAgcHVibGljIHRlbGVwb3J0KHg6IG51bWJlciwgejogbnVtYmVyLCB5YXc/OiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLnggPSB4O1xuICAgIHRoaXMueiA9IHo7XG4gICAgaWYgKHR5cGVvZiB5YXcgPT09ICdudW1iZXInKSB7XG4gICAgICB0aGlzLnlhdyA9IHlhdztcbiAgICB9XG4gICAgdGhpcy5ncm91cC5wb3NpdGlvbi5zZXQodGhpcy54LCAwLCB0aGlzLnopO1xuICAgIHRoaXMuZ3JvdXAucm90YXRpb24ueSA9IHRoaXMueWF3O1xuICB9XG5cbiAgcHJpdmF0ZSByZWFkTW92ZUlucHV0KCk6IHsgcmlnaHQ6IG51bWJlcjsgZm9yd2FyZDogbnVtYmVyIH0ge1xuICAgIGxldCByaWdodCA9IDA7XG4gICAgbGV0IGZvcndhcmQgPSAwO1xuXG4gICAgaWYgKHRoaXMua2V5cy5oYXMoJ0tleVcnKSB8fCB0aGlzLmtleXMuaGFzKCdBcnJvd1VwJykpIGZvcndhcmQgKz0gMTtcbiAgICBpZiAodGhpcy5rZXlzLmhhcygnS2V5UycpIHx8IHRoaXMua2V5cy5oYXMoJ0Fycm93RG93bicpKSBmb3J3YXJkIC09IDE7XG4gICAgaWYgKHRoaXMua2V5cy5oYXMoJ0tleUQnKSB8fCB0aGlzLmtleXMuaGFzKCdBcnJvd1JpZ2h0JykpIHJpZ2h0ICs9IDE7XG4gICAgaWYgKHRoaXMua2V5cy5oYXMoJ0tleUEnKSB8fCB0aGlzLmtleXMuaGFzKCdBcnJvd0xlZnQnKSkgcmlnaHQgLT0gMTtcblxuICAgIC8vIEhhcmR3YXJlIGdhbWVwYWQgc3VwcG9ydFxuICAgIGlmICh0eXBlb2YgbmF2aWdhdG9yICE9PSAndW5kZWZpbmVkJyAmJiBuYXZpZ2F0b3IuZ2V0R2FtZXBhZHMpIHtcbiAgICAgIGNvbnN0IHBhZHMgPSBuYXZpZ2F0b3IuZ2V0R2FtZXBhZHMoKTtcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgcGFkcy5sZW5ndGg7IGkrKykge1xuICAgICAgICBjb25zdCBncCA9IHBhZHNbaV07XG4gICAgICAgIGlmICghZ3ApIGNvbnRpbnVlO1xuICAgICAgICBjb25zdCBheCA9IGdwLmF4ZXNbMF0gPz8gMDtcbiAgICAgICAgY29uc3QgYXkgPSBncC5heGVzWzFdID8/IDA7XG4gICAgICAgIGlmIChNYXRoLmFicyhheCkgPiAwLjIpIHJpZ2h0ICs9IGF4O1xuICAgICAgICBpZiAoTWF0aC5hYnMoYXkpID4gMC4yKSBmb3J3YXJkIC09IGF5O1xuICAgICAgICBpZiAoZ3AuYnV0dG9uc1sxMl0/LnByZXNzZWQpIGZvcndhcmQgKz0gMTtcbiAgICAgICAgaWYgKGdwLmJ1dHRvbnNbMTNdPy5wcmVzc2VkKSBmb3J3YXJkIC09IDE7XG4gICAgICAgIGlmIChncC5idXR0b25zWzE0XT8ucHJlc3NlZCkgcmlnaHQgLT0gMTtcbiAgICAgICAgaWYgKGdwLmJ1dHRvbnNbMTVdPy5wcmVzc2VkKSByaWdodCArPSAxO1xuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICB9XG5cbiAgICBjb25zdCBtYWcgPSBNYXRoLmh5cG90KHJpZ2h0LCBmb3J3YXJkKTtcbiAgICBpZiAobWFnID4gMSkge1xuICAgICAgcmlnaHQgLz0gbWFnO1xuICAgICAgZm9yd2FyZCAvPSBtYWc7XG4gICAgfVxuXG4gICAgcmV0dXJuIHsgcmlnaHQsIGZvcndhcmQgfTtcbiAgfVxuXG4gIHB1YmxpYyB1cGRhdGUoXG4gICAgZHQ6IG51bWJlcixcbiAgICBjYW1lcmFZYXc6IG51bWJlcixcbiAgICBjb2xsaXNpb246IENvbGxpc2lvbldvcmxkLFxuICAgIGFsbG93SW5wdXQ6IGJvb2xlYW5cbiAgKTogdm9pZCB7XG4gICAgY29uc3QgaW5wdXQgPSBhbGxvd0lucHV0ID8gdGhpcy5yZWFkTW92ZUlucHV0KCkgOiB7IHJpZ2h0OiAwLCBmb3J3YXJkOiAwIH07XG4gICAgY29uc3QgaW5wdXRNYWcgPSBNYXRoLmh5cG90KGlucHV0LnJpZ2h0LCBpbnB1dC5mb3J3YXJkKTtcblxuICAgIGlmIChpbnB1dE1hZyA+IDAuMDUpIHtcbiAgICAgIHRoaXMuaXNNb3ZpbmcgPSB0cnVlO1xuICAgICAgLy8gQ2FtZXJhIGZvcndhcmQgb24gWFogcGxhbmUgaXMgKC1zaW4oY2FtZXJhWWF3KSwgLWNvcyhjYW1lcmFZYXcpKVxuICAgICAgLy8gQ2FtZXJhIHJpZ2h0IG9uIFhaIHBsYW5lIGlzIChjb3MoY2FtZXJhWWF3KSwgLXNpbihjYW1lcmFZYXcpKVxuICAgICAgY29uc3Qgc2luWSA9IE1hdGguc2luKGNhbWVyYVlhdyk7XG4gICAgICBjb25zdCBjb3NZID0gTWF0aC5jb3MoY2FtZXJhWWF3KTtcblxuICAgICAgY29uc3QgbW92ZVggPSBpbnB1dC5yaWdodCAqIGNvc1kgLSBpbnB1dC5mb3J3YXJkICogc2luWTtcbiAgICAgIGNvbnN0IG1vdmVaID0gLWlucHV0LnJpZ2h0ICogc2luWSAtIGlucHV0LmZvcndhcmQgKiBjb3NZO1xuXG4gICAgICBjb25zdCBzdGVwWCA9IG1vdmVYICogdGhpcy53YWxrU3BlZWQgKiBkdDtcbiAgICAgIGNvbnN0IHN0ZXBaID0gbW92ZVogKiB0aGlzLndhbGtTcGVlZCAqIGR0O1xuXG4gICAgICBjb25zdCByZXNvbHZlZCA9IGNvbGxpc2lvbi5yZXNvbHZlQ2lyY2xlKHRoaXMueCArIHN0ZXBYLCB0aGlzLnogKyBzdGVwWiwgdGhpcy5yYWRpdXMpO1xuICAgICAgdGhpcy54ID0gcmVzb2x2ZWQueDtcbiAgICAgIHRoaXMueiA9IHJlc29sdmVkLno7XG5cbiAgICAgIC8vIFNtb290aGx5IHJvdGF0ZSBjaGFyYWN0ZXIgdG93YXJkIG1vdmVtZW50IGRpcmVjdGlvbiAoK1ogaXMgbW9kZWwgZnJvbnQpXG4gICAgICBjb25zdCB0YXJnZXRZYXcgPSBNYXRoLmF0YW4yKG1vdmVYLCBtb3ZlWik7XG4gICAgICBsZXQgZGlmZiA9IHRhcmdldFlhdyAtIHRoaXMueWF3O1xuICAgICAgd2hpbGUgKGRpZmYgPiBNYXRoLlBJKSBkaWZmIC09IE1hdGguUEkgKiAyO1xuICAgICAgd2hpbGUgKGRpZmYgPCAtTWF0aC5QSSkgZGlmZiArPSBNYXRoLlBJICogMjtcbiAgICAgIHRoaXMueWF3ICs9IGRpZmYgKiBNYXRoLm1pbigxLCBkdCAqIDEzKTtcblxuICAgICAgLy8gQWR2YW5jZSB3YWxrIGN5Y2xlXG4gICAgICB0aGlzLndhbGtQaGFzZSArPSBkdCAqIDEwLjUgKiBNYXRoLm1pbigxLCBpbnB1dE1hZyk7XG4gICAgICBjb25zdCBzdGVwU2lnbiA9IE1hdGguc2luKHRoaXMud2Fsa1BoYXNlKSA+PSAwID8gMSA6IC0xO1xuICAgICAgaWYgKHN0ZXBTaWduICE9PSB0aGlzLmxhc3RTdGVwU2lnbikge1xuICAgICAgICB0aGlzLmxhc3RTdGVwU2lnbiA9IHN0ZXBTaWduO1xuICAgICAgICBpZiAodGhpcy5vblN0ZXApIHRoaXMub25TdGVwKCk7XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuaXNNb3ZpbmcgPSBmYWxzZTtcbiAgICAgIHRoaXMuaWRsZVRpbWUgKz0gZHQ7XG4gICAgfVxuXG4gICAgdGhpcy5ncm91cC5wb3NpdGlvbi5zZXQodGhpcy54LCAwLCB0aGlzLnopO1xuICAgIHRoaXMuZ3JvdXAucm90YXRpb24ueSA9IHRoaXMueWF3O1xuICAgIHRoaXMudXBkYXRlQW5pbWF0aW9uKGR0KTtcbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlQW5pbWF0aW9uKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBsZXJwUmF0ZSA9IE1hdGgubWluKDEsIGR0ICogMTIpO1xuXG4gICAgaWYgKHRoaXMuaXNNb3ZpbmcpIHtcbiAgICAgIGNvbnN0IHN3aW5nID0gTWF0aC5zaW4odGhpcy53YWxrUGhhc2UpO1xuICAgICAgY29uc3QgYm9iID0gTWF0aC5hYnMoTWF0aC5jb3ModGhpcy53YWxrUGhhc2UpKSAqIDAuMDQ1O1xuXG4gICAgICBpZiAodGhpcy5sZWZ0TGVnKSB0aGlzLmxlZnRMZWcucm90YXRpb24ueCA9IFRIUkVFLk1hdGhVdGlscy5sZXJwKHRoaXMubGVmdExlZy5yb3RhdGlvbi54LCBzd2luZyAqIDAuNTgsIGxlcnBSYXRlKTtcbiAgICAgIGlmICh0aGlzLnJpZ2h0TGVnKSB0aGlzLnJpZ2h0TGVnLnJvdGF0aW9uLnggPSBUSFJFRS5NYXRoVXRpbHMubGVycCh0aGlzLnJpZ2h0TGVnLnJvdGF0aW9uLngsIC1zd2luZyAqIDAuNTgsIGxlcnBSYXRlKTtcbiAgICAgIGlmICh0aGlzLmxlZnRBcm0pIHRoaXMubGVmdEFybS5yb3RhdGlvbi54ID0gVEhSRUUuTWF0aFV0aWxzLmxlcnAodGhpcy5sZWZ0QXJtLnJvdGF0aW9uLngsIC1zd2luZyAqIDAuNDgsIGxlcnBSYXRlKTtcbiAgICAgIGlmICh0aGlzLnJpZ2h0QXJtKSB0aGlzLnJpZ2h0QXJtLnJvdGF0aW9uLnggPSBUSFJFRS5NYXRoVXRpbHMubGVycCh0aGlzLnJpZ2h0QXJtLnJvdGF0aW9uLngsIHN3aW5nICogMC40OCwgbGVycFJhdGUpO1xuICAgICAgaWYgKHRoaXMucGVsdmlzKSB0aGlzLnBlbHZpcy5wb3NpdGlvbi55ID0gVEhSRUUuTWF0aFV0aWxzLmxlcnAodGhpcy5wZWx2aXMucG9zaXRpb24ueSwgdGhpcy5iYXNlUGVsdmlzWSArIGJvYiwgbGVycFJhdGUpO1xuICAgICAgaWYgKHRoaXMudG9yc28pIHtcbiAgICAgICAgdGhpcy50b3Jzby5yb3RhdGlvbi55ID0gVEhSRUUuTWF0aFV0aWxzLmxlcnAodGhpcy50b3Jzby5yb3RhdGlvbi55LCBzd2luZyAqIDAuMDgsIGxlcnBSYXRlKTtcbiAgICAgICAgdGhpcy50b3Jzby5yb3RhdGlvbi54ID0gVEhSRUUuTWF0aFV0aWxzLmxlcnAodGhpcy50b3Jzby5yb3RhdGlvbi54LCAwLjA1LCBsZXJwUmF0ZSk7XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIGNvbnN0IGJyZWF0aCA9IE1hdGguc2luKHRoaXMuaWRsZVRpbWUgKiAyLjIpICogMC4wMTI7XG4gICAgICBpZiAodGhpcy5sZWZ0TGVnKSB0aGlzLmxlZnRMZWcucm90YXRpb24ueCA9IFRIUkVFLk1hdGhVdGlscy5sZXJwKHRoaXMubGVmdExlZy5yb3RhdGlvbi54LCAwLCBsZXJwUmF0ZSk7XG4gICAgICBpZiAodGhpcy5yaWdodExlZykgdGhpcy5yaWdodExlZy5yb3RhdGlvbi54ID0gVEhSRUUuTWF0aFV0aWxzLmxlcnAodGhpcy5yaWdodExlZy5yb3RhdGlvbi54LCAwLCBsZXJwUmF0ZSk7XG4gICAgICBpZiAodGhpcy5sZWZ0QXJtKSB0aGlzLmxlZnRBcm0ucm90YXRpb24ueCA9IFRIUkVFLk1hdGhVdGlscy5sZXJwKHRoaXMubGVmdEFybS5yb3RhdGlvbi54LCAwLjAzLCBsZXJwUmF0ZSk7XG4gICAgICBpZiAodGhpcy5yaWdodEFybSkgdGhpcy5yaWdodEFybS5yb3RhdGlvbi54ID0gVEhSRUUuTWF0aFV0aWxzLmxlcnAodGhpcy5yaWdodEFybS5yb3RhdGlvbi54LCAtMC4wMywgbGVycFJhdGUpO1xuICAgICAgaWYgKHRoaXMucGVsdmlzKSB0aGlzLnBlbHZpcy5wb3NpdGlvbi55ID0gVEhSRUUuTWF0aFV0aWxzLmxlcnAodGhpcy5wZWx2aXMucG9zaXRpb24ueSwgdGhpcy5iYXNlUGVsdmlzWSArIGJyZWF0aCwgbGVycFJhdGUpO1xuICAgICAgaWYgKHRoaXMudG9yc28pIHtcbiAgICAgICAgdGhpcy50b3Jzby5yb3RhdGlvbi55ID0gVEhSRUUuTWF0aFV0aWxzLmxlcnAodGhpcy50b3Jzby5yb3RhdGlvbi55LCAwLCBsZXJwUmF0ZSk7XG4gICAgICAgIHRoaXMudG9yc28ucm90YXRpb24ueCA9IFRIUkVFLk1hdGhVdGlscy5sZXJwKHRoaXMudG9yc28ucm90YXRpb24ueCwgMCwgbGVycFJhdGUpO1xuICAgICAgfVxuICAgIH1cbiAgfVxufVxuIiwgImltcG9ydCAqIGFzIFRIUkVFIGZyb20gJ3RocmVlJztcbmltcG9ydCB0eXBlIHsgQ29sbGlzaW9uV29ybGQgfSBmcm9tICcuL2NvbGxpc2lvbic7XG5pbXBvcnQgdHlwZSB7IE1hbGxUZXh0dXJlcyB9IGZyb20gJy4vdGV4dHVyZXMnO1xuaW1wb3J0IHsgY2xvbmVQQlJTZXQsIGNyZWF0ZVNpZ25UZXh0dXJlIH0gZnJvbSAnLi90ZXh0dXJlcyc7XG5pbXBvcnQgeyBhZGRCb3gsIGFkZEN5bGluZGVyLCBhZGRTcGhlcmUgfSBmcm9tICcuLi9zdG9yZXMvc3RvcmVIZWxwZXJzJztcblxuZXhwb3J0IGludGVyZmFjZSBNYWxsU2hlbGxSZXN1bHQge1xuICBncm91cDogVEhSRUUuR3JvdXA7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBidWlsZE1hbGxBcmNoaXRlY3R1cmUoXG4gIGNvbGxpc2lvbjogQ29sbGlzaW9uV29ybGQsXG4gIHRleHR1cmVzOiBNYWxsVGV4dHVyZXMsXG4gIHBvdHRlZFRyZWVUZW1wbGF0ZTogVEhSRUUuT2JqZWN0M0QgfCBudWxsXG4pOiBNYWxsU2hlbGxSZXN1bHQge1xuICBjb25zdCBncm91cCA9IG5ldyBUSFJFRS5Hcm91cCgpO1xuICBncm91cC5uYW1lID0gJ0dyYW5kTWFsbEFyY2hpdGVjdHVyZSc7XG5cbiAgLy8gMS4gRXh0ZXJpb3IgcGF2ZWQgcGxhemEgc3Vycm91bmQgb3V0c2lkZSB0aGUgbWFsbCBmb290cHJpbnRcbiAgY29uc3Qgc3Vycm91bmRNYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoe1xuICAgIGNvbG9yOiAweGI0YmVjOCxcbiAgICByb3VnaG5lc3M6IDAuODgsXG4gIH0pO1xuICBjb25zdCBzdXJyb3VuZCA9IG5ldyBUSFJFRS5NZXNoKG5ldyBUSFJFRS5QbGFuZUdlb21ldHJ5KDI0MCwgMjAwKSwgc3Vycm91bmRNYXQpO1xuICBzdXJyb3VuZC5yb3RhdGlvbi54ID0gLU1hdGguUEkgLyAyO1xuICBzdXJyb3VuZC5wb3NpdGlvbi55ID0gLTAuMDY7XG4gIHN1cnJvdW5kLnJlY2VpdmVTaGFkb3cgPSB0cnVlO1xuICBncm91cC5hZGQoc3Vycm91bmQpO1xuXG4gIC8vIEV4dGVyaW9yIGdyZWVuZXJ5IGJvcmRlcnMgZmxhbmtpbmcgdGhlIG1hbGwgZW50cmFuY2VzXG4gIGNvbnN0IGxhd25NYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoeyBjb2xvcjogMHg2MjhjNTIsIHJvdWdobmVzczogMC45IH0pO1xuICBmb3IgKGNvbnN0IFtseCwgbHosIGx3LCBsZF0gb2YgW1xuICAgIFstMzQsIDQ4LCA0MiwgMTJdLFxuICAgIFszNCwgNDgsIDQyLCAxMl0sXG4gICAgWy0zNCwgLTQ4LCA0MiwgMTJdLFxuICAgIFszNCwgLTQ4LCA0MiwgMTJdLFxuICBdKSB7XG4gICAgY29uc3QgbGF3biA9IG5ldyBUSFJFRS5NZXNoKG5ldyBUSFJFRS5QbGFuZUdlb21ldHJ5KGx3LCBsZCksIGxhd25NYXQpO1xuICAgIGxhd24ucm90YXRpb24ueCA9IC1NYXRoLlBJIC8gMjtcbiAgICBsYXduLnBvc2l0aW9uLnNldChseCwgLTAuMDQsIGx6KTtcbiAgICBsYXduLnJlY2VpdmVTaGFkb3cgPSB0cnVlO1xuICAgIGdyb3VwLmFkZChsYXduKTtcbiAgfVxuXG4gIC8vIDIuIE1haW4gTWFsbCBJbnRlcmlvciBUZXJyYXp6byBGbG9vciAoMTEwbSB4IDgybSkgd2l0aCBQQlIgbm9ybWFsICYgcm91Z2huZXNzIGRlcHRoXG4gIGNvbnN0IG1hbGxGbG9vclBiciA9IGNsb25lUEJSU2V0KHRleHR1cmVzLCAndGVycmF6em8nLCAyOCwgMjIpO1xuICBjb25zdCBtYWxsRmxvb3JNYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoe1xuICAgIG1hcDogbWFsbEZsb29yUGJyLm1hcCxcbiAgICBub3JtYWxNYXA6IG1hbGxGbG9vclBici5ub3JtYWxNYXAsXG4gICAgbm9ybWFsU2NhbGU6IG5ldyBUSFJFRS5WZWN0b3IyKDAuNCwgMC40KSxcbiAgICByb3VnaG5lc3NNYXA6IG1hbGxGbG9vclBici5yb3VnaG5lc3NNYXAsXG4gICAgY29sb3I6IDB4ZWNlNmRiLFxuICAgIHJvdWdobmVzczogMC4zNixcbiAgICBtZXRhbG5lc3M6IDAuMDgsXG4gIH0pO1xuICBjb25zdCBtYWxsRmxvb3IgPSBuZXcgVEhSRUUuTWVzaChuZXcgVEhSRUUuUGxhbmVHZW9tZXRyeSgxMTAsIDgyKSwgbWFsbEZsb29yTWF0KTtcbiAgbWFsbEZsb29yLnJvdGF0aW9uLnggPSAtTWF0aC5QSSAvIDI7XG4gIG1hbGxGbG9vci5wb3NpdGlvbi55ID0gMDtcbiAgbWFsbEZsb29yLnJlY2VpdmVTaGFkb3cgPSB0cnVlO1xuICBncm91cC5hZGQobWFsbEZsb29yKTtcblxuICAvLyBBcmNoaXRlY3R1cmFsIHN0b25lIGlubGF5IHJ1bm5lcnMgKyBicnVzaGVkIGJyYXNzIGJvcmRlciBzdHJpcHMgYWxvbmcgbWFpbiBib3VsZXZhcmRzXG4gIGNvbnN0IHJ1bm5lck1hdCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7XG4gICAgY29sb3I6IDB4ZDlkMGMxLFxuICAgIHJvdWdobmVzczogMC4zOCxcbiAgICBtZXRhbG5lc3M6IDAuMDYsXG4gIH0pO1xuICBjb25zdCBicmFzc01hdCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7XG4gICAgY29sb3I6IDB4YzRhMTYyLFxuICAgIHJvdWdobmVzczogMC4yOCxcbiAgICBtZXRhbG5lc3M6IDAuNzgsXG4gIH0pO1xuXG4gIC8vIE5vcnRoICYgU291dGggYm91bGV2YXJkIGlubGF5IHN0cmlwcyB3aXRoIGJyYXNzIGJvcmRlcnNcbiAgZm9yIChjb25zdCBieiBvZiBbLTIwLjUsIDIwLjVdKSB7XG4gICAgY29uc3Qgc3RyaXAgPSBuZXcgVEhSRUUuTWVzaChuZXcgVEhSRUUuUGxhbmVHZW9tZXRyeSgxMDIsIDIuNCksIHJ1bm5lck1hdCk7XG4gICAgc3RyaXAucm90YXRpb24ueCA9IC1NYXRoLlBJIC8gMjtcbiAgICBzdHJpcC5wb3NpdGlvbi5zZXQoMCwgMC4wMDYsIGJ6KTtcbiAgICBzdHJpcC5yZWNlaXZlU2hhZG93ID0gdHJ1ZTtcbiAgICBncm91cC5hZGQoc3RyaXApO1xuXG4gICAgZm9yIChjb25zdCBvZmYgb2YgWy0xLjI1LCAxLjI1XSkge1xuICAgICAgY29uc3QgYnJhc3MgPSBuZXcgVEhSRUUuTWVzaChuZXcgVEhSRUUuUGxhbmVHZW9tZXRyeSgxMDIsIDAuMDgpLCBicmFzc01hdCk7XG4gICAgICBicmFzcy5yb3RhdGlvbi54ID0gLU1hdGguUEkgLyAyO1xuICAgICAgYnJhc3MucG9zaXRpb24uc2V0KDAsIDAuMDA4LCBieiArIG9mZik7XG4gICAgICBncm91cC5hZGQoYnJhc3MpO1xuICAgIH1cbiAgfVxuXG4gIC8vIENlbnRyYWwgTm9ydGgtU291dGggZ3JhbmQgYXhpcyBpbmxheVxuICBjb25zdCBuc1N0cmlwID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLlBsYW5lR2VvbWV0cnkoMy42LCA3OCksIHJ1bm5lck1hdCk7XG4gIG5zU3RyaXAucm90YXRpb24ueCA9IC1NYXRoLlBJIC8gMjtcbiAgbnNTdHJpcC5wb3NpdGlvbi5zZXQoMCwgMC4wMDcsIDApO1xuICBuc1N0cmlwLnJlY2VpdmVTaGFkb3cgPSB0cnVlO1xuICBncm91cC5hZGQobnNTdHJpcCk7XG5cbiAgZm9yIChjb25zdCBvZmYgb2YgWy0xLjg1LCAxLjg1XSkge1xuICAgIGNvbnN0IGJyYXNzID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLlBsYW5lR2VvbWV0cnkoMC4wOCwgNzgpLCBicmFzc01hdCk7XG4gICAgYnJhc3Mucm90YXRpb24ueCA9IC1NYXRoLlBJIC8gMjtcbiAgICBicmFzcy5wb3NpdGlvbi5zZXQob2ZmLCAwLjAwOCwgMCk7XG4gICAgZ3JvdXAuYWRkKGJyYXNzKTtcbiAgfVxuXG4gIC8vIDMuIENlbnRyYWwgT3BlbiBQbGF6YSBNYXJibGUgTWVkYWxsaW9uIChYOiAtMTYuLjE2LCBaOiAtMTUuLjE1KVxuICBjb25zdCBwbGF6YURpc2MgPSBuZXcgVEhSRUUuTWVzaChcbiAgICBuZXcgVEhSRUUuQ2lyY2xlR2VvbWV0cnkoMTAuOCwgNTYpLFxuICAgIG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7IGNvbG9yOiAweGU2ZGZkMiwgcm91Z2huZXNzOiAwLjMsIG1ldGFsbmVzczogMC4wOCB9KVxuICApO1xuICBwbGF6YURpc2Mucm90YXRpb24ueCA9IC1NYXRoLlBJIC8gMjtcbiAgcGxhemFEaXNjLnBvc2l0aW9uLnNldCgwLCAwLjAwOSwgMCk7XG4gIHBsYXphRGlzYy5yZWNlaXZlU2hhZG93ID0gdHJ1ZTtcbiAgZ3JvdXAuYWRkKHBsYXphRGlzYyk7XG5cbiAgY29uc3QgcGxhemFJbm5lckRpc2MgPSBuZXcgVEhSRUUuTWVzaChcbiAgICBuZXcgVEhSRUUuQ2lyY2xlR2VvbWV0cnkoNS4yLCA0OCksXG4gICAgbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHsgY29sb3I6IDB4ZGRkNGM1LCByb3VnaG5lc3M6IDAuMjgsIG1ldGFsbmVzczogMC4xIH0pXG4gICk7XG4gIHBsYXphSW5uZXJEaXNjLnJvdGF0aW9uLnggPSAtTWF0aC5QSSAvIDI7XG4gIHBsYXphSW5uZXJEaXNjLnBvc2l0aW9uLnNldCgwLCAwLjAxMSwgMCk7XG4gIHBsYXphSW5uZXJEaXNjLnJlY2VpdmVTaGFkb3cgPSB0cnVlO1xuICBncm91cC5hZGQocGxhemFJbm5lckRpc2MpO1xuXG4gIGNvbnN0IHBsYXphUmluZyA9IG5ldyBUSFJFRS5NZXNoKG5ldyBUSFJFRS5SaW5nR2VvbWV0cnkoMTAuMSwgMTAuNTUsIDU2KSwgYnJhc3NNYXQpO1xuICBwbGF6YVJpbmcucm90YXRpb24ueCA9IC1NYXRoLlBJIC8gMjtcbiAgcGxhemFSaW5nLnBvc2l0aW9uLnNldCgwLCAwLjAxMywgMCk7XG4gIGdyb3VwLmFkZChwbGF6YVJpbmcpO1xuXG4gIGNvbnN0IGlubmVyUmluZyA9IG5ldyBUSFJFRS5NZXNoKG5ldyBUSFJFRS5SaW5nR2VvbWV0cnkoNC44LCA1LjE1LCA0OCksIGJyYXNzTWF0KTtcbiAgaW5uZXJSaW5nLnJvdGF0aW9uLnggPSAtTWF0aC5QSSAvIDI7XG4gIGlubmVyUmluZy5wb3NpdGlvbi5zZXQoMCwgMC4wMTMsIDApO1xuICBncm91cC5hZGQoaW5uZXJSaW5nKTtcblxuICAvLyA0LiBFeHRlcmlvciBQZXJpbWV0ZXIgV2FsbHMgKE5PIFJPT0YsIE5PIENFSUxJTkchKSB3aXRoIDQgd2lkZSBSdXNzaWFuLXNpZ25lZCBlbnRyYW5jZXNcbiAgYnVpbGRQZXJpbWV0ZXJXYWxscyhncm91cCwgY29sbGlzaW9uLCB0ZXh0dXJlcyk7XG5cbiAgLy8gNS4gQ2VudHJhbCBJbmZvcm1hdGlvbiBLaW9zayAoXCJcdTA0MThcdTA0MURcdTA0MjRcdTA0MUVcdTA0MjBcdTA0MUNcdTA0MTBcdTA0MjZcdTA0MThcdTA0MkZcIilcbiAgYnVpbGRJbmZvcm1hdGlvbktpb3NrKGdyb3VwLCBjb2xsaXNpb24pO1xuXG4gIC8vIDYuIEZvdXIgTGFuZHNjYXBlZCBQbGF6YSBQbGFudGVyIElzbGFuZHMgd2l0aCBUcmVlcywgU2hydWJzLCBGbG93ZXJzICYgU2xhdHRlZCBCZW5jaGVzXG4gIGJ1aWxkUGxhemFMYW5kc2NhcGluZyhncm91cCwgY29sbGlzaW9uLCBwb3R0ZWRUcmVlVGVtcGxhdGUpO1xuXG4gIC8vIDcuIFJ1c3NpYW4gRGlyZWN0aW9uYWwgV2F5ZmluZGluZyBTaWducG9zdHMsIFNsYXR0ZWQgQmVuY2hlcyAmIFdhc3RlIEJpbnNcbiAgYnVpbGRXYXlmaW5kaW5nQW5kQW1lbml0aWVzKGdyb3VwLCBjb2xsaXNpb24sIHBvdHRlZFRyZWVUZW1wbGF0ZSk7XG5cbiAgLy8gOC4gUHVibGljIFJlc3Ryb29tcyAoXCJcdTA0MjJcdTA0MjNcdTA0MTBcdTA0MUJcdTA0MTVcdTA0MjJcdTA0MkJcIikgKE5vcnRoLUVhc3QgYWxjb3ZlOiBYOiA0NC4uNTQsIFo6IC00MC4uLTI2KVxuICBidWlsZFB1YmxpY1Jlc3Ryb29tcyhncm91cCwgY29sbGlzaW9uLCB0ZXh0dXJlcyk7XG5cbiAgLy8gOS4gUHVibGljIFJlbGF4YXRpb24gTG91bmdlIChcIlx1MDQxN1x1MDQxRVx1MDQxRFx1MDQxMCBcdTA0MUVcdTA0MjJcdTA0MTRcdTA0MkJcdTA0MjVcdTA0MTBcIikgKFNvdXRoLUVhc3QgYWxjb3ZlOiBYOiA0NC4uNTQsIFo6IDI2Li40MClcbiAgYnVpbGRSZWxheGF0aW9uTG91bmdlKGdyb3VwLCBjb2xsaXNpb24sIHRleHR1cmVzLCBwb3R0ZWRUcmVlVGVtcGxhdGUpO1xuXG4gIHJldHVybiB7IGdyb3VwIH07XG59XG5cbmZ1bmN0aW9uIGJ1aWxkUGVyaW1ldGVyV2FsbHMoXG4gIGdyb3VwOiBUSFJFRS5Hcm91cCxcbiAgY29sbGlzaW9uOiBDb2xsaXNpb25Xb3JsZCxcbiAgdGV4dHVyZXM6IE1hbGxUZXh0dXJlc1xuKTogdm9pZCB7XG4gIGNvbnN0IHdhbGxIID0gNC4yO1xuICBjb25zdCB3YWxsVCA9IDAuNjU7XG4gIGNvbnN0IHdhbGxQYnIgPSBjbG9uZVBCUlNldCh0ZXh0dXJlcywgJ3BsYXN0ZXInLCAxNCwgMS41KTtcbiAgY29uc3Qgd2FsbE1hdCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7XG4gICAgbWFwOiB3YWxsUGJyLm1hcCxcbiAgICBub3JtYWxNYXA6IHdhbGxQYnIubm9ybWFsTWFwLFxuICAgIG5vcm1hbFNjYWxlOiBuZXcgVEhSRUUuVmVjdG9yMigwLjM1LCAwLjM1KSxcbiAgICByb3VnaG5lc3NNYXA6IHdhbGxQYnIucm91Z2huZXNzTWFwLFxuICAgIGNvbG9yOiAweGU0ZTdlYSxcbiAgICByb3VnaG5lc3M6IDAuODIsXG4gIH0pO1xuICBjb25zdCBjYXBNYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoe1xuICAgIGNvbG9yOiAweDMyM2U0YixcbiAgICByb3VnaG5lc3M6IDAuMzgsXG4gICAgbWV0YWxuZXNzOiAwLjQyLFxuICB9KTtcbiAgY29uc3QgYmFzZU1hdCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7XG4gICAgY29sb3I6IDB4NDU0ZjViLFxuICAgIHJvdWdobmVzczogMC42LFxuICAgIG1ldGFsbmVzczogMC4xNSxcbiAgfSk7XG5cbiAgY29uc3QgYWRkV2FsbFNlZ21lbnQgPSAoY3g6IG51bWJlciwgY3o6IG51bWJlciwgdzogbnVtYmVyLCBkOiBudW1iZXIsIHRhZzogc3RyaW5nKSA9PiB7XG4gICAgY29uc3QgbWVzaCA9IG5ldyBUSFJFRS5NZXNoKG5ldyBUSFJFRS5Cb3hHZW9tZXRyeSh3LCB3YWxsSCwgZCksIHdhbGxNYXQpO1xuICAgIG1lc2gucG9zaXRpb24uc2V0KGN4LCB3YWxsSCAvIDIsIGN6KTtcbiAgICBtZXNoLmNhc3RTaGFkb3cgPSB0cnVlO1xuICAgIG1lc2gucmVjZWl2ZVNoYWRvdyA9IHRydWU7XG4gICAgZ3JvdXAuYWRkKG1lc2gpO1xuXG4gICAgY29uc3QgY2FwID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLkJveEdlb21ldHJ5KHcgKyAwLjEsIDAuMjQsIGQgKyAwLjEpLCBjYXBNYXQpO1xuICAgIGNhcC5wb3NpdGlvbi5zZXQoY3gsIHdhbGxIICsgMC4xMiwgY3opO1xuICAgIGdyb3VwLmFkZChjYXApO1xuXG4gICAgY29uc3QgYmFzZSA9IG5ldyBUSFJFRS5NZXNoKG5ldyBUSFJFRS5Cb3hHZW9tZXRyeSh3ICsgMC4wNCwgMC4xOCwgZCArIDAuMDQpLCBiYXNlTWF0KTtcbiAgICBiYXNlLnBvc2l0aW9uLnNldChjeCwgMC4wOSwgY3opO1xuICAgIGdyb3VwLmFkZChiYXNlKTtcblxuICAgIGNvbGxpc2lvbi5hZGRCb3goY3gsIGN6LCB3LCBkLCB0YWcpO1xuICB9O1xuXG4gIC8vIFNvdXRoIFdhbGwgKFogPSArNDAuMzUpIFx1MjAxNCBcdTA0MTNcdTA0M0JcdTA0MzBcdTA0MzJcdTA0M0RcdTA0NEJcdTA0MzkgXHUwNDMyXHUwNDQ1XHUwNDNFXHUwNDM0XG4gIGFkZFdhbGxTZWdtZW50KC0zMC4zNSwgNDAuMzUsIDQ4LjcsIHdhbGxULCAnZXh0X3NvdXRoX2wnKTtcbiAgYWRkV2FsbFNlZ21lbnQoMzAuMzUsIDQwLjM1LCA0OC43LCB3YWxsVCwgJ2V4dF9zb3V0aF9yJyk7XG4gIGJ1aWxkRW50cmFuY2VQb3J0YWwoZ3JvdXAsIDAsIDQwLjM1LCAxMiwgMCwgJ1x1MDQxM1x1MDQxQlx1MDQxMFx1MDQxMlx1MDQxRFx1MDQyQlx1MDQxOSBcdTA0MTJcdTA0MjVcdTA0MUVcdTA0MTQnLCAnXHUwNDIyXHUwNDFFXHUwNDIwXHUwNDEzXHUwNDFFXHUwNDEyXHUwNDJCXHUwNDE5IFx1MDQyNlx1MDQxNVx1MDQxRFx1MDQyMlx1MDQyMCcsICcjMWU1Zjc4Jyk7XG5cbiAgLy8gTm9ydGggV2FsbCAoWiA9IC00MC4zNSkgXHUyMDE0IFx1MDQxMlx1MDQ0Qlx1MDQ0NVx1MDQzRVx1MDQzNCAvIFx1MDQyMVx1MDQzNVx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQzRFx1MDQ0Qlx1MDQzOSBcdTA0MzJcdTA0NEJcdTA0NDVcdTA0M0VcdTA0MzRcbiAgYWRkV2FsbFNlZ21lbnQoLTI5Ljg1LCAtNDAuMzUsIDQ5LjcsIHdhbGxULCAnZXh0X25vcnRoX2wnKTtcbiAgYWRkV2FsbFNlZ21lbnQoMjkuODUsIC00MC4zNSwgNDkuNywgd2FsbFQsICdleHRfbm9ydGhfcicpO1xuICBidWlsZEVudHJhbmNlUG9ydGFsKGdyb3VwLCAwLCAtNDAuMzUsIDEwLCBNYXRoLlBJLCAnXHUwNDEyXHUwNDJCXHUwNDI1XHUwNDFFXHUwNDE0JywgJ1x1MDQyMVx1MDQxNVx1MDQxMlx1MDQxNVx1MDQyMFx1MDQxRFx1MDQyQlx1MDQxOSBcdTA0MTJcdTA0MjVcdTA0MUVcdTA0MTQgXHUyMDIyIFx1MDQxMlx1MDQyQlx1MDQyNVx1MDQxRVx1MDQxNCcsICcjMmI1ODc2Jyk7XG5cbiAgLy8gV2VzdCBXYWxsIChYID0gLTU0LjM1KSBcdTIwMTQgXHUwNDE3XHUwNDMwXHUwNDNGXHUwNDMwXHUwNDM0XHUwNDNEXHUwNDRCXHUwNDM5IFx1MDQzMlx1MDQ0NVx1MDQzRVx1MDQzNFxuICBhZGRXYWxsU2VnbWVudCgtNTQuMzUsIC0yMi4zNSwgd2FsbFQsIDM2LjcsICdleHRfd2VzdF9uJyk7XG4gIGFkZFdhbGxTZWdtZW50KC01NC4zNSwgMjIuMzUsIHdhbGxULCAzNi43LCAnZXh0X3dlc3RfcycpO1xuICBidWlsZEVudHJhbmNlUG9ydGFsKGdyb3VwLCAtNTQuMzUsIDAsIDgsIE1hdGguUEkgLyAyLCAnXHUwNDE3XHUwNDEwXHUwNDFGXHUwNDEwXHUwNDE0XHUwNDFEXHUwNDJCXHUwNDE5IFx1MDQxMlx1MDQyNVx1MDQxRVx1MDQxNCcsICdcdTA0MjJcdTA0MUVcdTA0MjBcdTA0MTNcdTA0MUVcdTA0MTJcdTA0MkJcdTA0MTkgXHUwNDI2XHUwNDE1XHUwNDFEXHUwNDIyXHUwNDIwJywgJyMyYjU4NzYnKTtcblxuICAvLyBFYXN0IFdhbGwgKFggPSArNTQuMzUpIFx1MjAxNCBcdTA0MTJcdTA0M0VcdTA0NDFcdTA0NDJcdTA0M0VcdTA0NDdcdTA0M0RcdTA0NEJcdTA0MzkgXHUwNDMyXHUwNDQ1XHUwNDNFXHUwNDM0XG4gIGFkZFdhbGxTZWdtZW50KDU0LjM1LCAtMjIuMzUsIHdhbGxULCAzNi43LCAnZXh0X2Vhc3RfbicpO1xuICBhZGRXYWxsU2VnbWVudCg1NC4zNSwgMjIuMzUsIHdhbGxULCAzNi43LCAnZXh0X2Vhc3RfcycpO1xuICBidWlsZEVudHJhbmNlUG9ydGFsKGdyb3VwLCA1NC4zNSwgMCwgOCwgLU1hdGguUEkgLyAyLCAnXHUwNDEyXHUwNDFFXHUwNDIxXHUwNDIyXHUwNDFFXHUwNDI3XHUwNDFEXHUwNDJCXHUwNDE5IFx1MDQxMlx1MDQyNVx1MDQxRVx1MDQxNCcsICdcdTA0MjJcdTA0MUVcdTA0MjBcdTA0MTNcdTA0MUVcdTA0MTJcdTA0MkJcdTA0MTkgXHUwNDI2XHUwNDE1XHUwNDFEXHUwNDIyXHUwNDIwJywgJyMyYjU4NzYnKTtcbn1cblxuZnVuY3Rpb24gYnVpbGRFbnRyYW5jZVBvcnRhbChcbiAgZ3JvdXA6IFRIUkVFLkdyb3VwLFxuICB4OiBudW1iZXIsXG4gIHo6IG51bWJlcixcbiAgd2lkdGg6IG51bWJlcixcbiAgcm90WTogbnVtYmVyLFxuICBsYWJlbDogc3RyaW5nLFxuICBzdWJ0aXRsZTogc3RyaW5nLFxuICBjb2xvcjogc3RyaW5nXG4pOiB2b2lkIHtcbiAgY29uc3QgZyA9IG5ldyBUSFJFRS5Hcm91cCgpO1xuICBnLnBvc2l0aW9uLnNldCh4LCAwLCB6KTtcbiAgZy5yb3RhdGlvbi55ID0gcm90WTtcblxuICBjb25zdCBmcmFtZU1hdCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7XG4gICAgY29sb3I6IDB4MmIzNjQyLFxuICAgIHJvdWdobmVzczogMC4zLFxuICAgIG1ldGFsbmVzczogMC42NSxcbiAgfSk7XG4gIGNvbnN0IGdsYXNzTWF0ID0gbmV3IFRIUkVFLk1lc2hQaHlzaWNhbE1hdGVyaWFsKHtcbiAgICBjb2xvcjogMHhkOWYwZmYsXG4gICAgdHJhbnNwYXJlbnQ6IHRydWUsXG4gICAgb3BhY2l0eTogMC4zMixcbiAgICByb3VnaG5lc3M6IDAuMDUsXG4gICAgbWV0YWxuZXNzOiAwLjEsXG4gICAgY2xlYXJjb2F0OiAxLjAsXG4gICAgZGVwdGhXcml0ZTogZmFsc2UsXG4gIH0pO1xuXG4gIC8vIFNpZGUgcGlsbGFycyAmIHRvcCBsaW50ZWwgYmVhbSAobm8gcm9vZiEpXG4gIGZvciAoY29uc3QgcyBvZiBbLTEsIDFdKSB7XG4gICAgY29uc3QgcGlsbGFyID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLkJveEdlb21ldHJ5KDAuNDgsIDQuNDUsIDAuODIpLCBmcmFtZU1hdCk7XG4gICAgcGlsbGFyLnBvc2l0aW9uLnNldChzICogKHdpZHRoIC8gMiAtIDAuMTUpLCAyLjIyNSwgMCk7XG4gICAgcGlsbGFyLmNhc3RTaGFkb3cgPSB0cnVlO1xuICAgIGcuYWRkKHBpbGxhcik7XG5cbiAgICAvLyBSZXRyYWN0ZWQgYXV0b21hdGljIGdsYXNzIHNsaWRpbmcgZG9vcnNcbiAgICBjb25zdCBwYW5lbCA9IG5ldyBUSFJFRS5NZXNoKG5ldyBUSFJFRS5Cb3hHZW9tZXRyeSgxLjY1LCAyLjg1LCAwLjA2KSwgZ2xhc3NNYXQpO1xuICAgIHBhbmVsLnBvc2l0aW9uLnNldChzICogKHdpZHRoIC8gMiAtIDEuMjUpLCAxLjQyNSwgLTAuMik7XG4gICAgZy5hZGQocGFuZWwpO1xuICB9XG5cbiAgY29uc3QgbGludGVsID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLkJveEdlb21ldHJ5KHdpZHRoICsgMC40NSwgMC42OCwgMC44OCksIGZyYW1lTWF0KTtcbiAgbGludGVsLnBvc2l0aW9uLnNldCgwLCA0LjEyLCAwKTtcbiAgbGludGVsLmNhc3RTaGFkb3cgPSB0cnVlO1xuICBnLmFkZChsaW50ZWwpO1xuXG4gIC8vIFdlbGNvbWUgZW50cmFuY2UgbWF0XG4gIGNvbnN0IG1hdE1lc2ggPSBuZXcgVEhSRUUuTWVzaChcbiAgICBuZXcgVEhSRUUuQm94R2VvbWV0cnkod2lkdGggLSAxLjIsIDAuMDI1LCAyLjYpLFxuICAgIG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7IGNvbG9yOiAweDM0M2Q0Nywgcm91Z2huZXNzOiAwLjk0IH0pXG4gICk7XG4gIG1hdE1lc2gucG9zaXRpb24uc2V0KDAsIDAuMDE1LCAtMC40KTtcbiAgbWF0TWVzaC5yZWNlaXZlU2hhZG93ID0gdHJ1ZTtcbiAgZy5hZGQobWF0TWVzaCk7XG5cbiAgLy8gRW50cmFuY2UgUnVzc2lhbiBzaWduIGZhY2luZyBpbndhcmQgJiBvdXR3YXJkXG4gIGNvbnN0IHNpZ25UZXggPSBjcmVhdGVTaWduVGV4dHVyZShsYWJlbCwgY29sb3IsICcjZmZmZmZmJywgc3VidGl0bGUpO1xuICBjb25zdCBzaWduTWF0ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHsgbWFwOiBzaWduVGV4LCByb3VnaG5lc3M6IDAuMzIgfSk7XG4gIGNvbnN0IHNpZ24gPSBuZXcgVEhSRUUuTWVzaChuZXcgVEhSRUUuQm94R2VvbWV0cnkoNi4yLCAwLjg0LCAwLjE2KSwgW1xuICAgIGZyYW1lTWF0LFxuICAgIGZyYW1lTWF0LFxuICAgIGZyYW1lTWF0LFxuICAgIGZyYW1lTWF0LFxuICAgIHNpZ25NYXQsXG4gICAgc2lnbk1hdCxcbiAgXSk7XG4gIHNpZ24ucG9zaXRpb24uc2V0KDAsIDQuODIsIDApO1xuICBnLmFkZChzaWduKTtcblxuICBncm91cC5hZGQoZyk7XG59XG5cbmZ1bmN0aW9uIGJ1aWxkSW5mb3JtYXRpb25LaW9zayhncm91cDogVEhSRUUuR3JvdXAsIGNvbGxpc2lvbjogQ29sbGlzaW9uV29ybGQpOiB2b2lkIHtcbiAgY29uc3QgZyA9IG5ldyBUSFJFRS5Hcm91cCgpO1xuICBnLm5hbWUgPSAnQ2VudHJhbEluZm9ybWF0aW9uS2lvc2snO1xuICBnLnBvc2l0aW9uLnNldCgwLCAwLCAwKTtcblxuICBjb25zdCBvdXRlck1hdCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7IGNvbG9yOiAweGY0ZjBlOCwgcm91Z2huZXNzOiAwLjM0IH0pO1xuICBjb25zdCBhY2NlbnRNYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoeyBjb2xvcjogMHgxZTVmNzgsIHJvdWdobmVzczogMC4zOCB9KTtcbiAgY29uc3QgdG9wTWF0ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHsgY29sb3I6IDB4ZDRiYzk4LCByb3VnaG5lc3M6IDAuMzIgfSk7XG5cbiAgLy8gQy1zaGFwZWQgcmVjZXB0aW9uIGRlc2sgYnVpbHQgZnJvbSAzIHNlZ21lbnRzIChvcGVuIHNwYWNlIGluc2lkZSBmb3IgdGhlIEluZm8gQXR0ZW5kYW50ISlcbiAgYWRkQm94KGcsIDMuOCwgMS4wMiwgMC42OCwgMCwgMC41MSwgMS45LCAweGY0ZjBlOCwgMC4zOCk7XG4gIGFkZEJveChnLCAzLjkyLCAwLjA4LCAwLjc4LCAwLCAxLjA0LCAxLjksIDB4ZDRiYzk4LCAwLjMyKTtcbiAgYWRkQm94KGcsIDMuODQsIDAuMTgsIDAuNzIsIDAsIDAuMiwgMS45LCAweDFlNWY3OCwgMC4zOCk7XG5cbiAgYWRkQm94KGcsIDAuNjgsIDEuMDIsIDMuNiwgLTEuNzUsIDAuNTEsIDAuMSwgMHhmNGYwZTgsIDAuMzgpO1xuICBhZGRCb3goZywgMC43OCwgMC4wOCwgMy43MiwgLTEuNzUsIDEuMDQsIDAuMSwgMHhkNGJjOTgsIDAuMzIpO1xuXG4gIGFkZEJveChnLCAwLjY4LCAxLjAyLCAzLjYsIDEuNzUsIDAuNTEsIDAuMSwgMHhmNGYwZTgsIDAuMzgpO1xuICBhZGRCb3goZywgMC43OCwgMC4wOCwgMy43MiwgMS43NSwgMS4wNCwgMC4xLCAweGQ0YmM5OCwgMC4zMik7XG5cbiAgLy8gTW9uaXRvcnMgJiBicm9jaHVyZSBob2xkZXJzIG9uIGZyb250IGRlc2tcbiAgYWRkQm94KGcsIDAuNDgsIDAuMzIsIDAuMDYsIC0wLjgyLCAxLjI0LCAxLjg1LCAweDFlMjUyZSwgMC4yOCwgMC40KTtcbiAgYWRkQm94KGcsIDAuNDIsIDAuMjUsIDAuMDIsIC0wLjgyLCAxLjI0LCAxLjgxLCAweDRmYzNlOCwgMC4yLCAwLjEsIGZhbHNlKTtcbiAgYWRkQm94KGcsIDAuNDgsIDAuMzIsIDAuMDYsIDAuODIsIDEuMjQsIDEuODUsIDB4MWUyNTJlLCAwLjI4LCAwLjQpO1xuICBhZGRCb3goZywgMC40MiwgMC4yNSwgMC4wMiwgMC44MiwgMS4yNCwgMS44MSwgMHg0ZmMzZTgsIDAuMiwgMC4xLCBmYWxzZSk7XG4gIC8vIEJyb2NodXJlIHN0YW5kIGluIGNlbnRlclxuICBhZGRCb3goZywgMC4zOCwgMC4yLCAwLjE0LCAwLCAxLjE2LCAxLjk4LCAweGY3ZjVlZiwgMC41KTtcblxuICAvLyBPdmVyaGVhZCBcIlx1MDQxOFx1MDQxRFx1MDQyNFx1MDQxRVx1MDQyMFx1MDQxQ1x1MDQxMFx1MDQyNlx1MDQxOFx1MDQyRlwiIHRvdGVtIHNpZ24gb24gdHdvIGJydXNoZWQgYnJhc3MgcG9sZXNcbiAgYWRkQ3lsaW5kZXIoZywgMC4wNjUsIDAuMDY1LCAzLjM1LCAtMS42NSwgMS42NzUsIC0xLjUsIDB4YzRhMTYyLCAwLjI1LCAwLjc4KTtcbiAgYWRkQ3lsaW5kZXIoZywgMC4wNjUsIDAuMDY1LCAzLjM1LCAxLjY1LCAxLjY3NSwgLTEuNSwgMHhjNGExNjIsIDAuMjUsIDAuNzgpO1xuXG4gIGNvbnN0IGluZm9UZXggPSBjcmVhdGVTaWduVGV4dHVyZSgnXHUwNDE4XHUwNDFEXHUwNDI0XHUwNDFFXHUwNDIwXHUwNDFDXHUwNDEwXHUwNDI2XHUwNDE4XHUwNDJGJywgJyMxYTU0NmInLCAnI2ZmZmZmZicsICdcdTA0MjFcdTA0MUZcdTA0MjBcdTA0MTBcdTA0MTJcdTA0MUVcdTA0MjdcdTA0MURcdTA0MTBcdTA0MkYgXHUwNDE4IFx1MDQxRFx1MDQxMFx1MDQxMlx1MDQxOFx1MDQxM1x1MDQxMFx1MDQyNlx1MDQxOFx1MDQyRicpO1xuICBjb25zdCBpbmZvTWF0ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHsgbWFwOiBpbmZvVGV4LCByb3VnaG5lc3M6IDAuMyB9KTtcbiAgY29uc3Qgc2lnbiA9IG5ldyBUSFJFRS5NZXNoKG5ldyBUSFJFRS5Cb3hHZW9tZXRyeSg0LjAsIDAuODgsIDAuMTYpLCBbXG4gICAgYWNjZW50TWF0LFxuICAgIGFjY2VudE1hdCxcbiAgICBvdXRlck1hdCxcbiAgICB0b3BNYXQsXG4gICAgaW5mb01hdCxcbiAgICBpbmZvTWF0LFxuICBdKTtcbiAgc2lnbi5wb3NpdGlvbi5zZXQoMCwgMy4yLCAtMS41KTtcbiAgc2lnbi5jYXN0U2hhZG93ID0gdHJ1ZTtcbiAgZy5hZGQoc2lnbik7XG5cbiAgZ3JvdXAuYWRkKGcpO1xuICBjb2xsaXNpb24uYWRkQm94KDAsIDAuMzUsIDQuMywgNC4wLCAnaW5mb19raW9zaycpO1xufVxuXG5mdW5jdGlvbiBjbG9uZVRyZWUodGVtcGxhdGU6IFRIUkVFLk9iamVjdDNEIHwgbnVsbCwgeDogbnVtYmVyLCB6OiBudW1iZXIsIHNjYWxlID0gMSk6IFRIUkVFLk9iamVjdDNEIHtcbiAgaWYgKHRlbXBsYXRlKSB7XG4gICAgY29uc3QgaW5zdCA9IHRlbXBsYXRlLmNsb25lKHRydWUpO1xuICAgIGluc3QucG9zaXRpb24uc2V0KHgsIDAsIHopO1xuICAgIGluc3Quc2NhbGUuc2V0U2NhbGFyKHNjYWxlKTtcbiAgICByZXR1cm4gaW5zdDtcbiAgfVxuICBjb25zdCBmYWxsYmFjayA9IG5ldyBUSFJFRS5Hcm91cCgpO1xuICBmYWxsYmFjay5wb3NpdGlvbi5zZXQoeCwgMCwgeik7XG4gIGFkZEN5bGluZGVyKGZhbGxiYWNrLCAwLjQ1LCAwLjQsIDAuNywgMCwgMC4zNSwgMCwgMHhlOGUyZDgpO1xuICBhZGRDeWxpbmRlcihmYWxsYmFjaywgMC4wOCwgMC4xLCAxLjQsIDAsIDEuMywgMCwgMHg2MTQ0MmMpO1xuICBjb25zdCBjcm93biA9IG5ldyBUSFJFRS5NZXNoKFxuICAgIG5ldyBUSFJFRS5Eb2RlY2FoZWRyb25HZW9tZXRyeSgwLjg1LCAxKSxcbiAgICBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoeyBjb2xvcjogMHgzYjg0NDcsIHJvdWdobmVzczogMC43IH0pXG4gICk7XG4gIGNyb3duLnBvc2l0aW9uLnkgPSAyLjI1O1xuICBjcm93bi5jYXN0U2hhZG93ID0gdHJ1ZTtcbiAgZmFsbGJhY2suYWRkKGNyb3duKTtcbiAgcmV0dXJuIGZhbGxiYWNrO1xufVxuXG5mdW5jdGlvbiBidWlsZFBsYXphTGFuZHNjYXBpbmcoXG4gIGdyb3VwOiBUSFJFRS5Hcm91cCxcbiAgY29sbGlzaW9uOiBDb2xsaXNpb25Xb3JsZCxcbiAgcG90dGVkVHJlZVRlbXBsYXRlOiBUSFJFRS5PYmplY3QzRCB8IG51bGxcbik6IHZvaWQge1xuICAvLyA0IGx1c2ggcGxhbnRlciArIGJlbmNoIGlzbGFuZHMgYXQgdGhlIGNvcm5lcnMgb2YgdGhlIENlbnRyYWwgUGxhemFcbiAgY29uc3QgY29ybmVyczogQXJyYXk8W251bWJlciwgbnVtYmVyXT4gPSBbXG4gICAgWy05LjUsIC04LjVdLFxuICAgIFs5LjUsIC04LjVdLFxuICAgIFstOS41LCA4LjVdLFxuICAgIFs5LjUsIDguNV0sXG4gIF07XG5cbiAgY29uc3QgYmxvb21Db2xvcnMgPSBbMHhlODVkNzUsIDB4ZjVjODQyLCAweDliNWRlNSwgMHhmZjhhNWJdO1xuXG4gIGNvcm5lcnMuZm9yRWFjaCgoW2N4LCBjel0sIGlkeCkgPT4ge1xuICAgIGNvbnN0IGlzbGFuZCA9IG5ldyBUSFJFRS5Hcm91cCgpO1xuICAgIGlzbGFuZC5wb3NpdGlvbi5zZXQoY3gsIDAsIGN6KTtcblxuICAgIC8vIFN0b25lIHBsYW50ZXIgcGxpbnRoIHdpdGggcmVjZXNzZWQgZGFyayBzb2lsIGJlZCAmIGJyYXNzIHRyaW1cbiAgICBhZGRCb3goaXNsYW5kLCAyLjgsIDAuNDgsIDIuOCwgMCwgMC4yNCwgMCwgMHhlM2RjZDAsIDAuNSk7XG4gICAgYWRkQm94KGlzbGFuZCwgMi44OCwgMC4wNiwgMi44OCwgMCwgMC40OCwgMCwgMHhjNGExNjIsIDAuMywgMC43KTtcbiAgICBhZGRCb3goaXNsYW5kLCAyLjQ1LCAwLjA2LCAyLjQ1LCAwLCAwLjQ5LCAwLCAweDNlMmQxZSwgMC45NSk7XG5cbiAgICAvLyBJbnRlZ3JhdGVkIHNsYXR0ZWQgd29vZGVuIGJlbmNoIHdyYXBzIG9uIG5vcnRoICYgc291dGggc2lkZXNcbiAgICBmb3IgKGNvbnN0IHN6IG9mIFstMS4yNiwgMS4yNl0pIHtcbiAgICAgIGZvciAoY29uc3Qgc2xhdE9mZiBvZiBbLTAuMTYsIDAsIDAuMTZdKSB7XG4gICAgICAgIGFkZEJveChpc2xhbmQsIDIuOTUsIDAuMDU1LCAwLjEzLCAwLCAwLjQ5LCBzeiArIHNsYXRPZmYsIDB4YjA3ZjRkLCAwLjUyKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBMdXNoIHNocnVicyBhbmQgY29sb3JmdWwgc2Vhc29uYWwgZmxvd2VycyBhcm91bmQgdGhlIGNlbnRyYWwgdHJlZVxuICAgIGNvbnN0IGJ1c2hDb29yZHM6IEFycmF5PFtudW1iZXIsIG51bWJlcl0+ID0gW1xuICAgICAgWy0wLjg1LCAtMC43NV0sXG4gICAgICBbMC44NSwgLTAuNzVdLFxuICAgICAgWy0wLjg1LCAwLjc1XSxcbiAgICAgIFswLjg1LCAwLjc1XSxcbiAgICBdO1xuICAgIGJ1c2hDb29yZHMuZm9yRWFjaCgoW2J4LCBiel0sIGJpKSA9PiB7XG4gICAgICBhZGRTcGhlcmUoaXNsYW5kLCAwLjMyLCBieCwgMC42NSwgYnosIGJpICUgMiA9PT0gMCA/IDB4MzY3YTQyIDogMHg0NzhmNGYsIDAuNzUpO1xuICAgICAgYWRkU3BoZXJlKGlzbGFuZCwgMC4xMSwgYnggKyAwLjEsIDAuODYsIGJ6ICsgMC4wOCwgYmxvb21Db2xvcnNbKGlkeCArIGJpKSAlIGJsb29tQ29sb3JzLmxlbmd0aF0sIDAuNik7XG4gICAgfSk7XG5cbiAgICAvLyBQb3R0ZWQgdHJlZSBjZW50ZXJlZCBvbiB0aGUgcGxhbnRlclxuICAgIGNvbnN0IHRyZWUgPSBjbG9uZVRyZWUocG90dGVkVHJlZVRlbXBsYXRlLCAwLCAwLCAxLjE4KTtcbiAgICB0cmVlLnBvc2l0aW9uLnkgPSAwLjQyO1xuICAgIGlzbGFuZC5hZGQodHJlZSk7XG5cbiAgICBncm91cC5hZGQoaXNsYW5kKTtcbiAgICBjb2xsaXNpb24uYWRkQm94KGN4LCBjeiwgMy4xLCAzLjEsICdwbGF6YV9wbGFudGVyJyk7XG4gIH0pO1xufVxuXG5mdW5jdGlvbiBidWlsZFNsYXR0ZWRCZW5jaChwYXJlbnQ6IFRIUkVFLk9iamVjdDNELCB4OiBudW1iZXIsIHo6IG51bWJlcik6IHZvaWQge1xuICBjb25zdCBiID0gbmV3IFRIUkVFLkdyb3VwKCk7XG4gIGIucG9zaXRpb24uc2V0KHgsIDAsIHopO1xuXG4gIC8vIFNsYXR0ZWQgd29vZGVuIHNlYXQgKDMgc2xhdHMpXG4gIGZvciAoY29uc3Qgc28gb2YgWy0wLjE4LCAwLCAwLjE4XSkge1xuICAgIGFkZEJveChiLCAyLjQsIDAuMDU1LCAwLjE0LCAwLCAwLjQ2LCBzbywgMHhiMzgxNGUsIDAuNTIpO1xuICB9XG4gIC8vIFNsYXR0ZWQgd29vZGVuIGJhY2tyZXN0XG4gIGZvciAoY29uc3QgaHkgb2YgWzAuNjgsIDAuODRdKSB7XG4gICAgYWRkQm94KGIsIDIuNCwgMC4xMSwgMC4wNDUsIDAsIGh5LCAtMC4yNywgMHhhODc2NDUsIDAuNTQpO1xuICB9XG4gIC8vIEJydXNoZWQgZGFyayBzdGVlbCBmcmFtZSBsZWdzICYgYXJtcmVzdHNcbiAgZm9yIChjb25zdCBseCBvZiBbLTEuMDIsIDAsIDEuMDJdKSB7XG4gICAgYWRkQm94KGIsIDAuMDgsIDAuNDQsIDAuNTQsIGx4LCAwLjIyLCAwLCAweDMwMzk0MiwgMC4zNSwgMC42NSk7XG4gICAgYWRkQm94KGIsIDAuMDYsIDAuNDYsIDAuMDYsIGx4LCAwLjY4LCAtMC4yOCwgMHgzMDM5NDIsIDAuMzUsIDAuNjUpO1xuICB9XG4gIGZvciAoY29uc3QgYXggb2YgWy0xLjE2LCAxLjE2XSkge1xuICAgIGFkZEJveChiLCAwLjA2LCAwLjA1LCAwLjU0LCBheCwgMC42NCwgLTAuMDIsIDB4MzAzOTQyLCAwLjM1LCAwLjY1KTtcbiAgfVxuXG4gIHBhcmVudC5hZGQoYik7XG59XG5cbmZ1bmN0aW9uIGJ1aWxkV2F5ZmluZGluZ0FuZEFtZW5pdGllcyhcbiAgZ3JvdXA6IFRIUkVFLkdyb3VwLFxuICBjb2xsaXNpb246IENvbGxpc2lvbldvcmxkLFxuICBwb3R0ZWRUcmVlVGVtcGxhdGU6IFRIUkVFLk9iamVjdDNEIHwgbnVsbFxuKTogdm9pZCB7XG4gIC8vIFJ1c3NpYW4gZGlyZWN0aW9uYWwgd2F5ZmluZGluZyBzaWducG9zdHMgYXQgbWFqb3IgYm91bGV2YXJkIGludGVyc2VjdGlvbnNcbiAgY29uc3Qgc2lnbnBvc3RzOiBBcnJheTx7IHg6IG51bWJlcjsgejogbnVtYmVyOyB0aXRsZTogc3RyaW5nOyBzdWI6IHN0cmluZzsgcm90WTogbnVtYmVyIH0+ID0gW1xuICAgIHsgeDogLTcuNSwgejogMTkuNSwgdGl0bGU6ICdcdTA0MTdcdTA0MTBcdTA0MUZcdTA0MTBcdTA0MTRcdTA0MURcdTA0MUVcdTA0MTUgXHUwNDFBXHUwNDIwXHUwNDJCXHUwNDFCXHUwNDFFJywgc3ViOiAnXHUwNDIyXHUwNDE1XHUwNDI1XHUwNDFEXHUwNDE4XHUwNDFBXHUwNDEwIFx1MjAyMiBcdTA0MUNcdTA0MTVcdTA0MTFcdTA0MTVcdTA0MUJcdTA0MkMgXHUyMDIyIFx1MDQyMVx1MDQxRlx1MDQxRVx1MDQyMFx1MDQyMicsIHJvdFk6IDAuMzUgfSxcbiAgICB7IHg6IDcuNSwgejogMTkuNSwgdGl0bGU6ICdcdTA0MTJcdTA0MUVcdTA0MjFcdTA0MjJcdTA0MUVcdTA0MjdcdTA0MURcdTA0MUVcdTA0MTUgXHUwNDFBXHUwNDIwXHUwNDJCXHUwNDFCXHUwNDFFJywgc3ViOiAnXHUwNDFBXHUwNDFEXHUwNDE4XHUwNDEzXHUwNDE4IFx1MjAyMiBcdTA0MThcdTA0MTNcdTA0MjBcdTA0MjNcdTA0MjhcdTA0MUFcdTA0MTggXHUyMDIyIFx1MDQyNlx1MDQxMlx1MDQxNVx1MDQyMlx1MDQyQicsIHJvdFk6IC0wLjM1IH0sXG4gICAgeyB4OiAtNy41LCB6OiAtMTkuNSwgdGl0bGU6ICdcdTA0MTNcdTA0MTBcdTA0MjFcdTA0MjJcdTA0MjBcdTA0MUVcdTA0MURcdTA0MUVcdTA0MUNcdTA0MThcdTA0MkYnLCBzdWI6ICdcdTA0MjFcdTA0MjNcdTA0MUZcdTA0MTVcdTA0MjBcdTA0MUNcdTA0MTBcdTA0MjBcdTA0MUFcdTA0MTVcdTA0MjIgXHUyMDIyIFx1MDQxRlx1MDQxNVx1MDQxQVx1MDQxMFx1MDQyMFx1MDQxRFx1MDQyRiBcdTIwMjIgXHUwNDFDXHUwNDJGXHUwNDIxXHUwNDFFJywgcm90WTogLTAuMzUgfSxcbiAgICB7IHg6IDcuNSwgejogLTE5LjUsIHRpdGxlOiAnXHUwNDFBXHUwNDEwXHUwNDI0XHUwNDE1IFx1MDQxOCBcdTA0MjNcdTA0MjFcdTA0MUJcdTA0MjNcdTA0MTNcdTA0MTgnLCBzdWI6ICdcdTA0MUVcdTA0MTJcdTA0MUVcdTA0MjlcdTA0MTggXHUyMDIyIFx1MDQxQVx1MDQxMFx1MDQyNFx1MDQxNSBcdTIwMjIgXHUwNDIyXHUwNDIzXHUwNDEwXHUwNDFCXHUwNDE1XHUwNDIyXHUwNDJCJywgcm90WTogMC4zNSB9LFxuICBdO1xuXG4gIGNvbnN0IHBvbGVNYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoeyBjb2xvcjogMHgyYzM2NDIsIHJvdWdobmVzczogMC4zLCBtZXRhbG5lc3M6IDAuNyB9KTtcbiAgZm9yIChjb25zdCBzcCBvZiBzaWducG9zdHMpIHtcbiAgICBjb25zdCBnID0gbmV3IFRIUkVFLkdyb3VwKCk7XG4gICAgZy5wb3NpdGlvbi5zZXQoc3AueCwgMCwgc3Aueik7XG4gICAgZy5yb3RhdGlvbi55ID0gc3Aucm90WTtcblxuICAgIGFkZEN5bGluZGVyKGcsIDAuMjgsIDAuMzIsIDAuMTQsIDAsIDAuMDcsIDAsIDB4MmMzNjQyLCAwLjM1LCAwLjY1KTtcbiAgICBhZGRDeWxpbmRlcihnLCAwLjA2LCAwLjA2LCAyLjc1LCAwLCAxLjM4LCAwLCAweDJjMzY0MiwgMC4zLCAwLjcyKTtcblxuICAgIGNvbnN0IHRleCA9IGNyZWF0ZVNpZ25UZXh0dXJlKHNwLnRpdGxlLCAnIzFlMzA0MicsICcjZmZmZmZmJywgc3Auc3ViKTtcbiAgICBjb25zdCBtYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoeyBtYXA6IHRleCwgcm91Z2huZXNzOiAwLjMyIH0pO1xuICAgIGNvbnN0IGJvYXJkID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLkJveEdlb21ldHJ5KDIuNiwgMC43LCAwLjEyKSwgW1xuICAgICAgcG9sZU1hdCxcbiAgICAgIHBvbGVNYXQsXG4gICAgICBwb2xlTWF0LFxuICAgICAgcG9sZU1hdCxcbiAgICAgIG1hdCxcbiAgICAgIG1hdCxcbiAgICBdKTtcbiAgICBib2FyZC5wb3NpdGlvbi5zZXQoMCwgMi41LCAwKTtcbiAgICBib2FyZC5jYXN0U2hhZG93ID0gdHJ1ZTtcbiAgICBnLmFkZChib2FyZCk7XG5cbiAgICBncm91cC5hZGQoZyk7XG4gICAgY29sbGlzaW9uLmFkZEJveChzcC54LCBzcC56LCAwLjY4LCAwLjY4LCAnd2F5ZmluZGluZ19zaWduJyk7XG4gIH1cblxuICAvLyBTbGF0dGVkIGJvdWxldmFyZCBiZW5jaGVzIGFuZCBzbGVlayBzdGFpbmxlc3Mgc3RlZWwgd2FzdGUgYmluc1xuICBjb25zdCBiZW5jaFhzID0gWy00MiwgLTIxLCAyMSwgNDJdO1xuICBmb3IgKGNvbnN0IGJ4IG9mIGJlbmNoWHMpIHtcbiAgICBmb3IgKGNvbnN0IGJ6IG9mIFstMjAuNSwgMjAuNV0pIHtcbiAgICAgIGJ1aWxkU2xhdHRlZEJlbmNoKGdyb3VwLCBieCwgYnopO1xuICAgICAgY29sbGlzaW9uLmFkZEJveChieCwgYnosIDIuNDgsIDAuNzIsICdib3VsZXZhcmRfYmVuY2gnKTtcblxuICAgICAgLy8gU2xlZWsgc3RhaW5sZXNzIHN0ZWVsIHdhc3RlL3JlY3ljbGluZyBiaW5cbiAgICAgIGNvbnN0IGJpblggPSBieCArIDEuNjU7XG4gICAgICBhZGRDeWxpbmRlcihncm91cCwgMC4yNCwgMC4yMiwgMC43OCwgYmluWCwgMC4zOSwgYnosIDB4ODI4ZDk5LCAwLjI4LCAwLjc1KTtcbiAgICAgIGFkZEN5bGluZGVyKGdyb3VwLCAwLjI2LCAwLjI1LCAwLjEsIGJpblgsIDAuODEsIGJ6LCAweDI2MmYzOCwgMC4zNSwgMC41KTtcbiAgICAgIGFkZEJveChncm91cCwgMC4yMiwgMC4wNiwgMC4wNiwgYmluWCwgMC44NywgYnosIDB4MTYxYjIwLCAwLjUpO1xuICAgICAgY29sbGlzaW9uLmFkZEJveChiaW5YLCBieiwgMC41NCwgMC41NCwgJ3dhc3RlX2JpbicpO1xuICAgIH1cbiAgfVxuXG4gIC8vIFBvdHRlZCB0cmVlcyBmbGFua2luZyB0aGUgRWFzdC9XZXN0IHByb21lbmFkZSAmIE5vcnRoL1NvdXRoIGNvcnJpZG9yc1xuICBjb25zdCB0cmVlQ29vcmRzOiBBcnJheTxbbnVtYmVyLCBudW1iZXJdPiA9IFtcbiAgICBbLTQ2LCAwXSxcbiAgICBbNDYsIDBdLFxuICAgIFstMjIsIDBdLFxuICAgIFsyMiwgMF0sXG4gICAgWy01LjgsIDMyXSxcbiAgICBbNS44LCAzMl0sXG4gICAgWy01LjgsIC0zMl0sXG4gICAgWzUuOCwgLTMyXSxcbiAgXTtcbiAgZm9yIChjb25zdCBbdHgsIHR6XSBvZiB0cmVlQ29vcmRzKSB7XG4gICAgY29uc3QgdCA9IGNsb25lVHJlZShwb3R0ZWRUcmVlVGVtcGxhdGUsIHR4LCB0eiwgMC45OCk7XG4gICAgZ3JvdXAuYWRkKHQpO1xuICAgIGNvbGxpc2lvbi5hZGRCb3godHgsIHR6LCAxLjA1LCAxLjA1LCAnbWFsbF90cmVlJyk7XG4gIH1cblxuICAvLyBFeHRlcmlvciB0cmVlcyBmbGFua2luZyB0aGUgU291dGggTWFpbiBFbnRyYW5jZSBvdXRzaWRlIHRoZSB3YWxsXG4gIGZvciAoY29uc3QgW3R4LCB0el0gb2YgW1xuICAgIFstOS41LCA0NC41XSxcbiAgICBbOS41LCA0NC41XSxcbiAgICBbLTE4LCA0NS41XSxcbiAgICBbMTgsIDQ1LjVdLFxuICBdKSB7XG4gICAgY29uc3QgdCA9IGNsb25lVHJlZShwb3R0ZWRUcmVlVGVtcGxhdGUsIHR4LCB0eiwgMS4zNSk7XG4gICAgZ3JvdXAuYWRkKHQpO1xuICB9XG59XG5cbmZ1bmN0aW9uIGJ1aWxkUHVibGljUmVzdHJvb21zKFxuICBncm91cDogVEhSRUUuR3JvdXAsXG4gIGNvbGxpc2lvbjogQ29sbGlzaW9uV29ybGQsXG4gIHRleHR1cmVzOiBNYWxsVGV4dHVyZXNcbik6IHZvaWQge1xuICAvLyBOb3J0aC1FYXN0IGFsY292ZTogWCBpbiBbNDQsIDU0XSwgWiBpbiBbLTQwLCAtMjZdLCBmYWNpbmcgU291dGhcbiAgY29uc3QgZyA9IG5ldyBUSFJFRS5Hcm91cCgpO1xuICBnLm5hbWUgPSAnUHVibGljUmVzdHJvb21zJztcbiAgZy5wb3NpdGlvbi5zZXQoNDksIDAsIC0zMyk7XG5cbiAgY29uc3QgZmxvb3JQYnIgPSBjbG9uZVBCUlNldCh0ZXh0dXJlcywgJ2NlcmFtaWMnLCA0LCA1KTtcbiAgY29uc3QgZmxvb3IgPSBuZXcgVEhSRUUuTWVzaChcbiAgICBuZXcgVEhSRUUuUGxhbmVHZW9tZXRyeSg5LjksIDEzLjkpLFxuICAgIG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7XG4gICAgICBtYXA6IGZsb29yUGJyLm1hcCxcbiAgICAgIG5vcm1hbE1hcDogZmxvb3JQYnIubm9ybWFsTWFwLFxuICAgICAgbm9ybWFsU2NhbGU6IG5ldyBUSFJFRS5WZWN0b3IyKDAuNCwgMC40KSxcbiAgICAgIHJvdWdobmVzc01hcDogZmxvb3JQYnIucm91Z2huZXNzTWFwLFxuICAgICAgY29sb3I6IDB4ZTZlZmY1LFxuICAgICAgcm91Z2huZXNzOiAwLjM1LFxuICAgIH0pXG4gICk7XG4gIGZsb29yLnJvdGF0aW9uLnggPSAtTWF0aC5QSSAvIDI7XG4gIGZsb29yLnBvc2l0aW9uLnkgPSAwLjAxNTtcbiAgZmxvb3IucmVjZWl2ZVNoYWRvdyA9IHRydWU7XG4gIGcuYWRkKGZsb29yKTtcblxuICBjb25zdCB3YWxsSCA9IDMuNTU7XG4gIGNvbnN0IHdhbGxUID0gMC4yODtcbiAgY29uc3Qgd2FsbENvbG9yID0gMHhlNGViZjI7XG5cbiAgYWRkQm94KGcsIDEwLCB3YWxsSCwgd2FsbFQsIDAsIHdhbGxIIC8gMiwgLTYuODYsIHdhbGxDb2xvciwgMC43OCk7XG4gIGNvbGxpc2lvbi5hZGRCb3goNDksIC0zOS44NiwgMTAsIHdhbGxULCAncmVzdHJvb21fYmFjaycpO1xuICBhZGRCb3goZywgd2FsbFQsIHdhbGxILCAxNCwgLTQuODYsIHdhbGxIIC8gMiwgMCwgd2FsbENvbG9yLCAwLjc4KTtcbiAgY29sbGlzaW9uLmFkZEJveCg0NC4xNCwgLTMzLCB3YWxsVCwgMTQsICdyZXN0cm9vbV9sZWZ0Jyk7XG4gIGFkZEJveChnLCB3YWxsVCwgd2FsbEgsIDE0LCA0Ljg2LCB3YWxsSCAvIDIsIDAsIHdhbGxDb2xvciwgMC43OCk7XG4gIGNvbGxpc2lvbi5hZGRCb3goNTMuODYsIC0zMywgd2FsbFQsIDE0LCAncmVzdHJvb21fcmlnaHQnKTtcblxuICBhZGRCb3goZywgMy4yLCB3YWxsSCwgd2FsbFQsIC0zLjQsIHdhbGxIIC8gMiwgNi44Niwgd2FsbENvbG9yLCAwLjc4KTtcbiAgY29sbGlzaW9uLmFkZEJveCg0NS42LCAtMjYuMTQsIDMuMiwgd2FsbFQsICdyZXN0cm9vbV9mcm9udF9sJyk7XG4gIGFkZEJveChnLCAzLjIsIHdhbGxILCB3YWxsVCwgMy40LCB3YWxsSCAvIDIsIDYuODYsIHdhbGxDb2xvciwgMC43OCk7XG4gIGNvbGxpc2lvbi5hZGRCb3goNTIuNCwgLTI2LjE0LCAzLjIsIHdhbGxULCAncmVzdHJvb21fZnJvbnRfcicpO1xuXG4gIC8vIE92ZXJoZWFkIFJ1c3NpYW4gUkVTVFJPT01TIHNpZ25cbiAgY29uc3Qgc2lnblRleCA9IGNyZWF0ZVNpZ25UZXh0dXJlKCdcdTA0MjJcdTA0MjNcdTA0MTBcdTA0MUJcdTA0MTVcdTA0MjJcdTA0MkInLCAnIzI1NTA3MCcsICcjZmZmZmZmJywgJ1x1MDQxQyBcdTIwMjIgXHUwNDE2IFx1MjAyMiBcdTA0MUFcdTA0MUVcdTA0MUNcdTA0MURcdTA0MTBcdTA0MjJcdTA0MTAgXHUwNDFDXHUwNDEwXHUwNDIyXHUwNDE1XHUwNDIwXHUwNDE4Jyk7XG4gIGNvbnN0IHNpZ25NYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoeyBtYXA6IHNpZ25UZXgsIHJvdWdobmVzczogMC4zMiB9KTtcbiAgY29uc3QgdHJpbU1hdCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7IGNvbG9yOiAweDI1NTA3MCwgcm91Z2huZXNzOiAwLjQyIH0pO1xuICBjb25zdCBzaWduID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLkJveEdlb21ldHJ5KDUuOCwgMC44MiwgMC4xNCksIFtcbiAgICB0cmltTWF0LFxuICAgIHRyaW1NYXQsXG4gICAgdHJpbU1hdCxcbiAgICB0cmltTWF0LFxuICAgIHNpZ25NYXQsXG4gICAgc2lnbk1hdCxcbiAgXSk7XG4gIHNpZ24ucG9zaXRpb24uc2V0KDAsIHdhbGxIICsgMC4zLCA3LjA1KTtcbiAgZy5hZGQoc2lnbik7XG5cbiAgLy8gU2luayB2YW5pdHkgY291bnRlciAmIG1pcnJvciBhbG9uZyBsZWZ0IHdhbGxcbiAgYWRkQm94KGcsIDAuODUsIDAuODYsIDUuMiwgLTQuMiwgMC40MywgMC41LCAweGYyZjVmOCwgMC4zKTtcbiAgYWRkQm94KGcsIDAuMDYsIDEuMTUsIDUuMCwgLTQuNjYsIDEuNjUsIDAuNSwgMHhkNGVhZjcsIDAuMDgsIDAuOSk7XG4gIGZvciAobGV0IGkgPSAwOyBpIDwgMzsgaSsrKSB7XG4gICAgYWRkQ3lsaW5kZXIoZywgMC4yNCwgMC4yLCAwLjA4LCAtNC4xNSwgMC44OCwgLTEuMSArIGkgKiAxLjYsIDB4ZDRlMmVjLCAwLjIsIDAuMik7XG4gICAgYWRkQ3lsaW5kZXIoZywgMC4wMjUsIDAuMDI1LCAwLjE2LCAtNC40MiwgMC45NiwgLTEuMSArIGkgKiAxLjYsIDB4YjhjNGNjLCAwLjIsIDAuODUpO1xuICB9XG4gIGNvbGxpc2lvbi5hZGRCb3goNDQuOCwgLTMyLjUsIDAuOSwgNS4zLCAncmVzdHJvb21fc2lua3MnKTtcblxuICAvLyA0IHN0YWxsIGN1YmljbGVzIGFsb25nIHRoZSBiYWNrIHdhbGxcbiAgZm9yIChsZXQgaSA9IDA7IGkgPCA0OyBpKyspIHtcbiAgICBjb25zdCBzeCA9IC0yLjIgKyBpICogMi4wO1xuICAgIGFkZEJveChnLCAwLjEyLCAyLjIsIDIuMiwgc3gsIDEuMSwgLTUuNSwgMHg2ZjhmYTgsIDAuNDgpO1xuICAgIGFkZEJveChnLCAwLjQ4LCAwLjQ1LCAwLjYyLCBzeCArIDAuOSwgMC4yMywgLTYuMSwgMHhmZmZmZmYsIDAuMjUpO1xuICB9XG4gIGNvbGxpc2lvbi5hZGRCb3goNTAuMiwgLTM4LjUsIDcuNiwgMi40LCAncmVzdHJvb21fc3RhbGxzJyk7XG5cbiAgZ3JvdXAuYWRkKGcpO1xufVxuXG5mdW5jdGlvbiBidWlsZFJlbGF4YXRpb25Mb3VuZ2UoXG4gIGdyb3VwOiBUSFJFRS5Hcm91cCxcbiAgY29sbGlzaW9uOiBDb2xsaXNpb25Xb3JsZCxcbiAgdGV4dHVyZXM6IE1hbGxUZXh0dXJlcyxcbiAgcG90dGVkVHJlZVRlbXBsYXRlOiBUSFJFRS5PYmplY3QzRCB8IG51bGxcbik6IHZvaWQge1xuICAvLyBTb3V0aC1FYXN0IG9wZW4gcmVsYXhhdGlvbiBhdHJpdW06IFggaW4gWzQ0LCA1NF0sIFogaW4gWzI2LCA0MF1cbiAgY29uc3QgZyA9IG5ldyBUSFJFRS5Hcm91cCgpO1xuICBnLm5hbWUgPSAnUHVibGljUmVsYXhhdGlvbkxvdW5nZSc7XG4gIGcucG9zaXRpb24uc2V0KDQ5LCAwLCAzMyk7XG5cbiAgY29uc3QgZmxvb3JQYnIgPSBjbG9uZVBCUlNldCh0ZXh0dXJlcywgJ3dvb2QnLCAzLjUsIDQuNSk7XG4gIGNvbnN0IGZsb29yID0gbmV3IFRIUkVFLk1lc2goXG4gICAgbmV3IFRIUkVFLlBsYW5lR2VvbWV0cnkoOS42LCAxMy42KSxcbiAgICBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoe1xuICAgICAgbWFwOiBmbG9vclBici5tYXAsXG4gICAgICBub3JtYWxNYXA6IGZsb29yUGJyLm5vcm1hbE1hcCxcbiAgICAgIG5vcm1hbFNjYWxlOiBuZXcgVEhSRUUuVmVjdG9yMigwLjQ1LCAwLjQ1KSxcbiAgICAgIHJvdWdobmVzc01hcDogZmxvb3JQYnIucm91Z2huZXNzTWFwLFxuICAgICAgY29sb3I6IDB4ZTNkNGJlLFxuICAgICAgcm91Z2huZXNzOiAwLjU4LFxuICAgIH0pXG4gICk7XG4gIGZsb29yLnJvdGF0aW9uLnggPSAtTWF0aC5QSSAvIDI7XG4gIGZsb29yLnBvc2l0aW9uLnkgPSAwLjAxNTtcbiAgZmxvb3IucmVjZWl2ZVNoYWRvdyA9IHRydWU7XG4gIGcuYWRkKGZsb29yKTtcblxuICAvLyBTdGFuZGluZyBSdXNzaWFuIFwiXHUwNDE3XHUwNDFFXHUwNDFEXHUwNDEwIFx1MDQxRVx1MDQyMlx1MDQxNFx1MDQyQlx1MDQyNVx1MDQxMFwiIGxvdW5nZSB0b3RlbSBzaWduXG4gIGNvbnN0IHNpZ25UZXggPSBjcmVhdGVTaWduVGV4dHVyZSgnXHUwNDE3XHUwNDFFXHUwNDFEXHUwNDEwIFx1MDQxRVx1MDQyMlx1MDQxNFx1MDQyQlx1MDQyNVx1MDQxMCcsICcjM2I2MDcwJywgJyNmZmZmZmYnLCAnXHUwNDFDXHUwNDE1XHUwNDIxXHUwNDIyXHUwNDFFIFx1MDQxNFx1MDQxQlx1MDQyRiBcdTA0MUVcdTA0MjJcdTA0MTRcdTA0MkJcdTA0MjVcdTA0MTAnKTtcbiAgY29uc3Qgc2lnbk1hdCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7IG1hcDogc2lnblRleCwgcm91Z2huZXNzOiAwLjMyIH0pO1xuICBjb25zdCBwb2xlTWF0ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHsgY29sb3I6IDB4MzAzOTQyLCByb3VnaG5lc3M6IDAuMzUsIG1ldGFsbmVzczogMC42IH0pO1xuICBhZGRDeWxpbmRlcihnLCAwLjA1LCAwLjA1LCAyLjIsIC0zLjgsIDEuMSwgLTUuNiwgMHgzMDM5NDIsIDAuMzUsIDAuNjUpO1xuICBjb25zdCBsb3VuZ2VTaWduID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLkJveEdlb21ldHJ5KDIuNCwgMC42MiwgMC4xKSwgW1xuICAgIHBvbGVNYXQsXG4gICAgcG9sZU1hdCxcbiAgICBwb2xlTWF0LFxuICAgIHBvbGVNYXQsXG4gICAgc2lnbk1hdCxcbiAgICBzaWduTWF0LFxuICBdKTtcbiAgbG91bmdlU2lnbi5wb3NpdGlvbi5zZXQoLTMuOCwgMi4xLCAtNS42KTtcbiAgZy5hZGQobG91bmdlU2lnbik7XG4gIGNvbGxpc2lvbi5hZGRCb3goNDUuMiwgMjcuNCwgMC42LCAwLjYsICdsb3VuZ2Vfc2lnbicpO1xuXG4gIC8vIENvenkgbG91bmdlIHNvZmFzIHdpdGggY3VzaGlvbnMgJiBjb2ZmZWUgdGFibGVcbiAgYWRkQm94KGcsIDMuMiwgMC40NSwgMS4wLCAwLCAwLjIyNSwgMy4yLCAweDRiNzQ4NSwgMC43OCk7XG4gIGFkZEJveChnLCAzLjIsIDAuODUsIDAuMjQsIDAsIDAuNDI1LCAzLjYyLCAweDNiNjA3MCwgMC43OCk7XG4gIGFkZEJveChnLCAwLjQyLCAwLjM0LCAwLjE2LCAtMS4xLCAwLjYyLCAzLjM4LCAweGU4YzQ3YSwgMC44NSk7XG4gIGFkZEJveChnLCAwLjQyLCAwLjM0LCAwLjE2LCAxLjEsIDAuNjIsIDMuMzgsIDB4ZDk4YTZjLCAwLjg1KTtcbiAgY29sbGlzaW9uLmFkZEJveCg0OSwgMzYuMiwgMy4zLCAxLjEsICdsb3VuZ2Vfc29mYTEnKTtcblxuICBhZGRCb3goZywgMS44LCAwLjM4LCAxLjAsIDAsIDAuMTksIDEuMSwgMHhjN2EzNzMsIDAuNDIpO1xuICBjb2xsaXNpb24uYWRkQm94KDQ5LCAzNC4xLCAxLjksIDEuMSwgJ2xvdW5nZV90YWJsZTEnKTtcblxuICBhZGRCb3goZywgMy4yLCAwLjQ1LCAxLjAsIDAsIDAuMjI1LCAtMS4yLCAweDRiNzQ4NSwgMC43OCk7XG4gIGFkZEJveChnLCAzLjIsIDAuODUsIDAuMjQsIDAsIDAuNDI1LCAtMS42MiwgMHgzYjYwNzAsIDAuNzgpO1xuICBhZGRCb3goZywgMC40MiwgMC4zNCwgMC4xNiwgLTEuMCwgMC42MiwgLTEuMzgsIDB4ZThjNDdhLCAwLjg1KTtcbiAgYWRkQm94KGcsIDAuNDIsIDAuMzQsIDAuMTYsIDEuMCwgMC42MiwgLTEuMzgsIDB4ODJiMzljLCAwLjg1KTtcbiAgY29sbGlzaW9uLmFkZEJveCg0OSwgMzEuOCwgMy4zLCAxLjEsICdsb3VuZ2Vfc29mYTInKTtcblxuICAvLyBDb3JuZXIgdHJlZXNcbiAgY29uc3QgdDEgPSBjbG9uZVRyZWUocG90dGVkVHJlZVRlbXBsYXRlLCAtMy40LCA0LjYsIDAuOTUpO1xuICBjb25zdCB0MiA9IGNsb25lVHJlZShwb3R0ZWRUcmVlVGVtcGxhdGUsIDMuNCwgNC42LCAwLjk1KTtcbiAgZy5hZGQodDEsIHQyKTtcbiAgY29sbGlzaW9uLmFkZEJveCg0NS42LCAzNy42LCAxLjAsIDEuMCwgJ2xvdW5nZV90cmVlMScpO1xuICBjb2xsaXNpb24uYWRkQm94KDUyLjQsIDM3LjYsIDEuMCwgMS4wLCAnbG91bmdlX3RyZWUyJyk7XG5cbiAgZ3JvdXAuYWRkKGcpO1xufVxuIiwgImltcG9ydCAqIGFzIFRIUkVFIGZyb20gJ3RocmVlJztcbmltcG9ydCB0eXBlIHsgRmFjaW5nRGlyZWN0aW9uLCBTdG9yZUJ1aWxkQ29udGV4dCwgU3RvcmVEZWZpbml0aW9uIH0gZnJvbSAnLi4vdHlwZXMnO1xuaW1wb3J0IHsgY2xvbmVQQlJTZXQsIGNyZWF0ZVNpZ25UZXh0dXJlIH0gZnJvbSAnLi4vc3lzdGVtcy90ZXh0dXJlcyc7XG5pbXBvcnQgeyBwbGFjZVNoZWxmR29vZHMsIHR5cGUgR29vZHNTdHlsZSB9IGZyb20gJy4vZGV0YWlsZWRHb29kcyc7XG5cbmV4cG9ydCBjb25zdCBTVE9SRV9XQUxMX0hFSUdIVCA9IDMuNTU7XG5leHBvcnQgY29uc3QgU1RPUkVfV0FMTF9USElDS05FU1MgPSAwLjI4O1xuXG5leHBvcnQgZnVuY3Rpb24gZmFjaW5nVG9Sb3RhdGlvblkoZmFjaW5nOiBGYWNpbmdEaXJlY3Rpb24pOiBudW1iZXIge1xuICBzd2l0Y2ggKGZhY2luZykge1xuICAgIGNhc2UgJ3NvdXRoJzpcbiAgICAgIHJldHVybiAwO1xuICAgIGNhc2UgJ25vcnRoJzpcbiAgICAgIHJldHVybiBNYXRoLlBJO1xuICAgIGNhc2UgJ2Vhc3QnOlxuICAgICAgcmV0dXJuIE1hdGguUEkgLyAyO1xuICAgIGNhc2UgJ3dlc3QnOlxuICAgICAgcmV0dXJuIC1NYXRoLlBJIC8gMjtcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gbG9jYWxUb1dvcmxkKFxuICBkZWY6IFN0b3JlRGVmaW5pdGlvbixcbiAgbHg6IG51bWJlcixcbiAgbHo6IG51bWJlclxuKTogeyB4OiBudW1iZXI7IHo6IG51bWJlciB9IHtcbiAgY29uc3Qgcm90ID0gZmFjaW5nVG9Sb3RhdGlvblkoZGVmLmZhY2luZyk7XG4gIGNvbnN0IGMgPSBNYXRoLmNvcyhyb3QpO1xuICBjb25zdCBzID0gTWF0aC5zaW4ocm90KTtcbiAgcmV0dXJuIHtcbiAgICB4OiBkZWYueCArIGx4ICogYyArIGx6ICogcyxcbiAgICB6OiBkZWYueiAtIGx4ICogcyArIGx6ICogYyxcbiAgfTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGFkZExvY2FsQ29sbGlkZXIoXG4gIGN0eDogU3RvcmVCdWlsZENvbnRleHQsXG4gIGx4OiBudW1iZXIsXG4gIGx6OiBudW1iZXIsXG4gIGx3OiBudW1iZXIsXG4gIGxkOiBudW1iZXIsXG4gIHRhZz86IHN0cmluZ1xuKTogdm9pZCB7XG4gIGNvbnN0IHsgZGVmLCBjb2xsaXNpb24gfSA9IGN0eDtcbiAgY29uc3Qgd29ybGQgPSBsb2NhbFRvV29ybGQoZGVmLCBseCwgbHopO1xuICBjb25zdCBzd2FwcGVkID0gZGVmLmZhY2luZyA9PT0gJ2Vhc3QnIHx8IGRlZi5mYWNpbmcgPT09ICd3ZXN0JztcbiAgY29sbGlzaW9uLmFkZEJveChcbiAgICB3b3JsZC54LFxuICAgIHdvcmxkLnosXG4gICAgc3dhcHBlZCA/IGxkIDogbHcsXG4gICAgc3dhcHBlZCA/IGx3IDogbGQsXG4gICAgdGFnID8/IGRlZi5pZFxuICApO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYWRkQm94KFxuICBwYXJlbnQ6IFRIUkVFLk9iamVjdDNELFxuICB3OiBudW1iZXIsXG4gIGg6IG51bWJlcixcbiAgZDogbnVtYmVyLFxuICB4OiBudW1iZXIsXG4gIHk6IG51bWJlcixcbiAgejogbnVtYmVyLFxuICBjb2xvcjogbnVtYmVyLFxuICByb3VnaG5lc3MgPSAwLjY1LFxuICBtZXRhbG5lc3MgPSAwLjA1LFxuICBjYXN0U2hhZG93ID0gdHJ1ZVxuKTogVEhSRUUuTWVzaCB7XG4gIGNvbnN0IG1lc2ggPSBuZXcgVEhSRUUuTWVzaChcbiAgICBuZXcgVEhSRUUuQm94R2VvbWV0cnkodywgaCwgZCksXG4gICAgbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHsgY29sb3IsIHJvdWdobmVzcywgbWV0YWxuZXNzIH0pXG4gICk7XG4gIG1lc2gucG9zaXRpb24uc2V0KHgsIHksIHopO1xuICBtZXNoLmNhc3RTaGFkb3cgPSBjYXN0U2hhZG93O1xuICBtZXNoLnJlY2VpdmVTaGFkb3cgPSB0cnVlO1xuICBwYXJlbnQuYWRkKG1lc2gpO1xuICByZXR1cm4gbWVzaDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGFkZEN5bGluZGVyKFxuICBwYXJlbnQ6IFRIUkVFLk9iamVjdDNELFxuICByVG9wOiBudW1iZXIsXG4gIHJCb3Q6IG51bWJlcixcbiAgaDogbnVtYmVyLFxuICB4OiBudW1iZXIsXG4gIHk6IG51bWJlcixcbiAgejogbnVtYmVyLFxuICBjb2xvcjogbnVtYmVyLFxuICByb3VnaG5lc3MgPSAwLjU1LFxuICBtZXRhbG5lc3MgPSAwLjEsXG4gIHJhZGlhbFNlZ21lbnRzID0gMTRcbik6IFRIUkVFLk1lc2gge1xuICBjb25zdCBtZXNoID0gbmV3IFRIUkVFLk1lc2goXG4gICAgbmV3IFRIUkVFLkN5bGluZGVyR2VvbWV0cnkoclRvcCwgckJvdCwgaCwgcmFkaWFsU2VnbWVudHMpLFxuICAgIG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7IGNvbG9yLCByb3VnaG5lc3MsIG1ldGFsbmVzcyB9KVxuICApO1xuICBtZXNoLnBvc2l0aW9uLnNldCh4LCB5LCB6KTtcbiAgbWVzaC5jYXN0U2hhZG93ID0gdHJ1ZTtcbiAgbWVzaC5yZWNlaXZlU2hhZG93ID0gdHJ1ZTtcbiAgcGFyZW50LmFkZChtZXNoKTtcbiAgcmV0dXJuIG1lc2g7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBhZGRTcGhlcmUoXG4gIHBhcmVudDogVEhSRUUuT2JqZWN0M0QsXG4gIHI6IG51bWJlcixcbiAgeDogbnVtYmVyLFxuICB5OiBudW1iZXIsXG4gIHo6IG51bWJlcixcbiAgY29sb3I6IG51bWJlcixcbiAgcm91Z2huZXNzID0gMC41NVxuKTogVEhSRUUuTWVzaCB7XG4gIGNvbnN0IG1lc2ggPSBuZXcgVEhSRUUuTWVzaChcbiAgICBuZXcgVEhSRUUuU3BoZXJlR2VvbWV0cnkociwgMTIsIDEwKSxcbiAgICBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoeyBjb2xvciwgcm91Z2huZXNzLCBtZXRhbG5lc3M6IDAuMDQgfSlcbiAgKTtcbiAgbWVzaC5wb3NpdGlvbi5zZXQoeCwgeSwgeik7XG4gIG1lc2guY2FzdFNoYWRvdyA9IHRydWU7XG4gIG1lc2gucmVjZWl2ZVNoYWRvdyA9IHRydWU7XG4gIHBhcmVudC5hZGQobWVzaCk7XG4gIHJldHVybiBtZXNoO1xufVxuXG4vKipcbiAqIEJ1aWxkcyB0aGUgbW9kdWxhciBhcmNoaXRlY3R1cmFsIHNoZWxsIG9mIGEgc2luZ2xlIHN0b3JlIHdpdGggUEJSIGZsb29yL3dhbGwgZGVwdGgsXG4gKiBiYXNlYm9hcmRzLCBhbHVtaW51bSBzdG9yZWZyb250IG11bGxpb25zLCByZWZsZWN0aXZlIGdsYXNzLCBhbmQgUnVzc2lhbiBzaWduYm9hcmQuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBidWlsZFN0b3JlU2hlbGwoY3R4OiBTdG9yZUJ1aWxkQ29udGV4dCk6IHZvaWQge1xuICBjb25zdCB7IGRlZiwgZ3JvdXAsIHRleHR1cmVzIH0gPSBjdHg7XG4gIGNvbnN0IHsgd2lkdGg6IHcsIGRlcHRoOiBkLCBkb29yV2lkdGggfSA9IGRlZjtcbiAgY29uc3QgaCA9IFNUT1JFX1dBTExfSEVJR0hUO1xuICBjb25zdCB0ID0gU1RPUkVfV0FMTF9USElDS05FU1M7XG5cbiAgZ3JvdXAubmFtZSA9IGBTdG9yZV8ke2RlZi5udW1iZXJ9XyR7ZGVmLmlkfWA7XG4gIGdyb3VwLnBvc2l0aW9uLnNldChkZWYueCwgMCwgZGVmLnopO1xuICBncm91cC5yb3RhdGlvbi55ID0gZmFjaW5nVG9Sb3RhdGlvblkoZGVmLmZhY2luZyk7XG5cbiAgLy8gMS4gU3RvcmUgRmxvb3Igd2l0aCBQQlIgbm9ybWFsICYgcm91Z2huZXNzIG1hcHNcbiAgY29uc3QgZmxvb3JQYnIgPSBjbG9uZVBCUlNldCh0ZXh0dXJlcywgZGVmLmZsb29yVHlwZSwgTWF0aC5tYXgoMiwgdyAvIDMuMiksIE1hdGgubWF4KDIsIGQgLyAzLjIpKTtcbiAgY29uc3QgZmxvb3JNYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoe1xuICAgIG1hcDogZmxvb3JQYnIubWFwLFxuICAgIG5vcm1hbE1hcDogZmxvb3JQYnIubm9ybWFsTWFwLFxuICAgIG5vcm1hbFNjYWxlOiBuZXcgVEhSRUUuVmVjdG9yMigwLjQ1LCAwLjQ1KSxcbiAgICByb3VnaG5lc3NNYXA6IGZsb29yUGJyLnJvdWdobmVzc01hcCxcbiAgICBjb2xvcjogZGVmLmZsb29yVGludCxcbiAgICByb3VnaG5lc3M6IGRlZi5mbG9vclR5cGUgPT09ICd3b29kJyA/IDAuNjIgOiAwLjM2LFxuICAgIG1ldGFsbmVzczogMC4wNixcbiAgfSk7XG4gIGNvbnN0IGZsb29yID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLlBsYW5lR2VvbWV0cnkodyAtIDAuMSwgZCAtIDAuMSksIGZsb29yTWF0KTtcbiAgZmxvb3Iucm90YXRpb24ueCA9IC1NYXRoLlBJIC8gMjtcbiAgZmxvb3IucG9zaXRpb24ueSA9IDAuMDE1O1xuICBmbG9vci5yZWNlaXZlU2hhZG93ID0gdHJ1ZTtcbiAgZ3JvdXAuYWRkKGZsb29yKTtcblxuICAvLyBXYWxsIG1hdGVyaWFsIHdpdGggcGxhc3RlciBQQlIgbWFwc1xuICBjb25zdCB3YWxsUGJyID0gY2xvbmVQQlJTZXQodGV4dHVyZXMsICdwbGFzdGVyJywgTWF0aC5tYXgoMiwgdyAvIDQpLCAxLjIpO1xuICBjb25zdCB3YWxsTWF0ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHtcbiAgICBtYXA6IHdhbGxQYnIubWFwLFxuICAgIG5vcm1hbE1hcDogd2FsbFBici5ub3JtYWxNYXAsXG4gICAgbm9ybWFsU2NhbGU6IG5ldyBUSFJFRS5WZWN0b3IyKDAuMzUsIDAuMzUpLFxuICAgIHJvdWdobmVzc01hcDogd2FsbFBici5yb3VnaG5lc3NNYXAsXG4gICAgY29sb3I6IGRlZi53YWxsQ29sb3IsXG4gICAgcm91Z2huZXNzOiAwLjg1LFxuICAgIG1ldGFsbmVzczogMC4wMixcbiAgfSk7XG4gIGNvbnN0IHRyaW1NYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoe1xuICAgIGNvbG9yOiBkZWYuYWNjZW50Q29sb3IsXG4gICAgcm91Z2huZXNzOiAwLjQsXG4gICAgbWV0YWxuZXNzOiAwLjE1LFxuICB9KTtcbiAgY29uc3QgYmFzZWJvYXJkTWF0ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHtcbiAgICBjb2xvcjogMHgzYjQzNGQsXG4gICAgcm91Z2huZXNzOiAwLjU1LFxuICAgIG1ldGFsbmVzczogMC4yLFxuICB9KTtcblxuICAvLyAyLiBCYWNrIHdhbGwgKGxvY2FsIHogPSAtZC8yKVxuICBjb25zdCBiYWNrV2FsbCA9IG5ldyBUSFJFRS5NZXNoKG5ldyBUSFJFRS5Cb3hHZW9tZXRyeSh3LCBoLCB0KSwgd2FsbE1hdCk7XG4gIGJhY2tXYWxsLnBvc2l0aW9uLnNldCgwLCBoIC8gMiwgLWQgLyAyICsgdCAvIDIpO1xuICBiYWNrV2FsbC5jYXN0U2hhZG93ID0gdHJ1ZTtcbiAgYmFja1dhbGwucmVjZWl2ZVNoYWRvdyA9IHRydWU7XG4gIGdyb3VwLmFkZChiYWNrV2FsbCk7XG4gIGFkZExvY2FsQ29sbGlkZXIoY3R4LCAwLCAtZCAvIDIgKyB0IC8gMiwgdywgdCwgYCR7ZGVmLmlkfV93YWxsX2JhY2tgKTtcblxuICAvLyBBY2NlbnQgY29ybmljZSAmIHN1YnRsZSBiYXNlYm9hcmQgYWxvbmcgYmFjayB3YWxsXG4gIGNvbnN0IGJhY2tUcmltID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLkJveEdlb21ldHJ5KHcsIDAuMjIsIHQgKyAwLjA1KSwgdHJpbU1hdCk7XG4gIGJhY2tUcmltLnBvc2l0aW9uLnNldCgwLCBoIC0gMC4xMSwgLWQgLyAyICsgdCAvIDIpO1xuICBncm91cC5hZGQoYmFja1RyaW0pO1xuICBjb25zdCBiYWNrQmFzZSA9IG5ldyBUSFJFRS5NZXNoKG5ldyBUSFJFRS5Cb3hHZW9tZXRyeSh3IC0gMC4yLCAwLjEyLCAwLjA0KSwgYmFzZWJvYXJkTWF0KTtcbiAgYmFja0Jhc2UucG9zaXRpb24uc2V0KDAsIDAuMDc1LCAtZCAvIDIgKyB0ICsgMC4wMSk7XG4gIGdyb3VwLmFkZChiYWNrQmFzZSk7XG5cbiAgLy8gMy4gTGVmdCB3YWxsIChsb2NhbCB4ID0gLXcvMilcbiAgY29uc3QgbGVmdFdhbGwgPSBuZXcgVEhSRUUuTWVzaChuZXcgVEhSRUUuQm94R2VvbWV0cnkodCwgaCwgZCksIHdhbGxNYXQpO1xuICBsZWZ0V2FsbC5wb3NpdGlvbi5zZXQoLXcgLyAyICsgdCAvIDIsIGggLyAyLCAwKTtcbiAgbGVmdFdhbGwuY2FzdFNoYWRvdyA9IHRydWU7XG4gIGxlZnRXYWxsLnJlY2VpdmVTaGFkb3cgPSB0cnVlO1xuICBncm91cC5hZGQobGVmdFdhbGwpO1xuICBhZGRMb2NhbENvbGxpZGVyKGN0eCwgLXcgLyAyICsgdCAvIDIsIDAsIHQsIGQsIGAke2RlZi5pZH1fd2FsbF9sZWZ0YCk7XG5cbiAgY29uc3QgbGVmdEJhc2UgPSBuZXcgVEhSRUUuTWVzaChuZXcgVEhSRUUuQm94R2VvbWV0cnkoMC4wNCwgMC4xMiwgZCAtIDAuMyksIGJhc2Vib2FyZE1hdCk7XG4gIGxlZnRCYXNlLnBvc2l0aW9uLnNldCgtdyAvIDIgKyB0ICsgMC4wMSwgMC4wNzUsIDApO1xuICBncm91cC5hZGQobGVmdEJhc2UpO1xuXG4gIC8vIDQuIFJpZ2h0IHdhbGwgKGxvY2FsIHggPSArdy8yKVxuICBjb25zdCByaWdodFdhbGwgPSBuZXcgVEhSRUUuTWVzaChuZXcgVEhSRUUuQm94R2VvbWV0cnkodCwgaCwgZCksIHdhbGxNYXQpO1xuICByaWdodFdhbGwucG9zaXRpb24uc2V0KHcgLyAyIC0gdCAvIDIsIGggLyAyLCAwKTtcbiAgcmlnaHRXYWxsLmNhc3RTaGFkb3cgPSB0cnVlO1xuICByaWdodFdhbGwucmVjZWl2ZVNoYWRvdyA9IHRydWU7XG4gIGdyb3VwLmFkZChyaWdodFdhbGwpO1xuICBhZGRMb2NhbENvbGxpZGVyKGN0eCwgdyAvIDIgLSB0IC8gMiwgMCwgdCwgZCwgYCR7ZGVmLmlkfV93YWxsX3JpZ2h0YCk7XG5cbiAgY29uc3QgcmlnaHRCYXNlID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLkJveEdlb21ldHJ5KDAuMDQsIDAuMTIsIGQgLSAwLjMpLCBiYXNlYm9hcmRNYXQpO1xuICByaWdodEJhc2UucG9zaXRpb24uc2V0KHcgLyAyIC0gdCAtIDAuMDEsIDAuMDc1LCAwKTtcbiAgZ3JvdXAuYWRkKHJpZ2h0QmFzZSk7XG5cbiAgLy8gNS4gRnJvbnQgR2xhc3MgU2hvcGZyb250IChsb2NhbCB6ID0gK2QvMikgd2l0aCB3aWRlIG9wZW4gd2Fsa2FibGUgZW50cmFuY2VcbiAgY29uc3Qgc2lkZVNwYW4gPSBNYXRoLm1heCgwLjgsICh3IC0gZG9vcldpZHRoKSAvIDIpO1xuICBjb25zdCBmcm9udFogPSBkIC8gMiAtIHQgLyAyO1xuXG4gIGNvbnN0IGZyYW1lTWF0ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHtcbiAgICBjb2xvcjogMHgyZDM3NDIsXG4gICAgcm91Z2huZXNzOiAwLjMsXG4gICAgbWV0YWxuZXNzOiAwLjY4LFxuICB9KTtcbiAgY29uc3QgZ2xhc3NNYXQgPSBuZXcgVEhSRUUuTWVzaFBoeXNpY2FsTWF0ZXJpYWwoe1xuICAgIGNvbG9yOiAweGQ4ZWVmYyxcbiAgICB0cmFuc3BhcmVudDogdHJ1ZSxcbiAgICBvcGFjaXR5OiAwLjMsXG4gICAgcm91Z2huZXNzOiAwLjA1LFxuICAgIG1ldGFsbmVzczogMC4xMixcbiAgICBjbGVhcmNvYXQ6IDEuMCxcbiAgICBjbGVhcmNvYXRSb3VnaG5lc3M6IDAuMDYsXG4gICAgcmVmbGVjdGl2aXR5OiAwLjksXG4gICAgZGVwdGhXcml0ZTogZmFsc2UsXG4gIH0pO1xuXG4gIGZvciAoY29uc3Qgc2lnbiBvZiBbLTEsIDFdKSB7XG4gICAgY29uc3QgY3ggPSBzaWduICogKGRvb3JXaWR0aCAvIDIgKyBzaWRlU3BhbiAvIDIpO1xuXG4gICAgLy8gTG93IGFyY2hpdGVjdHVyYWwga25lZS13YWxsIGJlbmVhdGggZ2xhc3Mgd2l0aCBtZXRhbGxpYyBjYXBcbiAgICBjb25zdCBiYXNlUGxpbnRoID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLkJveEdlb21ldHJ5KHNpZGVTcGFuLCAwLjQ0LCB0KSwgdHJpbU1hdCk7XG4gICAgYmFzZVBsaW50aC5wb3NpdGlvbi5zZXQoY3gsIDAuMjIsIGZyb250Wik7XG4gICAgYmFzZVBsaW50aC5jYXN0U2hhZG93ID0gdHJ1ZTtcbiAgICBiYXNlUGxpbnRoLnJlY2VpdmVTaGFkb3cgPSB0cnVlO1xuICAgIGdyb3VwLmFkZChiYXNlUGxpbnRoKTtcblxuICAgIGNvbnN0IHNpbGwgPSBuZXcgVEhSRUUuTWVzaChuZXcgVEhSRUUuQm94R2VvbWV0cnkoc2lkZVNwYW4sIDAuMDUsIHQgKyAwLjA0KSwgZnJhbWVNYXQpO1xuICAgIHNpbGwucG9zaXRpb24uc2V0KGN4LCAwLjQ1LCBmcm9udFopO1xuICAgIGdyb3VwLmFkZChzaWxsKTtcblxuICAgIC8vIENsZWFyIHJlZmxlY3RpdmUgZ2xhc3MgZGlzcGxheSB3aW5kb3dcbiAgICBjb25zdCBnbGFzcyA9IG5ldyBUSFJFRS5NZXNoKG5ldyBUSFJFRS5Cb3hHZW9tZXRyeShzaWRlU3BhbiAtIDAuMTQsIGggLSAxLjE0LCAwLjA1KSwgZ2xhc3NNYXQpO1xuICAgIGdsYXNzLnBvc2l0aW9uLnNldChjeCwgMC40NiArIChoIC0gMS4xNCkgLyAyLCBmcm9udFopO1xuICAgIGdyb3VwLmFkZChnbGFzcyk7XG5cbiAgICAvLyBIb3Jpem9udGFsIGFsdW1pbnVtIHRyYW5zb20gYmFyICYgbWlkLW11bGxpb24gZm9yIHJlYWxpc3RpYyBFdXJvcGVhbiBzaG9wZnJvbnRcbiAgICBjb25zdCB0cmFuc29tID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLkJveEdlb21ldHJ5KHNpZGVTcGFuIC0gMC4wOCwgMC4wNywgMC4xMiksIGZyYW1lTWF0KTtcbiAgICB0cmFuc29tLnBvc2l0aW9uLnNldChjeCwgMi40OCwgZnJvbnRaKTtcbiAgICBncm91cC5hZGQodHJhbnNvbSk7XG5cbiAgICBpZiAoc2lkZVNwYW4gPiAyLjgpIHtcbiAgICAgIGNvbnN0IG1pZFBvc3QgPSBuZXcgVEhSRUUuTWVzaChuZXcgVEhSRUUuQm94R2VvbWV0cnkoMC4wNywgaCAtIDEuMTQsIDAuMTIpLCBmcmFtZU1hdCk7XG4gICAgICBtaWRQb3N0LnBvc2l0aW9uLnNldChjeCwgMC40NiArIChoIC0gMS4xNCkgLyAyLCBmcm9udFopO1xuICAgICAgZ3JvdXAuYWRkKG1pZFBvc3QpO1xuICAgIH1cblxuICAgIC8vIFZlcnRpY2FsIGFsdW1pbnVtIG11bGxpb25zXG4gICAgY29uc3QgcG9zdE91dGVyID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLkJveEdlb21ldHJ5KDAuMTMsIGgsIHQgKyAwLjAzKSwgZnJhbWVNYXQpO1xuICAgIHBvc3RPdXRlci5wb3NpdGlvbi5zZXQoc2lnbiAqICh3IC8gMiAtIDAuMDgpLCBoIC8gMiwgZnJvbnRaKTtcbiAgICBncm91cC5hZGQocG9zdE91dGVyKTtcblxuICAgIGNvbnN0IHBvc3REb29yID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLkJveEdlb21ldHJ5KDAuMTUsIGgsIHQgKyAwLjA0KSwgZnJhbWVNYXQpO1xuICAgIHBvc3REb29yLnBvc2l0aW9uLnNldChzaWduICogKGRvb3JXaWR0aCAvIDIgKyAwLjA3KSwgaCAvIDIsIGZyb250Wik7XG4gICAgcG9zdERvb3IuY2FzdFNoYWRvdyA9IHRydWU7XG4gICAgZ3JvdXAuYWRkKHBvc3REb29yKTtcblxuICAgIC8vIFJldHJhY3RlZCBhdXRvbWF0aWMgc2xpZGluZyBnbGFzcyBkb29yIHBhbmVscyB3aXRoIGJydXNoZWQgc3RlZWwgaGFuZGxlIGJhclxuICAgIGNvbnN0IHNsaWRpbmdQYW5lbCA9IG5ldyBUSFJFRS5NZXNoKG5ldyBUSFJFRS5Cb3hHZW9tZXRyeSgxLjA1LCAyLjU1LCAwLjA1KSwgZ2xhc3NNYXQpO1xuICAgIHNsaWRpbmdQYW5lbC5wb3NpdGlvbi5zZXQoc2lnbiAqIChkb29yV2lkdGggLyAyICsgMC42MiksIDEuMjgsIGZyb250WiAtIDAuMTEpO1xuICAgIGdyb3VwLmFkZChzbGlkaW5nUGFuZWwpO1xuXG4gICAgY29uc3QgZG9vckhhbmRsZSA9IG5ldyBUSFJFRS5NZXNoKG5ldyBUSFJFRS5Cb3hHZW9tZXRyeSgwLjAzNSwgMC43MiwgMC4wNiksIGZyYW1lTWF0KTtcbiAgICBkb29ySGFuZGxlLnBvc2l0aW9uLnNldChzaWduICogKGRvb3JXaWR0aCAvIDIgKyAwLjIyKSwgMS4xOCwgZnJvbnRaIC0gMC4xMSk7XG4gICAgZ3JvdXAuYWRkKGRvb3JIYW5kbGUpO1xuXG4gICAgLy8gRnJvbnQgZ2xhc3Mgd2luZyBjb2xsaWRlclxuICAgIGFkZExvY2FsQ29sbGlkZXIoY3R4LCBjeCwgZnJvbnRaLCBzaWRlU3BhbiwgdCwgYCR7ZGVmLmlkfV9mcm9udF8ke3NpZ24gPiAwID8gJ3InIDogJ2wnfWApO1xuICB9XG5cbiAgLy8gNi4gU3RvcmVmcm9udCBGYXNjaWEgQmVhbSAmIElsbHVtaW5hdGVkIFJ1c3NpYW4gU2lnbiBhYm92ZSBlbnRyYW5jZSAoTk8gUk9PRiEpXG4gIGNvbnN0IGZhc2NpYUggPSAwLjcyO1xuICBjb25zdCBmYXNjaWEgPSBuZXcgVEhSRUUuTWVzaChuZXcgVEhSRUUuQm94R2VvbWV0cnkodywgZmFzY2lhSCwgdCArIDAuMTYpLCB0cmltTWF0KTtcbiAgZmFzY2lhLnBvc2l0aW9uLnNldCgwLCBoIC0gZmFzY2lhSCAvIDIgKyAwLjA4LCBmcm9udFogKyAwLjA0KTtcbiAgZmFzY2lhLmNhc3RTaGFkb3cgPSB0cnVlO1xuICBncm91cC5hZGQoZmFzY2lhKTtcblxuICBjb25zdCBzaWduVyA9IE1hdGgubWluKHcgLSAwLjYsIDguMik7XG4gIGNvbnN0IHNpZ25IID0gMC44ODtcbiAgY29uc3Qgc2lnblRleCA9IGNyZWF0ZVNpZ25UZXh0dXJlKGRlZi5uYW1lLCBkZWYuc2lnbkJnLCBkZWYuc2lnbkZnLCBkZWYuY2F0ZWdvcnkpO1xuICBjb25zdCBzaWduTWF0ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHtcbiAgICBtYXA6IHNpZ25UZXgsXG4gICAgcm91Z2huZXNzOiAwLjI4LFxuICAgIG1ldGFsbmVzczogMC4wOCxcbiAgICBlbWlzc2l2ZTogbmV3IFRIUkVFLkNvbG9yKGRlZi5zaWduQmcpLFxuICAgIGVtaXNzaXZlSW50ZW5zaXR5OiAwLjE0LFxuICB9KTtcbiAgY29uc3Qgc2lnbkJvYXJkID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLkJveEdlb21ldHJ5KHNpZ25XLCBzaWduSCwgMC4xNiksIFtcbiAgICBmcmFtZU1hdCxcbiAgICBmcmFtZU1hdCxcbiAgICBmcmFtZU1hdCxcbiAgICBmcmFtZU1hdCxcbiAgICBzaWduTWF0LFxuICAgIHNpZ25NYXQsXG4gIF0pO1xuICBzaWduQm9hcmQucG9zaXRpb24uc2V0KDAsIGggKyAwLjM0LCBmcm9udFogKyAwLjEyKTtcbiAgc2lnbkJvYXJkLmNhc3RTaGFkb3cgPSB0cnVlO1xuICBncm91cC5hZGQoc2lnbkJvYXJkKTtcblxuICAvLyBTdWJ0bGUgZmxvb3Igd2VsY29tZSB0aHJlc2hvbGQgc3RyaXAgYXQgb3BlbiBkb29yd2F5IHdpdGggbWV0YWxsaWMgZWRnZVxuICBjb25zdCB0aHJlc2hvbGQgPSBuZXcgVEhSRUUuTWVzaChcbiAgICBuZXcgVEhSRUUuQm94R2VvbWV0cnkoZG9vcldpZHRoIC0gMC4xLCAwLjAyLCAwLjYyKSxcbiAgICBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoeyBjb2xvcjogMHgzYjQ0NGYsIHJvdWdobmVzczogMC44OCB9KVxuICApO1xuICB0aHJlc2hvbGQucG9zaXRpb24uc2V0KDAsIDAuMDIsIGZyb250Wik7XG4gIHRocmVzaG9sZC5yZWNlaXZlU2hhZG93ID0gdHJ1ZTtcbiAgZ3JvdXAuYWRkKHRocmVzaG9sZCk7XG59XG5cbi8qKiBTZXJ2aWNlIC8gY2FzaGllciBjb3VudGVyIHdpdGggcmVnaXN0ZXIsIGNhcmQgdGVybWluYWwsIGFuZCByZWNlc3NlZCB0b2Uta2ljayAqL1xuZXhwb3J0IGZ1bmN0aW9uIGFkZENvdW50ZXIoXG4gIGN0eDogU3RvcmVCdWlsZENvbnRleHQsXG4gIGx4OiBudW1iZXIsXG4gIGx6OiBudW1iZXIsXG4gIGx3OiBudW1iZXIsXG4gIGxkOiBudW1iZXIsXG4gIGJvZHlDb2xvcjogbnVtYmVyLFxuICB0b3BDb2xvciA9IDB4ZjRmMWVhLFxuICB3aXRoUmVnaXN0ZXIgPSB0cnVlXG4pOiBUSFJFRS5Hcm91cCB7XG4gIGNvbnN0IGcgPSBuZXcgVEhSRUUuR3JvdXAoKTtcbiAgZy5wb3NpdGlvbi5zZXQobHgsIDAsIGx6KTtcbiAgLy8gUmVjZXNzZWQgZGFyayB0b2Uta2lja1xuICBhZGRCb3goZywgbHcgLSAwLjA4LCAwLjEyLCBsZCAtIDAuMDgsIDAsIDAuMDYsIDAsIDB4MmEzMTNhLCAwLjUsIDAuMik7XG4gIC8vIE1haW4gY291bnRlciBib2R5XG4gIGFkZEJveChnLCBsdywgMC44NiwgbGQsIDAsIDAuNTUsIDAsIGJvZHlDb2xvciwgMC40OCwgMC4wOCk7XG4gIC8vIFN1YnRsZSBkZWNvcmF0aXZlIGhvcml6b250YWwgZ3Jvb3ZlXG4gIGFkZEJveChnLCBsdyArIDAuMDIsIDAuMDQsIGxkICsgMC4wMiwgMCwgMC42MiwgMCwgdG9wQ29sb3IsIDAuNCwgMC4xKTtcbiAgLy8gT3Zlcmhhbmdpbmcgc3RvbmUvd29vZCBjb3VudGVydG9wXG4gIGFkZEJveChnLCBsdyArIDAuMSwgMC4wOCwgbGQgKyAwLjEsIDAsIDEuMDIsIDAsIHRvcENvbG9yLCAwLjMsIDAuMDgpO1xuXG4gIGlmICh3aXRoUmVnaXN0ZXIpIHtcbiAgICAvLyBQT1MgbW9uaXRvciArIGJhc2VcbiAgICBhZGRCb3goZywgMC4zOCwgMC4wNiwgMC4yOCwgbHcgKiAwLjIyLCAxLjA5LCAwLCAweDI2MmMzNCwgMC4zNSwgMC40KTtcbiAgICBhZGRCb3goZywgMC4zNiwgMC4yNiwgMC4wNSwgbHcgKiAwLjIyLCAxLjI2LCAtMC4wNSwgMHgxZDIzMmIsIDAuMjUsIDAuNCk7XG4gICAgYWRkQm94KGcsIDAuMzEsIDAuMiwgMC4wMiwgbHcgKiAwLjIyLCAxLjI2LCAtMC4wMiwgMHg0ZmQxZTgsIDAuMTgsIDAuMSwgZmFsc2UpO1xuICAgIC8vIENhcmQgcGF5bWVudCB0ZXJtaW5hbCBiZXNpZGUgcmVnaXN0ZXJcbiAgICBhZGRCb3goZywgMC4xMSwgMC4wNiwgMC4xNiwgbHcgKiAwLjIyIC0gMC4zNCwgMS4wOSwgMC4xNCwgMHgxZTI0MmMsIDAuMzUsIDAuMyk7XG4gICAgYWRkQm94KGcsIDAuMDgsIDAuMDE1LCAwLjA3LCBsdyAqIDAuMjIgLSAwLjM0LCAxLjEyNSwgMC4xMSwgMHg2MmQ0ODgsIDAuMiwgMC4xLCBmYWxzZSk7XG4gIH1cblxuICBjdHguZ3JvdXAuYWRkKGcpO1xuICBhZGRMb2NhbENvbGxpZGVyKGN0eCwgbHgsIGx6LCBsdywgbGQsIGAke2N0eC5kZWYuaWR9X2NvdW50ZXJgKTtcbiAgcmV0dXJuIGc7XG59XG5cbi8qKiBNdWx0aS10aWVyIHByb2R1Y3Qgc2hlbHZpbmcgdW5pdCBzdG9ja2VkIHdpdGggZGV0YWlsZWQgc3RvcmUtc3BlY2lmaWMgZ29vZHMgKi9cbmV4cG9ydCBmdW5jdGlvbiBhZGRTaGVsZlVuaXQoXG4gIGN0eDogU3RvcmVCdWlsZENvbnRleHQsXG4gIGx4OiBudW1iZXIsXG4gIGx6OiBudW1iZXIsXG4gIGx3OiBudW1iZXIsXG4gIGxkOiBudW1iZXIsXG4gIGZyYW1lQ29sb3I6IG51bWJlcixcbiAgcHJvZHVjdENvbG9yczogbnVtYmVyW10sXG4gIGhlaWdodCA9IDEuODUsXG4gIHRpZXJzID0gMyxcbiAgY29sbGlkZSA9IHRydWUsXG4gIGdvb2RzU3R5bGU6IEdvb2RzU3R5bGUgPSAnZ3JvY2VyeSdcbik6IFRIUkVFLkdyb3VwIHtcbiAgY29uc3QgZyA9IG5ldyBUSFJFRS5Hcm91cCgpO1xuICBnLnBvc2l0aW9uLnNldChseCwgMCwgbHopO1xuXG4gIGNvbnN0IGFsb25nWiA9IGxkID4gbHcgKiAxLjM1O1xuICBjb25zdCBzcGFuID0gYWxvbmdaID8gbGQgOiBsdztcbiAgY29uc3QgdGhpY2sgPSBhbG9uZ1ogPyBsdyA6IGxkO1xuICBpZiAoYWxvbmdaKSB7XG4gICAgZy5yb3RhdGlvbi55ID0gTWF0aC5QSSAvIDI7XG4gIH1cblxuICAvLyBTaWRlIHVwcmlnaHRzLCBwbGludGggYmFzZSwgdG9wIGhlYWRlciwgYW5kIGJhY2svY2VudGVyIHBhbmVsXG4gIGFkZEJveChnLCAwLjA3LCBoZWlnaHQsIHRoaWNrLCAtc3BhbiAvIDIgKyAwLjAzNSwgaGVpZ2h0IC8gMiwgMCwgZnJhbWVDb2xvciwgMC40OCwgMC4yNSk7XG4gIGFkZEJveChnLCAwLjA3LCBoZWlnaHQsIHRoaWNrLCBzcGFuIC8gMiAtIDAuMDM1LCBoZWlnaHQgLyAyLCAwLCBmcmFtZUNvbG9yLCAwLjQ4LCAwLjI1KTtcbiAgYWRkQm94KGcsIHNwYW4sIDAuMTIsIHRoaWNrLCAwLCAwLjA2LCAwLCBmcmFtZUNvbG9yLCAwLjUsIDAuMik7XG4gIGFkZEJveChnLCBzcGFuLCAwLjA2LCB0aGljaywgMCwgaGVpZ2h0IC0gMC4wMywgMCwgZnJhbWVDb2xvciwgMC40NSwgMC4yNSk7XG4gIGFkZEJveChnLCBzcGFuLCBoZWlnaHQsIDAuMDUsIDAsIGhlaWdodCAvIDIsIGFsb25nWiA/IDAgOiAtdGhpY2sgLyAyICsgMC4wMywgZnJhbWVDb2xvciwgMC41OCwgMC4xMik7XG5cbiAgY29uc3Qgc3RlcFkgPSAoaGVpZ2h0IC0gMC4zNikgLyB0aWVycztcbiAgZm9yIChsZXQgdCA9IDA7IHQgPCB0aWVyczsgdCsrKSB7XG4gICAgY29uc3Qgc3kgPSAwLjI0ICsgdCAqIHN0ZXBZO1xuICAgIGFkZEJveChnLCBzcGFuIC0gMC4wNiwgMC4wNDUsIHRoaWNrIC0gMC4wNCwgMCwgc3ksIDAsIDB4ZjJmMGVjLCAwLjQyKTtcbiAgICAvLyBTdWJ0bGUgcHJpY2UtdGFnIHJhaWwgc3RyaXAgYWxvbmcgc2hlbGYgZWRnZVxuICAgIGFkZEJveChnLCBzcGFuIC0gMC4wOCwgMC4wMzIsIDAuMDE1LCAwLCBzeSwgdGhpY2sgLyAyIC0gMC4wMTUsIGZyYW1lQ29sb3IsIDAuNCwgMC4xNSwgZmFsc2UpO1xuXG4gICAgY29uc3QgY291bnQgPSBNYXRoLm1heCgyLCBNYXRoLmZsb29yKChzcGFuIC0gMC4yNCkgLyAwLjQ0KSk7XG4gICAgY29uc3Qgc3BhY2luZyA9IChzcGFuIC0gMC4zKSAvIGNvdW50O1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgY291bnQ7IGkrKykge1xuICAgICAgY29uc3QgcHggPSAtc3BhbiAvIDIgKyAwLjE1ICsgc3BhY2luZyAqIChpICsgMC41KTtcbiAgICAgIGNvbnN0IHNlZWQgPSB0ICogMTEgKyBpICogMyArIE1hdGgucm91bmQoTWF0aC5hYnMobHggKyBseikpO1xuICAgICAgaWYgKGFsb25nWiAmJiB0aGljayA+PSAxLjApIHtcbiAgICAgICAgcGxhY2VTaGVsZkdvb2RzKGcsIHB4LCBzeSArIDAuMDI0LCAtdGhpY2sgKiAwLjI1LCBzcGFjaW5nICogMC45LCB0aGljayAqIDAuMzgsIGdvb2RzU3R5bGUsIHByb2R1Y3RDb2xvcnMsIHNlZWQpO1xuICAgICAgICBwbGFjZVNoZWxmR29vZHMoZywgcHgsIHN5ICsgMC4wMjQsIHRoaWNrICogMC4yNSwgc3BhY2luZyAqIDAuOSwgdGhpY2sgKiAwLjM4LCBnb29kc1N0eWxlLCBwcm9kdWN0Q29sb3JzLCBzZWVkICsgNSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBwbGFjZVNoZWxmR29vZHMoZywgcHgsIHN5ICsgMC4wMjQsIDAuMDMsIHNwYWNpbmcgKiAwLjksIHRoaWNrICogMC42NSwgZ29vZHNTdHlsZSwgcHJvZHVjdENvbG9ycywgc2VlZCk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgY3R4Lmdyb3VwLmFkZChnKTtcbiAgaWYgKGNvbGxpZGUpIHtcbiAgICBhZGRMb2NhbENvbGxpZGVyKGN0eCwgbHgsIGx6LCBsdywgbGQsIGAke2N0eC5kZWYuaWR9X3NoZWxmYCk7XG4gIH1cbiAgcmV0dXJuIGc7XG59XG5cbi8qKiBHbGFzcy1mcm9udCByZWZyaWdlcmF0ZWQgZGlzcGxheSBjYWJpbmV0IHN0b2NrZWQgd2l0aCByZWFsaXN0aWMgY2hpbGxlZCBnb29kcyAqL1xuZXhwb3J0IGZ1bmN0aW9uIGFkZEZyaWRnZUNhc2UoXG4gIGN0eDogU3RvcmVCdWlsZENvbnRleHQsXG4gIGx4OiBudW1iZXIsXG4gIGx6OiBudW1iZXIsXG4gIGx3OiBudW1iZXIsXG4gIGxkOiBudW1iZXIsXG4gIGFjY2VudENvbG9yOiBudW1iZXIsXG4gIGl0ZW1Db2xvcnM6IG51bWJlcltdLFxuICB0YWxsID0gZmFsc2UsXG4gIGdvb2RzU3R5bGU6IEdvb2RzU3R5bGUgPSAnZGFpcnknXG4pOiBUSFJFRS5Hcm91cCB7XG4gIGNvbnN0IGcgPSBuZXcgVEhSRUUuR3JvdXAoKTtcbiAgZy5wb3NpdGlvbi5zZXQobHgsIDAsIGx6KTtcbiAgY29uc3QgaCA9IHRhbGwgPyAyLjA4IDogMS4yO1xuXG4gIGNvbnN0IGFsb25nWiA9IGxkID4gbHcgKiAxLjM1O1xuICBjb25zdCBzcGFuID0gYWxvbmdaID8gbGQgOiBsdztcbiAgY29uc3QgdGhpY2sgPSBhbG9uZ1ogPyBsdyA6IGxkO1xuICBpZiAoYWxvbmdaKSB7XG4gICAgZy5yb3RhdGlvbi55ID0gTWF0aC5QSSAvIDI7XG4gIH1cblxuICAvLyBXaGl0ZSBpbnN1bGF0ZWQgYmFzZSB3aXRoIG1ldGFsbGljIGJ1bXBlciByYWlsXG4gIGFkZEJveChnLCBzcGFuLCB0YWxsID8gMC4zNiA6IDAuNjQsIHRoaWNrLCAwLCB0YWxsID8gMC4xOCA6IDAuMzIsIDAsIDB4ZjJmNWY4LCAwLjMyLCAwLjE1KTtcbiAgYWRkQm94KGcsIHNwYW4gKyAwLjAzLCAwLjEyLCB0aGljayArIDAuMDMsIDAsIDAuMTQsIDAsIGFjY2VudENvbG9yLCAwLjM4LCAwLjEpO1xuICAvLyBDb29sIGNoaWxsZWQgaW50ZXJpb3IgYmFja1xuICBhZGRCb3goZywgc3BhbiAtIDAuMDgsIGggLSAwLjMsIDAuMDgsIDAsIGggLyAyICsgMC4xMiwgLXRoaWNrIC8gMiArIDAuMDYsIDB4ZDhlY2Y3LCAwLjI1KTtcbiAgLy8gVG9wIExFRCBsaWdodCBjYW5vcHkgKG9ubHkgb24gdGFsbCB1cHJpZ2h0IGZyaWRnZXM7IGxvdyBzaG93Y2FzZXMgc3RheSBnbGFzcy10b3BwZWQgZm9yIGlzb21ldHJpYyB2aXNpYmlsaXR5ISlcbiAgaWYgKHRhbGwpIHtcbiAgICBhZGRCb3goZywgc3BhbiwgMC4wOSwgdGhpY2ssIDAsIGggLSAwLjA0NSwgMCwgMHhlOGVmZjUsIDAuMywgMC4yKTtcbiAgfSBlbHNlIHtcbiAgICAvLyBTbGltIG1ldGFsbGljIGZyb250L2JhY2sgZWRnZSByYWlscyBvbiBsb3cgZ2xhc3Mgc2hvd2Nhc2VcbiAgICBhZGRCb3goZywgc3BhbiwgMC4wNCwgMC4wNCwgMCwgaCAtIDAuMDIsIHRoaWNrIC8gMiAtIDAuMDIsIGFjY2VudENvbG9yLCAwLjM1LCAwLjMpO1xuICAgIGFkZEJveChnLCBzcGFuLCAwLjA0LCAwLjA0LCAwLCBoIC0gMC4wMiwgLXRoaWNrIC8gMiArIDAuMDIsIGFjY2VudENvbG9yLCAwLjM1LCAwLjMpO1xuICB9XG5cbiAgLy8gU3RvY2tlZCBjaGlsbGVkIGdvb2RzXG4gIGNvbnN0IHJvd3MgPSB0YWxsID8gNCA6IDE7XG4gIGZvciAobGV0IHIgPSAwOyByIDwgcm93czsgcisrKSB7XG4gICAgY29uc3Qgc3kgPSB0YWxsID8gMC40NiArIHIgKiAwLjM4IDogMC43MjtcbiAgICBhZGRCb3goZywgc3BhbiAtIDAuMTYsIDAuMDM1LCB0aGljayAqIDAuNzgsIDAsIHN5LCAwLjAyLCAweGU4ZjRmYSwgMC4yOCwgMC4xNSwgZmFsc2UpO1xuICAgIGNvbnN0IGNudCA9IE1hdGgubWF4KDMsIE1hdGguZmxvb3IoKHNwYW4gLSAwLjI0KSAvIDAuNCkpO1xuICAgIGNvbnN0IHNwYWNpbmcgPSAoc3BhbiAtIDAuMjgpIC8gY250O1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgY250OyBpKyspIHtcbiAgICAgIGNvbnN0IHB4ID0gLXNwYW4gLyAyICsgMC4xNCArIHNwYWNpbmcgKiAoaSArIDAuNSk7XG4gICAgICBwbGFjZVNoZWxmR29vZHMoXG4gICAgICAgIGcsXG4gICAgICAgIHB4LFxuICAgICAgICBzeSArIDAuMDIsXG4gICAgICAgIDAuMDQsXG4gICAgICAgIHNwYWNpbmcgKiAwLjg4LFxuICAgICAgICB0aGljayAqIDAuNjIsXG4gICAgICAgIGdvb2RzU3R5bGUsXG4gICAgICAgIGl0ZW1Db2xvcnMsXG4gICAgICAgIHIgKiA3ICsgaSAqIDJcbiAgICAgICk7XG4gICAgfVxuICB9XG5cbiAgLy8gUmVmbGVjdGl2ZSBnbGFzcyBmcm9udCBwYW5lbFxuICBjb25zdCBnbGFzcyA9IG5ldyBUSFJFRS5NZXNoKFxuICAgIG5ldyBUSFJFRS5Cb3hHZW9tZXRyeShzcGFuIC0gMC4wNCwgdGFsbCA/IGggLSAwLjQ0IDogMC40OCwgdGhpY2sgLSAwLjA0KSxcbiAgICBuZXcgVEhSRUUuTWVzaFBoeXNpY2FsTWF0ZXJpYWwoe1xuICAgICAgY29sb3I6IDB4ZGNmNGZmLFxuICAgICAgdHJhbnNwYXJlbnQ6IHRydWUsXG4gICAgICBvcGFjaXR5OiB0YWxsID8gMC4yIDogMC4xNCxcbiAgICAgIHJvdWdobmVzczogMC4wNSxcbiAgICAgIG1ldGFsbmVzczogMC4xLFxuICAgICAgY2xlYXJjb2F0OiAxLjAsXG4gICAgICBkZXB0aFdyaXRlOiBmYWxzZSxcbiAgICB9KVxuICApO1xuICBnbGFzcy5wb3NpdGlvbi5zZXQoMCwgdGFsbCA/IDAuMzggKyAoaCAtIDAuNDQpIC8gMiA6IDAuOTEsIDAuMDIpO1xuICBnLmFkZChnbGFzcyk7XG5cbiAgY3R4Lmdyb3VwLmFkZChnKTtcbiAgYWRkTG9jYWxDb2xsaWRlcihjdHgsIGx4LCBseiwgbHcsIGxkLCBgJHtjdHguZGVmLmlkfV9mcmlkZ2VgKTtcbiAgcmV0dXJuIGc7XG59XG5cbi8qKiBEaXNwbGF5IHRhYmxlIC8gaXNsYW5kIHdpdGggZnJhbWVkIGFwcm9uICYgbGVncyAqL1xuZXhwb3J0IGZ1bmN0aW9uIGFkZERpc3BsYXlUYWJsZShcbiAgY3R4OiBTdG9yZUJ1aWxkQ29udGV4dCxcbiAgbHg6IG51bWJlcixcbiAgbHo6IG51bWJlcixcbiAgbHc6IG51bWJlcixcbiAgbGQ6IG51bWJlcixcbiAgdG9wQ29sb3I6IG51bWJlcixcbiAgbGVnQ29sb3IgPSAweDNiNDI0YyxcbiAgaGVpZ2h0ID0gMC44MlxuKTogVEhSRUUuR3JvdXAge1xuICBjb25zdCBnID0gbmV3IFRIUkVFLkdyb3VwKCk7XG4gIGcucG9zaXRpb24uc2V0KGx4LCAwLCBseik7XG5cbiAgYWRkQm94KGcsIGx3LCAwLjA3NSwgbGQsIDAsIGhlaWdodCwgMCwgdG9wQ29sb3IsIDAuMzgsIDAuMDYpO1xuICBhZGRCb3goZywgbHcgLSAwLjEyLCAwLjA2LCBsZCAtIDAuMTIsIDAsIGhlaWdodCAtIDAuMDYsIDAsIGxlZ0NvbG9yLCAwLjQ1LCAwLjMpO1xuICBjb25zdCBveCA9IGx3IC8gMiAtIDAuMTE7XG4gIGNvbnN0IG96ID0gbGQgLyAyIC0gMC4xMTtcbiAgZm9yIChjb25zdCBzeCBvZiBbLTEsIDFdKSB7XG4gICAgZm9yIChjb25zdCBzeiBvZiBbLTEsIDFdKSB7XG4gICAgICBhZGRCb3goZywgMC4wNjUsIGhlaWdodCAtIDAuMDQsIDAuMDY1LCBzeCAqIG94LCAoaGVpZ2h0IC0gMC4wNCkgLyAyLCBzeiAqIG96LCBsZWdDb2xvciwgMC4zOCwgMC40NSk7XG4gICAgfVxuICB9XG5cbiAgY3R4Lmdyb3VwLmFkZChnKTtcbiAgYWRkTG9jYWxDb2xsaWRlcihjdHgsIGx4LCBseiwgbHcsIGxkLCBgJHtjdHguZGVmLmlkfV90YWJsZWApO1xuICByZXR1cm4gZztcbn1cblxuLyoqIFVwaG9sc3RlcmVkIHNlYXRpbmcgYmVuY2ggd2l0aCBzdGl0Y2hlZCBjdXNoaW9uICYgc3RlZWwgZnJhbWUgKi9cbmV4cG9ydCBmdW5jdGlvbiBhZGRCZW5jaChcbiAgY3R4OiBTdG9yZUJ1aWxkQ29udGV4dCxcbiAgbHg6IG51bWJlcixcbiAgbHo6IG51bWJlcixcbiAgbHc6IG51bWJlcixcbiAgbGQ6IG51bWJlcixcbiAgY3VzaGlvbkNvbG9yOiBudW1iZXIsXG4gIGZyYW1lQ29sb3IgPSAweDRiM2IyY1xuKTogVEhSRUUuR3JvdXAge1xuICBjb25zdCBnID0gbmV3IFRIUkVFLkdyb3VwKCk7XG4gIGcucG9zaXRpb24uc2V0KGx4LCAwLCBseik7XG4gIGFkZEJveChnLCBsdywgMC4xNCwgbGQsIDAsIDAuNDYsIDAsIGN1c2hpb25Db2xvciwgMC43OCk7XG4gIGFkZEJveChnLCBsdyAtIDAuMDgsIDAuMDUsIGxkIC0gMC4wOCwgMCwgMC4zNywgMCwgZnJhbWVDb2xvciwgMC40NSwgMC4zKTtcbiAgYWRkQm94KGcsIDAuMDcsIDAuMzgsIGxkIC0gMC4xLCAtbHcgLyAyICsgMC4xNSwgMC4xOSwgMCwgZnJhbWVDb2xvciwgMC40LCAwLjQpO1xuICBhZGRCb3goZywgMC4wNywgMC4zOCwgbGQgLSAwLjEsIGx3IC8gMiAtIDAuMTUsIDAuMTksIDAsIGZyYW1lQ29sb3IsIDAuNCwgMC40KTtcbiAgY3R4Lmdyb3VwLmFkZChnKTtcbiAgYWRkTG9jYWxDb2xsaWRlcihjdHgsIGx4LCBseiwgbHcsIGxkLCBgJHtjdHguZGVmLmlkfV9iZW5jaGApO1xuICByZXR1cm4gZztcbn1cblxuLyoqIFBvdHRlZCBpbmRvb3IgcGxhbnQgd2l0aCBjZXJhbWljIHJpbSwgZGFyayBzb2lsLCBzdGVtcywgYW5kIGxheWVyZWQgbGVhdmVzICovXG5leHBvcnQgZnVuY3Rpb24gYWRkU21hbGxQbGFudChcbiAgcGFyZW50OiBUSFJFRS5PYmplY3QzRCxcbiAgbHg6IG51bWJlcixcbiAgbHo6IG51bWJlcixcbiAgcG90Q29sb3IgPSAweGQ5YzdiMixcbiAgc2NhbGUgPSAxXG4pOiB2b2lkIHtcbiAgY29uc3QgZyA9IG5ldyBUSFJFRS5Hcm91cCgpO1xuICBnLnBvc2l0aW9uLnNldChseCwgMCwgbHopO1xuICBnLnNjYWxlLnNldFNjYWxhcihzY2FsZSk7XG4gIGFkZEN5bGluZGVyKGcsIDAuMjMsIDAuMTcsIDAuMzgsIDAsIDAuMTksIDAsIHBvdENvbG9yLCAwLjQ4KTtcbiAgYWRkQ3lsaW5kZXIoZywgMC4yNDUsIDAuMjQsIDAuMDUsIDAsIDAuMzgsIDAsIHBvdENvbG9yLCAwLjQ1KTtcbiAgYWRkQ3lsaW5kZXIoZywgMC4yMCwgMC4yMCwgMC4wNCwgMCwgMC4zNywgMCwgMHgzYjJhMWMsIDAuOTUpO1xuICBhZGRDeWxpbmRlcihnLCAwLjAzLCAwLjA0LCAwLjI4LCAwLCAwLjUwLCAwLCAweDVjNDIyYSwgMC44NSk7XG4gIGFkZFNwaGVyZShnLCAwLjI1LCAwLCAwLjY0LCAwLCAweDMyNzUzZCwgMC43Mik7XG4gIGFkZFNwaGVyZShnLCAwLjE4LCAwLjE1LCAwLjc2LCAwLjA4LCAweDQ1OTQ1MCwgMC43KTtcbiAgYWRkU3BoZXJlKGcsIDAuMTcsIC0wLjE0LCAwLjcyLCAtMC4wNywgMHgyOTYxMzIsIDAuNzIpO1xuICBhZGRTcGhlcmUoZywgMC4xNSwgMC4wMiwgMC44NiwgLTAuMDYsIDB4NTJhNjVjLCAwLjY4KTtcbiAgcGFyZW50LmFkZChnKTtcbn1cbiIsICJpbXBvcnQgKiBhcyBUSFJFRSBmcm9tICd0aHJlZSc7XG5cbmV4cG9ydCB0eXBlIEdvb2RzU3R5bGUgPVxuICB8ICdncm9jZXJ5J1xuICB8ICdiYWtlcnknXG4gIHwgJ2JvdHRsZXMnXG4gIHwgJ2RhaXJ5J1xuICB8ICdwcm9kdWNlJ1xuICB8ICdmb2xkZWRfY2xvdGhlcydcbiAgfCAnc2hvZXMnXG4gIHwgJ21lZGljaW5lJ1xuICB8ICdjb3NtZXRpY3MnXG4gIHwgJ2VsZWN0cm9uaWNzJ1xuICB8ICdib29rcydcbiAgfCAna2l0Y2hlbndhcmUnXG4gIHwgJ3Nwb3J0cydcbiAgfCAndG95cydcbiAgfCAncGV0Zm9vZCdcbiAgfCAnZmxvd2VycydcbiAgfCAnbWVhdCdcbiAgfCAnZmlzaCdcbiAgfCAnY2FmZV9wYXN0cnknO1xuXG4vLyBTaGFyZWQgbWF0ZXJpYWwgY2FjaGUgdG8ga2VlcCBkcmF3IGNhbGxzICYgbWVtb3J5IGxlYW4gYWNyb3NzIGFsbCAyMCBzdG9yZXNcbmNvbnN0IG1hdENhY2hlID0gbmV3IE1hcDxzdHJpbmcsIFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsPigpO1xuXG5leHBvcnQgZnVuY3Rpb24gZ2V0U3RkTWF0KFxuICBjb2xvcjogbnVtYmVyLFxuICByb3VnaG5lc3MgPSAwLjU1LFxuICBtZXRhbG5lc3MgPSAwLjA1XG4pOiBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCB7XG4gIGNvbnN0IGtleSA9IGAke2NvbG9yfV8ke3JvdWdobmVzcy50b0ZpeGVkKDIpfV8ke21ldGFsbmVzcy50b0ZpeGVkKDIpfWA7XG4gIGxldCBtYXQgPSBtYXRDYWNoZS5nZXQoa2V5KTtcbiAgaWYgKCFtYXQpIHtcbiAgICBtYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoeyBjb2xvciwgcm91Z2huZXNzLCBtZXRhbG5lc3MgfSk7XG4gICAgbWF0Q2FjaGUuc2V0KGtleSwgbWF0KTtcbiAgfVxuICByZXR1cm4gbWF0O1xufVxuXG4vLyBTaGFyZWQgdW5pdCBnZW9tZXRyaWVzIGZvciBsaWdodHdlaWdodCBpbnN0YW5jZWQtc3R5bGUgY29tcG9zaXRpb25cbmNvbnN0IHVuaXRCb3ggPSBuZXcgVEhSRUUuQm94R2VvbWV0cnkoMSwgMSwgMSk7XG5jb25zdCB1bml0Q3lsID0gbmV3IFRIUkVFLkN5bGluZGVyR2VvbWV0cnkoMC41LCAwLjUsIDEsIDEwKTtcbmNvbnN0IHVuaXRTcGhlcmUgPSBuZXcgVEhSRUUuU3BoZXJlR2VvbWV0cnkoMC41LCAxMCwgOCk7XG5jb25zdCB1bml0Q29uZSA9IG5ldyBUSFJFRS5Db25lR2VvbWV0cnkoMC41LCAxLCAxMCk7XG5jb25zdCB1bml0VG9ydXMgPSBuZXcgVEhSRUUuVG9ydXNHZW9tZXRyeSgwLjUsIDAuMTQsIDgsIDE2KTtcblxuZnVuY3Rpb24gbUJveChcbiAgcGFyZW50OiBUSFJFRS5PYmplY3QzRCxcbiAgdzogbnVtYmVyLFxuICBoOiBudW1iZXIsXG4gIGQ6IG51bWJlcixcbiAgeDogbnVtYmVyLFxuICB5OiBudW1iZXIsXG4gIHo6IG51bWJlcixcbiAgY29sb3I6IG51bWJlcixcbiAgcm91Z2huZXNzID0gMC41NSxcbiAgbWV0YWxuZXNzID0gMC4wNVxuKTogVEhSRUUuTWVzaCB7XG4gIGNvbnN0IG1lc2ggPSBuZXcgVEhSRUUuTWVzaCh1bml0Qm94LCBnZXRTdGRNYXQoY29sb3IsIHJvdWdobmVzcywgbWV0YWxuZXNzKSk7XG4gIG1lc2guc2NhbGUuc2V0KHcsIGgsIGQpO1xuICBtZXNoLnBvc2l0aW9uLnNldCh4LCB5LCB6KTtcbiAgbWVzaC5yZWNlaXZlU2hhZG93ID0gdHJ1ZTtcbiAgcGFyZW50LmFkZChtZXNoKTtcbiAgcmV0dXJuIG1lc2g7XG59XG5cbmZ1bmN0aW9uIG1DeWwoXG4gIHBhcmVudDogVEhSRUUuT2JqZWN0M0QsXG4gIHI6IG51bWJlcixcbiAgaDogbnVtYmVyLFxuICB4OiBudW1iZXIsXG4gIHk6IG51bWJlcixcbiAgejogbnVtYmVyLFxuICBjb2xvcjogbnVtYmVyLFxuICByb3VnaG5lc3MgPSAwLjUsXG4gIG1ldGFsbmVzcyA9IDAuMDhcbik6IFRIUkVFLk1lc2gge1xuICBjb25zdCBtZXNoID0gbmV3IFRIUkVFLk1lc2godW5pdEN5bCwgZ2V0U3RkTWF0KGNvbG9yLCByb3VnaG5lc3MsIG1ldGFsbmVzcykpO1xuICBtZXNoLnNjYWxlLnNldChyICogMiwgaCwgciAqIDIpO1xuICBtZXNoLnBvc2l0aW9uLnNldCh4LCB5LCB6KTtcbiAgbWVzaC5yZWNlaXZlU2hhZG93ID0gdHJ1ZTtcbiAgcGFyZW50LmFkZChtZXNoKTtcbiAgcmV0dXJuIG1lc2g7XG59XG5cbmZ1bmN0aW9uIG1TcGhlcmUoXG4gIHBhcmVudDogVEhSRUUuT2JqZWN0M0QsXG4gIHJ4OiBudW1iZXIsXG4gIHJ5OiBudW1iZXIsXG4gIHJ6OiBudW1iZXIsXG4gIHg6IG51bWJlcixcbiAgeTogbnVtYmVyLFxuICB6OiBudW1iZXIsXG4gIGNvbG9yOiBudW1iZXIsXG4gIHJvdWdobmVzcyA9IDAuNTUsXG4gIG1ldGFsbmVzcyA9IDAuMDRcbik6IFRIUkVFLk1lc2gge1xuICBjb25zdCBtZXNoID0gbmV3IFRIUkVFLk1lc2godW5pdFNwaGVyZSwgZ2V0U3RkTWF0KGNvbG9yLCByb3VnaG5lc3MsIG1ldGFsbmVzcykpO1xuICBtZXNoLnNjYWxlLnNldChyeCAqIDIsIHJ5ICogMiwgcnogKiAyKTtcbiAgbWVzaC5wb3NpdGlvbi5zZXQoeCwgeSwgeik7XG4gIG1lc2gucmVjZWl2ZVNoYWRvdyA9IHRydWU7XG4gIHBhcmVudC5hZGQobWVzaCk7XG4gIHJldHVybiBtZXNoO1xufVxuXG5mdW5jdGlvbiBtQ29uZShcbiAgcGFyZW50OiBUSFJFRS5PYmplY3QzRCxcbiAgcjogbnVtYmVyLFxuICBoOiBudW1iZXIsXG4gIHg6IG51bWJlcixcbiAgeTogbnVtYmVyLFxuICB6OiBudW1iZXIsXG4gIGNvbG9yOiBudW1iZXIsXG4gIHJvdWdobmVzcyA9IDAuNSxcbiAgbWV0YWxuZXNzID0gMC4wNVxuKTogVEhSRUUuTWVzaCB7XG4gIGNvbnN0IG1lc2ggPSBuZXcgVEhSRUUuTWVzaCh1bml0Q29uZSwgZ2V0U3RkTWF0KGNvbG9yLCByb3VnaG5lc3MsIG1ldGFsbmVzcykpO1xuICBtZXNoLnNjYWxlLnNldChyICogMiwgaCwgciAqIDIpO1xuICBtZXNoLnBvc2l0aW9uLnNldCh4LCB5LCB6KTtcbiAgbWVzaC5yZWNlaXZlU2hhZG93ID0gdHJ1ZTtcbiAgcGFyZW50LmFkZChtZXNoKTtcbiAgcmV0dXJuIG1lc2g7XG59XG5cbmZ1bmN0aW9uIG1Ub3J1cyhcbiAgcGFyZW50OiBUSFJFRS5PYmplY3QzRCxcbiAgcjogbnVtYmVyLFxuICB4OiBudW1iZXIsXG4gIHk6IG51bWJlcixcbiAgejogbnVtYmVyLFxuICBjb2xvcjogbnVtYmVyLFxuICByb3VnaG5lc3MgPSAwLjUsXG4gIG1ldGFsbmVzcyA9IDAuMlxuKTogVEhSRUUuTWVzaCB7XG4gIGNvbnN0IG1lc2ggPSBuZXcgVEhSRUUuTWVzaCh1bml0VG9ydXMsIGdldFN0ZE1hdChjb2xvciwgcm91Z2huZXNzLCBtZXRhbG5lc3MpKTtcbiAgbWVzaC5zY2FsZS5zZXRTY2FsYXIociAqIDIpO1xuICBtZXNoLnBvc2l0aW9uLnNldCh4LCB5LCB6KTtcbiAgcGFyZW50LmFkZChtZXNoKTtcbiAgcmV0dXJuIG1lc2g7XG59XG5cbi8qKlxuICogUGxhY2VzIGEgcmVhbGlzdGljLCBkb21haW4tc3BlY2lmaWMgM0QgcHJvZHVjdCBjbHVzdGVyIG9uIGEgc2hlbGYgb3IgZnJpZGdlIGNlbGwuXG4gKiB5IGlzIHRoZSBleGFjdCBzdXJmYWNlIHRvcCBvZiB0aGUgc2hlbGYuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBwbGFjZVNoZWxmR29vZHMoXG4gIHBhcmVudDogVEhSRUUuT2JqZWN0M0QsXG4gIHg6IG51bWJlcixcbiAgeTogbnVtYmVyLFxuICB6OiBudW1iZXIsXG4gIGNlbGxXOiBudW1iZXIsXG4gIGNlbGxEOiBudW1iZXIsXG4gIHN0eWxlOiBHb29kc1N0eWxlLFxuICBjb2xvcnM6IG51bWJlcltdLFxuICBzZWVkOiBudW1iZXJcbik6IHZvaWQge1xuICBjb25zdCBjb2wgPSBjb2xvcnNbTWF0aC5hYnMoc2VlZCkgJSBjb2xvcnMubGVuZ3RoXTtcbiAgY29uc3QgY29sMiA9IGNvbG9yc1tNYXRoLmFicyhzZWVkICsgMikgJSBjb2xvcnMubGVuZ3RoXTtcblxuICBzd2l0Y2ggKHN0eWxlKSB7XG4gICAgY2FzZSAnZ3JvY2VyeSc6IHtcbiAgICAgIGNvbnN0IHZhcmlhbnQgPSBzZWVkICUgMztcbiAgICAgIGlmICh2YXJpYW50ID09PSAwKSB7XG4gICAgICAgIC8vIExhYmVsZWQgY2VyZWFsIC8gcGFzdGEgYm94XG4gICAgICAgIGNvbnN0IGJ3ID0gTWF0aC5taW4oMC4yNCwgY2VsbFcgKiAwLjc4KTtcbiAgICAgICAgY29uc3QgYmggPSAwLjI4O1xuICAgICAgICBjb25zdCBiZCA9IE1hdGgubWluKDAuMTYsIGNlbGxEICogMC42NSk7XG4gICAgICAgIG1Cb3gocGFyZW50LCBidywgYmgsIGJkLCB4LCB5ICsgYmggLyAyLCB6LCBjb2wsIDAuNTUpO1xuICAgICAgICBtQm94KHBhcmVudCwgYncgKiAwLjg2LCBiaCAqIDAuMzQsIGJkICsgMC4wMDgsIHgsIHkgKyBiaCAqIDAuNTYsIHosIDB4ZmFmN2VmLCAwLjUpO1xuICAgICAgICBtQm94KHBhcmVudCwgYncgKiAwLjYsIGJoICogMC4xMiwgYmQgKyAwLjAxMiwgeCwgeSArIGJoICogMC41NiwgeiwgY29sMiwgMC41KTtcbiAgICAgIH0gZWxzZSBpZiAodmFyaWFudCA9PT0gMSkge1xuICAgICAgICAvLyBQYWlyIG9mIHRpbiBjYW5zIHdpdGggbWV0YWxsaWMgbGlkcyAmIGNvbG9yZWQgbGFiZWxzXG4gICAgICAgIGZvciAoY29uc3Qgb3ggb2YgWy0wLjA2NSwgMC4wNjVdKSB7XG4gICAgICAgICAgbUN5bChwYXJlbnQsIDAuMDUyLCAwLjE2LCB4ICsgb3gsIHkgKyAwLjA4LCB6LCBjb2wsIDAuNDUsIDAuMTUpO1xuICAgICAgICAgIG1DeWwocGFyZW50LCAwLjA1NCwgMC4wMTYsIHggKyBveCwgeSArIDAuMTYsIHosIDB4YzhkMGQ4LCAwLjI1LCAwLjgpO1xuICAgICAgICAgIG1DeWwocGFyZW50LCAwLjA1MywgMC4wNiwgeCArIG94LCB5ICsgMC4wOCwgeiwgMHhmY2Y5ZjIsIDAuNSwgMC4wNSk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIC8vIFBhaXIgb2YgYmV2ZXJhZ2UgYm90dGxlcyB3aXRoIG5lY2tzICYgY2Fwc1xuICAgICAgICBmb3IgKGNvbnN0IG94IG9mIFstMC4wNiwgMC4wNl0pIHtcbiAgICAgICAgICBtQ3lsKHBhcmVudCwgMC4wNDQsIDAuMTcsIHggKyBveCwgeSArIDAuMDg1LCB6LCBjb2wsIDAuMjIsIDAuMSk7XG4gICAgICAgICAgbUN5bChwYXJlbnQsIDAuMDIyLCAwLjA3LCB4ICsgb3gsIHkgKyAwLjIwLCB6LCBjb2wsIDAuMjIsIDAuMSk7XG4gICAgICAgICAgbUN5bChwYXJlbnQsIDAuMDI0LCAwLjAyMiwgeCArIG94LCB5ICsgMC4yNCwgeiwgMHhmNGY2ZjgsIDAuMzUsIDAuMSk7XG4gICAgICAgICAgbUN5bChwYXJlbnQsIDAuMDQ2LCAwLjA1NSwgeCArIG94LCB5ICsgMC4wOSwgeiwgMHhmZmZmZmYsIDAuNSwgMC4wNSk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIGJyZWFrO1xuICAgIH1cblxuICAgIGNhc2UgJ2Jha2VyeSc6IHtcbiAgICAgIGlmIChzZWVkICUgMiA9PT0gMCkge1xuICAgICAgICAvLyBSb3VuZCBjcnVzdHkgc291cmRvdWdoIGxvYWYgd2l0aCBmbG91ci1kdXN0ZWQgdG9wXG4gICAgICAgIG1TcGhlcmUocGFyZW50LCAwLjEzLCAwLjA3NSwgMC4xMSwgeCwgeSArIDAuMDY1LCB6LCBjb2wsIDAuNzgpO1xuICAgICAgICBtQm94KHBhcmVudCwgMC4xNCwgMC4wMTIsIDAuMDI1LCB4LCB5ICsgMC4xMzIsIHosIDB4ZjBkZWMwLCAwLjkpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgLy8gUGFpciBvZiBnb2xkZW4gbG9hdmVzIC8gYmF0YXJkc1xuICAgICAgICBtU3BoZXJlKHBhcmVudCwgMC4xNCwgMC4wNiwgMC4wNzUsIHgsIHkgKyAwLjA1NSwgeiAtIDAuMDQsIGNvbCwgMC43NSk7XG4gICAgICAgIG1TcGhlcmUocGFyZW50LCAwLjE0LCAwLjA2LCAwLjA3NSwgeCwgeSArIDAuMDU1LCB6ICsgMC4wNiwgY29sMiwgMC43NSk7XG4gICAgICB9XG4gICAgICBicmVhaztcbiAgICB9XG5cbiAgICBjYXNlICdib3R0bGVzJzoge1xuICAgICAgZm9yIChjb25zdCBveCBvZiBbLTAuMDcsIDAuMDddKSB7XG4gICAgICAgIG1DeWwocGFyZW50LCAwLjA0MiwgMC4xNiwgeCArIG94LCB5ICsgMC4wOCwgeiwgY29sLCAwLjIsIDAuMTUpO1xuICAgICAgICBtQ3lsKHBhcmVudCwgMC4wMiwgMC4wNjUsIHggKyBveCwgeSArIDAuMTksIHosIGNvbCwgMC4yLCAwLjE1KTtcbiAgICAgICAgbUN5bChwYXJlbnQsIDAuMDIyLCAwLjAyNCwgeCArIG94LCB5ICsgMC4yMywgeiwgMHhkNGFmMzcsIDAuMywgMC43KTtcbiAgICAgICAgbUN5bChwYXJlbnQsIDAuMDQ0LCAwLjA1NSwgeCArIG94LCB5ICsgMC4wODUsIHosIDB4ZjdmMmU4LCAwLjUsIDAuMDUpO1xuICAgICAgfVxuICAgICAgYnJlYWs7XG4gICAgfVxuXG4gICAgY2FzZSAnZGFpcnknOiB7XG4gICAgICBjb25zdCB2ID0gc2VlZCAlIDM7XG4gICAgICBpZiAodiA9PT0gMCkge1xuICAgICAgICAvLyBHYWJsZWQgbWlsayBjYXJ0b25zXG4gICAgICAgIGZvciAoY29uc3Qgb3ggb2YgWy0wLjA2NSwgMC4wNjVdKSB7XG4gICAgICAgICAgbUJveChwYXJlbnQsIDAuMDk1LCAwLjE5LCAwLjA5NSwgeCArIG94LCB5ICsgMC4wOTUsIHosIDB4ZmNmY2ZjLCAwLjM1KTtcbiAgICAgICAgICBtQm94KHBhcmVudCwgMC4wOTgsIDAuMDYsIDAuMDk4LCB4ICsgb3gsIHkgKyAwLjExLCB6LCBjb2wsIDAuNCk7XG4gICAgICAgICAgbUNvbmUocGFyZW50LCAwLjA2NSwgMC4wNTUsIHggKyBveCwgeSArIDAuMjE1LCB6LCAweGZjZmNmYywgMC4zNSk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSBpZiAodiA9PT0gMSkge1xuICAgICAgICAvLyBZb2d1cnQgY3VwcyB3aXRoIGZvaWwgbGlkc1xuICAgICAgICBmb3IgKGNvbnN0IG94IG9mIFstMC4wNjUsIDAuMDY1XSkge1xuICAgICAgICAgIG1DeWwocGFyZW50LCAwLjA0OCwgMC4wOTUsIHggKyBveCwgeSArIDAuMDQ4LCB6LCAweGZmZmZmZiwgMC4zKTtcbiAgICAgICAgICBtQ3lsKHBhcmVudCwgMC4wNTIsIDAuMDE1LCB4ICsgb3gsIHkgKyAwLjA5OCwgeiwgY29sLCAwLjI1LCAwLjMpO1xuICAgICAgICB9XG4gICAgICB9IGVsc2Uge1xuICAgICAgICAvLyBDaGVlc2Ugd2hlZWwgd2VkZ2UgKyBidXR0ZXIgcGFja1xuICAgICAgICBtQ3lsKHBhcmVudCwgMC4xMSwgMC4wOCwgeCwgeSArIDAuMDQsIHosIDB4ZjJjNjRkLCAwLjUpO1xuICAgICAgICBtQm94KHBhcmVudCwgMC4xMiwgMC4wNSwgMC4wOCwgeCwgeSArIDAuMTA1LCB6LCAweGZmZjBhNiwgMC40NSk7XG4gICAgICB9XG4gICAgICBicmVhaztcbiAgICB9XG5cbiAgICBjYXNlICdwcm9kdWNlJzoge1xuICAgICAgLy8gU2xhbnRlZCB3b29kZW4gY3JhdGUgd2l0aCBjb2xvcmZ1bCBmcnVpdC92ZWcgc3BoZXJlc1xuICAgICAgbUJveChwYXJlbnQsIE1hdGgubWluKDAuMzIsIGNlbGxXICogMC45KSwgMC4wOSwgTWF0aC5taW4oMC4yOCwgY2VsbEQgKiAwLjgpLCB4LCB5ICsgMC4wNDUsIHosIDB4OWM2ZTNkLCAwLjgyKTtcbiAgICAgIGZvciAobGV0IGkgPSAtMTsgaSA8PSAxOyBpKyspIHtcbiAgICAgICAgbVNwaGVyZShwYXJlbnQsIDAuMDU1LCAwLjA1LCAwLjA1NSwgeCArIGkgKiAwLjA4NSwgeSArIDAuMTEsIHogLSAwLjAzLCBjb2wsIDAuNDUpO1xuICAgICAgICBtU3BoZXJlKHBhcmVudCwgMC4wNSwgMC4wNDgsIDAuMDUsIHggKyBpICogMC4wOCwgeSArIDAuMTA1LCB6ICsgMC4wNTUsIGNvbCwgMC40NSk7XG4gICAgICB9XG4gICAgICBicmVhaztcbiAgICB9XG5cbiAgICBjYXNlICdmb2xkZWRfY2xvdGhlcyc6IHtcbiAgICAgIC8vIE5lYXQgc3RhY2sgb2YgMyBmb2xkZWQgZ2FybWVudHNcbiAgICAgIGNvbnN0IHN3ID0gTWF0aC5taW4oMC4yOCwgY2VsbFcgKiAwLjg0KTtcbiAgICAgIGNvbnN0IHNkID0gTWF0aC5taW4oMC4yNCwgY2VsbEQgKiAwLjcyKTtcbiAgICAgIGZvciAobGV0IGsgPSAwOyBrIDwgMzsgaysrKSB7XG4gICAgICAgIGNvbnN0IGMgPSBrID09PSAxID8gY29sMiA6IGNvbDtcbiAgICAgICAgbUJveChwYXJlbnQsIHN3IC0gayAqIDAuMDEyLCAwLjA1NSwgc2QsIHgsIHkgKyAwLjAyOCArIGsgKiAwLjA1OCwgeiwgYywgMC44Mik7XG4gICAgICB9XG4gICAgICBicmVhaztcbiAgICB9XG5cbiAgICBjYXNlICdzaG9lcyc6IHtcbiAgICAgIC8vIFBhaXIgb2YgZGV0YWlsZWQgc2hvZXMgKHNvbGUgKyB1cHBlciArIHRvZSBjYXApXG4gICAgICBhZGRTaG9lUGFpcihwYXJlbnQsIHgsIHksIHosIGNvbCwgMC43OCk7XG4gICAgICBicmVhaztcbiAgICB9XG5cbiAgICBjYXNlICdtZWRpY2luZSc6IHtcbiAgICAgIC8vIENyaXNwIHdoaXRlIG1lZGljYWwgYm94ZXMgKyBhbWJlciBwaWxsIGJvdHRsZVxuICAgICAgbUJveChwYXJlbnQsIDAuMTIsIDAuMTUsIDAuMDksIHggLSAwLjA2LCB5ICsgMC4wNzUsIHosIDB4ZmFmY2ZjLCAwLjM1KTtcbiAgICAgIG1Cb3gocGFyZW50LCAwLjEyNCwgMC4wMzYsIDAuMDk0LCB4IC0gMC4wNiwgeSArIDAuMTAsIHosIGNvbCwgMC40KTtcbiAgICAgIG1DeWwocGFyZW50LCAwLjAzOCwgMC4xMSwgeCArIDAuMDcsIHkgKyAwLjA1NSwgeiwgMHg5YzVhMjQsIDAuMiwgMC4xKTtcbiAgICAgIG1DeWwocGFyZW50LCAwLjA0LCAwLjAzLCB4ICsgMC4wNywgeSArIDAuMTIsIHosIDB4ZmZmZmZmLCAwLjMpO1xuICAgICAgYnJlYWs7XG4gICAgfVxuXG4gICAgY2FzZSAnY29zbWV0aWNzJzoge1xuICAgICAgLy8gRmFjZXRlZCBwZXJmdW1lIGZsYWNvbiArIHRhbGwgc2VydW0gYm90dGxlXG4gICAgICBhZGRQZXJmdW1lRmxhY29uKHBhcmVudCwgeCAtIDAuMDYsIHksIHosIGNvbCwgMC44NSk7XG4gICAgICBtQ3lsKHBhcmVudCwgMC4wMzIsIDAuMTYsIHggKyAwLjA3LCB5ICsgMC4wOCwgeiwgY29sMiwgMC4yLCAwLjI1KTtcbiAgICAgIG1DeWwocGFyZW50LCAwLjAyLCAwLjAzNSwgeCArIDAuMDcsIHkgKyAwLjE3NSwgeiwgMHhlOGM0N2EsIDAuMjUsIDAuNzUpO1xuICAgICAgYnJlYWs7XG4gICAgfVxuXG4gICAgY2FzZSAnZWxlY3Ryb25pY3MnOiB7XG4gICAgICBpZiAoc2VlZCAlIDIgPT09IDApIHtcbiAgICAgICAgLy8gU21hcnQgc3BlYWtlciBjeWxpbmRlciArIGJveGVkIGdhZGdldFxuICAgICAgICBtQ3lsKHBhcmVudCwgMC4wNjUsIDAuMTcsIHggLSAwLjA2LCB5ICsgMC4wODUsIHosIDB4MjYyYzM0LCAwLjQ1LCAwLjMpO1xuICAgICAgICBtQ3lsKHBhcmVudCwgMC4wNjYsIDAuMDE1LCB4IC0gMC4wNiwgeSArIDAuMTcsIHosIDB4NGNjOWYwLCAwLjIsIDAuMik7XG4gICAgICAgIG1Cb3gocGFyZW50LCAwLjEyLCAwLjE2LCAwLjEsIHggKyAwLjA3LCB5ICsgMC4wOCwgeiwgY29sLCAwLjM1LCAwLjEpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgLy8gRFNMUiBjYW1lcmEgc2lsaG91ZXR0ZVxuICAgICAgICBtQm94KHBhcmVudCwgMC4xNiwgMC4xMSwgMC4wOSwgeCwgeSArIDAuMDU1LCB6LCAweDFlMjQyYiwgMC40LCAwLjQpO1xuICAgICAgICBjb25zdCBsZW5zID0gbUN5bChwYXJlbnQsIDAuMDQyLCAwLjA4LCB4LCB5ICsgMC4wNTUsIHogKyAwLjA2NSwgMHgxMTE1MWEsIDAuMjUsIDAuNik7XG4gICAgICAgIGxlbnMucm90YXRpb24ueCA9IE1hdGguUEkgLyAyO1xuICAgICAgfVxuICAgICAgYnJlYWs7XG4gICAgfVxuXG4gICAgY2FzZSAnYm9va3MnOiB7XG4gICAgICAvLyBSb3cgb2YgNCB2YXJpZWQtaGVpZ2h0IGJvb2tzIHdpdGggcGFnZSBlZGdlc1xuICAgICAgY29uc3QgYm9va1cgPSBNYXRoLm1pbigwLjA0NSwgKGNlbGxXICogMC44MikgLyA0KTtcbiAgICAgIGZvciAobGV0IGIgPSAwOyBiIDwgNDsgYisrKSB7XG4gICAgICAgIGNvbnN0IGJoID0gMC4yMCArICgoc2VlZCArIGIgKiAzKSAlIDQpICogMC4wMjU7XG4gICAgICAgIGNvbnN0IGJ4ID0geCAtIGJvb2tXICogMS42NSArIGIgKiAoYm9va1cgKiAxLjEyKTtcbiAgICAgICAgY29uc3QgYmMgPSBjb2xvcnNbKHNlZWQgKyBiKSAlIGNvbG9ycy5sZW5ndGhdO1xuICAgICAgICBjb25zdCBiayA9IG1Cb3gocGFyZW50LCBib29rVywgYmgsIDAuMTcsIGJ4LCB5ICsgYmggLyAyLCB6LCBiYywgMC42NSk7XG4gICAgICAgIGlmIChiID09PSAzICYmIHNlZWQgJSAzID09PSAwKSB7XG4gICAgICAgICAgYmsucm90YXRpb24ueiA9IC0wLjE0O1xuICAgICAgICAgIGJrLnBvc2l0aW9uLnggKz0gMC4wMjtcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgYnJlYWs7XG4gICAgfVxuXG4gICAgY2FzZSAna2l0Y2hlbndhcmUnOiB7XG4gICAgICBpZiAoc2VlZCAlIDIgPT09IDApIHtcbiAgICAgICAgLy8gU3RhaW5sZXNzIGNvb2tpbmcgcG90IHdpdGggbGlkIGtub2JcbiAgICAgICAgbUN5bChwYXJlbnQsIDAuMDk1LCAwLjExLCB4LCB5ICsgMC4wNTUsIHosIDB4YzJjY2Q0LCAwLjIyLCAwLjg1KTtcbiAgICAgICAgbUN5bChwYXJlbnQsIDAuMTAsIDAuMDE4LCB4LCB5ICsgMC4xMTUsIHosIDB4ZDhlMGU2LCAwLjIsIDAuODUpO1xuICAgICAgICBtU3BoZXJlKHBhcmVudCwgMC4wMiwgMC4wMTgsIDAuMDIsIHgsIHkgKyAwLjEzMiwgeiwgMHgyMjI4MzAsIDAuNCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICAvLyBDZXJhbWljIHBsYXRlIHN0YWNrICsgbXVnXG4gICAgICAgIGZvciAobGV0IHAgPSAwOyBwIDwgMzsgcCsrKSB7XG4gICAgICAgICAgbUN5bChwYXJlbnQsIDAuMDg1LCAwLjAxNiwgeCAtIDAuMDQsIHkgKyAwLjAxICsgcCAqIDAuMDIsIHosIDB4ZmFmOGYyLCAwLjI1KTtcbiAgICAgICAgfVxuICAgICAgICBtQ3lsKHBhcmVudCwgMC4wNDIsIDAuMDksIHggKyAwLjA5LCB5ICsgMC4wNDUsIHosIGNvbCwgMC4zKTtcbiAgICAgIH1cbiAgICAgIGJyZWFrO1xuICAgIH1cblxuICAgIGNhc2UgJ3Nwb3J0cyc6IHtcbiAgICAgIGlmIChzZWVkICUgMiA9PT0gMCkge1xuICAgICAgICAvLyBTcG9ydHMgYmFsbCBvbiBzbWFsbCByaW5nIHN0YW5kXG4gICAgICAgIG1TcGhlcmUocGFyZW50LCAwLjA5NSwgMC4wOTUsIDAuMDk1LCB4LCB5ICsgMC4wOTUsIHosIGNvbCwgMC41NSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICAvLyBGb2xkZWQgamVyc2V5ICsgc3BvcnRzIHdhdGVyIGJvdHRsZVxuICAgICAgICBtQm94KHBhcmVudCwgMC4xNiwgMC4wNiwgMC4xOCwgeCAtIDAuMDQsIHkgKyAwLjAzLCB6LCBjb2wsIDAuNzgpO1xuICAgICAgICBtQ3lsKHBhcmVudCwgMC4wMzYsIDAuMTcsIHggKyAwLjA5LCB5ICsgMC4wODUsIHosIGNvbDIsIDAuMzUpO1xuICAgICAgICBtQ3lsKHBhcmVudCwgMC4wMjUsIDAuMDMsIHggKyAwLjA5LCB5ICsgMC4xOCwgeiwgMHgyMjI2MmIsIDAuNCk7XG4gICAgICB9XG4gICAgICBicmVhaztcbiAgICB9XG5cbiAgICBjYXNlICd0b3lzJzoge1xuICAgICAgY29uc3QgdiA9IHNlZWQgJSAzO1xuICAgICAgaWYgKHYgPT09IDApIHtcbiAgICAgICAgLy8gTWluaSBwbHVzaCBiZWFyXG4gICAgICAgIGFkZFBsdXNoQmVhcihwYXJlbnQsIHgsIHksIHosIGNvbCwgMC40OCk7XG4gICAgICB9IGVsc2UgaWYgKHYgPT09IDEpIHtcbiAgICAgICAgLy8gQ29sb3JmdWwgYm9hcmQgZ2FtZSBib3ggd2l0aCBhcnQgc3RyaXBcbiAgICAgICAgbUJveChwYXJlbnQsIDAuMjQsIDAuMTgsIDAuMDgsIHgsIHkgKyAwLjA5LCB6LCBjb2wsIDAuNDUpO1xuICAgICAgICBtQm94KHBhcmVudCwgMC4xOCwgMC4xMSwgMC4wODYsIHgsIHkgKyAwLjEwLCB6LCBjb2wyLCAwLjQ1KTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIC8vIFN0YWNrZWQgcmFpbmJvdyByaW5ncyB0b3lcbiAgICAgICAgbUN5bChwYXJlbnQsIDAuMDc1LCAwLjAzNSwgeCwgeSArIDAuMDE4LCB6LCAweGZmNTk1ZSwgMC40KTtcbiAgICAgICAgbUN5bChwYXJlbnQsIDAuMDYsIDAuMDM1LCB4LCB5ICsgMC4wNTMsIHosIDB4ZmZjYTNhLCAwLjQpO1xuICAgICAgICBtQ3lsKHBhcmVudCwgMC4wNDUsIDAuMDM1LCB4LCB5ICsgMC4wODgsIHosIDB4OGFjOTI2LCAwLjQpO1xuICAgICAgICBtU3BoZXJlKHBhcmVudCwgMC4wMzUsIDAuMDM1LCAwLjAzNSwgeCwgeSArIDAuMTI1LCB6LCAweDE5ODJjNCwgMC40KTtcbiAgICAgIH1cbiAgICAgIGJyZWFrO1xuICAgIH1cblxuICAgIGNhc2UgJ3BldGZvb2QnOiB7XG4gICAgICAvLyBTdGFuZGluZyBraWJibGUgYmFnIHdpdGggbGFiZWwgJiBjcmltcGVkIHRvcFxuICAgICAgbUJveChwYXJlbnQsIDAuMTksIDAuMjQsIDAuMTEsIHgsIHkgKyAwLjEyLCB6LCBjb2wsIDAuNzIpO1xuICAgICAgbUJveChwYXJlbnQsIDAuMTQsIDAuMTEsIDAuMTE2LCB4LCB5ICsgMC4xMywgeiwgMHhmY2Y2ZTgsIDAuNik7XG4gICAgICBtU3BoZXJlKHBhcmVudCwgMC4wMzUsIDAuMDMsIDAuMDEsIHgsIHkgKyAwLjEzLCB6ICsgMC4wNiwgY29sMiwgMC41KTtcbiAgICAgIGJyZWFrO1xuICAgIH1cblxuICAgIGNhc2UgJ2Zsb3dlcnMnOiB7XG4gICAgICAvLyBGbG9yaXN0IHZhc2Ugd2l0aCBncmVlbiBzdGVtICYgYmxvb21pbmcgZmxvd2VyIGhlYWRcbiAgICAgIG1DeWwocGFyZW50LCAwLjA1NSwgMC4xMywgeCwgeSArIDAuMDY1LCB6LCAweDNiNmI0OCwgMC41KTtcbiAgICAgIG1TcGhlcmUocGFyZW50LCAwLjA4NSwgMC4wNjUsIDAuMDg1LCB4LCB5ICsgMC4xNjUsIHosIGNvbCwgMC42NSk7XG4gICAgICBtU3BoZXJlKHBhcmVudCwgMC4wNSwgMC4wNDUsIDAuMDUsIHggKyAwLjA0NSwgeSArIDAuMTksIHogKyAwLjAyLCBjb2wyLCAwLjY1KTtcbiAgICAgIGJyZWFrO1xuICAgIH1cblxuICAgIGNhc2UgJ21lYXQnOiB7XG4gICAgICAvLyBXaGl0ZSBidXRjaGVyIHRyYXkgd2l0aCBtYXJibGVkIG1lYXQgY3V0ICYgcGFyc2xleSBsZWFmXG4gICAgICBtQm94KHBhcmVudCwgMC4yNCwgMC4wMiwgMC4xOCwgeCwgeSArIDAuMDEsIHosIDB4ZjdmOWZhLCAwLjM1KTtcbiAgICAgIG1TcGhlcmUocGFyZW50LCAwLjA5NSwgMC4wMzIsIDAuMDY1LCB4LCB5ICsgMC4wNDIsIHosIGNvbCwgMC41NSk7XG4gICAgICBtQm94KHBhcmVudCwgMC4xMSwgMC4wMSwgMC4wMTgsIHgsIHkgKyAwLjA2OCwgeiwgMHhmN2U2ZTAsIDAuNSk7XG4gICAgICBtU3BoZXJlKHBhcmVudCwgMC4wMjUsIDAuMDE4LCAwLjAyNSwgeCArIDAuMDc1LCB5ICsgMC4wMzIsIHogKyAwLjA0LCAweDNmOGYzYiwgMC43KTtcbiAgICAgIGJyZWFrO1xuICAgIH1cblxuICAgIGNhc2UgJ2Zpc2gnOiB7XG4gICAgICAvLyBJY2UgdHJheSB3aXRoIHNpbHZlci9zYWxtb24gZmlsbGV0ICYgbGVtb24gc2xpY2VcbiAgICAgIG1Cb3gocGFyZW50LCAwLjI0LCAwLjAyMiwgMC4xOCwgeCwgeSArIDAuMDExLCB6LCAweGRmZjJmYSwgMC4yNSk7XG4gICAgICBtU3BoZXJlKHBhcmVudCwgMC4xMCwgMC4wMjgsIDAuMDU1LCB4IC0gMC4wMSwgeSArIDAuMDQyLCB6LCBjb2wsIDAuMywgMC4yKTtcbiAgICAgIG1DeWwocGFyZW50LCAwLjAyOCwgMC4wMSwgeCArIDAuMDc1LCB5ICsgMC4wMywgeiArIDAuMDQsIDB4ZjdkYjRhLCAwLjQ1KTtcbiAgICAgIGJyZWFrO1xuICAgIH1cblxuICAgIGNhc2UgJ2NhZmVfcGFzdHJ5Jzoge1xuICAgICAgLy8gV2hpdGUgZGVzc2VydCBwbGF0ZSB3aXRoIGNyb2lzc2FudCBvciBmcm9zdGVkIGNha2Ugc2xpY2VcbiAgICAgIG1DeWwocGFyZW50LCAwLjA5NSwgMC4wMTQsIHgsIHkgKyAwLjAwOCwgeiwgMHhmZmZmZmYsIDAuMjUpO1xuICAgICAgaWYgKHNlZWQgJSAyID09PSAwKSB7XG4gICAgICAgIG1DeWwocGFyZW50LCAwLjA2NSwgMC4wODUsIHgsIHkgKyAwLjA1NSwgeiwgY29sLCAwLjU1KTtcbiAgICAgICAgbUN5bChwYXJlbnQsIDAuMDY4LCAwLjAyLCB4LCB5ICsgMC4xMCwgeiwgMHhmZmY4ZjAsIDAuNDUpO1xuICAgICAgICBtU3BoZXJlKHBhcmVudCwgMC4wMTgsIDAuMDE4LCAwLjAxOCwgeCwgeSArIDAuMTIsIHosIDB4ZDkzODQ4LCAwLjM1KTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIG1TcGhlcmUocGFyZW50LCAwLjA3NSwgMC4wMzYsIDAuMDQ1LCB4LCB5ICsgMC4wNDUsIHosIDB4ZDk5NDQyLCAwLjcpO1xuICAgICAgfVxuICAgICAgYnJlYWs7XG4gICAgfVxuICB9XG59XG5cbi8vID09PT09PT09PT09PT09PT09PT09IEhFUk8gSVRFTSBCVUlMREVSUyBGT1IgU1RPUkUgVEFCTEVTICYgRElTUExBWVMgPT09PT09PT09PT09PT09PT09PT1cblxuZXhwb3J0IGZ1bmN0aW9uIGFkZEFydGlzYW5CcmVhZExvYWYocGFyZW50OiBUSFJFRS5PYmplY3QzRCwgeDogbnVtYmVyLCB5OiBudW1iZXIsIHo6IG51bWJlciwgY29sb3IgPSAweGM5ODIzYSk6IHZvaWQge1xuICBtU3BoZXJlKHBhcmVudCwgMC4yMCwgMC4xMSwgMC4xNCwgeCwgeSArIDAuMDk1LCB6LCBjb2xvciwgMC43OCk7XG4gIC8vIEZsb3VyIHNjb3JlIG1hcmtzXG4gIGZvciAoY29uc3Qgb3ggb2YgWy0wLjA3LCAwLjAsIDAuMDddKSB7XG4gICAgY29uc3QgcyA9IG1Cb3gocGFyZW50LCAwLjAyNSwgMC4wMTQsIDAuMTIsIHggKyBveCwgeSArIDAuMTk1LCB6LCAweGYyZGZjMiwgMC45KTtcbiAgICBzLnJvdGF0aW9uLnkgPSAwLjM7XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGFkZEJhZ3VldHRlKHBhcmVudDogVEhSRUUuT2JqZWN0M0QsIHg6IG51bWJlciwgeTogbnVtYmVyLCB6OiBudW1iZXIsIHJvdFkgPSAwKTogdm9pZCB7XG4gIGNvbnN0IGcgPSBuZXcgVEhSRUUuR3JvdXAoKTtcbiAgZy5wb3NpdGlvbi5zZXQoeCwgeSwgeik7XG4gIGcucm90YXRpb24ueSA9IHJvdFk7XG4gIGNvbnN0IGJvZHkgPSBtU3BoZXJlKGcsIDAuMDYsIDAuMDQ4LCAwLjM0LCAwLCAwLjA0OCwgMCwgMHhkNDkyNDIsIDAuNzUpO1xuICBib2R5LmNhc3RTaGFkb3cgPSB0cnVlO1xuICBmb3IgKGxldCBpID0gLTI7IGkgPD0gMjsgaSsrKSB7XG4gICAgY29uc3Qgc2NvcmUgPSBtQm94KGcsIDAuMDYsIDAuMDEyLCAwLjAyNCwgMCwgMC4wOTIsIGkgKiAwLjExLCAweGViYzY4YSwgMC44NSk7XG4gICAgc2NvcmUucm90YXRpb24ueSA9IDAuNDU7XG4gIH1cbiAgcGFyZW50LmFkZChnKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGFkZExheWVyZWRDYWtlKFxuICBwYXJlbnQ6IFRIUkVFLk9iamVjdDNELFxuICB4OiBudW1iZXIsXG4gIHk6IG51bWJlcixcbiAgejogbnVtYmVyLFxuICBmcm9zdGluZ0NvbG9yOiBudW1iZXIsXG4gIGRyaXBDb2xvcjogbnVtYmVyXG4pOiB2b2lkIHtcbiAgLy8gUGVkZXN0YWwgY2FrZSBzdGFuZFxuICBtQ3lsKHBhcmVudCwgMC4yNiwgMC4wMjIsIHgsIHkgKyAwLjAxMiwgeiwgMHhmN2Y1ZjAsIDAuMjUpO1xuICBtQ3lsKHBhcmVudCwgMC4wNSwgMC4wOCwgeCwgeSArIDAuMDUsIHosIDB4ZThlMmQ4LCAwLjMpO1xuICAvLyBCb3R0b20gdGllclxuICBtQ3lsKHBhcmVudCwgMC4yMiwgMC4xNCwgeCwgeSArIDAuMTYsIHosIGZyb3N0aW5nQ29sb3IsIDAuNSk7XG4gIC8vIERyaXAgLyBnbGF6ZSB0b3BcbiAgbUN5bChwYXJlbnQsIDAuMjI1LCAwLjAzLCB4LCB5ICsgMC4yMzUsIHosIGRyaXBDb2xvciwgMC4zKTtcbiAgLy8gVG9wIHRpZXJcbiAgbUN5bChwYXJlbnQsIDAuMTQsIDAuMTAsIHgsIHkgKyAwLjI5LCB6LCBmcm9zdGluZ0NvbG9yLCAwLjUpO1xuICAvLyBCZXJyaWVzIG9uIHRvcFxuICBmb3IgKGxldCBpID0gMDsgaSA8IDU7IGkrKykge1xuICAgIGNvbnN0IGEgPSAoaSAvIDUpICogTWF0aC5QSSAqIDI7XG4gICAgbVNwaGVyZShwYXJlbnQsIDAuMDI0LCAwLjAyNCwgMC4wMjQsIHggKyBNYXRoLmNvcyhhKSAqIDAuMDgsIHkgKyAwLjM1NSwgeiArIE1hdGguc2luKGEpICogMC4wOCwgMHhjOTJhM2UsIDAuMzUpO1xuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBhZGRTY3VscHRlZEZpc2goXG4gIHBhcmVudDogVEhSRUUuT2JqZWN0M0QsXG4gIHg6IG51bWJlcixcbiAgeTogbnVtYmVyLFxuICB6OiBudW1iZXIsXG4gIGNvbG9yID0gMHg4ZWE5YmQsXG4gIHJvdFkgPSAwXG4pOiB2b2lkIHtcbiAgY29uc3QgZyA9IG5ldyBUSFJFRS5Hcm91cCgpO1xuICBnLnBvc2l0aW9uLnNldCh4LCB5LCB6KTtcbiAgZy5yb3RhdGlvbi55ID0gcm90WTtcbiAgLy8gVGFwZXJlZCBmaXNoIGJvZHlcbiAgbVNwaGVyZShnLCAwLjA5LCAwLjA1NSwgMC4yNiwgMCwgMC4wNSwgMCwgY29sb3IsIDAuMjQsIDAuMzUpO1xuICAvLyBUYWlsIGZpblxuICBjb25zdCB0YWlsID0gbUNvbmUoZywgMC4wNzUsIDAuMTQsIDAsIDAuMDUsIC0wLjI5LCBjb2xvciwgMC4zLCAwLjI1KTtcbiAgdGFpbC5yb3RhdGlvbi54ID0gTWF0aC5QSSAvIDI7XG4gIHRhaWwuc2NhbGUuc2V0KDAuMTQsIDAuMTQsIDAuMDMpO1xuICAvLyBFeWVcbiAgbVNwaGVyZShnLCAwLjAxNiwgMC4wMTYsIDAuMDE2LCAwLjA2LCAwLjA2NSwgMC4xNywgMHgxMTE1MWEsIDAuMik7XG4gIG1TcGhlcmUoZywgMC4wMTYsIDAuMDE2LCAwLjAxNiwgLTAuMDYsIDAuMDY1LCAwLjE3LCAweDExMTUxYSwgMC4yKTtcbiAgcGFyZW50LmFkZChnKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGFkZENoZWVzZVdoZWVsV2l0aFdlZGdlKFxuICBwYXJlbnQ6IFRIUkVFLk9iamVjdDNELFxuICB4OiBudW1iZXIsXG4gIHk6IG51bWJlcixcbiAgejogbnVtYmVyLFxuICByYWRpdXM6IG51bWJlcixcbiAgaGVpZ2h0OiBudW1iZXIsXG4gIHJpbmRDb2xvcjogbnVtYmVyLFxuICBwYXN0ZUNvbG9yOiBudW1iZXJcbik6IHZvaWQge1xuICAvLyBNYWluIHdheC1jb2F0ZWQgY2hlZXNlIHdoZWVsXG4gIG1DeWwocGFyZW50LCByYWRpdXMsIGhlaWdodCwgeCwgeSArIGhlaWdodCAvIDIsIHosIHJpbmRDb2xvciwgMC41KTtcbiAgLy8gVG9wIGNyZWFteSBmYWNlXG4gIG1DeWwocGFyZW50LCByYWRpdXMgKiAwLjk0LCAwLjAxMiwgeCwgeSArIGhlaWdodCArIDAuMDA0LCB6LCBwYXN0ZUNvbG9yLCAwLjQ1KTtcbiAgLy8gU2VwYXJhdGUgdHJpYW5ndWxhciBjaGVlc2Ugd2VkZ2UgYmVzaWRlIGl0XG4gIGNvbnN0IHdlZGdlID0gbUNvbmUocGFyZW50LCByYWRpdXMgKiAwLjQ4LCBoZWlnaHQgKiAwLjg1LCB4ICsgcmFkaXVzICsgMC4xMiwgeSArIGhlaWdodCAqIDAuNDIsIHogKyAwLjA4LCBwYXN0ZUNvbG9yLCAwLjUpO1xuICB3ZWRnZS5zY2FsZS5zZXQocmFkaXVzICogMC44LCBoZWlnaHQgKiAwLjg1LCByYWRpdXMgKiAwLjUpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYWRkUHJvZHVjZUNyYXRlKFxuICBwYXJlbnQ6IFRIUkVFLk9iamVjdDNELFxuICB4OiBudW1iZXIsXG4gIHk6IG51bWJlcixcbiAgejogbnVtYmVyLFxuICBmcnVpdENvbG9yOiBudW1iZXIsXG4gIGtpbmQ6ICdhcHBsZXMnIHwgJ29yYW5nZXMnIHwgJ2JhbmFuYXMnIHwgJ2VnZ3BsYW50cycgfCAnY2Fycm90cycgfCAnY2FiYmFnZXMnXG4pOiB2b2lkIHtcbiAgY29uc3QgZyA9IG5ldyBUSFJFRS5Hcm91cCgpO1xuICBnLnBvc2l0aW9uLnNldCh4LCB5LCB6KTtcbiAgLy8gV29vZGVuIHNsYXQgY3JhdGVcbiAgbUJveChnLCAwLjcyLCAwLjIsIDEuMzgsIDAsIDAuMSwgMCwgMHg5YzZlM2QsIDAuODUpO1xuICBtQm94KGcsIDAuNjYsIDAuMTIsIDEuMzAsIDAsIDAuMTUsIDAsIDB4NWM0MDI0LCAwLjkpO1xuXG4gIGZvciAobGV0IHJvdyA9IC0yOyByb3cgPD0gMjsgcm93KyspIHtcbiAgICBmb3IgKGxldCBjb2wgPSAtMTsgY29sIDw9IDE7IGNvbCsrKSB7XG4gICAgICBjb25zdCBmeCA9IGNvbCAqIDAuMTk7XG4gICAgICBjb25zdCBmeiA9IHJvdyAqIDAuMjQ7XG4gICAgICBpZiAoa2luZCA9PT0gJ2JhbmFuYXMnKSB7XG4gICAgICAgIGNvbnN0IGIgPSBtU3BoZXJlKGcsIDAuMDQ1LCAwLjA0LCAwLjEyLCBmeCwgMC4yNCwgZnosIDB4ZjdkODNiLCAwLjUpO1xuICAgICAgICBiLnJvdGF0aW9uLnkgPSAocm93ICsgY29sKSAqIDAuNDtcbiAgICAgIH0gZWxzZSBpZiAoa2luZCA9PT0gJ2NhcnJvdHMnKSB7XG4gICAgICAgIGNvbnN0IGMgPSBtQ29uZShnLCAwLjA0LCAwLjIsIGZ4LCAwLjI0LCBmeiwgMHhmMjdiMjQsIDAuNTUpO1xuICAgICAgICBjLnJvdGF0aW9uLnggPSBNYXRoLlBJIC8gMjtcbiAgICAgICAgbVNwaGVyZShnLCAwLjAzNSwgMC4wMjUsIDAuMDQsIGZ4LCAwLjI0LCBmeiAtIDAuMTEsIDB4NDU5NDM2LCAwLjcpO1xuICAgICAgfSBlbHNlIGlmIChraW5kID09PSAnZWdncGxhbnRzJykge1xuICAgICAgICBjb25zdCBlID0gbVNwaGVyZShnLCAwLjA2NSwgMC4wNiwgMC4xMSwgZngsIDAuMjQsIGZ6LCAweDVlMjg3NSwgMC4zNSk7XG4gICAgICAgIGUucm90YXRpb24ueSA9IDAuMjtcbiAgICAgICAgbUN5bChnLCAwLjAyNSwgMC4wNCwgZngsIDAuMjYsIGZ6IC0gMC4wOSwgMHgzYjdhMmMsIDAuNik7XG4gICAgICB9IGVsc2UgaWYgKGtpbmQgPT09ICdjYWJiYWdlcycpIHtcbiAgICAgICAgbVNwaGVyZShnLCAwLjA5NSwgMC4wODUsIDAuMDk1LCBmeCwgMC4yNiwgZnosIGZydWl0Q29sb3IsIDAuNzIpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgbVNwaGVyZShnLCAwLjA3NSwgMC4wNywgMC4wNzUsIGZ4LCAwLjI1LCBmeiwgZnJ1aXRDb2xvciwgMC40Mik7XG4gICAgICAgIGlmIChraW5kID09PSAnYXBwbGVzJykge1xuICAgICAgICAgIG1DeWwoZywgMC4wMDgsIDAuMDMsIGZ4LCAwLjMyLCBmeiwgMHg0YTMxMTgsIDAuOCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH1cbiAgcGFyZW50LmFkZChnKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGFkZFNob2VQYWlyKFxuICBwYXJlbnQ6IFRIUkVFLk9iamVjdDNELFxuICB4OiBudW1iZXIsXG4gIHk6IG51bWJlcixcbiAgejogbnVtYmVyLFxuICBjb2xvcjogbnVtYmVyLFxuICBzY2FsZSA9IDFcbik6IHZvaWQge1xuICBjb25zdCBnID0gbmV3IFRIUkVFLkdyb3VwKCk7XG4gIGcucG9zaXRpb24uc2V0KHgsIHksIHopO1xuICBnLnNjYWxlLnNldFNjYWxhcihzY2FsZSk7XG5cbiAgZm9yIChjb25zdCBzeCBvZiBbLTAuMDc1LCAwLjA3NV0pIHtcbiAgICAvLyBXaGl0ZSBydWJiZXIgc29sZVxuICAgIG1Cb3goZywgMC4wOTUsIDAuMDI4LCAwLjI1LCBzeCwgMC4wMTQsIDAsIDB4ZjVmNWY1LCAwLjU1KTtcbiAgICAvLyBTaG9lIHVwcGVyIC8gaGVlbFxuICAgIG1Cb3goZywgMC4wODgsIDAuMDg1LCAwLjE1LCBzeCwgMC4wNjgsIC0wLjA0LCBjb2xvciwgMC41KTtcbiAgICAvLyBSb3VuZGVkIHRvZSBib3hcbiAgICBtU3BoZXJlKGcsIDAuMDQ0LCAwLjAzNiwgMC4wNzUsIHN4LCAwLjA0OCwgMC4wNiwgY29sb3IsIDAuNDgpO1xuICAgIC8vIExhY2VzIHN0cmlwXG4gICAgbUJveChnLCAwLjA0OCwgMC4wMTIsIDAuMDY1LCBzeCwgMC4wOTgsIDAuMDE1LCAweGZmZmZmZiwgMC42KTtcbiAgfVxuICBwYXJlbnQuYWRkKGcpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYWRkSGFuZ2luZ0dhcm1lbnQoXG4gIHBhcmVudDogVEhSRUUuT2JqZWN0M0QsXG4gIHg6IG51bWJlcixcbiAgYmFyWTogbnVtYmVyLFxuICB6OiBudW1iZXIsXG4gIGNvbG9yOiBudW1iZXIsXG4gIGlzRHJlc3MgPSBmYWxzZVxuKTogdm9pZCB7XG4gIC8vIFdpcmUgaGFuZ2VyIGhvb2tcbiAgbUN5bChwYXJlbnQsIDAuMDA4LCAwLjA4LCB4LCBiYXJZIC0gMC4wNCwgeiwgMHhiOGMwYzgsIDAuMjUsIDAuOCk7XG4gIC8vIFNob3VsZGVyc1xuICBtQm94KHBhcmVudCwgMC4xMSwgMC4wNSwgMC40MiwgeCwgYmFyWSAtIDAuMTAsIHosIGNvbG9yLCAwLjc4KTtcbiAgLy8gVG9yc28gLyBib2R5XG4gIGNvbnN0IGggPSBpc0RyZXNzID8gMC45MiA6IDAuNjY7XG4gIG1Cb3gocGFyZW50LCAwLjEwLCBoLCAwLjM0LCB4LCBiYXJZIC0gMC4xMiAtIGggLyAyLCB6LCBjb2xvciwgMC44KTtcbiAgLy8gU2xlZXZlc1xuICBtQm94KHBhcmVudCwgMC4wOSwgMC40NiwgMC4wOCwgeCwgYmFyWSAtIDAuMzQsIHogLSAwLjIwLCBjb2xvciwgMC44KTtcbiAgbUJveChwYXJlbnQsIDAuMDksIDAuNDYsIDAuMDgsIHgsIGJhclkgLSAwLjM0LCB6ICsgMC4yMCwgY29sb3IsIDAuOCk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBhZGREZXRhaWxlZE1hbm5lcXVpbihcbiAgcGFyZW50OiBUSFJFRS5PYmplY3QzRCxcbiAgbHg6IG51bWJlcixcbiAgbHo6IG51bWJlcixcbiAgdG9wQ29sb3I6IG51bWJlcixcbiAgYm90dG9tQ29sb3I6IG51bWJlclxuKTogdm9pZCB7XG4gIGNvbnN0IGcgPSBuZXcgVEhSRUUuR3JvdXAoKTtcbiAgZy5wb3NpdGlvbi5zZXQobHgsIDAsIGx6KTtcbiAgLy8gTWFyYmxlIGRpc3BsYXkgcGVkZXN0YWwgd2l0aCBicmFzcyByaW5nXG4gIG1DeWwoZywgMC40NCwgMC4yMiwgMCwgMC4xMSwgMCwgMHhmMmVmZTksIDAuMyk7XG4gIG1DeWwoZywgMC40NSwgMC4wMywgMCwgMC4yMiwgMCwgMHhjNGE0NmEsIDAuMywgMC43KTtcbiAgLy8gTGVnc1xuICBtQ3lsKGcsIDAuMDU1LCAwLjcyLCAtMC4wOSwgMC41OCwgMCwgYm90dG9tQ29sb3IsIDAuNzIpO1xuICBtQ3lsKGcsIDAuMDU1LCAwLjcyLCAwLjA5LCAwLjU4LCAwLCBib3R0b21Db2xvciwgMC43Mik7XG4gIC8vIFdhaXN0IC8gc2tpcnQgb3IgcGFudHMgcGVsdmlzXG4gIG1DeWwoZywgMC4xNiwgMC4yMiwgMCwgMC45OCwgMCwgYm90dG9tQ29sb3IsIDAuNzIpO1xuICAvLyBTY3VscHRlZCBqYWNrZXQgLyBkcmVzcyB0b3Jzb1xuICBtQ3lsKGcsIDAuMTcsIDAuNDgsIDAsIDEuMzIsIDAsIHRvcENvbG9yLCAwLjY4KTtcbiAgLy8gU2hvdWxkZXJzICYgYXJtc1xuICBtU3BoZXJlKGcsIDAuMjIsIDAuMDgsIDAuMTIsIDAsIDEuNTIsIDAsIHRvcENvbG9yLCAwLjY4KTtcbiAgbUN5bChnLCAwLjA0NSwgMC40OCwgLTAuMjIsIDEuMjgsIDAsIHRvcENvbG9yLCAwLjY4KTtcbiAgbUN5bChnLCAwLjA0NSwgMC40OCwgMC4yMiwgMS4yOCwgMCwgdG9wQ29sb3IsIDAuNjgpO1xuICAvLyBOZWNrICYgc3R5bGl6ZWQgbWF0dGUgaGVhZFxuICBtQ3lsKGcsIDAuMDQ4LCAwLjEsIDAsIDEuNjEsIDAsIDB4ZThkZmQ1LCAwLjQ1KTtcbiAgbVNwaGVyZShnLCAwLjEwNSwgMC4xMjUsIDAuMTEsIDAsIDEuNzcsIDAsIDB4ZThkZmQ1LCAwLjQpO1xuICBwYXJlbnQuYWRkKGcpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYWRkUGVyZnVtZUZsYWNvbihcbiAgcGFyZW50OiBUSFJFRS5PYmplY3QzRCxcbiAgeDogbnVtYmVyLFxuICB5OiBudW1iZXIsXG4gIHo6IG51bWJlcixcbiAgbGlxdWlkQ29sb3I6IG51bWJlcixcbiAgc2NhbGUgPSAxXG4pOiB2b2lkIHtcbiAgY29uc3QgZyA9IG5ldyBUSFJFRS5Hcm91cCgpO1xuICBnLnBvc2l0aW9uLnNldCh4LCB5LCB6KTtcbiAgZy5zY2FsZS5zZXRTY2FsYXIoc2NhbGUpO1xuICAvLyBHbGFzcyBiYXNlXG4gIG1Cb3goZywgMC4xMSwgMC4xNCwgMC4wNzUsIDAsIDAuMDcsIDAsIGxpcXVpZENvbG9yLCAwLjE0LCAwLjE1KTtcbiAgLy8gR29sZCBsYWJlbFxuICBtQm94KGcsIDAuMDc1LCAwLjA1NSwgMC4wOCwgMCwgMC4wNzUsIDAsIDB4ZmNmOWYwLCAwLjQpO1xuICAvLyBHb2xkIGNvbGxhciAmIGZhY2V0ZWQgY2FwXG4gIG1DeWwoZywgMC4wMiwgMC4wMywgMCwgMC4xNTUsIDAsIDB4ZDRhZjM3LCAwLjIyLCAwLjgyKTtcbiAgbVNwaGVyZShnLCAwLjAzMiwgMC4wMzIsIDAuMDMyLCAwLCAwLjE5NSwgMCwgMHhlOGM0N2EsIDAuMiwgMC43NSk7XG4gIHBhcmVudC5hZGQoZyk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBhZGRMYXB0b3BQcm9wKFxuICBwYXJlbnQ6IFRIUkVFLk9iamVjdDNELFxuICB4OiBudW1iZXIsXG4gIHk6IG51bWJlcixcbiAgejogbnVtYmVyLFxuICBzY3JlZW5Db2xvciA9IDB4M2ViOGU4XG4pOiB2b2lkIHtcbiAgLy8gQWx1bWludW0gYmFzZSArIGRhcmsga2V5Ym9hcmQgaW5zZXRcbiAgbUJveChwYXJlbnQsIDAuNTIsIDAuMDIyLCAwLjM2LCB4LCB5ICsgMC4wMTEsIHogKyAwLjEyLCAweGMyY2JkNCwgMC4yOCwgMC43NSk7XG4gIG1Cb3gocGFyZW50LCAwLjQ0LCAwLjAwOCwgMC4xOCwgeCwgeSArIDAuMDI1LCB6ICsgMC4wOCwgMHgyMjI4MzEsIDAuNik7XG4gIC8vIEFuZ2xlZCBsaWQgJiBnbG93aW5nIGRpc3BsYXlcbiAgY29uc3QgbGlkID0gbmV3IFRIUkVFLkdyb3VwKCk7XG4gIGxpZC5wb3NpdGlvbi5zZXQoeCwgeSArIDAuMDIsIHogLSAwLjA1KTtcbiAgbGlkLnJvdGF0aW9uLnggPSAtMC4yMjtcbiAgbUJveChsaWQsIDAuNTIsIDAuMzQsIDAuMDE4LCAwLCAwLjE3LCAwLCAweDI2MmQzOCwgMC4yOCwgMC42NSk7XG4gIG1Cb3gobGlkLCAwLjQ3LCAwLjI5LCAwLjAwOCwgMCwgMC4xNywgMC4wMTEsIHNjcmVlbkNvbG9yLCAwLjE4LCAwLjEpO1xuICBwYXJlbnQuYWRkKGxpZCk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBhZGRTbWFydHBob25lU3RhbmQoXG4gIHBhcmVudDogVEhSRUUuT2JqZWN0M0QsXG4gIHg6IG51bWJlcixcbiAgeTogbnVtYmVyLFxuICB6OiBudW1iZXIsXG4gIHNjcmVlbkNvbG9yID0gMHg0Y2M5ZjBcbik6IHZvaWQge1xuICAvLyBBbmdsZWQgYWNyeWxpYyBzdGFuZFxuICBtQm94KHBhcmVudCwgMC4xMiwgMC4wNiwgMC4xMiwgeCwgeSArIDAuMDMsIHogLSAwLjAzLCAweGU0ZWRmNSwgMC4yLCAwLjEpO1xuICBjb25zdCBwaG9uZSA9IG5ldyBUSFJFRS5Hcm91cCgpO1xuICBwaG9uZS5wb3NpdGlvbi5zZXQoeCwgeSArIDAuMDksIHopO1xuICBwaG9uZS5yb3RhdGlvbi54ID0gLTAuNDU7XG4gIG1Cb3gocGhvbmUsIDAuMTMsIDAuMjQsIDAuMDE4LCAwLCAwLCAwLCAweDFiMjAyOCwgMC4yLCAwLjYpO1xuICBtQm94KHBob25lLCAwLjExNSwgMC4yMTUsIDAuMDA2LCAwLCAwLCAwLjAxMSwgc2NyZWVuQ29sb3IsIDAuMTUsIDAuMSk7XG4gIHBhcmVudC5hZGQocGhvbmUpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYWRkRGV0YWlsZWRCaWN5Y2xlKFxuICBwYXJlbnQ6IFRIUkVFLk9iamVjdDNELFxuICB4OiBudW1iZXIsXG4gIHo6IG51bWJlcixcbiAgZnJhbWVDb2xvcjogbnVtYmVyXG4pOiB2b2lkIHtcbiAgY29uc3QgZyA9IG5ldyBUSFJFRS5Hcm91cCgpO1xuICBnLnBvc2l0aW9uLnNldCh4LCAwLCB6KTtcblxuICAvLyBEaXNwbGF5IGZsb29yIHN0YW5kXG4gIG1Cb3goZywgMC4zNCwgMC4wNSwgMS40NSwgMCwgMC4wMjUsIDAsIDB4M2I0NDRmLCAwLjUsIDAuNSk7XG5cbiAgLy8gRnJvbnQgJiByZWFyIHRpcmVzICh0b3J1cyByaW5ncyArIGh1YnMpXG4gIGZvciAoY29uc3Qgd3ogb2YgWy0wLjU2LCAwLjU2XSkge1xuICAgIGNvbnN0IHRpcmUgPSBtVG9ydXMoZywgMC4zNCwgMCwgMC4zOCwgd3osIDB4MWUyMjI4LCAwLjgsIDAuMSk7XG4gICAgdGlyZS5yb3RhdGlvbi55ID0gTWF0aC5QSSAvIDI7XG4gICAgY29uc3QgcmltID0gbVRvcnVzKGcsIDAuMjksIDAsIDAuMzgsIHd6LCAweGMyY2JkNCwgMC4zLCAwLjgpO1xuICAgIHJpbS5yb3RhdGlvbi55ID0gTWF0aC5QSSAvIDI7XG4gICAgY29uc3QgaHViID0gbUN5bChnLCAwLjA0LCAwLjEsIDAsIDAuMzgsIHd6LCAweDhhOTVhMCwgMC4zLCAwLjgpO1xuICAgIGh1Yi5yb3RhdGlvbi56ID0gTWF0aC5QSSAvIDI7XG4gIH1cblxuICAvLyBEaWFtb25kIGZyYW1lIHR1YmVzXG4gIGNvbnN0IHRvcFR1YmUgPSBtQ3lsKGcsIDAuMDIyLCAwLjY4LCAwLCAwLjgyLCAwLjA2LCBmcmFtZUNvbG9yLCAwLjMyLCAwLjU1KTtcbiAgdG9wVHViZS5yb3RhdGlvbi54ID0gTWF0aC5QSSAvIDI7XG4gIGNvbnN0IGRvd25UdWJlID0gbUN5bChnLCAwLjAyNCwgMC43MiwgMCwgMC41OCwgMC4xMiwgZnJhbWVDb2xvciwgMC4zMiwgMC41NSk7XG4gIGRvd25UdWJlLnJvdGF0aW9uLnggPSAwLjg1O1xuICBjb25zdCBzZWF0VHViZSA9IG1DeWwoZywgMC4wMjIsIDAuNjIsIDAsIDAuNjUsIC0wLjE4LCBmcmFtZUNvbG9yLCAwLjMyLCAwLjU1KTtcbiAgc2VhdFR1YmUucm90YXRpb24ueCA9IC0wLjI1O1xuICBjb25zdCBmb3JrID0gbUN5bChnLCAwLjAyLCAwLjY2LCAwLCAwLjY4LCAwLjQ4LCBmcmFtZUNvbG9yLCAwLjMyLCAwLjU1KTtcbiAgZm9yay5yb3RhdGlvbi54ID0gLTAuMzI7XG5cbiAgLy8gU2FkZGxlICYgaGFuZGxlYmFyc1xuICBtQm94KGcsIDAuMTMsIDAuMDUsIDAuMjQsIDAsIDAuOTgsIC0wLjI0LCAweDIyMjYyYiwgMC43KTtcbiAgY29uc3QgaGJhciA9IG1DeWwoZywgMC4wMTgsIDAuNjIsIDAsIDEuMDIsIDAuMzgsIDB4MjIyNjJiLCAwLjM1LCAwLjYpO1xuICBoYmFyLnJvdGF0aW9uLnogPSBNYXRoLlBJIC8gMjtcblxuICBwYXJlbnQuYWRkKGcpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYWRkUGx1c2hCZWFyKFxuICBwYXJlbnQ6IFRIUkVFLk9iamVjdDNELFxuICB4OiBudW1iZXIsXG4gIHk6IG51bWJlcixcbiAgejogbnVtYmVyLFxuICBmdXJDb2xvciA9IDB4YjU3YTRhLFxuICBzY2FsZSA9IDFcbik6IHZvaWQge1xuICBjb25zdCBnID0gbmV3IFRIUkVFLkdyb3VwKCk7XG4gIGcucG9zaXRpb24uc2V0KHgsIHksIHopO1xuICBnLnNjYWxlLnNldFNjYWxhcihzY2FsZSk7XG5cbiAgLy8gQ2h1YmJ5IHNpdHRpbmcgdG9yc29cbiAgbVNwaGVyZShnLCAwLjE2LCAwLjE4LCAwLjE0LCAwLCAwLjE4LCAwLCBmdXJDb2xvciwgMC45KTtcbiAgLy8gQmVsbHkgcGF0Y2hcbiAgbVNwaGVyZShnLCAwLjEwLCAwLjEyLCAwLjA1LCAwLCAwLjE3LCAwLjExLCAweGU4Y2ZiNCwgMC45KTtcbiAgLy8gSGVhZCAmIGVhcnNcbiAgbVNwaGVyZShnLCAwLjE0LCAwLjEzLCAwLjEzLCAwLCAwLjQyLCAwLCBmdXJDb2xvciwgMC45KTtcbiAgbVNwaGVyZShnLCAwLjA1LCAwLjA1LCAwLjAzNSwgLTAuMTEsIDAuNTMsIDAsIGZ1ckNvbG9yLCAwLjkpO1xuICBtU3BoZXJlKGcsIDAuMDUsIDAuMDUsIDAuMDM1LCAwLjExLCAwLjUzLCAwLCBmdXJDb2xvciwgMC45KTtcbiAgLy8gU25vdXQgJiBub3NlXG4gIG1TcGhlcmUoZywgMC4wNTUsIDAuMDQ1LCAwLjA1LCAwLCAwLjM5LCAwLjExLCAweGU4Y2ZiNCwgMC44NSk7XG4gIG1TcGhlcmUoZywgMC4wMiwgMC4wMTYsIDAuMDE2LCAwLCAwLjQxLCAwLjE1NSwgMHgyMjFhMTQsIDAuMyk7XG4gIC8vIEFybXMgJiBsZWdzXG4gIG1TcGhlcmUoZywgMC4wNTUsIDAuMDU1LCAwLjExLCAtMC4xNywgMC4yNCwgMC4wNiwgZnVyQ29sb3IsIDAuOSk7XG4gIG1TcGhlcmUoZywgMC4wNTUsIDAuMDU1LCAwLjExLCAwLjE3LCAwLjI0LCAwLjA2LCBmdXJDb2xvciwgMC45KTtcbiAgbVNwaGVyZShnLCAwLjA2NSwgMC4wNTUsIDAuMTIsIC0wLjEwLCAwLjA2LCAwLjEyLCBmdXJDb2xvciwgMC45KTtcbiAgbVNwaGVyZShnLCAwLjA2NSwgMC4wNTUsIDAuMTIsIDAuMTAsIDAuMDYsIDAuMTIsIGZ1ckNvbG9yLCAwLjkpO1xuXG4gIHBhcmVudC5hZGQoZyk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBhZGRUb3lUcnVjayhwYXJlbnQ6IFRIUkVFLk9iamVjdDNELCB4OiBudW1iZXIsIHk6IG51bWJlciwgejogbnVtYmVyLCBjb2xvciA9IDB4ZmZjYTNhKTogdm9pZCB7XG4gIGNvbnN0IGcgPSBuZXcgVEhSRUUuR3JvdXAoKTtcbiAgZy5wb3NpdGlvbi5zZXQoeCwgeSwgeik7XG4gIC8vIENoYXNzaXMgJiBkdW1wIGJlZFxuICBtQm94KGcsIDAuMzIsIDAuMDgsIDAuNTIsIDAsIDAuMTEsIDAsIDB4MmIzMTNhLCAwLjUpO1xuICBtQm94KGcsIDAuMzAsIDAuMTgsIDAuMzIsIDAsIDAuMjQsIC0wLjA4LCBjb2xvciwgMC40KTtcbiAgLy8gQ2FiXG4gIG1Cb3goZywgMC4yOCwgMC4yMCwgMC4xOCwgMCwgMC4yNCwgMC4xNiwgMHhlODQ4MzgsIDAuNCk7XG4gIG1Cb3goZywgMC4yNCwgMC4wOSwgMC4xOSwgMCwgMC4yNywgMC4xNiwgMHg4Y2Q2ZjUsIDAuMik7XG4gIC8vIDQgd2hlZWxzXG4gIGZvciAoY29uc3Qgd3ggb2YgWy0wLjE3LCAwLjE3XSkge1xuICAgIGZvciAoY29uc3Qgd3ogb2YgWy0wLjE1LCAwLjE1XSkge1xuICAgICAgY29uc3QgdyA9IG1DeWwoZywgMC4wNzUsIDAuMDUsIHd4LCAwLjA3NSwgd3osIDB4MWMyMDI2LCAwLjc1KTtcbiAgICAgIHcucm90YXRpb24ueiA9IE1hdGguUEkgLyAyO1xuICAgIH1cbiAgfVxuICBwYXJlbnQuYWRkKGcpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYWRkRmxvd2VyQm91cXVldChcbiAgcGFyZW50OiBUSFJFRS5PYmplY3QzRCxcbiAgeDogbnVtYmVyLFxuICB5OiBudW1iZXIsXG4gIHo6IG51bWJlcixcbiAgcHJpbWFyeUNvbG9yOiBudW1iZXIsXG4gIGFjY2VudENvbG9yOiBudW1iZXJcbik6IHZvaWQge1xuICBjb25zdCBnID0gbmV3IFRIUkVFLkdyb3VwKCk7XG4gIGcucG9zaXRpb24uc2V0KHgsIHksIHopO1xuICAvLyBDZXJhbWljL3ppbmMgZmxvcmlzdCB2YXNlXG4gIG1DeWwoZywgMC4xMiwgMC4yNiwgMCwgMC4xMywgMCwgMHhkY2U0ZTAsIDAuNDIsIDAuMTUpO1xuICAvLyBHcmVlbiBsZWFmeSBjb2xsYXJcbiAgbVNwaGVyZShnLCAwLjE5LCAwLjEwLCAwLjE5LCAwLCAwLjI5LCAwLCAweDNiN2Q0MiwgMC43NSk7XG4gIC8vIE11bHRpLWJsb3Nzb20gZmxvd2VyIGNsdXN0ZXJcbiAgY29uc3Qgb2Zmc2V0czogQXJyYXk8W251bWJlciwgbnVtYmVyLCBudW1iZXIsIG51bWJlcl0+ID0gW1xuICAgIFswLCAwLjM5LCAwLCBwcmltYXJ5Q29sb3JdLFxuICAgIFstMC4xMCwgMC4zNSwgMC4wNywgcHJpbWFyeUNvbG9yXSxcbiAgICBbMC4xMCwgMC4zNiwgMC4wNiwgYWNjZW50Q29sb3JdLFxuICAgIFstMC4wOCwgMC4zNCwgLTAuMDksIGFjY2VudENvbG9yXSxcbiAgICBbMC4wOSwgMC4zNSwgLTAuMDgsIHByaW1hcnlDb2xvcl0sXG4gICAgWzAuMCwgMC4zMywgMC4xMiwgcHJpbWFyeUNvbG9yXSxcbiAgXTtcbiAgZm9yIChjb25zdCBbb3gsIG95LCBveiwgY10gb2Ygb2Zmc2V0cykge1xuICAgIG1TcGhlcmUoZywgMC4wNjUsIDAuMDU4LCAwLjA2NSwgb3gsIG95LCBveiwgYywgMC42KTtcbiAgfVxuICBwYXJlbnQuYWRkKGcpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYWRkQ29mZmVlVGFibGVTZXR0aW5nKHBhcmVudDogVEhSRUUuT2JqZWN0M0QsIHg6IG51bWJlciwgeTogbnVtYmVyLCB6OiBudW1iZXIpOiB2b2lkIHtcbiAgLy8gVHdvIHdoaXRlIGNvZmZlZSBjdXBzIG9uIHNhdWNlcnMgKyBzbWFsbCBjZW50ZXJwaWVjZSBidWQgdmFzZVxuICBmb3IgKGNvbnN0IG94IG9mIFstMC4zMiwgMC4zMl0pIHtcbiAgICBtQ3lsKHBhcmVudCwgMC4wOSwgMC4wMTIsIHggKyBveCwgeSArIDAuMDA4LCB6LCAweGZhZmFmYSwgMC4yNSk7XG4gICAgbUN5bChwYXJlbnQsIDAuMDUsIDAuMDc1LCB4ICsgb3gsIHkgKyAwLjA0OCwgeiwgMHhmZmZmZmYsIDAuMjUpO1xuICAgIG1DeWwocGFyZW50LCAwLjA0NCwgMC4wMSwgeCArIG94LCB5ICsgMC4wODIsIHosIDB4NWMzNjFlLCAwLjM1KTtcbiAgfVxuICAvLyBTbWFsbCB0YWJsZSBmbG93ZXIgdmFzZVxuICBtQ3lsKHBhcmVudCwgMC4wMzUsIDAuMTIsIHgsIHkgKyAwLjA2LCB6IC0gMC4xMiwgMHhkOWU4ZWYsIDAuMiwgMC4xKTtcbiAgbVNwaGVyZShwYXJlbnQsIDAuMDUsIDAuMDQ1LCAwLjA1LCB4LCB5ICsgMC4xNDUsIHogLSAwLjEyLCAweGU4NWQ3NSwgMC42KTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGFkZENvb2tpbmdQb3QocGFyZW50OiBUSFJFRS5PYmplY3QzRCwgeDogbnVtYmVyLCB5OiBudW1iZXIsIHo6IG51bWJlciwgY29sb3IgPSAweGMyY2NkNCk6IHZvaWQge1xuICBtQ3lsKHBhcmVudCwgMC4xOCwgMC4yMiwgeCwgeSArIDAuMTEsIHosIGNvbG9yLCAwLjIyLCAwLjgpO1xuICBtQ3lsKHBhcmVudCwgMC4xOSwgMC4wMjUsIHgsIHkgKyAwLjIzLCB6LCAweGRiZTNlOCwgMC4yLCAwLjg1KTtcbiAgbVNwaGVyZShwYXJlbnQsIDAuMDMsIDAuMDI1LCAwLjAzLCB4LCB5ICsgMC4yNiwgeiwgMHgyMjI4MzAsIDAuNCk7XG4gIC8vIFNpZGUgaGFuZGxlc1xuICBtQm94KHBhcmVudCwgMC4wNiwgMC4wMjUsIDAuMDgsIHggLSAwLjIwLCB5ICsgMC4xNywgeiwgMHgyMjI4MzAsIDAuNDUpO1xuICBtQm94KHBhcmVudCwgMC4wNiwgMC4wMjUsIDAuMDgsIHggKyAwLjIwLCB5ICsgMC4xNywgeiwgMHgyMjI4MzAsIDAuNDUpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYWRkQ2F0VHJlZShwYXJlbnQ6IFRIUkVFLk9iamVjdDNELCB4OiBudW1iZXIsIHo6IG51bWJlcik6IHZvaWQge1xuICBjb25zdCBnID0gbmV3IFRIUkVFLkdyb3VwKCk7XG4gIGcucG9zaXRpb24uc2V0KHgsIDAsIHopO1xuICAvLyBQbHVzaCBiYXNlXG4gIG1Cb3goZywgMC44NSwgMC4wOCwgMC44NSwgMCwgMC4wNCwgMCwgMHhkOWM3YjAsIDAuOSk7XG4gIC8vIFNpc2FsIHNjcmF0Y2hpbmcgcG9zdHNcbiAgbUN5bChnLCAwLjA2LCAwLjg1LCAtMC4yMiwgMC40NiwgLTAuMiwgMHhjN2EzNzMsIDAuOTIpO1xuICBtQ3lsKGcsIDAuMDYsIDEuMzUsIDAuMiwgMC43MSwgMC4xOCwgMHhjN2EzNzMsIDAuOTIpO1xuICAvLyBNaWQgY3ViYnkgYm94XG4gIG1Cb3goZywgMC41MiwgMC4zOCwgMC40OCwgLTAuMiwgMC45MiwgLTAuMTgsIDB4YzliNDlhLCAwLjkpO1xuICBtQm94KGcsIDAuMjQsIDAuMjQsIDAuMDQsIC0wLjIsIDAuOTAsIDAuMDYsIDB4M2IzMDI2LCAwLjk1KTtcbiAgLy8gVG9wIHBlcmNoXG4gIG1DeWwoZywgMC4yOCwgMC4wOCwgMC4yLCAxLjQwLCAwLjE4LCAweGQ5YzdiMCwgMC45KTtcbiAgcGFyZW50LmFkZChnKTtcbn1cbiIsICJpbXBvcnQgKiBhcyBUSFJFRSBmcm9tICd0aHJlZSc7XG5pbXBvcnQgdHlwZSB7IFN0b3JlQnVpbGRDb250ZXh0LCBTdG9yZUluc3RhbmNlIH0gZnJvbSAnLi4vdHlwZXMnO1xuaW1wb3J0IHR5cGUgeyBDb2xsaXNpb25Xb3JsZCB9IGZyb20gJy4uL3N5c3RlbXMvY29sbGlzaW9uJztcbmltcG9ydCB0eXBlIHsgTWFsbFRleHR1cmVzIH0gZnJvbSAnLi4vc3lzdGVtcy90ZXh0dXJlcyc7XG5pbXBvcnQgeyBTVE9SRV9ERUZJTklUSU9OUyB9IGZyb20gJy4vc3RvcmVSZWdpc3RyeSc7XG5pbXBvcnQgeyBsb2NhbFRvV29ybGQgfSBmcm9tICcuL3N0b3JlSGVscGVycyc7XG5pbXBvcnQge1xuICBidWlsZFN1cGVybWFya2V0LFxuICBidWlsZEJha2VyeSxcbiAgYnVpbGRCdXRjaGVyU2hvcCxcbiAgYnVpbGRGaXNoTWFya2V0LFxuICBidWlsZEZydWl0VmVnZXRhYmxlU2hvcCxcbiAgYnVpbGREYWlyeUNoZWVzZVNob3AsXG59IGZyb20gJy4vZm9vZFN0b3Jlcyc7XG5pbXBvcnQge1xuICBidWlsZENsb3RoaW5nU3RvcmUsXG4gIGJ1aWxkU2hvZVN0b3JlLFxuICBidWlsZFBoYXJtYWN5LFxuICBidWlsZENvc21ldGljc1BlcmZ1bWVTdG9yZSxcbn0gZnJvbSAnLi9mYXNoaW9uQ2FyZVN0b3Jlcyc7XG5pbXBvcnQge1xuICBidWlsZEVsZWN0cm9uaWNzU3RvcmUsXG4gIGJ1aWxkTW9iaWxlUGhvbmVTdG9yZSxcbiAgYnVpbGRCb29rc3RvcmVTdGF0aW9uZXJ5LFxufSBmcm9tICcuL3RlY2hTZXJ2aWNlU3RvcmVzJztcbmltcG9ydCB7XG4gIGJ1aWxkSG91c2Vob2xkR29vZHNTdG9yZSxcbiAgYnVpbGRGdXJuaXR1cmVTdG9yZSxcbiAgYnVpbGRTcG9ydHNFcXVpcG1lbnRTdG9yZSxcbiAgYnVpbGRUb3lTdG9yZSxcbiAgYnVpbGRQZXRTaG9wLFxuICBidWlsZEZsb3dlclNob3AsXG4gIGJ1aWxkQ2FmZVJlc3RhdXJhbnQsXG59IGZyb20gJy4vaG9tZUxpZmVzdHlsZVN0b3Jlcyc7XG5cbnR5cGUgU3RvcmVCdWlsZGVyRm4gPSAoY3R4OiBTdG9yZUJ1aWxkQ29udGV4dCkgPT4geyB4OiBudW1iZXI7IHo6IG51bWJlciB9O1xuXG5jb25zdCBTVE9SRV9CVUlMREVSUzogUmVjb3JkPHN0cmluZywgU3RvcmVCdWlsZGVyRm4+ID0ge1xuICBzdXBlcm1hcmtldDogYnVpbGRTdXBlcm1hcmtldCxcbiAgYmFrZXJ5OiBidWlsZEJha2VyeSxcbiAgYnV0Y2hlcjogYnVpbGRCdXRjaGVyU2hvcCxcbiAgZmlzaF9tYXJrZXQ6IGJ1aWxkRmlzaE1hcmtldCxcbiAgZnJ1aXRfdmVnZXRhYmxlOiBidWlsZEZydWl0VmVnZXRhYmxlU2hvcCxcbiAgZGFpcnlfY2hlZXNlOiBidWlsZERhaXJ5Q2hlZXNlU2hvcCxcbiAgY2xvdGhpbmdfc3RvcmU6IGJ1aWxkQ2xvdGhpbmdTdG9yZSxcbiAgc2hvZV9zdG9yZTogYnVpbGRTaG9lU3RvcmUsXG4gIHBoYXJtYWN5OiBidWlsZFBoYXJtYWN5LFxuICBjb3NtZXRpY3NfcGVyZnVtZTogYnVpbGRDb3NtZXRpY3NQZXJmdW1lU3RvcmUsXG4gIGVsZWN0cm9uaWNzX3N0b3JlOiBidWlsZEVsZWN0cm9uaWNzU3RvcmUsXG4gIG1vYmlsZV9waG9uZV9zdG9yZTogYnVpbGRNb2JpbGVQaG9uZVN0b3JlLFxuICBib29rc3RvcmVfc3RhdGlvbmVyeTogYnVpbGRCb29rc3RvcmVTdGF0aW9uZXJ5LFxuICBob3VzZWhvbGRfZ29vZHM6IGJ1aWxkSG91c2Vob2xkR29vZHNTdG9yZSxcbiAgZnVybml0dXJlX3N0b3JlOiBidWlsZEZ1cm5pdHVyZVN0b3JlLFxuICBzcG9ydHNfZXF1aXBtZW50OiBidWlsZFNwb3J0c0VxdWlwbWVudFN0b3JlLFxuICB0b3lfc3RvcmU6IGJ1aWxkVG95U3RvcmUsXG4gIHBldF9zaG9wOiBidWlsZFBldFNob3AsXG4gIGZsb3dlcl9zaG9wOiBidWlsZEZsb3dlclNob3AsXG4gIGNhZmVfcmVzdGF1cmFudDogYnVpbGRDYWZlUmVzdGF1cmFudCxcbn07XG5cbmV4cG9ydCBmdW5jdGlvbiBidWlsZEFsbFN0b3JlcyhcbiAgcGFyZW50OiBUSFJFRS5PYmplY3QzRCxcbiAgY29sbGlzaW9uOiBDb2xsaXNpb25Xb3JsZCxcbiAgdGV4dHVyZXM6IE1hbGxUZXh0dXJlcyxcbiAgc2hvcHBpbmdDYXJ0VGVtcGxhdGU6IFRIUkVFLk9iamVjdDNEIHwgbnVsbCxcbiAgcG90dGVkVHJlZVRlbXBsYXRlOiBUSFJFRS5PYmplY3QzRCB8IG51bGxcbik6IFN0b3JlSW5zdGFuY2VbXSB7XG4gIGNvbnN0IHN0b3Jlc1Jvb3QgPSBuZXcgVEhSRUUuR3JvdXAoKTtcbiAgc3RvcmVzUm9vdC5uYW1lID0gJ0FsbDIwU3RvcmVzJztcbiAgcGFyZW50LmFkZChzdG9yZXNSb290KTtcblxuICBjb25zdCBpbnN0YW5jZXM6IFN0b3JlSW5zdGFuY2VbXSA9IFtdO1xuXG4gIGZvciAoY29uc3QgZGVmIG9mIFNUT1JFX0RFRklOSVRJT05TKSB7XG4gICAgY29uc3QgZ3JvdXAgPSBuZXcgVEhSRUUuR3JvdXAoKTtcbiAgICBjb25zdCBjdHg6IFN0b3JlQnVpbGRDb250ZXh0ID0ge1xuICAgICAgZGVmLFxuICAgICAgZ3JvdXAsXG4gICAgICBjb2xsaXNpb24sXG4gICAgICB0ZXh0dXJlcyxcbiAgICAgIHNob3BwaW5nQ2FydFRlbXBsYXRlLFxuICAgICAgcG90dGVkVHJlZVRlbXBsYXRlLFxuICAgIH07XG5cbiAgICBjb25zdCBidWlsZGVyID0gU1RPUkVfQlVJTERFUlNbZGVmLmlkXTtcbiAgICBjb25zdCBsb2NhbENvdW50ZXIgPSBidWlsZGVyID8gYnVpbGRlcihjdHgpIDogeyB4OiAwLCB6OiAwIH07XG5cbiAgICBzdG9yZXNSb290LmFkZChncm91cCk7XG5cbiAgICAvLyBFbnRyeSBwb2ludCBpcyAxLjZtIGluc2lkZSB0aGUgb3BlbiBmcm9udCBkb29yd2F5XG4gICAgY29uc3QgZW50cnlQb2ludCA9IGxvY2FsVG9Xb3JsZChkZWYsIDAsIGRlZi5kZXB0aCAvIDIgLSAxLjYpO1xuICAgIGNvbnN0IGNvdW50ZXJTcG90ID0gbG9jYWxUb1dvcmxkKGRlZiwgbG9jYWxDb3VudGVyLngsIGxvY2FsQ291bnRlci56KTtcblxuICAgIGluc3RhbmNlcy5wdXNoKHtcbiAgICAgIGRlZixcbiAgICAgIGdyb3VwLFxuICAgICAgZW50cnlQb2ludCxcbiAgICAgIGNvdW50ZXJTcG90LFxuICAgIH0pO1xuICB9XG5cbiAgcmV0dXJuIGluc3RhbmNlcztcbn1cbiIsICJpbXBvcnQgdHlwZSB7IFN0b3JlRGVmaW5pdGlvbiB9IGZyb20gJy4uL3R5cGVzJztcblxuLyoqXG4gKiBTcGF0aWFsIHJlZ2lzdHJ5IGZvciBhbGwgMjAgaW5kZXBlbmRlbnQgc3RvcmVzIGluIHRoZSBHcmFuZCBNYWxsIChSdXNzaWFuIHNpZ25hZ2UpLlxuICpcbiAqIE1hbGwgSW50ZXJpb3IgRm9vdHByaW50OiBYIGluIFstNTQsICs1NF0gKDEwOG0pLCBaIGluIFstNDAsICs0MF0gKDgwbSlcbiAqL1xuZXhwb3J0IGNvbnN0IFNUT1JFX0RFRklOSVRJT05TOiBTdG9yZURlZmluaXRpb25bXSA9IFtcbiAgLy8gPT09PT09PT09PT09PT09PT09PT0gXHUwNDFGXHUwNDIwXHUwNDFFXHUwNDE0XHUwNDIzXHUwNDFBXHUwNDIyXHUwNDJCIFx1MDQxOCBcdTA0MTNcdTA0MTBcdTA0MjFcdTA0MjJcdTA0MjBcdTA0MUVcdTA0MURcdTA0MUVcdTA0MUNcdTA0MThcdTA0MkYgKDEtNikgPT09PT09PT09PT09PT09PT09PT1cbiAge1xuICAgIGlkOiAnc3VwZXJtYXJrZXQnLFxuICAgIG51bWJlcjogMSxcbiAgICBuYW1lOiAnXHUwNDIxXHUwNDQzXHUwNDNGXHUwNDM1XHUwNDQwXHUwNDNDXHUwNDMwXHUwNDQwXHUwNDNBXHUwNDM1XHUwNDQyJyxcbiAgICBjYXRlZ29yeTogJ1x1MDQxRlx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQ0M1x1MDQzQVx1MDQ0Mlx1MDQ0QiBcdTA0MzggXHUwNDMzXHUwNDMwXHUwNDQxXHUwNDQyXHUwNDQwXHUwNDNFXHUwNDNEXHUwNDNFXHUwNDNDXHUwNDM4XHUwNDRGJyxcbiAgICB4OiAtNDYsXG4gICAgejogLTMzLFxuICAgIHdpZHRoOiAxNixcbiAgICBkZXB0aDogMTQsXG4gICAgZmFjaW5nOiAnc291dGgnLFxuICAgIGFjY2VudENvbG9yOiAweDI2N2E0YixcbiAgICBzaWduQmc6ICcjMWE2MTNhJyxcbiAgICBzaWduRmc6ICcjZmZmZmZmJyxcbiAgICBmbG9vclR5cGU6ICdjZXJhbWljJyxcbiAgICBmbG9vclRpbnQ6IDB4ZWRmMmVlLFxuICAgIHdhbGxDb2xvcjogMHhlYmYwZWMsXG4gICAgZG9vcldpZHRoOiA0LjgsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2Jha2VyeScsXG4gICAgbnVtYmVyOiAyLFxuICAgIG5hbWU6ICdcdTA0MUZcdTA0MzVcdTA0M0FcdTA0MzBcdTA0NDBcdTA0M0RcdTA0NEYnLFxuICAgIGNhdGVnb3J5OiAnXHUwNDFGXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDQzXHUwNDNBXHUwNDQyXHUwNDRCIFx1MDQzOCBcdTA0MzNcdTA0MzBcdTA0NDFcdTA0NDJcdTA0NDBcdTA0M0VcdTA0M0RcdTA0M0VcdTA0M0NcdTA0MzhcdTA0NEYnLFxuICAgIHg6IC0zMyxcbiAgICB6OiAtMzMsXG4gICAgd2lkdGg6IDEwLFxuICAgIGRlcHRoOiAxNCxcbiAgICBmYWNpbmc6ICdzb3V0aCcsXG4gICAgYWNjZW50Q29sb3I6IDB4YmE2ZjJlLFxuICAgIHNpZ25CZzogJyM4YzRjMTknLFxuICAgIHNpZ25GZzogJyNmZmY3ZTgnLFxuICAgIGZsb29yVHlwZTogJ3dvb2QnLFxuICAgIGZsb29yVGludDogMHhlNmQyYmEsXG4gICAgd2FsbENvbG9yOiAweGY0ZThkNixcbiAgICBkb29yV2lkdGg6IDMuOCxcbiAgfSxcbiAge1xuICAgIGlkOiAnYnV0Y2hlcicsXG4gICAgbnVtYmVyOiAzLFxuICAgIG5hbWU6ICdcdTA0MUNcdTA0NEZcdTA0NDFcdTA0M0RcdTA0MzBcdTA0NEYgXHUwNDNCXHUwNDMwXHUwNDMyXHUwNDNBXHUwNDMwJyxcbiAgICBjYXRlZ29yeTogJ1x1MDQxRlx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQ0M1x1MDQzQVx1MDQ0Mlx1MDQ0QiBcdTA0MzggXHUwNDMzXHUwNDMwXHUwNDQxXHUwNDQyXHUwNDQwXHUwNDNFXHUwNDNEXHUwNDNFXHUwNDNDXHUwNDM4XHUwNDRGJyxcbiAgICB4OiAtMjMsXG4gICAgejogLTMzLFxuICAgIHdpZHRoOiAxMCxcbiAgICBkZXB0aDogMTQsXG4gICAgZmFjaW5nOiAnc291dGgnLFxuICAgIGFjY2VudENvbG9yOiAweGE4MzIzMixcbiAgICBzaWduQmc6ICcjN2YxZDFkJyxcbiAgICBzaWduRmc6ICcjZmZmZmZmJyxcbiAgICBmbG9vclR5cGU6ICdjZXJhbWljJyxcbiAgICBmbG9vclRpbnQ6IDB4ZjNlY2VjLFxuICAgIHdhbGxDb2xvcjogMHhmMmU4ZTgsXG4gICAgZG9vcldpZHRoOiAzLjgsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2Zpc2hfbWFya2V0JyxcbiAgICBudW1iZXI6IDQsXG4gICAgbmFtZTogJ1x1MDQyMFx1MDQ0Qlx1MDQzMVx1MDQzRFx1MDQ0Qlx1MDQzOSBcdTA0NDBcdTA0NEJcdTA0M0RcdTA0M0VcdTA0M0EnLFxuICAgIGNhdGVnb3J5OiAnXHUwNDFGXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDQzXHUwNDNBXHUwNDQyXHUwNDRCIFx1MDQzOCBcdTA0MzNcdTA0MzBcdTA0NDFcdTA0NDJcdTA0NDBcdTA0M0VcdTA0M0RcdTA0M0VcdTA0M0NcdTA0MzhcdTA0NEYnLFxuICAgIHg6IC0xMyxcbiAgICB6OiAtMzMsXG4gICAgd2lkdGg6IDEwLFxuICAgIGRlcHRoOiAxNCxcbiAgICBmYWNpbmc6ICdzb3V0aCcsXG4gICAgYWNjZW50Q29sb3I6IDB4MjQ2ZmEzLFxuICAgIHNpZ25CZzogJyMxODRlNzUnLFxuICAgIHNpZ25GZzogJyNmZmZmZmYnLFxuICAgIGZsb29yVHlwZTogJ2NlcmFtaWMnLFxuICAgIGZsb29yVGludDogMHhlNGVmZjUsXG4gICAgd2FsbENvbG9yOiAweGU4ZjFmNyxcbiAgICBkb29yV2lkdGg6IDMuOCxcbiAgfSxcbiAge1xuICAgIGlkOiAnZnJ1aXRfdmVnZXRhYmxlJyxcbiAgICBudW1iZXI6IDUsXG4gICAgbmFtZTogJ1x1MDQxRVx1MDQzMlx1MDQzRVx1MDQ0OVx1MDQzOCBcdTA0MzggXHUwNDQ0XHUwNDQwXHUwNDQzXHUwNDNBXHUwNDQyXHUwNDRCJyxcbiAgICBjYXRlZ29yeTogJ1x1MDQxRlx1MDQ0MFx1MDQzRVx1MDQzNFx1MDQ0M1x1MDQzQVx1MDQ0Mlx1MDQ0QiBcdTA0MzggXHUwNDMzXHUwNDMwXHUwNDQxXHUwNDQyXHUwNDQwXHUwNDNFXHUwNDNEXHUwNDNFXHUwNDNDXHUwNDM4XHUwNDRGJyxcbiAgICB4OiAxMy41LFxuICAgIHo6IC0zMyxcbiAgICB3aWR0aDogMTEsXG4gICAgZGVwdGg6IDE0LFxuICAgIGZhY2luZzogJ3NvdXRoJyxcbiAgICBhY2NlbnRDb2xvcjogMHg0YzhmMmMsXG4gICAgc2lnbkJnOiAnIzM1NmIxYycsXG4gICAgc2lnbkZnOiAnI2ZmZmZmZicsXG4gICAgZmxvb3JUeXBlOiAnd29vZCcsXG4gICAgZmxvb3JUaW50OiAweGU1ZGFjNyxcbiAgICB3YWxsQ29sb3I6IDB4ZWRmMmU2LFxuICAgIGRvb3JXaWR0aDogNC4wLFxuICB9LFxuICB7XG4gICAgaWQ6ICdkYWlyeV9jaGVlc2UnLFxuICAgIG51bWJlcjogNixcbiAgICBuYW1lOiAnXHUwNDIxXHUwNDRCXHUwNDQwIFx1MDQzOCBcdTA0M0NcdTA0M0VcdTA0M0JcdTA0M0VcdTA0NDdcdTA0M0RcdTA0M0VcdTA0MzUnLFxuICAgIGNhdGVnb3J5OiAnXHUwNDFGXHUwNDQwXHUwNDNFXHUwNDM0XHUwNDQzXHUwNDNBXHUwNDQyXHUwNDRCIFx1MDQzOCBcdTA0MzNcdTA0MzBcdTA0NDFcdTA0NDJcdTA0NDBcdTA0M0VcdTA0M0RcdTA0M0VcdTA0M0NcdTA0MzhcdTA0NEYnLFxuICAgIHg6IDI0LjUsXG4gICAgejogLTMzLFxuICAgIHdpZHRoOiAxMSxcbiAgICBkZXB0aDogMTQsXG4gICAgZmFjaW5nOiAnc291dGgnLFxuICAgIGFjY2VudENvbG9yOiAweGM5OTYyNCxcbiAgICBzaWduQmc6ICcjOWU3MjEwJyxcbiAgICBzaWduRmc6ICcjZmZmZmZmJyxcbiAgICBmbG9vclR5cGU6ICdjZXJhbWljJyxcbiAgICBmbG9vclRpbnQ6IDB4ZjVmMGRmLFxuICAgIHdhbGxDb2xvcjogMHhmNWVmZTAsXG4gICAgZG9vcldpZHRoOiA0LjAsXG4gIH0sXG5cbiAgLy8gPT09PT09PT09PT09PT09PT09PT0gXHUwNDFFXHUwNDE0XHUwNDE1XHUwNDE2XHUwNDE0XHUwNDEwIFx1MDQxOCBcdTA0MjNcdTA0MjVcdTA0MUVcdTA0MTQgKDctMTApID09PT09PT09PT09PT09PT09PT09XG4gIHtcbiAgICBpZDogJ2Nsb3RoaW5nX3N0b3JlJyxcbiAgICBudW1iZXI6IDcsXG4gICAgbmFtZTogJ1x1MDQxQ1x1MDQzMFx1MDQzM1x1MDQzMFx1MDQzN1x1MDQzOFx1MDQzRCBcdTA0M0VcdTA0MzRcdTA0MzVcdTA0MzZcdTA0MzRcdTA0NEInLFxuICAgIGNhdGVnb3J5OiAnXHUwNDFFXHUwNDM0XHUwNDM1XHUwNDM2XHUwNDM0XHUwNDMwIFx1MDQzOCBcdTA0NDNcdTA0NDVcdTA0M0VcdTA0MzQnLFxuICAgIHg6IC00NSxcbiAgICB6OiAtMTAsXG4gICAgd2lkdGg6IDE4LFxuICAgIGRlcHRoOiAxMCxcbiAgICBmYWNpbmc6ICdub3J0aCcsXG4gICAgYWNjZW50Q29sb3I6IDB4NTI0ODZlLFxuICAgIHNpZ25CZzogJyMzNjJlNGYnLFxuICAgIHNpZ25GZzogJyNmOGY1ZmYnLFxuICAgIGZsb29yVHlwZTogJ3dvb2QnLFxuICAgIGZsb29yVGludDogMHhlNWRiZDAsXG4gICAgd2FsbENvbG9yOiAweGVlZWFmMixcbiAgICBkb29yV2lkdGg6IDQuNCxcbiAgfSxcbiAge1xuICAgIGlkOiAnc2hvZV9zdG9yZScsXG4gICAgbnVtYmVyOiA4LFxuICAgIG5hbWU6ICdcdTA0MUNcdTA0MzBcdTA0MzNcdTA0MzBcdTA0MzdcdTA0MzhcdTA0M0QgXHUwNDNFXHUwNDMxXHUwNDQzXHUwNDMyXHUwNDM4JyxcbiAgICBjYXRlZ29yeTogJ1x1MDQxRVx1MDQzNFx1MDQzNVx1MDQzNlx1MDQzNFx1MDQzMCBcdTA0MzggXHUwNDQzXHUwNDQ1XHUwNDNFXHUwNDM0JyxcbiAgICB4OiAtMjMsXG4gICAgejogLTEwLFxuICAgIHdpZHRoOiAxNCxcbiAgICBkZXB0aDogMTAsXG4gICAgZmFjaW5nOiAnbm9ydGgnLFxuICAgIGFjY2VudENvbG9yOiAweDdkNGUzNCxcbiAgICBzaWduQmc6ICcjNTkzNDFmJyxcbiAgICBzaWduRmc6ICcjZmZmOGYwJyxcbiAgICBmbG9vclR5cGU6ICd3b29kJyxcbiAgICBmbG9vclRpbnQ6IDB4ZGZkMGJmLFxuICAgIHdhbGxDb2xvcjogMHhmMGVhZTIsXG4gICAgZG9vcldpZHRoOiA0LjAsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3BoYXJtYWN5JyxcbiAgICBudW1iZXI6IDksXG4gICAgbmFtZTogJ1x1MDQxMFx1MDQzRlx1MDQ0Mlx1MDQzNVx1MDQzQVx1MDQzMCcsXG4gICAgY2F0ZWdvcnk6ICdcdTA0MUVcdTA0MzRcdTA0MzVcdTA0MzZcdTA0MzRcdTA0MzAgXHUwNDM4IFx1MDQ0M1x1MDQ0NVx1MDQzRVx1MDQzNCcsXG4gICAgeDogNDUsXG4gICAgejogLTEwLFxuICAgIHdpZHRoOiAxOCxcbiAgICBkZXB0aDogMTAsXG4gICAgZmFjaW5nOiAnbm9ydGgnLFxuICAgIGFjY2VudENvbG9yOiAweDE5OGY2MixcbiAgICBzaWduQmc6ICcjMGY2YjQ3JyxcbiAgICBzaWduRmc6ICcjZmZmZmZmJyxcbiAgICBmbG9vclR5cGU6ICdjZXJhbWljJyxcbiAgICBmbG9vclRpbnQ6IDB4ZTlmNGVmLFxuICAgIHdhbGxDb2xvcjogMHhlZGY1ZjEsXG4gICAgZG9vcldpZHRoOiA0LjIsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2Nvc21ldGljc19wZXJmdW1lJyxcbiAgICBudW1iZXI6IDEwLFxuICAgIG5hbWU6ICdcdTA0MUFcdTA0M0VcdTA0NDFcdTA0M0NcdTA0MzVcdTA0NDJcdTA0MzhcdTA0M0FcdTA0MzAgXHUwNDM4IFx1MDQzRlx1MDQzMFx1MDQ0MFx1MDQ0NFx1MDQ0RVx1MDQzQ1x1MDQzNVx1MDQ0MFx1MDQzOFx1MDQ0RicsXG4gICAgY2F0ZWdvcnk6ICdcdTA0MUVcdTA0MzRcdTA0MzVcdTA0MzZcdTA0MzRcdTA0MzAgXHUwNDM4IFx1MDQ0M1x1MDQ0NVx1MDQzRVx1MDQzNCcsXG4gICAgeDogMjMsXG4gICAgejogLTEwLFxuICAgIHdpZHRoOiAxNCxcbiAgICBkZXB0aDogMTAsXG4gICAgZmFjaW5nOiAnbm9ydGgnLFxuICAgIGFjY2VudENvbG9yOiAweGJkNWQ3YixcbiAgICBzaWduQmc6ICcjOGMzNzUyJyxcbiAgICBzaWduRmc6ICcjZmZmNWY4JyxcbiAgICBmbG9vclR5cGU6ICd0ZXJyYXp6bycsXG4gICAgZmxvb3JUaW50OiAweGY0ZThlYyxcbiAgICB3YWxsQ29sb3I6IDB4ZjVlYWVlLFxuICAgIGRvb3JXaWR0aDogNC4wLFxuICB9LFxuXG4gIC8vID09PT09PT09PT09PT09PT09PT09IFx1MDQyMlx1MDQxNVx1MDQyNVx1MDQxRFx1MDQxOFx1MDQxQVx1MDQxMCBcdTA0MTggXHUwNDFBXHUwNDFEXHUwNDE4XHUwNDEzXHUwNDE4ICgxMS0xMykgPT09PT09PT09PT09PT09PT09PT1cbiAge1xuICAgIGlkOiAnZWxlY3Ryb25pY3Nfc3RvcmUnLFxuICAgIG51bWJlcjogMTEsXG4gICAgbmFtZTogJ1x1MDQyRFx1MDQzQlx1MDQzNVx1MDQzQVx1MDQ0Mlx1MDQ0MFx1MDQzRVx1MDQzRFx1MDQzOFx1MDQzQVx1MDQzMCcsXG4gICAgY2F0ZWdvcnk6ICdcdTA0MjJcdTA0MzVcdTA0NDVcdTA0M0RcdTA0MzhcdTA0M0FcdTA0MzAgXHUwNDM4IFx1MDQzQVx1MDQzRFx1MDQzOFx1MDQzM1x1MDQzOCcsXG4gICAgeDogLTQ1LFxuICAgIHo6IDEwLFxuICAgIHdpZHRoOiAxOCxcbiAgICBkZXB0aDogMTAsXG4gICAgZmFjaW5nOiAnc291dGgnLFxuICAgIGFjY2VudENvbG9yOiAweDIwNWE5NixcbiAgICBzaWduQmc6ICcjMTMzYTYzJyxcbiAgICBzaWduRmc6ICcjZThmNmZmJyxcbiAgICBmbG9vclR5cGU6ICd0ZXJyYXp6bycsXG4gICAgZmxvb3JUaW50OiAweGRlZTVlZCxcbiAgICB3YWxsQ29sb3I6IDB4ZTNlOWYwLFxuICAgIGRvb3JXaWR0aDogNC40LFxuICB9LFxuICB7XG4gICAgaWQ6ICdtb2JpbGVfcGhvbmVfc3RvcmUnLFxuICAgIG51bWJlcjogMTIsXG4gICAgbmFtZTogJ1x1MDQyMVx1MDQzMFx1MDQzQlx1MDQzRVx1MDQzRCBcdTA0NDFcdTA0MzJcdTA0NEZcdTA0MzdcdTA0MzgnLFxuICAgIGNhdGVnb3J5OiAnXHUwNDIyXHUwNDM1XHUwNDQ1XHUwNDNEXHUwNDM4XHUwNDNBXHUwNDMwIFx1MDQzOCBcdTA0M0FcdTA0M0RcdTA0MzhcdTA0MzNcdTA0MzgnLFxuICAgIHg6IC0yMyxcbiAgICB6OiAxMCxcbiAgICB3aWR0aDogMTQsXG4gICAgZGVwdGg6IDEwLFxuICAgIGZhY2luZzogJ3NvdXRoJyxcbiAgICBhY2NlbnRDb2xvcjogMHgwYzdmYTEsXG4gICAgc2lnbkJnOiAnIzA5NWI3NScsXG4gICAgc2lnbkZnOiAnI2ZmZmZmZicsXG4gICAgZmxvb3JUeXBlOiAnY2VyYW1pYycsXG4gICAgZmxvb3JUaW50OiAweGU3ZjBmNSxcbiAgICB3YWxsQ29sb3I6IDB4ZWJmMmY3LFxuICAgIGRvb3JXaWR0aDogNC4wLFxuICB9LFxuICB7XG4gICAgaWQ6ICdib29rc3RvcmVfc3RhdGlvbmVyeScsXG4gICAgbnVtYmVyOiAxMyxcbiAgICBuYW1lOiAnXHUwNDFBXHUwNDNEXHUwNDM4XHUwNDMzXHUwNDM4IFx1MDQzOCBcdTA0M0FcdTA0MzBcdTA0M0RcdTA0NDZcdTA0NDJcdTA0M0VcdTA0MzJcdTA0MzBcdTA0NDBcdTA0NEInLFxuICAgIGNhdGVnb3J5OiAnXHUwNDIyXHUwNDM1XHUwNDQ1XHUwNDNEXHUwNDM4XHUwNDNBXHUwNDMwIFx1MDQzOCBcdTA0M0FcdTA0M0RcdTA0MzhcdTA0MzNcdTA0MzgnLFxuICAgIHg6IDIzLFxuICAgIHo6IDEwLFxuICAgIHdpZHRoOiAxNCxcbiAgICBkZXB0aDogMTAsXG4gICAgZmFjaW5nOiAnc291dGgnLFxuICAgIGFjY2VudENvbG9yOiAweDcwNDIyYSxcbiAgICBzaWduQmc6ICcjNGYyYzFhJyxcbiAgICBzaWduRmc6ICcjZmZmNmU4JyxcbiAgICBmbG9vclR5cGU6ICd3b29kJyxcbiAgICBmbG9vclRpbnQ6IDB4ZGVjYmIzLFxuICAgIHdhbGxDb2xvcjogMHhmMGU3ZGEsXG4gICAgZG9vcldpZHRoOiA0LjAsXG4gIH0sXG5cbiAgLy8gPT09PT09PT09PT09PT09PT09PT0gXHUwNDE0XHUwNDFFXHUwNDFDIFx1MDQxOCBcdTA0MTRcdTA0MUVcdTA0MjFcdTA0MjNcdTA0MTMgKDE0LTIwKSA9PT09PT09PT09PT09PT09PT09PVxuICB7XG4gICAgaWQ6ICdob3VzZWhvbGRfZ29vZHMnLFxuICAgIG51bWJlcjogMTQsXG4gICAgbmFtZTogJ1x1MDQyMlx1MDQzRVx1MDQzMlx1MDQzMFx1MDQ0MFx1MDQ0QiBcdTA0MzRcdTA0M0JcdTA0NEYgXHUwNDM0XHUwNDNFXHUwNDNDXHUwNDMwJyxcbiAgICBjYXRlZ29yeTogJ1x1MDQxNFx1MDQzRVx1MDQzQyBcdTA0MzggXHUwNDM0XHUwNDNFXHUwNDQxXHUwNDQzXHUwNDMzJyxcbiAgICB4OiAtMjksXG4gICAgejogMzMsXG4gICAgd2lkdGg6IDE0LFxuICAgIGRlcHRoOiAxNCxcbiAgICBmYWNpbmc6ICdub3J0aCcsXG4gICAgYWNjZW50Q29sb3I6IDB4MmQ3ZDdiLFxuICAgIHNpZ25CZzogJyMxZDU5NTgnLFxuICAgIHNpZ25GZzogJyNmZmZmZmYnLFxuICAgIGZsb29yVHlwZTogJ2NlcmFtaWMnLFxuICAgIGZsb29yVGludDogMHhlOWYyZjEsXG4gICAgd2FsbENvbG9yOiAweGViZjJmMixcbiAgICBkb29yV2lkdGg6IDQuMixcbiAgfSxcbiAge1xuICAgIGlkOiAnZnVybml0dXJlX3N0b3JlJyxcbiAgICBudW1iZXI6IDE1LFxuICAgIG5hbWU6ICdcdTA0MUNcdTA0MzVcdTA0MzFcdTA0MzVcdTA0M0JcdTA0NENcdTA0M0RcdTA0NEJcdTA0MzkgXHUwNDQxXHUwNDMwXHUwNDNCXHUwNDNFXHUwNDNEJyxcbiAgICBjYXRlZ29yeTogJ1x1MDQxNFx1MDQzRVx1MDQzQyBcdTA0MzggXHUwNDM0XHUwNDNFXHUwNDQxXHUwNDQzXHUwNDMzJyxcbiAgICB4OiAtNDUsXG4gICAgejogMzMsXG4gICAgd2lkdGg6IDE4LFxuICAgIGRlcHRoOiAxNCxcbiAgICBmYWNpbmc6ICdub3J0aCcsXG4gICAgYWNjZW50Q29sb3I6IDB4NWQ2MjRmLFxuICAgIHNpZ25CZzogJyM0MTQ1MzYnLFxuICAgIHNpZ25GZzogJyNmOWY4ZjInLFxuICAgIGZsb29yVHlwZTogJ3dvb2QnLFxuICAgIGZsb29yVGludDogMHhlMGQyYmYsXG4gICAgd2FsbENvbG9yOiAweGVlZWFlMixcbiAgICBkb29yV2lkdGg6IDQuOCxcbiAgfSxcbiAge1xuICAgIGlkOiAnc3BvcnRzX2VxdWlwbWVudCcsXG4gICAgbnVtYmVyOiAxNixcbiAgICBuYW1lOiAnXHUwNDIxXHUwNDNGXHUwNDNFXHUwNDQwXHUwNDQyXHUwNDQyXHUwNDNFXHUwNDMyXHUwNDMwXHUwNDQwXHUwNDRCJyxcbiAgICBjYXRlZ29yeTogJ1x1MDQxNFx1MDQzRVx1MDQzQyBcdTA0MzggXHUwNDM0XHUwNDNFXHUwNDQxXHUwNDQzXHUwNDMzJyxcbiAgICB4OiAtMTUsXG4gICAgejogMzMsXG4gICAgd2lkdGg6IDE0LFxuICAgIGRlcHRoOiAxNCxcbiAgICBmYWNpbmc6ICdub3J0aCcsXG4gICAgYWNjZW50Q29sb3I6IDB4Yzk1MzFjLFxuICAgIHNpZ25CZzogJyM5ZTNjMGUnLFxuICAgIHNpZ25GZzogJyNmZmZmZmYnLFxuICAgIGZsb29yVHlwZTogJ3RlcnJhenpvJyxcbiAgICBmbG9vclRpbnQ6IDB4ZThlY2U3LFxuICAgIHdhbGxDb2xvcjogMHhlYmVlZWIsXG4gICAgZG9vcldpZHRoOiA0LjIsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3RveV9zdG9yZScsXG4gICAgbnVtYmVyOiAxNyxcbiAgICBuYW1lOiAnXHUwNDFDXHUwNDM4XHUwNDQwIFx1MDQzOFx1MDQzM1x1MDQ0MFx1MDQ0M1x1MDQ0OFx1MDQzNVx1MDQzQScsXG4gICAgY2F0ZWdvcnk6ICdcdTA0MTRcdTA0M0VcdTA0M0MgXHUwNDM4IFx1MDQzNFx1MDQzRVx1MDQ0MVx1MDQ0M1x1MDQzMycsXG4gICAgeDogNDUsXG4gICAgejogMTAsXG4gICAgd2lkdGg6IDE4LFxuICAgIGRlcHRoOiAxMCxcbiAgICBmYWNpbmc6ICdzb3V0aCcsXG4gICAgYWNjZW50Q29sb3I6IDB4ZDE0MzU0LFxuICAgIHNpZ25CZzogJyNiMDI5M2EnLFxuICAgIHNpZ25GZzogJyNmZmZjZTgnLFxuICAgIGZsb29yVHlwZTogJ3RlcnJhenpvJyxcbiAgICBmbG9vclRpbnQ6IDB4ZjdlZWU1LFxuICAgIHdhbGxDb2xvcjogMHhmN2YwZTgsXG4gICAgZG9vcldpZHRoOiA0LjQsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3BldF9zaG9wJyxcbiAgICBudW1iZXI6IDE4LFxuICAgIG5hbWU6ICdcdTA0MTdcdTA0M0VcdTA0M0VcdTA0M0NcdTA0MzBcdTA0MzNcdTA0MzBcdTA0MzdcdTA0MzhcdTA0M0QnLFxuICAgIGNhdGVnb3J5OiAnXHUwNDE0XHUwNDNFXHUwNDNDIFx1MDQzOCBcdTA0MzRcdTA0M0VcdTA0NDFcdTA0NDNcdTA0MzMnLFxuICAgIHg6IDE3LFxuICAgIHo6IDMzLFxuICAgIHdpZHRoOiAxOCxcbiAgICBkZXB0aDogMTQsXG4gICAgZmFjaW5nOiAnbm9ydGgnLFxuICAgIGFjY2VudENvbG9yOiAweGM0NmQyOSxcbiAgICBzaWduQmc6ICcjOTQ0YzE1JyxcbiAgICBzaWduRmc6ICcjZmZmZmZmJyxcbiAgICBmbG9vclR5cGU6ICd3b29kJyxcbiAgICBmbG9vclRpbnQ6IDB4ZTVkNmJmLFxuICAgIHdhbGxDb2xvcjogMHhmMmVhZGMsXG4gICAgZG9vcldpZHRoOiA0LjQsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2Zsb3dlcl9zaG9wJyxcbiAgICBudW1iZXI6IDE5LFxuICAgIG5hbWU6ICdcdTA0MjZcdTA0MzJcdTA0MzVcdTA0NDJcdTA0M0VcdTA0NDdcdTA0M0RcdTA0NEJcdTA0MzkgXHUwNDQxXHUwNDMwXHUwNDNCXHUwNDNFXHUwNDNEJyxcbiAgICBjYXRlZ29yeTogJ1x1MDQxNFx1MDQzRVx1MDQzQyBcdTA0MzggXHUwNDM0XHUwNDNFXHUwNDQxXHUwNDQzXHUwNDMzJyxcbiAgICB4OiAzNSxcbiAgICB6OiAzMyxcbiAgICB3aWR0aDogMTgsXG4gICAgZGVwdGg6IDE0LFxuICAgIGZhY2luZzogJ25vcnRoJyxcbiAgICBhY2NlbnRDb2xvcjogMHgzZThhNTAsXG4gICAgc2lnbkJnOiAnIzI5NjMzNycsXG4gICAgc2lnbkZnOiAnI2ZmZmZmZicsXG4gICAgZmxvb3JUeXBlOiAndGVycmF6em8nLFxuICAgIGZsb29yVGludDogMHhlOWYyZTcsXG4gICAgd2FsbENvbG9yOiAweGVjZjNlYSxcbiAgICBkb29yV2lkdGg6IDQuNCxcbiAgfSxcbiAge1xuICAgIGlkOiAnY2FmZV9yZXN0YXVyYW50JyxcbiAgICBudW1iZXI6IDIwLFxuICAgIG5hbWU6ICdcdTA0MUFcdTA0MzBcdTA0NDRcdTA0MzUgXHUwNDM4IFx1MDQ0MFx1MDQzNVx1MDQ0MVx1MDQ0Mlx1MDQzRVx1MDQ0MFx1MDQzMFx1MDQzRCcsXG4gICAgY2F0ZWdvcnk6ICdcdTA0MTRcdTA0M0VcdTA0M0MgXHUwNDM4IFx1MDQzNFx1MDQzRVx1MDQ0MVx1MDQ0M1x1MDQzMycsXG4gICAgeDogMzcsXG4gICAgejogLTMzLFxuICAgIHdpZHRoOiAxNCxcbiAgICBkZXB0aDogMTQsXG4gICAgZmFjaW5nOiAnc291dGgnLFxuICAgIGFjY2VudENvbG9yOiAweDgwNDAyYixcbiAgICBzaWduQmc6ICcjNTkyODE5JyxcbiAgICBzaWduRmc6ICcjZmZmNWU2JyxcbiAgICBmbG9vclR5cGU6ICd3b29kJyxcbiAgICBmbG9vclRpbnQ6IDB4ZGNjN2FlLFxuICAgIHdhbGxDb2xvcjogMHhmMGU1ZDcsXG4gICAgZG9vcldpZHRoOiA0LjQsXG4gIH0sXG5dO1xuIiwgImltcG9ydCAqIGFzIFRIUkVFIGZyb20gJ3RocmVlJztcbmltcG9ydCB0eXBlIHsgU3RvcmVCdWlsZENvbnRleHQgfSBmcm9tICcuLi90eXBlcyc7XG5pbXBvcnQge1xuICBhZGRCb3gsXG4gIGFkZENvdW50ZXIsXG4gIGFkZEN5bGluZGVyLFxuICBhZGREaXNwbGF5VGFibGUsXG4gIGFkZEZyaWRnZUNhc2UsXG4gIGFkZExvY2FsQ29sbGlkZXIsXG4gIGFkZFNoZWxmVW5pdCxcbiAgYWRkU3BoZXJlLFxuICBidWlsZFN0b3JlU2hlbGwsXG59IGZyb20gJy4vc3RvcmVIZWxwZXJzJztcbmltcG9ydCB7XG4gIGFkZEFydGlzYW5CcmVhZExvYWYsXG4gIGFkZEJhZ3VldHRlLFxuICBhZGRDaGVlc2VXaGVlbFdpdGhXZWRnZSxcbiAgYWRkTGF5ZXJlZENha2UsXG4gIGFkZFByb2R1Y2VDcmF0ZSxcbiAgYWRkU2N1bHB0ZWRGaXNoLFxufSBmcm9tICcuL2RldGFpbGVkR29vZHMnO1xuXG5leHBvcnQgZnVuY3Rpb24gYnVpbGRTdXBlcm1hcmtldChjdHg6IFN0b3JlQnVpbGRDb250ZXh0KTogeyB4OiBudW1iZXI7IHo6IG51bWJlciB9IHtcbiAgYnVpbGRTdG9yZVNoZWxsKGN0eCk7XG4gIGNvbnN0IHsgZ3JvdXAsIHNob3BwaW5nQ2FydFRlbXBsYXRlIH0gPSBjdHg7XG5cbiAgLy8gQmFjayB3YWxsIHRhbGwgY2hpbGxlZCBiZXZlcmFnZSAmIGRhaXJ5IHJlZnJpZ2VyYXRvcnNcbiAgYWRkRnJpZGdlQ2FzZShjdHgsIC00LjQsIC01LjksIDUuNCwgMS4wLCAweDI2N2E0YiwgWzB4ZTY1MzRiLCAweGYyYTk0OSwgMHg1YWI4NmUsIDB4NGI5NWM5XSwgdHJ1ZSwgJ2JvdHRsZXMnKTtcbiAgYWRkRnJpZGdlQ2FzZShjdHgsIDIuNCwgLTUuOSwgNi4yLCAxLjAsIDB4MjY3YTRiLCBbMHhmZmY1Y2MsIDB4NzJiZjY1LCAweGUzNzA1NCwgMHg2OWIwZGZdLCB0cnVlLCAnZGFpcnknKTtcblxuICAvLyAzIHNwYWNpb3VzIHByb2R1Y3Qgc2hlbGYgYWlzbGVzIHN0b2NrZWQgd2l0aCByZWFsaXN0aWMgY2VyZWFsIGJveGVzLCBjYW5zLCBhbmQgYm90dGxlc1xuICBjb25zdCBncm9jZXJ5UGFsZXR0ZSA9IFsweGUzNTQ0MiwgMHhlZGFiMmYsIDB4NDU5NDYwLCAweDM0N2FiMCwgMHhkMTczNGIsIDB4OTE2MGI4XTtcbiAgZm9yIChjb25zdCBheCBvZiBbLTUuMiwgLTEuMiwgMi44XSkge1xuICAgIGFkZFNoZWxmVW5pdChjdHgsIGF4LCAtMS40LCAxLjI1LCA1LjQsIDB4MzU1NzQzLCBncm9jZXJ5UGFsZXR0ZSwgMS43OCwgMywgdHJ1ZSwgJ2dyb2NlcnknKTtcbiAgfVxuXG4gIC8vIFJpZ2h0IHdhbGwgZnJlc2ggcHJvZHVjZSBzaGVsZlxuICBhZGRTaGVsZlVuaXQoY3R4LCA2LjksIC0xLjIsIDEuMSwgNi4wLCAweDI2N2E0YiwgWzB4ZTY0ODMzLCAweGYyOWYyNCwgMHg1OWE2MzgsIDB4ZjVkNjNkXSwgMS43MiwgMywgdHJ1ZSwgJ3Byb2R1Y2UnKTtcblxuICAvLyBTaG9wcGluZyBjYXJ0cyBsaW5lZCB1cCBuZWF0bHkgbmVhciBmcm9udC1sZWZ0IGVudHJhbmNlXG4gIGZvciAobGV0IGkgPSAwOyBpIDwgMzsgaSsrKSB7XG4gICAgY29uc3QgY3ggPSAtNi4yO1xuICAgIGNvbnN0IGN6ID0gMy4yICsgaSAqIDEuMTU7XG4gICAgaWYgKHNob3BwaW5nQ2FydFRlbXBsYXRlKSB7XG4gICAgICBjb25zdCBjYXJ0ID0gc2hvcHBpbmdDYXJ0VGVtcGxhdGUuY2xvbmUodHJ1ZSk7XG4gICAgICBjYXJ0LnBvc2l0aW9uLnNldChjeCwgMCwgY3opO1xuICAgICAgY2FydC5yb3RhdGlvbi55ID0gTWF0aC5QSSAvIDI7XG4gICAgICBncm91cC5hZGQoY2FydCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIGFkZEJveChncm91cCwgMC42NSwgMC45LCAwLjk1LCBjeCwgMC40NSwgY3osIDB4OWFhNGIwLCAwLjMsIDAuNyk7XG4gICAgfVxuICB9XG4gIGFkZExvY2FsQ29sbGlkZXIoY3R4LCAtNi4yLCA0LjM1LCAxLjEsIDMuMiwgJ3N1cGVybWFya2V0X2NhcnRzJyk7XG5cbiAgLy8gU3RhY2sgb2YgcmVkIHNob3BwaW5nIGJhc2tldHMgd2l0aCBoYW5kbGVzIG5leHQgdG8gY2FydHNcbiAgZm9yIChsZXQgaSA9IDA7IGkgPCA0OyBpKyspIHtcbiAgICBhZGRCb3goZ3JvdXAsIDAuNTIsIDAuMjIsIDAuMzYsIC00LjYsIDAuMTEgKyBpICogMC4xMiwgNS4zLCAweGNmMzAzMCwgMC40NSk7XG4gIH1cblxuICAvLyBUd28gY2hlY2tvdXQgbGFuZXMgd2l0aCBjb252ZXlvciBiZWx0cyBhbmQgZ3JvY2VyeSBpdGVtcyBvbiBiZWx0XG4gIGZvciAoY29uc3QgY3ggb2YgWzMuOCwgNi4wXSkge1xuICAgIGFkZENvdW50ZXIoY3R4LCBjeCwgMy45LCAxLjEsIDIuNCwgMHgyMjZlNDIsIDB4MmIzMTM4LCB0cnVlKTtcbiAgICBhZGRCb3goZ3JvdXAsIDAuNTYsIDAuMDMsIDEuNjUsIGN4LCAxLjA3LCA0LjEsIDB4MWIyMDI2LCAwLjg1LCAwLjEsIGZhbHNlKTtcbiAgICBhZGRCb3goZ3JvdXAsIDAuMjIsIDAuMjIsIDAuMTQsIGN4LCAxLjE5LCA0LjQ1LCAweGU4NWQ0YSwgMC41LCAwLjA1LCBmYWxzZSk7XG4gICAgYWRkQ3lsaW5kZXIoZ3JvdXAsIDAuMDYsIDAuMDYsIDAuMjQsIGN4IC0gMC4xMiwgMS4yLCA0LjEsIDB4NWNhNGQ2LCAwLjMsIDAuMSk7XG4gIH1cblxuICByZXR1cm4geyB4OiA0LjksIHo6IDMuNiB9O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYnVpbGRCYWtlcnkoY3R4OiBTdG9yZUJ1aWxkQ29udGV4dCk6IHsgeDogbnVtYmVyOyB6OiBudW1iZXIgfSB7XG4gIGJ1aWxkU3RvcmVTaGVsbChjdHgpO1xuICBjb25zdCB7IGdyb3VwIH0gPSBjdHg7XG5cbiAgLy8gV2FybSB3b29kZW4gYnJlYWQgc2hlbHZlcyBhbG9uZyBiYWNrIHdhbGwgc3RvY2tlZCB3aXRoIHNjb3JlZCBzb3VyZG91Z2ggbG9hdmVzXG4gIGFkZFNoZWxmVW5pdChjdHgsIDAuOSwgLTUuOCwgNi40LCAxLjAsIDB4NzM0NzI1LCBbMHhjOTgyM2EsIDB4Yjg2ZDI4LCAweGRlYWQ2NiwgMHhhMTVhMjBdLCAyLjAsIDQsIHRydWUsICdiYWtlcnknKTtcblxuICAvLyBCcmljay1zdHlsZSBhcnRpc2FuIGJyZWFkIG92ZW4gd2l0aCB3YXJtIGdsb3dpbmcgaGVhcnRoIG9uIGJhY2stbGVmdFxuICBhZGRCb3goZ3JvdXAsIDIuMiwgMi4yNSwgMS4zNSwgLTMuNSwgMS4xMjUsIC01LjcsIDB4OTE0MjJhLCAwLjg4KTtcbiAgYWRkQm94KGdyb3VwLCAyLjMyLCAwLjE2LCAxLjQ1LCAtMy41LCAyLjI4LCAtNS43LCAweDU5MzQyMiwgMC43KTtcbiAgYWRkQm94KGdyb3VwLCAxLjI1LCAwLjcyLCAwLjE2LCAtMy41LCAxLjE2LCAtNS4wLCAweDFmMTQwZSwgMC45KTtcbiAgY29uc3QgZ2xvdyA9IG5ldyBUSFJFRS5NZXNoKFxuICAgIG5ldyBUSFJFRS5Cb3hHZW9tZXRyeSgwLjk4LCAwLjQ4LCAwLjA2KSxcbiAgICBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoe1xuICAgICAgY29sb3I6IDB4ZmY4YjJlLFxuICAgICAgZW1pc3NpdmU6IDB4ZmY2YTE0LFxuICAgICAgZW1pc3NpdmVJbnRlbnNpdHk6IDAuOSxcbiAgICAgIHJvdWdobmVzczogMC4zLFxuICAgIH0pXG4gICk7XG4gIGdsb3cucG9zaXRpb24uc2V0KC0zLjUsIDEuMTIsIC00Ljk2KTtcbiAgZ3JvdXAuYWRkKGdsb3cpO1xuXG4gIC8vIEJha2VyeSBzZXJ2aWNlIGNvdW50ZXIgKyBnbGFzcyBwYXN0cnkgJiBjYWtlIGRpc3BsYXkgc2hvd2Nhc2VcbiAgYWRkQ291bnRlcihjdHgsIC0xLjYsIC0xLjgsIDMuOCwgMS4wNSwgMHg4MjRjMjYsIDB4ZjVlYWQ4LCB0cnVlKTtcbiAgYWRkRnJpZGdlQ2FzZShjdHgsIDIuMiwgLTEuOCwgMy4yLCAxLjA1LCAweGJhNmYyZSwgWzB4ZjVjYjk1LCAweGViOGRhOSwgMHg3ZDQ2MmQsIDB4ZmZmMGNjXSwgZmFsc2UsICdjYWZlX3Bhc3RyeScpO1xuXG4gIC8vIE11bHRpLXRpZXJlZCBmcm9zdGVkIGJpcnRoZGF5IGNha2VzIHdpdGggYmVycmllcyBvbiBjYWtlIHN0YW5kcyBhbG9uZyBkaXNwbGF5IHRvcFxuICBhZGRMYXllcmVkQ2FrZShncm91cCwgMS4xNSwgMS4xOCwgLTEuOCwgMHhmN2IyYzQsIDB4NmIzZTI2KTtcbiAgYWRkTGF5ZXJlZENha2UoZ3JvdXAsIDIuMiwgMS4xOCwgLTEuOCwgMHhmZmY0ZDksIDB4ZDQ4YzQ2KTtcbiAgYWRkTGF5ZXJlZENha2UoZ3JvdXAsIDMuMiwgMS4xOCwgLTEuOCwgMHg3MzQyMjksIDB4ZjJjNjhhKTtcblxuICAvLyBDZW50cmFsIHdvb2RlbiBicmVhZCAmIGJhZ3VldHRlIGJhc2tldCBkaXNwbGF5IGlzbGFuZFxuICBjb25zdCB0YWJsZSA9IGFkZERpc3BsYXlUYWJsZShjdHgsIDAsIDIuMiwgMy4yLCAxLjUsIDB4YmY4YTUyLCAweDU0MzYxZCwgMC44Mik7XG4gIC8vIFdpY2tlciBiYXNrZXRzIG9uIHRhYmxlXG4gIGFkZEJveCh0YWJsZSwgMS4xLCAwLjE2LCAxLjE1LCAtMC44NSwgMC45MiwgMCwgMHg5YzZlM2QsIDAuODgpO1xuICBhZGRCb3godGFibGUsIDEuMSwgMC4xNiwgMS4xNSwgMC44NSwgMC45MiwgMCwgMHg5YzZlM2QsIDAuODgpO1xuICAvLyBDcmlzcCBiYWd1ZXR0ZXMgJiBzY29yZWQgc291cmRvdWdoIGJvdWxlc1xuICBhZGRCYWd1ZXR0ZSh0YWJsZSwgLTEuMDUsIDAuOTYsIC0wLjEsIDAuMTgpO1xuICBhZGRCYWd1ZXR0ZSh0YWJsZSwgLTAuODIsIDAuOTYsIDAuMDUsIC0wLjEyKTtcbiAgYWRkQmFndWV0dGUodGFibGUsIC0wLjYwLCAwLjk2LCAtMC4wNSwgMC4wOCk7XG4gIGFkZEFydGlzYW5CcmVhZExvYWYodGFibGUsIDAuNTgsIDAuOTQsIC0wLjIyLCAweGM5ODIzYSk7XG4gIGFkZEFydGlzYW5CcmVhZExvYWYodGFibGUsIDEuMDUsIDAuOTQsIDAuMiwgMHhiODZkMjgpO1xuICBhZGRBcnRpc2FuQnJlYWRMb2FmKHRhYmxlLCAwLjAsIDAuODYsIDAuMCwgMHhkNDkyNDQpO1xuXG4gIHJldHVybiB7IHg6IC0xLjYsIHo6IC0zLjIgfTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGJ1aWxkQnV0Y2hlclNob3AoY3R4OiBTdG9yZUJ1aWxkQ29udGV4dCk6IHsgeDogbnVtYmVyOyB6OiBudW1iZXIgfSB7XG4gIGJ1aWxkU3RvcmVTaGVsbChjdHgpO1xuICBjb25zdCB7IGdyb3VwIH0gPSBjdHg7XG5cbiAgLy8gUmVmcmlnZXJhdGVkIHN0YWlubGVzcy1zdGVlbCBzdG9yYWdlIGFsb25nIGJhY2sgd2FsbCB3aXRoIG1hcmJsZWQgbWVhdCBjdXRzXG4gIGFkZEZyaWRnZUNhc2UoY3R4LCAwLCAtNS45LCA3LjYsIDEuMDUsIDB4YTgzMjMyLCBbMHhjOTRmNGYsIDB4ZGU3YTcyLCAweGE4MzIzMiwgMHhlYmJjYjRdLCB0cnVlLCAnbWVhdCcpO1xuXG4gIC8vIE1haW4gY3VydmVkLXN0eWxlIGdsYXNzIG1lYXQgZGlzcGxheSByZWZyaWdlcmF0b3JzXG4gIGFkZEZyaWRnZUNhc2UoY3R4LCAtMS42LCAtMS4yLCA0LjIsIDEuMTUsIDB4YTgzMjMyLCBbMHhiZjNmM2YsIDB4ZDY2YzY1LCAweGViY2FjM10sIGZhbHNlLCAnbWVhdCcpO1xuXG4gIC8vIEhlYXZ5IG9hayBidXRjaGVyLWJsb2NrIGN1dHRpbmcgY291bnRlciB3aXRoIGRldGFpbGVkIGN1dHRpbmcgYm9hcmQgJiBzdGVlbCBjbGVhdmVyXG4gIGNvbnN0IGJsb2NrID0gYWRkQ291bnRlcihjdHgsIDIuNCwgLTEuMiwgMi42LCAxLjE1LCAweGYyZjBlYywgMHhjMjhmNTUsIHRydWUpO1xuICBhZGRCb3goYmxvY2ssIDAuNzgsIDAuMDYsIDAuNTIsIC0wLjQ1LCAxLjA4LCAwLjA1LCAweGQ5YjM3ZSwgMC42KTtcbiAgLy8gU3RlZWwgY2xlYXZlciBibGFkZSAmIHdvb2RlbiBoYW5kbGVcbiAgYWRkQm94KGJsb2NrLCAwLjI0LCAwLjAxNSwgMC4xMSwgLTAuMzUsIDEuMTIsIDAuMDYsIDB4ZDRkY2UzLCAwLjE4LCAwLjg4KTtcbiAgYWRkQm94KGJsb2NrLCAwLjE0LCAwLjAyOCwgMC4wMzYsIC0wLjU0LCAxLjEyLCAwLjA2LCAweDU0MzQxZSwgMC43KTtcbiAgLy8gVGllZCByb2FzdCBvbiBjdXR0aW5nIGJvYXJkXG4gIGFkZEN5bGluZGVyKGJsb2NrLCAwLjA5LCAwLjA5LCAwLjI0LCAtMC42OCwgMS4xNiwgLTAuMDUsIDB4Yjg0MjNlLCAwLjU1KTtcblxuICAvLyBTaWRlIGNoaWxsZWQgZGVsaSBkaXNwbGF5IGFsb25nIGxlZnQgd2FsbFxuICBhZGRGcmlkZ2VDYXNlKGN0eCwgLTMuOSwgMi4yLCAxLjAsIDMuNiwgMHhhODMyMzIsIFsweGJmNGQ0MywgMHhkOTgwNmUsIDB4OTQyYTJhXSwgZmFsc2UsICdtZWF0Jyk7XG5cbiAgLy8gU3BpY2UsIG9pbCAmIG1hcmluYWRlIGJvdHRsZXMgcmFjayBvbiByaWdodCB3YWxsXG4gIGFkZFNoZWxmVW5pdChjdHgsIDMuOSwgMi4yLCAwLjk1LCAzLjYsIDB4N2YxZDFkLCBbMHhjOThmMmUsIDB4YTgzMjMyLCAweDQyNzAzYSwgMHhkZmNmYThdLCAxLjc1LCAzLCB0cnVlLCAnYm90dGxlcycpO1xuXG4gIC8vIEJ1dGNoZXIgYnJhc3MgaGFuZ2luZyBiYXIgYWNjZW50IG9uIGJhY2sgd2FsbFxuICBhZGRDeWxpbmRlcihncm91cCwgMC4wMywgMC4wMywgMy44LCAwLCAyLjU1LCAtNi4zNSwgMHhjNGExNjIsIDAuMjUsIDAuOCkucm90YXRpb24ueiA9IE1hdGguUEkgLyAyO1xuXG4gIHJldHVybiB7IHg6IDIuMiwgejogLTIuNyB9O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYnVpbGRGaXNoTWFya2V0KGN0eDogU3RvcmVCdWlsZENvbnRleHQpOiB7IHg6IG51bWJlcjsgejogbnVtYmVyIH0ge1xuICBidWlsZFN0b3JlU2hlbGwoY3R4KTtcbiAgY29uc3QgeyBncm91cCB9ID0gY3R4O1xuXG4gIC8vIFJlZnJpZ2VyYXRlZCBmaXNoIGRpc3BsYXlzIGFsb25nIGJhY2sgd2FsbFxuICBhZGRGcmlkZ2VDYXNlKGN0eCwgMCwgLTUuOSwgNy42LCAxLjA1LCAweDI0NmZhMywgWzB4OGViYWQxLCAweGRmZWVmYSwgMHhlYjhmNmEsIDB4NjI5OWJhXSwgdHJ1ZSwgJ2Zpc2gnKTtcblxuICAvLyBJY2UtZmlsbGVkIHNlYWZvb2QgZGlzcGxheSBiZWQgd2l0aCBzY3VscHRlZCBzaWx2ZXIgJiBzYWxtb24gZmlzaCArIGxlbW9uIHdlZGdlc1xuICBjb25zdCBpY2VCZWQgPSBuZXcgVEhSRUUuR3JvdXAoKTtcbiAgaWNlQmVkLnBvc2l0aW9uLnNldCgtMS4zLCAwLCAtMC44KTtcbiAgYWRkQm94KGljZUJlZCwgNC44LCAwLjc4LCAxLjY1LCAwLCAwLjM5LCAwLCAweDI0NmZhMywgMC4zOCwgMC4xMik7XG4gIGFkZEJveChpY2VCZWQsIDQuNjIsIDAuMTQsIDEuNDgsIDAsIDAuODMsIDAsIDB4ZTJmNWZmLCAwLjE1LCAwLjA4KTtcblxuICAvLyBTY3VscHRlZCBmaXNoIGFycmFuZ2VkIGNsZWFubHkgb24gdGhlIGNydXNoZWQgaWNlXG4gIGNvbnN0IGZpc2hDb2xvcnMgPSBbMHg4YWE3YmMsIDB4ZWI4NDYzLCAweDdiOThhZCwgMHhkY2U2ZWQsIDB4ZTg3YjU4LCAweDk1YjJjN107XG4gIGZvciAobGV0IGkgPSAwOyBpIDwgNjsgaSsrKSB7XG4gICAgY29uc3QgZnggPSAtMS44NSArIGkgKiAwLjc0O1xuICAgIGFkZFNjdWxwdGVkRmlzaChpY2VCZWQsIGZ4LCAwLjg5LCAwLjE4LCBmaXNoQ29sb3JzW2ldLCAoaSAlIDIgPT09IDAgPyAwLjEyIDogLTAuMTUpKTtcbiAgICBhZGRTY3VscHRlZEZpc2goaWNlQmVkLCBmeCArIDAuMDgsIDAuODksIC0wLjM0LCBmaXNoQ29sb3JzWyhpICsgMikgJSBmaXNoQ29sb3JzLmxlbmd0aF0sIE1hdGguUEkgKyAwLjEpO1xuICAgIC8vIEJyaWdodCB5ZWxsb3cgbGVtb24gc2xpY2VzIGJlc2lkZSBmaXNoXG4gICAgYWRkQ3lsaW5kZXIoaWNlQmVkLCAwLjA0NSwgMC4wNDUsIDAuMDE2LCBmeCAtIDAuMTgsIDAuOTEsIC0wLjA1LCAweGY3ZDgzYiwgMC40NSk7XG4gIH1cbiAgZ3JvdXAuYWRkKGljZUJlZCk7XG4gIGFkZExvY2FsQ29sbGlkZXIoY3R4LCAtMS4zLCAtMC44LCA0LjksIDEuNywgJ2Zpc2hfaWNlX3RyYXknKTtcblxuICAvLyBTZWFmb29kIHNlcnZpY2UgJiB3ZWlnaGluZyBjb3VudGVyXG4gIGNvbnN0IGNvdW50ZXIgPSBhZGRDb3VudGVyKGN0eCwgMi42LCAtMC44LCAyLjIsIDEuMTUsIDB4MTg0ZTc1LCAweGU1ZjBmNywgdHJ1ZSk7XG4gIGFkZEJveChjb3VudGVyLCAwLjM0LCAwLjA4LCAwLjMyLCAtMC41LCAxLjEsIDAuMDUsIDB4YzhkMmRiLCAwLjMsIDAuNyk7XG5cbiAgLy8gU2Vjb25kYXJ5IGNoaWxsZWQgc2hlbGxmaXNoIGNhc2UgbmVhciByaWdodCB3YWxsXG4gIGFkZEZyaWRnZUNhc2UoY3R4LCAzLjgsIDIuNiwgMS4xLCAzLjQsIDB4MjQ2ZmEzLCBbMHhlYjgwNjAsIDB4ZDRlNWYwLCAweDY1OGVhYl0sIGZhbHNlLCAnZmlzaCcpO1xuXG4gIC8vIE1hcml0aW1lIHNhdWNlcyAmIHRpbm5lZCBzZWFmb29kIHNoZWx2ZXMgb24gbGVmdCB3YWxsXG4gIGFkZFNoZWxmVW5pdChjdHgsIC0zLjksIDIuNiwgMC45NSwgMy40LCAweDE4NGU3NSwgWzB4NDI4YmJkLCAweGU4YzA0OCwgMHhkZTYyNDddLCAxLjcsIDMsIHRydWUsICdib3R0bGVzJyk7XG5cbiAgcmV0dXJuIHsgeDogMi40LCB6OiAtMi4zIH07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBidWlsZEZydWl0VmVnZXRhYmxlU2hvcChjdHg6IFN0b3JlQnVpbGRDb250ZXh0KTogeyB4OiBudW1iZXI7IHo6IG51bWJlciB9IHtcbiAgYnVpbGRTdG9yZVNoZWxsKGN0eCk7XG4gIGNvbnN0IHsgZ3JvdXAgfSA9IGN0eDtcblxuICAvLyBCYWNrIHdhbGwgcHJvZHVjZSBzaGVsdmVzIGZpbGxlZCB3aXRoIGNvbG9yZnVsIHByb2R1Y2UgY3JhdGVzXG4gIGFkZFNoZWxmVW5pdChjdHgsIDAsIC01LjgsIDguNiwgMS4wNSwgMHg1MjdkMzAsIFsweGRlM2YyYSwgMHhlYjk0MWMsIDB4NGY5OTMwLCAweGVkZDAzNCwgMHg3ZDQyOTldLCAxLjksIDMsIHRydWUsICdwcm9kdWNlJyk7XG5cbiAgLy8gMiBjZW50cmFsIHdvb2RlbiBwcm9kdWNlIGRpc3BsYXkgaXNsYW5kcyB3aXRoIGRpc3RpbmN0IHNjdWxwdGVkIGZydWl0ICYgdmVnZXRhYmxlIGNyYXRlc1xuICBjb25zdCBpc2xhbmQxID0gYWRkRGlzcGxheVRhYmxlKGN0eCwgLTIuMiwgLTAuNiwgMi44LCAyLjAsIDB4YmQ4YjRlLCAweDU0M2ExZiwgMC43OCk7XG4gIGFkZFByb2R1Y2VDcmF0ZShpc2xhbmQxLCAtMC44MiwgMC44MiwgMCwgMHhkOTJiMmIsICdhcHBsZXMnKTtcbiAgYWRkUHJvZHVjZUNyYXRlKGlzbGFuZDEsIDAuMCwgMC44MiwgMCwgMHhmMjg3MTgsICdvcmFuZ2VzJyk7XG4gIGFkZFByb2R1Y2VDcmF0ZShpc2xhbmQxLCAwLjgyLCAwLjgyLCAwLCAweGY3ZDgzYiwgJ2JhbmFuYXMnKTtcblxuICBjb25zdCBpc2xhbmQyID0gYWRkRGlzcGxheVRhYmxlKGN0eCwgMi4yLCAtMC42LCAyLjgsIDIuMCwgMHhiZDhiNGUsIDB4NTQzYTFmLCAwLjc4KTtcbiAgYWRkUHJvZHVjZUNyYXRlKGlzbGFuZDIsIC0wLjgyLCAwLjgyLCAwLCAweDUyOWMzYSwgJ2NhYmJhZ2VzJyk7XG4gIGFkZFByb2R1Y2VDcmF0ZShpc2xhbmQyLCAwLjAsIDAuODIsIDAsIDB4ZjI3YjI0LCAnY2Fycm90cycpO1xuICBhZGRQcm9kdWNlQ3JhdGUoaXNsYW5kMiwgMC44MiwgMC44MiwgMCwgMHg1ZTI4NzUsICdlZ2dwbGFudHMnKTtcblxuICAvLyBEaWdpdGFsIHByb2R1Y2Ugd2VpZ2hpbmcgc2NhbGUgc3RhbmQgaW4gZnJvbnQtbGVmdFxuICBjb25zdCBzY2FsZUJhc2UgPSBhZGREaXNwbGF5VGFibGUoY3R4LCAtMy40LCAzLjAsIDEuMiwgMS4wLCAweGUzZGNkMCwgMHgzZTYxMjUsIDAuODYpO1xuICBhZGRDeWxpbmRlcihzY2FsZUJhc2UsIDAuMjUsIDAuMjgsIDAuMSwgMCwgMC45NCwgMC4wNiwgMHhjNGNjZDQsIDAuMjUsIDAuOCk7XG4gIGFkZEN5bGluZGVyKHNjYWxlQmFzZSwgMC4wMzUsIDAuMDM1LCAwLjM2LCAwLCAxLjE1LCAtMC4yMiwgMHg0YjU0NWUsIDAuMywgMC43KTtcbiAgYWRkQm94KHNjYWxlQmFzZSwgMC4zNiwgMC4yMiwgMC4wNiwgMCwgMS4zNiwgLTAuMjIsIDB4MjIyYzMyLCAwLjM1KTtcbiAgYWRkQm94KHNjYWxlQmFzZSwgMC4zMCwgMC4xNSwgMC4wMiwgMCwgMS4zNiwgLTAuMTgsIDB4NWNlMDgyLCAwLjIsIDAuMSwgZmFsc2UpO1xuXG4gIC8vIENhc2hpZXIgY291bnRlciBvbiByaWdodC1mcm9udFxuICBhZGRDb3VudGVyKGN0eCwgMy4yLCAzLjIsIDIuNiwgMS4wLCAweDQyNzAyNiwgMHhlZGU0ZDUsIHRydWUpO1xuXG4gIC8vIERlY29yYXRpdmUgZ3JlZW4gbWFya2V0IGF3bmluZyB2YWxhbmNlIG9uIGludGVyaW9yIGJhY2sgd2FsbFxuICBhZGRCb3goZ3JvdXAsIDguNiwgMC4yNiwgMC4zOCwgMCwgMi42OCwgLTYuMTgsIDB4NGM4ZjJjLCAwLjY1KTtcblxuICByZXR1cm4geyB4OiAzLjIsIHo6IDEuOCB9O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYnVpbGREYWlyeUNoZWVzZVNob3AoY3R4OiBTdG9yZUJ1aWxkQ29udGV4dCk6IHsgeDogbnVtYmVyOyB6OiBudW1iZXIgfSB7XG4gIGJ1aWxkU3RvcmVTaGVsbChjdHgpO1xuICBjb25zdCB7IGdyb3VwIH0gPSBjdHg7XG5cbiAgLy8gQmFjayB3YWxsIHRhbGwgcmVmcmlnZXJhdGVkIG1pbGsgY2FydG9ucyAmIHlvZ3VydCBkaXNwbGF5c1xuICBhZGRGcmlkZ2VDYXNlKGN0eCwgMCwgLTUuOSwgOC42LCAxLjA1LCAweGM5OTYyNCwgWzB4ZmZmZmZmLCAweDdjYmZlOCwgMHhmMmQ5OGQsIDB4ZWI5ZWIzXSwgdHJ1ZSwgJ2RhaXJ5Jyk7XG5cbiAgLy8gTGVmdCB3YWxsIGNoaWxsZWQgYnV0dGVyLCBrZWZpciAmIHlvZ3VydCBzZWN0aW9uXG4gIGFkZEZyaWRnZUNhc2UoY3R4LCAtNC40LCAtMC40LCAxLjA1LCA1LjQsIDB4Yzk5NjI0LCBbMHhmN2U4YTgsIDB4ZmZmZmZmLCAweDhjYzllOCwgMHhlZGI4NThdLCB0cnVlLCAnZGFpcnknKTtcblxuICAvLyBDZW50ZXIgd29vZGVuIGNoZWVzZSB3aGVlbCB0YXN0aW5nICYgZGlzcGxheSB0YWJsZSB3aXRoIHdoZWVscyArIGN1dCB3ZWRnZXNcbiAgY29uc3QgY2hlZXNlVGFibGUgPSBhZGREaXNwbGF5VGFibGUoY3R4LCAwLjIsIC0wLjYsIDMuMCwgMi4wLCAweGMyOGU1MiwgMHg2MzQ1MjQsIDAuODQpO1xuICBhZGRDaGVlc2VXaGVlbFdpdGhXZWRnZShjaGVlc2VUYWJsZSwgLTAuODIsIDAuODgsIC0wLjI4LCAwLjM2LCAwLjIyLCAweGQ0OTYyYSwgMHhmN2Q2NmIpO1xuICBhZGRDaGVlc2VXaGVlbFdpdGhXZWRnZShjaGVlc2VUYWJsZSwgMC4xNSwgMC44OCwgMC4yNCwgMC4zMiwgMC4yLCAweGI4MzgyYywgMHhmNWNiNWMpOyAvLyBFZGFtIHJlZCB3YXggcmluZFxuICBhZGRDaGVlc2VXaGVlbFdpdGhXZWRnZShjaGVlc2VUYWJsZSwgMC44NSwgMC44OCwgLTAuMjIsIDAuMjgsIDAuMTgsIDB4ZjJlNGJjLCAweGZjZjZlMyk7IC8vIEJyaWUvQ2FtZW1iZXJ0XG5cbiAgLy8gRGFpcnkgc2VydmljZSBjb3VudGVyIG9uIHJpZ2h0XG4gIGFkZENvdW50ZXIoY3R4LCAzLjIsIDIuMiwgMi44LCAxLjA1LCAweDllNzIxMCwgMHhmY2Y2ZTgsIHRydWUpO1xuXG4gIC8vIEdsYXNzIG1pbGsgYm90dGxlIGNyYXRlIG5lYXIgZnJvbnQtbGVmdFxuICBjb25zdCBjcmF0ZSA9IGFkZERpc3BsYXlUYWJsZShjdHgsIC0zLjIsIDMuMiwgMS44LCAxLjEsIDB4ZWRlNmRhLCAweDk0NzM0MiwgMC43Mik7XG4gIGZvciAobGV0IGkgPSAwOyBpIDwgNjsgaSsrKSB7XG4gICAgY29uc3QgbXggPSAtMC41OCArIChpICUgMykgKiAwLjU2O1xuICAgIGNvbnN0IG16ID0gaSA8IDMgPyAtMC4yNCA6IDAuMjQ7XG4gICAgYWRkQ3lsaW5kZXIoY3JhdGUsIDAuMDg1LCAwLjA5NSwgMC4yNCwgbXgsIDAuODgsIG16LCAweGZjZmNmYywgMC4yMik7XG4gICAgYWRkQ3lsaW5kZXIoY3JhdGUsIDAuMDQyLCAwLjA4LCAwLjEwLCBteCwgMS4wNCwgbXosIDB4ZmNmY2ZjLCAwLjIyKTtcbiAgICBhZGRDeWxpbmRlcihjcmF0ZSwgMC4wNDYsIDAuMDQ2LCAwLjA0NSwgbXgsIDEuMTEsIG16LCBpICUgMiA9PT0gMCA/IDB4MmU4MmJmIDogMHhkOTQ4NDgsIDAuMywgMC40KTtcbiAgfVxuXG4gIC8vIFdhcm0gYnJhc3MgYWNjZW50IGJhclxuICBhZGRCb3goZ3JvdXAsIDQuMiwgMC4xLCAwLjEsIDAsIDIuOCwgLTYuMywgMHhjNGExNjIsIDAuMywgMC43NSk7XG5cbiAgcmV0dXJuIHsgeDogMy4yLCB6OiAwLjggfTtcbn1cbiIsICJpbXBvcnQgKiBhcyBUSFJFRSBmcm9tICd0aHJlZSc7XG5pbXBvcnQgdHlwZSB7IFN0b3JlQnVpbGRDb250ZXh0IH0gZnJvbSAnLi4vdHlwZXMnO1xuaW1wb3J0IHtcbiAgYWRkQmVuY2gsXG4gIGFkZEJveCxcbiAgYWRkQ291bnRlcixcbiAgYWRkQ3lsaW5kZXIsXG4gIGFkZERpc3BsYXlUYWJsZSxcbiAgYWRkTG9jYWxDb2xsaWRlcixcbiAgYWRkU2hlbGZVbml0LFxuICBhZGRTbWFsbFBsYW50LFxuICBidWlsZFN0b3JlU2hlbGwsXG59IGZyb20gJy4vc3RvcmVIZWxwZXJzJztcbmltcG9ydCB7XG4gIGFkZERldGFpbGVkTWFubmVxdWluLFxuICBhZGRIYW5naW5nR2FybWVudCxcbiAgYWRkUGVyZnVtZUZsYWNvbixcbiAgYWRkU2hvZVBhaXIsXG59IGZyb20gJy4vZGV0YWlsZWRHb29kcyc7XG5cbmZ1bmN0aW9uIGFkZENsb3RoZXNSYWNrKFxuICBjdHg6IFN0b3JlQnVpbGRDb250ZXh0LFxuICBseDogbnVtYmVyLFxuICBsejogbnVtYmVyLFxuICBsdzogbnVtYmVyLFxuICBnYXJtZW50Q29sb3JzOiBudW1iZXJbXSxcbiAgZHJlc3NlcyA9IGZhbHNlXG4pOiB2b2lkIHtcbiAgY29uc3QgZyA9IG5ldyBUSFJFRS5Hcm91cCgpO1xuICBnLnBvc2l0aW9uLnNldChseCwgMCwgbHopO1xuXG4gIC8vIFNsZWVrIGJydXNoZWQgY2hyb21lIGZyYW1lXG4gIGFkZEN5bGluZGVyKGcsIDAuMDI0LCAwLjAyNCwgMS41NiwgLWx3IC8gMiArIDAuMDgsIDAuNzgsIDAsIDB4YzJjYmQ0LCAwLjIsIDAuODUpO1xuICBhZGRDeWxpbmRlcihnLCAwLjAyNCwgMC4wMjQsIDEuNTYsIGx3IC8gMiAtIDAuMDgsIDAuNzgsIDAsIDB4YzJjYmQ0LCAwLjIsIDAuODUpO1xuICBhZGRCb3goZywgbHcsIDAuMDM4LCAwLjAzOCwgMCwgMS41NSwgMCwgMHhjMmNiZDQsIDAuMiwgMC44NSk7XG4gIGFkZEJveChnLCBsdywgMC4wNSwgMC40OCwgMCwgMC4wNCwgMCwgMHgzNTNjNDUsIDAuNDgsIDAuNDUpO1xuXG4gIC8vIEhhbmdpbmcgc2N1bHB0ZWQgc2hpcnRzLCBqYWNrZXRzICYgZHJlc3NlcyBvbiB3aXJlIGhhbmdlcnNcbiAgY29uc3QgY291bnQgPSBNYXRoLm1heCg0LCBNYXRoLmZsb29yKChsdyAtIDAuMykgLyAwLjI4KSk7XG4gIGZvciAobGV0IGkgPSAwOyBpIDwgY291bnQ7IGkrKykge1xuICAgIGNvbnN0IGd4ID0gLWx3IC8gMiArIDAuMjQgKyAoaSAqIChsdyAtIDAuNDgpKSAvIE1hdGgubWF4KDEsIGNvdW50IC0gMSk7XG4gICAgY29uc3QgY29sID0gZ2FybWVudENvbG9yc1tpICUgZ2FybWVudENvbG9ycy5sZW5ndGhdO1xuICAgIGFkZEhhbmdpbmdHYXJtZW50KGcsIGd4LCAxLjU0LCAwLCBjb2wsIGRyZXNzZXMgJiYgaSAlIDIgPT09IDApO1xuICB9XG5cbiAgY3R4Lmdyb3VwLmFkZChnKTtcbiAgYWRkTG9jYWxDb2xsaWRlcihjdHgsIGx4LCBseiwgbHcsIDAuNTYsIGAke2N0eC5kZWYuaWR9X3JhY2tgKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGJ1aWxkQ2xvdGhpbmdTdG9yZShjdHg6IFN0b3JlQnVpbGRDb250ZXh0KTogeyB4OiBudW1iZXI7IHo6IG51bWJlciB9IHtcbiAgYnVpbGRTdG9yZVNoZWxsKGN0eCk7XG4gIGNvbnN0IHsgZ3JvdXAgfSA9IGN0eDtcblxuICAvLyAzIGNoYW5naW5nIHJvb20gY3ViaWNsZXMgYWxvbmcgYmFjay1sZWZ0IHdhbGwgd2l0aCBtaXJyb3JzICYgZHJhcGVkIGN1cnRhaW5zXG4gIGZvciAobGV0IGkgPSAwOyBpIDwgMzsgaSsrKSB7XG4gICAgY29uc3QgY3ggPSAtNy4yICsgaSAqIDIuMTtcbiAgICBhZGRCb3goZ3JvdXAsIDAuMTIsIDIuNCwgMi4wLCBjeCwgMS4yLCAtMy43LCAweGUzZGNlOCwgMC42Mik7XG4gICAgYWRkQm94KGdyb3VwLCAwLjkyLCAyLjIsIDAuMDYsIGN4ICsgMC41NSwgMS4xNSwgLTIuNzUsIDB4NTI0ODZlLCAwLjg1KTtcbiAgICBhZGRCb3goZ3JvdXAsIDAuOSwgMS44NSwgMC4wNSwgY3ggKyAxLjAsIDEuMTUsIC00LjY1LCAweGQ0ZWFmNywgMC4wNiwgMC45LCBmYWxzZSk7XG4gIH1cbiAgYWRkTG9jYWxDb2xsaWRlcihjdHgsIC00LjEsIC0zLjcsIDYuNCwgMi4xLCAnY2xvdGhpbmdfY2hhbmdpbmdfcm9vbXMnKTtcblxuICAvLyBGb2xkZWQgc3dlYXRlciAmIGRlbmltIHN0YWNrcyBhbG9uZyBiYWNrLXJpZ2h0IHdhbGxcbiAgYWRkU2hlbGZVbml0KFxuICAgIGN0eCxcbiAgICA0LjQsXG4gICAgLTQuMSxcbiAgICA2LjgsXG4gICAgMC45LFxuICAgIDB4NDUzZTVjLFxuICAgIFsweGUwY2ViYSwgMHg1Mjc0OTYsIDB4Yzk1ZjczLCAweDM0NDY1NywgMHhlYmUwZDFdLFxuICAgIDIuMCxcbiAgICA0LFxuICAgIHRydWUsXG4gICAgJ2ZvbGRlZF9jbG90aGVzJ1xuICApO1xuXG4gIC8vIDMgZnJlZXN0YW5kaW5nIGNsb3RoaW5nIHJhY2tzIHdpdGggc2N1bHB0ZWQgaGFuZ2luZyBnYXJtZW50c1xuICBhZGRDbG90aGVzUmFjayhjdHgsIC01LjYsIDAuOCwgMy4yLCBbMHgyYTQ1NjMsIDB4NDk2NjgyLCAweGQ0ZGZlOCwgMHg4Mjk5YjNdLCBmYWxzZSk7XG4gIGFkZENsb3RoZXNSYWNrKGN0eCwgLTEuMiwgLTAuNCwgMy4yLCBbMHhiZjUyNjUsIDB4ZTA5NmEzLCAweGYwZTJkYywgMHg3MzM0NDVdLCB0cnVlKTtcbiAgYWRkQ2xvdGhlc1JhY2soY3R4LCA0LjQsIDAuOCwgMy4yLCBbMHg0NTcwNTQsIDB4N2ZhMzg1LCAweGUwZDViZSwgMHgyZjQyMzddLCBmYWxzZSk7XG5cbiAgLy8gMiBkZXRhaWxlZCBtYW5uZXF1aW5zIG9uIG1hcmJsZS9icmFzcyBwZWRlc3RhbHMgbmVhciBmcm9udCBkaXNwbGF5IHdpbmRvd3NcbiAgYWRkRGV0YWlsZWRNYW5uZXF1aW4oZ3JvdXAsIC02LjIsIDMuNCwgMHhiZjUyNjUsIDB4MmEzNDQyKTtcbiAgYWRkRGV0YWlsZWRNYW5uZXF1aW4oZ3JvdXAsIDYuMiwgMy40LCAweDM1NTg3YSwgMHhkOWNiYjgpO1xuICBhZGRMb2NhbENvbGxpZGVyKGN0eCwgLTYuMiwgMy40LCAwLjk1LCAwLjk1LCAnbWFubmVxdWluX2wnKTtcbiAgYWRkTG9jYWxDb2xsaWRlcihjdHgsIDYuMiwgMy40LCAwLjk1LCAwLjk1LCAnbWFubmVxdWluX3InKTtcblxuICAvLyBCb3V0aXF1ZSBjaGVja291dCBjb3VudGVyIG9uIHJpZ2h0XG4gIGFkZENvdW50ZXIoY3R4LCA2LjIsIC0xLjYsIDIuOCwgMC45NSwgMHg0NTNlNWMsIDB4ZjJlZWU4LCB0cnVlKTtcblxuICByZXR1cm4geyB4OiA2LjIsIHo6IC0yLjggfTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGJ1aWxkU2hvZVN0b3JlKGN0eDogU3RvcmVCdWlsZENvbnRleHQpOiB7IHg6IG51bWJlcjsgejogbnVtYmVyIH0ge1xuICBidWlsZFN0b3JlU2hlbGwoY3R4KTtcbiAgY29uc3QgeyBncm91cCB9ID0gY3R4O1xuXG4gIC8vIFNob2UgZGlzcGxheSB3YWxscyBhbG9uZyBiYWNrLCBsZWZ0LCBhbmQgcmlnaHQgd2FsbHMgc3RvY2tlZCB3aXRoIHJlYWxpc3RpYyBzaG9lIHBhaXJzXG4gIGNvbnN0IHNob2VDb2xvcnMgPSBbMHgyNjI5MzAsIDB4ODI0YTJkLCAweGNmM2UzZSwgMHhlZGVkZWQsIDB4MzM2NTk2LCAweGJmOTE1Ml07XG4gIGFkZFNoZWxmVW5pdChjdHgsIDAsIC00LjEsIDEwLjYsIDAuODUsIDB4NjEzZTI4LCBzaG9lQ29sb3JzLCAyLjAsIDQsIHRydWUsICdzaG9lcycpO1xuICBhZGRTaGVsZlVuaXQoY3R4LCAtNi4xLCAtMC40LCAwLjg1LCA1LjIsIDB4NjEzZTI4LCBzaG9lQ29sb3JzLCAxLjksIDQsIHRydWUsICdzaG9lcycpO1xuICBhZGRTaGVsZlVuaXQoY3R4LCA2LjEsIC0wLjQsIDAuODUsIDUuMiwgMHg2MTNlMjgsIHNob2VDb2xvcnMsIDEuOSwgNCwgdHJ1ZSwgJ3Nob2VzJyk7XG5cbiAgLy8gVHdvIHVwaG9sc3RlcmVkIGxlYXRoZXIgdHJ5LW9uIHNlYXRpbmcgYmVuY2hlcyBpbiB0aGUgbWlkZGxlXG4gIGFkZEJlbmNoKGN0eCwgLTIuMSwgMC4yLCAyLjgsIDAuODUsIDB4YWI2ZjQxLCAweDM2MjYxYik7XG4gIGFkZEJlbmNoKGN0eCwgMi4xLCAwLjIsIDIuOCwgMC44NSwgMHhhYjZmNDEsIDB4MzYyNjFiKTtcblxuICAvLyBGZWF0dXJlZCBzaG9lIGRpc3BsYXkgaXNsYW5kIHdpdGggc2hvZWJveGVzICYgaGVybyBzbmVha2VyL2Jvb3QgcGFpcnNcbiAgY29uc3QgcGxhdEwgPSBhZGREaXNwbGF5VGFibGUoY3R4LCAtNC40LCAzLjAsIDIuMiwgMS4xNSwgMHhlZGU0ZDgsIDB4NjEzZTI4LCAwLjU2KTtcbiAgYWRkQm94KHBsYXRMLCAwLjQyLCAwLjE2LCAwLjI4LCAtMC41OCwgMC42OCwgMCwgMHhjZjNlM2UsIDAuNSk7XG4gIGFkZEJveChwbGF0TCwgMC40MiwgMC4xNiwgMC4yOCwgLTAuNTgsIDAuODQsIDAuMDQsIDB4MzM2NTk2LCAwLjUpO1xuICBhZGRTaG9lUGFpcihwbGF0TCwgMC4wNSwgMC42MCwgMC4xOCwgMHhjZjNlM2UsIDEuMTUpO1xuICBhZGRTaG9lUGFpcihwbGF0TCwgMC42MiwgMC42MCwgLTAuMTQsIDB4MjYyOTMwLCAxLjE1KTtcbiAgYWRkU2hvZVBhaXIocGxhdEwsIDAuMDUsIDAuNjAsIC0wLjI1LCAweGY1ZjVmNSwgMS4xNSk7XG5cbiAgLy8gQ2FzaGllciBjb3VudGVyIG9uIGZyb250LXJpZ2h0XG4gIGFkZENvdW50ZXIoY3R4LCA0LjEsIDMuMCwgMi42LCAwLjk1LCAweDU5MzQxZiwgMHhmNWVmZTgsIHRydWUpO1xuXG4gIC8vIEZyYW1lZCB0cnktb24gbWlycm9yIG5lYXIgbGVmdCB3YWxsXG4gIGFkZEJveChncm91cCwgMC4wOSwgMS41NSwgMC44MiwgLTUuNDIsIDAuNzgsIDIuOCwgMHg0YTMyMjIsIDAuNSk7XG4gIGFkZEJveChncm91cCwgMC4wNiwgMS40NCwgMC43MiwgLTUuMzgsIDAuNzgsIDIuOCwgMHhkNGVhZjcsIDAuMDYsIDAuOSk7XG5cbiAgcmV0dXJuIHsgeDogNC4xLCB6OiAxLjggfTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGJ1aWxkUGhhcm1hY3koY3R4OiBTdG9yZUJ1aWxkQ29udGV4dCk6IHsgeDogbnVtYmVyOyB6OiBudW1iZXIgfSB7XG4gIGJ1aWxkU3RvcmVTaGVsbChjdHgpO1xuICBjb25zdCB7IGdyb3VwIH0gPSBjdHg7XG5cbiAgLy8gSWxsdW1pbmF0ZWQgZ3JlZW4gbWVkaWNhbCBjcm9zcyBvbiBiYWNrIHdhbGxcbiAgY29uc3QgY3Jvc3NNYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoe1xuICAgIGNvbG9yOiAweDE2OWM2NSxcbiAgICBlbWlzc2l2ZTogMHgxMDdhNGUsXG4gICAgZW1pc3NpdmVJbnRlbnNpdHk6IDAuNDUsXG4gICAgcm91Z2huZXNzOiAwLjMsXG4gIH0pO1xuICBjb25zdCBjMSA9IG5ldyBUSFJFRS5NZXNoKG5ldyBUSFJFRS5Cb3hHZW9tZXRyeSgxLjE1LCAwLjM0LCAwLjEyKSwgY3Jvc3NNYXQpO1xuICBjMS5wb3NpdGlvbi5zZXQoMCwgMi42OCwgLTQuNjUpO1xuICBjb25zdCBjMiA9IG5ldyBUSFJFRS5NZXNoKG5ldyBUSFJFRS5Cb3hHZW9tZXRyeSgwLjM0LCAxLjE1LCAwLjEyKSwgY3Jvc3NNYXQpO1xuICBjMi5wb3NpdGlvbi5zZXQoMCwgMi42OCwgLTQuNjUpO1xuICBncm91cC5hZGQoYzEsIGMyKTtcblxuICAvLyBUYWxsIGNsZWFuIHdoaXRlIG1lZGljaW5lIGNhYmluZXRzIGJlaGluZCBwaGFybWFjaXN0IGNvdW50ZXJcbiAgY29uc3QgbWVkQ29sb3JzID0gWzB4MTY5YzY1LCAweDUyYmE5MiwgMHg0ZTllZTAsIDB4ZWI5YzUyLCAweGUwNjM1Y107XG4gIGFkZFNoZWxmVW5pdChjdHgsIC0zLjQsIC00LjE1LCA1LjQsIDAuOCwgMHhkNmUzZGUsIG1lZENvbG9ycywgMi4xLCA0LCB0cnVlLCAnbWVkaWNpbmUnKTtcbiAgYWRkU2hlbGZVbml0KGN0eCwgMy40LCAtNC4xNSwgNS40LCAwLjgsIDB4ZDZlM2RlLCBtZWRDb2xvcnMsIDIuMSwgNCwgdHJ1ZSwgJ21lZGljaW5lJyk7XG5cbiAgLy8gUGhhcm1hY2lzdCBzZXJ2aWNlIGNvdW50ZXIgd2l0aCByZWZsZWN0aXZlIGNsZWFyIGdsYXNzIHBhcnRpdGlvblxuICBjb25zdCBjb3VudGVyID0gYWRkQ291bnRlcihjdHgsIDAsIC0yLjAsIDcuMiwgMC45NSwgMHgwZjZiNDcsIDB4ZmZmZmZmLCB0cnVlKTtcbiAgY29uc3QgZ3VhcmQgPSBuZXcgVEhSRUUuTWVzaChcbiAgICBuZXcgVEhSRUUuQm94R2VvbWV0cnkoNi44LCAwLjU4LCAwLjA1KSxcbiAgICBuZXcgVEhSRUUuTWVzaFBoeXNpY2FsTWF0ZXJpYWwoe1xuICAgICAgY29sb3I6IDB4ZTZmN2ZmLFxuICAgICAgdHJhbnNwYXJlbnQ6IHRydWUsXG4gICAgICBvcGFjaXR5OiAwLjI4LFxuICAgICAgcm91Z2huZXNzOiAwLjA1LFxuICAgICAgY2xlYXJjb2F0OiAxLjAsXG4gICAgfSlcbiAgKTtcbiAgZ3VhcmQucG9zaXRpb24uc2V0KDAsIDEuMzUsIDAuMzUpO1xuICBjb3VudGVyLmFkZChndWFyZCk7XG5cbiAgLy8gT1RDIHdlbGxuZXNzICYgcGhhcm1hY3kgc2hlbHZlcyBpbiBjZW50cmFsLWxlZnQgJiBjZW50cmFsLXJpZ2h0IHpvbmVzXG4gIGFkZFNoZWxmVW5pdChjdHgsIC01LjYsIDAuOCwgMy42LCAwLjksIDB4MjQ4MDVlLCBtZWRDb2xvcnMsIDEuNjUsIDMsIHRydWUsICdtZWRpY2luZScpO1xuICBhZGRTaGVsZlVuaXQoY3R4LCA1LjYsIDAuOCwgMy42LCAwLjksIDB4MjQ4MDVlLCBtZWRDb2xvcnMsIDEuNjUsIDMsIHRydWUsICdtZWRpY2luZScpO1xuXG4gIC8vIFdhaXRpbmcgYXJlYSB3aXRoIGNvbWZvcnRhYmxlIGJlbmNoICYgcGxhbnQgb24gZnJvbnQtbGVmdFxuICBhZGRCZW5jaChjdHgsIC01LjgsIDMuNCwgMy4yLCAwLjgsIDB4NThhYjhiLCAweDM1NDI0YSk7XG4gIGFkZFNtYWxsUGxhbnQoZ3JvdXAsIC03LjgsIDMuNCwgMHhmMmY0ZjUsIDEuMCk7XG5cbiAgLy8gV2VsbG5lc3MgJiB2aXRhbWluIHByb2R1Y3QgY2FiaW5ldCBvbiBmcm9udC1yaWdodFxuICBhZGRTaGVsZlVuaXQoY3R4LCA1LjgsIDMuNCwgMy4yLCAwLjg1LCAweGQ2ZTNkZSwgWzB4NWViYTk0LCAweGViYzk2MCwgMHg2ZWFlZTBdLCAxLjU1LCAzLCB0cnVlLCAnbWVkaWNpbmUnKTtcblxuICByZXR1cm4geyB4OiAwLCB6OiAtMy4yIH07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBidWlsZENvc21ldGljc1BlcmZ1bWVTdG9yZShjdHg6IFN0b3JlQnVpbGRDb250ZXh0KTogeyB4OiBudW1iZXI7IHo6IG51bWJlciB9IHtcbiAgYnVpbGRTdG9yZVNoZWxsKGN0eCk7XG4gIGNvbnN0IHsgZ3JvdXAgfSA9IGN0eDtcblxuICBjb25zdCBiZWF1dHlQYWxldHRlID0gWzB4ZWI5ZWI1LCAweGUwY2JiMCwgMHhjZjYzODcsIDB4ZmFmYWZhLCAweGJjODJlMCwgMHhmMGM3NmVdO1xuXG4gIC8vIEJhY2sgd2FsbCBpbGx1bWluYXRlZCBjb3NtZXRpYyAmIHBlcmZ1bWUgc2hlbHZlc1xuICBhZGRTaGVsZlVuaXQoY3R4LCAwLCAtNC4xLCAxMC42LCAwLjg1LCAweDhjMzc1MiwgYmVhdXR5UGFsZXR0ZSwgMi4wLCA0LCB0cnVlLCAnY29zbWV0aWNzJyk7XG5cbiAgLy8gU2lkZSB2YW5pdHkgbWlycm9ycyB3aXRoIGJyYXNzIHN0dWRpby1saWdodCBmcmFtaW5nIGFsb25nIGxlZnQgJiByaWdodCB3YWxsc1xuICBmb3IgKGNvbnN0IHN4IG9mIFstNi40NSwgNi40NV0pIHtcbiAgICBhZGRCb3goZ3JvdXAsIDAuMDgsIDEuNzUsIDQuNCwgc3gsIDEuNjUsIC0wLjQsIDB4ZDhlZWY4LCAwLjA2LCAwLjkyKTtcbiAgICBhZGRCb3goZ3JvdXAsIDAuMTQsIDAuMSwgNC41LCBzeCwgMi41NSwgLTAuNCwgMHhkNGFmMzcsIDAuMjIsIDAuNzgpO1xuICB9XG5cbiAgLy8gVHdvIGNoaWMgcGVyZnVtZSBkaXNwbGF5IGlzbGFuZHMgd2l0aCBmYWNldGVkIGdsYXNzIHBlcmZ1bWUgZmxhY29ucyAmIGxpcHN0aWNrIHRlc3RlcnNcbiAgZm9yIChjb25zdCBweCBvZiBbLTIuOCwgMi44XSkge1xuICAgIGNvbnN0IGlzbGFuZCA9IGFkZERpc3BsYXlUYWJsZShjdHgsIHB4LCAwLjIsIDIuNiwgMS4zLCAweGY3ZWJmMCwgMHhjNDlhNmMsIDAuODYpO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgNjsgaSsrKSB7XG4gICAgICBjb25zdCBieCA9IC0wLjg4ICsgKGkgJSAzKSAqIDAuODg7XG4gICAgICBjb25zdCBieiA9IGkgPCAzID8gLTAuMjggOiAwLjI4O1xuICAgICAgYWRkUGVyZnVtZUZsYWNvbihpc2xhbmQsIGJ4LCAwLjkwLCBieiwgYmVhdXR5UGFsZXR0ZVtpICUgYmVhdXR5UGFsZXR0ZS5sZW5ndGhdLCAxLjE1KTtcbiAgICB9XG4gIH1cblxuICAvLyBCZWF1dHkgY29uc3VsdGF0aW9uICYgY2hlY2tvdXQgY291bnRlciBvbiBmcm9udC1yaWdodFxuICBhZGRDb3VudGVyKGN0eCwgNC4yLCAzLjIsIDIuOCwgMC45NSwgMHg4YzM3NTIsIDB4ZmNmMmY1LCB0cnVlKTtcblxuICAvLyBDb3NtZXRpYyB0ZXN0ZXIgdmFuaXR5IHRhYmxlIHdpdGggbGlwc3RpY2tzICYgbWlycm9yIG9uIGZyb250LWxlZnRcbiAgY29uc3QgdmFuaXR5ID0gYWRkRGlzcGxheVRhYmxlKGN0eCwgLTQuMiwgMy4yLCAyLjYsIDAuOTUsIDB4ZjJkZmU2LCAweGM0OWE2YywgMC44NSk7XG4gIGZvciAobGV0IGkgPSAwOyBpIDwgNTsgaSsrKSB7XG4gICAgY29uc3QgbHggPSAtMC44ICsgaSAqIDAuNDtcbiAgICBhZGRDeWxpbmRlcih2YW5pdHksIDAuMDI1LCAwLjAyNSwgMC4wOSwgbHgsIDAuOTMsIDAsIDB4MWUyMjI4LCAwLjI1LCAwLjYpO1xuICAgIGFkZEN5bGluZGVyKHZhbml0eSwgMC4wMiwgMC4wMiwgMC4wNSwgbHgsIDEuMCwgMCwgWzB4YzkyYTQ4LCAweGQ5NGU2YywgMHhiODI0MzgsIDB4ZTg3MzhhLCAweDllMmE0Ml1baV0sIDAuMzUpO1xuICB9XG5cbiAgcmV0dXJuIHsgeDogNC4yLCB6OiAyLjAgfTtcbn1cbiIsICJpbXBvcnQgKiBhcyBUSFJFRSBmcm9tICd0aHJlZSc7XG5pbXBvcnQgdHlwZSB7IFN0b3JlQnVpbGRDb250ZXh0IH0gZnJvbSAnLi4vdHlwZXMnO1xuaW1wb3J0IHtcbiAgYWRkQmVuY2gsXG4gIGFkZEJveCxcbiAgYWRkQ291bnRlcixcbiAgYWRkQ3lsaW5kZXIsXG4gIGFkZERpc3BsYXlUYWJsZSxcbiAgYWRkTG9jYWxDb2xsaWRlcixcbiAgYWRkU2hlbGZVbml0LFxuICBhZGRTbWFsbFBsYW50LFxuICBhZGRTcGhlcmUsXG4gIGJ1aWxkU3RvcmVTaGVsbCxcbn0gZnJvbSAnLi9zdG9yZUhlbHBlcnMnO1xuaW1wb3J0IHsgYWRkTGFwdG9wUHJvcCwgYWRkU21hcnRwaG9uZVN0YW5kIH0gZnJvbSAnLi9kZXRhaWxlZEdvb2RzJztcbmltcG9ydCB7IGNyZWF0ZVRWU2NyZWVuVGV4dHVyZSB9IGZyb20gJy4uL3N5c3RlbXMvdGV4dHVyZXMnO1xuXG5leHBvcnQgZnVuY3Rpb24gYnVpbGRFbGVjdHJvbmljc1N0b3JlKGN0eDogU3RvcmVCdWlsZENvbnRleHQpOiB7IHg6IG51bWJlcjsgejogbnVtYmVyIH0ge1xuICBidWlsZFN0b3JlU2hlbGwoY3R4KTtcbiAgY29uc3QgeyBncm91cCB9ID0gY3R4O1xuXG4gIC8vIEJhY2sgd2FsbCBnYWxsZXJ5IG9mIG1vdW50ZWQgNEsgZmxhdC1zY3JlZW4gVFZzIHdpdGggdml2aWQgbGFuZHNjYXBlIHNjcmVlbiB0ZXh0dXJlc1xuICBmb3IgKGxldCBpID0gMDsgaSA8IDQ7IGkrKykge1xuICAgIGNvbnN0IHR4ID0gLTYuMCArIGkgKiA0LjA7XG4gICAgYWRkQm94KGdyb3VwLCAyLjc4LCAxLjYyLCAwLjEyLCB0eCwgMS45NSwgLTQuNiwgMHgxNzFjMjQsIDAuMywgMC41NSk7XG4gICAgY29uc3Qgc2NyZWVuVGV4ID0gY3JlYXRlVFZTY3JlZW5UZXh0dXJlKGkpO1xuICAgIGNvbnN0IHNjcmVlbk1lc2ggPSBuZXcgVEhSRUUuTWVzaChcbiAgICAgIG5ldyBUSFJFRS5QbGFuZUdlb21ldHJ5KDIuNTgsIDEuNDQpLFxuICAgICAgbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHtcbiAgICAgICAgbWFwOiBzY3JlZW5UZXgsXG4gICAgICAgIGVtaXNzaXZlTWFwOiBzY3JlZW5UZXgsXG4gICAgICAgIGVtaXNzaXZlOiBuZXcgVEhSRUUuQ29sb3IoMHhmZmZmZmYpLFxuICAgICAgICBlbWlzc2l2ZUludGVuc2l0eTogMC40MixcbiAgICAgICAgcm91Z2huZXNzOiAwLjE1LFxuICAgICAgfSlcbiAgICApO1xuICAgIHNjcmVlbk1lc2gucG9zaXRpb24uc2V0KHR4LCAxLjk1LCAtNC41Myk7XG4gICAgZ3JvdXAuYWRkKHNjcmVlbk1lc2gpO1xuICB9XG4gIC8vIExvdyBtZWRpYSBjcmVkZW56YSB1bmRlciBUVnMgd2l0aCBzb3VuZGJhcnNcbiAgYWRkQm94KGdyb3VwLCAxNS42LCAwLjU4LCAwLjg1LCAwLCAwLjI5LCAtNC4yNSwgMHgyMzJkM2IsIDAuNDIsIDAuMik7XG4gIGZvciAobGV0IGkgPSAwOyBpIDwgNDsgaSsrKSB7XG4gICAgYWRkQm94KGdyb3VwLCAxLjUsIDAuMSwgMC4xNiwgLTYuMCArIGkgKiA0LjAsIDAuNjQsIC00LjIsIDB4MTYxYjIyLCAwLjM1LCAwLjUpO1xuICB9XG4gIGFkZExvY2FsQ29sbGlkZXIoY3R4LCAwLCAtNC4yNSwgMTUuNiwgMC45LCAnZWxlY190dl93YWxsJyk7XG5cbiAgLy8gMiBjZW50cmFsIGNvbXB1dGVyICYgbGFwdG9wIGV4cGVyaWVuY2UgdGFibGVzIHdpdGggZGV0YWlsZWQgb3BlbiBsYXB0b3BzXG4gIGNvbnN0IGxhcHRvcFNjcmVlbnMgPSBbMHgzZWI4ZTgsIDB4NTJjNzlhLCAweDhhNzJlOCwgMHhmMjg3NDksIDB4NGNjOWYwLCAweDYyZDQ4OF07XG4gIGZvciAobGV0IHQgPSAwOyB0IDwgMjsgdCsrKSB7XG4gICAgY29uc3QgbHggPSB0ID09PSAwID8gLTQuMiA6IDEuMjtcbiAgICBjb25zdCB0YWJsZSA9IGFkZERpc3BsYXlUYWJsZShjdHgsIGx4LCAtMC4yLCAzLjYsIDEuNiwgMHhlYmYwZjUsIDB4MjMyZDNiLCAwLjg0KTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDM7IGkrKykge1xuICAgICAgY29uc3QgcHggPSAtMS4xICsgaSAqIDEuMTtcbiAgICAgIGFkZExhcHRvcFByb3AodGFibGUsIHB4LCAwLjg4LCAwLjEsIGxhcHRvcFNjcmVlbnNbdCAqIDMgKyBpXSk7XG4gICAgfVxuICB9XG5cbiAgLy8gSGVhZHBob25lIGxpc3RlbmluZyBiYXIgYWxvbmcgbGVmdCB3YWxsIHdpdGggY3VydmVkIGhlYWRiYW5kcyAmIGVhcmN1cHNcbiAgY29uc3QgaEJhciA9IGFkZERpc3BsYXlUYWJsZShjdHgsIC03LjgsIDAuNCwgMC45NSwgNC42LCAweDIzMmQzYiwgMHgxMzNhNjMsIDAuOSk7XG4gIGNvbnN0IGhwQ29sb3JzID0gWzB4MWUyNDJiLCAweGRlM2U0YiwgMHgyNDkyZTgsIDB4ZWRlZGVkXTtcbiAgZm9yIChsZXQgaSA9IDA7IGkgPCA0OyBpKyspIHtcbiAgICBjb25zdCBoeiA9IC0xLjUgKyBpICogMS4wO1xuICAgIGFkZEN5bGluZGVyKGhCYXIsIDAuMDI1LCAwLjA3NSwgMC4zNCwgMCwgMS4xMSwgaHosIDB4YzJjY2Q2LCAwLjI1LCAwLjgpO1xuICAgIC8vIEhlYWRiYW5kIGFyY2ggKyB0d28gZWFyY3Vwc1xuICAgIGNvbnN0IGJhbmQgPSBuZXcgVEhSRUUuTWVzaChcbiAgICAgIG5ldyBUSFJFRS5Ub3J1c0dlb21ldHJ5KDAuMTEsIDAuMDE4LCA4LCAxNCwgTWF0aC5QSSksXG4gICAgICBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoeyBjb2xvcjogaHBDb2xvcnNbaV0sIHJvdWdobmVzczogMC4zNSwgbWV0YWxuZXNzOiAwLjI1IH0pXG4gICAgKTtcbiAgICBiYW5kLnBvc2l0aW9uLnNldCgwLCAxLjI0LCBoeik7XG4gICAgaEJhci5hZGQoYmFuZCk7XG4gICAgYWRkQ3lsaW5kZXIoaEJhciwgMC4wNTUsIDAuMDU1LCAwLjA1LCAtMC4xMSwgMS4yMiwgaHosIGhwQ29sb3JzW2ldLCAwLjQpLnJvdGF0aW9uLnogPSBNYXRoLlBJIC8gMjtcbiAgICBhZGRDeWxpbmRlcihoQmFyLCAwLjA1NSwgMC4wNTUsIDAuMDUsIDAuMTEsIDEuMjIsIGh6LCBocENvbG9yc1tpXSwgMC40KS5yb3RhdGlvbi56ID0gTWF0aC5QSSAvIDI7XG4gIH1cblxuICAvLyBUZWNoIHNlcnZpY2UgJiBjaGVja291dCBjb3VudGVyIG9uIHJpZ2h0XG4gIGFkZENvdW50ZXIoY3R4LCA2LjIsIDAuMiwgMi44LCAxLjAsIDB4MTMzYTYzLCAweGU1ZWZmNywgdHJ1ZSk7XG5cbiAgLy8gQ2FtZXJhICYgc21hcnQgc3BlYWtlciBzaGVsdmVzIG5lYXIgZnJvbnQtcmlnaHRcbiAgYWRkU2hlbGZVbml0KGN0eCwgNi4yLCAzLjMsIDMuNiwgMC44NSwgMHgyMzJkM2IsIFsweDI0OTJlOCwgMHhkZTUzNDAsIDB4ZWJmMGY1LCAweDM1NDI1Ml0sIDEuNjUsIDMsIHRydWUsICdlbGVjdHJvbmljcycpO1xuXG4gIHJldHVybiB7IHg6IDYuMiwgejogLTEuMSB9O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYnVpbGRNb2JpbGVQaG9uZVN0b3JlKGN0eDogU3RvcmVCdWlsZENvbnRleHQpOiB7IHg6IG51bWJlcjsgejogbnVtYmVyIH0ge1xuICBidWlsZFN0b3JlU2hlbGwoY3R4KTtcbiAgY29uc3QgeyBncm91cCB9ID0gY3R4O1xuXG4gIC8vIEJyaWdodCBtaW5pbWFsaXN0IHNlcnZpY2UgJiByZXBhaXIgY291bnRlciBhbG9uZyBiYWNrIHdhbGxcbiAgYWRkQ291bnRlcihjdHgsIDAsIC0yLjgsIDUuNCwgMC45NSwgMHgwOTViNzUsIDB4ZmZmZmZmLCB0cnVlKTtcblxuICAvLyBCYWNrIHdhbGwgaWxsdW1pbmF0ZWQgYnJhbmQgZGlzcGxheSBwYW5lbFxuICBhZGRCb3goZ3JvdXAsIDYuNCwgMi4yLCAwLjEyLCAwLCAxLjkyLCAtNC42MiwgMHgwYzdmYTEsIDAuMzIpO1xuICBjb25zdCBzY3JlZW5UZXggPSBjcmVhdGVUVlNjcmVlblRleHR1cmUoMCk7XG4gIGNvbnN0IGZlYXR1cmUgPSBuZXcgVEhSRUUuTWVzaChcbiAgICBuZXcgVEhSRUUuUGxhbmVHZW9tZXRyeSg1LjAsIDEuNDUpLFxuICAgIG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7XG4gICAgICBtYXA6IHNjcmVlblRleCxcbiAgICAgIGVtaXNzaXZlTWFwOiBzY3JlZW5UZXgsXG4gICAgICBlbWlzc2l2ZTogbmV3IFRIUkVFLkNvbG9yKDB4ZmZmZmZmKSxcbiAgICAgIGVtaXNzaXZlSW50ZW5zaXR5OiAwLjM1LFxuICAgICAgcm91Z2huZXNzOiAwLjIsXG4gICAgfSlcbiAgKTtcbiAgZmVhdHVyZS5wb3NpdGlvbi5zZXQoMCwgMS45NSwgLTQuNTUpO1xuICBncm91cC5hZGQoZmVhdHVyZSk7XG5cbiAgLy8gVHdvIHNsZWVrIHdoaXRlIHNtYXJ0cGhvbmUgJiB0YWJsZXQgZGVtbyB0YWJsZXNcbiAgY29uc3QgcGhvbmVDb2xzID0gWzB4NGNjOWYwLCAweDcyZDY4NywgMHhmMjdkNTIsIDB4OWI2YmU4LCAweGY1ZDA0YywgMHg0ZWE4ZGVdO1xuICBmb3IgKGNvbnN0IHR4IG9mIFstMy40LCAzLjRdKSB7XG4gICAgY29uc3QgdGFibGUgPSBhZGREaXNwbGF5VGFibGUoY3R4LCB0eCwgMC42LCAyLjgsIDEuMzUsIDB4ZjdmYWZjLCAweGIyYmVjOSwgMC44Nik7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCA2OyBpKyspIHtcbiAgICAgIGNvbnN0IHN4ID0gLTAuODUgKyAoaSAlIDMpICogMC44NTtcbiAgICAgIGNvbnN0IHN6ID0gaSA8IDMgPyAtMC4zMiA6IDAuMzI7XG4gICAgICBhZGRTbWFydHBob25lU3RhbmQodGFibGUsIHN4LCAwLjkwLCBzeiwgcGhvbmVDb2xzW2ldKTtcbiAgICB9XG4gIH1cblxuICAvLyBQaG9uZSBhY2Nlc3NvcmllcyB3YWxsIChjYXNlcywgY2hhcmdlcnMsIGVhcmJ1ZHMpIG9uIGxlZnQgd2FsbFxuICBhZGRTaGVsZlVuaXQoXG4gICAgY3R4LFxuICAgIC02LjEsXG4gICAgLTAuNCxcbiAgICAwLjg1LFxuICAgIDUuNixcbiAgICAweDBjN2ZhMSxcbiAgICBbMHgyMjI4MzAsIDB4ZWI1MjZlLCAweDRjYzlmMCwgMHhmMGM5NDIsIDB4ZmZmZmZmXSxcbiAgICAxLjk1LFxuICAgIDQsXG4gICAgdHJ1ZSxcbiAgICAnZWxlY3Ryb25pY3MnXG4gICk7XG5cbiAgLy8gQ2hhcmdpbmcgJiBzbWFydHdhdGNoIHNob3djYXNlIGtpb3NrIG9uIHJpZ2h0IHdhbGxcbiAgY29uc3QgY2hhcmdlciA9IGFkZERpc3BsYXlUYWJsZShjdHgsIDUuOCwgLTAuNCwgMS4xLCAzLjIsIDB4ZTNlZmY3LCAweDA5NWI3NSwgMC45NSk7XG4gIGZvciAobGV0IGkgPSAwOyBpIDwgNDsgaSsrKSB7XG4gICAgY29uc3QgY3ogPSAtMS4wICsgaSAqIDAuNjY7XG4gICAgYWRkQ3lsaW5kZXIoY2hhcmdlciwgMC4wOCwgMC4wOSwgMC4wNCwgMC4xNSwgMS4wMSwgY3osIDB4MjYyZTM4LCAwLjMsIDAuNik7XG4gICAgYWRkQm94KGNoYXJnZXIsIDAuMDksIDAuMDMsIDAuMDksIDAuMTUsIDEuMDQ1LCBjeiwgMHg0Y2M5ZjAsIDAuMiwgMC4yKTtcbiAgfVxuXG4gIHJldHVybiB7IHg6IDAsIHo6IC0zLjkgfTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGJ1aWxkQm9va3N0b3JlU3RhdGlvbmVyeShjdHg6IFN0b3JlQnVpbGRDb250ZXh0KTogeyB4OiBudW1iZXI7IHo6IG51bWJlciB9IHtcbiAgYnVpbGRTdG9yZVNoZWxsKGN0eCk7XG4gIGNvbnN0IHsgZ3JvdXAgfSA9IGN0eDtcblxuICBjb25zdCBib29rQ29sb3JzID0gWzB4OTQzNDJjLCAweDI4NTM3MywgMHgzNTcwNDUsIDB4YmY4MzJjLCAweDYyNDA3MCwgMHhjZjYyM2MsIDB4ZTBkNmJlXTtcblxuICAvLyBUYWxsIHdvb2RlbiBib29rc2hlbHZlcyBhbG9uZyBiYWNrIHdhbGwgYW5kIGxlZnQgd2FsbCB3aXRoIHZhcmllZCBsZWFuaW5nL3VwcmlnaHQgYm9va3NcbiAgYWRkU2hlbGZVbml0KGN0eCwgLTEuNiwgLTQuMSwgOC4yLCAwLjg1LCAweDVjMzYyMCwgYm9va0NvbG9ycywgMi4yNSwgNSwgdHJ1ZSwgJ2Jvb2tzJyk7XG4gIGFkZFNoZWxmVW5pdChjdHgsIC02LjEsIC0wLjIsIDAuODUsIDUuOCwgMHg1YzM2MjAsIGJvb2tDb2xvcnMsIDIuMjUsIDUsIHRydWUsICdib29rcycpO1xuXG4gIC8vIENlbnRyYWwgZG91YmxlLXNpZGVkIGJvb2tzaGVsZlxuICBhZGRTaGVsZlVuaXQoY3R4LCAtMS42LCAwLjIsIDMuNiwgMC45NSwgMHg3MDQyMmEsIGJvb2tDb2xvcnMsIDEuNjUsIDMsIHRydWUsICdib29rcycpO1xuXG4gIC8vIEJlc3RzZWxsZXJzLCBub3RlYm9va3MsIHBlbiBjdXBzICYgZGVzayBnbG9iZSBvbiByaWdodC1jZW50ZXIgdGFibGVcbiAgY29uc3Qgc3RhdFRhYmxlID0gYWRkRGlzcGxheVRhYmxlKGN0eCwgMi44LCAwLjIsIDIuNiwgMS41LCAweGNjYTA3MCwgMHg0ZjJjMWEsIDAuODIpO1xuICBmb3IgKGxldCBpID0gMDsgaSA8IDM7IGkrKykge1xuICAgIC8vIFN0YWNrZWQgZmVhdHVyZWQgaGFyZGNvdmVyIGJvb2tzXG4gICAgYWRkQm94KHN0YXRUYWJsZSwgMC4zNCwgMC4wNTUsIDAuNDYsIC0wLjc4ICsgaSAqIDAuNTYsIDAuODksIC0wLjI4LCBib29rQ29sb3JzW2ldLCAwLjY1KTtcbiAgICBhZGRCb3goc3RhdFRhYmxlLCAwLjMyLCAwLjA1LCAwLjQ0LCAtMC43OCArIGkgKiAwLjU2LCAwLjk0NSwgLTAuMjYsIGJvb2tDb2xvcnNbaSArIDNdLCAwLjY1KTtcbiAgICAvLyBQZW4gY3VwIHdpdGggY29sb3JlZCBwZW5zXG4gICAgYWRkQ3lsaW5kZXIoc3RhdFRhYmxlLCAwLjA3NSwgMC4wNzUsIDAuMTYsIC0wLjc4ICsgaSAqIDAuNTYsIDAuOTQsIDAuMzQsIDB4MzU0MjUwLCAwLjQpO1xuICAgIGFkZEN5bGluZGVyKHN0YXRUYWJsZSwgMC4wMTIsIDAuMDEyLCAwLjIyLCAtMC44MCArIGkgKiAwLjU2LCAxLjAzLCAwLjM0LCAweGU2NDgzOCwgMC40KS5yb3RhdGlvbi56ID0gMC4xNTtcbiAgICBhZGRDeWxpbmRlcihzdGF0VGFibGUsIDAuMDEyLCAwLjAxMiwgMC4yMiwgLTAuNzUgKyBpICogMC41NiwgMS4wMywgMC4zNiwgMHgyYTdhYjAsIDAuNCkucm90YXRpb24ueiA9IC0wLjE4O1xuICB9XG4gIC8vIERlY29yYXRpdmUgdmludGFnZSBkZXNrIGdsb2JlXG4gIGFkZEN5bGluZGVyKHN0YXRUYWJsZSwgMC4xMSwgMC4xMiwgMC4wNSwgMC45MiwgMC44OCwgMC4wNSwgMHg1YzM2MjAsIDAuNSk7XG4gIGFkZEN5bGluZGVyKHN0YXRUYWJsZSwgMC4wMiwgMC4wMiwgMC4xOCwgMC45MiwgMC45OCwgMC4wNSwgMHhjNGExNjIsIDAuMywgMC43NSk7XG4gIGFkZFNwaGVyZShzdGF0VGFibGUsIDAuMTYsIDAuOTIsIDEuMTgsIDAuMDUsIDB4NGI4ZWI1LCAwLjQ1KTtcblxuICAvLyBDb3p5IHJlYWRpbmcgY29ybmVyIGluIGJhY2stcmlnaHQgd2l0aCB3b3ZlbiBydWcsIGJlbmNoICYgcGxhbnRcbiAgY29uc3QgcnVnID0gbmV3IFRIUkVFLk1lc2goXG4gICAgbmV3IFRIUkVFLlBsYW5lR2VvbWV0cnkoMy40LCAzLjApLFxuICAgIG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7IGNvbG9yOiAweGFkNTIzOSwgcm91Z2huZXNzOiAwLjkyIH0pXG4gICk7XG4gIHJ1Zy5yb3RhdGlvbi54ID0gLU1hdGguUEkgLyAyO1xuICBydWcucG9zaXRpb24uc2V0KDQuNiwgMC4wMjUsIC0yLjYpO1xuICBncm91cC5hZGQocnVnKTtcblxuICBhZGRCZW5jaChjdHgsIDQuOCwgLTMuNSwgMi4yLCAwLjg1LCAweDQ1NjY1NiwgMHg0ZjJjMWEpO1xuICBhZGRTbWFsbFBsYW50KGdyb3VwLCA2LjAsIC0zLjksIDB4YmQ3MTQ0LCAwLjkyKTtcblxuICAvLyBSZWdpc3RlciBjb3VudGVyIG9uIGZyb250LXJpZ2h0XG4gIGFkZENvdW50ZXIoY3R4LCA0LjQsIDMuMCwgMi42LCAwLjk1LCAweDRmMmMxYSwgMHhmMGU0ZDQsIHRydWUpO1xuXG4gIHJldHVybiB7IHg6IDQuNCwgejogMS44IH07XG59XG4iLCAiaW1wb3J0ICogYXMgVEhSRUUgZnJvbSAndGhyZWUnO1xuaW1wb3J0IHR5cGUgeyBTdG9yZUJ1aWxkQ29udGV4dCB9IGZyb20gJy4uL3R5cGVzJztcbmltcG9ydCB7XG4gIGFkZEJveCxcbiAgYWRkQ291bnRlcixcbiAgYWRkQ3lsaW5kZXIsXG4gIGFkZERpc3BsYXlUYWJsZSxcbiAgYWRkRnJpZGdlQ2FzZSxcbiAgYWRkTG9jYWxDb2xsaWRlcixcbiAgYWRkU2hlbGZVbml0LFxuICBhZGRTbWFsbFBsYW50LFxuICBhZGRTcGhlcmUsXG4gIGJ1aWxkU3RvcmVTaGVsbCxcbn0gZnJvbSAnLi9zdG9yZUhlbHBlcnMnO1xuaW1wb3J0IHtcbiAgYWRkQ2F0VHJlZSxcbiAgYWRkQ29mZmVlVGFibGVTZXR0aW5nLFxuICBhZGRDb29raW5nUG90LFxuICBhZGREZXRhaWxlZEJpY3ljbGUsXG4gIGFkZEZsb3dlckJvdXF1ZXQsXG4gIGFkZFBsdXNoQmVhcixcbiAgYWRkVG95VHJ1Y2ssXG59IGZyb20gJy4vZGV0YWlsZWRHb29kcyc7XG5pbXBvcnQgeyBjcmVhdGVNZW51Qm9hcmRUZXh0dXJlIH0gZnJvbSAnLi4vc3lzdGVtcy90ZXh0dXJlcyc7XG5cbmV4cG9ydCBmdW5jdGlvbiBidWlsZEhvdXNlaG9sZEdvb2RzU3RvcmUoY3R4OiBTdG9yZUJ1aWxkQ29udGV4dCk6IHsgeDogbnVtYmVyOyB6OiBudW1iZXIgfSB7XG4gIGJ1aWxkU3RvcmVTaGVsbChjdHgpO1xuXG4gIGNvbnN0IGtpdGNoZW5QYWxldHRlID0gWzB4ZDRkZWUzLCAweGRlNTM0MCwgMHgyZDdkN2IsIDB4ZWJiODQ0LCAweGZmZmZmZl07XG4gIGNvbnN0IGNsZWFuUGFsZXR0ZSA9IFsweDQyYmZlNiwgMHg2OGNjN2QsIDB4ZWRkNzQyLCAweGZmZmZmZiwgMHgzMzc4YWRdO1xuXG4gIC8vIEJhY2sgd2FsbCBjb29rd2FyZSAmIHRhYmxld2FyZSBzaGVsdmluZ1xuICBhZGRTaGVsZlVuaXQoY3R4LCAwLCAtNS45LCAxMS40LCAwLjk1LCAweDI1NjM2Miwga2l0Y2hlblBhbGV0dGUsIDIuMCwgNCwgdHJ1ZSwgJ2tpdGNoZW53YXJlJyk7XG5cbiAgLy8gTGVmdCB3YWxsIGNsZWFuaW5nICYgZGV0ZXJnZW50IGJvdHRsZXMgc2hlbHZlc1xuICBhZGRTaGVsZlVuaXQoY3R4LCAtNi4xLCAtMC41LCAwLjk1LCA2LjQsIDB4MjU2MzYyLCBjbGVhblBhbGV0dGUsIDEuOSwgNCwgdHJ1ZSwgJ2JvdHRsZXMnKTtcblxuICAvLyBUd28gY2VudHJhbCBraXRjaGVud2FyZSAmIGFwcGxpYW5jZSBkaXNwbGF5IGlzbGFuZHNcbiAgY29uc3QgazEgPSBhZGREaXNwbGF5VGFibGUoY3R4LCAtMi4wLCAtMS4wLCAyLjgsIDEuOCwgMHhlYmYwZWYsIDB4MjU2MzYyLCAwLjg0KTtcbiAgYWRkQ29va2luZ1BvdChrMSwgLTAuNzgsIDAuODgsIC0wLjI1LCAweGMyY2NkNCk7XG4gIGFkZENvb2tpbmdQb3QoazEsIDAuMDUsIDAuODgsIDAuMjUsIDB4ZGU1MzQwKTtcbiAgLy8gRWxlY3RyaWMga2V0dGxlIHdpdGggaGFuZGxlICYgc3BvdXRcbiAgYWRkQ3lsaW5kZXIoazEsIDAuMTQsIDAuMTcsIDAuMjgsIDAuODIsIDEuMDIsIC0wLjEsIDB4ZThlZmYyLCAwLjI1LCAwLjY1KTtcbiAgYWRkQm94KGsxLCAwLjA1LCAwLjE4LCAwLjA2LCAwLjk5LCAxLjA0LCAtMC4xLCAweDIyMjgzMCwgMC40KTtcbiAgLy8gRnJ5aW5nIHBhbiB3aXRoIGxvbmcgaGFuZGxlXG4gIGFkZEN5bGluZGVyKGsxLCAwLjIyLCAwLjIsIDAuMDYsIC0wLjA1LCAwLjkxLCAtMC40NSwgMHgyYTMxM2EsIDAuNCwgMC43KTtcbiAgYWRkQm94KGsxLCAwLjM0LCAwLjAzNSwgMC4wNSwgLTAuMzUsIDAuOTIsIC0wLjQ1LCAweDJhMzEzYSwgMC41KTtcblxuICBjb25zdCBrMiA9IGFkZERpc3BsYXlUYWJsZShjdHgsIDIuNiwgLTEuMCwgMi44LCAxLjgsIDB4ZWJmMGVmLCAweDI1NjM2MiwgMC44NCk7XG4gIC8vIFdvdmVuIHN0b3JhZ2UgYmFza2V0cyAmIHN0YWNrZWQgY2VyYW1pYyBkaW5uZXJ3YXJlXG4gIGFkZEJveChrMiwgMC42NiwgMC4zNCwgMC40OCwgLTAuNjgsIDEuMDUsIDAsIDB4NTI5OTllLCAwLjYpO1xuICBmb3IgKGxldCBwID0gMDsgcCA8IDU7IHArKykge1xuICAgIGFkZEN5bGluZGVyKGsyLCAwLjIyLCAwLjIxLCAwLjAyNSwgMC40OCwgMC45MCArIHAgKiAwLjAzMiwgLTAuMjgsIDB4ZmZmZmZmLCAwLjI1KTtcbiAgICBhZGRDeWxpbmRlcihrMiwgMC4yMCwgMC4xOSwgMC4wMjUsIDAuNDgsIDAuOTAgKyBwICogMC4wMzIsIDAuMzQsIDB4ZWRlMmNlLCAwLjI1KTtcbiAgfVxuICAvLyBGb2xkZWQgYmF0aCB0b3dlbHNcbiAgYWRkQm94KGsyLCAwLjQ2LCAwLjEsIDAuMzYsIDAuOTUsIDAuOTMsIDAuMDUsIDB4NGI5OTk2LCAwLjg4KTtcbiAgYWRkQm94KGsyLCAwLjQ0LCAwLjEsIDAuMzQsIDAuOTUsIDEuMDMsIDAuMDUsIDB4ZjJlYmUwLCAwLjg4KTtcblxuICAvLyBDaGVja291dCBjb3VudGVyIGZyb250LXJpZ2h0XG4gIGFkZENvdW50ZXIoY3R4LCA0LjIsIDMuNiwgMy4wLCAxLjAsIDB4MWQ1OTU4LCAweGYyZjdmNiwgdHJ1ZSk7XG5cbiAgcmV0dXJuIHsgeDogNC4yLCB6OiAyLjIgfTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGJ1aWxkRnVybml0dXJlU3RvcmUoY3R4OiBTdG9yZUJ1aWxkQ29udGV4dCk6IHsgeDogbnVtYmVyOyB6OiBudW1iZXIgfSB7XG4gIGJ1aWxkU3RvcmVTaGVsbChjdHgpO1xuICBjb25zdCB7IGdyb3VwIH0gPSBjdHg7XG5cbiAgLy8gVmlnbmV0dGUgMSAoQmFjay1MZWZ0KTogTGl2aW5nIFJvb20gU2VjdGlvbmFsIFNvZmEgd2l0aCBUaHJvdyBQaWxsb3dzICsgQ29mZmVlIFRhYmxlICsgUnVnXG4gIGNvbnN0IHJ1ZzEgPSBuZXcgVEhSRUUuTWVzaChcbiAgICBuZXcgVEhSRUUuUGxhbmVHZW9tZXRyeSg1LjgsIDQuNSksXG4gICAgbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHsgY29sb3I6IDB4ZDFjMmFkLCByb3VnaG5lc3M6IDAuOTIgfSlcbiAgKTtcbiAgcnVnMS5yb3RhdGlvbi54ID0gLU1hdGguUEkgLyAyO1xuICBydWcxLnBvc2l0aW9uLnNldCgtNS4wLCAwLjAyNSwgLTMuNCk7XG4gIGdyb3VwLmFkZChydWcxKTtcblxuICAvLyBMLXNoYXBlZCBzb2ZhIHdpdGggY3VzaGlvbnMgJiB0aHJvdyBwaWxsb3dzXG4gIGFkZEJveChncm91cCwgMy44LCAwLjQ2LCAxLjA1LCAtNS4yLCAwLjI2LCAtNC44LCAweDQ1NjM3MCwgMC44Mik7XG4gIGFkZEJveChncm91cCwgMy44LCAwLjg4LCAwLjI2LCAtNS4yLCAwLjQ4LCAtNS4yMiwgMHgzNTRmNWMsIDAuODIpO1xuICBhZGRCb3goZ3JvdXAsIDEuMDUsIDAuNDYsIDIuMiwgLTYuNiwgMC4yNiwgLTMuMywgMHg0NTYzNzAsIDAuODIpO1xuICAvLyBUaHJvdyBwaWxsb3dzXG4gIGFkZEJveChncm91cCwgMC40MiwgMC4zNiwgMC4xOCwgLTYuMywgMC42NSwgLTQuOTUsIDB4ZThiOTU0LCAwLjg4KTtcbiAgYWRkQm94KGdyb3VwLCAwLjQyLCAwLjM2LCAwLjE4LCAtNC4wLCAwLjY1LCAtNC45NSwgMHhkNDcyNTQsIDAuODgpO1xuICBhZGRMb2NhbENvbGxpZGVyKGN0eCwgLTUuMiwgLTQuOCwgMy45LCAxLjE1LCAnZnVybl9zb2ZhX2JhY2snKTtcbiAgYWRkTG9jYWxDb2xsaWRlcihjdHgsIC02LjYsIC0zLjMsIDEuMTUsIDIuMywgJ2Z1cm5fc29mYV9zaWRlJyk7XG5cbiAgLy8gQ29mZmVlIHRhYmxlIHdpdGggY2VyYW1pYyB2YXNlICYgYm9va3NcbiAgY29uc3QgY29mZmVlVCA9IGFkZERpc3BsYXlUYWJsZShjdHgsIC00LjQsIC0yLjUsIDEuOCwgMS4wLCAweGJkOGQ1OSwgMHgzMjM4NDAsIDAuNDYpO1xuICBhZGRGbG93ZXJCb3VxdWV0KGNvZmZlZVQsIDAuMzUsIDAuNTAsIDAsIDB4ZjJmMGViLCAweGU4YzQ3YSk7XG4gIGFkZEJveChjb2ZmZWVULCAwLjM4LCAwLjA2LCAwLjI4LCAtMC4zOCwgMC41MywgMC4xLCAweDNiNTg3MCwgMC42KTtcblxuICAvLyBWaWduZXR0ZSAyIChCYWNrLVJpZ2h0KTogRG91YmxlIEJlZCB3aXRoIFF1aWx0ZWQgQmxhbmtldCwgUGlsbG93cyAmIEJlZHNpZGUgTGFtcHNcbiAgYWRkQm94KGdyb3VwLCAyLjYsIDAuNDYsIDMuMCwgNS4yLCAwLjIzLCAtNC4yLCAweDg1NzA1YSwgMC42Mik7XG4gIGFkZEJveChncm91cCwgMi40NSwgMC4yOCwgMi44LCA1LjIsIDAuNTYsIC00LjEsIDB4ZjVmMmViLCAwLjg1KTtcbiAgYWRkQm94KGdyb3VwLCAyLjQ4LCAwLjE4LCAxLjg1LCA1LjIsIDAuNjYsIC0zLjU1LCAweDVkNjI0ZiwgMC44NSk7XG4gIGFkZEJveChncm91cCwgMC44NSwgMC4xOCwgMC41MiwgNC42NSwgMC43OCwgLTUuMCwgMHhmZmZmZmYsIDAuODUpO1xuICBhZGRCb3goZ3JvdXAsIDAuODUsIDAuMTgsIDAuNTIsIDUuNzUsIDAuNzgsIC01LjAsIDB4ZmZmZmZmLCAwLjg1KTtcbiAgYWRkQm94KGdyb3VwLCAyLjY4LCAxLjI4LCAwLjE4LCA1LjIsIDAuNjQsIC01LjY1LCAweDYxNGYzZiwgMC42NSk7XG4gIC8vIEJlZHNpZGUgbmlnaHRzdGFuZHMgd2l0aCB3YXJtIGxhbXBzXG4gIGZvciAoY29uc3Qgbnggb2YgWzMuNTUsIDYuODVdKSB7XG4gICAgYWRkQm94KGdyb3VwLCAwLjU1LCAwLjU1LCAwLjQ4LCBueCwgMC4yNzUsIC01LjM1LCAweDczNWQ0OSwgMC42KTtcbiAgICBhZGRDeWxpbmRlcihncm91cCwgMC4wNCwgMC4wNywgMC4yNiwgbngsIDAuNjgsIC01LjM1LCAweGM0YTE2MiwgMC4zLCAwLjcpO1xuICAgIGFkZEN5bGluZGVyKGdyb3VwLCAwLjEyLCAwLjE4LCAwLjIyLCBueCwgMC44OCwgLTUuMzUsIDB4ZjdlY2Q0LCAwLjYpO1xuICB9XG4gIGFkZExvY2FsQ29sbGlkZXIoY3R4LCA1LjIsIC00LjIsIDMuOCwgMy4yLCAnZnVybl9iZWQnKTtcblxuICAvLyBWaWduZXR0ZSAzIChGcm9udC1MZWZ0KTogRGluaW5nIFRhYmxlIHdpdGggVGFibGV3YXJlICsgNCBCYWNrZWQgQ2hhaXJzXG4gIGNvbnN0IGRUYWJsZSA9IGFkZERpc3BsYXlUYWJsZShjdHgsIC00LjgsIDIuNCwgMi44LCAxLjQsIDB4YjA3ZTRhLCAweDQ1MzExZCwgMC43OCk7XG4gIGFkZENvZmZlZVRhYmxlU2V0dGluZyhkVGFibGUsIDAsIDAuODIsIDApO1xuICBmb3IgKGNvbnN0IGN4IG9mIFstNS41LCAtNC4xXSkge1xuICAgIGZvciAoY29uc3QgY3ogb2YgWzEuMzUsIDMuNDVdKSB7XG4gICAgICBhZGRCb3goZ3JvdXAsIDAuNDgsIDAuNDYsIDAuNDgsIGN4LCAwLjIzLCBjeiwgMHg4MjViMzYsIDAuNjUpO1xuICAgICAgY29uc3QgYmFja1ogPSBjeiA8IDIuNCA/IGN6IC0gMC4yMiA6IGN6ICsgMC4yMjtcbiAgICAgIGFkZEJveChncm91cCwgMC40NiwgMC40OCwgMC4wNywgY3gsIDAuNjgsIGJhY2taLCAweDZlNGIyYiwgMC42NSk7XG4gICAgfVxuICB9XG5cbiAgLy8gSW50ZXJpb3IgZGVjb3Igc2hlbGYgYWxvbmcgY2VudGVyLWJhY2sgd2FsbFxuICBhZGRTaGVsZlVuaXQoY3R4LCAwLjIsIC02LjAsIDMuOCwgMC44LCAweDU0NDgzYywgWzB4ZTBkMGJkLCAweDczODU2ZSwgMHhiZjcxNGIsIDB4ZWRlYWU0XSwgMS45LCAzLCB0cnVlLCAna2l0Y2hlbndhcmUnKTtcblxuICAvLyBTYWxlcyBjb25zdWx0YXRpb24gZGVzayBmcm9udC1yaWdodFxuICBhZGRDb3VudGVyKGN0eCwgNS4yLCAzLjIsIDMuMCwgMS4wLCAweDQxNDUzNiwgMHhlZGU2ZGEsIHRydWUpO1xuICBhZGRTbWFsbFBsYW50KGdyb3VwLCA3LjYsIDMuNiwgMHhjYmJiYTUsIDEuMTUpO1xuXG4gIHJldHVybiB7IHg6IDUuMiwgejogMS44IH07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBidWlsZFNwb3J0c0VxdWlwbWVudFN0b3JlKGN0eDogU3RvcmVCdWlsZENvbnRleHQpOiB7IHg6IG51bWJlcjsgejogbnVtYmVyIH0ge1xuICBidWlsZFN0b3JlU2hlbGwoY3R4KTtcbiAgY29uc3QgeyBncm91cCB9ID0gY3R4O1xuXG4gIC8vIFNwb3J0c3dlYXIsIGJvdHRsZXMgJiBiYWxscyBzaGVsdmVzIG9uIGxlZnQgd2FsbFxuICBhZGRTaGVsZlVuaXQoY3R4LCAtNi4xLCAtMC42LCAwLjksIDYuNCwgMHhjOTUzMWMsIFsweDFjNjVhMywgMHhkZTNlMzAsIDB4MjY4MDQ1LCAweGViYjgyNiwgMHgyMjI4MzBdLCAxLjksIDQsIHRydWUsICdzcG9ydHMnKTtcblxuICAvLyBGaXRuZXNzIGVxdWlwbWVudCB6b25lIChiYWNrLWxlZnQpOiAyIGRldGFpbGVkIHRyZWFkbWlsbHMgKyBkdW1iYmVsbCByYWNrXG4gIGZvciAoY29uc3QgdHggb2YgWy0zLjYsIC0xLjhdKSB7XG4gICAgYWRkQm94KGdyb3VwLCAwLjk2LCAwLjE2LCAyLjE1LCB0eCwgMC4wOCwgLTQuNSwgMHgyNjJjMzQsIDAuNjUpO1xuICAgIGFkZEJveChncm91cCwgMC43MiwgMC4wMywgMS44NSwgdHgsIDAuMTc1LCAtNC40NSwgMHgxNDE4MWQsIDAuOSwgMC4wNSwgZmFsc2UpO1xuICAgIGFkZEJveChncm91cCwgMC4wOCwgMS4yNSwgMC4xLCB0eCAtIDAuNDIsIDAuNjgsIC01LjQsIDB4MzUzZTQ4LCAwLjQsIDAuNik7XG4gICAgYWRkQm94KGdyb3VwLCAwLjA4LCAxLjI1LCAwLjEsIHR4ICsgMC40MiwgMC42OCwgLTUuNCwgMHgzNTNlNDgsIDAuNCwgMC42KTtcbiAgICBhZGRCb3goZ3JvdXAsIDAuODgsIDAuMzQsIDAuMTgsIHR4LCAxLjI4LCAtNS4zLCAweDIyMjgzMCwgMC4zNSk7XG4gICAgYWRkQm94KGdyb3VwLCAwLjUyLCAwLjIsIDAuMDIsIHR4LCAxLjI4LCAtNS4yLCAweGM5NTMxYywgMC4yNSwgMC4xLCBmYWxzZSk7XG4gIH1cbiAgYWRkTG9jYWxDb2xsaWRlcihjdHgsIC0yLjcsIC00LjUsIDMuMiwgMi4yLCAnc3BvcnRzX3RyZWFkbWlsbHMnKTtcblxuICAvLyAzIGRldGFpbGVkIGJpY3ljbGVzIHdpdGggc3Bva2VkIHJpbXMsIGRpYW1vbmQgZnJhbWVzLCBzYWRkbGVzICYgaGFuZGxlYmFyc1xuICBjb25zdCBiaWtlQ29sb3JzID0gWzB4Y2YzMDMwLCAweDI0NmZhMywgMHgzNTk0NDVdO1xuICBmb3IgKGxldCBpID0gMDsgaSA8IDM7IGkrKykge1xuICAgIGFkZERldGFpbGVkQmljeWNsZShncm91cCwgMS42ICsgaSAqIDEuOSwgLTQuNiwgYmlrZUNvbG9yc1tpXSk7XG4gIH1cbiAgYWRkTG9jYWxDb2xsaWRlcihjdHgsIDMuNSwgLTQuNiwgNS4yLCAxLjgsICdzcG9ydHNfYmlrZXMnKTtcblxuICAvLyBDZW50cmFsIGJhbGwgZGlzcGxheSAmIGR1bWJiZWxsIHRhYmxlXG4gIGNvbnN0IGJpbiA9IGFkZERpc3BsYXlUYWJsZShjdHgsIC0wLjYsIDAuNCwgMy4wLCAxLjQsIDB4MzAzYTQ1LCAweGM5NTMxYywgMC43Mik7XG4gIGNvbnN0IGJhbGxDb2xzID0gWzB4ZjVmNWY1LCAweGRlNjkxYywgMHhlYmM4MzQsIDB4ZjVmNWY1LCAweGRlNjkxY107XG4gIGZvciAobGV0IGkgPSAwOyBpIDwgNTsgaSsrKSB7XG4gICAgYWRkU3BoZXJlKGJpbiwgMC4yLCAtMS4wICsgaSAqIDAuNSwgMC45NSwgaSAlIDIgPT09IDAgPyAtMC4yMiA6IDAuMjIsIGJhbGxDb2xzW2ldLCAwLjUyKTtcbiAgfVxuXG4gIC8vIFNlcnZpY2UgY291bnRlciBmcm9udC1yaWdodFxuICBhZGRDb3VudGVyKGN0eCwgNC4yLCAzLjIsIDIuOCwgMS4wLCAweDllM2MwZSwgMHhmMmYyZjIsIHRydWUpO1xuXG4gIHJldHVybiB7IHg6IDQuMiwgejogMS44IH07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBidWlsZFRveVN0b3JlKGN0eDogU3RvcmVCdWlsZENvbnRleHQpOiB7IHg6IG51bWJlcjsgejogbnVtYmVyIH0ge1xuICBidWlsZFN0b3JlU2hlbGwoY3R4KTtcbiAgY29uc3QgeyBncm91cCB9ID0gY3R4O1xuXG4gIGNvbnN0IHRveVBhbGV0dGUgPSBbMHhmNTUwNTYsIDB4ZjViZjMxLCAweDdlYmYyMSwgMHgxNjc4YjgsIDB4OTE1MmRiLCAweGY1ODg0Ml07XG5cbiAgLy8gQ29sb3JmdWwgYmFjayB3YWxsIGJvYXJkLWdhbWUsIHBsdXNoICYgdG95IHNoZWx2ZXNcbiAgYWRkU2hlbGZVbml0KGN0eCwgLTMuNiwgLTQuMSwgNi4yLCAwLjksIDB4MTY3OGI4LCB0b3lQYWxldHRlLCAxLjk1LCA0LCB0cnVlLCAndG95cycpO1xuICBhZGRTaGVsZlVuaXQoY3R4LCAzLjYsIC00LjEsIDYuMiwgMC45LCAweGQxNDM1NCwgdG95UGFsZXR0ZSwgMS45NSwgNCwgdHJ1ZSwgJ3RveXMnKTtcblxuICAvLyBQbGF5IHRhYmxlIHdpdGggcGx1c2ggdGVkZHkgYmVhcnMsIHRveSBkdW1wIHRydWNrICYgYnVpbGRpbmcgYmxvY2tzXG4gIGNvbnN0IGJsb2NrVGFibGUgPSBhZGREaXNwbGF5VGFibGUoY3R4LCAtNC4yLCAwLjQsIDMuMiwgMS44LCAweGY1YmYzMSwgMHgxNjc4YjgsIDAuNzIpO1xuICBhZGRQbHVzaEJlYXIoYmxvY2tUYWJsZSwgLTAuOTUsIDAuNzYsIC0wLjIsIDB4YjU3YTRhLCAwLjk1KTtcbiAgYWRkUGx1c2hCZWFyKGJsb2NrVGFibGUsIC0wLjM1LCAwLjc2LCAwLjI1LCAweGU4YjVjOCwgMC44Mik7XG4gIGFkZFRveVRydWNrKGJsb2NrVGFibGUsIDAuNDUsIDAuNzYsIDAuMSwgMHhmNWJmMzEpO1xuICBhZGRCb3goYmxvY2tUYWJsZSwgMC4yOCwgMC4yOCwgMC4yOCwgMS4wNSwgMC45MCwgLTAuMywgMHhmNTUwNTYsIDAuNCk7XG4gIGFkZEJveChibG9ja1RhYmxlLCAwLjI4LCAwLjI4LCAwLjI4LCAxLjA1LCAxLjE4LCAtMC4zLCAweDE2NzhiOCwgMC40KTtcblxuICAvLyBEZXRhaWxlZCB0b3kgcm9ja2V0IGNlbnRlcnBpZWNlIHdpdGggZmlucyAmIGJsdWUgcG9ydGhvbGUgd2luZG93XG4gIGNvbnN0IHJvY2tldFggPSAxLjI7XG4gIGNvbnN0IHJvY2tldFogPSAtMC4yO1xuICBhZGRDeWxpbmRlcihncm91cCwgMC41NiwgMC41NiwgMC4yMiwgcm9ja2V0WCwgMC4xMSwgcm9ja2V0WiwgMHhmNWJmMzEsIDAuNCk7XG4gIGFkZEN5bGluZGVyKGdyb3VwLCAwLjI4LCAwLjM2LCAxLjQ1LCByb2NrZXRYLCAwLjk1LCByb2NrZXRaLCAweGZhZmFmYSwgMC4zKTtcbiAgYWRkQ3lsaW5kZXIoZ3JvdXAsIDAuMDIsIDAuMjgsIDAuNTUsIHJvY2tldFgsIDEuOTUsIHJvY2tldFosIDB4ZjU1MDU2LCAwLjMyKTtcbiAgYWRkU3BoZXJlKGdyb3VwLCAwLjEyLCByb2NrZXRYLCAxLjIyLCByb2NrZXRaICsgMC4zLCAweDRjYzlmMCwgMC4xOCk7XG4gIGZvciAobGV0IGkgPSAwOyBpIDwgMzsgaSsrKSB7XG4gICAgY29uc3QgYSA9IChpIC8gMykgKiBNYXRoLlBJICogMjtcbiAgICBjb25zdCBmaW4gPSBhZGRCb3goZ3JvdXAsIDAuMDYsIDAuNDgsIDAuMywgcm9ja2V0WCArIE1hdGguc2luKGEpICogMC4zOCwgMC40NSwgcm9ja2V0WiArIE1hdGguY29zKGEpICogMC4zOCwgMHhmNTUwNTYsIDAuMzUpO1xuICAgIGZpbi5yb3RhdGlvbi55ID0gYTtcbiAgfVxuICBhZGRMb2NhbENvbGxpZGVyKGN0eCwgcm9ja2V0WCwgcm9ja2V0WiwgMS4yLCAxLjIsICd0b3lfcm9ja2V0Jyk7XG5cbiAgLy8gUGx1c2hpZSAmIHRveSBkaXNwbGF5IHNoZWxmIGFsb25nIGxlZnQgd2FsbFxuICBhZGRTaGVsZlVuaXQoY3R4LCAtOC4wLCAwLjYsIDAuODUsIDUuMiwgMHhmNTg4NDIsIHRveVBhbGV0dGUsIDEuNzUsIDMsIHRydWUsICd0b3lzJyk7XG5cbiAgLy8gQnJpZ2h0IHJlZ2lzdGVyIGNvdW50ZXIgb24gcmlnaHRcbiAgYWRkQ291bnRlcihjdHgsIDUuOCwgMS42LCAzLjAsIDEuMCwgMHhiMDI5M2EsIDB4ZmZmY2U4LCB0cnVlKTtcblxuICByZXR1cm4geyB4OiA1LjgsIHo6IDAuMiB9O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYnVpbGRQZXRTaG9wKGN0eDogU3RvcmVCdWlsZENvbnRleHQpOiB7IHg6IG51bWJlcjsgejogbnVtYmVyIH0ge1xuICBidWlsZFN0b3JlU2hlbGwoY3R4KTtcbiAgY29uc3QgeyBncm91cCB9ID0gY3R4O1xuXG4gIC8vIElsbHVtaW5hdGVkIGFxdWFyaXVtIC8gdGVycmFyaXVtIHNob3djYXNlcyBhbG9uZyBiYWNrIHdhbGwgd2l0aCBmaXNoICYgY29yYWxcbiAgZm9yIChsZXQgaSA9IDA7IGkgPCAzOyBpKyspIHtcbiAgICBjb25zdCBheCA9IC00LjYgKyBpICogNC42O1xuICAgIGFkZEJveChncm91cCwgMy40LCAwLjg1LCAwLjk1LCBheCwgMC40MjUsIC01LjksIDB4NjE0MjJiLCAwLjU4KTtcbiAgICBjb25zdCB0YW5rID0gbmV3IFRIUkVFLk1lc2goXG4gICAgICBuZXcgVEhSRUUuQm94R2VvbWV0cnkoMy4yLCAxLjA1LCAwLjgyKSxcbiAgICAgIG5ldyBUSFJFRS5NZXNoUGh5c2ljYWxNYXRlcmlhbCh7XG4gICAgICAgIGNvbG9yOiAweDNkYjVkMSxcbiAgICAgICAgZW1pc3NpdmU6IDB4MTY1ZTc1LFxuICAgICAgICBlbWlzc2l2ZUludGVuc2l0eTogMC4zNSxcbiAgICAgICAgdHJhbnNwYXJlbnQ6IHRydWUsXG4gICAgICAgIG9wYWNpdHk6IDAuNjUsXG4gICAgICAgIHJvdWdobmVzczogMC4wOCxcbiAgICAgICAgY2xlYXJjb2F0OiAxLjAsXG4gICAgICB9KVxuICAgICk7XG4gICAgdGFuay5wb3NpdGlvbi5zZXQoYXgsIDEuMzc1LCAtNS45KTtcbiAgICBncm91cC5hZGQodGFuayk7XG4gICAgLy8gQ29yYWwsIGFxdWF0aWMgcGxhbnRzICYgYnJpZ2h0IGZpc2ggaW5zaWRlIHRhbmtcbiAgICBhZGRTcGhlcmUoZ3JvdXAsIDAuMTgsIGF4IC0gMC43LCAxLjAyLCAtNS45LCAweGViNzA0NiwgMC41NSk7XG4gICAgYWRkU3BoZXJlKGdyb3VwLCAwLjIyLCBheCArIDAuNiwgMS4wNiwgLTUuOSwgMHg0MjljNTAsIDAuNjUpO1xuICAgIGFkZFNwaGVyZShncm91cCwgMC4wOCwgYXggLSAwLjEsIDEuNDUsIC01Ljg1LCAweGZmYWEyYiwgMC4zKTtcbiAgICBhZGRTcGhlcmUoZ3JvdXAsIDAuMDcsIGF4ICsgMC4zNSwgMS4zMiwgLTUuODIsIDB4ZjdlMDQ4LCAwLjMpO1xuICB9XG4gIGFkZExvY2FsQ29sbGlkZXIoY3R4LCAwLCAtNS45LCAxMy42LCAxLjA1LCAncGV0X2FxdWFyaXVtcycpO1xuXG4gIC8vIFBldCBmb29kIGtpYmJsZSBiYWcgc2hlbHZlc1xuICBhZGRTaGVsZlVuaXQoY3R4LCAtNy44LCAtMC40LCAxLjAsIDYuNCwgMHg5NDRjMTUsIFsweGM0NmQyOSwgMHg0MjgyNDksIDB4MzQ2ZWFkLCAweGRlYWU0Ml0sIDEuODUsIDMsIHRydWUsICdwZXRmb29kJyk7XG4gIGFkZFNoZWxmVW5pdChjdHgsIC0yLjQsIC0wLjYsIDMuNiwgMS4wLCAweDk0NGMxNSwgWzB4ZDY3MDMwLCAweGJmNDU0NSwgMHg1MjljNTQsIDB4ZWJjMjRlXSwgMS42NSwgMywgdHJ1ZSwgJ3BldGZvb2QnKTtcblxuICAvLyBDYXQgc2NyYXRjaGluZyB0cmVlIHRvd2VyIG5lYXIgcmlnaHQgd2FsbFxuICBhZGRDYXRUcmVlKGdyb3VwLCA3LjIsIC0xLjYpO1xuICBhZGRMb2NhbENvbGxpZGVyKGN0eCwgNy4yLCAtMS42LCAxLjAsIDEuMCwgJ3BldF9jYXRfdHJlZScpO1xuXG4gIC8vIFBldCBiZWRzLCBjYXJyaWVycyAmIHN0YWlubGVzcyBib3dscyBkaXNwbGF5IGlzbGFuZFxuICBjb25zdCBhY2MgPSBhZGREaXNwbGF5VGFibGUoY3R4LCAzLjAsIC0wLjYsIDMuNCwgMS42LCAweGUzY2ZhOCwgMHg3MDQyMWUsIDAuNzIpO1xuICBhZGRDeWxpbmRlcihhY2MsIDAuNDIsIDAuNDYsIDAuMiwgLTAuOTUsIDAuODQsIDAsIDB4NTI3Mzg1LCAwLjg4KTtcbiAgYWRkQ3lsaW5kZXIoYWNjLCAwLjM0LCAwLjM0LCAwLjA4LCAtMC45NSwgMC45MiwgMCwgMHhlZGU2ZGEsIDAuOSk7XG4gIGFkZEN5bGluZGVyKGFjYywgMC4zNiwgMC40LCAwLjE4LCAwLjEsIDAuODMsIDAuMSwgMHhiZjYwNGIsIDAuODgpO1xuICBhZGRCb3goYWNjLCAwLjYyLCAwLjQ0LCAwLjQ2LCAxLjA1LCAwLjk2LCAwLCAweDM0ODI4MCwgMC40OCk7XG4gIGFkZEJveChhY2MsIDAuNDIsIDAuMzIsIDAuMDQsIDEuMDUsIDAuOTQsIDAuMjQsIDB4MjYyZDM2LCAwLjQsIDAuNik7XG5cbiAgLy8gUGV0IGNhcmUgY291bnRlciBvbiBmcm9udC1yaWdodFxuICBhZGRDb3VudGVyKGN0eCwgNS40LCAzLjQsIDMuMiwgMS4wLCAweDk0NGMxNSwgMHhmNWViZDgsIHRydWUpO1xuXG4gIHJldHVybiB7IHg6IDUuNCwgejogMi4wIH07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBidWlsZEZsb3dlclNob3AoY3R4OiBTdG9yZUJ1aWxkQ29udGV4dCk6IHsgeDogbnVtYmVyOyB6OiBudW1iZXIgfSB7XG4gIGJ1aWxkU3RvcmVTaGVsbChjdHgpO1xuICBjb25zdCB7IGdyb3VwLCBwb3R0ZWRUcmVlVGVtcGxhdGUgfSA9IGN0eDtcblxuICBjb25zdCBmbG93ZXJDb2xzID0gWzB4ZGUzZTVlLCAweGY1YmYzMSwgMHg5MTUyZGIsIDB4ZjU3MDRhLCAweGYwOWJiOCwgMHhmYWZhZmFdO1xuXG4gIC8vIEdsYXNzLWZyb250IGZsb3dlciByZWZyaWdlcmF0b3JzIGFsb25nIGJhY2sgd2FsbCBmaWxsZWQgd2l0aCBib3VxdWV0c1xuICBhZGRGcmlkZ2VDYXNlKGN0eCwgLTMuNCwgLTUuOSwgNS40LCAxLjA1LCAweDNlOGE1MCwgZmxvd2VyQ29scywgdHJ1ZSwgJ2Zsb3dlcnMnKTtcbiAgYWRkRnJpZGdlQ2FzZShjdHgsIDMuNCwgLTUuOSwgNS40LCAxLjA1LCAweDNlOGE1MCwgZmxvd2VyQ29scywgdHJ1ZSwgJ2Zsb3dlcnMnKTtcblxuICAvLyBUd28gZmxvcmFsIGFycmFuZ2VtZW50IHRhYmxlcyB3aXRoIHJpY2ggbXVsdGktYmxvc3NvbSBib3VxdWV0c1xuICBmb3IgKGNvbnN0IGZ4IG9mIFstMy42LCAyLjJdKSB7XG4gICAgY29uc3Qgc3RhbmQgPSBhZGREaXNwbGF5VGFibGUoY3R4LCBmeCwgLTAuNiwgMy40LCAxLjcsIDB4Y2NhODdjLCAweDNlOGE1MCwgMC43OCk7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCA2OyBpKyspIHtcbiAgICAgIGNvbnN0IGJ4ID0gLTEuMSArIChpICUgMykgKiAxLjE7XG4gICAgICBjb25zdCBieiA9IGkgPCAzID8gLTAuMzYgOiAwLjM2O1xuICAgICAgYWRkRmxvd2VyQm91cXVldChcbiAgICAgICAgc3RhbmQsXG4gICAgICAgIGJ4LFxuICAgICAgICAwLjgyLFxuICAgICAgICBieixcbiAgICAgICAgZmxvd2VyQ29sc1tpICUgZmxvd2VyQ29scy5sZW5ndGhdLFxuICAgICAgICBmbG93ZXJDb2xzWyhpICsgMikgJSBmbG93ZXJDb2xzLmxlbmd0aF1cbiAgICAgICk7XG4gICAgfVxuICB9XG5cbiAgLy8gUG90dGVkIHBsYW50cyAmIGluZG9vciB0cmVlcyBhbG9uZyBsZWZ0IGRpc3BsYXkgem9uZVxuICBmb3IgKGxldCBpID0gMDsgaSA8IDQ7IGkrKykge1xuICAgIGFkZFNtYWxsUGxhbnQoZ3JvdXAsIC03LjQsIC0zLjIgKyBpICogMi4xLCAweGJkNzM0YSwgMS4xOCk7XG4gIH1cbiAgYWRkTG9jYWxDb2xsaWRlcihjdHgsIC03LjQsIDAsIDEuMiwgNy42LCAnZmxvd2VyX3BvdHRlZF9yb3cnKTtcblxuICBpZiAocG90dGVkVHJlZVRlbXBsYXRlKSB7XG4gICAgY29uc3QgdCA9IHBvdHRlZFRyZWVUZW1wbGF0ZS5jbG9uZSh0cnVlKTtcbiAgICB0LnBvc2l0aW9uLnNldCg3LjIsIDAsIC0yLjYpO1xuICAgIHQuc2NhbGUuc2V0U2NhbGFyKDAuOSk7XG4gICAgZ3JvdXAuYWRkKHQpO1xuICAgIGFkZExvY2FsQ29sbGlkZXIoY3R4LCA3LjIsIC0yLjYsIDEuMCwgMS4wLCAnZmxvd2VyX3RyZWUnKTtcbiAgfVxuXG4gIC8vIEZsb3Jpc3QgYm91cXVldC13cmFwcGluZyAmIHNlcnZpY2UgY291bnRlciBmcm9udC1yaWdodFxuICBjb25zdCBmQ291bnRlciA9IGFkZENvdW50ZXIoY3R4LCA1LjQsIDMuMiwgMy4yLCAxLjAsIDB4Mjk2MzM3LCAweGVkZTBjZSwgdHJ1ZSk7XG4gIGFkZEZsb3dlckJvdXF1ZXQoZkNvdW50ZXIsIC0wLjksIDEuMDYsIDAsIDB4ZGUzZTVlLCAweGZhZmFmYSk7XG5cbiAgcmV0dXJuIHsgeDogNS40LCB6OiAxLjggfTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGJ1aWxkQ2FmZVJlc3RhdXJhbnQoY3R4OiBTdG9yZUJ1aWxkQ29udGV4dCk6IHsgeDogbnVtYmVyOyB6OiBudW1iZXIgfSB7XG4gIGJ1aWxkU3RvcmVTaGVsbChjdHgpO1xuICBjb25zdCB7IGdyb3VwIH0gPSBjdHg7XG5cbiAgLy8gU3RhaW5sZXNzLXN0ZWVsIGtpdGNoZW4gJiBlc3ByZXNzbyBiYXIgYWxvbmcgYmFjayB3YWxsXG4gIGFkZEJveChncm91cCwgMTEuNCwgMC45MiwgMS4wNSwgMCwgMC40NiwgLTUuOSwgMHg5YWE0YWUsIDAuMjUsIDAuNzgpO1xuICAvLyBTdG92ZXRvcCBidXJuZXJzXG4gIGFkZEJveChncm91cCwgMS42LCAwLjEyLCAwLjcyLCAtMy4yLCAwLjk4LCAtNS45LCAweDFlMjQyYiwgMC40NSwgMC41KTtcbiAgLy8gRXNwcmVzc28gbWFjaGluZSB3aXRoIGNocm9tZSBncm91cCBoZWFkcyAmIGN1cCBzdGFja1xuICBhZGRCb3goZ3JvdXAsIDEuMTUsIDAuNjUsIDAuNjIsIDIuNCwgMS4yNSwgLTUuOSwgMHgzNTNlNDgsIDAuMjUsIDAuNzgpO1xuICBhZGRCb3goZ3JvdXAsIDAuOTUsIDAuMTgsIDAuMTYsIDIuNCwgMS40OCwgLTUuNTYsIDB4YzhkMmRiLCAwLjIsIDAuODUpO1xuICBmb3IgKGxldCBjID0gMDsgYyA8IDM7IGMrKykge1xuICAgIGFkZEN5bGluZGVyKGdyb3VwLCAwLjA1NSwgMC4wNSwgMC4wOCwgMi4xICsgYyAqIDAuMjIsIDEuNjIsIC01Ljg1LCAweGZmZmZmZiwgMC4yNSk7XG4gIH1cbiAgYWRkTG9jYWxDb2xsaWRlcihjdHgsIDAsIC01LjksIDExLjUsIDEuMSwgJ2NhZmVfa2l0Y2hlbicpO1xuXG4gIC8vIEhhbmdpbmcgb3ZlcmhlYWQgUnVzc2lhbiBDYWZlIE1lbnUgQm9hcmQgKFwiXHUwNDFDXHUwNDE1XHUwNDFEXHUwNDJFIFx1MDQxQVx1MDQxMFx1MDQyNFx1MDQxNVwiKVxuICBjb25zdCBtZW51VGV4ID0gY3JlYXRlTWVudUJvYXJkVGV4dHVyZShcbiAgICBbXG4gICAgICAnXHUwNDJEXHUwNDQxXHUwNDNGXHUwNDQwXHUwNDM1XHUwNDQxXHUwNDQxXHUwNDNFIC4uLi4uLi4uLi4gMTgwIFx1MjBCRCcsXG4gICAgICAnXHUwNDFBXHUwNDMwXHUwNDNGXHUwNDQzXHUwNDQ3XHUwNDM4XHUwNDNEXHUwNDNFIC4uLi4uLi4uLi4gMjQwIFx1MjBCRCcsXG4gICAgICAnXHUwNDFCXHUwNDMwXHUwNDQyXHUwNDQyXHUwNDM1IC4uLi4uLi4uLi4uLi4gMjYwIFx1MjBCRCcsXG4gICAgICAnXHUwNDIxXHUwNDMyXHUwNDM1XHUwNDM2XHUwNDM4XHUwNDM5IFx1MDQ0N1x1MDQzMFx1MDQzOSAuLi4uLi4uLiAxOTAgXHUyMEJEJyxcbiAgICAgICdcdTA0MUFcdTA0NDBcdTA0NDNcdTA0MzBcdTA0NDFcdTA0NDFcdTA0MzBcdTA0M0QgLi4uLi4uLi4uLiAxNzAgXHUyMEJEJyxcbiAgICAgICdcdTA0MUFcdTA0M0JcdTA0MzBcdTA0MzEtXHUwNDQxXHUwNDREXHUwNDNEXHUwNDM0XHUwNDMyXHUwNDM4XHUwNDQ3IC4uLi4uLiAzOTAgXHUyMEJEJyxcbiAgICAgICdcdTA0MjFcdTA0MzBcdTA0M0JcdTA0MzBcdTA0NDIgXHUwNDI2XHUwNDM1XHUwNDM3XHUwNDMwXHUwNDQwXHUwNDRDIC4uLi4uLiA0NjAgXHUyMEJEJyxcbiAgICAgICdcdTA0MkZcdTA0MzNcdTA0M0VcdTA0MzRcdTA0M0RcdTA0NEJcdTA0MzkgXHUwNDQyXHUwNDNFXHUwNDQwXHUwNDQyIC4uLi4uLiAzMjAgXHUyMEJEJyxcbiAgICBdLFxuICAgICdcdTA0MUNcdTA0MTVcdTA0MURcdTA0MkUgXHUwNDFBXHUwNDEwXHUwNDI0XHUwNDE1J1xuICApO1xuICBjb25zdCBtZW51Qm9hcmQgPSBuZXcgVEhSRUUuTWVzaChcbiAgICBuZXcgVEhSRUUuQm94R2VvbWV0cnkoNC40LCAxLjcyLCAwLjEpLFxuICAgIG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7IG1hcDogbWVudVRleCwgcm91Z2huZXNzOiAwLjM4IH0pXG4gICk7XG4gIG1lbnVCb2FyZC5wb3NpdGlvbi5zZXQoMCwgMi40OCwgLTYuNTUpO1xuICBncm91cC5hZGQobWVudUJvYXJkKTtcblxuICAvLyBTZXJ2aWNlIGNvdW50ZXIgKyBnbGFzcyBwYXN0cnkgJiBkZXNzZXJ0IHNob3djYXNlXG4gIGFkZENvdW50ZXIoY3R4LCAtMS42LCAtMi42LCA0LjQsIDEuMCwgMHg1OTI4MTksIDB4ZjBlNGQ0LCB0cnVlKTtcbiAgYWRkRnJpZGdlQ2FzZShjdHgsIDIuNCwgLTIuNiwgMy4yLCAxLjAsIDB4ODA0MDJiLCBbMHhlYmI4NmUsIDB4NjhhZDVlLCAweGRlNmU1YywgMHhmYWU4YzBdLCBmYWxzZSwgJ2NhZmVfcGFzdHJ5Jyk7XG5cbiAgLy8gNCBiaXN0cm8gZGluaW5nIHRhYmxlcyB3aXRoIGNoYWlycyBhbmQgY29mZmVlIGN1cC9zYXVjZXIgc2V0dGluZ3NcbiAgY29uc3QgdGFibGVzOiBBcnJheTxbbnVtYmVyLCBudW1iZXJdPiA9IFtcbiAgICBbLTQuMiwgMS4yXSxcbiAgICBbNC4yLCAxLjJdLFxuICAgIFstNC4yLCA0LjJdLFxuICAgIFs0LjIsIDQuMl0sXG4gIF07XG5cbiAgZm9yIChjb25zdCBbdHgsIHR6XSBvZiB0YWJsZXMpIHtcbiAgICBhZGRDeWxpbmRlcihncm91cCwgMC42OCwgMC42OCwgMC4wNiwgdHgsIDAuNzYsIHR6LCAweGNjOWQ2YSwgMC40KTtcbiAgICBhZGRDeWxpbmRlcihncm91cCwgMC4wNiwgMC4wOCwgMC43NCwgdHgsIDAuMzcsIHR6LCAweDI2MmMzNCwgMC4zNSwgMC42OCk7XG4gICAgYWRkQ3lsaW5kZXIoZ3JvdXAsIDAuMzQsIDAuMzYsIDAuMDUsIHR4LCAwLjAyNSwgdHosIDB4MjYyYzM0LCAwLjM1LCAwLjY4KTtcbiAgICAvLyBDb2ZmZWUgY3Vwcywgc2F1Y2VycyAmIGZsb3dlciBidWQgdmFzZSBvbiBlYWNoIHRhYmxlXG4gICAgYWRkQ29mZmVlVGFibGVTZXR0aW5nKGdyb3VwLCB0eCwgMC43OSwgdHopO1xuICAgIC8vIDIgY2hhaXJzIGZsYW5raW5nIGVhY2ggdGFibGVcbiAgICBmb3IgKGNvbnN0IGR4IG9mIFstMC44OCwgMC44OF0pIHtcbiAgICAgIGFkZEJveChncm91cCwgMC40NCwgMC40NCwgMC40NCwgdHggKyBkeCwgMC4yMiwgdHosIDB4ODA0MDJiLCAwLjY4KTtcbiAgICAgIGFkZEJveChncm91cCwgMC4wOCwgMC40NiwgMC40NCwgdHggKyBkeCAqIDEuMjIsIDAuNjIsIHR6LCAweDU5MjgxOSwgMC42OCk7XG4gICAgfVxuICAgIGFkZExvY2FsQ29sbGlkZXIoY3R4LCB0eCwgdHosIDEuNjUsIDEuMjUsICdjYWZlX3RhYmxlJyk7XG4gIH1cblxuICByZXR1cm4geyB4OiAtMS42LCB6OiAtNC4wIH07XG59XG4iLCAiaW1wb3J0ICogYXMgVEhSRUUgZnJvbSAndGhyZWUnO1xuaW1wb3J0IHR5cGUgeyBTdG9yZUluc3RhbmNlIH0gZnJvbSAnLi4vdHlwZXMnO1xuaW1wb3J0IHR5cGUgeyBDb2xsaXNpb25Xb3JsZCB9IGZyb20gJy4vY29sbGlzaW9uJztcbmltcG9ydCB7IGZhY2luZ1RvUm90YXRpb25ZLCBsb2NhbFRvV29ybGQgfSBmcm9tICcuLi9zdG9yZXMvc3RvcmVIZWxwZXJzJztcblxuaW50ZXJmYWNlIENoYXJhY3RlclJpZyB7XG4gIHJvb3Q6IFRIUkVFLkdyb3VwO1xuICBwZWx2aXM6IFRIUkVFLk9iamVjdDNEIHwgbnVsbDtcbiAgdG9yc286IFRIUkVFLk9iamVjdDNEIHwgbnVsbDtcbiAgaGVhZDogVEhSRUUuT2JqZWN0M0QgfCBudWxsO1xuICBsZWZ0QXJtOiBUSFJFRS5PYmplY3QzRCB8IG51bGw7XG4gIHJpZ2h0QXJtOiBUSFJFRS5PYmplY3QzRCB8IG51bGw7XG4gIGxlZnRMZWc6IFRIUkVFLk9iamVjdDNEIHwgbnVsbDtcbiAgcmlnaHRMZWc6IFRIUkVFLk9iamVjdDNEIHwgbnVsbDtcbiAgYmFzZVBlbHZpc1k6IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIENoYXJhY3RlckFwcGVhcmFuY2Uge1xuICBqYWNrZXQ6IG51bWJlcjtcbiAgc2hpcnQ6IG51bWJlcjtcbiAgcGFudHM6IG51bWJlcjtcbiAgaGFpcjogbnVtYmVyO1xuICBza2luOiBudW1iZXI7XG4gIHNob2U6IG51bWJlcjtcbiAgc2hvd0JhY2twYWNrOiBib29sZWFuO1xuICBhcHJvbkNvbG9yPzogbnVtYmVyO1xuICBzaG9wcGluZ0JhZ0NvbG9yPzogbnVtYmVyO1xuICBzY2FsZT86IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIFNob3BrZWVwZXJOUEMge1xuICByaWc6IENoYXJhY3RlclJpZztcbiAgeDogbnVtYmVyO1xuICB6OiBudW1iZXI7XG4gIGJhc2VZYXc6IG51bWJlcjtcbiAgcGhhc2U6IG51bWJlcjtcbiAgbG9va1NlZWQ6IG51bWJlcjtcbiAgc3RvcmVJZDogc3RyaW5nO1xufVxuXG5pbnRlcmZhY2UgV2F5cG9pbnROb2RlIHtcbiAgaWQ6IHN0cmluZztcbiAgeDogbnVtYmVyO1xuICB6OiBudW1iZXI7XG4gIG5laWdoYm9yczogbnVtYmVyW107XG4gIGlzU3RvcmVJbnNpZGU/OiBib29sZWFuO1xuICBzdG9yZUlkPzogc3RyaW5nO1xufVxuXG5pbnRlcmZhY2UgU2hvcHBlck5QQyB7XG4gIHJpZzogQ2hhcmFjdGVyUmlnO1xuICB4OiBudW1iZXI7XG4gIHo6IG51bWJlcjtcbiAgeWF3OiBudW1iZXI7XG4gIHNwZWVkOiBudW1iZXI7XG4gIHdhbGtQaGFzZTogbnVtYmVyO1xuICBpZGxlVGltZTogbnVtYmVyO1xuICBwYXVzZVRpbWVyOiBudW1iZXI7XG4gIHN0dWNrVGltZXI6IG51bWJlcjtcbiAgbGFzdFg6IG51bWJlcjtcbiAgbGFzdFo6IG51bWJlcjtcbiAgY3VycmVudE5vZGU6IG51bWJlcjtcbiAgcGF0aDogbnVtYmVyW107XG4gIHRhcmdldFlhdzogbnVtYmVyO1xufVxuXG5jb25zdCBTS0lOX1RPTkVTID0gWzB4ZjJjYmIwLCAweGU2YjU5MywgMHhkNDljNzgsIDB4ZjdkOGMxLCAweGM0OGI2NiwgMHhlZGJjYTBdO1xuY29uc3QgSEFJUl9DT0xPUlMgPSBbMHgyNDE5MTQsIDB4NGEzMTIwLCAweDdhNTAzMCwgMHgxYTFhMWUsIDB4YTg3YzQ1LCAweDYxMzkyMiwgMHg4YTgyN2FdO1xuY29uc3QgU0hPUFBFUl9KQUNLRVRTID0gW1xuICAweDJjNWM4ZiwgMHhiODQyNTIsIDB4M2Y3YTU4LCAweGM5N2IzNiwgMHg1YzRiN2EsIDB4MmQ3ZDhjLFxuICAweDhjM2IzYiwgMHg0YjYzNzgsIDB4ZDQ5YjM4LCAweDZiNzA1YywgMHgzYjQ4NTksIDB4OWU0YjZjLFxuXTtcbmNvbnN0IFNIT1BQRVJfU0hJUlRTID0gWzB4ZjVmMmViLCAweGRjZWJmNSwgMHhmN2UzZDQsIDB4ZTNlYmQ4LCAweGYyZGNlNiwgMHhlYmU2ZDhdO1xuY29uc3QgU0hPUFBFUl9QQU5UUyA9IFsweDJhMzI0MCwgMHgzYjQ0NTQsIDB4NGE0MjNhLCAweDI2MmIzMywgMHg1YzUyNDgsIDB4MmY0MTU2XTtcbmNvbnN0IEJBR19DT0xPUlMgPSBbMHhkOTQ4NDgsIDB4MmE3YWIwLCAweGQ5OWIyNiwgMHgzZThhNTAsIDB4OWM0MzYwLCAweDUyNDg2ZV07XG5cbmZ1bmN0aW9uIGNsb25lQ2hhcmFjdGVyUmlnKFxuICB0ZW1wbGF0ZTogVEhSRUUuT2JqZWN0M0QsXG4gIGFwcGVhcmFuY2U6IENoYXJhY3RlckFwcGVhcmFuY2Vcbik6IENoYXJhY3RlclJpZyB7XG4gIGNvbnN0IHJvb3QgPSBuZXcgVEhSRUUuR3JvdXAoKTtcbiAgY29uc3QgbW9kZWwgPSB0ZW1wbGF0ZS5jbG9uZSh0cnVlKTtcblxuICBjb25zdCBtYXRNYXA6IFJlY29yZDxzdHJpbmcsIFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsPiA9IHtcbiAgICBKYWNrZXQ6IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7IGNvbG9yOiBhcHBlYXJhbmNlLmphY2tldCwgcm91Z2huZXNzOiAwLjcyIH0pLFxuICAgIFNoaXJ0OiBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoeyBjb2xvcjogYXBwZWFyYW5jZS5zaGlydCwgcm91Z2huZXNzOiAwLjc1IH0pLFxuICAgIFBhbnRzOiBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoeyBjb2xvcjogYXBwZWFyYW5jZS5wYW50cywgcm91Z2huZXNzOiAwLjc4IH0pLFxuICAgIEhhaXI6IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7IGNvbG9yOiBhcHBlYXJhbmNlLmhhaXIsIHJvdWdobmVzczogMC44IH0pLFxuICAgIFNraW46IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7IGNvbG9yOiBhcHBlYXJhbmNlLnNraW4sIHJvdWdobmVzczogMC42NSB9KSxcbiAgICBTaG9lOiBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoeyBjb2xvcjogYXBwZWFyYW5jZS5zaG9lLCByb3VnaG5lc3M6IDAuNTUgfSksXG4gIH07XG5cbiAgbW9kZWwudHJhdmVyc2UoKG9iaikgPT4ge1xuICAgIGlmIChvYmoubmFtZSA9PT0gJ0JhY2twYWNrJyAmJiAhYXBwZWFyYW5jZS5zaG93QmFja3BhY2spIHtcbiAgICAgIG9iai52aXNpYmxlID0gZmFsc2U7XG4gICAgfVxuICAgIGNvbnN0IG1lc2ggPSBvYmogYXMgVEhSRUUuTWVzaDtcbiAgICBpZiAobWVzaC5pc01lc2gpIHtcbiAgICAgIG1lc2guY2FzdFNoYWRvdyA9IHRydWU7XG4gICAgICBtZXNoLnJlY2VpdmVTaGFkb3cgPSB0cnVlO1xuICAgICAgY29uc3Qgb3JpZ01hdCA9IG1lc2gubWF0ZXJpYWwgYXMgVEhSRUUuTWF0ZXJpYWwgfCB1bmRlZmluZWQ7XG4gICAgICBpZiAob3JpZ01hdCAmJiBvcmlnTWF0Lm5hbWUgJiYgbWF0TWFwW29yaWdNYXQubmFtZV0pIHtcbiAgICAgICAgbWVzaC5tYXRlcmlhbCA9IG1hdE1hcFtvcmlnTWF0Lm5hbWVdO1xuICAgICAgfVxuICAgIH1cbiAgfSk7XG5cbiAgLy8gR3JvdW5kIGNsZWFubHkgYXQgeSA9IDBcbiAgbW9kZWwudXBkYXRlTWF0cml4V29ybGQodHJ1ZSk7XG4gIGNvbnN0IGJveCA9IG5ldyBUSFJFRS5Cb3gzKCkuc2V0RnJvbU9iamVjdChtb2RlbCk7XG4gIGlmIChpc0Zpbml0ZShib3gubWluLnkpKSB7XG4gICAgbW9kZWwucG9zaXRpb24ueSAtPSBib3gubWluLnk7XG4gIH1cblxuICBjb25zdCBzY2FsZSA9IGFwcGVhcmFuY2Uuc2NhbGUgPz8gMS4wO1xuICBtb2RlbC5zY2FsZS5zZXRTY2FsYXIoc2NhbGUpO1xuXG4gIC8vIFN1YnRsZSBncm91bmQgY29udGFjdCBzaGFkb3cgZGlzY1xuICBjb25zdCBzaGFkb3dEaXNjID0gbmV3IFRIUkVFLk1lc2goXG4gICAgbmV3IFRIUkVFLkNpcmNsZUdlb21ldHJ5KDAuMzYsIDE2KSxcbiAgICBuZXcgVEhSRUUuTWVzaEJhc2ljTWF0ZXJpYWwoe1xuICAgICAgY29sb3I6IDB4MTAxODIwLFxuICAgICAgdHJhbnNwYXJlbnQ6IHRydWUsXG4gICAgICBvcGFjaXR5OiAwLjE4LFxuICAgICAgZGVwdGhXcml0ZTogZmFsc2UsXG4gICAgfSlcbiAgKTtcbiAgc2hhZG93RGlzYy5yb3RhdGlvbi54ID0gLU1hdGguUEkgLyAyO1xuICBzaGFkb3dEaXNjLnBvc2l0aW9uLnkgPSAwLjAxODtcbiAgcm9vdC5hZGQoc2hhZG93RGlzYyk7XG4gIHJvb3QuYWRkKG1vZGVsKTtcblxuICBjb25zdCBwZWx2aXMgPSBtb2RlbC5nZXRPYmplY3RCeU5hbWUoJ1BlbHZpcycpID8/IG51bGw7XG4gIGNvbnN0IHRvcnNvID0gbW9kZWwuZ2V0T2JqZWN0QnlOYW1lKCdUb3JzbycpID8/IG51bGw7XG4gIGNvbnN0IGhlYWQgPSBtb2RlbC5nZXRPYmplY3RCeU5hbWUoJ0hlYWRQaXZvdCcpID8/IG51bGw7XG4gIGNvbnN0IGxlZnRBcm0gPSBtb2RlbC5nZXRPYmplY3RCeU5hbWUoJ0xlZnRBcm1QaXZvdCcpID8/IG51bGw7XG4gIGNvbnN0IHJpZ2h0QXJtID0gbW9kZWwuZ2V0T2JqZWN0QnlOYW1lKCdSaWdodEFybVBpdm90JykgPz8gbnVsbDtcbiAgY29uc3QgbGVmdExlZyA9IG1vZGVsLmdldE9iamVjdEJ5TmFtZSgnTGVmdExlZ1Bpdm90JykgPz8gbnVsbDtcbiAgY29uc3QgcmlnaHRMZWcgPSBtb2RlbC5nZXRPYmplY3RCeU5hbWUoJ1JpZ2h0TGVnUGl2b3QnKSA/PyBudWxsO1xuXG4gIC8vIE9wdGlvbmFsIHNob3BrZWVwZXIgYXByb24gJiB3aGl0ZSBuYW1lIGJhZGdlIG9uIHRvcnNvXG4gIGlmICh0b3JzbyAmJiBhcHBlYXJhbmNlLmFwcm9uQ29sb3IgIT09IHVuZGVmaW5lZCkge1xuICAgIGNvbnN0IGFwcm9uID0gbmV3IFRIUkVFLk1lc2goXG4gICAgICBuZXcgVEhSRUUuQm94R2VvbWV0cnkoMC4zNiwgMC40OCwgMC4wNCksXG4gICAgICBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoeyBjb2xvcjogYXBwZWFyYW5jZS5hcHJvbkNvbG9yLCByb3VnaG5lc3M6IDAuODIgfSlcbiAgICApO1xuICAgIGFwcm9uLnBvc2l0aW9uLnNldCgwLCAwLjE2LCAwLjEzKTtcbiAgICB0b3Jzby5hZGQoYXByb24pO1xuXG4gICAgY29uc3QgYmFkZ2UgPSBuZXcgVEhSRUUuTWVzaChcbiAgICAgIG5ldyBUSFJFRS5Cb3hHZW9tZXRyeSgwLjExLCAwLjA1NSwgMC4wMTUpLFxuICAgICAgbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHsgY29sb3I6IDB4ZmZmZmZmLCByb3VnaG5lc3M6IDAuMzUgfSlcbiAgICApO1xuICAgIGJhZGdlLnBvc2l0aW9uLnNldCgtMC4wOSwgMC4zNCwgMC4xNSk7XG4gICAgdG9yc28uYWRkKGJhZGdlKTtcbiAgfVxuXG4gIC8vIE9wdGlvbmFsIGJvdXRpcXVlIHNob3BwaW5nIGJhZyBoZWxkIGluIHNob3BwZXIncyByaWdodCBoYW5kXG4gIGlmIChyaWdodEFybSAmJiBhcHBlYXJhbmNlLnNob3BwaW5nQmFnQ29sb3IgIT09IHVuZGVmaW5lZCkge1xuICAgIGNvbnN0IGJhZ0dyb3VwID0gbmV3IFRIUkVFLkdyb3VwKCk7XG4gICAgYmFnR3JvdXAucG9zaXRpb24uc2V0KDAsIC0wLjU2LCAwLjA0KTtcbiAgICBjb25zdCBiYWdCb2R5ID0gbmV3IFRIUkVFLk1lc2goXG4gICAgICBuZXcgVEhSRUUuQm94R2VvbWV0cnkoMC4xMiwgMC4yOCwgMC4yNCksXG4gICAgICBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoeyBjb2xvcjogYXBwZWFyYW5jZS5zaG9wcGluZ0JhZ0NvbG9yLCByb3VnaG5lc3M6IDAuNiB9KVxuICAgICk7XG4gICAgYmFnQm9keS5wb3NpdGlvbi55ID0gLTAuMTQ7XG4gICAgYmFnQm9keS5jYXN0U2hhZG93ID0gdHJ1ZTtcbiAgICBiYWdHcm91cC5hZGQoYmFnQm9keSk7XG5cbiAgICBjb25zdCBoYW5kbGUgPSBuZXcgVEhSRUUuTWVzaChcbiAgICAgIG5ldyBUSFJFRS5Ub3J1c0dlb21ldHJ5KDAuMDU1LCAwLjAxLCA2LCAxMiwgTWF0aC5QSSksXG4gICAgICBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoeyBjb2xvcjogMHhmMmVjZTEsIHJvdWdobmVzczogMC43IH0pXG4gICAgKTtcbiAgICBoYW5kbGUucm90YXRpb24ueSA9IE1hdGguUEkgLyAyO1xuICAgIGhhbmRsZS5wb3NpdGlvbi55ID0gMC4wO1xuICAgIGJhZ0dyb3VwLmFkZChoYW5kbGUpO1xuXG4gICAgcmlnaHRBcm0uYWRkKGJhZ0dyb3VwKTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgcm9vdCxcbiAgICBwZWx2aXMsXG4gICAgdG9yc28sXG4gICAgaGVhZCxcbiAgICBsZWZ0QXJtLFxuICAgIHJpZ2h0QXJtLFxuICAgIGxlZnRMZWcsXG4gICAgcmlnaHRMZWcsXG4gICAgYmFzZVBlbHZpc1k6IHBlbHZpcyA/IHBlbHZpcy5wb3NpdGlvbi55IDogMC44OCxcbiAgfTtcbn1cblxuZXhwb3J0IGNsYXNzIE1hbGxOUENNYW5hZ2VyIHtcbiAgcHVibGljIHJlYWRvbmx5IGdyb3VwID0gbmV3IFRIUkVFLkdyb3VwKCk7XG4gIHByaXZhdGUgc2hvcGtlZXBlcnM6IFNob3BrZWVwZXJOUENbXSA9IFtdO1xuICBwcml2YXRlIHNob3BwZXJzOiBTaG9wcGVyTlBDW10gPSBbXTtcbiAgcHJpdmF0ZSBub2RlczogV2F5cG9pbnROb2RlW10gPSBbXTtcbiAgcHJpdmF0ZSBjb2xsaXNpb246IENvbGxpc2lvbldvcmxkO1xuXG4gIGNvbnN0cnVjdG9yKFxuICAgIGNoYXJhY3RlclRlbXBsYXRlOiBUSFJFRS5PYmplY3QzRCxcbiAgICBzdG9yZXM6IFN0b3JlSW5zdGFuY2VbXSxcbiAgICBjb2xsaXNpb246IENvbGxpc2lvbldvcmxkXG4gICkge1xuICAgIHRoaXMuZ3JvdXAubmFtZSA9ICdNYWxsTlBDcyc7XG4gICAgdGhpcy5jb2xsaXNpb24gPSBjb2xsaXNpb247XG5cbiAgICB0aGlzLmJ1aWxkU2hvcGtlZXBlcnMoY2hhcmFjdGVyVGVtcGxhdGUsIHN0b3Jlcyk7XG4gICAgdGhpcy5idWlsZFdheXBvaW50R3JhcGgoc3RvcmVzKTtcbiAgICB0aGlzLmJ1aWxkU2hvcHBlcnMoY2hhcmFjdGVyVGVtcGxhdGUsIDI4KTtcbiAgfVxuXG4gIC8qKiBSZWFkLW9ubHkgdmlldyBvZiBzaG9wa2VlcGVycyAodXNlZCBieSB0aGUgZGlhbG9ndWUgcGFuZWwpLiAqL1xuICBwdWJsaWMgZ2V0U2hvcGtlZXBlckFuY2hvcnMoKTogeyBzdG9yZUlkOiBzdHJpbmc7IHg6IG51bWJlcjsgejogbnVtYmVyOyBoZWFkOiBUSFJFRS5PYmplY3QzRCB8IG51bGwgfVtdIHtcbiAgICByZXR1cm4gdGhpcy5zaG9wa2VlcGVycy5tYXAoKHMpID0+ICh7IHN0b3JlSWQ6IHMuc3RvcmVJZCwgeDogcy54LCB6OiBzLnosIGhlYWQ6IHMucmlnLmhlYWQgfSkpO1xuICB9XG5cbiAgcHVibGljIGdldENvdW50cygpOiB7IHNob3BrZWVwZXJzOiBudW1iZXI7IHNob3BwZXJzOiBudW1iZXIgfSB7XG4gICAgcmV0dXJuIHtcbiAgICAgIHNob3BrZWVwZXJzOiB0aGlzLnNob3BrZWVwZXJzLmxlbmd0aCxcbiAgICAgIHNob3BwZXJzOiB0aGlzLnNob3BwZXJzLmxlbmd0aCxcbiAgICB9O1xuICB9XG5cbiAgcHJpdmF0ZSBidWlsZFNob3BrZWVwZXJzKFxuICAgIHRlbXBsYXRlOiBUSFJFRS5PYmplY3QzRCxcbiAgICBzdG9yZXM6IFN0b3JlSW5zdGFuY2VbXVxuICApOiB2b2lkIHtcbiAgICAvLyAxLiBQbGFjZSBhIGRpc3RpbmN0IHNob3BrZWVwZXIgYmVoaW5kL2Jlc2lkZSB0aGUgY291bnRlciBpbiBlYWNoIG9mIHRoZSAyMCBzdG9yZXNcbiAgICBzdG9yZXMuZm9yRWFjaCgoc3RvcmUsIGlkeCkgPT4ge1xuICAgICAgY29uc3QgeyBkZWYsIGNvdW50ZXJTcG90IH0gPSBzdG9yZTtcbiAgICAgIGNvbnN0IGlzQXByb25TdG9yZSA9IFtcbiAgICAgICAgJ2Jha2VyeScsXG4gICAgICAgICdidXRjaGVyJyxcbiAgICAgICAgJ2Zpc2hfbWFya2V0JyxcbiAgICAgICAgJ2ZydWl0X3ZlZ2V0YWJsZScsXG4gICAgICAgICdkYWlyeV9jaGVlc2UnLFxuICAgICAgICAnZmxvd2VyX3Nob3AnLFxuICAgICAgICAnY2FmZV9yZXN0YXVyYW50JyxcbiAgICAgIF0uaW5jbHVkZXMoZGVmLmlkKTtcbiAgICAgIGNvbnN0IGlzUGhhcm1hY3kgPSBkZWYuaWQgPT09ICdwaGFybWFjeSc7XG5cbiAgICAgIGNvbnN0IHJpZyA9IGNsb25lQ2hhcmFjdGVyUmlnKHRlbXBsYXRlLCB7XG4gICAgICAgIGphY2tldDogaXNQaGFybWFjeSA/IDB4ZjVmOGZhIDogZGVmLmFjY2VudENvbG9yLFxuICAgICAgICBzaGlydDogMHhmN2Y1ZWYsXG4gICAgICAgIHBhbnRzOiBpZHggJSAyID09PSAwID8gMHgyNTJjMzYgOiAweDM1M2Q0OCxcbiAgICAgICAgaGFpcjogSEFJUl9DT0xPUlNbKGlkeCAqIDMgKyAxKSAlIEhBSVJfQ09MT1JTLmxlbmd0aF0sXG4gICAgICAgIHNraW46IFNLSU5fVE9ORVNbKGlkeCAqIDIpICUgU0tJTl9UT05FUy5sZW5ndGhdLFxuICAgICAgICBzaG9lOiAweDI2MmEzMCxcbiAgICAgICAgc2hvd0JhY2twYWNrOiBmYWxzZSxcbiAgICAgICAgYXByb25Db2xvcjogaXNBcHJvblN0b3JlID8gMHhmNGVmZTYgOiBpc1BoYXJtYWN5ID8gMHgxNjljNjUgOiBkZWYuYWNjZW50Q29sb3IsXG4gICAgICAgIHNjYWxlOiAwLjk2ICsgKGlkeCAlIDMpICogMC4wMyxcbiAgICAgIH0pO1xuXG4gICAgICBjb25zdCByZXNvbHZlZCA9IHRoaXMuY29sbGlzaW9uLnJlc29sdmVDaXJjbGUoY291bnRlclNwb3QueCwgY291bnRlclNwb3QueiwgMC4zNCk7XG4gICAgICBjb25zdCBiYXNlWWF3ID0gZmFjaW5nVG9Sb3RhdGlvblkoZGVmLmZhY2luZyk7XG4gICAgICByaWcucm9vdC5wb3NpdGlvbi5zZXQocmVzb2x2ZWQueCwgMCwgcmVzb2x2ZWQueik7XG4gICAgICByaWcucm9vdC5yb3RhdGlvbi55ID0gYmFzZVlhdztcbiAgICAgIHRoaXMuZ3JvdXAuYWRkKHJpZy5yb290KTtcblxuICAgICAgdGhpcy5zaG9wa2VlcGVycy5wdXNoKHtcbiAgICAgICAgcmlnLFxuICAgICAgICB4OiByZXNvbHZlZC54LFxuICAgICAgICB6OiByZXNvbHZlZC56LFxuICAgICAgICBiYXNlWWF3LFxuICAgICAgICBwaGFzZTogaWR4ICogMC44NSxcbiAgICAgICAgbG9va1NlZWQ6IGlkeCAqIDEuNyArIDAuNSxcbiAgICAgICAgc3RvcmVJZDogZGVmLmlkLFxuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICAvLyAyLiBQbGFjZSBhIGZyaWVuZGx5IGF0dGVuZGFudCBpbnNpZGUgdGhlIENlbnRyYWwgSW5mb3JtYXRpb24gRGVzayAoMCwgMCwgMC4zNSlcbiAgICBjb25zdCBpbmZvUmlnID0gY2xvbmVDaGFyYWN0ZXJSaWcodGVtcGxhdGUsIHtcbiAgICAgIGphY2tldDogMHgxZTVmNzgsXG4gICAgICBzaGlydDogMHhmZmZmZmYsXG4gICAgICBwYW50czogMHgyMzJjMzgsXG4gICAgICBoYWlyOiAweDRhMzEyMCxcbiAgICAgIHNraW46IDB4ZjJjYmIwLFxuICAgICAgc2hvZTogMHgyMjI2MmIsXG4gICAgICBzaG93QmFja3BhY2s6IGZhbHNlLFxuICAgICAgYXByb25Db2xvcjogMHgyYTdmOWUsXG4gICAgICBzY2FsZTogMC45OCxcbiAgICB9KTtcbiAgICBpbmZvUmlnLnJvb3QucG9zaXRpb24uc2V0KDAsIDAsIDAuMzUpO1xuICAgIGluZm9SaWcucm9vdC5yb3RhdGlvbi55ID0gMDsgLy8gRmFjaW5nIFNvdXRoICgrWikgdG93YXJkIE1haW4gRW50cmFuY2VcbiAgICB0aGlzLmdyb3VwLmFkZChpbmZvUmlnLnJvb3QpO1xuXG4gICAgdGhpcy5zaG9wa2VlcGVycy5wdXNoKHtcbiAgICAgIHJpZzogaW5mb1JpZyxcbiAgICAgIHg6IDAsXG4gICAgICB6OiAwLjM1LFxuICAgICAgYmFzZVlhdzogMCxcbiAgICAgIHBoYXNlOiAxLjIsXG4gICAgICBsb29rU2VlZDogMy4xLFxuICAgICAgc3RvcmVJZDogJ2luZm9fZGVzaycsXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGFkZE5vZGUoXG4gICAgaWQ6IHN0cmluZyxcbiAgICB4OiBudW1iZXIsXG4gICAgejogbnVtYmVyLFxuICAgIGlzU3RvcmVJbnNpZGUgPSBmYWxzZSxcbiAgICBzdG9yZUlkPzogc3RyaW5nXG4gICk6IG51bWJlciB7XG4gICAgY29uc3QgaWR4ID0gdGhpcy5ub2Rlcy5sZW5ndGg7XG4gICAgdGhpcy5ub2Rlcy5wdXNoKHsgaWQsIHgsIHosIG5laWdoYm9yczogW10sIGlzU3RvcmVJbnNpZGUsIHN0b3JlSWQgfSk7XG4gICAgcmV0dXJuIGlkeDtcbiAgfVxuXG4gIHByaXZhdGUgY29ubmVjdChhOiBudW1iZXIsIGI6IG51bWJlcik6IHZvaWQge1xuICAgIGlmIChhIDwgMCB8fCBiIDwgMCB8fCBhID09PSBiKSByZXR1cm47XG4gICAgaWYgKCF0aGlzLm5vZGVzW2FdLm5laWdoYm9ycy5pbmNsdWRlcyhiKSkgdGhpcy5ub2Rlc1thXS5uZWlnaGJvcnMucHVzaChiKTtcbiAgICBpZiAoIXRoaXMubm9kZXNbYl0ubmVpZ2hib3JzLmluY2x1ZGVzKGEpKSB0aGlzLm5vZGVzW2JdLm5laWdoYm9ycy5wdXNoKGEpO1xuICB9XG5cbiAgcHJpdmF0ZSBmaW5kTmVhcmVzdE5vZGUoeDogbnVtYmVyLCB6OiBudW1iZXIsIGV4Y2x1ZGVJbnNpZGUgPSB0cnVlKTogbnVtYmVyIHtcbiAgICBsZXQgYmVzdCA9IDA7XG4gICAgbGV0IGJlc3REaXN0ID0gSW5maW5pdHk7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCB0aGlzLm5vZGVzLmxlbmd0aDsgaSsrKSB7XG4gICAgICBjb25zdCBuID0gdGhpcy5ub2Rlc1tpXTtcbiAgICAgIGlmIChleGNsdWRlSW5zaWRlICYmIG4uaXNTdG9yZUluc2lkZSkgY29udGludWU7XG4gICAgICBjb25zdCBkID0gTWF0aC5oeXBvdChuLnggLSB4LCBuLnogLSB6KTtcbiAgICAgIGlmIChkIDwgYmVzdERpc3QpIHtcbiAgICAgICAgYmVzdERpc3QgPSBkO1xuICAgICAgICBiZXN0ID0gaTtcbiAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIGJlc3Q7XG4gIH1cblxuICBwcml2YXRlIGJ1aWxkV2F5cG9pbnRHcmFwaChzdG9yZXM6IFN0b3JlSW5zdGFuY2VbXSk6IHZvaWQge1xuICAgIC8vIDEuIE5vcnRoIEJvdWxldmFyZCB0d28gd2Fsa2FibGUgbGFuZXMgKFogPSAtMjMuMiBub3J0aCBsYW5lLCBaID0gLTE3LjQgc291dGggbGFuZSlcbiAgICBjb25zdCBub3J0aFhzID0gWy00NiwgLTMzLCAtMjMsIC0xMywgLTMsIDMsIDEzLjUsIDI0LjUsIDMzLCA0NV07XG4gICAgY29uc3Qgbk5vcnRoTGFuZTogbnVtYmVyW10gPSBbXTtcbiAgICBjb25zdCBuU291dGhMYW5lOiBudW1iZXJbXSA9IFtdO1xuICAgIGZvciAoY29uc3QgeCBvZiBub3J0aFhzKSB7XG4gICAgICBuTm9ydGhMYW5lLnB1c2godGhpcy5hZGROb2RlKGBuYl9uXyR7eH1gLCB4LCAtMjMuMikpO1xuICAgICAgblNvdXRoTGFuZS5wdXNoKHRoaXMuYWRkTm9kZShgbmJfc18ke3h9YCwgeCwgLTE3LjQpKTtcbiAgICB9XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBub3J0aFhzLmxlbmd0aCAtIDE7IGkrKykge1xuICAgICAgdGhpcy5jb25uZWN0KG5Ob3J0aExhbmVbaV0sIG5Ob3J0aExhbmVbaSArIDFdKTtcbiAgICAgIHRoaXMuY29ubmVjdChuU291dGhMYW5lW2ldLCBuU291dGhMYW5lW2kgKyAxXSk7XG4gICAgfVxuICAgIC8vIENyb3NzLWxpbmtzIGJldHdlZW4gTm9ydGggQm91bGV2YXJkIGxhbmVzIChhdm9pZGluZyBiZW5jaGVzIGF0IC00MiwgLTIxLCAyMSwgNDIpXG4gICAgZm9yIChjb25zdCBpZHggb2YgWzAsIDEsIDMsIDQsIDUsIDYsIDgsIDldKSB7XG4gICAgICB0aGlzLmNvbm5lY3Qobk5vcnRoTGFuZVtpZHhdLCBuU291dGhMYW5lW2lkeF0pO1xuICAgIH1cblxuICAgIC8vIDIuIFNvdXRoIEJvdWxldmFyZCB0d28gd2Fsa2FibGUgbGFuZXMgKFogPSArMTcuNCBub3J0aCBsYW5lLCBaID0gKzIzLjIgc291dGggbGFuZSlcbiAgICBjb25zdCBzb3V0aFhzID0gWy00NSwgLTMzLCAtMjMsIC0xNSwgLTMsIDMsIDE3LCAyMywgMzMsIDQ1XTtcbiAgICBjb25zdCBzTm9ydGhMYW5lOiBudW1iZXJbXSA9IFtdO1xuICAgIGNvbnN0IHNTb3V0aExhbmU6IG51bWJlcltdID0gW107XG4gICAgZm9yIChjb25zdCB4IG9mIHNvdXRoWHMpIHtcbiAgICAgIHNOb3J0aExhbmUucHVzaCh0aGlzLmFkZE5vZGUoYHNiX25fJHt4fWAsIHgsIDE3LjQpKTtcbiAgICAgIHNTb3V0aExhbmUucHVzaCh0aGlzLmFkZE5vZGUoYHNiX3NfJHt4fWAsIHgsIDIzLjIpKTtcbiAgICB9XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzb3V0aFhzLmxlbmd0aCAtIDE7IGkrKykge1xuICAgICAgdGhpcy5jb25uZWN0KHNOb3J0aExhbmVbaV0sIHNOb3J0aExhbmVbaSArIDFdKTtcbiAgICAgIHRoaXMuY29ubmVjdChzU291dGhMYW5lW2ldLCBzU291dGhMYW5lW2kgKyAxXSk7XG4gICAgfVxuICAgIGZvciAoY29uc3QgaWR4IG9mIFswLCAxLCAzLCA0LCA1LCA2LCA4LCA5XSkge1xuICAgICAgdGhpcy5jb25uZWN0KHNOb3J0aExhbmVbaWR4XSwgc1NvdXRoTGFuZVtpZHhdKTtcbiAgICB9XG5cbiAgICAvLyAzLiBDZW50cmFsIFBsYXphIFJpbmcgKGNsZWFubHkgYmV0d2VlbiBJbmZvIEtpb3NrIGF0ICgwLDApIGFuZCBQbGFudGVycyBhdCAoXHUwMEIxOS41LCBcdTAwQjE4LjUpKVxuICAgIGNvbnN0IHBOVyA9IHRoaXMuYWRkTm9kZSgncGxhemFfbncnLCAtNS4yLCAtNS4yKTtcbiAgICBjb25zdCBwTkUgPSB0aGlzLmFkZE5vZGUoJ3BsYXphX25lJywgNS4yLCAtNS4yKTtcbiAgICBjb25zdCBwU1cgPSB0aGlzLmFkZE5vZGUoJ3BsYXphX3N3JywgLTUuMiwgNS4yKTtcbiAgICBjb25zdCBwU0UgPSB0aGlzLmFkZE5vZGUoJ3BsYXphX3NlJywgNS4yLCA1LjIpO1xuICAgIGNvbnN0IHBOID0gdGhpcy5hZGROb2RlKCdwbGF6YV9uJywgMCwgLTEyLjIpO1xuICAgIGNvbnN0IHBTID0gdGhpcy5hZGROb2RlKCdwbGF6YV9zJywgMCwgMTIuMik7XG4gICAgY29uc3QgcFcgPSB0aGlzLmFkZE5vZGUoJ3BsYXphX3cnLCAtMTMuMiwgMCk7XG4gICAgY29uc3QgcEUgPSB0aGlzLmFkZE5vZGUoJ3BsYXphX2UnLCAxMy4yLCAwKTtcblxuICAgIHRoaXMuY29ubmVjdChwTlcsIHBORSk7XG4gICAgdGhpcy5jb25uZWN0KHBORSwgcFNFKTtcbiAgICB0aGlzLmNvbm5lY3QocFNFLCBwU1cpO1xuICAgIHRoaXMuY29ubmVjdChwU1csIHBOVyk7XG4gICAgdGhpcy5jb25uZWN0KHBOLCBwTlcpO1xuICAgIHRoaXMuY29ubmVjdChwTiwgcE5FKTtcbiAgICB0aGlzLmNvbm5lY3QocFMsIHBTVyk7XG4gICAgdGhpcy5jb25uZWN0KHBTLCBwU0UpO1xuICAgIHRoaXMuY29ubmVjdChwVywgcE5XKTtcbiAgICB0aGlzLmNvbm5lY3QocFcsIHBTVyk7XG4gICAgdGhpcy5jb25uZWN0KHBFLCBwTkUpO1xuICAgIHRoaXMuY29ubmVjdChwRSwgcFNFKTtcblxuICAgIC8vIENvbm5lY3QgUGxhemEgdG8gTm9ydGggJiBTb3V0aCBCb3VsZXZhcmRzXG4gICAgdGhpcy5jb25uZWN0KHBOLCBuU291dGhMYW5lWzRdKTsgLy8geD0tM1xuICAgIHRoaXMuY29ubmVjdChwTiwgblNvdXRoTGFuZVs1XSk7IC8vIHg9KzNcbiAgICB0aGlzLmNvbm5lY3QocFMsIHNOb3J0aExhbmVbNF0pOyAvLyB4PS0zXG4gICAgdGhpcy5jb25uZWN0KHBTLCBzTm9ydGhMYW5lWzVdKTsgLy8geD0rM1xuXG4gICAgLy8gNC4gTWFpbiBFbnRyYW5jZSBGb3llciAmIE5vcnRoIEV4aXQgQ29ycmlkb3JcbiAgICBjb25zdCBmb3llckwgPSB0aGlzLmFkZE5vZGUoJ2ZveWVyX2wnLCAtMi42LCAzMi4wKTtcbiAgICBjb25zdCBmb3llclIgPSB0aGlzLmFkZE5vZGUoJ2ZveWVyX3InLCAyLjYsIDMyLjApO1xuICAgIGNvbnN0IG5vcnRoRXhpdEwgPSB0aGlzLmFkZE5vZGUoJ25leGl0X2wnLCAtMi42LCAtMzIuMCk7XG4gICAgY29uc3Qgbm9ydGhFeGl0UiA9IHRoaXMuYWRkTm9kZSgnbmV4aXRfcicsIDIuNiwgLTMyLjApO1xuICAgIHRoaXMuY29ubmVjdChmb3llckwsIGZveWVyUik7XG4gICAgdGhpcy5jb25uZWN0KGZveWVyTCwgc1NvdXRoTGFuZVs0XSk7XG4gICAgdGhpcy5jb25uZWN0KGZveWVyUiwgc1NvdXRoTGFuZVs1XSk7XG4gICAgdGhpcy5jb25uZWN0KG5vcnRoRXhpdEwsIG5vcnRoRXhpdFIpO1xuICAgIHRoaXMuY29ubmVjdChub3J0aEV4aXRMLCBuTm9ydGhMYW5lWzRdKTtcbiAgICB0aGlzLmNvbm5lY3Qobm9ydGhFeGl0Uiwgbk5vcnRoTGFuZVs1XSk7XG5cbiAgICAvLyA1LiBNaWRkbGUgRWFzdC1XZXN0IFByb21lbmFkZSAoWiA9IC0yLjQsIGF2b2lkaW5nIHRyZWVzIGF0IFx1MDBCMTIyLCBcdTAwQjE0NiwgWj0wKVxuICAgIGNvbnN0IHByb21XMSA9IHRoaXMuYWRkTm9kZSgncHJvbV93MScsIC00NiwgLTIuNSk7XG4gICAgY29uc3QgcHJvbVcyID0gdGhpcy5hZGROb2RlKCdwcm9tX3cyJywgLTMzLCAtMi41KTtcbiAgICBjb25zdCBwcm9tVzMgPSB0aGlzLmFkZE5vZGUoJ3Byb21fdzMnLCAtMjIsIC0yLjUpO1xuICAgIGNvbnN0IHByb21FMSA9IHRoaXMuYWRkTm9kZSgncHJvbV9lMScsIDIyLCAtMi41KTtcbiAgICBjb25zdCBwcm9tRTIgPSB0aGlzLmFkZE5vZGUoJ3Byb21fZTInLCAzMywgLTIuNSk7XG4gICAgY29uc3QgcHJvbUUzID0gdGhpcy5hZGROb2RlKCdwcm9tX2UzJywgNDYsIC0yLjUpO1xuXG4gICAgdGhpcy5jb25uZWN0KHByb21XMSwgcHJvbVcyKTtcbiAgICB0aGlzLmNvbm5lY3QocHJvbVcyLCBwcm9tVzMpO1xuICAgIHRoaXMuY29ubmVjdChwcm9tVzMsIHBXKTtcbiAgICB0aGlzLmNvbm5lY3QocEUsIHByb21FMSk7XG4gICAgdGhpcy5jb25uZWN0KHByb21FMSwgcHJvbUUyKTtcbiAgICB0aGlzLmNvbm5lY3QocHJvbUUyLCBwcm9tRTMpO1xuXG4gICAgLy8gNi4gV2VzdCAmIEVhc3QgQ29ubmVjdGluZyBDb3JyaWRvcnMgKFggPSAtMzMgYW5kIFggPSArMzMpXG4gICAgdGhpcy5jb25uZWN0KG5Tb3V0aExhbmVbMV0sIHByb21XMik7IC8vIHg9LTMzXG4gICAgdGhpcy5jb25uZWN0KHByb21XMiwgc05vcnRoTGFuZVsxXSk7IC8vIHg9LTMzXG4gICAgdGhpcy5jb25uZWN0KG5Tb3V0aExhbmVbOF0sIHByb21FMik7IC8vIHg9KzMzXG4gICAgdGhpcy5jb25uZWN0KHByb21FMiwgc05vcnRoTGFuZVs4XSk7IC8vIHg9KzMzXG5cbiAgICAvLyA3LiBTdG9yZSBkb29yd2F5ICYgaW50ZXJpb3IgYnJvd3Npbmcgbm9kZXMgZm9yIGFsbCAyMCBzdG9yZXNcbiAgICBmb3IgKGNvbnN0IHN0b3JlIG9mIHN0b3Jlcykge1xuICAgICAgY29uc3QgeyBkZWYgfSA9IHN0b3JlO1xuICAgICAgY29uc3Qgb3V0RG9vciA9IGxvY2FsVG9Xb3JsZChkZWYsIDAsIGRlZi5kZXB0aCAvIDIgKyAxLjgpO1xuICAgICAgY29uc3QgaW5Eb29yID0gbG9jYWxUb1dvcmxkKGRlZiwgMCwgZGVmLmRlcHRoIC8gMiAtIDEuNyk7XG5cbiAgICAgIGNvbnN0IG5lYXJlc3RDb3JyaWRvciA9IHRoaXMuZmluZE5lYXJlc3ROb2RlKG91dERvb3IueCwgb3V0RG9vci56LCB0cnVlKTtcbiAgICAgIGNvbnN0IG91dElkeCA9IHRoaXMuYWRkTm9kZShgZG9vcl9vdXRfJHtkZWYuaWR9YCwgb3V0RG9vci54LCBvdXREb29yLnosIGZhbHNlKTtcbiAgICAgIGNvbnN0IGluSWR4ID0gdGhpcy5hZGROb2RlKGBkb29yX2luXyR7ZGVmLmlkfWAsIGluRG9vci54LCBpbkRvb3IueiwgdHJ1ZSwgZGVmLmlkKTtcblxuICAgICAgdGhpcy5jb25uZWN0KG5lYXJlc3RDb3JyaWRvciwgb3V0SWR4KTtcbiAgICAgIHRoaXMuY29ubmVjdChvdXRJZHgsIGluSWR4KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGZpbmRQYXRoKHN0YXJ0SWR4OiBudW1iZXIsIGdvYWxJZHg6IG51bWJlcik6IG51bWJlcltdIHtcbiAgICBpZiAoc3RhcnRJZHggPT09IGdvYWxJZHgpIHJldHVybiBbZ29hbElkeF07XG4gICAgY29uc3QgdmlzaXRlZCA9IG5ldyBVaW50OEFycmF5KHRoaXMubm9kZXMubGVuZ3RoKTtcbiAgICBjb25zdCBwcmV2ID0gbmV3IEludDMyQXJyYXkodGhpcy5ub2Rlcy5sZW5ndGgpLmZpbGwoLTEpO1xuICAgIGNvbnN0IHF1ZXVlOiBudW1iZXJbXSA9IFtzdGFydElkeF07XG4gICAgdmlzaXRlZFtzdGFydElkeF0gPSAxO1xuXG4gICAgbGV0IGhlYWQgPSAwO1xuICAgIHdoaWxlIChoZWFkIDwgcXVldWUubGVuZ3RoKSB7XG4gICAgICBjb25zdCBjdXJyID0gcXVldWVbaGVhZCsrXTtcbiAgICAgIGlmIChjdXJyID09PSBnb2FsSWR4KSBicmVhaztcbiAgICAgIGNvbnN0IG5laWdoYm9ycyA9IHRoaXMubm9kZXNbY3Vycl0ubmVpZ2hib3JzO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBuZWlnaGJvcnMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgY29uc3QgbmIgPSBuZWlnaGJvcnNbaV07XG4gICAgICAgIGlmICghdmlzaXRlZFtuYl0pIHtcbiAgICAgICAgICB2aXNpdGVkW25iXSA9IDE7XG4gICAgICAgICAgcHJldltuYl0gPSBjdXJyO1xuICAgICAgICAgIHF1ZXVlLnB1c2gobmIpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKHByZXZbZ29hbElkeF0gPT09IC0xKSByZXR1cm4gW3N0YXJ0SWR4XTtcbiAgICBjb25zdCBwYXRoOiBudW1iZXJbXSA9IFtdO1xuICAgIGxldCBjdXIgPSBnb2FsSWR4O1xuICAgIHdoaWxlIChjdXIgIT09IC0xICYmIGN1ciAhPT0gc3RhcnRJZHgpIHtcbiAgICAgIHBhdGgucHVzaChjdXIpO1xuICAgICAgY3VyID0gcHJldltjdXJdO1xuICAgIH1cbiAgICBwYXRoLnJldmVyc2UoKTtcbiAgICByZXR1cm4gcGF0aDtcbiAgfVxuXG4gIHByaXZhdGUgcGlja0Rlc3RpbmF0aW9uKGN1cnJlbnRJZHg6IG51bWJlciwgc2VlZDogbnVtYmVyKTogbnVtYmVyW10ge1xuICAgIGNvbnN0IHRvdGFsID0gdGhpcy5ub2Rlcy5sZW5ndGg7XG4gICAgLy8gNDUlIGNoYW5jZSB0byBwaWNrIGEgc3RvcmUgdG8gYnJvd3NlLCA1NSUgY2hhbmNlIHRvIHN0cm9sbCBjb3JyaWRvcnMvcGxhemFcbiAgICBjb25zdCBzdG9yZU5vZGVzID0gdGhpcy5ub2Rlc1xuICAgICAgLm1hcCgobiwgaSkgPT4gKG4uaXNTdG9yZUluc2lkZSA/IGkgOiAtMSkpXG4gICAgICAuZmlsdGVyKChpKSA9PiBpID49IDApO1xuXG4gICAgbGV0IGdvYWwgPSBjdXJyZW50SWR4O1xuICAgIGlmIChzdG9yZU5vZGVzLmxlbmd0aCA+IDAgJiYgTWF0aC5yYW5kb20oKSA8IDAuNDUpIHtcbiAgICAgIGdvYWwgPSBzdG9yZU5vZGVzW01hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIHN0b3JlTm9kZXMubGVuZ3RoKV07XG4gICAgfSBlbHNlIHtcbiAgICAgIGdvYWwgPSBNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiB0b3RhbCk7XG4gICAgfVxuICAgIGlmIChnb2FsID09PSBjdXJyZW50SWR4KSB7XG4gICAgICBnb2FsID0gKGN1cnJlbnRJZHggKyAzICsgKHNlZWQgJSA3KSkgJSB0b3RhbDtcbiAgICB9XG4gICAgcmV0dXJuIHRoaXMuZmluZFBhdGgoY3VycmVudElkeCwgZ29hbCk7XG4gIH1cblxuICBwcml2YXRlIGJ1aWxkU2hvcHBlcnModGVtcGxhdGU6IFRIUkVFLk9iamVjdDNELCBjb3VudDogbnVtYmVyKTogdm9pZCB7XG4gICAgLy8gUGljayB3ZWxsLXNwYWNlZCBzdGFydGluZyBjb3JyaWRvci9wbGF6YSBub2RlcyBzbyBzaG9wcGVycyBmaWxsIHRoZSBtYWxsIGltbWVkaWF0ZWx5XG4gICAgY29uc3QgY29ycmlkb3JJbmRpY2VzID0gdGhpcy5ub2Rlc1xuICAgICAgLm1hcCgobiwgaSkgPT4gKCFuLmlzU3RvcmVJbnNpZGUgPyBpIDogLTEpKVxuICAgICAgLmZpbHRlcigoaSkgPT4gaSA+PSAwKTtcblxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgY291bnQ7IGkrKykge1xuICAgICAgY29uc3Qgc3RhcnROb2RlID0gY29ycmlkb3JJbmRpY2VzWyhpICogMyArIDIpICUgY29ycmlkb3JJbmRpY2VzLmxlbmd0aF07XG4gICAgICBjb25zdCBuID0gdGhpcy5ub2Rlc1tzdGFydE5vZGVdO1xuICAgICAgY29uc3Qgaml0dGVyWCA9ICgoaSAlIDMpIC0gMSkgKiAwLjQ1O1xuICAgICAgY29uc3Qgaml0dGVyWiA9ICgoKGkgKyAxKSAlIDMpIC0gMSkgKiAwLjQ1O1xuICAgICAgY29uc3Qgc3RhcnRQb3MgPSB0aGlzLmNvbGxpc2lvbi5yZXNvbHZlQ2lyY2xlKG4ueCArIGppdHRlclgsIG4ueiArIGppdHRlclosIDAuMzQpO1xuXG4gICAgICBjb25zdCByaWcgPSBjbG9uZUNoYXJhY3RlclJpZyh0ZW1wbGF0ZSwge1xuICAgICAgICBqYWNrZXQ6IFNIT1BQRVJfSkFDS0VUU1tpICUgU0hPUFBFUl9KQUNLRVRTLmxlbmd0aF0sXG4gICAgICAgIHNoaXJ0OiBTSE9QUEVSX1NISVJUU1soaSAqIDIpICUgU0hPUFBFUl9TSElSVFMubGVuZ3RoXSxcbiAgICAgICAgcGFudHM6IFNIT1BQRVJfUEFOVFNbKGkgKiAzKSAlIFNIT1BQRVJfUEFOVFMubGVuZ3RoXSxcbiAgICAgICAgaGFpcjogSEFJUl9DT0xPUlNbKGkgKiA1KSAlIEhBSVJfQ09MT1JTLmxlbmd0aF0sXG4gICAgICAgIHNraW46IFNLSU5fVE9ORVNbKGkgKiAzICsgMSkgJSBTS0lOX1RPTkVTLmxlbmd0aF0sXG4gICAgICAgIHNob2U6IGkgJSAzID09PSAwID8gMHhmMmYyZjIgOiAweDI2MmEzMCxcbiAgICAgICAgc2hvd0JhY2twYWNrOiBpICUgMyA9PT0gMCxcbiAgICAgICAgc2hvcHBpbmdCYWdDb2xvcjogaSAlIDIgPT09IDAgPyBCQUdfQ09MT1JTW2kgJSBCQUdfQ09MT1JTLmxlbmd0aF0gOiB1bmRlZmluZWQsXG4gICAgICAgIHNjYWxlOiAwLjkzICsgKGkgJSA0KSAqIDAuMDM1LFxuICAgICAgfSk7XG5cbiAgICAgIGNvbnN0IHlhdyA9IChpICogMS4xKSAlIChNYXRoLlBJICogMik7XG4gICAgICByaWcucm9vdC5wb3NpdGlvbi5zZXQoc3RhcnRQb3MueCwgMCwgc3RhcnRQb3Mueik7XG4gICAgICByaWcucm9vdC5yb3RhdGlvbi55ID0geWF3O1xuICAgICAgdGhpcy5ncm91cC5hZGQocmlnLnJvb3QpO1xuXG4gICAgICBjb25zdCBwYXRoID0gdGhpcy5waWNrRGVzdGluYXRpb24oc3RhcnROb2RlLCBpKTtcbiAgICAgIHRoaXMuc2hvcHBlcnMucHVzaCh7XG4gICAgICAgIHJpZyxcbiAgICAgICAgeDogc3RhcnRQb3MueCxcbiAgICAgICAgejogc3RhcnRQb3MueixcbiAgICAgICAgeWF3LFxuICAgICAgICBzcGVlZDogMS41NSArIChpICUgNSkgKiAwLjE2LFxuICAgICAgICB3YWxrUGhhc2U6IGkgKiAxLjMsXG4gICAgICAgIGlkbGVUaW1lOiBpICogMC43LFxuICAgICAgICBwYXVzZVRpbWVyOiBpICUgNSA9PT0gMCA/IDEuNSArIChpICUgMykgOiAwLFxuICAgICAgICBzdHVja1RpbWVyOiAwLFxuICAgICAgICBsYXN0WDogc3RhcnRQb3MueCxcbiAgICAgICAgbGFzdFo6IHN0YXJ0UG9zLnosXG4gICAgICAgIGN1cnJlbnROb2RlOiBzdGFydE5vZGUsXG4gICAgICAgIHBhdGgsXG4gICAgICAgIHRhcmdldFlhdzogeWF3LFxuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHVwZGF0ZShkdDogbnVtYmVyLCBwbGF5ZXJYOiBudW1iZXIsIHBsYXllclo6IG51bWJlcik6IHZvaWQge1xuICAgIC8vIDEuIFVwZGF0ZSBhbGwgMjEgc2hvcGtlZXBlcnMgKHN1YnRsZSBicmVhdGhpbmcsIGxvb2tpbmcgYXJvdW5kLCBmcmllbmRseSBnbGFuY2UgYXQgbmVhcmJ5IHBsYXllcilcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHRoaXMuc2hvcGtlZXBlcnMubGVuZ3RoOyBpKyspIHtcbiAgICAgIGNvbnN0IHNrID0gdGhpcy5zaG9wa2VlcGVyc1tpXTtcbiAgICAgIHNrLnBoYXNlICs9IGR0O1xuXG4gICAgICBjb25zdCBicmVhdGggPSBNYXRoLnNpbihzay5waGFzZSAqIDIuMSkgKiAwLjAxMjtcbiAgICAgIGlmIChzay5yaWcucGVsdmlzKSB7XG4gICAgICAgIHNrLnJpZy5wZWx2aXMucG9zaXRpb24ueSA9IHNrLnJpZy5iYXNlUGVsdmlzWSArIGJyZWF0aDtcbiAgICAgIH1cblxuICAgICAgY29uc3QgZHggPSBwbGF5ZXJYIC0gc2sueDtcbiAgICAgIGNvbnN0IGR6ID0gcGxheWVyWiAtIHNrLno7XG4gICAgICBjb25zdCBkaXN0ID0gTWF0aC5oeXBvdChkeCwgZHopO1xuXG4gICAgICBsZXQgZGVzaXJlZEhlYWRZYXcgPSBNYXRoLnNpbihzay5waGFzZSAqIDAuNjUgKyBzay5sb29rU2VlZCkgKiAwLjM0O1xuICAgICAgbGV0IHdhdmVBbW91bnQgPSAwO1xuXG4gICAgICBpZiAoZGlzdCA8IDUuMCkge1xuICAgICAgICBjb25zdCB0b1BsYXllcllhdyA9IE1hdGguYXRhbjIoZHgsIGR6KTtcbiAgICAgICAgbGV0IHJlbCA9IHRvUGxheWVyWWF3IC0gc2suYmFzZVlhdztcbiAgICAgICAgd2hpbGUgKHJlbCA+IE1hdGguUEkpIHJlbCAtPSBNYXRoLlBJICogMjtcbiAgICAgICAgd2hpbGUgKHJlbCA8IC1NYXRoLlBJKSByZWwgKz0gTWF0aC5QSSAqIDI7XG4gICAgICAgIGRlc2lyZWRIZWFkWWF3ID0gVEhSRUUuTWF0aFV0aWxzLmNsYW1wKHJlbCwgLTAuNzUsIDAuNzUpO1xuICAgICAgICBpZiAoZGlzdCA8IDMuNikge1xuICAgICAgICAgIHdhdmVBbW91bnQgPSBNYXRoLnNpbihzay5waGFzZSAqIDUuMikgKiAwLjE4O1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IGxlcnBSYXRlID0gTWF0aC5taW4oMSwgZHQgKiA2KTtcbiAgICAgIGlmIChzay5yaWcuaGVhZCkge1xuICAgICAgICBzay5yaWcuaGVhZC5yb3RhdGlvbi55ID0gVEhSRUUuTWF0aFV0aWxzLmxlcnAoc2sucmlnLmhlYWQucm90YXRpb24ueSwgZGVzaXJlZEhlYWRZYXcsIGxlcnBSYXRlKTtcbiAgICAgIH1cbiAgICAgIGlmIChzay5yaWcudG9yc28pIHtcbiAgICAgICAgc2sucmlnLnRvcnNvLnJvdGF0aW9uLnkgPSBUSFJFRS5NYXRoVXRpbHMubGVycChcbiAgICAgICAgICBzay5yaWcudG9yc28ucm90YXRpb24ueSxcbiAgICAgICAgICBNYXRoLnNpbihzay5waGFzZSAqIDAuNCArIHNrLmxvb2tTZWVkKSAqIDAuMDgsXG4gICAgICAgICAgbGVycFJhdGVcbiAgICAgICAgKTtcbiAgICAgIH1cbiAgICAgIGlmIChzay5yaWcucmlnaHRBcm0pIHtcbiAgICAgICAgc2sucmlnLnJpZ2h0QXJtLnJvdGF0aW9uLnggPSBUSFJFRS5NYXRoVXRpbHMubGVycChcbiAgICAgICAgICBzay5yaWcucmlnaHRBcm0ucm90YXRpb24ueCxcbiAgICAgICAgICBkaXN0IDwgMy42ID8gLTAuNDUgKyB3YXZlQW1vdW50IDogMC4wNSxcbiAgICAgICAgICBsZXJwUmF0ZVxuICAgICAgICApO1xuICAgICAgfVxuICAgICAgaWYgKHNrLnJpZy5sZWZ0QXJtKSB7XG4gICAgICAgIHNrLnJpZy5sZWZ0QXJtLnJvdGF0aW9uLnggPSBUSFJFRS5NYXRoVXRpbHMubGVycChzay5yaWcubGVmdEFybS5yb3RhdGlvbi54LCAtMC4wNSwgbGVycFJhdGUpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDIuIFVwZGF0ZSBhbGwgd2Fsa2luZyBOUEMgc2hvcHBlcnNcbiAgICBjb25zdCBsZXJwUmF0ZSA9IE1hdGgubWluKDEsIGR0ICogMTApO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdGhpcy5zaG9wcGVycy5sZW5ndGg7IGkrKykge1xuICAgICAgY29uc3QgbnBjID0gdGhpcy5zaG9wcGVyc1tpXTtcblxuICAgICAgaWYgKG5wYy5wYXVzZVRpbWVyID4gMCkge1xuICAgICAgICBucGMucGF1c2VUaW1lciAtPSBkdDtcbiAgICAgICAgbnBjLmlkbGVUaW1lICs9IGR0O1xuICAgICAgICB0aGlzLmFuaW1hdGVTaG9wcGVySWRsZShucGMsIGxlcnBSYXRlKTtcbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG5cbiAgICAgIGlmIChucGMucGF0aC5sZW5ndGggPT09IDApIHtcbiAgICAgICAgbnBjLnBhdGggPSB0aGlzLnBpY2tEZXN0aW5hdGlvbihucGMuY3VycmVudE5vZGUsIGkpO1xuICAgICAgfVxuXG4gICAgICBjb25zdCBuZXh0Tm9kZUlkeCA9IG5wYy5wYXRoWzBdO1xuICAgICAgY29uc3QgdGFyZ2V0ID0gdGhpcy5ub2Rlc1tuZXh0Tm9kZUlkeF07XG4gICAgICBjb25zdCBkeCA9IHRhcmdldC54IC0gbnBjLng7XG4gICAgICBjb25zdCBkeiA9IHRhcmdldC56IC0gbnBjLno7XG4gICAgICBjb25zdCBkaXN0ID0gTWF0aC5oeXBvdChkeCwgZHopO1xuXG4gICAgICBpZiAoZGlzdCA8IDAuNTUpIHtcbiAgICAgICAgbnBjLmN1cnJlbnROb2RlID0gbmV4dE5vZGVJZHg7XG4gICAgICAgIG5wYy5wYXRoLnNoaWZ0KCk7XG4gICAgICAgIGlmIChucGMucGF0aC5sZW5ndGggPT09IDApIHtcbiAgICAgICAgICAvLyBBcnJpdmVkIGF0IGRlc3RpbmF0aW9uOiBwYXVzZSBsb25nZXIgaWYgYnJvd3NpbmcgaW5zaWRlIGEgc3RvcmVcbiAgICAgICAgICBucGMucGF1c2VUaW1lciA9IHRhcmdldC5pc1N0b3JlSW5zaWRlXG4gICAgICAgICAgICA/IDMuMiArIE1hdGgucmFuZG9tKCkgKiAzLjhcbiAgICAgICAgICAgIDogMC42ICsgTWF0aC5yYW5kb20oKSAqIDEuNDtcbiAgICAgICAgICBucGMucGF0aCA9IHRoaXMucGlja0Rlc3RpbmF0aW9uKG5wYy5jdXJyZW50Tm9kZSwgaSk7XG4gICAgICAgICAgY29udGludWU7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGxldCBkaXJYID0gZHggLyBkaXN0O1xuICAgICAgICBsZXQgZGlyWiA9IGR6IC8gZGlzdDtcblxuICAgICAgICAvLyBHZW50bGUgcGVyc29uYWwtc3BhY2Ugc2VwYXJhdGlvbiBmcm9tIHBsYXllciAmIG90aGVyIHNob3BwZXJzXG4gICAgICAgIGNvbnN0IHBkeCA9IG5wYy54IC0gcGxheWVyWDtcbiAgICAgICAgY29uc3QgcGR6ID0gbnBjLnogLSBwbGF5ZXJaO1xuICAgICAgICBjb25zdCBwRGlzdCA9IE1hdGguaHlwb3QocGR4LCBwZHopO1xuICAgICAgICBpZiAocERpc3QgPiAwLjA1ICYmIHBEaXN0IDwgMS4xKSB7XG4gICAgICAgICAgY29uc3QgcHVzaCA9ICgxLjEgLSBwRGlzdCkgKiAwLjg1O1xuICAgICAgICAgIGRpclggKz0gKHBkeCAvIHBEaXN0KSAqIHB1c2g7XG4gICAgICAgICAgZGlyWiArPSAocGR6IC8gcERpc3QpICogcHVzaDtcbiAgICAgICAgfVxuXG4gICAgICAgIGZvciAobGV0IGogPSAwOyBqIDwgdGhpcy5zaG9wcGVycy5sZW5ndGg7IGorKykge1xuICAgICAgICAgIGlmIChpID09PSBqKSBjb250aW51ZTtcbiAgICAgICAgICBjb25zdCBvdGhlciA9IHRoaXMuc2hvcHBlcnNbal07XG4gICAgICAgICAgY29uc3Qgc2R4ID0gbnBjLnggLSBvdGhlci54O1xuICAgICAgICAgIGNvbnN0IHNkeiA9IG5wYy56IC0gb3RoZXIuejtcbiAgICAgICAgICBjb25zdCBzRGlzdCA9IE1hdGguaHlwb3Qoc2R4LCBzZHopO1xuICAgICAgICAgIGlmIChzRGlzdCA+IDAuMDUgJiYgc0Rpc3QgPCAwLjk1KSB7XG4gICAgICAgICAgICBjb25zdCBwdXNoID0gKDAuOTUgLSBzRGlzdCkgKiAwLjc7XG4gICAgICAgICAgICBkaXJYICs9IChzZHggLyBzRGlzdCkgKiBwdXNoO1xuICAgICAgICAgICAgZGlyWiArPSAoc2R6IC8gc0Rpc3QpICogcHVzaDtcbiAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCBkaXJNYWcgPSBNYXRoLmh5cG90KGRpclgsIGRpclopIHx8IDE7XG4gICAgICAgIGRpclggLz0gZGlyTWFnO1xuICAgICAgICBkaXJaIC89IGRpck1hZztcblxuICAgICAgICBjb25zdCBzdGVwWCA9IGRpclggKiBucGMuc3BlZWQgKiBkdDtcbiAgICAgICAgY29uc3Qgc3RlcFogPSBkaXJaICogbnBjLnNwZWVkICogZHQ7XG4gICAgICAgIGNvbnN0IHJlc29sdmVkID0gdGhpcy5jb2xsaXNpb24ucmVzb2x2ZUNpcmNsZShucGMueCArIHN0ZXBYLCBucGMueiArIHN0ZXBaLCAwLjM0KTtcbiAgICAgICAgbnBjLnggPSByZXNvbHZlZC54O1xuICAgICAgICBucGMueiA9IHJlc29sdmVkLno7XG5cbiAgICAgICAgLy8gU21vb3RoIHlhdyB0b3dhcmQgdHJhdmVsIGRpcmVjdGlvblxuICAgICAgICBjb25zdCBkZXNpcmVkWWF3ID0gTWF0aC5hdGFuMihkaXJYLCBkaXJaKTtcbiAgICAgICAgbGV0IGRpZmYgPSBkZXNpcmVkWWF3IC0gbnBjLnlhdztcbiAgICAgICAgd2hpbGUgKGRpZmYgPiBNYXRoLlBJKSBkaWZmIC09IE1hdGguUEkgKiAyO1xuICAgICAgICB3aGlsZSAoZGlmZiA8IC1NYXRoLlBJKSBkaWZmICs9IE1hdGguUEkgKiAyO1xuICAgICAgICBucGMueWF3ICs9IGRpZmYgKiBNYXRoLm1pbigxLCBkdCAqIDgpO1xuXG4gICAgICAgIC8vIFdhbGsgY3ljbGUgYW5pbWF0aW9uXG4gICAgICAgIG5wYy53YWxrUGhhc2UgKz0gZHQgKiBucGMuc3BlZWQgKiA0LjQ7XG4gICAgICAgIGNvbnN0IHN3aW5nID0gTWF0aC5zaW4obnBjLndhbGtQaGFzZSk7XG4gICAgICAgIGNvbnN0IGJvYiA9IE1hdGguYWJzKE1hdGguY29zKG5wYy53YWxrUGhhc2UpKSAqIDAuMDM4O1xuXG4gICAgICAgIGlmIChucGMucmlnLmxlZnRMZWcpIG5wYy5yaWcubGVmdExlZy5yb3RhdGlvbi54ID0gVEhSRUUuTWF0aFV0aWxzLmxlcnAobnBjLnJpZy5sZWZ0TGVnLnJvdGF0aW9uLngsIHN3aW5nICogMC41MiwgbGVycFJhdGUpO1xuICAgICAgICBpZiAobnBjLnJpZy5yaWdodExlZykgbnBjLnJpZy5yaWdodExlZy5yb3RhdGlvbi54ID0gVEhSRUUuTWF0aFV0aWxzLmxlcnAobnBjLnJpZy5yaWdodExlZy5yb3RhdGlvbi54LCAtc3dpbmcgKiAwLjUyLCBsZXJwUmF0ZSk7XG4gICAgICAgIGlmIChucGMucmlnLmxlZnRBcm0pIG5wYy5yaWcubGVmdEFybS5yb3RhdGlvbi54ID0gVEhSRUUuTWF0aFV0aWxzLmxlcnAobnBjLnJpZy5sZWZ0QXJtLnJvdGF0aW9uLngsIC1zd2luZyAqIDAuNCwgbGVycFJhdGUpO1xuICAgICAgICBpZiAobnBjLnJpZy5yaWdodEFybSkgbnBjLnJpZy5yaWdodEFybS5yb3RhdGlvbi54ID0gVEhSRUUuTWF0aFV0aWxzLmxlcnAobnBjLnJpZy5yaWdodEFybS5yb3RhdGlvbi54LCBzd2luZyAqIDAuMjUsIGxlcnBSYXRlKTtcbiAgICAgICAgaWYgKG5wYy5yaWcucGVsdmlzKSBucGMucmlnLnBlbHZpcy5wb3NpdGlvbi55ID0gVEhSRUUuTWF0aFV0aWxzLmxlcnAobnBjLnJpZy5wZWx2aXMucG9zaXRpb24ueSwgbnBjLnJpZy5iYXNlUGVsdmlzWSArIGJvYiwgbGVycFJhdGUpO1xuICAgICAgICBpZiAobnBjLnJpZy50b3JzbykgbnBjLnJpZy50b3Jzby5yb3RhdGlvbi55ID0gVEhSRUUuTWF0aFV0aWxzLmxlcnAobnBjLnJpZy50b3Jzby5yb3RhdGlvbi55LCBzd2luZyAqIDAuMDYsIGxlcnBSYXRlKTtcbiAgICAgICAgaWYgKG5wYy5yaWcuaGVhZCkgbnBjLnJpZy5oZWFkLnJvdGF0aW9uLnkgPSBUSFJFRS5NYXRoVXRpbHMubGVycChucGMucmlnLmhlYWQucm90YXRpb24ueSwgMCwgbGVycFJhdGUpO1xuXG4gICAgICAgIC8vIEFudGktc3R1Y2sgY2hlY2tcbiAgICAgICAgY29uc3QgbW92ZWQgPSBNYXRoLmh5cG90KG5wYy54IC0gbnBjLmxhc3RYLCBucGMueiAtIG5wYy5sYXN0Wik7XG4gICAgICAgIGlmIChtb3ZlZCA8IDAuMDEgKiBkdCAqIDYwKSB7XG4gICAgICAgICAgbnBjLnN0dWNrVGltZXIgKz0gZHQ7XG4gICAgICAgICAgaWYgKG5wYy5zdHVja1RpbWVyID4gMS42KSB7XG4gICAgICAgICAgICBucGMuc3R1Y2tUaW1lciA9IDA7XG4gICAgICAgICAgICBucGMuY3VycmVudE5vZGUgPSB0aGlzLmZpbmROZWFyZXN0Tm9kZShucGMueCwgbnBjLnosIGZhbHNlKTtcbiAgICAgICAgICAgIG5wYy5wYXRoID0gdGhpcy5waWNrRGVzdGluYXRpb24obnBjLmN1cnJlbnROb2RlLCBpICsgMTMpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBucGMuc3R1Y2tUaW1lciA9IDA7XG4gICAgICAgICAgbnBjLmxhc3RYID0gbnBjLng7XG4gICAgICAgICAgbnBjLmxhc3RaID0gbnBjLno7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgbnBjLnJpZy5yb290LnBvc2l0aW9uLnNldChucGMueCwgMCwgbnBjLnopO1xuICAgICAgbnBjLnJpZy5yb290LnJvdGF0aW9uLnkgPSBucGMueWF3O1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgYW5pbWF0ZVNob3BwZXJJZGxlKG5wYzogU2hvcHBlck5QQywgbGVycFJhdGU6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGJyZWF0aCA9IE1hdGguc2luKG5wYy5pZGxlVGltZSAqIDIuMSkgKiAwLjAxO1xuICAgIGlmIChucGMucmlnLmxlZnRMZWcpIG5wYy5yaWcubGVmdExlZy5yb3RhdGlvbi54ID0gVEhSRUUuTWF0aFV0aWxzLmxlcnAobnBjLnJpZy5sZWZ0TGVnLnJvdGF0aW9uLngsIDAsIGxlcnBSYXRlKTtcbiAgICBpZiAobnBjLnJpZy5yaWdodExlZykgbnBjLnJpZy5yaWdodExlZy5yb3RhdGlvbi54ID0gVEhSRUUuTWF0aFV0aWxzLmxlcnAobnBjLnJpZy5yaWdodExlZy5yb3RhdGlvbi54LCAwLCBsZXJwUmF0ZSk7XG4gICAgaWYgKG5wYy5yaWcubGVmdEFybSkgbnBjLnJpZy5sZWZ0QXJtLnJvdGF0aW9uLnggPSBUSFJFRS5NYXRoVXRpbHMubGVycChucGMucmlnLmxlZnRBcm0ucm90YXRpb24ueCwgMC4wNCwgbGVycFJhdGUpO1xuICAgIGlmIChucGMucmlnLnJpZ2h0QXJtKSBucGMucmlnLnJpZ2h0QXJtLnJvdGF0aW9uLnggPSBUSFJFRS5NYXRoVXRpbHMubGVycChucGMucmlnLnJpZ2h0QXJtLnJvdGF0aW9uLngsIC0wLjA0LCBsZXJwUmF0ZSk7XG4gICAgaWYgKG5wYy5yaWcucGVsdmlzKSBucGMucmlnLnBlbHZpcy5wb3NpdGlvbi55ID0gVEhSRUUuTWF0aFV0aWxzLmxlcnAobnBjLnJpZy5wZWx2aXMucG9zaXRpb24ueSwgbnBjLnJpZy5iYXNlUGVsdmlzWSArIGJyZWF0aCwgbGVycFJhdGUpO1xuICAgIGlmIChucGMucmlnLmhlYWQpIHtcbiAgICAgIG5wYy5yaWcuaGVhZC5yb3RhdGlvbi55ID0gVEhSRUUuTWF0aFV0aWxzLmxlcnAoXG4gICAgICAgIG5wYy5yaWcuaGVhZC5yb3RhdGlvbi55LFxuICAgICAgICBNYXRoLnNpbihucGMuaWRsZVRpbWUgKiAxLjEpICogMC40NSxcbiAgICAgICAgbGVycFJhdGUgKiAwLjZcbiAgICAgICk7XG4gICAgfVxuICB9XG59XG4iLCAiaW1wb3J0ICogYXMgVEhSRUUgZnJvbSAndGhyZWUnO1xuaW1wb3J0IHtcbiAgRElBTE9HVUVTLFxuICBSVExfTEFOR1MsXG4gIGdldFRyYW5zbGF0aW9uTGFuZyxcbiAgdHJhbnNsYXRpb25PZixcbiAgdHlwZSBEaWFsb2d1ZUxpbmUsXG59IGZyb20gJy4uL3N0b3Jlcy9kaWFsb2d1ZXMnO1xuXG4vKiogTWluaW1hbCBzaGFwZSBvZiB3aGF0IHRoZSBwYW5lbCBuZWVkcyBmcm9tIHRoZSBOUEMgc3lzdGVtLiAqL1xuZXhwb3J0IGludGVyZmFjZSBEaWFsb2d1ZU5wYyB7XG4gIHN0b3JlSWQ6IHN0cmluZztcbiAgeDogbnVtYmVyO1xuICB6OiBudW1iZXI7XG4gIGhlYWQ6IFRIUkVFLk9iamVjdDNEIHwgbnVsbDtcbn1cblxuLyoqIE1pbmltYWwgc2hhcGUgb2Ygd2hhdCB0aGUgcGFuZWwgbmVlZHMgZnJvbSBhIHN0b3JlIGluc3RhbmNlLiAqL1xuZXhwb3J0IGludGVyZmFjZSBEaWFsb2d1ZVN0b3JlIHtcbiAgZGVmOiB7IGlkOiBzdHJpbmc7IG5hbWU6IHN0cmluZzsgeDogbnVtYmVyOyB6OiBudW1iZXI7IHdpZHRoOiBudW1iZXI7IGRlcHRoOiBudW1iZXIgfTtcbiAgZW50cnlQb2ludDogeyB4OiBudW1iZXI7IHo6IG51bWJlciB9O1xufVxuXG4vKiogVHVuYWJsZSBkaXN0YW5jZXMgKHdvcmxkIHVuaXRzLCB+bWV0cmVzKS4gKi9cbmNvbnN0IE9QRU5fUkFESVVTID0gNy4wOyAvLyBwbGF5ZXIgdGhpcyBjbG9zZSB0byB0aGUgc2hvcGtlZXBlciAtPiBwYW5lbCBtYXkgb3BlblxuY29uc3QgQ0xPU0VfUkFESVVTID0gOC42OyAvLyBwYW5lbCBjbG9zZXMgb25seSB3aGVuIGZhcnRoZXIgdGhhbiB0aGlzIChoeXN0ZXJlc2lzKVxuY29uc3QgRU5UUllfUkFESVVTID0gMy42OyAvLyBwbGF5ZXIgYXQgdGhlIHNob3AgZW50cmFuY2UgLT4gcGFuZWwgbWF5IG9wZW5cbmNvbnN0IEVOVFJZX0NMT1NFX1JBRElVUyA9IDQuNjtcbmNvbnN0IElOU0lERV9CT05VUyA9IDQ7IC8vIGJlaW5nIGluc2lkZSBhIHNob3AgYmVhdHMgYSBuZWlnaGJvdXIncyBvd25lclxuY29uc3QgU1dJVENIX01BUkdJTiA9IDEuMjsgLy8gYW5vdGhlciBvd25lciBtdXN0IGJlIHRoaXMgbXVjaCBcImNsb3NlclwiIHRvIHRha2Ugb3ZlclxuY29uc3QgSEVBRF9PRkZTRVRfWSA9IDAuNTU7IC8vIHBhbmVsIHRhaWwgcG9pbnRzIHRoaXMgZmFyIGFib3ZlIHRoZSBoZWFkIGJvbmVcbmNvbnN0IEZBTExCQUNLX0hFQURfWSA9IDEuOTtcblxuY29uc3QgQ1NTID0gYFxuLm5wYy1kbGd7cG9zaXRpb246Zml4ZWQ7bGVmdDowO3RvcDowO3otaW5kZXg6MjA7cG9pbnRlci1ldmVudHM6bm9uZTt3aWR0aDptaW4oMzQwcHgsY2FsYygxMDB2dyAtIDI0cHgpKTtcbiAgd2lsbC1jaGFuZ2U6dHJhbnNmb3JtO3Zpc2liaWxpdHk6aGlkZGVufVxuLm5wYy1kbGcub257dmlzaWJpbGl0eTp2aXNpYmxlfVxuLm5wYy1kbGctY2FyZHtwb3NpdGlvbjpyZWxhdGl2ZTtiYWNrZ3JvdW5kOnJnYmEoMjU1LDI1MywyNDgsLjk3KTtjb2xvcjojMWIyNTMzO2JvcmRlcjoycHggc29saWQgcmdiYSgzNiw1NCw3NCwuMjIpO1xuICBib3JkZXItcmFkaXVzOjE2cHg7cGFkZGluZzoxMXB4IDE1cHggMTJweDtib3gtc2hhZG93OjAgMTBweCAyOHB4IHJnYmEoMTQsMjIsMzQsLjI4KTtcbiAgb3BhY2l0eTowO3RyYW5zZm9ybTp0cmFuc2xhdGVZKDhweCkgc2NhbGUoLjk2KTt0cmFuc2Zvcm0tb3JpZ2luOnZhcigtLXRhaWwteCw1MCUpIDEwMCU7XG4gIHRyYW5zaXRpb246b3BhY2l0eSAuMzJzIGVhc2UsdHJhbnNmb3JtIC4zMnMgZWFzZX1cbi5ucGMtZGxnLm9uIC5ucGMtZGxnLWNhcmR7b3BhY2l0eToxO3RyYW5zZm9ybTpub25lfVxuLm5wYy1kbGctY2FyZDo6YWZ0ZXJ7Y29udGVudDpcIlwiO3Bvc2l0aW9uOmFic29sdXRlO2xlZnQ6dmFyKC0tdGFpbC14LDUwJSk7Ym90dG9tOi0xMXB4O3dpZHRoOjE4cHg7aGVpZ2h0OjE4cHg7XG4gIG1hcmdpbi1sZWZ0Oi05cHg7YmFja2dyb3VuZDpyZ2JhKDI1NSwyNTMsMjQ4LC45Nyk7Ym9yZGVyLXJpZ2h0OjJweCBzb2xpZCByZ2JhKDM2LDU0LDc0LC4yMik7XG4gIGJvcmRlci1ib3R0b206MnB4IHNvbGlkIHJnYmEoMzYsNTQsNzQsLjIyKTt0cmFuc2Zvcm06cm90YXRlKDQ1ZGVnKTtib3JkZXItYm90dG9tLXJpZ2h0LXJhZGl1czo0cHh9XG4ubnBjLWRsZy5iZWxvdyAubnBjLWRsZy1jYXJke3RyYW5zZm9ybS1vcmlnaW46dmFyKC0tdGFpbC14LDUwJSkgMH1cbi5ucGMtZGxnLmJlbG93IC5ucGMtZGxnLWNhcmQ6OmFmdGVye2JvdHRvbTphdXRvO3RvcDotMTFweDtib3JkZXI6MDtib3JkZXItbGVmdDoycHggc29saWQgcmdiYSgzNiw1NCw3NCwuMjIpO1xuICBib3JkZXItdG9wOjJweCBzb2xpZCByZ2JhKDM2LDU0LDc0LC4yMik7Ym9yZGVyLWJvdHRvbS1yaWdodC1yYWRpdXM6MDtib3JkZXItdG9wLWxlZnQtcmFkaXVzOjRweH1cbi5ucGMtZGxnLW5hbWV7Zm9udDo3MDAgMTFweC8xLjIgJ0RlamFWdSBTYW5zJyxzeXN0ZW0tdWksc2Fucy1zZXJpZjtsZXR0ZXItc3BhY2luZzoxLjFweDt0ZXh0LXRyYW5zZm9ybTp1cHBlcmNhc2U7XG4gIGNvbG9yOiMyYTdmOWU7bWFyZ2luLWJvdHRvbTo1cHh9XG4ubnBjLWRsZy1ydXtmb250OjcwMCBjbGFtcCgxN3B4LDQuNnZ3LDIwcHgpLzEuNCAnU2Vnb2UgVUknLFJvYm90bywnRGVqYVZ1IFNhbnMnLHN5c3RlbS11aSxzYW5zLXNlcmlmO2NvbG9yOiMxYjI1MzN9XG4ubnBjLWRsZy1ydSBwe21hcmdpbjowIDAgMnB4fVxuLm5wYy1kbGctdHJ7bWFyZ2luLXRvcDo4cHg7cGFkZGluZy10b3A6N3B4O2JvcmRlci10b3A6MXB4IHNvbGlkIHJnYmEoMzYsNTQsNzQsLjE2KTtcbiAgZm9udDo0MDAgY2xhbXAoMTMuNXB4LDMuN3Z3LDE1cHgpLzEuNzUgVmF6aXJtYXRuLCdOb3RvIE5hc2toIEFyYWJpYycsJ05vdG8gU2FucyBBcmFiaWMnLFRhaG9tYSwnU2Vnb2UgVUknLCdEZWphVnUgU2Fucycsc3lzdGVtLXVpLHNhbnMtc2VyaWY7XG4gIGNvbG9yOiM0NDU2NmI7dGV4dC1hbGlnbjpzdGFydH1cbi5ucGMtZGxnLXRyIHB7bWFyZ2luOjB9XG4ubnBjLWRsZy10cltkaXI9cnRsXXt0ZXh0LWFsaWduOnJpZ2h0fVxuQG1lZGlhIChwcmVmZXJzLXJlZHVjZWQtbW90aW9uOnJlZHVjZSl7Lm5wYy1kbGctY2FyZHt0cmFuc2l0aW9uOm9wYWNpdHkgLjAxc319XG5gO1xuXG5leHBvcnQgY2xhc3MgRGlhbG9ndWVQYW5lbCB7XG4gIHByaXZhdGUgcmVhZG9ubHkgcm9vdDogSFRNTERpdkVsZW1lbnQ7XG4gIHByaXZhdGUgcmVhZG9ubHkgY2FyZDogSFRNTERpdkVsZW1lbnQ7XG4gIHByaXZhdGUgcmVhZG9ubHkgbmFtZUVsOiBIVE1MRGl2RWxlbWVudDtcbiAgcHJpdmF0ZSByZWFkb25seSBydUVsOiBIVE1MRGl2RWxlbWVudDtcbiAgcHJpdmF0ZSByZWFkb25seSB0ckVsOiBIVE1MRGl2RWxlbWVudDtcblxuICBwcml2YXRlIGFjdGl2ZUlkOiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBhY3RpdmVTY29yZSA9IEluZmluaXR5O1xuICBwcml2YXRlIHdpZHRoID0gMzIwO1xuICBwcml2YXRlIGhlaWdodCA9IDEyMDtcbiAgcHJpdmF0ZSBoaWRlVGltZXIgPSAwO1xuICBwcml2YXRlIHJlYWRvbmx5IHRtcCA9IG5ldyBUSFJFRS5WZWN0b3IzKCk7XG5cbiAgY29uc3RydWN0b3IoXG4gICAgcGFyZW50OiBIVE1MRWxlbWVudCxcbiAgICBwcml2YXRlIHJlYWRvbmx5IGNhbWVyYTogVEhSRUUuUGVyc3BlY3RpdmVDYW1lcmEsXG4gICAgcHJpdmF0ZSByZWFkb25seSBucGNzOiBSZWFkb25seUFycmF5PERpYWxvZ3VlTnBjPixcbiAgICBwcml2YXRlIHJlYWRvbmx5IHN0b3JlczogUmVhZG9ubHlBcnJheTxEaWFsb2d1ZVN0b3JlPlxuICApIHtcbiAgICBpZiAoIWRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCducGMtZGxnLXN0eWxlJykpIHtcbiAgICAgIGNvbnN0IHN0eWxlID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnc3R5bGUnKTtcbiAgICAgIHN0eWxlLmlkID0gJ25wYy1kbGctc3R5bGUnO1xuICAgICAgc3R5bGUudGV4dENvbnRlbnQgPSBDU1M7XG4gICAgICBkb2N1bWVudC5oZWFkLmFwcGVuZENoaWxkKHN0eWxlKTtcbiAgICB9XG4gICAgdGhpcy5yb290ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgdGhpcy5yb290LmNsYXNzTmFtZSA9ICducGMtZGxnJztcbiAgICB0aGlzLnJvb3QuaWQgPSAnbnBjLWRpYWxvZ3VlJztcbiAgICB0aGlzLnJvb3Quc2V0QXR0cmlidXRlKCdyb2xlJywgJ3N0YXR1cycpO1xuICAgIHRoaXMucm9vdC5zZXRBdHRyaWJ1dGUoJ2FyaWEtbGl2ZScsICdwb2xpdGUnKTtcbiAgICB0aGlzLmNhcmQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICB0aGlzLmNhcmQuY2xhc3NOYW1lID0gJ25wYy1kbGctY2FyZCc7XG4gICAgdGhpcy5uYW1lRWwgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICB0aGlzLm5hbWVFbC5jbGFzc05hbWUgPSAnbnBjLWRsZy1uYW1lJztcbiAgICB0aGlzLnJ1RWwgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICB0aGlzLnJ1RWwuY2xhc3NOYW1lID0gJ25wYy1kbGctcnUnO1xuICAgIHRoaXMucnVFbC5sYW5nID0gJ3J1JztcbiAgICB0aGlzLnRyRWwgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICB0aGlzLnRyRWwuY2xhc3NOYW1lID0gJ25wYy1kbGctdHInO1xuICAgIHRoaXMuY2FyZC5hcHBlbmQodGhpcy5uYW1lRWwsIHRoaXMucnVFbCwgdGhpcy50ckVsKTtcbiAgICB0aGlzLnJvb3QuYXBwZW5kQ2hpbGQodGhpcy5jYXJkKTtcbiAgICBwYXJlbnQuYXBwZW5kQ2hpbGQodGhpcy5yb290KTtcbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigncmVzaXplJywgdGhpcy5tZWFzdXJlKTtcbiAgfVxuXG4gIC8qKiBJZCBvZiB0aGUgc2hvcCB3aG9zZSBwYW5lbCBpcyBvcGVuIChudWxsIHdoZW4gY2xvc2VkKS4gSGFuZHkgZm9yIHRlc3RzLiAqL1xuICBwdWJsaWMgZ2V0IGN1cnJlbnRJZCgpOiBzdHJpbmcgfCBudWxsIHtcbiAgICByZXR1cm4gdGhpcy5hY3RpdmVJZDtcbiAgfVxuXG4gIHB1YmxpYyBnZXQgaXNPcGVuKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLnJvb3QuY2xhc3NMaXN0LmNvbnRhaW5zKCdvbicpO1xuICB9XG5cbiAgcHJpdmF0ZSBtZWFzdXJlID0gKCk6IHZvaWQgPT4ge1xuICAgIHRoaXMud2lkdGggPSB0aGlzLnJvb3Qub2Zmc2V0V2lkdGggfHwgMzIwO1xuICAgIHRoaXMuaGVpZ2h0ID0gdGhpcy5yb290Lm9mZnNldEhlaWdodCB8fCAxMjA7XG4gIH07XG5cbiAgcHJpdmF0ZSBmaWxsKGlkOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zdCBsaW5lczogRGlhbG9ndWVMaW5lW10gPSBESUFMT0dVRVNbaWRdID8/IFtdO1xuICAgIGNvbnN0IHN0b3JlID0gdGhpcy5zdG9yZXMuZmluZCgocykgPT4gcy5kZWYuaWQgPT09IGlkKTtcbiAgICB0aGlzLm5hbWVFbC50ZXh0Q29udGVudCA9IHN0b3JlID8gc3RvcmUuZGVmLm5hbWUgOiBpZCA9PT0gJ2luZm9fZGVzaycgPyAnXHUwNDE4XHUwNDNEXHUwNDQ0XHUwNDNFXHUwNDQwXHUwNDNDXHUwNDMwXHUwNDQ2XHUwNDM4XHUwNDRGJyA6ICcnO1xuICAgIHRoaXMubmFtZUVsLnN0eWxlLmRpc3BsYXkgPSB0aGlzLm5hbWVFbC50ZXh0Q29udGVudCA/ICcnIDogJ25vbmUnO1xuICAgIHRoaXMucnVFbC5yZXBsYWNlQ2hpbGRyZW4oXG4gICAgICAuLi5saW5lcy5tYXAoKGwpID0+IHtcbiAgICAgICAgY29uc3QgcCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ3AnKTtcbiAgICAgICAgcC50ZXh0Q29udGVudCA9IGwucnU7XG4gICAgICAgIHJldHVybiBwO1xuICAgICAgfSlcbiAgICApO1xuICAgIGNvbnN0IGxhbmcgPSBnZXRUcmFuc2xhdGlvbkxhbmcoKTtcbiAgICB0aGlzLnRyRWwuZGlyID0gUlRMX0xBTkdTLmhhcyhsYW5nKSA/ICdydGwnIDogJ2x0cic7XG4gICAgdGhpcy50ckVsLmxhbmcgPSBsYW5nO1xuICAgIHRoaXMudHJFbC5yZXBsYWNlQ2hpbGRyZW4oXG4gICAgICAuLi5saW5lcy5tYXAoKGwpID0+IHtcbiAgICAgICAgY29uc3QgcCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ3AnKTtcbiAgICAgICAgcC50ZXh0Q29udGVudCA9IHRyYW5zbGF0aW9uT2YobCwgbGFuZyk7XG4gICAgICAgIHJldHVybiBwO1xuICAgICAgfSlcbiAgICApO1xuICAgIHRoaXMubWVhc3VyZSgpO1xuICB9XG5cbiAgLyoqIFNjb3JlID0gXCJob3cgY2xvc2VcIiwgc21hbGxlciBpcyBiZXR0ZXIuIEluZmluaXR5ID0gbm90IGVsaWdpYmxlLiAqL1xuICBwcml2YXRlIHNjb3JlRm9yKG5wYzogRGlhbG9ndWVOcGMsIHB4OiBudW1iZXIsIHB6OiBudW1iZXIsIHdhc0FjdGl2ZTogYm9vbGVhbik6IG51bWJlciB7XG4gICAgaWYgKCFESUFMT0dVRVNbbnBjLnN0b3JlSWRdKSByZXR1cm4gSW5maW5pdHk7XG4gICAgY29uc3QgZCA9IE1hdGguaHlwb3QocHggLSBucGMueCwgcHogLSBucGMueik7XG4gICAgbGV0IGJlc3QgPSBkIDw9ICh3YXNBY3RpdmUgPyBDTE9TRV9SQURJVVMgOiBPUEVOX1JBRElVUykgPyBkIDogSW5maW5pdHk7XG4gICAgY29uc3Qgc3RvcmUgPSB0aGlzLnN0b3Jlcy5maW5kKChzKSA9PiBzLmRlZi5pZCA9PT0gbnBjLnN0b3JlSWQpO1xuICAgIGlmIChzdG9yZSkge1xuICAgICAgY29uc3QgeyBkZWYsIGVudHJ5UG9pbnQgfSA9IHN0b3JlO1xuICAgICAgY29uc3QgaW5zaWRlID1cbiAgICAgICAgTWF0aC5hYnMocHggLSBkZWYueCkgPD0gZGVmLndpZHRoIC8gMiAmJiBNYXRoLmFicyhweiAtIGRlZi56KSA8PSBkZWYuZGVwdGggLyAyO1xuICAgICAgaWYgKGluc2lkZSkgYmVzdCA9IE1hdGgubWluKGJlc3QsIGQgLSBJTlNJREVfQk9OVVMpO1xuICAgICAgY29uc3QgZGUgPSBNYXRoLmh5cG90KHB4IC0gZW50cnlQb2ludC54LCBweiAtIGVudHJ5UG9pbnQueik7XG4gICAgICBpZiAoZGUgPD0gKHdhc0FjdGl2ZSA/IEVOVFJZX0NMT1NFX1JBRElVUyA6IEVOVFJZX1JBRElVUykpIGJlc3QgPSBNYXRoLm1pbihiZXN0LCBkZSArIDIpO1xuICAgIH1cbiAgICByZXR1cm4gYmVzdDtcbiAgfVxuXG4gIHByaXZhdGUgb3BlbihpZDogc3RyaW5nKTogdm9pZCB7XG4gICAgd2luZG93LmNsZWFyVGltZW91dCh0aGlzLmhpZGVUaW1lcik7XG4gICAgY29uc3Qgd2FzT3BlbiA9IHRoaXMucm9vdC5jbGFzc0xpc3QuY29udGFpbnMoJ29uJyk7XG4gICAgaWYgKHRoaXMuYWN0aXZlSWQgIT09IGlkKSB0aGlzLmZpbGwoaWQpO1xuICAgIHRoaXMuYWN0aXZlSWQgPSBpZDtcbiAgICBpZiAoIXdhc09wZW4pIHtcbiAgICAgIHRoaXMucm9vdC5jbGFzc0xpc3QuYWRkKCdvbicpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgY2xvc2UoKTogdm9pZCB7XG4gICAgdGhpcy5hY3RpdmVJZCA9IG51bGw7XG4gICAgdGhpcy5hY3RpdmVTY29yZSA9IEluZmluaXR5O1xuICAgIHRoaXMucm9vdC5jbGFzc0xpc3QucmVtb3ZlKCdvbicpOyAvLyBDU1MgZmFkZXMgdGhlIGNhcmQgb3V0LCB0aGVuIGhpZGVzXG4gIH1cblxuICAvKiogQ2FsbCBvbmNlIHBlciBmcmFtZSBBRlRFUiB0aGUgY2FtZXJhIGhhcyBiZWVuIHVwZGF0ZWQuICovXG4gIHB1YmxpYyB1cGRhdGUocGxheWVyWDogbnVtYmVyLCBwbGF5ZXJaOiBudW1iZXIsIGVuYWJsZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICBpZiAoIWVuYWJsZWQpIHtcbiAgICAgIGlmICh0aGlzLmFjdGl2ZUlkKSB0aGlzLmNsb3NlKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gUGljayB0aGUgY2xvc2VzdCBlbGlnaWJsZSBzaG9wa2VlcGVyICh3aXRoIGh5c3RlcmVzaXMgc28gaXQgbmV2ZXIgZmxpY2tlcnMpLlxuICAgIGxldCBiZXN0TnBjOiBEaWFsb2d1ZU5wYyB8IG51bGwgPSBudWxsO1xuICAgIGxldCBiZXN0U2NvcmUgPSBJbmZpbml0eTtcbiAgICBsZXQgY3VyU2NvcmUgPSBJbmZpbml0eTtcbiAgICBsZXQgY3VyTnBjOiBEaWFsb2d1ZU5wYyB8IG51bGwgPSBudWxsO1xuICAgIGZvciAoY29uc3QgbnBjIG9mIHRoaXMubnBjcykge1xuICAgICAgY29uc3Qgd2FzQWN0aXZlID0gbnBjLnN0b3JlSWQgPT09IHRoaXMuYWN0aXZlSWQ7XG4gICAgICBjb25zdCBzID0gdGhpcy5zY29yZUZvcihucGMsIHBsYXllclgsIHBsYXllclosIHdhc0FjdGl2ZSk7XG4gICAgICBpZiAod2FzQWN0aXZlKSB7XG4gICAgICAgIGN1clNjb3JlID0gcztcbiAgICAgICAgY3VyTnBjID0gbnBjO1xuICAgICAgfVxuICAgICAgaWYgKHMgPCBiZXN0U2NvcmUpIHtcbiAgICAgICAgYmVzdFNjb3JlID0gcztcbiAgICAgICAgYmVzdE5wYyA9IG5wYztcbiAgICAgIH1cbiAgICB9XG4gICAgbGV0IGNob3NlbjogRGlhbG9ndWVOcGMgfCBudWxsID0gbnVsbDtcbiAgICBpZiAoY3VyTnBjICYmIGN1clNjb3JlIDwgSW5maW5pdHkpIHtcbiAgICAgIGNob3NlbiA9IGN1ck5wYztcbiAgICAgIGlmIChiZXN0TnBjICYmIGJlc3ROcGMgIT09IGN1ck5wYyAmJiBiZXN0U2NvcmUgPCBjdXJTY29yZSAtIFNXSVRDSF9NQVJHSU4pIGNob3NlbiA9IGJlc3ROcGM7XG4gICAgfSBlbHNlIHtcbiAgICAgIGNob3NlbiA9IGJlc3ROcGM7XG4gICAgfVxuXG4gICAgaWYgKCFjaG9zZW4pIHtcbiAgICAgIGlmICh0aGlzLmFjdGl2ZUlkKSB0aGlzLmNsb3NlKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmIChjaG9zZW4uc3RvcmVJZCAhPT0gdGhpcy5hY3RpdmVJZCkge1xuICAgICAgdGhpcy5vcGVuKGNob3Nlbi5zdG9yZUlkKTtcbiAgICB9XG4gICAgdGhpcy5wbGFjZShjaG9zZW4pO1xuICB9XG5cbiAgLyoqIFB1dCB0aGUgYnViYmxlIGFib3ZlIHRoZSBzaG9wa2VlcGVyJ3MgaGVhZCwgY2xhbXBlZCB0byB0aGUgc2NyZWVuLiAqL1xuICBwcml2YXRlIHBsYWNlKG5wYzogRGlhbG9ndWVOcGMpOiB2b2lkIHtcbiAgICBpZiAobnBjLmhlYWQpIHtcbiAgICAgIG5wYy5oZWFkLmdldFdvcmxkUG9zaXRpb24odGhpcy50bXApO1xuICAgICAgdGhpcy50bXAueSArPSBIRUFEX09GRlNFVF9ZO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnRtcC5zZXQobnBjLngsIEZBTExCQUNLX0hFQURfWSwgbnBjLnopO1xuICAgIH1cbiAgICB0aGlzLmNhbWVyYS51cGRhdGVNYXRyaXhXb3JsZCgpO1xuICAgIHRoaXMudG1wLnByb2plY3QodGhpcy5jYW1lcmEpO1xuICAgIGNvbnN0IFcgPSB3aW5kb3cuaW5uZXJXaWR0aDtcbiAgICBjb25zdCBIID0gd2luZG93LmlubmVySGVpZ2h0O1xuICAgIGlmICh0aGlzLnRtcC56ID4gMSkge1xuICAgICAgcmV0dXJuOyAvLyBiZWhpbmQgdGhlIGNhbWVyYVxuICAgIH1cbiAgICBjb25zdCBheCA9ICh0aGlzLnRtcC54ICogMC41ICsgMC41KSAqIFc7XG4gICAgY29uc3QgYXkgPSAoLXRoaXMudG1wLnkgKiAwLjUgKyAwLjUpICogSDtcblxuICAgIGNvbnN0IHcgPSB0aGlzLndpZHRoO1xuICAgIGNvbnN0IGggPSB0aGlzLmhlaWdodDtcbiAgICBjb25zdCBtYXJnaW4gPSAxMjtcbiAgICBjb25zdCB0YWlsID0gMTQ7IC8vIHJvb20gZm9yIHRoZSBsaXR0bGUgYXJyb3dcbiAgICBjb25zdCB0b3BTYWZlID0gVyA8IDcyMCA/IDExMiA6IDg0OyAvLyBrZWVwIGNsZWFyIG9mIHRoZSBsb2NhdGlvbiBiYWRnZSAvIGJ1dHRvbnNcbiAgICBjb25zdCBib3RTYWZlID0gVyA8IDcyMCA/IDIwIDogMjA7XG5cbiAgICBsZXQgbGVmdCA9IGF4IC0gdyAvIDI7XG4gICAgbGVmdCA9IE1hdGgubWF4KG1hcmdpbiwgTWF0aC5taW4oVyAtIG1hcmdpbiAtIHcsIGxlZnQpKTtcbiAgICAvLyBQcmVmZXJyZWQ6IGFib3ZlIHRoZSBoZWFkLiBJZiB0aGVyZSBpcyBubyByb29tIG9uIHNjcmVlbiwgZHJvcCBiZWxvdyB0aGUgZmVldFxuICAgIC8vIChzbyB0aGUgYnViYmxlIG5ldmVyIGNvdmVycyB0aGUgc2hvcGtlZXBlcidzIGZhY2UpLlxuICAgIGxldCB0b3AgPSBheSAtIGggLSB0YWlsO1xuICAgIGxldCBiZWxvdyA9IGZhbHNlO1xuICAgIGlmICh0b3AgPCB0b3BTYWZlKSB7XG4gICAgICB0aGlzLnRtcC5zZXQobnBjLngsIDAsIG5wYy56KS5wcm9qZWN0KHRoaXMuY2FtZXJhKTtcbiAgICAgIGNvbnN0IGZ5ID0gKC10aGlzLnRtcC55ICogMC41ICsgMC41KSAqIEg7XG4gICAgICB0b3AgPSBmeSArIHRhaWw7XG4gICAgICBiZWxvdyA9IHRydWU7XG4gICAgfVxuICAgIHRvcCA9IE1hdGgubWF4KHRvcFNhZmUsIE1hdGgubWluKEggLSBib3RTYWZlIC0gaCwgdG9wKSk7XG4gICAgdGhpcy5yb290LmNsYXNzTGlzdC50b2dnbGUoJ2JlbG93JywgYmVsb3cpO1xuXG4gICAgY29uc3QgdGFpbFggPSBNYXRoLm1heCgyMiwgTWF0aC5taW4odyAtIDIyLCBheCAtIGxlZnQpKTtcbiAgICB0aGlzLnJvb3Quc3R5bGUuc2V0UHJvcGVydHkoJy0tdGFpbC14JywgYCR7dGFpbFh9cHhgKTtcbiAgICB0aGlzLnJvb3Quc3R5bGUudHJhbnNmb3JtID0gYHRyYW5zbGF0ZTNkKCR7TWF0aC5yb3VuZChsZWZ0KX1weCwke01hdGgucm91bmQodG9wKX1weCwwKWA7XG4gIH1cblxuICBwdWJsaWMgZGlzcG9zZSgpOiB2b2lkIHtcbiAgICB3aW5kb3cucmVtb3ZlRXZlbnRMaXN0ZW5lcigncmVzaXplJywgdGhpcy5tZWFzdXJlKTtcbiAgICB0aGlzLnJvb3QucmVtb3ZlKCk7XG4gIH1cbn1cbiIsICIvKipcbiAqIFNob3BrZWVwZXIgZGlhbG9ndWVzICAoUnVzc2lhbiBmb3IgbGVhcm5lcnMgKyB0cmFuc2xhdGlvbnMpXG4gKiAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAqIEhPVyBUTyBFRElUXG4gKiAgLSBPbmUgZW50cnkgcGVyIHN0b3JlLCBrZXllZCBieSB0aGUgc3RvcmUgaWQgZnJvbSBzdG9yZVJlZ2lzdHJ5LnRzLlxuICogIC0gRWFjaCBlbnRyeSBpcyBhIHNob3J0IGxpc3Qgb2YgbGluZXMuIEV2ZXJ5IGxpbmUgaGFzOlxuICogICAgICAgIHJ1IDogdGhlIFJ1c3NpYW4gc2VudGVuY2UgKHNob3duIGJpZywgb24gdG9wKVxuICogICAgICAgIGZhIDogdGhlIFBlcnNpYW4gdHJhbnNsYXRpb24gKHNob3duIHNtYWxsLCBiZWxvdywgcmlnaHQtdG8tbGVmdClcbiAqICAtIEp1c3QgY2hhbmdlIHRoZSB0ZXh0IGJldHdlZW4gdGhlIHF1b3Rlcy4gS2VlcCB0aGUgY29tbWFzLlxuICpcbiAqIEhPVyBUTyBBREQgQU5PVEhFUiBMQU5HVUFHRSBMQVRFUiAoZS5nLiBFbmdsaXNoKVxuICogIDEuIEFkZCBpdHMgY29kZSB0byBUcmFuc2xhdGlvbkxhbmcgYmVsb3csIGUuZy4gICdmYScgfCAnZW4nXG4gKiAgMi4gQWRkICAgZW46ICcuLi4nICAgdG8gdGhlIGxpbmVzIChsaW5lcyB3aXRob3V0IGl0IGZhbGwgYmFjayB0byBmYSkuXG4gKiAgMy4gSWYgdGhlIGxhbmd1YWdlIGlzIHJpZ2h0LXRvLWxlZnQgKEFyYWJpYywgVXJkdS4uLikgYWRkIGl0IHRvIFJUTF9MQU5HUy5cbiAqICA0LiBDaGFuZ2UgQUNUSVZFX1RSQU5TTEFUSU9OIChvciBjYWxsIHNldFRyYW5zbGF0aW9uTGFuZygnZW4nKSkuXG4gKi9cblxuZXhwb3J0IHR5cGUgVHJhbnNsYXRpb25MYW5nID0gJ2ZhJyB8ICdlbicgfCAnYXInIHwgJ3RyJztcblxuZXhwb3J0IGludGVyZmFjZSBEaWFsb2d1ZUxpbmUge1xuICAvKiogUnVzc2lhbiB0ZXh0IChhbHdheXMgc2hvd24pICovXG4gIHJ1OiBzdHJpbmc7XG4gIC8qKiBQZXJzaWFuIHRyYW5zbGF0aW9uICovXG4gIGZhOiBzdHJpbmc7XG4gIC8qKiBPcHRpb25hbCBleHRyYSB0cmFuc2xhdGlvbnMgXHUyMDE0IGZpbGwgaW4gbGF0ZXIgKi9cbiAgZW4/OiBzdHJpbmc7XG4gIGFyPzogc3RyaW5nO1xuICB0cj86IHN0cmluZztcbn1cblxuLyoqIExhbmd1YWdlcyB3cml0dGVuIHJpZ2h0LXRvLWxlZnQuICovXG5leHBvcnQgY29uc3QgUlRMX0xBTkdTOiBSZWFkb25seVNldDxUcmFuc2xhdGlvbkxhbmc+ID0gbmV3IFNldDxUcmFuc2xhdGlvbkxhbmc+KFsnZmEnLCAnYXInXSk7XG5cbmxldCBhY3RpdmVUcmFuc2xhdGlvbjogVHJhbnNsYXRpb25MYW5nID0gJ2ZhJztcblxuZXhwb3J0IGZ1bmN0aW9uIGdldFRyYW5zbGF0aW9uTGFuZygpOiBUcmFuc2xhdGlvbkxhbmcge1xuICByZXR1cm4gYWN0aXZlVHJhbnNsYXRpb247XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzZXRUcmFuc2xhdGlvbkxhbmcobGFuZzogVHJhbnNsYXRpb25MYW5nKTogdm9pZCB7XG4gIGFjdGl2ZVRyYW5zbGF0aW9uID0gbGFuZztcbn1cblxuLyoqIFJldHVybnMgdGhlIHRyYW5zbGF0aW9uIG9mIGEgbGluZSBpbiB0aGUgYWN0aXZlIGxhbmd1YWdlIChmYWxscyBiYWNrIHRvIFBlcnNpYW4pLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHRyYW5zbGF0aW9uT2YobGluZTogRGlhbG9ndWVMaW5lLCBsYW5nOiBUcmFuc2xhdGlvbkxhbmcgPSBhY3RpdmVUcmFuc2xhdGlvbik6IHN0cmluZyB7XG4gIHJldHVybiBsaW5lW2xhbmddID8/IGxpbmUuZmE7XG59XG5cbmV4cG9ydCBjb25zdCBESUFMT0dVRVM6IFJlY29yZDxzdHJpbmcsIERpYWxvZ3VlTGluZVtdPiA9IHtcbiAgLy8gLS0tLS0tLS0tLSBcdTA0MUZcdTA0NDBcdTA0M0VcdTA0MzRcdTA0NDNcdTA0M0FcdTA0NDJcdTA0NEIgXHUwNDM4IFx1MDQzM1x1MDQzMFx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzRVx1MDQzRFx1MDQzRVx1MDQzQ1x1MDQzOFx1MDQ0RiAtLS0tLS0tLS0tXG4gIHN1cGVybWFya2V0OiBbXG4gICAgeyBydTogJ1x1MDQxN1x1MDQzNFx1MDQ0MFx1MDQzMFx1MDQzMlx1MDQ0MVx1MDQ0Mlx1MDQzMlx1MDQ0M1x1MDQzOVx1MDQ0Mlx1MDQzNSEgXHUwNDE0XHUwNDNFXHUwNDMxXHUwNDQwXHUwNDNFIFx1MDQzRlx1MDQzRVx1MDQzNlx1MDQzMFx1MDQzQlx1MDQzRVx1MDQzMlx1MDQzMFx1MDQ0Mlx1MDQ0QyBcdTA0MzIgXHUwNDQxXHUwNDQzXHUwNDNGXHUwNDM1XHUwNDQwXHUwNDNDXHUwNDMwXHUwNDQwXHUwNDNBXHUwNDM1XHUwNDQyLicsIGZhOiAnXHUwNjMzXHUwNjQ0XHUwNjI3XHUwNjQ1ISBcdTA2MjhcdTA2NDcgXHUwNjMzXHUwNjQ4XHUwNjdFXHUwNjMxXHUwNjQ1XHUwNjI3XHUwNjMxXHUwNkE5XHUwNjJBIFx1MDYyRVx1MDY0OFx1MDYzNCBcdTA2MjJcdTA2NDVcdTA2MkZcdTA2Q0NcdTA2MkYuJyB9LFxuICAgIHsgcnU6ICdcdTA0MTdcdTA0MzRcdTA0MzVcdTA0NDFcdTA0NEMgXHUwNDM1XHUwNDQxXHUwNDQyXHUwNDRDIFx1MDQ0NVx1MDQzQlx1MDQzNVx1MDQzMSwgXHUwNDNDXHUwNDNFXHUwNDNCXHUwNDNFXHUwNDNBXHUwNDNFIFx1MDQzOCBcdTA0NDRcdTA0NDBcdTA0NDNcdTA0M0FcdTA0NDJcdTA0NEIuJywgZmE6ICdcdTA2MjdcdTA2Q0NcdTA2NDZcdTA2MkNcdTA2MjcgXHUwNjQ2XHUwNjI3XHUwNjQ2XHUwNjBDIFx1MDYzNFx1MDZDQ1x1MDYzMSBcdTA2NDggXHUwNjQ1XHUwNkNDXHUwNjQ4XHUwNjQ3IFx1MDYyRlx1MDYyN1x1MDYzMVx1MDZDQ1x1MDY0NS4nIH0sXG4gIF0sXG4gIGJha2VyeTogW1xuICAgIHsgcnU6ICdcdTA0MTRcdTA0M0VcdTA0MzFcdTA0NDBcdTA0NEJcdTA0MzkgXHUwNDM0XHUwNDM1XHUwNDNEXHUwNDRDISBcdTA0MjVcdTA0M0JcdTA0MzVcdTA0MzEgXHUwNDQxXHUwNDMyXHUwNDM1XHUwNDM2XHUwNDM4XHUwNDM5LicsIGZhOiAnXHUwNjMxXHUwNjQ4XHUwNjMyIFx1MDYyOFx1MDYyRVx1MDZDQ1x1MDYzMSEgXHUwNjQ2XHUwNjI3XHUwNjQ2IFx1MDYyQVx1MDYyN1x1MDYzMlx1MDY0NyBcdTA2MjdcdTA2MzNcdTA2MkEuJyB9LFxuICAgIHsgcnU6ICdcdTA0MjVcdTA0M0VcdTA0NDJcdTA0MzhcdTA0NDJcdTA0MzUgXHUwNDMxXHUwNDQzXHUwNDNCXHUwNDNFXHUwNDQ3XHUwNDNBXHUwNDQzIFx1MDQzOFx1MDQzQlx1MDQzOCBcdTA0M0ZcdTA0MzhcdTA0NDBcdTA0M0VcdTA0MzZcdTA0M0VcdTA0M0E/JywgZmE6ICdcdTA2NDZcdTA2MjdcdTA2NDYgXHUwNjM0XHUwNkNDXHUwNjMxXHUwNkNDXHUwNjQ2XHUwNkNDIFx1MDY0NVx1MDZDQ1x1MjAwQ1x1MDYyRVx1MDY0OFx1MDYyN1x1MDY0N1x1MDZDQ1x1MDYyRiBcdTA2Q0NcdTA2MjcgXHUwNjdFXHUwNkNDXHUwNjMxXHUwNjI3XHUwNjM0XHUwNkE5XHUwNkNDXHUwNjFGJyB9LFxuICBdLFxuICBidXRjaGVyOiBbXG4gICAgeyBydTogJ1x1MDQxN1x1MDQzNFx1MDQ0MFx1MDQzMFx1MDQzMlx1MDQ0MVx1MDQ0Mlx1MDQzMlx1MDQ0M1x1MDQzOVx1MDQ0Mlx1MDQzNSEgXHUwNDEyXHUwNDMwXHUwNDNDIFx1MDQzRFx1MDQ0M1x1MDQzNlx1MDQzRFx1MDQzRSBcdTA0M0NcdTA0NEZcdTA0NDFcdTA0M0U/JywgZmE6ICdcdTA2MzNcdTA2NDRcdTA2MjdcdTA2NDUhIFx1MDZBRlx1MDY0OFx1MDYzNFx1MDYyQSBcdTA2NDRcdTA2MjdcdTA2MzJcdTA2NDUgXHUwNjJGXHUwNjI3XHUwNjMxXHUwNkNDXHUwNjJGXHUwNjFGJyB9LFxuICAgIHsgcnU6ICdcdTA0MTVcdTA0NDFcdTA0NDJcdTA0NEMgXHUwNDNBXHUwNDQzXHUwNDQwXHUwNDM4XHUwNDQ2XHUwNDMwIFx1MDQzOCBcdTA0MzNcdTA0M0VcdTA0MzJcdTA0NEZcdTA0MzRcdTA0MzhcdTA0M0RcdTA0MzAuJywgZmE6ICdcdTA2NDVcdTA2MzFcdTA2M0EgXHUwNjQ4IFx1MDZBRlx1MDY0OFx1MDYzNFx1MDYyQSBcdTA2QUZcdTA2MjdcdTA2NDggXHUwNjJGXHUwNjI3XHUwNjMxXHUwNkNDXHUwNjQ1LicgfSxcbiAgXSxcbiAgZmlzaF9tYXJrZXQ6IFtcbiAgICB7IHJ1OiAnXHUwNDE0XHUwNDNFXHUwNDMxXHUwNDQwXHUwNDNFIFx1MDQzRlx1MDQzRVx1MDQzNlx1MDQzMFx1MDQzQlx1MDQzRVx1MDQzMlx1MDQzMFx1MDQ0Mlx1MDQ0QyEgXHUwNDIwXHUwNDRCXHUwNDMxXHUwNDMwIFx1MDQ0MVx1MDQzMlx1MDQzNVx1MDQzNlx1MDQzMFx1MDQ0Ri4nLCBmYTogJ1x1MDYyRVx1MDY0OFx1MDYzNCBcdTA2MjJcdTA2NDVcdTA2MkZcdTA2Q0NcdTA2MkYhIFx1MDY0NVx1MDYyN1x1MDY0N1x1MDZDQyBcdTA2MkFcdTA2MjdcdTA2MzJcdTA2NDcgXHUwNjI3XHUwNjMzXHUwNjJBLicgfSxcbiAgICB7IHJ1OiAnXHUwNDIxXHUwNDM1XHUwNDMzXHUwNDNFXHUwNDM0XHUwNDNEXHUwNDRGIFx1MDQzNVx1MDQ0MVx1MDQ0Mlx1MDQ0QyBcdTA0M0JcdTA0M0VcdTA0NDFcdTA0M0VcdTA0NDFcdTA0NEMgXHUwNDM4IFx1MDQzQVx1MDQ0MFx1MDQzNVx1MDQzMlx1MDQzNVx1MDQ0Mlx1MDQzQVx1MDQzOC4nLCBmYTogJ1x1MDYyN1x1MDY0NVx1MDYzMVx1MDY0OFx1MDYzMiBcdTA2NDVcdTA2MjdcdTA2NDdcdTA2Q0MgXHUwNjMzXHUwNjI3XHUwNjQ0XHUwNjQ1XHUwNjQ4XHUwNjQ2IFx1MDY0OCBcdTA2NDVcdTA2Q0NcdTA2QUZcdTA2NDggXHUwNjJGXHUwNjI3XHUwNjMxXHUwNkNDXHUwNjQ1LicgfSxcbiAgXSxcbiAgZnJ1aXRfdmVnZXRhYmxlOiBbXG4gICAgeyBydTogJ1x1MDQxRlx1MDQ0MFx1MDQzOFx1MDQzMlx1MDQzNVx1MDQ0MiEgXHUwNDFFXHUwNDMyXHUwNDNFXHUwNDQ5XHUwNDM4IFx1MDQzOCBcdTA0NDRcdTA0NDBcdTA0NDNcdTA0M0FcdTA0NDJcdTA0NEIgXHUwNDNFXHUwNDQ3XHUwNDM1XHUwNDNEXHUwNDRDIFx1MDQ0MVx1MDQzMlx1MDQzNVx1MDQzNlx1MDQzOFx1MDQzNS4nLCBmYTogJ1x1MDYzM1x1MDY0NFx1MDYyN1x1MDY0NSEgXHUwNjMzXHUwNjI4XHUwNjMyXHUwNkNDIFx1MDY0OCBcdTA2NDVcdTA2Q0NcdTA2NDhcdTA2NDcgXHUwNjJFXHUwNkNDXHUwNjQ0XHUwNkNDIFx1MDYyQVx1MDYyN1x1MDYzMlx1MDY0NyBcdTA2MjdcdTA2MzNcdTA2MkEuJyB9LFxuICAgIHsgcnU6ICdcdTA0MkZcdTA0MzFcdTA0M0JcdTA0M0VcdTA0M0FcdTA0MzgsIFx1MDQzMVx1MDQzMFx1MDQzRFx1MDQzMFx1MDQzRFx1MDQ0QiBcdTA0MzggXHUwNDNGXHUwNDNFXHUwNDNDXHUwNDM4XHUwNDM0XHUwNDNFXHUwNDQwXHUwNDRCLicsIGZhOiAnXHUwNjMzXHUwNkNDXHUwNjI4XHUwNjBDIFx1MDY0NVx1MDY0OFx1MDYzMiBcdTA2NDggXHUwNkFGXHUwNjQ4XHUwNjJDXHUwNjQ3XHUyMDBDXHUwNjQxXHUwNjMxXHUwNjQ2XHUwNkFGXHUwNkNDLicgfSxcbiAgXSxcbiAgZGFpcnlfY2hlZXNlOiBbXG4gICAgeyBydTogJ1x1MDQxN1x1MDQzNFx1MDQ0MFx1MDQzMFx1MDQzMlx1MDQ0MVx1MDQ0Mlx1MDQzMlx1MDQ0M1x1MDQzOVx1MDQ0Mlx1MDQzNSEgXHUwNDJEXHUwNDQyXHUwNDNFIFx1MDQ0MVx1MDQ0Qlx1MDQ0MCBcdTA0MzggXHUwNDNDXHUwNDNFXHUwNDNCXHUwNDNFXHUwNDNBXHUwNDNFLicsIGZhOiAnXHUwNjMzXHUwNjQ0XHUwNjI3XHUwNjQ1ISBcdTA2MjdcdTA2Q0NcdTA2NDZcdTA2MkNcdTA2MjcgXHUwNjdFXHUwNjQ2XHUwNkNDXHUwNjMxIFx1MDY0OCBcdTA2MzRcdTA2Q0NcdTA2MzEgXHUwNjI3XHUwNjMzXHUwNjJBLicgfSxcbiAgICB7IHJ1OiAnXHUwNDFGXHUwNDNFXHUwNDNGXHUwNDQwXHUwNDNFXHUwNDMxXHUwNDQzXHUwNDM5XHUwNDQyXHUwNDM1IFx1MDQ0RFx1MDQ0Mlx1MDQzRVx1MDQ0MiBcdTA0NDFcdTA0NEJcdTA0NDAuJywgZmE6ICdcdTA2MjdcdTA2Q0NcdTA2NDYgXHUwNjdFXHUwNjQ2XHUwNkNDXHUwNjMxIFx1MDYzMVx1MDYyNyBcdTA2MjdcdTA2NDVcdTA2MkFcdTA2MkRcdTA2MjdcdTA2NDYgXHUwNkE5XHUwNjQ2XHUwNkNDXHUwNjJGLicgfSxcbiAgXSxcblxuICAvLyAtLS0tLS0tLS0tIFx1MDQxRVx1MDQzNFx1MDQzNVx1MDQzNlx1MDQzNFx1MDQzMCBcdTA0MzggXHUwNDQzXHUwNDQ1XHUwNDNFXHUwNDM0IC0tLS0tLS0tLS1cbiAgY2xvdGhpbmdfc3RvcmU6IFtcbiAgICB7IHJ1OiAnXHUwNDE0XHUwNDNFXHUwNDMxXHUwNDQwXHUwNDRCXHUwNDM5IFx1MDQzNFx1MDQzNVx1MDQzRFx1MDQ0QyEgXHUwNDEyXHUwNDMwXHUwNDNDIFx1MDQzRFx1MDQ0M1x1MDQzNlx1MDQzRFx1MDQzMCBcdTA0M0FcdTA0NDNcdTA0NDBcdTA0NDJcdTA0M0FcdTA0MzA/JywgZmE6ICdcdTA2MzFcdTA2NDhcdTA2MzIgXHUwNjI4XHUwNjJFXHUwNkNDXHUwNjMxISBcdTA2QTlcdTA2MjdcdTA2N0VcdTA2MzRcdTA2NDYgXHUwNjQ0XHUwNjI3XHUwNjMyXHUwNjQ1IFx1MDYyRlx1MDYyN1x1MDYzMVx1MDZDQ1x1MDYyRlx1MDYxRicgfSxcbiAgICB7IHJ1OiAnXHUwNDFBXHUwNDMwXHUwNDNBXHUwNDNFXHUwNDM5IFx1MDQ0MFx1MDQzMFx1MDQzN1x1MDQzQ1x1MDQzNVx1MDQ0MCBcdTA0MzJcdTA0NEIgXHUwNDNEXHUwNDNFXHUwNDQxXHUwNDM4XHUwNDQyXHUwNDM1PycsIGZhOiAnXHUwNjg2XHUwNjQ3IFx1MDYzM1x1MDYyN1x1MDZDQ1x1MDYzMlx1MDZDQyBcdTA2NDVcdTA2Q0NcdTIwMENcdTA2N0VcdTA2NDhcdTA2MzRcdTA2Q0NcdTA2MkZcdTA2MUYnIH0sXG4gIF0sXG4gIHNob2Vfc3RvcmU6IFtcbiAgICB7IHJ1OiAnXHUwNDE3XHUwNDM0XHUwNDQwXHUwNDMwXHUwNDMyXHUwNDQxXHUwNDQyXHUwNDMyXHUwNDQzXHUwNDM5XHUwNDQyXHUwNDM1ISBcdTA0MTJcdTA0M0VcdTA0NDIgXHUwNDM3XHUwNDM4XHUwNDNDXHUwNDNEXHUwNDM4XHUwNDM1IFx1MDQzMVx1MDQzRVx1MDQ0Mlx1MDQzOFx1MDQzRFx1MDQzQVx1MDQzOC4nLCBmYTogJ1x1MDYzM1x1MDY0NFx1MDYyN1x1MDY0NSEgXHUwNjI3XHUwNkNDXHUwNjQ2IFx1MDY0N1x1MDY0NSBcdTA2ODZcdTA2QTlcdTA2NDVcdTA2NDdcdTIwMENcdTA2NDdcdTA2MjdcdTA2Q0MgXHUwNjMyXHUwNjQ1XHUwNjMzXHUwNjJBXHUwNjI3XHUwNjQ2XHUwNkNDLicgfSxcbiAgICB7IHJ1OiAnXHUwNDFBXHUwNDMwXHUwNDNBXHUwNDNFXHUwNDM5IFx1MDQ0MyBcdTA0MzJcdTA0MzBcdTA0NDEgXHUwNDQwXHUwNDMwXHUwNDM3XHUwNDNDXHUwNDM1XHUwNDQwPycsIGZhOiAnXHUwNjMzXHUwNjI3XHUwNkNDXHUwNjMyIFx1MDYzNFx1MDY0NVx1MDYyNyBcdTA2ODZcdTA2NDZcdTA2MkYgXHUwNjI3XHUwNjMzXHUwNjJBXHUwNjFGJyB9LFxuICBdLFxuICBwaGFybWFjeTogW1xuICAgIHsgcnU6ICdcdTA0MTdcdTA0MzRcdTA0NDBcdTA0MzBcdTA0MzJcdTA0NDFcdTA0NDJcdTA0MzJcdTA0NDNcdTA0MzlcdTA0NDJcdTA0MzUhIFx1MDQyN1x1MDQ0Mlx1MDQzRSBcdTA0NDMgXHUwNDMyXHUwNDMwXHUwNDQxIFx1MDQzMVx1MDQzRVx1MDQzQlx1MDQzOFx1MDQ0Mj8nLCBmYTogJ1x1MDYzM1x1MDY0NFx1MDYyN1x1MDY0NSEgXHUwNkE5XHUwNjJDXHUwNjI3XHUwNkNDXHUwNjJBXHUwNjI3XHUwNjQ2IFx1MDYyRlx1MDYzMVx1MDYyRiBcdTA2NDVcdTA2Q0NcdTIwMENcdTA2QTlcdTA2NDZcdTA2MkZcdTA2MUYnIH0sXG4gICAgeyBydTogJ1x1MDQxMlx1MDQzMFx1MDQzQyBcdTA0M0RcdTA0NDNcdTA0MzZcdTA0M0RcdTA0M0UgXHUwNDNCXHUwNDM1XHUwNDNBXHUwNDMwXHUwNDQwXHUwNDQxXHUwNDQyXHUwNDMyXHUwNDNFPycsIGZhOiAnXHUwNjJGXHUwNjI3XHUwNjMxXHUwNjQ4IFx1MDY0NFx1MDYyN1x1MDYzMlx1MDY0NSBcdTA2MkZcdTA2MjdcdTA2MzFcdTA2Q0NcdTA2MkZcdTA2MUYnIH0sXG4gIF0sXG4gIGNvc21ldGljc19wZXJmdW1lOiBbXG4gICAgeyBydTogJ1x1MDQxNFx1MDQzRVx1MDQzMVx1MDQ0MFx1MDQzRSBcdTA0M0ZcdTA0M0VcdTA0MzZcdTA0MzBcdTA0M0JcdTA0M0VcdTA0MzJcdTA0MzBcdTA0NDJcdTA0NEMhIFx1MDQyRFx1MDQ0Mlx1MDQzRSBcdTA0M0RcdTA0M0VcdTA0MzJcdTA0NEJcdTA0MzUgXHUwNDM0XHUwNDQzXHUwNDQ1XHUwNDM4LicsIGZhOiAnXHUwNjJFXHUwNjQ4XHUwNjM0IFx1MDYyMlx1MDY0NVx1MDYyRlx1MDZDQ1x1MDYyRiEgXHUwNjI3XHUwNkNDXHUwNjQ2IFx1MDYzOVx1MDYzN1x1MDYzMSBcdTA2MkNcdTA2MkZcdTA2Q0NcdTA2MkYgXHUwNjI3XHUwNjMzXHUwNjJBLicgfSxcbiAgICB7IHJ1OiAnXHUwNDI1XHUwNDNFXHUwNDQyXHUwNDM4XHUwNDQyXHUwNDM1IFx1MDQzQVx1MDQ0MFx1MDQzNVx1MDQzQyBcdTA0MzRcdTA0M0JcdTA0NEYgXHUwNDQwXHUwNDQzXHUwNDNBPycsIGZhOiAnXHUwNkE5XHUwNjMxXHUwNjQ1IFx1MDYyRlx1MDYzM1x1MDYyQSBcdTA2NDVcdTA2Q0NcdTIwMENcdTA2MkVcdTA2NDhcdTA2MjdcdTA2NDdcdTA2Q0NcdTA2MkZcdTA2MUYnIH0sXG4gIF0sXG5cbiAgLy8gLS0tLS0tLS0tLSBcdTA0MjJcdTA0MzVcdTA0NDVcdTA0M0RcdTA0MzhcdTA0M0FcdTA0MzAgXHUwNDM4IFx1MDQ0M1x1MDQ0MVx1MDQzQlx1MDQ0M1x1MDQzM1x1MDQzOCAtLS0tLS0tLS0tXG4gIGVsZWN0cm9uaWNzX3N0b3JlOiBbXG4gICAgeyBydTogJ1x1MDQxN1x1MDQzNFx1MDQ0MFx1MDQzMFx1MDQzMlx1MDQ0MVx1MDQ0Mlx1MDQzMlx1MDQ0M1x1MDQzOVx1MDQ0Mlx1MDQzNSEgXHUwNDEyXHUwNDMwXHUwNDNDIFx1MDQzRFx1MDQ0M1x1MDQzNlx1MDQzNVx1MDQzRCBcdTA0M0RcdTA0M0VcdTA0NDNcdTA0NDJcdTA0MzFcdTA0NDNcdTA0M0EgXHUwNDM4XHUwNDNCXHUwNDM4IFx1MDQ0Mlx1MDQzNVx1MDQzQlx1MDQzNVx1MDQzMlx1MDQzOFx1MDQzN1x1MDQzRVx1MDQ0MD8nLCBmYTogJ1x1MDYzM1x1MDY0NFx1MDYyN1x1MDY0NSEgXHUwNjQ0XHUwNjdFXHUyMDBDXHUwNjJBXHUwNjI3XHUwNjdFIFx1MDY0NFx1MDYyN1x1MDYzMlx1MDY0NSBcdTA2MkZcdTA2MjdcdTA2MzFcdTA2Q0NcdTA2MkYgXHUwNkNDXHUwNjI3IFx1MDYyQVx1MDY0NFx1MDY0OFx1MDZDQ1x1MDYzMlx1MDZDQ1x1MDY0OFx1MDY0Nlx1MDYxRicgfSxcbiAgICB7IHJ1OiAnXHUwNDJEXHUwNDQyXHUwNDNFXHUwNDQyIFx1MDQzRFx1MDQzRVx1MDQ0M1x1MDQ0Mlx1MDQzMVx1MDQ0M1x1MDQzQSBcdTA0M0RcdTA0M0VcdTA0MzJcdTA0NEJcdTA0MzkgXHUwNDM4IFx1MDQzMVx1MDQ0Qlx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQ0Qlx1MDQzOS4nLCBmYTogJ1x1MDYyN1x1MDZDQ1x1MDY0NiBcdTA2NDRcdTA2N0VcdTIwMENcdTA2MkFcdTA2MjdcdTA2N0UgXHUwNjJDXHUwNjJGXHUwNkNDXHUwNjJGIFx1MDY0OCBcdTA2MzNcdTA2MzFcdTA2Q0NcdTA2MzkgXHUwNjI3XHUwNjMzXHUwNjJBLicgfSxcbiAgXSxcbiAgbW9iaWxlX3Bob25lX3N0b3JlOiBbXG4gICAgeyBydTogJ1x1MDQxNFx1MDQzRVx1MDQzMVx1MDQ0MFx1MDQ0Qlx1MDQzOSBcdTA0MzRcdTA0MzVcdTA0M0RcdTA0NEMhIFx1MDQxMlx1MDQzMFx1MDQzQyBcdTA0M0RcdTA0NDNcdTA0MzZcdTA0MzVcdTA0M0QgXHUwNDQyXHUwNDM1XHUwNDNCXHUwNDM1XHUwNDQ0XHUwNDNFXHUwNDNEPycsIGZhOiAnXHUwNjMxXHUwNjQ4XHUwNjMyIFx1MDYyOFx1MDYyRVx1MDZDQ1x1MDYzMSEgXHUwNkFGXHUwNjQ4XHUwNjM0XHUwNkNDIFx1MDY0NFx1MDYyN1x1MDYzMlx1MDY0NSBcdTA2MkZcdTA2MjdcdTA2MzFcdTA2Q0NcdTA2MkZcdTA2MUYnIH0sXG4gICAgeyBydTogJ1x1MDQyMyBcdTA0M0RcdTA0MzBcdTA0NDEgXHUwNDM1XHUwNDQxXHUwNDQyXHUwNDRDIFx1MDQ0N1x1MDQzNVx1MDQ0NVx1MDQzQlx1MDQ0QiBcdTA0MzggXHUwNDM3XHUwNDMwXHUwNDQwXHUwNDRGXHUwNDM0XHUwNDNBXHUwNDM4LicsIGZhOiAnXHUwNjQ1XHUwNjI3IFx1MDY0Mlx1MDYyN1x1MDYyOCBcdTA2NDggXHUwNjM0XHUwNjI3XHUwNjMxXHUwNjk4XHUwNjMxIFx1MDY0N1x1MDY0NSBcdTA2MkZcdTA2MjdcdTA2MzFcdTA2Q0NcdTA2NDUuJyB9LFxuICBdLFxuICBib29rc3RvcmVfc3RhdGlvbmVyeTogW1xuICAgIHsgcnU6ICdcdTA0MTdcdTA0MzRcdTA0NDBcdTA0MzBcdTA0MzJcdTA0NDFcdTA0NDJcdTA0MzJcdTA0NDNcdTA0MzlcdTA0NDJcdTA0MzUhIFx1MDQxN1x1MDQzNFx1MDQzNVx1MDQ0MVx1MDQ0QyBcdTA0M0FcdTA0M0RcdTA0MzhcdTA0MzNcdTA0MzggXHUwNDM4IFx1MDQ0Mlx1MDQzNVx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzNFx1MDQzOC4nLCBmYTogJ1x1MDYzM1x1MDY0NFx1MDYyN1x1MDY0NSEgXHUwNjI3XHUwNkNDXHUwNjQ2XHUwNjJDXHUwNjI3IFx1MDZBOVx1MDYyQVx1MDYyN1x1MDYyOCBcdTA2NDggXHUwNjJGXHUwNjQxXHUwNjJBXHUwNjMxIFx1MDYyRlx1MDYyN1x1MDYzMVx1MDZDQ1x1MDY0NS4nIH0sXG4gICAgeyBydTogJ1x1MDQxMlx1MDQzMFx1MDQzQyBcdTA0M0RcdTA0NDNcdTA0MzZcdTA0M0RcdTA0MzAgXHUwNDQwXHUwNDQzXHUwNDQ3XHUwNDNBXHUwNDMwIFx1MDQzOFx1MDQzQlx1MDQzOCBcdTA0NDFcdTA0M0JcdTA0M0VcdTA0MzJcdTA0MzBcdTA0NDBcdTA0NEM/JywgZmE6ICdcdTA2MkVcdTA2NDhcdTA2MkZcdTA2QTlcdTA2MjdcdTA2MzEgXHUwNjQ0XHUwNjI3XHUwNjMyXHUwNjQ1IFx1MDYyRlx1MDYyN1x1MDYzMVx1MDZDQ1x1MDYyRiBcdTA2Q0NcdTA2MjcgXHUwNjQxXHUwNjMxXHUwNjQ3XHUwNjQ2XHUwNkFGIFx1MDY0NFx1MDYzQVx1MDYyQVx1MDYxRicgfSxcbiAgXSxcblxuICAvLyAtLS0tLS0tLS0tIFx1MDQxNFx1MDQzRVx1MDQzQyBcdTA0MzggXHUwNDM0XHUwNDNFXHUwNDQxXHUwNDQzXHUwNDMzIC0tLS0tLS0tLS1cbiAgaG91c2Vob2xkX2dvb2RzOiBbXG4gICAgeyBydTogJ1x1MDQxNFx1MDQzRVx1MDQzMVx1MDQ0MFx1MDQ0Qlx1MDQzOSBcdTA0MzRcdTA0MzVcdTA0M0RcdTA0NEMhIFx1MDQyRFx1MDQ0Mlx1MDQzRSBcdTA0NDJcdTA0M0VcdTA0MzJcdTA0MzBcdTA0NDBcdTA0NEIgXHUwNDM0XHUwNDNCXHUwNDRGIFx1MDQzNFx1MDQzRVx1MDQzQ1x1MDQzMC4nLCBmYTogJ1x1MDYzMVx1MDY0OFx1MDYzMiBcdTA2MjhcdTA2MkVcdTA2Q0NcdTA2MzEhIFx1MDYyN1x1MDZDQ1x1MDY0Nlx1MDYyQ1x1MDYyNyBcdTA2NDhcdTA2MzNcdTA2MjdcdTA2Q0NcdTA2NDQgXHUwNjJFXHUwNjI3XHUwNjQ2XHUwNjQ3IFx1MDYyN1x1MDYzM1x1MDYyQS4nIH0sXG4gICAgeyBydTogJ1x1MDQxNVx1MDQ0MVx1MDQ0Mlx1MDQ0QyBcdTA0NDJcdTA0MzBcdTA0NDBcdTA0MzVcdTA0M0JcdTA0M0FcdTA0MzgsIFx1MDQ0N1x1MDQzMFx1MDQ0OFx1MDQzQVx1MDQzOCBcdTA0MzggXHUwNDNCXHUwNDMwXHUwNDNDXHUwNDNGXHUwNDRCLicsIGZhOiAnXHUwNjI4XHUwNjM0XHUwNjQyXHUwNjI3XHUwNjI4XHUwNjBDIFx1MDY0MVx1MDY0Nlx1MDYyQ1x1MDYyN1x1MDY0NiBcdTA2NDggXHUwNjg2XHUwNjMxXHUwNjI3XHUwNjNBIFx1MDYyRlx1MDYyN1x1MDYzMVx1MDZDQ1x1MDY0NS4nIH0sXG4gIF0sXG4gIGZ1cm5pdHVyZV9zdG9yZTogW1xuICAgIHsgcnU6ICdcdTA0MTdcdTA0MzRcdTA0NDBcdTA0MzBcdTA0MzJcdTA0NDFcdTA0NDJcdTA0MzJcdTA0NDNcdTA0MzlcdTA0NDJcdTA0MzUhIFx1MDQxRlx1MDQzRVx1MDQ0MVx1MDQzQ1x1MDQzRVx1MDQ0Mlx1MDQ0MFx1MDQzOFx1MDQ0Mlx1MDQzNSBcdTA0M0RcdTA0MzAgXHUwNDREXHUwNDQyXHUwNDNFXHUwNDQyIFx1MDQzNFx1MDQzOFx1MDQzMlx1MDQzMFx1MDQzRC4nLCBmYTogJ1x1MDYzM1x1MDY0NFx1MDYyN1x1MDY0NSEgXHUwNjI4XHUwNjQ3IFx1MDYyN1x1MDZDQ1x1MDY0NiBcdTA2NDVcdTA2MjhcdTA2NDQgXHUwNjQ2XHUwNkFGXHUwNjI3XHUwNjQ3IFx1MDZBOVx1MDY0Nlx1MDZDQ1x1MDYyRi4nIH0sXG4gICAgeyBydTogJ1x1MDQxRVx1MDQzRCBcdTA0M0NcdTA0NEZcdTA0MzNcdTA0M0FcdTA0MzhcdTA0MzkgXHUwNDM4IFx1MDQ0M1x1MDQzNFx1MDQzRVx1MDQzMVx1MDQzRFx1MDQ0Qlx1MDQzOS4nLCBmYTogJ1x1MDY0Nlx1MDYzMVx1MDY0NSBcdTA2NDggXHUwNjMxXHUwNjI3XHUwNjJEXHUwNjJBIFx1MDYyN1x1MDYzM1x1MDYyQS4nIH0sXG4gIF0sXG4gIHNwb3J0c19lcXVpcG1lbnQ6IFtcbiAgICB7IHJ1OiAnXHUwNDFGXHUwNDQwXHUwNDM4XHUwNDMyXHUwNDM1XHUwNDQyISBcdTA0MTJcdTA0NEIgXHUwNDNCXHUwNDRFXHUwNDMxXHUwNDM4XHUwNDQyXHUwNDM1IFx1MDQ0MVx1MDQzRlx1MDQzRVx1MDQ0MFx1MDQ0Mj8nLCBmYTogJ1x1MDYzM1x1MDY0NFx1MDYyN1x1MDY0NSEgXHUwNjQ4XHUwNjMxXHUwNjMyXHUwNjM0IFx1MDYyRlx1MDY0OFx1MDYzM1x1MDYyQSBcdTA2MkZcdTA2MjdcdTA2MzFcdTA2Q0NcdTA2MkZcdTA2MUYnIH0sXG4gICAgeyBydTogJ1x1MDQxMlx1MDQzRVx1MDQ0MiBcdTA0M0NcdTA0NEZcdTA0NDdcdTA0MzgsIFx1MDQzMlx1MDQzNVx1MDQzQlx1MDQzRVx1MDQ0MVx1MDQzOFx1MDQzRlx1MDQzNVx1MDQzNFx1MDQ0QiBcdTA0MzggXHUwNDNBXHUwNDQwXHUwNDNFXHUwNDQxXHUwNDQxXHUwNDNFXHUwNDMyXHUwNDNBXHUwNDM4LicsIGZhOiAnXHUwNjI3XHUwNkNDXHUwNjQ2XHUwNjJDXHUwNjI3IFx1MDYyQVx1MDY0OFx1MDY3RVx1MDYwQyBcdTA2MkZcdTA2NDhcdTA2ODZcdTA2MzFcdTA2MkVcdTA2NDcgXHUwNjQ4IFx1MDZBOVx1MDY0MVx1MDYzNCBcdTA2NDhcdTA2MzFcdTA2MzJcdTA2MzRcdTA2Q0MgXHUwNjJGXHUwNjI3XHUwNjMxXHUwNkNDXHUwNjQ1LicgfSxcbiAgXSxcbiAgdG95X3N0b3JlOiBbXG4gICAgeyBydTogJ1x1MDQxRlx1MDQ0MFx1MDQzOFx1MDQzMlx1MDQzNVx1MDQ0MiEgXHUwNDE0XHUwNDNFXHUwNDMxXHUwNDQwXHUwNDNFIFx1MDQzRlx1MDQzRVx1MDQzNlx1MDQzMFx1MDQzQlx1MDQzRVx1MDQzMlx1MDQzMFx1MDQ0Mlx1MDQ0QyBcdTA0MzIgXHUwNDNDXHUwNDM4XHUwNDQwIFx1MDQzOFx1MDQzM1x1MDQ0MFx1MDQ0M1x1MDQ0OFx1MDQzNVx1MDQzQS4nLCBmYTogJ1x1MDYzM1x1MDY0NFx1MDYyN1x1MDY0NSEgXHUwNjI4XHUwNjQ3IFx1MDYyRlx1MDY0Nlx1MDZDQ1x1MDYyN1x1MDZDQyBcdTA2MjdcdTA2MzNcdTA2MjhcdTA2MjdcdTA2MjhcdTIwMENcdTA2MjhcdTA2MjdcdTA2MzJcdTA2Q0MgXHUwNjJFXHUwNjQ4XHUwNjM0IFx1MDYyMlx1MDY0NVx1MDYyRlx1MDZDQ1x1MDYyRi4nIH0sXG4gICAgeyBydTogJ1x1MDQxMlx1MDQzRVx1MDQ0MiBcdTA0M0FcdTA0NDNcdTA0M0FcdTA0M0JcdTA0MzAsIFx1MDQzQ1x1MDQzMFx1MDQ0OFx1MDQzOFx1MDQzRFx1MDQzMCBcdTA0MzggXHUwNDNDXHUwNDM4XHUwNDQ4XHUwNDNBXHUwNDMwLicsIGZhOiAnXHUwNjI3XHUwNkNDXHUwNjQ2IFx1MDYzOVx1MDYzMVx1MDY0OFx1MDYzM1x1MDZBOVx1MDYwQyBcdTA2NDVcdTA2MjdcdTA2MzRcdTA2Q0NcdTA2NDYgXHUwNjQ4IFx1MDYyRVx1MDYzMVx1MDYzMyBcdTA2MjdcdTA2MzNcdTA2MkEuJyB9LFxuICBdLFxuICBwZXRfc2hvcDogW1xuICAgIHsgcnU6ICdcdTA0MTdcdTA0MzRcdTA0NDBcdTA0MzBcdTA0MzJcdTA0NDFcdTA0NDJcdTA0MzJcdTA0NDNcdTA0MzlcdTA0NDJcdTA0MzUhIFx1MDQyMyBcdTA0MzJcdTA0MzBcdTA0NDEgXHUwNDM1XHUwNDQxXHUwNDQyXHUwNDRDIFx1MDQ0MVx1MDQzRVx1MDQzMVx1MDQzMFx1MDQzQVx1MDQzMCBcdTA0MzhcdTA0M0JcdTA0MzggXHUwNDNBXHUwNDNFXHUwNDQ4XHUwNDNBXHUwNDMwPycsIGZhOiAnXHUwNjMzXHUwNjQ0XHUwNjI3XHUwNjQ1ISBcdTA2MzNcdTA2QUYgXHUwNjJGXHUwNjI3XHUwNjMxXHUwNkNDXHUwNjJGIFx1MDZDQ1x1MDYyNyBcdTA2QUZcdTA2MzFcdTA2MjhcdTA2NDdcdTA2MUYnIH0sXG4gICAgeyBydTogJ1x1MDQxN1x1MDQzNFx1MDQzNVx1MDQ0MVx1MDQ0QyBcdTA0M0FcdTA0M0VcdTA0NDBcdTA0M0MgXHUwNDM4IFx1MDQzOFx1MDQzM1x1MDQ0MFx1MDQ0M1x1MDQ0OFx1MDQzQVx1MDQzOCBcdTA0MzRcdTA0M0JcdTA0NEYgXHUwNDM2XHUwNDM4XHUwNDMyXHUwNDNFXHUwNDQyXHUwNDNEXHUwNDRCXHUwNDQ1LicsIGZhOiAnXHUwNjI3XHUwNkNDXHUwNjQ2XHUwNjJDXHUwNjI3IFx1MDYzQVx1MDYzMFx1MDYyNyBcdTA2NDggXHUwNjI3XHUwNjMzXHUwNjI4XHUwNjI3XHUwNjI4XHUyMDBDXHUwNjI4XHUwNjI3XHUwNjMyXHUwNkNDIFx1MDYyRFx1MDZDQ1x1MDY0OFx1MDYyN1x1MDY0Nlx1MDYyN1x1MDYyQSBcdTA2MjdcdTA2MzNcdTA2MkEuJyB9LFxuICBdLFxuICBmbG93ZXJfc2hvcDogW1xuICAgIHsgcnU6ICdcdTA0MTRcdTA0M0VcdTA0MzFcdTA0NDBcdTA0NEJcdTA0MzkgXHUwNDM0XHUwNDM1XHUwNDNEXHUwNDRDISBcdTA0MUFcdTA0MzBcdTA0M0FcdTA0MzhcdTA0MzUgXHUwNDNBXHUwNDQwXHUwNDMwXHUwNDQxXHUwNDM4XHUwNDMyXHUwNDRCXHUwNDM1IFx1MDQ0Nlx1MDQzMlx1MDQzNVx1MDQ0Mlx1MDQ0QiEnLCBmYTogJ1x1MDYzMVx1MDY0OFx1MDYzMiBcdTA2MjhcdTA2MkVcdTA2Q0NcdTA2MzEhIFx1MDY4Nlx1MDY0NyBcdTA2QUZcdTA2NDRcdTIwMENcdTA2NDdcdTA2MjdcdTA2Q0MgXHUwNjMyXHUwNkNDXHUwNjI4XHUwNjI3XHUwNkNDXHUwNkNDIScgfSxcbiAgICB7IHJ1OiAnXHUwNDEyXHUwNDMwXHUwNDNDIFx1MDQzRFx1MDQ0M1x1MDQzNlx1MDQzRFx1MDQ0QiBcdTA0NDBcdTA0M0VcdTA0MzdcdTA0NEIgXHUwNDM4XHUwNDNCXHUwNDM4IFx1MDQ0Mlx1MDQ0RVx1MDQzQlx1MDQ0Q1x1MDQzRlx1MDQzMFx1MDQzRFx1MDQ0Qj8nLCBmYTogJ1x1MDZBRlx1MDY0NCBcdTA2MzFcdTA2MzIgXHUwNjQ1XHUwNkNDXHUyMDBDXHUwNjJFXHUwNjQ4XHUwNjI3XHUwNjQ3XHUwNkNDXHUwNjJGIFx1MDZDQ1x1MDYyNyBcdTA2NDRcdTA2MjdcdTA2NDRcdTA2NDdcdTA2MUYnIH0sXG4gIF0sXG4gIGNhZmVfcmVzdGF1cmFudDogW1xuICAgIHsgcnU6ICdcdTA0MTRcdTA0M0VcdTA0MzFcdTA0NDBcdTA0M0UgXHUwNDNGXHUwNDNFXHUwNDM2XHUwNDMwXHUwNDNCXHUwNDNFXHUwNDMyXHUwNDMwXHUwNDQyXHUwNDRDIFx1MDQzMiBcdTA0M0FcdTA0MzBcdTA0NDRcdTA0MzUhIFx1MDQyMVx1MDQzMFx1MDQzNFx1MDQzOFx1MDQ0Mlx1MDQzNVx1MDQ0MVx1MDQ0QywgXHUwNDNGXHUwNDNFXHUwNDM2XHUwNDMwXHUwNDNCXHUwNDQzXHUwNDM5XHUwNDQxXHUwNDQyXHUwNDMwLicsIGZhOiAnXHUwNjI4XHUwNjQ3IFx1MDZBOVx1MDYyN1x1MDY0MVx1MDY0NyBcdTA2MkVcdTA2NDhcdTA2MzQgXHUwNjIyXHUwNjQ1XHUwNjJGXHUwNkNDXHUwNjJGISBcdTA2NDRcdTA2MzdcdTA2NDFcdTA2MjdcdTA2NEIgXHUwNjI4XHUwNjQ2XHUwNjM0XHUwNkNDXHUwNjQ2XHUwNkNDXHUwNjJGLicgfSxcbiAgICB7IHJ1OiAnXHUwNDI3XHUwNDMwXHUwNDM5IFx1MDQzOFx1MDQzQlx1MDQzOCBcdTA0M0FcdTA0M0VcdTA0NDRcdTA0MzU/JywgZmE6ICdcdTA2ODZcdTA2MjdcdTA2Q0MgXHUwNkNDXHUwNjI3IFx1MDY0Mlx1MDY0N1x1MDY0OFx1MDY0N1x1MDYxRicgfSxcbiAgXSxcblxuICAvLyAtLS0tLS0tLS0tIFx1MDQxOFx1MDQzRFx1MDQ0NFx1MDQzRVx1MDQ0MFx1MDQzQ1x1MDQzMFx1MDQ0Nlx1MDQzOFx1MDQzRVx1MDQzRFx1MDQzRFx1MDQzMFx1MDQ0RiBcdTA0NDFcdTA0NDJcdTA0M0VcdTA0MzlcdTA0M0FcdTA0MzAgKFx1MDQ0Nlx1MDQzNVx1MDQzRFx1MDQ0Mlx1MDQ0MCBcdTA0MzdcdTA0MzBcdTA0M0JcdTA0MzApIC0tLS0tLS0tLS1cbiAgaW5mb19kZXNrOiBbXG4gICAgeyBydTogJ1x1MDQxN1x1MDQzNFx1MDQ0MFx1MDQzMFx1MDQzMlx1MDQ0MVx1MDQ0Mlx1MDQzMlx1MDQ0M1x1MDQzOVx1MDQ0Mlx1MDQzNSEgXHUwNDJEXHUwNDQyXHUwNDNFIFx1MDQzOFx1MDQzRFx1MDQ0NFx1MDQzRVx1MDQ0MFx1MDQzQ1x1MDQzMFx1MDQ0Nlx1MDQzOFx1MDQ0Ri4nLCBmYTogJ1x1MDYzM1x1MDY0NFx1MDYyN1x1MDY0NSEgXHUwNjI3XHUwNkNDXHUwNjQ2XHUwNjJDXHUwNjI3IFx1MDYyN1x1MDYzN1x1MDY0NFx1MDYyN1x1MDYzOVx1MDYyN1x1MDYyQSBcdTA2MjdcdTA2MzNcdTA2MkEuJyB9LFxuICAgIHsgcnU6ICdcdTA0MjdcdTA0MzVcdTA0M0MgXHUwNDRGIFx1MDQzQ1x1MDQzRVx1MDQzM1x1MDQ0MyBcdTA0MzJcdTA0MzBcdTA0M0MgXHUwNDNGXHUwNDNFXHUwNDNDXHUwNDNFXHUwNDQ3XHUwNDRDPycsIGZhOiAnXHUwNjg2XHUwNjM3XHUwNjQ4XHUwNjMxIFx1MDY0NVx1MDZDQ1x1MjAwQ1x1MDYyQVx1MDY0OFx1MDYyN1x1MDY0Nlx1MDY0NSBcdTA2QTlcdTA2NDVcdTA2QTlcdTA2MkFcdTA2MjdcdTA2NDYgXHUwNkE5XHUwNjQ2XHUwNjQ1XHUwNjFGJyB9LFxuICBdLFxufTtcbiJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUE7QUFVQSxLQUFDLFdBQVc7QUFFVjtBQVNBLFVBQUlBLGdCQUFlLFdBQVc7QUFDNUIsYUFBSyxLQUFLO0FBQUEsTUFDWjtBQUNBLE1BQUFBLGNBQWEsWUFBWTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUEsUUFLdkIsTUFBTSxXQUFXO0FBQ2YsY0FBSSxPQUFPLFFBQVFDO0FBR25CLGVBQUssV0FBVztBQUdoQixlQUFLLGtCQUFrQixDQUFDO0FBQ3hCLGVBQUssZ0JBQWdCO0FBR3JCLGVBQUssVUFBVSxDQUFDO0FBQ2hCLGVBQUssU0FBUyxDQUFDO0FBQ2YsZUFBSyxTQUFTO0FBQ2QsZUFBSyxVQUFVO0FBQ2YsZUFBSyxnQkFBZ0I7QUFDckIsZUFBSyxhQUFjLE9BQU8sV0FBVyxlQUFlLE9BQU8sWUFBYSxPQUFPLFlBQVk7QUFHM0YsZUFBSyxhQUFhO0FBQ2xCLGVBQUssVUFBVTtBQUNmLGVBQUssZ0JBQWdCO0FBQ3JCLGVBQUssY0FBYztBQUNuQixlQUFLLE1BQU07QUFHWCxlQUFLLGFBQWE7QUFHbEIsZUFBSyxPQUFPO0FBRVosaUJBQU87QUFBQSxRQUNUO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBLFFBT0EsUUFBUSxTQUFTLEtBQUs7QUFDcEIsY0FBSSxPQUFPLFFBQVFBO0FBQ25CLGdCQUFNLFdBQVcsR0FBRztBQUdwQixjQUFJLENBQUMsS0FBSyxLQUFLO0FBQ2IsOEJBQWtCO0FBQUEsVUFDcEI7QUFFQSxjQUFJLE9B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RSxJQUFJO0FBQUEsSUFDSixRQUFRO0FBQUEsSUFDUixNQUFNO0FBQUEsSUFDTixVQUFVO0FBQUEsSUFDVixHQUFHO0FBQUEsSUFDSCxHQUFHO0FBQUEsSUFDSCxPQUFPO0FBQUEsSUFDUCxPQUFPO0FBQUEsSUFDUCxRQUFRO0FBQUEsSUFDUixhQUFhO0FBQUEsSUFDYixRQUFRO0FBQUEsSUFDUixRQUFRO0FBQUEsSUFDUixXQUFXO0FBQUEsSUFDWCxXQUFXO0FBQUEsSUFDWCxXQUFXO0FBQUEsSUFDWCxXQUFXO0FBQUEsRUFDYjtBQUFBLEVBQ0E7QUFBQSxJQUNFLElBQUk7QUFBQSxJQUNKLFFBQVE7QUFBQSxJQUNSLE1BQU07QUFBQSxJQUNOLFVBQVU7QUFBQSxJQUNWLEdBQUc7QUFBQSxJQUNILEdBQUc7QUFBQSxJQUNILE9BQU87QUFBQSxJQUNQLE9BQU87QUFBQSxJQUNQLFFBQVE7QUFBQSxJQUNSLGFBQWE7QUFBQSxJQUNiLFFBQVE7QUFBQSxJQUNSLFFBQVE7QUFBQSxJQUNSLFdBQVc7QUFBQSxJQUNYLFdBQVc7QUFBQSxJQUNYLFdBQVc7QUFBQSxJQUNYLFdBQVc7QUFBQSxFQUNiO0FBQUE7QUFBQSxFQUdBO0FBQUEsSUFDRSxJQUFJO0FBQUEsSUFDSixRQUFRO0FBQUEsSUFDUixNQUFNO0FBQUEsSUFDTixVQUFVO0FBQUEsSUFDVixHQUFHO0FBQUEsSUFDSCxHQUFHO0FBQUEsSUFDSCxPQUFPO0FBQUEsSUFDUCxPQUFPO0FBQUEsSUFDUCxRQUFRO0FBQUEsSUFDUixhQUFhO0FBQUEsSUFDYixRQUFRO0FBQUEsSUFDUixRQUFRO0FBQUEsSUFDUixXQUFXO0FBQUEsSUFDWCxXQUFXO0FBQUEsSUFDWCxXQUFXO0FBQUEsSUFDWCxXQUFXO0FBQUEsRUFDYjtBQUFBLEVBQ0E7QUFBQSxJQUNFLElBQUk7QUFBQSxJQUNKLFFBQVE7QUFBQSxJQUNSLE1BQU07QUFBQSxJQUNOLFVBQVU7QUFBQSxJQUNWLEdBQUc7QUFBQSxJQUNILEdBQUc7QUFBQSxJQUNILE9BQU87QUFBQSxJQUNQLE9BQU87QUFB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QUk7QUFBQSxRQUNoQixZQUFZLEVBQUUsR0FBRyxFQUFFLFdBQVc7QUFBQSxNQUNoQyxFQUFFO0FBQUEsSUFDSjtBQUFBLElBQ0EsWUFBWSxTQUF3QjtBQUNsQyxnQkFBVSxZQUFZLE9BQU87QUFDN0IsWUFBTSxlQUFlO0FBQ3JCLGtCQUFZLFVBQVUsT0FBTyxVQUFVLE9BQU87QUFDOUMsa0JBQVksY0FBYyxVQUFVLGdCQUFnQjtBQUFBLElBQ3REO0FBQUEsRUFDRjtBQUdBLFFBQU0sUUFBUSxJQUFVLGNBQU07QUFDOUIsV0FBUyxRQUFRLE1BQXFCO0FBQ3BDLDBCQUFzQixPQUFPO0FBQzdCLFVBQU0sT0FBTyxJQUFJO0FBQ2pCLFVBQU0sS0FBSyxLQUFLLElBQUksTUFBTSxTQUFTLEdBQUcsSUFBSTtBQUMxQyxtQkFBZSxFQUFFO0FBQ2pCLGFBQVMsT0FBTyxPQUFPLFVBQVUsTUFBTTtBQUFBLEVBQ3pDO0FBR0Esb0JBQWtCLE9BQU8sR0FBRyxPQUFPLENBQUM7QUFDcEMsWUFBVSxPQUFPLE9BQU8sT0FBTyxHQUFHLE9BQU8sR0FBRyxJQUFJO0FBQ2hELFdBQVMsT0FBTyxPQUFPLFVBQVUsTUFBTTtBQUN2Qyx3QkFBc0IsT0FBTztBQUMvQjtBQUVBLFNBQVMsRUFBRSxNQUFNLENBQUMsUUFBUTtBQUN4QixVQUFRLE1BQU0sNkNBQTZDLEdBQUc7QUFDaEUsQ0FBQzsiLAogICJuYW1lcyI6IFsiSG93bGVyR2xvYmFsIiwgIkhvd2xlciIsICJlIiwgImkiLCAiSG93bCIsICJTb3VuZCIsICJUSFJFRSIsICJHTFRGTG9hZGVyIiwgIlRIUkVFIiwgIlRIUkVFIiwgIlRIUkVFIiwgIlRIUkVFIiwgIlRIUkVFIiwgIlRIUkVFIiwgIlRIUkVFIiwgIlRIUkVFIiwgIlRIUkVFIiwgIlRIUkVFIiwgIlRIUkVFIiwgImxlcnBSYXRlIiwgIlRIUkVFIiwgIkdMVEZMb2FkZXIiXQp9Cg==
