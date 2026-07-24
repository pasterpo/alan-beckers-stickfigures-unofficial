(() => {
  const cfg = (typeof window !== 'undefined' ? window.STICKMAN_CONFIG : null) || (typeof STICKMAN_CONFIG !== 'undefined' ? STICKMAN_CONFIG : null);
  if (!cfg) {
    throw new Error('STICKMAN_CONFIG not found. Load config.js before stickman.js.');
  }

  const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

  class Area {
    constructor(left = 0, top = 0, right = 0, bottom = 0, visible = true) {
      this.visible = visible;
      this.left = left;
      this.top = top;
      this.right = right;
      this.bottom = bottom;
      this.dleft = 0;
      this.dtop = 0;
      this.dright = 0;
      this.dbottom = 0;
      this.leftBorder = new Wall(this, false);
      this.rightBorder = new Wall(this, true);
      this.topBorder = new FloorCeiling(this, false);
      this.bottomBorder = new FloorCeiling(this, true);
    }
    get width() { return this.right - this.left; }
    get height() { return this.bottom - this.top; }
    contains(x, y) { return this.left <= x && x <= this.right && this.top <= y && y <= this.bottom; }
  }

  class NotOnBorder {
    isOn() { return false; }
    move(p) { return p; }
  }
  const NOT_ON_BORDER = new NotOnBorder();

  class Wall {
    constructor(area, right) { this.area = area; this.right = right; }
    get x() { return this.right ? this.area.right : this.area.left; }
    get top() { return this.area.top; }
    get bottom() { return this.area.bottom; }
    get dx() { return this.right ? this.area.dright : this.area.dleft; }
    get dTop() { return this.area.dtop; }
    get dBottom() { return this.area.dbottom; }
    isOn(loc) { return this.area.visible && this.x === loc.x && this.top <= loc.y && loc.y <= this.bottom; }
    move(loc) {
      if (!this.area.visible) return loc;
      const d = this.bottom - this.dBottom - (this.top - this.dTop);
      if (d === 0) return loc;
      const moved = {
        x: loc.x + this.dx,
        y: ((loc.y - (this.top - this.dTop)) * (this.bottom - this.top)) / d + this.top,
      };
      return Math.abs(moved.x - loc.x) < 80 && Math.abs(moved.y - loc.y) < 80 ? moved : loc;
    }
  }

  class FloorCeiling {
    constructor(area, bottom) { this.area = area; this.bottom = bottom; }
    get y() { return this.bottom ? this.area.bottom : this.area.top; }
    get left() { return this.area.left; }
    get right() { return this.area.right; }
    get dY() { return this.bottom ? this.area.dbottom : this.area.dtop; }
    get dLeft() { return this.area.dleft; }
    get dRight() { return this.area.dright; }
    isOn(loc) { return this.area.visible && this.y === loc.y && this.left <= loc.x && loc.x <= this.right; }
    move(loc) {
      if (!this.area.visible) return loc;
      const d = this.right - this.dRight - (this.left - this.dLeft);
      if (d === 0) return loc;
      const moved = {
        x: ((loc.x - (this.left - this.dLeft)) * ((this.right - this.left) / d)) + this.left,
        y: loc.y + this.dY,
      };
      return Math.abs(moved.x - loc.x) < 80 && moved.y - loc.y <= 20 && moved.y - loc.y >= -80 ? moved : loc;
    }
  }

  class MascotEnvironment {
    constructor(mascot) {
      this.mascot = mascot;
      this.currentWorkArea = null;
      this.activeIE = new Area(0, 0, 0, 0, false);
      this.cursor = { x: 0, y: 0, dx: 0, dy: 0 };
    }
    refreshWorkArea() { this.getWorkArea(true); }
    getScreen() { return this.getWorkArea(); }
    getWorkArea() {
      const next = new Area(0, 0, window.innerWidth, window.innerHeight, true);
      if (!this.currentWorkArea) this.currentWorkArea = next;
      this.currentWorkArea.dleft = next.left - this.currentWorkArea.left;
      this.currentWorkArea.dtop = next.top - this.currentWorkArea.top;
      this.currentWorkArea.dright = next.right - this.currentWorkArea.right;
      this.currentWorkArea.dbottom = next.bottom - this.currentWorkArea.bottom;
      this.currentWorkArea.left = next.left;
      this.currentWorkArea.top = next.top;
      this.currentWorkArea.right = next.right;
      this.currentWorkArea.bottom = next.bottom;
      return this.currentWorkArea;
    }
    getActiveIE() { return this.activeIE; }
    get floor() { return this.getFloor(); }
    get ceiling() { return this.getCeiling(); }
    get wall() { return this.getWall(); }
    getFloor() {
      if (this.getActiveIE().topBorder.isOn(this.mascot.anchor)) return this.getActiveIE().topBorder;
      return this.getWorkArea().bottomBorder.isOn(this.mascot.anchor) ? this.getWorkArea().bottomBorder : NOT_ON_BORDER;
    }
    getCeiling() {
      if (this.getActiveIE().bottomBorder.isOn(this.mascot.anchor)) return this.getActiveIE().bottomBorder;
      return this.getWorkArea().topBorder.isOn(this.mascot.anchor) ? this.getWorkArea().topBorder : NOT_ON_BORDER;
    }
    getWall() {
      if (this.mascot.lookRight) {
        if (this.getActiveIE().leftBorder.isOn(this.mascot.anchor)) return this.getActiveIE().leftBorder;
        if (this.getWorkArea().rightBorder.isOn(this.mascot.anchor)) return this.getWorkArea().rightBorder;
      } else {
        if (this.getActiveIE().rightBorder.isOn(this.mascot.anchor)) return this.getActiveIE().rightBorder;
        if (this.getWorkArea().leftBorder.isOn(this.mascot.anchor)) return this.getWorkArea().leftBorder;
      }
      return NOT_ON_BORDER;
    }
  }

  function parseIntPair(v, fallback = [0, 0]) {
    if (!v) return fallback;
    const [a, b] = String(v).split(',').map((n) => Number(n.trim()));
    return [Number.isFinite(a) ? a : fallback[0], Number.isFinite(b) ? b : fallback[1]];
  }

  function readCondition(raw) {
    if (!raw) return null;
    const text = String(raw).trim();
    if ((text.startsWith('#{') || text.startsWith('${')) && text.endsWith('}')) return text.slice(2, -1);
    return text;
  }

  function evaluate(raw, context, defaultValue) {
    if (raw == null) return defaultValue;
    const expr = readCondition(raw);
    try {
      return Function('ctx', `with (ctx) { return (${expr}); }`)(context);
    } catch (_e) {
      if (typeof raw === 'number' || typeof raw === 'boolean') return raw;
      const text = String(raw).trim();
      if (text === 'true') return true;
      if (text === 'false') return false;
      const n = Number(text);
      return Number.isNaN(n) ? defaultValue : n;
    }
  }

  function xmlChildren(node, tag) {
    return (node.children || []).filter((c) => c.tag === tag);
  }

  function flattenActions(root) {
    const map = new Map();
    for (const list of xmlChildren(root, 'ActionList')) {
      for (const action of xmlChildren(list, 'Action')) {
        if (action.attrs?.Name) map.set(action.attrs.Name, action);
      }
    }
    return map;
  }

  function flattenBehaviors(root) {
    const map = new Map();
    const visit = (node, inherited = []) => {
      for (const child of node.children || []) {
        if (child.tag === 'Condition') {
          visit(child, inherited.concat(child.attrs?.Condition || null));
        } else if (child.tag === 'Behavior') {
          const def = {
            name: child.attrs?.Name,
            action: child.attrs?.Action || child.attrs?.Name,
            frequency: Number(child.attrs?.Frequency || 0),
            hidden: String(child.attrs?.Hidden || 'false') === 'true',
            conditions: inherited.concat(child.attrs?.Condition || null).filter(Boolean),
            nextAdditive: true,
            next: [],
          };
          for (const nextNode of xmlChildren(child, 'NextBehavior')) {
            def.nextAdditive = String(nextNode.attrs?.Add || 'true') === 'true';
            const collect = (target, extra = []) => {
              for (const item of target.children || []) {
                if (item.tag === 'Condition') {
                  collect(item, extra.concat(item.attrs?.Condition || null));
                } else if (item.tag === 'BehaviorReference') {
                  def.next.push({
                    name: item.attrs?.Name,
                    action: item.attrs?.Action || item.attrs?.Name,
                    frequency: Number(item.attrs?.Frequency || 0),
                    hidden: String(item.attrs?.Hidden || 'false') === 'true',
                    conditions: inherited.concat(extra, item.attrs?.Condition || null).filter(Boolean),
                  });
                }
              }
            };
            collect(nextNode, []);
          }
          map.set(def.name, def);
        }
      }
    };
    for (const list of xmlChildren(root, 'BehaviorList')) visit(list, []);
    return map;
  }

  class Mascot {
    constructor({ imageSet = 'Blue', root = './img' } = {}) {
      this.imageSet = imageSet;
      this.root = root.replace(/\/$/, '');
      this.el = document.createElement('img');
      this.el.className = 'stickman-pet';
      this.el.draggable = false;
      this.el.alt = `${imageSet} stickman`;
      this.anchor = { x: randInt(128, Math.max(129, window.innerWidth - 128)), y: -128 };
      this.imageAnchor = { x: 64, y: 128 };
      this.lookRight = false;
      this.time = 0;
      this.dragging = false;
      this.cursor = null;
      this.environment = new MascotEnvironment(this);
      this.actions = flattenActions(cfg.actionsXml);
      this.behaviors = flattenBehaviors(cfg.behaviorsXml);
      this.currentBehavior = null;
      this.currentAction = null;
      this.poseState = null;
      this.frameHandle = 0;
      this.lastTick = performance.now();

      document.body.appendChild(this.el);
      this.bindPointer();
      this.setBehaviorByName('Fall');
      this.loop();
    }

    bindPointer() {
      const updateCursor = (event) => {
        const x = event.clientX;
        const y = event.clientY;
        const prev = this.environment.cursor;
        this.environment.cursor = { x, y, dx: x - prev.x, dy: y - prev.y };
      };
      window.addEventListener('pointermove', updateCursor, { passive: true });
      this.el.addEventListener('pointerdown', (event) => {
        event.preventDefault();
        this.el.setPointerCapture?.(event.pointerId);
        updateCursor(event);
        this.cursor = { x: event.offsetX, y: event.offsetY };
        this.setBehaviorByName('Dragged');
      });
      const endDrag = (event) => {
        updateCursor(event);
        if (this.dragging || this.currentBehavior?.name === 'Dragged') {
          this.dragging = false;
          this.cursor = null;
          this.setBehaviorByName('Thrown');
        }
      };
      window.addEventListener('pointerup', endDrag, { passive: true });
      window.addEventListener('pointercancel', endDrag, { passive: true });
    }

    setPose(imagePath, imageAnchor, lookRight) {
      this.imageAnchor = imageAnchor;
      this.el.src = `${this.root}/${this.imageSet}${imagePath}`;
      this.el.style.transform = lookRight ? 'scaleX(-1)' : 'scaleX(1)';
      this.apply();
    }

    apply() {
      this.el.style.left = `${this.anchor.x - this.imageAnchor.x}px`;
      this.el.style.top = `${this.anchor.y - this.imageAnchor.y}px`;
    }

    getBounds() {
      const width = this.el.naturalWidth || 128;
      const height = this.el.naturalHeight || 128;
      return {
        left: this.anchor.x - this.imageAnchor.x,
        top: this.anchor.y - this.imageAnchor.y,
        right: this.anchor.x - this.imageAnchor.x + width,
        bottom: this.anchor.y - this.imageAnchor.y + height,
      };
    }

    setBehaviorByName(name) {
      const def = this.behaviors.get(name);
      if (!def) return;
      this.currentBehavior = def;
      this.currentAction = this.instantiateActionByName(def.action || name, {});
      this.currentAction?.init();
    }

    pickNextBehavior(previousName = null) {
      const candidates = [];
      const addCandidate = (b) => {
        if (!b || !b.name || b.frequency <= 0) return;
        if (b.conditions.some((c) => !evaluate(c, this.evalContext(), false))) return;
        candidates.push(b);
      };
      for (const b of this.behaviors.values()) addCandidate(b);
      if (previousName && this.behaviors.has(previousName)) {
        const prev = this.behaviors.get(previousName);
        if (!prev.nextAdditive) candidates.length = 0;
        for (const n of prev.next) addCandidate(n);
      }
      const total = candidates.reduce((s, c) => s + c.frequency, 0);
      if (total <= 0) {
        const work = this.environment.getWorkArea();
        this.anchor = { x: randInt(work.left, work.right), y: work.top - 256 };
        return 'Fall';
      }
      let r = Math.random() * total;
      for (const b of candidates) {
        r -= b.frequency;
        if (r < 0) return b.name;
      }
      return candidates[0].name;
    }

    evalContext(extra = {}) {
      return { mascot: this, action: this.currentAction, Math, ...extra };
    }

    instantiateActionByName(name, params) {
      const node = this.actions.get(name);
      if (!node) return null;
      return this.instantiateActionNode(node, params);
    }

    instantiateActionNode(node, paramOverride = {}) {
      return new ActionRuntime(this, node, paramOverride);
    }

    tick() {
      if (!this.currentAction) {
        this.setBehaviorByName(this.pickNextBehavior(this.currentBehavior?.name));
      }
      if (!this.currentAction) return;

      try {
        if (this.currentAction.hasNext()) {
          this.currentAction.next();
        }

        const b = this.getBounds();
        const screen = this.environment.getScreen();
        const outOfBounds = b.right <= screen.left || screen.right <= b.left || screen.bottom <= b.top;
        if (this.currentAction.hasNext() && outOfBounds) {
          this.anchor = { x: randInt(screen.left, screen.right), y: screen.top - 256 };
          this.setBehaviorByName('Fall');
        } else if (!this.currentAction.hasNext()) {
          this.setBehaviorByName(this.pickNextBehavior(this.currentBehavior?.name));
        }
      } catch (_e) {
        this.cursor = null;
        this.dragging = false;
        this.setBehaviorByName('Fall');
      }

      this.time += 1;
      this.apply();
    }

    loop() {
      const now = performance.now();
      const stepMs = 1000 / 30;
      if (now - this.lastTick >= stepMs) {
        const frames = Math.max(1, Math.floor((now - this.lastTick) / stepMs));
        for (let i = 0; i < frames; i += 1) this.tick();
        this.lastTick = now;
      }
      this.frameHandle = requestAnimationFrame(() => this.loop());
    }

    dispose() {
      cancelAnimationFrame(this.frameHandle);
      this.el.remove();
    }
  }

  class ActionRuntime {
    constructor(mascot, node, paramOverride = {}) {
      this.mascot = mascot;
      this.node = node;
      this.params = { ...(node.attrs || {}), ...(paramOverride || {}) };
      this.type = this.params.Type || 'Stay';
      this.startTime = 0;
      this.variables = {};
      this.children = [];
      this.currentChild = 0;
      this.turning = false;
      this.hasTurning = null;
      this.velocityX = 0;
      this.velocityY = 0;
      this.modX = 0;
      this.modY = 0;
      this.footX = 0;
      this.footDx = 0;
      this.timeToRegist = 250;
      this.scaling = 1.0;
      this.animations = this.parseAnimations();
      this.parseChildren();
    }

    time() { return this.mascot.time - this.startTime; }

    context(extra = {}) {
      const ctx = { mascot: this.mascot, action: this, Math, ...this.variables, ...extra };
      for (const [k, v] of Object.entries(this.params)) if (!(k in ctx)) ctx[k] = evaluate(v, ctx, v);
      return ctx;
    }

    evalParam(key, defaultValue) {
      return evaluate(this.params[key], this.context(), defaultValue);
    }

    parseAnimations() {
      return xmlChildren(this.node, 'Animation').map((animNode) => ({
        condition: animNode.attrs?.Condition || 'true',
        turn: String(animNode.attrs?.IsTurn || 'false') === 'true',
        poses: xmlChildren(animNode, 'Pose').map((poseNode) => {
          const [dx, dy] = parseIntPair(poseNode.attrs?.Velocity, [0, 0]);
          const [ax, ay] = parseIntPair(poseNode.attrs?.ImageAnchor, [64, 128]);
          return {
            image: poseNode.attrs?.Image || '',
            duration: Number(poseNode.attrs?.Duration || 1),
            dx,
            dy,
            anchor: { x: ax, y: ay },
          };
        }),
      }));
    }

    parseChildren() {
      const refs = (this.node.children || []).filter((c) => c.tag === 'ActionReference' || c.tag === 'Action');
      this.children = refs.map((child) => {
        if (child.tag === 'ActionReference') {
          const target = this.mascot.actions.get(child.attrs?.Name);
          if (!target) return null;
          const override = { ...(child.attrs || {}) };
          delete override.Name;
          return this.mascot.instantiateActionNode(target, override);
        }
        return this.mascot.instantiateActionNode(child, {});
      }).filter(Boolean);
    }

    init() {
      this.startTime = this.mascot.time;
      this.variables.mascot = this.mascot;
      this.variables.action = this;
      if (this.type === 'Embedded' && this.params.Class?.endsWith('.Fall')) {
        this.velocityX = Number(this.evalParam('InitialVX', 0));
        this.velocityY = Number(this.evalParam('InitialVY', 0));
      }
      if (this.type === 'Embedded' && this.params.Class?.endsWith('.Dragged')) {
        this.footX = this.mascot.environment.cursor.x + Math.round(Number(this.evalParam('OffsetX', 0)) * this.scaling);
        this.timeToRegist = 250;
      }
      if (this.type === 'Sequence' || this.type === 'Select') {
        this.currentChild = 0;
        this.seekChild();
      }
    }

    hasNext() {
      const effective = Boolean(this.evalParam('Condition', true));
      const intime = this.time() < Number(this.evalParam('Duration', Number.MAX_SAFE_INTEGER));
      if (!effective || !intime) return false;

      if (this.type === 'Animate') {
        const anim = this.getAnimation();
        return !!anim && this.time() < this.getAnimationDuration(anim);
      }
      if (this.type === 'Move') {
        const targetX = Number(this.evalParam('TargetX', Number.MAX_SAFE_INTEGER));
        const targetY = Number(this.evalParam('TargetY', Number.MAX_SAFE_INTEGER));
        const noMoveX = targetX !== Number.MIN_SAFE_INTEGER && this.mascot.anchor.x === targetX;
        const noMoveY = targetY !== Number.MIN_SAFE_INTEGER && this.mascot.anchor.y === targetY;
        return (effective && intime && this.turning) || (!noMoveX && !noMoveY);
      }
      if (this.type === 'Embedded' && this.params.Class?.endsWith('.Fall')) {
        const pos = this.mascot.anchor;
        const onBorder = this.mascot.environment.getFloor().isOn(pos) || this.mascot.environment.getWall().isOn(pos);
        return effective && intime && !onBorder;
      }
      if (this.type === 'Embedded' && this.params.Class?.endsWith('.Dragged')) {
        const intimeDragged = this.time() < this.timeToRegist;
        const lukewarm = Math.random() >= 0.1;
        return effective && intime && (intimeDragged || lukewarm);
      }
      if (this.type === 'Sequence' || this.type === 'Select') {
        return this.currentChild < this.children.length && this.children[this.currentChild]?.hasNext();
      }
      if (this.type === 'Embedded' && (this.params.Class?.endsWith('.Look') || this.params.Class?.endsWith('.Offset'))) {
        return false;
      }
      return effective && intime;
    }

    next() {
      if (this.type === 'Embedded' && this.params.Class?.endsWith('.Look')) {
        this.mascot.lookRight = Boolean(this.evalParam('LookRight', !this.mascot.lookRight));
        return;
      }
      if (this.type === 'Embedded' && this.params.Class?.endsWith('.Offset')) {
        this.mascot.anchor = {
          x: this.mascot.anchor.x + Number(this.evalParam('X', 0)),
          y: this.mascot.anchor.y + Number(this.evalParam('Y', 0)),
        };
        return;
      }
      if (this.type === 'Sequence' || this.type === 'Select') {
        this.seekChild();
        if (this.currentChild < this.children.length && this.children[this.currentChild].hasNext()) {
          this.children[this.currentChild].next();
          this.seekChild();
        }
        return;
      }
      if (this.type === 'Move') {
        this.tickMove();
        return;
      }
      if (this.type === 'Embedded' && this.params.Class?.endsWith('.Fall')) {
        this.tickFall();
        return;
      }
      if (this.type === 'Embedded' && this.params.Class?.endsWith('.Dragged')) {
        this.tickDragged();
        return;
      }
      if (this.type === 'Stay' || this.type === 'Animate') {
        this.tickBorderedAnimation();
        return;
      }
      this.tickBorderedAnimation();
    }

    seekChild() {
      const loop = Boolean(this.evalParam('Loop', false));
      if (this.children.length === 0) return;
      while (this.currentChild < this.children.length && !this.children[this.currentChild].hasNext()) {
        this.currentChild += 1;
        if (loop && this.currentChild >= this.children.length) this.currentChild = 0;
        if (this.currentChild < this.children.length) this.children[this.currentChild].init();
        if (loop && this.currentChild === 0) break;
      }
      if (this.currentChild < this.children.length && this.children[this.currentChild].time() === 0) {
        this.children[this.currentChild].init();
      }
    }

    getBorder() {
      const bt = this.evalParam('BorderType', null);
      if (bt === 'Ceiling') return this.mascot.environment.getCeiling();
      if (bt === 'Wall') return this.mascot.environment.getWall();
      if (bt === 'Floor') return this.mascot.environment.getFloor();
      return null;
    }

    tickBorderedAnimation() {
      const border = this.getBorder();
      if (border) {
        this.mascot.anchor = border.move(this.mascot.anchor);
        if (!border.isOn(this.mascot.anchor)) throw new Error('LostGround');
      }
      const anim = this.getAnimation();
      if (anim) this.playAnimation(anim, this.time());
    }

    tickMove() {
      const border = this.getBorder();
      if (border) {
        this.mascot.anchor = border.move(this.mascot.anchor);
        if (!border.isOn(this.mascot.anchor)) throw new Error('LostGround');
      }
      const targetX = Number(this.evalParam('TargetX', Number.MAX_SAFE_INTEGER));
      const targetY = Number(this.evalParam('TargetY', Number.MAX_SAFE_INTEGER));
      let down = false;

      if (targetX !== Number.MAX_SAFE_INTEGER && this.mascot.anchor.x !== targetX) {
        this.turning = this.hasTurningAnimation() && (this.turning || ((this.mascot.anchor.x < targetX) !== this.mascot.lookRight));
        this.mascot.lookRight = this.mascot.anchor.x < targetX;
      }
      if (targetY !== Number.MAX_SAFE_INTEGER) down = this.mascot.anchor.y < targetY;

      const anim = this.getAnimation();
      if (this.turning && anim && this.time() >= this.getAnimationDuration(anim)) this.turning = false;
      if (anim) this.playAnimation(anim, this.time());

      if (targetX !== Number.MAX_SAFE_INTEGER && ((this.mascot.lookRight && this.mascot.anchor.x >= targetX) || (!this.mascot.lookRight && this.mascot.anchor.x <= targetX))) {
        this.mascot.anchor.x = targetX;
      }
      if (targetY !== Number.MAX_SAFE_INTEGER && ((down && this.mascot.anchor.y >= targetY) || (!down && this.mascot.anchor.y <= targetY))) {
        this.mascot.anchor.y = targetY;
      }
    }

    tickFall() {
      if (this.velocityX !== 0) this.mascot.lookRight = this.velocityX > 0;
      const resistanceX = Number(this.evalParam('ResistanceX', this.evalParam('RegistanceX', 0.05)));
      const resistanceY = Number(this.evalParam('ResistanceY', this.evalParam('RegistanceY', 0.1)));
      const gravity = Number(this.evalParam('Gravity', 2));

      this.velocityX = this.velocityX - this.velocityX * resistanceX;
      this.velocityY = this.velocityY - this.velocityY * resistanceY + gravity;
      this.variables.VelocityX = this.velocityX;
      this.variables.VelocityY = this.velocityY;

      this.modX += this.velocityX % 1.0;
      this.modY += this.velocityY % 1.0;
      const dx = Math.trunc(this.velocityX) + Math.trunc(this.modX);
      const dy = Math.trunc(this.velocityY) + Math.trunc(this.modY);
      this.modX %= 1.0;
      this.modY %= 1.0;
      const dev = Math.max(1, Math.max(Math.abs(dx), Math.abs(dy)));
      const start = { ...this.mascot.anchor };

      outer: for (let i = 0; i <= dev; i += 1) {
        const x = start.x + Math.trunc((dx * i) / dev);
        const y = start.y + Math.trunc((dy * i) / dev);
        this.mascot.anchor = { x, y };
        if (dy > 0) {
          for (let j = -80; j <= 0; j += 1) {
            this.mascot.anchor = { x, y: y + j };
            if (this.mascot.environment.getFloor(true).isOn(this.mascot.anchor)) break outer;
          }
        }
        if (this.mascot.environment.getWall(true).isOn(this.mascot.anchor)) break;
      }

      const anim = this.getAnimation();
      if (anim) this.playAnimation(anim, this.time());
    }

    tickDragged() {
      this.mascot.lookRight = false;
      this.mascot.dragging = true;
      this.mascot.environment.refreshWorkArea();
      const cursor = this.mascot.environment.cursor;
      const offsetX = Number(this.evalParam('OffsetX', 0));
      const offsetY = Number(this.evalParam('OffsetY', 120));
      if (Math.abs(cursor.x - this.mascot.anchor.x + Math.round(offsetX * this.scaling)) >= 5) {
        this.startTime = this.mascot.time;
      }
      const newX = cursor.x;
      this.footDx = (this.footDx + (newX - this.footX) * 0.1) * 0.8;
      this.footX = this.footX + this.footDx;
      this.variables.FootDX = this.footDx;
      this.variables.FootX = this.footX;
      const anim = this.getAnimation();
      if (anim) this.playAnimation(anim, this.time());
      this.mascot.anchor = {
        x: cursor.x + Math.round(offsetX * this.scaling),
        y: cursor.y + Math.round(offsetY * this.scaling),
      };
    }

    getAnimation() {
      const candidates = this.animations.filter((a) => Boolean(evaluate(a.condition, this.context(), true)));
      if (this.type === 'Move') {
        const candidate = candidates.find((a) => this.turning === a.turn);
        return candidate || candidates[0] || null;
      }
      return candidates[0] || null;
    }

    hasTurningAnimation() {
      if (this.hasTurning == null) this.hasTurning = this.animations.some((a) => a.turn);
      return this.hasTurning;
    }

    getAnimationDuration(anim) {
      return anim.poses.reduce((sum, p) => sum + p.duration, 0);
    }

    playAnimation(anim, time) {
      const duration = this.getAnimationDuration(anim);
      if (duration <= 0) return;
      let t = ((time % duration) + duration) % duration;
      let pose = anim.poses[0];
      for (const p of anim.poses) {
        t -= p.duration;
        if (t < 0) { pose = p; break; }
      }
      this.mascot.anchor = {
        x: this.mascot.anchor.x + (this.mascot.lookRight ? -pose.dx : pose.dx),
        y: this.mascot.anchor.y + pose.dy,
      };
      this.mascot.setPose(pose.image, pose.anchor, this.mascot.lookRight);
    }
  }

  window.createStickmanPet = (options = {}) => new Mascot(options);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      if (!window.__stickmanAutoInitDisabled) window.createStickmanPet();
    });
  } else if (!window.__stickmanAutoInitDisabled) {
    window.createStickmanPet();
  }
})();
