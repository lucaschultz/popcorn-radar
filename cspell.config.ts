import { defineConfig } from "cspell"

export default defineConfig({
  dictionaries: ["project-words"],
  dictionaryDefinitions: [
    {
      addWords: true,
      name: "project-words",
      path: "./project-words.txt",
    },
  ],
  ignorePaths: ["node_modules", "/project-words.txt", "pnpm-lock.yaml"],
  version: "0.2",
})
