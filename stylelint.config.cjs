
const stylelint = require("stylelint");
const { createPlugin } = stylelint;

const HEADER = `/*
 * Copyright (c) HMI 2026 ALL RIGHTS RESERVED
 *
 * DCS
 */`;

const ruleName = "hmi/header-footer";

const normalize = (text) => text.replace(/\/\*|\*\//g, '').replace(/\s+/g, ' ').trim();

const rule = (primary, options, context) => {
    return (root, result) => {
        if (!root.source.input.file || root.source.input.file.includes('node_modules')) return;

        const expectedHeader = normalize(HEADER);
        
        // Check first node for header
        let hasHeader = false;
        if (root.first && root.first.type === 'comment') {
            const actualHeader = normalize(root.first.text);
            hasHeader = actualHeader === expectedHeader;
        }

        // Handle fixing
        if (!hasHeader) {
            if (context.fix) {
                // Remove current first node if it's a wrong header
                if (root.first && root.first.type === 'comment') {
                    root.first.remove();
                }
                // Add new header
                root.prepend(HEADER + '\n\n');
                // Return without reporting (fixing)
                return;
            } else {
                // Report error
                stylelint.utils.report({
                    ruleName,
                    result,
                    message: "File must start with HMI copyright header.",
                    node: root
                });
            }
        }
    };
};

const plugin = createPlugin(ruleName, rule);

module.exports = {
    plugins: [plugin],
    rules: {
        [ruleName]: true,
        "declaration-no-important": true,
        "no-invalid-double-slash-comments": null,
    },
    ignoreFiles: ["node_modules/**", "dist/**"]
};