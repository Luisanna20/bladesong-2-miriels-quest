(function (root) {
  "use strict";

  const words = {
    ru: {
      title: "Мяч с Флэки", entry: "B · Поиграть с Флэки", exit: "В сад · Esc",
      pause: "Пауза · P", resume: "Продолжить · P",
      modeTitle: "Как играем?", practice: "1 · Подачи", competition: "2 · Соревнование",
      practiceDesc: "Спокойная серия без счёта", competitionDesc: "Матч до 7 с преимуществом в два очка",
      difficultyTitle: "Сложность соревнования", beginner: "1 · Начинающий", pro: "2 · Профи",
      beginnerDesc: "Флэки медленнее и чаще ошибается", proDesc: "Тот самый безжалостный Флэки",
      beginnerShort: "Начинающий", proShort: "Профи",
      ready: "Пробел или клик — Флэки подаст мяч",
      incoming: "Встань под мяч и подбей его у ближнего края",
      returned: "Есть! Флэки плывёт за мячом", angledReturn: "Острый удар! Флэки придётся поспешить",
      flakyReturn: "Флэки целится в свободный угол",
      early: "Подойди под мяч и дождись зелёного кольца",
      miss: "Мяч упал! Флэки подаст снова", flakyMiss: "Флэки не успел! Ещё раз",
      playerPoint: "Очко Мириэль!", flakyPoint: "Очко Флэки!",
      playerWin: "Мириэль победила · Клик — реванш", flakyWin: "Флэки победил · Клик — реванш",
      controls: "Мышь / A D — движение · Клик / Пробел — удар · P — пауза",
      modeControls: "Кликни режим или нажми 1 / 2", paused: "Игра остановлена",
      series: "Серия", best: "Лучшая", miriel: "Мириэль", flaky: "Флэки", goal: "до 7 · +2", hit: "БЕЙ!",
    },
    uk: {
      title: "М’яч із Флекі", entry: "B · Пограти з Флекі", exit: "У сад · Esc",
      pause: "Пауза · P", resume: "Продовжити · P",
      modeTitle: "Як граємо?", practice: "1 · Подачі", competition: "2 · Змагання",
      practiceDesc: "Спокійна серія без рахунку", competitionDesc: "Матч до 7 з перевагою у два очки",
      difficultyTitle: "Складність змагання", beginner: "1 · Початківець", pro: "2 · Профі",
      beginnerDesc: "Флекі повільніший і частіше помиляється", proDesc: "Той самий безжальний Флекі",
      beginnerShort: "Початківець", proShort: "Профі",
      ready: "Пробіл або клік — Флекі подасть м’яч",
      incoming: "Стань під м’яч і відбий його біля ближнього краю",
      returned: "Є! Флекі пливе за м’ячем", angledReturn: "Гострий удар! Флекі доведеться поспішити",
      flakyReturn: "Флекі цілиться у вільний кут",
      early: "Стань під м’яч і дочекайся зеленого кільця",
      miss: "М’яч упав! Флекі подасть знову", flakyMiss: "Флекі не встиг! Ще раз",
      playerPoint: "Очко Міріель!", flakyPoint: "Очко Флекі!",
      playerWin: "Міріель перемогла · Клік — реванш", flakyWin: "Флекі переміг · Клік — реванш",
      controls: "Миша / A D — рух · Клік / Пробіл — удар · P — пауза",
      modeControls: "Обери режим або натисни 1 / 2", paused: "Гру зупинено",
      series: "Серія", best: "Найкраща", miriel: "Міріель", flaky: "Флекі", goal: "до 7 · +2", hit: "БИЙ!",
    },
    en: {
      title: "Ball with Flaky", entry: "B · Play with Flaky", exit: "Garden · Esc",
      pause: "Pause · P", resume: "Resume · P",
      modeTitle: "Choose a mode", practice: "1 · Practice", competition: "2 · Competition",
      practiceDesc: "A relaxed endless rally", competitionDesc: "First to 7, win by two points",
      difficultyTitle: "Competition difficulty", beginner: "1 · Beginner", pro: "2 · Pro",
      beginnerDesc: "Slower reactions and more mistakes", proDesc: "The same relentless Flaky",
      beginnerShort: "Beginner", proShort: "Pro",
      ready: "Space or click — Flaky serves",
      incoming: "Get under the ball and hit near the front edge",
      returned: "Nice! Flaky is swimming to the ball", angledReturn: "Sharp angle! Flaky has to hurry",
      flakyReturn: "Flaky aims for the open side",
      early: "Get under the ball and wait for the green ring",
      miss: "Ball down! Flaky will serve again", flakyMiss: "Flaky missed! Try again",
      playerPoint: "Point to Miriel!", flakyPoint: "Point to Flaky!",
      playerWin: "Miriel wins · Click for a rematch", flakyWin: "Flaky wins · Click for a rematch",
      controls: "Mouse / A D — move · Click / Space — hit · P — pause",
      modeControls: "Click a mode or press 1 / 2", paused: "Game paused",
      series: "Rally", best: "Best", miriel: "Miriel", flaky: "Flaky", goal: "to 7 · +2", hit: "HIT!",
    },
  };

  const EXIT_BUTTON = { x: 1080, y: 20, w: 176, h: 48 };
  const PAUSE_BUTTON = { x: 884, y: 20, w: 176, h: 48 };
  const ACTION_BUTTON = { x: 394, y: 622, w: 492, h: 48 };
  const PRACTICE_BUTTON = { x: 250, y: 250, w: 360, h: 72 };
  const COMPETITION_BUTTON = { x: 670, y: 250, w: 360, h: 72 };

  function roundedRect(ctx, x, y, w, h, radius = 10) {
    const r = Math.min(radius, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function text(ctx, value, x, y, size = 20, color = "#fff1d4", align = "center") {
    ctx.font = `700 ${size}px "Trebuchet MS", Arial, sans-serif`;
    ctx.textAlign = align;
    ctx.lineWidth = Math.max(2, Math.floor(size / 6));
    ctx.strokeStyle = "rgba(3, 9, 9, 0.92)";
    ctx.fillStyle = color;
    ctx.strokeText(value, x, y);
    ctx.fillText(value, x, y);
  }

  function glassPanel(ctx, x, y, w, h, alpha = 0.82) {
    ctx.save();
    roundedRect(ctx, x, y, w, h, h > 80 ? 15 : 10);
    ctx.shadowColor = "rgba(0, 0, 0, 0.54)";
    ctx.shadowBlur = h > 80 ? 18 : 9;
    ctx.shadowOffsetY = h > 80 ? 8 : 3;
    const fill = ctx.createLinearGradient(x, y, x, y + h);
    fill.addColorStop(0, `rgba(22, 54, 44, ${alpha * 0.92})`);
    fill.addColorStop(0.42, `rgba(7, 29, 25, ${alpha})`);
    fill.addColorStop(1, `rgba(2, 13, 15, ${Math.min(1, alpha + 0.1)})`);
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.shadowColor = "transparent";
    roundedRect(ctx, x + 1, y + 1, w - 2, h - 2, h > 80 ? 14 : 9);
    ctx.strokeStyle = "rgba(220, 181, 88, 0.72)";
    ctx.lineWidth = 2;
    ctx.stroke();
    roundedRect(ctx, x + 5, y + 5, w - 10, h - 10, h > 80 ? 10 : 6);
    ctx.strokeStyle = "rgba(143, 221, 183, 0.18)";
    ctx.lineWidth = 1;
    ctx.stroke();
    const shine = ctx.createLinearGradient(x + 18, y, x + w - 18, y);
    shine.addColorStop(0, "rgba(150, 232, 194, 0)");
    shine.addColorStop(0.3, "rgba(168, 238, 205, 0.38)");
    shine.addColorStop(0.75, "rgba(220, 181, 88, 0.20)");
    shine.addColorStop(1, "rgba(220, 181, 88, 0)");
    ctx.fillStyle = shine;
    ctx.fillRect(x + 18, y + 8, w - 36, 2);
    ctx.restore();
  }

  function glassButton(ctx, rect, label, active = false, hovered = false) {
    const { x, y, w, h } = rect;
    ctx.save();
    roundedRect(ctx, x, y, w, h, 9);
    ctx.shadowColor = hovered ? "rgba(119, 224, 171, 0.44)" : "rgba(0, 0, 0, 0.48)";
    ctx.shadowBlur = hovered ? 15 : 8;
    ctx.shadowOffsetY = 3;
    const fill = ctx.createLinearGradient(x, y, x, y + h);
    fill.addColorStop(0, active || hovered ? "rgba(48, 97, 72, 0.94)" : "rgba(28, 62, 50, 0.88)");
    fill.addColorStop(0.52, "rgba(9, 30, 26, 0.92)");
    fill.addColorStop(1, "rgba(3, 15, 16, 0.96)");
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.shadowColor = "transparent";
    roundedRect(ctx, x + 1, y + 1, w - 2, h - 2, 8);
    ctx.strokeStyle = active || hovered ? "rgba(244, 207, 111, 0.94)" : "rgba(220, 181, 88, 0.70)";
    ctx.lineWidth = active || hovered ? 2 : 1.5;
    ctx.stroke();
    ctx.fillStyle = "rgba(222, 181, 82, 0.88)";
    ctx.fillRect(x + 9, y + 10, 2, h - 20);
    ctx.fillStyle = "rgba(162, 234, 202, 0.32)";
    ctx.fillRect(x + 18, y + 6, w - 36, 1);
    ctx.restore();
    text(ctx, label, x + w / 2, y + h / 2 + 7, h >= 48 ? 17 : 15, active ? "#fff3bd" : "#ffe8ad");
  }

  function inside(point, rect) {
    return point.x >= rect.x && point.x <= rect.x + rect.w && point.y >= rect.y && point.y <= rect.y + rect.h;
  }

  function ellipse(ctx, x, y, rx, ry, color) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  }

  function drawFlakyWaterMotion(ctx, x, y, time, direction, moving) {
    ctx.save();
    ctx.lineCap = "round";
    if (moving) {
      for (let index = 0; index < 3; index += 1) {
        const progress = (time * 0.82 + index * 0.34) % 1;
        const trailX = x - direction * (13 + progress * 58);
        const spread = 14 + progress * 28;
        ctx.beginPath();
        ctx.ellipse(trailX, y + 8 + progress * 3, spread, 3 + progress * 3.5, 0, Math.PI * 0.12, Math.PI * 0.88);
        ctx.strokeStyle = `rgba(196, 247, 235, ${0.46 * (1 - progress)})`;
        ctx.lineWidth = 2.2 - progress * 1.1;
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(trailX, y + 8 + progress * 3, spread, 3 + progress * 3.5, 0, Math.PI * 1.12, Math.PI * 1.88);
        ctx.strokeStyle = `rgba(62, 171, 168, ${0.38 * (1 - progress)})`;
        ctx.stroke();
      }
      for (const side of [-1, 1]) {
        const splash = 0.5 + Math.sin(time * 11 + side * 1.7) * 0.5;
        ctx.beginPath();
        ctx.moveTo(x + side * 42, y + 3);
        ctx.quadraticCurveTo(x + side * (48 + splash * 7), y - 8 - splash * 5, x + side * 54, y + 5);
        ctx.strokeStyle = "rgba(215, 252, 241, 0.62)";
        ctx.lineWidth = 2;
        ctx.stroke();
      }
    } else {
      const breathe = (Math.sin(time * 2.4) + 1) * 0.5;
      for (const side of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(x + side * 28, y + 7);
        ctx.quadraticCurveTo(x + side * (39 + breathe * 4), y + 2, x + side * (49 + breathe * 6), y + 8);
        ctx.strokeStyle = "rgba(190, 239, 231, 0.34)";
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  function create(onContact) {
    const game = root.FlakyVolley.create(Math.random, onContact);
    const s = game.state;
    const keys = new Set();
    const images = {};
    const pointer = { x: -1000, y: -1000 };
    let menu = "mode";
    let water = null;
    let stroke = 0, facing = 1, glide = 0, lean = 0, lastX = s.playerX;
    let failed = false;
    for (const [key, file] of Object.entries({
      bg: "pool-background-v1.webp", seal: "flaky-swim-v2.webp", ball: "ball-rotations-v1.webp",
      hands: "miriel-hands-v1.webp?v=20260907-cream-sleeves-2",
    })) {
      const image = new Image();
      image.src = `./assets/minigames/flaky-pool/${file}`;
      image.onerror = () => { failed = true; };
      images[key] = image;
    }

    const point = (x, y, z = 0) => ({ x: 225 + x * 830, y: 258 + y * 278 - z * 185 });

    function draw(ctx, lang) {
      const w = words[lang] || words.en;
      ctx.save();
      ctx.imageSmoothingEnabled = true;
      if (images.bg.complete && images.bg.naturalWidth) {
        if (!water) water = root.createFlakyPoolWater(images.bg);
        water.draw(ctx, s.time, 1280, 720);
      } else {
        ctx.fillStyle = "#173f41";
        ctx.fillRect(0, 0, 1280, 720);
      }

      const flaky = point(s.flakyX, 0.18);
      const moving = glide > 0;
      const bob = Math.sin(s.time * 2.6) * 2 + Math.sin(stroke * Math.PI * 2) * 1.4;
      const serve = s.phase === "incoming" ? Math.max(0, 1 - s.ball.t / .32) : 0;
      drawFlakyWaterMotion(ctx, flaky.x, flaky.y, s.time, facing, moving);
      if (images.seal.naturalWidth) {
        ctx.save();
        ctx.translate(flaky.x, flaky.y - 6 + bob - serve * 12);
        const size = moving ? 2.55 : 2.27;
        ctx.scale(size, size);
        root.drawFlakyStroke(ctx, images.seal, { view: moving ? "side" : "front", facing, stroke }, 0);
        ctx.restore();
      } else ellipse(ctx, flaky.x, flaky.y - 30, 40, 35, "#eee9dc");

      const hand = point(s.playerX, 1);
      const canHit = game.canHit();
      if (!menu) {
        ellipse(ctx, hand.x, hand.y, 58, 14, canHit ? "#96f3aa99" : "#fff1d455");
        if (images.hands.complete && images.hands.naturalWidth) {
          const ready = s.phase === "incoming" ? Math.max(0, Math.min(1, (s.ball.y - .45) / .4)) : 0;
          const swing = Math.sin(Math.PI * s.cooldown / .24);
          const lift = Math.sin(s.time * 2.5) * 3 + ready * 12 + swing * 34;
          const closed = swing > .28;
          const sourceW = images.hands.naturalWidth / 2;
          const width = 275 + swing * 12;
          ctx.save();
          ctx.translate(hand.x, hand.y + 84 - lift);
          ctx.rotate(lean * .105 + Math.sin(s.time * 1.8) * .018);
          // Align both pairs of wrists despite the differing margins of the poses.
          ctx.drawImage(images.hands, closed ? sourceW : 0, 176, sourceW, 610,
            -width / 2 + (closed ? 12 : -4), -166 - (closed ? 46 : 0), width, 610 * width / sourceW);
          ctx.restore();
        } else {
          ctx.strokeStyle = canHit ? "#b0ffc0" : "#f9e5c1";
          ctx.lineWidth = 5;
          ctx.lineCap = "round";
          for (const direction of [-1, 1]) {
            ctx.beginPath();
            ctx.moveTo(hand.x + direction * 9, hand.y - 4);
            ctx.quadraticCurveTo(hand.x + direction * 28, hand.y + 5, hand.x + direction * 39, hand.y - 9);
            ctx.stroke();
          }
        }
      }

      if (s.ball) {
        const ball = s.ball;
        const position = point(ball.x, ball.y, Math.max(0, ball.z));
        const shadow = point(ball.x, ball.y);
        const radius = (14 + Math.max(0, ball.y) * 8) * 1.5;
        ellipse(ctx, shadow.x, shadow.y, radius * (1 + Math.max(0, ball.z) * 0.35), 5, "#0b32344d");
        if (s.phase === "miss") {
          ctx.strokeStyle = "#c2f5ec";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.ellipse(shadow.x, shadow.y, 20 + (1.6 - s.timer) * 32, 6 + (1.6 - s.timer) * 10, 0, 0, Math.PI * 2);
          ctx.stroke();
        } else if (images.ball.complete && images.ball.naturalWidth) {
          ctx.save();
          ctx.translate(position.x, position.y);
          ctx.rotate(s.time * 3);
          ctx.drawImage(images.ball, 255, 40, 395, 405, -radius, -radius, radius * 2, radius * 2);
          ctx.restore();
        } else ellipse(ctx, position.x, position.y, radius, radius, "#eb9d50");
        if (canHit) text(ctx, w.hit, position.x, position.y - 34, 22, "#b0ffc0");
      }

      glassPanel(ctx, 16, 14, 620, 72, 0.82);
      text(ctx, w.title, 36, 43, 24, "#ffe6ad", "left");
      const scoreLine = s.mode === "competition"
        ? `${w.miriel}: ${s.playerScore}     ${w.flaky}: ${s.flakyScore}     ${w[s.difficulty + "Short"]} · ${w.goal}`
        : `${w.series}: ${s.rally}     ${w.best}: ${s.best}`;
      text(ctx, scoreLine, 36, 70, 17, "#dfedcf", "left");
      if (!menu) glassButton(ctx, PAUSE_BUTTON, s.paused ? w.resume : w.pause, s.paused, inside(pointer, PAUSE_BUTTON));
      glassButton(ctx, EXIT_BUTTON, w.exit, false, inside(pointer, EXIT_BUTTON));

      if (menu) {
        glassPanel(ctx, 180, 165, 920, 330, 0.91);
        text(ctx, menu === "mode" ? w.modeTitle : w.difficultyTitle, 640, 218, 30, "#ffe6ad");
        glassButton(ctx, PRACTICE_BUTTON, menu === "mode" ? w.practice : w.beginner, menu === "difficulty", inside(pointer, PRACTICE_BUTTON));
        glassButton(ctx, COMPETITION_BUTTON, menu === "mode" ? w.competition : w.pro, menu === "difficulty", inside(pointer, COMPETITION_BUTTON));
        text(ctx, menu === "mode" ? w.practiceDesc : w.beginnerDesc, 430, 357, 17, "#dfead8");
        text(ctx, menu === "mode" ? w.competitionDesc : w.proDesc, 850, 357, 17, "#dfead8");
        text(ctx, w.modeControls, 640, 451, 18, "#ffe6ad");
        ctx.restore();
        return;
      }

      glassPanel(ctx, 16, 606, 1248, 102, 0.84);
      const message = s.paused ? w.paused : (w[s.message] || w.ready);
      glassButton(ctx, ACTION_BUTTON, message, s.phase === "ready" || s.phase === "gameOver" || canHit, inside(pointer, ACTION_BUTTON));
      text(ctx, w.controls, 640, 697, 15, "#dfead8");
      if (failed) text(ctx, lang === "ru" ? "Не удалось загрузить часть изображений" : "Some images could not load", 640, 590, 18, "#ffccaa");
      ctx.restore();
    }

    return {
      game,
      draw,
      update(dt) {
        if (s.paused) return;
        const oldX = s.flakyX;
        if (!menu) {
          const direction = (keys.has("KeyD") || keys.has("ArrowRight") ? 1 : 0)
            - (keys.has("KeyA") || keys.has("ArrowLeft") ? 1 : 0);
          game.move(s.playerX + direction * dt * 0.65);
        }
        game.update(dt);
        const dx = s.flakyX - oldX;
        if (Math.abs(dx) > .00001) {
          facing = Math.sign(dx);
          glide = .09;
        } else glide = Math.max(0, glide - dt);
        stroke = (stroke + dt * (glide > 0 ? 2.4 : 1.16)) % 1;
        const velocity = (s.playerX - lastX) / Math.max(.001, dt);
        lean += (Math.max(-1, Math.min(1, velocity)) - lean) * (1 - Math.exp(-12 * dt));
        lastX = s.playerX;
      },
      move(px, py) {
        keys.clear();
        pointer.x = px;
        if (Number.isFinite(py)) pointer.y = py;
        if (!menu && !inside(pointer, PAUSE_BUTTON) && !inside(pointer, EXIT_BUTTON)) game.move((px - 225) / 830);
      },
      key(event) {
        if (menu) {
          const first = event.code === "Digit1" || event.code === "Numpad1";
          const second = event.code === "Digit2" || event.code === "Numpad2";
          if (menu === "mode" && first) {
            menu = null;
            game.setMode("practice");
          } else if (menu === "mode" && second) {
            menu = "difficulty";
          } else if (menu === "difficulty" && (first || second)) {
            menu = null;
            game.setMode("competition", second ? "pro" : "beginner");
          }
          return;
        }
        if (event.code === "KeyP" && !event.repeat) {
          s.paused = !s.paused;
          keys.clear();
        } else if (event.code === "Space" && !event.repeat) game.hit();
        else keys.add(event.code);
      },
      release(code) { keys.delete(code); },
      clear() { keys.clear(); },
      click(px, py) {
        pointer.x = px;
        pointer.y = py;
        if (menu) {
          if (menu === "mode" && inside(pointer, PRACTICE_BUTTON)) {
            menu = null;
            game.setMode("practice");
            return "practice";
          }
          if (menu === "mode" && inside(pointer, COMPETITION_BUTTON)) {
            menu = "difficulty";
            return "difficulty";
          }
          if (menu === "difficulty" && (inside(pointer, PRACTICE_BUTTON) || inside(pointer, COMPETITION_BUTTON))) {
            const difficulty = inside(pointer, COMPETITION_BUTTON) ? "pro" : "beginner";
            menu = null;
            game.setMode("competition", difficulty);
            return difficulty;
          }
          return "mode";
        }
        if (inside(pointer, PAUSE_BUTTON)) {
          s.paused = !s.paused;
          keys.clear();
          return "pause";
        }
        game.hit();
        return "hit";
      },
    };
  }

  root.FlakyVolleyView = { create, words };
})(globalThis);
