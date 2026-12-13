import ts from "typescript";
import { writeFileSync } from "node:fs";
// Use the same compiler and source entry as the published declarations.
const config = ts.readConfigFile("tsconfig.json", ts.sys.readFile).config;
const options = ts.convertCompilerOptionsFromJson(
  config.compilerOptions,
  process.cwd(),
).options;
const file = "packages/ui/src/index.tsx";
const program = ts.createProgram([file], options);
const checker = program.getTypeChecker();
const api = {};
for (const symbol of checker.getExportsOfModule(
  checker.getSymbolAtLocation(program.getSourceFile(file)),
)) {
  const declaration = symbol.valueDeclaration ?? symbol.declarations[0];
  const description = ts.displayPartsToString(
    symbol.getDocumentationComment(checker),
  );
  if (!description) throw Error("Missing TSDoc: " + symbol.name);
  if (!symbol.valueDeclaration) continue;
  if (!symbol.getJsDocTags(checker).some((tag) => tag.name === "example"))
    throw Error("Missing example: " + symbol.name);
  const type = checker.getTypeOfSymbolAtLocation(symbol, declaration);
  const signature = type.getCallSignatures()[0];
  const props = signature
    ? checker.getTypeOfSymbolAtLocation(signature.parameters[0], declaration)
    : type;
  const entries = props
    .getProperties()
    .filter((p) => {
      if (!signature || !(p.flags & ts.SymbolFlags.Optional)) return true;
      return (
        !p.declarations?.every((d) =>
          d.getSourceFile().fileName.includes("node_modules"),
        ) ||
        [
          "name",
          "type",
          "children",
          "className",
          "value",
          "defaultValue",
          "onChange",
          "onClick",
          "checked",
          "onCheckedChange",
          "defaultChecked",
          "disabled",
          "onValueChange",
          "onValueCommitted",
          "min",
          "max",
          "step",
          "required",
          "placeholder",
          "indeterminate",
          "rows",
          "readOnly",
        ].includes(p.name)
      );
    })
    .map((p) => ({
      name: p.name,
      required: !!signature && !(p.flags & ts.SymbolFlags.Optional),
      type: signature
        ? checker
            .typeToString(
              checker.getTypeOfSymbolAtLocation(p, declaration),
              declaration,
            )
            .replace(/ \| undefined$/, "")
        : "Part",
    }));
  api[symbol.name] = { description, entries };
}
writeFileSync(
  "apps/playground/src/reference.json",
  JSON.stringify(api, null, 2) + "\n",
);
console.log(Object.keys(api).length + " components documented");
