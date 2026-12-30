// Guard the Studio folder tree across every registration file: at most 3
// levels deep, sibling folders in alphabetical order. Output folders follow
// this tree (scripts/render-all.cjs), so it is the single layout source.
const fs = require('node:fs');
const assert = require('node:assert/strict');
const ts = require('typescript');
let count = 0, maximum = 0;
for (const file of fs.readdirSync('src').filter((f) => /^root.*\.tsx$/.test(f))) {
  const source = ts.createSourceFile(file, fs.readFileSync(`src/${file}`, 'utf8'), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const folderName = (node) =>
    ts.isJsxElement(node) && node.openingElement.tagName.getText(source) === 'Folder'
      ? node.openingElement.attributes.properties.find((a) => a.name?.getText(source) === 'name').initializer.text
      : undefined;
  function visit(node, folders = []) {
    if (ts.isJsxElement(node) || ts.isJsxFragment(node)) {
      // Sibling folders must be in alphabetical order so they are easy to scan in Studio.
      const names = node.children.map(folderName).filter(Boolean);
      const sorted = [...names].sort((a, b) => a.localeCompare(b, 'en', { sensitivity: 'base' }));
      assert.deepEqual(names, sorted, `${file}: folders under "${folders.join('/') || '(top)'}" are not alphabetical`);
    }
    const name = folderName(node);
    if (name) {
      folders = [...folders, name];
      assert(folders.length <= 3, `${file}: ${folders.join('/')}`);
      maximum = Math.max(maximum, folders.length);
      count++;
    }
    ts.forEachChild(node, (child) => visit(child, folders));
  }
  visit(source);
}
console.log(`${count} Studio folders checked; maximum depth ${maximum}; sibling folders alphabetical`);
