from odoo import fields, models


class ShipBlacklist(models.Model):
    _name = "ship.blacklist"
    _description = "Ship Blacklist"
    _order = "date_added desc, id desc"

    name = fields.Char(string="Ship Name", required=True)
    reason = fields.Text(string="Reason")
    date_added = fields.Date(
        string="Date Added", default=fields.Date.today, required=True
    )
    status = fields.Selection(
        selection=[
            ("active", "Active"),
            ("removed", "Removed"),
        ],
        string="Status",
        default="active",
        required=True,
    )
