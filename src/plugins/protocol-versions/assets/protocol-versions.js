/*
 * Protocol Versions: shared core, used by the garden plugin and the Obsidian plugin.
 *
 * A line that ends in a tag such as [+tk], [-tk] or [+tk -dy] belongs to some
 * versions only. A version is the set of fixes that are switched on.
 *   [+a]     the line appears once fix a is on
 *   [-a]     the line disappears once fix a is on
 *   [+a -b]  the line needs a on and b off (tags combine with "and")
 * Untagged lines appear in every version. With no fix on you see the base version.
 *
 * The versions form a chain: base, then one fix per step. A callout can declare its chain at the end
 * of its title, [versions: audit, revoke, trace]; "-ddh" as a step switches ddh back off. Without one,
 * the fixes are switched on in the order they first appear. Show changes compares the chosen version
 * with the one before it in the chain.
 *
 * What counts as a line:
 *   - a list item (the tag ends the item's own text, before any nested list)
 *   - a table row (the tag ends the first cell)
 *   - one line of a table cell or paragraph, where lines are separated by <br>
 *   - a paragraph or heading
 *
 * No dependencies. Works on rendered HTML, so the same code serves both hosts.
 */
var ProtocolVersions = (function () {
  "use strict";

  var NAME = "[A-Za-z][\\w.-]*";
  var TAG_RE = new RegExp(
    "\\s*\\[([+-]" + NAME + "(?:\\s+[+-]" + NAME + ")*)\\]\\s*$"
  );
  // A line ending in [step: trace] explains that step; [step: base] explains the base version.
  var STEP_RE = new RegExp("\\s*\\[\\s*step\\s*:\\s*(base|[+-]?" + NAME + ")\\s*\\]\\s*$", "i");
  var SKIP = "code, pre, script, style, mjx-container, .math, .MathJax, .pv-toolbar, .pv-badge, .pv-comment";
  var LINE_ENDERS = { BR: true, UL: true, OL: true };

  function parseTags(body) {
    var plus = [], minus = [], order = body.trim().split(/\s+/);
    order.forEach(function (t) {
      (t[0] === "+" ? plus : minus).push(t.slice(1));
    });
    return { plus: plus, minus: minus, order: order };
  }

  function normalizeStep(s) {
    s = s.trim();
    if (s.toLowerCase() === "base") return "base";
    return s[0] === "-" ? s : "+" + s.replace(/^\+/, "");
  }

  function nextSignificant(node) {
    var n = node.nextSibling;
    while (n && n.nodeType === 3 && !n.nodeValue.trim()) n = n.nextSibling;
    return n;
  }

  function endsLine(textNode) {
    var n = nextSignificant(textNode);
    return !n || (n.nodeType === 1 && LINE_ENDERS[n.tagName] === true);
  }

  // Find every text node that ends a line with a tag. Collect first, change the DOM after.
  function findTags(root) {
    var doc = root.ownerDocument || document;
    var walker = doc.createTreeWalker(root, 4 /* NodeFilter.SHOW_TEXT */, null);
    var found = [], node;
    while ((node = walker.nextNode())) {
      var parent = node.parentElement;
      if (!parent || parent.closest(SKIP)) continue;
      var m = TAG_RE.exec(node.nodeValue);
      if (m && endsLine(node)) { found.push({ node: node, tags: parseTags(m[1]) }); continue; }
      var st = STEP_RE.exec(node.nodeValue);
      if (st && endsLine(node)) found.push({ node: node, step: normalizeStep(st[1]) });
    }
    return found;
  }

  // Split a block whose lines are separated by <br> into one block-level span per line.
  function splitLines(block) {
    if (block.getAttribute("data-pv-lines") === "1") return;
    var doc = block.ownerDocument;
    var children = Array.prototype.slice.call(block.childNodes);
    var line = doc.createElement("span");
    line.className = "pv-line";
    block.insertBefore(line, children[0] || null);
    for (var i = 0; i < children.length; i++) {
      var c = children[i];
      if (c.nodeName === "BR") {
        block.removeChild(c);
        var next = doc.createElement("span");
        next.className = "pv-line";
        block.insertBefore(next, line.nextSibling);
        line = next;
      } else if (c.nodeName === "UL" || c.nodeName === "OL") {
        break; // a nested list is not part of the lines
      } else {
        line.appendChild(c);
      }
    }
    Array.prototype.slice.call(block.querySelectorAll(":scope > .pv-line")).forEach(function (s) {
      if (!s.textContent.trim() && !s.querySelector("*")) block.removeChild(s);
    });
    block.setAttribute("data-pv-lines", "1");
  }

  function wrapContents(cell) {
    var first = cell.firstElementChild;
    if (first && first.classList.contains("pv-cell") && cell.childNodes.length === 1) return first;
    var span = cell.ownerDocument.createElement("span");
    span.className = "pv-cell";
    while (cell.firstChild) span.appendChild(cell.firstChild);
    cell.appendChild(span);
    return span;
  }

  // Decide which element a tag hides or shows.
  function unitFor(textNode, root) {
    var parent = textNode.parentNode;
    var hasBr = Array.prototype.some.call(parent.childNodes, function (n) {
      return n.nodeName === "BR";
    });
    if (hasBr || parent.getAttribute("data-pv-lines") === "1") {
      splitLines(parent);
      return textNode.parentNode; // the .pv-line span that now holds the text
    }
    if (parent.classList && parent.classList.contains("pv-line")) return parent;
    if (parent === root) return wrapContents(root); // a fragment, e.g. one table cell
    var tag = parent.tagName;
    if (tag === "TD" || tag === "TH") {
      if (!parent.previousElementSibling) return parent.parentNode; // first cell: the whole row
      return wrapContents(parent);
    }
    if (tag === "P" && parent.parentNode && parent.parentNode.tagName === "LI" &&
        parent === parent.parentNode.firstElementChild) {
      return parent.parentNode; // loose list item
    }
    return parent;
  }

  function addTags(unit, tags) {
    var plus = (unit.getAttribute("data-pv-plus") || "").split(" ").filter(Boolean);
    var minus = (unit.getAttribute("data-pv-minus") || "").split(" ").filter(Boolean);
    tags.plus.forEach(function (t) { if (plus.indexOf(t) < 0) plus.push(t); });
    tags.minus.forEach(function (t) { if (minus.indexOf(t) < 0) minus.push(t); });
    unit.setAttribute("data-pv-plus", plus.join(" "));
    unit.setAttribute("data-pv-minus", minus.join(" "));
    unit.classList.add("pv-unit");
  }

  function badge(doc, tags) {
    var b = doc.createElement("span");
    b.className = "pv-badge";
    b.textContent = tags.order.map(function (t) {
      return (t[0] === "-" ? "\u2212" : "+") + t.slice(1);
    }).join(" ");
    return b;
  }

  // The top-level block that holds a unit: a callout, table, list or paragraph.
  function groupFor(unit, root) {
    var g = unit;
    while (g.parentNode && g.parentNode !== root) g = g.parentNode;
    return g.parentNode === root ? g : unit;
  }

  // The title bar of a callout (Obsidian: div.callout; garden: blockquote.callout).
  function calloutTitle(group) {
    if (!group.classList || !group.classList.contains("callout")) {
      var inner = group.querySelector && group.querySelector(":scope > .callout");
      if (!inner) return null;
      group = inner;
    }
    return group.querySelector(":scope > .callout-title");
  }

  // A callout title may end with its chain of versions: [versions: audit, revoke, -audit].
  // Each step switches one fix on (name) or off (-name); version 0 is the base.
  var CHAIN_RE = new RegExp(
    "\\s*\\[\\s*versions\\s*:\\s*([+-]?" + NAME + "(?:\\s*(?:,|\\u2192|->|>)\\s*[+-]?" + NAME + ")*)\\s*\\]\\s*$", "i"
  );

  function readChains(root) {
    var titles = root.querySelectorAll ? root.querySelectorAll(".callout-title") : [];
    Array.prototype.forEach.call(titles, function (title) {
      if (title.getAttribute("data-pv-chain") !== null) return;
      var doc = root.ownerDocument || document;
      var walker = doc.createTreeWalker(title, 4, null), node, lastText = null;
      while ((node = walker.nextNode())) {
        if (!node.parentElement.closest(SKIP) && node.nodeValue.trim()) lastText = node;
      }
      if (!lastText) return;
      var m = CHAIN_RE.exec(lastText.nodeValue);
      if (!m) return;
      lastText.nodeValue = lastText.nodeValue.replace(CHAIN_RE, "");
      title.setAttribute("data-pv-chain", m[1].split(/\s*(?:,|\u2192|->|>)\s*/).join(" "));
    });
  }

  function parseChain(text) {
    return text.split(" ").filter(Boolean).map(function (s) {
      return s[0] === "-" ? { fix: s.slice(1), on: false } : { fix: s.replace(/^\+/, ""), on: true };
    });
  }

  function stepLabel(step) {
    return (step.on ? "+" : "\u2212") + step.fix;
  }

  function createController(options) {
    options = options || {};
    // active: the fixes switched on. prev: the version just before the chosen one in its chain,
    // which Show changes compares against.
    var state = { active: {}, prev: null, chosen: null, diff: false };
    (options.initial || []).forEach(function (f) { state.active[f] = true; });
    var units = [], notes = [], toolbars = []; // notes: {el, root, step, toolbar}

    function copy(map) {
      var c = {};
      Object.keys(map).forEach(function (k) { c[k] = map[k]; });
      return c;
    }

    function shownIn(set, u) {
      var on = function (f) { return set[f] === true; };
      var plus = (u.getAttribute("data-pv-plus") || "").split(" ").filter(Boolean);
      var minus = (u.getAttribute("data-pv-minus") || "").split(" ").filter(Boolean);
      return plus.every(on) && !minus.some(on);
    }

    // The steps of a toolbar: its declared chain, or each fix switched on in order of first appearance.
    function stepsOf(t) {
      return t.chain || t.fixes.map(function (f) { return { fix: f, on: true }; });
    }

    // versions[i]: the state of the chain's fixes after the first i steps.
    function versionsOf(t) {
      var steps = stepsOf(t), v = {}, out = [];
      steps.forEach(function (s) { v[s.fix] = false; });
      out.push(copy(v));
      steps.forEach(function (s) { v[s.fix] = s.on; out.push(copy(v)); });
      return out;
    }

    function matches(version) {
      return Object.keys(version).every(function (f) { return (state.active[f] === true) === version[f]; });
    }

    function selectedIndex(t, versions) {
      if (state.chosen && state.chosen.chainKey === chainKey(t) && matches(versions[state.chosen.index])) {
        return state.chosen.index;
      }
      for (var i = 0; i < versions.length; i++) if (matches(versions[i])) return i;
      return -1;
    }

    function chainKey(t) {
      return stepsOf(t).map(stepLabel).join(" ");
    }

    function choose(t, i) {
      var versions = versionsOf(t);
      var active = copy(state.active), prev = copy(state.active);
      Object.keys(versions[i]).forEach(function (f) {
        active[f] = versions[i][f];
        prev[f] = versions[Math.max(i - 1, 0)][f];
      });
      state.active = active;
      state.prev = prev;
      state.chosen = { chainKey: chainKey(t), index: i };
      apply();
    }

    // Ids for parent elements, so two lines only count as the same line inside the same block.
    var parentIds = [], nextParentId = 0;
    function parentKey(el) {
      var p = el.parentNode;
      for (var i = 0; i < parentIds.length; i++) if (parentIds[i].el === p) return parentIds[i].id;
      parentIds.push({ el: p, id: String(nextParentId++) });
      return parentIds[parentIds.length - 1].id;
    }

    function setDiff(on) {
      state.diff = on;
      // Opened from a link with a version already set: compare it with the version before it.
      if (on && !state.chosen) {
        for (var i = 0; i < toolbars.length; i++) {
          var sel = selectedIndex(toolbars[i], versionsOf(toolbars[i]));
          if (sel > 0) { choose(toolbars[i], sel); return; }
        }
      }
      apply();
    }

    function apply() {
      // Each block compares with the previous version in its own chain.
      toolbars.forEach(function (t) {
        var versions = versionsOf(t);
        t.sel = selectedIndex(t, versions);
        t.prev = copy(state.active);
        if (t.sel > 0) {
          Object.keys(versions[t.sel - 1]).forEach(function (f) { t.prev[f] = versions[t.sel - 1][f]; });
        }
      });
      units.forEach(function (entry) {
        var u = entry.el;
        var prev = entry.toolbar && toolbars.indexOf(entry.toolbar) >= 0 ? entry.toolbar.prev : (state.prev || state.active);
        var now = shownIn(state.active, u);
        var before = shownIn(prev, u);
        var added = state.diff && now && !before;
        var removed = state.diff && !now && before;
        u.classList.toggle("pv-hidden", !now && !removed);
        u.classList.toggle("pv-added", added);
        u.classList.toggle("pv-removed", removed);
        entry.added = added;
        entry.removed = removed;
      });
      // A line removed and the same text added back in the same block is not a change
      // (it happens when a line is written twice to say "or").
      if (state.diff) {
        var addedByKey = {};
        units.forEach(function (e) { if (e.added) addedByKey[e.key()] = e; });
        units.forEach(function (e) {
          var twin = e.removed && addedByKey[e.key()];
          if (twin) {
            e.removed = false;
            e.el.classList.remove("pv-removed");
            e.el.classList.add("pv-hidden");
            twin.added = false;
            twin.el.classList.remove("pv-added");
          }
        });
      }
      units.forEach(function (e) {
        e.badges.forEach(function (b) { b.classList.toggle("pv-show", e.added || e.removed); });
      });
      toolbars.forEach(function (t) {
        renderSteps(t);
        var sel = t.sel;
        t.el.querySelectorAll("button[data-step]").forEach(function (b) {
          var j = Number(b.getAttribute("data-step"));
          b.setAttribute("aria-pressed", j === sel ? "true" : "false");
          b.classList.toggle("pv-done", sel >= 0 && j < sel);
        });
        fillComment(t, sel);
        var d = t.el.querySelector("button.pv-diff-button");
        if (d) d.setAttribute("aria-pressed", state.diff ? "true" : "false");
        var last = t.el.querySelector(".pv-last");
        if (last) {
          var steps = stepsOf(t);
          last.textContent = !state.diff ? "" : sel > 0 ? "changes made by " + stepLabel(steps[sel - 1])
            : sel === 0 ? "base version" : "";
        }
      });
      if (options.onChange) options.onChange(activeList(), state.diff);
    }

    function activeList() {
      return Object.keys(state.active).filter(function (f) { return state.active[f] === true; });
    }

    // Show the notes written for the chosen version at the top of the block.
    function fillComment(t, sel) {
      var box = t.comment;
      if (!box) return;
      while (box.firstChild) box.removeChild(box.firstChild);
      var steps = stepsOf(t);
      var key = sel === 0 ? "base" : sel > 0 ? (steps[sel - 1].on ? "+" : "-") + steps[sel - 1].fix : null;
      var mine = notes.filter(function (n) { return n.toolbar === t && key !== null && n.step === key; });
      box.classList.toggle("pv-hidden", mine.length === 0);
      if (!mine.length) return;
      var doc = box.ownerDocument;
      var head = doc.createElement("span");
      head.className = "pv-comment-step";
      head.textContent = sel === 0 ? "base" : stepLabel(steps[sel - 1]);
      box.appendChild(head);
      mine.forEach(function (n) {
        var part = doc.createElement("span");
        part.className = "pv-comment-text";
        Array.prototype.forEach.call(n.el.childNodes, function (c) {
          if (c.nodeType === 1 && (c.tagName === "UL" || c.tagName === "OL" || c.classList.contains("pv-badge"))) return;
          part.appendChild(c.cloneNode(true));
        });
        box.appendChild(part);
      });
    }

    function renderSteps(t) {
      var key = chainKey(t);
      if (t.renderedKey === key) return;
      t.renderedKey = key;
      var doc = t.el.ownerDocument, holder = t.el.querySelector(".pv-steps");
      while (holder.firstChild) holder.removeChild(holder.firstChild);
      var labels = ["base"].concat(stepsOf(t).map(stepLabel));
      labels.forEach(function (text, i) {
        var b = doc.createElement("button");
        b.type = "button";
        b.setAttribute("data-step", String(i));
        b.textContent = text;
        b.addEventListener("click", function () { choose(t, i); });
        holder.appendChild(b);
      });
    }

    function toolbarFor(group, root) {
      var title = calloutTitle(group);
      var prev = title ? null : group.previousElementSibling; // a callout keeps its own toolbar
      for (var i = 0; i < toolbars.length; i++) {
        var t0 = toolbars[i];
        if (t0.groups.indexOf(group) >= 0) return t0;
        if (prev && !t0.chain && t0.groups.indexOf(prev) >= 0) { t0.groups.push(group); return t0; } // neighbours share
      }
      var doc = group.ownerDocument;
      var el = doc.createElement("div");
      el.className = "pv-toolbar";
      // Keep clicks to ourselves: in Obsidian's Live Preview a click that reaches the editor
      // moves the cursor into the block and shows its source.
      ["mousedown", "mouseup", "pointerdown", "pointerup", "click", "touchstart", "touchend"].forEach(function (type) {
        el.addEventListener(type, function (e) {
          e.stopPropagation();
          if (type === "mousedown" || type === "pointerdown") e.preventDefault();
        });
      });
      el.setAttribute("role", "toolbar");
      el.setAttribute("aria-label", "Versions");
      var label = doc.createElement("span");
      label.className = "pv-label";
      label.textContent = "Versions";
      el.appendChild(label);
      var steps = doc.createElement("span");
      steps.className = "pv-steps";
      el.appendChild(steps);
      var diff = doc.createElement("button");
      diff.type = "button";
      diff.className = "pv-diff-button";
      diff.textContent = "Show changes";
      diff.addEventListener("click", function () { setDiff(!state.diff); });
      el.appendChild(diff);
      var last = doc.createElement("span");
      last.className = "pv-last";
      el.appendChild(last);
      var chainText = title ? title.getAttribute("data-pv-chain") : null;
      var comment = doc.createElement("div");
      comment.className = "pv-comment pv-hidden";
      if (title) {
        el.classList.add("pv-in-title");
        title.appendChild(el);
        var content = title.parentNode.querySelector(":scope > .callout-content");
        if (content) content.insertBefore(comment, content.firstChild);
        else title.parentNode.insertBefore(comment, title.nextSibling);
      } else {
        group.parentNode.insertBefore(el, group);
        group.parentNode.insertBefore(comment, group);
      }
      var t = { el: el, comment: comment, groups: [group], root: root, fixes: [], chain: chainText ? parseChain(chainText) : null };
      toolbars.push(t);
      return t;
    }

    function register(unit, group, tags, root, badgeEl) {
      var entry = null;
      units.forEach(function (u) { if (u.el === unit) entry = u; });
      if (!entry) {
        entry = { el: unit, root: root, badges: [] };
        entry.key = function () {
          var text = entry.el.textContent;
          entry.badges.forEach(function (b) { text = text.replace(b.textContent, ""); });
          return (entry.el.parentNode ? "" : "?") + text.replace(/\s+/g, " ").trim() + "\u0000" + parentKey(entry.el);
        };
        units.push(entry);
      }
      if (badgeEl) entry.badges.push(badgeEl);
      if (!group) return;
      var t = toolbarFor(group, root);
      entry.toolbar = t;
      tags.order.forEach(function (f) {
        var name = f.slice(1);
        if (t.fixes.indexOf(name) < 0) t.fixes.push(name);
      });
    }

    function registerNote(unit, group, root, step) {
      var t = group ? toolbarFor(group, root) : null;
      notes.push({ el: unit, root: root, step: step, toolbar: t });
    }

    // Drop everything registered under root, e.g. when Obsidian unloads a section.
    function forget(root) {
      notes = notes.filter(function (n) { return n.root !== root; });
      units = units.filter(function (u) { return u.root !== root; });
      parentIds = parentIds.filter(function (p) { return p.el && p.el.isConnected !== false; });
      toolbars = toolbars.filter(function (t) { return t.root !== root; });
    }

    return { register: register, registerNote: registerNote, forget: forget, apply: apply, setDiff: setDiff, active: activeList };
  }

  // Find the tags under root, mark their lines, add toolbars, apply the current version.
  function process(root, controller) {
    readChains(root);
    var found = findTags(root);
    if (!found.length) return 0;
    var doc = root.ownerDocument || document;
    var noteUnits = [];
    found.forEach(function (f) {
      var unit = unitFor(f.node, root);
      var isFragment = unit.parentNode === root && root.getAttribute("data-pv-fragment") !== "0" &&
        (unit.classList.contains("pv-line") || unit.classList.contains("pv-cell"));
      if (f.step) {
        f.node.nodeValue = f.node.nodeValue.replace(STEP_RE, "");
        unit.classList.add("pv-note", "pv-hidden");
        noteUnits.push(unit);
        controller.registerNote(unit, isFragment ? null : groupFor(unit, root), root, f.step);
        return;
      }
      f.node.nodeValue = f.node.nodeValue.replace(TAG_RE, "");
      var b = badge(doc, f.tags);
      f.node.parentNode.insertBefore(b, f.node.nextSibling);
      addTags(unit, f.tags);
      var fragment = unit.parentNode === root && root.getAttribute("data-pv-fragment") !== "0" &&
        (unit.classList.contains("pv-line") || unit.classList.contains("pv-cell"));
      // A fragment (one table cell rendered on its own) follows the note's version but gets no toolbar.
      controller.register(unit, fragment ? null : groupFor(unit, root), f.tags, root, b);
    });
    // A list or paragraph that holds only notes takes no space.
    noteUnits.forEach(function (u) {
      var parent = u.parentNode;
      if (!parent || parent === root) return;
      var all = Array.prototype.every.call(parent.children, function (c) {
        return c.classList.contains("pv-note") || c.classList.contains("pv-badge");
      });
      if (all) parent.classList.add("pv-hidden");
    });
    controller.apply();
    return found.length;
  }

  return { process: process, createController: createController, TAG_RE: TAG_RE };
})();

if (typeof module === "object" && module && module.exports) module.exports = ProtocolVersions;

/*
 * Protocol Versions: garden entry. Runs on every published note.
 * The version on screen is mirrored in the address as ?pv=tk,crprf, so a link can point at one version.
 */
(function () {
  "use strict";
  function start() {
    var root = document.querySelector("main.content") || document.body;
    var params = new URLSearchParams(window.location.search);
    var initial = (params.get("pv") || "").split(",").filter(Boolean);
    var touched = false;
    var controller = ProtocolVersions.createController({
      initial: initial,
      onChange: function (active) {
        if (!touched) return; // leave the address alone until the reader clicks
        var p = new URLSearchParams(window.location.search);
        if (active.length) p.set("pv", active.join(","));
        else p.delete("pv");
        var q = p.toString();
        history.replaceState(null, "", window.location.pathname + (q ? "?" + q : "") + window.location.hash);
      }
    });
    ProtocolVersions.process(root, controller);
    root.addEventListener("click", function (e) {
      if (e.target.closest && e.target.closest(".pv-toolbar button[data-step]")) touched = true;
    }, true);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
