// SPDX-License-Identifier: GPL-3.0-or-later
// Linted with ESLint 9.39 (2026)

import Meta from 'gi://Meta';
import Shell from 'gi://Shell';

import * as Main from 'resource:///org/gnome/shell/ui/main.js';

import {DICE, ROLL_KEYS, TOGGLE_KEY} from './constants.js';

export class Shortcuts {
    constructor(settings, uuid, {onToggle, onRoll}) {
        this._keys = [];

        if (!this._add(settings, TOGGLE_KEY, onToggle))
            console.error(`${uuid}: could not bind the shortcut; another program may already own it`);

        DICE.forEach((sides, i) => this._add(settings, ROLL_KEYS[i], () => onRoll(sides)));
    }

    _add(settings, key, callback) {
        const action = Main.wm.addKeybinding(
            key,
            settings,
            Meta.KeyBindingFlags.IGNORE_AUTOREPEAT,
            Shell.ActionMode.NORMAL | Shell.ActionMode.POPUP,
            callback);
        if (action === Meta.KeyBindingAction.NONE)
            return false;
        this._keys.push(key);
        return true;
    }

    destroy() {
        this._keys.forEach(key => Main.wm.removeKeybinding(key));
        this._keys = [];
    }
}
