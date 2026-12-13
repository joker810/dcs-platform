// eslint.config.mjs
import js from "@eslint/js";
import ts from "@typescript-eslint/eslint-plugin";
import tsParser from "@typescript-eslint/parser";
import jsdoc from "eslint-plugin-jsdoc";
import importPlugin from "eslint-plugin-import";
import globals from "globals";
import stylisticPlugin from "@stylistic/eslint-plugin";
import htmlPlugin from "@html-eslint/eslint-plugin";
import htmlParser from "@html-eslint/parser";
import nx from '@nx/eslint-plugin';

// Header plugin - Use ESLint 9 compatible API
const headerPlugin = {
  rules: {
    "hmi-header": {
      meta: { 
        type: "layout", 
        docs: { description: "DCS header" }, 
        fixable: "code",
        schema: [] 
      },
      create(context) {
        // ESLint 9 API
        const sourceCode = context.getSourceCode();
        
        return {
          Program() {
            const src = sourceCode.getText();
            const filename = context.getFilename();
            const isHTML = filename.endsWith(".html");
            const normalized = src.replace(/\r\n/g, "\n");

            const requiredHeader = isHTML
              ? "<!--\n * Copyright (c) HMI 2026 ALL RIGHTS RESERVED\n *\n * DCS\n -->"
              : "/*\n * Copyright (c) HMI 2026 ALL RIGHTS RESERVED\n *\n * DCS\n */";

            const headerRE = isHTML
              ? /^[\s\n]*<!--\s*\n\s*\*\s*Copyright\s+\(c\)\s+HMI\s+2026\s+ALL\s+RIGHTS\s+RESERVED\s*\n\s*\*\s*\n\s*\*\s*DCS\s*\n\s*-->/m
              : /^[\s\n]*\/\*\s*\n\s*\*\s*Copyright\s+\(c\)\s+HMI\s+2026\s+ALL\s+RIGHTS\s+RESERVED\s*\n\s*\*\s*\n\s*\*\s*DCS\s*\n\s*\*\//m;

            if (!headerRE.test(normalized)) {
              context.report({
                loc: { line: 1, column: 0 },
                message: "File must start with HMI copyright header",
                fix(fixer) {
                  const firstLine = src.split("\n")[0] || "";
                  const hasShebang = firstLine.startsWith("#!");
                  const insertPosition = hasShebang ? src.indexOf("\n") + 1 : 0;
                  
                  if (hasShebang) {
                    return fixer.insertTextAfterRange(
                      [0, insertPosition],
                      `\n${requiredHeader}\n`
                    );
                  }
                  return fixer.insertTextBeforeRange(
                    [0, 0],
                    `${requiredHeader}\n`
                  );
                },
              });
            }
          },
        };
      },
    },
  },
};

export default [
  // Global ignores
  {
    ignores: [
      "dist/**",
      "build/**",
      "coverage/**",
      "node_modules/**",
      "*.config.*",
      "**/*.mjs",
      "public/**",
      "**/*.d.ts",
      ".pnpm-store/**",
      ".nx/**",
    ],
  },

  // Header rule for all files
  {
    files: ["**/*.{js,ts,tsx,jsx,html}"],
    plugins: { hmi: headerPlugin },
    rules: {
      "hmi/hmi-header": "error",
    },
  },

  // HTML rules
  {
    files: ["**/*.html"],
    languageOptions: { parser: htmlParser },
    plugins: { "@html-eslint": htmlPlugin },
    rules: {
      "@html-eslint/no-duplicate-id": "error",
      "@html-eslint/require-img-alt": "error",
      "@html-eslint/no-multiple-h1": "error",
      "@html-eslint/require-title": "error",
      "@html-eslint/indent": ["error", 4],
      "@html-eslint/no-trailing-spaces": "error",
      "@html-eslint/no-multiple-empty-lines": "error",
    },
  },

  // TypeScript/JavaScript rules
  {
    files: ["**/*.{ts,tsx,js,jsx}"],
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        ecmaVersion: "latest",
        sourceType: "module",
        projectService: true,
      },
      globals: { ...globals.browser, ...globals.node },
    },
    plugins: {
      "@typescript-eslint": ts,
      jsdoc,
      import: importPlugin,
      "@stylistic": stylisticPlugin,
      "@nx": nx,
    },
    rules: {
      // Nx Architecture Boundaries
      "@nx/enforce-module-boundaries": [
        "error",
        {
          enforceBuildableLibDependency: true,
          allow: [],
          depConstraints: [
            {
              sourceTag: "type:app",
              onlyDependOnLibsWithTags: ["type:feature", "type:ui"],
            },
            {
              sourceTag: "type:ui",
              onlyDependOnLibsWithTags: ["type:ui"],
            },
            {
              sourceTag: "type:feature",
              onlyDependOnLibsWithTags: ["type:feature", "type:ui"],
            },
          ],
        },
      ],
      // Allman braces
      "@stylistic/brace-style": ["error", "allman", { allowSingleLine: false }],
      
      // 4 spaces, no tabs
      "@stylistic/indent": ["error", 4],
      "@stylistic/quotes": ["error", "double"],
      "@stylistic/semi": ["error", "always"],
      "no-trailing-spaces": "error",
      
      // Import order
      "import/order": [
        "error",
        {
          groups: ["builtin", "external", "internal", "parent", "sibling", "index"],
          "newlines-between": "always",
          alphabetize: { order: "asc", caseInsensitive: true },
        },
      ],
      
      // JSDoc requirements
      "jsdoc/require-jsdoc": [
  "error",
  {
    "publicOnly": true, // Only reports on exported items
    "require": {
      "ClassDeclaration": true,
      "MethodDefinition": true,
      "FunctionDeclaration": true,
      "ArrowFunctionExpression": true
    },
    "contexts": [
  // Targets public variables like: public buildLabel: string;
  "PropertyDefinition[accessibility='public']", 
  
  // Targets the constructor()
  "MethodDefinition[kind='constructor']"
]

  }
]
,
      "jsdoc/require-param": "error",
      "jsdoc/require-returns": "error",
      
    //naming coventions
        "@typescript-eslint/naming-convention": [
    "error",
    
    // Static variables: UPPER_CASE
    {
      selector: "classProperty",
      modifiers: ["static"],
      format: ["UPPER_CASE"],
      leadingUnderscore: "forbid"
    },
    
  //ex:private : mName
    {
      selector: "classProperty",
      modifiers: ["private"],
      format: ["PascalCase"],
      leadingUnderscore: "forbid",
      prefix: ["m"]
    },
    
    //in case of private and static
        {
      "selector": "classProperty",
      "modifiers": ["private", "static"],
      "format": ["UPPER_CASE"],
      "leadingUnderscore": "forbid"
        },   
    // Methods: camelCase
    {
      selector: "method",
      format: ["camelCase"],
      leadingUnderscore: "forbid"
    },
  ],
      
      // Max lines per function
      "max-lines-per-function": [
        "error",
        { max: 190, skipBlankLines: true, skipComments: true },
      ],
      
      // Padding lines
      "padding-line-between-statements": [
        "error",
        { blankLine: "always", prev: "*", next: "class" },
        { blankLine: "always", prev: "class", next: "*" },
        { blankLine: "always", prev: "*", next: "function" },
        { blankLine: "always", prev: "function", next: "*" },
      ],
    },
  },
];