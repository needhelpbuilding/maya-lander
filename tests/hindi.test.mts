// Every text of the site has its Hindi. Run with: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import ts from "typescript";
import "./alias.mts";

const { HINDI } = await import("@/i18n/hindi");
const SRC = path.resolve(import.meta.dirname, "../src");

/** The English given to <T> and t() as plain text. */
function textsIn(file: string): string[] {
  const source = ts.createSourceFile(file, readFileSync(file, "utf8"), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const found: string[] = [];
  const visit = (node: ts.Node) => {
    if (ts.isJsxElement(node) && node.openingElement.tagName.getText() === "T") {
      for (const child of node.children) {
        if (ts.isJsxText(child) && !child.containsOnlyTriviaWhiteSpaces) found.push(child.text.trim());
        if (ts.isJsxExpression(child) && child.expression && ts.isStringLiteralLike(child.expression))
          found.push(child.expression.text);
      }
    }
    if (ts.isCallExpression(node) && node.expression.getText() === "t" && node.arguments.length === 1) {
      const [text] = node.arguments;
      if (ts.isStringLiteralLike(text)) found.push(text.text);
    }
    ts.forEachChild(node, visit);
  };
  visit(source);
  return found;
}

const missing = (texts: string[]) => [...new Set(texts)].filter((text) => !HINDI[text]);

test("every text written in a page has its Hindi", () => {
  const files = readdirSync(SRC, { recursive: true, encoding: "utf8" }).filter((f) => f.endsWith(".tsx"));
  const texts = files.flatMap((f) => textsIn(path.join(SRC, f)));
  assert.ok(texts.length > 150, `only ${texts.length} texts found`);
  assert.deepEqual(missing(texts), []);
});

test("every text in the data files has its Hindi", async () => {
  const { DEPARTMENTS, DOCTORS, visitingHours } = await import("@/data/hospitalData");
  const { FACILITIES, MORE_SERVICES } = await import("@/data/hospitalServices");
  const { BRING, GUIDE_TOPICS } = await import("@/data/patientGuide");
  const { HOME_FAQ } = await import("@/data/homeFaq");
  const { DEPARTMENT_TREATS, PAYMENT_METHODS, REVIEW_STEPS, TRUST_POINTS } = await import("@/data/servicesPage");
  assert.deepEqual(
    missing([
      ...DEPARTMENTS.map((d) => visitingHours(d.timing)),
      ...DOCTORS.flatMap((d) => [d.name, d.department]),
      ...[...FACILITIES, ...MORE_SERVICES].flatMap((x) => [x.title, x.text]),
      ...GUIDE_TOPICS.flatMap((x) => [x.title, x.intro, ...x.questions.flatMap((q) => [q.q, q.a, ...(q.link ? [q.link.label] : [])])]),
      ...BRING.flatMap((x) => [x.title, ...x.items]),
      ...HOME_FAQ.flatMap((x) => [x.q, x.a, ...(x.link ? [x.link.label] : [])]),
      ...Object.values(DEPARTMENT_TREATS).flat(),
      ...PAYMENT_METHODS,
      ...[...REVIEW_STEPS, ...TRUST_POINTS].flatMap((x) => [x.title, x.text]),
    ]),
    [],
  );
});

test("the Hindi keeps the same blanks to fill as the English", () => {
  const blanks = (s: string) => (s.match(/\{\w+\}/g) ?? []).sort().join();
  assert.deepEqual(Object.entries(HINDI).filter(([en, hi]) => blanks(en) !== blanks(hi)).map(([en]) => en), []);
});
