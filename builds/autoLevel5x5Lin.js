module.exports = {
    extends: "builds/baseLin.js",
    include: "builds/features/autoLevel.js",
    meta: {
        stable_name: "ender_3_4.2.2-{{marlin_version}}-auto_level_5x5_lin_is-{{uid}}",
        nightly_name: "ender_3_4.2.2-{{current_date}}-auto_level_5x5_lin_is-{{uid}}"
    },
    configuration: {
        enable: [
            ["GRID_MAX_POINTS_X", 5],
            ["NOZZLE_TO_PROBE_OFFSET", "{-44, -6, 0}"]
        ]
    },
    configuration_adv: {
        enable: [
            "INPUT_SHAPING_X",
            "INPUT_SHAPING_Y",
            ["SHAPING_FREQ_X", 40.0],
            ["SHAPING_FREQ_Y", 40.0],
            ["SHAPING_ZETA_X", 0.15],
            ["SHAPING_ZETA_Y", 0.15],
            "SHAPING_MENU"
        ]
    }
};
// Trigger rebuild
