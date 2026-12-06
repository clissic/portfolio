import { mkdir, readFile, writeFile } from "node:fs/promises"

const sourceFile = "node_modules/bootstrap/dist/css/bootstrap.min.css"
const targetDirectory = "vendor/bootstrap"
const sourceMapLine = /\/\*# sourceMappingURL=.*?\*\//

async function copyBootstrapStyles() {
  const styles = await readFile(sourceFile, "utf8")
  const stylesWithoutSourceMap = styles.replace(sourceMapLine, "")
  await mkdir(targetDirectory, { recursive: true })
  await writeFile(`${targetDirectory}/bootstrap.min.css`, stylesWithoutSourceMap)
  console.log("Bootstrap styles copied to", targetDirectory)
}

copyBootstrapStyles()
