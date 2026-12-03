// SPDX-License-Identifier: GPL-3.0-or-later
// Linted with ESLint 9.39 (2026)

import {Extension} from 'resource:///org/gnome/shell/extensions/extension.js';

import {DiceIndicator} from './indicator.js';
import {Roller} from './roller.js';
import {Shortcuts} from './shortcuts.js';

export default class RollOnGnomeExtension extends Extension {
    enable() {
        this._settings = this.getSettings();
        this._roller = new Roller(this._settings);
        this._indicator = new DiceIndicator(this, this._settings, this._roller);
        this._shortcuts = new Shortcuts(this._settings, this.uuid, {
            onToggle: () => this._indicator.toggle(),
            onRoll: sides => this._indicator.quickRoll(sides),
        });
    }

    disable() {
        this._shortcuts.destroy();
        this._shortcuts = null;

        this._indicator.destroy();
        this._indicator = null;

        this._roller.destroy();
        this._roller = null;

        this._settings = null;
    }
}
