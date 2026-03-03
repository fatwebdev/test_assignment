{
    "name": "Ship Blacklist",
    "summary": "Manage blacklists of cargo ships",
    "author": "Ian Shevtsov",
    "category": "Cargo ships",
    "version": "1.0",
    "depends": ["base", "web"],
    "application": True,
    "installable": True,
    "data": [
        "security/ir.model.access.csv",
        "views/ship_blacklist_views.xml",
        "data/ship_blacklist_demo.xml",
    ],
    "assets": {
        "web.assets_backend": [
            (
                "test_assignment/static"
                "/src/components"
                "/ship_blacklist"
                "/ship_blacklist.js"
            ),
            (
                "test_assignment/static"
                "/src/components"
                "/ship_blacklist"
                "/ship_blacklist.xml"
            ),
            (
                "test_assignment/static"
                "/src/components"
                "/ship_blacklist"
                "/ship_blacklist.scss"
            ),
        ],
    },
    "license": "LGPL-3",
}
