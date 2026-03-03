/** @odoo-module **/

import { Component, onWillStart, useState } from "@odoo/owl";
import { registry } from "@web/core/registry";
import { useService } from "@web/core/utils/hooks";
import {
    standardActionServiceProps,
} from "@web/webclient/actions/action_service";
import { _t } from "@web/core/l10n/translation";
import {
    ConfirmationDialog,
} from "@web/core/confirmation_dialog/confirmation_dialog";

const MODEL = "ship.blacklist";
const FIELDS = ["id", "name", "reason", "date_added", "status"];

export class ShipBlacklist extends Component {
    static template = "test_assignment.ShipBlacklist";
    static props = { ...standardActionServiceProps };

    setup() {
        this.orm = useService("orm");
        this.notification = useService("notification");
        this.dialog = useService("dialog");

        this.state = useState({
            records: [],
            mode: "list", // "list" | "form"
            editingRecord: null,
            form: this._emptyForm(),
        });

        onWillStart(async () => {
            await this._loadRecords();
        });
    }

    _emptyForm() {
        return {
            name: "",
            reason: "",
            date_added: new Date().toISOString().slice(0, 10),
            status: "active",
        };
    }

    _toFormValues(record) {
        return {
            name: record.name || "",
            reason: record.reason || "",
            date_added: record.date_added || "",
            status: record.status || "active",
        };
    }

    async _loadRecords() {
        this.state.records = await this.orm.searchRead(MODEL, [], FIELDS, {
            order: "date_added desc, id desc",
        });
    }

    async _createRecord() {
        const vals = { ...this.state.form };
        try {
            await this.orm.create(MODEL, [vals]);
            this.notification.add(
                _t("Ship added to blacklist"),
                { type: "success" },
            );
            this.state.mode = "list";
            await this._loadRecords();
        } catch {
            this.notification.add(
                _t("Failed to create record"),
                { type: "danger" },
            );
        }
    }

    async _updateRecord() {
        const vals = { ...this.state.form };
        try {
            await this.orm.write(
                MODEL,
                [this.state.editingRecord.id],
                vals,
            );
            this.notification.add(
                _t("Record updated"),
                { type: "success" },
            );
            this.state.mode = "list";
            this.state.editingRecord = null;
            await this._loadRecords();
        } catch {
            this.notification.add(
                _t("Failed to update record"),
                { type: "danger" },
            );
        }
    }

    async _deleteRecord(record) {
        try {
            await this.orm.unlink(MODEL, [record.id]);
            this.notification.add(_t("Record deleted"), { type: "success" });
            await this._loadRecords();
        } catch {
            this.notification.add(
                _t("Failed to delete record"),
                { type: "danger" },
            );
        }
    }

    onClickCreate() {
        this.state.form = this._emptyForm();
        this.state.editingRecord = null;
        this.state.mode = "form";
    }

    onClickEdit(record) {
        this.state.form = this._toFormValues(record);
        this.state.editingRecord = record;
        this.state.mode = "form";
    }

    onClickDelete(record) {
        this.dialog.add(ConfirmationDialog, {
            body: _t("Are you sure you want to delete '%s'?", record.name),
            title: _t("Delete Ship"),
            confirm: async () => {
                await this._deleteRecord(record);
            },
            confirmLabel: _t("Delete"),
            cancel: () => {},
        });
    }

    async onClickSave() {
        if (!this.state.form.name.trim()) {
            this.notification.add(
                _t("Ship name is required"),
                { type: "warning" },
            );
            return;
        }
        if (this.state.editingRecord) {
            await this._updateRecord();
        } else {
            await this._createRecord();
        }
    }

    onClickCancel() {
        this.state.mode = "list";
        this.state.editingRecord = null;
        this.state.form = this._emptyForm();
    }

    onInputChange(field, ev) {
        this.state.form[field] = ev.target.value;
    }

    get statusLabel() {
        return {
            active: _t("Active"),
            removed: _t("Removed"),
        };
    }

    get isEditing() {
        return Boolean(this.state.editingRecord);
    }
}

registry
    .category("actions")
    .add("test_assignment.ship_blacklist", ShipBlacklist);
